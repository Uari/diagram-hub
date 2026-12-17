import type { CourseModule } from '@diagram-hub/shared';

export const adpStage2_3: CourseModule[] = [
  {
    id: 'adp-m2',
    code: 'Stage 2',
    title: '[4과목 기초] 수리통계 · 확률분포 · 추정',
    color: '#2563eb',
    lessons: [
      {
        id: 'adp-2-1-sampling-clt',
        unit: '2-1',
        title: '표본추출법(단순·계통·층화·군집) & 중심극한정리(CLT)',
        subtitle: '모집단을 대표하는 4대 확률 표본추출의 원리와 표본평균이 정규분포로 수렴하는 기적',
        tags: [
          { text: '4과목 기초', tone: 'blue' },
          { text: '표본추출', tone: 'mint' }
        ],
        goals: [
          '확률 표본추출 4종(단순랜덤·계통·층화·군집)의 구조적 차이(층 내 동질 vs 군집 내 이질) 완벽 구분',
          '중심극한정리(CLT)와 표본평균의 표준오차(SE = σ / √n) 공식 이해',
          '표본오차(Sampling Error)와 비표본오차(Non-sampling Error) 및 부트스트래핑 개념 파악'
        ],
        legend: [
          { kind: 'data', label: '모집단 표본 추출' },
          { kind: 'signal', label: '반복 표본평균 분포' },
          { kind: 'ok', label: '정규 근사 수렴' }
        ],
        steps: [
          {
            short: '층화추출 vs 군집추출 완벽 구분',
            badge: '표본추출 4종',
            badgeTone: 'blue',
            title: '층화추출은 "각 층 안이 동질적", 군집추출은 "각 군집 안이 이질적"일 때 효율적입니다',
            body: '<p>전수조사가 불가능할 때 모집단의 성질을 정확히 추정하려면 모든 원소가 알려진 확률로 뽑히는 <b>확률 표본추출</b>이 필수입니다. ① <b>단순임의추출</b>(난수표로 무작위), ② <b>계통추출</b>(일정 간격 <code>k</code>마다 추출, 주기성 있으면 편향 위험), ③ <span class="term">층화추출(Stratified)</span>(모집단을 성별·연령처럼 <b>층 내 동질 · 층 간 이질</b>하게 나눈 뒤 <b>모든 층</b>에서 비례 추출), ④ <span class="term">군집추출(Cluster)</span>(지역·학급처럼 <b>군집 내 이질 · 군집 간 동질</b>하게 나눈 뒤 <b>일부 군집만</b> 골라 그 안을 전수/재추출)으로 나뉩니다.</p><p>실기 머신러닝에서 불균형 타깃의 훈련/검증 분할에 쓰는 <code>train_test_split(..., stratify=y)</code>가 바로 층화추출의 직접적 구현입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'ADP 필기 100% 함정 선지: 층화 vs 군집 동질성 반대!',
              text: '층화추출은 "내부 동질 · 외부 이질"(모든 층에서 추출 → 분산 감소, 정확도 최고), 군집추출은 "내부 이질 · 외부 동질"(일부 군집만 선택 → 조사 비용 절감, 정확도는 상대적 낮음)입니다.'
            },
            glossary: [
              {
                term: '층화추출(Stratified Sampling)',
                easy: '모집단을 비슷한 특성을 가진 층(Strata: 예 20대/30대/40대)으로 나눈 뒤, 모든 층에서 비율대로 빠짐없이 뽑아 대표성을 극대화하는 방법입니다.',
                analogy: '전교생 설문을 할 때 1·2·3학년 반마다 인원 비율에 맞춰 빠짐없이 골고루 뽑아 학년 편향을 막는 방식입니다.',
                examTip: '층 내부 분산이 작고(동질) 층 간 분산이 클수록(이질) 단순임의추출보다 추정 오차가 크게 줄어듭니다.'
              },
              {
                term: '군집추출(Cluster Sampling)',
                easy: '모집단을 서로 비슷한 축소판 덩어리(군집: 예 각 지역구)로 나눈 뒤, 몇 개 군집만 무작위로 골라 그 안을 집중 조사해 비용을 아끼는 방법입니다.',
                analogy: '전국 100개 매장을 다 돌기 어려울 때, 고객 구성이 비슷한 5개 매장만 추첨해 방문 조사하는 방식입니다.',
                examTip: '군집추출은 비용 절감이 목적이며, 한 군집 안에는 다양한 사람(이질적)이 골고루 섞여 있어야 모집단을 잘 대표합니다.'
              },
              {
                term: '계통추출(Systematic Sampling)',
                easy: '목록에 번호를 매기고 첫 시작점만 무작위로 고른 뒤 매 k번째(예: 10번, 20번, 30번) 대상을 뽑는 간편한 방법입니다.',
                analogy: '공장 컨베이어 벨트에서 지나가는 제품 중 매 50번째 제품만 꺼내 품질검사를 하는 것과 같습니다.',
                examTip: '데이터 배열에 숨겨진 주기성(예: 7일마다 주말)이 k와 겹치면 심각한 편향(Bias)이 발생한다는 점이 단골 기출입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '확률 표본추출 4종(단순·계통·층화·군집) 구조 및 장단점 비교' },
              { type: 'mod', text: '층화(내부 동질·전체 층 추출·정확도↑) vs 군집(내부 이질·일부 군집 추출·비용↓)' }
            ],
            paper: '<b>핵심 교과서:</b> William G. Cochran (1977), <i>Sampling Techniques (3rd ed.)</i>; K-DATA 《ADP 가이드》 4과목',
            hud: [
              { label: '층화추출', value: '내부 동질 · 모든 층 추출', level: 'good' },
              { label: '군집추출', value: '내부 이질 · 일부 군집 선택', level: 'neutral' },
              { label: '계통 주의', value: '배열 주기성과 k 겹침 금지', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'pop', x: 24, y: 40, w: 185, h: 190, tone: 'neutral', title: '모집단 (Population)', sub: '모수: μ, σ² (미지)', badge: '전수조사 불가', badgeTone: 'blue', lines: ['• 연령·지역·소득 혼재', '• 목표: 최소 오차·비용으로', '  모수 μ를 정확히 추정'] },
                { id: 'str', x: 255, y: 36, w: 255, h: 165, tone: 'green', pulse: true, title: '층화추출 (Stratified)', sub: '층 내 동질 · 층 간 이질', badge: '정확도 최고', badgeTone: 'green', lines: ['• 층 A(20대) → 10% 추출', '• 층 B(30대) → 10% 추출', '• 층 C(40대) → 10% 추출', '• 모든 층 포함 · ML stratify=y'] },
                { id: 'clu', x: 255, y: 222, w: 255, h: 165, tone: 'amber', title: '군집추출 (Cluster)', sub: '군집 내 이질 · 군집 간 동질', badge: '비용 절감', badgeTone: 'amber', lines: ['• 서울/부산/대구 구역 분할', '• 무작위로 2개 구역만 선택', '• 선택된 구역만 전수/재추출', '• 단순임의보다 분산 다소 큼'] },
                { id: 'sys', x: 550, y: 36, w: 242, h: 165, tone: 'blue', title: '계통추출 (Systematic)', sub: '난수 시작 + 매 k번째', lines: ['• 1~k 중 r 선택 → r, r+k…', '• 공정·명부 추출 간편', '• 주의: 배열 주기성 시 편향'] },
                { id: 'err', x: 550, y: 222, w: 242, h: 165, tone: 'violet', title: '표본오차 vs 비표본오차', sub: '표본크기 n 증가 효과', lines: ['• 표본오차: n 커지면 감소 (1/√n)', '• 비표본오차: 설문오류·무응답', '  → n 커져도 줄지 않음(증가 가능)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 110 L 255 110', style: 'ok' },
                { id: 'w2', d: 'M 209 180 L 255 290', style: 'warn' },
                { id: 'w3', d: 'M 510 118 L 550 118', style: 'normal' },
                { id: 'w4', d: 'M 510 304 L 550 304', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'signal', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '중심극한정리(CLT) & 표준오차(SE)',
            badge: '통계 핵심 정리',
            badgeTone: 'green',
            title: '모집단이 아무리 찌그러져 있어도, 표본평균들의 분포는 n≥30이면 종 모양 정규분포가 됩니다',
            body: '<p><span class="term">중심극한정리(Central Limit Theorem)</span>는 현대 추론통계(신뢰구간·t-검정·A/B 테스트)를 떠받치는 기둥입니다. 모집단이 지수분포든 균등분포든(단, 유한한 평균 <code>μ</code>와 분산 <code>σ²</code> 존재), 크기 <code>n</code>인 표본을 독립적으로 뽑아 계산한 <b>표본평균 <code>X̄</code></b>의 분포는 <code>n</code>이 커질수록(통상 <code>n ≥ 30</code>) 정규분포 <code>N(μ, σ²/n)</code>에 근사합니다.</p><p>이때 표본평균 <code>X̄</code>의 표준편차를 <span class="term">표준오차(Standard Error, SE = σ/√n)</span>라고 부릅니다. 표준오차를 <b>절반(1/2)</b>으로 줄이려면 분모 <code>√n</code>이 2배가 되어야 하므로 <b>표본 크기 n을 4배</b> 늘려야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '표준편차(SD) vs 표준오차(SE) 절대 혼동 금지',
              text: '표준편차(SD)는 "개별 데이터 점들이 평균에서 얼마나 흩어져 있는지(n이 커져도 일정)", 표준오차(SE = SD/√n)는 "표본평균 추정치가 얼마나 흔들리는지(n이 커지면 0으로 축소)"를 나타냅니다.'
            },
            glossary: [
              {
                term: '중심극한정리(CLT)',
                easy: '원래 데이터 분포가 정규분포가 아니더라도, 크기 n인 표본을 여러 번 뽑아 평균을 구해 쌓아보면 그 평균들의 분포는 놀랍게도 정규분포(종 모양)가 된다는 정리입니다.',
                analogy: '주사위 1개 눈금은 평평한 균등분포지만, 주사위 30개를 던진 평균을 1,000번 기록해 히스토그램을 그리면 완벽한 종 모양이 됩니다.',
                examTip: '모집단이 심하게 치우친(Skewed) 경우 n=30보다 더 큰 표본이 필요하며, 모집단 분산이 무한대인 코시 분포(Cauchy)에는 CLT가 성립하지 않습니다.'
              },
              {
                term: '표준오차(SE = σ / √n)',
                easy: '표본을 뽑을 때마다 표본평균이 우연히 출렁이는 크기(표본평균의 표준편차)로, 추정 정밀도를 결정하는 핵심 척도입니다.',
                analogy: '여론조사 응답자가 100명일 때보다 400명(4배)일 때 지지율 오차범위가 딱 절반으로 좁혀지는 수학적 근거입니다.',
                examTip: 'ADP 계산 문제에서 "신뢰구간 폭을 1/2로 줄이려면 표본 수를 몇 배 늘려야 하는가?" → 정답은 항상 4배(2²), 1/3로 줄이려면 9배(3²)입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '중심극한정리(CLT): X̄ ~ N(μ, σ²/n) 근사 조건 및 대수의 법칙(LLN)과 구분' },
              { type: 'add', text: '표준오차(SE = σ/√n)와 표본크기 제곱 법칙(오차 1/2 → n 4배) 정립' }
            ],
            paper: '<b>핵심 교과서:</b> Peter Bruce & Andrew Bruce (2020), <i>Practical Statistics for Data Scientists</i> Ch. 2',
            hud: [
              { label: '표본평균 분포', value: 'N(μ, σ²/n) 근사', level: 'good' },
              { label: '표준오차 공식', value: 'SE = σ / √n', level: 'neutral' },
              { label: '오차 절반 조건', value: '표본 수 n을 4배 증가', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'skew', x: 24, y: 46, w: 205, h: 180, tone: 'amber', title: '비정규 모집단', sub: '지수·균등·치우친 분포', badge: '평균 μ · 분산 σ²', badgeTone: 'amber', lines: ['• 개별 데이터 X는 종 모양 X', '• 단, 유한 평균·분산 존재', '• 예: 주문금액, 대기시간'] },
                { id: 'samp', x: 268, y: 46, w: 235, h: 180, tone: 'blue', title: '크기 n 표본 반복 추출', sub: 'X̄1, X̄2, …, X̄k 계산', badge: 'n >= 30 기준', badgeTone: 'blue', lines: ['• 매번 n개 독립 추출(i.i.d)', '• 표본평균 X̄ = (ΣXi)/n', '• 대수의 법칙: n↑ → X̄ → μ'] },
                { id: 'clt', x: 542, y: 46, w: 250, h: 180, tone: 'green', pulse: true, title: '표본평균의 분포 (CLT)', sub: 'X̄ ~ N(μ, σ²/n) 수렴', badge: '정규분포 완성', badgeTone: 'green', lines: ['• 평균: E(X̄) = μ (불편)', '• 표준오차: SE = σ / √n', '• z-검정 · 신뢰구간 공식 근거'] },
                { id: 'boot', x: 65, y: 274, w: 690, h: 112, tone: 'violet', title: '표본이 작거나(n<30) 수식이 복잡한 통계량(중앙값·상관계수)의 표준오차는? → 부트스트래핑(Bootstrap)', sub: '현재 표본에서 복원추출(With Replacement)로 B=1,000~10,000회 재표본화해 분포·신뢰구간을 직접 추정', lines: ['• 주의: 부트스트래핑은 표본 크기를 늘리는 기술이 아니라, 가진 표본으로 추정치의 변동성(SE)을 재는 비모수 리샘플링'] }
              ],
              wires: [
                { id: 'w1', d: 'M 229 136 L 268 136', style: 'normal' },
                { id: 'w2', d: 'M 503 136 L 542 136', style: 'ok', label: 'CLT', labelX: 522, labelY: 120 },
                { id: 'w3', d: 'M 385 226 L 385 274', style: 'normal', label: '소표본 대안', labelX: 432, labelY: 252 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 3, speed: 0.48 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-2-2-distributions',
        unit: '2-2',
        title: '이산 · 연속 확률분포 완전 정복(이항·포아송·정규·t·카이제곱·F)',
        subtitle: '각 분포의 생성 스토리, 평균·분산 공식, 그리고 정규분포에서 파생되는 3대 표본분포(t · χ² · F)의 연결고리',
        tags: [
          { text: '확률분포', tone: 'blue' },
          { text: '4과목 핵심', tone: 'violet' }
        ],
        goals: [
          '이산분포(베르누이·이항·기하·초기하·포아송)의 시행 조건(복원/비복원, 단위시간 희귀사건)과 평균·분산 이해',
          '연속분포(정규·지수·감마)의 성질 — 특히 지수분포의 무기억성(Memoryless Property) 파악',
          '표준정규분포 Z로부터 카이제곱(ΣZ²), t-분포(Z/√(χ²/ν)), F-분포((χ₁²/ν₁)/(χ₂²/ν₂))가 탄생하는 계보 정복'
        ],
        legend: [
          { kind: 'data', label: '이산/연속 모형' },
          { kind: 'signal', label: '표본분포 파생' },
          { kind: 'ok', label: '실기 검정 연결' }
        ],
        steps: [
          {
            short: '이산분포 5종 & 지수분포 무기억성',
            badge: '확률 모형',
            badgeTone: 'blue',
            title: '"몇 번 성공?"은 이항, "단위시간 몇 건?"은 포아송, "다음 사건까지 대기시간?"은 지수분포입니다',
            body: '<p>ADP 필기와 실기 통계 문제의 절반은 지문 속 현상에 맞는 확률분포를 골라 <code>scipy.stats</code>로 확률을 구하는 문제입니다. ① <b>베르누이(p)</b>: 1회 성공/실패, ② <b>이항분포 B(n, p)</b>: 독립 <code>n</code>회 시행의 성공 횟수(평균 <code>np</code>, 분산 <code>np(1-p)</code>), ③ <b>초기하분포</b>: 유한 모집단에서 <b>비복원</b> 추출 시 성공 횟수, ④ <b>기하분포</b>: 첫 성공까지의 시행 횟수, ⑤ <span class="term">포아송분포 Poisson(λ)</span>: 단위 시간/공간당 희귀 사건 발생 횟수(<b>평균 = 분산 = λ</b>).</p><p>연속분포 중 <b>지수분포 Exp(λ)</b>는 포아송 사건과 다음 사건 사이의 <b>대기 시간</b>을 모델링하며, 과거에 얼마나 기다렸든 남은 대기시간 분포가 변하지 않는 <span class="term">무기억성(Memoryless Property)</span>을 가집니다(이산형에서는 기하분포가 유일하게 무기억성 보유).</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'Python scipy.stats 확률분포 4종 필수 메서드',
              text: 'pmf/pdf(특정 값 확률/밀도), cdf(누적확률 P(X<=x)), sf(생존함수 1-cdf = P(X>x)), ppf(분위수/임계값 역함수). 예: stats.poisson.sf(5, mu=3)은 λ=3일 때 6건 이상 발생할 확률입니다.'
            },
            glossary: [
              {
                term: '포아송분포(Poisson Distribution)',
                easy: '1시간 동안 콜센터에 걸려오는 전화 수나 1km 도로의 포트홀 개수처럼 일정 시간/공간에서 드물게 일어나는 사건의 횟수 분포입니다.',
                analogy: '비가 잔잔히 내릴 때 1분 동안 창문 한 칸에 떨어지는 빗방울 개수를 세는 모형입니다.',
                examTip: '평균 E(X)=λ와 분산 Var(X)=λ가 서로 같다는 성질과, 이항분포에서 n이 매우 크고 p가 매우 작을 때 np=λ인 포아송으로 근사된다는 점이 단골 출제됩니다.'
              },
              {
                term: '무기억성(Memoryless Property)',
                easy: 'P(X > s+t | X > s) = P(X > t), 즉 이미 s만큼 기다렸거나 실패했더라도 앞으로 더 기다릴 확률 분포가 처음과 완전히 똑같다는 성질입니다.',
                analogy: '앞면이 나올 때까지 동전을 던질 때(기하분포), 이미 5번 연속 뒷면이 나왔어도 6번째에 앞면이 나올 확률은 여전히 1/2인 것과 같습니다.',
                examTip: '연속분포에서는 "지수분포", 이산분포에서는 "기하분포"가 무기억성을 가지는 대표 분포입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '이산분포(이항·초기하·기하·포아송)와 연속분포(정규·지수·감마) 조건 매핑' },
              { type: 'add', text: 'scipy.stats 핵심 4메서드(pmf/pdf · cdf · sf · ppf) 실기 공식화' }
            ],
            paper: '<b>핵심 교과서:</b> Sheldon Ross (2019), <i>A First Course in Probability</i>; SciPy <code>scipy.stats</code> 공식 문서',
            hud: [
              { label: '포아송 핵심', value: 'E(X) = Var(X) = λ', level: 'good' },
              { label: '무기억성 2종', value: '기하(이산) · 지수(연속)', level: 'warn' },
              { label: '비복원 추출', value: '초기하분포 (Hypergeom)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'bin', x: 24, y: 38, w: 235, h: 168, tone: 'blue', title: '이항 · 초기하 · 기하', sub: '성공/실패 횟수 (이산)', badge: 'Discrete', badgeTone: 'blue', lines: ['• 이항 B(n,p): 복원 n회 성공수', '• 초기하: 비복원 추출 성공수', '• 기하: 첫 성공까지 횟수(무기억)', '• Python: stats.binom.pmf()'] },
                { id: 'poi', x: 292, y: 38, w: 235, h: 168, tone: 'violet', pulse: true, title: '포아송 Poisson(λ)', sub: '단위 시간/공간당 발생 횟수', badge: 'E = Var = λ', badgeTone: 'violet', lines: ['• 희귀 사건 횟수(콜센터·오류)', '• B(n,p)에서 n→∞, p→0 근사', '• 두 독립 포아송 합: λ1+λ2', '• Python: stats.poisson.cdf()'] },
                { id: 'exp', x: 560, y: 38, w: 232, h: 168, tone: 'green', title: '지수 Exp(λ) & 감마', sub: '사건 간 대기 시간 (연속)', badge: '무기억성', badgeTone: 'green', lines: ['• 지수: 다음 1건까지 대기시간', '• 평균 1/λ · 분산 1/λ²', '• 감마: α건 발생할 때까지 시간', '• Python: stats.expon.sf()'] },
                { id: 'api', x: 55, y: 256, w: 710, h: 128, tone: 'sand', title: 'ADP 실기 필수: scipy.stats 확률분포 4대 함수 즉시 변환표', sub: 'pmf / pdf (점확률·밀도)  |  cdf (P(X ≤ x))  |  sf (1 - cdf = P(X > x))  |  ppf (상/하위 분위수 임계값)', badge: '실기 코드 패턴', badgeTone: 'amber', lines: ['• 예) 불량률 p=0.05인 20개 중 불량 3개 이상 확률 = 1 - stats.binom.cdf(2, 20, 0.05) = stats.binom.sf(2, 20, 0.05)', '• 주의: 이산분포에서 P(X >= 3)은 cdf(3)이 아니라 반드시 cdf(2)를 빼야 함(경계값 포함 여부 필수 확인)!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 122 L 292 122', style: 'normal', label: 'n↑ p↓', labelX: 275, labelY: 108 },
                { id: 'w2', d: 'M 527 122 L 560 122', style: 'ok', label: '간격', labelX: 543, labelY: 108 },
                { id: 'w3', d: 'M 409 206 L 409 256', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '정규분포 → χ² · t · F 표본분포 계보',
            badge: '추론통계 3대장',
            badgeTone: 'violet',
            title: '표준정규 Z를 제곱하면 카이제곱(χ²), 모분산 모르면 t, 분산 둘을 나누면 F분포가 태어납니다',
            body: '<p>통계 검정에 쓰이는 3대 연속 표본분포는 모두 표준정규분포 <code>Z ~ N(0, 1)</code>에서 파생됩니다. ① <span class="term">카이제곱분포 χ²(k)</span>: 독립인 표준정규변수 <code>k</code>개의 제곱합(<code>ΣZᵢ²</code>)으로, 0 이상 비대칭이며 <b>분산 추정·적합도/독립성 검정</b>에 쓰입니다(평균 <code>k</code>, 분산 <code>2k</code>).</p><p>② <span class="term">t-분포 t(ν)</span>: 모표준편차 <code>σ</code>를 몰라 표본표준편차 <code>s</code>로 대체할 때 등장(<code>Z / √(χ²/ν)</code>)하며, 정규분포보다 <b>꼬리가 두꺼워(Heavy Tail)</b> 소표본 불확실성을 반영합니다(자유도 <code>ν→∞</code>이면 표준정규로 수렴). ③ <span class="term">F-분포 F(ν₁, ν₂)</span>: 두 독립 카이제곱을 각 자유도로 나눈 비율로, <b>두 집단 등분산 검정과 분산분석(ANOVA)</b>의 심장입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: 't² = F(1, ν) 관계식 암기 포인트',
              text: '자유도가 ν인 t-분포 확률변수를 제곱하면 자유도가 (1, ν)인 F-분포와 정확히 일치합니다. 그래서 2개 집단의 일원 ANOVA(F-검정)와 독립표본 등분산 t-검정은 p-value가 완전히 같습니다!'
            },
            glossary: [
              {
                term: '자유도(Degrees of Freedom, df)',
                easy: '통계량을 계산할 때 제약 조건(예: 표본평균 고정)을 제외하고 실제로 자유롭게 변할 수 있는 값의 개수입니다.',
                analogy: '3개 숫자의 평균이 10(합계 30)으로 고정돼 있으면 앞의 2개는 마음대로 정할 수 있지만 마지막 1개는 자동 결정되므로 자유도가 3-1=2입니다.',
                examTip: '표본분산 s²에서 n이 아닌 n-1로 나누는 이유가 표본평균 X̄라는 제약 1개를 썼기 때문이며, 이를 통해 모분산의 불편추정량이 됩니다.'
              },
              {
                term: '카이제곱분포(χ²) · t-분포 · F-분포 용도 구분',
                easy: '카이제곱은 범주형 빈도/단일 분산 검정, t-분포는 모분산 미지 시 평균 검정, F-분포는 두 분산 비율(등분산·ANOVA·회귀 전체 유의성) 검정에 사용합니다.',
                analogy: '카이제곱은 "표의 빈도 차이", t는 "평균 차이", F는 "흩어짐(분산)의 비율"을 재는 3가지 전용 저울입니다.',
                examTip: '카이제곱분포는 자유도 k가 커질수록 대칭(정규분포)에 가까워지며, 평균은 k, 분산은 2k라는 공식이 자주 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '표준정규 Z → χ²(ΣZ²) → t(Z/√(χ²/ν)) → F((χ₁²/ν₁)/(χ₂²/ν₂)) 파생 계보 완성' },
              { type: 'add', text: 't² = F(1, ν) 등가 관계와 자유도별 형태 변화(t의 두꺼운 꼬리) 정리' }
            ],
            paper: '<b>핵심 교과서:</b> George Casella & Roger L. Berger (2002), <i>Statistical Inference (2nd ed.)</i> Ch. 5',
            hud: [
              { label: '카이제곱 χ²(k)', value: 'ΣZ² · E=k · Var=2k', level: 'neutral' },
              { label: 't-분포 t(ν)', value: 'σ 미지 · 꼬리 두꺼움', level: 'good' },
              { label: 'F-분포 F(ν1,ν2)', value: '분산비 · ANOVA · 회귀 F', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'z', x: 280, y: 36, w: 260, h: 92, tone: 'blue', pulse: true, title: '표준정규분포 Z ~ N(0, 1)', sub: '평균 0 · 분산 1 · 좌우 대칭', badge: '뿌리 분포', badgeTone: 'blue', lines: ['• 68% (±1σ) · 95% (±1.96σ) · 99% (±2.58σ)'] },
                { id: 'chi', x: 30, y: 174, w: 232, h: 196, tone: 'amber', title: '카이제곱 χ²(k) = Σ Zᵢ²', sub: '0 이상 비대칭 · k↑ 정규근사', badge: '빈도 · 분산', badgeTone: 'amber', lines: ['• 평균: k / 분산: 2k', '• 적합도 검정 (분포 일치)', '• 독립성 · 동질성 검정', '• 단일 모분산 구간추정'] },
                { id: 't', x: 294, y: 174, w: 232, h: 196, tone: 'violet', title: 't-분포 t(ν) = Z / √(χ²/ν)', sub: '평균 0 · 정규보다 두꺼운 꼬리', badge: '평균 검정', badgeTone: 'violet', lines: ['• 모분산 σ² 모를 때 필수', '• 자유도 ν = n - 1', '• ν → ∞ 이면 N(0,1) 수렴', '• 단일·독립·대응 t-검정'] },
                { id: 'f', x: 558, y: 174, w: 232, h: 196, tone: 'green', title: 'F-분포 F(ν1, ν2)', sub: '(χ1²/ν1) / (χ2²/ν2) 비율', badge: '분산비 · ANOVA', badgeTone: 'green', lines: ['• 항상 0 이상 오른쪽 꼬리', '• 두 집단 등분산 검정', '• ANOVA (MSB / MSW)', '• 관계식: t(ν)² = F(1, ν)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 330 128 L 146 174', style: 'warn', label: '제곱합 ΣZ²', labelX: 205, labelY: 146 },
                { id: 'w2', d: 'M 410 128 L 410 174', style: 'normal', label: 'σ→s 대체', labelX: 452, labelY: 152 },
                { id: 'w3', d: 'M 490 128 L 674 174', style: 'ok', label: '독립 χ² 비율', labelX: 615, labelY: 146 },
                { id: 'w4', d: 'M 526 272 L 558 272', style: 'ok', label: 't²=F', labelX: 542, labelY: 256 }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 1, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-2-3-estimation-mle',
        unit: '2-3',
        title: '점추정(불편·일치·효율) · 구간추정(신뢰구간)과 최대우도추정(MLE)',
        subtitle: '좋은 추정량의 4대 조건과 "이 데이터가 나올 확률을 최대로 만드는 모수"를 찾는 MLE 원리',
        tags: [
          { text: '추정 이론', tone: 'violet' },
          { text: 'MLE 핵심', tone: 'blue' }
        ],
        goals: [
          '좋은 점추정량의 4대 기준(불편성 · 효율성 · 일치성 · 충분성) 정의와 예시 정확히 구분',
          '최대우도추정(MLE: Maximum Likelihood Estimation)의 로그우도 미분 원리와 최소제곱법(OLS)과의 관계 이해',
          '95% 신뢰구간(Confidence Interval)의 정확한 빈도주의 해석과 구간 폭을 결정하는 3요소(신뢰수준·표준편차·표본수) 파악'
        ],
        legend: [
          { kind: 'data', label: '관측 표본 입력' },
          { kind: 'signal', label: '로그우도 최대화' },
          { kind: 'ok', label: '최적 모수 추정' }
        ],
        steps: [
          {
            short: '좋은 점추정량 4조건 & 최대우도추정(MLE)',
            badge: '수리통계 핵심',
            badgeTone: 'violet',
            title: '최대우도추정(MLE)은 "눈앞의 데이터가 관찰될 가능성(우도)을 극대화하는 모수 θ"를 찾습니다',
            body: '<p>모집단의 진짜 값(모수 <code>θ</code>)을 하나의 숫자로 찍는 것이 <b>점추정</b>입니다. 좋은 추정량의 4대 조건은 ① <b>불편성(Unbiasedness)</b>: 추정량의 기댓값이 참 모수와 일치(<code>E(θ̂) = θ</code>), ② <b>효율성(Efficiency)</b>: 불편추정량 중 분산이 최소(최소분산불편추정량 MVUE), ③ <b>일치성(Consistency)</b>: 표본수 <code>n→∞</code>일 때 추정량이 참 모수에 확률수렴, ④ <b>충분성(Sufficiency)</b>: 표본이 가진 모수 정보를 빠짐없이 요약함입니다.</p><p>로지스틱 회귀·ARIMA·딥러닝의 Cross-Entropy까지 지배하는 <span class="term">최대우도추정(MLE)</span>은 관측된 표본 <code>x₁,…,xₙ</code>이 나올 결합확률(우도함수 <code>L(θ) = Π f(xᵢ|θ)</code>)에 자연로그를 씌워 곱셈을 덧셈으로 바꾼 뒤(<b>로그우도 <code>ℓ(θ)</code></b>), <code>θ</code>로 미분해 0이 되는 지점을 찾는 방법입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '불편추정량(n-1) vs MLE(n) 단골 출제 포인트',
              text: '정규분포 모분산 σ²의 불편추정량은 편차제곱합을 (n-1)로 나눈 s²이지만, 최대우도추정량(MLE)은 n으로 나눈 값(편향 존재, 단 일치추정량!)입니다. MLE는 항상 불편추정량은 아니지만 대표본에서 일치성·점근적 정규성을 갖습니다.'
            },
            glossary: [
              {
                term: '최대우도추정(MLE: Maximum Likelihood Estimation)',
                easy: '이미 관찰된 데이터들이 "가장 그럴법하게(최대 우도로)" 나타날 수 있는 모집단 파라미터(평균, 확률 p 등)를 역으로 찾아내는 추정법입니다.',
                analogy: '동전을 10번 던져 앞면이 8번 나왔다면, 이 결과가 나올 확률을 가장 높게 만드는 동전의 앞면 확률 p=0.8을 추정치로 택하는 원리입니다.',
                examTip: '정규 오차 가정 하에서 선형회귀의 MLE는 최소제곱법(OLS)과 정확히 같은 추정치를 주며, 로지스틱 회귀는 OLS가 아닌 MLE로 계수를 추정합니다.'
              },
              {
                term: '불편성(Unbiased) vs 일치성(Consistent)',
                easy: '불편성은 표본 크기와 무관하게 평균적으로 과녁 정중앙을 맞추는 성질이고, 일치성은 표본 수 n이 무한히 커질수록 추정치가 정답에 딱 붙는 성질입니다.',
                analogy: '불편성은 여러 번 쏜 화살의 평균 위치가 정중앙인 것이고, 일치성은 연습량(n)이 늘수록 화살이 정중앙 한 점에 꽂히는 것입니다.',
                examTip: '평균제곱오차 MSE(θ̂) = 분산 Var(θ̂) + 편향 Bias(θ̂)² 공식은 통계 추정과 머신러닝 편향-분산 트레이드오프에 모두 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '좋은 추정량 4대 조건(불편·효율·일치·충분) 및 MSE = Var + Bias² 분해' },
              { type: 'add', text: '최대우도추정(MLE) 로그우도 ℓ(θ) = Σ log f(xᵢ|θ) 미분 최적화 원리' }
            ],
            paper: '<b>핵심 교과서:</b> Casella & Berger (2002), <i>Statistical Inference</i> Ch. 7; James et al. (2023) <i>ISLP</i>',
            hud: [
              { label: 'MLE 핵심', value: 'log L(θ) 최대화 (미분=0)', level: 'good' },
              { label: 'MSE 분해', value: 'Var(θ̂) + Bias(θ̂)²', level: 'neutral' },
              { label: '주의 함정', value: '분산 MLE(÷n)는 불편 X, 일치 O', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'obs', x: 24, y: 42, w: 175, h: 175, tone: 'blue', title: '관측 표본 데이터', sub: 'x1, x2, …, xn (i.i.d)', badge: '고정된 관측값', badgeTone: 'blue', lines: ['• 동전 10회 중 앞면 8회', '• 분포 가정: f(x | θ)', '• 미지 모수 θ를 탐색'] },
                { id: 'like', x: 230, y: 42, w: 235, h: 175, tone: 'violet', pulse: true, title: '우도 → 로그우도 변환', sub: 'ℓ(θ) = Σ ln f(xᵢ | θ)', badge: '곱셈→덧셈', badgeTone: 'violet', lines: ['• 우도 L(θ) = Π f(xᵢ | θ)', '• 로그 단조증가 → 극대점 동일', '• 언더플로우 방지 · 미분 간편'] },
                { id: 'opt', x: 496, y: 42, w: 296, h: 175, tone: 'green', title: '미분 = 0 → θ̂_MLE 도출', sub: '∂ℓ(θ) / ∂θ = 0 해 계산', badge: '최대우도 추정량', badgeTone: 'green', lines: ['• 이항: p̂ = k/n (예: 0.8)', '• 정규: μ̂ = X̄, σ̂² = Σ(x-X̄)²/n', '• 로지스틱 · ARIMA · 딥러닝 표준'] },
                { id: 'prop', x: 48, y: 266, w: 724, h: 120, tone: 'sand', title: '좋은 추정량의 4대 조건 (ADP 필기 정의 매칭 필수)', sub: '① 불편성 E(θ̂)=θ  |  ② 효율성 Var(θ̂) 최소(MVUE)  |  ③ 일치성 n→∞ 시 θ̂→θ  |  ④ 충분성(정보 손실 0)', badge: '4대 기준', badgeTone: 'amber', lines: ['• 오차 분해: MSE = Var + Bias²  →  약간의 편향(Ridge/Lasso)을 허용해 분산을 크게 줄이면 전체 MSE 감소!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 199 130 L 230 130', style: 'normal' },
                { id: 'w2', d: 'M 465 130 L 496 130', style: 'ok' },
                { id: 'w3', d: 'M 644 217 L 600 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '신뢰구간(CI)의 정확한 해석 & 폭 결정 3요소',
            badge: '구간추정',
            badgeTone: 'blue',
            title: '"95% 신뢰구간"은 모수가 이 구간에 있을 확률 95%가 아니라, 100번 만들면 95개가 참값을 품는다는 뜻입니다',
            body: '<p>점추정치 하나만 제시하면 오차 범위를 알 수 없으므로 <b>구간추정(<span class="term">신뢰구간</span>)</b>을 함께 보고합니다. 모표준편차 미지 시 모평균 <code>μ</code>의 <code>(1-α)</code> 신뢰구간은 <code>X̄ ± t_(α/2, n-1) × (s / √n)</code>입니다.</p><p>ADP 필기에서 가장 자주 나오는 개념 함정은 <b>신뢰구간의 해석</b>입니다. 빈도주의 통계에서 참 모수 <code>μ</code>는 확률변수가 아닌 <b>고정된 상수</b>이고, 매번 표본을 뽑을 때마다 움직이는 쪽이 <b>신뢰구간(하한~상한)</b>입니다. 따라서 "동일 방식으로 95% 신뢰구간을 100번 구축하면 약 95개의 구간이 참 모수 <code>μ</code>를 포함한다"가 정확한 해석입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '신뢰구간 폭(Width)이 좁아지는 조건 vs 넓어지는 조건',
              text: '신뢰구간 폭 = 2 × 임계값(z 또는 t) × (s / √n). ① 신뢰수준↑(95%→99%) → 폭 넓어짐, ② 표준편차(s)↑ → 폭 넓어짐, ③ 표본크기(n)↑ → 폭 좁아짐(정밀도 상승)!'
            },
            glossary: [
              {
                term: '신뢰구간(Confidence Interval)',
                easy: '표본평균을 중심으로 오차한계(Margin of Error)를 좌우로 더해 모수가 있을 범위를 추정한 구간입니다.',
                analogy: '고정된 말뚝(모수 μ)에 고리(신뢰구간)를 100번 던질 때 약 95번은 말뚝에 걸리도록 설계한 고리의 크기입니다.',
                examTip: 'Python 실기에서 모평균 95% 신뢰구간은 <code>stats.t.interval(0.95, df=n-1, loc=mean, scale=stats.sem(x))</code> 한 줄로 정확히 계산됩니다.'
              },
              {
                term: '모비율 신뢰구간 & 필요 표본크기 공식',
                easy: '비율 p̂의 신뢰구간은 p̂ ± z_(α/2) × √(p̂(1-p̂)/n)이며, 허용오차 d 이내로 맞추기 위한 최소 표본수는 n ≥ (z/d)² × p(1-p)입니다.',
                analogy: '대선 출구조사에서 오차범위 ±3%p 이내를 맞추려면 최소 몇 명을 조사해야 하는지 역산하는 공식입니다.',
                examTip: '사전 비율 p를 모를 때는 분산 p(1-p)가 최대(0.25)가 되는 가장 보수적인 값 p=0.5를 대입해 계산합니다(ADP 실기 단골 계산!).'
              }
            ],
            changes: [
              { type: 'add', text: '신뢰구간 공식(모평균 t-구간 · 모비율 z-구간) 및 폭 결정 3요소 정리' },
              { type: 'mod', text: '빈도주의 신뢰구간 해석 함정 교정(고정된 모수 μ vs 확률적으로 움직이는 구간)' }
            ],
            paper: '<b>실기 레퍼런스:</b> SciPy <code>stats.t.interval</code> · <code>statsmodels.stats.proportion.proportion_confint</code>',
            hud: [
              { label: '신뢰수준↑', value: '구간 폭 넓어짐 (정확도↓)', level: 'warn' },
              { label: '표본크기 n↑', value: '구간 폭 좁아짐 (1/√n)', level: 'good' },
              { label: '보수적 p', value: 'p=0.5 대입 → n 최댓값', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'f1', x: 24, y: 40, w: 236, h: 175, tone: 'blue', title: '1. 신뢰수준 (1 - α)', sub: '90% → 95% → 99%', badge: 'z: 1.64 → 1.96 → 2.58', badgeTone: 'blue', lines: ['• 확신을 높일수록 임계값 ↑', '• 결과: 구간 폭이 넓어짐', '• "넓은 그물 = 맞출 확률↑,', '  하지만 정밀도(구체성)↓"'] },
                { id: 'f2', x: 292, y: 40, w: 236, h: 175, tone: 'amber', title: '2. 표본 변동성 (s)', sub: '데이터의 흩어짐 정도', badge: '분자 비례', badgeTone: 'amber', lines: ['• 데이터가 들쭉날쭉(s↑)', '• 결과: 오차한계 ↑, 폭 넓어짐', '• 층화·통제 변수로 분산 감소'] },
                { id: 'f3', x: 560, y: 40, w: 232, h: 175, tone: 'green', pulse: true, title: '3. 표본 크기 (n)', sub: '분모 √n 으로 감소', badge: '정밀도 레버', badgeTone: 'green', lines: ['• 표본 수 n이 4배 → 폭 1/2', '• 오차한계 E = t × (s/√n)', '• 표본수 산출: n = (z·σ/E)²'] },
                { id: 'ci', x: 55, y: 266, w: 710, h: 120, tone: 'violet', title: '신뢰구간과 양측 가설검정의 완벽한 쌍둥이 관계 (Duality)', sub: '95% 신뢰구간이 귀무가설 값(예: μ0=0 또는 차이=0)을 포함하지 않으면 ↔ 유의수준 α=0.05 양측검정에서 H0 기각!', badge: '실기 검산 팁', badgeTone: 'violet', lines: ['• Python 한 줄: low, high = stats.t.interval(0.95, df=len(x)-1, loc=np.mean(x), scale=stats.sem(x))'] }
              ],
              wires: [
                { id: 'w1', d: 'M 142 215 L 250 266', style: 'normal' },
                { id: 'w2', d: 'M 410 215 L 410 266', style: 'warn' },
                { id: 'w3', d: 'M 676 215 L 570 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-2-4-hypothesis-power',
        unit: '2-4',
        title: '가설검정 · 1종/2종 오류 · 검정력(1-β) & p-value 완벽 해석',
        subtitle: '귀무가설(H0) 기각의 논리, α와 β의 시소 게임, 그리고 p-value에 대한 치명적 오해 바로잡기',
        tags: [
          { text: '가설검정', tone: 'blue' },
          { text: '실기 필수', tone: 'mint' }
        ],
        goals: [
          '귀무가설(H0) · 대립가설(H1) 설정과 양측/단측 검정 기각역 구조 완벽 이해',
          '제1종 오류(α: 유의수준) · 제2종 오류(β) · 검정력(Power = 1 - β)의 트레이드오프와 검정력을 높이는 4가지 방법 파악',
          'p-value의 정확한 정의(H0 참 가정 시 현재 이상 극단값이 나올 확률)와 통계적 vs 실질적 유의성 구분'
        ],
        legend: [
          { kind: 'bad', label: '1종/2종 오류 영역' },
          { kind: 'ok', label: '올바른 판정·검정력' },
          { kind: 'signal', label: 'p-value 비교 판정' }
        ],
        steps: [
          {
            short: '1종 오류(α) · 2종 오류(β) · 검정력(1-β)',
            badge: '검정 매트릭스',
            badgeTone: 'red',
            title: '유의수준 α를 무작정 줄이면 2종 오류 β가 커져 진짜 효과를 놓치게 됩니다',
            body: '<p>가설검정은 형사재판의 "무죄 추정의 원칙"과 같습니다. 기존 상태나 "차이가 없다"는 <span class="term">귀무가설(H₀)</span>을 참으로 가정한 뒤, 표본 증거가 충분히 극단적일 때만 H₀를 기각하고 연구자가 입증하려는 <span class="term">대립가설(H₁)</span>을 채택합니다.</p><p>판정에는 두 가지 오류가 존재합니다. ① <b>제1종 오류(α, False Positive)</b>: H₀가 참인데 기각하는 치명적 오류(무죄인 사람을 유죄 판결) — 최대 허용 한계가 바로 <b>유의수준 α</b>(보통 0.05). ② <b>제2종 오류(β, False Negative)</b>: H₁이 참인데 H₀를 기각 못 하는 오류(범인을 놓침). 반대로 H₁이 참일 때 제대로 H₀를 기각할 확률 <code>1 - β</code>를 <span class="term">검정력(Power)</span>이라 하며, 통상 80%(0.80) 이상을 목표로 설계합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'α와 β를 동시에 줄이는 유일한 마법: 표본 크기 n 증가!',
              text: '고정된 표본 크기 n에서는 α를 줄이면 β가 늘어나 검정력(1-β)이 떨어집니다. 검정력을 높이는 4대 레버는 ① 표본 수 n 증가, ② 효과 크기(Effect Size) 증가, ③ 분산(잡음) 감소, ④ 유의수준 α 완화(단, 1종 오류↑ 감수)입니다.'
            },
            glossary: [
              {
                term: '제1종 오류(α) vs 제2종 오류(β)',
                easy: '1종 오류는 "효과 없는데 있다고 착각(오탐)", 2종 오류는 "진짜 효과가 있는데 없다고 놓침(미탐)"입니다.',
                analogy: '화재경보기가 불이 안 났는데 울리면 1종 오류(α), 진짜 불이 났는데 안 울리면 2종 오류(β)입니다.',
                examTip: '가설검정에서는 1종 오류를 더 심각하게 보아 α를 먼저 고정(0.05)한 뒤, 그 조건에서 β를 최소화(검정력 최대화)하는 네이만-피어슨(Neyman-Pearson) 방식을 씁니다.'
              },
              {
                term: '검정력(Statistical Power = 1 - β)',
                easy: '실제로 두 집단 간 차이가 존재할 때(H1 참), 통계 검정이 그 차이를 제대로 잡아내 H0를 기각할 확률입니다.',
                analogy: '실제 병이 있는 환자를 진단 키트가 양성으로 정확히 찾아내는 "민감도(재현율)"와 개념적으로 완벽히 같습니다.',
                examTip: 'ADP 실기에서 검정력/표본수 계산이 나오면 <code>statsmodels.stats.power.TTestIndPower().solve_power()</code>를 사용합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '2×2 가설검정 오류표: 1종 오류(α) · 2종 오류(β) · 신뢰수준(1-α) · 검정력(1-β)' },
              { type: 'add', text: '검정력 상승 4요소(n↑ · 효과크기↑ · 분산↓ · α↑) 정리' }
            ],
            paper: '<b>핵심 원전:</b> Jerzy Neyman & Egon S. Pearson (1933); Jacob Cohen (1988), <i>Statistical Power Analysis for the Behavioral Sciences</i>',
            hud: [
              { label: '1종 오류 (α)', value: 'H0 참인데 기각 (오탐)', level: 'bad' },
              { label: '2종 오류 (β)', value: 'H1 참인데 못 기각 (미탐)', level: 'warn' },
              { label: '검정력 (1-β)', value: '목표 >= 0.80 (n↑로 개선)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c11', x: 35, y: 42, w: 345, h: 145, tone: 'green', title: '올바른 판정 (1 - α)', sub: '실제 H0 참 → H0 기각 안 함', badge: '신뢰수준 95%', badgeTone: 'green', lines: ['• 무죄인 피고인에게 무죄 선고', '• 정상 제품 합격 판정'] },
                { id: 'c12', x: 425, y: 42, w: 345, h: 145, tone: 'amber', title: '제2종 오류 (β · False Negative)', sub: '실제 H1 참 → H0 기각 실패', badge: '미탐 (Miss)', badgeTone: 'amber', lines: ['• 진짜 효과 있는데 못 찾아냄', '• 표본 수 n이 너무 작을 때 빈발'] },
                { id: 'c21', x: 35, y: 215, w: 345, h: 155, tone: 'red', title: '제1종 오류 (α · False Positive)', sub: '실제 H0 참 → H0 기각', badge: '유의수준 5%', badgeTone: 'red', lines: ['• 효과 없는데 있다고 거짓 경보', '• 통계 검정이 최우선 통제하는 오류'] },
                { id: 'c22', x: 425, y: 215, w: 345, h: 155, tone: 'blue', pulse: true, title: '검정력 (Power = 1 - β)', sub: '실제 H1 참 → H0 정확히 기각', badge: '목표 >= 80%', badgeTone: 'blue', lines: ['• 진짜 차이를 탐지하는 능력', '• n↑ · 효과크기(Cohen d)↑ · σ↓ 시 상승'] }
              ],
              wires: [
                { id: 'w1', d: 'M 380 292 L 425 292', style: 'warn', label: 'α↓↔β↑', labelX: 402, labelY: 276 },
                { id: 'w2', d: 'M 597 187 L 597 215', style: 'ok', label: 'n↑ → Power↑', labelX: 652, labelY: 204 }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'p-value 정확 해석 & 다중비교 함정',
            badge: 'p-value 진실',
            badgeTone: 'blue',
            title: 'p-value는 "귀무가설이 참일 확률"이 아니라 "H0가 참일 때 이 데이터가 우연히 나올 확률"입니다',
            body: '<p><span class="term">p-value(유의확률)</span>는 <b>"귀무가설 H₀가 사실이라고 가정했을 때, 지금 관찰한 검정통계량보다 같거나 더 극단적인 결과가 우연히 발생할 확률"</b>입니다. 즉 조건부 확률 <code>P(극단 데이터 | H₀ 참)</code>이지, 결코 <code>P(H₀ 참 | 데이터)</code>가 아닙니다.</p><p>또한 빅데이터처럼 표본 <code>n</code>이 수십만 건에 달하면 표준오차(<code>s/√n</code>)가 극소화되어, 실제로는 매출 0.01% 차이처럼 비즈니스 의미가 전혀 없는데도 <code>p < 0.001</code>이 쉽게 나옵니다. 따라서 ADP 실기 리포트에서는 반드시 <b>통계적 유의성(p-value)</b>과 함께 <b>실질적 효과 크기(Effect Size: 평균 차이·Cohen\'s d·오즈비)</b>를 나란히 해석해야 만점을 받습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'ADP 실기 감점 0순위: "H0를 채택한다" 대신 "기각하지 못한다"',
              text: 'p-value >= 0.05일 때 "귀무가설이 참임이 입증되었다"고 쓰면 통계학적으로 틀립니다. 반드시 "유의수준 0.05 하에서 귀무가설을 기각할 충분한 통계적 증거가 없다(기각 실패)"라고 서술하세요.'
            },
            glossary: [
              {
                term: 'p-value(유의확률)',
                easy: '귀무가설이 맞다고 쳤을 때, 우리가 뽑은 데이터가 얼마나 "말도 안 되게 희귀한 우연"인지 재는 확률값입니다. 작을수록 H0에 불리한 증거입니다.',
                analogy: '정상 동전(H0)이라 가정했는데 10번 던져 10번 다 앞면이 나올 확률(0.00097)이 p-value입니다. 너무 작으니 정상 동전이 아니라고 기각합니다.',
                examTip: 'p-value < α 이면 H0 기각(통계적으로 유의), p-value ≥ α 이면 H0 기각 불가. 단측검정 p-value는 양측검정의 절반(방향 일치 시)입니다.'
              },
              {
                term: '다중비교 문제(Multiple Testing) & Bonferroni 보정',
                easy: '유의수준 0.05로 가설검정을 20번 반복하면, 아무 효과가 없어도 우연히 최소 1번 이상 가짜 양성(1종 오류)이 뜰 확률이 1-(0.95)^20 = 64.2%로 폭증하는 현상입니다.',
                analogy: '복권을 1장 살 때보다 20장 사면 우연히 당첨될 확률이 확 올라가는 것과 같습니다.',
                examTip: '이를 막기 위해 검정 횟수 m으로 유의수준을 나누는 Bonferroni 보정(α_adj = α / m)이나 Tukey HSD, Benjamini-Hochberg(FDR)를 적용합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'p-value 조건부 확률 정의 P(Data 이상 극단 | H0) 및 오해 교정' },
              { type: 'add', text: '통계적 유의성 vs 실질적 유의성(Effect Size) · 다중비교(Bonferroni) 정리' }
            ],
            paper: '<b>공식 성명:</b> Ronald L. Wasserstein & Nicole A. Lazar (2016), <i>The ASA Statement on p-Values</i> (The American Statistician)',
            hud: [
              { label: '기각 규칙', value: 'p-value < α → H0 기각', level: 'good' },
              { label: '대표본 함정', value: 'p만 보지 말고 효과크기 병기', level: 'warn' },
              { label: '다중검정', value: 'α_adj = α/m (Bonferroni)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'h0', x: 24, y: 42, w: 185, h: 175, tone: 'blue', title: '1. H0 참 가정', sub: '검정통계량 분포 설정', lines: ['• H0: 차이 없음 (μ1=μ2)', '• 표본에서 통계량 t 계산', '• 양측 vs 단측 방향 확정'] },
                { id: 'pv', x: 242, y: 42, w: 235, h: 175, tone: 'violet', pulse: true, title: '2. p-value 산출', sub: 'P(|T| >= |t_obs| | H0)', badge: '조건부 확률', badgeTone: 'violet', lines: ['• 우연히 이만큼 극단일 확률', '• P(H0 참 | Data)가 아님!', '• 단측 시 방향 맞으면 p/2'] },
                { id: 'dec', x: 510, y: 42, w: 282, h: 175, tone: 'green', title: '3. α 비교 & 리포트 서술', sub: 'p < α (기각) vs p ≥ α (기각불가)', badge: '실기 답안 공식', badgeTone: 'green', lines: ['• p < 0.05 → H0 기각 (차이 유의)', '• p ≥ 0.05 → H0 기각 불가', '• 반드시 효과크기(평균차/d) 병기'] },
                { id: 'mt', x: 55, y: 266, w: 710, h: 120, tone: 'amber', title: '다중비교(Multiple Testing) 1종 오류 팽창 경보 (FWER = 1 - (1 - α)^m)', sub: 'α=0.05 검정 10회 반복 → 가짜 양성 확률 40.1% / 20회 반복 → 64.2% 급증', badge: '보정 필수', badgeTone: 'amber', lines: ['• 해결: Bonferroni(α/m, 매우 보수적) · Tukey HSD(ANOVA 모든 쌍 비교 최적) · FDR/BH(탐색적 다수 검정)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 130 L 242 130', style: 'normal' },
                { id: 'w2', d: 'M 477 130 L 510 130', style: 'ok' },
                { id: 'w3', d: 'M 651 217 L 600 266', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'adp-m3',
    code: 'Stage 3',
    title: '[4과목 핵심] 분산분석 · 비모수 검정 · 다변량',
    color: '#7c3aed',
    lessons: [
      {
        id: 'adp-3-1-anova-posthoc',
        unit: '3-1',
        title: '일원 · 이원 분산분석(ANOVA) · 상호작용 · 사후검정(Tukey HSD)',
        subtitle: '3개 이상 집단의 평균 차이를 분산 비율(F = MSB/MSW)로 검정하고 어느 쌍이 다른지 찾아내는 전 과정',
        tags: [
          { text: 'ANOVA', tone: 'violet' },
          { text: '실기 최빈출', tone: 'mint' }
        ],
        goals: [
          'ANOVA 3대 가정(독립성 · 정규성 · 등분산성)과 총변동 분해(SST = SSB + SSW) 및 F-통계량 구조 이해',
          '이원 분산분석(Two-Way ANOVA)에서 상호작용(Interaction) 먼저 해석 → 주효과(Main Effect) 해석 순서 파악',
          'ANOVA 유의 시 사후검정(Tukey HSD · Scheffe · Bonferroni · Games-Howell) 선택 기준과 Python 코드 마스터'
        ],
        legend: [
          { kind: 'data', label: '변동 분해(SST)' },
          { kind: 'signal', label: 'F-비율 검정' },
          { kind: 'ok', label: '사후검정 쌍 식별' }
        ],
        steps: [
          {
            short: '일원 ANOVA 분산표 & 사후검정(Tukey)',
            badge: 'ANOVA 핵심',
            badgeTone: 'violet',
            title: '"집단 간 평균 차이(MSB)"가 "집단 내 우연 잡음(MSW)"보다 훨씬 크면 F값이 커져 H0를 기각합니다',
            body: '<p>3개 이상 집단의 평균을 t-검정으로 일일이 짝지어 비교하면 1종 오류(α)가 폭증합니다. <span class="term">일원 분산분석(One-Way ANOVA)</span>은 전체 제곱합(<code>SST</code>)을 <b>집단 간 제곱합(<code>SSB</code>, 자유도 <code>k-1</code>)</b>과 <b>집단 내 오차 제곱합(<code>SSW</code>, 자유도 <code>N-k</code>)</b>으로 분해한 뒤, 분산 비율 <code>F = MSB / MSW = (SSB/(k-1)) / (SSW/(N-k))</code>로 한 번에 검정합니다.</p><p>ANOVA가 유의(<code>p < 0.05</code>)하더라도 "적어도 한 집단 평균이 다르다"만 알려줄 뿐 <b>어느 집단끼리 다른지</b>는 알려주지 않습니다. 따라서 반드시 <span class="term">사후검정(Post-hoc Test)</span>인 <b>Tukey HSD</b>(<code>pairwise_tukeyhsd</code>)나 Bonferroni 등을 수행해야 합니다. 등분산이 깨졌다면 <b>Welch ANOVA</b> + <b>Games-Howell</b> 사후검정이 정석입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'ADP 실기 ANOVA 사전검정 → 본검정 → 사후검정 3단 파이프라인',
              text: '① 정규성(Shapiro-Wilk) & 등분산성(Levene) 확인 → ② 만족 시 stats.f_oneway(또는 ols+anova_lm), 정규성 깨지면 Kruskal-Wallis → ③ 유의 시 statsmodels.stats.multicomp.pairwise_tukeyhsd()로 구체적 차이 집단 보고!'
            },
            glossary: [
              {
                term: '사후검정(Post-hoc Test · Tukey HSD)',
                easy: 'ANOVA에서 "집단 간 평균에 차이가 있다"는 결론이 나온 뒤, A-B, B-C, A-C 중 정확히 어떤 쌍이 다른지 1종 오류를 통제하며 짝지어 비교하는 추가 검정입니다.',
                analogy: '세 반의 성적 평균에 차이가 있다는 방송(ANOVA)이 나온 뒤, 정확히 1반과 3반이 다른 건지 성적표를 대조해 확인하는 절차입니다.',
                examTip: 'Tukey HSD는 모든 쌍 비교에 검정력이 가장 균형 잡혀 표준으로 쓰이며, 표본 크기가 달라도 적용 가능합니다(Tukey-Kramer). 등분산 위배 시 Games-Howell을 씁니다.'
              },
              {
                term: 'ANOVA 3대 가정(독립·정규·등분산)',
                easy: '각 관측치가 독립이고(독립성), 각 집단 내 잔차가 정규분포를 따르며(정규성), 모든 집단의 분산이 비슷해야(등분산성) F-검정 결과가 정확합니다.',
                analogy: '세 농장의 사과 무게를 비교할 때 각 농장 내 사과 크기 편차(분산)가 비슷해야 평균 비교가 공정해지는 것과 같습니다.',
                examTip: '정규성은 Shapiro-Wilk(n<5000), 등분산성은 정규성 만족 시 Bartlett, 정규성 민감도 줄이려면 Levene 검정을 쓰는 것이 ADP 실기 정석입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ANOVA 분산표(SST = SSB + SSW, F = MSB/MSW)와 자유도(k-1, N-k) 정립' },
              { type: 'add', text: '사전검정(Shapiro/Levene) → ANOVA/Welch/Kruskal → 사후검정(Tukey/Games-Howell/Dunn) 분기' }
            ],
            paper: '<b>핵심 교과서:</b> Douglas C. Montgomery (2017), <i>Design and Analysis of Experiments (9th ed.)</i>',
            hud: [
              { label: 'F-통계량', value: 'MSB / MSW (신호 / 잡음)', level: 'good' },
              { label: '자유도', value: 'df1=k-1 · df2=N-k', level: 'neutral' },
              { label: '사후검정 표준', value: 'Tukey HSD (등분산↑)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pre', x: 22, y: 40, w: 185, h: 185, tone: 'blue', title: '1. 사전 가정 진단', sub: '정규성 & 등분산성', badge: '필수 선행', badgeTone: 'blue', lines: ['• 정규성: stats.shapiro()', '• 등분산: stats.levene()', '• 위배 시 → Welch 또는', '  비모수 Kruskal-Wallis'] },
                { id: 'tab', x: 236, y: 40, w: 255, h: 185, tone: 'violet', pulse: true, title: '2. ANOVA 분산표 (F = MSB/MSW)', sub: 'SST = SSB(집단간) + SSW(집단내)', badge: 'F(k-1, N-k)', badgeTone: 'violet', lines: ['• MSB = SSB / (k - 1) [신호]', '• MSW = SSW / (N - k) [잡음]', '• F 크고 p < 0.05 → H0 기각', '• 주의: 어떤 쌍이 다른진 미상'] },
                { id: 'post', x: 520, y: 40, w: 272, h: 185, tone: 'green', title: '3. 사후검정 (Post-hoc)', sub: '유의할 때만 수행!', badge: '쌍별 비교', badgeTone: 'green', lines: ['• 등분산 O: Tukey HSD (표준)', '• 보수적 대비: Scheffe / Bonf.', '• 등분산 X: Games-Howell', '• 비모수(Kruskal): Dunn Test'] },
                { id: 'code', x: 55, y: 272, w: 710, h: 114, tone: 'neutral', title: 'ADP 실기 Python 표준 패턴 (statsmodels)', sub: 'model = ols("y ~ C(group)", data=df).fit()  →  sm.stats.anova_lm(model, typ=2)', lines: ['• 사후검정: from statsmodels.stats.multicomp import pairwise_tukeyhsd; print(pairwise_tukeyhsd(df["y"], df["group"]))'] }
              ],
              wires: [
                { id: 'w1', d: 'M 207 132 L 236 132', style: 'normal' },
                { id: 'w2', d: 'M 491 132 L 520 132', style: 'ok', label: 'p<0.05', labelX: 505, labelY: 116 },
                { id: 'w3', d: 'M 656 225 L 610 272', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '이원 ANOVA & 상호작용(Interaction) 우선 해석',
            badge: '이원 분산분석',
            badgeTone: 'amber',
            title: '두 요인의 조합이 시너지(또는 역전)를 내면 상호작용항(A×B)부터 먼저 해석해야 합니다',
            body: '<p>독립변수(요인)가 2개(예: 비료 종류 A × 토양 유형 B)일 때 수행하는 <b>이원 분산분석(Two-Way ANOVA)</b>은 요인 A의 <b>주효과</b>, 요인 B의 <b>주효과</b>, 그리고 두 요인의 조합 효과인 <span class="term">상호작용 효과(Interaction, A:B)</span> 3가지를 동시에 검정합니다. Python 공식은 <code>ols("y ~ C(A) + C(B) + C(A):C(B)", df).fit()</code>(축약 <code>C(A)*C(B)</code>)입니다.</p><p>ADP 실기 핵심 규칙: <b>반복 측정이 있는 이원 ANOVA에서는 상호작용 p-value를 최우선으로 확인</b>해야 합니다. 상호작용이 유의(교호작용 그래프의 두 선이 교차하거나 평행하지 않음)하면, 각 요인의 전체 평균 차이(주효과)만 단순 해석하면 왜곡되므로 반드시 <b>조건부 단순주효과</b>(예: 토양 1일 때의 비료 효과 vs 토양 2일 때의 비료 효과)로 나누어 해석해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '반복 없는 이원 ANOVA vs 반복 있는 이원 ANOVA',
              text: '각 셀에 표본이 1개뿐인 "반복 없는 이원 ANOVA"는 잔차 자유도가 없어 상호작용항을 검정할 수 없습니다(상호작용=0 가정 후 오차항으로 사용). 상호작용을 검정하려면 각 조합 셀에 최소 2개 이상의 반복 관측치가 필요합니다.'
            },
            glossary: [
              {
                term: '상호작용 효과(Interaction Effect)',
                easy: '한 요인(예: 약물 A)의 효과가 다른 요인(예: 성별 또는 연령대)의 수준에 따라 달라지거나 심지어 반대로 뒤집히는 현상입니다.',
                analogy: '커피와 설탕 각각은 괜찮지만, 특정 약과 자몽주스를 "함께" 먹을 때 부작용이 폭발하는 조합 효과와 같습니다.',
                examTip: '교호작용 그래프(Interaction Plot)에서 두 선이 나란히 평행하면 상호작용 없음, 기울기가 크게 다르거나 X자로 교차하면 상호작용이 유의합니다.'
              },
              {
                term: 'Type I / Type II / Type III 제곱합 (anova_lm typ)',
                easy: '셀별 표본 수가 불균형(Unbalanced)할 때 변수 투입 순서에 따라 제곱합을 계산하는 3가지 방식입니다.',
                analogy: '공동 기여도가 겹칠 때 먼저 온 사람에게 다 몰아주기(Type I), 순서 무관하게 다른 주효과 통제 후 계산(Type II), 상호작용까지 모두 통제(Type III)하는 배분 규칙입니다.',
                examTip: '불균형 이원 ANOVA 실기에서 상호작용이 없으면 typ=2, 상호작용이 유의하면 typ=3(단, sum-to-zero 코딩 권장)을 사용하는 것이 통계 표준입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '이원 ANOVA 모형 Y = μ + αᵢ + βⱼ + (αβ)ᵢⱼ + ε 및 3종 가설(주효과2 + 상호작용1)' },
              { type: 'mod', text: '상호작용 우선 판정 → 교호작용 그래프(평행 vs 교차) 해석 규칙 확립' }
            ],
            paper: '<b>실기 레퍼런스:</b> Statsmodels <code>anova_lm(model, typ=2/3)</code> & <code>interaction_plot</code> 공식 문서',
            hud: [
              { label: '해석 1순위', value: '상호작용(A:B) p-value 먼저', level: 'warn' },
              { label: '그래프 판독', value: '평행=없음 · 교차=상호작용↑', level: 'good' },
              { label: '반복 없음', value: '상호작용 검정 불가', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'm', x: 24, y: 40, w: 240, h: 180, tone: 'blue', title: '이원 ANOVA 모형 적합', sub: 'ols("y ~ C(A) * C(B)", df)', badge: '주효과 + 교호작용', badgeTone: 'blue', lines: ['• SST = SSA + SSB + SSAB + SSE', '• 3개 F-검정 동시 산출', '• 조건: 셀당 반복수 n >= 2'] },
                { id: 'chk', x: 300, y: 40, w: 205, h: 180, tone: 'amber', pulse: true, title: '상호작용 p < 0.05 ?', sub: '교호작용 그래프 확인', badge: '최우선 분기', badgeTone: 'amber', lines: ['• 선이 평행: 상호작용 X', '• 선이 교차/발산: 유의!', '• statsmodels interaction_plot'] },
                { id: 'yes', x: 540, y: 36, w: 252, h: 105, tone: 'red', title: 'YES (상호작용 유의)', sub: '주효과 단독 해석 금지!', badge: '단순주효과 분석', badgeTone: 'red', lines: ['• B 수준별로 쪼개어 A 효과 해석', '• 예: "남성엔 약1, 여성엔 약2 우위"'] },
                { id: 'no', x: 540, y: 158, w: 252, h: 105, tone: 'green', title: 'NO (상호작용 비유의)', sub: '주효과 A, B 각각 독립 해석', badge: '사후검정 진행', badgeTone: 'green', lines: ['• 유의한 주효과에 Tukey HSD 적용', '• 상호작용 제거 후 재적합 가능'] },
                { id: 'note', x: 38, y: 286, w: 745, h: 102, tone: 'neutral', title: '불균형 설계(셀별 표본수 다름) 주의: anova_lm(..., typ=1)은 변수 순서에 따라 결과가 달라짐!', sub: '권장: 상호작용 비유의 시 typ=2 / 상호작용 유의 시 typ=3 (또는 R의 car::Anova)', lines: ['• ADP 실기에서는 반드시 주효과 2개와 상호작용 1개의 F통계량·p-value 3세트를 표로 정리해 제시'] }
              ],
              wires: [
                { id: 'w1', d: 'M 264 130 L 300 130', style: 'normal' },
                { id: 'w2', d: 'M 505 90 L 540 88', style: 'bad', label: '유의', labelX: 522, labelY: 74 },
                { id: 'w3', d: 'M 505 180 L 540 208', style: 'ok', label: '비유의', labelX: 518, labelY: 204 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-3-2-nonparametric',
        unit: '3-2',
        title: '비모수 검정 마스터(Wilcoxon · Mann-Whitney U · Kruskal-Wallis · Friedman)',
        subtitle: '정규성 가정이 깨지거나 소표본·서열척도일 때 값 대신 "순위(Rank)"로 검정하는 완전 매핑표',
        tags: [
          { text: '비모수 검정', tone: 'violet' },
          { text: 'ADP 킬러', tone: 'sand' }
        ],
        goals: [
          '모수 검정 vs 비모수 검정의 선택 기준(정규성 위배 · 소표본 · 서열척도 · 극단 이상치) 이해',
          '모수 검정 4종과 1:1 대응하는 비모수 검정(Wilcoxon · Mann-Whitney U · Kruskal-Wallis · Friedman) 완벽 매칭',
          '카이제곱 적합도/독립성/동질성, 피셔 정확검정, 맥니마(McNemar), 런(Run) 검정 실기 코드 정복'
        ],
        legend: [
          { kind: 'data', label: '순위(Rank) 변환' },
          { kind: 'ok', label: '모수→비모수 매칭' },
          { kind: 'warn', label: '범주형·소표본 특수' }
        ],
        steps: [
          {
            short: '모수 ↔ 비모수 1:1 완전 매핑표',
            badge: '실기 필수표',
            badgeTone: 'violet',
            title: 'Shapiro-Wilk 정규성 검정이 기각(p < 0.05)되면 즉시 짝꿍 비모수 검정으로 전환합니다',
            body: '<p><span class="term">비모수 검정(Non-parametric Test)</span>은 모집단이 정규분포라는 가정을 두지 않고, 원본 숫자 대신 <b>데이터의 순위(Rank)나 부호(+/-)</b>를 사용해 분포·중앙값 차이를 검정합니다. 이상치에 극도로 강건하며, 설문 리커트 척도(서열척도)나 소표본(<code>n < 30</code>)에 필수적입니다.</p><p>ADP 실기에서 1초 만에 꺼내야 할 1:1 매핑표: ① <b>단일/대응표본 t-검정</b> ↔ <b>윌콕슨 부호순위 검정</b>(<code>stats.wilcoxon</code>), ② <b>독립 2표본 t-검정</b> ↔ <b>맨-휘트니 U 검정 / 윌콕슨 순위합</b>(<code>stats.mannwhitneyu</code>), ③ <b>일원 ANOVA</b> ↔ <b>크루스칼-왈리스 검정</b>(<code>stats.kruskal</code>), ④ <b>반복측정 ANOVA</b> ↔ <b>프리드만 검정</b>(<code>stats.friedmanchisquare</code>), ⑤ <b>피어슨 상관계수</b> ↔ <b>스피어만(<code>spearmanr</code>) · 켄달 타우(<code>kendalltau</code>)</b>입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '윌콕슨 "부호순위" vs "순위합" 절대 헷갈리지 않는 법',
              text: '대응표본(전/후 차이)은 차이값의 +/− "부호(Signed)"가 있으므로 윌콕슨 부호순위(Signed-Rank, stats.wilcoxon)! 독립 2집단은 두 집단을 섞어 순위를 합산하므로 윌콕슨 순위합(Rank-Sum) = 맨-휘트니 U(stats.mannwhitneyu)!'
            },
            glossary: [
              {
                term: '비모수 검정(Non-parametric Test)',
                easy: '데이터가 종 모양(정규분포)이라는 전제 없이, 값의 크기 순서(1등, 2등, 3등…)만 이용해 집단 간 차이를 판정하는 강건한 통계 검정입니다.',
                analogy: '학생들 점수에 0점이나 1000점 같은 극단값이 섞여 평균이 망가졌을 때, 점수 대신 "석차(등수)"로 두 반의 실력을 비교하는 방식입니다.',
                examTip: '정규성이 실제로 충족될 때는 모수 검정이 비모수 검정보다 검정력(Power)이 더 높습니다. 무조건 비모수를 쓰지 말고 정규성 검정 결과를 근거로 선택하세요.'
              },
              {
                term: '크루스칼-왈리스(Kruskal-Wallis) & 프리드만(Friedman)',
                easy: '크루스칼-왈리스는 독립 3개 이상 집단(일원 ANOVA의 비모수 버전), 프리드만은 동일 대상에게 3개 이상 처치를 반복 측정한 경우(반복측정 ANOVA의 비모수 버전)에 씁니다.',
                analogy: '3개 반 학생을 비교하면 크루스칼-왈리스, 같은 학생 20명이 국어·영어·수학 3과목 점수를 비교하면 프리드만 검정입니다.',
                examTip: '크루스칼-왈리스가 유의(p<0.05)하면 사후검정으로 Dunn Test(또는 쌍별 Mann-Whitney U + Bonferroni 보정)를 수행합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '모수 5종 ↔ 비모수 5종(Wilcoxon · Mann-Whitney · Kruskal · Friedman · Spearman) 1:1 매핑' },
              { type: 'add', text: '각 비모수 검정의 Python scipy.stats 함수명 정확 매칭' }
            ],
            paper: '<b>핵심 교과서:</b> Myles Hollander, Douglas A. Wolfe & Eric Chicken (2013), <i>Nonparametric Statistical Methods (3rd ed.)</i>',
            hud: [
              { label: '대응 2집단', value: 'stats.wilcoxon (부호순위)', level: 'good' },
              { label: '독립 2집단', value: 'stats.mannwhitneyu', level: 'good' },
              { label: '3집단+ 독립/반복', value: 'kruskal / friedmanchisquare', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'r1', x: 24, y: 38, w: 360, h: 68, tone: 'blue', title: '단일 / 대응 2표본 t-검정', sub: 'ttest_1samp / ttest_rel', badge: '모수 (정규 O)', badgeTone: 'blue' },
                { id: 'n1', x: 432, y: 38, w: 360, h: 68, tone: 'violet', title: '윌콕슨 부호순위 검정 (Signed-Rank)', sub: 'stats.wilcoxon(x - y)', badge: '비모수', badgeTone: 'violet' },
                { id: 'r2', x: 24, y: 122, w: 360, h: 68, tone: 'blue', title: '독립 2표본 t-검정 (Student/Welch)', sub: 'ttest_ind(g1, g2, equal_var=...)', badge: '모수', badgeTone: 'blue' },
                { id: 'n2', x: 432, y: 122, w: 360, h: 68, tone: 'violet', title: '맨-휘트니 U (윌콕슨 순위합)', sub: 'stats.mannwhitneyu(g1, g2)', badge: '비모수', badgeTone: 'violet' },
                { id: 'r3', x: 24, y: 206, w: 360, h: 68, tone: 'blue', title: '일원 분산분석 (One-Way ANOVA)', sub: 'stats.f_oneway(g1, g2, g3)', badge: '모수', badgeTone: 'blue' },
                { id: 'n3', x: 432, y: 206, w: 360, h: 68, tone: 'violet', pulse: true, title: '크루스칼-왈리스 (Kruskal-Wallis)', sub: 'stats.kruskal(g1, g2, g3)', badge: '비모수', badgeTone: 'violet' },
                { id: 'r4', x: 24, y: 290, w: 360, h: 68, tone: 'blue', title: '반복측정 ANOVA / 피어슨 상관', sub: 'AnovaRM / stats.pearsonr', badge: '모수', badgeTone: 'blue' },
                { id: 'n4', x: 432, y: 290, w: 360, h: 68, tone: 'green', title: '프리드만 검정 / 스피어만·켄달', sub: 'friedmanchisquare / spearmanr', badge: '비모수', badgeTone: 'green' }
              ],
              wires: [
                { id: 'w1', d: 'M 384 72 L 432 72', style: 'ok' },
                { id: 'w2', d: 'M 384 156 L 432 156', style: 'ok' },
                { id: 'w3', d: 'M 384 240 L 432 240', style: 'ok' },
                { id: 'w4', d: 'M 384 324 L 432 324', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'signal', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'signal', count: 1, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '카이제곱 · 피셔 · 맥니마 · 런 검정',
            badge: '범주형 특수 검정',
            badgeTone: 'amber',
            title: '기대빈도가 5 미만인 셀이 20%를 넘으면 카이제곱 대신 피셔 정확검정으로 즉시 갈아탑니다',
            body: '<p>ADP 실기 통계 파트에서 가장 자주 수험생을 당황시키는 영역이 <b>범주형·이진 데이터 특수 검정 4종</b>입니다. ① <b>카이제곱 검정</b>: <code>chisquare</code>(적합도: 이론 비율 일치 여부, <code>df=k-1</code>) vs <code>chi2_contingency</code>(독립성/동질성: 분할표 연관성, <code>df=(r-1)(c-1)</code>).</p><p>② <span class="term">피셔 정확검정(Fisher\'s Exact)</span>: 2×2 분할표에서 <b>기대빈도가 5 미만인 셀이 20% 초과</b>할 때 카이제곱 근사가 깨지므로 <code>stats.fisher_exact(table)</code> 사용. ③ <span class="term">맥니마 검정(McNemar)</span>: <b>대응(전/후) 이진 범주형</b> 변화(예: 캠페인 전/후 구매 여부 O→X vs X→O) 검정(<code>statsmodels.stats.contingency_tables.mcnemar</code>). ④ <span class="term">런 검정(Runs Test)</span>: 연속된 0/1 또는 +/- 시퀀스가 무작위(독립)인지 패턴이 있는지 검정(<code>runstest_1samp</code>)합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'ADP 실기 2회 이상 단골 출제: 맥니마(McNemar) & 코크란 Q',
              text: '같은 사람에게 광고 전/후 "찬성/반대"를 물었을 때 chi2_contingency(독립성 검정)를 쓰면 오답입니다! 대응 이진 데이터는 2시점일 때 맥니마(McNemar), 3시점 이상일 때 코크란 Q(Cochran Q)가 정답입니다.'
            },
            glossary: [
              {
                term: '맥니마 검정(McNemar Test)',
                easy: '동일한 대상의 처치 전·후 이진 결과(예: 합격/불합격, 구매/미구매)에서 변화가 유의한지 비대각선 셀(불일치 쌍: O→X vs X→O)로 검정합니다.',
                analogy: '신약 복용 전후로 "증상 있음→없음"으로 바뀐 사람 수와 "없음→있음"으로 나빠진 사람 수의 불균형을 재는 대응 범주형 검정입니다.',
                examTip: 'statsmodels.stats.contingency_tables.mcnemar(table, exact=False/True). 불일치 쌍 합(b+c)이 25 미만이면 exact=True(이항분포 정확검정)를 씁니다.'
              },
              {
                term: '런 검정(Wald-Wolfowitz Runs Test)',
                easy: '연속해서 같은 기호가 나타나는 덩어리(Run) 개수가 너무 적거나(추세/군집) 너무 많은지(진동) 따져 수열의 무작위성을 검정합니다.',
                analogy: '동전을 던져 HHHHH TTTTT(런 2개)나 HTHTHTHTHT(런 10개)가 나오면 우연이 아니라 조작된 패턴이라고 잡아내는 검정입니다.',
                examTip: 'Python: <code>from statsmodels.sandbox.stats.runs import runstest_1samp</code> (귀무가설 H0: 수열은 무작위적이다).'
              }
            ],
            changes: [
              { type: 'add', text: '범주형 4대 검정(카이제곱 · 피셔 정확 · 맥니마/코크란 Q · 런 검정) 분기 조건 완성' },
              { type: 'add', text: '기대빈도 5 미만 셀 > 20% 조건 및 대응 이진 데이터 함정 차단' }
            ],
            paper: '<b>핵심 교과서:</b> Alan Agresti (2018), <i>An Introduction to Categorical Data Analysis (3rd ed.)</i>',
            hud: [
              { label: '기대빈도<5 (>20%)', value: 'stats.fisher_exact', level: 'warn' },
              { label: '대응 전/후 이진', value: 'mcnemar (3시점+: cochrans_q)', level: 'good' },
              { label: '무작위성 검정', value: 'runstest_1samp (Run Test)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 22, y: 42, w: 180, h: 190, tone: 'blue', title: '카이제곱 검정', sub: '독립 범주형 빈도', badge: '기대빈도 >= 5', badgeTone: 'blue', lines: ['• 적합도: chisquare', '  (이론 비율 일치?)', '• 독립/동질성:', '  chi2_contingency', '• df = (r-1)(c-1)'] },
                { id: 'c2', x: 220, y: 42, w: 180, h: 190, tone: 'amber', title: '피셔 정확검정', sub: '소표본 2×2 분할표', badge: 'E < 5 셀 > 20%', badgeTone: 'amber', lines: ['• 카이제곱 근사 불가 시', '• 초기하분포 정확 확률', '• stats.fisher_exact()', '• 오즈비 + 정확 p-value'] },
                { id: 'c3', x: 418, y: 42, w: 180, h: 190, tone: 'violet', pulse: true, title: '맥니마 · 코크란 Q', sub: '대응(전/후) 이진', badge: 'ADP 단골!', badgeTone: 'violet', lines: ['• 2시점 전/후: McNemar', '• 비대각선 (b, c) 비교', '• 3시점+: Cochran Q', '• statsmodels mcnemar()'] },
                { id: 'c4', x: 616, y: 42, w: 176, h: 190, tone: 'green', title: '런(Runs) 검정', sub: '시퀀스 무작위성', badge: '독립성 진단', badgeTone: 'green', lines: ['• H0: 배열이 무작위', '• 런 너무 적음 → 추세', '• 런 너무 많음 → 교대', '• runstest_1samp()'] },
                { id: 'tip', x: 55, y: 278, w: 710, h: 108, tone: 'sand', title: '실기 체크리스트: 분할표(Crosstab)를 만들면 항상 기대빈도(expected) 배열부터 출력하라!', sub: 'chi2, p, dof, expected = stats.chi2_contingency(ct)  →  (expected < 5).mean() > 0.2 이면 즉시 Fisher 정확검정으로 전환', lines: ['• 이 한 줄의 검증과 코멘트가 채점 기준표의 "가정 검토" 배점을 통째로 가져옵니다.'] }
              ],
              wires: [
                { id: 'w1', d: 'M 202 136 L 220 136', style: 'warn' },
                { id: 'w2', d: 'M 112 232 L 220 278', style: 'normal' },
                { id: 'w3', d: 'M 310 232 L 350 278', style: 'warn' },
                { id: 'w4', d: 'M 508 232 L 500 278', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-3-3-pca-fa-mds',
        unit: '3-3',
        title: '주성분분석(PCA) · 요인분석(FA) · 다차원척도법(MDS)',
        subtitle: '고차원 데이터를 압축하는 3대 비지도 차원 축소 기법의 수학적 차이와 선택 기준',
        tags: [
          { text: '다변량 분석', tone: 'violet' },
          { text: '차원 축소', tone: 'blue' }
        ],
        goals: [
          '주성분분석(PCA)의 공분산/상관행렬 고유값 분해, 스크리 플롯(Scree Plot), 누적설명분산 70~85% 기준 마스터',
          'PCA(관측변수의 선형결합·분산 최대화)와 요인분석(FA: 숨겨진 잠재요인이 관측변수를 설명·회전 Varimax/Oblimin)의 결정적 차이 구분',
          '다차원척도법(MDS: 거리행렬 기반 저차원 포지셔닝, 스트레스 Stress 적합도)의 원리와 마케팅 활용 파악'
        ],
        legend: [
          { kind: 'data', label: '고차원 변수/거리 입력' },
          { kind: 'signal', label: '고유값·회전 변환' },
          { kind: 'ok', label: '저차원 축 추출' }
        ],
        steps: [
          {
            short: 'PCA 고유값 분해 & 스케일링 필수',
            badge: 'PCA 핵심',
            badgeTone: 'blue',
            title: 'PCA는 데이터의 분산(정보량)이 가장 큰 직교 축 순서대로 새 좌표계를 회전시킵니다',
            body: '<p><span class="term">주성분분석(PCA)</span>은 상관관계가 높은 다수의 수치형 변수를 서로 직교(상관계수=0)하는 소수의 새로운 변수(주성분 <code>PC1, PC2, …</code>)로 압축하는 기법입니다. 수학적으로는 공분산행렬(또는 표준화 후 상관행렬)의 <b>고유벡터(Eigenvector, 축의 방향)</b>와 <b>고유값(Eigenvalue, 그 축이 설명하는 분산 크기)</b>을 구하는 과정입니다.</p><p><b>실기 필수 주의사항</b>: 변수마다 단위(예: 연봉 5,000만 원 vs 나이 30세)가 다르면 분산이 큰 연봉이 PC1을 독점합니다. 따라서 PCA 전에는 반드시 <code>StandardScaler()</code>로 평균 0, 분산 1로 표준화해야 합니다. 주성분 개수는 <b>누적 설명분산 비율 70~85% 이상</b>, <b>고유값 ≥ 1(카이저 기준)</b>, 또는 <b>스크리 플롯(Scree Plot)의 팔꿈치(Elbow)</b> 지점으로 결정합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'PCA 실기 감점 포인트: 표준화 누락 & 데이터 누수',
              text: 'StandardScaler와 PCA 모두 반드시 Train 데이터에만 fit_transform()하고, Test 데이터에는 transform()만 적용해야 합니다. 또한 주성분 축은 원본 변수들의 선형결합이라 직관적 비즈니스 해석이 떨어지는 한계가 있습니다.'
            },
            glossary: [
              {
                term: '주성분분석(PCA: Principal Component Analysis)',
                easy: '여러 변수가 겹쳐 가진 정보를 손실 최소화하며 서로 독립적인 소수의 대표 축(PC1, PC2…)으로 압축하는 비지도 차원 축소 기법입니다.',
                analogy: '3차원 물고기 모형을 사진으로 찍을 때, 물고기 모양이 가장 잘 드러나는(분산이 가장 큰) 옆면 각도로 카메라를 돌려 2차원 평면에 담는 것과 같습니다.',
                examTip: 'PCA는 타깃 변수 y를 보지 않는 "비지도 학습"이므로 다중공선성 제거·시각화·노이즈 축소에 강하지만, 분류 경계에 최적인 축(LDA)을 보장하진 않습니다.'
              },
              {
                term: '스크리 플롯(Scree Plot) & 카이저 기준',
                easy: '주성분 번호별 고유값(설명 분산)을 꺾은선으로 그려 기울기가 완만해지는 "팔꿈치" 직전까지 축을 고르는 시각화 기법이며, 카이저 기준은 고유값 1.0 이상인 축만 채택하는 규칙입니다.',
                analogy: '산비탈(급경사)에서 완만한 들판으로 바뀌는 지점까지만 핵심 성분을 챙기고 나머지는 잡음으로 버리는 기준입니다.',
                examTip: 'Python: <code>pca.explained_variance_ratio_.cumsum()</code>으로 누적 설명분산이 80%를 넘는 최소 성분 수를 리포트에 명시하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'PCA 수학 원리(상관행렬 고유벡터·고유값) 및 StandardScaler 사전 표준화 필수화' },
              { type: 'add', text: '주성분 개수 결정 3대 기준(누적분산 70~85% · 카이저 고유값≥1 · 스크리 플롯 Elbow)' }
            ],
            paper: '<b>핵심 교과서:</b> I. T. Jolliffe (2002), <i>Principal Component Analysis (2nd ed.)</i>; James et al. (2023) <i>ISLP</i> Ch. 12',
            hud: [
              { label: '사전 필수', value: 'StandardScaler (단위 통일)', level: 'warn' },
              { label: '주성분 간 관계', value: '서로 직교 (상관계수 = 0)', level: 'good' },
              { label: '축 개수 기준', value: '누적 70~85% · 고유값≥1', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'x', x: 24, y: 42, w: 175, h: 180, tone: 'amber', title: '고차원 원시 변수', sub: 'X1, X2, …, Xp', badge: '다중공선성 존재', badgeTone: 'amber', lines: ['• 단위 제각각(원/세/%)', '• 변수 간 강한 상관', '• 차원의 저주 발생'] },
                { id: 'sc', x: 228, y: 42, w: 170, h: 180, tone: 'blue', title: '표준화 (Z-Score)', sub: '평균 0 · 분산 1', badge: 'Train만 fit!', badgeTone: 'blue', lines: ['• StandardScaler()', '• 공분산 → 상관행렬', '• 단위 왜곡 원천 차단'] },
                { id: 'eig', x: 427, y: 42, w: 175, h: 180, tone: 'violet', pulse: true, title: '고유값 분해 (SVD)', sub: '분산 최대 직교축 탐색', badge: 'PC1 ⊥ PC2', badgeTone: 'violet', lines: ['• 고유벡터 = 새 축 방향', '• 고유값 = 설명 분산량', '• λ1 ≥ λ2 ≥ … ≥ λp'] },
                { id: 'sel', x: 631, y: 42, w: 162, h: 180, tone: 'green', title: '저차원 PC 선택', sub: 'k개 주성분 압축', badge: '누적 80%+', badgeTone: 'green', lines: ['• Scree Plot 팔꿈치', '• 카이저 기준 λ ≥ 1', '• 다중공선성 0 달성'] },
                { id: 'bi', x: 55, y: 270, w: 710, h: 116, tone: 'neutral', title: '바이플롯(Biplot) & 적재량(Loading) 해석 팁', sub: 'PC1 = w1·X1 + w2·X2 + … 에서 계수 |wᵢ|가 큰 원본 변수들이 해당 주성분의 성격을 대변', lines: ['• Python: pca = PCA(n_components=0.85)로 누적 설명분산 85% 달성 성분 수를 자동 선택할 수 있음'] }
              ],
              wires: [
                { id: 'w1', d: 'M 199 132 L 228 132', style: 'warn' },
                { id: 'w2', d: 'M 398 132 L 427 132', style: 'normal' },
                { id: 'w3', d: 'M 602 132 L 631 132', style: 'ok' },
                { id: 'w4', d: 'M 712 222 L 640 270', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '요인분석(FA) · 회전 & 다차원척도법(MDS)',
            badge: 'FA vs PCA vs MDS',
            badgeTone: 'violet',
            title: 'PCA는 "관측변수→축" 방향이고, 요인분석(FA)은 "숨은 잠재요인→관측변수" 인과 방향이 반대입니다',
            body: '<p>ADP 4과목 필기의 최고 단골 비교는 <b>PCA vs 요인분석(FA)</b>입니다. PCA는 관측변수들의 <b>전체 분산</b>을 설명하는 선형결합을 만들고(<code>PC = w₁X₁ + w₂X₂</code>), <span class="term">요인분석(Factor Analysis)</span>은 관측변수들 뒤에 숨어 있는 <b>공통 잠재요인(Latent Factor)</b>이 관측변수들의 <b>공통분산(Communality)</b>을 생성한다고 가정합니다(<code>X = λF + ε</code>). 요인 해석을 선명하게 하려고 <b>직교 회전(Varimax: 요인 간 독립 유지)</b>이나 <b>사각 회전(Oblimin/Promax: 요인 간 상관 허용)</b>을 적용합니다.</p><p>한편 <span class="term">다차원척도법(MDS)</span>은 변수 표가 아니라 개체 간의 <b>유사성/거리 행렬</b>을 입력받아 원래 거리 순서를 최대한 보존하는 2~3차원 지도에 배치하는 기법입니다. 적합도는 <b>Stress(스트레스)</b>로 평가하며 0에 가까울수록(통상 <code>< 0.05</code> 매우 우수, <code>> 0.15</code> 부적합) 좋습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'PCA · FA · MDS 1초 구분표',
              text: '① 분산 최대화·축 수=변수 수 가능·회전 없음 = PCA / ② 잠재요인·공통분산+고유오차·Varimax 회전·KMO/Bartlett 사전검정 = FA / ③ 거리·유사성 행렬 입력·Stress 적합도·브랜드 포지셔닝 맵 = MDS.'
            },
            glossary: [
              {
                term: '요인분석(Factor Analysis) & Varimax 회전',
                easy: '국어·영어·역사 점수 뒤에 숨은 "언어능력" 같은 잠재요인을 찾아내고, Varimax 회전으로 각 변수가 한 요인에만 깔끔하게 높게 걸리도록 축을 돌리는 기법입니다.',
                analogy: '설문지 20개 문항의 응답 패턴을 분석해 "가격 만족도", "품질 만족도", "서비스 만족도"라는 3개 숨은 요인으로 묶어내는 작업입니다.',
                examTip: '요인분석 적합성 사전검정으로 KMO(Kaiser-Meyer-Olkin, 0.6~0.7 이상 양호)와 Bartlett 구형성 검정(p<0.05 유의해야 적합)이 자주 출제됩니다.'
              },
              {
                term: '다차원척도법(MDS) & Stress(스트레스)',
                easy: '도시 간 거리표나 브랜드 유사도 점수만으로 2차원 지도를 복원하는 기법이며, 원래 거리와 2차원 지도 위 거리의 오차 정도를 Stress(0에 가까울수록 완벽)로 잽니다.',
                analogy: '서울-부산-대전-광주 간 거리 숫자표만 보고 백지에 네 도시의 위치를 대략적인 대한민국 지도 모양으로 그려내는 작업입니다.',
                examTip: '계량적(Metric) MDS는 구간/비율 척도(실제 거리), 비계량적(Non-metric) MDS는 서열 척도(유사도 순위)를 다룹니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'PCA(전체분산·X→PC) vs FA(공통분산·F→X·회전 Varimax/Oblimin) 대조' },
              { type: 'add', text: 'MDS(계량/비계량 · Stress 적합도 기준: 0.05 이하 우수, 0.15 이상 나쁨) 정리' }
            ],
            paper: '<b>핵심 교과서:</b> Richard A. Johnson & Dean W. Wichern (2007), <i>Applied Multivariate Statistical Analysis (6th ed.)</i>',
            hud: [
              { label: 'FA 핵심', value: '공통분산 · Varimax/Oblimin', level: 'good' },
              { label: 'FA 사전검정', value: 'KMO ≥ 0.6 · Bartlett p<0.05', level: 'neutral' },
              { label: 'MDS 적합도', value: 'Stress < 0.05 우수 (낮을수록↑)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pca', x: 24, y: 40, w: 235, h: 195, tone: 'blue', title: 'PCA (주성분분석)', sub: '관측변수 X → 주성분 PC', badge: '전체 분산', badgeTone: 'blue', lines: ['• 화살표: X1, X2 → PC', '• 고유오차(ε) 항 없음', '• 1주성분이 가장 중요', '• 회전 X · 예측 전처리 강점'] },
                { id: 'fa', x: 292, y: 40, w: 235, h: 195, tone: 'violet', pulse: true, title: 'FA (요인분석)', sub: '잠재요인 F → 관측변수 X', badge: '공통 분산', badgeTone: 'violet', lines: ['• 화살표: F → X1, X2 (+ ε)', '• 요인 간 우선순위 없음', '• 회전 O (Varimax/Oblimin)', '• 설문 타당성 · 잠재개념 해석'] },
                { id: 'mds', x: 560, y: 40, w: 232, h: 195, tone: 'green', title: 'MDS (다차원척도법)', sub: '개체 간 거리행렬 → 2D 지도', badge: 'Stress <= 0.05', badgeTone: 'green', lines: ['• 입력: 거리/유사성 행렬', '• 계량(거리) vs 비계량(순위)', '• 적합도: Kruskal Stress ↓', '• 브랜드 포지셔닝 맵 대표'] },
                { id: 'cmp', x: 55, y: 276, w: 710, h: 110, tone: 'sand', title: '필기 기출 핵심 구분: 직교 회전(Varimax · Quartimax) vs 사각 회전(Oblimin · Promax)', sub: '요인들 사이에 상관관계가 없다고 가정하면 직교 회전(해석 단순) / 실제 현실처럼 요인 간 상관을 허용하면 사각 회전!', lines: ['• 요인분석 전 KMO 표본적합도(>=0.6)와 Bartlett 구형성 검정(H0: 상관행렬=단위행렬 기각 필요) 필수 점검'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 138 L 292 138', style: 'normal', label: '대비', labelX: 275, labelY: 122 },
                { id: 'w2', d: 'M 527 138 L 560 138', style: 'normal' },
                { id: 'w3', d: 'M 409 235 L 409 276', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-3-4-cca-lda',
        unit: '3-4',
        title: '정준상관분석(CCA) & 선형 · 이차 판별분석(LDA/QDA)',
        subtitle: '변수 묶음 대 변수 묶음의 상관(CCA)과 집단을 가장 잘 갈라놓는 지도학습 차원축소·분류(LDA/QDA)',
        tags: [
          { text: '판별분석', tone: 'blue' },
          { text: '정준상관', tone: 'violet' }
        ],
        goals: [
          '정준상관분석(CCA: 다변량 X집단과 다변량 Y집단 간 최대 상관 선형결합 쌍 추출)의 구조와 최대 정준변수 개수 min(p, q) 이해',
          '선형판별분석(LDA: 집단 간 분산 최대화 / 집단 내 분산 최소화)과 PCA의 결정적 차이(지도 vs 비지도) 구분',
          'LDA(공분산 행렬 동일 가정 → 직선 경계) vs QDA(공분산 행렬 다름 허용 → 곡선 경계) 선택 기준 파악'
        ],
        legend: [
          { kind: 'data', label: '다변량 변수군' },
          { kind: 'signal', label: '분리도(J) 최대화' },
          { kind: 'ok', label: '집단 판별 경계' }
        ],
        steps: [
          {
            short: '정준상관분석(CCA) 다대다 상관 구조',
            badge: '다변량 상관',
            badgeTone: 'violet',
            title: '단일 Y가 아니라 "여러 개의 X 묶음"과 "여러 개의 Y 묶음" 사이 최대 상관을 찾습니다',
            body: '<p>단순 상관계수는 변수 1개 대 1개, 다중회귀는 여러 X 대 단일 Y의 관계를 봅니다. 만약 <b>여러 개의 X 변수군</b>(예: 수면시간·운동량·식단 점수 <code>p</code>개)과 <b>여러 개의 Y 변수군</b>(예: 혈압·혈당·콜레스테롤 <code>q</code>개) 사이의 전체 상관 구조를 한 번에 파악하고 싶다면 <span class="term">정준상관분석(CCA: Canonical Correlation Analysis)</span>을 사용합니다.</p><p>CCA는 X의 선형결합 <code>U₁ = aᵀX</code>와 Y의 선형결합 <code>V₁ = bᵀY</code>의 상관계수가 최대가 되는 첫 번째 정준쌍 <code>(U₁, V₁)</code>을 찾고, 앞선 쌍과 직교(무상관)하면서 다음으로 상관이 큰 쌍을 순차 추출합니다. 추출 가능한 최대 정준쌍 개수는 <b><code>min(p, q)</code></b>개이며, 유의성은 <b>Wilks\' Lambda(Λ)</b>로 검정합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '다변량 기법 입력/출력 변수 개수 한눈에 정리',
              text: '단순상관(1:1) · 다중회귀(다수 X : 1개 연속 Y) · 로지스틱/LDA(다수 X : 1개 범주 Y) · MANOVA(범주 X : 다수 연속 Y) · 정준상관 CCA(다수 연속 X : 다수 연속 Y)!'
            },
            glossary: [
              {
                term: '정준상관분석(CCA)',
                easy: '원인 변수 묶음(X들)과 결과 변수 묶음(Y들)을 각각 하나의 요약 점수로 묶었을 때 두 요약 점수의 상관계수가 최대가 되도록 가중치를 찾는 기법입니다.',
                analogy: '신체 능력 5개 항목(X군)과 학업 성적 4개 과목(Y군)을 각각 대표 점수로 합성해 두 영역의 연결 고리를 찾는 분석입니다.',
                examTip: 'X가 p개, Y가 q개일 때 생성되는 정준변량 쌍의 최대 개수는 min(p, q)개라는 점이 필기 단골 출제 포인트입니다.'
              },
              {
                term: 'Wilks\' Lambda(월크스 람다)',
                easy: '다변량 검정(MANOVA · CCA · 판별분석)에서 집단 간/변수군 간 설명되지 않은 오차 비율을 나타내는 통계량으로, 값이 0에 가까울수록(작을수록) 설명력·판별력이 높습니다.',
                analogy: '전체 시험지 중 못 푼 문제의 비율과 같아, 람다 값이 작을수록 모델이 집단이나 변수군을 깔끔하게 설명했다는 뜻입니다.',
                examTip: 'F-통계량은 클수록 유의하지만, Wilks\' Lambda는 0~1 사이 값이며 "작을수록" 귀무가설을 기각(유의)합니다!'
              }
            ],
            changes: [
              { type: 'add', text: '정준상관분석(CCA) 다수 X : 다수 Y 선형결합 쌍 및 최대 개수 min(p, q) 정리' },
              { type: 'add', text: 'Wilks\' Lambda(작을수록 유의) 및 다변량 분석 기법 선택 매트릭스 완성' }
            ],
            paper: '<b>원전:</b> Harold Hotelling (1936), <i>Relations Between Two Sets of Variates</i> (Biometrika)',
            hud: [
              { label: '변수 구조', value: '다수 X(p개) ↔ 다수 Y(q개)', level: 'neutral' },
              { label: '최대 정준쌍', value: 'min(p, q)개 (상호 직교)', level: 'good' },
              { label: '유의성 검정', value: "Wilks' Λ (0에 가까울수록↑)", level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'xg', x: 24, y: 44, w: 175, h: 175, tone: 'blue', title: 'X 변수군 (p개)', sub: '예: 생활습관 4개', lines: ['• X1: 수면 시간', '• X2: 주간 운동량', '• X3: 스트레스 지수', '• X4: 식단 점수'] },
                { id: 'u', x: 242, y: 74, w: 130, h: 115, tone: 'violet', title: '정준변량 U1', sub: 'U1 = aᵀX', badge: '선형결합', badgeTone: 'violet' },
                { id: 'v', x: 448, y: 74, w: 130, h: 115, tone: 'violet', title: '정준변량 V1', sub: 'V1 = bᵀY', badge: '선형결합', badgeTone: 'violet' },
                { id: 'yg', x: 620, y: 44, w: 172, h: 175, tone: 'green', title: 'Y 변수군 (q개)', sub: '예: 건강지표 3개', lines: ['• Y1: 수축기 혈압', '• Y2: 공복 혈당', '• Y3: 콜레스테롤', '• 최대 쌍: min(4,3)=3'] },
                { id: 'res', x: 60, y: 266, w: 700, h: 118, tone: 'sand', pulse: true, title: '정준상관계수 ρ = Corr(U1, V1) 최대화 & Wilks\' Lambda 유의성 검정', sub: '2번째 쌍 (U2, V2)는 (U1, V1)과 직교(상관=0) 조건 하에 남은 상관을 최대화', badge: 'Python: CCA', badgeTone: 'amber', lines: ['• scikit-learn 구현: from sklearn.cross_decomposition import CCA; cca = CCA(n_components=2).fit(X, Y)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 199 131 L 242 131', style: 'normal' },
                { id: 'w2', d: 'M 372 131 L 448 131', style: 'ok', label: 'max Corr', labelX: 410, labelY: 116 },
                { id: 'w3', d: 'M 620 131 L 578 131', style: 'normal' },
                { id: 'w4', d: 'M 410 189 L 410 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'w3', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '선형판별(LDA) vs 이차판별(QDA) & PCA 비교',
            badge: '지도 차원축소',
            badgeTone: 'green',
            title: 'LDA는 클래스 간 거리는 최대한 멀리, 클래스 내부 흩어짐은 최대한 좁히는 판별 축을 찾습니다',
            body: '<p><span class="term">판별분석(Discriminant Analysis)</span>은 이미 알려진 집단 라벨 <code>Y</code>(예: 정상/불량/주의 <code>K</code>개 집단)를 이용해 새 관측치를 분류하고 차원을 축소하는 <b>지도학습</b> 기법입니다. 피셔의 <b>LDA(선형판별분석)</b>는 <code>J(w) = 집단 간 분산(S_B) / 집단 내 분산(S_W)</code> 비율을 극대화하는 투영 축을 최대 <b><code>min(p, K - 1)</code></b>개 찾습니다(예: 3개 클래스면 최대 2개 판별축).</p><p>가정 조건에 따라 두 갈래로 나뉩니다. ① <b>LDA(선형판별)</b>: 각 집단이 다변량 정규분포를 따르고 <b>공분산 행렬이 모두 동일(<code>Σ₁ = Σ₂ = …</code>)</b>하다고 가정 → <b>직선(선형) 결정경계</b>, ② <b>QDA(이차판별)</b>: 집단별 공분산 행렬이 다름(<code>Σᵢ ≠ Σⱼ</code>)을 허용 → <b>곡선(2차) 결정경계</b>(유연하지만 추정 파라미터가 급증해 표본이 작으면 과적합 위험).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'PCA vs LDA 결정적 차이 + Box\'s M 검정',
              text: 'PCA는 라벨(Y) 없이 전체 분산 최대화(비지도), LDA는 라벨(Y)을 써서 클래스 분리도 최대화(지도, 최대 K-1개 축)입니다. 집단 간 공분산 행렬 동일성 가정은 Box\'s M 검정으로 확인하며, 위배 시 QDA로 전환합니다.'
            },
            glossary: [
              {
                term: 'LDA(선형판별분석) vs QDA(이차판별분석)',
                easy: 'LDA는 모든 클래스의 데이터 퍼짐 모양(공분산)이 같다고 보고 직선으로 나누며, QDA는 클래스마다 퍼짐 모양이 달라도 곡선으로 나눌 수 있는 분류기입니다.',
                analogy: 'LDA는 자를 대고 일직선으로 구역을 나누는 단순하고 튼튼한 울타리, QDA는 굴곡진 지형에 맞춰 휘어지는 맞춤형 울타리(대신 데이터가 많아야 안정적)입니다.',
                examTip: '특성이 많고 표본이 적을 때는 파라미터가 적은 LDA(낮은 분산)가 QDA보다 유리하며, 표본이 매우 많고 클래스별 분산 구조가 크게 다르면 QDA가 유리합니다.'
              },
              {
                term: '마할라노비스 거리(Mahalanobis Distance)',
                easy: '변수들의 분산과 상관관계(공분산 행렬 Σ⁻¹)까지 고려해 한 점이 집단 평균에서 얼마나 떨어져 있는지 재는 통계적 거리입니다.',
                analogy: '키와 몸무게처럼 상관이 강한 변수에서는 단순 직선거리(유클리드)보다 상관 축을 보정한 마할라노비스 거리가 진짜 이상치와 소속 집단을 정확히 가려냅니다.',
                examTip: '판별분석에서 새 관측치를 가장 가까운 집단에 배정할 때 유클리드 거리가 아닌 마할라노비스 거리(공분산 보정)를 사용합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'LDA 목적함수(S_B / S_W 최대화) · 최대 축 수 min(p, K-1) · PCA와 비교' },
              { type: 'add', text: 'LDA(등공분산·선형경계) vs QDA(이공분산·이차곡선경계) 및 Box M 검정 정리' }
            ],
            paper: '<b>핵심 교과서:</b> James et al. (2023), <i>ISLP</i> Ch. 4.4 (Generative Models for Classification: LDA & QDA)',
            hud: [
              { label: 'LDA 최대 축', value: 'min(p, K-1)개 (지도학습)', level: 'good' },
              { label: 'LDA vs QDA', value: '등공분산(직선) vs 이공분산(곡선)', level: 'neutral' },
              { label: '거리 척도', value: '마할라노비스 거리 (Σ⁻¹ 보정)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pca', x: 24, y: 40, w: 235, h: 175, tone: 'neutral', title: '비교: PCA (비지도)', sub: '라벨 Y 미사용', badge: '전체 분산 최대', badgeTone: 'blue', lines: ['• 클래스 겹침 고려 안 함', '• 최대 p개 주성분 생성', '• 전체 데이터 퍼짐 방향 우선'] },
                { id: 'lda', x: 292, y: 40, w: 235, h: 175, tone: 'green', pulse: true, title: 'LDA (선형판별분석)', sub: 'max (집단간 분산 / 집단내 분산)', badge: '등공분산 Σ 동일', badgeTone: 'green', lines: ['• 라벨 Y 사용 (지도학습)', '• 최대 min(p, K-1)개 축', '• 선형(직선) 결정 경계', '• 소표본·고차원에서 강건'] },
                { id: 'qda', x: 560, y: 40, w: 232, h: 175, tone: 'violet', title: 'QDA (이차판별분석)', sub: '클래스별 공분산 Σk 허용', badge: '이공분산 허용', badgeTone: 'violet', lines: ['• Box M 검정 기각 시 채택', '• 비선형(2차 곡선) 경계', '• 추정 파라미터 O(K·p²) 급증', '• 대표본에서 유연성 발휘'] },
                { id: 'py', x: 55, y: 266, w: 710, h: 118, tone: 'blue', title: 'Python 실기 구현 & 로지스틱 회귀와 선택 기준', sub: 'sklearn.discriminant_analysis: LinearDiscriminantAnalysis() / QuadraticDiscriminantAnalysis()', lines: ['• 클래스가 잘 분리되고 정규성 가정이 어느 정도 맞으면 LDA가 로지스틱 회귀보다 안정적(특히 다중클래스 K≥3)', '• 반면 설명변수 정규성이 크게 깨지거나 범주형 더미가 많으면 판별분석보다 로지스틱 회귀가 안전함'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 128 L 292 128', style: 'ok', label: '+라벨 Y', labelX: 275, labelY: 112 },
                { id: 'w2', d: 'M 527 128 L 560 128', style: 'warn', label: 'Σ 다름', labelX: 543, labelY: 112 },
                { id: 'w3', d: 'M 409 215 L 409 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
