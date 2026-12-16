import React, { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircleIcon, VolumeIcon } from '../../components/icons/Icons';

type Accent = 'en-US' | 'en-GB';

interface FlashItem {
  id: number;
  stage: string;
  cat: string;
  en: string;
  ko: string;
  nuance: string;
}

interface ShadowingDrill {
  id: string;
  tag: string;
  en: string;
  ko: string;
  rhythmGuide: string;
  phoneticTip: string;
}

interface SituationQuizItem {
  id: string;
  category: string;
  situation: string;
  promptKo: string;
  blankEn: string;
  answer: string;
  options: string[];
  explanation: string;
}

const FLASHCARDS: FlashItem[] = [
  // Stage 0: 워밍업/핵심
  { id: 1, stage: 'Stage 0', cat: '워밍업/핵심', en: "Not too bad! I'm just grabbing a quick coffee.", ko: '나쁘지 않아요! 잠깐 커피 좀 사러 나왔어요.', nuance: 'buy 대신 grab을 쓰면 훨씬 가볍고 자연스러운 원어민 덩어리 표현' },
  { id: 2, stage: 'Stage 0', cat: '워밍업/핵심', en: 'Hey, do you have a second? I have a quick question.', ko: '저기, 잠깐 시간 괜찮아요? 짧은 질문이 하나 있어요.', nuance: 'Do you have time?보다 부담 없이 말을 거는 1초 청크' },
  { id: 3, stage: 'Stage 0', cat: '워밍업/핵심', en: "Oh, that's a tough one. Let me think for a second.", ko: '오, 어려운 질문이네요. 잠깐 생각해 볼게요.', nuance: '침묵 대신 3초 생각 시간을 자연스럽게 버는 생존 필러' },
  { id: 4, stage: 'Stage 0', cat: '워밍업/핵심', en: 'It usually takes about 40 minutes if I take the subway.', ko: '지하철을 타면 보통 40분 정도 걸려요.', nuance: '시간 소요는 가주어 It takes + 시간 구조가 표준' },

  // Stage 1: 기본 패턴
  { id: 5, stage: 'Stage 1', cat: '기본 패턴', en: 'Would you mind if I closed the window shade a bit?', ko: '제가 창문 가리개를 조금 내려도 괜찮을까요?', nuance: '허락할 때는 Yes가 아니라 Not at all! Go right ahead!' },
  { id: 6, stage: 'Stage 1', cat: '기본 패턴', en: "I'm just about to leave. I was about to text you!", ko: '지금 막 나가려던 참이에요. 안 그래도 문자하려던 참이었어요!', nuance: 'be about to + 동사원형 = 막 ~하려던 직전 상태' },
  { id: 7, stage: 'Stage 1', cat: '기본 패턴', en: "It's supposed to rain tonight, so bring an umbrella.", ko: '오늘 밤 비가 온대요, 그러니 우산 챙기세요.', nuance: 'be supposed to는 약속·규칙뿐 아니라 일기예보/소문에도 필수' },
  { id: 8, stage: 'Stage 1', cat: '기본 패턴', en: "I've been practicing English every morning for three months.", ko: '석 달째 매일 아침 영어 회화 연습을 계속해 오고 있어요.', nuance: '과거부터 현재까지 이어지는 꾸준한 활동은 have been -ing' },
  { id: 9, stage: 'Stage 1', cat: '기본 패턴', en: "I'd love to, but the thing is, I have an early flight tomorrow.", ko: '정말 그러고 싶은데, 사실 내일 아침 일찍 비행기가 있어요.', nuance: 'The thing is, ~ 로 변명 느낌 없이 속사정을 자연스럽게 꺼내기' },

  // Stage 2: 여행/일상
  { id: 10, stage: 'Stage 2', cat: '여행/일상', en: 'Could I get a medium iced oat latte to go, and go light on the ice?', ko: '미디엄 아이스 오트 라떼 테이크아웃으로 주시고, 얼음은 적게 넣어주시겠어요?', nuance: 'Could I get ~ / to go / go light on ~ 카페 3종 필수 덩어리' },
  { id: 11, stage: 'Stage 2', cat: '여행/일상', en: "We're all set. Could we split the check evenly on two cards?", ko: '저희 충분해요. 카드 두 장으로 똑같이 나눠 결제할 수 있을까요?', nuance: 'all set(충분함) + split the check(분할 결제)' },
  { id: 12, stage: 'Stage 2', cat: '여행/일상', en: 'Could you have my bag delivered to my hotel once it arrives?', ko: '짐이 도착하면 제 호텔로 배송해 주실 수 있을까요?', nuance: 'have + 사물 + p.p.(delivered) 공항 수하물 지연 필수 표현' },
  { id: 13, stage: 'Stage 2', cat: '여행/일상', en: 'I have a reservation under Park. Would it be possible to check in early?', ko: 'Park 이름으로 예약했습니다. 일찍 체크인하는 게 가능할까요?', nuance: '예약자 명의는 전치사 under, 규정 밖 편의는 Would it be possible to' },
  { id: 14, stage: 'Stage 2', cat: '여행/일상', en: 'Could you recommend something non-drowsy for a sore throat?', ko: '목 아픈 데 듣는 안 졸린 약 좀 추천해 주실 수 있을까요?', nuance: '해외 약국 필수 키워드: recommend something for / non-drowsy' },

  // Stage 3: 스몰톡
  { id: 15, stage: 'Stage 3', cat: '스몰톡', en: 'How are you liking Seoul so far?', ko: '지금까지 서울은 어떠세요?', nuance: '여행·행사·새 직장에 대한 소감을 묻는 가장 자연스러운 스몰톡' },
  { id: 16, stage: 'Stage 3', cat: '스몰톡', en: "You've got to check out that bakery—it's right up your alley!", ko: '그 베이커리 꼭 가봐야 해요—완전 네 취향일 거야!', nuance: 'right up your alley = 취향·관심사에 딱 들어맞음' },
  { id: 17, stage: 'Stage 3', cat: '스몰톡', en: 'What got you into long-distance cycling?', ko: '어떤 계기로 장거리 사이클링에 빠지게 되셨어요?', nuance: '대화를 끊기지 않게 이어 주는 최고의 꼬리 질문(Follow-up)' },
  { id: 18, stage: 'Stage 3', cat: '스몰톡', en: "I'm completely swamped tonight—can I take a rain check?", ko: '오늘 밤 일이 너무 몰려서 그런데, 다음에 꼭 같이 해도 될까요?', nuance: '관계를 해치지 않으면서 다음을 기약하는 세련된 거절 표현' },

  // Stage 4: IT/회의
  { id: 19, stage: 'Stage 4', cat: 'IT/회의', en: "Yesterday I wrapped up the login API; today I'm blocked by a CORS issue.", ko: '어제 로그인 API를 마무리했고, 오늘은 CORS 이슈로 막혀 있습니다.', nuance: '스탠드업 30초 황금 프레임: wrapped up / working on / blocked by' },
  { id: 20, stage: 'Stage 4', cat: 'IT/회의', en: 'I actually have a conflict at 2 PM. Would 4 PM work for you instead?', ko: '사실 2시에 겹치는 일정이 있어요. 대신 오후 4시는 괜찮으실까요?', nuance: 'I am busy 대신 have a conflict + 즉시 대안 제시' },
  { id: 21, stage: 'Stage 4', cat: 'IT/회의', en: 'We narrowed the root cause down to a missing null check in auth.', ko: '근본 원인을 인증 모듈의 누락된 null 체크로 좁혔습니다.', nuance: 'narrow down to + root cause 장애·버그 보고 핵심 표현' },
  { id: 22, stage: 'Stage 4', cat: 'IT/회의', en: "Sorry, you broke up for a second—could you repeat that last part?", ko: '죄송한데 방금 잠깐 끊겼어요—마지막 부분 다시 말씀해 주실래요?', nuance: '화상회의 오디오 끊김 시 What? 대신 쓰는 프로페셔널한 표현' },

  // Stage 5: 발표/리뷰
  { id: 23, stage: 'Stage 5', cat: '발표/리뷰', en: "Today I'm going to walk you through how we cut latency in half.", ko: '오늘 저희가 지연 시간을 절반으로 줄인 과정을 차근차근 안내해 드리겠습니다.', nuance: 'talk about보다 훨씬 매끄럽고 전문적인 발표 오프닝' },
  { id: 24, stage: 'Stage 5', cat: '발표/리뷰', en: 'What do you think about extracting this retry logic into a helper?', ko: '이 재시도 로직을 헬퍼 함수로 분리해 보는 건 어떻게 생각하세요?', nuance: '명령 대신 질문형으로 제안하는 시니어 코드리뷰 화법' },
  { id: 25, stage: 'Stage 5', cat: '발표/리뷰', en: 'That makes sense, though one thing to consider is mobile sync.', ko: '일리가 있네요, 다만 모바일 동기화도 한 가지 고려해 봐야 할 것 같아요.', nuance: 'but 대신 though를 활용한 Yes-And 공감 쿠션 설득 전략' },
  { id: 26, stage: 'Stage 5', cat: '발표/리뷰', en: "I don't have the exact number off the top of my head—let me circle back by 3 PM.", ko: '지금 당장 정확한 수치가 떠오르진 않네요—확인 후 3시까지 회신드리겠습니다.', nuance: '모를 때 추측하지 않고 기한과 함께 팔로업을 약속하는 Q&A 대응' },

  // Stage 6: 뉘앙스/면접
  { id: 27, stage: 'Stage 6', cat: '뉘앙스/면접', en: "Glad you brought that up—I'll look into it and get it sorted out.", ko: '그 얘기 꺼내줘서 다행이에요—조사해 보고 깔끔히 해결해 둘게요.', nuance: 'bring up / look into / sort it out 실무 3대 구동사 결합' },
  { id: 28, stage: 'Stage 6', cat: '뉘앙스/면접', en: 'You might want to trim slide 3—it tends to feel a bit dense.', ko: '3번 슬라이드는 조금 줄여보시는 게 좋을 것 같아요—다소 빽빽해 보이는 경향이 있어요.', nuance: 'might want to + tends to로 강도를 세련되게 조절하는 C1 완곡어법' },
  { id: 29, stage: 'Stage 6', cat: '뉘앙스/면접', en: "On the flip side, pricing scales steeply, so I'm leaning toward Option B.", ko: '반면에 요금이 가파르게 오르므로, 저는 B안 쪽으로 마음이 기웁니다.', nuance: 'On the flip side / leaning toward 트레이드오프 토론 핵심' },
  { id: 30, stage: 'Stage 6', cat: '뉘앙스/면접', en: 'As a result, p99 latency dropped by 72% with zero failed checkouts.', ko: '그 결과 결제 실패 0건으로 p99 지연 시간이 72% 감소했습니다.', nuance: 'STAR 면접 기법의 마지막(Result)을 수치로 각인시키는 마무리' },

  // Stage 7: 네트워킹/C1
  { id: 31, stage: 'Stage 7', cat: '네트워킹/C1', en: "It was great chatting with you! Let's connect on LinkedIn and stay in touch.", ko: '대화 즐거웠어요! 링크드인 연결하고 계속 연락하고 지내요.', nuance: '컨퍼런스 네트워킹을 우아하게 마무리하는 Graceful Exit 표현' },
  { id: 32, stage: 'Stage 7', cat: '네트워킹/C1', en: "Sorry if my message came across as abrupt—I just wanted to clear the air.", ko: '제 메시지가 퉁명스럽게 들렸다면 미안해요—오해를 풀고 싶었어요.', nuance: 'come across + clear the air로 텍스트 톤 오해를 1분 만에 해소' }
];

