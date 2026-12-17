import type { CourseModule } from '@diagram-hub/shared';

export const daStage0_1: CourseModule[] = [
  {
    id: 'da-m0',
    code: 'Stage 0',
    title: '워밍업 · 데이터 분석가의 사고방식',
    color: '#0284c7',
    lessons: [
      {
        id: 'da-0-1-data-driven',
        unit: '0-1',
        title: '직감(HiPPO) vs 데이터 기반 의사결정',
        subtitle: '회의실에서 가장 목소리 큰 사람의 감이 아니라, 측정 가능한 가설과 검증으로 결정하는 법',
        tags: [
          { text: '분석 마인드셋', tone: 'blue' },
          { text: '핵심 기초', tone: 'mint' }
        ],
        goals: [
          '직감·확증편향·HiPPO 의사결정이 비즈니스 비용을 키우는 구조 이해',
          '데이터 기반 의사결정(Data-Driven)과 데이터 참고 의사결정(Data-Informed) 구분',
          '가설 수립 → 계측 설계 → 실험/분석 → 학습의 의사결정 루프 정립'
        ],
        legend: [
          { kind: 'data', label: '행동 로그 · 지표' },
          { kind: 'ok', label: '검증된 의사결정' },
          { kind: 'bad', label: '편향 · 직감 오류' }
        ],
        steps: [
          {
            short: '직감과 HiPPO의 함정',
            badge: '안티패턴',
            badgeTone: 'red',
            title: '직급이 높을수록 의견이 정답이 되는 순간, 조직은 고객의 신호를 잃습니다',
            body: '<p>초기 조직에서는 흔히 <span class="term">HiPPO(Highest Paid Person\'s Opinion)</span>, 즉 가장 연봉이 높거나 목소리가 큰 사람의 직감으로 기능을 출시합니다. 여기에 자신의 믿음에 맞는 사례만 골라 기억하는 <span class="term">확증편향(Confirmation Bias)</span>이 결합되면 실패한 기능도 성공으로 포장됩니다.</p><p>Kohavi(2020)가 정리한 Microsoft·Airbnb·Booking.com의 대규모 실험 통계에 따르면, 전문가들이 자신 있게 제안한 아이디어 중 <b>실제 핵심 지표를 개선한 비율은 10~33%에 불과</b>합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실무 핵심 통찰',
              text: '전문가의 직감이 쓸모없다는 뜻이 아닙니다. 직감은 "좋은 가설을 만드는 출발점"으로 쓰고, 최종 채택 여부는 반드시 데이터 검증에 맡겨야 합니다.'
            },
            glossary: [
              {
                term: 'HiPPO (Highest Paid Person\'s Opinion)',
                easy: '근거 데이터 대신 조직에서 가장 직급·연봉이 높은 사람의 직감으로 의사결정을 내리는 현상입니다.',
                analogy: '나침반과 지도를 보지 않고 선장 기분만으로 항로를 정하는 배와 같습니다.',
                examTip: '실험 문화가 정착된 팀은 직급이 아니라 사전 정의된 성공 지표(OEC)로 배포 여부를 판정합니다.'
              },
              {
                term: '확증편향 (Confirmation Bias)',
                easy: '자신의 기존 믿음을 지지하는 데이터만 골라 보고, 반대 증거는 무시하는 인지 오류입니다.',
                analogy: '"빨간 버튼이 좋다"고 믿고 전환이 오른 날의 그래프만 캡처해 보고하는 것과 같습니다.',
                examTip: '분석 전에 미리 "어떤 숫자가 나오면 내 가설이 틀렸다고 인정할지" 반증 기준을 적어두어야 합니다.'
              },
              {
                term: '체리 피킹 (Cherry Picking)',
                easy: '전체 결과 중 유리한 기간·세그먼트만 골라내어 성과를 과장하는 행위입니다.',
                analogy: '10번 던져 2번 들어간 자유투 영상 중 성공한 2개만 편집해 실력을 증명하려는 것과 같습니다.',
                examTip: '리포트에는 항상 전체 기간 추세와 불리한 세그먼트 결과도 함께 병기해야 신뢰를 얻습니다.'
              }
            ],
            changes: [
              { type: 'del', text: '직감·권위에 의존한 기능 출시 → 70~90% 아이디어는 중립 또는 역효과' },
              { type: 'add', text: '실패 비용을 줄이기 위해 출시 전후 계측과 반증 기준 사전 합의 필요' }
            ],
            paper: '<b>참고 문헌:</b> Ron Kohavi, Diane Tang, Ya Xu (2020), <i>Trustworthy Online Controlled Experiments</i>, Ch. 1',
            hud: [
              { label: '아이디어 적중률', value: '약 10~33% (실증 통계)', level: 'warn' },
              { label: '주요 위험', value: 'HiPPO · 확증편향', level: 'bad' },
              { label: '개선 방향', value: '가설 사전 등록 + 계측', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'hippo', x: 24, y: 55, w: 195, h: 140, tone: 'red', pulse: 'bad', title: '직감 · HiPPO 제안', sub: '"내 경험상 이 UI가 맞아"', badge: 'NO METRIC', badgeTone: 'red', lines: ['• 사전 가설/성공 기준 없음', '• 반증 조건 미설정', '• 권위 기반 우선순위 결정'] },
                { id: 'cherry', x: 24, y: 235, w: 195, h: 140, tone: 'amber', title: '확증편향 필터', sub: '유리한 숫자만 선택 수집', badge: 'CHERRY PICK', badgeTone: 'amber', lines: ['• 특정 날짜 급등만 발췌', '• 이탈 증가 세그먼트 은폐', '• 사후 합리화 스토리텔링'] },
                { id: 'deploy', x: 300, y: 125, w: 220, h: 185, tone: 'red', title: '무검증 전면 배포', sub: '전 사용자 동시 노출', badge: 'HIGH RISK', badgeTone: 'red', lines: ['• 대조군 없이 전체 반영', '• 외부 계절성과 효과 혼재', '• 역효과 발생 시 원인 추적 불가', '• 기술 부채·개발 리소스 낭비'] },
                { id: 'loss', x: 595, y: 125, w: 195, h: 185, tone: 'neutral', faded: true, title: '숨겨진 비즈니스 손실', sub: '전환율 정체 · 팀 피로 누적', badge: 'BLIND SPOT', badgeTone: 'amber', lines: ['• 67~90% 비효율 기능 누적', '• 제품 복잡도만 증가', '• 진짜 개선 기회 상실'] }
              ],
              wires: [
                { id: 'w1', d: 'M 219 125 L 300 185', style: 'bad', label: '직감 강행', labelX: 258, labelY: 138 },
                { id: 'w2', d: 'M 219 305 L 300 250', style: 'warn', label: '편향 근거', labelX: 258, labelY: 292 },
                { id: 'w3', d: 'M 520 218 L 595 218', style: 'bad', label: '손실 누적', labelX: 558, labelY: 204 }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.35 },
                { wire: 'w3', kind: 'bad', count: 2, speed: 0.35 }
              ]
            }
          },
          {
            short: '가설-측정-학습 루프',
            badge: '데이터 의사결정',
            badgeTone: 'green',
            title: '좋은 분석가는 숫자만 뽑는 사람이 아니라, 의사결정 루프를 돌리는 사람입니다',
            body: '<p>성숙한 데이터 분석은 <b>① 비즈니스 질문·가설 정의 → ② 이벤트 로그 계측 → ③ 정량 분석/실험 검증 → ④ 실행(Action) 및 학습 축적</b>의 닫힌 고리로 작동합니다. 숫자에 맹목적으로 끌려가는 대신 도메인 맥락과 정성 피드백을 결합하는 태도를 <span class="term">데이터 기반 참고 의사결정(Data-Informed)</span>이라 합니다.</p><p>분석 결과를 보고할 때는 반드시 <code>"지표 X가 Y% 변했으므로, 우리는 Z 액션을 실행한다"</code>는 의사결정 문장으로 귀결되어야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시니어 분석가의 질문',
              text: '쿼리를 짜기 전에 항상 스스로에게 물어보세요: "이 숫자가 높게 나오면 무엇을 바꾸고, 낮게 나오면 무엇을 바꿀 것인가?" 액션이 바뀌지 않는 분석은 우선순위가 아닙니다.'
            },
            glossary: [
              {
                term: 'Data-Informed (데이터 참고 의사결정)',
                easy: '정량 데이터에 도메인 지식·사용자 인터뷰·장기 전략을 함께 결합해 균형 있게 결정하는 방식입니다.',
                analogy: '의사가 혈액검사 수치(정량)와 환자 문진·병력(맥락)을 함께 보고 처방하는 것과 같습니다.',
                examTip: '단기 클릭률만 맹목적으로 쫓는 Data-Driven의 함정(낚시성 UI)을 막으려면 Data-Informed 관점이 필수입니다.'
              },
              {
                term: '가설 (Hypothesis)',
                easy: '데이터로 참·거짓을 판별할 수 있도록 원인과 기대 결과를 수치로 구체화한 예측 문장입니다.',
                analogy: '"운동하면 건강해진다"가 아니라 "주 3회 30분 달리면 8주 뒤 안정시 심박수가 5bpm 낮아진다"가 가설입니다.',
                examTip: '좋은 가설은 [대상 세그먼트] + [변경 액션] + [기대 지표 변화] + [판정 기간] 4요소를 모두 포함합니다.'
              },
              {
                term: '계측 (Instrumentation)',
                easy: '사용자의 클릭·조회·결제 행동을 분석 가능한 이벤트 로그로 빠짐없이 기록하도록 심는 작업입니다.',
                analogy: '자동차 계기판에 속도계·연료계 센서를 달아야 운전 중 상태를 알 수 있는 것과 같습니다.',
                examTip: '기능 개발 완료 후 분석을 요청하면 이미 로그가 없어 분석이 불가능하므로 기획 단계에 계측 설계가 들어가야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '쿼리 작성 전 "의사결정 기준선(Decision Criteria)" 사전 합의' },
              { type: 'add', text: '정량 로그 + 정성 맥락(VOC·전략) 결합한 Data-Informed 루프 정착' },
              { type: 'mod', text: '단발성 리포트 전달 → 실험 결과 학습 및 다음 가설 피드백 순환' }
            ],
            paper: '<b>참고 문헌:</b> Alistair Croll & Benjamin Yoskovitz (2013), <i>Lean Analytics</i>, O\'Reilly Media, Ch. 1–2',
            hud: [
              { label: '의사결정 방식', value: 'Data-Informed 루프', level: 'good' },
              { label: '필수 전제', value: '사전 가설 · 액션 연결', level: 'good' },
              { label: '누적 자산', value: '조직 학습 지식 베이스', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'hyp', x: 24, y: 45, w: 210, h: 145, tone: 'blue', pulse: true, title: '1. 가설 & 판정 기준', sub: '문제 정의 · 성공 수치 합의', badge: 'HYPOTHESIS', badgeTone: 'blue', lines: ['• 대상: 신규 가입 7일 이내', '• 액션: 온보딩 3단계 축소', '• 기준: 활성화율 +3%p 이상'] },
                { id: 'track', x: 300, y: 45, w: 215, h: 145, tone: 'violet', title: '2. 계측 & 데이터 수집', sub: '이벤트 스키마 · 품질 검증', badge: 'LOG / DW', badgeTone: 'violet', lines: ['• view / click / complete 로그', '• user_id · timestamp 정합성', '• 결측·중복 사전 필터링'] },
                { id: 'analyze', x: 580, y: 45, w: 210, h: 145, tone: 'amber', title: '3. 통계 분석 & 실험', sub: 'A/B 테스트 · 세그먼트 분해', badge: 'VERIFY', badgeTone: 'amber', lines: ['• p-value & 신뢰구간 확인', '• 가드레일 지표 이상 점검', '• 도메인 맥락 교차 해석'] },
                { id: 'action', x: 300, y: 245, w: 215, h: 145, tone: 'green', pulse: true, title: '4. 실행(Action) & 학습', sub: '배포 / 롤백 / 다음 가설 생성', badge: 'DECISION', badgeTone: 'green', lines: ['• 기준 충족 → 전체 롤아웃', '• 미달 → 원인 학습 후 피벗', '• 인사이트 문서화(자산 축적)'] }
              ],
              wires: [
                { id: 'l1', d: 'M 234 118 L 300 118', style: 'normal', label: '스키마', labelX: 267, labelY: 105 },
                { id: 'l2', d: 'M 515 118 L 580 118', style: 'normal', label: '정제 로그', labelX: 547, labelY: 105 },
                { id: 'l3', d: 'M 685 190 L 685 318 L 515 318', style: 'ok', label: '검증 인사이트', labelX: 622, labelY: 304 },
                { id: 'l4', d: 'M 300 318 L 128 318 L 128 190', style: 'ok', label: '학습 피드백', labelX: 195, labelY: 304 }
              ],
              packets: [
                { wire: 'l1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'l2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'l3', kind: 'ok', count: 2, speed: 0.35 },
                { wire: 'l4', kind: 'signal', count: 2, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-0-2-problem-framing',
        unit: '0-2',
        title: '좋은 질문 정의: MECE와 문제 구조화 (Issue Tree)',
        subtitle: '"매출이 왜 떨어졌죠?" 같은 막연한 요청을 겹치지 않고 빠짐없는 분석 질문으로 쪼개는 기술',
        tags: [
          { text: '문제 구조화', tone: 'blue' },
          { text: 'MECE', tone: 'sand' }
        ],
        goals: [
          '모호한 현업 요청을 바로 SQL로 옮길 때 발생하는 재작업·오해 원인 파악',
          'MECE(상호 배타적·전체 포괄적) 원칙으로 문제를 누락·중복 없이 분해하는 법 습득',
          '수식 기반 KPI 트리와 가설 기반 Issue Tree로 우선순위 분석 범위 좁히기'
        ],
        legend: [
          { kind: 'bad', label: '모호한 요청 · 재작업' },
          { kind: 'meta', label: 'MECE 계층 분해' },
          { kind: 'ok', label: '원인 특정 가설' }
        ],
        steps: [
          {
            short: '모호한 요청의 실패 패턴',
            badge: '흔한 실수',
            badgeTone: 'amber',
            title: '질문이 흐리면 100줄짜리 완벽한 SQL을 짜도 "그거 말고요"가 돌아옵니다',
            body: '<p>주니어 분석가가 가장 많이 겪는 함정은 <b>"요즘 앱 활동성이 떨어진 것 같은데 데이터 좀 뽑아주세요"</b>라는 요청을 받자마자 바로 데이터베이스를 여는 것입니다. 여기서 <b>"활동성"</b>이 DAU인지, 체류시간인지, 주문수인지 정의하지 않으면 분석가는 엉뚱한 지표를 뽑아 3일간 재작업을 반복합니다.</p><p>데이터 추출 전에 반드시 <b>대상(Who), 기간(When), 기준선(Benchmark), 기대 액션(Action)</b>의 4가지를 먼저 합의하는 <span class="term">문제 재정의(Problem Framing)</span> 단계가 필요합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '요청 명세화 4문장 체크리스트',
              text: '① 어떤 지표를 기준으로 판단하나요? ② 비교 시점(전주/전년 동기)은 언제인가요? ③ 원인을 찾으면 어떤 액션을 취할 예정인가요? ④ 마감 기한과 정확도 수준은 어느 정도인가요?'
            },
            glossary: [
              {
                term: '문제 재정의 (Problem Framing)',
                easy: '막연한 현업의 고민을 숫자로 측정하고 검증할 수 있는 구체적 분석 질문으로 번역하는 과정입니다.',
                analogy: '환자가 "몸이 안 좋아요"라고 할 때 의사가 열·혈압·통증 부위를 먼저 특정해 진단 범위를 좁히는 것과 같습니다.',
                examTip: '전체 분석 시간의 30%를 문제 정의에 쓰면 나머지 70%의 쿼리·시각화 재작업을 절반 이하로 줄일 수 있습니다.'
              },
              {
                term: '기준선 (Benchmark)',
                easy: '현재 숫자가 좋은지 나쁜지 판단하기 위해 비교하는 기준 값(전주, 전년 동기, 목표치 등)입니다.',
                analogy: '시험 점수 75점만 봐서는 잘 본 건지 모르지만, 평균 60점(기준선)과 비교하면 상위권임을 알 수 있습니다.',
                examTip: '계절성·요일 효과가 강한 커머스·B2C 지표는 전일 대비보다 전주 동일 요일(WoW)이나 전년 동기(YoY) 기준선을 우선 확인합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '모호한 요청 수신 즉시 무작정 쿼리 추출 → 핑퐁 재작업 폭증' },
              { type: 'add', text: '대상·기간·지표 정의·기대 액션 4요소 합의 후 분석 착수' }
            ],
            paper: '<b>참고 문헌:</b> Barbara Minto (2009), <i>The Pyramid Principle</i> / Alistair Croll (2013), <i>Lean Analytics</i>',
            hud: [
              { label: '실패 원인', value: '지표·기간 정의 누락', level: 'bad' },
              { label: '핵심 예방책', value: '4요소 사전 명세화', level: 'good' },
              { label: '재작업 감소', value: '분석 리드타임 50%↓', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'vague', x: 24, y: 120, w: 200, h: 170, tone: 'red', pulse: 'bad', title: '모호한 요청', sub: '"요즘 서비스가 안 좋은 듯"', badge: 'AMBIGUOUS', badgeTone: 'red', lines: ['• 지표 정의 없음 (DAU? 매출?)', '• 비교 기간 없음 (어제? 작년?)', '• 기대 의사결정 불명확'] },
                { id: 'rush', x: 300, y: 45, w: 215, h: 140, tone: 'amber', title: '즉시 쿼리 실행 (함정)', sub: '추측으로 지표 임의 추출', badge: 'REWORK LOOP', badgeTone: 'amber', lines: ['• DAU만 뽑아 전달', '• "아니 결제 유저 수였는데요"', '• 3회 이상 핑퐁 반복'] },
                { id: 'frame', x: 300, y: 230, w: 215, h: 155, tone: 'blue', pulse: true, title: '4요소 문제 재정의', sub: '명확한 분석 질문으로 변환', badge: 'FRAMING', badgeTone: 'blue', lines: ['• 지표: 일 결제 전환율(CVR)', '• 기준: 최근 2주 vs 직전 4주', '• 대상: 신규 가입자 (모바일)', '• 액션: 결제 UX 긴급 롤백 여부'] },
                { id: 'clear', x: 590, y: 230, w: 200, h: 155, tone: 'green', title: '실행 가능한 분석 착수', sub: '단 1회 정밀 검증으로 종결', badge: 'ON TARGET', badgeTone: 'green', lines: ['• 필요한 테이블만 정확히 조회', '• 현업 기대와 100% 정렬', '• 즉시 액션 판단 가능'] }
              ],
              wires: [
                { id: 'f1', d: 'M 224 175 L 300 115', style: 'bad', label: '바로 추출 ×', labelX: 258, labelY: 128 },
                { id: 'f2', d: 'M 224 235 L 300 300', style: 'normal', label: '질문 구체화', labelX: 258, labelY: 286 },
                { id: 'f3', d: 'M 515 307 L 590 307', style: 'ok', label: '합의 완료', labelX: 552, labelY: 294 }
              ],
              packets: [
                { wire: 'f1', kind: 'bad', count: 2, speed: 0.35 },
                { wire: 'f2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'f3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'MECE & KPI 이슈 트리',
            badge: '구조화 핵심',
            badgeTone: 'green',
            title: '매출을 수학 항등식으로 쪼개면 누락도 중복도 없는 MECE 지도가 완성됩니다',
            body: '<p><span class="term">MECE(Mutually Exclusive, Collectively Exhaustive)</span>는 큰 문제를 <b>서로 겹치지 않고(중복 제거), 모두 합치면 전체가 되도록(누락 제거)</b> 분해하는 사고 원칙입니다. 가장 강력한 실무 도구는 지표를 곱셈·덧셈 항등식으로 쪼개는 <span class="term">KPI 분해 트리(Metric Tree)</span>입니다.</p><p>예를 들어 <code>매출 = 방문자 수 × 구매 전환율 × 객단가(AOV)</code>로 분해하면, 매출이 15% 빠졌을 때 세 항 중 어느 가지가 실제로 무너졌는지 5분 안에 원인을 국소화할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 분해 테크닉',
              text: '곱셈 분해(방문자 × 전환율 × 객단가)로 1차 원인을 찾은 뒤, 문제 가지를 덧셈 세그먼트(신규 vs 재방문, iOS vs Android, 채널별)로 2차 분해하면 범인이 바로 드러납니다.'
            },
            glossary: [
              {
                term: 'MECE (상호 배타적 · 전체 포괄적)',
                easy: '항목끼리 겹치는 부분이 없고, 다 합쳤을 때 빠지는 영역도 없도록 깔끔하게 나누는 분류 원칙입니다.',
                analogy: '전교생을 "남학생 / 여학생"으로 나누면 MECE지만, "안경 쓴 학생 / 1학년"은 겹치고 빠지므로 MECE가 아닙니다.',
                examTip: '신규+기존 유저, 앱+웹, 국내+해외처럼 합이 100%가 되는 축을 쓰면 분석 중 수치 불일치를 방지합니다.'
              },
              {
                term: '이슈 트리 (Issue Tree / KPI Tree)',
                easy: '최상위 목표 지표를 하위 구성 요소로 가지치기해 핵심 원인이나 레버를 찾는 나무 구조 도표입니다.',
                analogy: '자동차가 멈췄을 때 연료계통·전기계통·엔진으로 가지를 나누어 고장 부위를 소거하는 점검표와 같습니다.',
                examTip: '케이스 면접이나 매출 급락 장애 보고에서 가장 먼저 그려야 할 표준 프레임워크입니다.'
              },
              {
                term: '객단가 (AOV, Average Order Value)',
                easy: '주문 1건당 평균 결제 금액(= 총 매출 ÷ 총 주문 건수)을 뜻합니다.',
                analogy: '카페 영수증 한 장에 평균 얼마씩 찍히는지 보는 숫자입니다.',
                examTip: 'AOV는 다시 [주문당 평균 구매 수량(UPT) × 상품 평균 단가(ASP)]로 2차 MECE 분해할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '매출 = 방문자(Traffic) × 전환율(CVR) × 객단가(AOV) 곱셈 분해' },
              { type: 'add', text: '이상 감지된 가지(CVR)만 채널·OS별 덧셈 세그먼트로 드릴다운' }
            ],
            paper: '<b>참고 문헌:</b> David Parmenter (2019), <i>Key Performance Indicators</i> (4th ed.) / McKinsey Problem Solving Framework',
            hud: [
              { label: '분해 원칙', value: 'MECE (중복0 · 누락0)', level: 'good' },
              { label: '1차 분해', value: 'Traffic × CVR × AOV', level: 'good' },
              { label: '원인 특정', value: 'CVR -14%p 급락 포착', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'rev', x: 24, y: 150, w: 185, h: 125, tone: 'blue', pulse: true, title: '총 매출 (Revenue)', sub: '전주 대비 -15% 하락', badge: 'TOP KPI', badgeTone: 'blue', lines: ['• 기준: 주간 결제 완료액', '• = Traffic × CVR × AOV'] },
                { id: 'tr', x: 295, y: 36, w: 195, h: 105, tone: 'green', title: '1. 방문자 (Traffic)', sub: '전주 대비 +1% (정상)', badge: 'OK', badgeTone: 'green', lines: ['• 유입 채널 이상 없음', '• 광고/검색 트래픽 유지'] },
                { id: 'cvr', x: 295, y: 162, w: 195, h: 105, tone: 'red', pulse: 'bad', title: '2. 구매 전환율 (CVR)', sub: '전주 대비 -14% (핵심 원인)', badge: 'BOTTLENECK', badgeTone: 'red', lines: ['• 장바구니→결제 구간 급락', '• 2차 드릴다운 집중 대상'] },
                { id: 'aov', x: 295, y: 288, w: 195, h: 105, tone: 'green', title: '3. 객단가 (AOV)', sub: '전주 대비 -2% (미미)', badge: 'OK', badgeTone: 'green', lines: ['• 상품 단가·수량 정상'] },
                { id: 'ios', x: 575, y: 95, w: 215, h: 105, tone: 'red', pulse: 'bad', title: 'iOS 앱 결제 (v4.2)', sub: '전환율 -38% 폭락', badge: 'ROOT CAUSE', badgeTone: 'red', lines: ['• 화요일 업데이트 직후 발생', '• 간편결제 SDK 타임아웃'] },
                { id: 'and', x: 575, y: 225, w: 215, h: 105, tone: 'neutral', title: 'Android / Web 결제', sub: '전환율 변동 없음 (+0.2%)', badge: 'NORMAL', badgeTone: 'green', lines: ['• 정상 결제 흐름 유지', '• 원인 배제(MECE 소거)'] }
              ],
              wires: [
                { id: 'k1', d: 'M 209 190 L 295 88', style: 'ok' },
                { id: 'k2', d: 'M 209 212 L 295 212', style: 'bad', label: '×', labelX: 252, labelY: 200 },
                { id: 'k3', d: 'M 209 235 L 295 340', style: 'ok' },
                { id: 'k4', d: 'M 490 198 L 575 148', style: 'bad', label: 'OS 분해', labelX: 532, labelY: 158 },
                { id: 'k5', d: 'M 490 230 L 575 278', style: 'muted' }
              ],
              packets: [
                { wire: 'k1', kind: 'ok', count: 1, speed: 0.35 },
                { wire: 'k2', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'k4', kind: 'bad', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-0-3-data-literacy-traps',
        unit: '0-3',
        title: '데이터 리터러시 & 통계적 함정: 생존자 편향 · 심슨의 역설',
        subtitle: '숫자는 거짓말을 하지 않지만, 빠진 표본과 섞인 집단은 정반대의 결론을 만들어 냅니다',
        tags: [
          { text: '데이터 리터러시', tone: 'violet' },
          { text: '통계 함정', tone: 'sand' }
        ],
        goals: [
          '보이는 데이터만 분석해 결론이 뒤집히는 생존자 편향(Survivorship Bias) 식별',
          '세그먼트별로는 모두 A가 우세한데 전체 합산에서는 B가 이기는 심슨의 역설 원리 이해',
          '집계 지표를 보고하기 전 반드시 확인해야 할 분모·구성비 점검 습관화'
        ],
        legend: [
          { kind: 'bad', label: '누락된 표본 · 왜곡' },
          { kind: 'warn', label: '가중치 역전' },
          { kind: 'ok', label: '올바른 층화 해석' }
        ],
        steps: [
          {
            short: '생존자 편향의 함정',
            badge: '표본 왜곡',
            badgeTone: 'red',
            title: '살아남은 데이터만 보면, 가장 치명적인 약점을 정반대로 해석합니다',
            body: '<p>2차 세계대전 중 귀환한 폭격기의 총탄 자국이 날개와 동체에 몰려 있자 군은 그곳에 장갑을 보강하려 했습니다. 하지만 통계학자 <b>에이브러햄 월드(Abraham Wald)</b>는 <b>총알을 엔진과 조종석에 맞은 비행기는 돌아오지 못해 데이터에서 빠졌다</b>는 <span class="term">생존자 편향(Survivorship Bias)</span>을 지적했습니다.</p><p>비즈니스에서도 "현재 활성 사용자만 대상으로 만족도 설문을 돌려 92% 만족"이라고 결론 내리면, 이미 불편해서 탈퇴한 80%의 이탈 고객 목소리가 통째로 증발합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '분석가 필수 질문: "누가 이 테이블에서 빠졌는가?"',
              text: '주문 테이블(`orders`)만 보면 결제 실패·장바구니 이탈·미가입 방문자가 모두 사라집니다. 항상 "관측되지 않은 분모"가 누구인지 확인하세요.'
            },
            glossary: [
              {
                term: '생존자 편향 (Survivorship Bias)',
                easy: '특정 관문을 통과해 살아남은 대상만 데이터에 남고, 탈락한 대상이 빠져 현실이 왜곡되는 선택 편향입니다.',
                analogy: '"대학 중퇴자가 억만장자가 된다"는 기사만 보고 중퇴 후 실패한 수백만 명을 잊는 것과 같습니다.',
                examTip: '고객 만족도, 리텐션, 펀드 수익률 분석에서는 반드시 이탈자·상장폐지·탈퇴 계정을 포함한 전체 코호트를 분모로 써야 합니다.'
              },
              {
                term: '선택 편향 (Selection Bias)',
                easy: '표본이 모집단을 무작위로 대표하지 못하고 특정 성향의 집단만 편중되어 수집되는 오류입니다.',
                analogy: '헬스장 앞에서 "하루에 운동을 얼마나 하시나요?"라고 설문해 전국민 평균 운동량으로 발표하는 것과 같습니다.',
                examTip: '자발적 리뷰·설문 응답자는 극단적으로 만족하거나 극단적으로 화난 유저가 과대표집됩니다.'
              }
            ],
            changes: [
              { type: 'del', text: '현재 활성 유저·귀환 표본만으로 평균/만족도 추정 → 낙관적 착시' },
              { type: 'add', text: '이탈자·결제 실패 로그를 포함한 전체 코호트 분모 복원' }
            ],
            paper: '<b>핵심 역사:</b> Abraham Wald (1943), <i>A Method of Estimating Plane Vulnerability Based on Damage of Survivors</i>, SRG Memo',
            hud: [
              { label: '왜곡 유형', value: '생존자 편향 (표본 누락)', level: 'bad' },
              { label: '숨겨진 집단', value: '이탈자 · 미귀환 표본', level: 'warn' },
              { label: '해결 원칙', value: '전체 분모(코호트) 포함', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'all', x: 24, y: 120, w: 195, h: 175, tone: 'blue', title: '전체 모집단 (100%)', sub: '가입자 10,000명 전체', badge: 'POPULATION', badgeTone: 'blue', lines: ['• 가입 후 30일 경과 기준', '• 실제 만족 유저: 2,500명', '• 불만·이탈 유저: 7,500명'] },
                { id: 'surv', x: 300, y: 45, w: 215, h: 145, tone: 'green', title: '생존 표본 (앱 잔존 25%)', sub: '설문 팝업에 노출된 집단', badge: 'OBSERVED', badgeTone: 'green', lines: ['• 이미 앱에 적응한 충성 유저', '• 설문 결과: "92% 만족!"', '• 테이블에 보이는 데이터'] },
                { id: 'gone', x: 300, y: 230, w: 215, h: 145, tone: 'red', faded: true, pulse: 'bad', title: '탈락 표본 (삭제·이탈 75%)', sub: '설문 자체를 보지 못함', badge: 'MISSING', badgeTone: 'red', lines: ['• 가입 첫날 오류로 이탈', '• 결제 UX 불만으로 삭제', '• 데이터에서 완전히 증발'] },
                { id: 'err', x: 590, y: 120, w: 200, h: 175, tone: 'red', title: '치명적 오판 vs 교정', sub: '누락 복원이 분석의 핵심', badge: 'CORRECTION', badgeTone: 'amber', lines: ['• 오판: "UX 문제 없음"', '• 교정: 이탈 로그 결합 분석', '• 실제 핵심 과제: 첫날 온보딩'] }
              ],
              wires: [
                { id: 's1', d: 'M 219 175 L 300 118', style: 'ok', label: '관측됨', labelX: 258, labelY: 130 },
                { id: 's2', d: 'M 219 240 L 300 302', style: 'bad', label: '누락됨 ×', labelX: 258, labelY: 288 },
                { id: 's3', d: 'M 515 118 L 590 175', style: 'warn', label: '편향 결론', labelX: 552, labelY: 130 },
                { id: 's4', d: 'M 515 302 L 590 240', style: 'ok', label: '이탈 포함 복원', labelX: 552, labelY: 288 }
              ],
              packets: [
                { wire: 's1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 's2', kind: 'bad', count: 2, speed: 0.35 },
                { wire: 's4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '심슨의 역설 (Simpson\'s Paradox)',
            badge: '집계 역전',
            badgeTone: 'violet',
            title: '모바일도 PC도 A안이 이겼는데, 합치면 B안이 이기는 마법 같은 역전 현상',
            body: '<p><span class="term">심슨의 역설(Simpson\'s Paradox)</span>은 데이터를 여러 세부 그룹(예: 모바일 vs PC)으로 나눴을 때는 모든 그룹에서 A가 B보다 높은데, 그룹을 하나로 합쳐 전체 평균을 구하면 오히려 <b>B가 A보다 높게 뒤집히는 현상</b>입니다.</p><p>원인은 각 그룹의 <b>표본 비율(가중치)이 불균등</b>하기 때문입니다. 전환율이 원래 높은 PC 트래픽이 B안에 훨씬 많이 배정되었다면, 실력은 A안이 모든 기기에서 앞서더라도 합산 평균은 B안이 높아 보이는 착시가 일어납니다. 실험실 3번에서 슬라이더로 직접 체험해 볼 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 방어 루틴: 층화 분해(Stratification)',
              text: '전체 합산 지표(Aggregated Rate)가 직관과 다르다면 즉시 기기(OS), 유입 채널, 신규/기존 여부 등 핵심 교란 변수로 표를 쪼개어 그룹별 비율과 가중치를 함께 확인하세요.'
            },
            glossary: [
              {
                term: '심슨의 역설 (Simpson\'s Paradox)',
                easy: '부분 그룹마다 성립하던 우열 관계가 전체를 하나로 합산하는 순간 정반대로 뒤집히는 통계 현상입니다.',
                analogy: '국어·수학 모두 철수가 영희보다 평균이 높은데, 철수는 어려운 수학 시험을 많이 치고 영희는 쉬운 국어를 많이 쳐서 전체 평균은 영희가 높은 경우입니다.',
                examTip: '가중평균의 함정과 교란변수(Confounder)가 결합할 때 발생하며, 실무 A/B 테스트와 성과 리포트에서 매우 자주 등장합니다.'
              },
              {
                term: '교란변수 (Confounding Variable)',
                easy: '비교 대상(원인)과 결과 지표 양쪽에 동시에 영향을 미쳐 거짓 상관이나 역전을 일으키는 숨은 제3의 변수입니다.',
                analogy: '기기 유형(모바일 vs PC)이 B안 배정 비율과 전환율 양쪽에 영향을 주면 기기 유형이 교란변수가 됩니다.',
                examTip: 'Stage 6 인과추론에서 DAG(인과 그래프)로 교란변수를 체계적으로 통제하는 법을 다룹니다.'
              },
              {
                term: '층화 (Stratification)',
                easy: '이질적인 전체 데이터를 동질적인 하위 그룹(층, Strata)으로 나누어 각각 비교하는 기법입니다.',
                analogy: '체급이 다른 선수들을 한꺼번에 비교하지 않고 경량급·중량급으로 나누어 공정하게 겨루는 것과 같습니다.',
                examTip: '전체 평균만 보지 않고 주요 세그먼트별 수치와 비중(%)을 나란히 표기하는 것이 시니어 리포트의 기본입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '세그먼트별 전환율과 표본 비중(가중치) 동시 확인' },
              { type: 'mod', text: '전체 합산 착시(B 승) → 층화 분해로 진짜 승자(A 승) 교정' }
            ],
            paper: '<b>참고 문헌:</b> Judea Pearl & Dana Mackenzie (2018), <i>The Book of Why</i>, Ch. 6 (Simpson\'s Paradox)',
            hud: [
              { label: '모바일 / PC 개별', value: '둘 다 A안 우세', level: 'good' },
              { label: '전체 합산 평균', value: 'B안 우세로 역전!', level: 'bad' },
              { label: '역전 원인', value: 'PC 비중 불균형(교란)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'a_seg', x: 24, y: 42, w: 235, h: 155, tone: 'blue', title: 'A안 세그먼트별 성과', sub: '전환율 모두 우세 (모바일 비중 80%)', badge: 'WINNER PER SEG', badgeTone: 'blue', lines: ['• 모바일: 40/800 = 5.0% (승)', '• PC:     40/200 = 20.0% (승)', '• 합계:   80/1000 = 8.0%'] },
                { id: 'b_seg', x: 24, y: 225, w: 235, h: 155, tone: 'amber', title: 'B안 세그먼트별 성과', sub: '전환율 모두 열세 (PC 비중 80%)', badge: 'LOSER PER SEG', badgeTone: 'amber', lines: ['• 모바일:  8/200 = 4.0% (패)', '• PC:    144/800 = 18.0% (패)', '• 합계:  152/1000 = 15.2%'] },
                { id: 'mix', x: 325, y: 115, w: 205, h: 190, tone: 'red', pulse: 'bad', title: '구성비(가중치) 왜곡', sub: '교란변수: 기기 유형(OS)', badge: 'PARADOX', badgeTone: 'red', lines: ['• PC는 원래 전환율 4배 높음', '• B안에 PC 유저가 80% 쏠림', '• 합산 시 B(15.2%) > A(8.0%)', '• 순위가 완전히 뒤집힘!'] },
                { id: 'fix', x: 590, y: 115, w: 200, h: 190, tone: 'green', pulse: true, title: '층화 비교 (정답)', sub: '동일 기기끼리 비교 + 가중 보정', badge: 'STRATIFIED', badgeTone: 'green', lines: ['• 모바일: A 5% > B 4%', '• PC:     A 20% > B 18%', '• 동일 비중(50:50) 환산 시:', '  A 12.5% > B 11.0%'] }
              ],
              wires: [
                { id: 'p1', d: 'M 259 120 L 325 180', style: 'normal' },
                { id: 'p2', d: 'M 259 300 L 325 240', style: 'warn' },
                { id: 'p3', d: 'M 530 210 L 590 210', style: 'ok', label: '층화 교정', labelX: 560, labelY: 196 }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 2, speed: 0.35 },
                { wire: 'p2', kind: 'warn', count: 2, speed: 0.35 },
                { wire: 'p3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-0-4-metric-framework',
        unit: '0-4',
        title: '지표 체계 설계: North Star · OMTM · Guardrail',
        subtitle: '보기만 좋은 허영 지표를 버리고, 전사가 하나의 방향과 안전장치를 공유하는 지표 아키텍처',
        tags: [
          { text: '지표 설계', tone: 'blue' },
          { text: 'North Star', tone: 'mint' }
        ],
        goals: [
          '허영 지표(Vanity Metric)와 실행 가능 지표(Actionable Metric)의 명확한 구분',
          '북극성 지표(North Star Metric)와 하위 입력 지표(Input Metrics)의 인과 연결 설계',
          '단기 최적화가 장기 신뢰·품질을 해치지 않도록 막는 가드레일(Guardrail) 지표 설정'
        ],
        legend: [
          { kind: 'bad', label: '허영 지표 · 굿하트 법칙' },
          { kind: 'ok', label: '북극성 · 입력 지표' },
          { kind: 'warn', label: '가드레일 안전장치' }
        ],
        steps: [
          {
            short: '허영 지표 vs 실행 지표',
            badge: '지표 선별',
            badgeTone: 'amber',
            title: '누적 가입자 100만 명은 우상향 그래프일 뿐, 회사가 망해가는 것도 숨깁니다',
            body: '<p><span class="term">허영 지표(Vanity Metric)</span>는 누적 다운로드, 누적 가입자 수, 총 페이지뷰처럼 시간이 지나면 무조건 올라가 기분은 좋지만 <b>오늘 무엇을 고쳐야 할지 알려주지 못하는 지표</b>입니다.</p><p>반면 <span class="term">실행 가능 지표(Actionable Metric)</span>는 "가입 7일 내 첫 주문 완료율"처럼 팀의 행동 변화에 즉각 반응하고, 비율(Rate)이나 코호트 단위로 비교 가능해 다음 의사결정을 이끌어 냅니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '굿하트의 법칙(Goodhart\'s Law) 경계',
              text: '"어떤 지표가 목표(KPI)가 되는 순간, 그것은 더 이상 좋은 지표가 아니다." 예를 들어 콜센터 KPI를 "통화 시간 단축"으로만 잡으면 상담원이 고객 전화를 일찍 끊어 버리는 역효과가 생깁니다.'
            },
            glossary: [
              {
                term: '허영 지표 (Vanity Metric)',
                easy: '언론 보도나 기분 전환에는 좋지만 실제 비즈니스 건강 상태나 개선 액션을 알려주지 않는 숫자입니다.',
                analogy: '식당에 "개업 이후 누적 방문객 5만 명"이라고 써 붙였지만 정작 오늘 재방문 손님이 0명인 상태와 같습니다.',
                examTip: '누적(Cumulative) 수치 대신 비율(Rate), 단위당 가치(Per User), 코호트 리텐션으로 바꾸면 실행 지표가 됩니다.'
              },
              {
                term: 'OMTM (One Metric That Matters)',
                easy: '현재 비즈니스 성장 단계에서 팀 전체가 최우선으로 끌어올려야 할 단 하나의 핵심 지표입니다.',
                analogy: '응급실에서 환자의 모든 검사를 한꺼번에 하지 않고 지금 당장 생명을 위협하는 혈압부터 잡는 것과 같습니다.',
                examTip: '초기에는 활성화율·리텐션이 OMTM이고, PMF 검증 이후에는 매출·LTV/CAC로 OMTM이 이동합니다.'
              },
              {
                term: '굿하트의 법칙 (Goodhart\'s Law)',
                easy: '특정 수치에만 보상을 걸면 사람들이 본질적 가치 대신 그 숫자만 인위적으로 조작(Gaming)하게 되는 법칙입니다.',
                analogy: '개발자 평가를 "작성한 코드 줄 수"로 매기면 쓸데없이 코드를 길게 늘려 쓰는 부작용이 생기는 것과 같습니다.',
                examTip: '굿하트의 법칙을 막는 표준 처방이 바로 "반대편에서 균형을 잡는 가드레일 지표"입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '누적 가입자·총 페이지뷰 등 무조건 증가하는 허영 지표 퇴출' },
              { type: 'add', text: '비율·코호트·반복 행동 중심의 실행 가능 지표(Actionable) 채택' }
            ],
            paper: '<b>참고 문헌:</b> Alistair Croll & Benjamin Yoskovitz (2013), <i>Lean Analytics</i>, Ch. 3 (Good Metrics)',
            hud: [
              { label: '허영 지표', value: '누적 수치 · 액션 불명', level: 'bad' },
              { label: '실행 지표', value: '비율 · 코호트 · 인과성', level: 'good' },
              { label: '주의 법칙', value: '굿하트의 법칙 (조작)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'van', x: 24, y: 50, w: 220, h: 150, tone: 'red', title: '허영 지표 (Vanity)', sub: '기분만 좋고 행동 변화 없음', badge: 'AVOID', badgeTone: 'red', lines: ['• 누적 가입자 120만 명', '• 총 페이지뷰 5,000만 회', '• 떨어질 일이 없는 우상향 착시'] },
                { id: 'act', x: 24, y: 230, w: 220, h: 150, tone: 'green', pulse: true, title: '실행 지표 (Actionable)', sub: '비율·코호트·반복 가치 측정', badge: 'ADOPT', badgeTone: 'green', lines: ['• 7일 내 첫 구매 전환율 18%', '• 4주차 코호트 리텐션 34%', '• 액션에 따라 민감하게 반응'] },
                { id: 'good', x: 315, y: 120, w: 210, h: 175, tone: 'amber', title: '지표 3대 검증 필터', sub: 'Lean Analytics 좋은 지표 기준', badge: '3 FILTERS', badgeTone: 'amber', lines: ['1. 비교 가능한가? (시점/그룹)', '2. 비율·속도인가? (Rate)', '3. 행동을 바꾸는가? (Action)', '→ 3개 모두 YES여야 통과'] },
                { id: 'out', x: 590, y: 120, w: 200, h: 175, tone: 'blue', title: '팀 우선순위 정렬', sub: 'OMTM 집중 실행', badge: 'FOCUS', badgeTone: 'blue', lines: ['• 현재 단계 병목 1개 집중', '• 기획·개발·마케팅 공용 언어', '• 매주 실험 결과와 직결'] }
              ],
              wires: [
                { id: 'v1', d: 'M 244 125 L 315 178', style: 'bad', label: '필터 탈락', labelX: 280, labelY: 136 },
                { id: 'v2', d: 'M 244 305 L 315 240', style: 'ok', label: '필터 통과', labelX: 280, labelY: 288 },
                { id: 'v3', d: 'M 525 208 L 590 208', style: 'ok', label: 'OMTM 확정', labelX: 558, labelY: 194 }
              ],
              packets: [
                { wire: 'v1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'v2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'v3', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '북극성 · 입력 · 가드레일',
            badge: '지표 아키텍처',
            badgeTone: 'green',
            title: '북극성 지표는 고객 가치와 장기 매출의 교집합이며, 가드레일이 폭주를 막습니다',
            body: '<p><span class="term">북극성 지표(North Star Metric, NSM)</span>는 <b>"고객이 제품에서 핵심 가치를 경험한 순간"</b>을 포착하면서 동시에 장기 매출을 선행하는 지표입니다. 예컨대 에어비앤비는 "예약 완료 숙박일수(Nights Booked)", 스포티파이는 "청취 시간(Time Spent Listening)"을 씁니다.</p><p>여기에 팀이 직접 움직일 수 있는 3~4개의 <span class="term">입력 지표(Input Metrics)</span>와, 단기 성과 때문에 고객 경험이 망가지지 않도록 지키는 <span class="term">가드레일 지표(Guardrail Metrics)</span>(예: 앱 크래시율, 알림 수신거부율, 환불률)를 짝지어 설계합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '왜 "매출" 자체를 북극성 지표로 잘 안 쓸까?',
              text: '매출은 "결과(후행 지표)"입니다. 가격을 무리하게 올리거나 해지 버튼을 숨기면 단기 매출은 오르지만 고객이 떠납니다. 북극성 지표는 고객 가치(선행 지표)를 측정해야 지속 성장이 가능합니다.'
            },
            glossary: [
              {
                term: '북극성 지표 (North Star Metric)',
                easy: '고객이 느끼는 핵심 가치와 회사의 장기 성장이 만나는 지점을 대표하는 전사 최상위 지표입니다.',
                analogy: '항해하는 여러 부서가 각자 다른 일을 하면서도 밤하늘의 같은 북극성을 보고 방향을 맞추는 것과 같습니다.',
                examTip: 'Amplitude 프레임워크에서는 북극성 지표를 폭(Breadth)·깊이(Depth)·빈도(Frequency)·효율(Efficiency) 입력 지표로 분해합니다.'
              },
              {
                term: '가드레일 지표 (Guardrail Metric)',
                easy: '목표 지표를 올리려다 품질·신뢰·수익성을 망가뜨리지 않도록 하한선/상한선을 걸어두는 안전 지표입니다.',
                analogy: '고속도로에서 속도를 높여도 낭떠러지로 떨어지지 않게 도로 양옆에 세워 둔 철제 난간과 같습니다.',
                examTip: '푸시 발송 A/B 테스트에서 클릭률(목표)이 +20% 올랐더라도 앱 삭제율(가드레일)이 +15% 뛰면 배포를 중단해야 합니다.'
              },
              {
                term: '선행 지표 vs 후행 지표',
                easy: '미래의 결과를 미리 예고하는 지표가 선행 지표, 이미 일어난 최종 성적표가 후행 지표입니다.',
                analogy: '주간 공부 시간·오답노트 횟수가 선행 지표이고, 학기말 성적표가 후행 지표입니다.',
                examTip: '일일 실험은 후행 지표(연간 LTV)가 움직이길 기다릴 수 없으므로 검증된 선행 대리 지표(Proxy Metric)를 사용합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '전사 북극성 지표(NSM) 아래 3~4개 실행 가능한 입력 지표 연결' },
              { type: 'add', text: '알림 거부율·환불률·지연시간 등 가드레일 지표로 굿하트 부작용 차단' }
            ],
            paper: '<b>참고 문헌:</b> Amplitude (2020), <i>The North Star Playbook</i> / Ron Kohavi et al. (2020), Ch. 7 (Metrics & Guardrails)',
            hud: [
              { label: '최상위 NSM', value: '고객 핵심 가치 전달량', level: 'good' },
              { label: '하위 레버', value: '폭·깊이·빈도 입력지표', level: 'good' },
              { label: '안전장치', value: '가드레일 (환불·크래시)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'in1', x: 24, y: 38, w: 210, h: 105, tone: 'blue', title: '입력 지표 1 (폭 · Breadth)', sub: '주간 활성 주문자 수', badge: 'INPUT', badgeTone: 'blue', lines: ['• 신규 유입 + 활성화 팀 담당'] },
                { id: 'in2', x: 24, y: 162, w: 210, h: 105, tone: 'violet', title: '입력 지표 2 (빈도 · Freq)', sub: '월간 재주문 횟수', badge: 'INPUT', badgeTone: 'violet', lines: ['• 리텐션 + CRM 팀 담당'] },
                { id: 'in3', x: 24, y: 286, w: 210, h: 105, tone: 'sand', title: '입력 지표 3 (효율 · Eff)', sub: '정시 배송 완료율', badge: 'INPUT', badgeTone: 'amber', lines: ['• 물류 + 결제 UX 팀 담당'] },
                { id: 'nsm', x: 305, y: 125, w: 215, h: 175, tone: 'green', pulse: true, title: '북극성 지표 (NSM)', sub: '주간 정시 완료 주문 건수', badge: 'NORTH STAR', badgeTone: 'green', lines: ['• 고객 가치 = 빠른 수령', '• 장기 매출(GMV) 선행', '• 전사 공통 목표 정렬'] },
                { id: 'guard', x: 585, y: 125, w: 205, h: 175, tone: 'amber', title: '가드레일 (Guardrail)', sub: '위반 시 실험 즉시 중단', badge: 'SAFETY RAIL', badgeTone: 'red', lines: ['• 앱 크래시율 < 0.2%', '• 주문 취소/환불률 < 3%', '• 푸시 수신거부율 상승 금지', '• 공헌이익률 하한 유지'] }
              ],
              wires: [
                { id: 'n1', d: 'M 234 90 L 305 175', style: 'normal' },
                { id: 'n2', d: 'M 234 214 L 305 214', style: 'normal' },
                { id: 'n3', d: 'M 234 338 L 305 255', style: 'normal' },
                { id: 'n4', d: 'M 520 214 L 585 214', style: 'warn', label: '품질 방어', labelX: 552, labelY: 198 }
              ],
              packets: [
                { wire: 'n1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'n2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'n3', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'n4', kind: 'warn', count: 2, speed: 0.35 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'da-m1',
    code: 'Stage 1',
    title: '프로덕트 지표 & 퍼널·코호트 분석',
    color: '#0d9488',
    lessons: [
      {
        id: 'da-1-1-aarrr',
        unit: '1-1',
        title: 'AARRR 해적 지표로 서비스 성장 지도 그리기',
        subtitle: '고객이 서비스를 처음 만나 돈을 내고 친구를 데려오기까지 5단계 여정을 숫자로 관리하는 법',
        tags: [
          { text: 'AARRR', tone: 'mint' },
          { text: '프로덕트 지표', tone: 'blue' }
        ],
        goals: [
          'Acquisition·Activation·Retention·Revenue·Referral 5단계 핵심 지표 정의',
          '리텐션 없는 획득(밑 빠진 독에 물 붓기)이 왜 마케팅 예산을 태우는지 이해',
          '프로덕트 성장 단계별로 AARRR 중 우선순위를 달리 두는 전략 수립'
        ],
        legend: [
          { kind: 'data', label: '고객 여정 흐름' },
          { kind: 'ok', label: '성장 루프(바이럴)' },
          { kind: 'warn', label: '이탈 누수 지점' }
        ],
        steps: [
          {
            short: 'AARRR 5단계 구조',
            badge: '그로스 기본',
            badgeTone: 'blue',
            title: '고객 여정을 5개의 관문으로 나누면 어디서 돈이 새는지 한눈에 보입니다',
            body: '<p>데이브 맥클루어(Dave McClure)가 제안한 <span class="term">AARRR(해적 지표)</span>는 모든 디지털 프로덕트의 고객 생애주기를 <b>획득(Acquisition) → 활성화(Activation) → 유지(Retention) → 수익화(Revenue) → 추천(Referral)</b> 5단계로 나눕니다.</p><p>초보 분석가가 가장 자주 놓치는 부분은 <b>활성화(Activation)</b>입니다. 단순히 회원가입을 마친 것이 아니라, 사용자가 서비스의 핵심 가치(<span class="term">아하 모먼트, Aha Moment</span>)를 처음 체감한 행동(예: 첫 검색 후 찜하기, 첫 송금 완료)을 활성화로 정의해야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '구멍 난 양동이 비유',
              text: '리텐션(유지)에 구멍이 뚫린 상태에서 광고비를 쏟아 Acquisition(획득)만 늘리는 것은 밑 빠진 독에 물을 붓는 것과 같습니다. 실무 순서는 보통 R(유지) → A(활성화) → A(획득) 순으로 점검합니다.'
            },
            glossary: [
              {
                term: 'AARRR (해적 지표)',
                easy: '고객 유입부터 재방문·결제·추천까지 서비스 성장 과정을 5단계로 쪼개 관리하는 표준 프레임워크입니다.',
                analogy: '식당으로 치면 전단지 보고 입장(A) → 첫 입 감탄(A) → 단골 재방문(R) → 세트 주문(R) → 지인 소개(R)입니다.',
                examTip: '각 단계별로 대표 지표 1~2개만 지정해 대시보드 첫 화면에 배치하는 것이 실무 정석입니다.'
              },
              {
                term: '활성화 (Activation) & 아하 모먼트',
                easy: '신규 유저가 "아, 이 서비스 진짜 쓸모 있네!"라고 핵심 가치를 처음 체험하는 결정적 행동입니다.',
                analogy: 'Slack의 "팀 메시지 2,000건 도달", Facebook의 "가입 10일 내 친구 7명 추가"가 대표 사례입니다.',
                examTip: '단순 가입 완료가 아니라 장기 리텐션과 상관이 가장 높은 초기 행동 이벤트를 데이터로 찾아 정의합니다.'
              },
              {
                term: 'CAC (Customer Acquisition Cost)',
                easy: '신규 고객 1명을 데려오는 데 든 총 마케팅·영업 비용(= 마케팅비 ÷ 신규 획득 고객 수)입니다.',
                analogy: '전단지 10만 원어치를 뿌려 손님 20명이 왔다면 손님 1명당 획득 비용(CAC)은 5,000원입니다.',
                examTip: '유료 채널(Paid CAC)과 자연 유입 포함 전체(Blended CAC)를 구분해 분석해야 광고 효율을 정확히 봅니다.'
              }
            ],
            changes: [
              { type: 'add', text: '유입(CAC) · 활성화(Aha Moment) · 유지(Retention) · 수익(ARPU) · 추천(K-Factor) 매핑' },
              { type: 'mod', text: '무작정 광고 집행 → 리텐션·활성화 구멍 먼저 막고 획득 확장' }
            ],
            paper: '<b>참고 문헌:</b> Dave McClure (2007), <i>Startup Metrics for Pirates (AARRR)</i> / Sean Ellis (2017), <i>Hacking Growth</i>',
            hud: [
              { label: '5단계 여정', value: 'A → A → R → R → R', level: 'good' },
              { label: '최우선 점검', value: 'Retention & Activation', level: 'good' },
              { label: '주의 함정', value: '리텐션 전 과다 광고', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'a1', x: 20, y: 120, w: 136, h: 175, tone: 'blue', title: '1. 획득 (Acq)', sub: '유입·설치', badge: 'CAC', badgeTone: 'blue', lines: ['• 채널별 유입', '• CTR · CPI', '• 10,000명'] },
                { id: 'a2', x: 176, y: 120, w: 136, h: 175, tone: 'violet', title: '2. 활성화 (Act)', sub: '핵심 가치 체험', badge: 'AHA', badgeTone: 'violet', lines: ['• 온보딩 완료', '• 첫 핵심 행동', '• 3,500명 (35%)'] },
                { id: 'r1', x: 332, y: 120, w: 136, h: 175, tone: 'green', pulse: true, title: '3. 유지 (Ret)', sub: '재방문 습관화', badge: 'CORE', badgeTone: 'green', lines: ['• D7/D30 잔존', '• DAU/MAU', '• 1,200명 (34%)'] },
                { id: 'r2', x: 488, y: 120, w: 136, h: 175, tone: 'amber', title: '4. 수익 (Rev)', sub: '결제·구독 전환', badge: 'LTV', badgeTone: 'amber', lines: ['• 결제 전환율', '• ARPU·ARPPU', '• 420명 (35%)'] },
                { id: 'r3', x: 644, y: 120, w: 146, h: 175, tone: 'green', title: '5. 추천 (Ref)', sub: '초대·바이럴', badge: 'K-FACTOR', badgeTone: 'green', lines: ['• 초대 링크 공유', '• NPS 점수', '• 신규 유입 환류'] }
              ],
              wires: [
                { id: 'w1', d: 'M 156 208 L 176 208', style: 'normal' },
                { id: 'w2', d: 'M 312 208 L 332 208', style: 'normal' },
                { id: 'w3', d: 'M 468 208 L 488 208', style: 'ok' },
                { id: 'w4', d: 'M 624 208 L 644 208', style: 'ok' },
                { id: 'w5', d: 'M 717 120 L 717 55 L 88 55 L 88 120', style: 'ok', label: '바이럴 성장 루프 (CAC 절감)', labelX: 400, labelY: 44 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w5', kind: 'ok', count: 3, speed: 0.35 }
              ]
            }
          },
          {
            short: '비즈니스별 지표 변형 & RARRA',
            badge: '실무 응용',
            badgeTone: 'green',
            title: '선형 퍼널을 넘어, 리텐션이 유입을 낳는 그로스 루프(Growth Loop)로 진화합니다',
            body: '<p>현대 그로스 분석에서는 AARRR을 직선 깔때기로만 보지 않고 <b>RARRA(Retention → Activation → Referral → Revenue → Acquisition)</b> 순서로 리텐션을 맨 앞에 둡니다. 또한 수익이나 콘텐츠가 다시 신규 유입을 부르는 순환 구조인 <span class="term">그로스 루프(Growth Loop)</span>를 설계합니다.</p><p>예를 들어 유저가 작성한 상품 리뷰가 검색엔진(SEO)에 노출되어 신규 방문자를 데려오고, 그 방문자가 다시 구매·리뷰를 남기면 유료 광고비 없이 복리 성장이 일어납니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'ARPU vs ARPPU 구분',
              text: 'ARPU는 "전체 활성 유저 1인당 평균 매출", ARPPU는 "실제 결제한 유료 유저 1인당 평균 매출"입니다. 게임·프리미엄 SaaS에서는 두 지표를 분리해야 [결제 비율 증가]와 [결제자 객단가 상승]을 구분해 처방할 수 있습니다.'
            },
            glossary: [
              {
                term: '그로스 루프 (Growth Loop)',
                easy: '한 코호트의 출력(리뷰·초대·매출 재투자)이 다음 코호트의 입력(신규 유입)으로 자동 순환하는 복리 성장 구조입니다.',
                analogy: '매번 손으로 물을 퍼 나르는 양동이(퍼널)가 아니라, 빗물이 다시 저수지로 모여 펌프를 돌리는 수차와 같습니다.',
                examTip: '콘텐츠 루프(SEO), 바이럴 루프(초대 보상), 유료 재투자 루프(매출→광고) 3가지 유형으로 분석합니다.'
              },
              {
                term: '바이럴 계수 (K-Factor)',
                easy: '기존 고객 1명이 평균적으로 몇 명의 신규 고객을 데려오는지 나타내는 지표(= 1인당 초대 수 × 초대 수락률)입니다.',
                analogy: '감염병의 기초감염재생산수(R0)처럼 K > 1이면 광고 없이도 사용자가 기하급수적으로 불어납니다.',
                examTip: '실무에서는 K가 0.3~0.5만 되어도 유료 광고로 데려온 고객의 실질 CAC를 30~50% 낮추는 막대한 증폭 효과가 있습니다.'
              },
              {
                term: 'ARPU / ARPPU',
                easy: 'ARPU는 전체 유저 평균 매출, ARPPU는 유료 결제 유저만의 평균 매출입니다.',
                analogy: '마트 방문객 전체 기준 1인당 매출(ARPU)과 실제 계산대를 통과한 손님 기준 1인당 매출(ARPPU)의 차이입니다.',
                examTip: '항등식: ARPU = 결제 전환율(Paying Rate) × ARPPU 로 MECE 분해됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'RARRA 우선순위로 리텐션(PMF) 먼저 확보 후 획득 투자' },
              { type: 'add', text: '콘텐츠/초대/재투자 기반 그로스 루프 지표 계측' }
            ],
            paper: '<b>참고 문헌:</b> Brian Balfour / Reforge (2018), <i>Growth Loops are the New Funnels</i>',
            hud: [
              { label: '우선순위', value: 'RARRA (리텐션 최우선)', level: 'good' },
              { label: '수익 항등식', value: 'ARPU = 전환율 × ARPPU', level: 'good' },
              { label: '복리 엔진', value: '그로스 루프 (K-Factor)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'new', x: 24, y: 125, w: 195, h: 165, tone: 'blue', title: '신규 유저 유입', sub: '검색(SEO) · 초대 링크', badge: 'INPUT', badgeTone: 'blue', lines: ['• 유료 광고 의존도 감소', '• 낮은 Blended CAC', '• 높은 초기 의도(Intent)'] },
                { id: 'aha', x: 295, y: 45, w: 225, h: 135, tone: 'green', pulse: true, title: '핵심 가치 & 리텐션', sub: '습관적 재방문 + 결제', badge: 'RETENTION', badgeTone: 'green', lines: ['• ARPPU × 결제율 = ARPU', '• 코호트 잔존율 평탄화'] },
                { id: 'out', x: 585, y: 125, w: 205, h: 165, tone: 'violet', title: '루프 출력물 생성', sub: '리뷰 · 공유 링크 · 수익', badge: 'OUTPUT', badgeTone: 'violet', lines: ['• 유저 생성 콘텐츠(UGC)', '• 추천 보상 초대장 발송', '• 마진 → 광고 재투자'] },
                { id: 'amp', x: 295, y: 245, w: 225, h: 135, tone: 'amber', title: '증폭기 (K-Factor)', sub: '1인당 초대 × 수락률', badge: 'COMPOUND', badgeTone: 'amber', lines: ['• K=0.4 → 유입 1.67배 증폭', '• 주기가 짧을수록 복리 가속'] }
              ],
              wires: [
                { id: 'g1', d: 'M 219 180 L 295 112', style: 'normal' },
                { id: 'g2', d: 'M 520 112 L 585 180', style: 'ok' },
                { id: 'g3', d: 'M 585 245 L 520 312', style: 'ok' },
                { id: 'g4', d: 'M 295 312 L 219 245', style: 'ok', label: '자동 재유입', labelX: 256, labelY: 298 }
              ],
              packets: [
                { wire: 'g1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'g2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'g3', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'g4', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-1-2-funnel',
        unit: '1-2',
        title: '퍼널(Funnel) 전환율 분석과 병목 구간 찾기',
        subtitle: '홈 방문 → 상품 조회 → 장바구니 → 결제까지 어디서 유저가 가장 많이 이탈하는지 정밀 진단',
        tags: [
          { text: '퍼널 분석', tone: 'blue' },
          { text: '전환율 최적화', tone: 'mint' }
        ],
        goals: [
          '오픈 퍼널(Open)과 클로즈드 퍼널(Closed), 전환 윈도우(Conversion Window) 설계 차이 이해',
          '단계별 전환율(Step-to-Step)과 전체 누적 전환율(End-to-End)을 함께 읽는 법 습득',
          '이탈률 × 개선 난이도 × 매출 레버리지로 최우선 개선 병목 선정'
        ],
        legend: [
          { kind: 'data', label: '단계 통과 유저' },
          { kind: 'bad', label: '최대 이탈 병목' },
          { kind: 'ok', label: '개선 레버리지 효과' }
        ],
        steps: [
          {
            short: '오픈 vs 클로즈드 퍼널',
            badge: '퍼널 설계',
            badgeTone: 'blue',
            title: '순서를 강제할지, 시간 창을 얼마나 둘지에 따라 전환율이 완전히 달라집니다',
            body: '<p><span class="term">퍼널 분석(Funnel Analysis)</span>은 사용자가 최종 목표(예: 결제 완료)에 도달하기까지 거치는 연속 단계의 통과율을 측정합니다. 이때 분석가는 반드시 <b>① 클로즈드 퍼널(이전 단계를 반드시 거친 유저만 인정)</b>인지 <b>② 오픈 퍼널(중간 단계로 바로 진입해도 인정)</b>인지 명시해야 합니다.</p><p>또한 <span class="term">전환 윈도우(Conversion Window)</span>(예: 1단계 후 24시간 이내 결제 완료)를 설정하지 않으면 3개월 뒤 구매한 건까지 섞여 최근 UI 개편 효과가 흐려집니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '유니크 유저 기준 vs 세션 기준',
              text: '한 유저가 상품을 5번 보고 1번 결제했다면 세션 기준 전환율은 20%지만 유니크 유저 기준 전환율은 100%입니다. 보고서 상단에 집계 단위(User vs Session)를 반드시 표기하세요.'
            },
            glossary: [
              {
                term: '클로즈드 퍼널 (Closed Funnel)',
                easy: '반드시 1단계 → 2단계 → 3단계 순서대로 통과한 유저만 다음 단계 분자에 집계하는 엄격한 퍼널입니다.',
                analogy: '체력장 장애물 코스에서 1번 관문을 건너뛰고 2번부터 뛰면 기록을 인정하지 않는 규칙과 같습니다.',
                examTip: '회원가입 온보딩이나 결제 플로우처럼 고정된 화면 흐름을 진단할 때 표준으로 사용합니다.'
              },
              {
                term: '전환 윈도우 (Conversion Window)',
                easy: '1단계 행동 이후 몇 분·며칠 안에 최종 단계에 도달해야 전환 성공으로 인정할지 정하는 제한 시간입니다.',
                analogy: '배달 앱은 1시간 윈도우가 적절하지만, 자동차·B2B SaaS는 30~90일 윈도우를 써야 현실에 맞습니다.',
                examTip: '윈도우를 너무 짧게 잡으면 숙고형 고가 상품의 전환율이 과소평가되고, 너무 길면 실험 피드백이 느려집니다.'
              }
            ],
            changes: [
              { type: 'add', text: '집계 단위(User vs Session) · 순서 규칙(Closed/Open) · 전환 윈도우(24h) 명시' },
              { type: 'add', text: '각 단계 간 전환율(Step CVR)과 소요 시간(Time-to-Convert) 동시 측정' }
            ],
            paper: '<b>참고 문헌:</b> Mixpanel / Amplitude Product Analytics Guide — Funnel & Conversion Window Standards',
            hud: [
              { label: '방문→상세', value: '45.0% (정상)', level: 'good' },
              { label: '상세→장바구니', value: '18.0% (병목!)', level: 'bad' },
              { label: '장바구니→결제', value: '55.0% (양호)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'f1', x: 24, y: 40, w: 360, h: 345, tone: 'blue', title: '이커머스 4단계 클로즈드 퍼널 (24h)', sub: '유니크 유저 10,000명 기준', badge: 'FUNNEL BAR', badgeTone: 'blue', chart: { type: 'bars', items: [{ label: '1. 홈/랜딩', value: 100, color: '#3b82f6' }, { label: '2. 상품상세', value: 45, color: '#6366f1' }, { label: '3. 장바구니', value: 8.1, color: '#ef4444' }, { label: '4. 결제완료', value: 4.5, color: '#10b981' }] } },
                { id: 'diag', x: 425, y: 40, w: 365, h: 160, tone: 'red', pulse: 'bad', title: '핵심 이탈 병목 진단', sub: '2단계(상세) → 3단계(장바구니) 82% 이탈', badge: 'DROP-OFF', badgeTone: 'red', lines: ['• 4,500명 중 3,690명이 장바구니 미담기', '• 가설 1: 배송비·도착일 정보 부족', '• 가설 2: 모바일 옵션 선택 UI 복잡', '• 가설 3: 품절/사이즈 정보 늦은 노출'] },
                { id: 'meta', x: 425, y: 225, w: 365, h: 160, tone: 'green', title: '퍼널 정의 3대 체크포인트', sub: '오해 없는 정량 집계 규칙', badge: 'SPEC', badgeTone: 'green', lines: ['• 단위: Unique User (중복 조회 제거)', '• 순서: Closed (단계 순차 통과 강제)', '• 윈도우: 24시간 내 완료 (지연 혼입 방지)', '• 세그먼트: 신규 vs 재방문 분리 필수'] }
              ],
              wires: [
                { id: 'fw1', d: 'M 384 130 L 425 130', style: 'bad', label: '병목', labelX: 404, labelY: 118 },
                { id: 'fw2', d: 'M 384 300 L 425 300', style: 'ok' }
              ],
              packets: [
                { wire: 'fw1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'fw2', kind: 'data', count: 2, speed: 0.35 }
              ]
            }
          },
          {
            short: '최대 레버리지 병목 선정',
            badge: '실무 우선순위',
            badgeTone: 'green',
            title: '퍼널은 곱셈 구조: 어느 단계든 상대적으로 +20% 개선하면 최종 매출도 +20% 뜁니다',
            body: '<p>최종 매출은 <code>유입 × 1단계 전환 × 2단계 전환 × 3단계 전환 × 객단가</code>의 곱입니다. 수학적으로 <b>어느 단계에서든 전환율을 상대적(Relative)으로 +10% 개선하면 최종 결제 건수도 정확히 +10% 증가</b>합니다.</p><p>따라서 실무에서는 이탈 절대치가 크면서도 <b>개선 여지(Headroom)가 넓고 개발 공수(Effort)가 적은 단계</b>에 먼저 자원을 집중합니다. 예를 들어 이미 88%인 결제 버튼보다 18%에 머문 상품상세→장바구니 구간이 훨씬 큰 레버리지를 냅니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '하단 퍼널 주의점: "풍선 효과"',
              text: '상단(랜딩→상세)을 자극적인 배너로 무리하게 올리면 구매 의도 없는 유저가 대거 유입되어 다음 단계(상세→결제) 전환율이 반대로 떨어질 수 있습니다. 항상 최종 결제 전환율(End-to-End CVR)까지 함께 확인하세요.'
            },
            glossary: [
              {
                term: '상대적 변화(% ) vs 절대적 변화(%p)',
                easy: '전환율이 10%에서 12%가 되면 절대적으로는 +2%p 상승, 상대적으로는 +20% 상승입니다.',
                analogy: '할인율이 5%에서 10%가 되면 5%p 오른 것이지만, 할인 혜택은 2배(+100%) 커진 것과 같습니다.',
                examTip: '리포트에서 %와 %p를 혼용하면 임원진이 매출 임팩트를 10배 착각할 수 있으므로 엄격히 구분해야 합니다.'
              },
              {
                term: 'ICE 스코어링 (Impact · Confidence · Ease)',
                easy: '여러 퍼널 개선 아이디어 중 영향력·확신도·구현 용이성을 점수로 매겨 실행 순서를 정하는 프레임워크입니다.',
                analogy: '시험 전날 배점이 높고(Impact), 나올 확률이 크며(Confidence), 외우기 쉬운(Ease) 단원부터 공부하는 것과 같습니다.',
                examTip: '분석가는 문제점 나열에서 멈추지 않고 예상 매출 임팩트(Impact)를 시뮬레이션해 ICE 우선순위를 제안해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '단계별 +10% 상대 개선 시 예상 추가 매출(ROI) 정량 시뮬레이션' },
              { type: 'add', text: '상단 유입 확대 시 하단 전환율 희석(풍선 효과) 교차 점검' }
            ],
            paper: '<b>참고 문헌:</b> Sean Ellis & Morgan Brown (2017), <i>Hacking Growth</i>, Ch. 4–5 (Funnel Leverage & ICE)',
            hud: [
              { label: '퍼널 수학', value: '단계 +20% → 매출 +20%', level: 'good' },
              { label: '최우선 타깃', value: '낮은 전환율 · 저비용 구간', level: 'good' },
              { label: '리스크', value: '상단 억지 유입 풍선효과', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 50, w: 215, h: 145, tone: 'neutral', title: '후보 A: 광고 유입 +10%', sub: '유료 광고비 즉시 추가 발생', badge: 'HIGH COST', badgeTone: 'amber', lines: ['• 방문 10,000 → 11,000명', '• 매월 광고비 반복 지출', '• 일회성 매출 +10%'] },
                { id: 's2', x: 24, y: 230, w: 215, h: 145, tone: 'green', pulse: true, title: '후보 B: 상세→장바구니 개선', sub: '18% → 21.6% (+3.6%p, 상대 +20%)', badge: 'BEST ROI', badgeTone: 'green', lines: ['• 배송일·옵션 UI 1회 개선', '• 추가 광고비 0원 (영구 효과)', '• 최종 결제 건수 +20% 급증'] },
                { id: 'sim', x: 310, y: 120, w: 205, h: 175, tone: 'blue', title: '매출 임팩트 시뮬레이터', sub: 'End-to-End CVR 재계산', badge: 'SIMULATE', badgeTone: 'blue', lines: ['• 기존: 4.46% (446건/주)', '• 후보B: 5.35% (535건/주)', '• 순증: +89건 × 객단가 5만원', '• 월 추가 매출: +1,780만 원'] },
                { id: 'check', x: 585, y: 120, w: 205, h: 175, tone: 'violet', title: '풍선효과 검증', sub: '하위 단계 희석 여부 확인', badge: 'GUARDRAIL', badgeTone: 'violet', lines: ['• 장바구니→결제 55% 유지?', '• 반품/취소율 변화 없음?', '• 통과 시 A/B 테스트 착수'] }
              ],
              wires: [
                { id: 'r1', d: 'M 239 122 L 310 180', style: 'muted' },
                { id: 'r2', d: 'M 239 302 L 310 240', style: 'ok', label: '우선 채택', labelX: 274, labelY: 288 },
                { id: 'r3', d: 'M 515 208 L 585 208', style: 'ok', label: '교차 검증', labelX: 550, labelY: 194 }
              ],
              packets: [
                { wire: 'r2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'r3', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-1-3-cohort-retention',
        unit: '1-3',
        title: '코호트(Cohort) 리텐션 & N-Day / Unbounded 리텐션',
        subtitle: '전체 평균에 가려진 진짜 이탈 패턴을 가입 시기별로 해부하고 PMF 도달 여부를 판정하는 법',
        tags: [
          { text: '코호트 분석', tone: 'mint' },
          { text: '리텐션', tone: 'blue' }
        ],
        goals: [
          '동일 시점·동일 경험 집단으로 묶는 코호트(Cohort) 삼각 히트맵 판독법 습득',
          'N-Day(Classic) · Bracket · Unbounded(Rolling) 3대 리텐션 계산 공식과 서비스별 선택 기준 이해',
          '리텐션 커브의 평탄화(Flattening) 여부로 Product-Market Fit(PMF) 판정'
        ],
        legend: [
          { kind: 'data', label: '코호트 추적' },
          { kind: 'ok', label: '커브 평탄화 (PMF)' },
          { kind: 'bad', label: '0% 수렴 (이탈 붕괴)' }
        ],
        steps: [
          {
            short: '코호트 삼각 행렬의 힘',
            badge: '이탈 해부',
            badgeTone: 'blue',
            title: '신규 유저가 계속 들어오면, 기존 유저가 다 떠나고 있어도 DAU는 멀쩡해 보입니다',
            body: '<p>매달 신규 유저를 1만 명씩 광고로 데려오면, 지난달 유저 90%가 떠나더라도 전체 DAU는 유지되는 착시가 생깁니다. 이를 깨뜨리는 도구가 같은 기간(예: 1월 가입자 vs 2월 가입자)이나 같은 행동 조건으로 사용자를 묶어 추적하는 <span class="term">코호트 분석(Cohort Analysis)</span>입니다.</p><p>코호트 표는 <b>가로(시간 경과에 따른 이탈 속도)</b>, <b>세로(최근 가입자일수록 제품이 개선되었는지)</b>, <b>대각선(특정 날짜의 장애·이벤트 영향)</b> 3방향으로 읽습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '코호트 표 3방향 독해 공식',
              text: '① 가로: Day 1→Day 7 급락 구간이 온보딩 문제입니다. ② 세로: 3월 코호트가 1월보다 높다면 최근 개편이 성공한 것입니다. ③ 대각선: 같은 달력 날짜에 모든 코호트가 동시 하락했다면 서버 장애나 공휴일입니다.'
            },
            glossary: [
              {
                term: '코호트 (Cohort)',
                easy: '같은 주에 가입했거나 같은 캠페인으로 유입되는 등 공통 속성을 공유하는 사용자 그룹입니다.',
                analogy: '학교 전체 평균 성적이 아니라 "2024학번"과 "2025학번"을 나누어 1학년→4학년 성적 변화를 따로 추적하는 것과 같습니다.',
                examTip: '시간 기반 코호트(가입 주차) 외에도 행동 기반 코호트(첫날 푸시 허용 vs 거부)를 비교하면 인사이트가 훨씬 날카로워집니다.'
              },
              {
                term: 'PMF (Product-Market Fit)',
                easy: '제품이 시장의 진짜 문제를 해결해 일정 비율의 사용자가 계속 남아서 반복 사용하는 상태입니다.',
                analogy: '신규 손님을 억지로 끌고 오지 않아도 단골층이 두껍게 쌓여 장사가 유지되는 단계입니다.',
                examTip: '리텐션 곡선이 0%로 떨어지지 않고 일정 높이(예: 20~30%)에서 수평선으로 평탄화되면 PMF 도달 신호로 봅니다.'
              }
            ],
            changes: [
              { type: 'del', text: '신규+기존이 뒤섞인 전체 DAU만 보고 서비스 건전성 오판' },
              { type: 'add', text: '가입 주차별 코호트 삼각 행렬로 가로·세로·대각선 3축 진단' }
            ],
            paper: '<b>참고 문헌:</b> Alistair Croll & Benjamin Yoskovitz (2013), <i>Lean Analytics</i>, Ch. 5 / Amplitude Retention Playbook',
            hud: [
              { label: '가로 읽기', value: '유저 생애 이탈 곡선', level: 'good' },
              { label: '세로 읽기', value: '제품 개선 효과 비교', level: 'good' },
              { label: '대각선 읽기', value: '특정 날짜 외부 충격', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 40, w: 385, h: 345, tone: 'blue', title: '코호트 리텐션 커브 비교 (PMF 진단)', sub: '개선 전(빨강) vs 온보딩 개편 후(초록)', badge: 'RETENTION CURVE', badgeTone: 'blue', chart: { type: 'equity', series: [{ label: '개편 후 코호트 (28% 평탄화 · PMF)', color: '#10b981', points: [100, 56, 42, 35, 31, 29, 28, 28] }, { label: '개편 전 코호트 (0% 수렴 · 이탈)', color: '#ef4444', dashed: true, points: [100, 40, 25, 16, 10, 6, 3, 1] }] } },
                { id: 'h1', x: 445, y: 40, w: 345, h: 105, tone: 'green', title: '가로축: 생애 이탈 속도 (D0→D30)', sub: '초반 7일 낙폭을 줄이는 것이 핵심', badge: 'LIFECYCLE', badgeTone: 'green', lines: ['• D1~D7 급락 = 온보딩·첫 경험 실패', '• D30 이후 수평선 = 핵심 단골(PMF) 형성'] },
                { id: 'h2', x: 445, y: 162, w: 345, h: 105, tone: 'violet', title: '세로축: 코호트 간 세대 비교', sub: '1월 가입자 vs 3월 가입자 D7 비교', badge: 'IMPROVEMENT', badgeTone: 'violet', lines: ['• 신규 코호트가 위로 이동 → 개편 성공', '• 내려가면 광고 채널 품질 저하 의심'] },
                { id: 'h3', x: 445, y: 284, w: 345, h: 101, tone: 'amber', title: '대각선축: 특정 달력 날짜 이벤트', sub: '전 코호트가 같은 날 동시 변동', badge: 'PERIOD EFFECT', badgeTone: 'amber', lines: ['• 장애·명절·대규모 프로모션 영향 분리'] }
              ],
              wires: [
                { id: 'c1', d: 'M 409 92 L 445 92', style: 'ok' },
                { id: 'c2', d: 'M 409 214 L 445 214', style: 'normal' },
                { id: 'c3', d: 'M 409 334 L 445 334', style: 'warn' }
              ],
              packets: [
                { wire: 'c1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'c2', kind: 'data', count: 2, speed: 0.35 }
              ]
            }
          },
          {
            short: 'N-Day · Bracket · Unbounded',
            badge: '측정 공식 3종',
            badgeTone: 'violet',
            title: '여행 앱에 매일 접속(N-Day)을 들이대면 정상 서비스도 망한 것처럼 보입니다',
            body: '<p>리텐션은 서비스의 <b>자연 사용 주기(Usage Interval)</b>에 맞춰 3가지 방식 중 선택해야 합니다. ① <span class="term">N-Day(Classic) 리텐션</span>은 정확히 N일째 당일에 돌아온 비율로, 메신저·게임·SNS처럼 매일 쓰는 앱에 적합합니다.</p><p>② <span class="term">Bracket(Range) 리텐션</span>은 주·월 단위 구간(예: 2주차, 3주차) 내 1회 이상 방문을 인정해 커머스·배달에 쓰며, ③ <span class="term">Unbounded(Rolling) 리텐션</span>은 N일째 <b>또는 그 이후 언제든</b> 돌아온 유저를 모두 포함해 부동산·항공권처럼 사용 주기가 긴 서비스에 사용합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Unbounded 리텐션의 함정',
              text: 'Unbounded 리텐션은 미래에 유저가 돌아오면 과거 날짜의 수치가 계속 사후 수정(상승)됩니다. 실시간 주간 비교 시에는 날짜 경과 조건을 맞추지 않으면 오래된 코호트가 유리하게 왜곡됩니다.'
            },
            glossary: [
              {
                term: 'N-Day (Classic) 리텐션',
                easy: '가입일(Day 0)로부터 정확히 N일째 되는 날 접속한 유저 비율만 집계하는 가장 엄격한 기준입니다.',
                analogy: '수업 개강일로부터 딱 7일째 되는 날 출석한 학생만 세는 것과 같습니다(6일째·8일째 출석은 미포함).',
                examTip: '노이즈가 크므로 일일 습관형 앱(메신저·뉴스·모바일 게임)에 적합합니다.'
              },
              {
                term: 'Bracket (구간) 리텐션',
                easy: '특정 하루가 아니라 설정한 기간 구간(예: 8~14일 사이 1회 이상) 안에 방문하면 잔존으로 인정합니다.',
                analogy: '헬스장에 정확히 화요일만 따지지 않고 "둘째 주에 한 번이라도 왔으면 유지"로 세는 것과 같습니다.',
                examTip: '배달·신선식품·SaaS 등 주간/월간 주기 서비스에서 가장 안정적이고 실무 활용도가 높습니다.'
              },
              {
                term: 'Unbounded (Rolling) 리텐션',
                easy: 'N일째 이후로 단 한 번이라도 다시 돌아온 유저를 모두 N일 시점의 잔존자로 인정하는 누적 방식입니다.',
                analogy: '결국 "완전히 떠나지 않은 비율(1 - 이탈률)"을 계산하는 것과 같습니다.',
                examTip: '항상 N-Day 리텐션보다 수치가 높게 나오며, 과거 숫자가 계속 변한다는 특성을 팀에 사전 공유해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '서비스 자연 사용 주기(일/주/분기) 먼저 측정 후 리텐션 방식 결정' },
              { type: 'mod', text: '일률적 N-Day 적용 → 습관형(N-Day) · 주기형(Bracket) · 저빈도(Unbounded) 분기' }
            ],
            paper: '<b>참고 문헌:</b> Amplitude (2019), <i>Mastering Retention: N-Day, Bracket, and Unbounded Frameworks</i>',
            hud: [
              { label: 'SNS · 게임', value: 'N-Day (매일 습관)', level: 'good' },
              { label: '커머스 · SaaS', value: 'Bracket (주/월 구간)', level: 'good' },
              { label: '여행 · 부동산', value: 'Unbounded (장기 이탈)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'nd', x: 24, y: 45, w: 235, h: 330, tone: 'blue', title: '1. N-Day (Classic)', sub: '정확히 D7 당일 방문만 인정', badge: 'DAILY APP', badgeTone: 'blue', lines: ['• D6 방문, D7 미방문 → 탈락', '• D7 당일 방문 → 잔존(O)', '• 장점: 즉각 확정, 계산 단순', '• 단점: 일별 노이즈 큼', '• 적합: 카톡, 게임, 쇼츠'] },
                { id: 'br', x: 292, y: 45, w: 235, h: 330, tone: 'green', pulse: true, title: '2. Bracket (구간)', sub: 'W1(1~7일), W2(8~14일) 내 방문', badge: 'WEEKLY / B2B', badgeTone: 'green', lines: ['• 구간 내 1회 이상 → 잔존(O)', '• 요일 변동 노이즈 제거', '• 자연 사용 주기에 맞춤 설계', '• 단점: 구간 길이 사전 정의 필요', '• 적합: 커머스, 배달, SaaS'] },
                { id: 'ub', x: 560, y: 45, w: 235, h: 330, tone: 'violet', title: '3. Unbounded (Rolling)', sub: 'D7 또는 그 이후 언제든 방문', badge: 'LOW FREQ', badgeTone: 'violet', lines: ['• D7 미방문 + D20 방문 → 잔존(O)', '• 실질적 1 - 누적 이탈률', '• 장점: 저빈도 서비스 포착', '• 주의: 과거 수치가 사후 변동', '• 적합: 항공, 숙박, 세무, 부동산'] }
              ],
              wires: [
                { id: 'u1', d: 'M 259 210 L 292 210', style: 'normal' },
                { id: 'u2', d: 'M 527 210 L 560 210', style: 'normal' }
              ],
              packets: [
                { wire: 'u1', kind: 'meta', count: 1, speed: 0.35 },
                { wire: 'u2', kind: 'meta', count: 1, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-1-4-rfm-ltv-cac',
        unit: '1-4',
        title: 'RFM 고객 세분화 & LTV/CAC 유닛 이코노믹스',
        subtitle: '모든 고객에게 똑같은 쿠폰을 뿌리지 않고, 고객 1명당 평생 마진과 획득 비용의 손익을 따지는 법',
        tags: [
          { text: 'RFM 세분화', tone: 'violet' },
          { text: 'LTV / CAC', tone: 'sand' }
        ],
        goals: [
          'Recency(최근성) · Frequency(빈도) · Monetary(금액) 점수로 고객군을 4~6개 실행 세그먼트로 분리',
          '매출이 아닌 공헌이익(Gross Margin) 기반 LTV 산출과 CAC 대비 비율(3:1) 해석',
          'CAC 회수 기간(Payback Period)이 현금흐름과 마케팅 확장 속도에 미치는 영향 이해'
        ],
        legend: [
          { kind: 'data', label: '고객 거래 이력' },
          { kind: 'ok', label: '건전 성장 (LTV/CAC ≥ 3)' },
          { kind: 'bad', label: '적자 성장 위험' }
        ],
        steps: [
          {
            short: 'RFM 고객 세분화',
            badge: 'CRM 핵심',
            badgeTone: 'violet',
            title: 'VIP에게 할인 쿠폰을 남발하면 마진만 깎이고, 이탈 직전 고객은 놓칩니다',
            body: '<p><span class="term">RFM 분석</span>은 복잡한 머신러닝 없이도 거래 데이터만으로 고객 가치를 즉각 분류하는 최강 실무 기법입니다. <b>R(Recency: 얼마나 최근에 샀는가)</b>, <b>F(Frequency: 얼마나 자주 샀는가)</b>, <b>M(Monetary: 얼마나 많이 썼는가)</b>를 각각 1~5분위로 점수화합니다.</p><p>R·F·M이 모두 높은 <b>Champions(최우수)</b>에게는 할인 대신 신상품 선공개·로열티 혜택을 주고, 과거 F·M은 높았지만 R이 떨어진 <b>At-Risk(이탈 위험 VIP)</b>에게 집중 리텐션 쿠폰을 쏘아야 CRM ROI가 극대화됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실무 RFM 팁: R과 F가 M보다 강력한 경우가 많다',
              text: '1년 전 한 번 50만 원 산 고객보다, 지난달까지 매주 3만 원씩 10번 산 고객이 다음 달 재구매 확률이 훨씬 높습니다. 업종에 따라 R·F에 더 높은 가중치를 부여하세요.'
            },
            glossary: [
              {
                term: 'RFM (Recency · Frequency · Monetary)',
                easy: '고객의 최근 구매일(R), 구매 횟수(F), 누적 구매 금액(M) 3축으로 등급을 나누는 세분화 기법입니다.',
                analogy: '단골 카페 사장이 "어제도 왔고(R), 주 4회 오며(F), 원두까지 사 가는(M)" 손님을 알아보고 맞춤 대우하는 것과 같습니다.',
                examTip: 'SQL의 `NTILE(5)` 윈도우 함수로 R, F, M을 각각 1~5점으로 나누면 10분 만에 CRM 타깃 테이블을 만들 수 있습니다.'
              },
              {
                term: '증분 효과 (Incremental Lift)',
                easy: '쿠폰이 없었어도 어차피 샀을 사람(Sure Thing)을 제외하고, 마케팅 덕분에 추가로 발생한 순수 구매 증가분입니다.',
                analogy: '비 오는 날 우산을 원래 살 손님에게 할인권을 주면 매출은 늘지 않고 마진만 깎입니다.',
                examTip: 'CRM 캠페인도 반드시 쿠폰을 안 보내는 5~10% 홀드아웃(Holdout) 대조군을 두어 순수 증분 매출을 검증해야 합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '전 고객 일괄 20% 할인 발송 → 어차피 살 VIP 마진 잠식' },
              { type: 'add', text: 'R·F·M 분위 점수로 VIP · 충성 · 이탈위험 · 휴면 4대 타깃 맞춤 액션' }
            ],
            paper: '<b>참고 문헌:</b> Peter Fader (2020), <i>Customer Centricity</i> (Wharton School Press) / Arthur Hughes RFM Framework',
            hud: [
              { label: '핵심 3축', value: '최근성(R)·빈도(F)·금액(M)', level: 'good' },
              { label: '최우선 타깃', value: '이탈위험 VIP (At-Risk)', level: 'warn' },
              { label: '마진 보호', value: 'VIP 과잉 할인 금지', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'log', x: 24, y: 120, w: 190, h: 175, tone: 'blue', title: '주문 이력 테이블', sub: 'SQL NTILE(5) 점수화', badge: 'RAW ORDERS', badgeTone: 'blue', lines: ['• R: 오늘 - 최근 주문일', '• F: 최근 1년 주문 건수', '• M: 최근 1년 순결제액', '• 각 1~5점 등급 부여'] },
                { id: 'c1', x: 290, y: 40, w: 225, h: 150, tone: 'green', pulse: true, title: 'Champions (R5 · F5 · M5)', sub: '상위 10% 핵심 충성 고객', badge: 'LOYALTY', badgeTone: 'green', lines: ['• 할인 쿠폰 불필요 (마진 방어)', '• VIP 전용 선출시 · 추천 리워드'] },
                { id: 'c2', x: 290, y: 225, w: 225, h: 150, tone: 'red', pulse: 'bad', title: 'At-Risk (R1~2 · F4~5 · M4~5)', sub: '과거 우량 고객의 이탈 조짐', badge: 'WIN-BACK', badgeTone: 'red', lines: ['• 방치 시 고가치 LTV 손실', '• 맞춤 복귀 쿠폰 · 원인 설문 집중'] },
                { id: 'c3', x: 580, y: 40, w: 210, h: 150, tone: 'violet', title: 'Potential (R4~5 · F1~2)', sub: '최근 첫 구매 신규 고객', badge: 'NURTURE', badgeTone: 'violet', lines: ['• 2회차 재구매(습관화) 유도', '• 연관 상품 추천 · 리뷰 포인트'] },
                { id: 'c4', x: 580, y: 225, w: 210, h: 150, tone: 'neutral', faded: true, title: 'Hibernating (R1 · F1 · M1)', sub: '장기 휴면·저가치 집단', badge: 'LOW COST', badgeTone: 'amber', lines: ['• 유료 리타게팅 예산 절감', '• 저비용 이메일·대형 시즌만 접촉'] }
              ],
              wires: [
                { id: 'rf1', d: 'M 214 165 L 290 115', style: 'ok' },
                { id: 'rf2', d: 'M 214 245 L 290 300', style: 'bad' },
                { id: 'rf3', d: 'M 515 115 L 580 115', style: 'normal' },
                { id: 'rf4', d: 'M 515 300 L 580 300', style: 'muted' }
              ],
              packets: [
                { wire: 'rf1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'rf2', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'rf3', kind: 'data', count: 1, speed: 0.35 }
              ]
            }
          },
          {
            short: 'LTV/CAC 유닛 이코노믹스',
            badge: '재무 건전성',
            badgeTone: 'green',
            title: '고객 1명이 평생 벌어다 줄 "순이익(LTV)"이 데려온 비용(CAC)의 3배는 되어야 합니다',
            body: '<p><span class="term">유닛 이코노믹스(Unit Economics)</span>는 회사를 "고객 1명 단위"로 축소해 돈을 버는 구조인지 검증하는 계산입니다. 초보자가 가장 많이 하는 실수는 <b>매출(ARPU)을 그대로 LTV에 넣는 것</b>입니다. 반드시 원가·결제수수료·서버비를 뺀 <b>매출총이익률(Gross Margin)</b>을 곱해야 합니다.</p><p>기본 공식은 <code>LTV = (월 ARPU × 매출총이익률) ÷ 월 이탈률(Churn Rate)</code>입니다. 업계 표준 건전성 기준은 <b>LTV / CAC ≥ 3.0</b>이며, 현금흐름이 막히지 않으려면 <b>CAC 회수 기간(Payback Period)이 12개월 이내</b>여야 합니다. 실험실 2번에서 직접 시뮬레이션해 보세요.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'LTV/CAC가 1 미만이면 성장할수록 빨리 망합니다',
              text: '고객 1명을 5만 원 주고 데려왔는데 평생 남기는 마진이 3만 원이라면, 매출이 10배 커질 때 적자도 10배 커집니다. 또한 LTV/CAC가 8배 이상 지나치게 높다면 마케팅 투자를 너무 아껴 경쟁사에게 시장을 내주고 있다는 신호일 수도 있습니다.'
            },
            glossary: [
              {
                term: 'LTV (Lifetime Value, 고객 생애 가치)',
                easy: '고객 1명이 서비스에 가입해 완전히 이탈할 때까지 회사에 남겨주는 누적 순이익(매출총이익 기준)입니다.',
                analogy: '월 2만 원(마진 50%=1만 원) 내는 구독자가 평균 20개월 유지된다면 LTV는 20만 원입니다.',
                examTip: '월 이탈률(Churn)이 5%에서 2.5%로 절반 줄면 기대 수명(1/Churn)이 20개월에서 40개월로 2배 뛰어 LTV가 2배 됩니다.'
              },
              {
                term: 'CAC 회수 기간 (Payback Period)',
                easy: '고객 1명을 데려오는 데 쓴 마케팅 비용(CAC)을 매월 발생하는 고객 순이익으로 회수하는 데 걸리는 개월 수입니다.',
                analogy: '공식: CAC ÷ (월 ARPU × 매출총이익률). 회수 기간이 6개월이면 7개월째부터 순이익이 쌓입니다.',
                examTip: 'LTV/CAC 비율이 4:1로 좋아도 Payback Period가 30개월이면 초기 현금이 바닥나 흑자 도산할 수 있습니다.'
              },
              {
                term: '매출총이익률 (Gross Margin)',
                easy: '매출에서 상품 원가·배송비·결제 수수료·클라우드 변동비를 뺀 실제 마진 비율입니다.',
                analogy: 'SaaS는 보통 70~85%로 높고, 직매입 이커머스는 20~35% 수준입니다.',
                examTip: 'LTV 계산에 Gross Margin을 빠뜨리면 커머스 기업의 수익성을 3~4배 과대평가하는 치명적 오류가 납니다.'
              }
            ],
            changes: [
              { type: 'add', text: '매출이 아닌 공헌이익(ARPU × Gross Margin) 기반 LTV 산출' },
              { type: 'add', text: 'LTV/CAC ≥ 3.0 & CAC Payback ≤ 12개월 이중 건전성 게이트 적용' }
            ],
            paper: '<b>참고 문헌:</b> David Skok (Matrix Partners), <i>SaaS Metrics 2.0 — A Guide to Measuring and Improving What Matters</i>',
            hud: [
              { label: 'LTV 공식', value: '(ARPU×마진) ÷ 이탈률', level: 'good' },
              { label: '건전 비율', value: 'LTV / CAC ≥ 3.0', level: 'good' },
              { label: '현금흐름 기준', value: 'Payback ≤ 12개월', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'in', x: 24, y: 45, w: 210, h: 150, tone: 'blue', title: '월간 고객 마진', sub: 'ARPU × Gross Margin', badge: 'MARGIN', badgeTone: 'blue', lines: ['• 월 ARPU: 40,000원', '• 마진율: 70%', '• 월 공헌이익: 28,000원'] },
                { id: 'ch', x: 24, y: 225, w: 210, h: 150, tone: 'amber', title: '기대 유지 수명', sub: '1 ÷ 월 이탈률(Churn)', badge: 'LIFESPAN', badgeTone: 'amber', lines: ['• 월 이탈률: 5.0%', '• 평균 유지: 20개월', '• 이탈 1%p↓ → 수명 급증'] },
                { id: 'ltv', x: 300, y: 115, w: 215, h: 185, tone: 'green', pulse: true, title: 'LTV = 560,000원', sub: '28,000원 × 20개월', badge: 'UNIT VALUE', badgeTone: 'green', lines: ['• 획득 비용(CAC): 140,000원', '• LTV / CAC = 4.0배 (우수)', '• 회수 기간 = 5.0개월', '  (140,000 ÷ 28,000)'] },
                { id: 'judge', x: 580, y: 115, w: 210, h: 185, tone: 'violet', title: '투자 의사결정 판정', sub: '비율 구간별 전략 분기', badge: 'DECISION', badgeTone: 'violet', lines: ['• < 1.0 : 즉시 광고 중단', '• 1~3배 : 리텐션/마진 개선', '• 3~5배 : 건강한 스케일업', '• > 6배 : 마케팅 공격 확장'] }
              ],
              wires: [
                { id: 'u1', d: 'M 234 120 L 300 180', style: 'normal', label: '×', labelX: 267, labelY: 138 },
                { id: 'u2', d: 'M 234 300 L 300 240', style: 'normal' },
                { id: 'u3', d: 'M 515 208 L 580 208', style: 'ok', label: '건전성 판정', labelX: 547, labelY: 194 }
              ],
              packets: [
                { wire: 'u1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'u2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'u3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
