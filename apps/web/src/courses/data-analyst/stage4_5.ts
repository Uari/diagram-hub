import type { CourseModule } from '@diagram-hub/shared';

export const daStage4_5: CourseModule[] = [
  {
    id: 'da-m4',
    code: 'Stage 4',
    title: '실무 확률·통계 직관 마스터',
    color: '#0891b2',
    lessons: [
      {
        id: 'da-4-1-mean-trap',
        unit: '4-1',
        title: '평균의 함정: 중앙값·분위수(P90/P99)·로그 변환',
        subtitle: '억만장자 1명이 카페에 들어오면 손님 평균 자산이 수천억이 되는 왜곡을 이겨내는 대푯값 선택법',
        tags: [
          { text: '기술통계', tone: 'blue' },
          { text: '분위수 · 로그', tone: 'mint' }
        ],
        goals: [
          '우편향(Right-Skewed) 비즈니스 지표에서 산술평균(Mean)이 일반 고객을 대표하지 못하는 원리 이해',
          '중앙값(P50) · P90/P99 꼬리 지표 · 절사평균(Trimmed Mean)의 적재적소 활용법 습득',
          '로그 변환(log1p)이 극단적 격차를 압축해 시각화·회귀·분포 비교를 선명하게 만드는 원리 파악'
        ],
        legend: [
          { kind: 'bad', label: '극단값에 끌린 평균' },
          { kind: 'ok', label: '강건 대푯값 (P50/P95)' },
          { kind: 'meta', label: '로그 변환 정규화' }
        ],
        steps: [
          {
            short: '고래(Whale)가 왜곡하는 평균',
            badge: '평균의 배신',
            badgeTone: 'red',
            title: '결제액·응답시간·체류시간은 대칭 종 모양이 아니라 오른쪽 꼬리가 끝없이 긴 분포입니다',
            body: '<p>교과서 정규분포에서는 평균과 중앙값이 같지만, 실제 비즈니스 데이터(결제 금액, 연봉, 페이지 로딩 시간, 게시글 조회수)의 90% 이상은 <span class="term">멱법칙(Power Law)</span>이나 <span class="term">로그정규분포</span>처럼 오른쪽 꼬리가 길게 늘어져 있습니다.</p><p>10명의 고객 중 9명이 1만 원을 쓰고 1명의 VIP(고래)가 91만 원을 쓰면 <b>산술평균은 10만 원</b>이 됩니다. 전체 고객의 90%가 평균의 1/10밖에 안 쓰는데 "평균 객단가 10만 원"을 믿고 8만 원짜리 묶음 상품을 기획하면 참패합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '평균이 필요한 순간 vs 중앙값이 필요한 순간',
              text: '총매출(= 고객 수 × 평균 객단가)이나 서버 총비용을 산출할 때는 반드시 "평균"을 써야 합계가 맞습니다. 반면 "일반적인 고객 1명의 체감 경험"을 파악할 때는 반드시 "중앙값(P50)"과 "P90/P99"를 함께 보고하세요.'
            },
            glossary: [
              {
                term: '산술평균 (Mean) vs 중앙값 (Median, P50)',
                easy: '평균은 모든 값을 더해 개수로 나눈 값이고, 중앙값은 크기순으로 줄 세웠을 때 정확히 한가운데 위치한 값입니다.',
                analogy: '10명이 앉은 카페에 자산 1조 원 억만장자가 들어오면 평균 자산은 1천억으로 폭등하지만, 중앙값은 거의 그대로입니다.',
                examTip: '평균이 중앙값보다 1.5배 이상 크다면 강한 우편향 분포이므로 두 값을 반드시 나란히 보고해야 합니다.'
              },
              {
                term: '강건성 (Robustness)',
                easy: '데이터에 소수의 극단적 이상치가 끼어들어도 통계 추정치가 크게 흔들리지 않고 버티는 성질입니다.',
                analogy: '평균·표준편차는 이상치에 약하지만, 중앙값·IQR·MAD는 극단값에 흔들리지 않는 강건한 지표입니다.',
                examTip: '절사평균(Trimmed Mean: 상하위 5% 제외 후 평균)은 평균의 총합 직관과 중앙값의 강건성을 절충할 때 유용합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '우편향 지표(객단가·로딩시간)에 단일 평균값만 보고' },
              { type: 'add', text: '평균(총량) + 중앙값(일반 경험) + P95/P99(꼬리 리스크) 3종 세트 병기' }
            ],
            paper: '<b>참고 문헌:</b> Peter Bruce & Andrew Bruce (2020), <i>Practical Statistics for Data Scientists</i>, Ch. 1 (Estimates of Location)',
            hud: [
              { label: '평균 (Mean)', value: '100,000원 (왜곡)', level: 'bad' },
              { label: '중앙값 (P50)', value: '10,000원 (현실)', level: 'good' },
              { label: '보고 원칙', value: 'Mean + P50 + P95 병기', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'dist', x: 24, y: 40, w: 375, h: 345, tone: 'amber', title: '우편향 객단가 분포 (10명 예시)', sub: '9명은 1만 원, 고래 1명이 91만 원 결제', badge: 'RIGHT SKEWED', badgeTone: 'amber', chart: { type: 'bars', items: [{ label: '일반 9명 (P50=1만)', value: 11, color: '#10b981' }, { label: '산술평균 (10만!)', value: 35, color: '#ef4444' }, { label: '상위 1명 (91만)', value: 100, color: '#6366f1' }] } },
                { id: 'trap', x: 435, y: 40, w: 355, h: 155, tone: 'red', pulse: 'bad', title: '평균만 봤을 때의 착시', sub: '"우리 고객 평균 객단가 10만 원!"', badge: 'MEAN TRAP', badgeTone: 'red', lines: ['• 90% 고객은 평균의 1/10만 소비', '• 8만 원 이상 무료배송 정책 → 전환 폭락', '• API 평균 응답 200ms 속에 5%가 8초 타임아웃'] },
                { id: 'fix', x: 435, y: 225, w: 355, h: 155, tone: 'green', pulse: true, title: '시니어의 3단 지표 보고', sub: '목적에 맞게 대푯값을 분리 보고', badge: 'BEST PRACTICE', badgeTone: 'green', lines: ['• 총매출 예측 → 산술평균 (Mean)', '• 보통 고객 경험 → 중앙값 (P50)', '• 최악 경험/VIP 파악 → P95 · P99 꼬리 지표'] }
              ],
              wires: [
                { id: 'm1', d: 'M 399 118 L 435 118', style: 'bad' },
                { id: 'm2', d: 'M 399 300 L 435 300', style: 'ok' }
              ],
              packets: [
                { wire: 'm1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'm2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '분위수(P95/P99) & 로그 변환(log1p)',
            badge: '변환 테크닉',
            badgeTone: 'green',
            title: '로그 변환(log1p)을 씌우면 1원짜리와 1억 원짜리가 한눈에 보이는 종 모양으로 정돈됩니다',
            body: '<p>서버 응답시간이나 배달 소요시간은 평균보다 <span class="term">상위 분위수(P95 · P99)</span>가 핵심입니다. 100번 중 95번이 0.2초여도 5번이 15초 걸리면(P95=15초) 사용자는 앱을 삭제합니다.</p><p>또한 매출·조회수처럼 자릿수가 10배~10,000배 벌어지는 변수에 <code>np.log1p(x)</code>(= <code>ln(1 + x)</code>)를 취하는 <span class="term">로그 변환(Log Transformation)</span>을 적용하면 <b>곱셈 관계가 덧셈으로 바뀌고</b> 긴 오른쪽 꼬리가 대칭에 가깝게 압축되어 선형회귀·상관분석·시각화 성능이 극적으로 올라갑니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '왜 그냥 log(x)가 아니라 log1p(x)를 쓸까?',
              text: '비즈니스 데이터에는 결제액 0원, 클릭 0회처럼 0 값이 수두룩합니다. `log(0)`은 음의 무한대(`-inf`)로 터지지만, `np.log1p(x) = ln(1 + x)`는 `x=0`일 때 깔끔하게 `0`을 반환해 안전합니다. 복원할 때는 `np.expm1(y)`를 씁니다.'
            },
            glossary: [
              {
                term: '분위수 (Quantile / Percentile: P50, P95, P99)',
                easy: '데이터를 작은 순으로 나열했을 때 하위 k% 지점에 해당하는 경계값입니다.',
                analogy: '배달 시간 P95 = 52분은 "전체 주문의 95%는 52분 안에 도착하고, 최악의 5%만 52분을 넘긴다"는 뜻입니다.',
                examTip: 'SLA(서비스 수준 협약)와 UX 성능 지표는 평균이 아니라 P95·P99 기준으로 관리하는 것이 글로벌 표준입니다.'
              },
              {
                term: '로그 변환 (Log Transformation, log1p)',
                easy: '값이 커질수록 간격을 압축해(10→1, 100→2, 1000→3) 우편향 분포를 대칭에 가깝게 펴 주는 수학 변환입니다.',
                analogy: '지진 규모(리히터)나 소리 크기(데시벨)처럼 수천 배 차이를 사람이 읽을 수 있는 눈금으로 줄이는 것과 같습니다.',
                examTip: '회귀모델에서 `log(Y) = a + b * log(X)`로 적합하면 계수 `b`는 "X가 1% 오를 때 Y가 b% 변한다"는 탄력성(Elasticity)으로 직관 해석됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'UX 지연·배달시간 등 리스크 지표에 P95/P99 꼬리 지표 도입' },
              { type: 'add', text: '0이 포함된 우편향 금액/조회수에 np.log1p() 변환 및 탄력성 해석 적용' }
            ],
            paper: '<b>참고 문헌:</b> Gil Tene (2015), <i>How NOT to Measure Latency</i> / Bruce & Bruce (2020), Ch. 1–4',
            hud: [
              { label: '꼬리 관리', value: 'P95 · P99 SLA 기준', level: 'good' },
              { label: '안전 로그', value: 'np.log1p(x) (0 안전)', level: 'good' },
              { label: '해석 보너스', value: 'Log-Log = 가격 탄력성', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'raw', x: 24, y: 115, w: 215, h: 185, tone: 'amber', title: '원시 우편향 데이터 (x)', sub: '0원 ~ 1,000만 원 극단 분포', badge: 'SKEWED', badgeTone: 'amber', lines: ['• 0원: 40% / 1만원: 45%', '• 100만원: 14% / 1천만원: 1%', '• 히스토그램이 왼쪽 벽에 납작', '• 선형회귀 잔차가 크게 폭발'] },
                { id: 'fn', x: 300, y: 115, w: 205, h: 185, tone: 'blue', pulse: true, title: 'np.log1p(x) 변환', sub: 'ln(1 + x) 스케일 압축', badge: 'TRANSFORM', badgeTone: 'blue', lines: ['• 0원 → 0.00 (에러 없음)', '• 1만원 → 9.21', '• 10만원 → 11.51', '• 100만원 → 13.82', '• 10배 차이 = 일정 간격(+2.3)'] },
                { id: 'norm', x: 570, y: 115, w: 220, h: 185, tone: 'green', title: '대칭형 분포 & 모델 안정', sub: '시각화·회귀·군집 성능 급상승', badge: 'NORMALIZED', badgeTone: 'green', lines: ['• 숨어 있던 중간 세그먼트 노출', '• 이상치 영향력 대폭 완화', '• 예측 후 np.expm1()으로 원복', '• Log-Log 회귀로 % 탄력성 해석'] }
              ],
              wires: [
                { id: 'l1', d: 'M 239 208 L 300 208', style: 'normal', label: 'log1p', labelX: 270, labelY: 194 },
                { id: 'l2', d: 'M 505 208 L 570 208', style: 'ok', label: '정규화', labelX: 538, labelY: 194 }
              ],
              packets: [
                { wire: 'l1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'l2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-4-2-clt-ci',
        unit: '4-2',
        title: '중심극한정리(CLT) · 표준오차(SE) · 신뢰구간(CI)',
        subtitle: '표본이 충분히 모이면 어떤 모양의 데이터도 표본평균은 정규분포를 따르는 마법과 불확실성 보고법',
        tags: [
          { text: '중심극한정리', tone: 'blue' },
          { text: '신뢰구간', tone: 'mint' }
        ],
        goals: [
          '모집단이 비정규(예: 클릭 0/1 베르누이)여도 표본평균의 분포가 정규화되는 중심극한정리(CLT) 이해',
          '데이터 퍼짐(표준편차 SD)과 평균 추정의 불확실성(표준오차 SE = SD/√n) 명확히 구분',
          '95% 신뢰구간(CI)의 정확한 빈도주의 해석과 의사결정 보고서 활용법 습득'
        ],
        legend: [
          { kind: 'data', label: '표본 반복 추출' },
          { kind: 'meta', label: '표준오차 SE = s/√n' },
          { kind: 'ok', label: '95% 신뢰구간 판정' }
        ],
        steps: [
          {
            short: '중심극한정리(CLT)의 직관',
            badge: '통계 추론의 심장',
            badgeTone: 'blue',
            title: '원본이 0과 1뿐인 클릭 데이터도, 1,000명씩 묶어 평균을 내면 완벽한 종 모양이 됩니다',
            body: '<p>초보자가 가장 신기해하는 통계 법칙이 <span class="term">중심극한정리(CLT, Central Limit Theorem)</span>입니다. 원래 사용자 행동은 <b>클릭 안 함(0) 아니면 클릭 함(1)</b>이라는 전혀 정규분포가 아닌 모양이지만, 여기서 표본 크기 <code>n</code>을 충분히 뽑아 <b>표본평균(전환율)</b>을 계산하는 과정을 반복하면 그 평균들의 분포는 놀랍게도 <b>정규분포(종 모양)</b>로 수렴합니다.</p><p>바로 이 정리 덕분에 온라인 A/B 테스트에서 수만 명의 0/1 전환율이나 결제액 평균 차이를 정규분포(Z-검정)와 t-분포로 자신 있게 검정할 수 있습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'n ≥ 30이면 무조건 CLT가 성립할까?',
              text: '교과서에 흔히 나오는 "n ≥ 30"은 분포가 크게 치우치지 않았을 때 이야기입니다. 결제 금액처럼 왜도가 극심한 우편향 데이터(Skewness > 5)는 표본이 수천~수만 명은 되어야 CLT가 안정적으로 작동합니다. 소표본 우편향에서는 부트스트래핑을 쓰세요.'
            },
            glossary: [
              {
                term: '중심극한정리 (Central Limit Theorem, CLT)',
                easy: '모집단이 어떤 모양이든 독립적인 표본을 충분히 크게 뽑아 평균을 구하면, 그 표본평균의 분포는 정규분포에 가까워진다는 정리입니다.',
                analogy: '주사위 1개는 1~6이 평평하게 나오지만, 주사위 30개를 던져 평균을 내는 실험을 수백 번 반복하면 3.5 부근이 볼록한 종 모양이 됩니다.',
                examTip: '표본 크기 n이 커질수록 표본평균 분포의 폭(표준오차)은 1/√n 비율로 좁아져 추정이 정교해집니다.'
              },
              {
                term: '표집 분포 (Sampling Distribution)',
                easy: '모집단에서 같은 크기의 표본을 무수히 반복 추출했을 때 계산되는 통계량(평균·비율 등)이 이루는 이론적 분포입니다.',
                analogy: '전국 유권자 중 1,000명씩 여론조사를 1,000번 돌렸을 때 매번 나오는 지지율 숫자들을 모아 그린 히스토그램입니다.',
                examTip: '원본 데이터의 분포(Data Distribution)와 표본평균의 표집 분포(Sampling Distribution)를 혼동하지 않는 것이 통계의 핵심입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '비정규 0/1 클릭·매출 데이터에서도 대량 표본 평균에 CLT 정규근사 적용' },
              { type: 'add', text: '극단적 왜도 지표는 표본 수 확대 또는 윈저라이징으로 CLT 수렴 가속' }
            ],
            paper: '<b>참고 문헌:</b> Peter Bruce & Andrew Bruce (2020), <i>Practical Statistics for Data Scientists</i>, Ch. 2 (Data and Sampling Distributions)',
            hud: [
              { label: '원본 데이터', value: '0/1 · 우편향 (비정규)', level: 'neutral' },
              { label: '표본평균 분포', value: '정규분포 수렴 (CLT)', level: 'good' },
              { label: '오차 축소 속도', value: '표본 4배 → 오차 절반', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pop', x: 24, y: 110, w: 205, h: 190, tone: 'amber', title: '비정규 모집단', sub: '베르누이(0/1) 또는 우편향 매출', badge: 'NON-NORMAL', badgeTone: 'amber', lines: ['• 개별 유저 클릭: 0 또는 1', '• 개별 결제액: 극단적 우편향', '• 원본 자체는 절대 종 모양 아님'] },
                { id: 'smp', x: 295, y: 110, w: 215, h: 190, tone: 'blue', pulse: true, title: '반복 표본 추출 (크기 n)', sub: '표본평균 x̄₁, x̄₂, ... 계산', badge: 'RESAMPLE n', badgeTone: 'blue', lines: ['• 표본 #1 (n=1,000) → x̄=4.8%', '• 표본 #2 (n=1,000) → x̄=5.2%', '• 표본 #3 (n=1,000) → x̄=5.0%', '• n이 클수록 모평균 μ에 밀집'] },
                { id: 'clt', x: 575, y: 110, w: 215, h: 190, tone: 'green', title: '표집 분포 → 정규분포!', sub: 'Mean = μ, SD = σ / √n', badge: 'CLT MAGIC', badgeTone: 'green', lines: ['• 중심이 진짜 모평균 μ', '• 폭(SE)이 σ/√n으로 축소', '• Z-검정 · 신뢰구간의 토대'] }
              ],
              wires: [
                { id: 'c1', d: 'M 229 205 L 295 205', style: 'normal', label: '표본 추출', labelX: 262, labelY: 191 },
                { id: 'c2', d: 'M 510 205 L 575 205', style: 'ok', label: 'CLT 수렴', labelX: 542, labelY: 191 }
              ],
              packets: [
                { wire: 'c1', kind: 'data', count: 3, speed: 0.4 },
                { wire: 'c2', kind: 'ok', count: 3, speed: 0.45 }
              ]
            }
          },
          {
            short: '표준오차(SE) & 95% 신뢰구간(CI)',
            badge: '불확실성 보고',
            badgeTone: 'green',
            title: '"전환율이 +1.2%p 올랐습니다" 대신 "+1.2%p (95% CI: +0.4%p ~ +2.0%p)"로 보고하세요',
            body: '<p>초보자가 가장 많이 헷갈리는 두 개념은 <span class="term">표준편차(SD)</span>와 <span class="term">표준오차(SE)</span>입니다. SD는 <b>개별 고객들이 얼마나 제각각인지</b>(표본을 늘려도 안 줄어듦)이고, SE(<code>= SD / √n</code>)는 <b>우리가 추정한 표본평균의 오차 범위</b>(표본을 4배 늘리면 절반으로 줄어듦)입니다.</p><p>여기에 <code>표본평균 ± 1.96 × SE</code>를 계산한 것이 <span class="term">95% 신뢰구간(Confidence Interval)</span>입니다. 두 그룹 차이의 95% 신뢰구간이 <b>0을 포함하지 않으면(예: [+0.4%p, +2.0%p])</b> 통계적으로 유의하며, 동시에 하한(+0.4%p)이 비즈니스적으로 개발 비용을 뽑을 만한 크기인지까지 한눈에 판단할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '95% 신뢰구간의 정확한 정의 (면접 단골!)',
              text: '"진짜 모수가 이 구간 안에 있을 확률이 95%다"는 엄밀히 틀린 표현입니다(모수는 고정값!). 정확한 빈도주의 해석은 "똑같은 방식으로 표본을 뽑아 95% 신뢰구간을 100번 만들면, 그중 약 95개의 구간이 진짜 모수를 포함한다"입니다.'
            },
            glossary: [
              {
                term: '표준오차 (Standard Error, SE = s / √n)',
                easy: '표본평균이 진짜 모평균으로부터 평균적으로 얼마나 흔들릴 수 있는지 나타내는 추정 오차의 크기입니다.',
                analogy: '여론조사 하단에 적힌 "표본오차 ±3.1%p"가 바로 1.96 × 표준오차(SE)입니다.',
                examTip: '오차 범위를 절반(1/2)으로 줄이려면 표본 수는 2배가 아니라 √n의 역수인 4배(2²)가 필요합니다.'
              },
              {
                term: '신뢰구간 (Confidence Interval, CI)',
                easy: '단일 점추정치(예: +1.2%p)에 불확실성 폭(±1.96·SE)을 더해 합리적 범위를 제시하는 구간 추정입니다.',
                analogy: '일기예보에서 "내일 비 12mm"보다 "10~15mm(95% 신뢰구간)"가 우산·배수 대비 의사결정에 훨씬 유용합니다.',
                examTip: '단순 p-value보다 신뢰구간(CI)이 훨씬 많은 정보(효과 크기 + 정밀도 + 유의성)를 담고 있어 리포트 필수 항목입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '단일 점추정치("+1.2%p 상승")만 보고해 불확실성 은폐' },
              { type: 'add', text: '95% 신뢰구간(CI) 병기로 통계적 유의성(0 미포함)과 최소 기대효과(하한) 동시 검증' }
            ],
            paper: '<b>참고 문헌:</b> Geoff Cumming (2014), <i>The New Statistics: Why and How</i>, Psychological Science',
            hud: [
              { label: 'SD (표준편차)', value: '개별 데이터 퍼짐 (고정)', level: 'neutral' },
              { label: 'SE (표준오차)', value: 'SD / √n (추정 오차)', level: 'good' },
              { label: '유의성 판정', value: '차이 95% CI에 0 미포함', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'sd', x: 24, y: 45, w: 220, h: 150, tone: 'sand', title: '표준편차 (SD)', sub: '고객 개개인의 편차', badge: 'DATA SPREAD', badgeTone: 'amber', lines: ['• 고객마다 1만원~50만원 제각각', '• 표본을 1만 명 늘려도 SD 유지', '• 데이터 자체의 이질성 측정'] },
                { id: 'se', x: 24, y: 225, w: 220, h: 150, tone: 'blue', pulse: true, title: '표준오차 (SE = SD / √n)', sub: '평균 추정치의 흔들림', badge: 'EST ERROR', badgeTone: 'blue', lines: ['• n=100 → SE = SD / 10', '• n=400 → SE = SD / 20 (절반!)', '• 95% CI = 평균 ± 1.96 × SE'] },
                { id: 'ci1', x: 310, y: 45, w: 480, h: 150, tone: 'green', title: '사례 A: 95% CI = [+0.4%p ~ +2.0%p] (0 미포함)', sub: '통계적으로 유의 + 최소 +0.4%p 이상 효과 기대', badge: 'SHIP IT!', badgeTone: 'green', lines: ['• 점추정 +1.2%p, 오차폭 ±0.8%p', '• 최악의 경우(하한 +0.4%p)도 손익분기점(+0.3%p) 초과 → 배포 승인!'] },
                { id: 'ci2', x: 310, y: 225, w: 480, h: 150, tone: 'red', title: '사례 B: 95% CI = [-0.5%p ~ +2.9%p] (0 포함!)', sub: '점추정은 똑같이 +1.2%p지만 표본 부족으로 판정 불가', badge: 'INCONCLUSIVE', badgeTone: 'red', lines: ['• 우연에 의한 -0.5%p 하락 가능성 배제 불가 (p > 0.05)', '• 섣불리 배포 금지 → 표본 4배 확대 후 재검증'] }
              ],
              wires: [
                { id: 's1', d: 'M 134 195 L 134 225', style: 'normal', label: '÷ √n', labelX: 156, labelY: 212 },
                { id: 's2', d: 'M 244 275 L 310 120', style: 'ok' },
                { id: 's3', d: 'M 244 310 L 310 300', style: 'bad' }
              ],
              packets: [
                { wire: 's2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 's3', kind: 'bad', count: 2, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-4-3-hypothesis-pvalue',
        unit: '4-3',
        title: '가설검정(t-test·카이제곱·ANOVA) & p-value 오해 바로잡기',
        subtitle: '상황별 올바른 통계 검정을 고르는 지도와 "p=0.03이면 효과가 확실하다"는 치명적 오해 교정',
        tags: [
          { text: '가설검정', tone: 'blue' },
          { text: 'p-value', tone: 'sand' }
        ],
        goals: [
          '지표 유형(비율 vs 연속)과 비교 그룹 수(2개 vs 3개 이상)에 따른 검정법 선택 지도 마스터',
          'p-value의 정확한 조건부 확률 정의 P(관측 이상 극단값 | 귀무가설 참) 이해',
          '통계적 유의성(p < 0.05)과 비즈니스 실질적 유의성(Effect Size · ROI)의 분리 판단'
        ],
        legend: [
          { kind: 'data', label: '지표 유형 분기' },
          { kind: 'ok', label: '적합 검정 매칭' },
          { kind: 'warn', label: 'p-value 오해 주의' }
        ],
        steps: [
          {
            short: '실무 가설검정 선택 지도',
            badge: '검정 로드맵',
            badgeTone: 'blue',
            title: '데이터가 비율(클릭)인지 연속(결제액)인지, 그룹이 2개인지 3개 이상인지로 검정이 결정됩니다',
            body: '<p>실무 분석의 90%는 딱 4가지 <span class="term">가설검정(Hypothesis Test)</span>으로 해결됩니다. ① <b>전환율·클릭률(0/1 비율) 2그룹 비교</b> → <b>Z-검정(2-proportion Z-test)</b> 또는 <b>카이제곱 검정(Chi-square)</b>. ② <b>객단가·체류시간(연속형) 2그룹 비교</b> → 분산이 달라도 안전한 <b>Welch\'s t-test</b>(<code>equal_var=False</code>).</p><p>③ <b>같은 유저의 개편 전/후 비교</b> → <b>대응표본 t-test(Paired t-test)</b>. ④ <b>3개 이상 그룹(A/B/C/D) 평균 비교</b> → t-test를 여러 번 돌리면 1종 오류가 폭증하므로 <b>일원 분산분석(ANOVA)</b>으로 전체 차이를 먼저 검정한 뒤 사후검정(Tukey)을 수행합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실무 기본값: Student t-test 대신 항상 Welch\'s t-test!',
              text: '두 그룹의 분산이 완전히 같다고 가정하는 Student t-test는 분산이 다를 때 오답을 냅니다. 반면 Welch\'s t-test(`scipy.stats.ttest_ind(a, b, equal_var=False)`)는 분산이 같을 때도 거의 손실이 없고 다를 때도 정확해 실무 기본값으로 권장됩니다.'
            },
            glossary: [
              {
                term: '귀무가설 (H₀) vs 대립가설 (H₁)',
                easy: '귀무가설(H₀)은 "두 그룹 사이에 아무 차이가 없다(기존 유지)"는 보수적 기본 입장, 대립가설(H₁)은 "실제 차이가 있다"는 입증 목표입니다.',
                analogy: '법정의 "무죄 추정의 원칙(H₀)"과 같습니다. 검사가 충분한 증거(p < 0.05)를 대야만 유죄(H₁)로 판결합니다.',
                examTip: '가설검정은 귀무가설을 "증명"하는 것이 아니라 "기각(Reject)"하거나 "기각 실패(Fail to Reject)"할 뿐입니다.'
              },
              {
                term: '카이제곱 검정 (Chi-square Test)',
                easy: '범주형 데이터(예: A/B안 × 전환/미전환 교차표)에서 관측 빈도와 기대 빈도의 차이가 우연인지 검정합니다.',
                analogy: '주사위 600번을 던져 나온 각 눈의 횟수가 공정한 기대값(100회씩)과 통계적으로 다른지 따지는 것과 같습니다.',
                examTip: '교차표 셀의 기대 빈도가 5 미만인 소표본일 때는 카이제곱 대신 피셔의 정확검정(Fisher\'s Exact Test)을 써야 합니다.'
              },
              {
                term: 'ANOVA (분산분석, Analysis of Variance)',
                easy: '3개 이상 그룹의 평균을 한 번에 비교하기 위해 "그룹 간 분산 ÷ 그룹 내 분산(F-통계량)"을 검정하는 기법입니다.',
                analogy: '3개 반 수학 점수 차이가 "반별 실력 차(그룹 간)"인지 "학생 개인차(그룹 내)" 때문인지 비율로 판정합니다.',
                examTip: 'ANOVA가 유의하다고 나와도 "어느 쌍이 다른지"는 알려주지 않으므로 반드시 Tukey HSD 등 사후검정으로 이어갑니다.'
              }
            ],
            changes: [
              { type: 'add', text: '비율(Z/카이제곱) · 연속 2그룹(Welch t) · 전후(Paired t) · 3그룹↑(ANOVA) 매핑' },
              { type: 'add', text: '연속 2그룹 비교 시 equal_var=False(Welch t-test) 기본 적용' }
            ],
            paper: '<b>참고 문헌:</b> Peter Bruce & Andrew Bruce (2020), Ch. 3 / Graeme Ruxton (2006), <i>The Unequal Variance t-test is an Underused Alternative</i>',
            hud: [
              { label: '전환율(비율)', value: '2-Prop Z / Chi-Square', level: 'good' },
              { label: '연속 2그룹', value: 'Welch t-test (기본값)', level: 'good' },
              { label: '연속 3그룹↑', value: 'ANOVA + 사후검정', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'q', x: 24, y: 145, w: 185, h: 135, tone: 'blue', pulse: true, title: '지표 유형 판별', sub: 'Y(결과 변수)의 성격은?', badge: 'START', badgeTone: 'blue', lines: ['• 0/1 비율 (CTR, CVR)', '• 연속 수치 (객단가, 체류)'] },
                { id: 'cat', x: 280, y: 38, w: 225, h: 110, tone: 'violet', title: '범주형 / 비율 (0/1)', sub: '클릭률 · 결제전환율 · 이탈률', badge: 'PROPORTION', badgeTone: 'violet', lines: ['• 2그룹: 2-Prop Z / Chi-Square', '• 3그룹↑: Chi-Square (소표본: Fisher)'] },
                { id: 'num2', x: 280, y: 165, w: 225, h: 110, tone: 'green', title: '연속형 · 2그룹 비교', sub: '객단가 · ARPU · 로딩시간', badge: '2 GROUPS', badgeTone: 'green', lines: ['• 독립: Welch t-test (기본)', '• 동일유저 전후: Paired t-test'] },
                { id: 'num3', x: 280, y: 292, w: 225, h: 105, tone: 'amber', title: '연속형 · 3그룹 이상', sub: 'A/B/C/D 다중안 · 채널별 비교', badge: '3+ GROUPS', badgeTone: 'amber', lines: ['• 정규성 OK: ANOVA → Tukey', '• 비정규: Kruskal-Wallis'] },
                { id: 'nonp', x: 575, y: 145, w: 215, h: 145, tone: 'sand', title: '정규성 붕괴 / 소표본?', sub: '우편향 심하거나 n < 30', badge: 'FALLBACK', badgeTone: 'amber', lines: ['• 2그룹 → Mann-Whitney U', '• 중앙값/비율 → Bootstrap', '• Stage 4-4에서 심층 학습'] }
              ],
              wires: [
                { id: 'h1', d: 'M 209 185 L 280 92', style: 'normal' },
                { id: 'h2', d: 'M 209 212 L 280 220', style: 'ok' },
                { id: 'h3', d: 'M 209 240 L 280 344', style: 'warn' },
                { id: 'h4', d: 'M 505 220 L 575 218', style: 'normal', label: '비모수 대안', labelX: 540, labelY: 204 }
              ],
              packets: [
                { wire: 'h1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'h2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'h3', kind: 'warn', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: 'p-value 오해 & 실질적 유의성',
            badge: '통계 문해력',
            badgeTone: 'amber',
            title: '"p=0.03은 B안이 승리할 확률이 97%라는 뜻" — 면접에서 바로 탈락하는 대표 오해입니다',
            body: '<p><span class="term">p-value</span>는 <b>"실제로는 두 안의 효과가 똑같다고(H₀ 참) 가정했을 때, 순수 우연만으로 지금 관측한 것만큼(또는 그보다 더) 극단적인 차이가 나올 확률"</b>입니다. 즉 <code>P(데이터 | H₀)</code>이지, 결코 <code>P(H₀ | 데이터)</code>(귀무가설이 참일 확률)가 아닙니다.</p><p>또한 표본이 500만 명처럼 초대형이면 전환율이 <b>겨우 +0.01%p</b> 올라도 <code>p = 0.0001</code>(통계적 유의)이 뜹니다. 따라서 시니어 분석가는 항상 <b>통계적 유의성(p < 0.05)</b>과 <b>실질적 유의성(Practical Significance: 개발·유지 비용을 웃도는 효과 크기)</b>을 분리해 판정합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '미국통계학회(ASA, 2016)의 p-value 6대 경고',
              text: 'ASA는 "p < 0.05라는 이분법적 기준 하나만으로 과학적·비즈니스 결정을 내리지 말라"고 공식 성명을 발표했습니다. 항상 효과 크기(Lift), 95% 신뢰구간, 비즈니스 ROI, 실험 설계의 타당성을 함께 보고해야 합니다.'
            },
            glossary: [
              {
                term: 'p-value (유의확률)',
                easy: '효과가 전혀 없다는 가정(H₀) 아래에서, 현재 관측된 결과 이상으로 극단적인 숫자가 우연히 나타날 확률입니다.',
                analogy: '동전이 공정하다고 가정했는데 앞면이 10번 중 9번 나왔다면, 우연히 이런 일이 벌어질 확률(p≈0.02)이 매우 작으므로 공정 가정을 기각합니다.',
                examTip: 'p-value가 작다고 해서 "효과 크기가 크다"는 뜻이 아닙니다. 효과 크기는 반드시 Lift와 신뢰구간으로 따로 읽어야 합니다.'
              },
              {
                term: '통계적 유의성 vs 실질적 유의성',
                easy: '통계적 유의성은 "우연이 아닐 가능성", 실질적 유의성은 "돈과 시간을 들일 만큼 효과가 충분히 큰가"입니다.',
                analogy: '혈압약이 혈압을 0.2mmHg 낮추고 p=0.0001이라면 통계적으론 유의하지만, 의사도 환자도 의미가 없는(실질적 무의미) 결과입니다.',
                examTip: '실험 설계 전에 미리 비즈니스 최소 기준선(MDE, 예: 전환율 +0.5%p 이상)을 정해 두면 두 유의성을 깔끔하게 조율할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'del', text: 'p < 0.05만 보고 무작정 배포 또는 "95% 확률로 승리" 오역' },
              { type: 'add', text: 'p-value + 효과 크기(Lift) + 95% CI + 개발 ROI 4종 종합 판정' }
            ],
            paper: '<b>참고 문헌:</b> Ronald L. Wasserstein & Nicole A. Lazar (2016), <i>The ASA Statement on p-Values</i>, The American Statistician',
            hud: [
              { label: 'p-value 정의', value: 'P(Data | H₀), 역확률 아님', level: 'warn' },
              { label: '대규모 표본 함정', value: '+0.01%p도 p < 0.001', level: 'bad' },
              { label: '최종 판정', value: '통계 유의 ∩ 실질 ROI', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 45, w: 365, h: 155, tone: 'red', title: '흔한 p-value 3대 오해 (X)', sub: '임원 보고서·면접에서 즉시 교정 필요', badge: 'MYTHS', badgeTone: 'red', lines: ['• "p=0.03 → B안이 이길 확률 97%" (틀림!)', '• "p=0.001 → p=0.04보다 효과가 크다" (틀림!)', '• "p=0.12 → 두 안의 효과가 똑같다" (틀림! 표본부족 가능)'] },
                { id: 'm2', x: 24, y: 225, w: 365, h: 155, tone: 'blue', pulse: true, title: '정확한 해석 (ASA 2016)', sub: 'P(관측 이상 극단 차이 | 실제 차이 = 0)', badge: 'FACT', badgeTone: 'blue', lines: ['• 우연만으로 설명하기엔 너무 드문 데이터라는 신호', '• 반드시 95% 신뢰구간과 절대 효과 크기 병기', '• 사전 정의된 MDE와 비교해 의사결정'] },
                { id: 'mat', x: 430, y: 45, w: 360, h: 335, tone: 'green', title: '통계적 vs 실질적 유의성 2×2 판정', sub: '오직 [통계 유의 + 실질 유의]만 즉시 배포', badge: 'DECISION MATRIX', badgeTone: 'green', lines: ['1. 통계 유의(O) + 실질 유의(O) → 즉시 전체 배포!', '   (예: Lift +1.8%p, p=0.004, 월매출 +1억)', '', '2. 통계 유의(O) + 실질 무의미(X) → 배포 보류', '   (예: n=500만, Lift +0.01%p, p=0.001, 유지비 적자)', '', '3. 통계 미달(X) + 큰 점추정(O) → 표본 확대 재실험', '   (예: n=400, Lift +2.0%p, p=0.14, 검정력 부족)', '', '4. 통계 미달(X) + 효과 미미(X) → 아이디어 기각'] }
              ],
              wires: [
                { id: 'p1', d: 'M 389 122 L 430 122', style: 'bad' },
                { id: 'p2', d: 'M 389 302 L 430 302', style: 'ok' }
              ],
              packets: [
                { wire: 'p1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-4-4-nonparam-bootstrap',
        unit: '4-4',
        title: '비모수 검정(Mann-Whitney) & 부트스트래핑(Bootstrap)',
        subtitle: '정규분포 가정이 완전히 깨졌을 때 순위 검정과 컴퓨터 10,000회 복원추출로 돌파하는 현대 통계 무기',
        tags: [
          { text: '비모수 검정', tone: 'violet' },
          { text: '부트스트랩', tone: 'mint' }
        ],
        goals: [
          '모수 검정(t-test) 가정이 깨진 소표본·서열 데이터에서 Mann-Whitney U 검정 원리와 한계 이해',
          '복잡한 수식 없이 복원추출(Resampling)로 중앙값·P95·비율의 신뢰구간을 구하는 부트스트래핑 구현',
          '부트스트랩이 만능이 아닌 경계 조건(극소표본 · 시계열 자기상관) 인지'
        ],
        legend: [
          { kind: 'data', label: '복원추출 10,000회' },
          { kind: 'meta', label: '경험적 표집분포' },
          { kind: 'ok', label: '95% 백분위 신뢰구간' }
        ],
        steps: [
          {
            short: '비모수 검정 (Mann-Whitney U)',
            badge: '분포 자유 검정',
            badgeTone: 'violet',
            title: '값 자체가 아니라 "순위(Rank)"로 바꾸어 비교하면 억만장자 1명이 끼어도 끄떡없습니다',
            body: '<p>만족도 5점 척도(서열 데이터)나 표본이 25명뿐인데 극단값이 섞인 결제액 데이터에는 t-test의 정규성 가정이 무너집니다. 이때 사용하는 대표적 <span class="term">비모수 검정(Non-parametric Test)</span>이 <span class="term">Mann-Whitney U 검정</span>(Wilcoxon 순위합 검정과 동치)입니다.</p><p>원리는 명쾌합니다. A·B 그룹 데이터를 한데 섞어 작은 값부터 <b>1등, 2등, ... 순위(Rank)</b>를 매긴 뒤, 한 그룹에 높은 순위가 통계적으로 몰려 있는지 계산합니다. 1억 원짜리 이상치도 그냥 "꼴찌 다음 1등"이라는 순위 1칸으로 압축되므로 극단값에 완벽히 강건합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: Mann-Whitney U는 "평균 차이" 검정이 아닙니다',
              text: 'Mann-Whitney U는 "B그룹에서 무작위로 뽑은 값이 A그룹에서 뽑은 값보다 클 확률이 50%를 넘는가(확률적 우월성)"를 검정합니다. 매출 총합(평균 객단가 × 유저 수)이 목표인 A/B 테스트에서는 순위만 올랐는데 고래 고객이 빠져 총매출은 줄 수 있으므로 주의하세요.'
            },
            glossary: [
              {
                term: '비모수 검정 (Non-parametric Test)',
                easy: '데이터가 정규분포 같은 특정 분포 모양을 따른다는 가정 없이 순위나 부호만으로 수행하는 통계 검정입니다.',
                analogy: '정확한 체중(kg) 대신 "무거운 순서 등수"만 비교해 극단적 이상치의 영향을 차단하는 방식입니다.',
                examTip: '대응표본 2그룹 비모수 검정은 Wilcoxon Signed-Rank, 3그룹 이상 비모수 ANOVA는 Kruskal-Wallis 검정을 씁니다.'
              },
              {
                term: 'Mann-Whitney U 검정',
                easy: '독립된 두 그룹의 데이터를 합쳐 순위를 매긴 뒤, 두 그룹의 순위 분포가 통계적으로 다른지 판정하는 비모수 검정입니다.',
                analogy: 'A반과 B반 학생을 키순으로 한 줄로 세웠을 때 B반 학생이 유난히 뒤쪽(큰 순위)에 몰려 있는지 확인하는 것과 같습니다.',
                examTip: 'Python에서는 `scipy.stats.mannwhitneyu(a, b, alternative="two-sided")`로 즉시 실행합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '서열 척도(리커트 1~5점) · 소표본 극단 왜도 데이터에 Mann-Whitney U 적용' },
              { type: 'add', text: '총매출(평균)이 목적인 경우 순위 검정 결과를 평균 변화와 교차 검증' }
            ],
            paper: '<b>참고 문헌:</b> H. B. Mann & D. R. Whitney (1947), <i>On a Test of Whether one of Two Random Variables is Stochastically Larger than the Other</i>',
            hud: [
              { label: '이상치 내성', value: '순위 변환 → 극강 강건성', level: 'good' },
              { label: '적합 데이터', value: '5점 척도 · 소표본 우편향', level: 'good' },
              { label: '주의 사항', value: '평균(총매출) 검정과 다름', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'val', x: 24, y: 115, w: 215, h: 185, tone: 'amber', title: '극단값 포함 소표본', sub: 'A: [10, 12, 15, 18] / B: [14, 20, 25, 999]', badge: 'RAW VALUES', badgeTone: 'amber', lines: ['• 999 때문에 t-test 분산 폭발', '• 정규성 검정(Shapiro) 실패', '• 평균 비교가 불안정함'] },
                { id: 'rnk', x: 300, y: 115, w: 215, h: 185, tone: 'violet', pulse: true, title: '순위(Rank) 변환', sub: 'A+B 통합 정렬 후 등수 부여', badge: 'RANKING', badgeTone: 'violet', lines: ['• A 순위: 1, 2, 4, 5 (합=12)', '• B 순위: 3, 6, 7, 8 (합=24)', '• 999도 단순히 "8등"으로 압축', '• 극단값 왜곡 완벽 차단'] },
                { id: 'u', x: 575, y: 115, w: 215, h: 185, tone: 'green', title: 'U-통계량 & p-value', sub: '확률적 우월성 P(B > A) 판정', badge: 'NON-PARAM', badgeTone: 'green', lines: ['• 2그룹 독립: Mann-Whitney U', '• 2그룹 대응: Wilcoxon Signed', '• 3그룹 이상: Kruskal-Wallis', '• 단, 총매출 비교는 별도 확인'] }
              ],
              wires: [
                { id: 'r1', d: 'M 239 208 L 300 208', style: 'normal', label: '등수 변환', labelX: 270, labelY: 194 },
                { id: 'r2', d: 'M 515 208 L 575 208', style: 'ok', label: '순위합 검정', labelX: 545, labelY: 194 }
              ],
              packets: [
                { wire: 'r1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'r2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '부트스트래핑 (Bootstrap)',
            badge: '현대 데이터 사이언스',
            badgeTone: 'green',
            title: '중앙값이나 P95의 표준오차 공식이 없어도, 컴퓨터로 10,000번 복원추출하면 3초 만에 구합니다',
            body: '<p>평균의 신뢰구간은 <code>±1.96·SD/√n</code> 공식이 있지만, <b>중앙값(P50), P95 응답시간, LTV/CAC 비율, 매출 Gini 계수</b>처럼 복잡한 지표는 표준오차 수식이 없거나 극도로 까다롭습니다. 1979년 브래들리 에프론(Bradley Efron)이 고안한 <span class="term">부트스트래핑(Bootstrap)</span>이 이를 컴퓨터 연산력으로 해결합니다.</p><p>현재 가진 크기 <code>n</code>의 표본에서 <b>중복을 허용(복원추출, replace=True)해 크기 <code>n</code>의 가상 표본을 10,000번</b> 뽑아 매번 중앙값(또는 A-B 차이)을 기록합니다. 그 10,000개 숫자의 하위 2.5%와 상위 97.5% 지점이 바로 어떤 분포 가정도 필요 없는 <b>95% 부트스트랩 신뢰구간</b>입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '부트스트랩의 2가지 한계 (시니어 감각)',
              text: '① 원본 표본이 n=10처럼 너무 작거나 모집단을 대표하지 못하면(선택 편향) 부트스트랩을 10만 번 돌려도 편향이 고쳐지지 않습니다. ② 시계열처럼 앞뒤가 연결된 데이터는 일반 복원추출 대신 블록 부트스트랩(Block Bootstrap)을 써야 합니다.'
            },
            glossary: [
              {
                term: '부트스트래핑 (Bootstrapping)',
                easy: '가진 표본 하나를 작은 모집단으로 간주하고 중복 허용 복원추출을 수천 번 반복해 통계량의 신뢰구간과 p-value를 직접 시뮬레이션하는 기법입니다.',
                analogy: '국자(표본) 하나로 냄비 전체 간을 가늠하되, 그 국자 안의 재료를 수천 번 다시 섞어 떠보며 오차 폭을 스스로 재는 방식입니다.',
                examTip: 'Python에서는 `np.random.choice(data, size=(10000, len(data)), replace=True)` 또는 `scipy.stats.bootstrap`으로 3줄 구현 가능합니다.'
              },
              {
                term: '복원추출 (Sampling with Replacement)',
                easy: '표본을 하나 뽑아 기록한 뒤 다시 주머니에 도로 집어넣고 다음 표본을 뽑는 방식입니다.',
                analogy: '비복원추출로 n개 중 n개를 뽑으면 매번 똑같은 데이터만 나오므로, 부트스트랩은 반드시 복원추출(`replace=True`)이어야 합니다.',
                examTip: '이 원리는 머신러닝의 배깅(Bagging)과 랜덤 포레스트(Random Forest)의 핵심 엔진으로도 그대로 쓰입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '중앙값·P95·비율 지표 불확실성 추정에 10,000회 복원추출 부트스트랩 도입' },
              { type: 'add', text: '하위 2.5% ~ 상위 97.5% 백분위수로 분포 무관 95% 신뢰구간 산출' }
            ],
            paper: '<b>참고 문헌:</b> Bradley Efron (1979), <i>Bootstrap Methods: Another Look at the Jackknife</i>, Annals of Statistics / Bruce & Bruce (2020), Ch. 2',
            hud: [
              { label: '적용 지표', value: '중앙값 · P95 · LTV 비율', level: 'good' },
              { label: '추출 방식', value: '복원추출 10,000회', level: 'good' },
              { label: '한계 주의', value: '원본 선택편향은 치유 불가', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'orig', x: 24, y: 115, w: 190, h: 185, tone: 'blue', title: '원본 표본 (크기 n)', sub: '분포 가정 불가 (P95/중앙값)', badge: 'SAMPLE n', badgeTone: 'blue', lines: ['• 예: A안 vs B안 결제액', '• 수식 기반 SE 계산 불가', '• 이 표본을 가상 모집단화'] },
                { id: 'boot', x: 280, y: 45, w: 225, h: 330, tone: 'violet', pulse: true, title: '10,000회 복원추출 시뮬레이션', sub: 'replace=True, 크기 n 유지', badge: 'RESAMPLE ×10K', badgeTone: 'violet', lines: ['• #1 추출 → 중앙값 차이 +1,400원', '• #2 추출 → 중앙값 차이 +950원', '• #3 추출 → 중앙값 차이 +1,820원', '• ...', '• #10000 → 중앙값 차이 +1,210원', '', '→ 10,000개 통계량 히스토그램 완성'] },
                { id: 'ci', x: 570, y: 115, w: 220, h: 185, tone: 'green', title: '95% 백분위 신뢰구간', sub: '[2.5th ~ 97.5th Percentile]', badge: '95% BOOT CI', badgeTone: 'green', lines: ['• 하위 2.5%: +420원', '• 상위 97.5%: +2,180원', '• 0 미포함 → 통계적 유의!', '• 공식 없이 3초 만에 검증'] }
              ],
              wires: [
                { id: 'b1', d: 'M 214 208 L 280 208', style: 'normal', label: '복원추출', labelX: 247, labelY: 194 },
                { id: 'b2', d: 'M 505 208 L 570 208', style: 'ok', label: '2.5~97.5%', labelX: 538, labelY: 194 }
              ],
              packets: [
                { wire: 'b1', kind: 'data', count: 3, speed: 0.45 },
                { wire: 'b2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'da-m5',
    code: 'Stage 5',
    title: '온라인 A/B 테스트 완전 정복 (Kohavi 기반)',
    color: '#059669',
    lessons: [
      {
        id: 'da-5-1-randomization-srm',
        unit: '5-1',
        title: '무작위 배정(Randomization) & SRM(표본 비율 불일치) 검증',
        subtitle: 'A/B 테스트의 1번 관문: 해시 버킷팅 설계와 50:50이 50.8:49.2로 틀어지면 실험을 즉시 폐기해야 하는 이유',
        tags: [
          { text: 'A/B 테스트', tone: 'mint' },
          { text: 'SRM 검증', tone: 'sand' }
        ],
        goals: [
          '무작위 배정 단위(User vs Session) 결정 기준과 결정론적 해싱(Deterministic Hashing) 원리 이해',
          '50:50 배정에서 미세해 보이는 50.8:49.2 불균형이 왜 실험을 완전히 망가뜨리는지 SRM 카이제곱 검정으로 이해',
          '실험 결과 해석 전 반드시 통과해야 할 3대 무결성 체크(SRM · A/A 테스트 · 로그 유실) 확립'
        ],
        legend: [
          { kind: 'data', label: '해시 무작위 버킷팅' },
          { kind: 'bad', label: 'SRM 감지 → 실험 폐기' },
          { kind: 'ok', label: '무결성 통과' }
        ],
        steps: [
          {
            short: '해시 무작위 배정 & 분석 단위',
            badge: '실험 설계 1단계',
            badgeTone: 'blue',
            title: '무작위 배정은 알려진 교란변수뿐 아니라 "우리가 모르는 교란변수"까지 완벽히 상쇄합니다',
            body: '<p>온라인 <span class="term">A/B 테스트(RCT, 무작위 대조 실험)</span>가 인과추론의 황금 표준인 이유는, 동전 던지기처럼 무작위로 A(대조군)와 B(실험군)를 나누면 성별·기기·구매력·심지어 측정 불가능한 심리 성향까지 두 그룹에 똑같이 분포하기 때문입니다.</p><p>실무에서는 사용자가 새로고침할 때마다 A/B가 바뀌지 않도록 <code>hash(user_id + experiment_salt) % 100</code>을 쓰는 <span class="term">결정론적 해싱(Deterministic Hashing)</span>으로 버킷을 고정합니다. 이때 <b>배정 단위(Randomization Unit)</b>는 유저 경험 일관성을 위해 보통 <code>user_id</code>(비로그인 시 디바이스 쿠키)를 사용합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '왜 experiment_salt(실험별 소금값)를 섞을까?',
              text: '단순히 `user_id % 2`로 나누면 짝수 유저는 평생 모든 실험의 B안(실험군)만 보게 되는 "이월 효과(Carryover Effect)"가 발생합니다. 실험마다 고유한 `salt` 문자열을 붙여 해싱해야 실험 간 직교성(독립성)이 보장됩니다.'
            },
            glossary: [
              {
                term: '결정론적 해싱 (Deterministic Hashing)',
                easy: '같은 유저 ID와 실험 키를 넣으면 서버가 여러 대여도 항상 똑같은 A/B 버킷 번호가 나오도록 해시 함수로 배정하는 기술입니다.',
                analogy: 'DB에 수천만 명의 배정표를 저장하지 않고도 학번 공식 하나로 매번 똑같은 분반을 배정하는 것과 같습니다.',
                examTip: 'MurmurHash3나 MD5/SHA256 앞자리를 쓰며, 실험마다 다른 salt를 섞어 동시에 수십 개 A/B 테스트를 독립 운영합니다.'
              },
              {
                term: 'A/A 테스트',
                easy: '실제로 완전히 똑같은 화면을 A그룹과 B그룹에 나누어 보여주고, 전환율 차이가 0(p > 0.05)으로 나오는지 실험 플랫폼 자체를 검증하는 리허설입니다.',
                analogy: '정밀 저울로 무게를 재기 전에 빈 접시 양쪽이 정확히 0g 수평인지 먼저 영점 조절하는 것과 같습니다.',
                examTip: 'A/A 테스트에서 20번 중 1번(5%) 꼴로 우연히 p < 0.05가 뜨는 것은 정상이지만, 자주 뜨거나 비율이 깨지면 플랫폼 버그입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'user_id + experiment_salt 해싱으로 일관되고 독립적인 무작위 배정' },
              { type: 'add', text: '실험 플랫폼 구축/변경 시 A/A 테스트로 영점(오탐률 5%) 사전 검증' }
            ],
            paper: '<b>참고 문헌:</b> Ron Kohavi, Diane Tang, Ya Xu (2020), <i>Trustworthy Online Controlled Experiments</i>, Ch. 2 & 12',
            hud: [
              { label: '배정 단위', value: 'user_id (경험 일관성)', level: 'good' },
              { label: '배정 방식', value: 'Hash(uid + salt) % 100', level: 'good' },
              { label: '사전 검증', value: 'A/A 테스트 영점 점검', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'usr', x: 24, y: 120, w: 185, h: 175, tone: 'blue', title: '유입 트래픽', sub: 'user_id + exp_salt', badge: 'TRAFFIC', badgeTone: 'blue', lines: ['• iOS / Android 혼합', '• VIP / 신규 혼합', '• 모든 교란변수 혼재'] },
                { id: 'hsh', x: 275, y: 120, w: 220, h: 175, tone: 'violet', pulse: true, title: '결정론적 해시 버킷터', sub: 'hash(uid + "exp_2025_05") % 100', badge: 'HASHING', badgeTone: 'violet', lines: ['• 0~49 → Control (A, 50%)', '• 50~99 → Treatment (B, 50%)', '• 재접속해도 동일 그룹 유지', '• 타 실험과 완벽한 직교성'] },
                { id: 'grpA', x: 565, y: 45, w: 225, h: 140, tone: 'neutral', title: 'Control (A안 · 50%)', sub: '기존 UI · 기준선 측정', badge: 'GROUP A', badgeTone: 'blue', lines: ['• iOS 48% / VIP 10%', '• 기준 전환율 5.00%'] },
                { id: 'grpB', x: 565, y: 225, w: 225, h: 145, tone: 'green', title: 'Treatment (B안 · 50%)', sub: '신규 UI · 처치 효과 측정', badge: 'GROUP B', badgeTone: 'green', lines: ['• iOS 48% / VIP 10% (동일!)', '• 오직 UI 변경만 차이 존재'] }
              ],
              wires: [
                { id: 'r1', d: 'M 209 208 L 275 208', style: 'normal' },
                { id: 'r2', d: 'M 495 170 L 565 115', style: 'normal', label: '0~49', labelX: 530, labelY: 128 },
                { id: 'r3', d: 'M 495 245 L 565 298', style: 'ok', label: '50~99', labelX: 530, labelY: 286 }
              ],
              packets: [
                { wire: 'r1', kind: 'data', count: 3, speed: 0.4 },
                { wire: 'r2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'r3', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'SRM (표본 비율 불일치) 진단',
            badge: '실험 무결성 #1',
            badgeTone: 'red',
            title: '50:50으로 나눴는데 50,800명 vs 49,200명이라면? 그 실험 결과는 휴지통에 버려야 합니다',
            body: '<p><span class="term">SRM(Sample Ratio Mismatch, 표본 비율 불일치)</span>은 설정한 트래픽 분배 비율(예: 50:50)과 실제 관측된 그룹별 유저 수가 통계적으로 유의하게 어긋나는 현상입니다. 예컨대 A=50,800명, B=49,200명이면 얼핏 <b>50.8% : 49.2%</b>로 "고작 0.8%p 차이인데 괜찮지 않나?" 싶지만, 카이제곱 적합도 검정을 돌리면 <code>p = 0.0000004</code>로 <b>우연일 확률이 0에 가깝습니다</b>.</p><p>왜 치명적일까요? B안의 새 UI가 구형 안드로이드에서 크래시가 나거나 로딩이 느려 <b>로그가 전송되기 전에 이탈한 유저 1,600명이 통째로 증발</b>했기 때문입니다. 남은 B안 유저는 쾌적한 최신폰 유저만 살아남아(생존자 편향) 전환율이 가짜로 급등합니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Kohavi의 철칙: "SRM p < 0.001이면 모든 지표를 보지 말고 즉시 중단!"',
              text: '마이크로소프트·링크드인·에어비앤비 실험 플랫폼은 전환율을 계산하기 전에 SRM 카이제곱 검정을 최우선 게이트로 돌립니다. SRM이 떴는데도 "나머지 99%로 분석하자"고 강행하면 반드시 잘못된 배포로 이어집니다.'
            },
            glossary: [
              {
                term: 'SRM (Sample Ratio Mismatch)',
                easy: '실험 설계 비율(예: 50:50)과 실제 수집된 A/B 표본 비율이 카이제곱 검정상 통계적으로 유의하게(보통 p < 0.001) 어긋나는 치명적 결함입니다.',
                analogy: '동전을 10만 번 던졌는데 앞면이 50,800번 나왔다면 우연이 아니라 동전이 휘어진(버그가 있는) 것입니다.',
                examTip: '주요 SRM 원인: 봇 필터링 비대칭, B안 페이지 로딩 지연/크래시로 인한 로그 유실, 리다이렉트 누락, 캐시 오염.'
              },
              {
                term: '트리거링 (Triggering)',
                easy: '전체 사이트 방문자가 아니라 실제로 변경된 기능(예: 결제 페이지)에 도달한 유저만 실험 분석 대상에 포함하는 기법입니다.',
                analogy: '결제 버튼 색깔을 바꾸는 실험에 메인 화면만 보고 나간 유저 95%를 섞으면 희석(Dilution) 때문에 효과를 못 찾습니다.',
                examTip: '트리거 조건 자체에 B안의 영향이 들어가면 SRM이 유발되므로, A/B 모두 동일한 시점(기능 노출 직전)에 트리거 로그를 찍어야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '모든 A/B 테스트 분석 1단계로 SRM 카이제곱 적합도 검정(p < 0.001 경고) 자동화' },
              { type: 'add', text: 'SRM 발생 시 브라우저·OS·앱버전별로 분해해 로그 누락/크래시 원인 즉시 추적' }
            ],
            paper: '<b>참고 문헌:</b> Aleksander Fabijan et al. (2019), <i>Diagnosing Sample Ratio Mismatch in Online Controlled Experiments</i>, KDD 2019',
            hud: [
              { label: '관측 비율', value: '50,800 vs 49,200 (0.8%p차)', level: 'warn' },
              { label: 'SRM p-value', value: 'p = 4.2e-7 (FAIL!)', level: 'bad' },
              { label: '필수 조치', value: '결과 폐기 · 버그 디버깅', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'exp', x: 24, y: 120, w: 195, h: 175, tone: 'blue', title: '실험 배정 (50 : 50)', sub: '총 100,000명 균등 배정', badge: 'EXPECTED', badgeTone: 'blue', lines: ['• 기대 A: 50,000명', '• 기대 B: 50,000명', '• 해시 배정은 정상 작동'] },
                { id: 'bug', x: 285, y: 120, w: 225, h: 175, tone: 'red', pulse: 'bad', title: 'B안 로그 유실 (숨은 버그)', sub: '구형 폰에서 B안 렌더링 크래시', badge: 'DROP 1,600', badgeTone: 'red', lines: ['• 관측 A: 50,800명 (50.8%)', '• 관측 B: 49,200명 (49.2%)', '• χ² = 25.6, p = 0.0000004!', '• 저전환 구형폰 유저만 B에서 증발'] },
                { id: 'gate', x: 575, y: 45, w: 215, h: 145, tone: 'red', title: 'SRM 미검증 시 참사', sub: '가짜 승리 (+3.5% 상승 착시)', badge: 'FALSE WIN', badgeTone: 'red', lines: ['• 고성능 폰만 남은 B안이 압승', '• 그대로 배포 시 매출 폭락!'] },
                { id: 'fix', x: 575, y: 225, w: 215, h: 145, tone: 'green', pulse: true, title: 'SRM 게이트 자동 차단', sub: 'OS·앱버전 분해로 버그 포착', badge: 'PROTECTED', badgeTone: 'green', lines: ['• p < 0.001 → 실험 자동 무효화', '• 크래시 수정 후 깨끗이 재실험'] }
              ],
              wires: [
                { id: 's1', d: 'M 219 208 L 285 208', style: 'warn', label: '로그 수집', labelX: 252, labelY: 194 },
                { id: 's2', d: 'M 510 165 L 575 115', style: 'bad', label: '무시 시 ×', labelX: 542, labelY: 126 },
                { id: 's3', d: 'M 510 245 L 575 298', style: 'ok', label: 'SRM 차단', labelX: 542, labelY: 286 }
              ],
              packets: [
                { wire: 's1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 's2', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 's3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-5-2-sample-size-power',
        unit: '5-2',
        title: '표본 크기 설계: MDE · 검정력(80%) · 1종/2종 오류',
        subtitle: '"며칠 동안 몇 명에게 실험해야 하나요?"에 정확히 답하는 표본 크기 공식과 1/δ² 법칙',
        tags: [
          { text: '표본 크기', tone: 'mint' },
          { text: 'MDE · 검정력', tone: 'blue' }
        ],
        goals: [
          '1종 오류(α=5%, 거짓 양성)와 2종 오류(β=20%, 검정력 80%)의 비즈니스 트레이드오프 이해',
          '최소 탐지 효과(MDE)가 절반으로 줄면 필요 표본 수가 4배(1/δ²) 급증하는 수식 직관 파악',
          '요일 주기를 고려한 최소 1~2주 실험 기간 산정과 저트래픽 대안 수립'
        ],
        legend: [
          { kind: 'bad', label: '1종 오류 (α=5%)' },
          { kind: 'warn', label: '2종 오류 (β=20%)' },
          { kind: 'ok', label: '검정력 (1-β=80%)' }
        ],
        steps: [
          {
            short: '1종 오류(α) vs 2종 오류(β) & 검정력',
            badge: '오류 트레이드오프',
            badgeTone: 'blue',
            title: '가짜 성공을 배포하는 실수(α)와 진짜 보석을 놓치는 실수(β) 사이의 균형을 맞춥니다',
            body: '<p>실험 판정에는 두 가지 오류 위험이 공존합니다. <span class="term">1종 오류(α, 유의수준, 보통 5%)</span>는 <b>실제 효과가 없는데 있다고 착각해 헛된 기능을 배포하는 거짓 양성(False Positive)</b>입니다. 반대로 <span class="term">2종 오류(β, 보통 20%)</span>는 <b>실제로 훌륭한 개선인데 표본 부족으로 못 알아보고 버리는 거짓 음성(False Negative)</b>입니다.</p><p>여기서 <code>1 - β</code>(업계 표준 <b>80%</b>)를 <span class="term">통계적 검정력(Statistical Power)</span>이라 부릅니다. 즉 "진짜 MDE만큼의 개선이 존재할 때, 우리 실험이 이를 80% 확률로 포착할 수 있도록" 사전에 충분한 표본을 모아야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '화재 경보기 비유로 평생 안 헷갈리기',
              text: '1종 오류(α)는 불도 안 났는데 경보기가 울리는 "오작동(거짓 경보)", 2종 오류(β)는 진짜 불이 났는데 경보기가 안 울리는 "미탐지(놓침)"입니다. 검정력(80%)은 진짜 불이 났을 때 경보기가 제대로 울릴 확률입니다.'
            },
            glossary: [
              {
                term: '1종 오류 (Type I Error, α)',
                easy: '실제로는 차이가 없는데(H₀ 참) 우연 때문에 차이가 있다고 잘못 판정하는 거짓 양성 오류입니다(표준 α = 0.05).',
                analogy: '무죄인 피고인에게 잘못 유죄 판결을 내리는 오판과 같습니다.',
                examTip: '결제 시스템 개편처럼 잘못 배포했을 때 리스크가 막대한 실험은 α를 0.05보다 엄격한 0.01로 낮춥니다.'
              },
              {
                term: '통계적 검정력 (Statistical Power, 1 - β)',
                easy: '실제로 목표한 효과(MDE)가 존재할 때, 실험이 통계적으로 유의함(p < α)을 제대로 탐지해낼 확률입니다(표준 80%).',
                analogy: '현미경의 배율(해상도)과 같습니다. 검정력이 30%인 저배율 실험은 보물이 있어도 70% 확률로 못 보고 지나칩니다.',
                examTip: '표본이 부족한 저검정력(Underpowered) 실험은 유의하게 나와도 효과 크기가 과장되는 "승자의 저주(Winner\'s Curse)"를 낳습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '실험 착수 전 유의수준(α=5%)과 목표 검정력(1-β=80%) 사전 확정' },
              { type: 'del', text: '표본 계산 없이 감으로 3일만 돌리고 "효과 없음" 성급한 기각 방지' }
            ],
            paper: '<b>참고 문헌:</b> Jacob Cohen (1988), <i>Statistical Power Analysis for the Behavioral Sciences</i> / Kohavi et al. (2020), Ch. 2',
            hud: [
              { label: '유의수준 (α)', value: '5% (거짓 양성 상한)', level: 'warn' },
              { label: '검정력 (1-β)', value: '80% (표준 탐지 확률)', level: 'good' },
              { label: '미달 위험', value: '진짜 개선 70% 놓침', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 45, w: 365, h: 155, tone: 'green', title: '현실: 효과 없음 (H₀ 참)', sub: 'A안 = B안 (진짜 차이 0)', badge: 'NULL WORLD', badgeTone: 'blue', lines: ['• 기각 안 함 (95%) → 올바른 유지 (OK)', '• 기각 함 (α = 5%) → 1종 오류 (거짓 양성!)', '  → 쓸데없는 기능 배포 & 코드 복잡도 증가'] },
                { id: 't2', x: 24, y: 225, w: 365, h: 155, tone: 'violet', title: '현실: 진짜 개선 (H₁ 참, +MDE)', sub: 'B안이 실제로 MDE만큼 우세', badge: 'ALT WORLD', badgeTone: 'violet', lines: ['• 기각 함 (1-β = 80%) → 검정력! 올바른 채택', '• 기각 못 함 (β = 20%) → 2종 오류 (거짓 음성!)', '  → 돈 벌어줄 아이디어를 표본 부족으로 폐기'] },
                { id: 'lev', x: 435, y: 45, w: 355, h: 335, tone: 'blue', pulse: true, title: '검정력(Power)을 결정하는 4대 레버', sub: '실험 전 반드시 고정해야 할 파라미터', badge: '4 LEVERS', badgeTone: 'blue', lines: ['1. 표본 크기 (n) ↑ → 검정력 급상승', '2. 최소 탐지 효과 (MDE) ↑ → 필요 n 급감', '3. 지표 분산 (σ²) ↓ → CUPED/윈저라이징', '4. 유의수준 (α) ↑ → 단, 거짓 양성 증가', '', '실무 표준: α=0.05 (양측), Power=80%', '→ 실험실 1번에서 실시간 계산 체험!'] }
              ],
              wires: [
                { id: 'e1', d: 'M 389 122 L 435 122', style: 'warn' },
                { id: 'e2', d: 'M 389 302 L 435 302', style: 'ok' }
              ],
              packets: [
                { wire: 'e1', kind: 'warn', count: 1, speed: 0.35 },
                { wire: 'e2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'MDE와 1/δ² 표본 크기 법칙',
            badge: '실무 공식',
            badgeTone: 'green',
            title: '잡아내고 싶은 효과(MDE)를 절반으로 줄이면, 필요한 트래픽과 실험 기간은 "4배"로 뜁니다',
            body: '<p>그룹당 필요 표본 크기 근사 공식(α=5%, 검정력 80%)은 매우 간결합니다: <code>n ≈ 16 × σ² / δ²</code> (비율 지표는 <code>16 × p(1-p) / δ²</code>). 여기서 <code>δ</code>가 바로 <span class="term">최소 탐지 효과(MDE, Minimum Detectable Effect)</span>입니다.</p><p>분모에 <code>δ²</code>(제곱!)이 들어가므로 <b>기준 전환율 5%에서 상대 +10%(δ=0.5%p)를 잡으려면 그룹당 약 30,400명</b>이 필요하지만, 절반 크기인 <b>상대 +5%(δ=0.25%p)를 잡으려면 정확히 4배인 121,600명</b>이 필요합니다. 또한 평일/주말 행동 차이를 반영하려면 계산상 3일 만에 표본이 채워지더라도 <b>최소 1~2주(7일 배수)</b>를 채워야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '스타트업 저트래픽 생존 전략 3가지',
              text: '일 방문자가 적어 결제 전환율(1%) 실험에 6개월이 걸린다면? ① 최종 결제 대신 상단 대리 지표(장바구니 추가율 15%)로 MDE 확보, ② 작은 버튼 색 대신 큰 변화(대담한 UX 개편)로 MDE 키우기, ③ 정성 유저 인터뷰·세션 리플레이와 병행하세요.'
            },
            glossary: [
              {
                term: 'MDE (Minimum Detectable Effect, 최소 탐지 효과)',
                easy: '이 실험이 80% 확률로 확실히 잡아내고자 하는 "비즈니스적으로 의미 있는 최소한의 지표 개선 폭"입니다.',
                analogy: '저울의 최소 눈금과 같습니다. 1kg 차이를 재는 저울은 싸지만 1g 차이를 재려면 100만 배 정밀한(많은 표본) 장비가 필요합니다.',
                examTip: '16·σ²/δ² 공식을 외워 두면 회의 자리에서 10초 만에 암산으로 실험 가능 기간을 산출할 수 있습니다.'
              },
              {
                term: '요일 주기 효과 (Day-of-Week Effect)',
                easy: '월요일 직장인 트래픽과 토요일 쇼핑 트래픽의 전환율·객단가가 크게 다른 주간 주기성입니다.',
                analogy: '월~수 3일만 실험하면 주말 쇼핑객에게 B안이 어떤 반응을 보이는지 전혀 모른 채 결론 내리게 됩니다.',
                examTip: '최소 7일(권장 14일)의 완전한 주간 사이클을 채워야 요일 편향 없는 일반화 가능한 결과를 얻습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'n ≈ 16·σ²/δ² 공식으로 실험 전 그룹당 표본 수 및 예상 일수 사전 계산' },
              { type: 'add', text: '트래픽 충분 시에도 요일 효과 통제를 위해 최소 7~14일(주 단위) 실행' }
            ],
            paper: '<b>참고 문헌:</b> Ron Kohavi et al. (2020), Ch. 17 (Statistical Power & Sample Size) — n ≈ 16σ²/δ² Rule of Thumb',
            hud: [
              { label: '암산 공식', value: 'n ≈ 16 · σ² / MDE²', level: 'good' },
              { label: 'MDE 1/2 축소', value: '필요 표본 4배 급증!', level: 'warn' },
              { label: '최소 기간', value: '7~14일 (요일 주기 포함)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bar', x: 24, y: 40, w: 380, h: 345, tone: 'blue', title: 'MDE(상대 개선폭)에 따른 그룹당 필요 표본 수', sub: '기준 전환율 5%, α=5%, 검정력 80% 기준 (1/δ² 폭발!)', badge: '1 / MDE² LAW', badgeTone: 'blue', chart: { type: 'bars', items: [{ label: 'MDE +20% (1%p)', value: 7, color: '#10b981' }, { label: 'MDE +10% (0.5%p)', value: 25, color: '#3b82f6' }, { label: 'MDE +5% (0.25%p)', value: 100, color: '#ef4444' }] } },
                { id: 'calc', x: 440, y: 40, w: 350, h: 160, tone: 'violet', pulse: true, title: '실전 기간 산정 예시', sub: '일 방문자 10,000명 (그룹당 5,000명/일)', badge: 'DURATION', badgeTone: 'violet', lines: ['• MDE +20% → 7,600명 → 2일 (최소 7일 실행)', '• MDE +10% → 30,400명 → 7일 (적정!)', '• MDE +5%  → 121,600명 → 25일 (장기)', '• MDE +2%  → 760,000명 → 152일 (불가!)'] },
                { id: 'opt', x: 440, y: 225, w: 350, h: 160, tone: 'green', title: '표본 부족 시 3대 해법', sub: '무작정 기간만 늘리지 않는 시니어 전략', badge: 'SOLUTIONS', badgeTone: 'green', lines: ['1. 상단 대리 지표(클릭/장바구니) 활용', '2. 과감한 제품 변경으로 MDE 자체 확대', '3. CUPED 분산 감소로 필요 표본 30~50% 절감'] }
              ],
              wires: [
                { id: 'p1', d: 'M 404 120 L 440 120', style: 'normal' },
                { id: 'p2', d: 'M 404 300 L 440 300', style: 'ok' }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-5-3-peeking-multiple',
        unit: '5-3',
        title: 'Peeking(조기 엿보기) 문제 & 다중비교 보정(Bonferroni / FDR)',
        subtitle: '매일 p-value를 훔쳐보다 0.05 넘는 날 바로 종료하면 가짜 승리 확률이 5%가 아니라 30%로 폭증합니다',
        tags: [
          { text: 'Peeking 함정', tone: 'sand' },
          { text: '다중비교 보정', tone: 'violet' }
        ],
        goals: [
          '고정 기간 검정 중 매일 결과를 엿보고 조기 종료(Peeking)할 때 거짓 양성률이 폭증하는 메커니즘 이해',
          '사전 기간 고정(Fixed Horizon) vs 순차 검정(Sequential Testing · Always-Valid p-value) 선택 이해',
          'A/B/C/D 다중안 및 20개 다중지표 동시 평가 시 Bonferroni와 Benjamini-Hochberg(FDR) 보정 적용'
        ],
        legend: [
          { kind: 'bad', label: 'Peeking 거짓 양성 폭증' },
          { kind: 'warn', label: '다중비교 오류 누적' },
          { kind: 'ok', label: '기간 고정 · FDR 보정' }
        ],
        steps: [
          {
            short: 'Peeking(조기 엿보기) 참사',
            badge: '실무 최빈 오류',
            badgeTone: 'red',
            title: '효과가 0인 A/A 실험도 14일 동안 매일 훔쳐보고 p < 0.05 뜨는 날 멈추면 25%가 가짜 승리합니다',
            body: '<p>고전적 가설검정(Fixed Horizon Test)은 <b>사전에 정한 표본 크기(예: 14일)가 다 모였을 때 단 한 번만</b> p-value를 확인한다는 전제에서 1종 오류 5%를 보장합니다. 만약 매일 대시보드를 엿보며(<span class="term">Peeking</span>) 4일 차에 우연히 <code>p = 0.03</code>이 떴다고 실험을 조기 종료해 버리면, 실제 거짓 양성률은 <b>5%에서 25~30% 이상으로 폭증</b>합니다.</p><p>조기 종료가 꼭 필요하다면 일반 p-value 대신 알파를 기간에 걸쳐 나누어 쓰는 <span class="term">순차 검정(Sequential Testing / Group Sequential / Always-Valid p-value)</span>을 플랫폼에 도입해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '예외: 가드레일 장애는 즉시 중단(Kill Switch)',
              text: '"실험 중간에 절대 끄지 마라"는 규칙은 "긍정적 승리를 조기 선언할 때"의 이야기입니다. 결제 에러율 폭증, 크래시 급증, SRM 발생 같은 치명적 가드레일 침해가 보이면 즉시 실험을 중단(Rollback)해야 합니다.'
            },
            glossary: [
              {
                term: 'Peeking (조기 엿보기 / Optional Stopping)',
                easy: '실험 목표 표본이 모이기 전에 수시로 p-value를 확인하다가 유의하게 보이는 순간 실험을 멈추고 승리를 선언하는 통계 오류입니다.',
                analogy: '동전 던지기에서 우연히 앞면이 앞서가는 순간 "내가 이겼으니 게임 끝!"이라고 외치는 반칙과 같습니다.',
                examTip: 'Optimizely·Statsig·Eppo 같은 현대 실험 플랫폼은 Peeking을 막기 위해 순차 검정(mSPRT)이나 베이지안 분석을 제공합니다.'
              },
              {
                term: '순차 검정 (Sequential Testing)',
                easy: '실험 도중 여러 번 확인해도 전체 1종 오류율이 5%를 넘지 않도록 초반 임계선을 훨씬 엄격하게(예: p < 0.001) 설정하는 검정 기법입니다.',
                analogy: '초반에는 압도적 점수 차(KO)가 나야만 조기 종료를 허락하고, 애매하면 끝까지 경기를 치르게 하는 규칙입니다.',
                examTip: '순차 검정의 대가는 일반 고정 기간 검정보다 평균적으로 약 10~20% 더 많은 표본이 필요하다는 점입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '매일 p-value 확인 후 0.05 돌파 즉시 승리 선언하는 Peeking 금지' },
              { type: 'add', text: '사전 산정 표본 도달 시 1회 판정(Fixed Horizon) 또는 순차 검정(Sequential) 적용' }
            ],
            paper: '<b>참고 문헌:</b> Ramesh Johari et al. (2017), <i>Peeking at A/B Tests: Why it matters, and what to do about it</i>, KDD 2017',
            hud: [
              { label: '1회 판정 오탐률', value: '5.0% (설계 준수)', level: 'good' },
              { label: '14일 Peeking', value: '25~30% (가짜 승리!)', level: 'bad' },
              { label: '안전 조기종료', value: 'Sequential Testing 사용', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ch', x: 24, y: 40, w: 385, h: 345, tone: 'red', title: 'A/A 실험(효과=0)의 14일간 p-value 궤적', sub: '4일 차 우연한 하락(p=0.03)에 속아 조기 종료하는 함정', badge: 'PEEKING TRAP', badgeTone: 'red', chart: { type: 'equity', series: [{ label: '실제 p-value 변동 (14일 후 0.42 수렴)', color: '#3b82f6', points: [38, 22, 11, 3, 9, 18, 29, 42] }, { label: '위험 경계선 (α = 0.05 = 5%)', color: '#ef4444', dashed: true, points: [5, 5, 5, 5, 5, 5, 5, 5] }] } },
                { id: 'bad', x: 440, y: 40, w: 350, h: 155, tone: 'red', pulse: 'bad', title: 'Peeking으로 4일 차 조기 종료', sub: '실제 효과 0인데 "대성공!" 오판', badge: 'FALSE POSITIVE', badgeTone: 'red', lines: ['• 14일 내내 훔쳐보면 5%선 터치 확률 25%+', '• 가짜 승리 배포 → 다음 달 성과 원복', '• 팀의 실험 신뢰도 전면 붕괴'] },
                { id: 'ok', x: 440, y: 225, w: 350, h: 155, tone: 'green', pulse: true, title: '올바른 두 가지 해결책', sub: '고정 기간 준수 또는 순차 검정', badge: 'SOLUTION', badgeTone: 'green', lines: ['1. Fixed Horizon: 14일 표본 채운 뒤 1회 판정', '2. Sequential Testing: 초반엔 p<0.001 요구', '3. 장애·SRM은 즉시 Kill Switch로 중단'] }
              ],
              wires: [
                { id: 'p1', d: 'M 409 118 L 440 118', style: 'bad' },
                { id: 'p2', d: 'M 409 300 L 440 300', style: 'ok' }
              ],
              packets: [
                { wire: 'p1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '다중비교 보정 (Bonferroni vs FDR)',
            badge: '다중 검정 방어',
            badgeTone: 'violet',
            title: '지표 20개를 동시에 뜯어보면, 아무 효과가 없어도 1개 이상은 64% 확률로 p < 0.05가 뜹니다',
            body: '<p>실험 1개에서 1종 오류 확률이 5%라면, 서로 독립인 지표 20개(또는 세그먼트 20개)를 동시에 검정할 때 <b>최소 1개 이상에서 가짜 승리가 뜰 확률은 <code>1 - (1 - 0.05)²⁰ = 64.2%</code></b>에 달합니다. 이를 <span class="term">다중비교 문제(Multiple Testing Problem)</span>라 합니다.</p><p>해법은 두 가지입니다. ① <span class="term">본페로니(Bonferroni) 보정</span>은 유의수준을 검정 횟수 <code>m</code>으로 나누어(<code>α / m</code>, 예: 0.05/20 = 0.0025) 극도로 엄격하게 FWER을 통제합니다. ② <span class="term">벤자미니-호크버그(Benjamini-Hochberg, FDR)</span>는 발견된 양성 중 거짓 양성 비율을 5% 이하로 관리해 검정력을 덜 희생하면서 실무에서 가장 널리 쓰입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '가장 좋은 예방법: "사전 1차 성공 지표(OEC)는 딱 1개만!"',
              text: '실험 설계 문서에 최종 의사결정용 Primary Metric(OEC)을 단 1개만 사전 못 박아 두면 다중비교 문제가 원천 사라집니다. 나머지 10개 보조 지표에서 우연히 발견한 패턴은 결론이 아니라 "다음 실험 가설"로만 활용하세요.'
            },
            glossary: [
              {
                term: '본페로니 보정 (Bonferroni Correction)',
                easy: 'm번 동시에 가설검정을 할 때 유의수준을 α/m으로 엄격하게 낮추어 전체 중 단 1개의 거짓 양성도 막으려는 보수적 보정법입니다.',
                analogy: '시험 10과목을 치면서 전체 과목 중 단 하나라도 찍어서 맞힐 확률을 5% 아래로 막기 위해 합격 커트라인을 극도로 높이는 방식입니다.',
                examTip: '검정 횟수가 3~5개(A/B/C/D안)일 때는 깔끔하지만, 50개 이상에서는 너무 보수적이어서 진짜 효과까지 다 놓칩니다.'
              },
              {
                term: 'FDR (False Discovery Rate · Benjamini-Hochberg)',
                easy: '"유의하다고 채택한 결과들 중에서 거짓 양성이 차지하는 비율"을 목표치(예: 5%) 이하로 통제하는 실무 친화적 다중비교 보정법입니다.',
                analogy: '본페로니가 "단 1명의 억울한 오판도 불허"라면, FDR은 "합격자 중 오판 비율을 5% 이내로 유지"해 탐색 검정력을 지킵니다.',
                examTip: 'Python `statsmodels.stats.multitest.multipletests(pvals, method="fdr_bh")`로 한 줄 적용합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '실험 사전 문서에 Primary Metric(OEC) 1개 고정으로 다중비교 원천 억제' },
              { type: 'add', text: 'A/B/C/D 다중안은 Bonferroni, 다수 세그먼트 탐색은 FDR(BH) 보정 적용' }
            ],
            paper: '<b>참고 문헌:</b> Yoav Benjamini & Yosef Hochberg (1995), <i>Controlling the False Discovery Rate</i>, JRSS-B',
            hud: [
              { label: '20개 무보정 오탐', value: '64.2% (거짓 발견!)', level: 'bad' },
              { label: 'Bonferroni (소수)', value: 'α / m (초보수 FWER)', level: 'warn' },
              { label: 'FDR (BH · 다수)', value: '거짓 발견율 5% 통제', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm', x: 24, y: 115, w: 205, h: 185, tone: 'red', pulse: 'bad', title: '무보정 20회 검정', sub: '1 - (0.95)²⁰ = 64.2% 오탐!', badge: 'P-HACKING', badgeTone: 'red', lines: ['• A/B/C/D + 20개 지표/세그먼트', '• "30대 여성 iOS에서 p=0.04!"', '• 사후 낚시질(p-hacking) 발생'] },
                { id: 'bon', x: 295, y: 40, w: 225, h: 150, tone: 'amber', title: '1. Bonferroni 보정', sub: '기준선 = 0.05 ÷ m', badge: 'FWER (엄격)', badgeTone: 'amber', lines: ['• 4개 안 비교 → p < 0.0125', '• 장점: 단 1개 오탐도 강력 차단', '• 단점: m 크면 검정력 급감'] },
                { id: 'fdr', x: 295, y: 225, w: 225, h: 150, tone: 'green', pulse: true, title: '2. Benjamini-Hochberg (FDR)', sub: 'p값 오름차순 정렬 후 (k/m)·α 비교', badge: 'FDR (실무표준)', badgeTone: 'green', lines: ['• 채택 목록 내 오탐 비율 ≤ 5%', '• 장점: 검정력 손실 최소화', '• 대규모 세그먼트 탐색 최적'] },
                { id: 'oec', x: 585, y: 115, w: 205, h: 185, tone: 'blue', title: '최선의 설계: OEC 단일화', sub: 'Primary 1개 + 보조 가설화', badge: 'PRE-REGISTER', badgeTone: 'blue', lines: ['• 결정 지표는 사전 1개만 확정', '• 나머지 발견은 다음 실험 가설', '• p-hacking 구조적 차단'] }
              ],
              wires: [
                { id: 'd1', d: 'M 229 175 L 295 115', style: 'warn' },
                { id: 'd2', d: 'M 229 240 L 295 300', style: 'ok' },
                { id: 'd3', d: 'M 520 115 L 585 175', style: 'normal' },
                { id: 'd4', d: 'M 520 300 L 585 240', style: 'ok' }
              ],
              packets: [
                { wire: 'd1', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'd2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'd4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-5-4-novelty-cuped',
        unit: '5-4',
        title: '네트워크 효과 · 노벨티 효과 · CUPED 분산 감소',
        subtitle: '시니어 실험 설계의 3대 고급 주제: 마켓 간섭(SUTVA 위반), 신기함 거품, 그리고 필요 표본을 절반으로 줄이는 CUPED',
        tags: [
          { text: '고급 A/B', tone: 'mint' },
          { text: 'CUPED', tone: 'violet' }
        ],
        goals: [
          '배달·택시·SNS에서 B그룹 처치가 A그룹까지 오염시키는 네트워크 간섭(SUTVA 위반)과 클러스터/스위치백 해법 이해',
          '신규 유저 vs 기존 유저 비교로 초기 반짝 상승(Novelty Effect)과 거부감(Primacy Effect) 진단',
          '실험 전 과거 행동 데이터를 공변량으로 활용해 분산을 30~50% 축소하는 Microsoft CUPED 원리 습득'
        ],
        legend: [
          { kind: 'bad', label: '그룹 간 간섭(SUTVA 위반)' },
          { kind: 'warn', label: '노벨티 거품 소멸' },
          { kind: 'ok', label: 'CUPED 분산 40% 축소' }
        ],
        steps: [
          {
            short: '네트워크 간섭 & 노벨티 효과',
            badge: '실험 왜곡 2대장',
            badgeTone: 'amber',
            title: 'B그룹 승객에게 할인 쿠폰을 뿌리면 기사들이 B로 몰려 A그룹 배차가 망가집니다',
            body: '<p>일반 A/B 테스트는 <b>한 유저의 처치가 다른 유저의 결과에 영향을 주지 않는다</b>는 <span class="term">SUTVA(안정적 단위 처치값 가정)</span>를 전제합니다. 하지만 우버·배달의민족·당근마켓 같은 양면 마켓에서는 B그룹이 한정된 기사·매물을 독식하면 대조군 A그룹의 실적이 떨어져 <b>효과가 실제보다 2배 과장(카니발라이제이션)</b>됩니다. 이때는 유저 단위가 아니라 <b>지역 단위(Geo Cluster)</b>나 <b>시간대 교대(Switchback)</b> 배정을 씁니다.</p><p>또한 <span class="term">노벨티 효과(Novelty Effect)</span>는 기존 유저가 새 버튼이 신기해서 첫 3일만 눌러보다 원래대로 식는 현상입니다. 이를 잡으려면 <b>신규 가입자(기존 UI를 모르는 집단)</b>의 효과 추이와 2~3주 장기 추세를 따로 분해해 봐야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '반대 현상: 프라이머시 효과(Primacy Effect)',
              text: 'UI를 훌륭하게 개편했는데도 기존 헤비 유저들이 "익숙한 버튼 위치가 바뀌어 불편하다"며 첫 주에 전환율이 하락했다가 2~3주 뒤 반등하는 현상이 Primacy Effect입니다. 역시 신규 유저 세그먼트를 따로 보면 즉시 구분됩니다.'
            },
            glossary: [
              {
                term: 'SUTVA & 네트워크 간섭 (Network Interference)',
                easy: '실험군(B)에게 준 혜택이 대조군(A)의 자원이나 경험에 직접 영향을 미쳐 두 그룹의 독립성이 깨지는 현상입니다.',
                analogy: '같은 식당에서 B테이블 손님에게만 패스트트랙을 주면 A테이블 음식 서빙이 늦어져 A와 B의 차이가 2배로 부풀려집니다.',
                examTip: '공유 자원(배달기사·재고·입찰)이 있는 플랫폼은 Switchback(30분마다 도시 전체 A/B 교대)이나 지역 클러스터 실험을 설계합니다.'
              },
              {
                term: '노벨티 효과 (Novelty Effect)',
                easy: '새롭고 낯선 디자인에 대한 일시적 호기심 때문에 실험 초반에만 지표가 반짝 상승했다가 시간이 지나면 사라지는 효과입니다.',
                analogy: '새로 생긴 화려한 간판에 첫 주만 손님이 몰렸다가 맛이 똑같아 2주 뒤 원래 매출로 돌아오는 현상입니다.',
                examTip: '노벨티가 의심되면 "실험 경과일별 일일 효과(Lift) 그래프"가 우하향하는지 확인하고, 기존 유저 vs 신규 유저로 쪼개 보세요.'
              }
            ],
            changes: [
              { type: 'add', text: '양면 마켓·SNS 간섭 환경에서는 유저 배정 대신 지역 클러스터/스위치백 적용' },
              { type: 'add', text: '노벨티/프라이머시 검증을 위해 신규 유저 분리 및 2~3주 시계열 Lift 추적' }
            ],
            paper: '<b>참고 문헌:</b> Kohavi et al. (2020), Ch. 22 (Leakage and Interference) / DoorDash & Uber Switchback Experimentation',
            hud: [
              { label: '마켓 간섭 해법', value: 'Switchback · 지역 클러스터', level: 'good' },
              { label: '노벨티 진단', value: '신규 유저 분리 · 추세 확인', level: 'good' },
              { label: '위반 시 리스크', value: '효과 2배 과장 · 거품 배포', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'sb', x: 24, y: 45, w: 365, h: 155, tone: 'red', pulse: 'bad', title: 'SUTVA 위반: 유저 단위 배정 (마켓 간섭)', sub: '한정된 배달 기사·재고를 A와 B가 공유', badge: 'INTERFERENCE', badgeTone: 'red', lines: ['• B그룹 쿠폰 → 기사들이 B로 집중', '• A그룹 대기시간 폭증 → A 전환 급락', '• (B - A) 차이가 실제의 2배로 뻥튀기!'] },
                { id: 'sw', x: 24, y: 225, w: 365, h: 155, tone: 'green', pulse: true, title: '해법: 스위치백(Switchback) / 지역 클러스터', sub: '시간 블록(30분) 또는 도시 단위로 전체 전환', badge: 'ISOLATED', badgeTone: 'green', lines: ['• 12:00~12:30 서울 전체 A / 12:30~13:00 전체 B', '• 또는 부산(A) vs 대구(B) 지역 단위 분리', '• 공급·수요 간섭 없이 순수 전체 효과 측정'] },
                { id: 'nov', x: 430, y: 45, w: 360, h: 335, tone: 'amber', title: '노벨티 효과(Novelty) vs 진짜 효과 궤적', sub: '초반 3일 반짝 상승 후 원복되는 거품 감별', badge: 'NOVELTY CHECK', badgeTone: 'amber', chart: { type: 'equity', series: [{ label: '진짜 영구 개선 (신규/기존 모두 유지)', color: '#10b981', points: [10, 12, 13, 13, 12, 13, 13, 13] }, { label: '노벨티 거품 (기존 유저만 첫주 반짝→소멸)', color: '#f59e0b', dashed: true, points: [24, 19, 13, 8, 5, 2, 1, 0] }] } }
              ],
              wires: [
                { id: 'n1', d: 'M 206 200 L 206 225', style: 'ok', label: '설계 교정', labelX: 238, labelY: 214 },
                { id: 'n2', d: 'M 389 302 L 430 302', style: 'normal' }
              ],
              packets: [
                { wire: 'n1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'n2', kind: 'warn', count: 2, speed: 0.35 }
              ]
            }
          },
          {
            short: 'CUPED 분산 감소 기법',
            badge: '시니어 필살기',
            badgeTone: 'green',
            title: '실험 전 과거 데이터로 유저 개인차를 미리 빼주면, 똑같은 트래픽으로 실험 속도가 2배 빨라집니다',
            body: '<p>결제액 A/B 테스트가 오래 걸리는 이유는 <b>원래 많이 사는 VIP와 안 사는 유저 간의 개인차(분산 σ²)</b>가 실험 효과보다 훨씬 크기 때문입니다. 마이크로소프트(Deng et al., 2013)가 발표한 <span class="term">CUPED(Controlled-experiment Using Pre-Experiment Data)</span>는 각 유저의 <b>실험 직전 2~4주 지표 <code>X</code></b>를 공변량으로 이용해 보정 지표 <code>Y_cuped = Y - θ(X - E[X])</code>를 만듭니다.</p><p>여기서 <code>θ = Cov(X, Y) / Var(X)</code>로 두면 기댓값(평균 차이)은 100% 그대로 유지되면서 분산만 <code>(1 - ρ²)</code>배로 줄어듭니다. 과거와 현재 상관계수 <code>ρ = 0.7</code>이면 <b>분산이 49% 감소해, 필요 표본과 실험 기간이 절반으로 단축</b>됩니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'CUPED의 핵심 안전 조건 (절대 규칙)',
              text: '공변량 X는 반드시 "실험 시작 이전(Pre-Experiment)" 데이터여야 합니다! 실험 시작 이후 데이터를 X에 넣으면 처치의 영향을 받아 인과 효과가 왜곡(Post-treatment Bias)됩니다. 신규 유저처럼 과거 X가 없는 경우엔 0 또는 전체 평균으로 채웁니다.'
            },
            glossary: [
              {
                term: 'CUPED (사전 데이터 활용 분산 감소)',
                easy: '유저별 실험 전 행동(X)과 실험 중 행동(Y)의 상관관계를 이용해 개인차 노이즈를 제거하고 A/B 테스트 민감도를 크게 높이는 기법입니다.',
                analogy: '다이어트 약 실험에서 "최종 몸무게"만 비교하면 원래 체격 차 때문에 안 보이지만, "실험 전 몸무게"를 보정(변화량)하면 1kg 감량도 뚜렷하게 보입니다.',
                examTip: '수학적으로 OLS 회귀 `Y ~ Treatment + X_pre`에서 Treatment 계수를 추정하는 것과 정확히 동치입니다.'
              },
              {
                term: '분산 감소율 (ρ²)',
                easy: '사전 지표 X와 실험 지표 Y의 상관계수 ρ를 제곱한 만큼 분산과 필요 표본 크기가 줄어듭니다.',
                analogy: 'ρ = 0.7이면 ρ² = 0.49 → 분산 49% 감소 → 표본 2배 확보한 것과 똑같은 무료 보너스 효과입니다.',
                examTip: 'Netflix, Booking.com, Meta, Microsoft 등 글로벌 빅테크 실험 플랫폼의 표준 기본 기능으로 탑재되어 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '실험 전 2~4주 과거 지표(X) 추출 → Y_cuped = Y - θ(X - X̄) 분산 보정' },
              { type: 'add', text: 'ρ=0.7 환경에서 분산 49% 절감 → 2주 실험을 1주 만에 동일 검정력으로 완료' }
            ],
            paper: '<b>핵심 논문:</b> Alex Deng, Ya Xu, Ron Kohavi, Toby Walker (2013), <i>Improving the Sensitivity of Online Controlled Experiments by Utilizing Pre-Experiment Data (CUPED)</i>, WSDM 2013',
            hud: [
              { label: '평균 편향', value: '0% (불편 추정량)', level: 'good' },
              { label: '분산 감소', value: 'Var × (1 - ρ²) 최대 50%↓', level: 'good' },
              { label: '절대 조건', value: 'X는 반드시 실험 전 데이터', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'pre', x: 24, y: 45, w: 205, h: 145, tone: 'blue', title: '실험 전 2주 데이터 (X)', sub: '유저별 원래 구매 성향', badge: 'PRE-EXP (X)', badgeTone: 'blue', lines: ['• 처치와 100% 독립 (안전)', '• Y와 높은 상관 (ρ = 0.7)', '• 개인차 노이즈의 원천'] },
                { id: 'cur', x: 24, y: 225, w: 205, h: 150, tone: 'amber', title: '실험 중 원시 지표 (Y)', sub: '개인차 + 처치효과 뒤섞임', badge: 'RAW Y', badgeTone: 'amber', lines: ['• 분산 σ² 매우 큼', '• 필요 표본: 100,000명', '• 4주 걸려야 p < 0.05 도달'] },
                { id: 'cup', x: 295, y: 115, w: 225, h: 185, tone: 'violet', pulse: true, title: 'CUPED 보정 변환', sub: 'Y* = Y - θ(X - E[X])', badge: 'VARIANCE ↓49%', badgeTone: 'violet', lines: ['• θ = Cov(X, Y) / Var(X)', '• 기댓값 E[Y*] = E[Y] (불변)', '• 분산: σ² × (1 - 0.7²) = 0.51σ²', '• 회귀 Y ~ T + X_pre 와 동치'] },
                { id: 'fast', x: 585, y: 115, w: 205, h: 185, tone: 'green', title: '2배 빨라진 실험 속도', sub: '동일 검정력 · 절반 표본', badge: '2× FASTER', badgeTone: 'green', lines: ['• 필요 표본: 51,000명 (절반!)', '• 4주 → 2주 만에 판정 완료', '• 연간 실험 처리량 2배 증가'] }
              ],
              wires: [
                { id: 'c1', d: 'M 229 118 L 295 175', style: 'normal', label: '공변량 X', labelX: 262, labelY: 132 },
                { id: 'c2', d: 'M 229 300 L 295 240', style: 'warn', label: '원시 Y', labelX: 262, labelY: 286 },
                { id: 'c3', d: 'M 520 208 L 585 208', style: 'ok', label: '노이즈 제거', labelX: 552, labelY: 194 }
              ],
              packets: [
                { wire: 'c1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'c2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'c3', kind: 'ok', count: 3, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
