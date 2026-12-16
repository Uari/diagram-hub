import React, { useEffect, useState } from 'react';
import { useStudy } from '../../context/StudyContext';

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
}

export const AuthModal: React.FC<AuthModalProps> = ({ open, onClose }) => {
  const { user, login, register, logout, syncStatus } = useStudy();
  const [mode, setMode] = useState<'login' | 'register'>('login');
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [displayName, setDisplayName] = useState('');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    if (!open) return;
    setError('');
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setBusy(true);
    try {
      if (mode === 'login') {
        await login(username, password);
      } else {
        await register(username, password, displayName || username);
      }
      setPassword('');
      onClose();
    } catch (err) {
      setError(err instanceof Error ? err.message : '요청 처리 중 오류가 발생했습니다.');
    } finally {
      setBusy(false);
    }
  };

  return (
    <div className="modal">
      <div className="modal__backdrop" onClick={onClose} />
      <div className="modal__dialog" style={{ maxWidth: 420 }} role="dialog" aria-modal="true" aria-label="계정 동기화">
        <div className="auth-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div>
              <div className="eyebrow">CLOUD SYNC ACCOUNT</div>
              <h2 style={{ margin: '4px 0 0', fontSize: 18 }}>
                {user ? '클라우드 동기화 연결됨' : 'PC ↔ 모바일 학습 동기화'}
              </h2>
            </div>
            <button type="button" className="btn-ghost" style={{ height: 28, padding: '0 10px', fontSize: 11 }} onClick={onClose}>
              ESC
            </button>
          </div>

          {user ? (
            <>
              <div
                style={{
                  padding: '14px 16px',
                  borderRadius: 12,
                  background: 'var(--card-2)',
                  border: '1px solid var(--line)'
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 700, color: 'var(--ink)' }}>{user.displayName}</div>
                <div style={{ fontSize: 12, color: 'var(--muted)', marginTop: 2 }}>@{user.username}</div>
                <div style={{ fontSize: 12, color: 'var(--green-ink)', marginTop: 8, fontWeight: 600 }}>
                  ● 상태: {syncStatus === 'syncing' ? '동기화 중…' : '서버 동기화 완료'}
                </div>
              </div>
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.55 }}>
                완료한 유닛, 마지막 학습 위치, 북마크, 개인 메모가 서버 SQLite DB에 실시간으로 저장됩니다. 다른 기기에서 같은 계정으로 로그인하면 그대로 이어서 학습할 수 있습니다.
              </p>
              <button
                type="button"
                className="btn-ghost"
                onClick={async () => {
                  await logout();
                  onClose();
                }}
              >
                로그아웃 (로컬 모드로 전환)
              </button>
            </>
          ) : (
            <>
              <p style={{ margin: 0, fontSize: 12.5, color: 'var(--muted)', lineHeight: 1.55 }}>
                계정으로 로그인하면 현재 기기의 진도·북마크·메모가 서버와 자동 병합되어 PC와 모바일 어디서나 이어볼 수 있습니다.
              </p>

              <div className="auth-tabs">
                <button
                  type="button"
                  className={`auth-tab${mode === 'login' ? ' is-active' : ''}`}
                  onClick={() => {
                    setMode('login');
                    setError('');
                  }}
                >
                  로그인
                </button>
                <button
                  type="button"
                  className={`auth-tab${mode === 'register' ? ' is-active' : ''}`}
                  onClick={() => {
                    setMode('register');
                    setError('');
                  }}
                >
                  새 계정 만들기
                </button>
              </div>

              <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
                <div className="auth-field">
                  <label htmlFor="auth-user">아이디 (영문 소문자·숫자 3자 이상)</label>
                  <input
                    id="auth-user"
                    type="text"
                    required
                    autoFocus
                    placeholder="예: bhpark"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                  />
                </div>

                {mode === 'register' && (
                  <div className="auth-field">
                    <label htmlFor="auth-name">표시 이름 (선택)</label>
                    <input
                      id="auth-name"
                      type="text"
                      placeholder="예: 병현"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                    />
                  </div>
                )}

                <div className="auth-field">
                  <label htmlFor="auth-pass">비밀번호 (4자 이상)</label>
                  <input
                    id="auth-pass"
                    type="password"
                    required
                    placeholder="비밀번호 입력"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>

                {error && <div className="auth-error">{error}</div>}

                <button type="submit" className="btn-pop" disabled={busy} style={{ width: '100%', justifyContent: 'center' }}>
                  {busy ? '처리 중…' : mode === 'login' ? '로그인 및 동기화' : '계정 생성 및 동기화'}
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
