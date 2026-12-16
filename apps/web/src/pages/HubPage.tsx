import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COURSE_CATEGORIES, COURSE_MANIFESTS, getCategoryById, getCourseManifest } from '../courses/registry';
import { useStudy } from '../context/StudyContext';

interface HubPageProps {
  onOpenAuth: () => void;
}

export const HubPage: React.FC<HubPageProps> = ({ onOpenAuth }) => {
  const navigate = useNavigate();
  const { theme, toggleTheme, user, syncStatus, syncState, getCompletedSet } = useStudy();
  const [selectedCategory, setSelectedCategory] = useState<string>('all');

  const filteredCourses = useMemo(() => {
    if (selectedCategory === 'all') return COURSE_MANIFESTS;
    return COURSE_MANIFESTS.filter((c) => c.categoryId === selectedCategory);
  }, [selectedCategory]);

  const totalUnitsAll = COURSE_MANIFESTS.reduce((s, c) => s + c.unitCount, 0);
  const totalDoneAll = COURSE_MANIFESTS.reduce((s, c) => s + getCompletedSet(c.id).size, 0);
  const overallPct = totalUnitsAll > 0 ? Math.round((totalDoneAll / totalUnitsAll) * 100) : 0;

  const lastCourse = syncState.lastVisited ? getCourseManifest(syncState.lastVisited.courseId) : null;
  const noteList = Object.values(syncState.notes).sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));

  return (
    <div className="window">
      <header className="topbar">
        <div className="topbar__left">
          <a
            className="brand"
            href="#/"
            onClick={(e) => {
              e.preventDefault();
              setSelectedCategory('all');
            }}
          >
            <svg className="brand__logo" width="28" height="28" viewBox="0 0 32 32" fill="none">
              <defs>
                <linearGradient id="dhLogoGrad" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#4285f4" />
                  <stop offset="52%" stopColor="#6366f1" />
                  <stop offset="100%" stopColor="#06b6d4" />
                </linearGradient>
              </defs>
              <rect x="2" y="2" width="28" height="28" rx="9" fill="url(#dhLogoGrad)" />
              <path
                d="M16 6.8C16.7 12.1 19.9 15.3 25.2 16C19.9 16.7 16.7 19.9 16 25.2C15.3 19.9 12.1 16.7 6.8 16C12.1 15.3 15.3 12.1 16 6.8Z"
                fill="#ffffff"
              />
            </svg>
            <span className="brand__name">
              Diagram <span>Hub</span>
            </span>
            <span className="brand__sub">Personal Mastery Platform</span>
          </a>
        </div>

        <div className="topbar__actions">
          <button
            type="button"
            className={`sync-pill${user ? ' is-online' : ''}`}
            onClick={onOpenAuth}
            title="PC ↔ 모바일 진도·북마크·메모 동기화"
          >
            <span className="sync-pill__dot" />
            <span>
              {user
                ? `${user.displayName} · ${syncStatus === 'syncing' ? '동기화 중' : '동기화됨'}`
                : '동기화 로그인'}
            </span>
          </button>

          <button
            className="icon-btn"
            type="button"
            title="라이트/다크 테마 전환"
            aria-label="테마 전환"
            onClick={toggleTheme}
          >
            <svg
              width="17"
              height="17"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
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

      <main className="hub-page">
        <section className="hub-hero">
          <div>
            <span className="hub-hero__eyebrow">INTERACTIVE VISUAL LEARNING PLATFORM</span>
            <h1 className="hub-hero__title">
              복잡한 지식을 <span>움직이는 다이어그램</span>으로 마스터하세요
            </h1>
            <p className="hub-hero__desc">
              퀀트·네트워크·AI Agent·클라우드·영어 회화까지. 내가 공부하는 모든 분야를 카테고리별로 모아두고, PC와 모바일 어디서든 진도·북마크·메모를 이어서 학습할 수 있습니다.
            </p>
            <div className="hub-hero__stats">
              <div className="hub-stat">
                <span>전체 코스</span>
                <b>{COURSE_MANIFESTS.length}개</b>
              </div>
              <div className="hub-stat">
                <span>누적 완주</span>
                <b>
                  {totalDoneAll} / {totalUnitsAll} ({overallPct}%)
                </b>
              </div>
              <div className="hub-stat">
                <span>북마크 · 메모</span>
                <b>
                  {syncState.bookmarks.length} · {noteList.length}
                </b>
              </div>
            </div>
          </div>

          <div className="hub-continue">
            <div className="eyebrow">CONTINUE LEARNING</div>
            {syncState.lastVisited && lastCourse ? (
              <>
                <h2 className="hub-continue__title">{lastCourse.title}</h2>
                <p className="hub-continue__sub">
                  최근 학습 위치: 유닛 <b>{syncState.lastVisited.lessonId}</b> (STEP {syncState.lastVisited.stepIdx + 1})
                </p>
                <button
                  type="button"
                  className="btn-pop"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() =>
                    navigate(
                      `/course/${syncState.lastVisited!.courseId}?lesson=${encodeURIComponent(
                        syncState.lastVisited!.lessonId
                      )}&step=${syncState.lastVisited!.stepIdx}`
                    )
                  }
                >
                  <span>이어서 학습하기</span>
                  <span>→</span>
                </button>
              </>
            ) : (
              <>
                <h2 className="hub-continue__title">오늘의 첫 학습을 시작해 보세요</h2>
                <p className="hub-continue__sub">
                  퀀트 마스터 34유닛부터 네트워크·AI Agent·영어 회화·클라우드까지 바로 학습할 수 있습니다.
                </p>
                <button
                  type="button"
                  className="btn-pop"
                  style={{ width: '100%', justifyContent: 'center' }}
                  onClick={() => navigate('/course/quant')}
                >
                  <span>퀀트 마스터 코스 시작</span>
                  <span>→</span>
                </button>
              </>
            )}
          </div>
        </section>

        <div className="cat-bar">
          <div className="cat-pills" role="tablist" aria-label="코스 카테고리">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`cat-pill${selectedCategory === 'all' ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              <span>✨ 전체</span>
              <span className="cat-pill__cnt">{COURSE_MANIFESTS.length}</span>
            </button>
            {COURSE_CATEGORIES.map((cat) => {
              const cnt = COURSE_MANIFESTS.filter((c) => c.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={`cat-pill${selectedCategory === cat.id ? ' is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <span>
                    {cat.icon} {cat.name}
                  </span>
                  <span className="cat-pill__cnt">{cnt}</span>
                </button>
              );
            })}
          </div>
        </div>

        <section className="course-grid" aria-label="마스터 코스 목록">
          {filteredCourses.map((course) => {
            const cat = getCategoryById(course.categoryId);
            const doneCount = getCompletedSet(course.id).size;
            const pct = course.unitCount > 0 ? Math.round((doneCount / course.unitCount) * 100) : 0;

            return (
              <button
                key={course.id}
                type="button"
                className="course-card"
                onClick={() => navigate(`/course/${course.id}`)}
              >
                <span className="course-card__accent" style={{ background: course.accent }} />
                <div className="course-card__top">
                  <span className="course-card__cat">
                    {cat?.icon} {cat?.name}
                  </span>
                  <span className="course-card__badge">{course.badge}</span>
                </div>
                <h3 className="course-card__title">{course.title}</h3>
                <p className="course-card__sub">{course.description}</p>
                <div className="course-card__meta">
                  <span>
                    {course.moduleCount}모듈 · {course.unitCount}유닛
                  </span>
                  <span>
                    {doneCount}/{course.unitCount} 완료 ({pct}%)
                  </span>
                </div>
                <div className="bar">
                  <span style={{ width: `${pct}%`, background: course.accent }} />
                </div>
                <div className="course-card__foot">
                  <span>{course.mode === 'english' ? 'TTS 스튜디오 열기' : '다이어그램 코스 열기'}</span>
                  <span>→</span>
                </div>
              </button>
            );
          })}
        </section>

        <section className="hub-lower">
          <div className="hub-box">
            <div className="hub-box__head">
              <h3>📌 내 북마크 ({syncState.bookmarks.length})</h3>
              <span className="eyebrow">QUICK JUMP</span>
            </div>
            {syncState.bookmarks.length === 0 ? (
              <div className="hub-empty">
                레슨 상단의 <b>★ 북마크</b>를 누르면 중요 스텝이 여기에 모여 어느 기기에서든 바로 열 수 있습니다.
              </div>
            ) : (
              <ul className="hub-list">
                {syncState.bookmarks.slice(0, 6).map((bm) => {
                  const cm = getCourseManifest(bm.courseId);
                  return (
                    <li key={bm.id}>
                      <button
                        type="button"
                        className="hub-list__item"
                        onClick={() =>
                          navigate(
                            `/course/${bm.courseId}?lesson=${encodeURIComponent(bm.lessonId)}&step=${bm.stepIdx}`
                          )
                        }
                      >
                        <div>
                          <b>{bm.title}</b>
                          <small>
                            {cm?.title || bm.courseId} · STEP {bm.stepIdx + 1}
                          </small>
                        </div>
                        <span>→</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="hub-box">
            <div className="hub-box__head">
              <h3>📝 최근 학습 메모 ({noteList.length})</h3>
              <span className="eyebrow">SYNCED NOTES</span>
            </div>
            {noteList.length === 0 ? (
              <div className="hub-empty">
                각 레슨 우측의 <b>내 학습 메모</b>에 정리한 내용이 여기에 표시되며 로그인 시 자동 동기화됩니다.
              </div>
            ) : (
              <ul className="hub-list">
                {noteList.slice(0, 6).map((note) => {
                  const cm = getCourseManifest(note.courseId);
                  return (
                    <li key={`${note.courseId}:${note.lessonId}`}>
                      <button
                        type="button"
                        className="hub-list__item"
                        onClick={() =>
                          navigate(`/course/${note.courseId}?lesson=${encodeURIComponent(note.lessonId)}&step=0`)
                        }
                      >
                        <div style={{ minWidth: 0 }}>
                          <b style={{ display: 'block', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                            {note.content}
                          </b>
                          <small>
                            {cm?.title || note.courseId} · 유닛 {note.lessonId}
                          </small>
                        </div>
                        <span>→</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
