import type { CourseModule } from '@diagram-hub/shared';

export const englishStage6_7: CourseModule[] = [
  {
    id: 'eng-m6',
    code: 'Stage 6',
    title: '원어민 뉘앙스 · 구동사 · 실전 인터뷰 (CEFR B2 → C1)',
    color: '#7c3aed',
    lessons: [
      {
        id: 'eng-6-1-phrasals',
        unit: '6-1',
        title: '실무·일상 초빈도 구동사 마스터(figure out · sort out · follow up · bring up)',
        subtitle: '딱딱한 라틴어 계열 동사 대신 원어민이 매일 입에 달고 사는 실전 구동사 8선 완전 정복',
        tags: [{ text: '구동사', tone: 'violet' }, { text: '원어민 감각', tone: 'mint' }],
        goals: [
          'figure out(알아내다/해결하다)과 sort out(정리·해결하다)의 뉘앙스 차이 익히기',
          'follow up(후속 확인), bring up(화제를 꺼내다), look into(조사하다) 실무 대화에 녹이기'
        ],
        legend: [],
        steps: [
          {
            short: 'figure out · sort out',
            badge: 'PHRASAL',
            badgeTone: 'violet',
            title: '"solve"와 "resolve" 대신 "figure out"과 "sort out"을 쓰면 원어민처럼 들립니다',
            body: '<p>비원어민은 <code>understand</code>, <code>solve</code>, <code>organize</code> 같은 문어체 단어를 쓰지만, 원어민은 <span class="term">figure out</span>(궁리해서 알아내다/해법을 찾다)과 <span class="term">sort out</span>(엉킨 문제를 깔끔히 정리·해결하다)을 압도적으로 많이 씁니다. 목적어가 대명사(<code>it</code>)일 때는 반드시 가운데에 넣어 <code>figure it out / sort it out</code>으로 말해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '구동사 어순 규칙: 대명사(it/them)는 무조건 중간에!',
              text: '"figure out it"(X) → "figure it out"(O) / "sort out it"(X) → "sort it out"(O). 연음으로 [피겨리라웃], [소리라웃]처럼 한 호흡에 발음하세요!'
            },
            changes: [
              { type: 'add', text: 'figure out: 원인·해법을 파악하다 (We\'ll figure it out!)' },
              { type: 'add', text: 'sort out: 꼬인 일정·오류·분쟁을 깔끔히 정리해 해결하다' }
            ],
            paper: 'Michael McCarthy & Felicity O\'Dell (2017), English Phrasal Verbs in Use — 구어 영어의 자연스러움은 어려운 고급 어휘보다 고빈도 구동사의 정확한 운용에서 나옵니다.',
            hud: [
              { label: '상황', value: '프로젝트 이슈 협업 해결', level: 'good' },
              { label: 'CEFR', value: 'B2-C1', level: 'neutral' },
              { label: '핵심 구동사', value: 'figure out / sort out', level: 'good' }
            ],
            english: {
              situation: '계정 권한 오류와 배포 설정을 동료와 함께 해결하며 대화하기',
              level: 'B2-C1',
              lines: [
                { speaker: 'Liam (A)', role: 'A', en: 'Hey, did you manage to figure out why the webhook kept failing last night?', ko: '어이, 어젯밤에 웹훅이 계속 실패한 이유 알아내셨어요?', keyPhrase: 'figure out why ~' },
                { speaker: 'You (B)', role: 'B', en: 'Yeah, it took a bit of digging, but I finally figured it out—the signing secret had rotated.', ko: '네, 좀 파고들어야 했는데 결국 알아냈어요—서명 시크릿 키가 교체됐더라고요.', keyPhrase: 'figured it out' },
                { speaker: 'Liam (A)', role: 'A', en: 'Nice catch! What about the billing permission issue with the vendor?', ko: '잘 찾으셨네요! 벤더사 쪽 결제 권한 문제는 어떻게 됐어요?' },
                { speaker: 'You (B)', role: 'B', en: "I'm hopping on a call with their support team at 2 PM to get that sorted out today.", ko: '그건 오늘 안에 깔끔히 정리하려고 오후 2시에 고객지원 팀이랑 통화하기로 했어요.', keyPhrase: 'get that sorted out' }
              ],
              patterns: [
                {
                  pattern: "figure [it / 문제] out / We'll figure it out.",
                  meaning: '~를 알아내다 / 해법을 찾다 / 어떻게든 해결할 거예요.',
                  examples: [
                    { en: "Don't stress—we'll figure it out together.", ko: '너무 스트레스받지 마요—같이 방법을 찾아보죠.' },
                    { en: "I still haven't figured out how to set up this shortcut.", ko: '이 단축키를 어떻게 설정하는지 아직 못 알아냈어요.' }
                  ]
                },
                {
                  pattern: 'sort [it / 문제] out / get [it] sorted out',
                  meaning: '꼬인 문제·일정을 정리하고 해결하다',
                  examples: [
                    { en: 'Let me sort out the invoice discrepancy this afternoon.', ko: '오늘 오후에 청구서 불일치 문제를 정리해 해결할게요.' },
                    { en: 'Glad you got the travel plans sorted out!', ko: '여행 일정이 깔끔히 정리되셨다니 다행이네요!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"그 문제는 오늘 오후까지 꼭 깔끔하게 해결할게요"에서 대명사 it의 올바른 어순은?',
                blankEn: "I'll definitely _____ by this afternoon.",
                answer: 'sort it out',
                options: ['sort it out', 'sort out it', 'it sort out', 'out sort it'],
                explanation: '분리 가능 구동사(sort out, figure out 등)의 목적어가 대명사(it, them)일 때는 반드시 동사와 부사 사이에 놓아야 합니다.'
              }
            }
          },
          {
            short: 'bring up · follow up · look into',
            badge: 'WORKPLACE',
            badgeTone: 'blue',
            title: '회의를 지배하는 실무 구동사 3대장: 꺼내기(bring up) · 조사(look into) · 후속(follow up)',
            body: '<p>회의에서 새로운 안건을 꺼낼 때는 <code>mention</code>보다 <span class="term">bring up</span>("그 얘기 꺼내줘서 고마워요" = <code>Thanks for bringing that up</code>), 상세히 조사해 볼 때는 <span class="term">look into</span>, 이메일이나 슬랙으로 후속 확인을 보낼 때는 <span class="term">follow up (with/on)</span>을 씁니다. 이 3가지만 익혀도 영어 회의 문장의 절반이 매끄러워집니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '구동사 짝꿍 전치사 한눈에 보기',
              text: 'follow up WITH [사람] (누구에게 후속 연락) / follow up ON [안건] (무엇에 대해 후속 확인). 예: "I\'ll follow up with Jake on the contract."'
            },
            changes: [
              { type: 'add', text: '화제 꺼내기: Glad you brought that up! (그 얘기 꺼내줘서 다행이에요!)' },
              { type: 'add', text: '조사 & 팔로업: I\'ll look into it and follow up with you tomorrow.' }
            ],
            paper: 'I. S. P. Nation (2007), The Four Strands — 고빈도 구동사를 실제 직장 문맥 속에서 출력(Output) 훈련할 때 어휘 운용력이 비약적으로 높아집니다.',
            hud: [
              { label: '상황', value: '주간 크로스팀 싱크 회의', level: 'good' },
              { label: 'CEFR', value: 'B2-C1', level: 'neutral' },
              { label: '핵심 구동사', value: 'bring up / look into / follow up', level: 'good' }
            ],
            english: {
              situation: '주간 회의에서 놓칠 뻔한 보안 안건을 제기하고 담당 및 후속 확인을 정하기',
              level: 'B2-C1',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Before we wrap up, I wanted to bring up one quick thing about our API rate limits.', ko: '마무리하기 전에, API 속도 제한 관련해서 짧은 안건 하나만 꺼내고 싶었어요.', keyPhrase: 'bring up' },
                { speaker: 'Lead (A)', role: 'A', en: "Oh, I'm so glad you brought that up! Did the partner team ask for a higher quota?", ko: '오, 그 얘기 꺼내줘서 정말 다행이에요! 파트너 팀에서 더 높은 할당량을 요청했나요?' },
                { speaker: 'You (B)', role: 'B', en: "Yes, they expect double the traffic next month. I'll look into our current capacity this afternoon.", ko: '네, 다음 달에 트래픽이 두 배로 늘 걸로 예상한대요. 오늘 오후에 저희 현재 수용 용량을 살펴볼게요.', keyPhrase: 'look into' },
                { speaker: 'You (B)', role: 'B', en: "Once I have the numbers, I'll follow up with their lead on the final quota by Thursday.", ko: '수치가 나오면 목요일까지 그쪽 리드에게 최종 할당량 관련해서 후속 공유하겠습니다.', keyPhrase: 'follow up with [사람] on [안건]' }
              ],
              patterns: [
                {
                  pattern: 'I wanted to bring up [주제]. / Glad you brought that up!',
                  meaning: '[주제]를 한번 꺼내고 싶었어요. / 그 얘기 꺼내줘서 잘됐네요!',
                  examples: [
                    { en: 'Can I bring up a quick concern about the timeline?', ko: '일정 관련해서 짧은 우려 사항 하나 말씀드려도 될까요?' },
                    { en: 'Thanks for bringing that up—we almost overlooked it.', ko: '그거 짚어주셔서 감사해요—하마터면 놓칠 뻔했네요.' }
                  ]
                },
                {
                  pattern: "I'll look into [사안] and follow up with [사람] on [주제].",
                  meaning: '[사안]을 조사해 보고 [사람]에게 [주제]에 대해 후속 연락드리겠습니다.',
                  examples: [
                    { en: 'Let me look into why the build slowed down.', ko: '빌드가 왜 느려졌는지 한번 파고들어 볼게요.' },
                    { en: "Just following up on the proposal I sent Monday!", ko: '월요일에 보내드린 제안서 관련해서 팔로업 연락드립니다!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"그 중요한 포인트를 짚어주셔서(꺼내주셔서) 정말 다행이에요!"에서 빈칸은?',
                blankEn: "I'm so glad you _____ that up!",
                answer: 'brought',
                options: ['brought', 'took', 'carried', 'lifted'],
                explanation: '화제나 안건을 회의 석상에 꺼낼 때는 "bring up"을 쓰며, 과거형은 "brought up"입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-6-2-hedging',
        unit: '6-2',
        title: '완곡어법과 뉘앙스 강도 조절(might want to · tends to · a bit of a)',
        subtitle: '단정적이고 딱딱한 영어를 세련되고 외교적인 C1 수준의 원어민 뉘앙스로 업그레이드하기',
        tags: [{ text: '완곡어법', tone: 'violet' }, { text: 'C1 뉘앙스', tone: 'sand' }],
        goals: [
          'You might want to ~ / It might be worth ~ing 로 부드러운 조언·지시 구사하기',
          'tends to / a bit of a / somewhat 으로 과장 없는 객관적·외교적 어조 만들기'
        ],
        legend: [],
        steps: [
          {
            short: '부드러운 조언: might want to',
            badge: 'HEDGING',
            badgeTone: 'violet',
            title: '"You should ~"를 "You might want to ~"로 바꾸는 순간 격이 달라집니다',
            body: '<p>영어권, 특히 영미 비즈니스 문화에서는 <code>You must</code>나 <code>You should</code>처럼 단정적인 조언을 부담스러워합니다. 대신 <span class="term">You might want to ~</span>(~해 보시는 것도 좋을 것 같아요)나 <span class="term">It might be worth ~ing</span>(~해 볼 가치가 있을지 몰라요) 같은 <b>완곡어법(Hedging)</b>을 쓰면, 말은 부드럽지만 내용은 정확히 전달됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '영국·미국 직장인의 숨은 뜻(Subtext) 읽기',
              text: '상사나 시니어가 "You might want to double-check slide 4"라고 말하면, 문법은 약하지만 실제로는 "4번 슬라이드 꼭 다시 확인해서 고치세요!"라는 정중한 요청입니다.'
            },
            changes: [
              { type: 'mod', text: 'You should double-check the numbers → You might want to double-check the numbers' },
              { type: 'add', text: '가치 제안: It might be worth testing this on mobile first.' }
            ],
            paper: 'Ken Hyland (1998), Hedging in Scientific Research Articles — 완곡어법(Hedging)은 자신감 부족이 아니라 정확성·객관성·상대에 대한 존중을 드러내는 고급 담화 전략입니다.',
            hud: [
              { label: '상황', value: '발표 리허설 피드백', level: 'good' },
              { label: 'CEFR', value: 'B2-C1', level: 'neutral' },
              { label: '핵심 패턴', value: 'might want to / worth ~ing', level: 'good' }
            ],
            english: {
              situation: '동료의 고객 발표 리허설을 본 뒤 기분 상하지 않게 핵심 개선점 조언하기',
              level: 'B2-C1',
              lines: [
                { speaker: 'Colleague (A)', role: 'A', en: 'How did that dry run feel? Any parts that dragged on too long?', ko: '방금 리허설 어땠어요? 너무 길게 늘어진 부분 있었나요?' },
                { speaker: 'You (B)', role: 'B', en: 'The story arc is super strong! You might want to trim slide 3 a little—there is quite a lot of text on it.', ko: '전체 스토리 흐름이 정말 탄탄해요! 3번 슬라이드만 조금 줄여보시면 좋을 것 같아요—텍스트가 꽤 많거든요.', keyPhrase: 'You might want to ~' },
                { speaker: 'You (B)', role: 'B', en: "Also, it might be worth moving the ROI chart earlier so executives see the business impact right away.", ko: '그리고 임원들이 비즈니스 효과를 바로 볼 수 있게 ROI 차트를 좀 더 앞으로 당겨보는 것도 좋을 것 같아요.', keyPhrase: 'it might be worth ~ing' },
                { speaker: 'Colleague (A)', role: 'A', en: 'Oh, great call—leading with the impact will hook them much faster. Thanks!', ko: '오, 좋은 판단이에요—효과부터 보여주면 훨씬 빨리 집중하겠네요. 고마워요!' }
              ],
              patterns: [
                {
                  pattern: 'You might want to [동사원형] ~',
                  meaning: '~해 보시는 편이 좋을 것 같아요 (부드러운 권유)',
                  examples: [
                    { en: 'You might want to back up the database before running that script.', ko: '그 스크립트 돌리기 전에 DB를 백업해 두시는 게 좋을 것 같아요.' },
                    { en: 'We might want to loop legal in before signing off.', ko: '최종 승인 전에 법무팀도 공유해 두는 편이 좋을 듯해요.' }
                  ]
                },
                {
                  pattern: 'It might be worth [동사-ing] ~',
                  meaning: '~해 볼 만한 가치가 있을 것 같아요',
                  examples: [
                    { en: 'It might be worth running a quick A/B test first.', ko: '먼저 간단한 A/B 테스트를 돌려볼 가치가 있을 것 같아요.' },
                    { en: 'It might be worth checking if there is an existing library.', ko: '이미 있는 라이브러리가 있는지 확인해 볼 만하겠어요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"배포 전에 모바일 화면에서도 한번 테스트해 볼 가치가 있을 것 같아요"를 완곡어법으로 완성하면?',
                blankEn: 'It might be _____ testing this on mobile before we deploy.',
                answer: 'worth',
                options: ['worth', 'worthy', 'value', 'good'],
                explanation: '"be worth + 동사-ing"는 "~할 가치가 있다"라는 고정 패턴으로, 앞에 might를 붙이면 아주 세련된 제안이 됩니다.'
              }
            }
          },
          {
            short: '강도 조절: tends to · a bit of a',
            badge: 'NUANCE',
            badgeTone: 'amber',
            title: '"Always / Never" 대신 "tends to / a bit of a"로 신뢰도 높은 말하기',
            body: '<p><code>This tool always crashes</code>나 <code>It\'s a big problem</code>처럼 극단적 표현을 쓰면 반례 하나만 나와도 논리가 무너집니다. 대신 <span class="term">It tends to slow down under heavy load</span>(부하가 크면 느려지는 경향이 있어요)나 <span class="term">It\'s a bit of a bottleneck</span>(약간 병목이 되고 있어요)처럼 강도를 80%로 조절하면 훨씬 객관적이고 설득력 있게 들립니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '강도 조절기(Softeners) 4종 세트',
              text: '1) tends to (~하는 경향이 있다) 2) a bit of a (약간의 ~) 3) somewhat / slightly (다소) 4) for the most part (대체로).'
            },
            changes: [
              { type: 'mod', text: 'It always fails on large files → It tends to struggle with larger files' },
              { type: 'mod', text: 'That is a huge risk → That could be a bit of a risk' }
            ],
            paper: 'CEFR C1 Can-Do Descriptors — 주장의 확신도와 강도를 언어적으로 정밀하게 조절(Qualify opinions and statements precisely)하는 능력이 C1 고급 구사자의 핵심 징표입니다.',
            hud: [
              { label: '상황', value: '기술 평가 & 리스크 보고', level: 'good' },
              { label: 'CEFR', value: 'C1', level: 'neutral' },
              { label: '핵심 패턴', value: 'tends to / a bit of a', level: 'good' }
            ],
            english: {
              situation: '신규 도구 도입 검토 회의에서 장단점과 리스크를 객관적 강도로 보고하기',
              level: 'C1',
              lines: [
                { speaker: 'CTO (A)', role: 'A', en: 'So what is your verdict on the new analytics vendor after the two-week trial?', ko: '2주간 시험 사용해 본 새 분석 벤더에 대한 최종 평가는 어떤가요?' },
                { speaker: 'You (B)', role: 'B', en: 'For the most part, the dashboard is intuitive and fast. However, query performance tends to degrade once we cross a million rows.', ko: '대체로 대시보드가 직관적이고 빠릅니다. 다만 100만 행을 넘어가면 쿼리 성능이 저하되는 경향이 있습니다.', keyPhrase: 'For the most part / tends to' },
                { speaker: 'CTO (A)', role: 'A', en: 'How painful was the setup for the team?', ko: '팀 입장에서 초기 세팅은 얼마나 번거로웠나요?' },
                { speaker: 'You (B)', role: 'B', en: "Onboarding was a bit of a learning curve at first, though their docs are fairly solid once you get the hang of it.", ko: '처음에는 온보딩에 학습 곡선이 조금 있었지만, 감을 잡고 나면 문서가 꽤 탄탄한 편입니다.', keyPhrase: 'a bit of a / get the hang of it' }
              ],
              patterns: [
                {
                  pattern: '[주어] tends to [동사원형] (when ~).',
                  meaning: '(~할 때) [주어]는 ~하는 경향이 있습니다.',
                  examples: [
                    { en: 'Cold starts tend to spike right after midnight deployments.', ko: '자정 배포 직후에 콜드 스타트가 튀는 경향이 있습니다.' },
                    { en: 'Users tend to drop off if the signup form has too many fields.', ko: '가입 입력칸이 너무 많으면 사용자가 이탈하는 경향이 있어요.' }
                  ]
                },
                {
                  pattern: "It's a bit of a [명사]. / For the most part, ~",
                  meaning: '약간 [명사]인 면이 있어요. / 대체적으로는 ~',
                  examples: [
                    { en: 'Migrating legacy data is going to be a bit of a headache.', ko: '레거시 데이터 이전이 약간 골칫거리가 될 것 같아요.' },
                    { en: 'For the most part, the rollout went smoothly.', ko: '대체로 이번 배포는 순조롭게 진행됐습니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"가입 절차가 길면 사용자가 이탈하는 경향이 있습니다"를 객관적인 완곡 표현으로 완성하면?',
                blankEn: 'Users _____ to drop off when the signup flow is too long.',
                answer: 'tend',
                options: ['tend', 'lean', 'bend', 'drift'],
                explanation: '"tend to + 동사원형"은 지나친 단정을 피하고 데이터 기반의 경향성을 말하는 C1 핵심 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-6-3-tradeoffs',
        unit: '6-3',
        title: '트레이드오프 비교 & 찬반 토론(Pros/Cons · On the flip side)',
        subtitle: '두 가지 선택지의 장단점을 균형 있게 비교하고, 논리적으로 최종 결론을 끌어내는 토론 영어',
        tags: [{ text: '찬반 토론', tone: 'blue' }, { text: '의사결정', tone: 'violet' }],
        goals: [
          'On one hand ... On the flip side ... 로 양면의 트레이드오프를 명쾌히 대비하기',
          'weigh the pros and cons / bottom line is 로 결론과 추천안을 단단히 제시하기'
        ],
        legend: [],
        steps: [
          {
            short: '양면 비교: On the flip side',
            badge: 'TRADEOFF',
            badgeTone: 'blue',
            title: '시니어의 토론은 "맞다/틀리다"가 아니라 "트레이드오프(Trade-off)"입니다',
            body: '<p>비즈니스와 엔지니어링에는 완벽한 정답이 없습니다. 한쪽의 장점을 말한 뒤 반대 측면으로 넘어갈 때 교과서적인 <code>On the other hand</code> 대신 <span class="term">On the flip side</span>(반면에/동전의 뒷면을 보면)나 <span class="term">The downside is that ~</span>(단점은 ~)를 쓰면 훨씬 세련되고 설득력 있게 들립니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '트레이드오프 비교 3단 구조',
              text: '1) 장점(The upside of A is...) → 2) 반대급부(On the flip side / The catch is...) → 3) 결론(All things considered, I lean toward...).'
            },
            changes: [
              { type: 'add', text: '장단점 대비: The upside is ~ / On the flip side, ~ / The catch is ~' },
              { type: 'add', text: '결론 도출: Weighing the pros and cons, I\'m leaning toward Option B.' }
            ],
            paper: 'CEFR C1 — 복잡한 대안들의 장단점(Pros and cons)을 체계적으로 대조하고 조건부 결론을 제시하는 능력은 고급 토론·면접의 핵심입니다.',
            hud: [
              { label: '상황', value: '자체 개발 vs SaaS 도입 토론', level: 'good' },
              { label: 'CEFR', value: 'B2-C1', level: 'neutral' },
              { label: '핵심 표현', value: 'On the flip side / leaning toward', level: 'good' }
            ],
            english: {
              situation: '자체 구축(Build)과 외부 SaaS 도입(Buy) 사이의 트레이드오프를 비교 토론하기',
              level: 'B2-C1',
              lines: [
                { speaker: 'Lead (A)', role: 'A', en: 'Should we build our own notification service in-house or just buy a managed SaaS tool?', ko: '알림 서비스를 자체 개발할까요, 아니면 그냥 관리형 SaaS 도구를 쓸까요?' },
                { speaker: 'You (B)', role: 'B', en: 'The upside of buying a SaaS tool is speed—we can ship next week with zero infra overhead.', ko: 'SaaS를 쓰는 장점은 속도예요—인프라 부담 없이 다음 주에 바로 출시할 수 있죠.', keyPhrase: 'The upside of ~ is' },
                { speaker: 'You (B)', role: 'B', en: 'On the flip side, pricing scales steeply as our user base grows, and we face some vendor lock-in.', ko: '반면에 사용자가 늘어나면 요금이 가파르게 오르고, 어느 정도 벤더 종속성도 생기게 됩니다.', keyPhrase: 'On the flip side' },
                { speaker: 'Lead (A)', role: 'A', en: 'True. Weighing the pros and cons, which way are you leaning right now?', ko: '맞아요. 장단점을 따져봤을 때 지금 어느 쪽으로 마음이 기우시나요?' },
                { speaker: 'You (B)', role: 'B', en: "All things considered, I'm leaning toward buying for now behind a thin wrapper, so we can migrate later if needed.", ko: '모든 걸 종합해 보면, 일단 얇은 래퍼 뒤에 SaaS를 도입하고 나중에 필요하면 이전할 수 있게 하는 쪽으로 기웁니다.', keyPhrase: 'All things considered / leaning toward' }
              ],
              patterns: [
                {
                  pattern: 'The upside is ~. On the flip side, ~.',
                  meaning: '장점은 ~입니다. 반면에(이면에는) ~라는 점이 있습니다.',
                  examples: [
                    { en: 'The upside of remote work is flexibility; on the flip side, onboarding takes more effort.', ko: '원격근무의 장점은 유연성이지만, 반면에 온보딩에는 노력이 더 듭니다.' },
                    { en: 'It is completely free—the only catch is a strict daily limit.', ko: '완전 무료인데, 유일한 걸림돌은 엄격한 일일 한도예요.' }
                  ]
                },
                {
                  pattern: "All things considered, I'm leaning toward [선택지].",
                  meaning: '모든 점을 종합해 볼 때, 저는 [선택지] 쪽으로 기웁니다.',
                  examples: [
                    { en: "Weighing the pros and cons, I'm leaning toward Option A.", ko: '장단점을 비교해 보면 A안 쪽으로 마음이 기웁니다.' },
                    { en: 'The bottom line is that reliability outweighs minor cost savings.', ko: '결론은 소소한 비용 절감보다 안정성이 더 중요하다는 겁니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"장단점을 따져보면 저는 B안 쪽으로 마음이 기웁니다"를 원어민 토론 표현으로 완성하면?',
                blankEn: "Weighing the pros and cons, I'm _____ toward Option B.",
                answer: 'leaning',
                options: ['leaning', 'bending', 'tilting', 'falling'],
                explanation: '"be leaning toward [선택지]"는 최종 확정 전 논리적 검토 끝에 특정 선택지 쪽으로 기운다는 뜻의 세련된 의사결정 표현입니다.'
              }
            }
          },
          {
            short: '단기 vs 장기 관점 정리',
            badge: 'DEBATE',
            badgeTone: 'violet',
            title: '평행선 토론을 정리하는 한 방: "In the short term vs. In the long run"',
            body: '<p>토론이 팽팽하게 맞설 때는 대부분 한쪽은 <b>단기 성과</b>를, 다른 쪽은 <b>장기 리스크</b>를 보고 있기 때문입니다. 이때 <span class="term">In the short term</span>(단기적으로는)과 <span class="term">In the long run</span>(장기적으로는)으로 프레임을 나누고 <span class="term">The bottom line is ~</span>(핵심 결론은 ~)로 정리하면 회의의 리더십을 단숨에 잡을 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '강한 결론을 부드럽게 포장하는 표현',
              text: '"It boils down to ~"(결국 ~로 귀결됩니다)와 "The bottom line is ~"(요점은 ~입니다)는 복잡한 토론을 한 문장으로 압축하는 최강 무기입니다.'
            },
            changes: [
              { type: 'add', text: '시간축 분리: In the short term, ~ / In the long run, ~' },
              { type: 'add', text: '핵심 귀결: Ultimately, it boils down to [핵심 기준].' }
            ],
            paper: 'Roger Fisher & William Ury (1981), Getting to Yes — 대립하는 입장을 "단기 목표 vs 장기 가치" 같은 객관적 기준으로 재구조화하면 생산적 합의에 도달합니다.',
            hud: [
              { label: '상황', value: '기술 부채 vs 신규 기능 우선순위', level: 'good' },
              { label: 'CEFR', value: 'C1', level: 'neutral' },
              { label: '핵심 패턴', value: 'in the long run / boils down to', level: 'good' }
            ],
            english: {
              situation: '신규 기능 출시와 기술 부채 리팩터링 사이에서 단기·장기 관점으로 합의 이끌기',
              level: 'C1',
              lines: [
                { speaker: 'PM (A)', role: 'A', en: 'I feel like pausing features for two weeks to refactor will slow down our Q2 growth goals.', ko: '리팩터링하려고 2주간 기능 개발을 멈추면 2분기 성장 목표가 늦어질 것 같아요.' },
                { speaker: 'You (B)', role: 'B', en: "You're right—in the short term, shipping another feature looks faster on paper.", ko: '맞는 말씀이에요—단기적으로는 기능 하나 더 내는 게 겉으로 보기에 더 빨라 보이죠.', keyPhrase: 'in the short term' },
                { speaker: 'You (B)', role: 'B', en: 'In the long run, though, every new feature is taking twice as long because of that brittle checkout module.', ko: '하지만 장기적으로 보면, 그 불안정한 결제 모듈 때문에 새 기능 하나 만들 때마다 시간이 두 배씩 걸리고 있어요.', keyPhrase: 'In the long run, though' },
                { speaker: 'You (B)', role: 'B', en: 'Ultimately, it boils down to velocity: investing one sprint now pays off for the rest of the year. What if we dedicate 30% of each sprint instead of a full freeze?', ko: '결국 핵심은 개발 속도로 귀결됩니다: 지금 한 스프린트 투자하면 남은 한 해 내내 효과가 나죠. 전면 중단 대신 매 스프린트의 30%를 할당하는 건 어떨까요?', keyPhrase: 'it boils down to ~' }
              ],
              patterns: [
                {
                  pattern: 'In the short term, ~. In the long run, ~.',
                  meaning: '단기적으로는 ~하지만, 장기적으로는 ~합니다.',
                  examples: [
                    { en: 'In the short term it saves money, but in the long run it creates churn.', ko: '단기적으로는 비용을 아끼지만 장기적으로는 고객 이탈을 부릅니다.' },
                    { en: 'Paying down this tech debt will pay off in the long run.', ko: '이 기술 부채를 갚아두면 장기적으로 큰 보상이 돌아올 겁니다.' }
                  ]
                },
                {
                  pattern: 'Ultimately, it boils down to [핵심 기준].',
                  meaning: '결국 핵심은 [핵심 기준]으로 귀결됩니다.',
                  examples: [
                    { en: 'It really boils down to how much risk we are willing to take.', ko: '결국 우리가 감수할 리스크가 어느 정도냐로 귀결됩니다.' },
                    { en: 'The bottom line is we need a solution users can trust.', ko: '핵심 결론은 사용자가 신뢰할 수 있는 해법이 필요하다는 겁니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"결국 이 결정은 속도와 품질 중 무엇을 우선하느냐로 귀결됩니다"에서 빈칸은?',
                blankEn: 'Ultimately, it _____ down to speed versus quality.',
                answer: 'boils',
                options: ['boils', 'melts', 'burns', 'cooks'],
                explanation: '"boil down to ~"는 액체를 졸여 핵심만 남기듯, 복잡한 논점이 결국 "~로 압축/귀결된다"는 고급 토론 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-6-4-interview',
        unit: '6-4',
        title: '영어 커리어·기술 면접(STAR 기법으로 내 프로젝트 성과 설명하기)',
        subtitle: '자기소개 60초 피치부터 행동·기술 면접 질문에 STAR 구조와 숫자로 강렬한 인상을 남기는 법',
        tags: [{ text: '영어 면접', tone: 'violet' }, { text: 'STAR 기법', tone: 'blue' }],
        goals: [
          'Present → Past → Future 3단 구조로 60초 영어 자기소개 완성하기',
          'STAR(Situation · Task · Action · Result) 기법으로 프로젝트 성과를 수치와 함께 설득력 있게 말하기'
        ],
        legend: [],
        steps: [
          {
            short: '60초 자기소개 피치',
            badge: 'INTERVIEW',
            badgeTone: 'violet',
            title: '"Tell me about yourself" — 이력서 낭독이 아니라 [현재 → 과거 성과 → 지원 동기]',
            body: '<p>영어 면접 첫 질문 <code>Tell me about yourself</code>에서 태어난 곳부터 연대순으로 말하면 30초 만에 면접관이 집중력을 잃습니다. 글로벌 면접의 정석은 <b>1) 현재 역할(<span class="term">Currently, I focus on ~</span>) → 2) 대표 성과 1~2개(<code>Most recently, I led ~</code>) → 3) 이 회사에 지원한 이유(<span class="term">What excites me about this role is ~</span>)</b>의 60초 피치입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '강한 행동 동사(Action Verbs)로 전문성 드러내기',
              text: '"I did / I made" 대신 spearheaded(주도했다), architected(설계했다), streamlined(간소화했다), reduced ~ by 40%(40% 절감했다)를 쓰세요.'
            },
            changes: [
              { type: 'del', text: 'I was born in Seoul and graduated from... (연대기 나열)' },
              { type: 'add', text: 'Present(현재 전문성) → Past(대표 수치 성과) → Future(지원 동기)' }
            ],
            paper: 'Gayle Laakmann McDowell (2015), Cracking the Coding Interview — 60초 자기소개(Elevator Pitch)는 직무 적합성과 핵심 성과를 앞단에 배치할 때 면접 초반 인상이 결정됩니다.',
            hud: [
              { label: '상황', value: '글로벌 테크 기업 1차 면접', level: 'good' },
              { label: 'CEFR', value: 'B2-C1', level: 'neutral' },
              { label: '핵심 프레임', value: 'Present → Past → Future', level: 'good' }
            ],
            english: {
              situation: '글로벌 기업 면접 첫 질문 "Tell me about yourself"에 60초 핵심 피치로 답하기',
              level: 'B2-C1',
              lines: [
                { speaker: 'Interviewer (A)', role: 'A', en: 'Thanks for joining today! To kick things off, could you tell me a bit about yourself and your background?', ko: '오늘 참석해 주셔서 감사합니다! 시작하면서 본인 소개와 경력을 간단히 말씀해 주실래요?' },
                { speaker: 'You (B)', role: 'B', en: "Sure! Currently, I'm a full-stack engineer specializing in reliable web platforms and cloud infrastructure, with five years of experience.", ko: '네! 현재 저는 5년 경력의 풀스택 엔지니어로, 안정적인 웹 플랫폼과 클라우드 인프라 구축을 전문으로 하고 있습니다.', keyPhrase: 'Currently, I specialize in ~' },
                { speaker: 'You (B)', role: 'B', en: 'Most recently, I led a migration to edge caching and automated CI/CD, which cut page load times by 45% and lowered monthly cloud spend by 30%.', ko: '가장 최근에는 엣지 캐싱 전환과 CI/CD 자동화를 주도해서 페이지 로딩 속도를 45% 단축하고 월 클라우드 비용을 30% 절감했습니다.', keyPhrase: 'Most recently, I led ~ which cut ... by 45%' },
                { speaker: 'You (B)', role: 'B', en: "What really excites me about this role is the chance to solve global-scale latency challenges alongside a deeply technical team.", ko: '이 포지션에서 정말 기대되는 점은 기술력이 깊은 팀과 함께 글로벌 규모의 지연 시간 과제를 해결할 기회라는 것입니다.', keyPhrase: 'What really excites me about this role is ~' }
              ],
              patterns: [
                {
                  pattern: "Currently, I'm a [직무] specializing in [전문 분야].",
                  meaning: '현재 저는 [전문 분야]를 주로 다루는 [직무]입니다.',
                  examples: [
                    { en: "Currently, I'm a backend engineer focusing on distributed systems.", ko: '현재 분산 시스템에 집중하는 백엔드 엔지니어입니다.' },
                    { en: "Over the past four years, I've focused on building AI-powered developer tools.", ko: '지난 4년간 AI 기반 개발자 도구를 만드는 데 집중해 왔습니다.' }
                  ]
                },
                {
                  pattern: 'What really excites me about this role is [지원 동기].',
                  meaning: '이 포지션에서 저를 가장 설레게 하는 점은 [지원 동기]입니다.',
                  examples: [
                    { en: 'What drew me to your team is your open-source engineering culture.', ko: '귀 팀에 끌린 이유는 오픈소스 중심의 엔지니어링 문화입니다.' },
                    { en: 'I am looking for an environment where I can own end-to-end impact.', ko: '처음부터 끝까지 임팩트를 책임질 수 있는 환경을 찾고 있습니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"이 포지션에서 가장 기대되는 점은 글로벌 사용자 제품을 만드는 기회입니다"에서 빈칸은?',
                blankEn: 'What really _____ me about this role is building products for global users.',
                answer: 'excites',
                options: ['excites', 'excited', 'exciting', 'interest'],
                explanation: '주어절 "What really excites me"는 단수 취급하므로 현재형 동사 "excites"가 와야 합니다.'
              }
            }
          },
          {
            short: 'STAR 기법 성과 답변',
            badge: 'STAR METHOD',
            badgeTone: 'blue',
            title: '행동·경험 질문의 치트키: Situation → Task → Action → Result(숫자!)',
            body: '<p>"어려운 문제를 해결한 경험을 말해 주세요"(<code>Tell me about a time when...</code>) 질문에는 <span class="term">STAR 프레임</span>이 필수입니다. 특히 한국 면접자가 흔히 빠지는 함정은 <b>"We(팀)"만 쓰고 "I(내가 한 행동)"를 흐리는 것</b>입니다. Action 단계에서는 내가 직접 내린 판단과 행동을 <code>I analyzed / I designed</code>로 분명히 밝히고, Result는 <b>구체적 수치</b>로 끝내세요.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'STAR 시간 배분 황금 비율',
              text: 'Situation/Task(배경 20%) → Action(내가 한 구체적 행동 55%) → Result & Learning(정량 결과 + 배운 점 25%). 배경 설명이 길어지지 않게 주의하세요!'
            },
            changes: [
              { type: 'add', text: 'Action 강조: Specifically, I took ownership of ~ / My approach was to ~' },
              { type: 'add', text: 'Result 수치화: As a result, we reduced error rates from 5% down to 0.2%.' }
            ],
            paper: 'Amazon Leadership Principles & Behavioral Interviewing Guide — 구조화된 STAR 답변은 지원자의 실제 문제 해결 역량을 예측하는 가장 신뢰도 높은 면접 기법입니다.',
            hud: [
              { label: '상황', value: '행동·기술 심층 면접', level: 'good' },
              { label: 'CEFR', value: 'C1', level: 'neutral' },
              { label: '핵심 프레임', value: 'STAR (Action & Metric)', level: 'good' }
            ],
            english: {
              situation: '까다로운 성능 장애를 해결했던 경험을 STAR 기법으로 4문장 구조화해 답하기',
              level: 'C1',
              lines: [
                { speaker: 'Interviewer (A)', role: 'A', en: 'Tell me about a time you solved a difficult technical problem under tight time pressure.', ko: '촉박한 시간 압박 속에서 까다로운 기술 문제를 해결했던 경험을 말씀해 주세요.' },
                { speaker: 'You (B)', role: 'B', en: 'Last year, right before a major launch, our checkout API started timing out whenever traffic spiked above 500 requests per second.', ko: '(S/T) 작년에 대형 출시 직전, 초당 요청이 500건을 넘을 때마다 결제 API가 타임아웃되기 시작했습니다.', keyPhrase: 'Situation & Task' },
                { speaker: 'You (B)', role: 'B', en: 'I profiled the slow queries, identified an N+1 database bottleneck, and introduced batch loading plus a short-TTL Redis cache within 24 hours.', ko: '(A) 저는 직접 슬로우 쿼리를 프로파일링해 N+1 DB 병목을 찾아냈고, 24시간 안에 배치 로딩과 짧은 TTL의 Redis 캐시를 도입했습니다.', keyPhrase: 'I profiled / identified / introduced' },
                { speaker: 'You (B)', role: 'B', en: 'As a result, p99 latency dropped by 72% with zero failed checkouts during launch week, and I added load testing to our CI pipeline so it never happens again.', ko: '(R) 그 결과 출시 주간 결제 실패 0건으로 p99 지연이 72% 감소했고, 재발 방지를 위해 CI 파이프라인에 부하 테스트를 추가했습니다.', keyPhrase: 'As a result, ~ dropped by 72%' }
              ],
              patterns: [
                {
                  pattern: 'I profiled / identified / implemented [구체적 행동].',
                  meaning: '저는 직접 [분석 / 원인 규명 / 구현]했습니다. (STAR의 Action)',
                  examples: [
                    { en: 'I took ownership of the incident and coordinated across three teams.', ko: '제가 장애 대응을 책임지고 세 팀 간의 협업을 조율했습니다.' },
                    { en: 'To de-risk the migration, I rolled it out behind a feature flag.', ko: '이전 리스크를 줄이기 위해 피처 플래그 뒤로 점진 배포했습니다.' }
                  ]
                },
                {
                  pattern: 'As a result, [지표] improved by [수치]%, and my biggest takeaway was ~.',
                  meaning: '그 결과 [지표]가 [수치]% 개선되었고, 가장 큰 배움은 ~였습니다.',
                  examples: [
                    { en: 'As a result, onboarding time dropped from three days to two hours.', ko: '그 결과 온보딩 시간이 3일에서 2시간으로 줄었습니다.' },
                    { en: 'My biggest takeaway was the importance of measuring before optimizing.', ko: '가장 큰 배움은 최적화 전에 먼저 측정하는 것의 중요성이었습니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: 'STAR 기법에서 결과를 수치와 함께 마무리할 때 "그 결과 에러율이 80% 줄었습니다"의 빈칸은?',
                blankEn: 'As a _____, our error rate dropped by 80%.',
                answer: 'result',
                options: ['result', 'reason', 'cause', 'finish'],
                explanation: '"As a result, [정량적 성과]"는 STAR 답변의 마지막(Result)을 가장 명확하게 각인시키는 연결 표현입니다.'
              }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'eng-m7',
    code: 'Stage 7',
    title: '네트워킹 · 문화 뉘앙스 & 유창성 완성 루틴 (CEFR C1)',
    color: '#db2777',
    lessons: [
      {
        id: 'eng-7-1-networking',
        unit: '7-1',
        title: '글로벌 컨퍼런스·밋업 네트워킹 & 링크드인 후속 인사',
        subtitle: '낯선 해외 행사장에서 먼저 다가가 대화를 열고, 기분 좋게 빠져나와 인연으로 이어가는 기술',
        tags: [{ text: '네트워킹', tone: 'mint' }, { text: '글로벌 인맥', tone: 'sand' }],
        goals: [
          'What brings you here? / What are you building these days? 로 자연스럽게 대화 열기',
          '어색하지 않게 대화를 마무리하고(graceful exit) 링크드인 후속 메시지로 인연 이어가기'
        ],
        legend: [],
        steps: [
          {
            short: '컨퍼런스 네트워킹 오프닝',
            badge: 'NETWORKING',
            badgeTone: 'green',
            title: '"여기 어떻게 오시게 됐어요?" 한 마디로 글로벌 인맥 열기',
            body: '<p>컨퍼런스나 밋업에서 가장 자연스러운 오프닝은 <span class="term">What brings you here?</span>(어떤 계기로 오셨어요?)와 <span class="term">What are you working on these days?</span>(요즘 어떤 일 하세요?)입니다. 상대의 발표나 질문이 인상 깊었다면 <span class="term">I really enjoyed your point about ~</span>처럼 구체적 칭찬으로 시작하면 100% 대화가 열립니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '네트워킹에서 "What do you do?"보다 좋은 질문',
              text: '"What do you do?"(직업이 뭐예요?)는 다소 면접처럼 들릴 수 있습니다. "What kind of projects are you excited about lately?"(요즘 흥미롭게 하시는 프로젝트가 뭐예요?)로 물어보세요!'
            },
            changes: [
              { type: 'add', text: '대화 열기: What brings you to the conference? / Which session stood out to you?' },
              { type: 'add', text: '연결 제안: Let\'s connect on LinkedIn — mind if I scan your QR code?' }
            ],
            paper: 'Keith Ferrazzi (2005), Never Eat Alone — 진정성 있는 호기심과 공통 관심사 기반 질문이 명함만 주고받는 피상적 네트워킹을 장기적 관계로 바꿉니다.',
            hud: [
              { label: '상황', value: '글로벌 테크 컨퍼런스 라운지', level: 'good' },
              { label: 'CEFR', value: 'B2-C1', level: 'neutral' },
              { label: '핵심 패턴', value: 'What brings you here / connect', level: 'good' }
            ],
            english: {
              situation: '해외 컨퍼런스 라운지에서 처음 만난 엔지니어와 자연스럽게 네트워킹하기',
              level: 'B2-C1',
              lines: [
                { speaker: 'Attendee (A)', role: 'A', en: 'Hey! How are you liking the conference so far? Any favorite talks yet?', ko: '안녕하세요! 지금까지 컨퍼런스 어떠세요? 마음에 들었던 세션 있으셨어요?' },
                { speaker: 'You (B)', role: 'B', en: "It's been super inspiring—especially the AI agent architecture talk this morning! What brings you here?", ko: '정말 영감이 되네요—특히 오늘 오전 AI 에이전트 아키텍처 세션이 좋았어요! 어떤 계기로 오셨나요?', keyPhrase: 'What brings you here?' },
                { speaker: 'Attendee (A)', role: 'A', en: "I'm building observability tools for cloud teams in Berlin. What are you working on these days?", ko: '베를린에서 클라우드 팀용 관측성 도구를 만들고 있어요. 요즘 어떤 프로젝트 하세요?' },
                { speaker: 'You (B)', role: 'B', en: "Oh awesome, I've actually used similar tools! I'm building an interactive learning platform for engineers. Let's connect on LinkedIn!", ko: '오 멋지네요, 비슷한 도구 써본 적 있어요! 저는 엔지니어용 인터랙티브 학습 플랫폼을 만들고 있어요. 링크드인 연결해요!', keyPhrase: "Let's connect on LinkedIn!" }
              ],
              patterns: [
                {
                  pattern: 'What brings you here? / What are you working on these days?',
                  meaning: '어떻게 오시게 됐어요? / 요즘 어떤 일(프로젝트) 하세요?',
                  examples: [
                    { en: 'Did you travel far for the event, or are you based locally?', ko: '행사 때문에 멀리서 오셨나요, 아니면 이 근처에 계세요?' },
                    { en: 'I really loved your question during the panel discussion!', ko: '패널 토론 때 하신 질문 정말 인상 깊었어요!' }
                  ]
                },
                {
                  pattern: "Let's connect on LinkedIn! / Mind if we swap contacts?",
                  meaning: '링크드인 연결해요! / 연락처 교환해도 될까요?',
                  examples: [
                    { en: "Let me pull up my LinkedIn QR code so we can stay in touch.", ko: '계속 연락할 수 있게 제 링크드인 QR코드 띄워드릴게요.' },
                    { en: 'I would love to hear how your product launch goes!', ko: '제품 출시 어떻게 되는지 소식 꼭 듣고 싶어요!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '컨퍼런스에서 처음 만난 상대에게 "여기 어떤 계기로 오셨어요?"라고 자연스럽게 묻는 표현은?',
                blankEn: '_____ brings you here today?',
                answer: 'What',
                options: ['What', 'Why', 'How', 'Which'],
                explanation: '"What brings you here?"는 직역하면 "무엇이 당신을 여기로 이끌었나요?"로, 방문 계기를 묻는 가장 자연스러운 관용 표현입니다.'
              }
            }
          },
          {
            short: '우아한 마무리 & 후속 인사',
            badge: 'GRACEFUL EXIT',
            badgeTone: 'blue',
            title: '대화를 기분 좋게 끝내는 법(Graceful Exit)과 24시간 내 후속 메시지',
            body: '<p>네트워킹에서 은근히 가장 어려운 순간이 <b>대화를 끝내고 자리에서 빠지는 타이밍</b>입니다. 우물쭈물하지 말고 <span class="term">It was really great chatting with you! I\'m going to grab some water / head to the next session</span>처럼 이유를 밝히며 따뜻하게 마무리하세요. 행사 후 24시간 안에 나눈 대화 디테일을 하나 넣어 후속 인사를 보내면 인연이 오래갑니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '링크드인 24시간 후속 메시지 황금 템플릿',
              text: '"Hi [Name], it was great meeting you at [Event]! I really enjoyed our chat about [공통 화제]. Would love to stay in touch!"'
            },
            changes: [
              { type: 'add', text: '우아한 마무리: It was wonderful chatting with you — I\'ll let you mingle!' },
              { type: 'add', text: '후속 연락: Following up on our chat about [화제] — here is that link I mentioned!' }
            ],
            paper: 'Debra Fine (2005), The Fine Art of Small Talk — 정중하고 분명한 대화 종료(Graceful exit)와 24시간 내 구체적 팔로업이 네트워킹의 완성입니다.',
            hud: [
              { label: '상황', value: '대화 마무리 & 후속 커피챗', level: 'good' },
              { label: 'CEFR', value: 'C1', level: 'neutral' },
              { label: '핵심 패턴', value: 'great chatting / stay in touch', level: 'good' }
            ],
            english: {
              situation: '컨퍼런스 대화를 기분 좋게 마무리하고 다음 날 링크드인으로 커피챗 제안하기',
              level: 'C1',
              lines: [
                { speaker: 'You (B)', role: 'B', en: "Well, it was really great chatting with you, Clara! I should probably head over to the next keynote before seats fill up.", ko: '자, 클라라 님과 대화 나눠서 정말 즐거웠어요! 자리 다 차기 전에 다음 기조연설장으로 이동해 봐야겠네요.', keyPhrase: 'really great chatting with you / head over to' },
                { speaker: 'Clara (A)', role: 'A', en: 'Likewise! Enjoy the keynote, and definitely send over that article you mentioned.', ko: '저도 마찬가지예요! 기조연설 잘 들으시고, 아까 말씀하신 그 글 꼭 보내주세요.' },
                { speaker: 'You (B)', role: 'B', en: "Will do! I'll message you on LinkedIn tonight with the link. If you're ever in Seoul, coffee is on me!", ko: '물론이죠! 오늘 밤에 링크드인으로 링크 보내드릴게요. 혹시 서울 오실 일 있으면 커피는 제가 살게요!', keyPhrase: 'Will do / if you are ever in ~' },
                { speaker: 'Clara (A)', role: 'A', en: "I'll hold you to that! Safe travels back home.", ko: '그 약속 꼭 기억해 둘게요! 조심히 돌아가세요.' }
              ],
              patterns: [
                {
                  pattern: "It was great chatting with you! I'll let you get back to [활동].",
                  meaning: '대화 즐거웠어요! 이제 하시던 일 마저 보실 수 있게 인사드릴게요.',
                  examples: [
                    { en: "It was lovely meeting you—I'm going to go grab a quick coffee.", ko: '만나 뵈어 정말 반가웠어요—저는 잠깐 커피 한잔 챙겨 올게요.' },
                    { en: "I won't keep you any longer—let's definitely stay in touch!", ko: '더 붙잡아 두지 않을게요—꼭 계속 연락하고 지내요!' }
                  ]
                },
                {
                  pattern: "If you're ever in [도시], let me know! / Here's the link I mentioned.",
                  meaning: '혹시 [도시]에 오실 일 있으면 꼭 연락 주세요! / 아까 말씀드린 링크 여기 있어요.',
                  examples: [
                    { en: "If you're ever in Seoul, feel free to reach out anytime.", ko: '언제든 서울에 오실 일 있으면 편하게 연락 주세요.' },
                    { en: "Great running into you! Here's that paper we talked about.", ko: '우연히 봬서 반가웠어요! 아까 얘기 나눈 논문 여기 있습니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '대화를 기분 좋게 마무리하며 "꼭 계속 연락하고 지내요!"라고 말할 때 빈칸은?',
                blankEn: "It was great chatting with you—let's definitely stay in _____!",
                answer: 'touch',
                options: ['touch', 'reach', 'line', 'hold'],
                explanation: '"stay in touch / keep in touch"는 앞으로도 계속 연락을 주고받자는 뜻의 필수 작별 인사입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-7-2-culture',
        unit: '7-2',
        title: '정중한 잡담·칭찬 주고받기·오해 풀기(문화적 뉘앙스)',
        subtitle: '겸손이 오해로 번지지 않게 칭찬을 세련되게 받아넘기고, 문화 차이로 생긴 오해를 부드럽게 푸는 법',
        tags: [{ text: '문화 뉘앙스', tone: 'sand' }, { text: 'C1 화용론', tone: 'violet' }],
        goals: [
          '칭찬에 "No, no!" 대신 감사 + 겸손/공 돌리기로 세련되게 화답하기',
          '말실수나 문화적 오해가 생겼을 때 방어 없이 투명하게 바로잡기(clear the air)'
        ],
        legend: [],
        steps: [
          {
            short: '칭찬을 세련되게 주고받기',
            badge: 'CULTURE',
            badgeTone: 'amber',
            title: '칭찬받았을 때 "No, I\'m not good"은 오히려 어색합니다 — 감사로 받으세요',
            body: '<p>한국 문화에서는 칭찬을 들으면 "아니에요, 별거 아니에요"라고 손사래 치는 것이 겸손이지만, 영어권에서 <code>No, no, my English is bad</code>라고 강하게 부정하면 상대의 안목을 부정하는 것처럼 들릴 수 있습니다. 먼저 <span class="term">Thank you, that means a lot!</span>로 환하게 받은 뒤, 원한다면 팀이나 동료에게 공을 돌리세요.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '원어민처럼 칭찬 받는 3가지 응답',
              text: '1) Thanks, I really appreciate you saying that! 2) That\'s so kind of you—it was definitely a team effort! 3) Thanks! I\'ve been working hard on it.'
            },
            changes: [
              { type: 'del', text: 'No, no, it is nothing. I am not good at all. (칭찬 거부처럼 들림)' },
              { type: 'add', text: 'Thank you so much! That really means a lot—it was a huge team effort.' }
            ],
            paper: 'Erin Meyer (2014), The Culture Map — 칭찬 수용과 피드백 강도(Direct vs. Indirect)는 문화권마다 크게 다르므로, 화용적(Pragmatic) 규범을 아는 것이 고급 회화의 핵심입니다.',
            hud: [
              { label: '상황', value: '발표 후 칭찬 주고받기', level: 'good' },
              { label: 'CEFR', value: 'C1', level: 'neutral' },
              { label: '핵심 패턴', value: 'means a lot / team effort', level: 'good' }
            ],
            english: {
              situation: '글로벌 행사 발표 직후 청중의 칭찬을 세련되게 받아들이고 상대에게도 화답하기',
              level: 'C1',
              lines: [
                { speaker: 'Partner (A)', role: 'A', en: 'You totally crushed that presentation! Your explanation of the architecture was crystal clear.', ko: '발표 완전 찢으셨어요(정말 훌륭했어요)! 아키텍처 설명이 수정처럼 명쾌하더라고요.', keyPhrase: 'crushed it / crystal clear' },
                { speaker: 'You (B)', role: 'B', en: "Thank you so much—that really means a lot! I was a bit nervous beforehand, so I'm glad it landed well.", ko: '정말 감사해요—큰 힘이 되네요! 발표 전에 좀 긴장했는데 잘 전달됐다니 다행이에요.', keyPhrase: 'that really means a lot / landed well' },
                { speaker: 'Partner (A)', role: 'A', en: 'You could not tell at all. The live demo especially won everyone over.', ko: '전혀 티가 안 났어요. 특히 라이브 데모가 모두의 마음을 사로잡았어요.' },
                { speaker: 'You (B)', role: 'B', en: 'I appreciate that! Honestly, it was a huge team effort—our design and infra folks deserve half the credit.', ko: '그렇게 말씀해 주셔서 감사해요! 솔직히 팀 전체의 노력이었어요—디자인이랑 인프라 팀 동료들 공이 절반은 넘어요.', keyPhrase: 'team effort / deserve the credit' }
              ],
              patterns: [
                {
                  pattern: 'Thank you, that really means a lot! / I appreciate you saying that.',
                  meaning: '정말 감사합니다, 큰 힘이 되네요! / 그렇게 말씀해 주시니 고마워요.',
                  examples: [
                    { en: 'Thanks so much—I really appreciate the kind words!', ko: '정말 감사해요—따뜻한 말씀 고맙습니다!' },
                    { en: "That means a lot coming from you.", ko: '선배님(당신)께서 그렇게 말씀해 주시니 정말 뜻깊네요.' }
                  ]
                },
                {
                  pattern: 'It was a huge team effort. / [사람] deserves a lot of the credit.',
                  meaning: '팀 전체가 함께 일군 성과예요. / [사람]의 공이 아주 큽니다.',
                  examples: [
                    { en: 'Thanks! Honestly, Maya deserves most of the credit for the visuals.', ko: '고마워요! 솔직히 비주얼은 마야 공이 제일 커요.' },
                    { en: 'You did a fantastic job pulling everything together.', ko: '모든 걸 하나로 잘 엮어내셨어요, 정말 훌륭합니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '상대의 진심 어린 칭찬에 "정말 감사합니다, 큰 힘이 되네요!"라고 자연스럽게 화답하는 표현은?',
                blankEn: 'Thank you so much—that really _____ a lot!',
                answer: 'means',
                options: ['means', 'gives', 'takes', 'holds'],
                explanation: '"That means a lot (to me)"는 상대의 칭찬이나 배려가 나에게 큰 의미와 힘이 된다는 가장 따뜻한 감사 표현입니다.'
              }
            }
          },
          {
            short: '오해 풀기 & 톤 바로잡기',
            badge: 'CLEAR THE AIR',
            badgeTone: 'violet',
            title: '메시지나 말투가 오해를 샀을 때, 어색함을 1분 만에 푸는 화법',
            body: '<p>텍스트 메시지나 짧은 영어 문장은 의도보다 차갑게 읽힐 때가 많습니다. 오해가 생겼을 때는 <span class="term">That came across wrong</span>(제 말이 의도와 다르게 들렸네요), <span class="term">What I meant to say was ~</span>(제가 원래 말하려던 뜻은 ~였어요), <span class="term">I just wanted to clear the air</span>(오해를 풀고 싶었어요)로 솔직하게 다가가면 관계가 오히려 더 단단해집니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '오해를 푸는 마법의 동사: come across',
              text: '"come across (as ~)"는 "(상대에게) ~한 인상을 주다/들리다"라는 뜻입니다. "Sorry if my Slack message came across as abrupt"(내 슬랙 메시지가 퉁명스럽게 들렸다면 미안해)처럼 쓰면 완벽합니다.'
            },
            changes: [
              { type: 'add', text: '의도 해명: Sorry if that came across as harsh — what I meant was ~' },
              { type: 'add', text: '오해 해소: I just wanted to clear the air so we\'re on good terms.' }
            ],
            paper: 'Penelope Brown & Stephen Levinson (1987), Politeness Theory — 화용적 오해 발생 시 메타 언어("That came across wrong")로 의도를 명시하면 관계 회복 속도가 가장 빠릅니다.',
            hud: [
              { label: '상황', value: '슬랙 메시지 톤 오해 해소', level: 'warn' },
              { label: 'CEFR', value: 'C1', level: 'neutral' },
              { label: '핵심 표현', value: 'came across / clear the air', level: 'good' }
            ],
            english: {
              situation: '바쁜 와중에 짧게 보낸 슬랙 메시지가 차갑게 들렸을까 봐 동료에게 먼저 오해 풀기',
              level: 'C1',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Hey Sam, do you have a minute? I just wanted to clear the air about my Slack message earlier.', ko: '샘, 잠깐 시간 괜찮아요? 아까 제 슬랙 메시지 때문에 오해가 생겼을까 봐 풀고 싶어서요.', keyPhrase: 'clear the air' },
                { speaker: 'Sam (A)', role: 'A', en: 'Oh, sure—thanks for checking in! Honestly, it did sound a tiny bit frustrated.', ko: '아, 물론이죠—먼저 챙겨줘서 고마워요! 솔직히 살짝 답답해하는 것처럼 들리긴 했어요.' },
                { speaker: 'You (B)', role: 'B', en: "I'm really sorry it came across that way! I was rushing between meetings. What I meant to say was that your design looks solid, and I only had one edge-case question.", ko: '그렇게 들렸다니 정말 미안해요! 회의 사이사이에 급하게 치느라 그랬어요. 원래 하려던 말은 디자인은 탄탄한데 엣지 케이스 하나만 궁금했다는 거였어요.', keyPhrase: 'came across that way / What I meant to say was' },
                { speaker: 'Sam (A)', role: 'A', en: 'Haha, text is so tricky for tone! Totally water under the bridge—appreciate you saying something.', ko: '하하, 텍스트는 말투 전달이 진짜 어렵죠! 완전히 털고 지나가요—먼저 말해줘서 고마워요.', keyPhrase: 'water under the bridge' }
              ],
              patterns: [
                {
                  pattern: "Sorry if that came across as [형용사]. What I meant to say was ~.",
                  meaning: '그게 [~하게] 들렸다면 미안해요. 제가 원래 하려던 뜻은 ~였어요.',
                  examples: [
                    { en: 'Sorry if my comment came across as overly critical.', ko: '제 코멘트가 지나치게 비판적으로 들렸다면 미안해요.' },
                    { en: 'What I meant to say was that we should test both options.', ko: '제가 원래 뜻한 바는 두 옵션을 다 테스트해 보자는 거였어요.' }
                  ]
                },
                {
                  pattern: 'clear the air / water under the bridge',
                  meaning: '오해·어색한 분위기를 풀다 / 이미 지나간 일(다 털어버리다)',
                  examples: [
                    { en: 'Let us have a quick chat to clear the air before the sprint starts.', ko: '스프린트 시작 전에 오해 풀 겸 잠깐 얘기해요.' },
                    { en: "Don't worry about it—it's water under the bridge now.", ko: '신경 쓰지 마요—이제 다 지나간 일이에요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"제 메시지가 좀 퉁명스럽게 들렸다면 정말 미안해요"를 원어민 표현으로 완성하면?',
                blankEn: 'Sorry if my message _____ across as a bit abrupt.',
                answer: 'came',
                options: ['came', 'went', 'felt', 'got'],
                explanation: '"come across as [형용사]"는 상대에게 특정 뉘앙스나 인상으로 전달되었다는 뜻의 핵심 구동사입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-7-3-impromptu',
        unit: '7-3',
        title: '3분 즉흥 스피치 구조화(PREP: 결론 → 이유 → 사례 → 재강조)',
        subtitle: '갑자기 "한 말씀 해주세요 / 어떻게 생각하세요?"를 들었을 때 머리가 하얘지지 않는 즉흥 말하기 프레임',
        tags: [{ text: '즉흥 스피치', tone: 'violet' }, { text: 'PREP 구조', tone: 'blue' }],
        goals: [
          'PREP(Point → Reason → Example → Point) 4문장 틀로 어떤 질문에도 논리적으로 즉흥 답변하기',
          '시간을 버는 오프닝과 명쾌한 시그널 단어로 설득력 있는 1~3분 미니 스피치 완성하기'
        ],
        legend: [],
        steps: [
          {
            short: 'PREP 즉흥 말하기 프레임',
            badge: 'PREP',
            badgeTone: 'violet',
            title: '갑자기 마이크가 넘어와도 흔들리지 않는 4칸 서랍: P · R · E · P',
            body: '<p>즉흥 질문에 당황하는 이유는 <b>결론 없이 배경부터 말하다가 길을 잃기 때문</b>입니다. 영어권 논리 말하기의 황금 공식 <span class="term">PREP</span>을 쓰세요: <b>P(Point 결론 먼저)</b> → <b>R(Reason 핵심 이유)</b> → <b>E(Example 구체적 사례 1개)</b> → <b>P(Point 한 줄 재강조)</b>. 각 칸당 1~2문장만 채워도 완벽한 스피치가 됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'PREP 4칸 시그널 문장 통째로 외우기',
              text: 'P: In my view, ~ / R: The main reason is that ~ / E: For instance, ~ / P: So overall, that is why I believe ~.'
            },
            changes: [
              { type: 'add', text: '결론 두괄식(Point): In my view, the biggest factor is ~' },
              { type: 'add', text: '사례 연결(Example): For instance, just last month we saw ~' }
            ],
            paper: 'Matt Abrahams (2023), Think Faster, Talk Smarter (Stanford GSB) — 즉흥 발화에서는 완벽한 문장보다 예측 가능한 구조(Structure sets you free)가 불안감을 없애고 설득력을 높입니다.',
            hud: [
              { label: '상황', value: '패널·타운홀 즉흥 의견 요청', level: 'good' },
              { label: 'CEFR', value: 'C1', level: 'neutral' },
              { label: '핵심 프레임', value: 'P → R → E → P', level: 'good' }
            ],
            english: {
              situation: '타운홀 미팅에서 "AI 도구가 주니어 개발자 성장에 미치는 영향"에 대해 즉흥 의견 말하기',
              level: 'C1',
              lines: [
                { speaker: 'Moderator (A)', role: 'A', en: 'Minho, putting you on the spot for a second—how do you think AI coding tools change how engineers grow?', ko: '민호 님, 잠깐 즉흥 질문 하나 드릴게요—AI 코딩 도구가 엔지니어 성장 방식을 어떻게 바꾼다고 보시나요?', keyPhrase: 'put someone on the spot' },
                { speaker: 'You (B)', role: 'B', en: '(Point) Great question! In my view, AI tools actually raise the bar for system thinking rather than replacing fundamentals.', ko: '(결론) 좋은 질문이네요! 제 생각에 AI 도구는 기본기를 대체하기보다 오히려 시스템 사고력의 기준을 높여 줍니다.', keyPhrase: 'In my view, ~ / raise the bar' },
                { speaker: 'You (B)', role: 'B', en: '(Reason & Example) The main reason is that generating code is cheap now, while verifying architecture is hard. For instance, last week an AI wrote a clean function in seconds, yet we still had to catch a subtle race condition ourselves.', ko: '(이유·사례) 코드 생성은 이제 저렴해졌지만 아키텍처 검증은 여전히 어렵기 때문입니다. 예를 들어 지난주에 AI가 깔끔한 함수를 몇 초 만에 짰지만, 미묘한 동시성 버그는 결국 저희가 직접 잡아내야 했거든요.', keyPhrase: 'The main reason is / For instance,' },
                { speaker: 'You (B)', role: 'B', en: '(Point) So overall, the engineers who thrive will be the ones who use AI for speed while sharpening their debugging and design judgment.', ko: '(재강조) 그래서 결론적으로, AI로 속도를 높이면서도 디버깅과 설계 판단력을 갈고닦는 엔지니어가 가장 크게 성장할 겁니다.', keyPhrase: 'So overall, ~' }
              ],
              patterns: [
                {
                  pattern: 'In my view, [결론]. The main reason is that [이유].',
                  meaning: '제 견해로는 [결론]입니다. 주된 이유는 [이유] 때문입니다.',
                  examples: [
                    { en: 'In my view, clear documentation saves more time than extra meetings.', ko: '제 생각에는 잦은 회의보다 명확한 문서가 시간을 훨씬 더 아껴 줍니다.' },
                    { en: 'The main reason is that async writing forces clearer thinking.', ko: '주된 이유는 비동기 글쓰기가 생각을 더 명료하게 정리하게 만들기 때문입니다.' }
                  ]
                },
                {
                  pattern: 'For instance, [구체 사례]. So overall, [결론 재강조].',
                  meaning: '예를 들어 [사례]가 있습니다. 그래서 전체적으로 [결론]입니다.',
                  examples: [
                    { en: 'For instance, switching to short weekly demos cut misunderstandings in half.', ko: '예를 들어 짧은 주간 데모로 바꾸자 오해가 절반으로 줄었어요.' },
                    { en: 'So overall, small feedback loops consistently beat big-bang releases.', ko: '그래서 전체적으로 작은 피드백 루프가 일괄 대형 배포를 늘 이깁니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '갑자기 즉흥 질문을 던질 때 "잠깐 갑작스럽게 질문 하나 드릴게요"에 해당하는 원어민 표현은?',
                blankEn: 'Sorry to put you on the _____, but what is your take on this?',
                answer: 'spot',
                options: ['spot', 'stage', 'point', 'mark'],
                explanation: '"put someone on the spot"은 예고 없이 즉석에서 답변·결정을 요구해 난처하거나 긴장하게 만든다는 관용 표현입니다.'
              }
            }
          },
          {
            short: '축사 · 회고 · 마무리 한마디',
            badge: 'SPEECH',
            badgeTone: 'green',
            title: '팀 런칭 축하·송별회·회고에서 30초 만에 감동을 주는 "What → So What → Now What"',
            body: '<p>프로젝트 완료 축하, 동료 송별회, 연말 회고처럼 갑자기 한마디를 부탁받았을 때는 스탠퍼드 즉흥 스피치의 또 다른 명품 틀인 <span class="term">What(무슨 일이 있었는가) → So What(왜 의미 있었는가) → Now What(앞으로의 다짐·응원)</span>을 쓰면 감동적이고 깔끔하게 30초를 채울 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '축하·건배 마무리 한 줄 치트키',
              text: '"Here\'s to [목표/팀]!"(~을 위하여 건배!) — 예: "Here\'s to an even stronger Q4 together!"(함께 더 멋진 4분기를 위하여!)'
            },
            changes: [
              { type: 'add', text: 'What → So What → Now What 3단 즉흥 스피치 구조' },
              { type: 'add', text: '마무리 건배·응원: Here\'s to [앞으로의 여정]!' }
            ],
            paper: 'Matt Abrahams (2023), Think Faster, Talk Smarter — "What / So What / Now What" 구조는 정보 전달·축사·피드백·Q&A 어디에나 즉시 적용되는 만능 즉흥 틀입니다.',
            hud: [
              { label: '상황', value: '프로젝트 런칭 축하 한마디', level: 'good' },
              { label: 'CEFR', value: 'C1', level: 'neutral' },
              { label: '핵심 프레임', value: 'What / So What / Now What', level: 'good' }
            ],
            english: {
              situation: '프로젝트 성공 출시 기념 팀 자리에서 30초 감사 및 응원 스피치 하기',
              level: 'C1',
              lines: [
                { speaker: 'Lead (A)', role: 'A', en: 'Before we dig into the food, Minho, would you like to say a few words about the launch?', ko: '식사 시작하기 전에 민호 님, 이번 출시 기념으로 한 말씀 해주시겠어요?' },
                { speaker: 'You (B)', role: 'B', en: "(What) First, huge congrats to everyone—six months ago this platform was just a rough sketch on a whiteboard, and today thousands of people are using it.", ko: '(What) 먼저 모두 정말 축하드립니다—6개월 전만 해도 화이트보드 위 거친 스케치였던 플랫폼을 오늘 수천 명이 쓰고 있네요.', keyPhrase: 'a rough sketch on a whiteboard' },
                { speaker: 'You (B)', role: 'B', en: "(So What) What makes me proudest isn't just the metrics, though—it's how seamlessly design, backend, and QA backed each other up during crunch week.", ko: '(So What) 하지만 저를 가장 자랑스럽게 하는 건 단순 지표가 아니라, 바쁜 주간에 디자인·백엔드·QA가 서로를 빈틈없이 받쳐준 팀워크입니다.', keyPhrase: 'What makes me proudest is ~' },
                { speaker: 'You (B)', role: 'B', en: "(Now What) Now let's take a well-deserved breather tonight, and next week we'll bring this same energy into V2. Here's to an amazing team!", ko: '(Now What) 오늘 밤은 충분히 쉴 자격이 있으니 마음껏 즐기고, 다음 주엔 이 에너지 그대로 V2로 가보죠. 멋진 우리 팀을 위하여!', keyPhrase: "Here's to ~!" }
              ],
              patterns: [
                {
                  pattern: "What makes me proudest / happiest is [핵심 의미].",
                  meaning: '저를 가장 자랑스럽게/기쁘게 만드는 점은 [의미]입니다.',
                  examples: [
                    { en: 'What stood out to me most was how open everyone was to feedback.', ko: '제게 가장 인상 깊었던 건 모두가 피드백에 얼마나 열려 있었는지였어요.' },
                    { en: 'It has been an absolute privilege working alongside you all.', ko: '여러분 모두와 함께 일할 수 있어 정말 큰 영광이었습니다.' }
                  ]
                },
                {
                  pattern: "Here's to [축하 대상 / 미래]!",
                  meaning: '[대상/미래]를 위하여! (건배·마무리 인사)',
                  examples: [
                    { en: "Here's to your next exciting chapter!", ko: '당신의 멋진 다음 챕터를 위하여!' },
                    { en: "Here's to many more wins ahead!", ko: '앞으로 펼쳐질 더 많은 성공을 위하여!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '축사나 회식을 마무리하며 "우리 멋진 팀과 다음 도전을 위하여!"라고 건배사를 외칠 때 빈칸은?',
                blankEn: "_____ to our amazing team and the next chapter!",
                answer: "Here's",
                options: ["Here's", "There's", "That's", "It's"],
                explanation: '"Here\'s to [대상]!"은 영어권 건배사와 축하 스피치 마무리의 가장 자연스럽고 품격 있는 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-7-4-routine',
        unit: '7-4',
        title: '평생 실력이 느는 매일 15분 4-Strands(입력·출력·패턴·섀도잉) 자가 훈련 루틴',
        subtitle: '학원에 의존하지 않고 제2언어습득(SLA) 과학에 맞춰 매일 15분 만에 회화 근육을 유지·성장시키는 시스템',
        tags: [{ text: '4-Strands', tone: 'mint' }, { text: '평생 루틴', tone: 'violet' }],
        goals: [
          'Paul Nation의 Four Strands(입력 25% · 출력 25% · 패턴 25% · 유창성 25%) 균형 원리 적용하기',
          '매일 15분 자가 훈련 루틴을 설계하고, 영어 회화 습관에 대해 영어로 설명할 수 있게 되기'
        ],
        legend: [],
        steps: [
          {
            short: 'Four Strands 균형 설계',
            badge: 'SLA SCIENCE',
            badgeTone: 'green',
            title: '듣기만 하거나 단어만 외우면 왜 말문이 안 트일까? — 25%×4 균형 법칙',
            body: '<p>언어학자 Paul Nation(2007)의 <span class="term">The Four Strands</span> 연구에 따르면, 균형 잡힌 언어 코스는 반드시 네 가지를 25%씩 배분해야 합니다: 1) <b>이해 가능한 입력</b>(Krashen의 <code>i+1</code>), 2) <b>의미 있는 출력</b>(Swain — 직접 입으로 말하기), 3) <b>언어 집중 학습</b>(핵심 패턴·발음 교정), 4) <b>유창성 개발</b>(아는 쉬운 표현을 0.95x→1.15x로 빠르게 섀도잉). 하루 15분이면 네 가지를 모두 돌릴 수 있습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '매일 15분 4-Strands 루틴 시간표',
              text: '4분(입력: 오늘의 대화 듣기) → 4분(패턴: 핵심 패턴 2개 교체 연습) → 4분(출력: 롤플레이 B역할 + 1분 혼잣말) → 3분(유창성: 1.15x 섀도잉).'
            },
            changes: [
              { type: 'add', text: '입력(Krashen) + 출력(Swain) + 패턴(Nation) + 섀도잉(Hamada) 4축 균형' },
              { type: 'add', text: '유창성 훈련은 "새로운 어려운 단어"가 아니라 "이미 아는 쉬운 문장"을 빠르게!' }
            ],
            paper: 'I. S. P. Nation (2007), The Four Strands / Stephen D. Krashen (1982) / Merrill Swain (1985) / Yo Hamada (2016) — 4대 SLA 핵심 이론의 통합 적용.',
            hud: [
              { label: '상황', value: '영어 학습 루틴 공유', level: 'good' },
              { label: 'CEFR', value: 'C1 마스터', level: 'neutral' },
              { label: '핵심 이론', value: 'Nation Four Strands', level: 'good' }
            ],
            english: {
              situation: '동료에게 학원 없이 영어 회화 실력을 끌어올린 15분 자가 훈련 비결 공유하기',
              level: 'C1',
              lines: [
                { speaker: 'Colleague (A)', role: 'A', en: 'Seriously, your spoken English has gotten so smooth over the past few months! What is your secret?', ko: '진짜 지난 몇 달 사이 영어 회화가 엄청 매끄러워지셨네요! 비결이 뭐예요?' },
                { speaker: 'You (B)', role: 'B', en: 'Thanks! Honestly, the game changer was switching from passive studying to a balanced 15-minute daily routine.', ko: '고마워요! 솔직히 결정적인 전환점은 수동적인 공부에서 균형 잡힌 매일 15분 루틴으로 바꾼 거였어요.', keyPhrase: 'game changer / passive studying' },
                { speaker: 'Colleague (A)', role: 'A', en: 'Only 15 minutes a day? What does that actually look like?', ko: '하루 딱 15분만요? 구체적으로 어떻게 하시는데요?' },
                { speaker: 'You (B)', role: 'B', en: 'I split it into four quick blocks: listening to a short dialogue, drilling two core patterns, speaking out loud in roleplay, and shadowing at native speed. Consistency beats cramming every single time.', ko: '짧은 블록 네 개로 나눠요: 짧은 대화 듣기, 핵심 패턴 두 개 드릴, 롤플레이로 소리 내 말하기, 원어민 속도로 섀도잉하기. 꾸준함이 벼락치기를 매번 이기더라고요.', keyPhrase: 'Consistency beats cramming' }
              ],
              patterns: [
                {
                  pattern: 'The game changer for me was [동사-ing].',
                  meaning: '제게 결정적인 전환점이 된 건 ~한 것이었습니다.',
                  examples: [
                    { en: 'The game changer for me was recording my own voice for one minute a day.', ko: '제게 결정적 전환점은 하루 1분씩 제 목소리를 녹음해 본 거였어요.' },
                    { en: 'Speaking out loud made a night-and-day difference.', ko: '소리 내어 말하기 시작하자 천지 차이가 났어요.' }
                  ]
                },
                {
                  pattern: 'Consistency beats cramming. / stick with [습관]',
                  meaning: '꾸준함이 벼락치기를 이깁니다. / [습관]을 꾸준히 유지하다',
                  examples: [
                    { en: 'Ten focused minutes a day is much easier to stick with.', ko: '하루 집중 10분이 훨씬 꾸준히 유지하기 쉬워요.' },
                    { en: 'Once it becomes part of your morning coffee routine, it runs on autopilot.', ko: '아침 커피 루틴의 일부가 되면 자동 조종처럼 굴러가요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"제 영어 실력에 결정적인 전환점이 된 건 매일 소리 내어 섀도잉한 거였어요"에서 빈칸은?',
                blankEn: 'The game _____ for me was shadowing out loud every morning.',
                answer: 'changer',
                options: ['changer', 'maker', 'breaker', 'turner'],
                explanation: '"game changer"는 판도를 완전히 바꾸어 놓은 결정적인 요인이나 전환점을 뜻하는 원어민 애용 표현입니다.'
              }
            }
          },
          {
            short: '섀도잉 & 1분 혼잣말 완주',
            badge: 'MASTERY',
            badgeTone: 'violet',
            title: '완벽주의를 버리고 "매일 입을 여는 사람"이 결국 영어를 정복합니다',
            body: '<p>마지막 관문은 문법 실수 공포를 내려놓는 것입니다. Krashen의 <span class="term">정의적 여과 가설(Affective Filter)</span>처럼, 틀릴까 봐 위축될수록 뇌는 배운 표현을 꺼내지 못합니다. 오늘 배운 32유닛의 표현을 전용 <b>영어 발음·섀도잉 실험실</b>에서 <code>0.75x → 0.95x → 1.15x</code>로 따라 말하고, 잠들기 전 1분만 영어로 오늘 하루를 요약(Self-talk)해 보세요.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '코스 완주 후 추천 활용법',
              text: '상단 [발음·섀도잉 실험실] 탭에서 1) 카테고리별 플래시카드 3초 인출, 2) 배속 섀도잉 드릴, 3) 실전 상황 랜덤 퀴즈를 매일 5분씩 복습하세요!'
            },
            changes: [
              { type: 'add', text: '완벽주의 내려놓기: Progress over perfection — 의사소통 성공이 목표!' },
              { type: 'add', text: '1분 혼잣말(Self-talk): 오늘 있었던 일 3문장만 영어로 입 밖으로 꺼내기' }
            ],
            paper: 'Yo Hamada (2016), Shadowing: Who benefits and how? — 매일 5~10분의 저부하 섀도잉을 4주 이상 지속하면 청해력뿐 아니라 발화 리듬과 자신감이 함께 상승합니다.',
            hud: [
              { label: '상황', value: '코스 완주 & 평생 회화 다짐', level: 'good' },
              { label: 'CEFR', value: 'C1 마스터', level: 'neutral' },
              { label: '핵심 마인드', value: 'Progress over perfection', level: 'good' }
            ],
            english: {
              situation: '영어 회화 학습 파트너와 완벽주의를 내려놓고 평생 루틴을 응원하며 대화하기',
              level: 'C1',
              lines: [
                { speaker: 'Partner (A)', role: 'A', en: 'Sometimes I still freeze up when I make a small grammar mistake in front of native speakers.', ko: '가끔 원어민 앞에서 작은 문법 실수를 하면 아직도 얼어붙곤 해요.' },
                { speaker: 'You (B)', role: 'B', en: "I totally get that—I used to overthink every verb tense too. Remember, it's progress over perfection; native speakers care way more about clarity than flawless grammar.", ko: '완전 공감해요—저도 예전엔 동사 시제 하나하나 너무 따졌거든요. 완벽함보다 성장이 중요하다는 걸 기억하세요; 원어민들은 흠 없는 문법보다 명확한 전달을 훨씬 중요하게 봐요.', keyPhrase: 'progress over perfection' },
                { speaker: 'Partner (A)', role: 'A', en: 'That is such a reassuring way to look at it. Any tip for keeping the momentum going?', ko: '그렇게 생각하니까 마음이 훨씬 놓이네요. 이 흐름을 계속 이어갈 팁이 있을까요?' },
                { speaker: 'You (B)', role: 'B', en: "Try talking to yourself for one minute before bed—just recap your day out loud! Pair that with five minutes of shadowing in the morning, and you'll be amazed where you are in six months.", ko: '자기 전에 1분만 혼잣말을 해보세요—오늘 하루를 소리 내어 요약하는 거예요! 거기에 아침 5분 섀도잉을 더하면 6개월 뒤 내 모습에 깜짝 놀랄 거예요.', keyPhrase: 'keep the momentum going / out loud' }
              ],
              patterns: [
                {
                  pattern: "It's progress over perfection. / keep the momentum going",
                  meaning: '완벽함보다 꾸준한 성장이 중요합니다. / 좋은 흐름을 계속 이어가다',
                  examples: [
                    { en: "Don't let fear of mistakes hold you back—progress over perfection!", ko: '실수할 두려움에 발목 잡히지 마세요—완벽보다 성장이에요!' },
                    { en: "We've built a great habit; let's keep the momentum going.", ko: '좋은 습관을 만들었으니 이 기세를 계속 이어가죠.' }
                  ]
                },
                {
                  pattern: "You'll be amazed where you are in [기간].",
                  meaning: '[기간] 뒤에 달라진 본인 모습에 깜짝 놀라게 될 거예요.',
                  examples: [
                    { en: "Stick with 15 minutes a day, and you'll be amazed at your confidence in three months.", ko: '하루 15분만 꾸준히 해보세요, 석 달 뒤 자신감에 깜짝 놀랄 거예요.' },
                    { en: 'Every conversation—even a messy one—moves you forward.', ko: '조금 버벅거린 대화라도 모든 대화가 당신을 앞으로 나아가게 합니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"좋은 학습 흐름(기세)을 계속 이어가는 게 중요해요"를 원어민 표현으로 완성하면?',
                blankEn: 'The key is to keep the _____ going every single day.',
                answer: 'momentum',
                options: ['momentum', 'speeding', 'movement', 'motion'],
                explanation: '"keep the momentum going"은 일단 붙은 탄력·기세·습관의 흐름을 끊기지 않고 계속 이어간다는 최고의 동기부여 표현입니다.'
              }
            }
          }
        ]
      }
    ]
  }
];