const SHADOWING_DRILLS: ShadowingDrill[] = [
  {
    id: 'sh-1',
    tag: 'Reduction + Linking',
    en: 'What do you want to do for lunch today?',
    ko: '오늘 점심에 뭐 먹고 싶어요?',
    rhythmGuide: '[whaddaya wanna] DO for LUNCH to-DAY?',
    phoneticTip: 'what do you → 워러유, want to → 워너로 약화하고 DO · LUNCH · DAY에만 강세를 실어 파도처럼 읽으세요.'
  },
  {
    id: 'sh-2',
    tag: 'Flap T + Linking',
    en: 'Could I get a bottle of water, please?',
    ko: '물 한 병 주실 수 있을까요?',
    rhythmGuide: '[ku-dai ge-da] BO-ttle of WA-ter, PLEASE?',
    phoneticTip: 'get a [게러], bottle [바를], water [워러]의 모음 사이 t를 혀끝으로 가볍게 튕기는 Flap T(ㄹ)로 연결하세요.'
  },
  {
    id: 'sh-3',
    tag: 'Connected Speech',
    en: 'Check it out and let me know what you think.',
    ko: '한번 확인해 보시고 어떻게 생각하시는지 알려주세요.',
    rhythmGuide: '[che-ki-dout] and [lem-me] KNOW [wha-chu] THINK.',
    phoneticTip: 'check it out → 체키라웃, let me → 레미, what you → 왓츄로 단어 경계를 지우고 한 호흡으로 이어 말하세요.'
  },
  {
    id: 'sh-4',
    tag: 'Palatalization',
    en: 'Would you mind sending it over when you get a chance?',
    ko: '시간 되실 때 그거 좀 보내주실 수 있을까요?',
    rhythmGuide: '[wu-ju] MIND SEN-ding-it O-ver when you [ge-da] CHANCE?',
    phoneticTip: 'Would you → 우쥬(구개음화), sending it over → 센딩이로우버로 자음과 모음을 자연스럽게 넘기세요.'
  },
  {
    id: 'sh-5',
    tag: 'Contraction Rhythm',
    en: "I've been working on the sync API since Monday.",
    ko: '월요일부터 계속 동기화 API 작업을 해 오고 있어요.',
    rhythmGuide: '[aiv-bin] WOR-king on the SYNC A-P-I since MON-day.',
    phoneticTip: "I've been을 '아이 해브 빈'으로 끊지 말고 [아입빈]으로 빠르게 압축한 뒤 WORKING에 강세를 두세요."
  },
  {
    id: 'sh-6',
    tag: 'Workplace Cadence',
    en: "I actually have a conflict at two, so would four work instead?",
    ko: '사실 2시에 겹치는 일정이 있어서요, 대신 4시는 괜찮을까요?',
    rhythmGuide: 'I AC-tually have a CON-flict at TWO, so would FOUR work in-STEAD?',
    phoneticTip: '대비되는 두 숫자(TWO vs FOUR)를 살짝 높이고 길게 발음하면 핵심 정보가 귀에 꽂힙니다.'
  },
  {
    id: 'sh-7',
    tag: 'Cushion Intonation',
    en: 'That makes sense, though one thing to consider is mobile latency.',
    ko: '일리가 있네요, 다만 한 가지 고려할 점은 모바일 지연 시간입니다.',
    rhythmGuide: 'That makes SENSE, though ONE thing to con-SI-der is MO-bile LA-ten-cy.',
    phoneticTip: 'sense 뒤에서 0.3초 짧게 쉬고 though를 부드럽게 내려 말하면 반박이 아니라 협력 제안처럼 들립니다.'
  },
  {
    id: 'sh-8',
    tag: 'Phrasal Linking',
    en: "Don't worry—we'll figure it out and get it sorted out today.",
    ko: '걱정 마세요—해법을 찾아서 오늘 안에 깔끔히 해결할게요.',
    rhythmGuide: "Don't WOR-ry—we'll [fi-gyu-ri-dout] and [ge-dit sor-ti-dout] to-DAY.",
    phoneticTip: 'figure it out [피겨리라웃], sort it out [소리라웃]은 대명사 it을 가운데 끼워 한 단어처럼 굴리세요.'
  },
  {
    id: 'sh-9',
    tag: 'Hedging Flow',
    en: 'You might want to double-check the numbers before we wrap up.',
    ko: '마무리하기 전에 숫자를 한 번만 다시 확인해 보시는 게 좋을 것 같아요.',
    rhythmGuide: 'You might [wan-na] DOU-ble-check the NUM-bers be-fore we WRAP UP.',
    phoneticTip: 'might want to는 부드럽게 낮춰 흘리고, DOUBLE-CHECK과 NUMBERS에 명료한 강세를 두세요.'
  },
  {
    id: 'sh-10',
    tag: 'STAR Interview Delivery',
    en: 'As a result, our response time dropped by seventy percent.',
    ko: '그 결과, 응답 시간이 70% 감소했습니다.',
    rhythmGuide: '[a-za] re-SULT, our re-SPONSE time DROPPED by SE-ven-ty per-CENT.',
    phoneticTip: 'As a → 애저로 연음하고, 핵심 성과 수치(SEVENTY PERCENT) 직전에 살짝 속도를 늦춰 또렷하게 강조하세요.'
  }
];

