import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { AiAgentLab } from './AiAgentLab';

const modules: CourseModule[] = [
  {
    id: 'ai-m1',
    code: 'Stage 1',
    title: '에이전트 코어 루프 & 도구 호출',
    color: '#7c3aed',
    lessons: [
      {
        id: 'ai-1-1-react',
        unit: '1-1',
        title: '단순 챗봇 vs ReAct 에이전트 루프',
        subtitle: 'LLM이 생각(Thought) → 행동(Action) → 관찰(Observation)을 반복하며 목표를 완수하는 구조',
        tags: [{ text: '핵심 원리', tone: 'violet' }, { text: 'ReAct', tone: 'blue' }],
        goals: [
          '단발성 텍스트 생성(Chatbot)과 반복 실행 에이전트(Agent)의 결정적 차이 이해',
          'ReAct 루프가 환각(Hallucination)을 줄이고 외부 사실을 검증하는 과정 파악'
        ],
        legend: [
          { kind: 'signal', label: '추론 / 도구 호출' },
          { kind: 'ok', label: '관찰 결과 피드백' }
        ],
        steps: [
          {
            short: 'ReAct 순환 루프',
            badge: 'CORE LOOP',
            badgeTone: 'violet',
            title: '목표를 달성할 때까지 LLM과 실행 환경이 루프를 돕니다',
            body: '<p>에이전트는 한 번에 답을 추측하지 않고, <span class="term">Thought(계획) → Action(도구 호출) → Observation(실행 결과 확인)</span>을 반복해 실제 근거를 바탕으로 결론을 냅니다.</p>',
            callout: {
              tone: 'tip',
              icon: '🔁',
              title: '종료 조건의 중요성',
              text: '무한 루프를 막기 위해 최대 스텝 수(max_steps)와 토큰 예산, 그리고 명시적 완료 조건을 반드시 함께 설계해야 합니다.'
            },
            paper: '<b>핵심 논문:</b> Yao et al. (2022), <i>ReAct: Synergizing Reasoning and Acting in Language Models</i> (ICLR 2023)',
            hud: [
              { label: '패턴', value: 'Thought → Act → Obs', level: 'good' },
              { label: '환각 위험', value: '외부 검증으로 급감', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'goal', x: 24, y: 135, w: 175, h: 155, tone: 'blue', title: '사용자 목표', sub: '예: "서버 로그 원인 찾아 수정"', badge: 'GOAL', badgeTone: 'blue', lines: ['• 자연어 요구사항', '• 성공 기준 전달'] },
                { id: 'llm', x: 270, y: 75, w: 235, h: 150, tone: 'violet', pulse: true, title: 'LLM 두뇌 (Reasoning)', sub: 'Thought + 다음 Action 결정', badge: 'BRAIN', badgeTone: 'violet', lines: ['• 현재 상태 판단', '• 어떤 도구를 쓸지 JSON 생성'] },
                { id: 'env', x: 270, y: 265, w: 235, h: 130, tone: 'amber', title: '도구 / 실행 환경', sub: 'Shell · DB · Search · Code', badge: 'TOOLS', badgeTone: 'amber', lines: ['• 실제 명령 실행', '• Observation(결과) 반환'] },
                { id: 'out', x: 585, y: 135, w: 205, h: 155, tone: 'green', pulse: true, title: '검증된 최종 결과', sub: '테스트 통과 후 응답', badge: 'DONE', badgeTone: 'green', lines: ['• 근거가 확인된 답변', '• 수정 코드/리포트 완료'] }
              ],
              wires: [
                { id: 'a1', d: 'M 199 200 C 232 200 235 150 270 150', style: 'normal' },
                { id: 'a2', d: 'M 330 225 L 330 265', style: 'warn', label: 'Action', labelX: 298, labelY: 245 },
                { id: 'a3', d: 'M 445 265 L 445 225', style: 'ok', label: 'Observation', labelX: 488, labelY: 245 },
                { id: 'a4', d: 'M 505 150 C 545 150 545 210 585 210', style: 'ok', label: '완료 판단', labelX: 545, labelY: 162 }
              ],
              packets: [
                { wire: 'a1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'a2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'a3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'a4', kind: 'ok', count: 2, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-1-2-tools',
        unit: '1-2',
        title: 'Tool Calling & 구조화된 JSON 스키마',
        subtitle: '자연어 모델이 에러 없이 외부 API와 함수를 호출하는 계약(Schema) 설계',
        tags: [{ text: 'Tool Calling', tone: 'blue' }, { text: 'JSON Schema', tone: 'mint' }],
        goals: [
          'LLM이 직접 함수를 실행하는 것이 아니라 "호출 요청 JSON"을 반환하는 구조 이해',
          '명확한 파라미터 설명과 오류 복구 메시지가 도구 정확도를 높이는 이유 파악'
        ],
        legend: [
          { kind: 'signal', label: 'tool_call JSON' },
          { kind: 'ok', label: 'tool_result 반환' }
        ],
        steps: [
          {
            short: 'Tool Call 계약',
            badge: 'SCHEMA',
            badgeTone: 'blue',
            title: 'LLM은 함수를 직접 실행하지 않고 "호출 인자 JSON"만 출력합니다',
            body: '<p>애플리케이션 런타임이 <b>JSON Schema</b>로 도구 명세를 넘겨주면, LLM은 <code>{"name":"search_db","args":{...}}</code>를 반환합니다. 실제 실행과 권한 검사는 <b>우리 코드(Host)</b>가 담당합니다.</p>',
            hud: [
              { label: '권한 주체', value: 'Host 런타임 제어', level: 'good' },
              { label: '실패 복구', value: '에러 메시지를 LLM에 재전달', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'schema', x: 26, y: 120, w: 205, h: 180, tone: 'blue', title: '도구 명세 (Schema)', sub: '이름 · 설명 · 필수 파라미터', badge: 'CONTRACT', badgeTone: 'blue', lines: ['• get_stock(ticker, days)', '• 타입/범위 제약 명시', '• 설명이 곧 프롬프트!'] },
                { id: 'llm', x: 302, y: 120, w: 215, h: 180, tone: 'violet', pulse: true, title: 'LLM 추론 엔진', sub: '구조화 출력(Structured Output)', badge: 'TOOL_CALL', badgeTone: 'violet', lines: ['• 도구 호출 필요성 판단', '• JSON 인자 정확히 채움'] },
                { id: 'host', x: 585, y: 120, w: 210, h: 180, tone: 'green', title: 'Host 실행기 & 검증', sub: '샌드박스·권한 체크 후 실행', badge: 'EXECUTE', badgeTone: 'green', lines: ['• 입력값 스키마 검증', '• API/DB 호출 후 결과 반환'] }
              ],
              wires: [
                { id: 'tc1', d: 'M 231 210 L 302 210', style: 'normal' },
                { id: 'tc2', d: 'M 517 180 L 585 180', style: 'warn', label: 'JSON Call', labelX: 551, labelY: 165 },
                { id: 'tc3', d: 'M 585 240 L 517 240', style: 'ok', label: 'Result', labelX: 551, labelY: 256 }
              ],
              packets: [
                { wire: 'tc1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'tc2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'tc3', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'ai-m2',
    code: 'Stage 2',
    title: 'RAG 검색 증강 & MCP 프로토콜',
    color: '#2563eb',
    lessons: [
      {
        id: 'ai-2-1-rag',
        unit: '2-1',
        title: 'RAG 파이프라인: 청킹 · 하이브리드 검색 · 리랭킹',
        subtitle: '최신 사내 문서·개인 노트를 파인튜닝 없이 정확하게 참조시키는 표준 아키텍처',
        tags: [{ text: 'RAG', tone: 'blue' }, { text: 'Vector DB', tone: 'mint' }],
        goals: [
          '인덱싱(청킹·임베딩)과 쿼리(하이브리드 검색·리랭킹) 2단계 분리 이해',
          '키워드(BM25) + 벡터 의미 검색을 결합해야 검색 정확도가 오르는 이유 파악'
        ],
        legend: [
          { kind: 'data', label: '문서 벡터화' },
          { kind: 'ok', label: '근거 문맥 주입' }
        ],
        steps: [
          {
            short: '하이브리드 RAG',
            badge: 'RETRIEVAL',
            badgeTone: 'blue',
            title: '키워드(BM25)와 벡터 검색을 합치고 리랭커로 정제해 LLM에 넘깁니다',
            body: '<p>벡터 검색만 쓰면 고유명사·에러코드에 약합니다. 실전 <span class="term">Hybrid RAG</span>는 BM25(정확 단어) + Dense Vector(의미 유사)를 합친 뒤 <b>Reranker</b>로 상위 3~5개만 추려 프롬프트에 넣습니다.</p>',
            paper: '<b>핵심 논문:</b> Lewis et al. (2020), <i>Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks</i> (NeurIPS)',
            hud: [
              { label: '검색 방식', value: 'BM25 + Vector', level: 'good' },
              { label: '정밀도 향상', value: 'Cross-Encoder Rerank', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'doc', x: 24, y: 120, w: 175, h: 175, tone: 'blue', title: '문서 / 지식 DB', sub: 'Chunk + Embedding', badge: 'INDEX', badgeTone: 'blue', lines: ['• 400~800 tok 분할', '• 15% 오버랩 유지'] },
                { id: 'ret', x: 245, y: 110, w: 205, h: 195, tone: 'violet', pulse: true, title: '하이브리드 검색 + 리랭커', sub: 'BM25 + Vector → Top-K', badge: 'RERANK', badgeTone: 'violet', lines: ['• 1차 후보 30개 수집', '• Reranker로 상위 5개 선별', '• 노이즈 컨텍스트 제거'] },
                { id: 'gen', x: 500, y: 120, w: 290, h: 175, tone: 'green', pulse: true, title: 'LLM 근거 기반 생성', sub: '출처 인용 + 사실 확인 답변', badge: 'GROUNDED', badgeTone: 'green', lines: ['• "문서 A 3페이지에 따르면…"', '• 근거 없으면 "모름" 응답 유도'] }
              ],
              wires: [
                { id: 'rg1', d: 'M 199 207 L 245 207', style: 'normal' },
                { id: 'rg2', d: 'M 450 207 L 500 207', style: 'ok', label: 'Top-5', labelX: 475, labelY: 193 }
              ],
              packets: [
                { wire: 'rg1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'rg2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-2-2-mcp',
        unit: '2-2',
        title: 'MCP (Model Context Protocol) 표준 연결',
        subtitle: 'AI 앱과 외부 도구·DB를 USB-C처럼 단일 규격으로 연결하는 개방형 프로토콜',
        tags: [{ text: 'MCP', tone: 'violet' }, { text: '표준화', tone: 'mint' }],
        goals: [
          'M×N 커스텀 통합 문제를 M+N 표준으로 푸는 MCP의 가치 이해',
          'MCP Host, Client, Server와 Tools/Resources/Prompts 3대 프리미티브 구분'
        ],
        legend: [
          { kind: 'meta', label: 'JSON-RPC 2.0 표준' },
          { kind: 'ok', label: '플러그앤플레이 연동' }
        ],
        steps: [
          {
            short: 'USB-C for AI',
            badge: 'PROTOCOL',
            badgeTone: 'green',
            title: 'MCP 서버를 한 번 만들면 어떤 AI 클라이언트에서도 바로 꽂아 씁니다',
            body: '<p><span class="term">MCP</span>는 Host(IDE/챗앱)와 외부 시스템(GitHub, Slack, Postgres, 사내 API) 사이를 <b>JSON-RPC 2.0</b> 기반으로 표준화합니다.</p>',
            hud: [
              { label: '전송 규격', value: 'stdio / Streamable HTTP', level: 'good' },
              { label: '3대 기능', value: 'Tools · Resources · Prompts', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'host', x: 26, y: 115, w: 225, h: 190, tone: 'violet', pulse: true, title: 'MCP Host / Client', sub: 'AI 에이전트 · IDE · 데스크톱 앱', badge: 'CLIENT', badgeTone: 'violet', lines: ['• tools/list 자동 탐색', '• 권한 승인 UI 제공', '• 다수 MCP 서버 동시 연결'] },
                { id: 's1', x: 540, y: 36, w: 250, h: 100, tone: 'blue', title: 'GitHub MCP Server', sub: 'PR · 이슈 · 코드 검색 도구' },
                { id: 's2', x: 540, y: 162, w: 250, h: 100, tone: 'green', pulse: true, title: 'SQLite / Postgres MCP', sub: '읽기 전용 스키마·쿼리 제공' },
                { id: 's3', x: 540, y: 288, w: 250, h: 100, tone: 'amber', title: 'Slack / 사내 API MCP', sub: '알림 전송 · 위키 조회' }
              ],
              wires: [
                { id: 'mc1', d: 'M 251 165 C 395 165 395 86 540 86', style: 'normal', label: 'JSON-RPC', labelX: 395, labelY: 110 },
                { id: 'mc2', d: 'M 251 212 L 540 212', style: 'ok', label: 'MCP 표준 규격', labelX: 395, labelY: 198 },
                { id: 'mc3', d: 'M 251 258 C 395 258 395 338 540 338', style: 'normal' }
              ],
              packets: [
                { wire: 'mc1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'mc2', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'mc3', kind: 'data', count: 2, speed: 0.38 }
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
    title: '멀티에이전트 & 실전 신뢰성',
    color: '#059669',
    lessons: [
      {
        id: 'ai-3-1-multi',
        unit: '3-1',
        title: '오케스트레이터-워커 멀티에이전트 협업',
        subtitle: '거대한 과업을 리서치·구현·검증 서브에이전트로 병렬 분할해 품질을 끌어올리는 전략',
        tags: [{ text: 'Multi-Agent', tone: 'violet' }, { text: '병렬화', tone: 'mint' }],
        goals: [
          '단일 긴 컨텍스트가 흔들릴 때 역할을 쪼개 컨텍스트를 격리하는 원리 이해',
          '병렬 탐색 → 취합 → 독립 검증기(Verifier) 패턴 설계'
        ],
        legend: [
          { kind: 'signal', label: '작업 위임(Fan-out)' },
          { kind: 'ok', label: '결과 취합 & 검증' }
        ],
        steps: [
          {
            short: 'Fan-out & Verify',
            badge: 'ORCHESTRATION',
            badgeTone: 'green',
            title: '컨텍스트를 격리해 각 워커가 자기 임무에만 집중하게 만듭니다',
            body: '<p>오케스트레이터가 작업을 쪼개 <b>리서처·코더·리뷰어</b>에게 넘기면 각 워커는 깨끗한 컨텍스트에서 정밀하게 일하고, 핵심 요약만 상위로 돌려보냅니다.</p>',
            hud: [
              { label: '장점', value: '컨텍스트 오염 방지', level: 'good' },
              { label: '속도', value: '독립 작업 병렬 실행', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'orch', x: 24, y: 120, w: 205, h: 185, tone: 'violet', pulse: true, title: '오케스트레이터', sub: '계획 수립 · 분할 · 취합', badge: 'LEAD', badgeTone: 'violet', lines: ['• 전체 목표 분해', '• 워커 결과 통합', '• 최종 의사결정'] },
                { id: 'w1', x: 315, y: 40, w: 200, h: 98, tone: 'blue', title: '리서치 워커', sub: '코드·문서 병렬 조사' },
                { id: 'w2', x: 315, y: 164, w: 200, h: 98, tone: 'sand', title: '구현 워커', sub: '모듈 코드 작성·수정' },
                { id: 'w3', x: 315, y: 288, w: 200, h: 98, tone: 'amber', title: '테스트 워커', sub: '빌드·단위 테스트 실행' },
                { id: 'ver', x: 590, y: 125, w: 205, h: 175, tone: 'green', pulse: true, title: '독립 검증 & 완료', sub: '기준 통과 여부 최종 감사', badge: 'VERIFIED', badgeTone: 'green', lines: ['• 요구사항 체크리스트', '• 회귀 버그 차단'] }
              ],
              wires: [
                { id: 'mw1', d: 'M 229 175 C 272 175 272 89 315 89', style: 'normal' },
                { id: 'mw2', d: 'M 229 213 L 315 213', style: 'normal' },
                { id: 'mw3', d: 'M 229 250 C 272 250 272 337 315 337', style: 'normal' },
                { id: 'mw4', d: 'M 515 89 C 552 89 552 175 590 175', style: 'ok' },
                { id: 'mw5', d: 'M 515 213 L 590 213', style: 'ok' },
                { id: 'mw6', d: 'M 515 337 C 552 337 552 250 590 250', style: 'ok' }
              ],
              packets: [
                { wire: 'mw1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'mw2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'mw3', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'mw4', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'mw5', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'mw6', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'ai-3-2-eval',
        unit: '3-2',
        title: '가드레일 · 샌드박스 & 자동 Eval',
        subtitle: '실무에서 에이전트가 사고 치지 않게 막는 안전장치와 정량 평가 체계',
        tags: [{ text: '안전성', tone: 'violet' }, { text: 'Eval', tone: 'mint' }],
        goals: [
          '프롬프트 인젝션 방어와 최소 권한 샌드박스 설계 원칙 이해',
          '성공률·비용·지연시간을 자동 측정하는 Eval 데이터셋 구축 방법 파악'
        ],
        legend: [
          { kind: 'bad', label: '위험 명령 차단' },
          { kind: 'ok', label: '안전 실행 & 평가' }
        ],
        steps: [
          {
            short: '가드레일 방화벽',
            badge: 'SAFETY',
            badgeTone: 'green',
            title: '모델을 믿지 말고 실행 경계(Sandbox + Policy)에서 검증합니다',
            body: '<p>외부 웹·문서에는 <span class="term">Prompt Injection</span>이 숨어 있을 수 있습니다. 파일 삭제·결제·운영 배포 같은 고위험 도구 앞에는 반드시 <b>정책 검증 + 사용자 승인(Human-in-the-Loop)</b> 방화벽을 세워야 합니다.</p>',
            hud: [
              { label: '방어 원칙', value: '최소 권한 + 샌드박스', level: 'good' },
              { label: '품질 관리', value: '회귀 Eval 자동화', level: 'good' }
            ],
            diagram: {
              banners: [{ type: 'wall', x: 405, y1: 30, y2: 400, label: '권한 정책 & 샌드박스 방화벽', tone: 'green' }],
              nodes: [
                { id: 'in', x: 26, y: 120, w: 235, h: 185, tone: 'amber', title: '에이전트 도구 요청', sub: '정상 요청 + 잠재적 인젝션 혼재', badge: 'UNTRUSTED', badgeTone: 'amber', lines: ['• 읽기/검색 요청 → 자동 허용', '• DB 삭제/외부 전송 → 승인 요구'] },
                { id: 'ok', x: 495, y: 70, w: 295, h: 125, tone: 'green', pulse: true, title: '샌드박스 안전 실행', sub: '격리된 환경에서 실행 + 로그 기록', badge: 'ALLOWED', badgeTone: 'green', lines: ['• 성공률/지연/비용 자동 Eval 수집'] },
                { id: 'blk', x: 495, y: 235, w: 295, h: 125, tone: 'red', title: '고위험 동작 차단 / 승인 대기', sub: '사용자 확인 없이 실행 불가', badge: 'BLOCKED', badgeTone: 'red', lines: ['• Human-in-the-Loop 승인 요청'] }
              ],
              wires: [
                { id: 'g1', d: 'M 261 175 C 365 175 415 132 495 132', style: 'ok', label: '정책 통과', labelX: 335, labelY: 145 },
                { id: 'g2', d: 'M 261 255 C 365 255 415 298 495 298', style: 'bad', label: '위험 차단', labelX: 335, labelY: 285 }
              ],
              packets: [
                { wire: 'g1', kind: 'ok', count: 3, speed: 0.38 },
                { wire: 'g2', kind: 'bad', count: 2, speed: 0.3 }
              ]
            }
          }
        ]
      }
    ]
  }
];

const references: ReferenceItem[] = [
  { cat: '에이전트 추론', stage: 'Stage 1', year: '2022', authors: 'Shunyu Yao et al.', title: 'ReAct: Synergizing Reasoning and Acting in Language Models', venue: 'ICLR 2023 / arXiv:2210.03629', note: '추론(Thought)과 도구 행동(Action)을 교차 실행하는 현대 에이전트 루프의 원조 논문.' },
  { cat: 'RAG/검색', stage: 'Stage 2', year: '2020', authors: 'Patrick Lewis et al.', title: 'Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks', venue: 'NeurIPS 2020', note: '외부 지식 검색과 생성 모델을 결합해 환각을 줄이는 RAG 프레임워크 제시.' },
  { cat: '프로토콜', stage: 'Stage 2', year: '2024~2025', authors: 'Anthropic & Open Community', title: 'Model Context Protocol (MCP) Specification', venue: 'modelcontextprotocol.io', note: 'AI 애플리케이션과 외부 도구·데이터 소스를 연결하는 개방형 JSON-RPC 표준.' },
  { cat: '실무 설계', stage: 'Stage 3', year: '2024', authors: 'Anthropic Engineering', title: 'Building Effective Agents', venue: 'Engineering Guide', note: '단순 워크플로부터 오케스트레이터-워커, 평가자-최적화기 패턴까지 실전 가이드.' }
];

export const aiAgentCourse: CoursePlugin = {
  manifest: getCourseManifest('ai-agent')!,
  modules,
  references,
  LabComponent: AiAgentLab
};
