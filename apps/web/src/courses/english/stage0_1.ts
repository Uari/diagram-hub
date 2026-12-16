import type { CourseModule } from '@diagram-hub/shared';

export const englishStage0_1: CourseModule[] = [
  {
    id: 'eng-m0',
    code: 'Stage 0',
    title: '워밍업 · 말문이 트이는 영어 뇌 & 소리 감각',
    color: '#ea580c',
    lessons: [
      {
        id: 'eng-0-1-chunks',
        unit: '0-1',
        title: '한국어 번역 버리기: 단어 대신 덩어리(Chunk)로 말하기',
        subtitle: '머릿속에서 단어 하나씩 조립하지 않고, 원어민처럼 통문장 덩어리로 입에서 바로 꺼내는 법',
        tags: [{ text: '영어 뇌 워밍업', tone: 'sand' }, { text: '청크 학습', tone: 'violet' }],
        goals: [
          '단어별 직역(Word-by-word)이 말문을 막는 이유 이해하기',
          '상황별 3~5단어 덩어리(Chunk)를 통째로 묶어 반응 속도 높이기'
        ],
        legend: [],
        steps: [
          {
            short: '덩어리 반응 훈련',
            badge: 'CHUNK',
            badgeTone: 'amber',
            title: '단어를 조립하는 순간 대화가 멈춥니다 — 덩어리째 꺼내세요',
            body: '<p>한국 학습자가 영어로 말할 때 가장 먼저 막히는 이유는 한국어 문장을 떠올린 뒤 <b>단어 단위로 번역</b>하기 때문입니다. 원어민은 <code>How + is + it + going</code>을 4단어로 생각하지 않고 <span class="term">How\'s it going?</span>이라는 하나의 소리 덩어리(Chunk)로 저장해 둡니다. 발음도 <code>하우즈 잇 고잉</code>이 아니라 <code>하우짓 고잉</code>처럼 한 호흡으로 흘러갑니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '스튜디오 3단계 훈련법',
              text: '1) 전체 듣기로 호흡을 익히고 2) 영어 가리기 모드에서 3초 안에 입으로 꺼낸 뒤 3) 롤플레이(내 역할: B)로 실전처럼 대답해 보세요.'
            },
            changes: [
              { type: 'del', text: '한국어 문장을 단어별로 하나씩 영작하는 습관 버리기' },
              { type: 'add', text: '"How\'s it going?", "Not too bad", "Good to see you"를 단일 소리 블록으로 암기' }
            ],
            paper: 'Michael Lewis (1993), The Lexical Approach — 유창성은 문법 조립이 아니라 저장된 어휘 덩어리(Lexical Chunks)의 인출 속도에서 결정됩니다.',
            hud: [
              { label: '상황', value: '아침 사무실 로비 인사', level: 'good' },
              { label: 'CEFR', value: 'A1 입문', level: 'neutral' },
              { label: '핵심 전략', value: 'Chunking', level: 'good' }
            ],
            english: {
              situation: '출근길 로비에서 동료와 가볍게 안부 주고받기',
              level: 'A1',
              lines: [
                { speaker: 'Alex (A)', role: 'A', en: "Hey! How's it going today?", ko: '안녕! 오늘 어때요?', keyPhrase: "How's it going?" },
                { speaker: 'You (B)', role: 'B', en: 'Not too bad! Just grabbing a quick coffee. How about you?', ko: '나쁘지 않아요! 잠깐 커피 좀 사러 나왔어요. 그쪽은요?', keyPhrase: 'Not too bad / grab a quick coffee' },
                { speaker: 'Alex (A)', role: 'A', en: 'Pretty good, thanks. Ready for the morning meeting?', ko: '꽤 좋아요, 고마워요. 아침 회의 준비됐어요?' },
                { speaker: 'You (B)', role: 'B', en: 'Almost there! Give me five minutes and I will be right in.', ko: '거의 다 됐어요! 5분만 주시면 바로 들어갈게요.', keyPhrase: 'Almost there / right in' }
              ],
              patterns: [
                {
                  pattern: "How's it going? → Not too bad / Pretty good.",
                  meaning: '어떻게 지내요? → 그럭저럭 괜찮아요 / 꽤 좋아요.',
                  examples: [
                    { en: "Hey Sam, how's it going this week?", ko: '안녕 샘, 이번 주 어떻게 지내요?' },
                    { en: "Not too bad, just keeping busy.", ko: '나쁘지 않아요, 그냥 바쁘게 지내요.' }
                  ]
                },
                {
                  pattern: 'Just grabbing a quick [명사]',
                  meaning: '잠깐 [커피/점심 등] 좀 사러/먹으러 가는 중이에요',
                  examples: [
                    { en: "I'm just grabbing a quick bite before class.", ko: '수업 전에 간단히 뭐 좀 먹으려던 참이에요.' },
                    { en: "Let's grab a quick coffee after lunch.", ko: '점심 먹고 잠깐 커피 한잔해요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"잠깐 커피 좀 사러 나왔어요"를 원어민 덩어리 표현으로 자연스럽게 말하면?',
                blankEn: "I'm just _____ a quick coffee.",
                answer: 'grabbing',
                options: ['grabbing', 'catching', 'holding', 'pulling'],
                explanation: '커피·간식·점심을 가볍게 사 먹거나 챙길 때는 buy보다 "grab a coffee / grab a bite"가 훨씬 자연스럽습니다.'
              }
            }
          },
          {
            short: '직역 탈출 응용',
            badge: 'PRACTICE',
            badgeTone: 'blue',
            title: '콩글리시 직역을 원어민 1초 덩어리로 교체하기',
            body: '<p>"시간 있어요?"를 <code>Do you have time?</code>이라고 묻는 것도 문법적으로는 맞지만, 실제 대화에서는 <span class="term">Do you have a second?</span>(잠깐 시간 돼요?)가 훨씬 부드럽습니다. "알았어요"도 매번 <code>I understand</code> 대신 상황에 따라 <span class="term">Got it</span>이나 <span class="term">Makes sense</span>로 바꿔 쓰면 즉시 자연스러워집니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '자주 겪는 콩글리시 함정',
              text: '"잠깐만요"를 "Wait a minute"으로만 말하면 억양에 따라 다소 딱딱하거나 따지는 느낌을 줄 수 있습니다. "Just a second" 또는 "Give me one second"를 기본값으로 쓰세요.'
            },
            changes: [
              { type: 'mod', text: 'Wait a minute → Just a second / Hang on a sec' },
              { type: 'mod', text: 'I understand → Got it / That makes sense' }
            ],
            paper: 'I. S. P. Nation (2007), The Four Strands — 고빈도 구어 덩어리를 유창성(Fluency) 트랙으로 반복 인출할 때 작업 기억 부담이 크게 줄어듭니다.',
            hud: [
              { label: '상황', value: '동료에게 잠깐 질문하기', level: 'good' },
              { label: 'CEFR', value: 'A1-A2', level: 'neutral' },
              { label: '핵심 패턴', value: 'Have a second / Got it', level: 'good' }
            ],
            english: {
              situation: '자리에서 동료에게 짧게 확인 요청하기',
              level: 'A1-A2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Hey, do you have a second? I have a quick question about the file.', ko: '저기, 잠깐 시간 괜찮아요? 파일 관련해서 짧은 질문이 있어요.', keyPhrase: 'do you have a second?' },
                { speaker: 'Maya (A)', role: 'A', en: 'Sure! Give me one second to save this. What is up?', ko: '물론이죠! 이것만 저장하게 1초만 주세요. 무슨 일이에요?' },
                { speaker: 'You (B)', role: 'B', en: 'Should I use the updated template or the old one?', ko: '업데이트된 템플릿을 써야 하나요, 기존 걸 써야 하나요?' },
                { speaker: 'Maya (A)', role: 'A', en: 'Go with the updated one in the shared folder. Does that make sense?', ko: '공유 폴더에 있는 업데이트 버전을 쓰세요. 이해되셨죠?' },
                { speaker: 'You (B)', role: 'B', en: 'Got it, makes total sense. Thanks a bunch!', ko: '알겠습니다, 완전히 이해됐어요. 정말 고마워요!', keyPhrase: 'Got it, makes total sense.' }
              ],
              patterns: [
                {
                  pattern: 'Do you have a second / minute?',
                  meaning: '잠깐 시간 괜찮으세요?',
                  examples: [
                    { en: 'Hey, do you have a minute to look at this?', ko: '저기, 이거 잠깐 봐주실 시간 있나요?' },
                    { en: 'Sure, give me just a second.', ko: '물론이죠, 잠깐만 기다려 주세요.' }
                  ]
                },
                {
                  pattern: 'Go with [선택지]',
                  meaning: '[선택지]로 결정하다 / 선택하다',
                  examples: [
                    { en: "Let's go with option B for now.", ko: '일단은 B안으로 가죠.' },
                    { en: "I'll go with the iced tea, please.", ko: '저는 아이스티로 할게요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"완전히 이해했어요, 말이 되네요"라고 자연스럽게 맞장구칠 때 빈칸에 알맞은 표현은?',
                blankEn: 'Got it, that _____ total sense.',
                answer: 'makes',
                options: ['makes', 'does', 'gets', 'takes'],
                explanation: '"make sense"가 "이치에 맞다/이해가 되다"라는 고정 덩어리(Collocation)입니다. 강조할 때 "makes total sense"를 자주 씁니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-0-2-sound',
        unit: '0-2',
        title: '원어민 발음 3대 비밀: 강세(Stress) · 연음(Linking) · 약화/Flap T',
        subtitle: '아는 단어도 안 들리는 이유! 영어의 리듬과 소리 연결 규칙 3가지만 잡으면 귀가 뚫립니다',
        tags: [{ text: '발음 원리', tone: 'blue' }, { text: '리스닝 돌파', tone: 'mint' }],
        goals: [
          '내용어(강하게) vs 기능어(약하게)의 영어 강세 박자 이해하기',
          '자음+모음 연음(Check it out)과 미국식 Flap T(water, better) 소리 감각 익히기'
        ],
        legend: [],
        steps: [
          {
            short: '강세와 약화 리듬',
            badge: 'RHYTHM',
            badgeTone: 'blue',
            title: '영어는 모든 음절을 똑같이 읽지 않습니다 — 강·약 리듬이 생명입니다',
            body: '<p>한국어는 음절마다 길이가 비슷한 반면, 영어는 <b>강세 박자(Stress-timed)</b> 언어입니다. 핵심 뜻을 담은 <span class="term">내용어(명사·동사·형용사)</span>는 길고 높게, 문법 연결용 <span class="term">기능어(to, of, a, for, can)</span>는 아주 짧고 약하게(Schwa /ə/) 흘려 읽습니다. <code>What do you want to do?</code>가 실제 회화에서 <code>워러유 워너 두?</code>처럼 들리는 이유입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '발음 핵심 공식: 내용어만 살려도 100% 통한다',
              text: '문장을 읽을 때 모든 단어를 또박또박 끊지 말고, 가장 중요한 2~3단어에만 힘과 길이를 실어 파도처럼 읽어 보세요.'
            },
            changes: [
              { type: 'add', text: '내용어(NEED, COFFEE, NOW)는 길고 또렷하게, 기능어(to, a, of)는 약하게 압축' },
              { type: 'add', text: 'want to → wanna, going to → gonna 구어 축약 리듬 귀에 익히기' }
            ],
            paper: 'Yo Hamada (2016), Shadowing: Who benefits and how? — 원어민의 강세·약화 리듬을 소리 내어 그대로 모방할 때 음소 지각(Bottom-up listening) 능력이 크게 향상됩니다.',
            hud: [
              { label: '상황', value: '점심 메뉴 정하기', level: 'good' },
              { label: 'CEFR', value: 'A1-A2', level: 'neutral' },
              { label: '소리 포인트', value: 'Stress & Reduction', level: 'good' }
            ],
            english: {
              situation: '점심시간에 동료와 무엇을 먹을지 가볍게 의논하기',
              level: 'A1-A2',
              lines: [
                { speaker: 'Chris (A)', role: 'A', en: 'Hey, what do you want to do for lunch today?', ko: '어이, 오늘 점심에 뭐 먹을래요?', keyPhrase: 'what do you want to (whaddaya wanna)' },
                { speaker: 'You (B)', role: 'B', en: "I'm kind of in the mood for noodles. Are you going to head out soon?", ko: '저는 왠지 면 요리가 좀 당기네요. 곧 나가실 건가요?', keyPhrase: 'kind of (kinda) / going to (gonna)' },
                { speaker: 'Chris (A)', role: 'A', en: 'Yeah, give me a couple of minutes to finish this email.', ko: '네, 이 이메일만 끝내게 2~3분만 주세요.', keyPhrase: 'a couple of (a coupla)' },
                { speaker: 'You (B)', role: 'B', en: "Sounds good! I'll meet you out front in five.", ko: '좋아요! 5분 뒤에 건물 앞에서 뵐게요.', keyPhrase: 'out front / in five' }
              ],
              patterns: [
                {
                  pattern: "I'm kind of in the mood for [음식/활동]",
                  meaning: '왠지 ~가 좀 당기네요 / ~하고 싶은 기분이에요',
                  examples: [
                    { en: "I'm in the mood for something spicy tonight.", ko: '오늘 밤은 뭔가 매콤한 게 당겨요.' },
                    { en: "I'm kind of in the mood for a quiet walk.", ko: '왠지 조용히 산책하고 싶은 기분이에요.' }
                  ]
                },
                {
                  pattern: 'a couple of [명사] (발음: 어 커플러)',
                  meaning: '두세 개의 ~ / 잠깐의 ~',
                  examples: [
                    { en: 'Give me a couple of minutes.', ko: '2~3분만 시간 주세요.' },
                    { en: 'I have a couple of quick questions.', ko: '짧은 질문이 두세 개 있어요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"오늘 면 요리가 좀 당기네요"를 자연스럽게 표현할 때 빈칸에 알맞은 단어는?',
                blankEn: "I'm in the _____ for noodles today.",
                answer: 'mood',
                options: ['mood', 'mind', 'feel', 'taste'],
                explanation: '"be in the mood for ~"는 "~가 당기다 / ~할 기분이다"라는 초빈도 회화 표현입니다.'
              }
            }
          },
          {
            short: '연음과 Flap T',
            badge: 'LINKING',
            badgeTone: 'violet',
            title: '"Check it out"이 "체키라웃"이 되는 연음과 Flap T 공식',
            body: '<p>앞 단어의 <b>받침 자음</b>과 뒷 단어의 <b>첫 모음</b>은 끊어 읽지 않고 한 단어처럼 이어집니다(<span class="term">Linking</span>). 또한 미국 영어에서 모음 사이의 <code>t</code>는 혀끝을 입천장에 가볍게 튕기는 <span class="term">Flap T</span>(한국어 ㄹ에 가까운 소리)로 변합니다. <code>check it out</code> → <code>체-키-라웃</code>, <code>a lot of</code> → <code>얼라러브</code>, <code>water</code> → <code>워러</code>를 입으로 굴려 보세요.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '연음 연습 팁: 단어 경계를 지우세요',
              text: '"Pick it up"을 [Pick / it / up]으로 3번 끊지 말고, [Pi-ki-dup]처럼 모음 앞에서 자음을 뒤로 넘겨 발음하면 원어민 속도가 그대로 따라옵니다.'
            },
            changes: [
              { type: 'add', text: '자음 + 모음 연음: check it out [체키라웃], pick it up [피키덥]' },
              { type: 'add', text: '모음 사이 t → Flap T(ㄹ): better [베러], get a [게러], a lot of [얼라러브]' }
            ],
            paper: 'Peter Roach (2009), English Phonetics and Phonology — Connected speech(연음·동화·탈락)를 이해하면 청취와 발화 자연스러움이 동시에 개선됩니다.',
            hud: [
              { label: '상황', value: '카페에서 물·메뉴 부탁', level: 'good' },
              { label: 'CEFR', value: 'A2', level: 'neutral' },
              { label: '소리 포인트', value: 'Linking + Flap T', level: 'good' }
            ],
            english: {
              situation: '식당에서 물 한 잔을 부탁하고 새 메뉴 추천받기',
              level: 'A2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Excuse me, could I get a bottle of water, please?', ko: '실례지만 물 한 병 주실 수 있을까요?', keyPhrase: 'get a bottle of water (게러 바를러 워러)' },
                { speaker: 'Server (A)', role: 'A', en: 'Of course! And you should check it out — we just added a new pasta.', ko: '물론이죠! 그리고 한번 보세요 — 저희가 새 파스타 메뉴를 막 추가했어요.', keyPhrase: 'check it out (체키라웃)' },
                { speaker: 'You (B)', role: 'B', en: 'Oh, nice! Is it better than the classic tomato one?', ko: '오, 좋네요! 기본 토마토 파스타보다 더 맛있나요?', keyPhrase: 'better than (베러 댄)' },
                { speaker: 'Server (A)', role: 'A', en: 'A lot of people love it. Let me put it in for you right away.', ko: '정말 많은 분들이 좋아하세요. 바로 주문 넣어드릴게요.', keyPhrase: 'A lot of / put it in (푸리린)' }
              ],
              patterns: [
                {
                  pattern: 'Check it out! (연음: 체키라웃)',
                  meaning: '이거 한번 봐봐요! / 확인해 보세요!',
                  examples: [
                    { en: 'Hey, check it out — the new café opened across the street.', ko: '저기 봐봐요, 길 건너에 새 카페가 열었어요.' },
                    { en: "I'll check it out after work.", ko: '퇴근 후에 한번 확인해 볼게요.' }
                  ]
                },
                {
                  pattern: 'Could I get a [명사]? (연음: 쿠다이 게러)',
                  meaning: '~ 하나 주실 수 있을까요?',
                  examples: [
                    { en: 'Could I get a glass of water?', ko: '물 한 잔 주실 수 있을까요?' },
                    { en: 'Could I get a receipt, please?', ko: '영수증 하나 주실래요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"이거 한번 확인해 보세요"를 연음이 살아있는 자연스러운 구동사로 완성하면?',
                blankEn: 'You should _____ it out — it is really helpful.',
                answer: 'check',
                options: ['check', 'watch', 'see', 'read'],
                explanation: '"check it out"은 새로운 장소·물건·기능을 흥미롭게 확인해 보라고 권할 때 쓰는 필수 구어 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-0-3-fillers',
        unit: '0-3',
        title: '침묵을 깨는 3초 생존 필러(Well · Actually · Let me think · You know what)',
        subtitle: '말이 막힐 때 "음…" 하고 얼어붙지 않고, 원어민처럼 자연스럽게 생각할 시간을 버는 기술',
        tags: [{ text: '생존 필러', tone: 'sand' }, { text: '유창성', tone: 'mint' }],
        goals: [
          'Well / Let me think / To be honest 로 2~3초 생각 시간 자연스럽게 벌기',
          'Actually / You know what 으로 화제를 부드럽게 전환하거나 정정하기'
        ],
        legend: [],
        steps: [
          {
            short: '시간 버는 필러 4종',
            badge: 'FILLERS',
            badgeTone: 'amber',
            title: '침묵 대신 "Let me think..." 한 마디면 대화가 프로처럼 살아납니다',
            body: '<p>질문을 받자마자 완벽한 문장이 떠오르지 않는 것은 원어민도 똑같습니다. 차이는 <b>정적(Silence)을 채우는 방법</b>입니다. <span class="term">Well...</span>(글쎄요), <span class="term">Let me think for a second</span>(잠깐 생각해 볼게요), <span class="term">That\'s a good question</span>(좋은 질문이네요)을 먼저 던지면 뇌가 문장을 조립할 3초의 여유가 생깁니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '한국식 "어… 음…" 습관 바꾸기',
              text: '생각할 때 입에서 무의식적으로 나오는 "어…"를 오늘부터 "Well..." 또는 "Let me see..."로 바꿔 보세요. 억양만 바뀌어도 훨씬 유창하게 들립니다.'
            },
            changes: [
              { type: 'add', text: '즉답이 어려울 때: "Let me think for a second...", "Good question!"' },
              { type: 'add', text: '솔직한 의견 꺼낼 때: "To be honest...", "Well, it depends."' }
            ],
            paper: 'Zoltán Dörnyei (1995), Communication Strategies — 필러(Stalling/Time-gaining strategies)를 의도적으로 훈련한 학습자는 발화 중단 없이 대화를 유지하는 비율이 크게 높습니다.',
            hud: [
              { label: '상황', value: '카페에서 취향 질문받기', level: 'good' },
              { label: 'CEFR', value: 'A2', level: 'neutral' },
              { label: '핵심 필러', value: 'Well / Let me think', level: 'good' }
            ],
            english: {
              situation: '외국인 친구가 추천 여행지나 취향을 물었을 때 자연스럽게 대답하기',
              level: 'A2',
              lines: [
                { speaker: 'Emma (A)', role: 'A', en: "What's your favorite place to visit in Korea?", ko: '한국에서 제일 좋아하는 여행지가 어디예요?' },
                { speaker: 'You (B)', role: 'B', en: "Oh, that's a tough one. Let me think for a second...", ko: '오, 어려운 질문이네요. 잠깐 생각해 볼게요...', keyPhrase: "that's a tough one / Let me think" },
                { speaker: 'You (B)', role: 'B', en: 'Well, to be honest, I really love Busan because of the ocean and food.', ko: '글쎄요, 솔직히 말하면 바다랑 음식 때문에 부산을 정말 좋아해요.', keyPhrase: 'Well, to be honest' },
                { speaker: 'Emma (A)', role: 'A', en: 'Nice! I have been wanting to go there.', ko: '좋네요! 저도 거기 꼭 가보고 싶었어요.' }
              ],
              patterns: [
                {
                  pattern: "That's a good / tough question. Let me think...",
                  meaning: '좋은/어려운 질문이네요. 잠깐 생각해 볼게요...',
                  examples: [
                    { en: "That's a good question. Let me think about the best way to explain it.", ko: '좋은 질문이에요. 가장 잘 설명할 방법을 잠깐 생각해 볼게요.' },
                    { en: "Let me see... I think it was about two years ago.", ko: '어디 보자... 한 2년 전쯤이었던 것 같아요.' }
                  ]
                },
                {
                  pattern: 'Well, to be honest, ~',
                  meaning: '음, 솔직히 말하면 ~',
                  examples: [
                    { en: "Well, to be honest, I haven't tried it yet.", ko: '음, 솔직히 말하면 아직 안 해봤어요.' },
                    { en: "To be honest, it depends on the weather.", ko: '솔직히 날씨에 따라 달라요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '바로 답하기 어려운 질문을 받았을 때 "오, 어려운 질문이네요"라고 자연스럽게 받아치는 표현은?',
                blankEn: "Oh, that's a _____ one. Let me think.",
                answer: 'tough',
                options: ['tough', 'heavy', 'strong', 'thick'],
                explanation: '"That\'s a tough one"은 고르기 어렵거나 답하기 까다로운 질문을 받았을 때 시간을 버는 대표 표현입니다.'
              }
            }
          },
          {
            short: '화제 전환·정정 필러',
            badge: 'NUANCE',
            badgeTone: 'green',
            title: '"Actually"와 "You know what?"으로 대화의 흐름을 주도하기',
            body: '<p>상대의 말을 부드럽게 바로잡거나 내 생각을 덧붙일 때 <span class="term">Actually, ...</span>(사실은요)를 쓰면 공격적이지 않게 정정할 수 있습니다. 반대로 좋은 아이디어가 갑자기 떠올랐을 때는 <span class="term">You know what?</span>(있잖아요, 그게 말인데요)을 꺼내면 상대의 시선을 한 번에 집중시킬 수 있습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Actually 억양 주의',
              text: 'Actually를 너무 세고 날카롭게 말하면 "아니, 사실 그게 아니고!"처럼 따지는 뉘앙스가 됩니다. 끝을 살짝 올리거나 부드럽게 "Actually, I think..."처럼 이어 말하세요.'
            },
            changes: [
              { type: 'add', text: '부드러운 정정·반전: "Actually, I prefer ~", "Actually, it is on Thursday."' },
              { type: 'add', text: '새 아이디어 제안: "You know what? Let\'s try..."' }
            ],
            paper: 'Michael McCarthy (1998), Spoken Language and Applied Linguistics — 담화 표지어(Discourse markers)는 대화 참여자 간의 친밀감과 흐름을 조율하는 핵심 장치입니다.',
            hud: [
              { label: '상황', value: '주말 약속 계획 수정', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 필러', value: 'Actually / You know what', level: 'good' }
            ],
            english: {
              situation: '주말 약속 장소를 바꾸며 새로운 아이디어를 제안하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Liam (A)', role: 'A', en: 'So we are still meeting at the downtown café on Saturday, right?', ko: '그럼 우리 토요일에 시내 카페에서 그대로 만나는 거죠?' },
                { speaker: 'You (B)', role: 'B', en: 'Actually, I heard that place gets super crowded on weekends.', ko: '사실은요, 거기 주말에는 엄청 붐빈다고 들었어요.', keyPhrase: 'Actually, ~' },
                { speaker: 'Liam (A)', role: 'A', en: 'Oh really? Good to know. Where should we go instead?', ko: '아 정말요? 알려줘서 고마워요. 대신 어디로 갈까요?' },
                { speaker: 'You (B)', role: 'B', en: "You know what? There's a quiet bakery near the park. Let's try that!", ko: '있잖아요, 공원 근처에 조용한 베이커리가 하나 있어요. 거기 가 봐요!', keyPhrase: 'You know what?' }
              ],
              patterns: [
                {
                  pattern: 'Actually, [부드러운 정정/새로운 사실]',
                  meaning: '사실은요, ~ (부드럽게 정보 수정·추가)',
                  examples: [
                    { en: 'Actually, I am not a huge fan of sweet drinks.', ko: '사실 저는 단 음료를 그렇게 좋아하진 않아요.' },
                    { en: 'Actually, could we push it back by 30 minutes?', ko: '사실은, 30분만 뒤로 미뤄도 될까요?' }
                  ]
                },
                {
                  pattern: 'You know what? [새로운 제안/깨달음]',
                  meaning: '있잖아요! / 그러고 보니까 ~',
                  examples: [
                    { en: "You know what? Let's take a quick break.", ko: '있잖아요, 잠깐 쉬었다 가요.' },
                    { en: "You know what? That's actually a great idea.", ko: '그러고 보니 그거 진짜 좋은 생각이네요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '갑자기 좋은 생각이 떠올라 "있잖아요! 공원 근처 카페에 가 봐요"라고 제안할 때 빈칸은?',
                blankEn: "You _____ what? Let's try the bakery near the park.",
                answer: 'know',
                options: ['know', 'think', 'see', 'hear'],
                explanation: '"You know what?"은 새로운 제안이나 흥미로운 사실을 꺼내기 직전에 상대의 주의를 끄는 필수 구어 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-0-4-verbs',
        unit: '0-4',
        title: '회화의 70%를 해결하는 만능 동사 4총사(get · make · take · have)',
        subtitle: '어려운 단어 대신 원어민이 매일 입에 달고 사는 4개 기본 동사의 핵심 이미지 잡기',
        tags: [{ text: '핵심 동사', tone: 'blue' }, { text: '구어 확장', tone: 'sand' }],
        goals: [
          'get(상태 변화·도착·이해)과 make(만들다·결정하다·시간 맞추다)의 실전 감각 익히기',
          'take(시간·교통·책임)와 have(경험·식사·일정)를 어려운 동사 대신 자유롭게 쓰기'
        ],
        legend: [],
        steps: [
          {
            short: 'get · make 마스터',
            badge: 'CORE VERBS',
            badgeTone: 'blue',
            title: '"get"은 얻다가 아니라 "상태가 바뀌어 내 손에 들어오다"입니다',
            body: '<p>한국 학습자는 <code>arrive</code>, <code>understand</code>, <code>become</code>, <code>buy</code>처럼 어려운 동사를 찾다가 말문이 막힙니다. 원어민은 이 모든 상황을 <span class="term">get</span> 하나로 해결합니다(<code>get home</code> 집에 도착, <code>get it</code> 이해, <code>get tired</code> 피곤해짐). <span class="term">make</span> 역시 물건을 만드는 것뿐 아니라 <code>make a decision</code>(결정하다), <code>make it</code>(제시간에 도착하다/해내다)에 폭넓게 쓰입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '원어민의 경제성 원칙',
              text: '"I arrived at the station"보다 "I got to the station", "Can you attend the party?"보다 "Can you make it to the party?"가 훨씬 자연스러운 구어체입니다.'
            },
            changes: [
              { type: 'add', text: 'get: get home(도착), get tired(상태변화), get it(이해), get coffee(사다)' },
              { type: 'add', text: 'make: make it(참석/성공하다), make sense(이해되다), make sure(확실히 하다)' }
            ],
            paper: 'Raymond Murphy (2019), English Grammar in Use (5th ed.) — 고빈도 기본 동사(get/make/take/have)의 연어(Collocation) 조합이 일상 회화의 뼈대를 이룹니다.',
            hud: [
              { label: '상황', value: '퇴근 후 저녁 약속 조율', level: 'good' },
              { label: 'CEFR', value: 'A2', level: 'neutral' },
              { label: '핵심 동사', value: 'get · make', level: 'good' }
            ],
            english: {
              situation: '퇴근 후 친구와 저녁 약속 시간 맞추기',
              level: 'A2',
              lines: [
                { speaker: 'Noah (A)', role: 'A', en: 'Hey! Are you still able to make it to dinner at 7?', ko: '안녕! 7시 저녁 약속에 여전히 올 수 있어요?', keyPhrase: 'make it to ~ (~에 참석/도착하다)' },
                { speaker: 'You (B)', role: 'B', en: "Yeah, I just got off work, so I'll get there around 7:10.", ko: '네, 방금 퇴근해서 7시 10분쯤 도착할 것 같아요.', keyPhrase: 'get off work / get there' },
                { speaker: 'Noah (A)', role: 'A', en: "No worries! It's getting a bit chilly outside, so bring a jacket.", ko: '괜찮아요! 밖이 좀 쌀쌀해지고 있으니 겉옷 챙겨 오세요.', keyPhrase: 'getting a bit chilly' },
                { speaker: 'You (B)', role: 'B', en: "Thanks for the heads-up! I'll make sure to grab one.", ko: '미리 알려줘서 고마워요! 꼭 하나 챙겨 나갈게요.', keyPhrase: 'make sure to ~' }
              ],
              patterns: [
                {
                  pattern: 'make it (to + 장소/시간)',
                  meaning: '제시간에 도착하다 / 참석하다 / 해내다',
                  examples: [
                    { en: "Sorry, I don't think I can make it tonight.", ko: '미안해요, 오늘 밤은 못 갈 것 같아요.' },
                    { en: 'We barely made it to the train on time.', ko: '겨우 제시간에 기차를 탔어요.' }
                  ]
                },
                {
                  pattern: 'get + [형용사/장소] / make sure to [동사]',
                  meaning: '~해지다 / ~에 도착하다 / 반드시 ~하다',
                  examples: [
                    { en: "It's getting dark early these days.", ko: '요즘 해가 빨리 지네요.' },
                    { en: 'Please make sure to lock the door.', ko: '문 꼭 잠그는 거 잊지 마세요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"오늘 7시 모임에 참석할 수 있어요?"를 만능 동사 make로 자연스럽게 표현하면?',
                blankEn: 'Can you _____ it to the dinner at 7?',
                answer: 'make',
                options: ['make', 'do', 'go', 'come'],
                explanation: '"make it to [행사/장소]"는 시간 맞춰 참석하거나 도착할 수 있는지 묻는 가장 흔한 회화 표현입니다.'
              }
            }
          },
          {
            short: 'take · have 마스터',
            badge: 'CORE VERBS',
            badgeTone: 'green',
            title: '"take"는 시간·선택을 잡기, "have"는 경험·일정을 품기',
            body: '<p><span class="term">take</span>는 "소요되다"(<code>It takes 20 minutes</code>), "교통수단을 타다"(<code>take the subway</code>), "휴식/사진을 취하다"(<code>take a break / take a look</code>)에 쓰입니다. <span class="term">have</span>는 소유뿐 아니라 식사(<code>have lunch</code>), 경험(<code>have a great time</code>), 어려움(<code>have trouble ~ing</code>)을 표현하는 만능 동사입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시간 소요 표현 주의: I take (X) → It takes (O)',
              text: '"30분 걸려요"를 "I take 30 minutes"라고 말하기 쉽지만, 원어민은 가주어 It을 써서 "It takes (me) about 30 minutes"라고 말합니다.'
            },
            changes: [
              { type: 'add', text: 'take: It takes ~ minutes, take the subway, take a quick look, take a break' },
              { type: 'add', text: 'have: have a look, have a great time, have trouble ~ing' }
            ],
            paper: '백선엽, 《영어회화 핵심패턴 233》 — 동사 자체를 외우기보다 It takes / have trouble -ing 같은 문장 틀(Frame)로 익히면 즉각 발화가 가능합니다.',
            hud: [
              { label: '상황', value: '출근길과 업무 휴식 대화', level: 'good' },
              { label: 'CEFR', value: 'A2', level: 'neutral' },
              { label: '핵심 동사', value: 'take · have', level: 'good' }
            ],
            english: {
              situation: '동료와 통근 시간과 업무 중 휴식 이야기하기',
              level: 'A2',
              lines: [
                { speaker: 'Grace (A)', role: 'A', en: 'How long does it take you to get to the office?', ko: '사무실까지 오시는 데 얼마나 걸려요?', keyPhrase: 'How long does it take ~?' },
                { speaker: 'You (B)', role: 'B', en: 'It usually takes about 40 minutes if I take the subway.', ko: '지하철을 타면 보통 40분 정도 걸려요.', keyPhrase: 'It takes about ~ / take the subway' },
                { speaker: 'Grace (A)', role: 'A', en: "Not bad! By the way, I'm having a bit of trouble with this spreadsheet.", ko: '괜찮네요! 그나저나 저 이 스프레드시트가 좀 잘 안 풀리네요.', keyPhrase: 'having trouble with ~' },
                { speaker: 'You (B)', role: 'B', en: "Let me take a quick look once I finish my coffee. Let's also take a short break after.", ko: '커피만 마시고 잠깐 봐드릴게요. 끝나고 짧게 쉬기도 해요.', keyPhrase: 'take a quick look / take a break' }
              ],
              patterns: [
                {
                  pattern: 'It takes [시간] to [동사원형]',
                  meaning: '~하는 데 [시간]이 걸립니다',
                  examples: [
                    { en: 'It takes about an hour to get to the airport.', ko: '공항까지 가는 데 한 시간 정도 걸려요.' },
                    { en: 'It only took five minutes to fix.', ko: '고치는 데 딱 5분밖에 안 걸렸어요.' }
                  ]
                },
                {
                  pattern: 'have trouble + [-ing / with 명사]',
                  meaning: '~하는 데 어려움을 겪고 있다',
                  examples: [
                    { en: "I'm having trouble connecting to the Wi-Fi.", ko: '와이파이 연결하는 데 문제가 좀 있어요.' },
                    { en: 'Did you have any trouble finding the place?', ko: '여기 찾는 데 어려움은 없으셨어요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"지하철로 공항까지 50분 정도 걸려요"에서 빈칸에 들어갈 올바른 동사는?',
                blankEn: 'It _____ about 50 minutes to get to the airport by subway.',
                answer: 'takes',
                options: ['takes', 'spends', 'costs', 'uses'],
                explanation: '가주어 It과 함께 시간이 "걸리다"를 말할 때는 반드시 "It takes [시간]"을 사용합니다. spend는 사람이 주어일 때(I spent 50 minutes) 씁니다.'
              }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'eng-m1',
    code: 'Stage 1',
    title: '필수 기본 패턴 뼈대 (CEFR A1 → A2)',
    color: '#d97706',
    lessons: [
      {
        id: 'eng-1-1-requests',
        unit: '1-1',
        title: '부드러운 요청과 허락(Could I get ~ · Would you mind ~ing)',
        subtitle: '명령조를 피하고 어디서나 호감을 얻는 공손한 부탁·허락 표현 마스터하기',
        tags: [{ text: '필수 패턴', tone: 'sand' }, { text: '정중한 요청', tone: 'blue' }],
        goals: [
          'Could you ~ / Could I ~ 로 일상 부탁을 매끄럽게 표현하기',
          'Would you mind ~ing? 질문에 헷갈리지 않고 정확히 대답하기(Not at all!)'
        ],
        legend: [],
        steps: [
          {
            short: '부드러운 부탁 패턴',
            badge: 'PATTERN',
            badgeTone: 'amber',
            title: '"Please + 동사" 대신 "Could you ~?" 하나로 격이 달라집니다',
            body: '<p>한국어로 "~해 주세요"를 직역해 <code>Open the window, please</code>라고 하면 상황에 따라 지시처럼 들릴 수 있습니다. 앞에 <span class="term">Could you ~?</span>(해주실 수 있나요?)나 <span class="term">Could I ~?</span>(제가 ~해도 될까요?)를 붙이면 훨씬 공손하고 친근합니다. 특히 <code>Could you</code>는 발음이 <code>쿠쥬</code>처럼 부드럽게 합쳐집니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '구개음화 발음 팁: Could you → 쿠쥬',
              text: 'd와 y가 만나면 자연스럽게 "ㅈ" 소리가 납니다. Could you [쿠쥬], Would you [우쥬], Did you [디쥬]를 한 덩어리로 발음해 보세요.'
            },
            changes: [
              { type: 'del', text: 'Send me the file, please (지시 느낌)' },
              { type: 'add', text: 'Could you send me the file when you get a chance? (세련된 요청)' }
            ],
            paper: 'Penelope Brown & Stephen Levinson (1987), Politeness Theory — 영어권에서는 간접 의문형(Could/Would)으로 상대의 부담을 줄여주는 것이 핵심 예의 전략입니다.',
            hud: [
              { label: '상황', value: '카페·사무실 일상 부탁', level: 'good' },
              { label: 'CEFR', value: 'A1-A2', level: 'neutral' },
              { label: '핵심 패턴', value: 'Could I / Could you', level: 'good' }
            ],
            english: {
              situation: '카페에서 자리 이동과 충전 콘센트 사용 정중히 부탁하기',
              level: 'A1-A2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Excuse me, could I borrow that extra chair if nobody is using it?', ko: '실례지만, 아무도 안 쓰시는 거면 저 여분 의자 좀 빌려도 될까요?', keyPhrase: 'Could I borrow ~?' },
                { speaker: 'Stranger (A)', role: 'A', en: 'Sure, go right ahead! It is all yours.', ko: '물론이죠, 편하게 가져가세요! 쓰셔도 돼요.' },
                { speaker: 'You (B)', role: 'B', en: 'Thanks so much! Also, could you let me know the Wi-Fi password?', ko: '정말 감사해요! 그리고 혹시 와이파이 비밀번호 좀 알려주실 수 있나요?', keyPhrase: 'Could you let me know ~?' },
                { speaker: 'Stranger (A)', role: 'A', en: "It's printed right on the receipt, or it's 'coffee2026'.", ko: '영수증에 적혀 있는데, 아니면 coffee2026이에요.' }
              ],
              patterns: [
                {
                  pattern: 'Could I [동사원형] ~?',
                  meaning: '제가 ~해도 될까요? / ~ 좀 받을 수 있을까요?',
                  examples: [
                    { en: 'Could I take a quick photo here?', ko: '여기서 사진 한 장 찍어도 될까요?' },
                    { en: 'Could I get the check, please?', ko: '계산서 좀 주시겠어요?' }
                  ]
                },
                {
                  pattern: 'Could you [동사원형] when you get a chance?',
                  meaning: '시간 되실 때 ~해 주실 수 있을까요?',
                  examples: [
                    { en: 'Could you share the link when you get a chance?', ko: '시간 되실 때 링크 좀 공유해 주실래요?' },
                    { en: 'Could you turn down the AC a little bit?', ko: '에어컨을 조금만 줄여 주실 수 있나요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"시간 되실 때 그 문서 좀 보내주실 수 있을까요?"를 부드럽게 완성하면?',
                blankEn: 'Could you _____ me the document when you get a chance?',
                answer: 'send',
                options: ['send', 'sending', 'to send', 'sent'],
                explanation: '조동사 Could 뒤에는 반드시 동사원형(send)이 옵니다.'
              }
            }
          },
          {
            short: 'Would you mind 마스터',
            badge: 'POLITE',
            badgeTone: 'violet',
            title: '"Would you mind ~ing?"에는 "No(Not at all)"가 허락입니다!',
            body: '<p><span class="term">Would you mind ~ing?</span>는 직역하면 "~하는 것을 꺼리시겠어요?"라는 뜻입니다. 상대에게 다소 조심스러운 부탁을 할 때 최고의 정중한 표현이지만, 대답할 때 주의가 필요합니다. <b>"괜찮아요(허락)" = <code>Not at all! / No, go ahead!</code></b>이고, <code>Yes</code>라고 답하면 "네, 꺼려져요(안 돼요)"가 됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '한국인이 가장 많이 틀리는 Yes/No 함정',
              text: '"Would you mind if I open the window?"에 기분 좋게 허락하려다 "Yes!"라고 하면 오해가 생깁니다. 허락할 땐 항상 "Not at all! Go right ahead."를 세트로 기억하세요.'
            },
            changes: [
              { type: 'add', text: '상대에게 부탁: Would you mind + [-ing]?' },
              { type: 'add', text: '내가 해도 될지 허락 구하기: Would you mind if I + [동사]?' }
            ],
            paper: 'Raymond Murphy (2019), English Grammar in Use — mind는 "싫어하다/꺼리다" 의미이므로 긍정 허락 응답은 부정 표현(Not at all / Of course not)을 사용합니다.',
            hud: [
              { label: '상황', value: '기내·열차 좌석 양해 구하기', level: 'good' },
              { label: 'CEFR', value: 'A2', level: 'neutral' },
              { label: '핵심 패턴', value: 'Would you mind ~ing', level: 'good' }
            ],
            english: {
              situation: '비행기나 기차에서 창문·자리 관련 정중하게 양해 구하기',
              level: 'A2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Excuse me, would you mind if I closed the window shade a bit?', ko: '실례지만, 제가 창문 가리개를 조금 내려도 괜찮을까요?', keyPhrase: 'Would you mind if I ~?' },
                { speaker: 'Passenger (A)', role: 'A', en: 'Not at all! Go right ahead. The sun is pretty bright.', ko: '전혀 상관없어요! 편하게 하세요. 햇빛이 꽤 눈부시네요.', keyPhrase: 'Not at all! Go right ahead.' },
                { speaker: 'Passenger (A)', role: 'A', en: 'Actually, would you mind passing me that magazine from the pocket?', ko: '실은, 주머니에 있는 저 잡지 좀 건네주실 수 있을까요?', keyPhrase: 'would you mind + -ing' },
                { speaker: 'You (B)', role: 'B', en: 'Of course not. Here you go!', ko: '물론이죠(꺼리지 않아요). 여기 있습니다!', keyPhrase: 'Of course not / Here you go' }
              ],
              patterns: [
                {
                  pattern: 'Would you mind + [동사-ing]?',
                  meaning: '혹시 ~해 주실 수 있을까요? (~하는 게 꺼려지실까요?)',
                  examples: [
                    { en: 'Would you mind speaking a little slower?', ko: '조금만 천천히 말씀해 주실 수 있을까요?' },
                    { en: 'Would you mind taking a quick photo of us?', ko: '저희 사진 한 장만 찍어주실 수 있을까요?' }
                  ]
                },
                {
                  pattern: 'Would you mind if I + [동사(과거/현재)]?',
                  meaning: '제가 ~해도 괜찮으실까요?',
                  examples: [
                    { en: 'Would you mind if I joined you?', ko: '제가 같이 합석해도 될까요?' },
                    { en: 'Not at all, please have a seat!', ko: '전혀 괜찮아요, 어서 앉으세요!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"저희 사진 한 장만 찍어주실 수 있을까요?"를 Would you mind 패턴으로 완성하면?',
                blankEn: 'Would you mind _____ a photo of us?',
                answer: 'taking',
                options: ['taking', 'to take', 'take', 'took'],
                explanation: 'mind는 동명사(-ing)만을 목적어로 취하므로 "Would you mind taking ~?"이 정확한 형태입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-1-2-intentions',
        unit: '1-2',
        title: '의도·계획·임박 표현(I\'m thinking of ~ · I\'m about to ~ · I\'m supposed to ~)',
        subtitle: '미래를 말할 때 "I will"만 쓰지 않고, 고민 중·직전·예정된 일의 뉘앙스를 정확히 구분하기',
        tags: [{ text: '시제 뉘앙스', tone: 'blue' }, { text: '핵심 패턴', tone: 'sand' }],
        goals: [
          'I\'m thinking of ~ing 로 아직 확정 전인 계획 부드럽게 말하기',
          'I\'m about to ~ (막 ~하려는 참)과 I\'m supposed to ~ (~하기로 되어 있음) 구분하기'
        ],
        legend: [],
        steps: [
          {
            short: '고민 중 vs 막 하려는 참',
            badge: 'INTENTION',
            badgeTone: 'blue',
            title: '미래라고 무조건 "will"을 쓰면 어색합니다 — 뉘앙스별 2가지 틀',
            body: '<p>영어에서 <code>will</code>은 말하면서 <b>즉석에서 결정</b>할 때 주로 씁니다. 이미 머릿속으로 고려 중인 일은 <span class="term">I\'m thinking of ~ing</span>(~할까 생각 중이야), 지금 당장 1분 뒤에 실행하려는 일은 <span class="term">I\'m about to ~</span>(막 ~하려던 참이야)를 쓰면 원어민 감각이 그대로 살아납니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'will vs be going to vs be about to 한눈에 구분',
              text: '즉석 결정("내가 문 열게" = I\'ll get it) / 이미 잡힌 계획(I\'m going to) / 바로 직전("막 나가려던 참" = I\'m about to leave)!'
            },
            changes: [
              { type: 'add', text: '고려·계획 중: I\'m thinking of + [-ing]' },
              { type: 'add', text: '막 ~하려던 참: I\'m (just) about to + [동사원형]' }
            ],
            paper: 'Michael Swan (2016), Practical English Usage — 미래 표현의 선택은 시점이 아니라 화자의 의도·결정 시점·임박도에 따라 달라집니다.',
            hud: [
              { label: '상황', value: '퇴근 직전 동료와 대화', level: 'good' },
              { label: 'CEFR', value: 'A2', level: 'neutral' },
              { label: '핵심 패턴', value: 'thinking of / about to', level: 'good' }
            ],
            english: {
              situation: '퇴근하려던 참에 동료와 주말 계획 이야기하기',
              level: 'A2',
              lines: [
                { speaker: 'Chloe (A)', role: 'A', en: 'Hey, are you heading out? Any fun plans for the weekend?', ko: '어, 이제 나가세요? 주말에 재밌는 계획 있어요?' },
                { speaker: 'You (B)', role: 'B', en: "Yeah, I'm just about to leave. I'm thinking of going hiking on Sunday.", ko: '네, 막 나가려던 참이에요. 일요일에 등산 갈까 생각 중이에요.', keyPhrase: "just about to / thinking of ~ing" },
                { speaker: 'Chloe (A)', role: 'A', en: "Oh, that sounds refreshing! Where are you thinking of going?", ko: '오, 상쾌하겠네요! 어디로 가실 생각이에요?' },
                { speaker: 'You (B)', role: 'B', en: "Probably Bukhansan, if the weather holds up. I'm also about to grab dinner now—want to join?", ko: '날씨만 괜찮으면 아마 북한산이요. 지금 막 저녁 먹으러 가려는데 같이 가실래요?', keyPhrase: 'if the weather holds up' }
              ],
              patterns: [
                {
                  pattern: "I'm thinking of + [동사-ing]",
                  meaning: '~할까 생각 중이에요 / 고려하고 있어요',
                  examples: [
                    { en: "I'm thinking of signing up for a swimming class.", ko: '수영 강습을 등록할까 생각 중이에요.' },
                    { en: "We're thinking of upgrading our laptop soon.", ko: '조만간 노트북을 업그레이드할까 고민 중이에요.' }
                  ]
                },
                {
                  pattern: "I'm (just) about to + [동사원형]",
                  meaning: '막 ~하려던 참이에요',
                  examples: [
                    { en: "Sorry, I'm about to jump into a meeting.", ko: '죄송해요, 지금 막 회의 들어가려던 참이에요.' },
                    { en: "I was just about to text you!", ko: '안 그래도 막 문자하려던 참이었어요!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"안 그래도 막 전화하려던 참이었어요!"를 자연스럽게 완성하면?',
                blankEn: 'I was just _____ to call you!',
                answer: 'about',
                options: ['about', 'around', 'nearly', 'ready'],
                explanation: '"be just about to + 동사원형"은 어떤 행동을 하기 직전("막 ~하려던 참")을 나타내는 필수 표현입니다.'
              }
            }
          },
          {
            short: 'be supposed to 완전 정복',
            badge: 'ESSENTIAL',
            badgeTone: 'amber',
            title: '약속·규칙·기대치를 한 방에 말하는 "be supposed to"',
            body: '<p><span class="term">be supposed to</span>는 한국인이 가장 활용하기 좋은 만능 패턴 중 하나입니다. 1) 예정된 약속(<code>I\'m supposed to meet him at 6</code> 6시에 만나기로 되어 있어), 2) 규칙/의무(<code>We\'re not supposed to park here</code> 여기 주차하면 안 돼), 3) 소문/평판(<code>It\'s supposed to be really good</code> 거기 엄청 맛있대)까지 3가지 뉘앙스를 모두 커버합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '발음 팁: supposed to → 서포스투',
              text: 'supposed의 d와 to의 t가 겹치므로 d는 거의 들리지 않고 "아임 서포스투(I\'m supposed to)"처럼 한 번에 부드럽게 발음합니다.'
            },
            changes: [
              { type: 'add', text: '예정·약속: I\'m supposed to ~ (~하기로 되어 있어)' },
              { type: 'add', text: '예상·평판: It\'s supposed to rain / be great (~할 거래 / 좋대)' }
            ],
            paper: '백선엽, 《영어회화 핵심패턴 233》 — be supposed to는 must보다 부드럽게 규칙이나 일정을 전달할 때 원어민이 최우선으로 선택하는 패턴입니다.',
            hud: [
              { label: '상황', value: '날씨와 저녁 약속 대화', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'be supposed to', level: 'good' }
            ],
            english: {
              situation: '비 예보를 보며 저녁 약속 장소 이야기를 나누기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Ben (A)', role: 'A', en: "Did you bring an umbrella? It's supposed to rain tonight.", ko: '우산 챙겼어요? 오늘 밤에 비 온대요.', keyPhrase: "It's supposed to rain" },
                { speaker: 'You (B)', role: 'B', en: "Oh no, I didn't! And I'm supposed to meet my friend downtown at 7.", ko: '아이고, 안 챙겼어요! 게다가 7시에 시내에서 친구 만나기로 되어 있는데.', keyPhrase: "I'm supposed to meet ~" },
                { speaker: 'Ben (A)', role: 'A', en: 'Take my spare one. Where are you guys going?', ko: '제 여분 우산 가져가세요. 두 분 어디 가시는데요?' },
                { speaker: 'You (B)', role: 'B', en: "A new ramen spot near the station. It's supposed to be amazing.", ko: '역 근처에 새로 생긴 라멘집이요. 엄청 맛있다고 하더라고요.', keyPhrase: "It's supposed to be amazing" }
              ],
              patterns: [
                {
                  pattern: "I'm supposed to + [동사원형]",
                  meaning: '저는 ~하기로 되어 있어요 (약속·일정·의무)',
                  examples: [
                    { en: "I'm supposed to submit the report by Friday.", ko: '금요일까지 보고서를 제출하기로 되어 있어요.' },
                    { en: "You're not supposed to bring food inside.", ko: '안으로 음식 반입하시면 안 되게 되어 있어요.' }
                  ]
                },
                {
                  pattern: "It's supposed to + [be / 동사원형]",
                  meaning: '~라고 하던데요 / ~할 예정이래요',
                  examples: [
                    { en: "It's supposed to be sunny all weekend.", ko: '주말 내내 맑을 거래요.' },
                    { en: "That new movie is supposed to be really funny.", ko: '그 새 영화 엄청 재밌대요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"오늘 오후에 비가 올 예정이래요"를 자연스럽게 표현할 때 빈칸은?',
                blankEn: "It's _____ to rain this afternoon.",
                answer: 'supposed',
                options: ['supposed', 'expectedly', 'planning', 'thinking'],
                explanation: '일기예보나 소문·예정을 말할 때는 "It\'s supposed to + 동사원형"이 가장 자연스럽습니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-1-3-experience',
        unit: '1-3',
        title: '경험·진행·과거 습관(I\'ve been ~ing · I used to ~ · I\'ve never ~)',
        subtitle: '현재완료와 과거 습관을 문법 공식이 아닌 "시간의 연결선" 감각으로 입에 붙이기',
        tags: [{ text: '현재완료 감각', tone: 'violet' }, { text: '스토리텔링', tone: 'mint' }],
        goals: [
          'I\'ve been ~ing 로 "예전부터 지금까지 계속 ~해 오고 있다" 자연스럽게 말하기',
          'I used to ~ (예전엔 그랬는데 지금은 아님)와 I\'ve never ~ (한 번도 안 해봄) 활용하기'
        ],
        legend: [],
        steps: [
          {
            short: 'I\'ve been ~ing 감각',
            badge: 'TENSE',
            badgeTone: 'violet',
            title: '"요즘 계속 ~하고 있어요"는 단순 현재가 아니라 "I\'ve been ~ing"',
            body: '<p>한국어로 "요즘 영어 공부하고 있어요"를 <code>I study English these days</code>라고만 하면 습관처럼 들립니다. 며칠·몇 달 전부터 <b>지금까지 꾸준히 이어온 노력</b>을 말할 때는 <span class="term">I\'ve been ~ing</span>(발음: <code>아입 빈</code>)을 쓰세요. 원어민이 근황 토크에서 가장 많이 쓰는 시제입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '축약 발음 필수: I have been → 아입 빈',
              text: '회화에서는 "I have been"을 또박또박 읽지 않고 "I\'ve been [아입 빈]"으로 빠르게 붙여 말해야 리듬이 삽니다.'
            },
            changes: [
              { type: 'mod', text: 'I learn English for 6 months (X) → I\'ve been learning English for 6 months (O)' },
              { type: 'add', text: '근황 질문: What have you been up to? (요즘 뭐 하고 지냈어요?)' }
            ],
            paper: 'Raymond Murphy (2019), English Grammar in Use — 현재완료진행형(have been -ing)은 과거에 시작해 현재까지 이어지는 활동이나 방금 끝난 활동을 표현합니다.',
            hud: [
              { label: '상황', value: '오랜만에 만난 지인과 근황', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 패턴', value: "I've been ~ing", level: 'good' }
            ],
            english: {
              situation: '오랜만에 만난 친구와 요즘 빠져 있는 일 이야기하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Hannah (A)', role: 'A', en: "Long time no see! What have you been up to lately?", ko: '오랜만이에요! 요즘 어떻게 지냈어요?', keyPhrase: 'What have you been up to?' },
                { speaker: 'You (B)', role: 'B', en: "I've been keeping pretty busy at work, and I've been practicing English every morning.", ko: '회사 일로 꽤 바쁘게 지냈고, 매일 아침 영어 회화 연습을 계속하고 있어요.', keyPhrase: "I've been ~ing" },
                { speaker: 'Hannah (A)', role: 'A', en: "That's awesome! How long have you been doing that?", ko: '대단하네요! 그거 하신 지 얼마나 되셨어요?' },
                { speaker: 'You (B)', role: 'B', en: "For about three months now. I've already noticed a big difference.", ko: '지금 한 세 달 정도 됐어요. 벌써 큰 차이를 느끼고 있어요.', keyPhrase: 'For about [기간] now' }
              ],
              patterns: [
                {
                  pattern: "I've been + [동사-ing] + (for 기간 / lately)",
                  meaning: '(얼마 동안/요즘) 계속 ~해 오고 있어요',
                  examples: [
                    { en: "I've been meaning to call you all week.", ko: '일주일 내내 전화하려고 마음먹고 있었어요.' },
                    { en: "I've been working out three times a week lately.", ko: '요즘 일주일에 세 번씩 운동하고 있어요.' }
                  ]
                },
                {
                  pattern: 'What have you been up to?',
                  meaning: '요즘 뭐 하고 지냈어요? (친근한 근황 질문)',
                  examples: [
                    { en: 'Hey! What have you been up to since last summer?', ko: '안녕! 지난여름 이후로 어떻게 지냈어요?' },
                    { en: "Not much, just been working on a side project.", ko: '별일 없어요, 그냥 사이드 프로젝트 좀 하고 있었어요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"지난 6개월 동안 매일 영어를 연습해 오고 있어요"를 올바른 시제로 완성하면?',
                blankEn: "I've _____ practicing English every day for six months.",
                answer: 'been',
                options: ['been', 'being', 'be', 'was'],
                explanation: '과거부터 지금까지 계속 이어지는 행동은 현재완료진행형 "have/has + been + -ing"로 표현합니다.'
              }
            }
          },
          {
            short: '과거 습관 & 첫 경험',
            badge: 'STORY',
            badgeTone: 'green',
            title: '"예전엔 그랬는데 지금은 안 그래" = I used to ~',
            body: '<p><span class="term">I used to ~</span>는 과거에는 반복적으로 했지만 <b>지금은 더 이상 하지 않는 습관이나 상태</b>를 한 번에 보여 줍니다. 반대로 지금까지 한 번도 해본 적 없는 일은 <span class="term">I\'ve never ~</span>로 말합니다. <code>used to</code>는 발음이 <code>유즈드 투</code>가 아니라 <code>유스투(used to)</code>로 매끄럽게 합쳐집니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'used to vs be used to 헷갈리지 마세요',
              text: '"I used to live in Seoul"(예전에 살았다)는 뒤에 동사원형, "I\'m used to spicy food"(매운 음식에 익숙하다)는 앞에 be동사 + 뒤에 명사/-ing가 옵니다!'
            },
            changes: [
              { type: 'add', text: '과거 습관(현재는 X): I used to + [동사원형]' },
              { type: 'add', text: '경험 없음: I\'ve never + [과거분사(p.p.)]' }
            ],
            paper: 'Merrill Swain (1985), Output Hypothesis — 과거와 현재를 대비해 자기 이야기를 직접 구성해 발화할 때 시제 형태(used to vs have never)가 정확히 내면화됩니다.',
            hud: [
              { label: '상황', value: '취향과 여행 경험 공유', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 패턴', value: "used to / I've never", level: 'good' }
            ],
            english: {
              situation: '친구와 예전 커피 취향과 가본 적 없는 여행지 이야기하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Daniel (A)', role: 'A', en: "You drink black coffee now? I thought you didn't like it.", ko: '이제 블랙커피 드세요? 안 좋아하시는 줄 알았는데.' },
                { speaker: 'You (B)', role: 'B', en: 'I used to drink only sweet lattes, but my taste changed last year.', ko: '예전에는 단 라떼만 마셨는데, 작년에 입맛이 바뀌었어요.', keyPhrase: 'I used to + 동사원형' },
                { speaker: 'Daniel (A)', role: 'A', en: 'Same here! Have you ever tried Vietnamese egg coffee?', ko: '저도 그래요! 베트남 에그 커피 드셔보신 적 있어요?' },
                { speaker: 'You (B)', role: 'B', en: "No, I've never tried it, though I'd love to someday.", ko: '아니요, 한 번도 안 마셔봤는데 언젠가 꼭 마셔보고 싶어요.', keyPhrase: "I've never tried it" }
              ],
              patterns: [
                {
                  pattern: 'I used to + [동사원형], but now ~',
                  meaning: '예전에는 ~하곤 했는데, 지금은 ~',
                  examples: [
                    { en: 'I used to stay up late, but now I sleep by 11.', ko: '예전엔 늦게까지 깨어 있었는데 이제 11시 전에 자요.' },
                    { en: 'There used to be a bookstore right here.', ko: '예전에 바로 여기에 서점이 하나 있었어요.' }
                  ]
                },
                {
                  pattern: "I've never + [p.p.], though I'd love to.",
                  meaning: '한 번도 ~해 본 적 없지만, 꼭 해 보고 싶어요.',
                  examples: [
                    { en: "I've never been to Europe, though I'd love to go.", ko: '유럽에 한 번도 가본 적 없지만 꼭 가보고 싶어요.' },
                    { en: "I've never heard of that app before.", ko: '그 앱은 한 번도 들어본 적이 없어요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"예전에는 매일 밤 야식을 먹곤 했는데, 이제는 안 먹어요"에서 빈칸은?',
                blankEn: 'I _____ to eat late-night snacks every day, but not anymore.',
                answer: 'used',
                options: ['used', 'use', 'was used', 'had used'],
                explanation: '과거의 반복적 습관(현재는 중단)을 말할 때는 "used to + 동사원형"을 씁니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-1-4-feelings',
        unit: '1-4',
        title: '감정·컨디션·이유 자연스럽게 설명하기(I\'m really into ~ · The thing is ~)',
        subtitle: '"I like"와 "Because"만 반복하지 않고, 호감·피로감·속마음을 입체적으로 표현하기',
        tags: [{ text: '감정 표현', tone: 'sand' }, { text: '자연스러운 이유', tone: 'violet' }],
        goals: [
          'I\'m really into ~ / I\'m not a huge fan of ~ 로 취향의 온도 조절하기',
          'The thing is ~ 로 사정이나 진짜 이유를 자연스럽게 풀어내기'
        ],
        legend: [],
        steps: [
          {
            short: '취향과 컨디션 표현',
            badge: 'FEELINGS',
            badgeTone: 'amber',
            title: '"I like"보다 생생한 "I\'m really into ~"와 "not a huge fan of"',
            body: '<p>좋아한다고 말할 때 매번 <code>I like</code>만 쓰면 단조롭습니다. 푹 빠져 있을 때는 <span class="term">I\'m really into ~</span>, 반대로 별로 안 좋아할 때는 직설적인 <code>I hate</code> 대신 <span class="term">I\'m not a huge fan of ~</span>라고 말하면 훨씬 세련되고 배려 있는 인상을 줍니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '컨디션 말하기 업그레이드',
              text: '단순히 "I\'m tired" 대신 "I\'m a bit worn out"(좀 녹초가 됐어)이나 "I\'m feeling much better today"(오늘은 훨씬 나아졌어)처럼 구체적으로 말해 보세요.'
            },
            changes: [
              { type: 'mod', text: 'I like running very much → I\'m really into running these days' },
              { type: 'mod', text: 'I hate crowded places → I\'m not a huge fan of crowded places' }
            ],
            paper: 'Stephen D. Krashen (1982), Affective Filter Hypothesis — 자신의 취향과 감정을 직접 표현하는 주제(Personal relevance)는 불안감을 낮추고 기억 정착률을 높입니다.',
            hud: [
              { label: '상황', value: '취미와 컨디션 나누기', level: 'good' },
              { label: 'CEFR', value: 'A2', level: 'neutral' },
              { label: '핵심 패턴', value: 'really into / not a fan of', level: 'good' }
            ],
            english: {
              situation: '주말 활동을 고르며 취향과 컨디션 솔직하게 나누기',
              level: 'A2',
              lines: [
                { speaker: 'Olivia (A)', role: 'A', en: 'How are you feeling today? You looked a bit tired yesterday.', ko: '오늘 컨디션 좀 어때요? 어제 좀 피곤해 보이던데요.' },
                { speaker: 'You (B)', role: 'B', en: "Much better, thanks! I was just worn out from a long week.", ko: '훨씬 나아졌어요, 고마워요! 긴 한 주 때문에 좀 녹초가 됐었거든요.', keyPhrase: 'worn out (녹초가 된)' },
                { speaker: 'Olivia (A)', role: 'A', en: 'Glad to hear that. Do you want to check out the music festival tonight?', ko: '다행이네요. 오늘 밤 음악 페스티벌 한번 가보실래요?' },
                { speaker: 'You (B)', role: 'B', en: "I'm really into live music, though I'm not a huge fan of super crowded places.", ko: '라이브 음악은 정말 좋아하는데, 사람이 너무 붐비는 곳은 별로 선호하지 않아요.', keyPhrase: "really into / not a huge fan of" }
              ],
              patterns: [
                {
                  pattern: "I'm really into [명사 / -ing]",
                  meaning: '요즘 ~에 푹 빠져 있어요 / 정말 좋아해요',
                  examples: [
                    { en: "I'm really into pour-over coffee lately.", ko: '요즘 핸드드립 커피에 푹 빠져 있어요.' },
                    { en: "He's really into sci-fi podcasts.", ko: '그는 SF 팟캐스트를 정말 좋아해요.' }
                  ]
                },
                {
                  pattern: "I'm not a huge fan of [명사 / -ing]",
                  meaning: '~는 그다지 좋아하지 않아요 (부드러운 비선호)',
                  examples: [
                    { en: "I'm not a huge fan of horror movies.", ko: '저는 공포 영화는 별로 안 좋아해요.' },
                    { en: "I'm not a big fan of waking up early.", ko: '일찍 일어나는 건 별로 안 좋아해요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"저는 매운 음식을 별로 안 좋아해요"를 부드럽고 자연스럽게 표현하면?',
                blankEn: "I'm not a huge _____ of spicy food.",
                answer: 'fan',
                options: ['fan', 'lover', 'friend', 'user'],
                explanation: '"not a big/huge fan of ~"는 "hate"보다 훨씬 부드럽고 교양 있게 비선호를 표현하는 대표 구어체입니다.'
              }
            }
          },
          {
            short: '속사정 설명: The thing is',
            badge: 'EXPLAIN',
            badgeTone: 'blue',
            title: '"사실 문제는 말이죠…" 이유를 자연스럽게 꺼내는 "The thing is ~"',
            body: '<p>상대에게 어떤 사정이나 제약을 설명해야 할 때 다짜고짜 <code>Because...</code>로 시작하면 문법적으로도 어색하고 변명처럼 들립니다. 먼저 <span class="term">The thing is, ~</span>(사실은 말이에요, 문제는 ~)를 깔아 주면 상대가 귀를 기울이며 내 사정을 이해할 준비를 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '구어체 이유 연결 3단계',
              text: '1) 감정/공감 표현("I\'d love to,") → 2) 쿠션("but the thing is,") → 3) 구체적 사정("I have an early flight tomorrow.") 순서로 말하면 거절도 부드럽습니다.'
            },
            changes: [
              { type: 'add', text: '사정·핵심 이유 꺼내기: The thing is, [완전한 문장]' },
              { type: 'add', text: '결과·그래서 연결하기: So that\'s why ~ (그래서 ~한 거예요)' }
            ],
            paper: 'Michael McCarthy & Ronald Carter (2006), Cambridge Grammar of English — "The thing is..."는 구어에서 핵심 쟁점이나 제약을 강조해 청자의 주의를 모으는 초빈도 프레임입니다.',
            hud: [
              { label: '상황', value: '저녁 초대 사정 설명하기', level: 'good' },
              { label: 'CEFR', value: 'A2-B1', level: 'neutral' },
              { label: '핵심 패턴', value: 'The thing is ~', level: 'good' }
            ],
            english: {
              situation: '친구 모임에 늦게 합류하거나 일찍 가야 하는 사정 자연스럽게 말하기',
              level: 'A2-B1',
              lines: [
                { speaker: 'Kevin (A)', role: 'A', en: 'Hey, are you staying for the second round with us?', ko: '어이, 우리랑 2차까지 같이 있을 거죠?' },
                { speaker: 'You (B)', role: 'B', en: "I'd really love to, but the thing is, I have an early flight tomorrow morning.", ko: '정말 그러고 싶은데, 사실 내일 아침 일찍 비행기가 있어요.', keyPhrase: 'the thing is, ~' },
                { speaker: 'Kevin (A)', role: 'A', en: 'Oh, got it! You definitely need to get some rest then.', ko: '아, 알겠어요! 그럼 무조건 좀 쉬어야겠네요.' },
                { speaker: 'You (B)', role: 'B', en: "Yeah, that's why I'm sticking to sparkling water tonight. Next time is on me!", ko: '네, 그래서 오늘 밤은 탄산수만 마시고 있어요. 다음엔 제가 살게요!', keyPhrase: "that's why ~ / on me" }
              ],
              patterns: [
                {
                  pattern: 'The thing is, [문장]',
                  meaning: '사실은 말이에요 / 문제는 ~예요',
                  examples: [
                    { en: "The thing is, I haven't finished packing yet.", ko: '사실 아직 짐을 다 못 쌌어요.' },
                    { en: "The thing is, we're running a bit behind schedule.", ko: '문제는 저희 일정이 조금 밀리고 있다는 거예요.' }
                  ]
                },
                {
                  pattern: "That's why [문장]",
                  meaning: '그래서 ~한 거예요 / 그게 바로 ~한 이유예요',
                  examples: [
                    { en: "That's why I brought an extra sweater.", ko: '그래서 여분 스웨터를 챙겨 온 거예요.' },
                    { en: "That's why everyone recommends this café.", ko: '그래서 다들 이 카페를 추천하는구나.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"정말 가고 싶은데, 사실 내일 아침 일찍 회의가 있어요"에서 빈칸에 알맞은 단어는?',
                blankEn: "I'd love to go, but the _____ is, I have an early meeting tomorrow.",
                answer: 'thing',
                options: ['thing', 'point', 'story', 'reason'],
                explanation: '"The thing is, ~"는 사정이나 핵심 문제점을 부드럽게 꺼낼 때 쓰는 원어민 최빈도 표현입니다.'
              }
            }
          }
        ]
      }
    ]
  }
];