const SITUATION_QUIZZES: SituationQuizItem[] = [
  {
    id: 'q-1',
    category: '카페 주문',
    situation: '뉴욕 카페에서 아이스 라떼를 주문하며 얼음을 적게 넣어달라고 요청할 때',
    promptKo: '"얼음은 조금만 넣어주실 수 있을까요?"',
    blankEn: 'Could you _____ on the ice, please?',
    answer: 'go light',
    options: ['go light', 'make small', 'drop down', 'give less'],
    explanation: '"go light on ~" 또는 "go easy on ~"이 특정 재료를 적게 넣어달라는 가장 자연스러운 원어민 표현입니다.'
  },
  {
    id: 'q-2',
    category: '호텔 체크인',
    situation: '호텔 프런트에서 내 예약 이름을 말할 때',
    promptKo: '"안녕하세요, Park 이름으로 예약했습니다."',
    blankEn: 'Hi, I have a reservation _____ Park.',
    answer: 'under',
    options: ['under', 'with', 'from', 'by'],
    explanation: '예약자 이름을 말할 때는 전치사 "under"(under Park / under my name)를 사용합니다.'
  },
  {
    id: 'q-3',
    category: '정중한 허락',
    situation: '기내에서 옆 승객에게 창문 가리개를 내려도 될지 양해를 구할 때',
    promptKo: '"창문 가리개를 조금 내려도 괜찮으실까요?"',
    blankEn: 'Would you _____ if I closed the window shade a bit?',
    answer: 'mind',
    options: ['mind', 'care', 'worry', 'dislike'],
    explanation: '"Would you mind if I ~?"가 가장 정중한 양해 표현이며, 허락 응답은 "Not at all!"입니다.'
  },
  {
    id: 'q-4',
    category: '약속 & 거절',
    situation: '마감 때문에 오늘 저녁 친구 모임에 못 가고 다음을 기약할 때',
    promptKo: '"너무 가고 싶은데, 이번엔 다음으로 미뤄도 될까요?"',
    blankEn: "I'd love to, but can I take a _____ check?",
    answer: 'rain',
    options: ['rain', 'next', 'later', 'delay'],
    explanation: '"take a rain check"는 정중하게 거절하면서도 다음 기회엔 꼭 함께하겠다는 따뜻한 관용 표현입니다.'
  },
  {
    id: 'q-5',
    category: '스몰톡',
    situation: '처음 만난 동료가 클라이밍을 한다고 했을 때 대화를 이어가는 꼬리 질문',
    promptKo: '"어떤 계기로 클라이밍에 빠지게 되셨어요?"',
    blankEn: 'What _____ you into rock climbing?',
    answer: 'got',
    options: ['got', 'made', 'took', 'kept'],
    explanation: '"What got you into ~?"는 상대가 특정 취미나 분야를 시작하게 된 계기를 묻는 최고의 스몰톡 질문입니다.'
  },
  {
    id: 'q-6',
    category: '데일리 스탠드업',
    situation: '글로벌 개발팀 아침 미팅에서 어제 끝낸 작업을 보고할 때',
    promptKo: '"어제는 로그인 엔드포인트 구현을 마무리했습니다."',
    blankEn: 'Yesterday I _____ the login endpoint.',
    answer: 'wrapped up',
    options: ['wrapped up', 'closed off', 'ended down', 'put away'],
    explanation: '"wrap up"은 업무·회의·기능 구현을 깔끔히 완료했을 때 쓰는 실무 최빈도 구동사입니다.'
  },
  {
    id: 'q-7',
    category: '일정 조율',
    situation: '오후 2시에 다른 미팅이 겹쳐 일정 변경을 요청할 때',
    promptKo: '"사실 2시에 겹치는 일정이 있어요."',
    blankEn: 'I actually have a _____ at 2 PM.',
    answer: 'conflict',
    options: ['conflict', 'crash', 'duplicate', 'block'],
    explanation: '캘린더 일정이 겹칠 때는 "have a conflict" 또는 "have a scheduling conflict"가 표준 표현입니다.'
  },
  {
    id: 'q-8',
    category: '화상회의',
    situation: 'Zoom 회의 중 상대방 오디오가 지직거리며 끊길 때',
    promptKo: '"죄송해요, 목소리가 조금 끊기네요."',
    blankEn: "Sorry, you're _____ up a bit—could you repeat that?",
    answer: 'breaking',
    options: ['breaking', 'stopping', 'cracking', 'falling'],
    explanation: '통화나 화상회의에서 신호가 끊길 때는 "breaking up" 또는 "cutting out"을 사용합니다.'
  },
  {
    id: 'q-9',
    category: '코드리뷰',
    situation: '동료의 PR에서 공격적이지 않게 리팩터링을 제안할 때',
    promptKo: '"이 로직을 헬퍼 함수로 분리해 보는 건 어떻게 생각하세요?"',
    blankEn: 'What do you think about _____ this into a helper?',
    answer: 'extracting',
    options: ['extracting', 'to extract', 'extract', 'extracted'],
    explanation: '전치사 about 뒤에는 동명사(-ing)가 와야 하므로 "about extracting"이 정확합니다.'
  },
  {
    id: 'q-10',
    category: '발표 Q&A',
    situation: '발표 후 정확한 수치가 당장 기억나지 않아 확인 후 공유하겠다고 할 때',
    promptKo: '"지금 당장 정확한 숫자가 머릿속에 떠오르진 않네요."',
    blankEn: "I don't have the exact figure off the _____ of my head.",
    answer: 'top',
    options: ['top', 'tip', 'front', 'edge'],
    explanation: '"off the top of my head"는 자료 없이 즉석에서 기억나는 대로 말한다는 뜻의 핵심 관용구입니다.'
  },
  {
    id: 'q-11',
    category: '트레이드오프 토론',
    situation: '두 선택지의 장단점을 비교한 뒤 B안으로 마음이 기운다고 말할 때',
    promptKo: '"장단점을 따져보면 저는 B안 쪽으로 기웁니다."',
    blankEn: "Weighing the pros and cons, I'm _____ toward Option B.",
    answer: 'leaning',
    options: ['leaning', 'bending', 'tilting', 'falling'],
    explanation: '"be leaning toward [선택지]"는 검토 끝에 특정 대안 쪽으로 마음이 기운다는 세련된 토론 표현입니다.'
  },
  {
    id: 'q-12',
    category: '문화/오해 해소',
    situation: '짧게 보낸 메시지가 차갑게 들렸을까 봐 동료에게 사과하며 오해를 풀 때',
    promptKo: '"제 메시지가 좀 퉁명스럽게 들렸다면 정말 미안해요."',
    blankEn: 'Sorry if my message _____ across as a bit abrupt.',
    answer: 'came',
    options: ['came', 'went', 'felt', 'got'],
    explanation: '"come across as [형용사]"는 상대방에게 특정 뉘앙스나 인상으로 전달되었다는 뜻의 고급 구동사입니다.'
  }
];

