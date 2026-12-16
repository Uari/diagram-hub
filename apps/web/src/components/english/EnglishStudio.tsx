import React, { useEffect, useRef, useState } from 'react';
import type { EnglishStepData, HudChip } from '@diagram-hub/shared';
import { VolumeIcon } from '../icons/Icons';

interface EnglishStudioProps {
  data: EnglishStepData;
  hud?: HudChip[];
}

type ViewMode = 'all' | 'hide-en' | 'hide-ko' | 'roleplay';

export const EnglishStudio: React.FC<EnglishStudioProps> = ({ data, hud = [] }) => {
  const [viewMode, setViewMode] = useState<ViewMode>('all');
  const [rate, setRate] = useState(0.95);
  const [accent, setAccent] = useState<'en-US' | 'en-GB'>('en-US');
  const [speakingIdx, setSpeakingIdx] = useState<number | null>(null);
  const [revealed, setRevealed] = useState<Record<number, boolean>>({});
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const seqCancelRef = useRef(false);

  // Reset per-step state when data changes
  useEffect(() => {
    seqCancelRef.current = true;
    window.speechSynthesis?.cancel();
    setSpeakingIdx(null);
    setRevealed({});
    setSelectedOpt(null);
  }, [data]);

  const speakText = (text: string, onEnd?: () => void) => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = accent;
    utter.rate = rate;
    const voices = window.speechSynthesis.getVoices();
    const match = voices.find((v) => v.lang.startsWith(accent)) || voices.find((v) => v.lang.startsWith('en'));
    if (match) utter.voice = match;
    utter.onend = () => {
      setSpeakingIdx(null);
      onEnd?.();
    };
    utter.onerror = () => setSpeakingIdx(null);
    window.speechSynthesis.speak(utter);
  };

  const playLine = (idx: number, text: string) => {
    seqCancelRef.current = true;
    setSpeakingIdx(idx);
    speakText(text);
  };

  const playAllDialogue = () => {
    if (!('speechSynthesis' in window) || !data.lines.length) return;
    seqCancelRef.current = false;

    const run = (i: number) => {
      if (seqCancelRef.current || i >= data.lines.length) {
        setSpeakingIdx(null);
        return;
      }
      const line = data.lines[i];
      if (viewMode === 'roleplay' && line.role === 'B') {
        // Pause briefly for user's turn in roleplay mode
        setSpeakingIdx(i);
        setTimeout(() => run(i + 1), 2400);
        return;
      }
      setSpeakingIdx(i);
      speakText(line.en, () => {
        if (!seqCancelRef.current) setTimeout(() => run(i + 1), 450);
      });
    };
    run(0);
  };

  const stopSpeech = () => {
    seqCancelRef.current = true;
    window.speechSynthesis?.cancel();
    setSpeakingIdx(null);
  };

  const toggleReveal = (idx: number) => {
    setRevealed((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  return (
    <section className="card eng-stage" aria-label="영어 회화 인터랙티브 스튜디오">
      {hud.length > 0 && (
        <div className="stage__hud" style={{ margin: 0, padding: 0 }}>
          {hud.map((chip, idx) => (
            <div key={`${chip.label}-${idx}`} className="chip is-flash" data-level={chip.level}>
              <span className="chip__label">{chip.label}</span>
              <span className="chip__value">{chip.value}</span>
            </div>
          ))}
        </div>
      )}

      <div className="eng-toolbar">
        <div className="eng-modes">
          <button
            type="button"
            className={`eng-btn${viewMode === 'all' ? ' is-active' : ''}`}
            onClick={() => setViewMode('all')}
          >
            전체 보기
          </button>
          <button
            type="button"
            className={`eng-btn${viewMode === 'hide-en' ? ' is-active' : ''}`}
            onClick={() => setViewMode('hide-en')}
          >
            영어 가리기 (말하기)
          </button>
          <button
            type="button"
            className={`eng-btn${viewMode === 'hide-ko' ? ' is-active' : ''}`}
            onClick={() => setViewMode('hide-ko')}
          >
            해석 가리기 (리스닝)
          </button>
          <button
            type="button"
            className={`eng-btn${viewMode === 'roleplay' ? ' is-active' : ''}`}
            onClick={() => setViewMode('roleplay')}
          >
            롤플레이 (내 역할: B)
          </button>
        </div>

        <div className="eng-modes">
          <button type="button" className="eng-btn" onClick={playAllDialogue}>
            <VolumeIcon size={13} />
            <span>전체 듣기</span>
          </button>
          {speakingIdx !== null && (
            <button type="button" className="eng-btn" onClick={stopSpeech}>
              정지
            </button>
          )}
          <button
            type="button"
            className="eng-btn"
            onClick={() => setRate((r) => (r === 0.75 ? 0.95 : r === 0.95 ? 1.15 : 0.75))}
            title="발음 속도 조절"
          >
            {rate}x
          </button>
          <button
            type="button"
            className="eng-btn"
            onClick={() => setAccent((a) => (a === 'en-US' ? 'en-GB' : 'en-US'))}
          >
            {accent === 'en-US' ? 'US' : 'UK'}
          </button>
        </div>
      </div>

      <div className="eng-dialogue">
        {data.lines.map((line, idx) => {
          const isRoleplayMyTurn = viewMode === 'roleplay' && line.role === 'B';
          const maskEn = (viewMode === 'hide-en' || isRoleplayMyTurn) && !revealed[idx];
          const maskKo = viewMode === 'hide-ko' && !revealed[idx];
          return (
            <div
              key={idx}
              className={`eng-bubble role-${line.role}${speakingIdx === idx ? ' is-speaking' : ''}`}
            >
              <div className="eng-bubble__top">
                <span className="eng-speaker">
                  {line.speaker} {isRoleplayMyTurn ? '· ★ 직접 말해 보세요 (클릭 시 정답)' : ''}
                </span>
                <div style={{ display: 'flex', gap: 6 }}>
                  {(maskEn || maskKo || revealed[idx]) && (
                    <button type="button" className="eng-btn" style={{ height: 26, fontSize: 11 }} onClick={() => toggleReveal(idx)}>
                      {revealed[idx] ? '다시 가리기' : '정답 보기'}
                    </button>
                  )}
                  <button
                    type="button"
                    className="eng-btn"
                    style={{ height: 28, fontSize: 11.5 }}
                    onClick={() => playLine(idx, line.en)}
                  >
                    <VolumeIcon size={12} />
                    <span>듣기</span>
                  </button>
                </div>
              </div>

              <p
                className={`eng-en${maskEn ? ' is-masked' : ''}`}
                onClick={() => maskEn && toggleReveal(idx)}
              >
                {line.en}
              </p>
              <p
                className={`eng-ko${maskKo ? ' is-masked' : ''}`}
                onClick={() => maskKo && toggleReveal(idx)}
              >
                {line.ko}
              </p>
              {line.keyPhrase && <span className="eng-phrase-tag">핵심 표현: {line.keyPhrase}</span>}
            </div>
          );
        })}
      </div>

      {data.patterns.length > 0 && (
        <div>
          <div className="eyebrow" style={{ marginBottom: 8 }}>
            핵심 패턴 드릴 (예문 클릭 시 원어민 발음 재생)
          </div>
          <div className="eng-patterns">
            {data.patterns.map((pat, pIdx) => (
              <div key={pIdx} className="eng-pattern-card">
                <h4>{pat.pattern}</h4>
                <p>{pat.meaning}</p>
                {pat.examples.map((ex, eIdx) => (
                  <div
                    key={eIdx}
                    className="eng-ex"
                    onClick={() => speakText(ex.en)}
                    title="클릭해서 발음 듣기"
                  >
                    <b>
                      <VolumeIcon size={12} />
                      <span>{ex.en}</span>
                    </b>
                    <span>{ex.ko}</span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      )}

      {data.quiz && (
        <div className="eng-quiz">
          <div className="eyebrow">즉시 스피킹 체크 퀴즈</div>
          <p style={{ margin: '6px 0 4px', fontSize: 13.5, fontWeight: 700, color: 'var(--ink)' }}>
            {data.quiz.promptKo}
          </p>
          <p style={{ margin: 0, fontSize: 14, fontFamily: 'var(--font-mono)', color: 'var(--gem-blue)' }}>
            {data.quiz.blankEn}
          </p>
          <div className="eng-quiz__opts">
            {data.quiz.options.map((opt) => {
              const isSelected = selectedOpt === opt;
              const isCorrect = opt === data.quiz!.answer;
              let cls = 'eng-quiz__opt';
              if (selectedOpt) {
                if (isCorrect) cls += ' is-correct';
                else if (isSelected) cls += ' is-wrong';
              }
              return (
                <button
                  key={opt}
                  type="button"
                  className={cls}
                  onClick={() => {
                    setSelectedOpt(opt);
                    speakText(data.quiz!.blankEn.replace('_____', opt));
                  }}
                >
                  {opt}
                </button>
              );
            })}
          </div>
          {selectedOpt && (
            <div style={{ marginTop: 10, fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.5 }}>
              <b>{selectedOpt === data.quiz.answer ? '✓ 정답입니다!' : `✕ 정답은 "${data.quiz.answer}" 입니다.`}</b>{' '}
              {data.quiz.explanation}
            </div>
          )}
        </div>
      )}
    </section>
  );
};
