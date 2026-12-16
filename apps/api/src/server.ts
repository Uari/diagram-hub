import crypto from 'node:crypto';
import Fastify from 'fastify';
import cookie from '@fastify/cookie';
import cors from '@fastify/cors';
import type { BookmarkItem, NoteItem, SyncState } from '@diagram-hub/shared';
import { db, dbPath } from './db.js';
import {
  clearSessionCookie,
  getAuthUser,
  hashPassword,
  setSessionCookie,
  verifyPassword
} from './auth.js';

const app = Fastify({ logger: true });

await app.register(cookie);
await app.register(cors, {
  origin: true,
  credentials: true
});

function loadSyncState(userId: number): SyncState {
  const completedRows = db
    .prepare('SELECT course_id, lesson_id FROM completed_lessons WHERE user_id = ?')
    .all(userId) as { course_id: string; lesson_id: string }[];

  const completed: Record<string, string[]> = {};
  for (const r of completedRows) {
    if (!completed[r.course_id]) completed[r.course_id] = [];
    completed[r.course_id].push(r.lesson_id);
  }

  const bookmarkRows = db
    .prepare(
      'SELECT id, course_id, lesson_id, step_idx, title, created_at FROM bookmarks WHERE user_id = ? ORDER BY created_at DESC'
    )
    .all(userId) as {
    id: string;
    course_id: string;
    lesson_id: string;
    step_idx: number;
    title: string;
    created_at: string;
  }[];

  const bookmarks: BookmarkItem[] = bookmarkRows.map((b) => ({
    id: b.id,
    courseId: b.course_id,
    lessonId: b.lesson_id,
    stepIdx: b.step_idx,
    title: b.title,
    createdAt: b.created_at
  }));

  const noteRows = db
    .prepare('SELECT course_id, lesson_id, content, updated_at FROM notes WHERE user_id = ?')
    .all(userId) as { course_id: string; lesson_id: string; content: string; updated_at: string }[];

  const notes: Record<string, NoteItem> = {};
  for (const n of noteRows) {
    notes[`${n.course_id}:${n.lesson_id}`] = {
      courseId: n.course_id,
      lessonId: n.lesson_id,
      content: n.content,
      updatedAt: n.updated_at
    };
  }

  const lastRow = db
    .prepare('SELECT course_id, lesson_id, step_idx, updated_at FROM last_visited WHERE user_id = ?')
    .get(userId) as { course_id: string; lesson_id: string; step_idx: number; updated_at: string } | undefined;

  return {
    completed,
    bookmarks,
    notes,
    lastVisited: lastRow
      ? {
          courseId: lastRow.course_id,
          lessonId: lastRow.lesson_id,
          stepIdx: lastRow.step_idx,
          updatedAt: lastRow.updated_at
        }
      : null
  };
}

app.get('/api/health', async () => {
  return { status: 'ok', service: 'diagram-hub-api', db: dbPath };
});

app.get('/api/auth/me', async (request) => {
  const user = getAuthUser(request);
  return { user };
});

app.post('/api/auth/register', async (request, reply) => {
  if (process.env.ALLOW_REGISTER === 'false') {
    return reply.code(403).send({ error: '신규 회원가입이 비활성화되어 있습니다.' });
  }
  const body = (request.body || {}) as { username?: string; password?: string; displayName?: string };
  const username = (body.username || '').trim().toLowerCase();
  const password = body.password || '';
  const displayName = (body.displayName || username).trim();

  if (!/^[a-z0-9_.-]{3,32}$/.test(username)) {
    return reply.code(400).send({ error: '아이디는 영문 소문자/숫자 3~32자로 입력해 주세요.' });
  }
  if (password.length < 4) {
    return reply.code(400).send({ error: '비밀번호는 4자 이상 입력해 주세요.' });
  }

  const exists = db.prepare('SELECT id FROM users WHERE username = ?').get(username);
  if (exists) {
    return reply.code(409).send({ error: '이미 사용 중인 아이디입니다.' });
  }

  const passwordHash = hashPassword(password);
  const res = db
    .prepare('INSERT INTO users (username, display_name, password_hash) VALUES (?, ?, ?)')
    .run(username, displayName, passwordHash);

  const userId = Number(res.lastInsertRowid);
  setSessionCookie(reply, userId);

  const userRow = db
    .prepare('SELECT id, username, display_name, created_at FROM users WHERE id = ?')
    .get(userId) as { id: number; username: string; display_name: string; created_at: string };

  return {
    user: {
      id: userRow.id,
      username: userRow.username,
      displayName: userRow.display_name,
      createdAt: userRow.created_at
    }
  };
});