function speakOnce(text: string, accent: Accent, rate: number, onEnd?: () => void) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = accent;
  u.rate = rate;
  const voices = window.speechSynthesis.getVoices();
  const match = voices.find((v) => v.lang.startsWith(accent)) || voices.find((v) => v.lang.startsWith('en'));
  if (match) u.voice = match;
  u.onend = () => onEnd?.();
  u.onerror = () => onEnd?.();
  window.speechSynthesis.speak(u);
}

export const EnglishLab: React.FC = () => {
  // Global TTS settings
  const [accent, setAccent] = useState<Accent>('en-US');

  // Lab 1: Category-filtered TTS Speaking Flashcards
  const categories = useMemo(() => ['전체', ...Array.from(new Set(FLASHCARDS.map((f) => f.cat)))], []);
  const [selectedCat, setSelectedCat] = useState<string>('전체');
  const [cardIdx, setCardIdx] = useState(0);
  const [showEn, setShowEn] = useState(false);
  const [cardRate, setCardRate] = useState(0.95);
  const [countdown, setCountdown] = useState<number | null>(null);
  const countdownRef = useRef<number | null>(null);

  const filteredCards = useMemo(
    () => (selectedCat === '전체' ? FLASHCARDS : FLASHCARDS.filter((c) => c.cat === selectedCat)),
    [selectedCat]
  );
  const currentCard = filteredCards[cardIdx % filteredCards.length] || FLASHCARDS[0];

  // Lab 2: Shadowing Speed Trainer
  const [drillIdx, setDrillIdx] = useState(0);
  const [shadowRate, setShadowRate] = useState<number>(0.95);
  const [isLooping, setIsLooping] = useState(false);
  const [isLadderPlaying, setIsLadderPlaying] = useState(false);
  const [activeSpeedTag, setActiveSpeedTag] = useState<number | null>(null);
  const loopActiveRef = useRef(false);
  const loopTimerRef = useRef<number | null>(null);
  const currentDrill = SHADOWING_DRILLS[drillIdx];

  // Lab 3: Random Real-Situation Quick Response Quiz
  const [quizOrder, setQuizOrder] = useState<number[]>(() => SITUATION_QUIZZES.map((_, i) => i));
  const [quizPos, setQuizPos] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<string | null>(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);

  const currentQuiz = SITUATION_QUIZZES[quizOrder[quizPos % quizOrder.length]];

  // Cleanup timers and speech on unmount
  useEffect(() => {
    return () => {
      loopActiveRef.current = false;
      if (countdownRef.current) window.clearInterval(countdownRef.current);
      if (loopTimerRef.current) window.clearTimeout(loopTimerRef.current);
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const stopShadowing = () => {
    loopActiveRef.current = false;
    setIsLooping(false);
    setIsLadderPlaying(false);
    setActiveSpeedTag(null);
    if (loopTimerRef.current) {
      window.clearTimeout(loopTimerRef.current);
      loopTimerRef.current = null;
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  // Lab 1 helpers
  const clearCountdown = () => {
    if (countdownRef.current) {
      window.clearInterval(countdownRef.current);
      countdownRef.current = null;
    }
    setCountdown(null);
  };

  const handleCategoryChange = (cat: string) => {
    clearCountdown();
    setSelectedCat(cat);
    setCardIdx(0);
    setShowEn(false);
  };

  const startThreeSecRecall = () => {
    clearCountdown();
    setShowEn(false);
    setCountdown(3);
    let left = 3;
    countdownRef.current = window.setInterval(() => {
      left -= 1;
      if (left <= 0) {
        clearCountdown();
        setShowEn(true);
        speakOnce(currentCard.en, accent, cardRate);
      } else {
        setCountdown(left);
      }
    }, 1000);
  };

  const moveCard = (delta: number) => {
    clearCountdown();
    setShowEn(false);
    setCardIdx((i) => (i + delta + filteredCards.length) % filteredCards.length);
  };

  // Lab 2 helpers
  const playShadowOnce = (rate: number) => {
    stopShadowing();
    setShadowRate(rate);
    setActiveSpeedTag(rate);
    speakOnce(currentDrill.en, accent, rate, () => setActiveSpeedTag(null));
  };

  const toggleShadowLoop = () => {
    if (isLooping) {
      stopShadowing();
      return;
    }
    stopShadowing();
    loopActiveRef.current = true;
    setIsLooping(true);

    const runLoop = () => {
      if (!loopActiveRef.current) return;
      setActiveSpeedTag(shadowRate);
      speakOnce(currentDrill.en, accent, shadowRate, () => {
        if (!loopActiveRef.current) return;
        setActiveSpeedTag(null);
        loopTimerRef.current = window.setTimeout(runLoop, 1400);
      });
    };
    runLoop();
  };

  const playSpeedLadder = () => {
    stopShadowing();
    loopActiveRef.current = true;
    setIsLadderPlaying(true);
    const speeds = [0.75, 0.95, 1.15];

    const runStep = (idx: number) => {
      if (!loopActiveRef.current || idx >= speeds.length) {
        loopActiveRef.current = false;
        setIsLadderPlaying(false);
        setActiveSpeedTag(null);
        return;
      }
      const sp = speeds[idx];
      setShadowRate(sp);
      setActiveSpeedTag(sp);
      speakOnce(currentDrill.en, accent, sp, () => {
        if (!loopActiveRef.current) return;
        loopTimerRef.current = window.setTimeout(() => runStep(idx + 1), 1300);
      });
    };
    runStep(0);
  };

  const moveDrill = (delta: number) => {
    stopShadowing();
    setDrillIdx((i) => (i + delta + SHADOWING_DRILLS.length) % SHADOWING_DRILLS.length);
  };

  // Lab 3 helpers
  const handleSelectQuizOpt = (opt: string) => {
    if (selectedOpt) {
      speakOnce(currentQuiz.blankEn.replace('_____', opt), accent, 0.95);
      return;
    }
    setSelectedOpt(opt);
    setAnsweredCount((c) => c + 1);
    if (opt === currentQuiz.answer) {
      setCorrectCount((c) => c + 1);
    }
    speakOnce(currentQuiz.blankEn.replace('_____', opt), accent, 0.95);
  };

  const nextQuiz = () => {
    setSelectedOpt(null);
    setQuizPos((p) => (p + 1) % quizOrder.length);
  };

  const shuffleQuiz = () => {
    const arr = SITUATION_QUIZZES.map((_, i) => i);
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    setQuizOrder(arr);
    setQuizPos(0);
    setSelectedOpt(null);
    setCorrectCount(0);
    setAnsweredCount(0);
  };

  const accuracyPct = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;

  return (
    <>
      <div className="page-head">
        <div>
          <div className="crumb">SPEAKING · SHADOWING · QUICK RESPONSE LABS</div>
          <h1 className="title" style={{ marginTop: 4 }}>
            영어 회화 발음 · 섀도잉 실험실 (3종)
          </h1>
          <p className="subtitle">
            Nation의 Four Strands 이론에 따라 3초 인출(플래시카드) → 3단 배속 섀도잉 → 실전 상황 즉흥 응답 퀴즈까지 한곳에서 매일 15분 훈련하세요.
          </p>
        </div>
        <div className="eng-modes" style={{ alignSelf: 'flex-end' }}>
          <button
            type="button"
            className={`eng-btn${accent === 'en-US' ? ' is-active' : ''}`}
            onClick={() => setAccent('en-US')}
          >
            US (미국 발음)
          </button>
          <button
            type="button"
            className={`eng-btn${accent === 'en-GB' ? ' is-active' : ''}`}
            onClick={() => setAccent('en-GB')}
          >
            UK (영국 발음)
          </button>
        </div>
      </div>

      <div className="lab-grid">
        {/* LAB 1: Category-filtered TTS Speaking Flashcards */}
        <section className="card lab-card lab-card--wide">
          <div className="lab-card__head" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
              <span className="chapter chapter--amber">Lab 1 · {currentCard.stage}</span>
              <h2>
                카테고리별 TTS 스피킹 플래시카드 ({(cardIdx % filteredCards.length) + 1} / {filteredCards.length})
              </h2>
            </div>
            <div className="eng-modes">
              <button
                type="button"
                className="eng-btn"
                onClick={() => setCardRate((r) => (r === 0.75 ? 0.95 : r === 0.95 ? 1.15 : 0.75))}
              >
                속도 {cardRate}x
              </button>
              <button type="button" className="eng-btn" onClick={startThreeSecRecall}>
                {countdown !== null ? `${countdown}초 안에 말하기…` : '3초 인출 타이머'}
              </button>
            </div>
          </div>

          <p className="lab-desc">
            8개 Stage 핵심 표현 {FLASHCARDS.length}선을 카테고리별로 골라, 한국어 상황만 보고 3초 안에 입으로 꺼낸 뒤 원어민 TTS와 비교해 보세요.
          </p>

          <div className="eng-modes" style={{ flexWrap: 'wrap', marginBottom: 12 }}>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                className={`eng-btn${selectedCat === cat ? ' is-active' : ''}`}
                onClick={() => handleCategoryChange(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          <div
            style={{
              padding: '26px 22px',
              borderRadius: 16,
              background: 'var(--card-2)',
              border: '1px solid var(--line-strong)',
              textAlign: 'center',
              margin: '10px 0 14px'
            }}
          >
            <div className="eyebrow">
              {currentCard.cat} · 한국어 뜻을 보고 영어로 말해 보세요
            </div>
            <p style={{ fontSize: 19, fontWeight: 800, color: 'var(--ink)', margin: '10px 0 18px', lineHeight: 1.45 }}>
              {currentCard.ko}
            </p>

            {showEn ? (
              <div>
                <p style={{ fontSize: 21, fontWeight: 800, color: 'var(--gem-blue)', margin: '0 0 8px', lineHeight: 1.4 }}>
                  {currentCard.en}
                </p>
                <p style={{ fontSize: 13, color: 'var(--muted)', margin: 0 }}>{currentCard.nuance}</p>
              </div>
            ) : (
              <div style={{ display: 'flex', justifyContent: 'center', gap: 10, flexWrap: 'wrap' }}>
                <button
                  type="button"
                  className="btn-pop"
                  onClick={() => {
                    clearCountdown();
                    setShowEn(true);
                    speakOnce(currentCard.en, accent, cardRate);
                  }}
                >
                  <VolumeIcon size={14} />
                  <span>정답 확인 · 발음 듣기</span>
                </button>
                {countdown !== null && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      padding: '0 14px',
                      borderRadius: 999,
                      background: 'var(--bg)',
                      border: '1px solid var(--line-strong)',
                      fontSize: 13,
                      fontWeight: 700,
                      color: 'var(--gem-blue)'
                    }}
                  >
                    남은 시간: {countdown}초
                  </span>
                )}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10, flexWrap: 'wrap' }}>
            <button type="button" className="btn-ghost" onClick={() => moveCard(-1)}>
              ← 이전 표현
            </button>
            <button type="button" className="eng-btn" onClick={() => speakOnce(currentCard.en, accent, cardRate)}>
              <VolumeIcon size={13} />
              <span>다시 듣기 ({accent === 'en-US' ? 'US' : 'UK'} {cardRate}x)</span>
            </button>
            <button type="button" className="btn-pop" onClick={() => moveCard(1)}>
              다음 표현 →
            </button>
          </div>
        </section>

        {/* LAB 2: Shadowing Speed Trainer */}
        <section className="card lab-card">
          <div className="lab-card__head" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="chapter chapter--blue">Lab 2 · Shadowing</span>
              <h2>
                3단 배속 섀도잉 트레이너 ({drillIdx + 1} / {SHADOWING_DRILLS.length})
              </h2>
            </div>
            <span className="chip" style={{ margin: 0 }}>
              <span className="chip__label">포인트</span>
              <span className="chip__value">{currentDrill.tag}</span>
            </span>
          </div>

          <p className="lab-desc">
            0.75x(입 풀기) → 0.95x(자연 속도) → 1.15x(원어민 리듬)로 속도를 올리며 강세와 연음을 그대로 따라 말하세요.
          </p>

          <div
            style={{
              padding: '20px 18px',
              borderRadius: 14,
              background: 'var(--card-2)',
              border: '1px solid var(--line-strong)',
              margin: '10px 0 14px'
            }}
          >
            <div className="eyebrow">원어민 문장</div>
            <p style={{ fontSize: 18, fontWeight: 800, color: 'var(--ink)', margin: '6px 0 6px', lineHeight: 1.4 }}>
              {currentDrill.en}
            </p>
            <p style={{ fontSize: 13.5, color: 'var(--muted)', margin: '0 0 14px' }}>{currentDrill.ko}</p>

            <div
              style={{
                padding: '10px 12px',
                borderRadius: 10,
                background: 'var(--bg)',
                border: '1px dashed var(--line-strong)',
                fontFamily: 'var(--font-mono)',
                fontSize: 13,
                color: 'var(--gem-blue)',
                marginBottom: 10
              }}
            >
              리듬·연음 가이드: {currentDrill.rhythmGuide}
            </div>
            <p style={{ fontSize: 12.5, color: 'var(--ink-2)', margin: 0, lineHeight: 1.55 }}>
              <b>발음 팁:</b> {currentDrill.phoneticTip}
            </p>
          </div>

          <div className="eng-modes" style={{ flexWrap: 'wrap', marginBottom: 12 }}>
            {[
              { rate: 0.75, label: '0.75x 천천히' },
              { rate: 0.95, label: '0.95x 자연속도' },
              { rate: 1.15, label: '1.15x 원어민' }
            ].map((item) => (
              <button
                key={item.rate}
                type="button"
                className={`eng-btn${shadowRate === item.rate ? ' is-active' : ''}`}
                onClick={() => playShadowOnce(item.rate)}
              >
                <VolumeIcon size={12} />
                <span>{item.label}{activeSpeedTag === item.rate ? ' · 재생중' : ''}</span>
              </button>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 14 }}>
            <button type="button" className="btn-pop" onClick={playSpeedLadder}>
              <VolumeIcon size={13} />
              <span>{isLadderPlaying ? '3단 자동 상승 진행 중…' : '0.75x → 0.95x → 1.15x 자동 훈련'}</span>
            </button>
            <button
              type="button"
              className={`eng-btn${isLooping ? ' is-active' : ''}`}
              onClick={toggleShadowLoop}
            >
              {isLooping ? '반복 루프 정지' : `현재 속도(${shadowRate}x) 무한 반복`}
            </button>
            {(isLooping || isLadderPlaying || activeSpeedTag !== null) && (
              <button type="button" className="btn-ghost" onClick={stopShadowing}>
                정지
              </button>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', gap: 10 }}>
            <button type="button" className="btn-ghost" onClick={() => moveDrill(-1)}>
              ← 이전 문장
            </button>
            <button type="button" className="btn-ghost" onClick={() => moveDrill(1)}>
              다음 문장 →
            </button>
          </div>
        </section>

        {/* LAB 3: Random Real-Situation Quick Response Quiz */}
        <section className="card lab-card">
          <div className="lab-card__head" style={{ justifyContent: 'space-between', flexWrap: 'wrap' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <span className="chapter chapter--green">Lab 3 · Quick Quiz</span>
              <h2>실전 상황 즉흥 응답 퀴즈</h2>
            </div>
            <button type="button" className="eng-btn" onClick={shuffleQuiz}>
              랜덤 셔플 · 리셋
            </button>
          </div>

          <p className="lab-desc">
            여행·스몰톡·회의·코드리뷰·면접 12가지 상황에서 원어민처럼 1초 만에 응답할 표현을 골라 보세요. 선택 즉시 완성 문장 발음이 재생됩니다.
          </p>

          <div className="lab-metrics" style={{ marginBottom: 14 }}>
            <div className="lab-m">
              <span>진행 문항</span>
              <b>
                {(quizPos % quizOrder.length) + 1} / {quizOrder.length}
              </b>
            </div>
            <div className="lab-m">
              <span>누적 정답</span>
              <b className="good">
                {correctCount} / {answeredCount}
              </b>
            </div>
            <div className="lab-m">
              <span>정확도</span>
              <b className={accuracyPct >= 80 ? 'good' : accuracyPct >= 50 ? 'warn' : ''}>
                {answeredCount > 0 ? `${accuracyPct}%` : '-'}
              </b>
            </div>
          </div>

          <div className="eng-quiz" style={{ marginTop: 0 }}>
            <div className="eyebrow">
              상황: {currentQuiz.category} — {currentQuiz.situation}
            </div>
            <p style={{ margin: '6px 0 6px', fontSize: 14.5, fontWeight: 700, color: 'var(--ink)' }}>
              {currentQuiz.promptKo}
            </p>
            <p style={{ margin: '0 0 10px', fontSize: 14.5, fontFamily: 'var(--font-mono)', color: 'var(--gem-blue)' }}>
              {selectedOpt ? currentQuiz.blankEn.replace('_____', currentQuiz.answer) : currentQuiz.blankEn}
            </p>

            <div className="eng-quiz__opts">
              {currentQuiz.options.map((opt) => {
                const isSelected = selectedOpt === opt;
                const isCorrect = opt === currentQuiz.answer;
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
                    onClick={() => handleSelectQuizOpt(opt)}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>

            {selectedOpt && (
              <div style={{ marginTop: 12, fontSize: 12.5, color: 'var(--ink-2)', lineHeight: 1.55 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
                  <CheckCircleIcon checked={selectedOpt === currentQuiz.answer} size={14} />
                  <b>
                    {selectedOpt === currentQuiz.answer
                      ? '정답입니다!'
                      : `정답은 "${currentQuiz.answer}" 입니다.`}
                  </b>
                </div>
                <p style={{ margin: '0 0 10px' }}>{currentQuiz.explanation}</p>
                <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                  <button
                    type="button"
                    className="eng-btn"
                    onClick={() =>
                      speakOnce(currentQuiz.blankEn.replace('_____', currentQuiz.answer), accent, 0.95)
                    }
                  >
                    <VolumeIcon size={12} />
                    <span>정답 문장 다시 듣기</span>
                  </button>
                  <button type="button" className="btn-pop" onClick={nextQuiz}>
                    다음 실전 상황 →
                  </button>
                </div>
              </div>
            )}
          </div>
        </section>
      </div>
    </>
  );
};
