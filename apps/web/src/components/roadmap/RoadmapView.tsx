import React, { useMemo, useState } from 'react';
import type { CourseManifest, CourseModule, ReferenceItem } from '@diagram-hub/shared';

interface RoadmapViewProps {
  manifest: CourseManifest;
  modules: CourseModule[];
  references: ReferenceItem[];
  completed: Set<string>;
  onJumpToLessonId: (lessonId: string) => void;
}

export const RoadmapView: React.FC<RoadmapViewProps> = ({
  manifest,
  modules,
  references,
  completed,
  onJumpToLessonId
}) => {
  const [activeCat, setActiveCat] = useState('전체');

  const cats = useMemo(() => {
    const unique = Array.from(new Set(references.map((r) => r.cat)));
    return ['전체', ...unique];
  }, [references]);

  const filteredRefs = useMemo(() => {
    if (activeCat === '전체') return references;
    return references.filter((r) => r.cat === activeCat);
  }, [references, activeCat]);

  const totalUnits = modules.reduce((acc, m) => acc + m.lessons.length, 0);

  return (
    <div className="subpage__inner">
      <div className="page-head">
        <div>
          <div className="crumb">COMPLETE {totalUnits}-UNIT MASTERPLAN &amp; VERIFIED LITERATURE</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            {manifest.title} 전체 지도 &amp; 핵심 참고 문헌
          </h1>
          <p className="subtitle">
            유닛을 클릭하면 해당 인터랙티브 레슨으로 바로 이동합니다. 학습 완료 여부가 실시간으로 반영됩니다.
          </p>
        </div>
      </div>

      <div className="rm-grid">
        {modules.map((mod) => {
          const doneCnt = mod.lessons.filter((l) => completed.has(l.id)).length;
          return (
            <section className="card rm-card" key={mod.id}>
              <div className="rm-card__head">
                <span className="mod-dot" style={{ background: mod.color, width: 10, height: 10 }} />
                <h3>
                  {mod.code} · {mod.title}
                </h3>
                <span className="rm-card__cnt">
                  {doneCnt}/{mod.lessons.length}
                </span>
              </div>
              <ul className="rm-list">
                {mod.lessons.map((l) => {
                  const done = completed.has(l.id);
                  return (
                    <li key={l.id}>
                      <button
                        type="button"
                        className={`rm-item${done ? ' is-done' : ''}`}
                        onClick={() => onJumpToLessonId(l.id)}
                      >
                        <span className="rm-chk">{done ? '✓' : l.unit || '•'}</span>
                        <span>{l.title}</span>
                        <span className="rm-go">→</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>

      {references.length > 0 && (
        <section className="card paper-lib">
          <div className="paper-lib__head">
            <div>
              <div className="eyebrow">RECOMMENDED PAPERS · RFC · STANDARD DOCS</div>
              <h2 style={{ fontSize: 18, marginTop: 4 }}>
                핵심 참고 문헌 &amp; 표준 가이드 ({filteredRefs.length}건)
              </h2>
            </div>
            <div className="paper-pills">
              {cats.map((c) => (
                <button
                  key={c}
                  type="button"
                  className={`pill${c === activeCat ? ' is-on' : ''}`}
                  onClick={() => setActiveCat(c)}
                >
                  {c}
                </button>
              ))}
            </div>
          </div>

          <div className="paper-grid">
            {filteredRefs.map((p, idx) => (
              <article className="paper-card" key={`${p.title}-${idx}`}>
                <div className="paper-card__top">
                  <span className="chapter chapter--blue">{p.stage}</span>
                  <span className="mono-yr">{p.year}</span>
                </div>
                <h3>{p.title}</h3>
                <div className="paper-card__meta">
                  {p.authors} · <i>{p.venue}</i>
                </div>
                <p>{p.note}</p>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
