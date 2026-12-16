import React, { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { COURSE_CATEGORIES, COURSE_MANIFESTS, getCategoryById, getCourseManifest } from '../courses/registry';
import { useStudy } from '../context/StudyContext';
import { BookmarkIcon, BrandMark, CategoryIcon, NoteIcon } from '../components/icons/Icons';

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
    <div className="window window--hub">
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
            <BrandMark className="brand__logo" size={26} />
            <span className="brand__name">
              Diagram <span>Hub</span>
            </span>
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
            <span className="sync-pill__text">
              {user
                ? syncStatus === 'syncing'
                  ? '동기화 중'
                  : user.displayName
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
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.9"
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
        <section className="hub-header">
          <div>
            <h1 className="hub-header__title">학습 아카이브</h1>
            <p className="hub-header__desc">
              퀀트·네트워크·AI Agent·클라우드·영어 회화를 다이어그램과 실습 중심으로 정리한 개인 학습 공간입니다.
            </p>
          </div>

          <div className="hub-metrics">
            <div className="hub-metric">
              <span>코스</span>
              <b>{COURSE_MANIFESTS.length}</b>
            </div>
            <div className="hub-metric">
              <span>진도율</span>
              <b>{overallPct}%</b>
            </div>
            <div className="hub-metric">
              <span>완료 유닛</span>
              <b>
                {totalDoneAll}/{totalUnitsAll}
              </b>
            </div>
          </div>
        </section>

        {syncState.lastVisited && lastCourse && (
          <section className="continue-bar" aria-label="최근 학습 이어하기">
            <div className="continue-bar__info">
              <div className="continue-bar__label">최근 학습</div>
              <div className="continue-bar__title">
                {lastCourse.title}
                <span>
                  {syncState.lastVisited.lessonId} · Step {syncState.lastVisited.stepIdx + 1}
                </span>
              </div>
            </div>
            <button
              type="button"
              className="btn-pop"
              onClick={() =>
                navigate(
                  `/course/${syncState.lastVisited!.courseId}?lesson=${encodeURIComponent(
                    syncState.lastVisited!.lessonId
                  )}&step=${syncState.lastVisited!.stepIdx}`
                )
              }
            >
              <span>이어서 보기</span>
              <span aria-hidden="true">→</span>
            </button>
          </section>
        )}

        <div className="cat-bar">
          <div className="cat-tabs" role="tablist" aria-label="코스 카테고리">
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === 'all'}
              className={`cat-tab${selectedCategory === 'all' ? ' is-active' : ''}`}
              onClick={() => setSelectedCategory('all')}
            >
              <CategoryIcon id="all" size={14} />
              <span>전체</span>
              <span className="cat-tab__cnt">{COURSE_MANIFESTS.length}</span>
            </button>
            {COURSE_CATEGORIES.map((cat) => {
              const cnt = COURSE_MANIFESTS.filter((c) => c.categoryId === cat.id).length;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={selectedCategory === cat.id}
                  className={`cat-tab${selectedCategory === cat.id ? ' is-active' : ''}`}
                  onClick={() => setSelectedCategory(cat.id)}
                >
                  <CategoryIcon id={cat.id} size={14} />
                  <span>{cat.name}</span>
                  <span className="cat-tab__cnt">{cnt}</span>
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
                <div className="course-card__top">
                  <span className="course-card__cat">
                    <span className="course-card__dot" style={{ background: course.accent }} />
                    <span>{cat?.name}</span>
                  </span>
                  <span className="course-card__badge">{course.badge}</span>
                </div>
                <h2 className="course-card__title">{course.title}</h2>
                <p className="course-card__sub">{course.description}</p>
                <div className="course-card__progress">
                  <div className="course-card__meta">
                    <span>
                      {course.moduleCount}모듈 · {course.unitCount}유닛
                    </span>
                    <span>
                      {doneCount}/{course.unitCount} ({pct}%)
                    </span>
                  </div>
                  <div className="course-card__bar">
                    <span style={{ width: `${pct}%`, background: course.accent }} />
                  </div>
                </div>
                <div className="course-card__foot">
                  <span>{course.mode === 'english' ? '회화 스튜디오 열기' : '코스 들어가기'}</span>
                  <span className="course-card__arrow" aria-hidden="true">
                    →
                  </span>
                </div>
              </button>
            );
          })}
        </section>

        <section className="hub-lower">
          <div className="hub-box">
            <div className="hub-box__head">
              <h3>
                <BookmarkIcon size={14} />
                <span>북마크</span>
              </h3>
              <span className="eyebrow">{syncState.bookmarks.length}</span>
            </div>
            {syncState.bookmarks.length === 0 ? (
              <div className="hub-empty">
                레슨 상단에서 북마크한 스텝이 여기에 정리됩니다.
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
                            {cm?.title || bm.courseId} · Step {bm.stepIdx + 1}
                          </small>
                        </div>
                        <span aria-hidden="true">→</span>
                      </button>
                    </li>
                  );
                })}
              </ul>
            )}
          </div>

          <div className="hub-box">
            <div className="hub-box__head">
              <h3>
                <NoteIcon size={14} />
                <span>최근 메모</span>
              </h3>
              <span className="eyebrow">{noteList.length}</span>
            </div>
            {noteList.length === 0 ? (
              <div className="hub-empty">
                각 레슨에 남긴 개인 메모가 여기에 표시되며 로그인 시 기기 간 동기화됩니다.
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
                            {cm?.title || note.courseId} · {note.lessonId}
                          </small>
                        </div>
                        <span aria-hidden="true">→</span>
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
