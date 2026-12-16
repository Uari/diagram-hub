import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import type { BookmarkItem, LastVisited, NoteItem, SyncState, UserProfile } from '@diagram-hub/shared';

const LOCAL_SYNC_KEY = 'dh:sync:v1';
const THEME_KEY = 'dh:theme';

const EMPTY_SYNC: SyncState = {
  completed: {},
  bookmarks: [],
  notes: {},
  lastVisited: null
};

function readLocalSync(): SyncState {
  try {
    const raw = localStorage.getItem(LOCAL_SYNC_KEY);
    if (!raw) {
      // Legacy migration from Quant Lab qts:done
      const legacy = JSON.parse(localStorage.getItem('qts:done') || '[]');
      if (Array.isArray(legacy) && legacy.length > 0) {
        return { ...EMPTY_SYNC, completed: { quant: legacy } };
      }
      return EMPTY_SYNC;
    }
    const parsed = JSON.parse(raw) as Partial<SyncState>;
    return {
      completed: parsed.completed || {},
      bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
      notes: parsed.notes || {},
      lastVisited: parsed.lastVisited || null
    };
  } catch {
    return EMPTY_SYNC;
  }
}

function writeLocalSync(state: SyncState): void {
  try {
    localStorage.setItem(LOCAL_SYNC_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

interface StudyContextValue {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  user: UserProfile | null;
  authLoading: boolean;
  syncStatus: 'local' | 'syncing' | 'synced';
  syncState: SyncState;
  login: (username: string, password: string) => Promise<void>;
  register: (username: string, password: string, displayName?: string) => Promise<void>;
  logout: () => Promise<void>;
  markCompleted: (courseId: string, lessonId: string, completed?: boolean) => void;
  resetCourseProgress: (courseId: string) => void;
  setLastVisited: (courseId: string, lessonId: string, stepIdx: number) => void;
  toggleBookmark: (courseId: string, lessonId: string, stepIdx: number, title: string) => void;
  isBookmarked: (courseId: string, lessonId: string, stepIdx: number) => boolean;
  saveNote: (courseId: string, lessonId: string, content: string) => void;
  getNote: (courseId: string, lessonId: string) => string;
  getCompletedSet: (courseId: string) => Set<string>;
}

const StudyContext = createContext<StudyContextValue | null>(null);

async function apiJson<T>(url: string, init?: RequestInit): Promise<T> {
  const res = await fetch(url, {
    credentials: 'include',
    headers: { 'Content-Type': 'application/json', ...(init?.headers || {}) },
    ...init
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `요청 실패 (${res.status})`);
  }
  return data as T;
}

export const StudyProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() =>
    document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light'
  );
  const [user, setUser] = useState<UserProfile | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [syncStatus, setSyncStatus] = useState<'local' | 'syncing' | 'synced'>('local');
  const [syncState, setSyncState] = useState<SyncState>(() => readLocalSync());

  const updateSync = useCallback((updater: (prev: SyncState) => SyncState) => {
    setSyncState((prev) => {
      const next = updater(prev);
      writeLocalSync(next);
      return next;
    });
  }, []);

  // Theme sync
  useEffect(() => {
    if (theme === 'dark') document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
    try {
      localStorage.setItem(THEME_KEY, theme);
    } catch {
      // ignore
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0f1012' : '#f6f6f3');
  }, [theme]);

  const toggleTheme = useCallback(() => {
    setTheme((t) => (t === 'dark' ? 'light' : 'dark'));
  }, []);

  // Check session on boot
  useEffect(() => {
    let active = true;
    (async () => {
      try {
        const { user: me } = await apiJson<{ user: UserProfile | null }>('/api/auth/me');
        if (!active) return;
        if (me) {
          setUser(me);
          setSyncStatus('syncing');
          const serverState = await apiJson<SyncState>('/api/sync');
          if (!active) return;
          setSyncState(serverState);
          writeLocalSync(serverState);
          setSyncStatus('synced');
        } else {
          setSyncStatus('local');
        }
      } catch {
        if (active) setSyncStatus('local');
      } finally {
        if (active) setAuthLoading(false);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const mergeWithServer = useCallback(async (localSnapshot: SyncState) => {
    setSyncStatus('syncing');
    const merged = await apiJson<SyncState>('/api/sync/merge', {
      method: 'POST',
      body: JSON.stringify(localSnapshot)
    });
    setSyncState(merged);
    writeLocalSync(merged);
    setSyncStatus('synced');
  }, []);

  const login = useCallback(
    async (username: string, password: string) => {
      const { user: loggedIn } = await apiJson<{ user: UserProfile }>('/api/auth/login', {
        method: 'POST',
        body: JSON.stringify({ username, password })
      });
      setUser(loggedIn);
      await mergeWithServer(readLocalSync());
    },
    [mergeWithServer]
  );

  const register = useCallback(
    async (username: string, password: string, displayName?: string) => {
      const { user: created } = await apiJson<{ user: UserProfile }>('/api/auth/register', {
        method: 'POST',
        body: JSON.stringify({ username, password, displayName })
      });
      setUser(created);
      await mergeWithServer(readLocalSync());
    },
    [mergeWithServer]
  );

  const logout = useCallback(async () => {
    await apiJson('/api/auth/logout', { method: 'POST' }).catch(() => {});
    setUser(null);
    setSyncStatus('local');
  }, []);

  const markCompleted = useCallback(
    (courseId: string, lessonId: string, completed = true) => {
      updateSync((prev) => {
        const current = new Set(prev.completed[courseId] || []);
        if (completed) current.add(lessonId);
        else current.delete(lessonId);
        return {
          ...prev,
          completed: { ...prev.completed, [courseId]: Array.from(current) }
        };
      });
      if (user) {
        setSyncStatus('syncing');
        apiJson('/api/progress/toggle', {
          method: 'POST',
          body: JSON.stringify({ courseId, lessonId, completed })
        })
          .then(() => setSyncStatus('synced'))
          .catch(() => setSyncStatus('local'));
      }
    },
    [updateSync, user]
  );

  const resetCourseProgress = useCallback(
    (courseId: string) => {
      updateSync((prev) => ({
        ...prev,
        completed: { ...prev.completed, [courseId]: [] }
      }));
      if (user) {
        setSyncStatus('syncing');
        apiJson(`/api/progress/${encodeURIComponent(courseId)}`, { method: 'DELETE' })
          .then(() => setSyncStatus('synced'))
          .catch(() => setSyncStatus('local'));
      }
    },
    [updateSync, user]
  );

  const setLastVisited = useCallback(
    (courseId: string, lessonId: string, stepIdx: number) => {
      const visited: LastVisited = {
        courseId,
        lessonId,
        stepIdx,
        updatedAt: new Date().toISOString()
      };
      updateSync((prev) => ({ ...prev, lastVisited: visited }));
      if (user) {
        apiJson('/api/last-visited', {
          method: 'POST',
          body: JSON.stringify({ courseId, lessonId, stepIdx })
        }).catch(() => {});
      }
    },
    [updateSync, user]
  );

  const isBookmarked = useCallback(
    (courseId: string, lessonId: string, stepIdx: number) => {
      const id = `${courseId}:${lessonId}:${stepIdx}`;
      return syncState.bookmarks.some((b) => b.id === id);
    },
    [syncState.bookmarks]
  );

  const toggleBookmark = useCallback(
    (courseId: string, lessonId: string, stepIdx: number, title: string) => {
      const id = `${courseId}:${lessonId}:${stepIdx}`;
      const exists = syncState.bookmarks.some((b) => b.id === id);
      if (exists) {
        updateSync((prev) => ({
          ...prev,
          bookmarks: prev.bookmarks.filter((b) => b.id !== id)
        }));
        if (user) {
          setSyncStatus('syncing');
          apiJson(`/api/bookmarks/${encodeURIComponent(id)}`, { method: 'DELETE' })
            .then(() => setSyncStatus('synced'))
            .catch(() => setSyncStatus('local'));
        }
      } else {
        const bm: BookmarkItem = {
          id,
          courseId,
          lessonId,
          stepIdx,
          title,
          createdAt: new Date().toISOString()
        };
        updateSync((prev) => ({
          ...prev,
          bookmarks: [bm, ...prev.bookmarks.filter((b) => b.id !== id)]
        }));
        if (user) {
          setSyncStatus('syncing');
          apiJson('/api/bookmarks', {
            method: 'POST',
            body: JSON.stringify(bm)
          })
            .then(() => setSyncStatus('synced'))
            .catch(() => setSyncStatus('local'));
        }
      }
    },
    [syncState.bookmarks, updateSync, user]
  );

  const saveNote = useCallback(
    (courseId: string, lessonId: string, content: string) => {
      const key = `${courseId}:${lessonId}`;
      const trimmed = content.trim();
      updateSync((prev) => {
        const nextNotes = { ...prev.notes };
        if (!trimmed) {
          delete nextNotes[key];
        } else {
          const item: NoteItem = {
            courseId,
            lessonId,
            content,
            updatedAt: new Date().toISOString()
          };
          nextNotes[key] = item;
        }
        return { ...prev, notes: nextNotes };
      });
      if (user) {
        setSyncStatus('syncing');
        apiJson('/api/notes', {
          method: 'PUT',
          body: JSON.stringify({ courseId, lessonId, content })
        })
          .then(() => setSyncStatus('synced'))
          .catch(() => setSyncStatus('local'));
      }
    },
    [updateSync, user]
  );

  const getNote = useCallback(
    (courseId: string, lessonId: string) => {
      return syncState.notes[`${courseId}:${lessonId}`]?.content || '';
    },
    [syncState.notes]
  );

  const getCompletedSet = useCallback(
    (courseId: string) => new Set(syncState.completed[courseId] || []),
    [syncState.completed]
  );

  return (
    <StudyContext.Provider
      value={{
        theme,
        toggleTheme,
        user,
        authLoading,
        syncStatus,
        syncState,
        login,
        register,
        logout,
        markCompleted,
        resetCourseProgress,
        setLastVisited,
        toggleBookmark,
        isBookmarked,
        saveNote,
        getNote,
        getCompletedSet
      }}
    >
      {children}
    </StudyContext.Provider>
  );
};

export function useStudy(): StudyContextValue {
  const ctx = useContext(StudyContext);
  if (!ctx) throw new Error('useStudy must be used within StudyProvider');
  return ctx;
}
