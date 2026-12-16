import type { CourseModule } from '@diagram-hub/shared';

export const englishStage2_3: CourseModule[] = [
  {
    id: 'eng-m2',
    code: 'Stage 2',
    title: '일상 & 해외 여행 실전 생존 (CEFR A2 → B1)',
    color: '#059669',
    lessons: [
      {
        id: 'eng-2-1-cafe',
        unit: '2-1',
        title: '카페·식당 자연스러운 주문, 커스텀 요청, 계산/팁',
        subtitle: '"Give me" 대신 원어민처럼 부드럽게 주문하고 커스텀·계산·포장까지 막힘없이 해결하기',
        tags: [{ text: '카페/식당', tone: 'sand' }, { text: '여행 생존', tone: 'mint' }],
        goals: [
          'Could I get ~ / go light on ~ 패턴으로 음료·음식 옵션을 자연스럽게 요청하기',
          '계산서 요청(check), 분할 결제(split the bill), 남은 음식 포장(box to go) 완벽 해결하기'
        ],
        legend: [],
        steps: [
          {
            short: '카페 주문과 커스텀',
            badge: 'ORDERING',
            badgeTone: 'amber',
            title: '주문은 "Could I get ~", 옵션은 "go light on / on the side"',
            body: '<p>한국 학습자가 자주 쓰는 <code>Give me a coffee</code>는 다소 명령조로 들립니다. <span class="term">Could I get ~?</span>나 <span class="term">I\'ll go with ~</span>를 쓰면 세련됩니다. 또한 "얼음 적게"는 <code>less ice</code>보다 <span class="term">go light on the ice</span>, "테이크아웃"은 <code>take-out</code>(음식 포장)보다 카페에서 <span class="term">to go</span>(미국) / <span class="term">takeaway</span>(영국)를 씁니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '콩글리시 주의: Ice Americano (X) → Iced Americano (O)',
              text: '차갑게 만든 음료는 반드시 과거분사 "iced"(아이스드)를 붙입니다. "아이스 오트 라떼"는 "an iced oat latte"입니다.'
            },
            changes: [
              { type: 'mod', text: 'Take-out coffee → To go (US) / Takeaway (UK)' },
              { type: 'add', text: '커스텀 요청: go light on ~ (~을 적게), on the side (소스는 따로)' }
            ],
            paper: 'I. S. P. Nation (2007), The Four Strands — 실제 여행 직전 고빈도 서비스 대화를 롤플레이로 연습하면 현장에서의 인지 부하가 크게 낮아집니다.',
            hud: [
              { label: '상황', value: '뉴욕 로컬 카페 주문', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'Could I get / go light on', level: 'good' }
            ],
            english: {
              situation: '해외 로컬 카페에서 음료와 디저트 커스텀 주문하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Barista (A)', role: 'A', en: 'Hi there! What can I get started for you today?', ko: '안녕하세요! 오늘 어떤 음료로 준비해 드릴까요?' },
                { speaker: 'You (B)', role: 'B', en: 'Hi! Could I get a medium iced oat latte and a blueberry muffin?', ko: '안녕하세요! 미디엄 아이스 오트 라떼 한 잔이랑 블루베리 머핀 하나 주실래요?', keyPhrase: 'Could I get ~' },
                { speaker: 'Barista (A)', role: 'A', en: 'Sure thing. Is that for here or to go? And would you like the muffin warmed up?', ko: '알겠습니다. 매장에서 드시나요, 가져가시나요? 머핀은 데워드릴까요?' },
                { speaker: 'You (B)', role: 'B', en: 'To go, please, and yes to warming it up. Oh, could you go light on the ice?', ko: '가져갈게요, 머핀도 데워주세요. 아, 그리고 얼음은 적게 넣어주실 수 있나요?', keyPhrase: 'for here or to go / go light on ~' }
              ],
              patterns: [
                {
                  pattern: 'Could I get [메뉴], please?',
                  meaning: '~ 하나 주실 수 있을까요? (가장 자연스러운 주문)',
                  examples: [
                    { en: 'Could I get a decaf americano to go?', ko: '디카페인 아메리카노 테이크아웃으로 주실래요?' },
                    { en: 'Could I get the dressing on the side?', ko: '드레싱은 따로 주실 수 있을까요?' }
                  ]
                },
                {
                  pattern: 'Could you go light / easy on [재료]?',
                  meaning: '~은 조금만/적게 넣어주시겠어요?',
                  examples: [
                    { en: 'Could you go light on the syrup?', ko: '시럽은 적게 넣어주시겠어요?' },
                    { en: 'Please go easy on the cilantro.', ko: '고수는 조금만 넣어 주세요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"얼음을 적게 넣어주실 수 있을까요?"를 원어민 표현으로 완성하면?',
                blankEn: 'Could you _____ on the ice, please?',
                answer: 'go light',
                options: ['go light', 'put small', 'make less', 'drop low'],
                explanation: '"go light on ~" 또는 "go easy on ~"이 특정 재료를 적게 넣어 달라는 가장 자연스러운 표현입니다.'
              }
            }
          },
          {
            short: '식당 계산·분할·포장',
            badge: 'DINING',
            badgeTone: 'green',
            title: '식당 마무리 3종 세트: 계산서 · 더치페이 · 남은 음식 포장',
            body: '<p>해외 식당에서는 자리에서 서버를 불러 계산합니다. "계산서 주세요"는 <span class="term">Could we get the check, please?</span>(영국: <code>the bill</code>), 친구와 나눠 낼 때는 <span class="term">Could we split the check?</span>라고 합니다. 음식이 남았을 때는 <code>doggy bag</code>보다 <span class="term">Could I get a box to go?</span>가 훨씬 현대적이고 깔끔합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '미국 식당 팁(Tip) 문화 체크',
              text: '카드 단말기 화면에 18% / 20% / 22% 버튼이 뜹니다. 영수증에 "Gratuity included"(서비스료 포함)가 이미 찍혀 있는지 꼭 확인하세요!'
            },
            changes: [
              { type: 'add', text: '계산 요청: Could we get the check / bill when you have a moment?' },
              { type: 'add', text: '포장 & 더치페이: a box to go / split the check two ways' }
            ],
            paper: 'CEFR A2–B1 Can-Do Descriptors — 일상 서비스 거래(주문·수정·결제)를 정중하고 명확하게 처리하는 능력이 B1 독립 사용자의 핵심 지표입니다.',
            hud: [
              { label: '상황', value: '레스토랑 식사 마무리', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'check / split / box to go', level: 'good' }
            ],
            english: {
              situation: '레스토랑에서 남은 음식 포장과 분할 결제 요청하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Server (A)', role: 'A', en: 'How was everything tonight? Can I get you any dessert?', ko: '오늘 식사는 어떠셨나요? 디저트 필요하신가요?' },
                { speaker: 'You (B)', role: 'B', en: "Everything was delicious, thanks! We're all set—could we get the check, please?", ko: '전부 정말 맛있었어요, 감사합니다! 충분해요—계산서 좀 주실 수 있을까요?', keyPhrase: "We're all set / get the check" },
                { speaker: 'You (B)', role: 'B', en: 'Also, could I get a box to go for the rest of the pasta?', ko: '그리고 남은 파스타 담아 갈 포장 용기 하나 주실 수 있을까요?', keyPhrase: 'a box to go' },
                { speaker: 'Server (A)', role: 'A', en: 'Of course! Would you like that on one check or split?', ko: '물론이죠! 한 번에 계산하시나요, 나눠서 드릴까요?' },
                { speaker: 'You (B)', role: 'B', en: 'Could we split it evenly on two cards? Thanks so much!', ko: '카드 두 장으로 똑같이 나눠 결제할 수 있을까요? 정말 감사합니다!', keyPhrase: 'split it evenly' }
              ],
              patterns: [
                {
                  pattern: "We're all set. Could we get the check?",
                  meaning: '저희는 충분해요(더 필요 없어요). 계산서 좀 주시겠어요?',
                  examples: [
                    { en: "I'm all set for now, thank you.", ko: '지금은 괜찮아요(충분해요), 감사합니다.' },
                    { en: 'Could we get the check whenever you are ready?', ko: '편하실 때 계산서 좀 가져다주시겠어요?' }
                  ]
                },
                {
                  pattern: 'Could we split the check / bill?',
                  meaning: '계산서 좀 나눠서 결제할 수 있을까요?',
                  examples: [
                    { en: 'Could we split the bill three ways?', ko: '세 명으로 나눠서 결제할 수 있을까요?' },
                    { en: "Let's put it all on one check.", ko: '한 번에 같이 계산할게요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '서버가 디저트나 추가 음료를 권할 때 "저희는 충분해요, 감사합니다"라고 자연스럽게 답하는 표현은?',
                blankEn: "No thanks, we're all _____.",
                answer: 'set',
                options: ['set', 'done', 'full', 'over'],
                explanation: '"I\'m / We\'re all set"은 추가 주문이나 도움이 더 필요 없다는 뜻을 가장 부드럽게 전하는 만능 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-2-2-airport',
        unit: '2-2',
        title: '공항 체크인·입국심사·환승·수하물 분실 해결',
        subtitle: '긴장되는 공항 수속과 입국심사 질문부터 연착·수하물 지연 트러블슈팅까지 완벽 대비',
        tags: [{ text: '공항/입국', tone: 'blue' }, { text: '문제 해결', tone: 'violet' }],
        goals: [
          '체크인 좌석 요청(window/aisle seat)과 입국심사 핵심 3질문에 침착하게 답하기',
          '연결편 지연·수하물 미도착(missing bag) 시 항공사 데스크에 정확히 대응하기'
        ],
        legend: [],
        steps: [
          {
            short: '체크인과 입국심사',
            badge: 'AIRPORT',
            badgeTone: 'blue',
            title: '입국심사는 길게 말할 필요 없습니다 — 3대 질문 핵심 키워드만 또박또박',
            body: '<p>입국심사관의 질문은 99% 정해져 있습니다: 1) 방문 목적(<code>What is the purpose of your visit?</code> → <span class="term">Sightseeing / Business</span>), 2) 체류 기간(<code>How long are you staying?</code> → <span class="term">For five days</span>), 3) 숙소(<code>Where are you staying?</code> → <span class="term">At the Grand Hotel downtown</span>). 짧고 명확하게 답하는 것이 가장 좋습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '발음 주의: aisle seat [아일 싯]',
              text: '복도 쪽 좌석을 뜻하는 "aisle"은 s가 묵음이어서 "아이슬"이 아니라 "아일 [aɪl]"로 발음합니다.'
            },
            changes: [
              { type: 'add', text: '위탁 수하물: check a bag / 기내 반입: carry-on bag' },
              { type: 'add', text: '입국 답변 3단: Sightseeing / For a week / Staying at [호텔명]' }
            ],
            paper: 'Stephen D. Krashen (1982), Comprehensible Input — 예측 가능한 스크립트(공항·입국)를 미리 익혀두면 실제 긴장 상황에서도 정의적 여과(불안)가 낮아집니다.',
            hud: [
              { label: '상황', value: '체크인 & 입국심사대', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 어휘', value: 'aisle seat / purpose of visit', level: 'good' }
            ],
            english: {
              situation: '공항 체크인 수하물 부치기와 도착지 입국심사 통과하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Agent (A)', role: 'A', en: 'Good morning! Are you checking any bags today?', ko: '안녕하세요! 오늘 부치실 수하물이 있으신가요?', keyPhrase: 'checking any bags' },
                { speaker: 'You (B)', role: 'B', en: 'Yes, just this one suitcase. Also, is an aisle seat still available?', ko: '네, 이 캐리어 하나만요. 그리고 혹시 복도 쪽 좌석이 남아 있을까요?', keyPhrase: 'aisle seat still available' },
                { speaker: 'Officer (A)', role: 'A', en: 'Welcome to the US. What is the purpose of your trip, and how long will you be staying?', ko: '미국에 오신 걸 환영합니다. 방문 목적이 무엇이고 얼마나 체류하시나요?' },
                { speaker: 'You (B)', role: 'B', en: "I'm here for sightseeing and attending a tech conference. I'll be staying for six days.", ko: '관광과 테크 컨퍼런스 참석차 왔습니다. 6일 동안 머물 예정입니다.', keyPhrase: "I'm here for ~ / staying for [기간]" }
              ],
              patterns: [
                {
                  pattern: 'Is a(n) [window / aisle] seat available?',
                  meaning: '창가/복도 좌석 남아 있을까요?',
                  examples: [
                    { en: 'Could I get a window seat near the front if available?', ko: '가능하면 앞쪽 창가 자리로 받을 수 있을까요?' },
                    { en: 'Is my bag checked all the way through to London?', ko: '제 수하물이 런던까지 한 번에 연결되나요?' }
                  ]
                },
                {
                  pattern: "I'm here for [목적]. I'll be staying for [기간].",
                  meaning: '[목적]으로 왔고요, [기간] 동안 체류할 예정입니다.',
                  examples: [
                    { en: "I'm here on vacation. I'll be staying for ten days.", ko: '휴가차 왔습니다. 열흘 동안 머물 예정이에요.' },
                    { en: "I have my return ticket and hotel booking right here.", ko: '왕복 항공권이랑 호텔 예약 내역 여기 있습니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '체크인 카운터에서 "제 짐이 최종 목적지까지 바로 연결되나요?"라고 물을 때 빈칸은?',
                blankEn: 'Is my bag checked all the way _____ to Paris?',
                answer: 'through',
                options: ['through', 'over', 'across', 'into'],
                explanation: '"checked all the way through to [목적지]"는 환승 시 짐을 중간에 찾지 않고 최종 목적지까지 직송되는지 묻는 항공 표준 표현입니다.'
              }
            }
          },
          {
            short: '연착·수하물 분실 대응',
            badge: 'TROUBLESHOOT',
            badgeTone: 'amber',
            title: '비행기가 지연되거나 짐이 안 나왔을 때 당황하지 않고 권리 챙기기',
            body: '<p>여행 중 가장 당황스러운 순간이 <b>환승편 놓침(missed connection)</b>과 <b>수하물 미도착(delayed/missing bag)</b>입니다. 이때 감정적으로 말하기보다 <span class="term">My bag didn\'t come out on the carousel</span>(컨베이어 벨트에 제 짐이 안 나왔어요)와 <span class="term">Could you have it delivered to my hotel?</span>(호텔로 배송해 주실 수 있나요?)처럼 해결책을 정확히 요구하세요.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '수하물 분실 시 필수 확인 2가지',
              text: '1) 수하물 태그(baggage claim tag) 보여주기 2) 접수 번호(reference number)와 호텔 배송(delivery) 여부 확인하기!'
            },
            changes: [
              { type: 'add', text: '수하물 미도착 신고: My bag didn\'t show up on the baggage carousel.' },
              { type: 'add', text: '연결편 재예약: Could you rebook me on the next available flight?' }
            ],
            paper: 'CEFR B1 — 여행 중 발생하는 예기치 못한 문제(연착·분실·변경)를 구체적인 사실과 요청 사항으로 설명할 수 있는 것이 중급 회화의 분기점입니다.',
            hud: [
              { label: '상황', value: '공항 수하물 서비스 데스크', level: 'warn' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'file a report / have it delivered', level: 'good' }
            ],
            english: {
              situation: '수하물 벨트에서 캐리어가 나오지 않아 항공사 데스크에 신고하기',
              level: 'B1',
              lines: [
                { speaker: 'You (B)', role: 'B', en: "Excuse me, my checked bag didn't come out on the carousel. Here is my claim tag.", ko: '실례지만, 제 위탁 수하물이 벨트에 안 나왔어요. 여기 수하물 태그 있습니다.', keyPhrase: "didn't come out on the carousel" },
                { speaker: 'Staff (A)', role: 'A', en: "I'm so sorry about that. Let me scan your tag and check where it is.", ko: '정말 죄송합니다. 태그를 스캔해서 지금 어디 있는지 확인해 볼게요.' },
                { speaker: 'Staff (A)', role: 'A', en: 'It looks like it missed the connection in Tokyo. It will arrive on the next flight tonight.', ko: '도쿄 환승편을 놓친 것 같네요. 오늘 밤 다음 비행기로 도착할 예정입니다.' },
                { speaker: 'You (B)', role: 'B', en: 'Got it. Could you have it delivered to my hotel once it arrives? And could I get a reference number?', ko: '알겠습니다. 도착하면 제 호텔로 배송해 주실 수 있을까요? 그리고 접수 번호도 받을 수 있을까요?', keyPhrase: 'have it delivered to ~ / reference number' }
              ],
              patterns: [
                {
                  pattern: 'Could you have [물건] delivered to [장소]?',
                  meaning: '[물건]을 [장소]로 배송해 주실 수 있을까요?',
                  examples: [
                    { en: 'Could you have my luggage delivered to this address?', ko: '제 짐을 이 주소로 배송해 주실 수 있나요?' },
                    { en: 'How long will it take to be delivered?', ko: '배송되는 데 얼마나 걸릴까요?' }
                  ]
                },
                {
                  pattern: 'Could you rebook me on the next available flight?',
                  meaning: '가장 빠른 다음 항공편으로 재예약해 주실 수 있을까요?',
                  examples: [
                    { en: 'My flight was delayed, so I missed my connection.', ko: '비행기가 지연돼서 환승편을 놓쳤어요.' },
                    { en: 'Does the airline cover a meal voucher or hotel?', ko: '항공사에서 식사 바우처나 호텔을 지원해 주나요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"짐이 도착하면 제 호텔로 배송해 주실 수 있을까요?"를 사역동사 have 패턴으로 완성하면?',
                blankEn: 'Could you have it _____ to my hotel?',
                answer: 'delivered',
                options: ['delivered', 'deliver', 'delivering', 'delivery'],
                explanation: '사물(it)이 배송"되는" 수동 관계이므로 "have + 사물 + 과거분사(delivered)" 구조를 사용합니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-2-3-hotel',
        unit: '2-3',
        title: '호텔 얼리 체크인·짐 보관·객실 문제 정중하게 해결하기',
        subtitle: '프런트 데스크에서 편의를 부탁하고, 소음·에어컨·청결 문제를 기분 좋게 해결받는 화법',
        tags: [{ text: '호텔 회화', tone: 'blue' }, { text: '정중한 클레임', tone: 'mint' }],
        goals: [
          'Would it be possible to ~ 로 얼리 체크인·짐 보관·레이트 체크아웃 요청하기',
          '객실 설비 이상이나 소음 문제를 화내지 않고 신속히 조치받기'
        ],
        legend: [],
        steps: [
          {
            short: '얼리 체크인 & 짐 보관',
            badge: 'CHECK-IN',
            badgeTone: 'blue',
            title: '규정 밖의 편의를 물을 때는 "Would it be possible to ~?"가 치트키입니다',
            body: '<p>호텔 프런트에서 "제 이름으로 예약했어요"는 전치사 <span class="term">under</span>를 써서 <code>I have a reservation under Park</code>라고 말합니다. 일찍 도착해 방을 먼저 받을 수 있는지 물을 때는 <span class="term">Would it be possible to check in early?</span>를 쓰고, 아직 준비가 안 됐다면 자연스럽게 <span class="term">Could I store/leave my luggage here?</span>로 넘어가세요.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '호텔 필수 어휘 체크',
              text: '보증금 = deposit / incidentals(부대비용 가승인), 조식 포함 = breakfast included, 짐 맡기기 = leave / store my luggage.'
            },
            changes: [
              { type: 'add', text: '예약 확인: I have a reservation under [성/이름].' },
              { type: 'add', text: '정중한 편의 요청: Would it be possible to check in early / get a late checkout?' }
            ],
            paper: 'Penelope Brown & Stephen Levinson (1987), Politeness Theory — 상대의 재량에 맡기는 "Would it be possible to ~?" 형식은 서비스 직원의 협조 의사를 극대화합니다.',
            hud: [
              { label: '상황', value: '호텔 프런트 데스크', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'reservation under / possible to', level: 'good' }
            ],
            english: {
              situation: '체크인 시간보다 2시간 일찍 도착해 얼리 체크인과 짐 보관 문의하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Front Desk (A)', role: 'A', en: 'Welcome to Grand Hotel! How may I assist you today?', ko: '그랜드 호텔에 오신 걸 환영합니다! 무엇을 도와드릴까요?' },
                { speaker: 'You (B)', role: 'B', en: 'Hi, I have a reservation under Park. Would it be possible to check in a bit early?', ko: '안녕하세요, Park 이름으로 예약했습니다. 조금 일찍 체크인하는 게 가능할까요?', keyPhrase: 'a reservation under [성]' },
                { speaker: 'Front Desk (A)', role: 'A', en: "Let me check... Your room isn't quite ready yet, but it should be ready by 2 PM.", ko: '확인해 볼게요... 객실이 아직 준비 중인데, 오후 2시까지는 준비될 것 같습니다.' },
                { speaker: 'You (B)', role: 'B', en: 'No problem at all. Could I leave my luggage here until then? Also, is breakfast included in my booking?', ko: '전혀 괜찮습니다. 그때까지 여기 짐을 좀 맡겨둘 수 있을까요? 그리고 제 예약에 조식이 포함되어 있나요?', keyPhrase: 'leave my luggage here / included' }
              ],
              patterns: [
                {
                  pattern: 'Would it be possible to [동사원형]?',
                  meaning: '혹시 ~하는 게 가능할까요?',
                  examples: [
                    { en: 'Would it be possible to get a late checkout tomorrow?', ko: '내일 레이트 체크아웃이 가능할까요?' },
                    { en: 'Would it be possible to get a room on a higher floor?', ko: '조금 더 높은 층 객실로 받을 수 있을까요?' }
                  ]
                },
                {
                  pattern: 'I have a reservation under [이름].',
                  meaning: '[이름]으로 예약되어 있습니다.',
                  examples: [
                    { en: 'Hi, we have a dinner reservation under Kim for two.', ko: '안녕하세요, Kim 이름으로 2명 저녁 예약했습니다.' },
                    { en: 'Could you double-check if breakfast is included?', ko: '조식이 포함되어 있는지 한 번만 다시 확인해 주실래요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"Park 이름으로 예약했어요"라고 프런트에 말할 때 빈칸에 알맞은 전치사는?',
                blankEn: 'Hi, I have a reservation _____ Park.',
                answer: 'under',
                options: ['under', 'with', 'from', 'by'],
                explanation: '호텔·식당에서 예약자 명의를 말할 때는 반드시 전치사 "under"를 사용합니다.'
              }
            }
          },
          {
            short: '객실 문제 해결 요청',
            badge: 'SERVICE',
            badgeTone: 'amber',
            title: '화내지 않고 단호하게! 객실 문제를 5분 만에 해결받는 표현',
            body: '<p>방에 들어갔는데 에어컨이 안 되거나 뜨거운 물이 안 나올 때, <code>It is broken!</code>만 던지면 날카롭게 들립니다. <span class="term">There seems to be an issue with ~</span>(~에 문제가 좀 있는 것 같아요) 또는 <span class="term">The AC doesn\'t seem to be working</span>(에어컨이 작동하지 않는 것 같아요)처럼 사실을 부드럽게 전달하면 직원이 훨씬 빠르게 움직입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '부드러운 문제 제기 공식: seem to',
              text: '"It\'s not working"보다 "It doesn\'t seem to be working"처럼 seem을 하나 끼워 넣으면, 상대에게 책임을 따지지 않으면서도 해결 필요성을 명확히 전달할 수 있습니다.'
            },
            changes: [
              { type: 'add', text: '문제 전달: There seems to be an issue with the AC / hot water.' },
              { type: 'add', text: '해결 요청: Could someone come take a look? / Could we switch rooms?' }
            ],
            paper: '백선엽, 《영어회화 핵심패턴 233》 — "There seems to be ~"와 "Could someone ~" 조합은 호텔·오피스·IT 지원 등 모든 문제 해결 현장에서 통용됩니다.',
            hud: [
              { label: '상황', value: '객실 설비 이상 신고', level: 'warn' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'seems to be / switch rooms', level: 'good' }
            ],
            english: {
              situation: '객실 에어컨 고장과 도로 소음 때문에 점검 또는 객실 변경 요청하기',
              level: 'B1',
              lines: [
                { speaker: 'You (B)', role: 'B', en: "Hi, I'm calling from room 804. The AC doesn't seem to be cooling properly.", ko: '안녕하세요, 804호입니다. 에어컨이 제대로 시원해지지 않는 것 같아요.', keyPhrase: "doesn't seem to be ~ing" },
                { speaker: 'Front Desk (A)', role: 'A', en: "I'm very sorry about that. I can send maintenance up right away.", ko: '정말 죄송합니다. 바로 시설팀을 올려보내 드릴게요.' },
                { speaker: 'You (B)', role: 'B', en: 'Thank you. Also, if it takes a while, would it be possible to switch to a quieter room?', ko: '감사합니다. 그리고 만약 시간이 좀 걸린다면, 조금 더 조용한 방으로 바꿀 수 있을까요?', keyPhrase: 'switch to a quieter room' },
                { speaker: 'Front Desk (A)', role: 'A', en: 'Absolutely. We have a quiet room available on the 12th floor—I will bring the new key up.', ko: '물론입니다. 12층에 조용한 방이 하나 비어 있어요—새 키를 직접 가져다 드릴게요.' }
              ],
              patterns: [
                {
                  pattern: "The [설비] doesn't seem to be working.",
                  meaning: '[설비]가 제대로 작동하지 않는 것 같아요.',
                  examples: [
                    { en: "My key card doesn't seem to be working.", ko: '제 카드키가 작동을 안 하는 것 같아요.' },
                    { en: "There seems to be an issue with the Wi-Fi in my room.", ko: '제 방 와이파이에 문제가 좀 있는 것 같아요.' }
                  ]
                },
                {
                  pattern: 'Could someone come take a look? / Could I switch rooms?',
                  meaning: '누군가 와서 좀 봐주실 수 있을까요? / 방을 바꿀 수 있을까요?',
                  examples: [
                    { en: 'Could someone come take a look at the shower?', ko: '누가 와서 샤워기 좀 봐주실 수 있을까요?' },
                    { en: 'Could we get two extra towels sent up?', ko: '수건 두 장만 추가로 올려주실 수 있나요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"제 방 카드키가 작동하지 않는 것 같아요"를 부드럽게 완성하면?',
                blankEn: "My room key doesn't _____ to be working.",
                answer: 'seem',
                options: ['seem', 'look', 'feel', 'show'],
                explanation: '"doesn\'t seem to + 동사원형"은 고장이나 오류를 부드럽고 객관적으로 알리는 원어민 단골 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-2-4-daily',
        unit: '2-4',
        title: '쇼핑·교환/환불·길 묻기·약국/병원 긴급 상황 대처',
        subtitle: '해외 매장 사이즈 문의부터 교환·환불, 길 찾기, 약국 증상 설명까지 실전 필수 대처',
        tags: [{ text: '쇼핑/환불', tone: 'sand' }, { text: '약국/응급', tone: 'blue' }],
        goals: [
          '매장에서 사이즈·피팅룸·교환/환불(exchange/refund) 자연스럽게 요청하기',
          '약국·병원에서 두통·감기·알레르기 증상과 복용법 정확히 말하고 묻기'
        ],
        legend: [],
        steps: [
          {
            short: '쇼핑 · 교환 · 환불',
            badge: 'SHOPPING',
            badgeTone: 'amber',
            title: '"그냥 둘러보는 중이에요"부터 "사이즈 교환·환불"까지 한 번에',
            body: '<p>매장 직원이 다가오면 <span class="term">I\'m just browsing, thanks</span>(그냥 둘러보고 있어요)로 편하게 답하세요. 사이즈를 물을 땐 <span class="term">Do you have this in a medium?</span>(이거 미디엄 사이즈 있나요?), 교환·환불을 원할 땐 영수증을 보여주며 <span class="term">I\'d like to exchange / return this</span>라고 하면 깔끔합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '쇼핑 필수 3종 표현',
              text: '입어봐도 될까요? = Can I try this on? / 한 치수 큰 것 = a size up / 환불 규정 = return policy.'
            },
            changes: [
              { type: 'add', text: '둘러보기: I\'m just looking around / browsing, thanks.' },
              { type: 'add', text: '사이즈·교환: Do you have this in a size up? / I\'d like to return this.' }
            ],
            paper: 'Michael Lewis (1993), The Lexical Approach — 쇼핑·서비스 표현은 개별 단어보다 "in a medium", "try it on", "size up" 같은 전치사 결합 덩어리로 익혀야 즉각 나옵니다.',
            hud: [
              { label: '상황', value: '의류 매장 사이즈·교환', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'try on / size up / return', level: 'good' }
            ],
            english: {
              situation: '의류 매장에서 옷을 입어보고 한 치수 큰 사이즈 문의 및 환불 규정 확인하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Clerk (A)', role: 'A', en: 'Hi! Let me know if you need any help finding a size.', ko: '안녕하세요! 사이즈 찾으시는 데 도움 필요하면 말씀해 주세요.' },
                { speaker: 'You (B)', role: 'B', en: 'Thanks! Actually, do you have this jacket in a size up? The medium feels a bit tight.', ko: '감사해요! 실은 이 재킷 한 치수 큰 거 있을까요? 미디엄이 살짝 끼는 느낌이네요.', keyPhrase: 'in a size up' },
                { speaker: 'Clerk (A)', role: 'A', en: 'Let me check the back—yes, here is a large! The fitting rooms are right over there.', ko: '창고 확인해 볼게요—네, 라지 여기 있습니다! 탈의실은 바로 저쪽이에요.' },
                { speaker: 'You (B)', role: 'B', en: "Awesome, I'll try it on. By the way, what is your return policy just in case?", ko: '좋아요, 입어볼게요. 혹시 몰라서 여쭤보는데 환불 규정이 어떻게 되나요?', keyPhrase: 'try it on / return policy' }
              ],
              patterns: [
                {
                  pattern: 'Do you have this in [사이즈 / 색상]?',
                  meaning: '이거 [사이즈/색상]으로 있나요?',
                  examples: [
                    { en: 'Do you have these sneakers in a US 9?', ko: '이 운동화 미국 사이즈 9 있나요?' },
                    { en: 'Do you carry this in black as well?', ko: '이거 검정색으로도 나오나요?' }
                  ]
                },
                {
                  pattern: "I'd like to return / exchange this. I have the receipt.",
                  meaning: '이거 환불/교환하고 싶어요. 영수증 여기 있습니다.',
                  examples: [
                    { en: "I'd like to exchange this for a smaller size.", ko: '이거 한 치수 작은 걸로 교환하고 싶어요.' },
                    { en: 'Is it eligible for a full refund?', ko: '전액 환불이 가능한가요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"이 셔츠 한 치수 큰 거 있을까요?"라고 물을 때 빈칸에 알맞은 표현은?',
                blankEn: 'Do you have this shirt in a _____ up?',
                answer: 'size',
                options: ['size', 'step', 'level', 'fit'],
                explanation: '"a size up"(한 치수 크게) / "a size down"(한 치수 작게)은 해외 쇼핑에서 매일 쓰는 필수 표현입니다.'
              }
            }
          },
          {
            short: '길 묻기 & 약국 대처',
            badge: 'EMERGENCY',
            badgeTone: 'violet',
            title: '해외에서 갑자기 아플 때 약국에서 증상을 정확히 말하는 법',
            body: '<p>여행 중 감기·소화불량·두통이 왔을 때 약사에게 <span class="term">Could you recommend something for ~?</span>(~에 듣는 약 좀 추천해 주실래요?)라고 물으면 됩니다. 증상은 <code>I have a sore throat</code>(목이 아파요), <code>an upset stomach</code>(배탈/속이 안 좋아요), <code>a mild fever</code>(미열이 있어요)로 말하고, <span class="term">Does this make you drowsy?</span>(졸린 약인가요?)까지 체크하면 완벽합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '알레르기 & 복용법 필수 질문',
              text: '"I\'m allergic to [성분]"(알레르기가 있어요)과 "Should I take this with food?"(식후에 먹어야 하나요?)는 안전을 위해 꼭 외워 두세요.'
            },
            changes: [
              { type: 'add', text: '증상 설명: a sore throat(인후통), an upset stomach(배탈), a runny nose(콧물)' },
              { type: 'add', text: '약사 질문: Could you recommend something for ~? / Is this non-drowsy?' }
            ],
            paper: 'CEFR B1 — 건강·안전 등 필수 생활 상황에서 증상을 묘사하고 지시사항(복용법·길 안내)을 이해하는 능력은 실전 생존 영어의 핵심입니다.',
            hud: [
              { label: '상황', value: '해외 약국 증상 상담', level: 'warn' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'something for / non-drowsy', level: 'good' }
            ],
            english: {
              situation: '여행 중 감기 기운과 두통으로 약국에서 비졸림 약 추천받기',
              level: 'B1',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Excuse me, could you recommend something for a sore throat and a mild headache?', ko: '실례지만, 목 아픈 거랑 가벼운 두통에 듣는 약 좀 추천해 주실 수 있을까요?', keyPhrase: 'recommend something for ~' },
                { speaker: 'Pharmacist (A)', role: 'A', en: 'Sure. Do you have any drug allergies, or are you taking any other medication?', ko: '물론이죠. 약물 알레르기가 있거나 현재 드시는 다른 약이 있나요?' },
                { speaker: 'You (B)', role: 'B', en: "No allergies at all. Preferably something non-drowsy, since I'm traveling today.", ko: '알레르기는 전혀 없어요. 오늘 이동해야 해서 가급적 안 졸린 약이면 좋겠어요.', keyPhrase: 'something non-drowsy' },
                { speaker: 'Pharmacist (A)', role: 'A', en: 'This daytime cold medicine works great. Take two tablets every six hours with water.', ko: '이 낮 시간용 감기약이 잘 들어요. 6시간마다 물과 함께 두 알씩 드세요.' }
              ],
              patterns: [
                {
                  pattern: 'Could you recommend something for [증상]?',
                  meaning: '[증상]에 잘 듣는 약 좀 추천해 주실 수 있을까요?',
                  examples: [
                    { en: 'Could you recommend something for an upset stomach?', ko: '배탈(소화불량)에 듣는 약 좀 추천해 주실래요?' },
                    { en: 'Do you have anything for motion sickness?', ko: '멀미약 있을까요?' }
                  ]
                },
                {
                  pattern: 'How often should I take this? / Excuse me, how do I get to [장소]?',
                  meaning: '이거 얼마나 자주 먹어야 하나요? / [장소]로 가려면 어떻게 가야 하나요?',
                  examples: [
                    { en: 'Should I take this after a meal?', ko: '이거 식후에 복용해야 하나요?' },
                    { en: 'Excuse me, am I heading the right way to Central Station?', ko: '실례지만, 제가 중앙역 방향으로 맞게 가고 있나요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"오늘 운전해야 해서 안 졸린 약으로 주세요"에서 "안 졸린"에 해당하는 단어는?',
                blankEn: 'Do you have something _____-drowsy?',
                answer: 'non',
                options: ['non', 'un', 'not', 'no'],
                explanation: '영미권 약국에서 졸음 성분이 빠진 약은 패키지에도 "non-drowsy"라고 표기되어 있습니다.'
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
    title: '스몰톡 & 친밀한 대화 이어가기 (CEFR B1)',
    color: '#0891b2',
    lessons: [
      {
        id: 'eng-3-1-icebreak',
        unit: '3-1',
        title: '첫 만남 아이스브레이킹 · 날씨/근황 스몰톡 열기',
        subtitle: '어색한 침묵을 깨고 처음 만난 외국인·동료와 30초 만에 편안한 분위기를 만드는 법',
        tags: [{ text: '스몰톡', tone: 'mint' }, { text: '아이스브레이킹', tone: 'sand' }],
        goals: [
          '날씨·장소·공통 상황(공유 경험)으로 자연스럽게 첫 마디 열기',
          'How has your week been? / How are you settling in? 등 세련된 근황 질문 쓰기'
        ],
        legend: [],
        steps: [
          {
            short: '공통 상황으로 말 걸기',
            badge: 'ICEBREAK',
            badgeTone: 'green',
            title: '스몰톡의 공식: "지금 둘 다 겪고 있는 것(날씨·장소·커피)"으로 시작하세요',
            body: '<p>처음 만난 사람에게 다짜고짜 나이·결혼·연봉 같은 사적인 질문을 하는 것은 영어권에서 금기입니다. 대신 <b>지금 눈앞의 공통 환경</b>(날씨, 행사, 음식, 이동)을 가볍게 언급하세요. <span class="term">Can you believe this weather?</span>(날씨 진짜 대박이죠?)나 <span class="term">How are you liking ~ so far?</span>(지금까지 ~ 어떠세요?)가 가장 안전하고 효과적입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '스몰톡 3단 공식: 관찰 + 짧은 내 의견 + 열린 질문',
              text: '"The coffee here smells amazing!(관찰) I really needed a caffeine boost today.(내 의견) Have you tried their pastries yet?(열린 질문)"'
            },
            changes: [
              { type: 'del', text: 'How old are you? / Are you married? (영어권 첫 만남 금기)' },
              { type: 'add', text: 'How are you liking [도시/행사] so far? / How has your week been?' }
            ],
            paper: 'Debra Fine (2005), The Fine Art of Small Talk — 성공적인 스몰톡은 흥미로운 사람이 되려 애쓰기보다 상대에게 열린 질문(Open-ended question)으로 관심을 보이는 데서 시작합니다.',
            hud: [
              { label: '상황', value: '워크숍 휴식 시간', level: 'good' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'How are you liking ~ so far?', level: 'good' }
            ],
            english: {
              situation: '글로벌 워크숍 커피 브레이크에서 옆 사람과 자연스럽게 인사 나누기',
              level: 'B1',
              lines: [
                { speaker: 'You (B)', role: 'B', en: "Hey there! Can you believe how warm it is outside today? I'm Minho, by the way.", ko: '안녕하세요! 오늘 밖이 얼마나 따뜻한지 믿겨지세요? 참, 저는 민호예요.', keyPhrase: 'Can you believe ~?' },
                { speaker: 'Rachel (A)', role: 'A', en: "Nice to meet you, Minho! I'm Rachel. Seriously, it feels like spring already.", ko: '반가워요, 민호! 저는 레이첼이에요. 진짜 벌써 봄 같아요.' },
                { speaker: 'You (B)', role: 'B', en: 'Right? How are you liking the workshop so far?', ko: '그쵸? 지금까지 워크숍은 어떠세요?', keyPhrase: 'How are you liking ~ so far?' },
                { speaker: 'Rachel (A)', role: 'A', en: "It's been super practical! Especially the hands-on session this morning. How about you?", ko: '엄청 실용적이네요! 특히 오늘 오전 실습 세션이 좋았어요. 민호 씨는요?' }
              ],
              patterns: [
                {
                  pattern: 'How are you liking [장소/행사/새 일] so far?',
                  meaning: '지금까지 ~는 어떠세요? 마음에 드세요?',
                  examples: [
                    { en: 'How are you liking Seoul so far?', ko: '지금까지 서울은 어떠세요?' },
                    { en: 'How are you liking the new team so far?', ko: '새 팀은 지금까지 어떠세요?' }
                  ]
                },
                {
                  pattern: 'How has your week been treating you?',
                  meaning: '이번 주 어떻게 보내고 계세요? (세련된 안부)',
                  examples: [
                    { en: 'Hey! How has your week been going?', ko: '안녕! 이번 주 잘 보내고 있어요?' },
                    { en: "It's been pretty hectic, but in a good way.", ko: '꽤 정신없긴 한데, 좋은 의미로 바빴어요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '서울에 처음 온 외국인 동료에게 "지금까지 서울은 어떠세요?"라고 자연스럽게 묻는 표현은?',
                blankEn: 'How are you _____ Seoul so far?',
                answer: 'liking',
                options: ['liking', 'thinking', 'feeling', 'seeing'],
                explanation: '"How are you liking ~ so far?"는 현재 진행 중인 경험(여행·행사·새 직장)에 대한 소감을 묻는 원어민 단골 스몰톡 표현입니다.'
              }
            }
          },
          {
            short: '화상/사무실 시작 스몰톡',
            badge: 'WARMUP',
            badgeTone: 'blue',
            title: '본론 들어가기 전 1분! "주말 잘 보냈어요?"로 분위기 풀기',
            body: '<p>영어권 회의나 1:1 만남에서는 시작하자마자 본론으로 들어가면 차갑게 느껴집니다. 30초~1분 정도 <span class="term">Did you do anything fun over the weekend?</span>(주말에 재밌는 거 하셨어요?)나 <span class="term">Any exciting plans coming up?</span>(곧 재밌는 계획 있으세요?)을 주고받은 뒤 <span class="term">Shall we dive in?</span>으로 본론에 진입하세요.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '주말에 집에서 쉬었을 때 어색하지 않게 답하기',
              text: '"Nothing"이라고만 하면 대화가 끊깁니다. "I mostly just caught up on sleep and watched a great series"(주로 밀린 잠 자고 재밌는 시리즈 봤어요)처럼 디테일 하나를 붙여 주세요.'
            },
            changes: [
              { type: 'add', text: '주말 스몰톡: Did you get up to anything fun over the weekend?' },
              { type: 'add', text: '본론 전환: Alright, shall we dive right in?' }
            ],
            paper: 'Janet Holmes (2000), Doing collegiality and keeping control at work — 직장 내 짧은 스몰톡(Phatic communion)은 신뢰 구축과 협업 효율을 높이는 필수 윤활유입니다.',
            hud: [
              { label: '상황', value: '월요일 오전 화상미팅 오프닝', level: 'good' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'catch up on / dive in', level: 'good' }
            ],
            english: {
              situation: '월요일 미팅 시작 전 가볍게 주말 안부를 나누고 본론으로 넘어가기',
              level: 'B1',
              lines: [
                { speaker: 'David (A)', role: 'A', en: 'Morning! How was your weekend? Did you get up to anything fun?', ko: '좋은 아침이에요! 주말 잘 보냈어요? 재밌는 거 좀 하셨나요?', keyPhrase: 'get up to anything fun' },
                { speaker: 'You (B)', role: 'B', en: 'Pretty relaxing! I mostly caught up on sleep and tried a new bakery in my neighborhood.', ko: '꽤 여유로웠어요! 주로 밀린 잠 자고 동네 새 베이커리에 가 봤어요.', keyPhrase: 'caught up on sleep' },
                { speaker: 'David (A)', role: 'A', en: "Ooh, that sounds ideal. I took my dog to the park since it finally stopped raining.", ko: '오, 완벽하네요. 저는 드디어 비가 그쳐서 강아지 데리고 공원 다녀왔어요.' },
                { speaker: 'You (B)', role: 'B', en: 'Love that! Well, shall we dive into the agenda for today?', ko: '너무 좋네요! 자, 그럼 오늘 안건으로 바로 들어가 볼까요?', keyPhrase: 'shall we dive into ~' }
              ],
              patterns: [
                {
                  pattern: 'catch up on [sleep / reading / work]',
                  meaning: '밀린 [잠/독서/일]을 보충하다 / 따라잡다',
                  examples: [
                    { en: 'I really need to catch up on sleep this weekend.', ko: '이번 주말엔 밀린 잠을 꼭 자야 해요.' },
                    { en: "Let's grab coffee and catch up sometime soon!", ko: '조만간 커피 한잔하면서 밀린 수다 떨어요!' }
                  ]
                },
                {
                  pattern: 'Shall we dive into [주제]?',
                  meaning: '자, 이제 [주제]로 바로 들어가 볼까요?',
                  examples: [
                    { en: 'Alright, shall we dive right into the slides?', ko: '좋아요, 바로 슬라이드 보면서 시작할까요?' },
                    { en: "Let's jump right in so we finish on time.", ko: '제시간에 끝낼 수 있게 바로 시작하죠.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"주말 동안 밀린 잠을 실컷 잤어요"를 자연스러운 구동사로 완성하면?',
                blankEn: 'I mostly _____ up on sleep over the weekend.',
                answer: 'caught',
                options: ['caught', 'kept', 'took', 'picked'],
                explanation: '"catch up on ~"은 밀린 잠·일·드라마 등을 몰아서 보충할 때 쓰는 필수 구동사입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-3-2-hobbies',
        unit: '3-2',
        title: '취미·주말·맛집·영화 자연스럽게 추천하고 감상 나누기',
        subtitle: '"It was good"을 벗어나 작품·식당·취미의 매력을 생생하게 묘사하고 추천하는 법',
        tags: [{ text: '취향 토크', tone: 'sand' }, { text: '추천 표현', tone: 'violet' }],
        goals: [
          'highly recommend / totally worth it / right up your alley 로 추천하기',
          '영화·식당 감상을 구체적인 포인트(분위기·스토리·가성비)로 설명하기'
        ],
        legend: [],
        steps: [
          {
            short: '맛집·장소 추천하기',
            badge: 'RECOMMEND',
            badgeTone: 'amber',
            title: '"네 취향에 딱일 거야!" = "It\'s right up your alley"',
            body: '<p>좋았던 식당이나 카페를 추천할 때 <code>It is delicious</code>만 말하면 밋밋합니다. <span class="term">You\'ve got to try ~</span>(꼭 가봐야 해요), <span class="term">It\'s totally worth the wait</span>(기다릴 만한 가치가 충분해요), <span class="term">It\'s right up your alley</span>(딱 네 취향일 거야)를 쓰면 대화가 훨씬 풍성해집니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '음식·분위기 형용사 업그레이드',
              text: 'delicious 대신 flavorful(풍미가 깊은), cozy(아늑한), crispy(바삭한), reasonably priced(가격이 합리적인)를 하나만 섞어도 원어민처럼 들립니다.'
            },
            changes: [
              { type: 'add', text: '강력 추천: You have to check out ~ / It\'s totally worth it.' },
              { type: 'add', text: '취향 저격: It\'s right up your alley.' }
            ],
            paper: 'I. S. P. Nation (2007), The Four Strands — 좋아하는 음식·영화처럼 의미 중심 출력(Meaning-focused output) 주제는 자발적 말하기 분량을 늘리는 데 최적입니다.',
            hud: [
              { label: '상황', value: '친구에게 동네 맛집 추천', level: 'good' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 표현', value: 'worth the wait / up your alley', level: 'good' }
            ],
            english: {
              situation: '최근 다녀온 숨은 맛집과 카페를 친구에게 생생하게 추천하기',
              level: 'B1',
              lines: [
                { speaker: 'Sophie (A)', role: 'A', en: 'Hey, do you know any good brunch spots around Seongsu?', ko: '저기, 성수 근처에 괜찮은 브런치 맛집 알아요?' },
                { speaker: 'You (B)', role: 'B', en: "Oh, you've got to check out this cozy sourdough place near the park. It's right up your alley!", ko: '오, 공원 근처에 아늑한 사워도우 맛집 꼭 가봐야 해요. 딱 소피 취향일 거예요!', keyPhrase: 'right up your alley' },
                { speaker: 'Sophie (A)', role: 'A', en: 'Sounds amazing! Does it usually have a long line on weekends?', ko: '너무 좋네요! 주말엔 보통 줄이 긴 편인가요?' },
                { speaker: 'You (B)', role: 'B', en: "Usually about a 20-minute wait, but their avocado toast is totally worth it. I'll text you the pin!", ko: '보통 20분쯤 기다리는데, 아보카도 토스트가 기다릴 가치가 충분해요. 지도 핀 문자로 보내줄게요!', keyPhrase: 'totally worth it' }
              ],
              patterns: [
                {
                  pattern: "It's right up your alley.",
                  meaning: '그거 딱 네 취향(관심사)일 거야.',
                  examples: [
                    { en: 'There is a new jazz bar nearby—it is right up your alley.', ko: '근처에 새 재즈바가 생겼는데 딱 네 스타일이야.' },
                    { en: 'That documentary is right up my alley.', ko: '그 다큐멘터리는 완전 내 취향이야.' }
                  ]
                },
                {
                  pattern: "It's totally worth [the wait / the trip / checking out].",
                  meaning: '[기다릴 / 가볼 / 확인해 볼] 가치가 충분해요.',
                  examples: [
                    { en: 'The view from the top is totally worth the hike.', ko: '정상 뷰가 등산할 가치가 충분해요.' },
                    { en: 'It is definitely worth a visit if you are in town.', ko: '근처에 오실 일 있으면 꼭 한번 들러볼 만해요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"그 전시회 완전 네 취향일 거야!"를 관용 표현으로 완성하면?',
                blankEn: "That exhibition is right up your _____.",
                answer: 'alley',
                options: ['alley', 'street', 'lane', 'road'],
                explanation: '"be right up someone\'s alley"는 누군가의 취향·전공·관심사에 딱 들어맞는다는 원어민 애용 표현입니다.'
              }
            }
          },
          {
            short: '영화·콘텐츠 감상 나누기',
            badge: 'REVIEW',
            badgeTone: 'violet',
            title: '"It was fun" 졸업하기 — 스토리·몰입감·여운을 말하는 표현',
            body: '<p>영화나 드라마, 책 감상을 말할 때 한국인은 <code>It was fun</code>을 자주 쓰지만, <code>fun</code>은 주로 파티·게임처럼 "신나는 놀이"에 가깝습니다. 작품이 흥미진진할 땐 <span class="term">engaging / gripping</span>, 푹 빠져 봤을 땐 <span class="term">I couldn\'t put it down / I binge-watched it</span>(정주행했어요), 기대 이상일 땐 <span class="term">It blew me away</span>라고 말해 보세요.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'fun vs funny vs interesting 구분',
              text: 'funny는 "웃긴(코미디)", fun은 "즐거운(놀이/경험)", 영화나 다큐가 흥미로울 땐 "really good / super engaging / thought-provoking"이 정확합니다.'
            },
            changes: [
              { type: 'add', text: '정주행하다: binge-watch / 손에서 못 놓다: couldn\'t put it down' },
              { type: 'add', text: '스포일러 주의: No spoilers! / I won\'t spoil it for you.' }
            ],
            paper: 'Merrill Swain (1985), Output Hypothesis — 감상을 단답("good")이 아닌 이유와 디테일(pushed output)로 확장해 말할 때 어휘 깊이가 빠르게 성장합니다.',
            hud: [
              { label: '상황', value: '최근 본 시리즈 감상 토크', level: 'good' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 표현', value: 'binge-watched / hooked', level: 'good' }
            ],
            english: {
              situation: '친구가 추천한 드라마 시리즈를 주말에 정주행한 감상 나누기',
              level: 'B1',
              lines: [
                { speaker: 'Ryan (A)', role: 'A', en: 'Did you end up watching that sci-fi series I mentioned?', ko: '제가 말했던 그 SF 시리즈 결국 보셨어요?', keyPhrase: 'end up ~ing' },
                { speaker: 'You (B)', role: 'B', en: 'Yes! I got completely hooked from episode one and binge-watched the whole season.', ko: '네! 1화부터 완전히 빠져들어서 시즌 전체를 정주행해 버렸어요.', keyPhrase: 'got hooked / binge-watched' },
                { speaker: 'Ryan (A)', role: 'A', en: 'Haha, I knew you would! What did you think of the ending?', ko: '하하, 그럴 줄 알았어요! 결말은 어땠어요?' },
                { speaker: 'You (B)', role: 'B', en: "The plot twist totally caught me off guard. I won't spoil it for anyone else, though!", ko: '반전에 완전히 허를 찔렸어요. 그래도 다른 사람한테 스포는 안 할게요!', keyPhrase: 'caught me off guard / spoil it' }
              ],
              patterns: [
                {
                  pattern: 'I got hooked on [작품/취미] / I binge-watched [시리즈].',
                  meaning: '~에 완전히 빠져들었어요 / ~를 몰아봤어요(정주행).',
                  examples: [
                    { en: 'I got hooked on this podcast during my commute.', ko: '출퇴근길에 이 팟캐스트에 완전히 빠져버렸어요.' },
                    { en: 'We binge-watched five episodes in a row.', ko: '연속으로 다섯 편을 몰아봤어요.' }
                  ]
                },
                {
                  pattern: 'Did you end up [동사-ing]?',
                  meaning: '결국 ~하게 되셨어요?',
                  examples: [
                    { en: 'Did you end up buying those headphones?', ko: '결국 그 헤드폰 사셨어요?' },
                    { en: 'We ended up staying until midnight.', ko: '결국 자정까지 눌러앉아 있었어요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"1화 보자마자 그 드라마에 완전히 빠져들었어요"에서 빈칸에 알맞은 단어는?',
                blankEn: 'I got completely _____ on that show after the first episode.',
                answer: 'hooked',
                options: ['hooked', 'grabbed', 'pinned', 'locked'],
                explanation: '"get hooked on ~"은 낚싯바늘에 걸린 듯 콘텐츠·취미에 푹 빠져들었다는 생생한 구어 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-3-3-reactions',
        unit: '3-3',
        title: '대화가 안 끊기는 원어민 리액션·공감·꼬리 질문 기술',
        subtitle: '"Really?"만 반복하는 단조로운 반응에서 벗어나, 상대가 신나서 계속 말하게 만드는 대화 기술',
        tags: [{ text: '리액션', tone: 'mint' }, { text: '공감 대화', tone: 'sand' }],
        goals: [
          '기쁨·놀람·위로·공감 상황별 원어민 리액션 8종 자유자재로 구사하기',
          '리액션 직후 꼬리 질문(Follow-up question)을 붙여 대화 랠리를 5턴 이상 이어가기'
        ],
        legend: [],
        steps: [
          {
            short: '감정별 리액션 & 공감',
            badge: 'REACTION',
            badgeTone: 'green',
            title: '좋은 대화 상대는 말을 많이 하는 사람이 아니라 "잘 반응하는 사람"입니다',
            body: '<p>상대가 이야기를 할 때 <code>Oh, really?</code>만 반복하면 관심이 없어 보입니다. 기쁜 소식엔 <span class="term">Good for you! / No way, congrats!</span>, 속상한 일엔 <span class="term">That must be frustrating / I\'m sorry to hear that</span>, 깊은 공감엔 <span class="term">I totally feel you / Tell me about it</span>을 적재적소에 던져 보세요.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '절대 오해하면 안 되는 표현: "Tell me about it!"',
              text: '직역하면 "그 얘기 좀 해줘" 같지만, 실제 회화에서는 "내 말이 그 말이야! 나도 겪어봐서 완전 공감해!"라는 100% 맞장구 표현입니다.'
            },
            changes: [
              { type: 'add', text: '축하·놀람: No way! Good for you! / That\'s huge!' },
              { type: 'add', text: '공감·위로: That must have been tough. / Tell me about it!' }
            ],
            paper: 'Michael McCarthy (2003), Talking back: "Small" interactional response tokens — 적절한 반응어(Response tokens)는 화자의 친밀감과 대화 지속 시간을 크게 높입니다.',
            hud: [
              { label: '상황', value: '친구 승진 소식과 고충 듣기', level: 'good' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'Good for you / must be', level: 'good' }
            ],
            english: {
              situation: '친구의 기쁜 소식을 축하하고, 동시에 바쁜 고충에 공감해 주기',
              level: 'B1',
              lines: [
                { speaker: 'Mia (A)', role: 'A', en: 'Guess what? I just got the offer for that product manager role!', ko: '있잖아, 나 방금 그 프로덕트 매니저 포지션 합격 통보 받았어!' },
                { speaker: 'You (B)', role: 'B', en: "No way! Good for you—that's huge! You've been working so hard for this.", ko: '진짜로?! 정말 잘됐다—완전 대박이네! 그동안 진짜 열심히 준비했잖아.', keyPhrase: "No way! Good for you / that's huge" },
                { speaker: 'Mia (A)', role: 'A', en: 'Thanks! Honestly, the final interview week was exhausting, though.', ko: '고마워! 솔직히 최종 면접 주간은 너무 진이 빠지긴 했어.' },
                { speaker: 'You (B)', role: 'B', en: 'I bet! That must have been so stressful. How are you going to celebrate?', ko: '당연하지! 엄청 스트레스받았겠다. 어떻게 축하할 거야?', keyPhrase: 'I bet / That must have been ~' }
              ],
              patterns: [
                {
                  pattern: 'That must be / must have been [형용사].',
                  meaning: '정말 ~하시겠네요 / ~했겠네요 (깊은 공감 추측)',
                  examples: [
                    { en: 'That must be such a relief!', ko: '정말 한시름 놓으셨겠어요!' },
                    { en: 'Moving to a new city must have been overwhelming at first.', ko: '새 도시로 이사하는 게 처음엔 막막했겠네요.' }
                  ]
                },
                {
                  pattern: 'Good for you! / Tell me about it!',
                  meaning: '정말 잘됐다! / 내 말이 그 말이야(완전 공감)!',
                  examples: [
                    { en: 'You finished a half marathon? Good for you!', ko: '하프 마라톤 완주했다고? 진짜 대단하다!' },
                    { en: 'Traffic was insane this morning. — Tell me about it!', ko: '오늘 아침 차 진짜 막혔지. — 내 말이 그 말이야!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '친구가 밤새 일하느라 힘들었다고 할 때 "진짜 진이 빠졌겠다"라고 공감하는 표현은?',
                blankEn: 'That _____ have been so exhausting.',
                answer: 'must',
                options: ['must', 'should', 'would', 'can'],
                explanation: '과거 상황에 대한 강한 공감·추측("~했겠다")은 "That must have been + 형용사"로 표현합니다.'
              }
            }
          },
          {
            short: '꼬리 질문으로 대화 이어가기',
            badge: 'FOLLOW-UP',
            badgeTone: 'blue',
            title: '핑퐁 대화의 비밀: [리액션] + [상대 단어 받아서 꼬리 질문]',
            body: '<p>영어로 대화가 2턴 만에 끊기는 이유는 대답만 하고 공을 넘기지 않기 때문입니다. 상대 말에서 <b>핵심 키워드 하나</b>를 잡아 <span class="term">What got you into ~?</span>(어떻게 ~에 빠지게 됐어요?), <span class="term">How did that turn out?</span>(그래서 결국 어떻게 됐어요?)처럼 꼬리 질문을 붙이면 대화가 끝없이 이어집니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '만능 꼬리 질문 3종 보관함',
              text: '1) What was the best part? (제일 좋았던 게 뭐예요?) 2) What made you decide to ~? (어떻게 ~하기로 결심했어요?) 3) How did that go? (어떻게 됐어요?)'
            },
            changes: [
              { type: 'add', text: '계기 묻기: What got you into [취미/분야]?' },
              { type: 'add', text: '결과·디테일 묻기: How did that turn out? / What was the highlight?' }
            ],
            paper: 'Alison Wood Brooks et al. (2017), It Doesn\'t Hurt to Ask: Question-Asking Increases Liking — 하버드대 연구 결과, 특히 상대의 이전 발언을 이어받는 "꼬리 질문(Follow-up questions)"이 호감도를 가장 크게 높입니다.',
            hud: [
              { label: '상황', value: '친구의 여행·취미 스토리 듣기', level: 'good' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'What got you into / highlight', level: 'good' }
            ],
            english: {
              situation: '동료가 시작한 새로운 취미와 여행 이야기에 꼬리 질문으로 랠리 이어가기',
              level: 'B1',
              lines: [
                { speaker: 'Lucas (A)', role: 'A', en: 'I just came back from a solo cycling trip around Jeju Island.', ko: '제주도 혼자 자전거 일주 여행 다녀왔어요.' },
                { speaker: 'You (B)', role: 'B', en: 'Whoa, that sounds incredible! What got you into long-distance cycling?', ko: '와, 진짜 멋지네요! 어떤 계기로 장거리 사이클링에 빠지셨어요?', keyPhrase: 'What got you into ~?' },
                { speaker: 'Lucas (A)', role: 'A', en: 'A friend dragged me along one weekend, and I fell in love with the scenery.', ko: '어느 주말에 친구한테 끌려갔다가 풍경에 반해버렸어요.' },
                { speaker: 'You (B)', role: 'B', en: 'Nice! What was the highlight of the whole trip for you?', ko: '좋네요! 이번 여행 전체에서 가장 기억에 남는 하이라이트는 뭐였어요?', keyPhrase: 'What was the highlight of ~?' }
              ],
              patterns: [
                {
                  pattern: 'What got you into [취미 / 직업 / 분야]?',
                  meaning: '어떤 계기로 ~에 빠지게 / 시작하게 되셨어요?',
                  examples: [
                    { en: 'What got you into photography?', ko: '어떻게 사진 찍는 걸 시작하게 되셨어요?' },
                    { en: 'What got you into backend engineering?', ko: '어떤 계기로 백엔드 개발을 하게 되셨어요?' }
                  ]
                },
                {
                  pattern: 'What was the highlight of ~? / How did it turn out?',
                  meaning: '~에서 가장 좋았던 순간은? / 결국 어떻게 됐어요?',
                  examples: [
                    { en: 'What was the highlight of your trip to Japan?', ko: '일본 여행에서 제일 좋았던 게 뭐였어요?' },
                    { en: 'You tried baking sourdough—how did it turn out?', ko: '사워도우 빵 굽기 도전하셨다면서요—결과가 어땠어요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"어떤 계기로 클라이밍에 빠지게 되셨어요?"를 자연스러운 꼬리 질문으로 완성하면?',
                blankEn: 'What _____ you into rock climbing?',
                answer: 'got',
                options: ['got', 'made', 'took', 'kept'],
                explanation: '"What got you into ~?"는 누군가가 특정 취미·분야에 입문한 계기를 묻는 가장 자연스러운 스몰톡 질문입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-3-4-plans',
        unit: '3-4',
        title: '약속 잡기 · 늦었을 때 사과 · 기분 상하지 않게 거절하기',
        subtitle: '일정 제안부터 지각 사과, 그리고 관계를 지키는 세련된 "rain check" 거절 화법까지',
        tags: [{ text: '약속/거절', tone: 'sand' }, { text: '인간관계', tone: 'violet' }],
        goals: [
          'Are you free / How does ~ sound? 로 부담 없이 약속 잡기',
          'Take a rain check / running a few minutes late 로 지각·거절을 깔끔하게 처리하기'
        ],
        legend: [],
        steps: [
          {
            short: '약속 잡기 & 지각 사과',
            badge: 'PLANS',
            badgeTone: 'amber',
            title: '"5분 정도 늦을 것 같아요" = "I\'m running about five minutes late"',
            body: '<p>약속에 늦을 때 <code>I will be late</code>보다 진행형 <span class="term">I\'m running a bit late</span>(조금 늦어지고 있어요)가 훨씬 자연스럽습니다. 도착해서는 <code>Sorry I\'m late</code>에 더해 <span class="term">Thanks so much for waiting</span>(기다려 줘서 정말 고마워요)을 붙이면 상대의 마음이 훨씬 누그러집니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '심리학이 증명한 사과 업그레이드',
              text: '"Sorry I\'m late"만 반복하기보다 "Thanks for being so patient!"(기다려 줘서 고마워!)처럼 감사를 덧붙이면 상대의 기분이 훨씬 좋아집니다.'
            },
            changes: [
              { type: 'add', text: '약속 제안: How does Friday evening sound? / Are you free on Saturday?' },
              { type: 'add', text: '지각 연락: I\'m running about 10 minutes late — stuck in traffic!' }
            ],
            paper: 'Raymond Murphy (2019), English Grammar in Use — "run late / run behind schedule"은 일상과 비즈니스 모두에서 지연을 알릴 때 가장 자주 쓰는 관용 표현입니다.',
            hud: [
              { label: '상황', value: '친구와 저녁 약속 & 지각 도착', level: 'good' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'running late / thanks for waiting', level: 'good' }
            ],
            english: {
              situation: '퇴근길 교통 체증으로 10분 늦어져 미리 연락하고 도착해 사과하기',
              level: 'B1',
              lines: [
                { speaker: 'You (B)', role: 'B', en: "Hey Emily, I'm running about ten minutes late—the bus is stuck in traffic.", ko: '안녕 에밀리, 나 한 10분 정도 늦을 것 같아—버스가 차가 막혀서 꼼짝 못 하고 있어.', keyPhrase: 'running about ten minutes late' },
                { speaker: 'Emily (A)', role: 'A', en: "No worries at all! Take your time. I'll grab us a table by the window.", ko: '전혀 괜찮아! 천천히 와. 내가 창가 쪽 테이블 잡고 있을게.' },
                { speaker: 'You (B)', role: 'B', en: "So sorry to keep you waiting! Thanks for being so patient. Drinks are on me tonight.", ko: '기다리게 해서 정말 미안해! 기다려 줘서 고마워. 오늘 음료는 내가 살게.', keyPhrase: 'keep you waiting / on me' },
                { speaker: 'Emily (A)', role: 'A', en: "Haha, you really don't have to, I just got here myself!", ko: '하하, 진짜 안 그래도 돼, 나도 방금 왔어!' }
              ],
              patterns: [
                {
                  pattern: "I'm running [시간] late / behind schedule.",
                  meaning: '[시간] 정도 늦어지고 있어요.',
                  examples: [
                    { en: "Sorry, I'm running five minutes late for the call.", ko: '죄송해요, 통화에 5분 정도 늦을 것 같아요.' },
                    { en: 'The train is running behind schedule today.', ko: '오늘 기차가 연착되고 있어요.' }
                  ]
                },
                {
                  pattern: 'How does [요일/시간] sound? / Sorry to keep you waiting.',
                  meaning: '[요일/시간]은 어때요? / 기다리게 해서 미안해요.',
                  examples: [
                    { en: 'How does Saturday afternoon sound for coffee?', ko: '토요일 오후에 커피 한잔 어때요?' },
                    { en: 'Thanks so much for waiting—traffic was crazy.', ko: '기다려 줘서 정말 고마워요—차가 너무 막혔어요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"죄송해요, 한 10분 정도 늦어지고 있어요"를 원어민 표현으로 완성하면?',
                blankEn: "Sorry, I'm _____ about ten minutes late.",
                answer: 'running',
                options: ['running', 'going', 'coming', 'walking'],
                explanation: '예정 시각보다 늦어지고 있을 때는 "be running late"가 일상·비즈니스 공용 표준 표현입니다.'
              }
            }
          },
          {
            short: '기분 안 상하게 거절하기',
            badge: 'POLITE NO',
            badgeTone: 'violet',
            title: '"다음에 꼭 같이 해요!" — 관계를 지키는 "rain check" 거절 공식',
            body: '<p>친구의 초대를 거절할 때 <code>I can\'t go because I\'m busy</code>라고 하면 거리감이 생깁니다. 영어권 거절 3단 공식은 <b>1) 아쉬움·감사(<code>I\'d love to, thanks for asking</code>) → 2) 짧은 사유(<code>but I\'m swamped this week</code>) → 3) 다음 기약(<span class="term">Can I take a rain check?</span>)</b>입니다. <code>rain check</code>는 원래 비로 취소된 야구 경기의 다음 관람권에서 유래한 "다음에 꼭!"이라는 멋진 표현입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '거절 시 변명은 짧을수록 좋습니다',
              text: '구구절절 긴 핑계를 대는 것보다 "I\'m a bit swamped this week"(이번 주에 일이 좀 몰렸어요) 또는 "I already have plans"(선약이 있어요) 정도로 간결하게 말하고 다음 일정을 제안하세요.'
            },
            changes: [
              { type: 'add', text: '다음 기약: Can I take a rain check? (다음에 꼭 같이 해도 될까요?)' },
              { type: 'add', text: '정중한 사양: I\'ll have to pass this time, unfortunately.' }
            ],
            paper: 'Penelope Brown & Stephen Levinson (1987), Politeness Theory — 거절은 상대의 체면(Positive face)을 위협하므로, 감사 표현과 미래 대안(rain check)으로 균형을 맞추는 것이 핵심입니다.',
            hud: [
              { label: '상황', value: '주말 모임 정중하게 거절', level: 'good' },
              { label: 'CEFR', value: 'B1', level: 'neutral' },
              { label: '핵심 표현', value: 'take a rain check / pass', level: 'good' }
            ],
            english: {
              situation: '금요일 저녁 친구 모임 초대를 기분 상하지 않게 거절하고 다음 주를 기약하기',
              level: 'B1',
              lines: [
                { speaker: 'Jason (A)', role: 'A', en: 'Hey! A few of us are grabbing Korean BBQ tonight. Want to join?', ko: '어이! 오늘 밤에 몇 명 모여서 삼겹살 먹으려는데 같이 갈래?' },
                { speaker: 'You (B)', role: 'B', en: "Aww, thanks so much for inviting me! I'd love to, but I'm completely swamped with a deadline tonight.", ko: '아, 초대해 줘서 진짜 고마워! 너무 가고 싶은데 오늘 밤 마감 때문에 완전히 치여 있어.', keyPhrase: "thanks for inviting me / swamped" },
                { speaker: 'You (B)', role: 'B', en: 'Can I take a rain check? How about sometime next week instead?', ko: '이번엔 다음으로 미뤄도 될까? 대신 다음 주 언젠가 어때?', keyPhrase: 'take a rain check' },
                { speaker: 'Jason (A)', role: 'A', en: 'Totally understandable! Good luck with the deadline—let us aim for next Thursday.', ko: '완전 이해해! 마감 화이팅하고—다음 주 목요일로 잡아보자.' }
              ],
              patterns: [
                {
                  pattern: 'Can I take a rain check?',
                  meaning: '이번엔 아쉽지만 다음 기회로 미뤄도 될까요?',
                  examples: [
                    { en: "I'm feeling a bit under the weather—can I take a rain check?", ko: '몸이 좀 안 좋아서 그런데 다음에 만나도 될까요?' },
                    { en: "I'll have to take a rain check on lunch today.", ko: '오늘 점심은 아쉽지만 다음으로 미뤄야겠어요.' }
                  ]
                },
                {
                  pattern: "I'll have to pass this time, unfortunately.",
                  meaning: '아쉽지만 이번에는 제가 빠져야 할 것 같아요.',
                  examples: [
                    { en: "Thanks for asking, but I'll have to pass this time.", ko: '물어봐 줘서 고마운데 이번엔 사양할게요.' },
                    { en: "Count me in for the next one!", ko: '다음 모임엔 꼭 끼워 주세요!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '초대에 응하지 못해 "아쉽지만 다음에 꼭 같이 해도 될까요?"라고 말할 때 빈칸은?',
                blankEn: "I'd love to, but can I take a _____ check?",
                answer: 'rain',
                options: ['rain', 'next', 'later', 'delay'],
                explanation: '"take a rain check"는 정중하게 이번 제안을 거절하면서 다음 번엔 꼭 함께하겠다는 의사를 전하는 원어민 필수 관용구입니다.'
              }
            }
          }
        ]
      }
    ]
  }
];
