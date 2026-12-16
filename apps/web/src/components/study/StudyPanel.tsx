import React, { useEffect, useRef, useState } from 'react';
import { useStudy } from '../../context/StudyContext';

interface StudyPanelProps {
  courseId: string;
  lessonId: string;
}

export const StudyPanel: React.FC<StudyPanelProps> = ({ courseId, lessonId }) => {
  const { getNote, saveNote, user } = useStudy();
  const [draft, setDraft] = useState(() => getNote(courseId, lessonId));
  const [savedLabel, setSavedLabel] = useState('');
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    setDraft(getNote(courseId, lessonId));
    setSavedLabel('');
  }, [courseId, lessonId, getNote]);

  const handleChange = (val: string) => {
    setDraft(val);
    setSavedLabel('저장 중…');
    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      saveNote(courseId, lessonId, val);
      setSavedLabel(user ? '서버 동기화됨' : '로컬 저장됨');
    }, 450);
  };

  return (
    <section className="card note-card">
      <div className="note-card__head">
        <span className="eyebrow">내 학습 메모</span>
        <span className="note-card__status">{savedLabel || (user ? '동기화 켜짐' : '로컬 저장')}</span>
      </div>
      <textarea
        className="note-textarea"
        placeholder="핵심 요약, 암기할 표현, 실무 적용 아이디어를 적어두세요. 자동 저장됩니다."
        value={draft}
        onChange={(e) => handleChange(e.target.value)}
      />
    </section>
  );
};
