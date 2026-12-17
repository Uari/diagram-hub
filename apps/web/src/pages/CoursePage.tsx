import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import type { CoursePlugin } from '../courses/types';
import { loadCoursePlugin } from '../courses/registry';
import { useStudy } from '../context/StudyContext';
import { DiagramStage } from '../components/stage/DiagramStage';
import { EnglishStudio } from '../components/english/EnglishStudio';
import { RoadmapView } from '../components/roadmap/RoadmapView';
import { SearchModal } from '../components/layout/SearchModal';
import { StudyPanel } from '../components/study/StudyPanel';
import { BookmarkIcon, BrandMark, CheckCircleIcon } from '../components/icons/Icons';

interface CoursePageProps {
  onOpenAuth: () => void;
}

const SPEEDS = [0.6, 1.0, 1.6];

export const CoursePage: React.FC<CoursePageProps> = ({ onOpenAuth }) => {
  const { courseId = 'quant' } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const {
    theme,
    toggleTheme,
    user,
    syncStatus,
    markCompleted,
    resetCourseProgress,
    setLastVisited,
    toggleBookmark,
    isBookmarked,
    getCompletedSet
  } = useStudy();

  const [plugin, setPlugin] = useState<CoursePlugin | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<'course' | 'lab' | 'roadmap'>('course');
  const [lessonIdx, setLessonIdx] = useState(0);
  const [stepIdx, setStepIdx] = useState(0);
  const [openModules, setOpenModules] = useState<Set<string>>(new Set());
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [autoStep, setAutoStep] = useState(false);
  const [speed, setSpeed] = useState(1.0);

  const guideTouchStart = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setActiveTab('course');
    setAutoStep(false);
    loadCoursePlugin(courseId).then((loaded) => {
      if (!active) return;
      setPlugin(loaded);
      setLoading(false);
      if (loaded) {
        const flat: { modId: string; lessonId: string; stepsLen: number }[] = [];
        loaded.modules.forEach((m) =>
          m.lessons.forEach((l) => flat.push({ modId: m.id, lessonId: l.id, stepsLen: l.steps.length }))
        );
        const qLesson = searchParams.get('lesson');
        const qStep = Number(searchParams.get('step') || '0');
        let initL = 0;
        if (qLesson) {
          const found = flat.findIndex((x) => x.lessonId === qLesson);
          if (found >= 0) initL = found;
        }
        const initS = Math.max(0, Math.min((flat[initL]?.stepsLen || 1) - 1, Number.isNaN(qStep) ? 0 : qStep));
        setLessonIdx(initL);
        setStepIdx(initS);
        const initialOpen = new Set<string>(loaded.modules.slice(0, 2).map((m) => m.id));
        if (flat[initL]) initialOpen.add(flat[initL].modId);
        setOpenModules(initialOpen);
      }
    });
    return () => {
      active = false;
    };
  }, [courseId]);

  const allLessons = useMemo(() => {
    if (!plugin) return [];
    const list: { module: CoursePlugin['modules'][number]; lesson: CoursePlugin['modules'][number]['lessons'][number] }[] = [];
    plugin.modules.forEach((mod) => {
      mod.lessons.forEach((lesson) => list.push({ module: mod, lesson }));
    });
    return list;
  }, [plugin]);

  const currentEntry = allLessons[lessonIdx];
  const currentStep = currentEntry?.lesson.steps[stepIdx];
  const completedSet = getCompletedSet(courseId);

  useEffect(() => {
    document.body.classList.toggle('is-drawer', drawerOpen);
    return () => {
      document.body.classList.remove('is-drawer');
    };
  }, [drawerOpen]);

  // Mark lesson done on final step + save lastVisited
  useEffect(() => {
    if (!plugin || !currentEntry) return;
    const total = currentEntry.lesson.steps.length;
    setLastVisited(courseId, currentEntry.lesson.id, stepIdx);
    if (stepIdx === total - 1 && !completedSet.has(currentEntry.lesson.id)) {
      markCompleted(courseId, currentEntry.lesson.id, true);
    }
    setSearchParams(
      { lesson: currentEntry.lesson.id, step: String(stepIdx) },
      { replace: true }
    );
  }, [courseId, currentEntry?.lesson.id, stepIdx]);

  const goToLesson = useCallback(
    (nextLIdx: number, nextSIdx = 0) => {
      if (!allLessons.length) return;
      const clampedL = Math.max(0, Math.min(allLessons.length - 1, nextLIdx));
      const entry = allLessons[clampedL];
      const clampedS = Math.max(0, Math.min(entry.lesson.steps.length - 1, nextSIdx));
      setLessonIdx(clampedL);
      setStepIdx(clampedS);
      setOpenModules((prev) => new Set(prev).add(entry.module.id));
    },
    [allLessons]
  );

  const nextStep = useCallback(() => {
    if (!currentEntry) return;
    const total = currentEntry.lesson.steps.length;
    if (stepIdx < total - 1) {
      setStepIdx(stepIdx + 1);
    } else if (lessonIdx < allLessons.length - 1) {
      goToLesson(lessonIdx + 1, 0);
    } else {
      setAutoStep(false);
      goToLesson(0, 0);
    }
  }, [allLessons.length, currentEntry, goToLesson, lessonIdx, stepIdx]);

  const prevStep = useCallback(() => {
    if (stepIdx > 0) {
      setStepIdx(stepIdx - 1);
    } else if (lessonIdx > 0) {
      const prevLesson = allLessons[lessonIdx - 1].lesson;
      goToLesson(lessonIdx - 1, prevLesson.steps.length - 1);
    }
  }, [allLessons, goToLesson, lessonIdx, stepIdx]);

  // Auto-step timer
  useEffect(() => {
    if (!autoStep || activeTab !== 'course') return;
    const id = window.setInterval(() => {
      nextStep();
    }, Math.round(5200 / speed));
    return () => window.clearInterval(id);
  }, [autoStep, activeTab, speed, nextStep]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (searchOpen) return;

      if (e.key === '/' || ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k')) {
        e.preventDefault();
        setSearchOpen(true);
      } else if (activeTab === 'course' && e.key === 'ArrowRight') {
        e.preventDefault();
        setAutoStep(false);
        nextStep();
      } else if (activeTab === 'course' && e.key === 'ArrowLeft') {
        e.preventDefault();
        setAutoStep(false);
        prevStep();
      } else if (activeTab === 'course' && e.key === ' ') {
        e.preventDefault();
        setAutoStep((v) => !v);
      } else if (e.key === 'Escape') {
        setDrawerOpen(false);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [activeTab, nextStep, prevStep, searchOpen]);

  if (loading) {
    return (
      <div className="hub-page" style={{ textAlign: 'center', paddingTop: 90 }}>
        <h2 style={{ color: 'var(--ink)' }}>코스를 불러오는 중…</h2>
      </div>
    );
  }

  if (!plugin || !currentEntry || !currentStep) {
    return (
      <div className="hub-page" style={{ textAlign: 'center', paddingTop: 90 }}>
        <h2>요청한 코스를 찾을 수 없습니다.</h2>
        <button type="button" className="btn-pop" onClick={() => navigate('/')}>
          Diagram Hub 홈으로 돌아가기
        </button>
      </div>
    );
  }

  const { manifest, modules, references, LabComponent } = plugin;
  const totalSteps = currentEntry.lesson.steps.length;
  const fillPct = totalSteps > 1 ? (stepIdx / (totalSteps - 1)) * 100 : 100;
  const donePct = allLessons.length > 0 ? Math.round((completedSet.size / allLessons.length) * 100) : 0;
  const isLastStep = stepIdx === totalSteps - 1;
  const isLastLesson = lessonIdx === allLessons.length - 1;

  const nextLabel = !isLastStep
    ? `다음: ${currentEntry.lesson.steps[stepIdx + 1].short}`
    : !isLastLesson
      ? `다음 레슨: ${allLessons[lessonIdx + 1].lesson.title}`
      : '전체 로드맵 완주! 처음으로';

  const ratio = (stepIdx + 1) / totalSteps;
  const hitCount = Math.max(1, Math.ceil(ratio * currentEntry.lesson.goals.length));
  const bookmarked = isBookmarked(courseId, currentEntry.lesson.id, stepIdx);

  return (
    <>
      <div className="drawer-backdrop" onClick={() => setDrawerOpen(false)} />

      <div className="window">
        <header className="topbar">
          <div className="topbar__left">
            <button
              className="menu-btn"
              type="button"
              aria-label="목차 열기"
              onClick={() => setDrawerOpen((v) => !v)}
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>

            <button type="button" className="hub-back-btn" onClick={() => navigate('/')}>
              ← Hub
            </button>

            <a
              className="brand"
              href="#top"
              onClick={(e) => {
                e.preventDefault();
                setAutoStep(false);
                setActiveTab('course');
                goToLesson(0, 0);
              }}
            >
              <BrandMark className="brand__logo" size={24} />
              <span className="brand__name">
                {manifest.shortTitle}
              </span>
              <span className="brand__sub">{allLessons.length}유닛</span>
            </a>
          </div>

          <nav className="top-nav" aria-label="코스 섹션">
            <button
              type="button"
              className={`top-nav__btn${activeTab === 'course' ? ' is-active' : ''}`}
              onClick={() => setActiveTab('course')}
            >
              {manifest.mode === 'english' ? '회화 스튜디오' : '인터랙티브 코스'}
            </button>
            {LabComponent && (
              <button
                type="button"
                className={`top-nav__btn${activeTab === 'lab' ? ' is-active' : ''}`}
                onClick={() => {
                  setAutoStep(false);
                  setActiveTab('lab');
                }}
              >
                {manifest.labLabel}
              </button>
            )}
            <button
              type="button"
              className={`top-nav__btn${activeTab === 'roadmap' ? ' is-active' : ''}`}
              onClick={() => {
                setAutoStep(false);
                setActiveTab('roadmap');
              }}
            >
              {manifest.roadmapLabel}
            </button>
          </nav>

          <div className="topbar__actions">
            <button className="search-btn" type="button" onClick={() => setSearchOpen(true)}>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <circle cx="11" cy="11" r="7" />
                <path d="M20 20l-3.5-3.5" />
              </svg>
              <span>개념·유닛 빠른 검색…</span>
              <kbd>/</kbd>
            </button>

            <button
              type="button"
              className={`sync-pill${user ? ' is-online' : ''}`}
              onClick={onOpenAuth}
              title="PC ↔ 모바일 동기화"
            >
              <span className="sync-pill__dot" />
              <span className="sync-pill__text">{user ? (syncStatus === 'syncing' ? '동기화' : user.displayName) : '로그인'}</span>
            </button>

            <button
              className="icon-btn"
              type="button"
              title="라이트/다크 테마 전환"
              aria-label="테마 전환"
              onClick={toggleTheme}
            >
              <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                {theme === 'dark' ? (
                  <>
                    <circle cx="12" cy="12" r="4.5" />
                    <path d="M12 2v2.5M12 19.5V22M4.93 4.93l1.77 1.77M17.3 17.3l1.77 1.77M2 12h2.5M19.5 12H22M4.93 19.07l1.77-1.77M17.3 6.7l1.77-1.77" />
                  </>
                ) : (
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                )}
              </svg>
            </button>
          </div>
        </header>

        {/* Tab 1: Interactive Course */}
        {activeTab === 'course' && (
          <div className="body">
            <aside className="sidebar">
              <div className="tree-root">
                <span>마스터 커리큘럼</span>
                <span className="tree-root__meta">
                  {modules.length}모듈 · {allLessons.length}유닛
                </span>
              </div>

              <nav className="course" aria-label="코스 커리큘럼">
                {modules.map((mod) => {
                  const isOpen = openModules.has(mod.id);
                  const doneInMod = mod.lessons.filter((l) => completedSet.has(l.id)).length;
                  return (
                    <div key={mod.id} className={`mod${isOpen ? ' is-open' : ''}`}>
                      <button
                        type="button"
                        className="mod__head"
                        onClick={() => {
                          setOpenModules((prev) => {
                            const next = new Set(prev);
                            if (next.has(mod.id)) next.delete(mod.id);
                            else next.add(mod.id);
                            return next;
                          });
                        }}
                      >
                        <svg className="mod__chev" width="12" height="12" viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="M4 2.5L8 6L4 9.5" />
                        </svg>
                        <span className="mod-dot" style={{ background: mod.color, boxShadow: `0 0 8px ${mod.color}66` }} />
                        <span className="mod__title">
                          {mod.code} · {mod.title}
                        </span>
                        <span className="mod__count">
                          {doneInMod}/{mod.lessons.length}
                        </span>
                      </button>

                      <div className="mod__body">
                        <div className="mod__clip">
                          <ul className="mod__lessons">
                            {mod.lessons.map((lesson) => {
                              const gIdx = allLessons.findIndex((x) => x.lesson.id === lesson.id);
                              const isCurrent = gIdx === lessonIdx;
                              const isDone = completedSet.has(lesson.id);
                              return (
                                <li
                                  key={lesson.id}
                                  className={`lesson${isCurrent ? ' is-current' : ''}${isDone ? ' is-done' : ''}`}
                                >
                                  <button
                                    type="button"
                                    className="lesson__btn"
                                    onClick={() => {
                                      goToLesson(gIdx, 0);
                                      setDrawerOpen(false);
                                    }}
                                  >
                                    <span className="lesson__mark">{isDone ? '✓' : isCurrent ? '●' : '○'}</span>
                                    <span className="lesson__title">
                                      {lesson.unit ? `${lesson.unit} · ` : ''}
                                      {lesson.title}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </nav>

              <section className="card progress">
                <div className="progress__head">
                  <span className="eyebrow">학습 진행률</span>
                  <span className="progress__pct">{donePct}%</span>
                </div>
                <div className="bar">
                  <span style={{ width: `${donePct}%` }} />
                </div>
                <div className="progress__meta">
                  <span>
                    {completedSet.size} / {allLessons.length} 유닛 완료
                  </span>
                  <button
                    type="button"
                    style={{ textDecoration: 'underline', color: 'var(--muted)' }}
                    onClick={() => resetCourseProgress(courseId)}
                  >
                    초기화
                  </button>
                </div>
              </section>
            </aside>

            <main className="sheet">
              <div className="lesson-head">
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
                  <div className="crumb">
                    {currentEntry.module.code} <span>›</span> {currentEntry.module.title}
                  </div>
                  <div className="lesson-actions">
                    <button
                      type="button"
                      className={`pill-action${bookmarked ? ' is-on' : ''}`}
                      onClick={() =>
                        toggleBookmark(
                          courseId,
                          currentEntry.lesson.id,
                          stepIdx,
                          `${currentEntry.lesson.title} — ${currentStep.short}`
                        )
                      }
                    >
                      <BookmarkIcon filled={bookmarked} size={13} />
                      <span>{bookmarked ? '북마크됨' : '북마크'}</span>
                    </button>
                    <button
                      type="button"
                      className={`pill-action${completedSet.has(currentEntry.lesson.id) ? ' is-on' : ''}`}
                      onClick={() =>
                        markCompleted(courseId, currentEntry.lesson.id, !completedSet.has(currentEntry.lesson.id))
                      }
                    >
                      <CheckCircleIcon checked={completedSet.has(currentEntry.lesson.id)} size={13} />
                      <span>{completedSet.has(currentEntry.lesson.id) ? '완료됨' : '완료 표시'}</span>
                    </button>
                  </div>
                </div>
                <div className="lesson-head__row">
                  <h1 className="title">{currentEntry.lesson.title}</h1>
                  <div className="tags">
                    {currentEntry.lesson.tags.map((t, i) => (
                      <span key={i} className={`tag tag--${t.tone}`}>
                        {t.text}
                      </span>
                    ))}
                  </div>
                </div>
                <p className="subtitle">{currentEntry.lesson.subtitle}</p>
              </div>

              {currentStep.english ? (
                <EnglishStudio data={currentStep.english} hud={currentStep.hud} />
              ) : (
                <DiagramStage
                  diagram={currentStep.diagram}
                  hud={currentStep.hud}
                  legend={currentEntry.lesson.legend}
                  autoStep={autoStep}
                  onToggleAutoStep={() => setAutoStep((v) => !v)}
                  speed={speed}
                  onCycleSpeed={() => {
                    const next = (SPEEDS.indexOf(speed) + 1) % SPEEDS.length;
                    setSpeed(SPEEDS[next]);
                  }}
                />
              )}

              <section className="card timeline" aria-label="단계 타임라인">
                <div className="timeline__head">
                  <span className="eyebrow">STEP TIMELINE</span>
                  <span className="timeline__count">
                    STEP {stepIdx + 1} / {totalSteps}
                  </span>
                </div>
                <div className="timeline__track" style={{ '--n': totalSteps } as React.CSSProperties}>
                  <div className="timeline__rail">
                    <span style={{ width: `${fillPct}%` }} />
                  </div>
                  <ol className="timeline__steps">
                    {currentEntry.lesson.steps.map((st, idx) => (
                      <li
                        key={idx}
                        className={idx < stepIdx ? 'is-done' : idx === stepIdx ? 'is-current' : ''}
                      >
                        <button type="button" onClick={() => setStepIdx(idx)}>
                          <span className="timeline__dot">{idx < stepIdx ? '✓' : idx + 1}</span>
                          <span className="timeline__label">{st.short}</span>
                        </button>
                      </li>
                    ))}
                  </ol>
                </div>
              </section>
            </main>

            <aside className="rail">
              <section
                className="card guide"
                onTouchStart={(e) => {
                  if (e.touches.length === 1) {
                    guideTouchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
                  }
                }}
                onTouchEnd={(e) => {
                  if (!guideTouchStart.current || e.changedTouches.length !== 1) return;
                  const dx = e.changedTouches[0].clientX - guideTouchStart.current.x;
                  const dy = e.changedTouches[0].clientY - guideTouchStart.current.y;
                  guideTouchStart.current = null;
                  if (Math.abs(dx) > 65 && Math.abs(dx) > Math.abs(dy) * 1.5) {
                    setAutoStep(false);
                    if (dx < 0) nextStep();
                    else prevStep();
                  }
                }}
              >
                <div className="guide__meta">
                  <span className="eyebrow">
                    STEP {stepIdx + 1} OF {totalSteps}
                  </span>
                  <span className={`chapter chapter--${currentStep.badgeTone || 'sand'}`}>
                    {currentStep.badge || 'STEP'}
                  </span>
                </div>

                <div className="guide__content is-anim" key={`${currentEntry.lesson.id}-${stepIdx}`}>
                  <h2 className="guide__title">{currentStep.title}</h2>
                  <div className="guide__body" dangerouslySetInnerHTML={{ __html: currentStep.body }} />

                  {currentStep.callout && (
                    <div className={`callout callout--${currentStep.callout.tone}`}>
                      <div className="callout__icon">{currentStep.callout.icon}</div>
                      <div>
                        <div className="callout__title">{currentStep.callout.title}</div>
                        <p>{currentStep.callout.text}</p>
                      </div>
                    </div>
                  )}

                  {currentStep.glossary && currentStep.glossary.length > 0 && (
                    <div className="glossary-box">
                      <div className="eyebrow">어려운 용어 개념정리</div>
                      <dl className="glossary-list">
                        {currentStep.glossary.map((g, idx) => (
                          <div key={idx} className="glossary-item">
                            <dt className="glossary-term">{g.term}</dt>
                            <dd className="glossary-easy">{g.easy}</dd>
                            {g.analogy && (
                              <dd className="glossary-meta">
                                <b>비유</b> {g.analogy}
                              </dd>
                            )}
                            {g.examTip && (
                              <dd className="glossary-meta glossary-meta--tip">
                                <b>핵심</b> {g.examTip}
                              </dd>
                            )}
                          </div>
                        ))}
                      </dl>
                    </div>
                  )}

                  {currentStep.changes && currentStep.changes.length > 0 && (
                    <div className="changes">
                      <div className="eyebrow">이 단계의 핵심 변화</div>
                      <ul>
                        {currentStep.changes.map((c, idx) => {
                          const sym = c.type === 'add' ? '+' : c.type === 'del' ? '−' : '~';
                          return (
                            <li key={idx} className={`chg chg--${c.type}`}>
                              <b>{sym}</b>
                              <span>{c.text}</span>
                            </li>
                          );
                        })}
                      </ul>
                    </div>
                  )}

                  {currentStep.paper && (
                    <div className="paper-ref" dangerouslySetInnerHTML={{ __html: currentStep.paper }} />
                  )}
                </div>

                <div className="guide__nav">
                  <button
                    className="btn-ghost"
                    type="button"
                    disabled={stepIdx === 0 && lessonIdx === 0}
                    onClick={() => {
                      setAutoStep(false);
                      prevStep();
                    }}
                  >
                    ← 이전
                  </button>
                  <button
                    className="btn-pop btn-next"
                    type="button"
                    onClick={() => {
                      setAutoStep(false);
                      nextStep();
                    }}
                  >
                    <span>{nextLabel}</span>
                    <span>→</span>
                  </button>
                </div>

                <div className="guide__hint">
                  <kbd>←</kbd>
                  <kbd>→</kbd> 이동 · <kbd>Space</kbd> 자동진행 · <kbd>/</kbd> 검색
                </div>
              </section>

              <section className="card goals">
                <div className="eyebrow">이 유닛의 학습 목표</div>
                <ul>
                  {currentEntry.lesson.goals.map((g, i) => {
                    const hit = i < hitCount;
                    return (
                      <li key={i} className={hit ? 'is-hit' : ''}>
                        <span className="check">{hit ? '✓' : ''}</span>
                        <span>{g}</span>
                      </li>
                    );
                  })}
                </ul>
              </section>

              <StudyPanel courseId={courseId} lessonId={currentEntry.lesson.id} />
            </aside>
          </div>
        )}

        {/* Tab 2: Course Lab */}
        {activeTab === 'lab' && LabComponent && (
          <div className="subpage">
            <div className="subpage__inner">
              <LabComponent />
            </div>
          </div>
        )}

        {/* Tab 3: Roadmap & References */}
        {activeTab === 'roadmap' && (
          <div className="subpage">
            <RoadmapView
              manifest={manifest}
              modules={modules}
              references={references}
              completed={completedSet}
              onJumpToLessonId={(id) => {
                const idx = allLessons.findIndex((x) => x.lesson.id === id);
                if (idx >= 0) {
                  setActiveTab('course');
                  goToLesson(idx, 0);
                }
              }}
            />
          </div>
        )}
      </div>

      {/* Mobile Bottom Tab Bar */}
      <nav className="mobile-tabs" aria-label="모바일 하단 메뉴">
        <button
          type="button"
          className={`mobile-tabs__btn${activeTab === 'course' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('course')}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <rect x="3" y="4" width="18" height="14" rx="2" />
            <path d="M8 21h8M12 18v3" />
          </svg>
          <span>{manifest.mode === 'english' ? '스튜디오' : '코스'}</span>
        </button>
        {LabComponent && (
          <button
            type="button"
            className={`mobile-tabs__btn${activeTab === 'lab' ? ' is-active' : ''}`}
            onClick={() => setActiveTab('lab')}
          >
            <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 3h6M10 3v6.5L5.2 18a2 2 0 0 0 1.7 3h10.2a2 2 0 0 0 1.7-3L14 9.5V3" />
            </svg>
            <span>{manifest.labLabel}</span>
          </button>
        )}
        <button
          type="button"
          className={`mobile-tabs__btn${activeTab === 'roadmap' ? ' is-active' : ''}`}
          onClick={() => setActiveTab('roadmap')}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
            <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
          </svg>
          <span>로드맵</span>
        </button>
      </nav>

      <SearchModal
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        modules={modules}
        placeholder={manifest.searchPlaceholder}
        onSelect={(lIdx, sIdx) => {
          setActiveTab('course');
          goToLesson(lIdx, sIdx);
        }}
      />
    </>
  );
};