app.post('/api/auth/login', async (request, reply) => {
  const body = (request.body || {}) as { username?: string; password?: string };
  const username = (body.username || '').trim().toLowerCase();
  const password = body.password || '';

  const row = db
    .prepare('SELECT id, username, display_name, password_hash, created_at FROM users WHERE username = ?')
    .get(username) as
    | { id: number; username: string; display_name: string; password_hash: string; created_at: string }
    | undefined;

  if (!row || !verifyPassword(password, row.password_hash)) {
    return reply.code(401).send({ error: '아이디 또는 비밀번호가 올바르지 않습니다.' });
  }

  setSessionCookie(reply, row.id);
  return {
    user: {
      id: row.id,
      username: row.username,
      displayName: row.display_name,
      createdAt: row.created_at
    }
  };
});

app.post('/api/auth/logout', async (_request, reply) => {
  clearSessionCookie(reply);
  return { ok: true };
});

app.get('/api/sync', async (request, reply) => {
  const user = getAuthUser(request);
  if (!user) return reply.code(401).send({ error: '로그인이 필요합니다.' });
  return loadSyncState(user.id);
});

app.post('/api/sync/merge', async (request, reply) => {
  const user = getAuthUser(request);
  if (!user) return reply.code(401).send({ error: '로그인이 필요합니다.' });

  const body = (request.body || {}) as Partial<SyncState>;

  const insertDone = db.prepare(
    'INSERT OR IGNORE INTO completed_lessons (user_id, course_id, lesson_id) VALUES (?, ?, ?)'
  );
  if (body.completed && typeof body.completed === 'object') {
    for (const [courseId, lessonIds] of Object.entries(body.completed)) {
      if (Array.isArray(lessonIds)) {
        for (const lessonId of lessonIds) {
          insertDone.run(user.id, courseId, lessonId);
        }
      }
    }
  }

  const insertBm = db.prepare(
    'INSERT OR IGNORE INTO bookmarks (id, user_id, course_id, lesson_id, step_idx, title, created_at) VALUES (?, ?, ?, ?, ?, ?, ?)'
  );
  if (Array.isArray(body.bookmarks)) {
    for (const bm of body.bookmarks) {
      if (bm.courseId && bm.lessonId) {
        insertBm.run(
          bm.id || crypto.randomUUID(),
          user.id,
          bm.courseId,
          bm.lessonId,
          Number(bm.stepIdx || 0),
          bm.title || bm.lessonId,
          bm.createdAt || new Date().toISOString()
        );
      }
    }
  }

  const upsertNote = db.prepare(`
    INSERT INTO notes (user_id, course_id, lesson_id, content, updated_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id, course_id, lesson_id)
    DO UPDATE SET content = excluded.content, updated_at = excluded.updated_at
    WHERE excluded.updated_at > notes.updated_at
  `);
  if (body.notes && typeof body.notes === 'object') {
    for (const note of Object.values(body.notes)) {
      if (note?.courseId && note?.lessonId && note.content?.trim()) {
        upsertNote.run(
          user.id,
          note.courseId,
          note.lessonId,
          note.content,
          note.updatedAt || new Date().toISOString()
        );
      }
    }
  }

  if (body.lastVisited?.courseId && body.lastVisited?.lessonId) {
    db.prepare(`
      INSERT INTO last_visited (user_id, course_id, lesson_id, step_idx, updated_at)
      VALUES (?, ?, ?, ?, ?)
      ON CONFLICT(user_id)
      DO UPDATE SET course_id = excluded.course_id, lesson_id = excluded.lesson_id, step_idx = excluded.step_idx, updated_at = excluded.updated_at
      WHERE excluded.updated_at > last_visited.updated_at
    `).run(
      user.id,
      body.lastVisited.courseId,
      body.lastVisited.lessonId,
      Number(body.lastVisited.stepIdx || 0),
      body.lastVisited.updatedAt || new Date().toISOString()
    );
  }

  return loadSyncState(user.id);
});

app.post('/api/progress/toggle', async (request, reply) => {
  const user = getAuthUser(request);
  if (!user) return reply.code(401).send({ error: '로그인이 필요합니다.' });

  const body = (request.body || {}) as { courseId?: string; lessonId?: string; completed?: boolean };
  if (!body.courseId || !body.lessonId) {
    return reply.code(400).send({ error: 'courseId와 lessonId가 필요합니다.' });
  }

  if (body.completed === false) {
    db.prepare('DELETE FROM completed_lessons WHERE user_id = ? AND course_id = ? AND lesson_id = ?').run(
      user.id,
      body.courseId,
      body.lessonId
    );
  } else {
    db.prepare('INSERT OR IGNORE INTO completed_lessons (user_id, course_id, lesson_id) VALUES (?, ?, ?)').run(
      user.id,
      body.courseId,
      body.lessonId
    );
  }
  return { ok: true };
});

