import type { CourseModule } from '@diagram-hub/shared';

export const englishStage4_5: CourseModule[] = [
  {
    id: 'eng-m4',
    code: 'Stage 4',
    title: '글로벌 직장 & IT/개발 실무 회의 (CEFR B1 → B2)',
    color: '#2563eb',
    lessons: [
      {
        id: 'eng-4-1-standup',
        unit: '4-1',
        title: '데일리 스탠드업 30초 보고(wrapped up · working on · blocked by)',
        subtitle: '어제 완료한 일, 오늘 집중할 일, 막힌 블로커를 30초 안에 명쾌하게 보고하는 실무 영어',
        tags: [{ text: 'IT 비즈니스', tone: 'blue' }, { text: '스탠드업', tone: 'violet' }],
        goals: [
          'wrapped up / working on / blocked by 3단 프레임으로 군더더기 없이 보고하기',
          '막힌 이슈를 혼자 끌지 않고 팀원에게 짧은 싱크(quick call) 요청하기'
        ],
        legend: [],
        steps: [
          {
            short: '30초 스탠드업 프레임',
            badge: 'STANDUP',
            badgeTone: 'blue',
            title: '어제 완료(wrapped up) → 오늘 예정(working on) → 블로커(blocked by)',
            body: '<p>글로벌 개발·프로덕트 팀 스탠드업에서는 장황한 배경 설명보다 <b>3문장 구조</b>가 생명입니다. 끝낸 일은 <code>finished</code>보다 깔끔한 <span class="term">wrapped up</span>, 진행 중인 일은 <span class="term">working on</span>, 막혀 있는 지점은 <span class="term">blocked by</span>를 쓰면 시니어처럼 명확하게 들립니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '스탠드업 황금 규칙: 문제 해결은 회의 끝난 뒤 따로!',
              text: '스탠드업 중에 길게 디버깅하지 말고 "Let\'s take this offline" 또는 "Let\'s hop on a quick 5-minute call right after this"로 넘기는 것이 글로벌 팀 매너입니다.'
            },
            changes: [
              { type: 'add', text: '3단 보고 틀: Yesterday I wrapped up ~ / Today I\'m working on ~ / I\'m blocked by ~' },
              { type: 'add', text: '후속 싱크 제안: Let\'s hop on a quick call right after standup.' }
            ],
            paper: 'Merrill Swain (1985), Output Hypothesis — 시간 제약(30초) 아래 정형화된 스탠드업 틀로 매일 발화하면 실무 어휘의 자동화(Automatization)가 가장 빠르게 일어납니다.',
            hud: [
              { label: '상황', value: '글로벌 개발팀 데일리 미팅', level: 'good' },
              { label: 'CEFR', value: 'B1-B2', level: 'neutral' },
              { label: '핵심 동사', value: 'wrap up / blocked by', level: 'good' }
            ],
            english: {
              situation: '글로벌 엔지니어링 팀 데일리 스탠드업 30초 업데이트',
              level: 'B1-B2',
              lines: [
                { speaker: 'Tech Lead (A)', role: 'A', en: 'Morning everyone! Minho, could you give us a quick update on the sync API?', ko: '여러분 좋은 아침이에요! 민호 님, 동기화 API 진행 상황 간단히 공유해 주실래요?' },
                { speaker: 'You (B)', role: 'B', en: 'Sure. Yesterday I wrapped up the login endpoint and got all the unit tests passing.', ko: '네. 어제는 로그인 엔드포인트를 마무리했고 단위 테스트도 모두 통과시켰습니다.', keyPhrase: 'wrapped up / got ~ passing' },
                { speaker: 'You (B)', role: 'B', en: "Today I'm working on bookmark sync, though I'm slightly blocked by a staging CORS config issue.", ko: '오늘은 북마크 동기화를 작업 중인데, 스테이징 환경 CORS 설정 이슈 때문에 살짝 막혀 있어요.', keyPhrase: 'working on / blocked by' },
                { speaker: 'Tech Lead (A)', role: 'A', en: "Got it, thanks for flagging that. Let's hop on a quick 5-minute call right after standup.", ko: '알겠어요, 미리 알려줘서 고마워요. 스탠드업 끝나자마자 5분만 짧게 통화해서 같이 봐요.', keyPhrase: 'flagging that / hop on a quick call' }
              ],
              patterns: [
                {
                  pattern: "Yesterday I wrapped up ~ / Today I'm working on ~",
                  meaning: '어제는 ~을 마무리했고, 오늘은 ~을 작업 중입니다',
                  examples: [
                    { en: 'Yesterday I wrapped up the migration script and opened a PR.', ko: '어제 마이그레이션 스크립트를 마무리하고 PR을 올렸습니다.' },
                    { en: "Today I'm focusing on cleaning up the error handling.", ko: '오늘은 에러 처리 정리에 집중하고 있습니다.' }
                  ]
                },
                {
                  pattern: "I'm currently blocked by [이슈]. / No blockers on my end.",
                  meaning: '현재 [이슈] 때문에 막혀 있습니다. / 제 쪽 블로커는 없습니다.',
                  examples: [
                    { en: "I'm blocked by missing staging credentials right now.", ko: '지금 스테이징 인증 정보가 없어서 막혀 있어요.' },
                    { en: 'Everything is on track—no blockers on my end!', ko: '모두 순조롭습니다—제 쪽 블로커는 없어요!' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"어제 인증 기능 구현을 마무리했어요"에서 "마무리하다"에 가장 자연스러운 구동사는?',
                blankEn: 'Yesterday I _____ the authentication feature.',
                answer: 'wrapped up',
                options: ['wrapped up', 'closed off', 'ended down', 'put away'],
                explanation: '"wrap up"은 태스크·회의·기능 구현을 깔끔하게 완료했을 때 실무에서 가장 자주 쓰는 표현입니다.'
              }
            }
          },
          {
            short: '일정 지연·우선순위 공유',
            badge: 'UPDATE',
            badgeTone: 'amber',
            title: '작업이 예상보다 길어질 때 신뢰를 잃지 않는 "사전 공유(Heads-up)" 화법',
            body: '<p>마감 당일에 갑자기 "못 끝냈어요"라고 말하면 신뢰가 깨집니다. 조금이라도 일정이 밀릴 기미가 보이면 <span class="term">Just a quick heads-up</span>(미리 공유드리면요), <span class="term">It\'s taking a bit longer than expected</span>(예상보다 조금 더 걸리고 있어요), <span class="term">Should be ready by EOD</span>(오늘 퇴근 전까지는 될 것 같아요)로 선제적으로 알리세요.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '실무 약어 필수 체크: EOD · ETA · FYI',
              text: 'EOD = End of Day(오늘 업무 마감 전), ETA = Estimated Time of Arrival(예상 완료 시각), FYI = For Your Information(참고용 공유).'
            },
            changes: [
              { type: 'add', text: '사전 알림: Just a quick heads-up, this is taking slightly longer than expected.' },
              { type: 'add', text: '완료 예상 공유: My ETA is around 4 PM / by EOD tomorrow.' }
            ],
            paper: 'CEFR B2 — 업무 진행 상태와 지연 원인을 객관적으로 설명하고 수정된 기한(ETA)을 명확히 합의하는 능력이 글로벌 실무 소통의 핵심입니다.',
            hud: [
              { label: '상황', value: '예상 지연 사전 공유', level: 'warn' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 표현', value: 'heads-up / by EOD', level: 'good' }
            ],
            english: {
              situation: '예상보다 복잡한 엣지 케이스를 발견해 PM에게 일정 조정을 미리 알리기',
              level: 'B2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Hey Sarah, just a quick heads-up on the export feature—it is taking a bit longer than expected.', ko: '안녕하세요 사라, 내보내기 기능 관련해서 미리 공유드리는데 예상보다 시간이 좀 더 걸리고 있어요.', keyPhrase: 'quick heads-up / longer than expected' },
                { speaker: 'PM (A)', role: 'A', en: 'Thanks for letting me know early! What came up?', ko: '일찍 알려줘서 고마워요! 어떤 이슈가 생겼나요?' },
                { speaker: 'You (B)', role: 'B', en: 'I ran into an edge case with large CSV files timing out. I have a fix in mind, so it should be ready for QA by EOD tomorrow.', ko: '대용량 CSV 파일이 타임아웃되는 엣지 케이스를 만났어요. 해결 방안은 잡아뒀고, 내일 퇴근 전까지는 QA 가능할 겁니다.', keyPhrase: 'ran into / by EOD tomorrow' },
                { speaker: 'PM (A)', role: 'A', en: 'That still works with our release window. Let me know if you need to deprioritize anything else.', ko: '그 정도면 배포 일정 안에는 여전히 괜찮아요. 다른 작업 우선순위 내려야 하면 말씀해 주세요.' }
              ],
              patterns: [
                {
                  pattern: 'Just a quick heads-up, [상황 공유].',
                  meaning: '미리 간단히 공유드리면, [상황]입니다.',
                  examples: [
                    { en: 'Just a quick heads-up, the staging server will restart at 3 PM.', ko: '미리 안내드리면, 오후 3시에 스테이징 서버가 재시작됩니다.' },
                    { en: 'Just a heads-up, I will be out of office this Friday.', ko: '미리 공유드리면, 이번 주 금요일은 연차입니다.' }
                  ]
                },
                {
                  pattern: 'I ran into [예상치 못한 문제]. It should be ready by [시점].',
                  meaning: '[문제]를 맞닥뜨렸습니다. [시점]까지는 준비될 예정입니다.',
                  examples: [
                    { en: 'We ran into a minor dependency conflict during the build.', ko: '빌드 중에 사소한 의존성 충돌이 발생했어요.' },
                    { en: 'The updated draft should be ready by EOD.', ko: '수정 초안은 오늘 업무 종료 전까지 준비될 겁니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"대용량 파일 처리에서 예상치 못한 버그를 만났어요"에서 "예기치 않게 부딪히다"에 알맞은 구동사는?',
                blankEn: 'I _____ into an unexpected bug with large files.',
                answer: 'ran',
                options: ['ran', 'fell', 'hit', 'came'],
                explanation: '"run into [문제/버그/이슈]"는 작업 도중 예상치 못한 장애물을 만났을 때 쓰는 실무 최빈도 구동사입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-4-2-schedule',
        unit: '4-2',
        title: '미팅 일정 조율 · 겹치는 일정 거절(have a conflict)과 대안 제시',
        subtitle: '시간이 안 될 때 무례하지 않게 거절하고 타임존까지 깔끔하게 맞춰 한 번에 확정하는 화법',
        tags: [{ text: '일정 조율', tone: 'sand' }, { text: '비즈니스', tone: 'blue' }],
        goals: [
          'have a conflict / tied up 으로 겹치는 일정을 프로페셔널하게 알리기',
          'Would [시간] work on your end? / push it back 으로 원샷 일정 확정하기'
        ],
        legend: [],
        steps: [
          {
            short: '일정 충돌 & 대안 제안',
            badge: 'SCHEDULE',
            badgeTone: 'amber',
            title: '거절 직후 "대신 이 시간은 어때요?"를 붙이는 것이 프로의 매너입니다',
            body: '<p><code>I am busy at 2 PM</code>은 다소 무뚝뚝합니다. 비즈니스에서는 <span class="term">I actually have a conflict at 2 PM</span>(2시에 겹치는 일정이 있어요) 또는 <span class="term">I\'m tied up until 3</span>(3시까지 묶여 있어요)라고 말한 뒤, 곧바로 <span class="term">Would 4 PM work for you instead?</span>로 대안을 제시해 왕복 이메일·메시지를 줄이세요.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '시간 앞당기기 vs 미루기 표현',
              text: '미팅을 뒤로 미루다 = push it back / move it back, 앞으로 당기다 = move it up / pull it forward!'
            },
            changes: [
              { type: 'mod', text: 'I am busy at 2 PM → I have a conflict at 2 PM / I\'m tied up then' },
              { type: 'add', text: '대안 제시: Would Thursday at 4 PM work on your end?' }
            ],
            paper: 'Janet Holmes & Maria Stubbe (2015), Power and Politeness in the Workplace — 비즈니스 거절은 대안 제시(Solution-oriented phrasing)와 결합될 때 협업 신뢰도가 유지됩니다.',
            hud: [
              { label: '상황', value: '파트너 미팅 일정 재조율', level: 'good' },
              { label: 'CEFR', value: 'B1-B2', level: 'neutral' },
              { label: '핵심 패턴', value: 'have a conflict / work for you', level: 'good' }
            ],
            english: {
              situation: '겹치는 사내 회의 때문에 파트너 미팅 시간을 깔끔하게 재조율하기',
              level: 'B1-B2',
              lines: [
                { speaker: 'PM (A)', role: 'A', en: 'Hey, are you free tomorrow at 2 PM to review the Q3 roadmap?', ko: '안녕하세요, 내일 오후 2시에 3분기 로드맵 리뷰 가능하신가요?' },
                { speaker: 'You (B)', role: 'B', en: 'I actually have a conflict at 2 PM. Would 4 PM work for you instead?', ko: '사실 2시에 겹치는 일정이 있어요. 대신 오후 4시는 괜찮으실까요?', keyPhrase: 'have a conflict / Would ~ work for you?' },
                { speaker: 'PM (A)', role: 'A', en: "4 PM works great on my end. I'll send over a calendar invite shortly.", ko: '제 쪽에서는 4시 아주 좋습니다. 곧 캘린더 초대장 보내드릴게요.', keyPhrase: 'works great on my end' },
                { speaker: 'You (B)', role: 'B', en: "Perfect, thanks for being flexible! I'll come prepared with the metrics.", ko: '완벽합니다, 일정 조정해 주셔서 감사해요! 지표 정리해서 들어가겠습니다.', keyPhrase: 'thanks for being flexible' }
              ],
              patterns: [
                {
                  pattern: 'I have a conflict at [시간]. Would [대안 시간] work for you instead?',
                  meaning: '[시간]에 겹치는 일정이 있어요. 대신 [대안 시간]은 괜찮으실까요?',
                  examples: [
                    { en: 'I have a hard stop at 3 PM—could we start at 2?', ko: '제가 3시에 꼭 빠져야 해서요—2시에 시작할 수 있을까요?' },
                    { en: 'Would Friday morning work on your end?', ko: '그쪽에서는 금요일 오전이 괜찮으실까요?' }
                  ]
                },
                {
                  pattern: 'Could we push the meeting back by [시간]?',
                  meaning: '미팅을 [시간]만큼 뒤로 미룰 수 있을까요?',
                  examples: [
                    { en: 'Could we push our 1:1 back by 15 minutes?', ko: '우리 1:1 미팅을 15분만 뒤로 미룰 수 있을까요?' },
                    { en: 'Any chance we could move it up to Tuesday?', ko: '혹시 화요일로 앞당기는 게 가능할까요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"그 시간에 다른 일정이 겹쳐 있어요"를 가장 자연스러운 비즈니스 영어로 표현하면?',
                blankEn: 'I actually have a _____ at 2 PM.',
                answer: 'conflict',
                options: ['conflict', 'crash', 'duplicate', 'block'],
                explanation: '캘린더 일정이 겹칠 때는 "have a conflict" 또는 "have a scheduling conflict"가 글로벌 표준 표현입니다.'
              }
            }
          },
          {
            short: '글로벌 타임존 조율',
            badge: 'TIMEZONE',
            badgeTone: 'blue',
            title: '서울·샌프란시스코·런던 타임존 실수 없이 한 번에 합의하기',
            body: '<p>해외 파트너와 일정을 잡을 때 가장 흔한 사고가 <b>타임존 착각</b>입니다. 항상 시간 뒤에 <code>KST</code> / <code>PST</code> / <code>UTC</code>를 명시하고, <span class="term">Does 9 AM your time work?</span>(그쪽 시간 오전 9시 괜찮으세요?)처럼 상대 기준 시간을 먼저 배려해 말하면 오해가 0%가 됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'hard stop 표현 알아두기',
              text: '다음 일정 때문에 정각에 반드시 회의를 끝내야 할 때 "Just a heads-up, I have a hard stop at 10 AM"(참고로 10시 정각에 꼭 나가봐야 해요)을 미리 말해 두세요.'
            },
            changes: [
              { type: 'add', text: '상대 기준 확인: Does 8 AM your time (midnight KST) work for you?' },
              { type: 'add', text: '마감 시간 고지: I have a hard stop at the top of the hour.' }
            ],
            paper: 'Erin Meyer (2014), The Culture Map — 글로벌 원격 협업에서는 암묵적 가정(시간대·종료 시각)을 명시적 언어(Low-context communication)로 확인하는 습관이 필수입니다.',
            hud: [
              { label: '상황', value: '미국 본사와 시차 조율', level: 'good' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 표현', value: 'your time / hard stop', level: 'good' }
            ],
            english: {
              situation: '시차가 있는 샌프란시스코 파트너와 화상 미팅 시간 최종 확인하기',
              level: 'B2',
              lines: [
                { speaker: 'Alex (A)', role: 'A', en: "Let's sync on the launch checklist before Thursday. What does your calendar look like?", ko: '목요일 전에 런칭 체크리스트로 한번 싱크하죠. 일정이 어떻게 되시나요?', keyPhrase: 'What does your calendar look like?' },
                { speaker: 'You (B)', role: 'B', en: "I'm pretty open tomorrow morning KST. Would 5 PM your time work, which is 9 AM for me?", ko: '한국 시간 내일 오전은 꽤 비어 있어요. 그쪽 시간 오후 5시, 제 시간 오전 9시는 괜찮으세요?', keyPhrase: 'your time / for me' },
                { speaker: 'Alex (A)', role: 'A', en: '5 PM Pacific works well! Just a note, I have a hard stop at 5:30.', ko: '태평양 시간 5시 좋습니다! 참고로 제가 5시 30분엔 꼭 끝내야 해요.', keyPhrase: 'have a hard stop at ~' },
                { speaker: 'You (B)', role: 'B', en: "Totally fine—30 minutes is plenty. I'll send the agenda ahead of time so we can jump straight in.", ko: '전혀 문제없어요—30분이면 충분합니다. 바로 들어갈 수 있게 안건은 미리 공유드릴게요.', keyPhrase: 'ahead of time' }
              ],
              patterns: [
                {
                  pattern: 'Would [시간] your time work?',
                  meaning: '그쪽 현지 시간으로 [시간]이 괜찮으실까요?',
                  examples: [
                    { en: 'Just to confirm, is that 10 AM your time or mine?', ko: '확인차 여쭙는데, 그쪽 시간 오전 10시인가요, 제 시간인가요?' },
                    { en: "Let's lock in 9 AM KST / 5 PM PT.", ko: '한국 시간 오전 9시 / 태평양 시간 오후 5시로 확정하죠.' }
                  ]
                },
                {
                  pattern: 'I have a hard stop at [시각]. / ahead of time',
                  meaning: '[시각]에는 꼭 빠져야 합니다. / 미리(사전에)',
                  examples: [
                    { en: 'Quick heads-up: I have a hard stop at 4 PM.', ko: '미리 말씀드리면, 저는 4시 정각에 다른 일정이 있어 나가야 해요.' },
                    { en: "I'll share the doc ahead of time for everyone to skim.", ko: '다들 훑어보실 수 있게 문서를 미리 공유할게요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"참고로 저는 3시 정각에는 반드시 회의를 나가야 해요"를 실무 표현으로 완성하면?',
                blankEn: 'Just a heads-up, I have a _____ stop at 3 PM.',
                answer: 'hard',
                options: ['hard', 'strict', 'sharp', 'full'],
                explanation: '"have a hard stop at [시각]"은 연장 없이 정확히 그 시각에 회의를 종료해야 함을 알리는 글로벌 직장 표준 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-4-3-incident',
        unit: '4-3',
        title: '장애·버그 원인 설명 · 재현 과정 공유 · 해결책 협의',
        subtitle: '장애 대응이나 버그 리포트 상황에서 당황하지 않고 원인(Root Cause)·영향·조치를 명쾌히 말하는 법',
        tags: [{ text: '장애 대응', tone: 'blue' }, { text: '기술 소통', tone: 'violet' }],
        goals: [
          'reproduce the bug / root cause / isolate the issue 로 기술 문제를 구조적으로 설명하기',
          '임시 우회책(workaround)과 근본 해결책(long-term fix)을 구분해 제안하기'
        ],
        legend: [],
        steps: [
          {
            short: '버그 재현 & 원인 공유',
            badge: 'DEBUG',
            badgeTone: 'blue',
            title: '기술 문제 설명의 정석: 증상 → 재현 조건 → 좁혀진 원인(Root Cause)',
            body: '<p>장애·버그 회의에서는 감정이 아니라 <b>관찰된 사실과 재현 조건</b>을 먼저 말해야 합니다. "로컬에서 재현됐어요"는 <span class="term">I managed to reproduce it locally</span>, "원인을 ~로 좁혔어요"는 <span class="term">We narrowed it down to ~</span>, "근본 원인"은 <span class="term">root cause</span>라고 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '버그·장애 필수 동사 4총사',
              text: 'reproduce(재현하다), narrow down(원인을 좁히다), trigger(유발하다), roll back(이전 버전으로 되돌리다).'
            },
            changes: [
              { type: 'add', text: '재현 보고: I was able to reproduce the issue on staging.' },
              { type: 'add', text: '원인 특정: We narrowed the root cause down to a stale cache entry.' }
            ],
            paper: 'Betsy Beyer et al. (2016), Site Reliability Engineering (Google SRE) — 장애 대응 시 "관찰(Observation) · 영향 범위(Impact) · 조치(Action)"의 명확한 구두 소통이 복구 시간(MTTR)을 단축합니다.',
            hud: [
              { label: '상황', value: '긴급 버그 트리아지 미팅', level: 'warn' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 표현', value: 'reproduce / narrow down', level: 'good' }
            ],
            english: {
              situation: '프로덕션 로그인 오류의 재현 조건과 원인을 팀원에게 공유하기',
              level: 'B2',
              lines: [
                { speaker: 'Engineer (A)', role: 'A', en: 'Hey, did you have any luck reproducing that 502 error from earlier?', ko: '어이, 아까 그 502 에러 재현하는 데 성공하셨어요?', keyPhrase: 'have any luck ~ing' },
                { speaker: 'You (B)', role: 'B', en: 'Yes, I managed to reproduce it on staging. It only gets triggered when a session cookie expires mid-request.', ko: '네, 스테이징에서 재현에 성공했어요. 요청 도중에 세션 쿠키가 만료될 때만 발생하더라고요.', keyPhrase: 'managed to reproduce / gets triggered' },
                { speaker: 'Engineer (A)', role: 'A', en: 'Aha, that explains why it seemed intermittent! Did you find the root cause?', ko: '아하, 그래서 간헐적으로 보였군요! 근본 원인은 찾았나요?' },
                { speaker: 'You (B)', role: 'B', en: 'We narrowed it down to a missing null check in the auth middleware. The fix is pretty straightforward.', ko: '인증 미들웨어에 null 체크가 빠진 걸로 원인을 좁혔어요. 수정 자체는 아주 간단합니다.', keyPhrase: 'narrowed it down to / straightforward' }
              ],
              patterns: [
                {
                  pattern: 'I managed to reproduce it when [조건].',
                  meaning: '[조건]일 때 해당 문제를 재현하는 데 성공했습니다.',
                  examples: [
                    { en: 'I could not reproduce it on Chrome, only on Safari.', ko: '크롬에서는 재현이 안 되고 사파리에서만 재현됐어요.' },
                    { en: 'The crash gets triggered whenever the payload exceeds 5 MB.', ko: '페이로드가 5MB를 넘을 때마다 크래시가 발생합니다.' }
                  ]
                },
                {
                  pattern: 'We narrowed the issue down to [원인].',
                  meaning: '문제의 원인을 [원인]으로 좁혔습니다.',
                  examples: [
                    { en: 'We narrowed it down to a database connection timeout.', ko: '데이터베이스 커넥션 타임아웃으로 원인을 좁혔어요.' },
                    { en: 'We are still investigating the root cause.', ko: '아직 근본 원인을 조사 중입니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"문제의 원인을 캐시 설정 오류로 좁혔습니다"를 실무 구동사로 완성하면?',
                blankEn: 'We _____ it down to a cache configuration error.',
                answer: 'narrowed',
                options: ['narrowed', 'shortened', 'dropped', 'closed'],
                explanation: '"narrow [something] down to ~"는 여러 후보 가운데 원인을 특정 지점으로 좁혔을 때 쓰는 IT 실무 필수 표현입니다.'
              }
            }
          },
          {
            short: '롤백 · 우회책 · 근본 해결',
            badge: 'MITIGATION',
            badgeTone: 'amber',
            title: '일단 불부터 끄고(Workaround/Roll back) → 근본 대책(Long-term fix) 합의하기',
            body: '<p>장애가 고객에게 영향을 주고 있을 때는 <b>임시 완화(Mitigation)</b>와 <b>장기 수정(Long-term fix)</b>을 분리해서 제안해야 합니다. <span class="term">As a quick workaround</span>(임시 우회책으로), <span class="term">Let\'s roll back the latest deployment</span>(최근 배포를 롤백하죠), <span class="term">Follow up with a proper fix</span>(제대로 된 수정으로 후속 조치하죠)를 세트로 익혀 두세요.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: 'Blameless(비난 없는) 장애 회고 언어',
              text: '"You broke the build"(네가 망가뜨렸어) 대신 "The recent release introduced a regression"(최근 릴리스에서 회귀 버그가 유입됐어요)처럼 사람 대신 시스템·변경을 주어로 쓰세요.'
            },
            changes: [
              { type: 'add', text: '즉시 완화: Let\'s roll back first to stop the impact / as a temporary workaround' },
              { type: 'add', text: '재발 방지: Add a regression test so this does not slip through again.' }
            ],
            paper: 'Betsy Beyer et al. (2016), Site Reliability Engineering — 비난 없는(Blameless) 언어 사용이 장애 보고의 투명성과 팀 학습 속도를 높입니다.',
            hud: [
              { label: '상황', value: '장애 완화 및 후속 조치 합의', level: 'warn' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 표현', value: 'roll back / workaround', level: 'good' }
            ],
            english: {
              situation: '배포 직후 에러율 급증 상황에서 롤백과 장기 해결책을 신속히 합의하기',
              level: 'B2',
              lines: [
                { speaker: 'On-call (A)', role: 'A', en: 'Error rates jumped to 4% right after the latest release. Should we hotfix or roll back?', ko: '방금 배포 직후 에러율이 4%로 튀었어요. 핫픽스할까요, 롤백할까요?' },
                { speaker: 'You (B)', role: 'B', en: "Let's roll back immediately to restore service first—we don't want users impacted while we debug.", ko: '먼저 서비스를 복구하도록 즉시 롤백하죠—디버깅하는 동안 사용자들이 영향받으면 안 되니까요.', keyPhrase: 'roll back immediately / restore service' },
                { speaker: 'On-call (A)', role: 'A', en: 'Good call. Rolling back now. What about the long-term fix?', ko: '좋은 판단이에요. 지금 롤백합니다. 장기 해결책은 어떻게 할까요?' },
                { speaker: 'You (B)', role: 'B', en: "Once metrics are back to normal, I'll add a regression test and patch the root cause properly before re-deploying.", ko: '지표가 정상화되면 회귀 테스트를 추가하고 근본 원인을 제대로 패치한 뒤 재배포하겠습니다.', keyPhrase: 'back to normal / regression test' }
              ],
              patterns: [
                {
                  pattern: "As a temporary workaround, we can ~ / For the long-term fix, we'll ~",
                  meaning: '임시 우회책으로는 ~할 수 있고, 근본 해결책으로는 ~하겠습니다.',
                  examples: [
                    { en: 'As a temporary workaround, increasing the timeout stops the errors.', ko: '임시 우회책으로 타임아웃을 늘리면 에러는 멈춥니다.' },
                    { en: 'For the long-term fix, we should move this job to an async queue.', ko: '근본 해결책으로는 이 작업을 비동기 큐로 옮겨야 합니다.' }
                  ]
                },
                {
                  pattern: 'Good call. / Once metrics are back to normal, ~',
                  meaning: '좋은 판단이에요. / 지표가 정상으로 돌아오면 ~',
                  examples: [
                    { en: 'Good call—rolling back is definitely the safer option.', ko: '좋은 판단이에요—롤백이 확실히 더 안전한 선택입니다.' },
                    { en: 'Let us write up a quick postmortem once things stabilize.', ko: '상황이 안정되면 간단히 포스트모템을 정리하죠.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"임시 우회책으로 타임아웃 값을 조금 늘려두죠"에서 "임시 우회책"에 알맞은 IT 용어는?',
                blankEn: 'As a temporary _____, let us increase the timeout.',
                answer: 'workaround',
                options: ['workaround', 'bypassing', 'detouring', 'shortcut'],
                explanation: '근본 수정 전 문제를 일시적으로 우회해 작동하게 만드는 조치를 IT 업계에서는 "workaround"라고 부릅니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-4-4-video',
        unit: '4-4',
        title: '화상회의 필수 표현(음소거·화면공유·끊김·재확인·회의 마무리)',
        subtitle: 'Zoom · Google Meet · Teams에서 돌발 상황에도 프로답게 회의를 이끌고 마무리하는 생존 표현',
        tags: [{ text: '화상회의', tone: 'blue' }, { text: '원격 협업', tone: 'mint' }],
        goals: [
          '음소거 안내, 화면 공유 확인, 오디오 끊김 재요청을 1초 만에 자연스럽게 말하기',
          '핵심 합의 사항(action items)을 요약하고 깔끔하게 회의를 마무리(wrap up)하기'
        ],
        legend: [],
        steps: [
          {
            short: '음소거·화면공유·끊김 대처',
            badge: 'VIDEO CALL',
            badgeTone: 'blue',
            title: '화상회의 4대 돌발 상황: 음소거 · 화면공유 · 렉/끊김 · 다시 듣기',
            body: '<p>원격 회의에서 가장 많이 쓰는 4문장만 입에 붙어도 긴장이 반으로 줄어듭니다: 1) <span class="term">You\'re on mute!</span>(음소거 되어 있어요!), 2) <span class="term">Can everyone see my screen?</span>(제 화면 잘 보이시나요?), 3) <span class="term">You\'re breaking up a bit</span>(목소리가 조금 끊겨요), 4) <span class="term">Sorry, I didn\'t quite catch that</span>(방금 부분 잘 못 들었어요).</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '못 들었을 때 "What?"이나 "Pardon?" 대신',
              text: '"Sorry, you broke up for a second—could you repeat that last part?"(잠깐 끊겼는데 마지막 부분 다시 말씀해 주시겠어요?)라고 말하면 훨씬 세련되고 자연스럽습니다.'
            },
            changes: [
              { type: 'add', text: '오디오 끊김: You\'re breaking up / cutting out a little bit.' },
              { type: 'add', text: '화면 공유: Let me share my screen — can you all see the slides?' }
            ],
            paper: 'CEFR B1–B2 — 원격 화상 매체에서 발생하는 음향·연결 제약 속에서도 의사소통 복구 전략(Repair strategies)을 구사하는 것이 핵심 역량입니다.',
            hud: [
              { label: '상황', value: '글로벌 Zoom 프로젝트 미팅', level: 'good' },
              { label: 'CEFR', value: 'B1-B2', level: 'neutral' },
              { label: '핵심 표현', value: 'on mute / breaking up', level: 'good' }
            ],
            english: {
              situation: '화상회의 도중 음소거 안내, 화면 공유, 오디오 끊김을 자연스럽게 처리하기',
              level: 'B1-B2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'Hey Tom, I think you are still on mute—we cannot hear you yet.', ko: '톰, 아직 음소거 되어 있으신 것 같아요—아직 목소리가 안 들려요.', keyPhrase: 'on mute' },
                { speaker: 'Tom (A)', role: 'A', en: 'Oops, classic! Can you hear me now? Let me pull up the dashboard.', ko: '앗, 또 이랬네요! 이제 들리시나요? 대시보드 화면 띄워볼게요.' },
                { speaker: 'You (B)', role: 'B', en: "Loud and clear, and yes, we can see your screen. Oh—sorry, you broke up for a second there. Could you repeat the Q2 number?", ko: '아주 잘 들리고 화면도 잘 보여요. 아—죄송한데 방금 잠깐 끊겼어요. 2분기 수치 다시 말씀해 주실래요?', keyPhrase: 'Loud and clear / broke up for a second' },
                { speaker: 'Tom (A)', role: 'A', en: 'No problem! I will turn off my camera to save bandwidth—Q2 growth was 18%.', ko: '괜찮아요! 대역폭 아끼려고 카메라 끌게요—2분기 성장률은 18%였습니다.' }
              ],
              patterns: [
                {
                  pattern: "You're on mute. / Can everyone see my screen?",
                  meaning: '음소거 되어 있어요. / 제 화면 다들 잘 보이시나요?',
                  examples: [
                    { en: 'Sorry, I was talking on mute! Let me start over.', ko: '죄송해요, 음소거 상태로 말하고 있었네요! 다시 말할게요.' },
                    { en: 'Let me zoom in a bit so it is easier to read.', ko: '읽기 편하시게 화면을 조금 확대할게요.' }
                  ]
                },
                {
                  pattern: "You're breaking up a bit. / I didn't quite catch that.",
                  meaning: '목소리가 좀 끊기네요. / 방금 말씀 잘 못 들었어요.',
                  examples: [
                    { en: "Sorry, you cut out for a second—mind repeating that?", ko: '죄송해요, 잠깐 끊겼는데 다시 한 번 말씀해 주시겠어요?' },
                    { en: 'Can you hear me loud and clear now?', ko: '지금은 제 목소리 또렷하게 잘 들리시나요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '화상회의 중 상대방 목소리가 지직거리며 끊길 때 가장 자연스러운 표현은?',
                blankEn: "Sorry, you're _____ up a bit—could you say that again?",
                answer: 'breaking',
                options: ['breaking', 'stopping', 'cracking', 'falling'],
                explanation: '통화나 화상회의에서 음성 신호가 끊길 때는 "break up" 또는 "cut out"이 표준 표현입니다.'
              }
            }
          },
          {
            short: '재확인 & 회의 깔끔한 마무리',
            badge: 'WRAP UP',
            badgeTone: 'green',
            title: '회의 끝 2분이 실력을 결정합니다 — 액션 아이템 정리 & 시간 돌려주기',
            body: '<p>회의가 끝날 때 흐지부지 인사만 하지 말고, <span class="term">Just to recap our action items</span>(오늘 할 일만 간단히 정리하면요)로 담당자와 기한을 확인하세요. 일찍 끝났을 때 <span class="term">I\'ll give you five minutes back</span>(남은 5분 돌려드릴게요)이라고 말하면 글로벌 직장인들이 가장 좋아하는 센스 있는 마무리 멘트가 됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '회의 마무리 3단 공식',
              text: '1) Just to make sure we are aligned (합의 재확인) → 2) Action items & Owner (담당·기한) → 3) Wrap up & Thanks (마무리 인사).'
            },
            changes: [
              { type: 'add', text: '합의 재확인: Just to make sure we\'re on the same page, ~' },
              { type: 'add', text: '회의 종료: Let\'s wrap up here — I\'ll give you 10 minutes back!' }
            ],
            paper: 'Michael McCarthy (2004), Business Communication — 회의 말미의 요약(Recap)과 명시적 액션 아이템 확인은 다국적 팀 간 오해를 줄이는 가장 효과적인 장치입니다.',
            hud: [
              { label: '상황', value: '화상회의 종료 & 액션 정리', level: 'good' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 표현', value: 'on the same page / recap', level: 'good' }
            ],
            english: {
              situation: '프로젝트 회의를 마무리하며 액션 아이템을 확인하고 남은 시간 돌려주기',
              level: 'B2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: "Alright, just to recap so we're all on the same page: I'll update the API spec by Wednesday, and Elena will review the UI copy.", ko: '좋아요, 우리 모두 같은 내용으로 이해했는지 간단히 정리하면요: 제가 수요일까지 API 명세를 업데이트하고, 엘레나가 UI 문구를 리뷰하기로 했죠.', keyPhrase: 'just to recap / on the same page' },
                { speaker: 'Elena (A)', role: 'A', en: 'Yep, sounds right! Anything else we need to cover today?', ko: '네, 정확합니다! 오늘 더 다뤄야 할 내용이 있을까요?' },
                { speaker: 'You (B)', role: 'B', en: "I think that covers everything. I'll drop the notes in Slack right after this.", ko: '전부 다룬 것 같아요. 회의 끝나자마자 슬랙에 요약본 올려둘게요.', keyPhrase: 'that covers everything / drop the notes' },
                { speaker: 'You (B)', role: 'B', en: "Let's wrap up here—I'll give everyone five minutes back. Thanks all, have a great rest of your day!", ko: '여기서 마무리하죠—다들 남은 5분 돌려드릴게요. 감사합니다, 남은 하루 잘 보내세요!', keyPhrase: 'give everyone five minutes back' }
              ],
              patterns: [
                {
                  pattern: "Just to recap / Just to make sure we're on the same page, ~",
                  meaning: '간단히 요약하자면 / 서로 같은 내용으로 이해했는지 확인하면 ~',
                  examples: [
                    { en: "Just to make sure we're on the same page, the launch date is May 10th, right?", ko: '확인차 여쭙는데, 출시일은 5월 10일 맞죠?' },
                    { en: 'Let me quickly recap the next steps before we hop off.', ko: '회의 나가기 전에 다음 단계만 빠르게 정리할게요.' }
                  ]
                },
                {
                  pattern: "Let's wrap up here. / I'll give you [시간] back.",
                  meaning: '여기서 마무리하죠. / [시간] 일찍 끝내드릴게요(돌려드릴게요).',
                  examples: [
                    { en: 'That covers everything on my list—let us wrap up!', ko: '제 안건은 다 다뤘네요—마무리하죠!' },
                    { en: "Looks like we finished early, so I'll give you ten minutes back.", ko: '일찍 끝났네요, 남은 10분 돌려드릴게요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"우리 모두 같은 내용으로 이해했는지 확인하고 싶어요"에서 관용 표현을 완성하면?',
                blankEn: "Just to make sure we're all on the same _____, let's review the deadline.",
                answer: 'page',
                options: ['page', 'line', 'side', 'sheet'],
                explanation: '"be on the same page"는 회의 참여자 모두가 동일한 이해·합의 상태에 있다는 비즈니스 최빈도 관용구입니다.'
              }
            }
          }
        ]
      }
    ]
  },
  {
    id: 'eng-m5',
    code: 'Stage 5',
    title: '프레젠테이션 · 코드리뷰 · 설득 화법 (CEFR B2)',
    color: '#4f46e5',
    lessons: [
      {
        id: 'eng-5-1-presentation',
        unit: '5-1',
        title: '영어 발표 오프닝 · 핵심 요약 · 다음 슬라이드 전환 표현',
        subtitle: '청중의 시선을 10초 만에 사로잡는 오프닝과, 물 흐르듯 이어지는 슬라이드 전환 시그널',
        tags: [{ text: '프레젠테이션', tone: 'violet' }, { text: '스피치 구조', tone: 'blue' }],
        goals: [
          '청중 감사 + 발표 목적 + 3단 로드맵을 20초 오프닝으로 매끄럽게 열기',
          '표지판 표현(Signposting)으로 슬라이드 전환·핵심 강조·마무리 요약 완벽 구사하기'
        ],
        legend: [],
        steps: [
          {
            short: '임팩트 있는 오프닝',
            badge: 'PRESENTATION',
            badgeTone: 'violet',
            title: '청중은 처음 15초에 집중할지 결정합니다 — 오프닝 3단 공식',
            body: '<p><code>Hello, my name is... Today I will talk about...</code>은 교과서처럼 들립니다. 실전에서는 <b>1) 감사·환영(<code>Thanks everyone for joining</code>) → 2) 오늘의 핵심 가치(<span class="term">walk you through</span>) → 3) 구조 예고(<code>First... Next... Finally...</code>)</b> 순서로 말하면 청중이 안심하고 발표를 따라옵니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '발표에서 "talk about" 대신 쓰면 좋은 동사',
              text: 'walk you through(차근차근 안내하다), dive into(깊이 들여다보다), highlight(핵심을 짚다)를 쓰면 발표의 전문성이 한 단계 올라갑니다.'
            },
            changes: [
              { type: 'mod', text: 'Today I will explain A → Today I\'m going to walk you through A' },
              { type: 'add', text: '질문 규칙 안내: Feel free to jump in with questions at any point.' }
            ],
            paper: 'Chris Anderson (2016), TED Talks: The Official TED Guide to Public Speaking — 명확한 "throughline(핵심 관통 메시지)"을 오프닝에서 제시할 때 청중의 기억 유지율이 극대화됩니다.',
            hud: [
              { label: '상황', value: '분기 성과·기술 데모 발표', level: 'good' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 패턴', value: 'walk you through / dive into', level: 'good' }
            ],
            english: {
              situation: '팀 전체 미팅에서 새 아키텍처 개선 프로젝트 발표 시작하기',
              level: 'B2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: "Thanks everyone for making time today. I'm excited to walk you through how we cut our API latency in half.", ko: '오늘 시간 내주셔서 감사합니다. 저희가 어떻게 API 지연 시간을 절반으로 줄였는지 차근차근 공유드리게 되어 기쁩니다.', keyPhrase: 'walk you through ~' },
                { speaker: 'You (B)', role: 'B', en: "I'll keep this brief—about ten minutes. First, I'll cover the bottleneck we found, then our caching design, and finally the live benchmark.", ko: '짧게 한 10분 정도로 진행할게요. 먼저 저희가 발견한 병목, 그다음 캐싱 설계, 마지막으로 실측 벤치마크를 다루겠습니다.', keyPhrase: 'First... then... and finally...' },
                { speaker: 'You (B)', role: 'B', en: 'Feel free to jump in with questions as we go, or we can save them for the end.', ko: '중간에 언제든 편하게 질문하셔도 되고, 마지막에 몰아서 여쭤보셔도 좋습니다.', keyPhrase: 'Feel free to jump in' },
                { speaker: 'Audience (A)', role: 'A', en: 'Sounds great—super curious to see those benchmark numbers!', ko: '좋아요—그 벤치마크 수치가 정말 궁금하네요!' }
              ],
              patterns: [
                {
                  pattern: "Today I'd like to walk you through [주제].",
                  meaning: '오늘 [주제]에 대해 차근차근 설명드리고자 합니다.',
                  examples: [
                    { en: "Let me walk you through the new onboarding flow.", ko: '새로운 온보딩 흐름을 차근차근 안내해 드릴게요.' },
                    { en: "Today we'll dive into three key takeaways from Q1.", ko: '오늘은 1분기 핵심 인사이트 세 가지를 깊이 보겠습니다.' }
                  ]
                },
                {
                  pattern: 'Feel free to jump in / interrupt if anything is unclear.',
                  meaning: '불명확한 부분이 있으면 언제든 편하게 말씀해 주세요.',
                  examples: [
                    { en: 'Feel free to stop me if you have any questions along the way.', ko: '진행 중에 질문 있으시면 언제든 멈추고 말씀해 주세요.' },
                    { en: "We'll leave about five minutes at the end for Q&A.", ko: '마지막에 5분 정도 질의응답 시간을 남겨두겠습니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"오늘 새로운 배포 파이프라인을 차근차근 안내해 드리겠습니다"를 세련된 발표 표현으로 완성하면?',
                blankEn: "Today I'm going to _____ you through our new deployment pipeline.",
                answer: 'walk',
                options: ['walk', 'lead', 'bring', 'run'],
                explanation: '"walk someone through ~"는 복잡한 절차·슬라이드·코드를 단계별로 친절하게 안내한다는 뜻의 발표 핵심 표현입니다.'
              }
            }
          },
          {
            short: '슬라이드 전환 & 핵심 강조',
            badge: 'SIGNPOSTING',
            badgeTone: 'blue',
            title: '청중이 길을 잃지 않게 만드는 "표지판(Signposting)" 전환 표현',
            body: '<p>슬라이드가 넘어갈 때 갑자기 말을 시작하면 청중이 흐름을 놓칩니다. <span class="term">Moving on to the next slide</span>(다음 슬라이드로 넘어가면요), <span class="term">As you can see on the chart</span>(차트에서 보시듯이), <span class="term">The key takeaway here is ~</span>(여기서 핵심 포인트는 ~) 같은 <b>표지판 표현</b>을 넣으면 발표가 논리적으로 들립니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '강조 직전 1초 멈춤(Pause)의 힘',
              text: '"The key takeaway here is..."를 말한 뒤 딱 0.8초 멈추고 핵심 숫자를 말하면, 청중의 시선이 자동으로 화면과 발표자에게 쏠립니다.'
            },
            changes: [
              { type: 'add', text: '전환 시그널: That brings us to ~ / Moving on to the next point' },
              { type: 'add', text: '핵심 요약: The main takeaway here is that ~ / To sum up,' }
            ],
            paper: 'Erica J. Williams (2008), Presentations in English — 청중의 인지 부하를 줄이는 담화 표지판(Signposting language)이 비원어민 발표자의 설득력을 가장 크게 끌어올립니다.',
            hud: [
              { label: '상황', value: '데이터 차트 설명 & 마무리', level: 'good' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 표현', value: 'That brings us to / takeaway', level: 'good' }
            ],
            english: {
              situation: '성능 그래프를 해석해 주고 다음 슬라이드와 결론 요약으로 깔끔하게 전환하기',
              level: 'B2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'As you can see on this graph, p95 response time dropped from 420ms down to 160ms.', ko: '이 그래프에서 보시다시피, p95 응답 시간이 420ms에서 160ms로 떨어졌습니다.', keyPhrase: 'As you can see on this graph' },
                { speaker: 'You (B)', role: 'B', en: 'The key takeaway here is that simple edge caching solved 80% of the load without adding new servers.', ko: '여기서 핵심 포인트는 새 서버를 늘리지 않고도 단순 엣지 캐싱만으로 부하의 80%를 해결했다는 점입니다.', keyPhrase: 'The key takeaway here is that ~' },
                { speaker: 'You (B)', role: 'B', en: 'That brings us to our next step: rolling this pattern out to the search service next sprint.', ko: '이제 다음 단계로 이어지는데요: 다음 스프린트에 이 패턴을 검색 서비스에도 확대 적용할 예정입니다.', keyPhrase: 'That brings us to ~' },
                { speaker: 'You (B)', role: 'B', en: "To wrap up, we hit our speed target under budget. Thank you—I'd love to open the floor for any questions!", ko: '마무리하자면, 예산 안에서 속도 목표를 달성했습니다. 감사합니다—이제 자유롭게 질문 받겠습니다!', keyPhrase: 'open the floor for questions' }
              ],
              patterns: [
                {
                  pattern: 'The key takeaway here is that [핵심 결론].',
                  meaning: '여기서 꼭 기억하실 핵심 포인트는 ~라는 점입니다.',
                  examples: [
                    { en: 'The main takeaway is that retention improved across all cohorts.', ko: '핵심 포인트는 모든 코호트에서 리텐션이 개선됐다는 것입니다.' },
                    { en: 'What stands out on this chart is the spike in mobile traffic.', ko: '이 차트에서 눈에 띄는 점은 모바일 트래픽의 급증입니다.' }
                  ]
                },
                {
                  pattern: 'That brings us to [다음 주제]. / Moving on to [다음 주제],',
                  meaning: '이제 자연스럽게 [다음 주제]로 넘어가 보겠습니다.',
                  examples: [
                    { en: 'That brings us to the second part of today\'s demo.', ko: '이제 오늘 데모의 두 번째 파트로 넘어가겠습니다.' },
                    { en: 'Moving on to the timeline, we aim to ship by June.', ko: '일정으로 넘어가면, 6월까지 출시하는 것이 목표입니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"여기서 꼭 가져가셔야 할 핵심 포인트는 캐싱이 비용을 줄였다는 점입니다"에서 빈칸은?',
                blankEn: 'The key _____ here is that caching reduced our costs.',
                answer: 'takeaway',
                options: ['takeaway', 'pickup', 'outcome', 'pullout'],
                explanation: '발표나 회의에서 청중이 핵심적으로 기억해야 할 요점을 "key takeaway / main takeaway"라고 부릅니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-5-2-codereview',
        unit: '5-2',
        title: '코드리뷰 & 설계 리뷰에서 공격적이지 않게 개선안 제안하기',
        subtitle: '상대의 노력을 존중하면서도 더 나은 코드·아키텍처로 이끄는 시니어의 협업 영어',
        tags: [{ text: '코드리뷰', tone: 'violet' }, { text: '협업 매너', tone: 'mint' }],
        goals: [
          'What do you think about ~ing? / Have we considered ~? 로 지시 대신 질문형 제안하기',
          'nit(사소한 제안)과 blocker(필수 수정)의 강도를 명확히 구분해 리뷰하기'
        ],
        legend: [],
        steps: [
          {
            short: '질문형 개선안 제안',
            badge: 'CODE REVIEW',
            badgeTone: 'violet',
            title: '"Change this to X" 대신 "What do you think about ~?" 한 줄의 차이',
            body: '<p>코드리뷰나 문서 리뷰에서 <code>You should rewrite this</code>나 <code>Why did you do it this way?</code>는 상대를 방어적으로 만듭니다. 대신 <b>주어를 "You"에서 "We / This code"로 바꾸고</b>, <span class="term">What do you think about extracting ~?</span>나 <span class="term">Have we considered ~?</span>처럼 열린 질문으로 제안하면 훨씬 건설적인 토론이 됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '리뷰 코멘트 라벨링 문화: nit / optional / question',
              text: '사소한 스타일 제안 앞에는 "Nit: "(Nitpick의 줄임말)을 붙이면 상대가 "필수 수정이 아니라 참고 제안이구나"라고 안심합니다.'
            },
            changes: [
              { type: 'del', text: 'Why did you put this here? Change it. (공격적)' },
              { type: 'add', text: 'What do you think about extracting this into a helper? (협업적)' }
            ],
            paper: 'Google Engineering Practices (Code Review Guidelines) — 코드리뷰는 작성자가 아니라 "코드"에 초점을 맞추고, 명령 대신 이유를 담은 제안을 할 때 팀 생산성이 가장 높습니다.',
            hud: [
              { label: '상황', value: 'PR 코드리뷰 페어 세션', level: 'good' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 패턴', value: 'What do you think about ~ing', level: 'good' }
            ],
            english: {
              situation: '동료의 Pull Request를 함께 보며 긍정적 피드백과 개선 제안을 부드럽게 전달하기',
              level: 'B2',
              lines: [
                { speaker: 'You (B)', role: 'B', en: 'First off, this PR is super clean and easy to follow! I really like how you structured the tests.', ko: '먼저 이 PR 정말 깔끔하고 읽기 좋네요! 테스트 구조 잡으신 게 아주 마음에 들어요.', keyPhrase: 'clean and easy to follow' },
                { speaker: 'Dev (A)', role: 'A', en: 'Thanks! Were there any parts that looked risky or messy?', ko: '고마워요! 위험해 보이거나 지저분한 부분은 없었나요?' },
                { speaker: 'You (B)', role: 'B', en: 'Just one small suggestion: what do you think about extracting this retry logic into a shared helper so we can reuse it?', ko: '딱 하나 작은 제안인데요, 이 재시도 로직을 공용 헬퍼로 분리해서 재사용할 수 있게 하는 건 어떻게 생각하세요?', keyPhrase: 'what do you think about ~ing?' },
                { speaker: 'Dev (A)', role: 'A', en: "Ooh, that's a great idea—it'll also keep this handler much shorter. I'll refactor that now.", ko: '오, 좋은 아이디어네요—이 핸들러도 훨씬 짧아지겠어요. 바로 리팩터링할게요.' }
              ],
              patterns: [
                {
                  pattern: 'What do you think about + [동사-ing]?',
                  meaning: '~해 보는 건 어떻게 생각하세요? (가장 부드러운 제안)',
                  examples: [
                    { en: 'What do you think about adding a quick guard clause here?', ko: '여기에 간단한 가드 절을 하나 추가하는 건 어떨까요?' },
                    { en: 'What do you think about caching this query result?', ko: '이 쿼리 결과를 캐싱하는 건 어떻게 생각하세요?' }
                  ]
                },
                {
                  pattern: 'Have we considered [명사 / -ing]? / Small nit:',
                  meaning: '~도 고려해 본 적 있나요? / 사소한 제안 하나 드리자면:',
                  examples: [
                    { en: 'Have we considered handling empty arrays explicitly here?', ko: '여기서 빈 배열을 명시적으로 처리하는 것도 고려해 봤나요?' },
                    { en: 'Small nit: renaming this variable could make the intent clearer.', ko: '사소한 제안인데, 이 변수명을 바꾸면 의도가 더 명확해질 것 같아요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"이 로직을 별도 함수로 분리해 보는 건 어떻게 생각하세요?"에서 문법적으로 올바른 형태는?',
                blankEn: 'What do you think about _____ this logic into a helper?',
                answer: 'extracting',
                options: ['extracting', 'to extract', 'extract', 'extracted'],
                explanation: '전치사 about 뒤에는 동명사(-ing)가 와야 하므로 "about extracting"이 정확합니다.'
              }
            }
          },
          {
            short: '피드백 수용 & 의도 설명',
            badge: 'DESIGN REVIEW',
            badgeTone: 'green',
            title: '리뷰를 받을 때도 실력이 보입니다 — 방어하지 않고 트레이드오프 설명하기',
            body: '<p>내 코드나 설계에 날카로운 질문이 들어왔을 때 당황해 방어적으로 반응하기 쉽습니다. 좋은 지적은 <span class="term">Good catch!</span>(잘 잡아주셨네요!)로 쿨하게 인정하고, 의도된 설계였다면 <span class="term">The reason I went with this approach is ~</span>(이 방식을 택한 이유는 ~)로 차분하게 맥락을 공유하세요.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '리뷰어와 작성자 모두 빛나는 표현: Good catch!',
              text: '버그나 엣지 케이스를 누군가 발견해 줬을 때 "Oh sorry, my bad"보다 "Good catch! Let me fix that right away"라고 말하면 훨씬 프로페셔널합니다.'
            },
            changes: [
              { type: 'add', text: '지적 수용: Good catch! / Fair point — I\'ll update that.' },
              { type: 'add', text: '설계 의도 설명: The reason I went with this approach is ~' }
            ],
            paper: 'Amy Edmondson (1999), Psychological Safety and Learning Behavior in Work Teams — 방어 대신 호기심과 감사("Good catch")로 반응하는 소통이 팀의 심리적 안전감을 구축합니다.',
            hud: [
              { label: '상황', value: '아키텍처 설계 리뷰 Q&A', level: 'good' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 패턴', value: 'Good catch / went with', level: 'good' }
            ],
            english: {
              situation: '설계 리뷰에서 지적받은 엣지 케이스를 인정하고 기존 선택의 이유를 차분히 설명하기',
              level: 'B2',
              lines: [
                { speaker: 'Reviewer (A)', role: 'A', en: 'Hey, I noticed we are using SQLite here instead of Postgres, and also this endpoint lacks rate limiting.', ko: '저기, 여기 Postgres 대신 SQLite를 쓰셨고, 이 엔드포인트에 속도 제한(rate limiting)도 빠져 있네요.' },
                { speaker: 'You (B)', role: 'B', en: "Good catch on the rate limiting! That definitely slipped through—I'll add it before we merge.", ko: '속도 제한 잘 잡아주셨네요! 그건 확실히 놓쳤어요—머지하기 전에 꼭 추가하겠습니다.', keyPhrase: 'Good catch / slipped through' },
                { speaker: 'You (B)', role: 'B', en: 'As for SQLite, the reason I went with it is to keep single-node ops dead simple for now, while keeping the interface swappable.', ko: 'SQLite의 경우, 지금 단계에서는 단일 노드 운영을 아주 단순하게 유지하면서도 나중에 교체 가능하게 인터페이스를 열어두려고 선택했습니다.', keyPhrase: 'The reason I went with ~ is' },
                { speaker: 'Reviewer (A)', role: 'A', en: 'Makes total sense! Knowing it is behind a clean repository interface puts my mind at ease.', ko: '완전히 이해됐어요! 깔끔한 리포지토리 인터페이스 뒤에 숨겨져 있다고 하니 안심이 되네요.' }
              ],
              patterns: [
                {
                  pattern: "Good catch! / Fair point, I'll update that.",
                  meaning: '잘 잡아주셨네요! / 타당한 지적이네요, 반영하겠습니다.',
                  examples: [
                    { en: 'Good catch—that would have broken on empty input.', ko: '잘 잡아주셨어요—빈 입력이 들어왔으면 깨질 뻔했네요.' },
                    { en: 'Fair point! Let me add a comment explaining why.', ko: '좋은 지적이에요! 이유를 설명하는 주석을 달아둘게요.' }
                  ]
                },
                {
                  pattern: 'The reason I went with [방식] is [이유].',
                  meaning: '제가 [방식]을 선택한 이유는 [이유] 때문입니다.',
                  examples: [
                    { en: 'The reason I went with polling here is browser compatibility.', ko: '여기서 폴링을 택한 이유는 브라우저 호환성 때문입니다.' },
                    { en: "I'm happy to revisit this if traffic grows.", ko: '트래픽이 늘어나면 언제든 다시 검토하겠습니다.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '동료가 놓칠 뻔한 버그를 발견해 줬을 때 "와, 잘 잡아주셨네요!"라고 프로답게 반응하는 표현은?',
                blankEn: "Good _____! I'll fix that right away before merging.",
                answer: 'catch',
                options: ['catch', 'grab', 'find', 'hold'],
                explanation: '"Good catch!"는 리뷰·QA·회의에서 상대가 중요한 오류나 누락을 찾아냈을 때 쓰는 최고 빈도 칭찬 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-5-3-persuasion',
        unit: '5-3',
        title: '공감 쿠션(That makes sense, though ~)으로 부드럽게 반박·설득하기',
        subtitle: '"No, I disagree" 대신 상대의 논리를 인정하면서 내 대안으로 판을 뒤집는 고급 설득 화법',
        tags: [{ text: '설득 화법', tone: 'violet' }, { text: '반박 쿠션', tone: 'sand' }],
        goals: [
          'That makes sense, though ~ / I see where you\'re coming from, but ~ 로 공감 쿠션 깔기',
          '데이터·사용자 영향에 근거해 대안을 설득하고 합의점(middle ground) 찾기'
        ],
        legend: [],
        steps: [
          {
            short: '공감 쿠션 반박 공식',
            badge: 'PERSUASION',
            badgeTone: 'violet',
            title: '"맞는 말씀인데, 한 가지 우려되는 점은…" Yes-And 쿠션 전략',
            body: '<p>회의에서 의견이 다를 때 바로 <code>No, that won\'t work</code>라고 반박하면 논쟁이 감정싸움으로 번집니다. 먼저 <span class="term">That makes sense, though one thing to consider is ~</span> 또는 <span class="term">I see where you\'re coming from</span>(어떤 취지인지 이해해요)으로 공감 쿠션을 깔아 주면 상대가 내 대안을 열린 마음으로 듣게 됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '"but" 대신 "though"나 "and at the same time" 쓰기',
              text: '심리적으로 "but"은 앞의 칭찬을 지우는 효과가 있습니다. "That makes sense, though..."처럼 though를 쓰면 훨씬 부드럽고 협력적으로 들립니다.'
            },
            changes: [
              { type: 'del', text: 'I disagree with that idea. (대립 구도 형성)' },
              { type: 'add', text: 'I see where you\'re coming from, though one thing to watch out for is ~' }
            ],
            paper: 'Roger Fisher & William Ury (1981), Getting to Yes (하버드 협상 프로젝트) — 사람과 문제를 분리하고 상대의 관점을 먼저 인정할 때 합의 도출 확률이 극대화됩니다.',
            hud: [
              { label: '상황', value: '기술 설계 방향 토론', level: 'good' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 패턴', value: 'That makes sense, though ~', level: 'good' }
            ],
            english: {
              situation: '기술 설계 리뷰에서 상대방의 제안에 공감하며 더 나은 대안을 설득하기',
              level: 'B2',
              lines: [
                { speaker: 'Engineer (A)', role: 'A', en: 'I was thinking of storing all user progress only in localStorage to keep the launch super fast.', ko: '출시를 아주 빠르게 하려고 사용자 진도를 그냥 localStorage에만 저장하면 어떨까 했어요.' },
                { speaker: 'You (B)', role: 'B', en: 'That makes sense for a quick prototype, though one thing to consider is users switching between mobile and desktop.', ko: '빠른 프로토타입으로는 일리가 있네요. 다만 모바일과 데스크톱을 오가는 사용자도 고려해 봐야 할 것 같아요.', keyPhrase: 'That makes sense, though ~' },
                { speaker: 'Engineer (A)', role: 'A', en: "True, losing progress on a new device would be frustrating. Wouldn't a backend slow us down, though?", ko: '맞아요, 새 기기에서 진도가 날아가면 답답하겠네요. 그래도 백엔드를 붙이면 일정이 느려지지 않을까요?' },
                { speaker: 'You (B)', role: 'B', en: 'I hear you. How about a middle ground: local-first for instant UX, plus a lightweight sync API we can ship in two days?', ko: '무슨 말씀인지 알아요. 절충안은 어떨까요? 즉각적인 UX를 위해 로컬 우선으로 가되, 이틀이면 붙이는 가벼운 동기화 API를 더하는 거죠.', keyPhrase: 'I hear you / middle ground' }
              ],
              patterns: [
                {
                  pattern: 'That makes sense, though one thing to consider is [관점].',
                  meaning: '일리가 있네요, 다만 한 가지 고려할 점은 [관점]입니다.',
                  examples: [
                    { en: 'Good point, though we should watch out for cold-start latency.', ko: '좋은 지적이에요, 다만 콜드 스타트 지연을 주의해야 합니다.' },
                    { en: "I see where you're coming from, though it might increase maintenance cost.", ko: '어떤 의도인지 알겠어요, 다만 유지보수 비용이 늘어날 수 있어요.' }
                  ]
                },
                {
                  pattern: 'How about a middle ground: [절충안]?',
                  meaning: '절충안으로 [절충안]은 어떨까요?',
                  examples: [
                    { en: 'Could we find a middle ground that ships this week?', ko: '이번 주 안에 출시할 수 있는 절충안을 찾아볼 수 있을까요?' },
                    { en: 'I hear your concern—what if we test it with 10% of traffic first?', ko: '우려하시는 바 알겠어요—먼저 트래픽 10%에만 테스트해 보면 어떨까요?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"어떤 취지인지 이해합니다만, 보안 측면도 고려해야 해요"에서 공감을 나타내는 관용 표현은?',
                blankEn: "I see where you're _____ from, though we also need to consider security.",
                answer: 'coming',
                options: ['coming', 'going', 'looking', 'standing'],
                explanation: '"I see where you\'re coming from"은 상대의 입장·배경 논리를 이해한다는 뜻을 전하는 최고의 공감 쿠션 표현입니다.'
              }
            }
          },
          {
            short: '근거 기반 설득 & 범위 조정',
            badge: 'NEGOTIATE',
            badgeTone: 'blue',
            title: '무리한 요청(Scope Creep)을 데이터로 부드럽게 쳐내는 법',
            body: '<p>마감 직전에 추가 기능이 쏟아질 때 무조건 <code>No</code>라고 하면 비협조적으로 보입니다. 대신 <b>트레이드오프(시간 vs 범위)</b>를 선택지로 돌려주세요: <span class="term">We can definitely do that, if we push the launch by three days</span> 또는 <span class="term">To hit our Friday deadline, I\'d recommend keeping this for phase two</span>.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '설득력 있는 "Yes, if..." 화법',
              text: '"안 됩니다(No)" 대신 "할 수 있습니다, 대신 A와 B 중 무엇을 우선할까요?(Yes, if...)"로 말하면 주도권과 협업 평판을 동시에 지킵니다.'
            },
            changes: [
              { type: 'add', text: '범위 조정: To stay on track for Friday, let\'s move X to Phase 2.' },
              { type: 'add', text: '선택권 제시: Which one is higher priority right now — speed or scope?' }
            ],
            paper: 'Chris Voss (2016), Never Split the Difference — 상대에게 "어떻게(How) / 어느 쪽(Which)" 선택 질문을 던지면 반발 없이 현실적인 합의를 이끌어낼 수 있습니다.',
            hud: [
              { label: '상황', value: '출시 직전 기능 추가 협상', level: 'warn' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 패턴', value: 'To stay on track / Phase 2', level: 'good' }
            ],
            english: {
              situation: '출시 이틀 전 들어온 추가 기능 요청을 부드럽게 다음 페이즈로 조정하기',
              level: 'B2',
              lines: [
                { speaker: 'Stakeholder (A)', role: 'A', en: 'Could we also squeeze in PDF export before Friday\'s launch?', ko: '금요일 출시 전에 PDF 내보내기 기능도 같이 좀 밀어 넣을 수 있을까요?', keyPhrase: 'squeeze in' },
                { speaker: 'You (B)', role: 'B', en: "I'd love to have PDF export too! Just to be transparent about the trade-off, adding it now would push QA back by at least two days.", ko: '저도 PDF 내보내기가 있으면 정말 좋겠어요! 다만 트레이드오프를 투명하게 말씀드리면, 지금 넣으면 QA가 최소 이틀은 밀리게 됩니다.', keyPhrase: 'transparent about the trade-off' },
                { speaker: 'You (B)', role: 'B', en: 'To stay on track for Friday, I would recommend shipping the core flow first and rolling out PDF export in Phase 2 next week.', ko: '금요일 일정을 지키려면 핵심 흐름을 먼저 출시하고 PDF 내보내기는 다음 주 2단계로 내보내는 걸 추천합니다.', keyPhrase: 'stay on track / Phase 2' },
                { speaker: 'Stakeholder (A)', role: 'A', en: 'That makes complete sense—hitting Friday matters more. Let us put PDF export at the top of next week\'s sprint.', ko: '완전히 맞는 말씀이네요—금요일 출시가 더 중요해요. PDF 내보내기는 다음 주 스프린트 최상단에 두죠.' }
              ],
              patterns: [
                {
                  pattern: 'Just to be transparent about the trade-off, [영향].',
                  meaning: '트레이드오프를 투명하게 공유드리면, [영향]이 생깁니다.',
                  examples: [
                    { en: 'Just to be transparent, taking this on will delay the mobile fix.', ko: '투명하게 말씀드리면, 이걸 맡으면 모바일 수정이 지연됩니다.' },
                    { en: 'We can do either A or B this week—which is higher priority?', ko: '이번 주에 A나 B 중 하나는 가능합니다—어느 쪽이 우선순위인가요?' }
                  ]
                },
                {
                  pattern: 'To stay on track for [일정], I recommend [제안].',
                  meaning: '[일정]을 맞추기 위해서는 [제안]하는 것을 권장합니다.',
                  examples: [
                    { en: 'To stay on track for Q3, let us freeze new features today.', ko: '3분기 일정을 지키기 위해 오늘부로 신규 기능 추가를 동결하죠.' },
                    { en: "Let's park that idea for Phase 2.", ko: '그 아이디어는 2단계 과제로 잠시 보류해 두죠.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"금요일 마감 일정을 차질 없이 지키기 위해 핵심 기능부터 출시하죠"에서 빈칸은?',
                blankEn: 'To stay on _____ for Friday, let us ship the core features first.',
                answer: 'track',
                options: ['track', 'line', 'path', 'way'],
                explanation: '"stay on track"은 예정된 일정·목표에서 벗어나지 않고 순조롭게 진행한다는 비즈니스 필수 표현입니다.'
              }
            }
          }
        ]
      },
      {
        id: 'eng-5-4-qa',
        unit: '5-4',
        title: '까다로운 Q&A 즉흥 대응 & 당장 모를 때 프로답게 팔로업하기',
        subtitle: '발표·미팅 중 예상치 못한 날카로운 질문을 받아도 흔들리지 않고 신뢰를 지키는 대응 전략',
        tags: [{ text: 'Q&A 대응', tone: 'blue' }, { text: '위기 관리', tone: 'violet' }],
        goals: [
          '질문 의도를 확인·요약(Just to make sure I understood)하며 생각할 시간 5초 벌기',
          '당장 모르는 수치·정보를 억지로 지어내지 않고 프로답게 팔로업(circle back)하기'
        ],
        legend: [],
        steps: [
          {
            short: '예상 밖 질문 받아치기',
            badge: 'Q&A',
            badgeTone: 'blue',
            title: '까다로운 질문이 날아왔을 때: 칭찬 → 재확인 → 핵심 답변 3단계',
            body: '<p>어려운 질문을 받으면 당황해서 곧바로 횡설수설하기 쉽습니다. 먼저 <span class="term">That\'s a really great question</span>으로 2초 숨을 고르고, <span class="term">Just to make sure I understood your question correctly, you\'re asking about ~?</span>로 핵심을 짚으면 질문 의도도 정확히 파악하고 답변 정리 시간도 벌 수 있습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '질문이 길고 복잡할 때 최고의 방어막',
              text: '상대가 3가지 질문을 한꺼번에 쏟아냈다면 "There are a couple of great points there—let me address them one by one"이라고 쪼개서 답하세요.'
            },
            changes: [
              { type: 'add', text: '시간 벌기 & 확인: That\'s a great question. Just to make sure I understood...' },
              { type: 'add', text: '쪼개서 답변: Let me break that down into two parts.' }
            ],
            paper: 'CEFR B2–C1 — 예기치 못한 청중의 질문에 즉흥적으로 반응하고, 모호한 질문을 명료화(Clarification)하는 능력이 고급 비즈니스 소통의 척도입니다.',
            hud: [
              { label: '상황', value: '발표 후 임원 Q&A 세션', level: 'warn' },
              { label: 'CEFR', value: 'B2', level: 'neutral' },
              { label: '핵심 패턴', value: 'make sure I understood / break down', level: 'good' }
            ],
            english: {
              situation: '발표 종료 후 확장성과 보안에 관한 복합 질문을 침착하게 정리해 답하기',
              level: 'B2',
              lines: [
                { speaker: 'Director (A)', role: 'A', en: 'Interesting results, but how does this caching layer behave if traffic spikes 10x during a campaign, and what about stale data?', ko: '흥미로운 결과네요. 그런데 캠페인 중 트래픽이 10배 폭주하면 이 캐시 계층이 어떻게 버티나요? 그리고 오래된 데이터(stale data) 문제는요?' },
                { speaker: 'You (B)', role: 'B', en: "That's a really great question. Let me break that down into two parts—traffic spikes first, and then data freshness.", ko: '정말 좋은 질문입니다. 두 부분으로 나누어 답변드릴게요—먼저 트래픽 급증, 그다음 데이터 신선도입니다.', keyPhrase: 'break that down into two parts' },
                { speaker: 'You (B)', role: 'B', en: 'For spikes, the edge layer absorbs read traffic directly so our origin DB stays flat. For freshness, we trigger instant invalidation on every write.', ko: '트래픽 급증의 경우 엣지 계층이 읽기 요청을 직접 흡수해 원본 DB 부하가 일정하게 유지됩니다. 신선도는 쓰기가 발생할 때마다 즉시 무효화를 실행합니다.', keyPhrase: 'For [A] ... For [B] ...' },
                { speaker: 'Director (A)', role: 'A', en: 'Clear and solid. Thanks for walking through that!', ko: '명쾌하고 탄탄하네요. 잘 설명해 줘서 고마워요!' }
              ],
              patterns: [
                {
                  pattern: 'Let me break that down into [two / three] parts.',
                  meaning: '그 질문은 두/세 부분으로 나누어 답변드리겠습니다.',
                  examples: [
                    { en: 'There are two sides to that—let me tackle the cost part first.', ko: '그건 두 가지 측면이 있는데, 비용 부분부터 말씀드릴게요.' },
                    { en: 'Does that answer your question, or would you like me to go deeper?', ko: '질문에 답이 되었을까요, 아니면 더 깊이 설명해 드릴까요?' }
                  ]
                },
                {
                  pattern: 'Just to make sure I understood correctly, are you asking about ~?',
                  meaning: '제가 정확히 이해했는지 확인차 여쭙는데, ~에 대해 물으시는 건가요?',
                  examples: [
                    { en: 'Just to clarify, are you referring to the mobile app or web?', ko: '명확히 하자면, 모바일 앱을 말씀하시는 건가요, 웹인가요?' },
                    { en: 'To make sure I address the right thing, you mean the Q4 budget, right?', ko: '정확한 부분에 답해드리기 위해 확인하면, 4분기 예산 말씀이시죠?' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"그 질문은 두 부분으로 나누어서 답변드리겠습니다"를 발표 표현으로 완성하면?',
                blankEn: 'Let me _____ that down into two parts.',
                answer: 'break',
                options: ['break', 'cut', 'slice', 'drop'],
                explanation: '"break [something] down into ~"는 복잡한 주제나 질문을 이해하기 쉽게 조각내어 설명할 때 쓰는 핵심 표현입니다.'
              }
            }
          },
          {
            short: '모를 때 프로답게 팔로업',
            badge: 'FOLLOW-UP',
            badgeTone: 'amber',
            title: '"I don\'t know" 금지! 모를수록 신뢰를 얻는 "Circle back" 공식',
            body: '<p>정확한 수치나 타 팀 이슈를 모를 때 억지로 추측하거나 <code>I don\'t know</code>라고 끝내면 신뢰가 떨어집니다. 대신 <b>1) 솔직히 인정(<span class="term">I don\'t have the exact numbers off the top of my head</span>) → 2) 구체적 확인 약속(<span class="term">Let me double-check and circle back by 3 PM</span>)</b>으로 말하면 오히려 책임감 있는 프로로 보입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '구체적인 시점을 꼭 붙여야 진짜 프로!',
              text: '그냥 "I\'ll get back to you"보다 "I\'ll follow up in Slack by end of day"(오늘 퇴근 전까지 슬랙으로 공유드릴게요)처럼 채널과 기한을 못 박아 주세요.'
            },
            changes: [
              { type: 'del', text: 'I don\'t know. (무책임하게 들림)' },
              { type: 'add', text: 'I don\'t have that off the top of my head — let me check and circle back by EOD.' }
            ],
            paper: 'Chris Anderson (2016), TED Talks — 모르는 사실에 대해 투명하게 인정하고 후속 검증을 약속하는 태도가 추측성 답변보다 청중 신뢰도를 훨씬 높입니다.',
            hud: [
              { label: '상황', value: '즉답 불가 질문 팔로업', level: 'good' },
              { label: 'CEFR', value: 'B2-C1', level: 'neutral' },
              { label: '핵심 패턴', value: 'off the top of my head / circle back', level: 'good' }
            ],
            english: {
              situation: '세부 비용 수치를 당장 기억하지 못할 때 프로답게 확인 및 팔로업 약속하기',
              level: 'B2-C1',
              lines: [
                { speaker: 'VP (A)', role: 'A', en: 'Do you happen to know the exact monthly bandwidth cost per thousand users in Europe?', ko: '혹시 유럽 지역 사용자 천 명당 정확한 월 대역폭 비용을 알고 계시나요?' },
                { speaker: 'You (B)', role: 'B', en: "I don't have the exact figure off the top of my head, and I don't want to guess and give you inaccurate data.", ko: '지금 당장 머릿속에 정확한 수치가 떠오르지는 않는데요, 추측해서 부정확한 데이터를 드리고 싶지 않습니다.', keyPhrase: 'off the top of my head' },
                { speaker: 'You (B)', role: 'B', en: "Let me double-check the billing dashboard and circle back with you in Slack by 3 PM today.", ko: '청구 대시보드를 정확히 확인한 뒤 오늘 오후 3시까지 슬랙으로 다시 공유드리겠습니다.', keyPhrase: 'double-check / circle back' },
                { speaker: 'VP (A)', role: 'A', en: 'Appreciate the accuracy—no rush, end of day works great.', ko: '정확하게 챙겨주니 좋네요—급하지 않으니 오늘 퇴근 전까지만 보내주세요.' }
              ],
              patterns: [
                {
                  pattern: "I don't have [정보] off the top of my head.",
                  meaning: '지금 당장 머릿속에 [정보]가 정확히 떠오르지는 않네요.',
                  examples: [
                    { en: "Off the top of my head, it's around 15%, but let me verify.", ko: '어림잡아 15% 정도였던 것 같은데, 정확히 확인해 볼게요.' },
                    { en: "I don't know the exact date off the top of my head.", ko: '정확한 날짜가 지금 바로 기억나지는 않네요.' }
                  ]
                },
                {
                  pattern: "Let me check and circle back / get back to you by [시점].",
                  meaning: '확인해 보고 [시점]까지 다시 회신드리겠습니다.',
                  examples: [
                    { en: "I'll loop in the infra team and circle back tomorrow morning.", ko: '인프라 팀도 함께 확인해서 내일 오전 중으로 공유드릴게요.' },
                    { en: "That's slightly outside my scope, so let me connect you with Jake.", ko: '제 담당 범위를 살짝 벗어나서, 제이크 님과 연결해 드릴게요.' }
                  ]
                }
              ],
              quiz: {
                promptKo: '"지금 당장 머릿속에 정확한 숫자가 떠오르진 않네요"를 원어민 관용구로 완성하면?',
                blankEn: "I don't have the exact number off the _____ of my head.",
                answer: 'top',
                options: ['top', 'tip', 'front', 'edge'],
                explanation: '"off the top of my head"는 자료를 찾아보지 않고 지금 당장 기억나는 대로 말한다는 뜻의 최고 빈도 구어 관용구입니다.'
              }
            }
          }
        ]
      }
    ]
  }
];
