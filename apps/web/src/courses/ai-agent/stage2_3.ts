import type { CourseModule } from '@diagram-hub/shared';

export const aiStage2_3: CourseModule[] = [
  {
    id: 'ai-m2',
    code: 'Stage 2',
    title: '에이전트 코어 루프 & 도구 호출',
    color: '#8b5cf6',
    lessons: [
      {
        id: 'ai-2-1-react',
        unit: '2-1',
        title: 'ReAct 루프: Thought → Action → Observation 순환 원리',
        subtitle: '생각만 하다가 환각에 빠지지 않고, 외부 도구 실행 결과(관찰)를 보며 목표까지 나아가는 핵심 엔진',
        tags: [
          { text: 'ReAct', tone: 'violet' },
          { text: '코어 루프', tone: 'blue' }
        ],
        goals: [
          '추론만 하는 CoT와 외부 환경에 접지(Grounding)하는 ReAct의 차이 이해',
          'Thought → Action → Observation 루프가 매 스텝 컨텍스트를 갱신하는 구조 파악',
          '무한 루프와 비용 폭주를 막는 종료 조건·max_steps 제어 방법 습득'
        ],
        legend: [
          { kind: 'signal', label: 'Thought / Action 지시' },
          { kind: 'ok', label: 'Observation 사실 피드백' },
          { kind: 'bad', label: '환각 / 루프 이탈' }
        ],
        steps: [
          {
            short: '외부 접지의 필요성',
            badge: 'GROUNDING',
            badgeTone: 'blue',
            title: '머릿속 추론(CoT)만으로는 "오늘 서버 상태"를 알 수 없습니다',
            body: '<p>Chain-of-Thought는 논리 전개에는 강하지만, 학습 시점 이후의 최신 정보나 사내 DB·파일 시스템·실시간 API를 보지 못한 채 <b>기억에만 의존해 추측(환각)</b>합니다.</p><p>에이전트가 실무 문제를 해결하려면 LLM의 추론을 <b>실제 외부 환경(Environment)에 연결(Grounding)</b>해, 직접 확인하고 행동할 수 있어야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유',
              text: '눈을 감고 머릿속으로만 "아마 냉장고에 우유가 있을 거야"라고 추론하는 것이 CoT라면, 직접 냉장고 문을 열어 눈으로 확인(Observation)한 뒤 장보기 계획을 세우는 것이 ReAct입니다.'
            },
            changes: [
              { type: 'del', text: '내부 가중치 기억에만 의존해 사실을 지어내던 폐쇄 추론 탈피' },
              { type: 'add', text: '외부 실행 환경(검색 · DB · 코드 · 셸)과의 양방향 피드백 연결' }
            ],
            paper: '<b>핵심 논문:</b> Shunyu Yao et al. (2023), <i>ReAct: Synergizing Reasoning and Acting in Language Models</i> (ICLR 2023)',
            hud: [
              { label: 'CoT 한계', value: '외부 사실 확인 불가', level: 'warn' },
              { label: 'ReAct 혁신', value: '추론 + 행동 시너지', level: 'good' },
              { label: '환각 감소', value: '실측 근거 기반 응답', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'cot',
                  x: 24,
                  y: 48,
                  w: 350,
                  h: 138,
                  tone: 'red',
                  title: '폐쇄형 추론 (CoT Only)',
                  sub: '외부 환경 접근 불가 → 기억에만 의존',
                  badge: 'HALLUCINATION',
                  badgeTone: 'red',
                  lines: ['• 질문: "주문 #904 배송 상태는?"', '• 모델: "보통 2일 걸리니 배송 완료일 듯" (거짓!)']
                },
                {
                  id: 'req',
                  x: 24,
                  y: 230,
                  w: 205,
                  h: 145,
                  tone: 'blue',
                  title: '사용자 목표 입력',
                  sub: '"주문 #904 상태 확인 후 안내"',
                  badge: 'GOAL',
                  badgeTone: 'blue',
                  lines: ['• 실시간 사실 조회 필수']
                },
                {
                  id: 'react',
                  x: 295,
                  y: 222,
                  w: 230,
                  h: 162,
                  tone: 'violet',
                  pulse: true,
                  title: 'ReAct 접지 실행',
                  sub: 'DB 조회 도구로 실제 상태 확인',
                  badge: 'GROUNDED',
                  badgeTone: 'violet',
                  lines: ['• Action: get_order(904)', '• Obs: "물류센터 지연(내일 도착)"']
                },
                {
                  id: 'ok',
                  x: 582,
                  y: 230,
                  w: 212,
                  h: 145,
                  tone: 'green',
                  pulse: true,
                  title: '사실 기반 정확 응답',
                  sub: '추측 0% · 실측 데이터 근거',
                  badge: 'VERIFIED',
                  badgeTone: 'green',
                  lines: ['• "현재 물류센터 지연으로', '  내일 도착 예정입니다."']
                }
              ],
              wires: [
                { id: 'r1', d: 'M 229 302 L 295 302', style: 'normal' },
                { id: 'r2', d: 'M 525 302 L 582 302', style: 'ok', label: '실측 근거', labelX: 553, labelY: 286 }
              ],
              packets: [
                { wire: 'r1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'r2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'T-A-O 순환 엔진',
            badge: 'CORE LOOP',
            badgeTone: 'violet',
            title: 'Thought(계획) → Action(실행) → Observation(관찰)을 완료까지 돌립니다',
            body: '<p><span class="term">ReAct(Reason + Act)</span>는 1) <b>Thought</b>: 현재까지 모은 정보로 다음 할 일을 계획하고, 2) <b>Action</b>: 구체적인 도구 호출을 실행하며, 3) <b>Observation</b>: 돌아온 실행 결과를 대화 히스토리에 추가하는 <b>단순하지만 강력한 while 루프</b>입니다.</p><p>중간에 예상과 다른 에러나 빈 결과가 돌아와도, 다음 턴 Thought에서 스스로 검색어를 바꾸거나 다른 도구를 택하며 목표에 수렴합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '코드로 보면 놀라울 만큼 단순합니다',
              text: '거창한 프레임워크 없이도 `while step < max_steps` 루프 안에서 LLM 호출 → `tool_calls`가 있으면 실행 후 메시지 append → 없으면 최종 응답 반환, 이 25줄이 현대 에이전트의 심장입니다.'
            },
            changes: [
              { type: 'add', text: 'Thought · Action · Observation 3박자 반복 실행 사이클 구성' },
              { type: 'mod', text: '도구 출력이 다음 턴 추론 컨텍스트로 자동 주입되어 동적 적응' }
            ],
            paper: '<b>핵심 논문:</b> Yao et al. (2023), <i>ReAct</i> (ICLR 2023) — HotpotQA · Fever · ALFWorld 벤치마크 검증',
            hud: [
              { label: '루프 구조', value: 'Thought → Act → Obs', level: 'good' },
              { label: '종료 조건', value: 'tool_calls 없음(완료)', level: 'good' },
              { label: '적응력', value: '관찰 보고 동적 수정', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'goal',
                  x: 24,
                  y: 130,
                  w: 176,
                  h: 162,
                  tone: 'blue',
                  title: '사용자 목표',
                  sub: '"결제 API 500 원인 찾아 수정"',
                  badge: 'START',
                  badgeTone: 'blue',
                  lines: ['• 초기 컨텍스트 입력', '• 도구 목록 함께 전달']
                },
                {
                  id: 'brain',
                  x: 268,
                  y: 52,
                  w: 245,
                  h: 152,
                  tone: 'violet',
                  pulse: true,
                  title: 'LLM 두뇌 (Thought + Action)',
                  sub: '현재 상태 평가 → 다음 도구 선택',
                  badge: 'REASON',
                  badgeTone: 'violet',
                  lines: ['• Thought: "에러 로그부터 읽자"', '• Action: read_logs("payment")', '• 완료 시 최종 답변 반환']
                },
                {
                  id: 'env',
                  x: 268,
                  y: 256,
                  w: 245,
                  h: 142,
                  tone: 'amber',
                  title: '실행 환경 (Observation)',
                  sub: 'Shell · DB · Search · Code',
                  badge: 'ACT / OBS',
                  badgeTone: 'amber',
                  lines: ['• 실제 도구 실행 수행', '• 결과/에러를 히스토리에 추가']
                },
                {
                  id: 'done',
                  x: 584,
                  y: 130,
                  w: 210,
                  h: 162,
                  tone: 'green',
                  pulse: true,
                  title: '검증된 최종 완료',
                  sub: '테스트 통과 확인 후 응답',
                  badge: 'DONE',
                  badgeTone: 'green',
                  lines: ['• 원인 분석 + 수정 완료', '• 근거 로그 함께 보고']
                }
              ],
              wires: [
                { id: 'ra1', d: 'M 200 210 C 234 210 234 128 268 128', style: 'normal' },
                { id: 'ra2', d: 'M 332 204 L 332 256', style: 'warn', label: 'Action', labelX: 298, labelY: 230 },
                { id: 'ra3', d: 'M 448 256 L 448 204', style: 'ok', label: 'Observation', labelX: 492, labelY: 230 },
                { id: 'ra4', d: 'M 513 128 C 548 128 548 210 584 210', style: 'ok', label: '종료', labelX: 550, labelY: 152 }
              ],
              packets: [
                { wire: 'ra1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'ra2', kind: 'signal', count: 2, speed: 0.44 },
                { wire: 'ra3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'ra4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '루프 안전장치',
            badge: 'GUARDRAILS',
            badgeTone: 'green',
            title: '무한 루프를 막는 3중 브레이크(스텝·중복감지·예산)를 반드시 겁니다',
            body: '<p>ReAct 루프가 실패할 때 가장 흔한 증상은 <b>같은 인자로 똑같은 실패 도구를 무한 반복</b>하는 것입니다. 이를 막기 위해 런타임 루프에 3가지 하드 브레이크를 심어야 합니다.</p><p>① <span class="term">max_steps</span>(예: 최대 12회) 제한, ② <b>동일 도구·동일 인자 2회 연속 호출 감지</b> 시 강제 힌트 주입 또는 중단, ③ 누적 토큰·비용이 예산에 도달하면 <b>"지금까지 모은 근거로 최선의 부분 답변"</b>을 강제 생성하는 우아한 종료(Graceful Stop)입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '종료 직전 마지막 1턴 팁',
              text: 'max_steps에 도달했을 때 에러를 던지고 꺼버리면 사용자는 아무 결과도 못 받습니다. 마지막 스텝에서는 도구 목록을 비운 채 LLM을 한 번 더 불러 "지금까지의 조사 결과와 남은 막힘 지점을 요약해줘"로 마무리하세요.'
            },
            changes: [
              { type: 'add', text: 'Max Steps · 중복 호출 감지기 · 토큰 예산 상한 3중 브레이크 장착' },
              { type: 'add', text: '예산 소진 시 도구 없이 요약 응답을 내는 Graceful Fallback 구현' }
            ],
            hud: [
              { label: '스텝 상한', value: 'max_steps = 8~15', level: 'good' },
              { label: '중복 루프 감지', value: '동일 호출 2회 시 개입', level: 'good' },
              { label: '종료 전략', value: 'Graceful 부분 요약', level: 'good' }
            ],
            diagram: {
              banners: [{ type: 'wall', x: 404, y1: 32, y2: 398, label: '런타임 루프 안전 브레이크', tone: 'green' }],
              nodes: [
                {
                  id: 'loop',
                  x: 24,
                  y: 112,
                  w: 245,
                  h: 196,
                  tone: 'amber',
                  title: 'ReAct 실행 루프 모니터',
                  sub: '매 스텝마다 3가지 지표 검사',
                  badge: 'MONITOR',
                  badgeTone: 'amber',
                  lines: ['• 현재 스텝: step <= max_steps?', '• 직전 (tool, args) 중복 여부?', '• 누적 토큰 비용 <= 예산 상한?']
                },
                {
                  id: 'go',
                  x: 492,
                  y: 52,
                  w: 300,
                  h: 138,
                  tone: 'green',
                  pulse: true,
                  title: '정상 진행 → 다음 스텝 허용',
                  sub: '모든 안전 조건 통과 시 도구 실행',
                  badge: 'CONTINUE',
                  badgeTone: 'green',
                  lines: ['• 새로운 도구/인자 탐색 지속', '• 목표 달성 시 깔끔히 종료']
                },
                {
                  id: 'stop',
                  x: 492,
                  y: 232,
                  w: 300,
                  h: 148,
                  tone: 'red',
                  title: '상한 도달 → Graceful Stop',
                  sub: '도구 비활성화 후 최종 요약 생성',
                  badge: 'HALT & SUMMARIZE',
                  badgeTone: 'red',
                  lines: ['• 무한 루프·과금 폭탄 즉시 차단', '• 현재까지 확인된 사실과 한계 보고']
                }
              ],
              wires: [
                { id: 'lg1', d: 'M 269 170 C 350 170 420 121 492 121', style: 'ok', label: '정상', labelX: 332, labelY: 138 },
                { id: 'lg2', d: 'M 269 250 C 350 250 420 306 492 306', style: 'bad', label: '한계 초과', labelX: 332, labelY: 288 }
              ],
              packets: [
                { wire: 'lg1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'lg2', kind: 'bad', count: 2, speed: 0.34 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-2-2-toolcall',
        unit: '2-2',
        title: 'Function / Tool Calling 계약 설계와 에러 메시지 기반 자가 복구',
        subtitle: 'LLM이 도구를 헷갈리지 않게 명세를 설계하고, 실패 시 친절한 에러 피드백으로 스스로 고치게 만드는 기술',
        tags: [
          { text: 'Tool Calling', tone: 'blue' },
          { text: '자가 복구', tone: 'mint' }
        ],
        goals: [
          'LLM이 함수를 직접 실행하지 않고 "호출 요청 JSON"만 내고 Host가 실행하는 보안 경계 이해',
          '도구 이름·설명·파라미터 스키마가 프롬프트보다 중요한 이유(Toolformer 직관) 파악',
          '에러 메시지를 "수정 가이드"로 돌려주어 에이전트가 자가 복구하는 루프 설계'
        ],
        legend: [
          { kind: 'signal', label: 'tool_call JSON 요청' },
          { kind: 'bad', label: '검증 실패 / 에러 가이드' },
          { kind: 'ok', label: '자가 복구 후 성공' }
        ],
        steps: [
          {
            short: 'Host 실행 경계',
            badge: 'CONTRACT',
            badgeTone: 'blue',
            title: 'LLM은 함수를 직접 실행하지 않습니다 — 호출 JSON만 제안합니다',
            body: '<p>많은 초보자가 "LLM이 내 DB에 직접 접속해 쿼리를 날린다"고 오해합니다. 실제로 LLM은 텍스트/JSON 토큰만 생성할 뿐이며, 실제 API 호출·DB 쿼리·권한 검증은 전적으로 <span class="term">우리 애플리케이션 코드(Host Runtime)</span>가 수행합니다.</p><p>즉, <b>Tool Calling</b>은 LLM과 Host 사이에 주고받는 <b>엄격한 요청-응답 계약(Protocol)</b>이며, Host는 언제든 위험한 호출을 거절하거나 인자를 검증할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '초보자 비유',
              text: 'LLM은 수술실 밖에서 지시를 내리는 "컨설턴트"이고, 실제 메스를 쥐고 검증 후 집도하는 "주치의"가 Host 런타임입니다. 컨설턴트가 위험한 약 처방을 적어내면 주치의(Host)가 거부할 수 있습니다.'
            },
            changes: [
              { type: 'add', text: 'LLM(의사결정 JSON 생성)과 Host(권한 검증·실제 실행) 역할 분리' },
              { type: 'mod', text: '모든 도구 인자를 실행 전 Host 측 스키마·권한 레이어에서 검사' }
            ],
            paper: '<b>핵심 논문:</b> Timo Schick et al. (2023), <i>Toolformer: Language Models Can Teach Themselves to Use Tools</i> (NeurIPS 2023)',
            hud: [
              { label: 'LLM 역할', value: 'tool_call JSON 생성', level: 'good' },
              { label: 'Host 역할', value: '검증 · 실행 · 결과 반환', level: 'good' },
              { label: '보안 통제권', value: '100% 개발자 코드', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'spec',
                  x: 24,
                  y: 115,
                  w: 206,
                  h: 192,
                  tone: 'blue',
                  title: '도구 명세 (Tools JSON)',
                  sub: '이름 · 용도 · 파라미터 타입',
                  badge: 'SCHEMA',
                  badgeTone: 'blue',
                  lines: ['• search_orders(user_id, days)', '• 필수/선택 필드 명시', '• 허용 Enum 값 지정']
                },
                {
                  id: 'llm',
                  x: 298,
                  y: 115,
                  w: 215,
                  h: 192,
                  tone: 'violet',
                  pulse: true,
                  title: 'LLM 추론 엔진',
                  sub: '실행 권한 없음 · JSON만 출력',
                  badge: 'TOOL_CALL',
                  badgeTone: 'violet',
                  lines: ['• {"name":"search_orders",', '•  "args":{"user_id":42,', '•          "days":7}}']
                },
                {
                  id: 'host',
                  x: 580,
                  y: 115,
                  w: 214,
                  h: 192,
                  tone: 'green',
                  pulse: true,
                  title: 'Host 런타임 실행기',
                  sub: '권한 체크 → 실행 → 결과 반환',
                  badge: 'EXECUTE',
                  badgeTone: 'green',
                  lines: ['• 세션 소유자 user_id==42 검증', '• 실제 DB 조회 후 JSON 반환', '• tool_result 메시지로 전달']
                }
              ],
              wires: [
                { id: 'tc1', d: 'M 230 211 L 298 211', style: 'normal', label: '명세 주입', labelX: 264, labelY: 196 },
                { id: 'tc2', d: 'M 513 175 L 580 175', style: 'warn', label: 'JSON Call', labelX: 546, labelY: 160 },
                { id: 'tc3', d: 'M 580 245 L 513 245', style: 'ok', label: 'Tool Result', labelX: 546, labelY: 262 }
              ],
              packets: [
                { wire: 'tc1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'tc2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'tc3', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '도구 명세 설계',
            badge: 'DESIGN',
            badgeTone: 'violet',
            title: '도구 설명(Description)이 부실하거나 개수가 30개를 넘으면 정확도가 무너집니다',
            body: '<p>LLM은 도구 내부 코드를 보지 못합니다. 오직 <b>도구 이름, 설명, 파라미터 description</b>만 읽고 호출을 결정합니다. "날짜를 넣으세요" 대신 <b>"ISO-8601 형식(YYYY-MM-DD), 기본값 오늘, 최대 90일 범위"</b>처럼 예시와 제약을 넣어야 오호출이 사라집니다.</p><p>또한 비슷한 도구(<code>get_user</code>, <code>find_user</code>, <code>fetch_customer</code>)를 잔뜩 넣으면 혼란과 토큰 낭비가 급증하므로 <b>역할이 겹치지 않는 5~15개 내외</b>로 통합 설계하는 것이 정석입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '도구 설계 체크리스트',
              text: '1) 언제 쓰고 언제 쓰지 말아야 하는지 명시 2) 절대경로/날짜 형식 등 포맷 예시 포함 3) LLM이 잘 못 채우는 내부 ID(세션 user_id 등)는 인자로 받지 말고 Host가 자동 주입하세요.'
            },
            changes: [
              { type: 'del', text: '기능이 중복된 미세 CRUD 도구 30개를 고수준 목적별 도구 8개로 통합' },
              { type: 'add', text: '파라미터별 포맷 예시·제약·"사용 금지 상황" 설명 보강' }
            ],
            hud: [
              { label: '적정 도구 수', value: '컨텍스트당 5~15개', level: 'good' },
              { label: '보안 팁', value: 'user_id는 Host가 주입', level: 'good' },
              { label: '설계 핵심', value: '설명이 곧 프롬프트', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'bad',
                  x: 24,
                  y: 60,
                  w: 348,
                  h: 300,
                  tone: 'red',
                  title: '나쁜 도구 명세 (오호출 유발)',
                  sub: '중복 많고 설명이 빈약함',
                  badge: 'AMBIGUOUS',
                  badgeTone: 'red',
                  lines: [
                    '• get_data(q, dt, uid)',
                    '• fetch_data(query, date)',
                    '• 날짜 형식이 "어제"인지 "20250101"인지 불명',
                    '• uid를 LLM이 임의로 추측해 타인 조회 위험',
                    '→ 도구 선택 오류율 35% 이상!'
                  ]
                },
                {
                  id: 'good',
                  x: 446,
                  y: 60,
                  w: 348,
                  h: 300,
                  tone: 'green',
                  pulse: true,
                  title: '좋은 도구 명세 (계약형 설계)',
                  sub: '의도가 선명하고 오용 여지 차단',
                  badge: 'CRYSTAL CLEAR',
                  badgeTone: 'green',
                  lines: [
                    '• list_my_orders(start_date, status)',
                    '• start_date: "YYYY-MM-DD" (예: "2026-03-01")',
                    '• status: Enum("paid"|"shipped"|"refunded")',
                    '• user_id는 인증 토큰에서 Host가 자동 바인딩',
                    '→ 첫 시도 정확도 98% 이상!'
                  ]
                }
              ],
              wires: [
                { id: 'td1', d: 'M 372 210 L 446 210', style: 'ok', label: '정제', labelX: 409, labelY: 194 }
              ],
              packets: [{ wire: 'td1', kind: 'ok', count: 3, speed: 0.4 }]
            }
          },
          {
            short: '에러 기반 자가 복구',
            badge: 'SELF-HEAL',
            badgeTone: 'green',
            title: '불친절한 "400 Error" 대신 "무엇을 어떻게 고칠지" 돌려주면 LLM이 스스로 복구합니다',
            body: '<p>도구 실행이 실패했을 때 <code>"Error: 400 Bad Request"</code>만 반환하면 LLM은 무엇이 틀렸는지 몰라 똑같은 잘못된 인자를 반복합니다.</p><p>반면 <code>"Error: start_date \'3월 1일\'은 잘못된 형식입니다. \'YYYY-MM-DD\'(예: \'2026-03-01\')로 다시 호출하세요."</code>처럼 <span class="term">실행 가능한 수정 힌트(Actionable Error Message)</span>를 반환하면, LLM이 다음 턴에 즉시 인자를 고쳐 <b>자가 복구(Self-Correction)</b>합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실전 프로 팁: 에러 메시지도 UI다',
              text: '사람 개발자를 위한 스택트레이스 50줄 대신, 에이전트 모델이 읽고 바로 수정할 수 있는 2줄짜리 구조화 에러(`error_code`, `invalid_field`, `expected_format`, `suggestion`)를 돌려주세요.'
            },
            changes: [
              { type: 'del', text: '불투명한 HTTP 코드나 장황한 스택트레이스 원문 노출 제거' },
              { type: 'add', text: '실패 필드 + 올바른 포맷 예시 + 대안 행동이 담긴 자가 복구 에러 반환' }
            ],
            hud: [
              { label: '불친절 에러', value: '동일 실수 무한 반복', level: 'bad' },
              { label: '가이드형 에러', value: '1턴 만에 자가 복구', level: 'good' },
              { label: '재시도 상한', value: '도구당 최대 2~3회', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'call1',
                  x: 24,
                  y: 120,
                  w: 205,
                  h: 185,
                  tone: 'amber',
                  title: '1차 호출 (실수 발생)',
                  sub: '날짜 포맷 오류 입력',
                  badge: 'TRY #1',
                  badgeTone: 'amber',
                  lines: ['• list_my_orders(', '•   start_date="3월 1일"', '• )']
                },
                {
                  id: 'err',
                  x: 295,
                  y: 62,
                  w: 235,
                  h: 132,
                  tone: 'red',
                  title: 'Actionable 에러 반환',
                  sub: '원인 + 정답 포맷을 명시',
                  badge: 'HINT',
                  badgeTone: 'red',
                  lines: ['• invalid: start_date', '• expected: "YYYY-MM-DD"', '• hint: "2026-03-01"로 재시도']
                },
                {
                  id: 'fix',
                  x: 295,
                  y: 235,
                  w: 235,
                  h: 132,
                  tone: 'violet',
                  pulse: true,
                  title: '2차 호출 (자가 수정)',
                  sub: '에러 힌트 읽고 인자 교정',
                  badge: 'TRY #2',
                  badgeTone: 'violet',
                  lines: ['• list_my_orders(', '•   start_date="2026-03-01"', '• )']
                },
                {
                  id: 'ok',
                  x: 590,
                  y: 120,
                  w: 204,
                  h: 185,
                  tone: 'green',
                  pulse: true,
                  title: '복구 완료 & 결과 수신',
                  sub: '사용자 개입 없이 자동 성공',
                  badge: 'RECOVERED',
                  badgeTone: 'green',
                  lines: ['• 정상 주문 4건 조회', '• 전체 파이프라인 무중단', '• 체감 안정성 대폭 상승']
                }
              ],
              wires: [
                { id: 'sh1', d: 'M 229 175 C 262 175 262 128 295 128', style: 'bad', label: '실패', labelX: 262, labelY: 138 },
                { id: 'sh2', d: 'M 412 194 L 412 235', style: 'warn', label: '힌트 반영', labelX: 454, labelY: 215 },
                { id: 'sh3', d: 'M 530 301 C 560 301 560 212 590 212', style: 'ok', label: '성공', labelX: 560, labelY: 245 }
              ],
              packets: [
                { wire: 'sh1', kind: 'bad', count: 2, speed: 0.38 },
                { wire: 'sh2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'sh3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-2-3-reflexion',
        unit: '2-3',
        title: 'Reflexion: 실행 실패를 언어적 피드백으로 회고해 다음 시도를 개선하는 루프',
        subtitle: '모델을 재학습하지 않고도 "왜 틀렸는지 오답 노트(Self-Reflection)"를 써서 다음 시도 정답률을 끌어올리는 전략',
        tags: [
          { text: 'Reflexion', tone: 'violet' },
          { text: '오답 회고', tone: 'mint' }
        ],
        goals: [
          '가중치 업데이트(RL) 없이 언어적 피드백으로 성능을 높이는 Verbal RL 개념 이해',
          'Actor → Evaluator → Self-Reflection → Episodic Memory 4요소 순환 구조 파악'
        ],
        legend: [
          { kind: 'signal', label: '실행 시도 (Actor)' },
          { kind: 'bad', label: '실패 평가 & 원인 분석' },
          { kind: 'ok', label: '회고 반영 재도전 성공' }
        ],
        steps: [
          {
            short: '언어적 강화학습',
            badge: 'VERBAL RL',
            badgeTone: 'violet',
            title: '가중치를 안 바꾸고도 "오답 노트"를 컨텍스트에 넣어 실력을 키웁니다',
            body: '<p>기존 강화학습(RL)은 보상 점수(0점/1점)만으로 모델 가중치를 업데이트해야 해 비용이 막대합니다. <span class="term">Reflexion(Shinn et al., 2023)</span>은 실행이 실패했을 때 단순 점수 대신 <b>"내가 어떤 가정 때문에 실패했고, 다음에는 무엇을 바꿔야 하는지" 자연어 회고(Reflection)</b>를 생성합니다.</p><p>이 회고를 에피소드 메모리에 저장하고 다음 시도의 프롬프트에 주입하면, 같은 실수를 반복하지 않고 코딩·추론 성공률이 극적으로 올라갑니다.</p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '초보자 비유',
              text: '시험에서 "틀림(0점)" 도장만 받고 다시 푸는 게 아니라, "3번 문제에서 음수 경계 조건을 빼먹었다. 다음엔 빈 배열과 음수를 먼저 체크하자"라고 오답 노트를 적고 재응시하는 것과 같습니다.'
            },
            changes: [
              { type: 'add', text: '이진 실패 신호(Pass/Fail)를 구체적 언어 회고(Verbal Feedback)로 변환' },
              { type: 'mod', text: '파인튜닝 없이 테스트 타임 메모리만으로 코딩(HumanEval) 정확도 대폭 향상' }
            ],
            paper: '<b>핵심 논문:</b> Noah Shinn et al. (2023), <i>Reflexion: Language Agents with Verbal Reinforcement Learning</i> (NeurIPS 2023)',
            hud: [
              { label: '학습 방식', value: '가중치 고정 · 언어 회고', level: 'good' },
              { label: '필수 전제', value: '객관적 평가기(테스트 등)', level: 'warn' },
              { label: '권장 회수', value: '최대 2~3회 에피소드', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'raw',
                  x: 24,
                  y: 52,
                  w: 350,
                  h: 132,
                  tone: 'red',
                  title: '단순 재시도 (회고 없음)',
                  sub: '"틀렸으니 다시 해봐" → 같은 실수 반복',
                  badge: 'BLIND RETRY',
                  badgeTone: 'red',
                  lines: ['• 실패 원인 분석 없이 확률적 재시도', '• 토큰만 소모하고 똑같은 버그 재생산']
                },
                {
                  id: 'try1',
                  x: 24,
                  y: 230,
                  w: 210,
                  h: 145,
                  tone: 'amber',
                  title: '1차 시도 실패',
                  sub: '단위 테스트 2건 실패',
                  badge: 'FAIL',
                  badgeTone: 'red',
                  lines: ['• 빈 문자열 입력 시 크래시']
                },
                {
                  id: 'ref',
                  x: 292,
                  y: 222,
                  w: 238,
                  h: 162,
                  tone: 'violet',
                  pulse: true,
                  title: 'Self-Reflection 오답 노트',
                  sub: '실패 원인과 수정 전략을 언어화',
                  badge: 'REFLECT',
                  badgeTone: 'violet',
                  lines: ['• 원인: null/빈 입력 가드 누락', '• 전략: 함수 첫 줄에 조기 반환 추가', '• 메모리에 저장 후 2차 시도 주입']
                },
                {
                  id: 'try2',
                  x: 586,
                  y: 230,
                  w: 208,
                  h: 145,
                  tone: 'green',
                  pulse: true,
                  title: '2차 시도 테스트 통과',
                  sub: '동일 실수 차단 · 품질 수렴',
                  badge: 'PASS',
                  badgeTone: 'green',
                  lines: ['• 모든 테스트 케이스 100% 통과', '• 파인튜닝 비용 0원']
                }
              ],
              wires: [
                { id: 'rf1', d: 'M 234 302 L 292 302', style: 'bad', label: '로그 전달', labelX: 263, labelY: 286 },
                { id: 'rf2', d: 'M 530 302 L 586 302', style: 'ok', label: '회고 주입', labelX: 558, labelY: 286 }
              ],
              packets: [
                { wire: 'rf1', kind: 'bad', count: 2, speed: 0.38 },
                { wire: 'rf2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: '4요소 순환 구조',
            badge: 'ARCHITECTURE',
            badgeTone: 'green',
            title: 'Actor · Evaluator · Self-Reflection · Memory 4개 모듈이 맞물려 돕니다',
            body: '<p>실전 Reflexion 파이프라인은 4가지 역할로 깔끔하게 분리됩니다. ① <b>Actor</b>(실제 코드/답변 생성), ② <b>Evaluator</b>(유닛 테스트·컴파일러·루브릭 채점기), ③ <b>Self-Reflection</b>(실패 궤적을 읽고 핵심 교훈 3줄 압축), ④ <b>Episodic Memory</b>(최근 1~3개 회고만 유지하는 슬라이딩 버퍼)입니다.</p><p>중요한 실무 규칙: <b>Evaluator가 거짓 양성(틀렸는데 맞다고 채점)</b>을 내면 회고가 아예 작동하지 않으므로, 가급적 <b>테스트 코드·린터·SQL 실행기 같은 결정론적 검증기</b>를 Evaluator로 연결해야 효과가 가장 큽니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '회고 루프의 함정: 과잉 회고',
              text: '회고 메모리가 5개 이상 쌓이면 컨텍스트가 길어지고 과거 실수에 과도하게 집착해 오히려 새 버그를 만듭니다. 최근 2~3개 핵심 회고만 슬라이딩 윈도우로 유지하세요.'
            },
            changes: [
              { type: 'add', text: 'Actor · Deterministic Evaluator · Reflector · Sliding Memory 분리' },
              { type: 'mod', text: '객관적 실행 검증(테스트/린터)과 결합해 자가 개선 신뢰도 극대화' }
            ],
            hud: [
              { label: '최고의 Evaluator', value: '단위 테스트 · 컴파일러', level: 'good' },
              { label: '메모리 버퍼', value: '최근 2~3개 회고만 유지', level: 'good' },
              { label: '중단 조건', value: '통과 또는 3회 한도', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'actor',
                  x: 24,
                  y: 62,
                  w: 215,
                  h: 132,
                  tone: 'blue',
                  pulse: true,
                  title: '① Actor (생성 에이전트)',
                  sub: '코드 작성 · 계획 수립 · 도구 실행',
                  badge: 'ACT',
                  badgeTone: 'blue',
                  lines: ['• 메모리의 과거 교훈을 참조', '• 개선된 해법(Trajectory) 생성']
                },
                {
                  id: 'eval',
                  x: 312,
                  y: 62,
                  w: 215,
                  h: 132,
                  tone: 'amber',
                  title: '② Evaluator (객관 평가기)',
                  sub: '유닛 테스트 · 컴파일러 · 린터',
                  badge: 'CHECK',
                  badgeTone: 'amber',
                  lines: ['• Pass → 즉시 최종 완료!', '• Fail → 에러 궤적 전달']
                },
                {
                  id: 'done',
                  x: 598,
                  y: 62,
                  w: 196,
                  h: 132,
                  tone: 'green',
                  pulse: true,
                  title: '검증 통과 완료',
                  sub: '신뢰할 수 있는 최종 산출물',
                  badge: 'PASS',
                  badgeTone: 'green',
                  lines: ['• 모든 테스트 케이스 통과']
                },
                {
                  id: 'refl',
                  x: 312,
                  y: 252,
                  w: 215,
                  h: 135,
                  tone: 'violet',
                  title: '③ Self-Reflection 모델',
                  sub: '실패 원인 진단 & 교훈 압축',
                  badge: 'DIAGNOSE',
                  badgeTone: 'violet',
                  lines: ['• "왜 실패했는가?" 3줄 요약', '• 다음 시도의 구체 수정 지침']
                },
                {
                  id: 'mem',
                  x: 24,
                  y: 252,
                  w: 215,
                  h: 135,
                  tone: 'sand',
                  title: '④ Episodic Memory',
                  sub: '최근 1~3개 회고 슬라이딩 보관',
                  badge: 'MEMORY',
                  badgeTone: 'amber',
                  lines: ['• Actor 프롬프트에 재주입', '• 같은 실수 재발 방지']
                }
              ],
              wires: [
                { id: 'rx1', d: 'M 239 128 L 312 128', style: 'normal', label: '산출물', labelX: 275, labelY: 112 },
                { id: 'rx2', d: 'M 527 128 L 598 128', style: 'ok', label: 'Pass', labelX: 562, labelY: 112 },
                { id: 'rx3', d: 'M 419 194 L 419 252', style: 'bad', label: 'Fail 궤적', labelX: 462, labelY: 223 },
                { id: 'rx4', d: 'M 312 319 L 239 319', style: 'warn', label: '교훈 저장', labelX: 275, labelY: 304 },
                { id: 'rx5', d: 'M 131 252 L 131 194', style: 'ok', label: '재주입', labelX: 162, labelY: 223 }
              ],
              packets: [
                { wire: 'rx1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'rx2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'rx3', kind: 'bad', count: 2, speed: 0.36 },
                { wire: 'rx4', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'rx5', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-2-4-aci',
        unit: '2-4',
        title: 'ACI(Agent-Computer Interface) 설계: SWE-agent가 코딩 성능을 끌어올린 비결',
        subtitle: '인간용 UI/CLI를 그대로 던지지 말고, AI 에이전트가 실수 없이 다루기 좋은 전용 인터페이스(ACI)를 설계하는 법',
        tags: [
          { text: 'ACI 설계', tone: 'violet' },
          { text: 'SWE-agent', tone: 'blue' }
        ],
        goals: [
          '인간에게 좋은 인터페이스(UI/HCI)와 에이전트에게 좋은 인터페이스(ACI)의 결정적 차이 이해',
          'SWE-agent가 파일 뷰어·검색·편집 린터 가드레일만으로 모델 교체 없이 성능을 끌어올린 원리 파악'
        ],
        legend: [
          { kind: 'bad', label: '인간용 Raw CLI 혼란' },
          { kind: 'ok', label: 'ACI 구조화 피드백' }
        ],
        steps: [
          {
            short: 'HCI vs ACI',
            badge: 'CONCEPT',
            badgeTone: 'blue',
            title: '같은 LLM이라도 "도구 인터페이스(ACI)"를 바꾸면 해결률이 몇 배로 뜁니다',
            body: '<p>사람에게는 GUI나 자유로운 Linux 셸(<code>vim</code>, <code>sed</code>, <code>grep</code>)이 편하지만, LLM 에이전트에게 맨바닥 셸을 던져주면 5,000줄 로그가 쏟아져 컨텍스트가 터지거나 <code>sed</code> 이스케이프 문법 실수로 파일을 망가뜨립니다.</p><p>프린스턴대 연구팀의 <span class="term">SWE-agent(NeurIPS 2024)</span>는 모델을 바꾸지 않고 오직 <b>에이전트 친화적 인터페이스인 ACI(Agent-Computer Interface)</b>를 정교하게 설계한 것만으로 GitHub 실전 버그 해결률을 획기적으로 끌어올렸습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유',
              text: '시각장애인용 점자 인터페이스나 공장 로봇용 전용 지그(Jig)가 따로 있듯, LLM 에이전트도 "토큰 창과 텍스트 입출력"이라는 신체 구조에 딱 맞는 전용 손잡이(ACI)를 만들어 줘야 최고의 실력을 냅니다.'
            },
            changes: [
              { type: 'del', text: '무제한 출력·복잡한 이스케이프가 필요한 원시 Linux CLI 직접 노출 지양' },
              { type: 'add', text: '에이전트의 인지 특성(토큰 한도 · 줄 번호 기반 편집)에 맞춘 ACI 계층 도입' }
            ],
            paper: '<b>핵심 논문:</b> John Yang et al. (2024), <i>SWE-agent: Agent-Computer Interfaces Enable Automated Software Engineering</i> (NeurIPS 2024)',
            hud: [
              { label: '핵심 통찰', value: '프롬프트만큼 중요한 ACI', level: 'good' },
              { label: '개선 레버', value: '도구 출력·편집·가드레일', level: 'good' },
              { label: '실무 적용', value: '코딩·브라우저·DB 에이전트', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'raw',
                  x: 24,
                  y: 55,
                  w: 350,
                  h: 305,
                  tone: 'red',
                  title: 'Raw 인간용 CLI (에이전트 취약)',
                  sub: 'LLM이 자주 실패하는 원시 명령',
                  badge: 'RAW SHELL',
                  badgeTone: 'red',
                  lines: [
                    '• cat large_file.ts → 4,000줄 폭탄 출력',
                    '• grep -rn "id" → 결과 800건 컨텍스트 오염',
                    '• sed -i 편집 → 따옴표·들여쓰기 깨짐',
                    '• 문법 깨진 채 저장되어 뒤늦게 테스트 실패'
                  ]
                },
                {
                  id: 'aci',
                  x: 444,
                  y: 55,
                  w: 350,
                  h: 305,
                  tone: 'green',
                  pulse: true,
                  title: '설계된 ACI (에이전트 최적화)',
                  sub: 'SWE-agent 스타일 전용 인터페이스',
                  badge: 'ACI LAYER',
                  badgeTone: 'green',
                  lines: [
                    '• open(file, line) → 100줄 창 + 줄번호 표시',
                    '• search_dir → 파일당 요약·상한 50건 제한',
                    '• edit(start, end, new) → 명확한 범위 치환',
                    '• 저장 직전 자동 린터 검사 → 문법 오류 즉시 거부'
                  ]
                }
              ],
              wires: [
                { id: 'ac1', d: 'M 374 208 L 444 208', style: 'ok', label: 'ACI 설계', labelX: 409, labelY: 192 }
              ],
              packets: [{ wire: 'ac1', kind: 'ok', count: 3, speed: 0.4 }]
            }
          },
          {
            short: 'ACI 3대 핵심 패턴',
            badge: 'PATTERNS',
            badgeTone: 'green',
            title: '페이지 뷰어 · 자동 린터 가드레일 · 압축 상태 피드백이 ACI의 3대 기둥입니다',
            body: '<p>실전에서 코딩·업무 에이전트를 만들 때 바로 써먹을 수 있는 <span class="term">ACI 3대 설계 패턴</span>은 다음과 같습니다. ① <b>창문형 뷰어(Windowed Viewer)</b>: 한 번에 100줄씩 줄번호와 함께 보여줘 컨텍스트 폭발 방지, ② <b>즉시 린터 가드레일</b>: 편집 직후 문법 오류면 아예 반영을 취소하고 수정 전 상태를 유지, ③ <b>명확한 상태 요약</b>: 빈 출력 대신 "0건 일치 · 현재 위치: auth.ts 120~220줄"을 항상 명시합니다.</p><p>Anthropic 역시 "프롬프트 튜닝에 쓰는 시간만큼 도구 정의와 ACI 테스트에 투자하라"고 강조합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '도구 출력 설계 황금률',
              text: '명령이 성공했는데 stdout이 비어 있으면 LLM은 "실패했나?" 하고 똑같은 명령을 다시 실행합니다. 성공 시 항상 `"OK: 3개 행 업데이트 완료 (현재 총 12건)"`처럼 명확한 상태 확인 메시지를 돌려주세요.'
            },
            changes: [
              { type: 'add', text: '편집 도구 내부에 AST/린터 사전 검증 및 자동 롤백 가드레일 내장' },
              { type: 'add', text: '모든 도구 반환값에 현재 상태·범위·생략 건수 메타데이터 포함' }
            ],
            paper: '<b>엔지니어링 가이드:</b> Anthropic Engineering (2024), <i>Building Effective Agents</i> — Appendix 2: Prompt Engineering Your Tools',
            hud: [
              { label: '뷰어 전략', value: '줄번호 + 페이지 분할', level: 'good' },
              { label: '편집 안전장치', value: '사전 린터 검사 + 롤백', level: 'good' },
              { label: '피드백 원칙', value: '빈 출력 금지 · 상태 명시', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'ag',
                  x: 24,
                  y: 120,
                  w: 185,
                  h: 185,
                  tone: 'violet',
                  pulse: true,
                  title: '코딩 / 업무 에이전트',
                  sub: '고수준 ACI 명령 호출',
                  badge: 'AGENT',
                  badgeTone: 'violet',
                  lines: ['• edit_block(file,', '•   old_str, new_str)', '• 적은 토큰으로 정밀 제어']
                },
                {
                  id: 'p1',
                  x: 278,
                  y: 38,
                  w: 242,
                  h: 102,
                  tone: 'blue',
                  title: '① Windowed 파일 뷰어',
                  sub: '100줄 단위 + 줄번호 + 총 길이 표시'
                },
                {
                  id: 'p2',
                  x: 278,
                  y: 162,
                  w: 242,
                  h: 102,
                  tone: 'green',
                  pulse: true,
                  title: '② 실시간 린터 가드레일',
                  sub: '구문 오류 시 저장 거부 & 줄번호 안내'
                },
                {
                  id: 'p3',
                  x: 278,
                  y: 286,
                  w: 242,
                  h: 102,
                  tone: 'amber',
                  title: '③ 상태 요약 피드백',
                  sub: '과거 장황한 출력 자동 접기(Fold)'
                },
                {
                  id: 'res',
                  x: 586,
                  y: 115,
                  w: 208,
                  h: 195,
                  tone: 'green',
                  title: '실전 해결률 대폭 상승',
                  sub: '동일 모델 · 적은 턴 · 낮은 비용',
                  badge: 'HIGH PASS@1',
                  badgeTone: 'green',
                  lines: ['• 문법 깨짐 0건 차단', '• 컨텍스트 효율 극대화', '• 에이전트 실수율 급감']
                }
              ],
              wires: [
                { id: 'ap1', d: 'M 209 175 C 244 175 244 89 278 89', style: 'normal' },
                { id: 'ap2', d: 'M 209 213 L 278 213', style: 'ok' },
                { id: 'ap3', d: 'M 209 250 C 244 250 244 337 278 337', style: 'warn' },
                { id: 'ap4', d: 'M 520 89 C 553 89 553 175 586 175', style: 'ok' },
                { id: 'ap5', d: 'M 520 213 L 586 213', style: 'ok' },
                { id: 'ap6', d: 'M 520 337 C 553 337 553 250 586 250', style: 'ok' }
              ],
              packets: [
                { wire: 'ap1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'ap2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'ap3', kind: 'warn', count: 2, speed: 0.36 },
                { wire: 'ap4', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'ap5', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'ap6', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'ai-m3',
    code: 'Stage 3',
    title: 'RAG & 고급 지식 검색 아키텍처',
    color: '#2563eb',
    lessons: [
      {
        id: 'ai-3-1-chunking',
        unit: '3-1',
        title: '문서 파싱 · 시맨틱 청킹 · 오버랩 · 임베딩 벡터 공간',
        subtitle: 'RAG 품질의 70%는 "문서를 얼마나 깔끔하게 읽고, 의미 단위로 잘 쪼갰는가"에서 결정됩니다',
        tags: [
          { text: 'RAG 기초', tone: 'blue' },
          { text: '청킹·임베딩', tone: 'mint' }
        ],
        goals: [
          'PDF·표·코드 문서 파싱 품질이 전체 RAG 정확도의 상한을 결정하는 이유 이해',
          '고정 길이 vs 재귀/시맨틱 청킹과 오버랩(10~20%)이 문맥 단절을 막는 원리 파악',
          '임베딩 벡터 인덱싱(HNSW)과 메타데이터 필터링의 결합 구조 확인'
        ],
        legend: [
          { kind: 'data', label: '원본 문서 / 청크' },
          { kind: 'signal', label: '벡터 임베딩 변환' },
          { kind: 'ok', label: '정확한 지식 인덱스' }
        ],
        steps: [
          {
            short: '문서 파싱 & 정제',
            badge: 'INGESTION',
            badgeTone: 'blue',
            title: '쓰레기가 들어가면 쓰레기가 나옵니다: PDF 표·레이아웃 파싱이 첫 단추입니다',
            body: '<p><span class="term">RAG(Retrieval-Augmented Generation)</span>는 LLM을 재학습하지 않고 외부 지식 DB에서 근거 문서를 찾아 프롬프트에 주입하는 표준 아키텍처입니다.</p><p>초보자가 가장 많이 간과하는 단계가 <b>문서 파싱(Parsing)</b>입니다. 2단 PDF나 병합된 표(Table)를 단순 텍스트 추출기로 긁으면 숫자와 항목명이 뒤섞여 버립니다. 표는 <b>Markdown 표 구조</b>로 보존하고, 머리글/바닥글·페이지 번호 노이즈를 제거해야 검색 품질이 살아납니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '초보자 비유',
              text: '아무리 똑똑한 변호사(LLM)라도 찢어지고 줄이 뒤섞인 복사본(엉망인 PDF 파싱)을 건네주면 정확한 판결을 내릴 수 없습니다. 먼저 깨끗한 Markdown 원문으로 정리하는 것이 RAG의 절반입니다.'
            },
            changes: [
              { type: 'del', text: '표 구조가 깨지고 머리글 잡음이 섞인 원시 텍스트 추출 방식 탈피' },
              { type: 'add', text: '제목 계층(H1/H2) · Markdown 표 · 문서 메타데이터(날짜·부서) 보존 파싱' }
            ],
            paper: '<b>핵심 논문:</b> Patrick Lewis et al. (2020), <i>Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks</i> (NeurIPS 2020)',
            hud: [
              { label: '품질 병목 1위', value: '문서 파싱 & 표 보존', level: 'warn' },
              { label: '권장 포맷', value: '구조화 Markdown', level: 'good' },
              { label: '필수 첨부', value: '출처·버전·권한 메타', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'docs',
                  x: 24,
                  y: 62,
                  w: 205,
                  h: 295,
                  tone: 'amber',
                  title: '원본 사내 문서들',
                  sub: '비정형 다중 포맷 소스',
                  badge: 'RAW',
                  badgeTone: 'amber',
                  lines: ['• 2단 PDF 정책서', '• 병합 셀 포함 엑셀/표', '• Notion / Confluence 위키', '• 코드 & Markdown 문서']
                },
                {
                  id: 'parse',
                  x: 292,
                  y: 105,
                  w: 225,
                  h: 210,
                  tone: 'violet',
                  pulse: true,
                  title: '레이아웃 인식 파서',
                  sub: '표·제목·코드 블록 구조 복원',
                  badge: 'CLEANSE',
                  badgeTone: 'violet',
                  lines: ['• 머리글/바닥글 노이즈 제거', '• 표 → Markdown 테이블 변환', '• 문서 제목/날짜/ACL 추출']
                },
                {
                  id: 'md',
                  x: 576,
                  y: 105,
                  w: 218,
                  h: 210,
                  tone: 'green',
                  pulse: true,
                  title: '정제된 구조화 문서',
                  sub: '청킹·검색 준비 완료 상태',
                  badge: 'READY',
                  badgeTone: 'green',
                  lines: ['• # 환불 규정 (2026)', '• | 상품군 | 기한 | 수수료 |', '• 메타: {dept:"CS", rev:4}']
                }
              ],
              wires: [
                { id: 'rp1', d: 'M 229 210 L 292 210', style: 'normal', label: '추출', labelX: 260, labelY: 194 },
                { id: 'rp2', d: 'M 517 210 L 576 210', style: 'ok', label: '정제 완료', labelX: 546, labelY: 194 }
              ],
              packets: [
                { wire: 'rp1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'rp2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: '청킹 & 오버랩',
            badge: 'CHUNKING',
            badgeTone: 'violet',
            title: '문단·제목 경계로 쪼개고 10~20% 오버랩으로 문맥 단절을 방지합니다',
            body: '<p>긴 문서를 통째로 임베딩하면 여러 주제가 뒤섞여 벡터가 흐릿해집니다. 반대로 100토큰으로 너무 잘게 자르면 주어와 조건이 잘려 나갑니다. 보통 <span class="term">400~800토큰 크기</span>로 <b>제목 → 문단 → 문장</b> 순으로 자르는 재귀적/시맨틱 청킹이 표준입니다.</p><p>여기에 앞뒤 청크를 <b>10~20% 겹쳐두는 오버랩(Overlap)</b>과, 각 청크 맨 위에 <b>"문서 제목 > 섹션명" 컨텍스트 헤더</b>를 붙이면(Contextual Retrieval) 경계에 걸친 정보도 놓치지 않습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '문맥 헤더(Contextual Chunking) 비결',
              text: '"3분기 매출은 12% 늘었다"라는 청크만 있으면 어느 회사 얘기인지 모릅니다. 청크 앞에 `[2026 A사 실적보고서 > 3분기 요약]`을 붙여 임베딩하면 검색 실패율이 눈에 띄게 줄어듭니다.'
            },
            changes: [
              { type: 'del', text: '문장 중간을 기계적으로 자르던 무식한 고정 글자 분할 제거' },
              { type: 'add', text: '구조 기반 청킹(400~800 tok) + 15% 오버랩 + 상위 섹션 헤더 부착' }
            ],
            hud: [
              { label: '권장 청크 크기', value: '400 ~ 800 tok', level: 'good' },
              { label: '권장 오버랩', value: '10% ~ 20%', level: 'good' },
              { label: '정확도 보너스', value: '문서·섹션 헤더 주입', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'full',
                  x: 24,
                  y: 120,
                  w: 195,
                  h: 185,
                  tone: 'blue',
                  title: '긴 정제 문서',
                  sub: '예: 30페이지 운영 매뉴얼',
                  badge: '18,000 TOK',
                  badgeTone: 'blue',
                  lines: ['• 통째로 넣으면 벡터 희석', '• 의미 경계 따라 분할 필요']
                },
                {
                  id: 'c1',
                  x: 288,
                  y: 42,
                  w: 245,
                  h: 102,
                  tone: 'green',
                  title: 'Chunk #1 (0 ~ 500 tok)',
                  sub: '[환불 규정 > 일반 상품] 본문…',
                  badge: 'HEADER+BODY',
                  badgeTone: 'green'
                },
                {
                  id: 'c2',
                  x: 288,
                  y: 164,
                  w: 245,
                  h: 102,
                  tone: 'violet',
                  pulse: true,
                  title: 'Chunk #2 (425 ~ 925 tok)',
                  sub: '앞 75 tok 오버랩(15%) + 다음 문단',
                  badge: 'OVERLAP 15%',
                  badgeTone: 'violet'
                },
                {
                  id: 'c3',
                  x: 288,
                  y: 286,
                  w: 245,
                  h: 102,
                  tone: 'green',
                  title: 'Chunk #3 (850 ~ 1,350 tok)',
                  sub: '[환불 규정 > 예외 품목] 본문…',
                  badge: 'HEADER+BODY',
                  badgeTone: 'green'
                },
                {
                  id: 'meta',
                  x: 594,
                  y: 112,
                  w: 200,
                  h: 198,
                  tone: 'sand',
                  title: '풍부한 메타데이터 결합',
                  sub: '검색 필터링 & 출처 인용용',
                  badge: 'METADATA',
                  badgeTone: 'amber',
                  lines: ['• doc_id, page_no', '• updated_at (최신 필터)', '• access_role (권한 격리)', '• parent_section_id']
                }
              ],
              wires: [
                { id: 'ck1', d: 'M 219 175 C 254 175 254 93 288 93', style: 'normal' },
                { id: 'ck2', d: 'M 219 212 L 288 212', style: 'ok' },
                { id: 'ck3', d: 'M 219 250 C 254 250 254 337 288 337', style: 'normal' },
                { id: 'ck4', d: 'M 533 93 C 564 93 564 175 594 175', style: 'ok' },
                { id: 'ck5', d: 'M 533 215 L 594 215', style: 'ok' },
                { id: 'ck6', d: 'M 533 337 C 564 337 564 250 594 250', style: 'ok' }
              ],
              packets: [
                { wire: 'ck1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'ck2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'ck3', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'ck4', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'ck5', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'ck6', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '벡터 인덱싱 & 필터',
            badge: 'VECTOR DB',
            badgeTone: 'green',
            title: '청크를 임베딩해 Vector DB에 넣고, 권한·날짜 메타 필터로 안전하게 조회합니다',
            body: '<p>준비된 청크들을 임베딩 모델에 통과시켜 벡터로 만든 뒤 <span class="term">Vector DB(pgvector · Qdrant · Pinecone 등)</span>에 HNSW 그래프로 인덱싱합니다. 질문이 들어오면 질문도 <b>반드시 같은 임베딩 모델</b>로 변환해 가장 가까운 Top-K 청크를 찾습니다.</p><p>사내 시스템에서는 벡터 거리 계산 전에 <b>사용자 권한(ACL)과 유효 날짜 메타데이터 Pre-Filtering</b>을 먼저 걸어야, 일반 직원이 인사팀 급여 문서를 검색해버리는 보안 사고를 막을 수 있습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '흔한 실수: 임베딩 모델 불일치 & 권한 누락',
              text: '문서 인덱싱과 질문 임베딩에 서로 다른 모델을 쓰면 좌표계가 달라 검색이 완전히 망가집니다. 모델을 바꿀 때는 전체 문서를 재인덱싱해야 하며, 다중 테넌트 환경에선 ACL 필터를 절대 빠뜨리지 마세요.'
            },
            changes: [
              { type: 'add', text: '동일 임베딩 모델로 문서·질문 벡터화 및 HNSW 근사 최근접 검색' },
              { type: 'add', text: '보안 권한(tenant_id · role) 및 최신성 메타데이터 Pre-Filter 적용' }
            ],
            hud: [
              { label: '인덱스 구조', value: 'HNSW (밀리초 검색)', level: 'good' },
              { label: '보안 필수', value: 'ACL 메타 Pre-Filter', level: 'good' },
              { label: '모델 규칙', value: '인덱스=쿼리 동일 모델', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'q',
                  x: 24,
                  y: 120,
                  w: 205,
                  h: 185,
                  tone: 'blue',
                  title: '사용자 질문 + 권한',
                  sub: '질문 임베딩 + 유저 ACL',
                  badge: 'QUERY',
                  badgeTone: 'blue',
                  lines: ['• "출장비 정산 한도?"', '• role: "employee"', '• year >= 2025']
                },
                {
                  id: 'vdb',
                  x: 294,
                  y: 95,
                  w: 235,
                  h: 235,
                  tone: 'violet',
                  pulse: true,
                  title: 'Vector DB (HNSW + Filter)',
                  sub: '메타 필터 후 코사인 유사도 탐색',
                  badge: 'INDEX',
                  badgeTone: 'violet',
                  lines: ['• 1단계: 권한·연도 필터링', '• 2단계: HNSW 벡터 최근접 검색', '• 수백만 청크 중 20ms 내 조회']
                },
                {
                  id: 'topk',
                  x: 590,
                  y: 115,
                  w: 204,
                  h: 195,
                  tone: 'green',
                  pulse: true,
                  title: 'Top-K 근거 청크',
                  sub: '유사도 상위 K개 반환',
                  badge: 'TOP-K',
                  badgeTone: 'green',
                  lines: ['• [0.89] 2026 출장비 규정 p.4', '• [0.84] 숙박비 영수증 안내', '• 비인가 문서 0건 노출']
                }
              ],
              wires: [
                { id: 'vd1', d: 'M 229 212 L 294 212', style: 'normal', label: '벡터+필터', labelX: 261, labelY: 196 },
                { id: 'vd2', d: 'M 529 212 L 590 212', style: 'ok', label: 'Top-K', labelX: 559, labelY: 196 }
              ],
              packets: [
                { wire: 'vd1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'vd2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-3-2-hybrid',
        unit: '3-2',
        title: '하이브리드 검색(BM25 키워드 + Dense Vector + RRF 결합)',
        subtitle: '의미 검색(Vector)만 믿다 에러코드·고유명사를 놓치는 문제를 키워드 검색(BM25) 융합으로 해결하기',
        tags: [
          { text: 'Hybrid RAG', tone: 'blue' },
          { text: 'BM25 + RRF', tone: 'violet' }
        ],
        goals: [
          'Dense 벡터 검색이 품번·에러코드·정확한 고유명사에 취약한 이유 이해',
          'BM25(희소 키워드) + Dense(밀집 의미) 결과를 RRF(Reciprocal Rank Fusion)로 통합하는 공식 파악'
        ],
        legend: [
          { kind: 'data', label: 'BM25 정확 키워드' },
          { kind: 'signal', label: 'Dense 의미 벡터' },
          { kind: 'ok', label: 'RRF 통합 순위' }
        ],
        steps: [
          {
            short: 'Dense vs BM25',
            badge: 'COMPARE',
            badgeTone: 'blue',
            title: '벡터 검색은 "의미"에 강하고, BM25는 "정확한 단어·코드"에 강합니다',
            body: '<p>사용자가 <code>"ERR_AUTH_4092 해결법"</code>이나 <code>"모델명 XR-900B 스펙"</code>을 검색하면, <b>Dense 벡터 검색</b>은 본 적 없는 코드 문자열을 뭉뚱그려 다른 일반 에러 문서를 가져오는 치명적 약점을 보입니다.</p><p>반면 전통적 키워드 검색인 <span class="term">BM25</span>는 정확한 문자열 일치엔 최강이지만, "컴퓨터가 느려요" vs "PC 성능 저하" 같은 동의어·의미 검색은 놓칩니다. 둘은 완벽한 <b>상호 보완 관계</b>입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '초보자 비유',
              text: 'BM25는 책 맨 뒤의 "찾아보기(색인)"에서 정확한 단어를 찾는 사서이고, Dense 벡터는 내용을 다 읽어보고 "비슷한 취지의 장"을 골라주는 전문가입니다. 둘을 같이 쓰면 빈틈이 없습니다.'
            },
            changes: [
              { type: 'del', text: '단일 Dense 벡터 검색에만 의존하던 취약한 RAG 구조 탈피' },
              { type: 'add', text: 'BM25(정확 토큰 일치)와 Dense Vector(의미 유사) 병렬 검색 채널 구축' }
            ],
            hud: [
              { label: 'BM25 강점', value: '에러코드 · 품번 · 약어', level: 'good' },
              { label: 'Dense 강점', value: '동의어 · 문맥 · 자연어', level: 'good' },
              { label: '실무 표준', value: 'Hybrid 병렬 검색', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'q',
                  x: 24,
                  y: 125,
                  w: 205,
                  h: 175,
                  tone: 'blue',
                  title: '실전 복합 질문',
                  sub: '고유코드 + 자연어 혼합',
                  badge: 'QUERY',
                  badgeTone: 'blue',
                  lines: ['• "결제 실패 ERR_4092', '•  재시도 막는 방법?"']
                },
                {
                  id: 'bm',
                  x: 300,
                  y: 44,
                  w: 230,
                  h: 145,
                  tone: 'amber',
                  title: 'BM25 키워드 검색',
                  sub: '역인덱스 · TF-IDF 기반',
                  badge: 'LEXICAL',
                  badgeTone: 'amber',
                  lines: ['• "ERR_4092" 정확 문서 1위!', '• 동의어("승인 거절")는 놓침']
                },
                {
                  id: 'vec',
                  x: 300,
                  y: 232,
                  w: 230,
                  h: 145,
                  tone: 'violet',
                  title: 'Dense Vector 검색',
                  sub: '의미 공간 코사인 유사도',
                  badge: 'SEMANTIC',
                  badgeTone: 'violet',
                  lines: ['• "중복 결제 방지 가이드" 1위!', '• "ERR_4092" 코드는 흔들림']
                },
                {
                  id: 'hyb',
                  x: 592,
                  y: 118,
                  w: 202,
                  h: 188,
                  tone: 'green',
                  pulse: true,
                  title: '상호 보완 후보 풀',
                  sub: '두 세계의 강점 동시 확보',
                  badge: 'HYBRID',
                  badgeTone: 'green',
                  lines: ['• 정확한 코드 문서 포함', '• 의미 관련 가이드도 포함', '• 재현율(Recall) 대폭 상승']
                }
              ],
              wires: [
                { id: 'hb1', d: 'M 229 175 C 264 175 264 116 300 116', style: 'warn' },
                { id: 'hb2', d: 'M 229 248 C 264 248 264 304 300 304', style: 'normal' },
                { id: 'hb3', d: 'M 530 116 C 561 116 561 175 592 175', style: 'ok' },
                { id: 'hb4', d: 'M 530 304 C 561 304 561 248 592 248', style: 'ok' }
              ],
              packets: [
                { wire: 'hb1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'hb2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'hb3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'hb4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'RRF 순위 융합',
            badge: 'RRF FUSION',
            badgeTone: 'green',
            title: '서로 다른 점수 체계는 RRF(Reciprocal Rank Fusion) 순위 합산으로 깔끔히 합칩니다',
            body: '<p>BM25 점수는 0~25 사이 무한대 값이고, 벡터 코사인 유사도는 0~1 사이여서 두 점수를 그냥 더하면 스케일이 망가집니다. 이때 표준 해법이 <span class="term">RRF(Reciprocal Rank Fusion)</span>입니다.</p><p>RRF는 원시 점수를 버리고 오직 <b>등수(Rank)</b>만 사용해 <code>score = 1/(k + rank_BM25) + 1/(k + rank_Vector)</code>(보통 k=60)로 합산합니다. 양쪽 검색기 모두에서 상위권에 든 문서가 자동으로 1등이 됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '왜 k=60을 쓸까?',
              text: 'k=60은 1등(1/61)과 2등(1/62) 사이의 과도한 격차를 부드럽게 눌러주어, 한쪽 검색기에서만 우연히 1등 한 잡음 문서보다 양쪽에서 고르게 상위권(3등+4등)을 받은 문서가 이기도록 설계된 경험적 상수입니다.'
            },
            changes: [
              { type: 'add', text: '스케일 보정이 필요 없는 Rank 기반 RRF(k=60) 융합 레이어 적용' },
              { type: 'mod', text: '단일 검색기 편향 제거 및 Top-20 후보군 정밀도 안정화' }
            ],
            paper: '<b>핵심 논문:</b> Cormack et al. (2009), <i>Reciprocal Rank Fusion outperforms Condorcet and individual Rank Learning Methods</i> (SIGIR 2009)',
            hud: [
              { label: '융합 공식', value: 'Σ 1 / (60 + rank)', level: 'good' },
              { label: '장점', value: '점수 정규화 불필요', level: 'good' },
              { label: '다음 단계', value: '후보 20~30개 → 리랭커', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'l1',
                  x: 24,
                  y: 52,
                  w: 225,
                  h: 138,
                  tone: 'amber',
                  title: 'BM25 순위표',
                  sub: '점수 무시 · 순위만 추출',
                  badge: 'RANK A',
                  badgeTone: 'amber',
                  lines: ['• 1위: 문서 X (ERR_4092)', '• 2위: 문서 Y (결제 재시도)', '• 8위: 문서 Z']
                },
                {
                  id: 'l2',
                  x: 24,
                  y: 230,
                  w: 225,
                  h: 138,
                  tone: 'violet',
                  title: 'Vector 순위표',
                  sub: '점수 무시 · 순위만 추출',
                  badge: 'RANK B',
                  badgeTone: 'violet',
                  lines: ['• 1위: 문서 Y (결제 재시도)', '• 3위: 문서 X (ERR_4092)', '• 2위: 문서 W']
                },
                {
                  id: 'rrf',
                  x: 315,
                  y: 112,
                  w: 215,
                  h: 196,
                  tone: 'blue',
                  pulse: true,
                  title: 'RRF 융합 계산기',
                  sub: '1/(60+rA) + 1/(60+rB)',
                  badge: 'FUSION',
                  badgeTone: 'blue',
                  lines: ['• 문서 Y: 1/62 + 1/61 = 0.0325', '• 문서 X: 1/61 + 1/63 = 0.0323', '• 문서 W: 0 + 1/62 = 0.0161']
                },
                {
                  id: 'out',
                  x: 590,
                  y: 112,
                  w: 204,
                  h: 196,
                  tone: 'green',
                  pulse: true,
                  title: '통합 Top-20 후보군',
                  sub: '양쪽 검증 문서가 최상위!',
                  badge: 'MERGED',
                  badgeTone: 'green',
                  lines: ['• 1위: 문서 Y (최적 합의)', '• 2위: 문서 X (정확 코드)', '• 이제 리랭커로 정밀 선별']
                }
              ],
              wires: [
                { id: 'rr1', d: 'M 249 121 C 282 121 282 175 315 175', style: 'warn' },
                { id: 'rr2', d: 'M 249 299 C 282 299 282 245 315 245', style: 'normal' },
                { id: 'rr3', d: 'M 530 210 L 590 210', style: 'ok', label: '재정렬', labelX: 560, labelY: 194 }
              ],
              packets: [
                { wire: 'rr1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'rr2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'rr3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-3-3-rerank',
        unit: '3-3',
        title: 'Cross-Encoder 리랭킹 · 쿼리 재작성(HyDE/Multi-Query) · 출처 인용',
        subtitle: '모호한 질문을 고쳐 더 넓게 찾고(Recall), 정밀 채점기(Reranker)로 상위 5개만 추려 출처와 함께 답하는 고급 RAG',
        tags: [
          { text: 'Reranker', tone: 'violet' },
          { text: 'HyDE · Citation', tone: 'mint' }
        ],
        goals: [
          'Multi-Query와 HyDE(가상 답변 임베딩)가 모호한 사용자 질문의 검색 실패를 구제하는 원리 이해',
          '1차 Bi-Encoder(빠름) → 2차 Cross-Encoder(정밀) 2단계 검색 파이프라인 파악',
          '인라인 출처 인용(Citation)과 "근거 없으면 모름" 프롬프트로 환각 차단'
        ],
        legend: [
          { kind: 'signal', label: '쿼리 확장 / 정밀 채점' },
          { kind: 'data', label: '1차 후보 30건' },
          { kind: 'ok', label: 'Top-5 + 출처 인용' }
        ],
        steps: [
          {
            short: '쿼리 재작성(HyDE)',
            badge: 'PRE-RETRIEVAL',
            badgeTone: 'blue',
            title: '사용자의 짧은 질문을 그대로 검색하지 말고, 검색 친화적으로 재작성합니다',
            body: '<p>멀티턴 대화에서 사용자가 "그럼 그거 해외에서도 돼?"라고 물으면, "그거"가 무엇인지 몰라 검색이 실패합니다. 먼저 경량 LLM이 대화 문맥을 반영해 <b>독립 질문으로 재작성(Contextual Rewrite)</b>해야 합니다.</p><p>더 나아가 <span class="term">Multi-Query</span>는 질문을 3가지 표현으로 확장해 병렬 검색하고, <span class="term">HyDE(Hypothetical Document Embeddings)</span>는 "정답 문서가 대략 어떻게 쓰였을지" 가상 답변을 먼저 생성해 임베딩함으로써 질문-문서 간 표현 격차를 줄입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유',
              text: '도서관에서 "아까 말한 그거 어디 있어요?"라고 묻는 대신, 사서(재작성기)가 "법인카드 해외 결제 한도 및 수수료 규정"으로 3가지 검색어를 깔끔히 정리해 찾아주는 과정입니다.'
            },
            changes: [
              { type: 'add', text: '대명사 해소(Rewrite) + Multi-Query / HyDE 전처리 단계 추가' },
              { type: 'mod', text: '짧고 모호한 구어체 질문의 검색 누락(Zero-hit) 대폭 감소' }
            ],
            paper: '<b>핵심 논문:</b> Gao et al. (2023), <i>Precise Zero-Shot Dense Retrieval without Relevance Labels</i> (ACL 2023 — HyDE)',
            hud: [
              { label: '멀티턴 필수', value: '독립 질문 재작성', level: 'good' },
              { label: 'Recall 향상', value: 'Multi-Query / HyDE', level: 'good' },
              { label: '주의사항', value: 'HyDE는 고유명사엔 비추천', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'u',
                  x: 24,
                  y: 120,
                  w: 205,
                  h: 185,
                  tone: 'amber',
                  title: '모호한 사용자 질문',
                  sub: '대화 문맥 의존 · 구어체',
                  badge: 'RAW QUERY',
                  badgeTone: 'amber',
                  lines: ['• "그럼 그거 해외에서도 돼?"', '• 그대로 검색 시 실패 확정']
                },
                {
                  id: 'rw',
                  x: 294,
                  y: 105,
                  w: 225,
                  h: 215,
                  tone: 'violet',
                  pulse: true,
                  title: '쿼리 재작성기 (경량 LLM)',
                  sub: '문맥 해소 + 다중 관점 확장',
                  badge: 'REWRITE',
                  badgeTone: 'violet',
                  lines: ['• Q1: 법인카드 해외 결제 가능 여부', '• Q2: 해외 사용 수수료·한도 규정', '• HyDE: 가상 규정 문단 벡터화']
                },
                {
                  id: 'ret',
                  x: 582,
                  y: 115,
                  w: 212,
                  h: 195,
                  tone: 'green',
                  pulse: true,
                  title: '고재현율 1차 후보군',
                  sub: '병렬 검색 후 중복 제거',
                  badge: 'HIGH RECALL',
                  badgeTone: 'green',
                  lines: ['• 정답 문서 포함률 급상승', '• 1차 후보 30건 수집 완료', '• 다음 단계 리랭커로 전달']
                }
              ],
              wires: [
                { id: 'qr1', d: 'M 229 212 L 294 212', style: 'warn', label: '문맥 결합', labelX: 261, labelY: 196 },
                { id: 'qr2', d: 'M 519 212 L 582 212', style: 'ok', label: '병렬 검색', labelX: 550, labelY: 196 }
              ],
              packets: [
                { wire: 'qr1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'qr2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Cross-Encoder 리랭킹',
            badge: '2-STAGE',
            badgeTone: 'violet',
            title: '빠른 1차 검색으로 30개를 뽑고, 정밀 Cross-Encoder로 상위 5개만 골라냅니다',
            body: '<p>일반 임베딩(Bi-Encoder)은 질문과 문서를 <b>각각 따로</b> 벡터로 압축하므로 속도는 빠르지만 미묘한 조건(예: "제외 대상" vs "포함 대상")을 놓치기 쉽습니다.</p><p>반면 <span class="term">Cross-Encoder 리랭커</span>는 <code>[질문 + 후보 문서]</code>를 <b>함께 입력해 토큰끼리 직접 어텐션</b>을 계산합니다. 수백만 건 전체엔 느려서 못 쓰지만, 1차로 추린 20~30건에 적용하면 100ms 이내로 정확도를 극적으로 끌어올립니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '초보자 비유',
              text: '1차 서류전형(Bi-Encoder + BM25)에서 지원자 10만 명 중 30명을 0.02초 만에 추린 뒤, 2차 심층 면접(Cross-Encoder)에서 질문과 이력서를 대조해 최종 합격자 5명만 뽑는 2단계 채용입니다.'
            },
            changes: [
              { type: 'add', text: '1차(Hybrid Top-30) → 2차(Cross-Encoder Top-5) 2단계 파이프라인 확립' },
              { type: 'del', text: 'LLM 프롬프트에 노이즈 청크 20개를 그대로 쏟아붓던 비용·품질 낭비 제거' }
            ],
            paper: '<b>핵심 연구:</b> Nogueira & Cho (2019), <i>Passage Re-ranking with BERT</i> (Cross-Encoder Reranking 표준)',
            hud: [
              { label: '1차 후보', value: 'Top-25 ~ 40 (속도)', level: 'neutral' },
              { label: '2차 선별', value: 'Top-3 ~ 5 (정밀도)', level: 'good' },
              { label: '부수 효과', value: 'LLM 입력 토큰 절감', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 's1',
                  x: 24,
                  y: 115,
                  w: 205,
                  h: 195,
                  tone: 'blue',
                  title: '1차: Hybrid 검색',
                  sub: '100만 건 → 후보 30건 (20ms)',
                  badge: 'FAST RECALL',
                  badgeTone: 'blue',
                  lines: ['• 질문·문서 별도 인코딩', '• 빠르지만 잡음 일부 혼입', '• 정답이 12위에 숨어 있을 수 있음']
                },
                {
                  id: 'rr',
                  x: 292,
                  y: 105,
                  w: 235,
                  h: 215,
                  tone: 'violet',
                  pulse: true,
                  title: '2차: Cross-Encoder 리랭커',
                  sub: '[질문, 문서] 쌍 직접 교차 어텐션',
                  badge: 'PRECISION',
                  badgeTone: 'violet',
                  lines: ['• 30개 쌍 정밀 관련도 채점', '• 12위 정답 문서 → 1위로 격상!', '• 무관 문서 점수 < 0.2 탈락', '• 지연: 약 80~150ms']
                },
                {
                  id: 'top5',
                  x: 586,
                  y: 115,
                  w: 208,
                  h: 195,
                  tone: 'green',
                  pulse: true,
                  title: '정제된 Top-5 컨텍스트',
                  sub: '노이즈 0% · 고밀도 근거만 주입',
                  badge: 'TOP-5',
                  badgeTone: 'green',
                  lines: ['• LLM 환각·혼란 원천 차단', '• 입력 토큰 80% 절약', '• 답변 정확도 최고치 달성']
                }
              ],
              wires: [
                { id: 'cr1', d: 'M 229 212 L 292 212', style: 'normal', label: '30건', labelX: 260, labelY: 196 },
                { id: 'cr2', d: 'M 527 212 L 586 212', style: 'ok', label: 'Top-5', labelX: 556, labelY: 196 }
              ],
              packets: [
                { wire: 'cr1', kind: 'data', count: 3, speed: 0.4 },
                { wire: 'cr2', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '출처 인용 & 거부',
            badge: 'GROUNDED',
            badgeTone: 'green',
            title: '인라인 출처 번호([1])와 "근거 없으면 모름" 규칙으로 신뢰성을 완성합니다',
            body: '<p>리랭킹된 상위 5개 청크에 <code>[1]</code>, <code>[2]</code>처럼 고유 번호와 문서명·페이지를 붙여 LLM에 넘긴 뒤, <b>"모든 사실 주장 끝에 근거 번호 [1]을 인용하고, 제공된 문서에 답이 없으면 절대 추측하지 말고 `관련 문서를 찾지 못했습니다`라고 답하라"</b>고 강제합니다.</p><p>사용자가 답변 속 출처 링크를 클릭해 원문을 바로 확인할 수 있으면, 실무 서비스의 신뢰도와 검증 속도가 완전히 달라집니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '유사도 컷오프(Threshold) 필수',
              text: '리랭커 1위 문서의 관련도 점수가 0.15처럼 바닥인데도 LLM에 억지로 넘기면, 모델이 무관한 문서를 억지로 끼워 맞춰 환각합니다. 점수 임계치 미만이면 아예 "검색 결과 없음"으로 분기하세요.'
            },
            changes: [
              { type: 'add', text: '청크 ID 기반 인라인 출처 인용([1], [2]) 및 원문 하이라이트 연결' },
              { type: 'add', text: '리랭커 최저 임계치(Threshold) 미달 시 추측 차단 및 안전 거부 응답' }
            ],
            hud: [
              { label: '신뢰 장치', value: '문장별 [출처] 인용', level: 'good' },
              { label: '거부 임계치', value: 'Rerank Score < 0.25', level: 'good' },
              { label: '최종 목표', value: '검증 가능(Auditable) 답변', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'chk',
                  x: 24,
                  y: 120,
                  w: 220,
                  h: 185,
                  tone: 'blue',
                  title: 'Top-5 근거 청크 + 점수',
                  sub: '리랭커 관련도 점수 포함',
                  badge: 'EVIDENCE',
                  badgeTone: 'blue',
                  lines: ['• [1] 출장비 규정 p.4 (0.94)', '• [2] 법인카드 안내 p.2 (0.87)', '• 임계치(0.25) 통과 여부 판정']
                },
                {
                  id: 'gen',
                  x: 320,
                  y: 52,
                  w: 240,
                  h: 142,
                  tone: 'green',
                  pulse: true,
                  title: '근거 충족 → 출처 인용 답변',
                  sub: '점수 >= 0.25 · 문장별 [1] 표기',
                  badge: 'CITED',
                  badgeTone: 'green',
                  lines: ['• "해외 숙박비 한도는 $250이며[1]', '•  법인카드 사전 승인이 필요[2]."']
                },
                {
                  id: 'abstain',
                  x: 320,
                  y: 235,
                  w: 240,
                  h: 142,
                  tone: 'amber',
                  title: '근거 미달 → 정직한 거부',
                  sub: '점수 < 0.25 · 환각 원천 차단',
                  badge: 'ABSTAIN',
                  badgeTone: 'amber',
                  lines: ['• "사내 문서에서 근거를 못 찾았습니다."', '• 담당 부서 문의 링크 안내']
                },
                {
                  id: 'ui',
                  x: 618,
                  y: 118,
                  w: 176,
                  h: 188,
                  tone: 'violet',
                  title: '사용자 검증 UI',
                  sub: '클릭 한 번으로 원문 확인',
                  badge: 'TRUST',
                  badgeTone: 'violet',
                  lines: ['• [1] 클릭 → PDF 4p 이동', '• 환각 의심 제로화']
                }
              ],
              wires: [
                { id: 'ci1', d: 'M 244 175 C 282 175 282 123 320 123', style: 'ok', label: '충분', labelX: 282, labelY: 136 },
                { id: 'ci2', d: 'M 244 250 C 282 250 282 306 320 306', style: 'warn', label: '부족', labelX: 282, labelY: 290 },
                { id: 'ci3', d: 'M 560 123 C 589 123 589 185 618 185', style: 'ok' },
                { id: 'ci4', d: 'M 560 306 C 589 306 589 245 618 245', style: 'normal' }
              ],
              packets: [
                { wire: 'ci1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'ci2', kind: 'warn', count: 2, speed: 0.34 },
                { wire: 'ci3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'ci4', kind: 'data', count: 1, speed: 0.34 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-3-4-nextrag',
        unit: '3-4',
        title: '차세대 RAG: Self-RAG(스스로 검색 여부 판단) & GraphRAG(지식 그래프 전역 추론)',
        subtitle: '무조건 검색하는 수동 RAG를 넘어, 스스로 검색·검증하는 Self-RAG와 문서 전체를 조망하는 GraphRAG',
        tags: [
          { text: 'Self-RAG', tone: 'violet' },
          { text: 'GraphRAG', tone: 'blue' }
        ],
        goals: [
          'Self-RAG가 검색 필요 여부·문서 관련성·답변 근거 충실도를 스스로 비평하는 구조 이해',
          '기존 벡터 RAG가 "전체 문서 요약·다중 홉 관계 질문"에 실패하는 이유와 GraphRAG 해결 원리 파악'
        ],
        legend: [
          { kind: 'signal', label: '자기 비평 / 그래프 탐색' },
          { kind: 'ok', label: '검증 통과 / 전역 통찰' },
          { kind: 'warn', label: '재검색 루프' }
        ],
        steps: [
          {
            short: 'Self-RAG 자기 비평',
            badge: 'ADAPTIVE RAG',
            badgeTone: 'violet',
            title: 'Self-RAG는 "검색이 필요한가? 가져온 문서가 맞나? 내 답이 근거에 충실한가?"를 스스로 평가합니다',
            body: '<p>기존 Naive RAG는 "안녕?" 같은 인사에도 무조건 DB를 검색하고, 가져온 문서가 엉뚱해도 그대로 믿고 답을 씁니다. <span class="term">Self-RAG(Asai et al., ICLR 2024)</span>는 모델이 <b>리플렉션 토큰(Retrieve · IsRel · IsSup · IsUse)</b>을 생성하며 검색과 생성을 스스로 통제합니다.</p><p>문서가 무관하면(Not Relevant) 쿼리를 바꿔 재검색하고, 작성한 답변이 근거와 어긋나면(Not Supported) 즉시 재생성하는 <b>능동형 Agentic RAG</b>의 출발점입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '초보자 비유',
              text: '수동 RAG가 "무조건 책 5권을 펼쳐 베껴 쓰는 학생"이라면, Self-RAG는 "내가 아는 건 바로 답하고, 모르는 것만 찾아보며, 찾은 책이 질문과 맞는지·내가 쓴 답이 책 내용과 일치하는지 스스로 채점하는 학생"입니다.'
            },
            changes: [
              { type: 'add', text: '검색 여부 결정 → 문서 관련성 심사 → 답변 근거 충실도 자가 비평' },
              { type: 'mod', text: '불필요한 검색 지연 제거 및 무관 문서 주입으로 인한 환각 방지' }
            ],
            paper: '<b>핵심 논문:</b> Akari Asai et al. (2024), <i>Self-RAG: Learning to Retrieve, Generate, and Critique through Self-Reflection</i> (ICLR 2024)',
            hud: [
              { label: '적응형 검색', value: '필요 시에만 Retrieve', level: 'good' },
              { label: '자가 비평 3축', value: '관련성 · 충실도 · 유용성', level: 'good' },
              { label: '실무 변형', value: 'Agentic RAG 루프', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'q',
                  x: 24,
                  y: 125,
                  w: 185,
                  h: 175,
                  tone: 'blue',
                  title: '① 검색 필요 판정',
                  sub: '[Retrieve?] 스스로 판단',
                  badge: 'DECIDE',
                  badgeTone: 'blue',
                  lines: ['• 일반 상식 → 바로 답변', '• 사내·최신 지식 → 검색 실행']
                },
                {
                  id: 'rel',
                  x: 268,
                  y: 62,
                  w: 225,
                  h: 138,
                  tone: 'violet',
                  pulse: true,
                  title: '② 문서 관련성 비평',
                  sub: '[IsRel] 청크별 적합도 심사',
                  badge: 'CRITIQUE 1',
                  badgeTone: 'violet',
                  lines: ['• 관련 문서만 유지', '• 전부 무관 → 쿼리 재작성 루프']
                },
                {
                  id: 'sup',
                  x: 268,
                  y: 235,
                  w: 225,
                  h: 138,
                  tone: 'amber',
                  title: '③ 근거 충실도 비평',
                  sub: '[IsSup] 답변이 근거에 기반했나?',
                  badge: 'CRITIQUE 2',
                  badgeTone: 'amber',
                  lines: ['• 문서 밖 추측 발견 시 반려', '• 충실도 통과한 초안만 선택']
                },
                {
                  id: 'out',
                  x: 562,
                  y: 118,
                  w: 232,
                  h: 188,
                  tone: 'green',
                  pulse: true,
                  title: '자가 검증 완료 답변',
                  sub: '[IsUse] 유용성 최고 후보 반환',
                  badge: 'VERIFIED',
                  badgeTone: 'green',
                  lines: ['• 불필요한 검색 0회', '• 환각 초안 사전 필터링', '• 고정밀 Agentic RAG 완성']
                }
              ],
              wires: [
                { id: 'sr1', d: 'M 209 175 C 238 175 238 131 268 131', style: 'normal', label: '검색', labelX: 238, labelY: 140 },
                { id: 'sr2', d: 'M 380 200 L 380 235', style: 'warn', label: '초안 검증', labelX: 422, labelY: 218 },
                { id: 'sr3', d: 'M 493 304 C 528 304 528 212 562 212', style: 'ok', label: '통과', labelX: 528, labelY: 245 }
              ],
              packets: [
                { wire: 'sr1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'sr2', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'sr3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'GraphRAG 전역 추론',
            badge: 'GLOBAL RAG',
            badgeTone: 'blue',
            title: 'GraphRAG는 문서 속 "관계망과 커뮤니티 요약"으로 전체를 관통하는 질문에 답합니다',
            body: '<p>일반 벡터 RAG는 "계약서 5조 위약금은?" 같은 <b>국소(Local) 질문</b>은 잘 풀지만, <b>"지난 1년 회의록 500건에서 가장 반복된 핵심 리스크 테마 3가지는?"</b> 같은 <b>전역(Global) 질문</b>에는 완전히 무너집니다. Top-5 청크만 봐서는 숲 전체를 볼 수 없기 때문입니다.</p><p>Microsoft Research의 <span class="term">GraphRAG(2024)</span>는 인덱싱 시 문서에서 <b>엔티티(인물·프로젝트·리스크)와 관계 엣지</b>를 뽑아 지식 그래프를 만들고, 군집(Community)별 요약 보고서를 미리 만들어 두어 Map-Reduce 방식으로 전역 통찰을 생성합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '도입 전 현실 체크: 인덱싱 비용',
              text: 'GraphRAG는 모든 문서에서 엔티티·관계를 LLM으로 추출하므로 초기 인덱싱 토큰 비용이 일반 벡터 RAG보다 훨씬 큽니다. 단순 FAQ엔 Hybrid RAG를 쓰고, 다중 문서 관계 분석·전역 요약이 핵심일 때 GraphRAG를 결합하세요.'
            },
            changes: [
              { type: 'add', text: '엔티티·관계 추출 → 지식 그래프 → 계층적 커뮤니티 요약 인덱스 구축' },
              { type: 'mod', text: 'Top-K 국소 검색의 한계를 넘어 전체 코퍼스 대상 Global/Multi-Hop 추론 가능' }
            ],
            paper: '<b>핵심 논문:</b> Darren Edge et al. / Microsoft Research (2024), <i>From Local to Global: A Graph RAG Approach to Query-Focused Summarization</i> (arXiv:2404.16130)',
            hud: [
              { label: '강점 질문', value: '전역 테마 · 다중 홉 관계', level: 'good' },
              { label: '핵심 구조', value: '지식 그래프 + 커뮤니티 요약', level: 'good' },
              { label: '비용 주의', value: '초기 그래프 구축 비용 높음', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'corp',
                  x: 24,
                  y: 120,
                  w: 185,
                  h: 185,
                  tone: 'blue',
                  title: '대규모 문서 코퍼스',
                  sub: '회의록·보고서·이슈 수천 건',
                  badge: 'CORPUS',
                  badgeTone: 'blue',
                  lines: ['• Top-5 청크로는 숲 전체 불가', '• 숨은 연결고리 파악 필요']
                },
                {
                  id: 'kg',
                  x: 266,
                  y: 52,
                  w: 235,
                  h: 142,
                  tone: 'violet',
                  pulse: true,
                  title: '엔티티-관계 지식 그래프',
                  sub: '(팀A) -[지연원인]→ (인증모듈)',
                  badge: 'GRAPH',
                  badgeTone: 'violet',
                  lines: ['• LLM이 인물·시스템·사건 추출', '• 다중 홉(A→B→C) 연결 추적']
                },
                {
                  id: 'comm',
                  x: 266,
                  y: 232,
                  w: 235,
                  h: 142,
                  tone: 'amber',
                  title: '계층적 커뮤니티 요약',
                  sub: 'Leiden 군집화 → 주제별 요약',
                  badge: 'COMMUNITIES',
                  badgeTone: 'amber',
                  lines: ['• 클러스터별 핵심 요약 사전 생성', '• 전체 코퍼스를 조감도로 압축']
                },
                {
                  id: 'glob',
                  x: 562,
                  y: 115,
                  w: 232,
                  h: 195,
                  tone: 'green',
                  pulse: true,
                  title: 'Map-Reduce 전역 답변',
                  sub: '커뮤니티 요약 통합해 최종 통찰',
                  badge: 'GLOBAL ANSWER',
                  badgeTone: 'green',
                  lines: ['• "전체 500건 기준 핵심 리스크:', '•  1) 인증 병목 2) 벤더 지연…"', '• 숲과 나무를 모두 보는 RAG']
                }
              ],
              wires: [
                { id: 'gr1', d: 'M 209 175 C 238 175 238 123 266 123', style: 'normal' },
                { id: 'gr2', d: 'M 383 194 L 383 232', style: 'warn', label: '군집 요약', labelX: 425, labelY: 213 },
                { id: 'gr3', d: 'M 501 123 C 532 123 532 185 562 185', style: 'ok', label: 'Local', labelX: 530, labelY: 140 },
                { id: 'gr4', d: 'M 501 303 C 532 303 532 245 562 245', style: 'ok', label: 'Global', labelX: 530, labelY: 288 }
              ],
              packets: [
                { wire: 'gr1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'gr2', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 'gr3', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'gr4', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