app.delete('/api/progress/:courseId', async (request, reply) => {
  const user = getAuthUser(request);
  if (!user) return reply.code(401).send({ error: '로그인이 필요합니다.' });
  const { courseId } = request.params as { courseId: string };
  db.prepare('DELETE FROM completed_lessons WHERE user_id = ? AND course_id = ?').run(user.id, courseId);
  return { ok: true };
});

app.post('/api/last-visited', async (request, reply) => {
  const user = getAuthUser(request);
  if (!user) return reply.code(401).send({ error: '로그인이 필요합니다.' });
  const body = (request.body || {}) as { courseId?: string; lessonId?: string; stepIdx?: number };
  if (!body.courseId || !body.lessonId) {
    return reply.code(400).send({ error: 'courseId와 lessonId가 필요합니다.' });
  }
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO last_visited (user_id, course_id, lesson_id, step_idx, updated_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id)
    DO UPDATE SET course_id = excluded.course_id, lesson_id = excluded.lesson_id, step_idx = excluded.step_idx, updated_at = excluded.updated_at
  `).run(user.id, body.courseId, body.lessonId, Number(body.stepIdx || 0), now);
  return { ok: true, updatedAt: now };
});

app.post('/api/bookmarks', async (request, reply) => {
  const user = getAuthUser(request);
  if (!user) return reply.code(401).send({ error: '로그인이 필요합니다.' });
  const body = (request.body || {}) as {
    id?: string;
    courseId?: string;
    lessonId?: string;
    stepIdx?: number;
    title?: string;
  };
  if (!body.courseId || !body.lessonId || !body.title) {
    return reply.code(400).send({ error: 'courseId, lessonId, title이 필요합니다.' });
  }

  const id = body.id || `${body.courseId}:${body.lessonId}:${Number(body.stepIdx || 0)}`;
  const now = new Date().toISOString();
  db.prepare(`
    INSERT INTO bookmarks (id, user_id, course_id, lesson_id, step_idx, title, created_at)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    ON CONFLICT(id)
    DO UPDATE SET title = excluded.title, created_at = excluded.created_at
  `).run(id, user.id, body.courseId, body.lessonId, Number(body.stepIdx || 0), body.title, now);

  return {
    bookmark: {
      id,
      courseId: body.courseId,
      lessonId: body.lessonId,
      stepIdx: Number(body.stepIdx || 0),
      title: body.title,
      createdAt: now
    }
  };
});

app.delete('/api/bookmarks/:id', async (request, reply) => {
  const user = getAuthUser(request);
  if (!user) return reply.code(401).send({ error: '로그인이 필요합니다.' });
  const { id } = request.params as { id: string };
  db.prepare('DELETE FROM bookmarks WHERE user_id = ? AND id = ?').run(user.id, id);
  return { ok: true };
});

app.put('/api/notes', async (request, reply) => {
  const user = getAuthUser(request);
  if (!user) return reply.code(401).send({ error: '로그인이 필요합니다.' });
  const body = (request.body || {}) as { courseId?: string; lessonId?: string; content?: string };
  if (!body.courseId || !body.lessonId) {
    return reply.code(400).send({ error: 'courseId와 lessonId가 필요합니다.' });
  }
  const content = (body.content || '').trim();
  const now = new Date().toISOString();

  if (!content) {
    db.prepare('DELETE FROM notes WHERE user_id = ? AND course_id = ? AND lesson_id = ?').run(
      user.id,
      body.courseId,
      body.lessonId
    );
    return { ok: true, deleted: true };
  }

  db.prepare(`
    INSERT INTO notes (user_id, course_id, lesson_id, content, updated_at)
    VALUES (?, ?, ?, ?, ?)
    ON CONFLICT(user_id, course_id, lesson_id)
    DO UPDATE SET content = excluded.content, updated_at = excluded.updated_at
  `).run(user.id, body.courseId, body.lessonId, content, now);

  return {
    note: {
      courseId: body.courseId,
      lessonId: body.lessonId,
      content,
      updatedAt: now
    }
  };
});

const port = Number(process.env.PORT || 4000);
const host = process.env.HOST || '0.0.0.0';

try {
  await app.listen({ port, host });
} catch (err) {
  app.log.error(err);
  process.exit(1);
}
