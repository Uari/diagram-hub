import React, { useState } from 'react';
import { VolumeIcon } from '../../components/icons/Icons';

interface FlashItem {
  cat: string;
  en: string;
  ko: string;
  nuance: string;
}

const FLASHCARDS: FlashItem[] = [
  { cat: '카페/일상', en: 'Could I get an iced americano to go, please?', ko: '아이스 아메리카노 테이크아웃으로 하나 주실래요?', nuance: 'Can I have보다 한층 부드럽고 자연스러운 원어민 주문 표현' },
  { cat: '여행/호텔', en: 'Would it be possible to check in a bit early?', ko: '조금 일찍 체크인하는 게 가능할까요?', nuance: 'Would it be possible to ~ 는 정중한 요청의 만능 패턴' },
  { cat: '개발 회의', en: "I'm currently blocked by an API permission issue.", ko: '지금 API 권한 이슈 때문에 작업이 막혀 있어요.', nuance: '스탠드업에서 막힌 지점(Blocker)을 공유할 때 가장 흔히 쓰는 표현' },
  { cat: '일정 조율', en: 'Would Thursday afternoon work for you instead?', ko: '대신 목요일 오후는 괜찮으실까요?', nuance: '안 되는 일정을 거절한 뒤 바로 대안을 제시할 때 필수' },
  { cat: '코드 리뷰', en: 'What do you think about extracting this into a helper?', ko: '이걸 헬퍼 함수로 분리해 보는 건 어떨까요?', nuance: '직접적 지시 대신 부드럽게 개선안을 제안하는 시니어 화법' },
  { cat: '네트워킹', en: "It was great catching up. Let's stay in touch!", ko: '오랜만에 얘기해서 좋았어요. 계속 연락하고 지내요!', nuance: '대화를 깔끔하고 기분 좋게 마무리하는 대표 인사' }
];

export const EnglishLab: React.FC = () => {
  const [idx, setIdx] = useState(0);
  const [showEn, setShowEn] = useState(false);
  const [rate, setRate] = useState(0.95);
  const [accent, setAccent] = useState<'en-US' | 'en-GB'>('en-US');

  const card = FLASHCARDS[idx];

  const speak = (text: string) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = accent;
    u.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.startsWith(accent)) || voices.find((v) => v.lang.startsWith('en'));
    if (match) u.voice = match;
    window.speechSynthesis.speak(u);
  };

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">SPEAKING &amp; SHADOWING FLASHCARD LAB</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            영어 회화 발음 · 섀도잉 연습실
          </h1>
          <p className="subtitle">
            한국어 뜻을 보고 3초 안에 영어로 말해 본 뒤, 카드를 열어 원어민 발음(TTS)을 듣고 따라 말해 보세요.
          </p>
        </div>
      </div>

      <div className="lab-grid">
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="chapter chapter--amber">{card.cat}</span>
              <h2>
                스피킹 플래시카드 ({idx + 1} / {FLASHCARDS.length})
              </h2>
            </div>
            <div className="eng-modes">
              <button
                type="button"
                className="eng-btn"
                onClick={() => setRate((r) => (r === 0.75 ? 0.95 : r === 0.95 ? 1.15 : 0.75))}
              >
                속도 {rate}x
              </button>
              <button
                type="button"
                className="eng-btn"
                onClick={() => setAccent((a) => (a === 'en-US' ? 'en-GB' : 'en-US'))}
              >
                {accent === 'en-US' ? 'US (미국)' : 'UK (영국)'}
              </button>
            </div>
          </div>

          <div
            style={{
              padding: '28px 24px',
              borderRadius: 16,
              background: 'var(--card-2)',
              border: '1px solid var(--line-strong)',
              textAlign: 'center',
              margin: '14px 0'
            }}
          >
            <div className="eyebrow">한국어 상황 · 영어로 말해 보세요</div>
            <p style={{ fontSize: 20, fontWeight: 800, color: 'var(--ink)', margin: '10px 0 18px' }}>{card.ko}</p>

            {showEn ? (
              <div>
                <p style={{ fontSize: 22, fontWeight: 800, color: 'var(--gem-blue)', margin: '0 0 8px' }}>
                  {card.en}
                </p>
                <p style={{ fontSize: 13, color: 'var(--muted)', margin: 0 }}>{card.nuance}</p>
              </div>
            ) : (
              <button
                type="button"
                className="btn-pop"
                onClick={() => {
                  setShowEn(true);
                  speak(card.en);
                }}
              >
                <VolumeIcon size={14} />
                <span>정답 확인 · 발음 듣기</span>
              </button>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn-ghost"
              onClick={() => {
                setShowEn(false);
                setIdx((i) => (i - 1 + FLASHCARDS.length) % FLASHCARDS.length);
              }}
            >
              ← 이전 표현
            </button>
            <button type="button" className="eng-btn" onClick={() => speak(card.en)}>
              <VolumeIcon size={13} />
              <span>다시 듣기</span>
            </button>
            <button
              type="button"
              className="btn-pop"
              onClick={() => {
                setShowEn(false);
                setIdx((i) => (i + 1) % FLASHCARDS.length);
              }}
            >
              다음 표현 →
            </button>
          </div>
        </section>
      </div>
    </>
  );
};
