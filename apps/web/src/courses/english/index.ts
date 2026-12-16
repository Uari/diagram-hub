import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { EnglishLab } from './EnglishLab';

const modules: CourseModule[] = [
  {
    id: 'eng-m1',
    code: 'Stage 1',
    title: '일상 & 해외 여행 필수 회화',
    color: '#ea580c',
    lessons: [
      {
        id: 'eng-1-1-cafe',
        unit: '1-1',
        title: '카페·식당 자연스러운 주문과 커스텀 요청',
        subtitle: '"Give me" 대신 원어민처럼 부드럽게 주문하고 옵션을 요청하는 실전 표현',
        tags: [{ text: '일상 회화', tone: 'sand' }, { text: 'TTS 롤플레이', tone: 'violet' }],
        goals: [
          'Could I get ~ / I’ll have ~ 패턴으로 자연스럽게 주문하기',
          '덜 달게, 얼음 적게, 테이크아웃 등 옵션 자연스럽게 붙이기'
        ],
        legend: [],
        steps: [
          {
            short: '카페 주문 실전',
            badge: 'DIALOGUE',
            badgeTone: 'amber',
            title: '주문은 "Could I get ~" 하나로 어떤 카페·식당에서도 통합니다',
            body: '<p>한국 학습자가 자주 쓰는 <code>Give me a coffee</code>는 다소 명령조로 들릴 수 있습니다. <span class="term">Could I get ~?</span> 또는 <span class="term">I’ll go with ~</span>를 쓰면 훨씬 세련되고 자연스럽습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '🗣️',
              title: '스튜디오 활용법',
              text: '먼저 [전체 듣기]로 리듬을 익힌 뒤, [🎭 롤플레이 (내 역할: B)] 모드로 전환해 직접 입으로 말해 보세요!'
            },
            hud: [
              { label: '상황', value: '뉴욕 로컬 카페', level: 'good' },
              { label: '난이도', value: 'A2 ~ B1', level: 'neutral' }
            ],
            english: {
              situation: '뉴욕 카페에서 음료 주문하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Barista (A)', role: 'A', en: 'Hi there! What can I get started for you today?', ko: '안녕하세요! 오늘 어떤 음료로 준비해 드릴까요?' },
                { speaker: 'You (B)', role: 'B', en: 'Hi! Could I get a medium iced oat latte, please?', ko: '안녕하세요! 미디엄 아이스 오트 라떼 한 잔 주실래요?', keyPhrase: 'Could I get ~, please?' },
                { speaker: 'Barista (A)', role: 'A', en: 'Sure thing. Anything else, or is that for here or to go?', ko: '알겠습니다. 더 필요하신 게 있나요? 매장에서 드시나요, 가져가시나요?' },
                { speaker: 'You (B)', role: 'B', en: "To go, please. Oh, and could you go light on the ice?", ko: '가져갈게요. 아, 그리고 얼음은 적게 넣어주실 수 있나요?', keyPhrase: 'go light on ~ (~을 적게 넣다)' }
              ],
              patterns: [
                {
                  pattern: 'Could I get + [메뉴], please?',
                  meaning: '~ 하나 주실 수 있을까요? (가장 자연스러운 주문 표현)',
                  examples: [
                    { en: 'Could I get an iced americano to go?', ko: '아이스 아메리카노 테이크아웃으로 주실래요?' },
                    { en: 'Could I get some extra napkins?', ko: '냅킨 좀 더 주실 수 있을까요?' }
                  ]
                },
                {
                  pattern: 'Could you go light on + [재료]?',
                  meaning: '~은 조금만/적게 넣어주시겠어요?',
                  examples: [
                    { en: 'Could you go light on the syrup?', ko: '시럽은 적게 넣어주시겠어요?' },
                    { en: 'Please go easy on the spice.', ko: '맵기는 약하게 해 주세요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '상대에게 "얼음을 조금만 넣어주실 수 있을까요?"라고 부드럽게 요청할 때 빈칸에 알맞은 표현은?',
                blankEn: 'Could you _____ on the ice?',
                answer: 'go light',
                options: ['go light', 'make small', 'drop down', 'give less'],
                explanation: '"go light on ~" 또는 "go easy on ~"이 음식/음료 재료를 적게 넣어달라는 가장 자연스러운 원어민 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-1-2-hotel',
        unit: '1-2',
        title: '호텔 체크인 & 예상치 못한 문제 해결',
        subtitle: '얼리 체크인 요청, 짐 보관, 객실 문제 정중하게 해결하기',
        tags: [{ text: '여행 영어', tone: 'blue' }, { text: '문제 해결', tone: 'mint' }],
        goals: [
          'Would it be possible to ~ 로 정중하게 가능 여부 묻기',
          '체크인 전 짐 보관(leave my luggage) 자연스럽게 요청하기'
        ],
        legend: [],
        steps: [
          {
            short: '얼리 체크인 요청',
            badge: 'TRAVEL',
            badgeTone: 'blue',
            title: '조심스럽게 부탁할 때는 "Would it be possible to ~"가 치트키입니다',
            body: '<p>호텔·공항처럼 서비스 담당자에게 규정 밖의 편의를 물어볼 때 <span class="term">Would it be possible to ~?</span>를 쓰면 상대가 기분 좋게 도와주고 싶어집니다.</p>',
            hud: [
              { label: '상황', value: '호텔 프런트 데스크', level: 'good' },
              { label: '핵심 패턴', value: 'Would it be possible to', level: 'good' }
            ],
            english: {
              situation: '호텔 얼리 체크인 및 짐 보관 문의',
              level: 'B1',
              lines: [
                { speaker: 'Front Desk (A)', role: 'A', en: 'Welcome to Grand Hotel. How may I assist you?', ko: '그랜드 호텔에 오신 걸 환영합니다. 무엇을 도와드릴까요?' },
                { speaker: 'You (B)', role: 'B', en: 'Hi, I have a reservation under Park. Would it be possible to check in early?', ko: '안녕하세요, Park 이름으로 예약했습니다. 일찍 체크인하는 게 가능할까요?', keyPhrase: 'a reservation under [성]' },
                { speaker: 'Front Desk (A)', role: 'A', en: "Your room isn't quite ready yet, but it'll be ready by 2 PM.", ko: '객실이 아직 준비 중인데, 오후 2시까지는 준비될 예정입니다.' },
                { speaker: 'You (B)', role: 'B', en: 'No problem at all. Could I leave my luggage here until then?', ko: '전혀 괜찮습니다. 그때까지 여기 짐을 좀 맡겨둘 수 있을까요?', keyPhrase: 'leave my luggage here' }
              ],
              patterns: [
                {
                  pattern: 'Would it be possible to + [동사원형]?',
                  meaning: '혹시 ~하는 게 가능할까요?',
                  examples: [
                    { en: 'Would it be possible to get a late checkout?', ko: '레이트 체크아웃이 가능할까요?' },
                    { en: 'Would it be possible to switch to a quieter room?', ko: '조금 더 조용한 방으로 바꿀 수 있을까요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"Park 이름으로 예약했어요"를 영어로 자연스럽게 말할 때 빈칸은?',
                blankEn: 'I have a reservation _____ Park.',
                answer: 'under',
                options: ['under', 'with', 'from', 'about'],
                explanation: '예약자 이름을 말할 때는 전치사 "under" (under my name / under Park)를 사용합니다.'
              }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'eng-m2',
    code: 'Stage 2',
    title: '글로벌 업무 & 개발 팀 회의',
    color: '#2563eb',
    lessons: [
      {
        id: 'eng-2-1-standup',
        unit: '2-1',
        title: '데일리 스탠드업 & 블로커(Blocker) 공유',
        subtitle: '어제 한 일, 오늘 할 일, 막힌 이슈를 30초 안에 명쾌하게 보고하는 실무 영어',
        tags: [{ text: 'IT 비즈니스', tone: 'blue' }, { text: '스탠드업', tone: 'violet' }],
        goals: [
          'wrap up / work on / blocked by 3단 구조로 깔끔하게 업무 보고하기',
          '팀원에게 도움을 요청하며 다음 액션을 제안하기'
        ],
        legend: [],
        steps: [
          {
            short: '30초 스탠드업',
            badge: 'STANDUP',
            badgeTone: 'blue',
            title: '어제 완료(wrapped up) → 오늘 예정(working on) → 블로커(blocked by)',
            body: '<p>글로벌 개발팀 스탠드업은 긴 설명보다 <b>3문장 구조</b>가 핵심입니다. 완료는 <span class="term">wrapped up</span>, 진행 중은 <span class="term">working on</span>, 막힘은 <span class="term">blocked by</span>를 씁니다.</p>',
            hud: [
              { label: '상황', value: '글로벌 팀 데일리 미팅', level: 'good' },
              { label: '핵심 동사', value: 'wrap up / blocked by', level: 'good' }
            ],
            english: {
              situation: '글로벌 개발팀 데일리 스탠드업',
              level: 'B1-B2',
              lines: [
                { speaker: 'Tech Lead (A)', role: 'A', en: 'Morning! Could you give us a quick update on the sync API?', ko: '좋은 아침이에요! 동기화 API 진행 상황 간단히 공유해 주실래요?' },
                { speaker: 'You (B)', role: 'B', en: 'Sure. Yesterday I wrapped up the login endpoint and tested it locally.', ko: '네. 어제는 로그인 엔드포인트를 마무리하고 로컬 테스트를 마쳤습니다.', keyPhrase: 'wrap up (마무리하다)' },
                { speaker: 'You (B)', role: 'B', en: "Today I'm working on the bookmark sync, though I'm slightly blocked by a CORS config issue.", ko: '오늘은 북마크 동기화를 작업 중인데, CORS 설정 이슈 때문에 살짝 막혀 있습니다.', keyPhrase: 'be blocked by (~ 때문에 막히다)' },
                { speaker: 'Tech Lead (A)', role: 'A', en: "Got it. Let's hop on a quick 5-minute call right after this.", ko: '알겠어요. 이 회의 끝나고 바로 5분만 짧게 통화해서 같이 봐요.' }
              ],
              patterns: [
                {
                  pattern: 'Yesterday I wrapped up ~ / Today I’m working on ~',
                  meaning: '어제 ~을 끝냈고, 오늘은 ~을 작업 중입니다',
                  examples: [
                    { en: 'I just wrapped up the deployment script.', ko: '배포 스크립트를 방금 마무리했습니다.' },
                    { en: "Let's hop on a quick call to sort this out.", ko: '이거 해결하러 잠깐 통화해요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"어제 인증 기능 구현을 마무리했어요"에서 "마무리하다"에 가장 자연스러운 구동사는?',
                blankEn: 'Yesterday I _____ the authentication feature.',
                answer: 'wrapped up',
                options: ['wrapped up', 'closed off', 'ended down', 'put away'],
                explanation: '"wrap up"은 업무·회의·태스크를 깔끔하게 끝마쳤을 때 실무에서 가장 자주 쓰는 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-2-2-schedule',
        unit: '2-2',
        title: '일정 조율 · 정중한 거절과 대안 제시',
        subtitle: '시간이 안 될 때 무례하지 않게 거절하고 바로 새 일정을 잡는 비즈니스 화법',
        tags: [{ text: '미팅 조율', tone: 'sand' }, { text: '비즈니스', tone: 'blue' }],
        goals: [
          'have a conflict / tied up 으로 겹치는 일정 자연스럽게 알리기',
          'Would [요일] work for you instead? 로 대안 제안하기'
        ],
        legend: [],
        steps: [
          {
            short: '일정 변경 제안',
            badge: 'RESCHEDULE',
            badgeTone: 'amber',
            title: '거절 후 바로 "대신 이 시간은 어때요?"를 붙이는 것이 프로의 매너입니다',
            body: '<p><code>I am busy</code>보다 <span class="term">I have a conflict at that time</span>이 훨씬 전문적이며, 곧바로 <span class="term">Would ~ work for you?</span>로 공을 넘기면 일정이 한 번에 확정됩니다.</p>',
            hud: [
              { label: '상황', value: '파트너 미팅 일정 조율', level: 'good' },
              { label: '난이도', value: 'B1 ~ B2', level: 'neutral' }
            ],
            english: {
              situation: '겹치는 미팅 일정 재조율하기',
              level: 'B1-B2',
              lines: [
                { speaker: 'PM (A)', role: 'A', en: 'Hey, are you free tomorrow at 2 PM to review the roadmap?', ko: '안녕하세요, 내일 오후 2시에 로드맵 리뷰 가능하신가요?' },
                { speaker: 'You (B)', role: 'B', en: 'I actually have a conflict at 2 PM. Would 4 PM work for you instead?', ko: '사실 2시에 겹치는 일정이 있어요. 대신 오후 4시는 괜찮으실까요?', keyPhrase: 'have a conflict / Would ~ work for you?' },
                { speaker: 'PM (A)', role: 'A', en: "4 PM works great for me. I'll send over a calendar invite.", ko: '4시 아주 좋습니다. 캘린더 초대장 보내드릴게요.' }
              ],
              patterns: [
                {
                  pattern: 'Would [시간] work for you instead?',
                  meaning: '대신 [시간]은 괜찮으실까요?',
                  examples: [
                    { en: 'Would Friday morning work on your end?', ko: '그쪽에서는 금요일 오전이 괜찮으실까요?' },
                    { en: 'That works on my end!', ko: '제 쪽에서는 그 시간 괜찮습니다!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"그 시간에 다른 일정이 겹쳐 있어요"를 가장 자연스러운 비즈니스 영어로 표현하면?',
                blankEn: 'I actually have a _____ at 2 PM.',
                answer: 'conflict',
                options: ['conflict', 'crash', 'duplicate', 'overlapper'],
                explanation: '캘린더 일정이 겹칠 때는 "have a conflict" 또는 "have a scheduling conflict"가 표준 표현입니다.'
              }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'eng-m3',
    code: 'Stage 3',
    title: '의견 제시 · 코드리뷰 & 네트워킹',
    color: '#7c3aed',
    lessons: [
      {
        id: 'eng-3-1-feedback',
        unit: '3-1',
        title: '코드리뷰 & 부드러운 의견 제시와 반박',
        subtitle: '상대 기분을 상하게 하지 않으면서 기술적 대안을 설득력 있게 말하는 법',
        tags: [{ text: '협업', tone: 'violet' }, { text: '설득', tone: 'mint' }],
        goals: [
          'That makes sense, though ~ 로 공감 후 내 의견 덧붙이기',
          'What do you think about ~ 로 부드럽게 개선안 제안하기'
        ],
        legend: [],
        steps: [
          {
            short: '공감 후 대안 제시',
            badge: 'FEEDBACK',
            badgeTone: 'violet',
            title: '"맞는 말씀인데, 한 가지 우려되는 점은…" 쿠션 화법 익히기',
            body: '<p>바로 <code>No, that is wrong</code> 대신 <span class="term">That makes sense, though one thing to consider is ~</span>를 쓰면 논리적이면서도 협업하기 좋은 인상을 줍니다.</p>',
            hud: [
              { label: '상황', value: '아키텍처 설계 리뷰', level: 'good' },
              { label: '화법', value: 'Yes-And 쿠션 전략', level: 'good' }
            ],
            english: {
              situation: '기술 설계 리뷰에서 대안 제시하기',
              level: 'B2',
              lines: [
                { speaker: 'Engineer (A)', role: 'A', en: 'I was thinking of storing all user progress only in localStorage.', ko: '사용자 진도를 그냥 localStorage에만 저장하면 어떨까 생각했어요.' },
                { speaker: 'You (B)', role: 'B', en: 'That makes sense for an MVP, though one thing to consider is syncing across mobile and desktop.', ko: 'MVP로는 합리적이네요. 다만 모바일과 데스크톱 간 동기화도 함께 고려해 봐야 할 것 같아요.', keyPhrase: 'That makes sense, though ~' },
                { speaker: 'You (B)', role: 'B', en: 'What do you think about adding a lightweight SQLite API so it syncs automatically?', ko: '자동 동기화되도록 가벼운 SQLite API를 붙이는 건 어떻게 생각하세요?', keyPhrase: 'What do you think about ~ing?' }
              ],
              patterns: [
                {
                  pattern: 'That makes sense, though one thing to consider is ~',
                  meaning: '일리가 있네요, 다만 한 가지 고려할 점은 ~입니다',
                  examples: [
                    { en: 'Good point, though we should watch out for latency.', ko: '좋은 지적이에요, 다만 지연시간을 주의해야 합니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"~해 보는 건 어떻게 생각하세요?"라고 부드럽게 제안할 때 올바른 문법은?',
                blankEn: 'What do you think about _____ a lightweight API?',
                answer: 'adding',
                options: ['adding', 'to add', 'add', 'added'],
                explanation: '전치사 about 뒤에는 동명사(-ing)가 와야 하므로 "about adding"이 맞습니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-3-2-networking',
        unit: '3-2',
        title: '컨퍼런스 네트워킹 & 자연스러운 스몰톡',
        subtitle: '처음 만난 사람과 어색하지 않게 대화를 열고 기분 좋게 마무리하는 표현',
        tags: [{ text: '스몰톡', tone: 'sand' }, { text: '네트워킹', tone: 'mint' }],
        goals: [
          'What brings you here? / What are you working on these days? 로 대화 열기',
          'It was great chatting with you! 로 깔끔하게 대화 마무리하기'
        ],
        legend: [],
        steps: [
          {
            short: '네트워킹 아이스브레이킹',
            badge: 'SMALL TALK',
            badgeTone: 'green',
            title: '"여기 어떻게 오시게 됐어요?" 한 마디면 대화가 자연스럽게 풀립니다',
            body: '<p>행사·밋업에서 처음 만난 사람에게는 <span class="term">What brings you here?</span>와 <span class="term">How are you liking the event so far?</span>가 가장 자연스러운 오프닝입니다.</p>',
            hud: [
              { label: '상황', value: '테크 컨퍼런스 라운지', level: 'good' },
              { label: '핵심', value: '열린 질문으로 대화 유도', level: 'good' }
            ],
            english: {
              situation: '컨퍼런스에서 처음 만난 개발자와 스몰톡',
              level: 'B1',
              lines: [
                { speaker: 'Attendee (A)', role: 'A', en: 'Hey! How are you liking the conference so far?', ko: '안녕하세요! 지금까지 컨퍼런스 어떠세요?' },
                { speaker: 'You (B)', role: 'B', en: "It's been really inspiring! Especially the AI agent session. What brings you here?", ko: '정말 영감이 되네요! 특히 AI 에이전트 세션이 좋았어요. 어떤 계기로 오셨나요?', keyPhrase: 'What brings you here?' },
                { speaker: 'Attendee (A)', role: 'A', en: "I'm building cloud infrastructure tools. What are you working on these days?", ko: '클라우드 인프라 도구를 만들고 있어요. 요즘 어떤 프로젝트 하세요?' },
                { speaker: 'You (B)', role: 'B', en: "I'm building a personal interactive learning platform. Let's connect on LinkedIn!", ko: '개인용 인터랙티브 학습 플랫폼을 만들고 있어요. 링크드인 연결해요!', keyPhrase: "Let's connect on ~" }
              ],
              patterns: [
                {
                  pattern: 'What brings you here? / What are you working on these days?',
                  meaning: '어떻게 오시게 됐어요? / 요즘 어떤 일(프로젝트) 하세요?',
                  examples: [
                    { en: 'How are you liking Seoul so far?', ko: '지금까지 서울 여행 어떠세요?' },
                    { en: "It was great chatting with you. Let's stay in touch!", ko: '대화 나눠서 즐거웠어요. 계속 연락해요!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '처음 만난 상대에게 "여기 어떤 계기로 오셨어요?"라고 자연스럽게 묻는 표현은?',
                blankEn: '_____ brings you here today?',
                answer: 'What',
                options: ['What', 'Why', 'How', 'Which'],
                explanation: '"What brings you here?"는 직역하면 "무엇이 당신을 여기로 이끌었나요?"로, 상대의 방문 목적을 묻는 가장 자연스러운 관용 표현입니다.'
              }
            }
          }
        ]
      }
    ]
  }
];

const references: ReferenceItem[] = [
  { cat: '학습법', stage: '전 단계', year: '핵심 원칙', authors: 'Shadowing Method', title: '3단계 섀도잉 훈련법 (듣기 → 가리고 말하기 → 롤플레이)', venue: 'Diagram Hub English Studio', note: '눈으로만 읽지 않고 TTS 0.95x 속도로 입을 열어 따라 말할 때 회화 근육이 가장 빠르게 붙습니다.' },
  { cat: '비즈니스', stage: 'Stage 2-3', year: '필수 패턴', authors: 'Global Engineering Comm', title: '원격·글로벌 개발팀 커뮤니케이션 필수 표현 50선', venue: 'Standup · PR Review · Incident', note: '완곡한 제안(What do you think about), 블로커 보고(blocked by), 쿠션 화법(That makes sense, though) 집중 정리.' }
];

export const englishCourse: CoursePlugin = {
  manifest: getCourseManifest('english')!,
  modules,
  references,
  LabComponent: EnglishLab
};
