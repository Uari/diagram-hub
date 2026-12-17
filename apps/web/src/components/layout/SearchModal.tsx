import React, { useEffect, useMemo, useRef, useState } from 'react';
import type { CourseModule } from '@diagram-hub/shared';

interface SearchHit {
  title: string;
  sub: string;
  badge: string;
  lessonIdx: number;
  stepIdx: number;
}

interface SearchModalProps {
  open: boolean;
  onClose: () => void;
  modules: CourseModule[];
  placeholder: string;
  onSelect: (lessonIdx: number, stepIdx: number) => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  open,
  onClose,
  modules,
  placeholder,
  onSelect
}) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!open) return;
    setQuery('');
    const t = window.setTimeout(() => inputRef.current?.focus(), 20);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const flatLessons = useMemo(() => {
    const arr: { module: CourseModule; lesson: CourseModule['lessons'][number] }[] = [];
    modules.forEach((m) => m.lessons.forEach((l) => arr.push({ module: m, lesson: l })));
    return arr;
  }, [modules]);

  const hits = useMemo(() => {
    const term = query.trim().toLowerCase();
    const result: SearchHit[] = [];
    flatLessons.forEach(({ module, lesson }, lessonIdx) => {
      const lessonBlob = `${module.code} ${module.title} ${lesson.title} ${lesson.subtitle}`.toLowerCase();
      if (!term || lessonBlob.includes(term)) {
        result.push({
          title: `${lesson.unit ? `${lesson.unit} · ` : ''}${lesson.title}`,
          sub: `${module.code} · ${lesson.subtitle}`,
          badge: `${lesson.steps.length}단계`,
          lessonIdx,
          stepIdx: 0
        });
      }
      if (term) {
        lesson.steps.forEach((st, stepIdx) => {
          const glossText = (st.glossary || []).map((g) => `${g.term} ${g.easy} ${g.examTip || ''}`).join(' ');
          const stBlob = `${st.short} ${st.title} ${st.body} ${st.paper || ''} ${glossText}`.toLowerCase();
          if (stBlob.includes(term)) {
            result.push({
              title: `${st.short} — ${st.title}`,
              sub: `${module.code} › ${lesson.title}`,
              badge: `STEP ${stepIdx + 1}`,
              lessonIdx,
              stepIdx
            });
          }
        });
      }
    });
    return result.slice(0, 16);
  }, [flatLessons, query]);

  if (!open) return null;

  return (
    <div className="modal">
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__dialog" role="dialog" aria-modal="true" aria-label="레슨 빠른 검색">
        <div className="modal__bar">
          <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
            <circle cx="11" cy="11" r="7" />
            <path d="M20 20l-3.5-3.5" />
          </svg>
          <input
            ref={inputRef}
            className="modal__input"
            type="text"
            placeholder={placeholder}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
          <button
            type="button"
            className="btn-ghost"
            style={{ height: 28, padding: '0 10px', fontSize: 11 }}
            onClick={onClose}
          >
            ESC
          </button>
        </div>
        <div className="modal__list">
          {hits.length === 0 ? (
            <div style={{ padding: 28, textAlign: 'center', color: 'var(--muted)' }}>
              검색 결과가 없습니다. 다른 키워드를 입력해 보세요.
            </div>
          ) : (
            hits.map((h, i) => (
              <button
                key={`${h.lessonIdx}-${h.stepIdx}-${i}`}
                type="button"
                className="modal__item"
                onClick={() => {
                  onClose();
                  onSelect(h.lessonIdx, h.stepIdx);
                }}
              >
                <div>
                  <b>{h.title}</b>
                  <small>{h.sub}</small>
                </div>
                <span className="modal__badge">{h.badge}</span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
