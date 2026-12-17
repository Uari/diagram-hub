import type { CourseModule } from '@diagram-hub/shared';

export const daStage6_7: CourseModule[] = [
  {
    id: 'da-m6',
    code: 'Stage 6',
    title: '[심화] 인과추론 (Causal Inference · Pearl 기반)',
    color: '#d97706',
    lessons: [
      {
        id: 'da-6-1-confounder-dag',
        unit: '6-1',
        title: '상관관계 ≠ 인과관계 & 교란변수(Confounder) · DAG',
        subtitle: 'A/B 테스트를 못 돌릴 때 관측 데이터에서 가짜 인과를 걸러내는 주디아 펄(Judea Pearl)의 인과 그래프',
        tags: [
          { text: '인과추론 심화', tone: 'sand' },
          { text: 'DAG · 교란변수', tone: 'violet' }
        ],
        goals: [
          '교란변수(Confounder)가 만들어내는 허위 상관(Spurious Correlation)과 반사실(Counterfactual) 개념 이해',
          '인과 그래프(DAG)의 3대 기본 구조(Fork 교란 · Chain 매개 · Collider 충돌) 구분',
          '변수를 무작정 다 통제하면 오히려 편향이 폭발하는 충돌변수(Collider Bias) 경계'
        ],
        legend: [
          { kind: 'bad', label: '교란 뒷문 경로 (Backdoor)' },
          { kind: 'ok', label: '순수 인과 경로 (X → Y)' },
          { kind: 'warn', label: '충돌 통제 금지 (Collider)' }
        ],
        steps: [
          {
            short: '허위 상관과 교란변수(Confounder)',
            badge: '인과 입문',
            badgeTone: 'amber',
            title: '"쿠폰을 받은 유저가 매출이 3배 높다" — 쿠폰 덕분일까요, 원래 잘 사는 충성고객에게 쿠폰이 간 걸까요?',
            body: '<p>관측 데이터에서 <b>X와 Y가 같이 움직인다(상관관계)</b>는 사실만으로는 <b>X가 Y를 일으켰다(인과관계)</b>고 말할 수 없습니다. 아이스크림 판매량과 해수욕장 익사 사고가 강한 양의 상관을 띠는 이유는 제3의 <span class="term">교란변수(Confounder)</span>인 <b>"여름 기온"</b>이 둘 다를 끌어올리기 때문입니다.</p><p>비즈니스에서도 "멤버십 가입자가 비가입자보다 4배 더 많이 산다"는 데이터는 <b>원래 쇼핑을 자주 하는 헤비 유저(교란변수)</b>가 스스로 멤버십에 가입하는 <b>자기선택 편향(Self-Selection Bias)</b>이 섞여 있으므로, 단순히 평균 차이를 빼면 멤버십 효과가 크게 과장됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '인과추론의 근본 질문: 반사실(Counterfactual)',
              text: '"만약 쿠폰을 받은 바로 그 고객이 쿠폰을 받지 않았더라면 얼마를 썼을까?" 한 사람에게 동시에 두 세상을 관측할 수 없으므로(인과추론의 근본 문제), 우리는 통계·준실험으로 가장 닮은 평행우주(대조군)를 구성합니다.'
            },
            glossary: [
              {
                term: '교란변수 (Confounder)',
                easy: '원인(처치 X)과 결과(Y) 양쪽에 동시에 화살표를 쏘아, X와 Y 사이에 가짜 상관관계를 만드는 숨은 공통 원인입니다.',
                analogy: '신발 사이즈가 클수록 독해력이 높다는 상관은 "나이(성장)"라는 교란변수가 둘 다를 키우기 때문에 생깁니다.',
                examTip: '회귀분석이나 매칭으로 교란변수를 통제(뒷문 차단)해야 X가 Y에 미치는 순수 인과효과(ATE)를 분리할 수 있습니다.'
              },
              {
                term: '반사실 (Counterfactual)',
                easy: '실제로 일어난 사실과 반대로 "만약 처치를 받지 않았더라면(또는 받았더라면)" 관측되었을 가상의 잠재 결과(Potential Outcome)입니다.',
                analogy: '우산을 쓰고 나가 안 젖었을 때, "우산을 안 쓰고 나갔더라면 젖었을 상태"가 반사실입니다.',
                examTip: '루빈의 잠재결과 프레임워크(Rubin Causal Model)에서 개인 처치효과 = Y(1) - Y(0)으로 정의합니다.'
              },
              {
                term: '자기선택 편향 (Self-Selection Bias)',
                easy: '유저가 무작위로 배정된 것이 아니라 스스로 원해서 처치(멤버십·쿠폰·알림)를 선택할 때 발생하는 심각한 교란 편향입니다.',
                analogy: '자발적으로 보충수업을 신청한 학생의 성적이 오른 것은 수업 효과 + 원래 공부 의지가 강한 성향이 뒤섞인 결과입니다.',
                examTip: '관측 데이터로 기능 효과를 평가할 때 가장 먼저 의심해야 할 1순위 편향입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '멤버십 가입자 vs 미가입자 단순 평균 차이를 "멤버십 효과"로 보고' },
              { type: 'add', text: '공통 원인(과거 구매력·충성도) 교란 경로 식별 및 반사실 대조군 설계' }
            ],
            paper: '<b>참고 문헌:</b> Judea Pearl & Dana Mackenzie (2018), <i>The Book of Why</i>, Ch. 1 (Ladder of Causation)',
            hud: [
              { label: '단순 상관', value: '처치효과 + 선택편향 혼재', level: 'bad' },
              { label: '핵심 원인', value: '교란변수(Confounder)', level: 'warn' },
              { label: '분석 목표', value: '순수 인과효과(ATE) 분리', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'z', x: 295, y: 38, w: 225, h: 120, tone: 'red', pulse: 'bad', title: '교란변수 (Z): 원래 충성도', sub: '과거 6개월 구매 빈도 · 소득', badge: 'CONFOUNDER', badgeTone: 'red', lines: ['• X와 Y 양쪽에 동시 영향', '• 뒷문 경로(X ← Z → Y) 형성'] },
                { id: 'x', x: 35, y: 235, w: 235, h: 145, tone: 'blue', title: '처치 (X): 유료 멤버십 가입', sub: '자발적 선택 (Self-Selection)', badge: 'TREATMENT', badgeTone: 'blue', lines: ['• 원래 충성 유저가 주로 가입', '• 단순 비교 시 효과 4배 과장'] },
                { id: 'y', x: 545, y: 235, w: 240, h: 145, tone: 'green', title: '결과 (Y): 다음 달 결제액', sub: '관측된 매출 = 진짜 효과 + 편향', badge: 'OUTCOME', badgeTone: 'green', lines: ['• 순수 멤버십 효과: +15%', '• 충성도 교란 착시: +285%'] },
                { id: 'note', x: 315, y: 250, w: 185, h: 115, tone: 'amber', title: '진짜 인과 (X → Y)?', sub: 'Z를 통제해 뒷문 차단!', badge: 'BACKDOOR', badgeTone: 'amber', lines: ['• Z 고정(층화/매칭/회귀)', '• 뒷문 차단 시 순수 효과 추출'] }
              ],
              wires: [
                { id: 'c1', d: 'M 350 158 L 190 235', style: 'bad', label: 'Z → X (가입 유발)', labelX: 235, labelY: 188 },
                { id: 'c2', d: 'M 465 158 L 620 235', style: 'bad', label: 'Z → Y (매출 유발)', labelX: 575, labelY: 188 },
                { id: 'c3', d: 'M 270 307 L 315 307', style: 'ok' },
                { id: 'c4', d: 'M 500 307 L 545 307', style: 'ok' }
              ],
              packets: [
                { wire: 'c1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'c2', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'c3', kind: 'ok', count: 1, speed: 0.4 },
                { wire: 'c4', kind: 'ok', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: 'DAG 3대 구조: Fork · Chain · Collider',
            badge: 'Pearl 인과 그래프',
            badgeTone: 'violet',
            title: '회귀모델에 "있는 변수를 다 때려 넣는 습관"은 충돌변수(Collider)를 건드려 결과를 망칩니다',
            body: '<p>주디아 펄(Judea Pearl)의 <span class="term">DAG(방향성 비순환 그래프)</span>는 인과 가정을 화살표로 그려 <b>"어떤 변수는 반드시 통제하고, 어떤 변수는 절대 통제하면 안 되는지"</b> 3가지 규칙으로 알려줍니다.</p><p>① <b>Fork(교란: X ← Z → Y)</b>: Z를 <b>반드시 통제</b>해 뒷문 경로를 닫아야 합니다. ② <b>Chain(매개: X → M → Y)</b>: X의 총효과를 보려면 중간 매개변수 M을 통제하면 효과가 지워집니다. ③ <b>Collider(충돌: X → C ← Y)</b>: 두 원인이 공통 결과를 낳을 때 <b>C를 통제하면 없던 가짜 상관이 새로 열립니다!</b></p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '충돌 편향(Collider Bias)의 명쾌한 예시',
              text: '외모(X)와 연기력(Y)은 일반인에게 무관하지만, 둘 중 하나만 뛰어나도 스타(C)가 됩니다. 만약 "할리우드 스타(C=1)만 모아놓고(통제)" 보면, 잘생긴 스타는 연기력이 부족해도 뽑혔을 가능성이 높아 "외모가 좋을수록 연기력이 떨어진다"는 가짜 음의 상관이 생깁니다!'
            },
            glossary: [
              {
                term: 'DAG (Directed Acyclic Graph, 인과 그래프)',
                easy: '변수 간 원인→결과 방향을 화살표로 표시하되 순환 고리가 없도록 그린 인과 구조 지도입니다.',
                analogy: '회귀분석 코드를 짜기 전에 도메인 전문가와 칠판에 먼저 그리는 "인과관계 설계도"입니다.',
                examTip: '회귀식에 어떤 통제변수를 넣을지는 p-value나 R²가 아니라 반드시 도메인 DAG(백도어 기준)로 결정해야 합니다.'
              },
              {
                term: '충돌변수 (Collider, X → C ← Y)',
                easy: '원인 X와 결과 Y가 동시에 영향을 주어 만들어지는 공통 결과 변수로, 이를 조건부 통제하면 오히려 편향(버크슨 역설)이 발생합니다.',
                analogy: '"결제 완료한 유저만 필터링"하고 광고(X)와 상품만족(Y)의 관계를 보면 충돌 편향이 생깁니다.',
                examTip: '머신러닝 예측 모델에는 변수를 많이 넣어도 되지만, 인과 효과 추정 모델에 "처치 이후에 발생한 변수(매개·충돌)"를 넣는 것은 금기(Bad Control)입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '분석 전 도메인 DAG를 그려 Fork(통제) vs Chain/Collider(통제 금지) 분류' },
              { type: 'del', text: '"R² 높이려고 모든 컬럼을 회귀식에 다 넣는" Bad Control 습관 제거' }
            ],
            paper: '<b>참고 문헌:</b> Judea Pearl (2009), <i>Causality</i> (2nd ed.) / Scott Cunningham (2021), <i>Causal Inference: The Mixtape</i>',
            hud: [
              { label: 'Fork (X←Z→Y)', value: '반드시 통제 (뒷문 차단)', level: 'good' },
              { label: 'Chain (X→M→Y)', value: '총효과 추정 시 미통제', level: 'warn' },
              { label: 'Collider (X→C←Y)', value: '절대 통제 금지!', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'f', x: 24, y: 45, w: 235, h: 330, tone: 'green', pulse: true, title: '1. Fork (교란 · X ← Z → Y)', sub: '공통 원인 Z (반드시 통제 O)', badge: 'CONTROL Z', badgeTone: 'green', lines: ['• Z가 X와 Y를 동시에 유발', '• 미통제 시 가짜 상관 경로 열림', '• 해법: Z를 회귀/매칭으로 통제', '• 예: 기온 → 아이스크림 & 익사', '• 백도어(Backdoor) 경로 차단!'] },
                { id: 'c', x: 292, y: 45, w: 235, h: 330, tone: 'amber', title: '2. Chain (매개 · X → M → Y)', sub: '중간 경로 M (총효과 시 미통제)', badge: 'MEDIATOR', badgeTone: 'amber', lines: ['• X가 M을 거쳐 Y를 변화시킴', '• M을 통제하면 X→Y 경로 차단', '• 예: 쿠폰 → 장바구니 → 결제', '• 장바구니를 고정하고 쿠폰 효과', '  재면 진짜 효과가 0으로 사라짐!'] },
                { id: 'col', x: 560, y: 45, w: 235, h: 330, tone: 'red', pulse: 'bad', title: '3. Collider (충돌 · X → C ← Y)', sub: '공통 결과 C (절대 통제 금지 ×)', badge: 'BAD CONTROL', badgeTone: 'red', lines: ['• 원래 경로가 닫혀 있어 안전함', '• C로 필터링/통제하면 경로 열림!', '• 없던 가짜 음의 상관 생성', '• 예: 스타(C)만 모아 외모↔연기 비교', '• 처치 이후 변수는 통제 금지!'] }
              ],
              wires: [
                { id: 'd1', d: 'M 259 210 L 292 210', style: 'normal' },
                { id: 'd2', d: 'M 527 210 L 560 210', style: 'warn' }
              ],
              packets: [
                { wire: 'd1', kind: 'meta', count: 1, speed: 0.35 },
                { wire: 'd2', kind: 'warn', count: 1, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-6-2-psm-ipw',
        unit: '6-2',
        title: '성향점수매칭(PSM) & 역확률가중치(IPW)',
        subtitle: 'A/B 테스트가 불가능할 때, 관측된 배경 조건이 쌍둥이처럼 닮은 대조군을 수학적으로 만들어내는 법',
        tags: [
          { text: 'PSM 매칭', tone: 'sand' },
          { text: 'IPW 가중치', tone: 'blue' }
        ],
        goals: [
          '고차원 교란변수를 1차원 처치 확률(성향점수 e(X))로 압축해 짝짓는 PSM 원리 이해',
          '표본을 버리지 않고 가중치(1/e, 1/(1-e))로 가상 무작위 집단을 만드는 IPW 및 공통지지 영역(Overlap) 이해',
          '매칭·가중 전후 공변량 균형(SMD < 0.1) 검증과 미관측 교란변수 한계 파악'
        ],
        legend: [
          { kind: 'data', label: '성향점수 e(X) 추정' },
          { kind: 'ok', label: '균형 집단 (SMD < 0.1)' },
          { kind: 'warn', label: '공통지지 영역 이탈' }
        ],
        steps: [
          {
            short: '성향점수매칭 (PSM)',
            badge: '준실험 핵심 1',
            badgeTone: 'blue',
            title: '20개 조건이 다 똑같은 사람을 찾을 순 없지만, "처치받을 확률"이 같은 쌍둥이는 찾을 수 있습니다',
            body: '<p>VIP 라운지 초대나 B2B 영업 미팅처럼 무작위 A/B 테스트가 불가능할 때, 나이와 지역·과거 구매액 등 20개 변수가 완전히 일치하는 대조군을 찾으려 하면 차원의 저주로 짝이 안 맞습니다. 로젠바움과 루빈(1983)이 제안한 <span class="term">성향점수(Propensity Score, e(X))</span>는 로지스틱 회귀 등으로 <b>"특성 X를 가진 유저가 처치를 받을 확률 P(T=1 | X)"</b>을 0~1 사이 숫자 하나로 압축합니다.</p><p><span class="term">성향점수매칭(PSM)</span>은 처치군 유저와 성향점수가 가장 가까운 미처치군 유저를 1:1(또는 Caliper 반경 내)로 짝지어(예: 둘 다 멤버십 가입 확률 0.72) 두 집단의 평균 차이를 계산합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'PSM의 치명적 한계: "관측되지 않은 교란변수"는 못 잡는다',
              text: 'PSM은 오직 테이블에 컬럼으로 존재하는 관측 교란변수(X)만 균형을 맞춥니다(무시가능성 가정). 만약 테이블에 없는 "갑작스런 이사·결혼 계획" 같은 미관측 교란변수가 남아 있다면 편향이 남으므로 DiD·IV 등 다른 준실험과 교차 확인해야 합니다.'
            },
            glossary: [
              {
                term: '성향점수 (Propensity Score, e(X))',
                easy: '유저의 사전 특성(X)을 바탕으로 그 유저가 처치(T=1, 예: 쿠폰 수령·멤버십 가입)에 속할 예측 확률입니다.',
                analogy: '키·몸무게·나이·과거성적 20개 스펙을 "장학금 받을 확률 점수 0.68" 하나로 요약한 종합 지수입니다.',
                examTip: '성향점수 모델의 목표는 높은 AUC 예측이 아니라 "매칭 후 처치군과 대조군의 특성 분포(SMD)가 균등해지는 것"입니다.'
              },
              {
                term: 'SMD (Standardized Mean Difference, 표준화 평균 차이)',
                easy: '매칭/가중치 적용 후 처치군과 대조군의 각 배경 변수 평균이 얼마나 비슷해졌는지 재는 균형 지표입니다.',
                analogy: '두 팀의 평균 키·연령·구매력이 공정하게 맞춰졌는지 재는 수평계입니다.',
                examTip: '실무·학술 표준은 모든 주요 공변량에서 `|SMD| < 0.1`을 달성해야 균형 검증 통과로 인정합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '사전 공변량 X로 성향점수 e(X) 추정 → Caliper(0.05) 내 1:1 최근접 매칭' },
              { type: 'add', text: 'Love Plot으로 매칭 전후 모든 공변량 |SMD| < 0.1 균형 달성 검증' }
            ],
            paper: '<b>핵심 논문:</b> Paul R. Rosenbaum & Donald B. Rubin (1983), <i>The Central Role of the Propensity Score in Observational Studies</i>, Biometrika',
            hud: [
              { label: '차원 압축', value: '20개 특성 → 점수 e(X) 1개', level: 'good' },
              { label: '균형 기준', value: '모든 공변량 |SMD| < 0.1', level: 'good' },
              { label: '핵심 가정', value: '미관측 교란 없음(CIA)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'obs', x: 24, y: 115, w: 195, h: 185, tone: 'amber', title: '편향된 관측 데이터', sub: '멤버십(T=1) vs 비가입(T=0)', badge: 'IMBALANCED', badgeTone: 'amber', lines: ['• 가입군 평균 과거구매: 12회', '• 미가입군 평균 과거구매: 2회', '• SMD = 1.45 (비교 불가!)'] },
                { id: 'ps', x: 285, y: 115, w: 220, h: 185, tone: 'blue', pulse: true, title: '성향점수 추정 & 1:1 매칭', sub: 'e(X) = P(T=1 | 나이,과거구매,OS)', badge: 'PSM MATCH', badgeTone: 'blue', lines: ['• 가입군 A (e=0.72) ↔ 미가입 B (e=0.71)', '• 가입군 C (e=0.35) ↔ 미가입 D (e=0.36)', '• 짝 없는 극단치(0.99)는 제외', '• Caliper 반경 내 정밀 짝짓기'] },
                { id: 'bal', x: 570, y: 115, w: 220, h: 185, tone: 'green', title: '균형 잡힌 쌍둥이 집단', sub: '매칭 후 |SMD| < 0.05 달성!', badge: 'BALANCED', badgeTone: 'green', lines: ['• 가입군 과거구매: 8.1회', '• 매칭 대조군: 8.0회 (유사!)', '• 순수 처치효과(ATT) 추정 완료', '• Love Plot으로 리포트 검증'] }
              ],
              wires: [
                { id: 'm1', d: 'M 219 208 L 285 208', style: 'normal', label: '로지스틱 e(X)', labelX: 252, labelY: 194 },
                { id: 'm2', d: 'M 505 208 L 570 208', style: 'ok', label: 'SMD 검증', labelX: 538, labelY: 194 }
              ],
              packets: [
                { wire: 'm1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'm2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '역확률가중치(IPW) & 공통지지 영역',
            badge: '현대 인과 표준',
            badgeTone: 'green',
            title: '짝이 안 맞는다고 소중한 데이터를 버리는 대신, "드문 표본에 가중치"를 곱해 가상 RCT를 만듭니다',
            body: '<p>PSM은 매칭되지 않은 다수의 대조군 표본을 버려 정보 손실이 생깁니다. 이를 해결하는 현대 표준 기법이 <span class="term">역확률가중치(IPW, Inverse Probability Weighting)</span>입니다. 처치군에게는 <code>1 / e(X)</code>, 대조군에게는 <code>1 / (1 - e(X))</code>의 가중치를 부여합니다.</p><p>예를 들어 원래 멤버십에 잘 안 드는 저빈도 고객(<code>e=0.1</code>) 중 실제로 가입한 희귀 표본은 <b>10명분의 가중치(1/0.1)</b>를 받아, 가중 후 전체 집단(Pseudo-Population)에서는 <b>처치 여부와 모든 교란변수 X의 상관이 0</b>이 됩니다. 단, <code>e(X)</code>가 0.01이나 0.99처럼 극단이면 가중치가 100배 폭주하므로 반드시 <b>공통지지 영역(Positivity / Overlap: 0.05~0.95)</b>을 확인하고 클리핑(Trimming)해야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시니어 확장: 이중강건 추정량 (Doubly Robust, AIPW)',
              text: 'IPW(처치 모델)와 결과 회귀 모델(Outcome Model)을 결합한 Doubly Robust(AIPW) 추정량은 둘 중 "어느 한 모델만 맞아도" 불편 인과효과를 내며, 최근에는 머신러닝을 결합한 Double Machine Learning(EconML/DoWhy)으로 널리 쓰입니다.'
            },
            glossary: [
              {
                term: 'IPW (역확률가중치, Inverse Probability Weighting)',
                easy: '각 표본이 자신의 그룹에 배정될 확률의 역수(1/e 또는 1/(1-e))를 가중치로 곱해 관측 데이터를 무작위 실험처럼 재구성하는 기법입니다.',
                analogy: '여론조사에서 20대 응답자가 실제 인구비의 절반만 응답했을 때 20대 답변에 가중치 2배를 곱해 전국 대표성을 복원하는 것과 같습니다.',
                examTip: 'PSM보다 표본 손실이 적고 ATE(전체 평균 처치효과) 추정에 유리하지만 극단 성향점수(e≈0, 1) 클리핑이 필수입니다.'
              },
              {
                term: '공통지지 영역 (Common Support / Positivity)',
                easy: '처치군과 대조군의 성향점수 분포가 서로 겹치는 구간으로, 모든 배경 조건에서 처치와 미처치 가능성이 모두 0보다 커야 한다는 가정입니다.',
                analogy: 'VIP 전용 서비스처럼 구매액 100만 원 이상만 100% 가입(e=1.0)할 수 있다면 비교할 대조군이 아예 없으므로 인과 추정이 불가능합니다.',
                examTip: '분석 시작 시 처치군/대조군 성향점수 히스토그램을 겹쳐 그려 겹치지 않는 양 끝 꼬리를 확인하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '처치군 1/e(X), 대조군 1/(1-e(X)) IPW 가중치로 표본 손실 없이 가상 RCT 생성' },
              { type: 'add', text: '성향점수 분포 겹침(Overlap) 확인 및 극단 가중치(e < 0.05 or > 0.95) 트리밍' }
            ],
            paper: '<b>참고 문헌:</b> Miguel Hernán & James Robins (2020), <i>Causal Inference: What If</i>, Ch. 12 (IP Weighting)',
            hud: [
              { label: 'IPW 가중 공식', value: 'T/e(X) + (1-T)/(1-e(X))', level: 'good' },
              { label: '필수 가정', value: '공통지지 (0.05 < e < 0.95)', level: 'warn' },
              { label: '확장 기법', value: 'Doubly Robust (AIPW)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'rare', x: 24, y: 45, w: 230, h: 150, tone: 'blue', title: '희귀 처치 표본 (e = 0.2)', sub: '원래 가입 잘 안 하는데 가입함', badge: 'WEIGHT ×5', badgeTone: 'blue', lines: ['• 가중치 w = 1 / 0.2 = 5.0', '• 과소대표된 집단을 5배 복원'] },
                { id: 'comm', x: 24, y: 225, w: 230, h: 150, tone: 'sand', title: '흔한 처치 표본 (e = 0.8)', sub: '원래 가입 많이 하는 헤비유저', badge: 'WEIGHT ×1.25', badgeTone: 'amber', lines: ['• 가중치 w = 1 / 0.8 = 1.25', '• 과대표집된 쏠림을 완화'] },
                { id: 'ps', x: 315, y: 115, w: 225, h: 185, tone: 'violet', pulse: true, title: '가상 무작위 집단 (Pseudo-Pop)', sub: '교란변수 X와 처치 T 독립화', badge: 'IPW REWEIGHT', badgeTone: 'violet', lines: ['• 표본 버림 0건 (데이터 보존)', '• 극단치 e<0.05 → Trimming', '• 안정화 가중치(SW)로 분산 억제', '• 가중 평균 차이 = 순수 ATE'] },
                { id: 'dr', x: 595, y: 115, w: 195, h: 185, tone: 'green', title: '이중강건 (AIPW)', sub: 'IPW + 회귀 결합 표준', badge: 'ROBUST ATE', badgeTone: 'green', lines: ['• 처치/결과 모델 중 1개만', '  정확해도 불편 추정 보장', '• DoWhy / EconML 구현'] }
              ],
              wires: [
                { id: 'i1', d: 'M 254 120 L 315 178', style: 'normal' },
                { id: 'i2', d: 'M 254 300 L 315 240', style: 'normal' },
                { id: 'i3', d: 'M 540 208 L 595 208', style: 'ok', label: '이중강건', labelX: 567, labelY: 194 }
              ],
              packets: [
                { wire: 'i1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'i2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'i3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-6-3-did',
        unit: '6-3',
        title: '이중차분법 (DiD: Difference-in-Differences)',
        subtitle: 'TV 광고·오프라인 매장 개편처럼 무작위 배정이 불가할 때, 대조군 추세로 시간 효과를 빼내는 최강 준실험',
        tags: [
          { text: '이중차분법', tone: 'sand' },
          { text: '평행 추세', tone: 'mint' }
        ],
        goals: [
          '단순 전후 비교(계절성 혼입)와 단순 지역 비교(체급 차이)를 동시에 제거하는 DiD 수식 원리 이해',
          'DiD의 성패를 가르는 핵심 가정인 평행 추세(Parallel Trends) 검증 및 이벤트 스터디(Event Study) 시각화',
          '선행 기대효과(Anticipation)와 동시 다발 프로모션 혼입 시 DiD 실패 조건 파악'
        ],
        legend: [
          { kind: 'data', label: '실험 지역 (서울)' },
          { kind: 'meta', label: '대조 지역 (부산 · 반사실)' },
          { kind: 'ok', label: '순수 DiD 인과효과' }
        ],
        steps: [
          {
            short: '이중차분법(DiD)의 2번 빼기 마법',
            badge: '준실험 최다 활용',
            badgeTone: 'blue',
            title: '서울에만 옥외 광고를 걸었을 때, 계절성(여름 특수)은 부산의 변화량을 빼서 지워버립니다',
            body: '<p>서울에만 새벽배송이나 TV 광고를 도입했을 때 <b>도입 전후 서울 매출만 비교</b>하면 "마침 월급날·여름 성수기가 겹쳐서 오른 효과"가 섞입니다. 반대로 <b>서울과 부산의 매출을 단순 비교</b>하면 "원래 서울이 부산보다 3배 큰 체급 차이"가 섞입니다.</p><p><span class="term">이중차분법(DiD)</span>은 <b><code>DiD = (서울_후 - 서울_전) - (부산_후 - 부산_전)</code></b>으로 두 번 빼기를 수행합니다. 첫 번째 뺄셈이 <b>지역 고유의 체급 차이</b>를 지우고, 두 번째 뺄셈이 <b>공통된 시간·계절성 추세</b>를 지워 오직 <b>순수 캠페인 인과효과</b>만 남깁니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '회귀식으로 1줄 구현하는 DiD 상호작용 항',
              text: '`Y = β₀ + β₁·Treat + β₂·Post + β₃·(Treat × Post) + ε` 회귀식을 돌리면 교호작용 계수 `β₃`가 정확히 이중차분(DiD) 추정량이며, 표준오차와 p-value까지 한 번에 구해집니다!'
            },
            glossary: [
              {
                term: '이중차분법 (DiD, Difference-in-Differences)',
                easy: '처치 그룹의 전후 변화량에서 처치받지 않은 대조 그룹의 전후 변화량을 한 번 더 빼서 순수 정책/캠페인 효과를 분리하는 준실험 기법입니다.',
                analogy: '서울 매출이 +18% 올랐고 같은 기간 광고 없는 부산도 성수기로 +8% 올랐다면, 광고의 순수 인과효과는 +10%p로 계산합니다.',
                examTip: '노벨 경제학상(Card & Krueger 최저임금 연구)의 대표 방법론이자 마케팅·지역 출시 분석에서 실무 활용도 1위입니다.'
              },
              {
                term: '시간 불변 교란변수 (Time-Invariant Confounder)',
                easy: '서울과 부산의 인구·소득 수준처럼 시간이 지나도 크게 변하지 않는 두 그룹 간의 고정된 차이입니다.',
                analogy: 'DiD는 두 그룹이 애초에 출발 높이(수준)가 달라도 괜찮습니다 — 변화 속도(추세)만 같으면 높이 차이는 첫 뺄셈에서 완벽히 상쇄됩니다.',
                examTip: '반면 처치 시점에 서울에만 우연히 다른 경쟁사 장애 같은 "시간 가변 충격"이 겹치면 DiD가 오염됩니다.'
              }
            ],
            changes: [
              { type: 'del', text: '대조군 없는 단순 전후 비교(Before-After)로 계절성 상승을 캠페인 성과로 오판' },
              { type: 'add', text: '유사 대조 지역 매칭 후 (Treat_후-전) - (Control_후-전) 이중차분 적용' }
            ],
            paper: '<b>핵심 논문:</b> David Card & Alan B. Krueger (1994), <i>Minimum Wages and Employment</i>, American Economic Review',
            hud: [
              { label: '서울 전후 변화', value: '+18% (광고+성수기)', level: 'neutral' },
              { label: '부산 전후 변화', value: '+8% (순수 성수기)', level: 'neutral' },
              { label: '순수 DiD 효과', value: '+10%p (상호작용 β₃)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'chart', x: 24, y: 40, w: 390, h: 345, tone: 'blue', title: 'DiD 추세 그래프 (처치 시점 = T4 이후)', sub: '점선(반사실) 대비 실선(서울)의 격차가 순수 인과효과', badge: 'DiD VISUAL', badgeTone: 'blue', chart: { type: 'equity', series: [{ label: '처치군 서울 (T4 이후 광고로 도약)', color: '#10b981', points: [50, 52, 55, 58, 72, 76, 80, 84] }, { label: '서울 반사실 (광고가 없었다면)', color: '#94a3b8', dashed: true, points: [50, 52, 55, 58, 61, 64, 67, 70] }, { label: '대조군 부산 (동일 기울기 유지)', color: '#3b82f6', points: [30, 32, 35, 38, 41, 44, 47, 50] }] } },
                { id: 'eq', x: 445, y: 40, w: 345, h: 160, tone: 'violet', pulse: true, title: '2번 빼기 수식 & 회귀식', sub: '고정 체급 차이 + 공통 시간 추세 동시 제거', badge: 'β₃ INTERACTION', badgeTone: 'violet', lines: ['• 서울 변화: 84 - 58 = +26', '• 부산 변화: 50 - 38 = +12 (공통 계절성)', '• 순수 효과(DiD): 26 - 12 = +14!', '• OLS: Y ~ Treat + Post + Treat*Post'] },
                { id: 'use', x: 445, y: 225, w: 345, h: 160, tone: 'green', title: '실무 3대 적용 시나리오', sub: '무작위 A/B 테스트 불가능 영역의 구원투수', badge: 'USE CASES', badgeTone: 'green', lines: ['• 특정 지역 한정 TV/옥외 광고 효과 측정', '• iOS만 먼저 출시한 신규 기능의 순수 매출', '• 오프라인 지점 리뉴얼·최저임금 정책 영향'] }
              ],
              wires: [
                { id: 'd1', d: 'M 414 120 L 445 120', style: 'ok' },
                { id: 'd2', d: 'M 414 300 L 445 300', style: 'normal' }
              ],
              packets: [
                { wire: 'd1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'd2', kind: 'data', count: 2, speed: 0.35 }
              ]
            }
          },
          {
            short: '평행 추세 가정 & 이벤트 스터디',
            badge: 'DiD 생명선',
            badgeTone: 'amber',
            title: '처치 전부터 이미 서울이 부산보다 빠르게 성장 중이었다면, DiD는 가짜 승리를 만들어 냅니다',
            body: '<p>DiD의 유일하고도 절대적인 생명선은 <span class="term">평행 추세 가정(Parallel Trends Assumption)</span>입니다. 즉 <b>"만약 광고를 안 했더라면, 서울과 부산의 매출 그래프가 계속 평행하게 움직였을 것"</b>이라는 전제입니다.</p><p>처치 이후 반사실은 관측할 수 없으므로, 분석가는 반드시 <b>처치 이전 4~8주 기간의 주간 차이를 검증하는 <span class="term">이벤트 스터디(Event Study / Pre-trend Check)</span></b> 그래프를 그려야 합니다. 처치 전(t=-4, -3, -2)의 계수들이 모두 <b>0 근처(신뢰구간이 0 포함)</b>에 머물고 처치 직후(t=0, +1, +2)부터 뚜렷하게 튀어 올라야 DiD를 신뢰할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '평행 추세가 깨졌을 때의 시니어 대안: 합성 대조군(Synthetic Control)',
              text: '부산 단일 도시가 서울과 과거 추세가 다르다면? 부산 40% + 대구 35% + 인천 25%처럼 여러 미처치 도시를 가중 조합해 과거 서울 매출 곡선과 99% 똑같은 "가상 서울(Synthetic Control)"을 만들어 비교하세요 (Google CausalImpact / Abadie).'
            },
            glossary: [
              {
                term: '평행 추세 가정 (Parallel Trends Assumption)',
                easy: '처치가 없었을 경우 처치군과 대조군의 결과 지표가 시간에 따라 동일한 기울기(변화폭)로 움직였을 것이라는 DiD 핵심 가정입니다.',
                analogy: '두 기차가 출발 높이는 달라도 같은 속도로 나란히 달리고 있었어야, 한 기차가 갑자기 빨라진 원인을 엔진 교체 덕분으로 돌릴 수 있습니다.',
                examTip: '절대값(원)에서는 평행이 깨져도 로그 매출(증가율 %)로 변환하면 평행 추세가 성립하는 경우가 많으므로 단위 선택도 중요합니다.'
              },
              {
                term: '합성 대조군 (Synthetic Control Method)',
                easy: '딱 맞는 단일 대조 도시가 없을 때, 여러 미처치 그룹에 최적 가중치를 곱해 처치 전 추세가 완벽히 일치하는 가상 대조군을 만드는 고급 기법입니다.',
                analogy: '서울과 똑같은 도시가 없으니 [경기 0.5 + 부산 0.3 + 대전 0.2]를 섞어 "쌍둥이 서울"을 합성하는 방식입니다.',
                examTip: '단일 시계열에 적용하는 Google의 `CausalImpact`(베이지안 구조 시계열) 역시 같은 아이디어의 실무 최강 도구입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'DiD 보고서 필수 첨부: 처치 전 4~8주 이벤트 스터디(Pre-trend 0 검증)' },
              { type: 'add', text: '단일 대조군 평행 추세 위반 시 합성 대조군(Synthetic Control) 전환' }
            ],
            paper: '<b>참고 문헌:</b> Alberto Abadie et al. (2010), <i>Synthetic Control Methods for Comparative Case Studies</i>, JASA / Brodersen et al. (2015), <i>CausalImpact</i>',
            hud: [
              { label: 'Pre-trend 검증', value: '처치 전 계수 ≈ 0 필수', level: 'good' },
              { label: '위반 시 위험', value: '기존 성장세를 효과로 오인', level: 'bad' },
              { label: '고급 대안', value: 'Synthetic Control / CausalImpact', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pre', x: 24, y: 45, w: 235, h: 150, tone: 'green', pulse: true, title: 'Event Study 통과 (O)', sub: 't=-4..-1 계수 모두 0 포함', badge: 'VALID DiD', badgeTone: 'green', lines: ['• 처치 전 두 도시 평행 유지', '• t=0 처치 직후 계단식 점프', '• 높은 인과 신뢰도 확보'] },
                { id: 'fail', x: 24, y: 225, w: 235, h: 150, tone: 'red', pulse: 'bad', title: 'Event Study 실패 (X)', sub: '처치 전(t=-3..-1)부터 이미 우상향', badge: 'TREND BIAS', badgeTone: 'red', lines: ['• 광고 전부터 서울이 더 빨리 성장', '• 일반 DiD 쓰면 효과 심각 과장', '• 즉시 대조군 재설계 필요!'] },
                { id: 'syn', x: 320, y: 115, w: 225, h: 185, tone: 'violet', title: '합성 대조군 (Synthetic Control)', sub: '최적 가중치 w₁·부산 + w₂·대구 + ...', badge: 'SYNTHETIC', badgeTone: 'violet', lines: ['• 처치 전 RMSE 최소화 가중 탐색', '• 가상 서울 = 과거 곡선 99% 일치', '• 단 1개 지역 출시에도 정밀 추정', '• 패키지: CausalImpact / py-synth'] },
                { id: 'chk', x: 600, y: 115, w: 190, h: 185, tone: 'blue', title: '플라시보(Placebo) 검증', sub: '가짜 처치 시점/지역 테스트', badge: 'ROBUSTNESS', badgeTone: 'blue', lines: ['• 처치 전 가짜 날짜에서 효과≈0?', '• 대조 도시에서도 효과≈0?', '• 통과 시 경영진 설득 완료'] }
              ],
              wires: [
                { id: 'e1', d: 'M 259 300 L 320 235', style: 'warn', label: '대안 전환', labelX: 290, labelY: 282 },
                { id: 'e2', d: 'M 259 120 L 600 165', style: 'ok', label: '바로 검증', labelX: 430, labelY: 118 },
                { id: 'e3', d: 'M 545 208 L 600 208', style: 'ok' }
              ],
              packets: [
                { wire: 'e1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'e2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'e3', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-6-4-rdd-iv',
        unit: '6-4',
        title: '회귀불연속설계(RDD) & 도구변수(IV)',
        subtitle: '기준선(5만 원·신용점수 700점) 경계의 국소 실험(RDD)과, 숨은 교란을 뚫는 외생적 충격(도구변수 2SLS)',
        tags: [
          { text: 'RDD · IV', tone: 'sand' },
          { text: '고급 인과추론', tone: 'violet' }
        ],
        goals: [
          '명확한 컷오프(기준선) 직전·직후 유저를 사실상 무작위 배정처럼 비교하는 RDD 원리와 조작(Bunching) 검증 이해',
          '미관측 교란변수가 남아 PSM·회귀가 무력할 때 도구변수(IV · 2SLS)로 순수 인과를 추출하는 3대 조건 파악',
          'A/B 테스트 → RDD → DiD → PSM/IPW → IV로 이어지는 인과추론 방법론 선택 계층 확립'
        ],
        legend: [
          { kind: 'data', label: '기준선(Cutoff) 국소 비교' },
          { kind: 'meta', label: '도구변수 Z (외생 충격)' },
          { kind: 'ok', label: '국소 인과효과 (LATE)' }
        ],
        steps: [
          {
            short: '회귀불연속설계 (RDD)',
            badge: '컷오프 국소 실험',
            badgeTone: 'green',
            title: '49,900원 산 고객과 50,100원 산 고객은 사실상 똑같은 사람 — 오직 "무료배송 혜택"만 다릅니다',
            body: '<p>비즈니스에는 <b>"전월 50만 원 이상 VIP 승급", "신용점수 700점 이상 대출 승인", "장바구니 5만 원 이상 무료배송"</b>처럼 명확한 <span class="term">기준선(Cutoff)</span> 정책이 넘쳐납니다. <span class="term">회귀불연속설계(RDD, Regression Discontinuity Design)</span>는 기준선 바로 직전(49.5만~49.9만)과 바로 직후(50.0만~50.5만) 집단을 비교합니다.</p><p>기준선 경계(Bandwidth) 안의 두 집단은 능력·충성도가 거의 동일하고 미세한 운 차이로 나뉘었으므로 <b>자연적으로 발생한 국소 A/B 테스트</b>와 같습니다. 기준선 지점에서 결과 회귀선이 <b>계단처럼 뚝 끊겨 점프하는 높이</b>가 바로 순수 인과효과(LATE)입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'RDD 필수 검문: "기준선 조작(Manipulation / Bunching)" 체크!',
              text: '만약 고객이 "50만 원 넘기면 VIP 된다"는 사실을 알고 49만 원대 고객들이 억지로 1만 원짜리 양말을 더 사서 50.1만 원에 몰려 있다면(McCrary 밀도 검정 실패), 기준선 양쪽의 성향이 달라져 RDD 가정이 깨집니다.'
            },
            glossary: [
              {
                term: '회귀불연속설계 (RDD)',
                easy: '연속적인 점수(Running Variable)의 특정 기준선(Cutoff)을 넘으면 처치가 주어질 때, 기준선 양옆 아주 좁은 구간의 불연속 점프 크기로 인과효과를 추정하는 준실험입니다.',
                analogy: '장학금 커트라인 80.0점에서 79.8점 받은 학생과 80.2점 받은 학생은 실력이 같으므로, 이후 대학 진학률 차이는 순수 장학금 효과로 보는 것입니다.',
                examTip: '내적 타당도는 A/B 테스트 다음으로 가장 높지만, 효과는 "기준선 부근 고객(LATE)"에 한정된다는 외적 타당도 한계를 함께 보고합니다.'
              },
              {
                term: '대역폭 (Bandwidth) & McCrary 밀도 검정',
                easy: '대역폭은 기준선 양옆 몇 점까지 비교에 포함할지 정하는 창 폭이며, McCrary 검정은 기준선 직후에 사람이 인위적으로 몰리지 않았는지 검증합니다.',
                analogy: '대역폭이 너무 넓으면 체급 차이(편향)가 섞이고, 너무 좁으면 표본이 적어 분산이 커지는 편향-분산 트레이드오프가 있습니다.',
                examTip: '기준선에서 100% 처치가 바뀌면 Sharp RDD, 확률만 점프하면 Fuzzy RDD(도구변수 결합)로 추정합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '임계치 정책(VIP·신용점수·쿠폰 기준) 평가에 국소 회귀 RDD 적용' },
              { type: 'add', text: '기준선 주변 표본 쏠림(Bunching) 및 대역폭 민감도 검증 필수 수행' }
            ],
            paper: '<b>참고 문헌:</b> Guido W. Imbens & Thomas Lemieux (2008), <i>Regression Discontinuity Designs: A Guide to Practice</i>, Journal of Econometrics',
            hud: [
              { label: '내적 타당도', value: 'RCT 다음 최고 수준', level: 'good' },
              { label: '필수 검정', value: '기준선 조작(Bunching) 0', level: 'warn' },
              { label: '추정 범위', value: '기준선 부근 국소효과(LATE)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 24, y: 40, w: 385, h: 345, tone: 'green', title: 'RDD 불연속 점프 (VIP 기준선 = 50만 원)', sub: '49.5만 vs 50.5만 경계에서 다음 달 재구매율 +14%p 점프!', badge: 'SHARP RDD', badgeTone: 'green', chart: { type: 'equity', series: [{ label: '다음 달 재구매율 (50만 지점 계단 점프!)', color: '#10b981', points: [20, 23, 26, 29, 44, 47, 50, 53] }, { label: 'VIP 혜택 없을 때 예상 추세', color: '#94a3b8', dashed: true, points: [20, 23, 26, 29, 32, 35, 38, 41] }] } },
                { id: 'bw', x: 440, y: 40, w: 350, h: 160, tone: 'blue', pulse: true, title: '기준선 경계(Bandwidth) 국소 비교', sub: '48~49.9만(미승급) vs 50~52만(승급)', badge: 'LOCAL RCT', badgeTone: 'blue', lines: ['• 두 집단의 나이·소득·성향 거의 동일', '• 점프 높이(44 - 30 = +14%p) = 순수 VIP 효과', '• 대역폭 좁혀도 결과 일관성 유지 확인'] },
                { id: 'chk', x: 440, y: 225, w: 350, h: 160, tone: 'amber', title: '2대 필수 주의사항', sub: '실무 RDD 적용 시 꼭 점검할 포인트', badge: 'CAUTIONS', badgeTone: 'amber', lines: ['1. Bunching 조작: 50만 직후 인위적 쏠림 확인', '2. 외적 타당도: 50만 부근 효과(LATE)이므로', '   1,000만 원 초우량 고객에게 그대로 일반화 금지'] }
              ],
              wires: [
                { id: 'r1', d: 'M 409 120 L 440 120', style: 'ok' },
                { id: 'r2', d: 'M 409 300 L 440 300', style: 'warn' }
              ],
              packets: [
                { wire: 'r1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'r2', kind: 'warn', count: 2, speed: 0.35 }
              ]
            }
          },
          {
            short: '도구변수 (IV · 2SLS) & 방법론 계층',
            badge: '미관측 교란 돌파',
            badgeTone: 'violet',
            title: '숨은 교란변수를 도저히 관측할 수 없을 때, "무작위 넛지(도구변수 Z)"로 인과만 낚아챕니다',
            body: '<p>만약 "앱 푸시 알림을 켠 것(X)이 매출(Y)을 올리는가?"를 알고 싶은데, <b>유저의 숨은 충성도(U)</b>가 관측 불가능하다면 회귀나 PSM은 실패합니다. 이때 등장하는 최후의 카드가 <span class="term">도구변수(IV, Instrumental Variable)</span>입니다. 예를 들어 <b>"푸시 허용을 권유하는 무작위 팝업 노출(Z)"</b>을 절반의 유저에게만 띄웁니다(Encouragement Design).</p><p>도구변수 Z는 ① <b>관련성(Z가 X를 강하게 변화)</b> ② <b>독립성(Z는 숨은 교란 U와 무관)</b> ③ <b>배제 제약(Z는 오직 X를 통해서만 Y에 영향)</b>을 만족해야 합니다. 그러면 <b>2단계 최소제곱법(2SLS)</b>으로 <code>순수 인과효과 = (Z가 Y에 준 효과) ÷ (Z가 X를 올린 비율)</code>을 깔끔하게 복원합니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 황금 패턴: Encouragement Design (권유 실험 + IV)',
              text: '유저에게 특정 기능(예: 자동이체 등록, 신기능 사용)을 강제로 켤 수 없을 때, 절반의 유저에게만 무작위로 "권유 배너/이메일(Z)"을 보내고 IV(2SLS)로 순응자 효과(CACE/LATE)를 계산하는 방식이 빅테크 실무의 정석입니다.'
            },
            glossary: [
              {
                term: '도구변수 (IV, Instrumental Variable)',
                easy: '숨은 교란변수(U)와는 무관하면서 오직 처치(X)를 통해서만 결과(Y)에 영향을 미치는 외부의 무작위 지렛대 변수(Z)입니다.',
                analogy: '비 오는 날(Z)이 실내 영화 관람(X)은 늘리지만 관객의 원래 영화 취향(U)과는 무관할 때, 날씨를 지렛대로 관람 효과를 추정하는 것과 같습니다.',
                examTip: '1단계 회귀의 F-통계량이 10 미만이면 "약한 도구변수(Weak IV)"로 추정치가 크게 왜곡되므로 반드시 `F > 10`을 확인합니다.'
              },
              {
                term: '배제 제약 (Exclusion Restriction)',
                easy: '도구변수 Z가 처치 X를 거치지 않고 결과 Y에 직접적인 샛길(Z → Y)로 영향을 미쳐서는 안 된다는 IV의 가장 까다로운 가정입니다.',
                analogy: '권유 팝업(Z)에 "할인 쿠폰"을 같이 얹어 주면 팝업이 푸시(X)를 안 켜도 매출(Y)을 직접 올려 배제 제약이 깨집니다.',
                examTip: '배제 제약은 데이터로 통계 검정이 불가능하므로 반드시 도메인 논리와 실험 설계(순수 권유 문구만 노출)로 지켜야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '강제 배정 불가 기능에 무작위 권유(Z) + 2SLS(IV)로 미관측 교란 극복' },
              { type: 'add', text: '1단계 F > 10(관련성) 및 배제 제약(직접 경로 없음) 설계 검토' }
            ],
            paper: '<b>참고 문헌:</b> Joshua D. Angrist & Jörn-Steffen Pischke (2009), <i>Mostly Harmless Econometrics</i>, Ch. 4 (IV)',
            hud: [
              { label: 'IV 2SLS 공식', value: 'Cov(Z,Y) / Cov(Z,X)', level: 'good' },
              { label: '약한 도구 체크', value: '1단계 F-stat > 10 필수', level: 'warn' },
              { label: '실무 황금패턴', value: '무작위 권유(Encouragement)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'u', x: 430, y: 36, w: 220, h: 105, tone: 'red', faded: true, title: '미관측 교란 (U)', sub: '숨은 충성도 · 구매 의도', badge: 'UNOBSERVED', badgeTone: 'red', lines: ['• 테이블에 없어 통제 불가', '• X와 Y를 동시에 오염시킴'] },
                { id: 'z', x: 24, y: 225, w: 205, h: 155, tone: 'violet', pulse: true, title: '도구변수 (Z)', sub: '무작위 "푸시 권유 팝업"', badge: 'INSTRUMENT', badgeTone: 'violet', lines: ['• U와 100% 독립 (무작위)', '• Y로 직접 화살표 없음!', '• 오직 X만 밀어줌 (F > 10)'] },
                { id: 'x', x: 295, y: 225, w: 205, h: 155, tone: 'blue', title: '처치 (X): 푸시 허용', sub: '1단계: Z로 예측된 X̂ 추출', badge: 'STAGE 1', badgeTone: 'blue', lines: ['• Z=1일 때 허용률 +25%p', '• U의 오염 없는 깨끗한 변동', '  (X̂)만 분리해 2단계 전달'] },
                { id: 'y', x: 565, y: 225, w: 225, h: 155, tone: 'green', title: '결과 (Y): 월 매출', sub: '2단계: Y ~ X̂ (순수 LATE)', badge: 'STAGE 2 (2SLS)', badgeTone: 'green', lines: ['• Z의 매출 효과 = +2,500원', '• Z의 허용률 증가 = +0.25', '• 순수 인과 = 2500/0.25 = +1만원'] }
              ],
              wires: [
                { id: 'v1', d: 'M 490 141 L 415 225', style: 'bad' },
                { id: 'v2', d: 'M 580 141 L 650 225', style: 'bad' },
                { id: 'v3', d: 'M 229 302 L 295 302', style: 'ok', label: '1단계(F>10)', labelX: 262, labelY: 288 },
                { id: 'v4', d: 'M 500 302 L 565 302', style: 'ok', label: '2단계(X̂→Y)', labelX: 532, labelY: 288 }
              ],
              packets: [
                { wire: 'v1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'v2', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'v3', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'v4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'da-m7',
    code: 'Stage 7',
    title: '[심화] 예측·세그멘테이션 실무 모델링',
    color: '#dc2626',
    lessons: [
      {
        id: 'da-7-1-regression-vif',
        unit: '7-1',
        title: '선형/로지스틱 회귀 계수 해석 & 다중공선성(VIF)',
        subtitle: '예측 점수를 넘어 비즈니스 드라이버를 숫자로 설명하는 회귀 계수 해석과 부호가 뒤집히는 VIF 함정 해결',
        tags: [
          { text: '회귀 해석', tone: 'blue' },
          { text: '다중공선성 VIF', tone: 'sand' }
        ],
        goals: [
          '선형회귀의 β 계수(다른 변수 고정 시 1단위 효과)와 로지스틱 회귀의 오즈비(Odds Ratio = exp(β)) 정확 해석',
          '설명변수 간 강한 상관으로 계수 부호가 뒤집히고 p-value가 망가지는 다중공선성(VIF > 10) 진단',
          '변수 제거 · 결합 파생변수 · Ridge/Lasso 규제로 안정적인 해석 가능 모델 구축'
        ],
        legend: [
          { kind: 'data', label: '독립변수 기여도' },
          { kind: 'bad', label: '다중공선성 (VIF > 10)' },
          { kind: 'ok', label: '안정된 계수 · 오즈비' }
        ],
        steps: [
          {
            short: '회귀 β 계수 & 로지스틱 오즈비',
            badge: '설명 가능 모델링',
            badgeTone: 'blue',
            title: '분석가에게 회귀는 "예측기"일 뿐 아니라 "무엇이 매출·이탈을 움직이는가"를 밝히는 현미경입니다',
            body: '<p>데이터 분석 실무에서 딥러닝보다 <span class="term">선형회귀(OLS)</span>와 <span class="term">로지스틱 회귀</span>가 압도적으로 많이 쓰이는 이유는 <b>계수(β)를 비즈니스 언어로 바로 번역할 수 있기 때문</b>입니다. 다중선형회귀에서 <code>β₁ = +3,200</code>은 <b>"다른 모든 조건을 동일하게 고정했을 때(Ceteris Paribus), X₁이 1단위 증가하면 매출이 평균 3,200원 오른다"</b>는 뜻입니다.</p><p>이탈(0/1)을 예측하는 로지스틱 회귀의 계수 <code>β</code>는 로그 오즈(Log-Odds) 변화이므로, 반드시 지수 변환한 <span class="term">오즈비(Odds Ratio = exp(β))</span>로 보고합니다. 예컨대 <code>exp(0.693) = 2.0</code>이면 "CS 불만 접수 1회 증가 시 이탈 오즈가 2배 상승한다"고 직관적으로 전달합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '스케일 표준화(Standardization)로 변수 중요도 비교하기',
              text: '"연봉(원 단위, β=0.0002)"과 "접속 횟수(회 단위, β=150)"는 단위가 달라 원래 β 크기만 봐서는 무엇이 더 중요한지 모릅니다. 모든 X를 평균 0, 표준편차 1로 표준화해 돌린 표준화 계수(Beta)로 상대적 영향력을 비교하세요.'
            },
            glossary: [
              {
                term: '오즈 (Odds) & 오즈비 (Odds Ratio, exp(β))',
                easy: '오즈는 성공 확률÷실패 확률(p/(1-p))이며, 오즈비는 변수 X가 1 늘었을 때 오즈가 몇 배 변하는지 나타내는 로지스틱 회귀의 핵심 해석 지표입니다.',
                analogy: '오즈비 = 1.0이면 영향 없음, 1.5이면 발생 오즈 +50% 증가, 0.7이면 -30% 감소입니다.',
                examTip: '사건 발생 확률이 낮을 때(예: 전환율 3%)는 오즈비와 상대위험도(확률 배율)가 거의 같지만, 확률이 높을 때(50%)는 "확률이 2배"라고 오역하지 않도록 주의해야 합니다.'
              },
              {
                term: '수정 결정계수 (Adjusted R²)',
                easy: '모델이 목표 변수 분산의 몇 %를 설명하는지 나타내되, 쓸데없는 변수를 무작정 추가할 때 페널티를 주는 지표입니다.',
                analogy: '그냥 R²는 아무 관련 없는 로또 번호 컬럼을 넣어도 무조건 오르지만, Adjusted R²는 도움이 안 되는 변수를 넣으면 오히려 내려갑니다.',
                examTip: '인간 행동 데이터(커머스/마케팅)는 R²가 0.15~0.35만 되어도 매우 유용한 인사이트인 경우가 많으므로 절대값에 집착하지 마세요.'
              }
            ],
            changes: [
              { type: 'add', text: '다중회귀 β 계수(Ceteris Paribus) 및 표준화 계수로 핵심 드라이버 순위화' },
              { type: 'add', text: '로지스틱 회귀 결과를 로그오즈 대신 오즈비(exp(β))와 95% 신뢰구간으로 보고' }
            ],
            paper: '<b>참고 문헌:</b> Gareth James et al. (2023), <i>An Introduction to Statistical Learning with Python (ISLP)</i>, Ch. 3–4',
            hud: [
              { label: '선형회귀 β', value: '타 변수 고정 시 1단위 효과', level: 'good' },
              { label: '로지스틱 exp(β)', value: '오즈비 (1 초과↑ · 미만↓)', level: 'good' },
              { label: '중요도 비교', value: '표준화 계수(Z-Scale)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'x', x: 24, y: 115, w: 205, h: 185, tone: 'blue', title: '표준화 입력 피처 (X)', sub: '평균 0 · SD 1 스케일 통일', badge: 'FEATURES', badgeTone: 'blue', lines: ['• X1: 최근 7일 앱 접속수', '• X2: CS 불만 티켓 건수', '• X3: 배송 지연 횟수', '• X4: 쿠폰 사용 여부'] },
                { id: 'mdl', x: 295, y: 115, w: 215, h: 185, tone: 'violet', pulse: true, title: '로지스틱 회귀 (Logit)', sub: 'ln(p / (1-p)) = β₀ + ΣβᵢXᵢ', badge: 'STATSMODELS', badgeTone: 'violet', lines: ['• β1 = -0.51 → OR = 0.60', '• β2 = +0.88 → OR = 2.41', '• β3 = +0.47 → OR = 1.60', '• 모든 계수 p < 0.01 확인'] },
                { id: 'biz', x: 575, y: 115, w: 215, h: 185, tone: 'green', title: '임원 보고용 번역', sub: '오즈비 → 실행 우선순위', badge: 'DRIVERS', badgeTone: 'green', lines: ['• CS 불만 1회 → 이탈 오즈 2.4배!', '• 배송 지연 1회 → 이탈 오즈 1.6배', '• 주간 접속 ↑ → 이탈 오즈 -40%', '→ CS·배송 개선이 최우선 과제'] }
              ],
              wires: [
                { id: 'g1', d: 'M 229 208 L 295 208', style: 'normal', label: '적합(MLE)', labelX: 262, labelY: 194 },
                { id: 'g2', d: 'M 510 208 L 575 208', style: 'ok', label: 'exp(β)', labelX: 542, labelY: 194 }
              ],
              packets: [
                { wire: 'g1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'g2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '다중공선성(VIF) 진단과 해결',
            badge: '계수 붕괴 방어',
            badgeTone: 'red',
            title: '"페이지뷰가 늘수록 매출이 떨어진다(?)" — 상관 높은 변수가 겹치면 회귀 계수 부호가 뒤집힙니다',
            body: '<p>회귀모델에 <b>"총 방문수", "총 페이지뷰", "총 체류시간"</b>처럼 서로 상관계수가 0.95에 달하는 변수를 같이 넣으면 <span class="term">다중공선성(Multicollinearity)</span>이 발생합니다. 모델이 매출 상승 공로를 세 변수 중 누구에게 줄지 갈피를 못 잡아 <b>계수의 분산(표준오차)이 폭발하고, 심지어 양(+)이어야 할 계수가 음(-)으로 뒤집히는 참사</b>가 벌어집니다.</p><p>진단 지표는 <span class="term">분산팽창계수(VIF = 1 / (1 - Rᵢ²))</span>입니다. <b>VIF > 5면 주의, VIF > 10이면 심각한 다중공선성</b>입니다. 해법은 ① 중복 변수 중 도메인 대표 1개만 유지, ② <code>페이지당 체류시간 = 체류시간 / 페이지뷰</code>처럼 독립 비율로 결합, ③ 계수 크기를 안정적으로 눌러주는 <b>Ridge(L2) / Lasso(L1) 규제</b> 적용입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '원-핫 인코딩의 더미 변수 함정 (Dummy Variable Trap)',
              text: '성별을 `is_male`과 `is_female` 두 컬럼으로 동시에 회귀식에 넣으면 `is_male + is_female = 1`이라는 완벽한 다중공선성(VIF = ∞)이 터집니다. 반드시 기준 범주 1개를 빼는 `drop_first=True`를 적용하세요.'
            },
            glossary: [
              {
                term: '다중공선성 (Multicollinearity)',
                easy: '독립변수(X)들끼리 서로 강한 선형 상관관계를 가져 회귀 계수 추정이 불안정해지고 부호가 뒤바뀌는 현상입니다.',
                analogy: '쌍둥이가 항상 같이 노래를 부르면 관객이 "누가 노래를 잘 부르는지" 각자의 실력을 따로 평가할 수 없는 것과 같습니다.',
                examTip: '순수 예측 정확도만 볼 때는 큰 문제가 덜하지만, "계수 해석"이 목적인 분석 리포트에서는 치명적 오류를 낳습니다.'
              },
              {
                term: 'VIF (Variance Inflation Factor, 분산팽창계수)',
                easy: '특정 독립변수가 나머지 독립변수들로 얼마나 설명되는지 측정해 다중공선성 심각도를 수치화한 지표입니다(1 / (1 - R²)).',
                analogy: 'VIF = 10은 다른 변수들과의 중복 때문에 그 변수의 계수 분산이 10배나 부풀려졌다는 경고등입니다.',
                examTip: '실무에서는 `VIF < 5` (엄격 기준) 또는 `VIF < 10` (일반 기준) 이하가 될 때까지 VIF가 가장 큰 변수부터 하나씩 제거·통합합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '회귀 해석 전 statsmodels variance_inflation_factor로 전 변수 VIF < 5~10 점검' },
              { type: 'add', text: '중복 변수 제거 · 비율 파생화 · Ridge(L2) 규제로 계수 부호 안정화' }
            ],
            paper: '<b>참고 문헌:</b> Gareth James et al. (2023), <i>ISLP</i>, Ch. 3.3.3 (Collinearity) & Ch. 6 (Ridge & Lasso)',
            hud: [
              { label: 'VIF = 1~5', value: '안전 구간 (해석 신뢰)', level: 'good' },
              { label: 'VIF > 10', value: '위험! 계수 부호 왜곡', level: 'bad' },
              { label: '표준 처방', value: '변수 통합 · drop_first · Ridge', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'col', x: 24, y: 45, w: 230, h: 150, tone: 'red', pulse: 'bad', title: '공선성 충돌 (r = 0.96)', sub: '방문수 · 페이지뷰 · 체류시간', badge: 'VIF = 28.4!', badgeTone: 'red', lines: ['• 방문수 β = +12,000', '• 페이지뷰 β = -9,500 (부호 역전!)', '• p-value 전부 0.45로 붕괴'] },
                { id: 'diag', x: 24, y: 225, w: 230, h: 150, tone: 'amber', title: 'VIF = 1 / (1 - Rᵢ²) 진단', sub: '상관행렬 히트맵 + VIF 점검', badge: 'CHECK VIF', badgeTone: 'amber', lines: ['• VIF < 5 : 정상', '• 5~10   : 주의 (검토)', '• > 10   : 즉시 제거·결합 필요'] },
                { id: 'fix', x: 315, y: 115, w: 225, h: 185, tone: 'blue', pulse: true, title: '3대 해결 전략', sub: '목적에 따라 선택', badge: 'REMEDIES', badgeTone: 'blue', lines: ['1. 대표 변수 1개만 유지 (단순·명확)', '2. 비율 변수 변환:', '   방문수 + (페이지뷰/방문수)', '3. Ridge(L2) / PCA 직교 변환', '4. 더미 변수 drop_first=True'] },
                { id: 'ok', x: 600, y: 115, w: 190, h: 185, tone: 'green', title: '안정된 비즈니스 모델', sub: '모든 변수 VIF < 2.5 달성', badge: 'STABLE β', badgeTone: 'green', lines: ['• 방문수 β = +2,800 (p<0.001)', '• 페이지/방문 β = +950', '• 도메인 상식과 완벽 일치'] }
              ],
              wires: [
                { id: 'v1', d: 'M 139 195 L 139 225', style: 'bad' },
                { id: 'v2', d: 'M 254 300 L 315 235', style: 'normal', label: '처방', labelX: 285, labelY: 282 },
                { id: 'v3', d: 'M 540 208 L 600 208', style: 'ok', label: '재적합', labelX: 570, labelY: 194 }
              ],
              packets: [
                { wire: 'v1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'v2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'v3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-7-2-churn-roi',
        unit: '7-2',
        title: '이탈 예측·업셀링 분류 모델과 임계치 최적화(ROI)',
        subtitle: '정확도 95% 깡통 모델을 걸러내는 Precision·Recall·PR-AUC와 쿠폰 손익으로 최적 컷오프(Threshold) 찾기',
        tags: [
          { text: '분류 모델링', tone: 'violet' },
          { text: 'ROI 임계치', tone: 'mint' }
        ],
        goals: [
          '클래스 불균형(이탈률 5%) 환경에서 Accuracy 95%의 함정을 피하고 Precision·Recall·PR-AUC를 선택하는 법 이해',
          '기본 확률 임계치 0.50을 버리고, [방어 이익 vs 쿠폰 비용] 비용행렬로 순이익 최대화 임계치 산출',
          '단순 이탈 확률이 아니라 "쿠폰을 줬을 때 마음이 돌아서는 고객"을 겨냥하는 업리프트(Uplift) 관점 입문'
        ],
        legend: [
          { kind: 'bad', label: '정확도(Accuracy) 착시' },
          { kind: 'data', label: '예측 확률 p̂ 스코어링' },
          { kind: 'ok', label: 'ROI 최대 임계치 τ*' }
        ],
        steps: [
          {
            short: '불균형 데이터의 평가지표 (PR-AUC)',
            badge: '평가 핵심',
            badgeTone: 'amber',
            title: '이탈 고객이 5%뿐인 서비스에서 "모두 잔존"이라 찍으면 정확도가 95%지만 회사는 망합니다',
            body: '<p>이탈 예측(이탈 5%), 사기 탐지(사기 0.2%), 업셀링 전환(전환 3%)처럼 실무 분류 문제의 대부분은 극심한 <span class="term">클래스 불균형(Class Imbalance)</span> 상태입니다. 이때 <b>정확도(Accuracy)</b>는 소수 클래스를 단 1명도 못 잡아도 95% 이상 나오므로 절대 쓰면 안 됩니다.</p><p>대신 <span class="term">정밀도(Precision: 이탈이라 찍은 중 진짜 이탈 비율 → 쿠폰 낭비 방어)</span>와 <span class="term">재현율(Recall: 진짜 이탈 중 우리가 잡은 비율 → 놓친 손실 방어)</span>을 함께 봅니다. 불균형이 극심할수록 ROC-AUC보다 소수 클래스 성능에 민감한 <span class="term">PR-AUC(Precision-Recall AUC)</span>를 주 평가지표로 써야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'Precision vs Recall 어디에 무게를 둘까?',
              text: '① VIP 이탈 방어용 3,000원 쿠폰 발송: 놓치면 LTV 30만 원 손실이므로 Recall(재현율) 우선! ② 고객 계정을 정지시키는 FDS 차단: 억울한 정상 고객 정지(FP) 피해가 막대하므로 Precision(정밀도) 우선!'
            },
            glossary: [
              {
                term: '정밀도 (Precision) vs 재현율 (Recall)',
                easy: '정밀도는 모델이 "맞다"고 고른 것 중 진짜 정답 비율(TP/(TP+FP)), 재현율은 전체 진짜 정답 중 모델이 찾아낸 비율(TP/(TP+FN))입니다.',
                analogy: '그물로 물고기를 잡을 때 그물 안에 쓰레기 없이 물고기만 가득한 비율이 정밀도, 바다의 물고기 중 놓치지 않고 잡은 비율이 재현율입니다.',
                examTip: '정밀도와 재현율은 트레이드오프 관계이며, 둘의 조화평균이 F1-Score, 가중 조화평균이 Fβ-Score입니다.'
              },
              {
                term: 'PR-AUC (Precision-Recall Area Under Curve)',
                easy: '임계치를 바꿀 때의 정밀도와 재현율 곡선 아래 면적으로, 소수 클래스(이탈·사기)가 극소수일 때 ROC-AUC보다 훨씬 정직한 평가지표입니다.',
                analogy: '사기 0.1% 데이터에서 정상 99.9%를 잘 맞추면 ROC-AUC는 0.98로 부풀려지지만, PR-AUC는 사기 탐지 실력만 냉정하게 채점합니다.',
                examTip: 'PR-AUC의 무작위 기준선(Baseline)은 0.5가 아니라 "소수 클래스 비율(예: 이탈률 0.05)"입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '불균형 이탈/사기 모델에서 Accuracy(95%)로 모델 성능 오판' },
              { type: 'add', text: 'PR-AUC · Precision@TopK · Recall 중심으로 비즈니스 손실 구조 반영 평가' }
            ],
            paper: '<b>참고 문헌:</b> Takaya Saito & Marc Rehmsmeier (2015), <i>The Precision-Recall Plot Is More Informative than the ROC Plot</i>, PLOS ONE',
            hud: [
              { label: 'Accuracy 95%', value: '이탈 0명 탐지 깡통모델!', level: 'bad' },
              { label: '정밀도 (Precision)', value: '쿠폰 낭비(FP) 방어', level: 'good' },
              { label: '재현율 (Recall)', value: '이탈 놓침(FN) 방어', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'imb', x: 24, y: 115, w: 195, h: 185, tone: 'amber', title: '불균형 데이터 (10,000명)', sub: '잔존 9,500명 vs 이탈 500명(5%)', badge: 'IMBALANCED', badgeTone: 'amber', lines: ['• 깡통 모델: 전원 "잔존" 예측', '• Accuracy = 95.0% (착시!)', '• Recall = 0.0% (완전 실패)'] },
                { id: 'cm', x: 285, y: 40, w: 230, h: 155, tone: 'blue', pulse: true, title: '혼동행렬 4대 비용 구조', sub: '모든 오류의 돈(원) 가치가 다름', badge: 'CONFUSION', badgeTone: 'blue', lines: ['• TP: 진짜 이탈 포착 (+LTV 방어)', '• FP: 잔존자에 쿠폰 낭비 (-비용)', '• FN: 이탈 놓침 (-LTV 전액 손실)', '• TN: 정상 잔존 (0원)'] },
                { id: 'pr', x: 285, y: 225, w: 230, h: 150, tone: 'violet', title: 'ROC-AUC vs PR-AUC', sub: '소수 클래스(5%) 정밀 평가', badge: 'PR-AUC', badgeTone: 'violet', lines: ['• ROC는 TN(9,500명)에 둔감해 낙관적', '• PR-AUC는 TP·FP·FN만 집중 채점', '• 상위 10% 타깃: Precision@Top10%'] },
                { id: 'dec', x: 580, y: 115, w: 210, h: 185, tone: 'green', title: '비즈니스 맞춤 지표 선택', sub: '비용 비대칭성 반영', badge: 'ALIGNED', badgeTone: 'green', lines: ['• 이탈방어(FN 비쌈) → Recall↑', '• 계정차단(FP 비쌈) → Precision↑', '• CRM 예산 한정 → Lift@Top10%'] }
              ],
              wires: [
                { id: 'c1', d: 'M 219 175 L 285 118', style: 'normal' },
                { id: 'c2', d: 'M 219 240 L 285 300', style: 'normal' },
                { id: 'c3', d: 'M 515 118 L 580 175', style: 'ok' },
                { id: 'c4', d: 'M 515 300 L 580 240', style: 'ok' }
              ],
              packets: [
                { wire: 'c1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'c2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'c3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '비즈니스 ROI 임계치(Threshold) 최적화',
            badge: '시니어 실무 꽃',
            badgeTone: 'green',
            title: 'scikit-learn 기본값 predict(0.50)을 그대로 쓰면, 수익의 절반을 바닥에 흘립니다',
            body: '<p>분류 모델의 출력은 0/1이 아니라 <code>predict_proba()</code>가 내뱉는 <b>이탈 확률 <code>p̂</code> (0~1)</b>입니다. <code>model.predict()</code>는 임의로 <code>0.50</code>을 기준으로 자르지만, 실제 비즈니스에서는 <b>쿠폰 비용(C = 1만 원)</b>과 <b>이탈 방어 성공 시 지키는 LTV(V = 20만 원, 방어율 30% → 기대이익 6만 원)</b>가 크게 비대칭입니다.</p><p>기대 순이익 공식은 <code>p̂ × (방어 기대이익 6만 원) - (쿠폰 비용 1만 원) > 0</code>이므로, <b>최적 임계치 <code>τ* = 1만 / 6만 = 0.167 (16.7%)</code></b>이 됩니다! 확률 0.50이 아니라 <b>0.17 이상인 고객에게 쿠폰을 보내야 회사 순이익이 극대화</b>됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '확률 보정(Calibration) + 업리프트 모델링(Uplift)',
              text: 'ROI 임계치 공식을 쓰려면 모델의 출력 확률 p̂이 실제 빈도와 일치하도록 Calibration(Isotonic/Platt) 점검이 필수입니다. 더 나아가 "쿠폰을 안 줘도 남을 사람"과 "쿠폰을 줘도 떠날 사람"을 걸러내고 "쿠폰 덕분에 남을 사람(Persuadables)"만 타깃하는 것이 Uplift Modeling입니다.'
            },
            glossary: [
              {
                term: '임계치 최적화 (Threshold Tuning)',
                easy: '모델의 예측 확률 컷오프를 기본 0.50에 고정하지 않고, 오탐 비용과 정탐 이익을 반영한 기대 순이익이 최대가 되는 지점(τ*)으로 이동시키는 작업입니다.',
                analogy: '화재 대피 경보를 "불일 확률 50% 이상"이 아니라 "5%만 넘어도(생명 피해가 훨씬 크므로)" 울리도록 민감도를 맞추는 것과 같습니다.',
                examTip: '검증 데이터(Validation Set)에서 0.05~0.95까지 0.01 단위로 순이익 곡선을 그려 최고점 τ*를 찾으면 모델 교체 없이도 ROI가 2배 뜁니다.'
              },
              {
                term: '업리프트 모델링 (Uplift Modeling / CATE)',
                easy: '단순 이탈 확률이 아니라 "처치(쿠폰)를 줬을 때와 안 줬을 때의 잔존 확률 증가분(P(Y|T=1) - P(Y|T=0))"을 직접 예측하는 인과+ML 기법입니다.',
                analogy: '쿠폰을 보내면 오히려 알림 피로로 탈퇴하는 "잠자는 개(Sleeping Dogs)"를 피하고 "설득 가능군(Persuadables)"만 정조준합니다.',
                examTip: 'A/B 테스트로 수집한 무작위 쿠폰 실험 데이터가 있다면 T-Learner나 Causal Forest로 업리프트 모델을 바로 학습할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'del', text: 'model.predict() 기본 임계치 0.50 무비판적 사용' },
              { type: 'add', text: '비용-편익 행렬 기반 기대 순이익 곡선으로 최적 임계치 τ* 도출' }
            ],
            paper: '<b>참고 문헌:</b> Foster Provost & Tom Fawcett (2013), <i>Data Science for Business</i>, Ch. 7–8 (Expected Value & Thresholds)',
            hud: [
              { label: '기본 컷오프 (0.50)', value: '기회손실 큼 (낮은 수익)', level: 'warn' },
              { label: '최적 컷오프 (0.17)', value: '비용/이익 균형 → ROI 최대', level: 'good' },
              { label: '심화 도약', value: 'Uplift (Persuadables 타깃)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'prob', x: 24, y: 115, w: 195, h: 185, tone: 'blue', title: 'XGBoost / LightGBM', sub: 'Calibration 검증된 이탈확률 p̂', badge: 'PREDICT_PROBA', badgeTone: 'blue', lines: ['• 유저 A: p̂ = 0.62', '• 유저 B: p̂ = 0.24', '• 유저 C: p̂ = 0.08', '• 0.50 기준이면 B를 놓침!'] },
                { id: 'roi', x: 285, y: 40, w: 300, h: 340, tone: 'green', pulse: true, title: '임계치(τ)별 캠페인 예상 순이익 곡선', sub: '비용 1만원 vs 방어이익 6만원 → τ*=0.17에서 최고 수익!', badge: 'PROFIT CURVE', badgeTone: 'green', chart: { type: 'equity', series: [{ label: '예상 순이익 (τ=0.17 피크, τ=0.50 대비 +85%)', color: '#10b981', points: [-20, 45, 92, 84, 68, 50, 32, 12] }, { label: '손익분기선 (0원)', color: '#94a3b8', dashed: true, points: [0, 0, 0, 0, 0, 0, 0, 0] }] } },
                { id: 'act', x: 615, y: 115, w: 175, h: 185, tone: 'violet', title: 'CRM 자동 집행', sub: 'p̂ ≥ 0.17 타깃 추출', badge: 'MAX ROI', badgeTone: 'violet', lines: ['• 10% 홀드아웃 대조군 유지', '• 순증 매출 검증', '• 다음 단계: Uplift 고도화'] }
              ],
              wires: [
                { id: 't1', d: 'M 219 208 L 285 208', style: 'normal', label: 'p̂ 스코어', labelX: 252, labelY: 194 },
                { id: 't2', d: 'M 585 208 L 615 208', style: 'ok' }
              ],
              packets: [
                { wire: 't1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 't2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-7-3-clustering-pca',
        unit: '7-3',
        title: 'K-Means · 계층적 군집 · PCA 차원 축소 세그멘테이션',
        subtitle: '정답 라벨 없는 고객 행동 데이터에서 숨겨진 페르소나를 발견하고, 마케팅이 바로 쓸 수 있게 명명하는 법',
        tags: [
          { text: '군집분석', tone: 'violet' },
          { text: 'PCA 차원축소', tone: 'blue' }
        ],
        goals: [
          '거리 기반 군집(K-Means) 전 로그 변환 + StandardScaler 스케일링이 절대 필수인 이유 이해',
          '엘보우(Elbow) · 실루엣 계수(Silhouette) + 비즈니스 실행 가능성으로 최적 군집 수 K 결정',
          'PCA(주성분분석)로 고차원 상관 피처를 압축 시각화하고, 군집별 페르소나 프로파일링 완성'
        ],
        legend: [
          { kind: 'data', label: '스케일링 · PCA 압축' },
          { kind: 'meta', label: 'K-Means · 계층 군집' },
          { kind: 'ok', label: '실행 가능한 페르소나' }
        ],
        steps: [
          {
            short: 'K-Means 전처리 & 최적 K 선정',
            badge: '비지도 세그멘테이션',
            badgeTone: 'violet',
            title: '스케일링 없이 K-Means를 돌리면 "결제 금액(100만)"이 "방문 횟수(5회)"를 20만 배 압도합니다',
            body: '<p><span class="term">K-Means 군집화</span>는 데이터 점들 사이의 <b>유클리드 거리</b>를 계산해 가장 가까운 중심점(Centroid) K개로 묶는 비지도학습입니다. 만약 <b>결제액(0~10,000,000원)</b>과 <b>월 방문일(1~30일)</b>을 그대로 넣으면 거리 계산의 99.99%가 결제액만으로 결정되어 방문 횟수는 완전히 무시됩니다.</p><p>따라서 반드시 <b>① 우편향 변수 <code>log1p</code> 변환 → ② <code>StandardScaler</code>(평균 0, SD 1) 표준화</b>를 거친 뒤 군집화합니다. 군집 수 <code>K</code>는 군집 내 거리 합(WCSS)이 꺾이는 <b>엘보우(Elbow)</b>와 군집 분리도를 재는 <span class="term">실루엣 계수(Silhouette Score, -1~1)</span>를 참고하되, 최종적으로는 <b>"마케팅 팀이 실제로 다르게 대우할 수 있는 수(보통 4~6개)"</b>로 확정합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'K-Means의 2가지 약점과 대안',
              text: '① K-Means는 평균 중심점을 쓰므로 극단 이상치 1명에 중심이 크게 끌려갑니다(사전 캡핑 필수). ② 둥근 구(Sphere) 모양 군집만 잘 잡으므로, 복잡한 밀도 패턴이나 이상치 자동 분리가 필요하면 DBSCAN이나 계층적 군집(Ward Linkage)을 병행하세요.'
            },
            glossary: [
              {
                term: 'K-Means 군집화',
                easy: '데이터를 K개의 중심점(Centroid) 기준으로 가장 가까운 그룹에 배정하고 중심점을 갱신하는 과정을 수렴할 때까지 반복하는 비지도 분류 기법입니다.',
                analogy: '신도시에 K개의 편의점 위치를 잡을 때, 주민들과의 평균 거리가 가장 짧아지도록 매장 위치를 반복 이동해 구역을 나누는 것과 같습니다.',
                examTip: '초기 중심점에 따라 결과가 달라지므로 `init="k-means++"`와 `n_init=10`, `random_state=42`를 고정해 재현성을 확보합니다.'
              },
              {
                term: '실루엣 계수 (Silhouette Score)',
                easy: '각 데이터가 자기 군집 내부와는 얼마나 가깝고(응집도), 가장 가까운 이웃 군집과는 얼마나 떨어져 있는지(분리도)를 -1~+1로 채점한 지표입니다.',
                analogy: '+1에 가까울수록 "우리 반 친구들과는 꼭 붙어 있고 다른 반과는 확실히 구분되는" 깔끔한 분반입니다.',
                examTip: '실루엣 점수가 K=2에서 가장 높더라도, 비즈니스적으로 2그룹은 너무 거칠다면 실루엣이 준수한 K=4~5를 선택하는 것이 실무 정석입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'K-Means 전 log1p 변환 → 이상치 캡핑 → StandardScaler 표준화 필수 적용' },
              { type: 'add', text: 'Elbow + Silhouette 지표와 마케팅 실행 가능성(4~6개 페르소나) 결합해 K 선정' }
            ],
            paper: '<b>참고 문헌:</b> Gareth James et al. (2023), <i>ISLP</i>, Ch. 12.4 (K-Means & Hierarchical Clustering)',
            hud: [
              { label: '필수 전처리', value: 'log1p + StandardScaler', level: 'good' },
              { label: 'K 선정 기준', value: '실루엣 + 실행 가능성(4~6)', level: 'good' },
              { label: '주의 사항', value: '이상치 사전 캡핑 필수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'raw', x: 24, y: 115, w: 195, h: 185, tone: 'amber', title: '원시 고객 피처', sub: '금액(만) · 빈도(회) · 최근성(일)', badge: 'DIFF SCALE', badgeTone: 'amber', lines: ['• 단위 차이 100만 배 존재', '• 극단 고래 유저 포함', '• 그대로 K-Means 시 실패'] },
                { id: 'pre', x: 280, y: 115, w: 215, h: 185, tone: 'blue', pulse: true, title: '전처리 파이프라인', sub: 'log1p → P99 Clip → StandardScaler', badge: 'SCALING', badgeTone: 'blue', lines: ['• 모든 변수 평균 0, SD 1 통일', '• 유클리드 거리 공정성 확보', '• 모든 행동 축이 동등하게 반영'] },
                { id: 'km', x: 555, y: 45, w: 235, h: 145, tone: 'violet', title: 'K-Means++ / 계층적 군집', sub: 'K=2..10 탐색 (Elbow + Silhouette)', badge: 'CLUSTERING', badgeTone: 'violet', lines: ['• K=5에서 실루엣 0.48 + 변곡점', '• 덴드로그램으로 계층 구조 교차 확인'] },
                { id: 'per', x: 555, y: 225, w: 235, h: 145, tone: 'green', title: '5대 실행 페르소나', sub: '마케팅·프로덕트 액션 직결', badge: 'ACTIONABLE', badgeTone: 'green', lines: ['• C1: 고빈도 생필품 단골', '• C2: 세일 헌터(할인 반응↑)', '• C3: 주말 고가 탐색자 등'] }
              ],
              wires: [
                { id: 'k1', d: 'M 219 208 L 280 208', style: 'normal', label: '표준화', labelX: 250, labelY: 194 },
                { id: 'k2', d: 'M 495 170 L 555 118', style: 'normal' },
                { id: 'k3', d: 'M 672 190 L 672 225', style: 'ok', label: '프로파일링', labelX: 710, labelY: 210 }
              ],
              packets: [
                { wire: 'k1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'k2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'k3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'PCA 차원 축소 & 군집 프로파일링',
            badge: '고차원 해석',
            badgeTone: 'green',
            title: '30개 행동 지표를 2~3개의 핵심 축(PCA)으로 압축해 눈으로 검증하고, 쉬운 이름으로 명명하세요',
            body: '<p>고객 행동 변수가 30개로 늘어나면 변수끼리 상관도 겹치고 고차원 거리 왜곡(차원의 저주)이 심해집니다. <span class="term">주성분분석(PCA, Principal Component Analysis)</span>은 데이터의 분산(정보량)을 가장 많이 보존하는 서로 직교하는 새 축(PC1, PC2, ...)을 찾아 30차원을 <b>누적 설명 분산 80% 이상의 3~5개 축</b>으로 압축합니다.</p><p>군집화가 끝나면 분석가의 진짜 실력은 <b>프로파일링(Profiling)</b>에서 드러납니다. "Cluster 2는 PC1=+1.8, PC2=-0.9"라고 보고하면 현업이 못 알아듣습니다. 반드시 <b>원래 단위(월 주문수, 평균 객단가, 쿠폰 사용률)로 복원한 레이더/히트맵 표</b>를 만들고 <b>"주말 고단가 탐험형"</b>처럼 직관적인 페르소나 이름과 맞춤 CRM 액션을 붙여야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'PCA 해석 팁: 적재량(Loading) 확인',
              text: '`pca.components_`의 가중치(Loading)를 보면 PC1이 "전반적 구매 활동량(금액·빈도·방문)", PC2가 "할인 민감도 vs 정가 선호도"처럼 비즈니스 의미를 갖는 축임을 해석할 수 있습니다. 2D 산점도(PC1 vs PC2)에 군집 색을 입혀 분리도를 시각 검증하세요.'
            },
            glossary: [
              {
                term: 'PCA (주성분분석, Principal Component Analysis)',
                easy: '상관이 얽힌 수많은 변수를 정보 손실이 최소화되도록 서로 독립(직교)인 소수의 새로운 축(주성분)으로 압축하는 차원 축소 기법입니다.',
                analogy: '3D 입체 찻주전자를 가장 모양이 잘 드러나는 각도에서 2D 그림자(사진)로 찍어 본질을 한눈에 보는 것과 같습니다.',
                examTip: 'PCA 역시 분산(거리) 기반이므로 실행 전 반드시 `StandardScaler` 표준화를 거쳐야 큰 단위 변수가 PC1을 독식하지 않습니다.'
              },
              {
                term: '설명 분산 비율 (Explained Variance Ratio)',
                easy: '각 주성분(PC1, PC2...)이 원본 전체 데이터 정보량(분산)의 몇 %를 담고 있는지 나타내는 비율입니다.',
                analogy: '30개 과목 성적을 3개 종합 지수로 압축했는데 전체 변동의 85%를 설명한다면, 15%만 잃고 복잡도를 1/10로 줄인 셈입니다.',
                examTip: '실무에서는 누적 설명 분산 비율이 보통 75~85%에 도달하는 지점(Scree Plot)에서 주성분 개수를 결정합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '30개 고차원 행동 피처 → PCA(누적 분산 80%) 압축 후 K-Means + 2D 산점도 검증' },
              { type: 'add', text: '군집별 원래 단위 요약표·히트맵 작성 및 현업 직관형 페르소나 명명' }
            ],
            paper: '<b>참고 문헌:</b> Gareth James et al. (2023), <i>ISLP</i>, Ch. 12.2 (Principal Components Analysis)',
            hud: [
              { label: 'PCA 목표', value: '누적 분산 ≥ 80% 압축', level: 'good' },
              { label: '시각 검증', value: 'PC1 vs PC2 2D 군집 분리', level: 'good' },
              { label: '보고 핵심', value: '원래 단위 프로파일링 명명', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'hi', x: 24, y: 115, w: 195, h: 185, tone: 'blue', title: '30차원 행동 데이터', sub: '상관 높은 30개 피처 혼재', badge: '30 DIMS', badgeTone: 'blue', lines: ['• 클릭·조회·장바구니·쿠폰', '• 앱체류·리뷰·카테고리 비중', '• 차원의 저주 · 시각화 불가'] },
                { id: 'pca', x: 285, y: 115, w: 220, h: 185, tone: 'violet', pulse: true, title: 'PCA 직교 압축 (4개 축)', sub: '누적 설명 분산 84% 보존', badge: 'PCA 30→4', badgeTone: 'violet', lines: ['• PC1(46%): 총 구매 활동량', '• PC2(21%): 할인/쿠폰 민감도', '• PC3(11%): 모바일/심야 비중', '• PC4(6%):  신상품 얼리어답터'] },
                { id: 'prof', x: 570, y: 115, w: 220, h: 185, tone: 'green', title: '원단위 페르소나 리포트', sub: '군집별 평균 복원 + CRM 전략', badge: 'PERSONA MAP', badgeTone: 'green', lines: ['• C1 "정가 충성 VIP" → 신상 선공개', '• C2 "쿠폰 사냥꾼" → 묶음 할인', '• C3 "심야 탐색족" → 밤 10시 푸시', '• 현업이 즉시 실행 가능한 산출물'] }
              ],
              wires: [
                { id: 'p1', d: 'M 219 208 L 285 208', style: 'normal', label: '직교 투영', labelX: 252, labelY: 194 },
                { id: 'p2', d: 'M 505 208 L 570 208', style: 'ok', label: '군집+복원', labelX: 538, labelY: 194 }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-7-4-timeseries-forecast',
        unit: '7-4',
        title: '시계열 수요 예측: 추세·계절성 분해 & Prophet / ARIMA',
        subtitle: '재고·트래픽·매출 예측에서 미래 누수를 막는 검증법과 ARIMA vs Prophet 실무 선택 공식',
        tags: [
          { text: '시계열 예측', tone: 'blue' },
          { text: 'Prophet · ARIMA', tone: 'mint' }
        ],
        goals: [
          '시계열을 추세(Trend) · 계절성(Seasonality) · 잔차(Residual)로 분해(STL)하고 구조 파악',
          '랜덤 K-Fold가 미래 정보를 과거에 유출하는 이유와 시계열 전용 TimeSeriesSplit 교차검증 이해',
          '자기상관 중심 ARIMA와 휴일·변곡점 중심 Prophet의 강점 비교 및 MAPE vs WAPE 평가지표 선택'
        ],
        legend: [
          { kind: 'bad', label: '랜덤 분할 미래 누수' },
          { kind: 'data', label: '추세·계절·휴일 분해' },
          { kind: 'ok', label: '전진 검증 (Time Split)' }
        ],
        steps: [
          {
            short: '시계열 분해 & 미래 누수 차단',
            badge: '시계열 기초',
            badgeTone: 'blue',
            title: '시계열 데이터에 랜덤 K-Fold를 쓰면 "내일 매출을 보고 어제 매출을 맞히는" 사기 시험이 됩니다',
            body: '<p>매출·주문량·트래픽 같은 시계열은 크게 <b>추세(Trend: 장기 성장 방향) + 계절성(Seasonality: 요일·월별 반복 파동) + 휴일/이벤트(Holidays) + 잔차(Residual: 예측 불가 노이즈)</b>로 분해됩니다. Python <code>statsmodels.tsa.seasonal.STL</code>로 먼저 분해해 보면 데이터의 뼈대가 한눈에 보입니다.</p><p>검증 시 가장 치명적인 실수는 일반 ML처럼 <b>랜덤 셔플(K-Fold)</b>로 Train/Test를 나누는 것입니다. 시계열은 반드시 <b>과거로 학습해 미래만 평가하는 <span class="term">시계열 전진 분할(TimeSeriesSplit / Rolling Origin)</span></b>을 써야 실제 운영 성능과 일치합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '덧셈(Additive) 분해 vs 곱셈(Multiplicative) 분해',
              text: '매출이 2배 성장했는데 연말 성수기 진폭도 함께 2배 커진다면 "곱셈(Multiplicative)" 구조입니다. 이때는 `log(Y)` 변환 후 덧셈 모델을 쓰거나 Prophet에서 `seasonality_mode="multiplicative"`를 선택해야 오차가 크게 줄어듭니다.'
            },
            glossary: [
              {
                term: '시계열 분해 (Decomposition: Trend · Seasonality · Residual)',
                easy: '시간 흐름 데이터를 장기 방향성(추세), 주기적 반복 패턴(계절성), 나머지 무작위 잡음(잔차)으로 쪼개어 진단하는 기법입니다.',
                analogy: '아이스크림 매출에서 매년 오르는 인기(추세)와 여름마다 치솟는 패턴(계절성)을 분리해 보는 것과 같습니다.',
                examTip: '분해 후 남은 잔차(Residual)에 여전히 패턴이나 급등 스파이크가 보인다면 누락된 프로모션·장애 이벤트가 있다는 단서입니다.'
              },
              {
                term: 'TimeSeriesSplit (롤링 전진 검증)',
                easy: '시간 순서를 절대 섞지 않고 [1~6월 학습 → 7월 검증], [1~7월 학습 → 8월 검증] 식으로 과거에서 미래로 창을 밀어가며 검증하는 방식입니다.',
                analogy: '시험 전날 내일 신문을 미리 훔쳐보지 않고, 오직 어제까지의 기록만으로 내일을 맞히는 공정한 모의고사입니다.',
                examTip: '모든 피처(이동평균, 표준화 스케일러)도 반드시 현재 시점 이전(Past-only) 데이터로만 계산해야 누수(Leakage)가 없습니다.'
              }
            ],
            changes: [
              { type: 'del', text: '시계열 예측에 랜덤 train_test_split / KFold 적용 → 미래 정보 유출' },
              { type: 'add', text: 'STL 분해(덧셈/곱셈 판단) + TimeSeriesSplit 롤링 전진 검증 표준화' }
            ],
            paper: '<b>참고 문헌:</b> Rob J. Hyndman & George Athanasopoulos (2021), <i>Forecasting: Principles and Practice (FPP3)</i>, Ch. 3 & 5',
            hud: [
              { label: '시계열 뼈대', value: '추세 + 계절 + 휴일 + 잔차', level: 'good' },
              { label: '랜덤 K-Fold', value: '미래 누수 (절대 금지!)', level: 'bad' },
              { label: '표준 검증', value: 'TimeSeriesSplit 전진평가', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'stl', x: 24, y: 40, w: 365, h: 345, tone: 'blue', title: '시계열 3요소 분해 (STL)', sub: '원시 매출 = 추세 + 요일/연간 계절성 + 잔차', badge: 'DECOMPOSE', badgeTone: 'blue', lines: ['1. 추세 (Trend):', '   → 연 +25% 완만한 성장 궤적', '', '2. 다중 계절성 (Seasonality):', '   → 주간(금·토 피크) + 연간(11월 블프 피크)', '', '3. 휴일/이벤트 + 잔차 (Residual):', '   → 설날/추석 이동 명절 + 무작위 오차', '', '※ 진폭이 커지면 Multiplicative 모드 선택!'] },
                { id: 'bad', x: 425, y: 40, w: 365, h: 155, tone: 'red', pulse: 'bad', title: '안티패턴: 랜덤 K-Fold 분할', sub: '화·목으로 학습해 수요일을 맞히는 사기 검증', badge: 'DATA LEAKAGE', badgeTone: 'red', lines: ['• 미래 정보(목요일)가 과거(수요일)로 누수', '• 검증 오차 2%인데 실전 배포 시 28% 폭발!'] },
                { id: 'ok', x: 425, y: 225, w: 365, h: 155, tone: 'green', pulse: true, title: '정석: TimeSeriesSplit (전진 검증)', sub: '과거 구간으로만 학습 → 직후 미래 구간 평가', badge: 'ROLLING ORIGIN', badgeTone: 'green', lines: ['• Fold 1: [1~6월 학습] → [7월 평가]', '• Fold 2: [1~7월 학습] → [8월 평가]', '• Fold 3: [1~8월 학습] → [9월 평가]'] }
              ],
              wires: [
                { id: 'f1', d: 'M 389 118 L 425 118', style: 'bad' },
                { id: 'f2', d: 'M 389 300 L 425 300', style: 'ok' }
              ],
              packets: [
                { wire: 'f1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'f2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'ARIMA vs Prophet & WAPE 평가',
            badge: '실무 모델 선택',
            badgeTone: 'green',
            title: '명절·프로모션이 많은 비즈니스 일매출엔 Prophet/LightGBM, 정교한 단기 자기상관엔 ARIMA',
            body: '<p>전통 통계의 강자 <span class="term">ARIMA(p, d, q)</span>는 차분(d)으로 데이터를 정상화한 뒤 과거 값(AR)과 과거 오차(MA)의 자기상관 구조를 정밀하게 포착합니다. 반면 Meta가 공개한 <span class="term">Prophet</span>은 추세 변곡점(Changepoint) + 다중 계절성(주간/연간) + <b>한국 설/추석·세일 같은 불규칙 휴일 캘린더</b>를 직관적인 덧셈/곱셈 회귀로 모델링해 비즈니스 일별 데이터에 극도로 실용적입니다.</p><p>평가 시 <b>MAPE</b>는 실제 판매량이 0개나 1개인 소량 상품에서 분모가 0에 가까워 오차가 무한대로 터집니다. 따라서 리테일·수요예측 실무에서는 전체 오차 합을 전체 판매량 합으로 나눈 <span class="term">WAPE(가중 절대 백분율 오차)</span>를 표준으로 씁니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '항상 "단순 기준선(Seasonal Naive)"부터 이겨라!',
              text: '복잡한 Prophet이나 딥러닝을 자랑하기 전에 먼저 "지난주 같은 요일 매출을 그대로 예측값으로 쓰는 Seasonal Naive" 기준선의 WAPE를 측정하세요. 고급 모델이 이 1줄짜리 기준선보다 못하다면 피처·휴일·이상치부터 점검해야 합니다.'
            },
            glossary: [
              {
                term: 'ARIMA vs Prophet',
                easy: 'ARIMA는 과거 시점과의 자기상관(AR/MA)을 차분으로 푸는 통계 모형이고, Prophet은 추세 변곡점·다중 계절성·휴일 효과를 직관적으로 더하는 비즈니스 예측 모형입니다.',
                analogy: 'ARIMA가 직전 며칠의 관성을 정밀 추적하는 레이더 기상청이라면, Prophet은 계절 달력·명절·할인 행사표를 한눈에 반영하는 베테랑 MD입니다.',
                examTip: '수천 개 상품(SKU)의 가격·할인율·날씨 등 외부 변수를 동시에 반영할 때는 Lag 피처를 넣은 LightGBM 회귀가 실무 최강자로 많이 쓰입니다.'
              },
              {
                term: 'WAPE (Weighted Absolute Percentage Error)',
                easy: '모든 기간/상품의 절대 오차 합을 실제값 총합으로 나눈 지표(`Σ|실제-예측| / Σ실제`)로, 매출 규모가 큰 핵심 상품에 자연스럽게 가중치를 줍니다.',
                analogy: 'MAPE는 1개 팔린 상품 오차(100%)와 1만 개 팔린 상품 오차(5%)를 똑같이 취급해 왜곡하지만, WAPE는 전체 물량 기준 정확도를 정직하게 보여줍니다.',
                examTip: '0 값이 많은 일별 SKU 수요예측에서 MAPE 대신 WAPE 또는 RMSE/MAE를 쓰는 것이 시니어 감각입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Seasonal Naive 기준선 수립 후 ARIMA · Prophet(휴일 캘린더) · LightGBM 비교' },
              { type: 'mod', text: '0값 폭주 위험이 큰 MAPE 대신 물량 가중 WAPE 지표 채택' }
            ],
            paper: '<b>참고 문헌:</b> Sean J. Taylor & Benjamin Letham (2018), <i>Forecasting at Scale (Prophet)</i>, The American Statistician',
            hud: [
              { label: '기준선(필수)', value: 'Seasonal Naive 먼저 측정', level: 'warn' },
              { label: '휴일/변곡점', value: 'Prophet · LightGBM 강세', level: 'good' },
              { label: '실무 평가지표', value: 'WAPE (0값 폭주 방지)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'base', x: 24, y: 120, w: 185, h: 175, tone: 'neutral', title: '0단계: 기준선', sub: 'Seasonal Naive (전주 동일)', badge: 'BASELINE', badgeTone: 'amber', lines: ['• ŷ(t) = y(t - 7)', '• WAPE = 14.5% 측정', '• 모든 모델은 이 선을', '  반드시 넘어야 채택'] },
                { id: 'ar', x: 270, y: 40, w: 235, h: 105, tone: 'blue', title: '1. SARIMA (통계 모형)', sub: '단기 자기상관·정상성 정밀', badge: 'SHORT-TERM', badgeTone: 'blue', lines: ['• 단기 트래픽·거시지표 강점', '• 다중 계절·불규칙 휴일엔 약함'] },
                { id: 'pr', x: 270, y: 162, w: 235, h: 105, tone: 'green', pulse: true, title: '2. Prophet (비즈니스 표준)', sub: '변곡점 + 주/연 계절 + 명절', badge: 'HOLIDAYS', badgeTone: 'green', lines: ['• 설·추석·프로모션 쉽게 반영', '• 결측·이상치에 매우 강건'] },
                { id: 'lgb', x: 270, y: 284, w: 235, h: 105, tone: 'violet', title: '3. LightGBM (다변량 SKU)', sub: 'Lag + 가격 + 날씨 + 수천 SKU', badge: 'MULTI-SKU', badgeTone: 'violet', lines: ['• 글로벌 모델로 수천 상품 동시 예측', '• 외부 피처(할인율) 반영 최강'] },
                { id: 'eval', x: 565, y: 120, w: 225, h: 175, tone: 'green', title: 'WAPE & 예측구간 보고', sub: 'Σ|y - ŷ| / Σy + 80% 신뢰대역', badge: 'WAPE 7.8%', badgeTone: 'green', lines: ['• 기준선(14.5%) 대비 절반 개선', '• 점예측 + 상한(재고안전) 함께 제시', '• 월 1회 드리프트 재학습'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 170 L 270 92', style: 'normal' },
                { id: 'w2', d: 'M 209 208 L 270 214', style: 'ok' },
                { id: 'w3', d: 'M 209 245 L 270 336', style: 'normal' },
                { id: 'w4', d: 'M 505 214 L 565 208', style: 'ok', label: '최적 채택', labelX: 535, labelY: 196 }
              ],
              packets: [
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
