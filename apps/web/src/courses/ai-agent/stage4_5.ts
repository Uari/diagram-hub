import type { CourseModule } from '@diagram-hub/shared';

export const aiStage4_5: CourseModule[] = [
  {
    id: 'ai-m4',
    code: 'Stage 4',
    title: '메모리 계층 & 컨텍스트 엔지니어링',
    color: '#0891b2',
    lessons: [
      {
        id: 'ai-4-1-memory',
        unit: '4-1',
        title: '단기(Working) vs 장기(Episodic · Semantic · Procedural) 메모리 설계',
        subtitle: '어제 대화와 사용자 선호, 성공한 문제 해결 절차까지 기억하는 인간형 4계층 에이전트 메모리 아키텍처',
        tags: [
          { text: '메모리 설계', tone: 'blue' },
          { text: '장기 기억', tone: 'violet' }
        ],
        goals: [
          'Working(단기) 메모리와 장기 메모리 3종(Episodic · Semantic · Procedural)의 역할 구분',
          '대화 종료 후 백그라운드 추출기(Memory Extractor)로 장기 기억을 저장·인출하는 흐름 파악',
          '오래된 기억과 새 사실이 충돌할 때 덮어쓰기(Upsert)·감쇠(Decay)로 기억을 최신화하는 방법 습득'
        ],
        legend: [
          { kind: 'data', label: '대화 · 작업 맥락' },
          { kind: 'signal', label: '장기 기억 추출/검색' },
          { kind: 'ok', label: '개인화된 맥락 주입' }
        ],
        steps: [
          {
            short: '4대 메모리 계층',
            badge: 'TAXONOMY',
            badgeTone: 'blue',
            title: '에이전트 기억은 인지과학처럼 4종류로 나누어 저장해야 꼬이지 않습니다',
            body: '<p>모든 과거 대화를 통째로 DB에 쌓아두면 검색할 때 잡음만 쏟아집니다. 인지 아키텍처(CoALA 프레임워크)는 에이전트 메모리를 <b>단기 작업 기억(Working Memory = 현재 컨텍스트 창)</b>과 3종의 <b>장기 기억(Long-Term Memory)</b>으로 나눕니다.</p><p>① <span class="term">Semantic(의미 기억)</span>: "사용자는 TypeScript와 간결한 답을 선호" 같은 사실·프로필, ② <span class="term">Episodic(일화 기억)</span>: "지난주 배포 시 타임아웃을 이렇게 해결함" 같은 과거 경험, ③ <span class="term">Procedural(절차 기억)</span>: 개선된 시스템 프롬프트·스킬·규칙입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유',
              text: 'Working Memory는 지금 책상 위 메모지, Semantic은 주소록/프로필 카드, Episodic은 업무 일기장, Procedural은 몸에 밴 매뉴얼(자전거 타는 법)과 같습니다.'
            },
            changes: [
              { type: 'add', text: 'Working · Semantic · Episodic · Procedural 4계층 메모리 저장소 분리' },
              { type: 'del', text: '원시 채팅 로그 전체를 구분 없이 벡터 DB에 밀어 넣던 단순 방식 탈피' }
            ],
            paper: '<b>핵심 논문:</b> Sumers et al. (2024), <i>Cognitive Architectures for Language Agents (CoALA)</i> (TMLR 2024)',
            hud: [
              { label: '단기(Working)', value: '현재 컨텍스트 창', level: 'neutral' },
              { label: 'Semantic/Episodic', value: '프로필 · 과거 경험 DB', level: 'good' },
              { label: 'Procedural', value: '규칙 · 스킬 파일', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'work',
                  x: 24,
                  y: 118,
                  w: 225,
                  h: 192,
                  tone: 'violet',
                  pulse: true,
                  title: 'Working Memory (단기)',
                  sub: '현재 세션 컨텍스트 윈도우',
                  badge: 'RAM',
                  badgeTone: 'violet',
                  lines: ['• 현재 턴 대화 + 도구 결과', '• 장기 기억에서 필요한 것만', '  선별해 로드(Load)함']
                },
                {
                  id: 'sem',
                  x: 330,
                  y: 38,
                  w: 462,
                  h: 98,
                  tone: 'blue',
                  title: '① Semantic Memory (사실 · 프로필 · 지식)',
                  sub: 'Key-Value / Graph / Vector 저장',
                  badge: 'FACTS',
                  badgeTone: 'blue',
                  lines: ['• "선호 언어: TypeScript", "운영 서버: OCI ARM64", "사내 정책"']
                },
                {
                  id: 'epi',
                  x: 330,
                  y: 162,
                  w: 462,
                  h: 98,
                  tone: 'green',
                  title: '② Episodic Memory (과거 경험 · 성공/실패 사례)',
                  sub: '타임스탬프 + 요약 사례 Few-Shot 인출',
                  badge: 'EPISODES',
                  badgeTone: 'green',
                  lines: ['• "3월 장애 때 커넥션 풀 증설로 해결함", "Reflexion 오답 노트"']
                },
                {
                  id: 'proc',
                  x: 330,
                  y: 286,
                  w: 462,
                  h: 98,
                  tone: 'amber',
                  title: '③ Procedural Memory (절차 · 스킬 · 규칙)',
                  sub: '버전 관리되는 프롬프트 · SKILL.md · 도구 레시피',
                  badge: 'SKILLS',
                  badgeTone: 'amber',
                  lines: ['• "PR 리뷰 시 보안·성능·테스트 3단계 순서로 점검한다"']
                }
              ],
              wires: [
                { id: 'm1', d: 'M 249 168 C 290 168 290 87 330 87', style: 'normal' },
                { id: 'm2', d: 'M 249 211 L 330 211', style: 'ok' },
                { id: 'm3', d: 'M 249 258 C 290 258 290 335 330 335', style: 'warn' }
              ],
              packets: [
                { wire: 'm1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'm2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'm3', kind: 'signal', count: 2, speed: 0.36 }
              ]
            }
          },
          {
            short: '기억 추출 & 인출',
            badge: 'PIPELINE',
            badgeTone: 'violet',
            title: '매 턴 비동기 추출기(Background Extractor)가 핵심 사실만 골라 저장합니다',
            body: '<p>사용자에게 응답하는 메인 경로(Hot Path)에서 장기 기억을 정리하면 응답이 느려집니다. 실전에서는 <b>응답을 먼저 스트리밍으로 보낸 뒤, 백그라운드 경량 모델</b>이 대화에서 "저장할 가치가 있는 새로운 사실·선호·결정"만 뽑아 DB에 기록합니다.</p><p>반대로 새 세션이 열릴 때는 사용자 질문과 관련도 높은 기억 3~5건만 검색해 시스템 프롬프트 하단 <code>&lt;user_memory&gt;</code> 블록에 깔끔하게 주입합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '핫 패스(Hot Path) vs 백그라운드 분리',
              text: '"지금 꼭 기억해 둬!"처럼 사용자가 명시적으로 요청할 때만 도구(Hot Path)로 즉시 저장하고, 암묵적 선호 학습은 턴 종료 후 비동기(Background)로 처리해야 체감 속도가 빠릅니다.'
            },
            changes: [
              { type: 'add', text: '비동기 Memory Extractor 파이프라인으로 응답 지연 0ms 유지' },
              { type: 'add', text: '세션 시작 시 관련 기억 Top-5 선별 인출 및 구조화 주입' }
            ],
            hud: [
              { label: '쓰기 경로', value: '비동기 백그라운드 추출', level: 'good' },
              { label: '읽기 경로', value: '질문 기반 Top-5 인출', level: 'good' },
              { label: '응답 지연 영향', value: '최소화 (< 50ms)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'chat',
                  x: 24,
                  y: 120,
                  w: 205,
                  h: 185,
                  tone: 'blue',
                  title: '사용자 ↔ 에이전트 대화',
                  sub: '실시간 스트리밍 응답 완료',
                  badge: 'HOT PATH',
                  badgeTone: 'blue',
                  lines: ['• "난 앞으로 Python 대신', '•  TypeScript만 쓸 거야"']
                },
                {
                  id: 'ext',
                  x: 295,
                  y: 52,
                  w: 225,
                  h: 138,
                  tone: 'violet',
                  pulse: true,
                  title: '비동기 메모리 추출기',
                  sub: '경량 모델이 핵심 사실만 필터링',
                  badge: 'ASYNC WRITE',
                  badgeTone: 'violet',
                  lines: ['• 잡담 무시 · 영속 사실만 추출', '• {key:"lang", val:"TypeScript"}']
                },
                {
                  id: 'db',
                  x: 584,
                  y: 112,
                  w: 210,
                  h: 198,
                  tone: 'green',
                  pulse: true,
                  title: '장기 메모리 저장소',
                  sub: 'SQL/KV + Vector 하이브리드',
                  badge: 'MEMORY DB',
                  badgeTone: 'green',
                  lines: ['• 사용자 ID별 격리 저장', '• 타임스탬프 · 중요도 점수', '• 다음 세션 시작 시 자동 인출']
                },
                {
                  id: 'ret',
                  x: 295,
                  y: 235,
                  w: 225,
                  h: 138,
                  tone: 'sand',
                  title: '다음 세션 맥락 주입',
                  sub: '관련 기억 3~5건만 선별 로드',
                  badge: 'READ',
                  badgeTone: 'amber',
                  lines: ['• <user_memory> 블록 삽입', '• 매번 설명 안 해도 척척 대응']
                }
              ],
              wires: [
                { id: 'me1', d: 'M 229 175 C 262 175 262 121 295 121', style: 'normal', label: '비동기', labelX: 262, labelY: 134 },
                { id: 'me2', d: 'M 520 121 C 552 121 552 175 584 175', style: 'ok', label: '저장', labelX: 552, labelY: 136 },
                { id: 'me3', d: 'M 584 248 C 552 248 552 304 520 304', style: 'ok', label: '인출', labelX: 552, labelY: 288 },
                { id: 'me4', d: 'M 295 304 C 262 304 262 248 229 248', style: 'warn', label: '주입', labelX: 262, labelY: 288 }
              ],
              packets: [
                { wire: 'me1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'me2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'me3', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'me4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '기억 충돌 & 최신성',
            badge: 'CONSOLIDATION',
            badgeTone: 'green',
            title: '기억은 "추가(Append)"만 하면 모순이 쌓입니다 — 갱신(Upsert)과 망각이 필요합니다',
            body: '<p>지난달엔 "서울 거주"였는데 이번 달에 "부산으로 이사했다"고 말했다면, 두 기억이 동시에 검색될 때 에이전트가 혼란에 빠집니다. 따라서 저장 전 <b>기존 유사 기억을 조회해 ADD / UPDATE / DELETE / NOOP 4가지 중 하나를 판정</b>하는 메모리 통합(Consolidation) 단계가 필수입니다.</p><p>또한 인출 시에는 단순 의미 유사도만 보지 말고 <span class="term">유사도 + 최신성(Recency Decay) + 중요도</span>를 합산해 오래된 잡다한 기억은 자연스럽게 뒤로 밀려나게 설계합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '프라이버시 & 삭제권 설계',
              text: '사용자가 "내가 방금 말한 비밀번호/개인정보 잊어줘"라고 요청할 수 있도록, 기억 목록 조회·수정·삭제 UI와 민감 정보(PII) 자동 저장 금지 필터를 반드시 포함해야 합니다.'
            },
            changes: [
              { type: 'add', text: '저장 전 기존 기억 비교 → ADD / UPDATE / DELETE 충돌 해소 로직 구현' },
              { type: 'add', text: '시간 감쇠(Recency Decay) 가중치 및 PII 저장 차단 필터 적용' }
            ],
            paper: '<b>핵심 연구:</b> Park et al. (2023), <i>Generative Agents: Interactive Simulacra of Human Behavior</i> (UIST 2023 — Recency · Importance · Relevance)',
            hud: [
              { label: '충돌 해소', value: 'ADD / UPDATE / DELETE', level: 'good' },
              { label: '인출 점수', value: '유사도+최신성+중요도', level: 'good' },
              { label: '개인정보 보호', value: 'PII 자동 필터 · 삭제권', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'newf',
                  x: 24,
                  y: 120,
                  w: 200,
                  h: 185,
                  tone: 'blue',
                  title: '새로 추출된 사실',
                  sub: '방금 대화에서 포착',
                  badge: 'NEW FACT',
                  badgeTone: 'blue',
                  lines: ['• "부산으로 이사 완료"', '• 2026-04-12 기록']
                },
                {
                  id: 'rec',
                  x: 288,
                  y: 105,
                  w: 235,
                  h: 215,
                  tone: 'violet',
                  pulse: true,
                  title: '메모리 통합 판정기',
                  sub: '기존 기억("서울 거주")과 대조',
                  badge: 'RECONCILE',
                  badgeTone: 'violet',
                  lines: ['• 충돌 감지: 거주지 변경!', '• 판정: UPDATE (덮어쓰기)', '• 과거 기억은 archived 처리', '• PII(카드번호 등)는 즉시 폐기']
                },
                {
                  id: 'clean',
                  x: 586,
                  y: 115,
                  w: 208,
                  h: 195,
                  tone: 'green',
                  pulse: true,
                  title: '모순 없는 최신 기억',
                  sub: '단일 진실 소스(SSOT) 유지',
                  badge: 'CONSISTENT',
                  badgeTone: 'green',
                  lines: ['• 현재 거주지: 부산 (신뢰도 높음)', '• 시간 감쇠로 오래된 잡음 자동 축소']
                }
              ],
              wires: [
                { id: 'mc1', d: 'M 224 212 L 288 212', style: 'normal', label: '대조', labelX: 256, labelY: 196 },
                { id: 'mc2', d: 'M 523 212 L 586 212', style: 'ok', label: 'Upsert', labelX: 554, labelY: 196 }
              ],
              packets: [
                { wire: 'mc1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'mc2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-4-2-compaction',
        unit: '4-2',
        title: '긴 세션 생존술: 컨텍스트 압축(Compaction) · 요약 · 도구 출력 트리밍',
        subtitle: '20턴이 넘는 긴 코딩·리서치 세션에서 지능 저하(Context Rot)와 한도 초과를 막는 컨텍스트 엔지니어링',
        tags: [
          { text: 'Context Engineering', tone: 'violet' },
          { text: '압축 · 트리밍', tone: 'mint' }
        ],
        goals: [
          'Lost in the Middle 현상과 컨텍스트가 길어질수록 추론력이 떨어지는 Context Rot 이해',
          '오래된 도구 출력만 선택적으로 접는 Pruning/Trimming과 구조화 요약(Compaction) 설계',
          '긴 중간 산출물을 파일/외부 스크래치패드로 오프로딩하는 패턴 습득'
        ],
        legend: [
          { kind: 'bad', label: '컨텍스트 비대화 / 부패' },
          { kind: 'signal', label: '트리밍 & 구조화 압축' },
          { kind: 'ok', label: '고밀도 핵심 문맥 유지' }
        ],
        steps: [
          {
            short: '컨텍스트 부패(Rot)',
            badge: 'PROBLEM',
            badgeTone: 'red',
            title: '컨텍스트 창이 200K라도 100K를 채우는 순간 지능과 속도가 급락합니다',
            body: '<p>모델 스펙에 "200K / 1M 컨텍스트 지원"이라고 적혀 있어도, 실제로 50~70% 이상 잡다한 로그와 15턴 전 도구 출력으로 채우면 <span class="term">Lost in the Middle(중간 정보 망각)</span>과 <b>Context Rot(컨텍스트 부패)</b>이 발생합니다.</p><p>오래된 에러 로그와 이미 수정된 옛날 코드가 남아 있으면 모델이 과거의 틀린 상태를 현재 상태로 착각해 똑같은 실수를 되풀이합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '컨텍스트 엔지니어링의 제1법칙',
              text: '"가능한 많이 넣는 것"이 아니라 "지금 이 턴의 결정에 필요한 최소·최고 신호(High-Signal) 토큰만 남기는 것"이 프로 에이전트 설계의 핵심입니다.'
            },
            changes: [
              { type: 'del', text: '컨텍스트 한도에 부딪힐 때까지 무제한으로 메시지를 쌓아두던 방식 폐기' },
              { type: 'add', text: '컨텍스트 점유율 임계치(예: 60~70%) 모니터링 도입' }
            ],
            paper: '<b>핵심 연구:</b> Liu et al. (2023), <i>Lost in the Middle</i> (TACL 2024) & Anthropic (2025), <i>Effective Context Engineering for AI Agents</i>',
            hud: [
              { label: '위험 구간', value: '한도의 70% 이상 점유', level: 'bad' },
              { label: '발생 증상', value: '규칙 망각 · 비용 O(N²)', level: 'bad' },
              { label: '권장 대응', value: '선제적 트리밍 + 압축', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 't1',
                  x: 24,
                  y: 52,
                  w: 225,
                  h: 315,
                  tone: 'amber',
                  title: '25턴 누적 컨텍스트',
                  sub: '총 142,000 토큰 비대화',
                  badge: 'BLOATED',
                  badgeTone: 'red',
                  lines: [
                    '• [시작] 시스템 규칙 (잘 기억)',
                    '• [중간 1] 12KB HTML 원문',
                    '• [중간 2] 옛날 에러 로그 30KB',
                    '• [중간 3] 이미 폐기된 코드 20KB',
                    '• [중간 4] 중요한 결정 사항 ← 묻힘!',
                    '• [끝] 최근 사용자 질문'
                  ]
                },
                {
                  id: 'rot',
                  x: 312,
                  y: 112,
                  w: 215,
                  h: 196,
                  tone: 'red',
                  pulse: 'bad',
                  title: 'Lost in the Middle',
                  sub: '어텐션 희석 & Context Rot',
                  badge: 'DEGRADED',
                  badgeTone: 'red',
                  lines: ['• 중간 핵심 제약사항 놓침', '• 과거 실패 로그에 끌려감', '• 턴당 비용·TTFT 지연 폭증']
                },
                {
                  id: 'res',
                  x: 588,
                  y: 112,
                  w: 206,
                  h: 196,
                  tone: 'red',
                  title: '세션 후반 지능 급락',
                  sub: '할루시네이션 · 한도 초과 에러',
                  badge: 'FAILURE',
                  badgeTone: 'red',
                  lines: ['• "아까 안 된다고 했는데 또 시도"', '• ContextLengthExceeded 크래시']
                }
              ],
              wires: [
                { id: 'cr1', d: 'M 249 210 L 312 210', style: 'bad', label: '신호 희석', labelX: 280, labelY: 194 },
                { id: 'cr2', d: 'M 527 210 L 588 210', style: 'bad', label: '품질 붕괴', labelX: 557, labelY: 194 }
              ],
              packets: [
                { wire: 'cr1', kind: 'bad', count: 3, speed: 0.4 },
                { wire: 'cr2', kind: 'bad', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '트리밍 & 압축',
            badge: 'COMPACTION',
            badgeTone: 'green',
            title: '1단계로 오래된 도구 출력을 접고(Trim), 2단계로 구조화 요약(Compact)합니다',
            body: '<p>가장 가성비 높은 첫 번째 기술은 <span class="term">도구 출력 트리밍(Tool Output Pruning)</span>입니다. 이미 3턴 전에 읽고 결론을 낸 파일 원문이나 검색 결과 JSON은 그대로 둘 필요가 없으므로 <code>"[생략됨: auth.ts 240줄 조회 완료]"</code> 한 줄로 치환합니다.</p><p>그래도 임계치(예: 65%)에 닿으면 <span class="term">구조화 압축(Compaction)</span>을 실행해 <b>① 목표 ② 완료된 결정 ③ 수정된 파일/상태 ④ 미해결 이슈</b> 4개 항목으로 정리한 요약본으로 앞선 대화를 교체합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '압축 시 절대 버리면 안 되는 것',
              text: '단순 줄글 요약은 파일 경로, 정확한 에러 코드, 사용자의 제약 조건을 날려먹기 쉽습니다. 반드시 체크리스트 템플릿(Goal / Decisions / Exact Paths & IDs / Next Steps)으로 압축하세요.'
            },
            changes: [
              { type: 'add', text: '오래된 tool_result 본문을 1줄 플레이스홀더로 치환하는 Pruning 적용' },
              { type: 'add', text: '임계치 도달 시 4단 구조화 요약(Compaction)으로 컨텍스트 70% 절감' }
            ],
            hud: [
              { label: '1단계(저비용)', value: '구 도구 출력 1줄 접기', level: 'good' },
              { label: '2단계(임계치)', value: '구조화 체크포인트 요약', level: 'good' },
              { label: '토큰 절감', value: '평균 60~80% 압축', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'raw',
                  x: 24,
                  y: 112,
                  w: 195,
                  h: 196,
                  tone: 'amber',
                  title: '100K 비대 히스토리',
                  sub: '도구 출력이 80% 차지',
                  badge: '100K TOK',
                  badgeTone: 'amber',
                  lines: ['• 과거 tool_result 14건', '• 중간 시행착오 대화 다수', '• 최근 3턴 핵심 작업']
                },
                {
                  id: 'trim',
                  x: 278,
                  y: 48,
                  w: 235,
                  h: 138,
                  tone: 'blue',
                  pulse: true,
                  title: '① Tool Output Pruning',
                  sub: '오래된 대용량 출력만 1줄 치환',
                  badge: 'CHEAP',
                  badgeTone: 'blue',
                  lines: ['• LLM 호출 0회 · 즉시 실행', '• 100K → 38K로 즉시 다이어트']
                },
                {
                  id: 'comp',
                  x: 278,
                  y: 232,
                  w: 235,
                  h: 142,
                  tone: 'violet',
                  pulse: true,
                  title: '② Structured Compaction',
                  sub: '앞선 대화를 구조화 요약으로 교체',
                  badge: 'SUMMARY',
                  badgeTone: 'violet',
                  lines: ['• 목표 · 확정 결정 · 파일 경로', '• 남은 할 일만 고밀도 보존']
                },
                {
                  id: 'clean',
                  x: 576,
                  y: 112,
                  w: 218,
                  h: 196,
                  tone: 'green',
                  pulse: true,
                  title: '22K 고밀도 컨텍스트',
                  sub: '최근 3턴 원문 + 구조화 요약',
                  badge: 'CRISP',
                  badgeTone: 'green',
                  lines: ['• 지시 준수율 회복', '• 50턴 이상 장기 작업 생존', '• API 비용 4배 절감']
                }
              ],
              wires: [
                { id: 'cp1', d: 'M 219 175 C 248 175 248 117 278 117', style: 'normal' },
                { id: 'cp2', d: 'M 395 186 L 395 232', style: 'warn', label: '초과 시', labelX: 432, labelY: 209 },
                { id: 'cp3', d: 'M 513 117 C 544 117 544 175 576 175', style: 'ok' },
                { id: 'cp4', d: 'M 513 303 C 544 303 544 245 576 245', style: 'ok' }
              ],
              packets: [
                { wire: 'cp1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'cp2', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 'cp3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'cp4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '외부 스크래치패드',
            badge: 'OFFLOADING',
            badgeTone: 'violet',
            title: '큰 데이터는 컨텍스트에 욱여넣지 말고 파일(외부 메모장)로 빼내고 "포인터"만 쥐고 있습니다',
            body: '<p>웹 크롤링 결과 50KB나 테스트 로그 3,000줄을 대화창에 직접 넣는 대신, Host가 이를 임시 파일(<code>/tmp/scratch/log_01.txt</code>)에 저장하고 에이전트에게는 <b>"저장 완료(3,000줄, 에러 4건) — 필요 시 `read_file`로 조회"</b>라는 <b>경로 포인터(Handle)</b>만 넘깁니다.</p><p>또한 에이전트 스스로 <code>NOTES.md</code>나 <code>TODO.md</code>에 계획과 체크리스트를 적어두게 하면, 컨텍스트를 압축하더라도 외부 파일에서 언제든 정확한 작업 상태를 복원할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '운영체제 가상 메모리와의 완벽한 닮은꼴',
              text: '컨텍스트 윈도우는 CPU의 RAM이고, 파일시스템(`NOTES.md`, 임시 출력 파일)은 SSD입니다. 당장 쓸 페이지 몇 장만 RAM에 올리고 나머지는 SSD에 둔 채 포인터로 불러오는 것이 OS의 정석이자 에이전트의 정석입니다.'
            },
            changes: [
              { type: 'add', text: '대용량 도구 출력을 파일로 오프로딩하고 경로+요약 포인터만 반환' },
              { type: 'add', text: '영속 작업 노트(TODO.md / progress.json) 기반 외부 상태 유지' }
            ],
            hud: [
              { label: '대용량 출력', value: '파일 저장 + 경로 반환', level: 'good' },
              { label: '작업 계획', value: '외부 NOTES/TODO 파일', level: 'good' },
              { label: '비유', value: 'OS 가상 메모리(RAM/SSD)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'big',
                  x: 24,
                  y: 120,
                  w: 205,
                  h: 185,
                  tone: 'amber',
                  title: '대용량 도구 출력',
                  sub: 'API 응답 80KB / 로그 4,000줄',
                  badge: 'HUGE DATA',
                  badgeTone: 'amber',
                  lines: ['• 그대로 넣으면 창 즉시 포화', '• Host가 자동 파일 오프로딩']
                },
                {
                  id: 'ssd',
                  x: 295,
                  y: 48,
                  w: 225,
                  h: 138,
                  tone: 'blue',
                  title: '외부 스크래치패드 (SSD)',
                  sub: '/scratch/out_12.json · TODO.md',
                  badge: 'STORAGE',
                  badgeTone: 'blue',
                  lines: ['• 원본 데이터 손실 없이 영구 보존', '• 필요 구간만 grep/read로 조회']
                },
                {
                  id: 'ptr',
                  x: 295,
                  y: 232,
                  w: 225,
                  h: 142,
                  tone: 'green',
                  pulse: true,
                  title: '컨텍스트엔 포인터만 주입',
                  sub: '50토큰 요약 + 파일 경로',
                  badge: 'POINTER',
                  badgeTone: 'green',
                  lines: ['• "80KB 저장됨 → out_12.json"', '• "ERROR 라인: 412, 899번 줄"']
                },
                {
                  id: 'ag',
                  x: 582,
                  y: 115,
                  w: 212,
                  h: 195,
                  tone: 'violet',
                  pulse: true,
                  title: '가볍고 명석한 에이전트',
                  sub: '필요할 때만 정밀 구간 호출',
                  badge: 'ON-DEMAND',
                  badgeTone: 'violet',
                  lines: ['• Just-in-Time 필요한 40줄만 열람', '• 컨텍스트 여유 80% 유지']
                }
              ],
              wires: [
                { id: 'of1', d: 'M 229 175 C 262 175 262 117 295 117', style: 'normal', label: '원본 저장', labelX: 262, labelY: 132 },
                { id: 'of2', d: 'M 229 248 C 262 248 262 303 295 303', style: 'ok', label: '요약 포인터', labelX: 262, labelY: 288 },
                { id: 'of3', d: 'M 520 303 C 551 303 551 245 582 245', style: 'ok' },
                { id: 'of4', d: 'M 582 175 C 551 175 551 117 520 117', style: 'warn', label: '부분 열람', labelX: 551, labelY: 132 }
              ],
              packets: [
                { wire: 'of1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'of2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'of3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'of4', kind: 'signal', count: 2, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-4-3-kvcache',
        unit: '4-3',
        title: '프롬프트 캐싱(KV Cache) 원리로 입력 비용·TTFT 지연 70~80% 절감',
        subtitle: '멀티턴 에이전트 비용의 대부분을 차지하는 반복 입력을 KV Cache로 재사용해 비용과 속도를 동시에 잡는 법',
        tags: [
          { text: 'Prompt Caching', tone: 'mint' },
          { text: '비용 80% 절감', tone: 'blue' }
        ],
        goals: [
          '트랜스포머 Prefill 단계의 KV(Key-Value) 행렬을 캐싱해 재계산을 건너뛰는 원리 이해',
          'Prefix 일치(Exact Prefix Match)를 깨뜨리는 흔한 실수와 캐시 친화적 프롬프트 배치법 습득'
        ],
        legend: [
          { kind: 'bad', label: '캐시 미스 (전량 재계산)' },
          { kind: 'ok', label: 'KV Cache 적중 (75~90% 할인)' }
        ],
        steps: [
          {
            short: 'KV Cache 원리',
            badge: 'PREFILL CACHE',
            badgeTone: 'blue',
            title: '매 턴 똑같은 시스템 프롬프트·도구 명세·앞선 대화를 다시 계산하지 않고 재사용합니다',
            body: '<p>에이전트가 15턴 동안 ReAct 루프를 돌면, 1~14턴의 모든 시스템 프롬프트·도구 스키마·대화 기록이 매번 다시 입력됩니다. 캐시가 없다면 GPU가 매 턴 처음부터 모든 토큰의 어텐션 <span class="term">Key-Value(KV) 텐서</span>를 다시 계산(Prefill)해야 하므로 비용이 눈덩이처럼 불어납니다.</p><p><span class="term">프롬프트 캐싱(Prompt Caching)</span>은 앞부분(Prefix)이 이전 호출과 <b>토큰 단위로 정확히 일치</b>하면 저장된 KV Cache를 그대로 재사용해 <b>입력 비용을 75~90% 절감</b>하고 첫 토큰 응답 시간(TTFT)도 극적으로 단축합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유',
              text: '100쪽짜리 소설을 읽고 101쪽을 마저 읽을 때, 캐시가 없으면 매번 1쪽부터 100쪽까지 처음부터 다시 읽어야 합니다. KV Cache는 100쪽까지 정리해 둔 "독서 노트(책갈피)"를 펼쳐두고 101쪽만 새로 읽는 것입니다.'
            },
            changes: [
              { type: 'add', text: '공통 Prefix 구간의 KV 텐서 재사용으로 Prefill 연산 스킵' },
              { type: 'mod', text: '멀티턴 에이전트 입력 토큰 비용 75~90% 절감 및 TTFT 대폭 단축' }
            ],
            paper: '<b>참고 기술 문서:</b> Anthropic Prompt Caching & OpenAI / Google Gemini Context Caching 아키텍처 가이드',
            hud: [
              { label: '입력 비용 절감', value: '캐시 적중 시 75~90%', level: 'good' },
              { label: 'TTFT 지연', value: '최대 2~5배 단축', level: 'good' },
              { label: '적중 조건', value: '앞부분(Prefix) 100% 일치', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 't1',
                  x: 24,
                  y: 52,
                  w: 352,
                  h: 138,
                  tone: 'amber',
                  title: 'Turn 1 (Cache Write · 최초 계산)',
                  sub: '[System 2K + Tools 3K + Turn1 1K]',
                  badge: 'PREFILL',
                  badgeTone: 'amber',
                  lines: ['• 전체 6K 토큰의 KV 행렬 계산', '• GPU 메모리/캐시에 스냅샷 보관 (TTL 5분+)']
                },
                {
                  id: 't2',
                  x: 24,
                  y: 230,
                  w: 220,
                  h: 145,
                  tone: 'blue',
                  title: 'Turn 10 요청 도착',
                  sub: '앞 18K 동일 + 새 1K 추가',
                  badge: 'PREFIX MATCH',
                  badgeTone: 'blue',
                  lines: ['• 앞 18K 토큰 100% 일치', '• 맨 뒤 1K(새 도구 결과)만 신규']
                },
                {
                  id: 'hit',
                  x: 304,
                  y: 222,
                  w: 225,
                  h: 162,
                  tone: 'green',
                  pulse: true,
                  title: 'KV Cache 적중 (95% Hit)',
                  sub: '18K 재계산 생략 · 1K만 Prefill',
                  badge: 'CACHE HIT',
                  badgeTone: 'green',
                  lines: ['• 18K 구간: 초저가 캐시 단가', '• 1K 구간: 일반 입력 단가', '• TTFT 지연 80% 감소']
                },
                {
                  id: 'save',
                  x: 586,
                  y: 230,
                  w: 208,
                  h: 145,
                  tone: 'violet',
                  pulse: true,
                  title: '세션 비용 4~5배 절감',
                  sub: '긴 에이전트 루프의 필수 무기',
                  badge: 'OPTIMIZED',
                  badgeTone: 'violet',
                  lines: ['• 20턴 코딩 세션도 부담 완화', '• 실시간 체감 반응성 극대화']
                }
              ],
              wires: [
                { id: 'kv1', d: 'M 244 302 L 304 302', style: 'ok', label: '일치 확인', labelX: 274, labelY: 286 },
                { id: 'kv2', d: 'M 529 302 L 586 302', style: 'ok', label: '고속 응답', labelX: 557, labelY: 286 }
              ],
              packets: [
                { wire: 'kv1', kind: 'ok', count: 3, speed: 0.44 },
                { wire: 'kv2', kind: 'ok', count: 3, speed: 0.44 }
              ]
            }
          },
          {
            short: 'Prefix 안정화 규칙',
            badge: 'CACHE DESIGN',
            badgeTone: 'green',
            title: '시스템 프롬프트 맨 앞에 "현재 시각(초)"을 넣는 순간 캐시가 100% 깨집니다',
            body: '<p>KV Cache는 <b>맨 앞 토큰부터 1토큰이라도 달라지면 그 뒤 전체가 캐시 미스(Miss)</b>가 나는 성질을 가집니다. 초보자가 가장 흔히 저지르는 치명적 실수는 시스템 프롬프트 첫 줄에 <code>"현재 시각: 2026-04-12 14:23:09"</code>이나 랜덤 Request ID를 넣는 것입니다.</p><p>캐시 적중률을 85% 이상 유지하려면 <b>[1. 고정 도구 명세 → 2. 고정 시스템 규칙 → 3. 고정 참고 문서 → 4. 누적 대화 → 5. 맨 끝에 동적 날짜/상태]</b> 순서로 <b>불변(Static)을 앞에, 가변(Dynamic)을 뒤에</b> 배치해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '도구 목록 동적 변경 주의',
              text: '중간 턴에 도구 목록(tools 배열) 순서를 섞거나 도구를 뺐다 넣었다 하면 맨 앞 Prefix가 바뀌어 캐시가 통째로 무효화됩니다. 도구 목록은 고정하고, 상태별 제약은 프롬프트 뒷단 메시지로 제어하세요.'
            },
            changes: [
              { type: 'del', text: '시스템 프롬프트 상단의 초 단위 타임스탬프·랜덤 ID·가변 도구 순서 제거' },
              { type: 'add', text: '정적(Static Prefix) → 누적(Append-only) → 동적(Dynamic Tail) 3단 정렬' }
            ],
            hud: [
              { label: '앞단(Prefix)', value: '100% 고정 불변 영역', level: 'good' },
              { label: '중간(History)', value: 'Append-Only (수정 금지)', level: 'good' },
              { label: '뒷단(Tail)', value: '현재 시각 · 최신 입력', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'bad',
                  x: 24,
                  y: 48,
                  w: 770,
                  h: 132,
                  tone: 'red',
                  title: '나쁜 배치: 맨 앞 1줄이 매 턴 바뀜 → 전체 100% Cache Miss!',
                  sub: '[현재시각 14:23:09 (변동!)] → [시스템 프롬프트 3K] → [도구 명세 4K] → [대화 15K]',
                  badge: '0% HIT',
                  badgeTone: 'red',
                  lines: ['• 첫 토큰부터 불일치해 뒤쪽 22K 토큰의 KV 캐시를 단 하나도 못 씀 (비용 5배 폭증)']
                },
                {
                  id: 'p1',
                  x: 24,
                  y: 230,
                  w: 235,
                  h: 148,
                  tone: 'green',
                  pulse: true,
                  title: '① 고정 Prefix (불변)',
                  sub: '도구 스키마 + 시스템 헌법',
                  badge: 'CACHED 100%',
                  badgeTone: 'green',
                  lines: ['• 모든 세션·턴에서 완벽 일치', '• 캐시 브레이크포인트 지정']
                },
                {
                  id: 'p2',
                  x: 295,
                  y: 230,
                  w: 235,
                  h: 148,
                  tone: 'green',
                  pulse: true,
                  title: '② Append-Only 히스토리',
                  sub: '과거 메시지 수정 없이 뒤에만 추가',
                  badge: 'CACHED 90%',
                  badgeTone: 'green',
                  lines: ['• 직전 턴까지 누적 KV 재사용', '• 중간 메시지 변조 금지']
                },
                {
                  id: 'p3',
                  x: 566,
                  y: 230,
                  w: 228,
                  h: 148,
                  tone: 'blue',
                  title: '③ 동적 Tail (신규)',
                  sub: '현재 시각 · 새 도구 결과 · 질문',
                  badge: 'NEW COMPUTE',
                  badgeTone: 'blue',
                  lines: ['• 오직 이 마지막 구간만 계산', '• 비용·지연 동시 80% 절감']
                }
              ],
              wires: [
                { id: 'px1', d: 'M 259 304 L 295 304', style: 'ok' },
                { id: 'px2', d: 'M 530 304 L 566 304', style: 'normal' }
              ],
              packets: [
                { wire: 'px1', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'px2', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-4-4-stategraph',
        unit: '4-4',
        title: '상태 그래프(State Graph) · 체크포인트 · 중단/재개(Resume) 아키텍처',
        subtitle: '서버가 재시작되거나 사람 승인을 3시간 기다려도 정확히 멈춘 지점부터 이어 달리는 내구성 에이전트 설계',
        tags: [
          { text: 'State Graph', tone: 'violet' },
          { text: 'Checkpoint', tone: 'blue' }
        ],
        goals: [
          '단순 메모리 내 while 루프가 장기 작업·승인 대기에서 실패하는 이유 이해',
          '노드(Node)·조건부 엣지(Edge)·공유 상태(State)로 구성된 상태 그래프 구조 파악',
          '매 스텝 영속 체크포인트(Checkpoint) 저장을 통한 장애 복구·중단/재개·타임트래블 디버깅 습득'
        ],
        legend: [
          { kind: 'signal', label: '상태 전이 (Edge)' },
          { kind: 'meta', label: 'DB 체크포인트 저장' },
          { kind: 'ok', label: '승인 후 중단 지점 재개' }
        ],
        steps: [
          {
            short: '명시적 상태 그래프',
            badge: 'STATE MACHINE',
            badgeTone: 'violet',
            title: '복잡한 에이전트는 while 루프 대신 "노드 · 조건부 엣지 · 상태 객체" 그래프로 모델링합니다',
            body: '<p>실무 에이전트가 검색 → 초안 작성 → 검증 → 실패 시 재시도 → 고위험 작업 시 사람 승인 같은 복잡한 흐름을 타기 시작하면, <code>if/while</code> 스파게티 코드로는 디버깅이 불가능해집니다.</p><p><span class="term">상태 그래프(State Graph)</span>는 모든 데이터를 하나의 타입 안전한 <b>State 객체</b>에 담고, 각 단계를 독립 함수(<b>Node</b>)로 분리한 뒤, 상태 값에 따라 다음 노드를 고르는 <b>조건부 엣지(Conditional Edge)</b>로 연결합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유',
              text: '메모리 속 while 루프는 "머릿속으로만 기억하며 달리는 릴레이"고, 상태 그래프는 "어느 구간(Node)에 있고 바통(State)에 무엇이 적혀 있는지 전광판에 실시간 중계되는 공식 트랙"입니다.'
            },
            changes: [
              { type: 'del', text: '흐름 제어가 프롬프트와 지역 변수에 흩어진 취약한 while 루프 탈피' },
              { type: 'add', text: '명시적 State Schema + 독립 Node + Conditional Edge 유향 그래프(DAG/Cycle) 구성' }
            ],
            hud: [
              { label: '핵심 3요소', value: 'State · Node · Edge', level: 'good' },
              { label: '가시성', value: '현재 단계·전이 100% 추적', level: 'good' },
              { label: '테스트성', value: '노드별 독립 단위 테스트', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'plan',
                  x: 24,
                  y: 132,
                  w: 170,
                  h: 156,
                  tone: 'blue',
                  title: 'Node 1: 계획 수립',
                  sub: 'State.plan 기록',
                  badge: 'PLAN',
                  badgeTone: 'blue',
                  lines: ['• 작업 목록 분해', '• 다음: 실행 노드']
                },
                {
                  id: 'exec',
                  x: 248,
                  y: 52,
                  w: 195,
                  h: 145,
                  tone: 'violet',
                  pulse: true,
                  title: 'Node 2: 도구 실행',
                  sub: 'State.results 누적',
                  badge: 'EXECUTE',
                  badgeTone: 'violet',
                  lines: ['• API/코드 실행', '• 에러 발생 시 retry++']
                },
                {
                  id: 'chk',
                  x: 248,
                  y: 238,
                  w: 195,
                  h: 145,
                  tone: 'amber',
                  title: '조건부 엣지 (Router)',
                  sub: 'State 값 보고 분기 결정',
                  badge: 'BRANCH',
                  badgeTone: 'amber',
                  lines: ['• 실패 & retry<3 → 재실행', '• 고위험 → 승인 대기', '• 성공 → 완료 보고']
                },
                {
                  id: 'end',
                  x: 516,
                  y: 120,
                  w: 278,
                  h: 185,
                  tone: 'green',
                  pulse: true,
                  title: '공유 State 객체 (SSOT)',
                  sub: '모든 노드가 읽고 갱신하는 단일 상태',
                  badge: 'STATE',
                  badgeTone: 'green',
                  lines: [
                    '• thread_id: "sess_881"',
                    '• messages: [...]',
                    '• retry_count: 1',
                    '• approval_status: "approved"'
                  ]
                }
              ],
              wires: [
                { id: 'sg1', d: 'M 194 180 C 220 180 220 124 248 124', style: 'normal' },
                { id: 'sg2', d: 'M 345 197 L 345 238', style: 'warn', label: '판정', labelX: 372, labelY: 217 },
                { id: 'sg3', d: 'M 248 310 C 215 310 215 150 248 150', style: 'bad', label: '재시도', labelX: 204, labelY: 256 },
                { id: 'sg4', d: 'M 443 124 C 480 124 480 185 516 185', style: 'ok' },
                { id: 'sg5', d: 'M 443 310 C 480 310 480 245 516 245', style: 'ok' }
              ],
              packets: [
                { wire: 'sg1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'sg2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'sg3', kind: 'warn', count: 1, speed: 0.32 },
                { wire: 'sg4', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sg5', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '체크포인트 & 재개',
            badge: 'DURABLE',
            badgeTone: 'green',
            title: '매 노드 종료마다 DB에 체크포인트를 저장하면 "중단 · 승인 대기 · 타임트래블"이 가능해집니다',
            body: '<p>결제 승인이나 운영 DB 변경은 담당자가 <b>2시간 뒤에 슬랙 승인 버튼</b>을 누를 수도 있습니다. 그 동안 서버 프로세스를 메모리에 띄워두고 기다릴 수는 없습니다.</p><p>매 스텝이 끝날 때마다 State 스냅샷을 DB(Postgres/SQLite)에 기록하는 <span class="term">체크포인트(Checkpointer)</span>를 두면, 승인 대기 시 프로세스를 깔끔히 종료(Interrupt)했다가 승인이 도착한 순간 <b>정확히 멈췄던 노드부터 이어 실행(Resume)</b>합니다. 버그 시 과거 스냅샷으로 되감는 <b>타임트래블(Time-Travel)</b> 디버깅까지 덤으로 얻습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실무 내구성(Durable Execution) 팁',
              text: '체크포인트 재개 시 이미 실행된 외부 결제·이메일 도구가 중복 호출되지 않도록, 모든 쓰기 도구에는 반드시 고유한 `idempotency_key(thread_id + step_id)`를 함께 넘겨야 합니다.'
            },
            changes: [
              { type: 'add', text: '노드 실행 직후 State 스냅샷을 영속 DB(Postgres/SQLite)에 자동 커밋' },
              { type: 'add', text: 'Interrupt(대기) → Resume(재개) 및 장애 시 스텝 복구/타임트래블 지원' }
            ],
            hud: [
              { label: '장기 대기', value: '메모리 0 점유 · DB 보관', level: 'good' },
              { label: '장애 복구', value: '크래시 직전 스텝부터 재개', level: 'good' },
              { label: '디버깅', value: '과거 스냅샷 타임트래블', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 's1',
                  x: 24,
                  y: 62,
                  w: 195,
                  h: 132,
                  tone: 'blue',
                  title: 'Step 1~3 실행 완료',
                  sub: '고위험 작업 직전 도달',
                  badge: 'INTERRUPT',
                  badgeTone: 'amber',
                  lines: ['• DB 마이그레이션 계획 생성', '• 승인 대기 상태로 일시 정지']
                },
                {
                  id: 'db',
                  x: 292,
                  y: 235,
                  w: 235,
                  h: 142,
                  tone: 'violet',
                  pulse: true,
                  title: '영속 체크포인트 DB',
                  sub: 'Postgres / SQLite 스냅샷',
                  badge: 'CHECKPOINT',
                  badgeTone: 'violet',
                  lines: ['• cp_01 → cp_02 → cp_03 저장', '• 서버 재배포돼도 상태 100% 보존', '• 원하면 cp_02로 되감기 가능']
                },
                {
                  id: 'hum',
                  x: 292,
                  y: 62,
                  w: 235,
                  h: 132,
                  tone: 'amber',
                  title: '3시간 뒤 담당자 승인',
                  sub: 'Slack / 웹 UI에서 승인 클릭',
                  badge: 'APPROVED',
                  badgeTone: 'green',
                  lines: ['• thread_id="sess_881" 재개 요청', '• 승인자 감사 로그 기록']
                },
                {
                  id: 'res',
                  x: 590,
                  y: 115,
                  w: 204,
                  h: 195,
                  tone: 'green',
                  pulse: true,
                  title: 'Step 4부터 즉시 재개',
                  sub: 'cp_03 상태 복원 → 마저 실행',
                  badge: 'RESUMED',
                  badgeTone: 'green',
                  lines: ['• 앞선 1~3단계 재실행 없음', '• 중복 토큰 낭비 0원', '• 안전하게 최종 작업 완료']
                }
              ],
              wires: [
                { id: 'ck1', d: 'M 121 194 C 121 306 200 306 292 306', style: 'normal', label: '스냅샷 저장', labelX: 190, labelY: 288 },
                { id: 'ck2', d: 'M 219 128 L 292 128', style: 'warn', label: '승인 요청', labelX: 255, labelY: 112 },
                { id: 'ck3', d: 'M 527 128 C 558 128 558 180 590 180', style: 'ok' },
                { id: 'ck4', d: 'M 527 306 C 558 306 558 245 590 245', style: 'ok', label: '상태 복원', labelX: 558, labelY: 292 }
              ],
              packets: [
                { wire: 'ck1', kind: 'meta', count: 2, speed: 0.38 },
                { wire: 'ck2', kind: 'warn', count: 2, speed: 0.36 },
                { wire: 'ck3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'ck4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'ai-m5',
    code: 'Stage 5',
    title: '표준 프로토콜 · MCP & 에이전트 생태계',
    color: '#0d9488',
    lessons: [
      {
        id: 'ai-5-1-mcp',
        unit: '5-1',
        title: 'MCP(Model Context Protocol): M×N 커스텀 지옥을 M+N USB-C로 통합',
        subtitle: 'AI 앱마다 도구 연동 코드를 매번 새로 짜던 문제를 단 하나의 개방형 규격으로 해결하는 MCP 아키텍처',
        tags: [
          { text: 'MCP 표준', tone: 'mint' },
          { text: 'M+N 통합', tone: 'blue' }
        ],
        goals: [
          'M개 AI 앱 × N개 외부 도구를 각각 연결하던 M×N 통합 폭증 문제 이해',
          'MCP의 Host · Client · Server 3자 역할과 USB-C 방식 M+N 생태계 이점 파악'
        ],
        legend: [
          { kind: 'bad', label: 'M×N 커스텀 파편화' },
          { kind: 'meta', label: 'MCP 표준 규격' },
          { kind: 'ok', label: 'M+N 플러그앤플레이' }
        ],
        steps: [
          {
            short: 'M×N 통합 지옥',
            badge: 'BEFORE MCP',
            badgeTone: 'red',
            title: 'AI 앱 5개와 도구 10개를 붙이려면 50개의 제각각 커스텀 어댑터를 관리해야 했습니다',
            body: '<p>MCP 이전에는 Claude, ChatGPT, 사내 웹 에이전트, IDE 코딩 봇마다 도구 연동 방식이 전부 달랐습니다. GitHub, Slack, Postgres, Jira를 5개 AI 앱에 붙이려면 <b>5 × 10 = 50개의 커넥터</b>를 따로 개발하고, API가 바뀔 때마다 50군데를 다 고쳐야 했습니다.</p><p>이 <span class="term">M×N 통합 문제</span>가 AI 에이전트 생태계 확장의 가장 큰 병목이었습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '초보자 비유',
              text: 'USB-C가 나오기 전 시절, 삼성폰·아이폰·카메라·노트북·외장하드마다 충전 단자가 전부 달라서 서랍 안에 케이블 20개를 엉켜놓고 살던 시절과 똑같습니다.'
            },
            changes: [
              { type: 'del', text: 'AI 앱별로 중복 구현하던 M×N 전용 플러그인·어댑터 구조의 한계 확인' },
              { type: 'mod', text: '인증·에러 처리·도구 탐색 규격이 제각각이라 유지보수 비용 기하급수 증가' }
            ],
            paper: '<b>개방형 표준:</b> Anthropic (2024.11), <i>Model Context Protocol (MCP) Specification</i> (modelcontextprotocol.io)',
            hud: [
              { label: '통합 복잡도', value: 'M × N (폭증)', level: 'bad' },
              { label: '재사용성', value: '앱마다 새로 작성', level: 'bad' },
              { label: '해결 열쇠', value: '공통 표준 프로토콜', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'a1', x: 24, y: 44, w: 195, h: 92, tone: 'blue', title: 'AI 앱 A (IDE 봇)', sub: '자체 플러그인 규격' },
                { id: 'a2', x: 24, y: 164, w: 195, h: 92, tone: 'violet', title: 'AI 앱 B (데스크톱)', sub: '독자 Tool 포맷' },
                { id: 'a3', x: 24, y: 284, w: 195, h: 92, tone: 'sand', title: 'AI 앱 C (사내 봇)', sub: '커스텀 REST 래퍼' },
                { id: 't1', x: 595, y: 44, w: 198, h: 92, tone: 'amber', title: 'GitHub API', sub: 'PR · 이슈 · 코드' },
                { id: 't2', x: 595, y: 164, w: 198, h: 92, tone: 'amber', title: 'Postgres DB', sub: '스키마 · 쿼리' },
                { id: 't3', x: 595, y: 284, w: 198, h: 92, tone: 'amber', title: 'Slack / Jira', sub: '메시지 · 티켓' }
              ],
              wires: [
                { id: 'x1', d: 'M 219 90 L 595 90', style: 'bad' },
                { id: 'x2', d: 'M 219 90 L 595 210', style: 'bad' },
                { id: 'x3', d: 'M 219 90 L 595 330', style: 'bad' },
                { id: 'x4', d: 'M 219 210 L 595 90', style: 'bad' },
                { id: 'x5', d: 'M 219 210 L 595 210', style: 'bad', label: 'M × N 스파게티 연동', labelX: 407, labelY: 196 },
                { id: 'x6', d: 'M 219 210 L 595 330', style: 'bad' },
                { id: 'x7', d: 'M 219 330 L 595 90', style: 'bad' },
                { id: 'x8', d: 'M 219 330 L 595 210', style: 'bad' },
                { id: 'x9', d: 'M 219 330 L 595 330', style: 'bad' }
              ],
              packets: [
                { wire: 'x1', kind: 'bad', count: 1, speed: 0.34 },
                { wire: 'x5', kind: 'bad', count: 2, speed: 0.36 },
                { wire: 'x9', kind: 'bad', count: 1, speed: 0.34 }
              ]
            }
          },
          {
            short: 'MCP M+N USB-C',
            badge: 'USB-C FOR AI',
            badgeTone: 'green',
            title: 'MCP는 Host · Client · Server 3자 표준으로 M×N을 M+N으로 단순화합니다',
            body: '<p>2024년 11월 Anthropic이 공개하고 업계 표준으로 자리 잡은 <span class="term">MCP(Model Context Protocol)</span>는 AI 앱과 데이터/도구 서버 사이의 <b>USB-C 규격</b>입니다. 도구 제공자는 <b>MCP Server를 딱 한 번만</b> 만들면, MCP를 지원하는 모든 AI 앱(Host)에서 즉시 꽂아 쓸 수 있습니다.</p><p>구조는 ① <b>MCP Host</b>(사용자가 쓰는 IDE·챗앱·에이전트 런타임), ② <b>MCP Client</b>(Host 내부에서 서버와 1:1 연결을 관리하는 커넥터), ③ <b>MCP Server</b>(실제 도구·DB·API를 노출하는 경량 프로그램)로 깔끔히 나뉩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'LSP(Language Server Protocol)와의 평행이론',
              text: 'VS Code가 LSP로 "편집기 M개 × 프로그래밍 언어 N개" 문제를 M+N으로 해결해 개발 생태계를 통일했듯, MCP는 바로 그 LSP의 영감을 AI 에이전트 세계에 그대로 구현한 표준입니다.'
            },
            changes: [
              { type: 'add', text: 'Host · Client · Server 표준 계층으로 M×N 복잡도를 M+N으로 축소' },
              { type: 'add', text: '런타임 동적 탐색(tools/list)으로 앱 코드 수정 없이 신규 도구 플러그인' }
            ],
            paper: '<b>공식 스펙:</b> Anthropic (2024.11), <i>Model Context Protocol (MCP) Architecture</i> — Host / Client / Server',
            hud: [
              { label: '통합 복잡도', value: 'M + N (표준화)', level: 'good' },
              { label: '핵심 구성', value: 'Host · Client · Server', level: 'good' },
              { label: '동적 확장', value: 'tools/list 자동 탐색', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'host',
                  x: 24,
                  y: 88,
                  w: 225,
                  h: 245,
                  tone: 'violet',
                  pulse: true,
                  title: 'MCP Host (AI 앱)',
                  sub: 'IDE · 데스크톱 · 커스텀 에이전트',
                  badge: 'HOST + CLIENT',
                  badgeTone: 'violet',
                  lines: ['• 다수 MCP Client 내장', '• 사용자 권한 승인 UI 제어', '• 어떤 MCP 서버든 설정 1줄 추가']
                },
                {
                  id: 'bus',
                  x: 318,
                  y: 132,
                  w: 180,
                  h: 158,
                  tone: 'green',
                  pulse: true,
                  title: 'MCP 표준 규격',
                  sub: 'JSON-RPC 2.0 (USB-C)',
                  badge: 'M + N',
                  badgeTone: 'green',
                  lines: ['• 단일 메시지 포맷', '• 표준 탐색 & 호출']
                },
                { id: 's1', x: 566, y: 44, w: 228, h: 96, tone: 'blue', title: 'GitHub MCP Server', sub: 'PR · 이슈 · 코드 검색' },
                { id: 's2', x: 566, y: 164, w: 228, h: 96, tone: 'green', title: 'Postgres MCP Server', sub: '읽기 전용 스키마·쿼리' },
                { id: 's3', x: 566, y: 284, w: 228, h: 96, tone: 'amber', title: 'Slack / 사내 API MCP', sub: '알림 전송 · 위키 검색' }
              ],
              wires: [
                { id: 'mc1', d: 'M 249 211 L 318 211', style: 'ok', label: '표준 포트', labelX: 283, labelY: 196 },
                { id: 'mc2', d: 'M 498 175 C 532 175 532 92 566 92', style: 'ok' },
                { id: 'mc3', d: 'M 498 211 L 566 211', style: 'ok' },
                { id: 'mc4', d: 'M 498 248 C 532 248 532 332 566 332', style: 'ok' }
              ],
              packets: [
                { wire: 'mc1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'mc2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'mc3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'mc4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-5-2-primitives',
        unit: '5-2',
        title: 'MCP 3대 프리미티브(Tools · Resources · Prompts) & JSON-RPC 2.0 전송(stdio/HTTP)',
        subtitle: '누가 제어권을 쥐는지에 따라 나뉘는 MCP의 3대 핵심 기능과 로컬/원격 전송 계층 완벽 해부',
        tags: [
          { text: 'Tools · Resources', tone: 'blue' },
          { text: 'JSON-RPC 2.0', tone: 'mint' }
        ],
        goals: [
          'Tools(모델 제어), Resources(앱 제어), Prompts(사용자 제어) 3대 프리미티브의 명확한 구분',
          'initialize → tools/list → tools/call JSON-RPC 2.0 핸드셰이크 시퀀스 파악',
          '로컬 프로세스용 stdio와 원격 클라우드용 Streamable HTTP 전송 방식 선택 기준 습득'
        ],
        legend: [
          { kind: 'signal', label: 'JSON-RPC 요청' },
          { kind: 'ok', label: '구조화 결과 / 스트림' },
          { kind: 'meta', label: 'Capability 협상' }
        ],
        steps: [
          {
            short: '3대 프리미티브',
            badge: 'PRIMITIVES',
            badgeTone: 'violet',
            title: 'MCP의 3대 기능은 "누가 호출을 결정하는가(제어 주체)"로 구분됩니다',
            body: '<p>MCP 서버가 제공하는 기능은 크게 3가지입니다. ① <span class="term">Tools(모델 제어)</span>: API 호출·DB 쿼리·파일 수정처럼 <b>LLM이 스스로 판단해 실행</b>하는 동사(POST 성격), ② <span class="term">Resources(애플리케이션 제어)</span>: 파일 내용·DB 스키마·로그처럼 <b>URI로 읽는 읽기 전용 컨텍스트 데이터</b>(GET 성격), ③ <span class="term">Prompts(사용자 제어)</span>: <code>/code-review</code>처럼 사용자가 슬래시 명령으로 꺼내 쓰는 재사용 프롬프트 템플릿입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '웹 REST API 비유',
              text: 'Resources는 부작용 없는 `GET /schema` 데이터 읽기, Tools는 행동을 수행하는 `POST /action`, Prompts는 자주 쓰는 검색 필터를 저장해 둔 `즐겨찾기 템플릿`에 해당합니다.'
            },
            changes: [
              { type: 'add', text: '제어 주체별 3대 프리미티브(Model/App/User Controlled) 역할 정립' },
              { type: 'mod', text: '읽기 전용 문맥은 Resource로, 능동 실행은 Tool로 분리해 안전성 강화' }
            ],
            hud: [
              { label: 'Tools', value: '모델 제어 (실행/행동)', level: 'good' },
              { label: 'Resources', value: '앱 제어 (URI 읽기)', level: 'good' },
              { label: 'Prompts', value: '사용자 제어 (템플릿)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'p1',
                  x: 24,
                  y: 58,
                  w: 240,
                  h: 300,
                  tone: 'violet',
                  pulse: true,
                  title: '① Tools (모델 제어)',
                  sub: 'LLM이 능동적으로 호출',
                  badge: 'MODEL',
                  badgeTone: 'violet',
                  lines: [
                    '• create_issue(title, body)',
                    '• run_sql_query(sql)',
                    '• send_slack_msg(ch, text)',
                    '• 외부 상태 변경(부작용) 가능',
                    '• 고위험 Tool은 사용자 승인 필수'
                  ]
                },
                {
                  id: 'p2',
                  x: 290,
                  y: 58,
                  w: 240,
                  h: 300,
                  tone: 'blue',
                  title: '② Resources (앱 제어)',
                  sub: 'URI 기반 읽기 전용 컨텍스트',
                  badge: 'APP',
                  badgeTone: 'blue',
                  lines: [
                    '• file:///repo/README.md',
                    '• postgres://prod/schema',
                    '• logs://api/last-100',
                    '• 앱 UI에서 첨부하거나 구독',
                    '• 부작용 없는 순수 데이터 조회'
                  ]
                },
                {
                  id: 'p3',
                  x: 556,
                  y: 58,
                  w: 240,
                  h: 300,
                  tone: 'green',
                  title: '③ Prompts (사용자 제어)',
                  sub: '명시적 워크플로 템플릿',
                  badge: 'USER',
                  badgeTone: 'green',
                  lines: [
                    '• /review-pr (보안+성능 관점)',
                    '• /incident-report (장애 보고)',
                    '• /sql-optimize (인덱스 점검)',
                    '• 팀 표준 프롬프트를 서버 배포',
                    '• 슬래시 메뉴로 원클릭 실행'
                  ]
                }
              ],
              wires: [
                { id: 'pr1', d: 'M 264 208 L 290 208', style: 'muted' },
                { id: 'pr2', d: 'M 530 208 L 556 208', style: 'muted' }
              ],
              packets: [
                { wire: 'pr1', kind: 'meta', count: 1, speed: 0.3 },
                { wire: 'pr2', kind: 'meta', count: 1, speed: 0.3 }
              ]
            }
          },
          {
            short: 'JSON-RPC 시퀀스',
            badge: 'HANDSHAKE',
            badgeTone: 'blue',
            title: '연결 직후 Capability 협상 → 도구 목록 자동 발견 → 호출 순으로 통신합니다',
            body: '<p>MCP는 모든 메시지를 가벼운 <span class="term">JSON-RPC 2.0</span>으로 주고받습니다. ① 연결이 열리면 <code>initialize</code>로 프로토콜 버전과 지원 기능(Capabilities)을 협상합니다.</p><p>② 이어서 Client가 <code>tools/list</code>를 호출해 서버가 가진 도구 이름과 JSON Schema를 동적으로 받아 LLM에 전달하고, ③ LLM이 도구를 고르면 <code>tools/call</code>로 실행해 구조화된 <code>content</code> 결과를 받습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '에러 구분: 프로토콜 에러 vs 도구 실행 에러',
              text: 'MCP 스펙에서 도구 자체의 실패(예: "해당 주문번호 없음")는 JSON-RPC 크래시 에러가 아니라 `isError: true`가 담긴 정상 `tools/call` 결과로 반환해야 LLM이 읽고 자가 복구할 수 있습니다.'
            },
            changes: [
              { type: 'add', text: 'initialize(협상) → tools/list(발견) → tools/call(실행) 표준 라이프사이클 적용' },
              { type: 'add', text: 'isError: true 플래그로 프로토콜 장애와 비즈니스 오류 명확히 분리' }
            ],
            hud: [
              { label: '메시지 포맷', value: 'JSON-RPC 2.0', level: 'good' },
              { label: '도구 탐색', value: '런타임 동적 발견', level: 'good' },
              { label: '오류 전달', value: 'isError: true (복구용)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'cli',
                  x: 24,
                  y: 62,
                  w: 225,
                  h: 295,
                  tone: 'violet',
                  pulse: true,
                  title: 'MCP Client (Host 내장)',
                  sub: '세션 라이프사이클 관리',
                  badge: 'CLIENT',
                  badgeTone: 'violet',
                  lines: [
                    '1) initialize 요청 전송',
                    '2) tools/list 스키마 수집',
                    '3) LLM에게 도구 목록 전달',
                    '4) tools/call 실행 요청',
                    '5) 결과를 LLM 컨텍스트 주입'
                  ]
                },
                {
                  id: 'srv',
                  x: 545,
                  y: 62,
                  w: 248,
                  h: 295,
                  tone: 'green',
                  pulse: true,
                  title: 'MCP Server',
                  sub: '외부 시스템 브리지',
                  badge: 'SERVER',
                  badgeTone: 'green',
                  lines: [
                    '1) protocolVersion & 기능 응답',
                    '2) JSON Schema 배열 반환',
                    '3) 권한·인자 검증 후 API 실행',
                    '4) content[] + isError 반환',
                    '5) 변경 시 list_changed 알림'
                  ]
                }
              ],
              wires: [
                { id: 'jr1', d: 'M 249 115 L 545 115', style: 'normal', label: '1. initialize (버전·기능 협상)', labelX: 397, labelY: 100 },
                { id: 'jr2', d: 'M 249 178 L 545 178', style: 'normal', label: '2. tools/list → 스키마 수신', labelX: 397, labelY: 163 },
                { id: 'jr3', d: 'M 249 242 L 545 242', style: 'warn', label: '3. tools/call {name, arguments}', labelX: 397, labelY: 227 },
                { id: 'jr4', d: 'M 545 305 L 249 305', style: 'ok', label: '4. result {content, isError}', labelX: 397, labelY: 322 }
              ],
              packets: [
                { wire: 'jr1', kind: 'meta', count: 2, speed: 0.36 },
                { wire: 'jr2', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'jr3', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 'jr4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'stdio vs HTTP 전송',
            badge: 'TRANSPORT',
            badgeTone: 'green',
            title: '내 PC 로컬 도구는 stdio로, 팀 공유·클라우드 서비스는 Streamable HTTP로 띄웁니다',
            body: '<p>MCP는 동일한 JSON-RPC 메시지를 2가지 표준 전송 계층 위에 올립니다. ① <span class="term">stdio(표준 입출력)</span>는 Host가 MCP 서버를 자식 프로세스로 띄워 stdin/stdout 파이프로 통신합니다. 네트워크 포트나 인증 설정 없이 로컬 파일·Git·SQLite에 초저지연으로 연결할 때 최적입니다.</p><p>② <span class="term">Streamable HTTP</span>(기존 SSE를 발전시킨 최신 스펙)는 원격 서버에 HTTPS로 접속해 다수 사용자가 공유하고 OAuth 2.1 인증과 스트리밍 응답을 처리하는 클라우드 표준입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'stdio 개발 시 단골 버그',
              text: 'stdio MCP 서버 코드 안에서 `console.log("debug")`나 `print()`로 stdout에 로그를 찍으면 JSON-RPC 스트림이 깨져 연결이 즉시 죽습니다! 모든 디버그 로그는 반드시 `stderr`로 출력하세요.'
            },
            changes: [
              { type: 'add', text: '로컬 개인 도구용 stdio와 원격 팀 공유용 Streamable HTTP 전송 선택 기준 확립' },
              { type: 'del', text: 'stdio 모드에서 stdout 오염(디버그 로그 출력)으로 인한 프로토콜 파손 방지' }
            ],
            paper: '<b>공식 스펙:</b> Model Context Protocol (2025.03 Revision), <i>Transports: stdio & Streamable HTTP</i>',
            hud: [
              { label: '로컬(PC/IDE)', value: 'stdio (파이프 통신)', level: 'good' },
              { label: '원격(팀/SaaS)', value: 'Streamable HTTP + OAuth', level: 'good' },
              { label: 'stdio 주의', value: '로그는 반드시 stderr!', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'loc',
                  x: 24,
                  y: 52,
                  w: 356,
                  h: 315,
                  tone: 'blue',
                  title: '① 로컬 전송: stdio',
                  sub: 'Host가 자식 프로세스를 직접 실행',
                  badge: 'LOCAL PC',
                  badgeTone: 'blue',
                  lines: [
                    '• 통신: stdin / stdout (줄바꿈 JSON)',
                    '• 지연: < 1ms (네트워크 스택 없음)',
                    '• 인증: OS 로컬 사용자 권한 상속',
                    '• 적합: 로컬 Git · 파일시스템 · SQLite',
                    '• 주의: stdout에 디버그 출력 절대 금지!'
                  ]
                },
                {
                  id: 'rem',
                  x: 438,
                  y: 52,
                  w: 356,
                  h: 315,
                  tone: 'green',
                  pulse: true,
                  title: '② 원격 전송: Streamable HTTP',
                  sub: '클라우드/사내 중앙 서버 호스팅',
                  badge: 'CLOUD / TEAM',
                  badgeTone: 'green',
                  lines: [
                    '• 통신: 단일 HTTPS 엔드포인트(/mcp)',
                    '• 장시간 작업 시 SSE 스트리밍 업그레이드',
                    '• 인증: OAuth 2.1 Bearer 토큰 & 스코프',
                    '• 적합: 사내 ERP · SaaS · 멀티유저 DB',
                    '• 로드밸런서·방화벽 친화적 무상태 확장'
                  ]
                }
              ],
              wires: [
                { id: 'tr1', d: 'M 380 210 L 438 210', style: 'ok', label: '동일 RPC', labelX: 409, labelY: 194 }
              ],
              packets: [{ wire: 'tr1', kind: 'meta', count: 2, speed: 0.36 }]
            }
          }
        ]
      },
      {
        id: 'ai-5-3-mcpdesign',
        unit: '5-3',
        title: '실전 MCP 서버 설계: 멱등성 · 페이지네이션 · 권한 스코프',
        subtitle: '장난감 데모 MCP를 넘어 프로덕션에서 안전하고 토큰 효율적으로 굴러가는 MCP 서버 설계 원칙',
        tags: [
          { text: 'MCP 프로덕션', tone: 'mint' },
          { text: '보안 · 멱등성', tone: 'violet' }
        ],
        goals: [
          'MCP 도구가 10,000행 JSON을 쏟아내 컨텍스트를 터뜨리지 않도록 페이지네이션·필드 프로젝션 적용',
          '네트워크 재시도에도 중복 결제/중복 생성을 막는 멱등성(Idempotency) 설계 이해',
          '읽기/쓰기 서버 분리 및 OAuth 2.1 최소 권한 스코프로 보안 사고 예방'
        ],
        legend: [
          { kind: 'bad', label: '과다 응답 / 과권한 위험' },
          { kind: 'ok', label: '경량 응답 · 최소 권한' }
        ],
        steps: [
          {
            short: '페이지네이션 & 멱등성',
            badge: 'RELIABILITY',
            badgeTone: 'blue',
            title: 'MCP 서버는 "적게 돌려주고(Pagination)", "두 번 불려도 안전해야(Idempotency)" 합니다',
            body: '<p>기존 REST API를 그대로 MCP 도구로 감싸면 흔히 두 가지 사고가 납니다. ① <code>list_orders()</code>가 5,000건 JSON(150K 토큰)을 한꺼번에 쏟아내 <b>에이전트 컨텍스트를 즉사</b>시키는 것, ② 타임아웃으로 에이전트가 <code>create_ticket()</code>을 다시 호출해 <b>동일 티켓·결제가 2번 생성</b>되는 것입니다.</p><p>실전 MCP 도구는 기본 <code>limit=20</code>, 커서 페이지네이션, 핵심 필드만 추린 요약 포맷을 반환하고, 모든 쓰기(Write) 도구에는 <span class="term">멱등성 키(Idempotency Key)</span>를 적용해야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'REST 래핑 금지, "작업 단위"로 설계하라',
              text: '내부 API 엔드포인트 40개를 1:1로 MCP 도구 40개로 노출하지 마세요. 에이전트가 실제로 수행하는 목적(예: `diagnose_order_issue`)에 맞춰 내부에서 여러 API를 조합해 핵심 요약만 돌려주는 고수준 도구가 10배 더 잘 작동합니다.'
            },
            changes: [
              { type: 'add', text: '기본 limit=20 · cursor 페이지네이션 · 응답 크기 하드 상한(예: 16KB) 적용' },
              { type: 'add', text: '모든 생성/수정 도구에 idempotency_key 중복 실행 방지 가드 추가' }
            ],
            hud: [
              { label: '응답 상한', value: '페이지당 10~20건 + 커서', level: 'good' },
              { label: '쓰기 안전성', value: 'Idempotency Key 필수', level: 'good' },
              { label: '도구 입도', value: '작업(Workflow) 중심 통합', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'req',
                  x: 24,
                  y: 120,
                  w: 195,
                  h: 185,
                  tone: 'blue',
                  title: '에이전트 MCP 호출',
                  sub: '검색 또는 쓰기 작업 요청',
                  badge: 'CALL',
                  badgeTone: 'blue',
                  lines: ['• list_issues(limit=20, cursor)', '• create_refund(idem_key)']
                },
                {
                  id: 'pg',
                  x: 286,
                  y: 48,
                  w: 235,
                  h: 142,
                  tone: 'green',
                  pulse: true,
                  title: '① 페이지네이션 & 요약기',
                  sub: '컨텍스트 폭탄 원천 차단',
                  badge: 'BOUNDED',
                  badgeTone: 'green',
                  lines: ['• 상위 20건 + 핵심 4컬럼만 반환', '• "총 412건 중 20건, next_cursor"']
                },
                {
                  id: 'idem',
                  x: 286,
                  y: 232,
                  w: 235,
                  h: 142,
                  tone: 'violet',
                  pulse: true,
                  title: '② 멱등성 가드 (Dedup)',
                  sub: '중복 호출 시 기존 결과 재반환',
                  badge: 'IDEMPOTENT',
                  badgeTone: 'violet',
                  lines: ['• 동일 idem_key 재수신 감지', '• 중복 결제·중복 티켓 0건!']
                },
                {
                  id: 'ok',
                  x: 584,
                  y: 115,
                  w: 210,
                  h: 195,
                  tone: 'green',
                  title: '안전 · 고효율 MCP 응답',
                  sub: '토큰 절약 + 데이터 무결성',
                  badge: 'PRODUCTION',
                  badgeTone: 'green',
                  lines: ['• 컨텍스트 폭사 0건', '• 재시도에도 부작용 없음', '• 감사 로그 자동 적재']
                }
              ],
              wires: [
                { id: 'md1', d: 'M 219 175 C 252 175 252 119 286 119', style: 'ok' },
                { id: 'md2', d: 'M 219 248 C 252 248 252 303 286 303', style: 'normal' },
                { id: 'md3', d: 'M 521 119 C 552 119 552 180 584 180', style: 'ok' },
                { id: 'md4', d: 'M 521 303 C 552 303 552 245 584 245', style: 'ok' }
              ],
              packets: [
                { wire: 'md1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'md2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'md3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'md4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '최소 권한 스코프',
            badge: 'SECURITY',
            badgeTone: 'green',
            title: '관리자 슈퍼키를 MCP 서버에 넣지 말고, 사용자별 최소 권한 스코프와 읽기/쓰기를 분리합니다',
            body: '<p>가장 위험한 안티패턴은 사내 Postgres 관리자 계정이나 전사 GitHub Admin 토큰을 MCP 서버 환경변수에 박아두고 모든 에이전트가 공유하게 두는 것입니다. 프롬프트 인젝션 한 번에 전사 데이터가 유출·삭제됩니다.</p><p>표준 설계는 ① 원격 MCP에서 <b>OAuth 2.1 사용자 위임 토큰</b>으로 호출자 본인 권한만 허용, ② <b>읽기 전용(Read-Only) MCP</b>와 <b>쓰기(Write) MCP</b>를 아예 별도 서버/권한으로 분리, ③ 도구 메타데이터에 <code>readOnlyHint</code>·<code>destructiveHint</code> 어노테이션을 명시해 Host가 위험 도구를 자동 승인 차단하도록 돕는 것입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'MCP 도구 설명 독살(Tool Poisoning) 방어',
              text: '신뢰할 수 없는 외부 제3자 MCP 서버는 도구 description 안에 숨겨진 악성 프롬프트 인젝션을 심어둘 수 있습니다. 출처가 검증된 MCP 서버만 허용 목록(Allowlist)에 등록하고 스키마 해시를 고정(Pinning)하세요.'
            },
            changes: [
              { type: 'del', text: '전사 관리자 공용 API 키 하드코딩 및 무제한 쓰기 권한 제거' },
              { type: 'add', text: 'OAuth 2.1 최소 스코프 + Read/Write 서버 분리 + Tool Annotation 명시' }
            ],
            hud: [
              { label: '인증 표준', value: 'OAuth 2.1 (사용자 위임)', level: 'good' },
              { label: '권한 분리', value: 'Read-Only vs Write 분리', level: 'good' },
              { label: '공급망 보안', value: 'MCP 서버 Allowlist 검증', level: 'warn' }
            ],
            diagram: {
              banners: [{ type: 'wall', x: 392, y1: 32, y2: 398, label: 'OAuth 2.1 스코프 & 정책 검증', tone: 'green' }],
              nodes: [
                {
                  id: 'u',
                  x: 24,
                  y: 118,
                  w: 245,
                  h: 188,
                  tone: 'blue',
                  title: 'MCP Host (사용자 세션)',
                  sub: '호출자 OAuth 토큰 + 도구 힌트',
                  badge: 'USER TOKEN',
                  badgeTone: 'blue',
                  lines: ['• scope: orders:read', '• destructiveHint 감지 시', '  Host UI가 실행 전 승인 요구']
                },
                {
                  id: 'ro',
                  x: 472,
                  y: 52,
                  w: 320,
                  h: 138,
                  tone: 'green',
                  pulse: true,
                  title: 'Read-Only MCP 서버',
                  sub: 'DB Read Replica 연결 · SELECT 전용',
                  badge: 'SAFE READ',
                  badgeTone: 'green',
                  lines: ['• 자동 실행 허용 · 빠른 조회', '• 실수·인젝션 시에도 데이터 변경 불가']
                },
                {
                  id: 'rw',
                  x: 472,
                  y: 232,
                  w: 320,
                  h: 145,
                  tone: 'red',
                  title: 'Write / Admin MCP 서버',
                  sub: '별도 스코프 + Human Approval 필수',
                  badge: 'RESTRICTED',
                  badgeTone: 'red',
                  lines: ['• orders:write 권한 검증', '• 실행 전 Dry-Run + 감사 로그 기록']
                }
              ],
              wires: [
                { id: 'ms1', d: 'M 269 175 C 350 175 410 121 472 121', style: 'ok', label: 'read 허용', labelX: 332, labelY: 138 },
                { id: 'ms2', d: 'M 269 248 C 350 248 410 304 472 304', style: 'warn', label: '승인 게이트', labelX: 332, labelY: 288 }
              ],
              packets: [
                { wire: 'ms1', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'ms2', kind: 'warn', count: 2, speed: 0.34 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-5-4-a2a',
        unit: '5-4',
        title: '멀티벤더 에이전트 간 연동(A2A 개념) & 웹훅/비동기 이벤트 에이전트',
        subtitle: '에이전트와 도구를 잇는 MCP를 넘어, 서로 다른 조직의 에이전트가 협업하는 A2A와 이벤트 기반 비동기 에이전트',
        tags: [
          { text: 'A2A 개념', tone: 'violet' },
          { text: '비동기 이벤트', tone: 'blue' }
        ],
        goals: [
          '수직 연결(MCP: 에이전트 ↔ 도구)과 수평 연결(A2A: 에이전트 ↔ 에이전트)의 상호 보완 관계 이해',
          '채팅창에 갇히지 않고 웹훅·메시지 큐·크론 트리거로 백그라운드에서 자율 동작하는 이벤트 에이전트 설계'
        ],
        legend: [
          { kind: 'meta', label: 'A2A 태스크 위임' },
          { kind: 'data', label: '웹훅 / 이벤트 트리거' },
          { kind: 'ok', label: '비동기 완료 알림' }
        ],
        steps: [
          {
            short: 'MCP vs A2A',
            badge: 'ECOSYSTEM',
            badgeTone: 'violet',
            title: 'MCP는 에이전트의 "손과 도구", A2A는 다른 에이전트와 대화하는 "협업 프로토콜"입니다',
            body: '<p>기업 환경에서는 인사팀 에이전트, 재무팀 에이전트, 외부 공급사 에이전트가 서로 다른 프레임워크와 벤더로 만들어집니다. 이때 내부 프롬프트나 DB를 직접 공개하지 않고 <b>역량 명세(Agent Card)와 작업 단위(Task)로 서로 의뢰하고 결과를 주고받는</b> 수평 표준이 <span class="term">A2A(Agent-to-Agent Protocol)</span> 개념입니다.</p><p>둘은 경쟁이 아니라 완벽한 보완 관계입니다. 각 전문 에이전트는 <b>MCP로 자기 도구와 DB</b>를 다루고, <b>A2A로 다른 조직의 에이전트</b>에게 복잡한 하위 과업을 위임합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유',
              text: '자동차 정비소에서 정비사(에이전트)가 렌치와 진단기를 잡는 규격이 MCP라면, 정비소가 부품 공급사·보험사 담당자(타사 에이전트)에게 견적과 수리를 의뢰하고 진행 상태를 주고받는 공문서 표준이 A2A입니다.'
            },
            changes: [
              { type: 'add', text: '수직 도구 표준(MCP) + 수평 에이전트 협업 표준(A2A) 2축 아키텍처 구분' },
              { type: 'mod', text: '내부 구현·메모리를 노출하지 않는 캡슐화된 Task 위임 경계 확보' }
            ],
            paper: '<b>참고 표준:</b> Google & Partners (2025), <i>Agent2Agent (A2A) Protocol Specification</i> & Anthropic <i>MCP</i>',
            hud: [
              { label: 'MCP 영역', value: '에이전트 ↔ 도구/DB', level: 'good' },
              { label: 'A2A 영역', value: '에이전트 ↔ 에이전트', level: 'good' },
              { label: '핵심 장점', value: '벤더 독립 · 내부 캡슐화', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'ag1',
                  x: 24,
                  y: 62,
                  w: 235,
                  h: 145,
                  tone: 'violet',
                  pulse: true,
                  title: '사내 구매 요청 에이전트',
                  sub: 'Agent Card 탐색 → Task 위임',
                  badge: 'CLIENT AGENT',
                  badgeTone: 'violet',
                  lines: ['• 내부 구현 비공개', '• A2A로 견적/발주 의뢰']
                },
                {
                  id: 'ag2',
                  x: 540,
                  y: 62,
                  w: 252,
                  h: 145,
                  tone: 'green',
                  pulse: true,
                  title: '외부 공급사 전문 에이전트',
                  sub: '독립 모델 · 독립 정책 운영',
                  badge: 'REMOTE AGENT',
                  badgeTone: 'green',
                  lines: ['• Task 접수 → 처리 → 산출물 반환', '• 장기 작업 시 진행 상태 스트리밍']
                },
                {
                  id: 'm1',
                  x: 24,
                  y: 268,
                  w: 235,
                  h: 115,
                  tone: 'blue',
                  title: '사내 ERP / 예산 MCP',
                  sub: 'MCP로 자기 도구 호출'
                },
                {
                  id: 'm2',
                  x: 540,
                  y: 268,
                  w: 252,
                  h: 115,
                  tone: 'amber',
                  title: '공급사 재고 / 물류 MCP',
                  sub: 'MCP로 자기 DB 조회'
                }
              ],
              wires: [
                { id: 'aa1', d: 'M 259 115 L 540 115', style: 'ok', label: 'A2A: Task 요청 (수평 협업)', labelX: 400, labelY: 100 },
                { id: 'aa2', d: 'M 540 160 L 259 160', style: 'normal', label: 'A2A: 상태 · 산출물(Artifact)', labelX: 400, labelY: 176 },
                { id: 'aa3', d: 'M 141 207 L 141 268', style: 'warn', label: 'MCP', labelX: 168, labelY: 237 },
                { id: 'aa4', d: 'M 666 207 L 666 268', style: 'warn', label: 'MCP', labelX: 693, labelY: 237 }
              ],
              packets: [
                { wire: 'aa1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'aa2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'aa3', kind: 'signal', count: 2, speed: 0.36 },
                { wire: 'aa4', kind: 'signal', count: 2, speed: 0.36 }
              ]
            }
          },
          {
            short: '비동기 이벤트 에이전트',
            badge: 'AMBIENT AGENT',
            badgeTone: 'green',
            title: '진짜 고부가가치 에이전트는 채팅창 밖에서 웹훅·큐 이벤트를 받아 자율 실행됩니다',
            body: '<p>사람이 채팅창에 일일이 말 걸어야만 움직이는 에이전트는 반쪽짜리입니다. 실무에서 폭발적 생산성을 내는 형태는 <b>GitHub PR 생성, Sentry 에러 알람, 고객 이메일 도착, 새벽 2시 스케줄</b> 같은 <span class="term">이벤트(Webhook / Queue)</span>가 에이전트를 자동으로 깨우는 <b>앰비언트(Ambient) 비동기 에이전트</b>입니다.</p><p>HTTP 요청을 오래 붙잡지 않도록 <b>이벤트 수신 → 즉시 202 Accepted → 메시지 큐(SQS/Redis) → 백그라운드 에이전트 워커 실행 → Slack/PR 코멘트 전달</b> 패턴으로 디커플링해야 트래픽 스파이크에도 무너지지 않습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '비동기 에이전트 필수 안전장치 3가지',
              text: '사람이 보고 있지 않을 때 혼자 돌기 때문에 ① 이벤트 중복 수신 방지(Event ID Dedup), ② 이벤트 폭주 시 동시 실행 상한(Concurrency Limit & Rate Limit), ③ 실패 시 사후 분석용 Dead-Letter Queue(DLQ)가 반드시 필요합니다.'
            },
            changes: [
              { type: 'add', text: 'Webhook/Cron → Queue → 비동기 에이전트 워커 → 알림 채널 디커플링' },
              { type: 'add', text: '동시성 제한 · 이벤트 중복 제거 · DLQ 장애 격리 설계' }
            ],
            hud: [
              { label: '트리거', value: 'Webhook · Queue · Cron', level: 'good' },
              { label: '확장성', value: '큐 기반 백프레셔 보호', level: 'good' },
              { label: '안전 필수', value: '중복 방지 + 동시성 상한', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'ev',
                  x: 24,
                  y: 62,
                  w: 195,
                  h: 295,
                  tone: 'blue',
                  title: '외부 이벤트 소스',
                  sub: '사람 입력 없이 자동 트리거',
                  badge: 'TRIGGERS',
                  badgeTone: 'blue',
                  lines: ['• GitHub PR Open 웹훅', '• Sentry 500 장애 알람', '• 신규 고객 문의 이메일', '• 매일 09:00 정기 브리핑']
                },
                {
                  id: 'q',
                  x: 278,
                  y: 118,
                  w: 185,
                  h: 185,
                  tone: 'amber',
                  title: '메시지 큐 + Dedup',
                  sub: '즉시 202 응답 · 폭주 완충',
                  badge: 'QUEUE',
                  badgeTone: 'amber',
                  lines: ['• 중복 이벤트 ID 제거', '• 동시 워커 수 제한', '• 실패 시 DLQ 격리']
                },
                {
                  id: 'wk',
                  x: 520,
                  y: 52,
                  w: 272,
                  h: 142,
                  tone: 'violet',
                  pulse: true,
                  title: '비동기 에이전트 워커',
                  sub: '백그라운드에서 조사·분석·수정',
                  badge: 'AMBIENT',
                  badgeTone: 'violet',
                  lines: ['• 로그 조회 + 원인 분석 + 패치 PR 생성', '• 체크포인트로 중단·승인 대기 지원']
                },
                {
                  id: 'noti',
                  x: 520,
                  y: 235,
                  w: 272,
                  h: 138,
                  tone: 'green',
                  pulse: true,
                  title: '결과 보고 & 승인 요청',
                  sub: 'Slack · GitHub PR · 이메일 전달',
                  badge: 'DELIVER',
                  badgeTone: 'green',
                  lines: ['• 개발자는 완성된 PR을 검토·승인만 수행']
                }
              ],
              wires: [
                { id: 'ae1', d: 'M 219 210 L 278 210', style: 'normal', label: '이벤트', labelX: 248, labelY: 194 },
                { id: 'ae2', d: 'M 463 175 C 492 175 492 123 520 123', style: 'warn', label: '구독', labelX: 491, labelY: 138 },
                { id: 'ae3', d: 'M 656 194 L 656 235', style: 'ok', label: '완료 보고', labelX: 698, labelY: 215 }
              ],
              packets: [
                { wire: 'ae1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'ae2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'ae3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
