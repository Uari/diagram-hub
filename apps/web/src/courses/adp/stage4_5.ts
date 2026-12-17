import type { CourseModule } from '@diagram-hub/shared';

export const adpStage4_5: CourseModule[] = [
  {
    id: 'adp-m4',
    code: 'Stage 4',
    title: '[4과목 핵심] 회귀분석 완전 정복',
    color: '#4f46e5',
    lessons: [
      {
        id: 'adp-4-1-ols-r2',
        unit: '4-1',
        title: '단순 · 다중선형회귀 · 최소제곱법(OLS) · 결정계수 vs 수정결정계수',
        subtitle: '잔차제곱합(SSE)을 최소화하는 회귀직선의 원리와 변수 추가 함정을 막는 Adjusted R²',
        tags: [
          { text: '회귀 핵심', tone: 'blue' },
          { text: 'OLS · R²', tone: 'mint' }
        ],
        goals: [
          '최소제곱법(OLS: 잔차제곱합 SSE = Σ(y - ŷ)² 최소화)과 총변동 분해(SST = SSR + SSE) 구조 이해',
          '회귀 모형 전체 유의성(F-검정)과 개별 회귀계수 유의성(t-검정)을 statsmodels 요약표에서 즉시 판독',
          '독립변수 추가 시 무조건 증가하는 결정계수(R²)의 함정과 자유도 페널티를 반영한 수정결정계수(Adj R²) 비교'
        ],
        legend: [
          { kind: 'data', label: '관측·예측 변동' },
          { kind: 'signal', label: 'OLS 최적화' },
          { kind: 'ok', label: '설명력·유의성 판정' }
        ],
        steps: [
          {
            short: '최소제곱법(OLS) & 변동 분해(SST=SSR+SSE)',
            badge: '회귀 기초',
            badgeTone: 'blue',
            title: '회귀분석은 관측값과 예측선 사이의 세로 오차(잔차) 제곱합을 가장 작게 만드는 직선을 찾습니다',
            body: '<p><span class="term">최소제곱법(OLS: Ordinary Least Squares)</span>은 실제값 <code>yᵢ</code>와 회귀모형 예측값 <code>ŷᵢ = β₀ + β₁xᵢ₁ + … + βₚxᵢₚ</code>의 차이인 <b>잔차(<code>eᵢ = yᵢ - ŷᵢ</code>)</b>의 제곱합 <code>SSE = Σeᵢ²</code>을 최소화하는 계수 <code>β</code>를 구합니다. 가우스-마르코프 정리에 따라 기본 가정이 충족되면 OLS 추정량은 모든 선형 불편추정량 중 분산이 최소인 <b>BLUE(Best Linear Unbiased Estimator)</b>가 됩니다.</p><p>전체 변동 <code>SST = Σ(yᵢ - ȳ)²</code>은 모형이 설명한 변동 <b><code>SSR = Σ(ŷᵢ - ȳ)²</code></b>과 못 설명한 오차 변동 <b><code>SSE = Σ(yᵢ - ŷᵢ)²</code></b>의 합으로 깔끔하게 쪼개집니다(<code>SST = SSR + SSE</code>). 모형 전체의 유의성은 <b>F-검정(<code>MSR/MSE</code>)</b>으로, 각 변수 <code>βⱼ = 0</code> 여부는 <b>t-검정(<code>β̂ⱼ / SE(β̂ⱼ)</code>)</b>으로 판정합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'statsmodels OLS 요약표(summary)에서 시험에 나오는 5가지 숫자',
              text: '① R-squared / Adj. R-squared(설명력), ② F-statistic & Prob(F-statistic)(모형 전체 유의성), ③ coef & P>|t|(개별 변수 계수·유의성), ④ Durbin-Watson(잔차 독립성, 2 근처 양호), ⑤ AIC/BIC(모형 비교, 작을수록 우수).'
            },
            glossary: [
              {
                term: '최소제곱법(OLS) & BLUE',
                easy: '데이터 점들과 예측선 사이 수직 거리(잔차)를 제곱해 합친 값이 최소가 되게 선을 긋는 방법이며, 기본 가정 충족 시 가장 정밀한 선형 불편추정량(BLUE)이 됩니다.',
                analogy: '여러 마을(데이터 점)까지의 직선 도로(회귀선)를 깔 때, 각 마을에서 도로까지 내려오는 수직 진입로 길이의 제곱합이 최소가 되도록 위치를 잡는 것입니다.',
                examTip: '제곱을 쓰는 이유: 양수/음수 오차가 서로 상쇄되는 것을 막고, 미분 가능해 정규방정식 β̂ = (XᵀX)⁻¹Xᵀy로 닫힌 해가 존재하기 때문입니다.'
              },
              {
                term: '편회귀계수(Partial Regression Coefficient)',
                easy: '다중선형회귀에서 "다른 모든 설명변수가 고정되어 있을 때" 특정 변수 Xⱼ가 1단위 증가하면 Y가 평균적으로 얼마나 변하는지 나타내는 기울기 βⱼ입니다.',
                analogy: '키와 운동량이 모두 몸무게에 영향을 줄 때, "키가 똑같은 사람들끼리 비교했을 때" 운동량 1시간 증가에 따른 몸무게 변화량입니다.',
                examTip: '단순회귀에서 유의했던 변수가 다중회귀에서 부호가 뒤집히거나 비유의해진다면 다른 변수와의 상관(다중공선성)이나 교란효과 때문입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'OLS(SSE 최소화 · BLUE 성질) 및 분산 분해 SST = SSR + SSE 구조 정립' },
              { type: 'add', text: 'F-검정(모형 전체) vs t-검정(개별 계수) 요약표 판독 5포인트' }
            ],
            paper: '<b>핵심 교과서:</b> James et al. (2023), <i>ISLP</i> Ch. 3 (Linear Regression); Statsmodels <code>ols()</code> 공식 문서',
            hud: [
              { label: '변동 분해', value: 'SST = SSR + SSE', level: 'good' },
              { label: '전체 vs 개별', value: 'F-검정 vs t-검정', level: 'neutral' },
              { label: 'OLS 성질', value: 'BLUE (최소분산 선형불편)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'sst', x: 24, y: 42, w: 195, h: 175, tone: 'blue', title: '총변동 (SST)', sub: 'Σ (yᵢ - ȳ)²  [df = n-1]', badge: '전체 변동량', badgeTone: 'blue', lines: ['• 평균만 예측했을 때의', '  총 제곱 오차 크기', '• 두 요소로 완전 분해'] },
                { id: 'ssr', x: 262, y: 36, w: 235, h: 112, tone: 'green', pulse: true, title: '회귀변동 (SSR · 설명됨)', sub: 'Σ (ŷᵢ - ȳ)²  [df = p]', badge: '신호 (Signal)', badgeTone: 'green', lines: ['• 회귀선이 잡아낸 변동', '• MSR = SSR / p'] },
                { id: 'sse', x: 262, y: 164, w: 235, h: 112, tone: 'amber', title: '잔차변동 (SSE · 오차)', sub: 'Σ (yᵢ - ŷᵢ)²  [df = n-p-1]', badge: '잡음 (OLS 최소화)', badgeTone: 'amber', lines: ['• 설명 못 한 잔여 오차', '• MSE = SSE / (n - p - 1)'] },
                { id: 'eval', x: 540, y: 42, w: 252, h: 234, tone: 'violet', title: '핵심 평가 & 유의성 검정', sub: 'R² · F-stat · t-stat', badge: 'summary() 판독', badgeTone: 'violet', lines: ['• R² = SSR / SST = 1 - SSE/SST', '• F = MSR / MSE (전체 유의성)', '• tⱼ = β̂ⱼ / SE(β̂ⱼ) (개별 변수)', '• 단순회귀(p=1)에서는:', '  R² = r² (상관계수 제곱)', '  F = t₁² 완벽 일치!'] },
                { id: 'py', x: 45, y: 302, w: 730, h: 86, tone: 'neutral', title: 'Python 실기 표준: import statsmodels.formula.api as smf', sub: 'res = smf.ols("y ~ x1 + x2 + C(cat)", data=df).fit(); print(res.summary())', lines: ['• 범주형 변수는 자동으로 C(cat)이 참조 수준(k-1개 더미)으로 원핫 인코딩(더미 함정 방지)!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 219 100 L 262 92', style: 'ok' },
                { id: 'w2', d: 'M 219 170 L 262 215', style: 'warn' },
                { id: 'w3', d: 'M 497 92 L 540 115', style: 'ok' },
                { id: 'w4', d: 'M 497 215 L 540 195', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '결정계수(R²) 함정 & 수정결정계수(Adj R²)',
            badge: '다중회귀 평가',
            badgeTone: 'violet',
            title: '무의미한 잡음 변수를 10개 끼워 넣어도 R²는 절대 내려가지 않습니다 — 그래서 Adj R²를 봅니다',
            body: '<p>결정계수 <code>R² = 1 - SSE/SST</code>는 회귀모형이 종속변수 변동의 몇 %를 설명하는지 보여줍니다. 하지만 다중회귀에서 <b>아무 상관없는 난수 변수를 추가해도 SSE는 절대 커지지 않으므로 R²는 무조건 유지되거나 증가</b>합니다. 즉, R²만 보고 변수를 고르면 과적합(Overfitting) 모형을 선택하게 됩니다.</p><p>이를 교정하는 지표가 <span class="term">수정결정계수(Adjusted R²)</span>입니다: <code>Adj R² = 1 - [(1 - R²)(n - 1) / (n - p - 1)]</code>. 변수 개수 <code>p</code>가 늘어날수록 분모 자유도 <code>(n - p - 1)</code>이 작아져 <b>페널티</b>를 주므로, 새로 추가한 변수가 충분한 설명력을 보태지 못하면 <b>Adj R²는 오히려 하락</b>(심지어 음수도 가능)합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: 'R² vs Adj R² 크기 비교 & 시험 단골 선지',
              text: '설명변수 p ≥ 1이면 항상 Adj R² <= R²입니다. 변수 개수가 서로 다른 다중회귀 모형들을 비교할 때는 반드시 R²가 아닌 Adjusted R²(클수록 좋음) 또는 AIC/BIC(작을수록 좋음)를 기준으로 삼아야 합니다.'
            },
            glossary: [
              {
                term: '수정결정계수(Adjusted R²)',
                easy: '독립변수 개수(p)를 늘릴 때마다 자유도 감점에 따른 벌점을 매겨, 진짜 도움이 되는 변수가 들어왔을 때만 올라가도록 보정한 결정계수입니다.',
                analogy: '직원 수만 늘려서 매출이 1% 오른 회사에 인건비(변수 수 p)를 차감해 "1인당 순생산성"으로 진짜 성장을 평가하는 지표입니다.',
                examTip: '표본 크기 n에 비해 변수 수 p가 크면 R²와 Adj R²의 격차가 크게 벌어지며, 이는 과적합의 강력한 경고 신호입니다.'
              },
              {
                term: '더미 변수 함정(Dummy Variable Trap)',
                easy: '범주가 k개(예: 봄·여름·가을·겨울)일 때 더미 변수를 k개 모두 넣고 절편(Intercept)까지 포함하면 합이 1이 되어 완전 다중공선성이 발생하는 오류입니다.',
                analogy: '봄·여름·가을이 아니면 무조건 겨울임이 자동 결정되는데 겨울 컬럼까지 넣으면 행렬 XᵀX가 역행렬을 못 구하게 되는 현상입니다.',
                examTip: '선형/로지스틱 회귀에서는 반드시 k-1개 더미(<code>pd.get_dummies(..., drop_first=True)</code>)만 사용해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'R²(변수 추가 시 단조 증가 함정) vs Adj R²(자유도 n-p-1 페널티 보정) 수식 비교' },
              { type: 'add', text: '더미 변수 함정(k-1개 인코딩)과 모형 비교 기준 정리' }
            ],
            paper: '<b>핵심 교과서:</b> Bruce & Bruce (2020), <i>Practical Statistics for Data Scientists</i> Ch. 4',
            hud: [
              { label: '항상 성립', value: 'Adj R² <= R² (p ≥ 1)', level: 'neutral' },
              { label: '잡음 변수 추가', value: 'R²↑ · Adj R²↓ (감지!)', level: 'good' },
              { label: '범주형 인코딩', value: 'k-1개 더미 (drop_first=True)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 42, w: 235, h: 175, tone: 'blue', title: '모형 A (핵심 변수 2개)', sub: 'n=100, p=2', badge: '간결 · 안정', badgeTone: 'blue', lines: ['• R² = 0.780', '• Adj R² = 0.775', '• 모든 변수 p < 0.01'] },
                { id: 'm2', x: 292, y: 42, w: 235, h: 175, tone: 'amber', title: '모형 B (+무의미 난수 15개)', sub: 'n=100, p=17', badge: '과적합 함정!', badgeTone: 'amber', lines: ['• R² = 0.805 (겉보기 상승!)', '• Adj R² = 0.765 (실제 하락!)', '• 자유도 소진 → 예측 분산↑'] },
                { id: 'm3', x: 560, y: 42, w: 232, h: 175, tone: 'green', pulse: true, title: '올바른 모형 선택 기준', sub: '복잡도 페널티 지표 비교', badge: 'ADP 표준', badgeTone: 'green', lines: ['• Adjusted R² (높을수록 ↑)', '• AIC / BIC (낮을수록 ↑)', '• 교차검증 CV-RMSE (낮을수록 ↑)'] },
                { id: 'form', x: 60, y: 266, w: 700, h: 118, tone: 'sand', title: '수정결정계수 공식: Adj R² = 1 - ( (1 - R²) × (n - 1) / (n - p - 1) )', sub: '새 변수가 추가되어 t-통계량 |t| > 1 일 때만 Adj R²가 상승 (|t| < 1인 잡음 변수 추가 시 즉시 하락)', lines: ['• 실기 주의: R²가 높다고 해서 인과관계가 입증되거나 모형 가정(선형성·등분산성)이 충족된 것은 아님 → 반드시 잔차 진단 필수!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'warn', label: '+잡음 15개', labelX: 275, labelY: 114 },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok', label: '페널티 검증', labelX: 543, labelY: 114 },
                { id: 'w3', d: 'M 410 217 L 410 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-4-2-regression-diagnostics',
        unit: '4-2',
        title: '회귀 4대 가정 진단(선형성·독립성 Durbin-Watson·등분산성·정규성) & 잔차분석',
        subtitle: '회귀계수 p-value를 믿어도 되는지 검증하는 4대 잔차 플롯·통계검정과 영향점(Cook\'s D) 판독',
        tags: [
          { text: '잔차 진단', tone: 'violet' },
          { text: 'Durbin-Watson', tone: 'mint' }
        ],
        goals: [
          '선형회귀 오차항 4대 가정(선형성 · 독립성 · 등분산성 · 정규성)과 각 가정별 진단 그래프/통계 검정 매핑',
          '더빈-왓슨(Durbin-Watson) 통계량(0~4 범위, 2=독립, 0=양의 자기상관, 4=음의 자기상관) 완벽 판독',
          '이상치(Outlier) · 지렛점(Leverage) · 영향점(Cook\'s Distance > 4/n 또는 1) 구분과 위반 시 처방 이해'
        ],
        legend: [
          { kind: 'data', label: '잔차 e = y - ŷ 추출' },
          { kind: 'warn', label: '가정 위배 경고' },
          { kind: 'ok', label: '처방·변환 교정' }
        ],
        steps: [
          {
            short: '회귀 4대 가정 & Durbin-Watson 판독',
            badge: '4대 가정 필수',
            badgeTone: 'violet',
            title: '잔차 플롯이 곡선·나팔 모양이거나 더빈-왓슨이 2에서 멀면 OLS p-value를 믿을 수 없습니다',
            body: '<p>선형회귀의 계수 검정(t/F)과 신뢰구간이 타당하려면 오차항 <code>ε</code>이 <b>LINE 4대 가정</b>을 만족해야 합니다. ① <b>선형성(Linearity)</b>: 잔차 vs 예측값 플롯에 곡선 패턴이 없이 0 주위에 무작위 분포(위배 시 다항항 <code>x²</code>·로그 변환), ② <span class="term">독립성(Independence)</span>: 잔차 간 자기상관이 없어야 함 → <b>더빈-왓슨(Durbin-Watson)</b> 통계량이 <b>2 근처(보통 1.5~2.5)</b>면 정상, <b>0에 가까우면 양(+)의 자기상관</b>, <b>4에 가까우면 음(-)의 자기상관</b>.</p><p>③ <b>등분산성(Equal Variance)</b>: 잔차 분산이 모든 예측 구간에서 일정(나팔/깔때기 모양이면 이분산성 → <b>Breusch-Pagan</b> 검정으로 확인, 로그/Box-Cox 변환 또는 WLS·강건 표준오차 HC3 처방), ④ <b>정규성(Normality)</b>: 잔차가 정규분포 → <b>Q-Q Plot</b> 직선 정렬 및 <b>Shapiro-Wilk / Jarque-Bera</b> 검정으로 확인합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'LINE 4대 가정 + 검정법 1초 매칭 공식',
              text: 'L(선형성: Residual vs Fitted) · I(독립성: Durbin-Watson ≈ 2) · N(정규성: Q-Q Plot · Shapiro-Wilk · Jarque-Bera) · E(등분산성: Scale-Location · Breusch-Pagan · White).'
            },
            glossary: [
              {
                term: '더빈-왓슨 통계량(Durbin-Watson, DW)',
                easy: '연속된 잔차(eₜ와 eₜ₋₁) 사이에 상관관계(자기상관)가 있는지 0~4 범위 숫자로 판정하는 지표로, 2에 가까울수록 서로 독립(양호)합니다.',
                analogy: '어제 틀린 오차(+)가 오늘도 그대로 이어지는지(DW≈0, 양의 자기상관) 아니면 어제와 오늘이 완전 남남인지(DW≈2, 독립) 재는 체온계입니다.',
                examTip: '근사 공식 DW ≈ 2(1 - ρ̂). ρ̂=0이면 DW=2(독립), ρ̂=+1이면 DW=0(양의 자기상관, 시계열에서 빈발), ρ̂=-1이면 DW=4(음의 자기상관)입니다.'
              },
              {
                term: '이분산성(Heteroscedasticity) & Breusch-Pagan 검정',
                easy: '예측값이 커질수록 잔차의 퍼짐 폭이 나팔 모양처럼 넓어지거나 달라지는 현상입니다. OLS 계수는 여전히 불편이지만 표준오차(SE)가 왜곡돼 t-검정이 틀어집니다.',
                analogy: '저소득층은 소비 편차가 작지만 고소득층은 소비 편차가 엄청 크게 벌어지는 현실 데이터에서 흔히 나타납니다.',
                examTip: '해결책 3종: ① 종속변수 Y에 로그/제곱근/Box-Cox 변환, ② 가중최소제곱법(WLS), ③ statsmodels <code>fit(cov_type="HC3")</code> 강건 표준오차 사용.'
              }
            ],
            changes: [
              { type: 'add', text: '회귀 LINE 4대 가정별 진단 그래프 · 통계 검정 · 위반 시 처방 매핑' },
              { type: 'add', text: 'Durbin-Watson 공식 DW ≈ 2(1-ρ) 0·2·4 판독 기준 정립' }
            ],
            paper: '<b>핵심 교과서:</b> Sanford Weisberg (2014), <i>Applied Linear Regression (4th ed.)</i>; Statsmodels Diagnostic Tests',
            hud: [
              { label: '독립성 DW', value: '2 근처 양호 (0:양 · 4:음)', level: 'good' },
              { label: '등분산 검정', value: 'Breusch-Pagan (p>0.05)', level: 'neutral' },
              { label: '이분산 처방', value: 'log(Y) · WLS · cov_type=HC3', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'l', x: 22, y: 40, w: 180, h: 188, tone: 'blue', title: 'L · 선형성', sub: 'Residual vs Fitted', badge: '곡선 패턴 X', badgeTone: 'blue', lines: ['• 0 기준 무작위 산포', '• U자/곡선 보이면 위배', '• 처방: X², log(X),', '  스플라인·비선형 모형'] },
                { id: 'i', x: 218, y: 40, w: 182, h: 188, tone: 'violet', pulse: true, title: 'I · 독립성', sub: 'Durbin-Watson (0~4)', badge: 'DW ≈ 2 정상', badgeTone: 'violet', lines: ['• DW ≈ 2(1 - ρ)', '• 0 근처: 양(+) 자기상관', '• 4 근처: 음(-) 자기상관', '• 처방: GLS · ARIMA'] },
                { id: 'n', x: 416, y: 40, w: 180, h: 188, tone: 'green', title: 'N · 정규성', sub: 'Q-Q Plot · Shapiro', badge: '대각선 정렬', badgeTone: 'green', lines: ['• Shapiro-Wilk (p>0.05)', '• Jarque-Bera(왜도/첨도)', '• 처방: Box-Cox 변환', '  또는 대표본 CLT 활용'] },
                { id: 'e', x: 612, y: 40, w: 180, h: 188, tone: 'amber', title: 'E · 등분산성', sub: 'Breusch-Pagan 검정', badge: '나팔 모양 X', badgeTone: 'amber', lines: ['• 모든 ŷ에서 분산 일정', '• 깔때기 모양 → 이분산', '• 처방: log(Y) · WLS', '  · 강건 SE (HC3)'] },
                { id: 'code', x: 48, y: 274, w: 724, h: 112, tone: 'neutral', title: 'ADP 실기 4대 가정 한 방 진단 코드 (statsmodels.stats.diagnostic / stattools)', sub: 'durbin_watson(res.resid)  |  het_breuschpagan(res.resid, res.model.exog)  |  stats.shapiro(res.resid)', lines: ['• 회귀 문제를 풀면 반드시 R²·계수표만 내지 말고 위 3줄 잔차 진단 수치와 Q-Q Plot을 첨부해 채점 만점을 확보하라!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 112 228 L 220 274', style: 'normal' },
                { id: 'w2', d: 'M 309 228 L 350 274', style: 'ok' },
                { id: 'w3', d: 'M 506 228 L 470 274', style: 'ok' },
                { id: 'w4', d: 'M 702 228 L 600 274', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 1, speed: 0.42 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: '이상치 · 지렛점(Leverage) · 영향점(Cook\'s D)',
            badge: '영향력 진단',
            badgeTone: 'amber',
            title: '단 하나의 점 때문에 회귀선 기울기가 휙 돌아간다면, 그게 바로 Cook\'s Distance가 큰 "영향점"입니다',
            body: '<p>회귀분석에서 특이 데이터는 3가지 개념으로 엄밀히 구분됩니다. ① <b>이상치(Outlier)</b>: <b>Y 방향</b> 잔차가 유난히 큰 점(표준화/스튜던트화 잔차 <code>|r| > 2~3</code>), ② <b>지렛점(High Leverage Point)</b>: <b>X 방향</b>으로 다른 데이터들에서 멀리 동떨어진 점(Hat matrix 대각원소 <code>hᵢᵢ > 2(p+1)/n</code>), ③ <span class="term">영향점(Influential Point)</span>: 그 점 하나를 뺐을 때 <b>회귀계수 추정치 전체가 크게 흔들리는 점</b>입니다.</p><p>영향점을 판별하는 대표 지표가 <b>쿡의 거리(<span class="term">Cook\'s Distance, Dᵢ</span>)</b>로, 잔차 크기와 지렛점 크기를 동시에 반영합니다. 통상 <code>Dᵢ > 4/n</code>(엄격) 또는 <code>Dᵢ > 1</code>(강력 영향점)이면 해당 관측치가 입력 오류인지 특수 도메인 사례인지 점검하고, 필요 시 제거 비교나 <b>강건 회귀(Huber/RANSAC)</b>를 적용합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '지렛점이 높다고 무조건 영향점은 아닙니다!',
              text: 'X가 극단적으로 멀리 떨어져 있어도(High Leverage), 기존 회귀직선 연장선 위에 얌전히 놓여 있으면(잔차 ≈ 0) 기울기를 바꾸지 않으므로 영향점이 아닙니다. "높은 지렛점 + 큰 잔차"가 결합할 때 치명적 영향점이 됩니다.'
            },
            glossary: [
              {
                term: '쿡의 거리(Cook\'s Distance)',
                easy: 'i번째 데이터 1개를 빼고 다시 회귀선을 그렸을 때 전체 예측값들이 얼마나 크게 변하는지 재는 영향력 점수입니다.',
                analogy: '시소의 끝자락(높은 지렛점)에 무거운 사람(큰 잔차)이 앉았을 때 시소 기울기가 확 꺾이는 정도를 숫자로 잰 것입니다.',
                examTip: 'Python: <code>infl = res.get_influence(); cooks_d = infl.cooks_distance[0]</code>으로 모든 행의 Cook\'s D를 즉시 계산합니다.'
              },
              {
                term: 'DFFITS & DFBETAS',
                easy: 'DFFITS는 특정 1개 점을 제거했을 때 "자기 예측값 ŷᵢ"의 변화량이고, DFBETAS는 "개별 회귀계수 β̂ⱼ" 각각의 변화량을 측정하는 영향력 지표입니다.',
                analogy: 'Cook\'s D가 팀 전체 성적 변화라면, DFBETAS는 특정 선수 1명을 뺐을 때 공격·수비 각 포지션별 점수가 얼마나 바뀌는지 봅니다.',
                examTip: 'ADP 4과목 필기에서 영향점 진단 통계량 3종(Cook\'s D, DFFITS, DFBETAS)과 지렛점(Hat value hᵢᵢ) 명칭을 정확히 연결할 수 있어야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '이상치(Y 잔차) · 지렛점(X 극단 hᵢᵢ) · 영향점(Cook\'s D · DFFITS · DFBETAS) 3각 구분' },
              { type: 'add', text: '영향점 발견 시 대응(오류 검증 · 전후 비교 · Huber/RANSAC 강건 회귀) 정리' }
            ],
            paper: '<b>원전:</b> R. Dennis Cook (1977), <i>Detection of Influential Observation in Linear Regression</i> (Technometrics)',
            hud: [
              { label: '이상치 기준', value: '표준화 잔차 |r| > 2~3', level: 'warn' },
              { label: '지렛점 기준', value: 'hᵢᵢ > 2(p+1)/n (X 극단)', level: 'neutral' },
              { label: '영향점 기준', value: "Cook's D > 4/n (또는 1)", level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'out', x: 24, y: 42, w: 225, h: 175, tone: 'amber', title: '이상치 (Outlier)', sub: 'Y축 방향 큰 잔차', badge: '|rᵢ| > 3', badgeTone: 'amber', lines: ['• X는 평균 근처에 위치', '• Y값만 유독 크거나 작음', '• 절편·MSE에 주로 영향'] },
                { id: 'lev', x: 295, y: 42, w: 225, h: 175, tone: 'blue', title: '지렛점 (High Leverage)', sub: 'X축 방향 극단 위치', badge: 'hᵢᵢ > 2(p+1)/n', badgeTone: 'blue', lines: ['• X 평균에서 멀리 떨어짐', '• 연장선 위면 기울기 유지', '• 잠재적 기울기 회전력 ↑'] },
                { id: 'inf', x: 566, y: 42, w: 226, h: 175, tone: 'red', pulse: true, title: '영향점 (Influential)', sub: '큰 잔차 × 높은 지렛점', badge: "Cook's D > 4/n", badgeTone: 'red', lines: ['• 1개 점이 회귀선 왜곡', '• 제거 시 β̂ 급변', '• DFFITS · DFBETAS 병행'] },
                { id: 'act', x: 55, y: 266, w: 710, h: 118, tone: 'green', title: 'ADP 실기 영향점 대응 원칙: 무조건 삭제는 감점! 검증 후 비교 리포트 작성', sub: '1) infl = res.get_influence(); infl.cooks_distance[0] 출력  →  2) 입력 오류면 제거, 정상 특수케이스면 유지/강건회귀(HuberRegressor)', lines: ['• "영향점 제거 전/후 계수 부호와 Adj R²가 어떻게 달라졌는지" 표로 나란히 제시하면 최고 수준의 통계 분석 리포트'] }
              ],
              wires: [
                { id: 'w1', d: 'M 249 130 L 295 130', style: 'warn', label: '+', labelX: 272, labelY: 116 },
                { id: 'w2', d: 'M 520 130 L 566 130', style: 'bad', label: '결합', labelX: 543, labelY: 116 },
                { id: 'w3', d: 'M 679 217 L 620 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-4-3-vif-selection',
        unit: '4-3',
        title: '다중공선성(VIF) & 변수 선택법(전진·후진·단계적 · AIC/BIC)',
        subtitle: '서로 닮은 변수들이 계수 분산을 폭발시키는 다중공선성 진단과 최적 부분집합 선택 알고리즘',
        tags: [
          { text: 'VIF 진단', tone: 'sand' },
          { text: '변수 선택', tone: 'blue' }
        ],
        goals: [
          '다중공선성(Multicollinearity) 발생 증상(높은 R²인데 개별 p-value 비유의, 계수 부호 역전)과 VIF = 1/(1-Rⱼ²) 공식 이해',
          '다중공선성 해결 4대 전략(고VIF 변수 순차 제거 · 파생변수 결합 · PCA 주성분회귀 · Ridge L2 규제) 마스터',
          '변수 선택법(전진선택 · 후진제거 · 단계적선택)과 정보기준(AIC · BIC · Mallows\' Cp)의 페널티 강도 비교'
        ],
        legend: [
          { kind: 'bad', label: 'VIF≥10 공선성 경고' },
          { kind: 'signal', label: '반복 변수 선택' },
          { kind: 'ok', label: '최적 간결 모형' }
        ],
        steps: [
          {
            short: '다중공선성 & 분산팽창요인(VIF)',
            badge: '회귀 단골 1위',
            badgeTone: 'red',
            title: '모형 R²는 0.90인데 개별 변수 p-value가 전부 0.50이면 100% 다중공선성입니다',
            body: '<p><span class="term">다중공선성(Multicollinearity)</span>은 독립변수들끼리 강한 선형 상관관계를 맺어, 각 변수가 Y에 미치는 순수 효과를 분리할 수 없게 되는 현상입니다. 다중공선성이 심해져도 <b>예측값 <code>ŷ</code> 자체는 크게 안 망가지지만</b>, 회귀계수 추정치의 <b>분산(표준오차 SE)이 폭발</b>해 계수 부호가 상식과 반대로 뒤집히거나 중요 변수가 비유의하게 뜹니다.</p><p>진단 표준 지표는 <span class="term">VIF(분산팽창요인)</span>입니다: <code>VIFⱼ = 1 / (1 - Rⱼ²)</code>(여기서 <code>Rⱼ²</code>는 변수 <code>Xⱼ</code>를 나머지 모든 X들로 회귀시켰을 때의 결정계수). 통상 <b><code>VIF ≥ 10</code>이면 심각한 다중공선성</b>(엄격 기준 <code>VIF ≥ 5</code> 주의)으로 판정하며, <b>VIF가 가장 큰 변수부터 한 번에 하나씩 제거하고 VIF를 재계산</b>해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실기 실수 주의: VIF > 10인 변수를 한꺼번에 다 지우면 안 됩니다!',
              text: '키(cm)와 신장(m)이 둘 다 VIF=50일 때 둘을 동시에 지우면 핵심 정보가 통째로 날아갑니다. 가장 VIF가 높은 1개만 먼저 제거한 뒤 VIF를 다시 계산하면 나머지 변수의 VIF가 즉시 1~2로 정상화됩니다!'
            },
            glossary: [
              {
                term: '분산팽창요인(VIF = 1 / (1 - Rⱼ²))',
                easy: '특정 독립변수 Xⱼ가 다른 독립변수들로 얼마나 중복 설명되는지를 재는 지표로, Rⱼ²=0.9이면 VIF=10(계수 분산이 10배 팽창)이 됩니다.',
                analogy: '두 사람이 똑같은 노를 나란히 젓고 있으면(Rⱼ²≈1), 배가 나가는 공이 누구 덕분인지 갈라내기 어려워(VIF 폭증) 둘 중 한 명만 세워야 기여도가 명확해집니다.',
                examTip: 'statsmodels <code>variance_inflation_factor(X.values, i)</code>를 호출할 때는 반드시 상수항(<code>sm.add_constant(X)</code>)을 포함해야 정확한 VIF가 산출됩니다!'
              },
              {
                term: '공차한계(Tolerance = 1 - Rⱼ² = 1 / VIF)',
                easy: 'VIF의 역수로, 특정 변수가 다른 변수들과 겹치지 않는 "독자적 정보 비율"을 뜻하며 0.1 이하(VIF ≥ 10)이면 다중공선성 위험입니다.',
                analogy: 'VIF가 "중복 위험 배수"라면 공차한계는 "남아 있는 순수 독자 지분율(10% 이하 위험)"입니다.',
                examTip: '필기 계산 문제에서 Rⱼ² = 0.8을 주고 VIF(=5)와 공차한계(=0.2)를 묻는 문제가 빈출합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '다중공선성 증상(높은 R² + 비유의 t + 부호 역전) 및 VIF = 1/(1-Rⱼ²) 공식' },
              { type: 'add', text: '4대 해결 전략: 고VIF 1개씩 순차 제거 · 도메인 변수 결합 · PCA · Ridge(L2) 규제' }
            ],
            paper: '<b>실기 레퍼런스:</b> Statsmodels <code>variance_inflation_factor</code>; Kutner et al. (2005) <i>Applied Linear Statistical Models</i>',
            hud: [
              { label: 'VIF 기준', value: '≥ 10 심각 (≥ 5 주의)', level: 'bad' },
              { label: '공차한계', value: 'Tolerance = 1 / VIF ≤ 0.1', level: 'warn' },
              { label: '제거 원칙', value: '최고 VIF 1개씩 순차 제거', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'sym', x: 24, y: 40, w: 225, h: 185, tone: 'red', title: '다중공선성 증상', sub: 'X1, X2 강한 상관 (r=0.95)', badge: '계수 불안정', badgeTone: 'red', lines: ['• 전체 F·R²는 매우 높음', '• 개별 변수 p-value는 큼', '• 계수 SE 폭증 · 부호 역전', '• 표본 조금만 바뀌어도 β̂ 요동'] },
                { id: 'vif', x: 288, y: 40, w: 235, h: 185, tone: 'amber', pulse: true, title: 'VIF 진단 (상수항 필수!)', sub: 'VIFⱼ = 1 / (1 - Rⱼ²)', badge: 'VIF >= 10 경고', badgeTone: 'amber', lines: ['• Rⱼ² = 0.80 → VIF = 5.0', '• Rⱼ² = 0.90 → VIF = 10.0', '• Tolerance = 1 - Rⱼ² ≤ 0.1', '• sm.add_constant(X) 후 산출'] },
                { id: 'fix', x: 562, y: 40, w: 230, h: 185, tone: 'green', title: '4대 해결 처방', sub: '목적(해석 vs 예측)별 선택', badge: '최적 처방', badgeTone: 'green', lines: ['• 1) 최고 VIF 1개씩 순차 제거', '• 2) 변수 합치기(예: BMI)', '• 3) PCA 직교 주성분 회귀', '• 4) Ridge(L2) 규제 회귀'] },
                { id: 'warn', x: 55, y: 274, w: 710, h: 112, tone: 'blue', title: '중요 구분: 예측(Prediction)만 목적이면 다중공선성이 예측 정확도를 크게 해치지 않지만,', sub: '변수 해석(Inference: "X1이 1 오르면 Y가 얼마 오르는가")과 통계적 유의성 검정이 목적이면 반드시 VIF 제거가 필수!', lines: ['• 또한 트리 기반 앙상블(RandomForest·XGBoost)은 선형 역행렬을 쓰지 않아 다중공선성에 강건하나 Feature Importance 분산 주의'] }
              ],
              wires: [
                { id: 'w1', d: 'M 249 132 L 288 132', style: 'bad' },
                { id: 'w2', d: 'M 523 132 L 562 132', style: 'ok', label: '교정', labelX: 542, labelY: 116 },
                { id: 'w3', d: 'M 677 225 L 620 274', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '변수 선택법(전진·후진·단계적) & AIC·BIC',
            badge: '모형 선택',
            badgeTone: 'blue',
            title: 'BIC는 표본 수 n이 크면 AIC보다 변수 개수에 더 엄격한 벌점을 매겨 더 간결한 모형을 고릅니다',
            body: '<p>후보 변수가 <code>p</code>개일 때 모든 부분집합 <code>2ᵖ</code>개를 다 적합하기 어려우므로 탐욕적 탐색 3종을 사용합니다. ① <b>전진선택법(Forward)</b>: 절편만 있는 모형에서 가장 유의한 변수를 하나씩 추가(한번 들어가면 못 뺌), ② <b>후진제거법(Backward)</b>: 모든 변수를 다 넣고 가장 덜 유의한 변수를 하나씩 제거(<code>p < n</code> 필요), ③ <b>단계적선택법(Stepwise)</b>: 전진으로 추가하되 매 단계 기존 변수의 유의성이 떨어지면 다시 제거하는 양방향 하이브리드입니다.</p><p>모형 간 적합도와 간결성(오컴의 면도날) 균형을 재는 정보기준은 <b>모두 낮을수록 우수</b>합니다. ① <span class="term">AIC</span> <code>= -2ln(L) + 2k</code>, ② <span class="term">BIC</span> <code>= -2ln(L) + k·ln(n)</code>(<code>n ≥ 8</code>이면 <code>ln(n) > 2</code>이므로 AIC보다 복잡도 페널티가 커서 <b>더 적은 변수의 간결한 모형</b> 선호), ③ <b>Mallows\' Cp</b>(<code>Cp ≈ p + 1</code>에 가까울수록 편향 적은 양호 모형).</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'AIC vs BIC 페널티 비교 1초 암기 (n >= 8)',
              text: 'AIC 페널티 = 2k / BIC 페널티 = k·ln(n). 표본 수 n이 8 이상이면 ln(n) > 2.08 > 2이므로 BIC가 변수 1개 추가에 더 무거운 벌점을 매깁니다. 따라서 BIC는 AIC보다 항상 같거나 더 단순한(변수 적은) 모형을 선택합니다!'
            },
            glossary: [
              {
                term: 'AIC(아카이케 정보기준) vs BIC(베이지안 정보기준)',
                easy: '둘 다 "모델이 데이터를 잘 맞추는 정도(-2 로그우도)"에 "변수 개수(k)에 따른 벌점"을 더해 점수가 낮을수록 좋은 모형으로 평가하는 지표입니다.',
                analogy: '같은 시험 점수를 받아도 참고서 2권으로 푼 학생(간결 모형)에게 참고서 10권 쓴 학생보다 가산점을 주는 효율 평가표이며, BIC가 참고서 권수 벌점이 더 셉니다.',
                examTip: '회귀뿐 아니라 시계열 ARIMA(p,d,q) 차수 선택에서도 AIC·BIC 최솟값 모형을 고르는 것이 ADP 실기 표준입니다.'
              },
              {
                term: 'Mallows\' Cp',
                easy: '부분 모형의 예측 오차와 편향을 함께 평가하는 통계량으로, 변수 개수 p에 대해 Cp 값이 작고 (p + 1)에 가까울수록 편향이 적은 좋은 모형으로 봅니다.',
                analogy: '전체 모델(기준선) 대비 변수를 줄였을 때 예측력이 얼마나 유지되는지 확인하는 균형 지수입니다.',
                examTip: '필기에서 "Cp는 클수록 좋다"는 오답 선지에 주의하세요. AIC · BIC · Mallows\' Cp 모두 "작을수록(단, Cp는 p+1 근처)" 우수합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '전진선택 · 후진제거 · 단계적선택 알고리즘 흐름 및 장단점 비교' },
              { type: 'add', text: 'AIC(2k) vs BIC(k·ln n) 페널티 강도 비교 및 Mallows\' Cp 정리' }
            ],
            paper: '<b>원전:</b> Hirotugu Akaike (1974), <i>A New Look at the Statistical Model Identification</i>; Gideon Schwarz (1978) <i>BIC</i>',
            hud: [
              { label: 'AIC 페널티', value: '-2ln(L) + 2k (예측 중심)', level: 'neutral' },
              { label: 'BIC 페널티', value: '-2ln(L) + k·ln(n) (더 간결)', level: 'good' },
              { label: '기준 방향', value: 'AIC · BIC 낮을수록 우수', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'fwd', x: 24, y: 40, w: 235, h: 175, tone: 'blue', title: '전진선택 (Forward)', sub: '빈 모형(0) → 변수 추가', badge: 'p > n 가능', badgeTone: 'blue', lines: ['• 가장 유의한 X 1개씩 추가', '• 한번 넣은 변수는 삭제 X', '• 변수 간 조합 효과 놓칠 수 있음'] },
                { id: 'bwd', x: 292, y: 40, w: 235, h: 175, tone: 'amber', title: '후진제거 (Backward)', sub: '전체 모형(p) → 변수 제거', badge: 'n > p 필수', badgeTone: 'amber', lines: ['• 전체 적합 후 최약 X 제거', '• 변수 간 상호 영향 초기 반영', '• 변수 수가 표본보다 크면 불가'] },
                { id: 'stp', x: 560, y: 40, w: 232, h: 175, tone: 'green', pulse: true, title: '단계적선택 (Stepwise)', sub: '추가 + 기존 변수 재검토 삭제', badge: '양방향 조합', badgeTone: 'green', lines: ['• 전진 추가 후 매 스텝 후진 점검', '• 기존 변수 유의성 하락 시 제거', '• R step() · Python AIC 루프'] },
                { id: 'ic', x: 48, y: 264, w: 724, h: 122, tone: 'violet', title: '정보기준 3대장 비교 (모두 낮을수록 우수 — 오컴의 면도날)', sub: 'AIC = -2·ln(L) + 2k   |   BIC = -2·ln(L) + k·ln(n)   |   Mallows\' Cp = SSE_p / MSE_full - (n - 2(p+1))', badge: 'BIC 페널티 > AIC', badgeTone: 'violet', lines: ['• n >= 8 이면 ln(n) > 2 → BIC가 변수 추가 벌점이 더 커서 더 간결(Parsimonious)한 모형 선택!', '• 주의: 단계적 선택의 최종 p-value는 다중선택 편향으로 과소추정되므로 현대 ML에서는 Lasso(L1) 규제와 병행 검증 권장'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 128 L 292 128', style: 'normal' },
                { id: 'w2', d: 'M 527 128 L 560 128', style: 'ok' },
                { id: 'w3', d: 'M 410 215 L 410 264', style: 'ok', label: '평가 기준', labelX: 448, labelY: 242 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-4-4-regularization-logistic',
        unit: '4-4',
        title: '정규화 회귀(Ridge L2 · Lasso L1 · ElasticNet) & 로지스틱 · 포아송 회귀',
        subtitle: '과적합·다중공선성을 계수 축소로 잡는 규제 회귀 3대장과 일반화선형모형(GLM: 오즈비·링크함수)',
        tags: [
          { text: 'Ridge · Lasso', tone: 'violet' },
          { text: '로지스틱 GLM', tone: 'blue' }
        ],
        goals: [
          'Ridge(L2 제곱 페널티: 0에 근접 축소, 다중공선성 강함) vs Lasso(L1 절댓값 페널티: 정확히 0으로 변수선택) 기하학적 차이 이해',
          'ElasticNet(L1 + L2 혼합, 상관된 변수군 동시 선택)과 규제 전 StandardScaler 표준화 필수 이유 파악',
          '로지스틱 회귀의 로짓 링크함수, 오즈비(Odds Ratio = exp(β)), 그리고 포아송 회귀(로그 링크, 카운트 데이터) 정복'
        ],
        legend: [
          { kind: 'data', label: '규제 강도 λ 조절' },
          { kind: 'signal', label: '계수 축소/변수선택' },
          { kind: 'ok', label: 'GLM 확률·오즈비' }
        ],
        steps: [
          {
            short: 'Ridge(L2) vs Lasso(L1) vs ElasticNet',
            badge: '규제 회귀',
            badgeTone: 'violet',
            title: 'Ridge는 모든 계수를 부드럽게 줄이고, Lasso는 마름모 꼭짓점에 걸려 불필요한 변수를 정확히 0으로 날립니다',
            body: '<p>변수가 많거나 다중공선성이 있을 때 OLS에 <b>계수 크기 페널티(<code>λ</code>)</b>를 더해 약간의 편향을 감수하고 분산을 대폭 줄이는 기법이 <span class="term">정규화(Regularization) 회귀</span>입니다. ① <b>Ridge(L2 규제)</b>: <code>SSE + λ Σβⱼ²</code> — 제약 영역이 둥근 원(구) 모양이라 계수를 0에 가깝게 축소하지만 <b>정확히 0으로 만들지는 않습니다</b>. 상관된 변수들의 가중치를 고르게 나눠 다중공선성에 매우 강합니다.</p><p>② <b>Lasso(L1 규제)</b>: <code>SSE + λ Σ|βⱼ|</code> — 제약 영역이 뾰족한 마름모 모양이라 등고선이 축 꼭짓점에서 만나 <b>덜 중요한 계수를 정확히 0으로 만들어 자동 변수 선택(Feature Selection)</b>을 수행합니다. ③ <b>ElasticNet</b>: L1과 L2를 혼합(<code>α(r·L1 + (1-r)·L2)</code>)해 변수 선택과 다중공선성 변수군 그룹 선택을 동시에 달성합니다. <b>규제 전 반드시 <code>StandardScaler</code> 표준화가 필수</b>입니다!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'ADP 실험실 Lab 1에서 직접 λ를 슬라이드해 보세요!',
              text: '본 코스의 전용 실험실(Lab 1)에서 규제 강도 λ(alpha)를 올릴 때 Ridge 계수들이 0으로 부드럽게 수렴하는 모습과 Lasso 계수들이 차례로 정확히 0이 되어 탈락하는 차이를 실시간 그래프로 체험할 수 있습니다.'
            },
            glossary: [
              {
                term: 'Ridge(L2) vs Lasso(L1) 규제',
                easy: 'Ridge는 계수 제곱합에 벌점을 주어 모든 계수를 골고루 작게 누르고(변수 유지), Lasso는 계수 절댓값 합에 벌점을 주어 쓸모없는 변수의 계수를 아예 0으로 없애버립니다(변수 선택).',
                analogy: '팀 예산을 줄일 때 모든 부서 예산을 20%씩 고르게 깎으면 Ridge, 성과 없는 부서 몇 곳의 예산을 0원으로 통폐합하면 Lasso입니다.',
                examTip: 'scikit-learn에서 규제 강도 파라미터 이름은 λ가 아니라 <code>alpha</code>이며, <code>RidgeCV</code> · <code>LassoCV</code> · <code>ElasticNetCV</code>로 최적 alpha를 교차검증 자동 탐색할 수 있습니다.'
              },
              {
                term: '편향-분산 트레이드오프(Bias-Variance Tradeoff)',
                easy: 'λ가 커질수록 모델이 단순해져 편향(Bias)은 올라가지만 분산(Variance)이 크게 줄어들고, 최적 λ에서 테스트 오차(Bias² + Variance)가 최소가 되는 원리입니다.',
                analogy: '활시위를 너무 꽉(λ=0, 과적합) 당겨도 손이 떨려 빗나가고, 너무 느슨하게(λ=∞, 과소적합) 당겨도 못 미치며, 적정 장력에서 명중률이 최대가 됩니다.',
                examTip: '변수 스케일이 다르면 단위가 작은 변수(계수가 큰 변수)가 억울하게 더 큰 페널티를 받으므로, 규제 회귀 전 표준화(StandardScaler)는 절대 생략 불가입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Ridge(L2 · 원형 제약 · 다중공선성) vs Lasso(L1 · 마름모 제약 · 희소 변수선택) 비교' },
              { type: 'add', text: 'ElasticNet 혼합 규제 및 사전 StandardScaler 필수 규칙 정립' }
            ],
            paper: '<b>핵심 원전:</b> Robert Tibshirani (1996), <i>Regression Shrinkage and Selection via the Lasso</i> (JRSS-B); Zou & Hastie (2005) <i>Elastic Net</i>',
            hud: [
              { label: 'Ridge (L2)', value: 'Σβ² · 0 근접 (변수 유지)', level: 'neutral' },
              { label: 'Lasso (L1)', value: 'Σ|β| · 정확히 0 (변수 선택)', level: 'good' },
              { label: '필수 전처리', value: 'StandardScaler (스케일 통일)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ols', x: 22, y: 42, w: 170, h: 185, tone: 'amber', title: 'OLS (λ = 0)', sub: 'min Σ(y - ŷ)²', badge: '과적합·분산↑', badgeTone: 'amber', lines: ['• 편향 최소 (불편)', '• 고차원/공선성 시', '  계수 분산 폭발', '• 테스트 오차 악화'] },
                { id: 'rid', x: 220, y: 42, w: 180, h: 185, tone: 'blue', title: 'Ridge (L2 규제)', sub: '+ λ Σ βⱼ²  (원형 제약)', badge: '계수 축소', badgeTone: 'blue', lines: ['• 계수 0 근처로 수축', '• 정확히 0은 안 됨', '• 상관 변수 가중치 공유', '• 다중공선성 최강'] },
                { id: 'las', x: 428, y: 42, w: 180, h: 185, tone: 'violet', pulse: true, title: 'Lasso (L1 규제)', sub: '+ λ Σ |βⱼ|  (마름모)', badge: '자동 변수선택', badgeTone: 'violet', lines: ['• 꼭짓점에서 βⱼ = 0', '• 희소(Sparse) 모형', '• 해석력 극대화', '• 상관군 중 1개만 선택'] },
                { id: 'ela', x: 636, y: 42, w: 158, h: 185, tone: 'green', title: 'ElasticNet', sub: 'L1 + L2 혼합 규제', badge: '장점 결합', badgeTone: 'green', lines: ['• l1_ratio로 비율 조절', '• 변수선택 + 그룹유지', '• 고차원 실무 표준', '• ElasticNetCV()'] },
                { id: 'rule', x: 55, y: 274, w: 710, h: 112, tone: 'sand', title: '규제 회귀 실기 필수 파이프라인: Pipeline([("scaler", StandardScaler()), ("model", LassoCV(cv=5))])', sub: '절편(Intercept β0)은 페널티 대상에서 제외되며, 반드시 Train 폴드 내부에서 스케일링 후 최적 λ(alpha)를 교차검증 선택!', lines: ['• λ ↑ → 모델 단순화(편향 ↑ · 분산 ↓)   |   λ ↓ → 모델 복잡화(편향 ↓ · 분산 ↑)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 134 L 220 134', style: 'normal' },
                { id: 'w2', d: 'M 400 134 L 428 134', style: 'normal' },
                { id: 'w3', d: 'M 608 134 L 636 134', style: 'ok' },
                { id: 'w4', d: 'M 518 227 L 480 274', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '로지스틱 회귀(오즈비) & 일반화선형모형(GLM)',
            badge: 'GLM · 오즈비',
            badgeTone: 'blue',
            title: '로지스틱 회귀 계수 β에 exp(β)를 씌우면 "변수 1단위 증가 시 성공 오즈가 몇 배가 되는가(오즈비)"입니다',
            body: '<p>종속변수 Y가 0/1 이진 범주(이탈 여부·질병 유무)이면 선형회귀 예측값이 0 미만이나 1 초과로 삐져나갑니다. <b>로지스틱 회귀</b>는 확률 <code>p</code>를 <b>오즈(<code>Odds = p/(1-p)</code>)</b>로 바꾼 뒤 자연로그를 취한 <span class="term">로짓(Logit)</span> <code>ln(p/(1-p)) = β₀ + β₁X₁ + …</code>을 선형식으로 모델링하고, OLS가 아닌 <b>최대우도추정(MLE)</b>으로 계수를 구합니다.</p><p>계수 해석의 핵심은 <span class="term">오즈비(Odds Ratio = exp(βⱼ))</span>입니다. 예컨대 <code>β₁ = 0.693</code>이면 <code>exp(0.693) ≈ 2.0</code> → "다른 변수가 고정일 때 <code>X₁</code>이 1단위 증가하면 사건 발생 오즈(승산)가 <b>2배(100% 증가)</b>"합니다. 또한 <b>일반화선형모형(GLM)</b> 체계에서는 Y 분포에 따라 이진=로짓(이항), 건수(카운트)=로그(포아송), 다중클래스=소프트맥스(다항 로지스틱) 링크함수로 확장됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실기 최빈출 계산 주의: "확률" 2배가 아니라 "오즈(Odds)" 2배!',
              text: 'exp(β)=2.0일 때 "발생 확률이 2배 높아진다"고 쓰면 엄밀히 틀립니다! 반드시 "발생 오즈(성공확률/실패확률)가 2배 증가한다"고 서술하고, 잔차이탈도(Deviance = -2·LogLikelihood)로 모형 적합도를 검증하세요.'
            },
            glossary: [
              {
                term: '오즈(Odds) & 오즈비(Odds Ratio, OR)',
                easy: '오즈는 성공확률/실패확률 = p/(1-p)이며, 오즈비 exp(β)는 설명변수가 1단위 증가할 때 성공 오즈가 몇 배로 바뀌는지를 나타내는 비율입니다.',
                analogy: '승률이 50%(오즈 1:1=1)에서 80%(오즈 4:1=4)로 올랐다면 확률은 1.6배지만 오즈비는 4배입니다.',
                examTip: 'β > 0이면 OR > 1(발생 오즈 증가), β = 0이면 OR = 1(영향 없음), β < 0이면 0 < OR < 1(발생 오즈 감소). 실기 코드: <code>np.exp(res.params)</code>.'
              },
              {
                term: '일반화선형모형(GLM) 3요소',
                easy: '① 랜덤 성분(지수족 분포: 정규·이항·포아송), ② 체계적 성분(선형예측자 Xβ), ③ 연결함수(Link Function: 항등·로짓·로그) 3가지로 다양한 Y를 통합 모델링하는 프레임워크입니다.',
                analogy: '선형회귀 엔진(Xβ)은 그대로 두고, 출력 어댑터(연결함수)만 갈아 끼워 0~1 확률(로짓)이나 0,1,2… 횟수(로그)를 뽑아내는 만능 프레임입니다.',
                examTip: '포아송 회귀에서 분산이 평균보다 지나치게 큰 "과산포(Overdispersion)"가 발생하면 음이항(Negative Binomial) 회귀로 전환합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '로지스틱 회귀(Logit 링크 · 시그모이드 · MLE · 오즈비 exp(β) · 이탈도 검정) 완성' },
              { type: 'add', text: 'GLM 3요소 및 포아송 회귀(카운트 데이터 · 과산포 시 음이항 회귀) 확장' }
            ],
            paper: '<b>핵심 교과서:</b> McCullagh & Nelder (1989), <i>Generalized Linear Models (2nd ed.)</i>; Agresti (2018)',
            hud: [
              { label: '오즈비 공식', value: 'OR = exp(β) (확률 X, 오즈 O)', level: 'warn' },
              { label: '계수 추정', value: 'MLE (최대우도 · 이탈도 검증)', level: 'good' },
              { label: '카운트 GLM', value: '포아송 (과산포 → 음이항)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'lin', x: 24, y: 42, w: 185, h: 175, tone: 'blue', title: '선형예측자 η', sub: 'β0 + β1X1 + … + βpXp', badge: '범위: -∞ ~ +∞', badgeTone: 'blue', lines: ['• 연속·범주 더미 조합', '• OLS 불가 (0~1 이탈)', '• MLE 로그우도 최대화'] },
                { id: 'sig', x: 242, y: 42, w: 235, h: 175, tone: 'violet', pulse: true, title: '로짓 ↔ 시그모이드 변환', sub: 'ln(p/(1-p)) = η  ↔  p = 1/(1+e⁻ⁿ)', badge: '확률 0 ~ 1 매핑', badgeTone: 'violet', lines: ['• S자 곡선으로 확률 압축', '• η=0 → p=0.5 (경계)', '• exp(βⱼ) = 오즈비(OR)', '• OR>1 증가 / OR<1 감소'] },
                { id: 'glm', x: 510, y: 42, w: 282, h: 175, tone: 'green', title: 'GLM 확장 패밀리', sub: 'Y 유형별 연결함수 선택', badge: 'statsmodels GLM', badgeTone: 'green', lines: ['• 연속 Y: 정규 + 항등(OLS)', '• 이진 Y: 이항 + 로짓(Logit)', '• 다중 Y: 다항 + 소프트맥스', '• 건수 Y: 포아송 + 로그(Log)'] },
                { id: 'py', x: 55, y: 266, w: 710, h: 118, tone: 'neutral', title: 'ADP 실기 로지스틱 핵심 코드 (statsmodels vs sklearn 차이 주의!)', sub: 'res = smf.logit("y ~ x1 + x2", df).fit()  →  오즈비: np.exp(res.params)  |  잔차이탈도: -2 * res.llf', lines: ['• 주의: sklearn LogisticRegression()은 기본 L2 규제(C=1.0)가 켜져 있어 통계 계수/오즈비 문제에서는 반드시 statsmodels logit() 사용!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 130 L 242 130', style: 'normal' },
                { id: 'w2', d: 'M 477 130 L 510 130', style: 'ok' },
                { id: 'w3', d: 'M 360 217 L 360 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'adp-m5',
    code: 'Stage 5',
    title: '[4과목 심화] 시계열 분석 ARIMA · SARIMA',
    color: '#0891b2',
    lessons: [
      {
        id: 'adp-5-1-stationarity-adf',
        unit: '5-1',
        title: '시계열 정상성(Stationarity) · 단위근 검정(ADF/KPSS) · 차분과 변환',
        subtitle: 'ADP 최고 킬러 영역의 첫 관문: 비정상 시계열을 정상화하지 않으면 가짜 상관(Spurious)이 폭발합니다',
        tags: [
          { text: '시계열 필수', tone: 'blue' },
          { text: 'ADF · 차분', tone: 'mint' }
        ],
        goals: [
          '약정상성(Weak Stationarity)의 3대 조건(평균 일정 · 분산 일정 · 공분산이 시차 h에만 의존) 정확히 암기',
          'ADF(단위근 검정: H0=비정상)와 KPSS(H0=정상)의 귀무가설 방향 차이 완벽 구분',
          '분산 비정상 → 로그/Box-Cox 변환, 추세(평균 비정상) → 차분(Differencing d), 계절성 → 계절차분(D) 처방 매핑'
        ],
        legend: [
          { kind: 'bad', label: '비정상(추세·분산폭증)' },
          { kind: 'signal', label: '변환·차분 처리' },
          { kind: 'ok', label: '정상 시계열 달성' }
        ],
        steps: [
          {
            short: '약정상성 3조건 & 변환/차분 처방',
            badge: '시계열 제1원칙',
            badgeTone: 'blue',
            title: '시계열이 우상향하거나 진폭이 커진다면, 모델링 전에 반드시 "변환(분산)"과 "차분(평균)"으로 평탄화해야 합니다',
            body: '<p>ARIMA 같은 확률적 시계열 모형은 데이터의 통계적 성질이 시간에 따라 변하지 않는 <span class="term">정상성(Stationarity)</span>을 전제합니다. 실무에서는 <b>약정상성(Weak Stationarity) 3대 조건</b>을 사용합니다: ① 모든 시점 <code>t</code>에서 <b>평균 일정</b>(<code>E(Yₜ) = μ</code>), ② 모든 시점 <code>t</code>에서 <b>분산 일정</b>(<code>Var(Yₜ) = σ²</code>), ③ 두 시점 공분산 <code>Cov(Yₜ, Yₜ₊ₕ)</code>이 절대 시점 <code>t</code>가 아니라 <b>시차(Lag) <code>h</code>에만 의존</b>.</p><p>비정상 시계열을 정상화하는 순서는 <b>① 먼저 분산 안정화(로그 변환 <code>np.log</code> 또는 Box-Cox 변환) → ② 그다음 평균(추세) 제거를 위한 1차 차분(<code>ΔYₜ = Yₜ - Yₜ₋₁</code>) 또는 계절 차분(<code>Yₜ - Yₜ₋ₛ</code>)</b>입니다. 순서를 반대로 하면 차분 후 음수가 생겨 로그 변환이 불가능해집니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '정상화 순서 절대 규칙: 로그 변환(분산) → 차분(추세)!',
              text: '차분(Yₜ - Yₜ₋₁)을 먼저 하면 음수 값이 튀어나와 log()를 씌울 수 없습니다. 반드시 ① 로그/Box-Cox로 진폭(분산)을 일정하게 만든 뒤, ② 차분으로 추세(평균)를 제거하세요.'
            },
            glossary: [
              {
                term: '정상성(Stationarity)',
                easy: '시간이 흘러도 시계열의 중심(평균), 출렁임 폭(분산), 패턴의 자기상관 구조가 일정하게 유지되어 "과거 규칙으로 미래를 예측해도 되는" 상태입니다.',
                analogy: '수평 트랙 위에서 일정한 폭으로 출렁이는 파도는 다음 파도를 예측할 수 있지만, 끝없이 산 위로 올라가는 주가(추세)는 차이(수익률)로 바꾸기 전엔 평균 자체가 무의미합니다.',
                examTip: '비정상 시계열 둘을 그대로 회귀시키면 아무 인과가 없는데도 R²=0.95가 나오는 "허구적 회귀(Spurious Regression)" 함정에 빠집니다.'
              },
              {
                term: '차분(Differencing · d)',
                easy: '현재 값에서 직전 시점 값을 빼서(Yₜ - Yₜ₋₁) 우상향/우하향 추세를 제거하고 변화량만 남기는 연산입니다.',
                analogy: '매일의 누적 걸음수(계속 증가: 비정상)에서 어제 누적 걸음수를 빼서 "하루 걸음수(정상)"로 바꾸는 작업입니다.',
                examTip: '1차 차분(d=1)은 선형 추세를, 2차 차분(d=2)은 2차 곡선 추세를 제거합니다. 과도한 차분(Over-differencing)은 분산을 오히려 키우므로 보통 d=0, 1, 2 이내에서 멈춥니다.'
              }
            ],
            changes: [
              { type: 'add', text: '약정상성 3대 조건(일정 평균 · 일정 분산 · 시차 h 의존 공분산) 정리' },
              { type: 'mod', text: '비정상 처방 순서 고정: 1) 로그/Box-Cox 분산 안정화 → 2) 차분(d) 추세 제거' }
            ],
            paper: '<b>핵심 교과서:</b> Rob J. Hyndman & George Athanasopoulos (2021), <i>Forecasting: Principles and Practice (FPP3)</i> Ch. 9',
            hud: [
              { label: '약정상성', value: '평균·분산 일정 · Cov(h)', level: 'good' },
              { label: '분산 안정화', value: '로그 / Box-Cox 먼저!', level: 'warn' },
              { label: '평균 안정화', value: '1차 차분 d=1 (추세 제거)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'non', x: 22, y: 42, w: 185, h: 185, tone: 'red', title: '비정상 시계열', sub: '추세 ↑ + 진폭 확대', badge: '예측 불가', badgeTone: 'red', lines: ['• 시간에 따라 평균 상승', '• 갈수록 분산(폭) 커짐', '• 계절 패턴 반복', '• 허구적 회귀 위험!'] },
                { id: 'log', x: 235, y: 42, w: 175, h: 185, tone: 'amber', title: '1단계 · 분산 안정화', sub: 'log(Yₜ) / Box-Cox', badge: '반드시 먼저!', badgeTone: 'amber', lines: ['• 커지는 진폭을 균일화', '• 양수 데이터에 먼저 적용', '• 차분 후엔 음수라 불가'] },
                { id: 'dif', x: 438, y: 42, w: 175, h: 185, tone: 'blue', pulse: true, title: '2단계 · 차분 (d, D)', sub: 'ΔYₜ = Yₜ - Yₜ₋₁', badge: '추세·계절 제거', badgeTone: 'blue', lines: ['• 1차 차분: 선형 추세 제거', '• 계절 차분: Yₜ - Yₜ₋ₛ', '• 보통 d ≤ 2 이내 유지'] },
                { id: 'sta', x: 641, y: 42, w: 152, h: 185, tone: 'green', title: '정상 시계열', sub: 'ARIMA 적합 준비', badge: 'Stationary', badgeTone: 'green', lines: ['• 평균 μ 일정', '• 분산 σ² 일정', '• Cov가 시차 h 의존', '• ADF p < 0.05 통과'] },
                { id: 'rw', x: 55, y: 274, w: 710, h: 112, tone: 'neutral', title: '대표 비정상 모형: 랜덤워크(Random Walk, Yₜ = Yₜ₋₁ + εₜ) — 단위근 φ = 1 존재', sub: '분산 Var(Yₜ) = t·σ² 가 시간 t에 비례해 무한 발산 → 1차 차분하면 ΔYₜ = εₜ(백색잡음, 완전 정상!) → ARIMA(0,1,0)', lines: ['• Python 차분: df["y_diff"] = np.log(df["y"]).diff().dropna()'] }
              ],
              wires: [
                { id: 'w1', d: 'M 207 134 L 235 134', style: 'warn' },
                { id: 'w2', d: 'M 410 134 L 438 134', style: 'normal' },
                { id: 'w3', d: 'M 613 134 L 641 134', style: 'ok' },
                { id: 'w4', d: 'M 525 227 L 480 274', style: 'ok' }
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
            short: '단위근 검정: ADF vs KPSS 귀무가설 반대!',
            badge: '실기 최빈출',
            badgeTone: 'red',
            title: 'ADF는 "H0 = 비정상(p<0.05면 정상)", KPSS는 "H0 = 정상(p>0.05면 정상)"으로 정반대입니다!',
            body: '<p>눈으로 그래프만 보고 정상성을 단정하면 감점됩니다. ADP 실기에서는 반드시 통계적 단위근 검정으로 수치 증명해야 합니다. 가장 표준인 <span class="term">ADF(Augmented Dickey-Fuller) 검정</span>은 <b>귀무가설 H₀: 단위근이 존재한다(비정상이다)</b>, 대립가설 H₁: 정상 시계열이다. 따라서 <b>ADF p-value < 0.05로 H₀를 기각해야 정상</b>입니다!</p><p>반면 보완 검정인 <b>KPSS 검정</b>은 <b>귀무가설 H₀: 정상 시계열이다</b>, 대립가설 H₁: 비정상이다. 따라서 <b>KPSS p-value > 0.05(기각 실패)여야 정상</b>입니다. 두 검정을 교차 확인해 둘 다 정상 판정이 나면 차분 차수 <code>d</code>를 확정합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'ADF vs KPSS 1초 판정 암기법',
              text: 'ADF = "비정상이 기본(H0)" → p < 0.05여야 합격(정상)! / KPSS = "정상이 기본(H0)" → p > 0.05여야 합격(정상)! 실기에서 stats.adfuller() 반환값의 index [0]은 검정통계량, index [1]이 p-value입니다.'
            },
            glossary: [
              {
                term: 'ADF 단위근 검정(Augmented Dickey-Fuller Test)',
                easy: '시계열의 자기회귀 계수 φ가 1(단위근 = 랜덤워크 비정상)인지 검정하는 가장 대표적인 정상성 검정입니다.',
                analogy: '기울기가 평평해질 때까지 경사계로 확인하는 검사로, "경사가 있다(H0: 비정상)"를 p<0.05로 기각해야 "평평하다(정상)"고 통과시켜 줍니다.',
                examTip: 'Python: <code>from statsmodels.tsa.stattools import adfuller; stat, pval, *_ = adfuller(series)</code>. 음수인 stat가 임계값(1%/5%)보다 더 작을수록(왼쪽일수록) H0를 강하게 기각합니다.'
              },
              {
                term: 'KPSS 검정(Kwiatkowski-Phillips-Schmidt-Shin)',
                easy: 'ADF와 반대로 "정상 시계열이다"를 귀무가설 H0로 두고, 추세 정상성(Trend Stationary) 여부를 교차 검증하는 검정입니다.',
                analogy: 'ADF가 유죄 추정(비정상)에서 무죄를 입증하는 방식이라면, KPSS는 무죄 추정(정상)에서 유죄 증거가 없는지 확인하는 상호 보완 재판입니다.',
                examTip: 'ADF는 기각 실패(비정상)인데 KPSS는 기각 실패(정상)라면 표본이 작아 검정력이 부족한 경우이고, 반대라면 추세 정상성(차분 대신 추세 제거 고려) 신호입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ADF(H0=단위근/비정상 · p<0.05 정상) vs KPSS(H0=정상 · p>0.05 정상) 대비표' },
              { type: 'add', text: 'statsmodels adfuller() / kpss() 실기 2줄 검증 루틴 완성' }
            ],
            paper: '<b>원전:</b> Said & Dickey (1984), <i>Testing for Unit Roots in Autoregressive-Moving Average Models</i> (Biometrika); Kwiatkowski et al. (1992)',
            hud: [
              { label: 'ADF 정상 조건', value: 'p-value < 0.05 (H0 기각)', level: 'good' },
              { label: 'KPSS 정상 조건', value: 'p-value > 0.05 (H0 유지)', level: 'good' },
              { label: '비정상 시', value: 'diff() 1회 후 ADF 재검정', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ts', x: 24, y: 42, w: 195, h: 175, tone: 'blue', title: '시계열 Yₜ 입력', sub: '원본 또는 1차 차분 후', lines: ['• 그래프 추세/분산 확인', '• 결측치 보간 완료', '• 정상성 수치 검증 착수'] },
                { id: 'adf', x: 256, y: 36, w: 250, h: 112, tone: 'violet', pulse: true, title: 'ADF 단위근 검정', sub: 'H0: 단위근 존재 (비정상)', badge: 'p < 0.05 → 정상!', badgeTone: 'violet', lines: ['• adfuller(y)[1] < 0.05', '• 기각 실패 시 diff() 수행'] },
                { id: 'kpss', x: 256, y: 164, w: 250, h: 112, tone: 'amber', title: 'KPSS 정상성 검정', sub: 'H0: 정상 시계열이다', badge: 'p > 0.05 → 정상!', badgeTone: 'amber', lines: ['• kpss(y)[1] > 0.05', '• ADF와 귀무가설 정반대!'] },
                { id: 'ok', x: 544, y: 42, w: 248, h: 234, tone: 'green', title: '차분 차수 d 확정', sub: '교차 검증 매트릭스', badge: 'd = 0, 1, 2 확정', badgeTone: 'green', lines: ['• ADF 정상 + KPSS 정상', '  → 완전 정상! (d 확정)', '• 둘 다 비정상', '  → 1차 차분 후 재검정', '• ADF만 정상 / KPSS만 정상', '  → 추세 제거·차분 비교'] },
                { id: 'py', x: 48, y: 300, w: 724, h: 88, tone: 'neutral', title: 'ADP 실기 ADF 필수 출력 루틴', sub: 'res = adfuller(y.dropna()); print(f"ADF Stat: {res[0]:.4f}, p-value: {res[1]:.4f}")', lines: ['• 원본 ADF p=0.68(비정상) → 1차 차분 후 ADF p=0.0002(정상) 두 숫자를 나란히 제시해 d=1 선택 근거 완벽 입증!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 219 100 L 256 92', style: 'normal' },
                { id: 'w2', d: 'M 219 170 L 256 215', style: 'warn' },
                { id: 'w3', d: 'M 506 92 L 544 115', style: 'ok' },
                { id: 'w4', d: 'M 506 215 L 544 195', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-5-2-acf-pacf',
        unit: '5-2',
        title: '백색잡음(White Noise) · 자기상관(ACF) & 편자기상관(PACF) 판독법',
        subtitle: '시계열의 지문(ACF/PACF 막대그래프)만 보고 AR(p) · MA(q) · ARMA(p,q) 차수를 즉각 읽어내는 공식',
        tags: [
          { text: 'ACF · PACF', tone: 'blue' },
          { text: '모형 식별', tone: 'violet' }
        ],
        goals: [
          '백색잡음(White Noise: 평균 0 · 분산 일정 · 모든 시차 자기상관=0)이 "더 이상 뽑아낼 패턴이 없는 이상적 잔차"임을 이해',
          'ACF(직접+간접 누적 상관)와 PACF(중간 시차 제거한 순수 직접 상관)의 개념적 차이 파악',
          'AR(p)는 PACF 절단(Cut-off) · MA(q)는 ACF 절단 · ARMA(p,q)는 둘 다 점진적 감소(Tail-off)하는 판독 매트릭스 마스터'
        ],
        legend: [
          { kind: 'data', label: '시차별 상관 산출' },
          { kind: 'signal', label: '절단(Cut-off) 탐지' },
          { kind: 'ok', label: 'p, q 차수 식별' }
        ],
        steps: [
          {
            short: '백색잡음 & ACF vs PACF의 본질 차이',
            badge: '지문 판독',
            badgeTone: 'blue',
            title: 'ACF는 중간 단계를 거친 간접 상관까지 다 합치고, PACF는 중간을 걷어낸 순수 직접 상관만 잽니다',
            body: '<p>시계열 분석의 최종 목표는 시계열에서 규칙적 신호를 모조리 추출해 남는 오차(잔차)가 완전히 무작위인 <span class="term">백색잡음(White Noise)</span>이 되게 만드는 것입니다. 백색잡음은 <b>평균 0 · 분산 σ² 일정 · 모든 시차 <code>k ≥ 1</code>에서 자기상관 <code>ρₖ = 0</code></b>인 순수 잡음입니다.</p><p>과거 시점과의 연결 강도는 두 도구로 봅니다. ① <span class="term">ACF(자기상관함수)</span>: <code>Yₜ</code>와 <code>Yₜ₋ₖ</code> 사이의 전체 상관계수(예: 어제→오늘→내일로 전파되는 간접 영향까지 모두 포함), ② <span class="term">PACF(편자기상관함수)</span>: 중간 시점 <code>Yₜ₋₁,…,Yₜ₋ₖ₊₁</code>의 영향을 수학적으로 통제하고 남은 <code>Yₜ</code>와 <code>Yₜ₋ₖ</code>만의 <b>순수 직접 상관계수</b>입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'ACF에서 파란색 신뢰구간(±1.96/√n)의 의미',
              text: 'plot_acf() / plot_pacf() 그래프의 파란 음영 밴드는 백색잡음 가정 시 95% 신뢰구간(±1.96/√n)입니다. 막대가 이 파란 밴드 밖으로 삐져나온 시차(Lag)가 통계적으로 유의한 자기상관입니다.'
            },
            glossary: [
              {
                term: '백색잡음(White Noise)',
                easy: '시간 순서에 따른 어떤 패턴이나 기억도 없이 매 시점 평균 0 주변에서 완전히 독립적으로 흔들리는 순수 무작위 잡음입니다.',
                analogy: '라디오 주파수가 안 맞을 때 들리는 "치이익-" 소음처럼, 과거 소리를 들어도 1초 뒤 소리를 전혀 예측할 수 없는 상태입니다.',
                examTip: 'ARIMA 모델 적합 후 잔차가 백색잡음인지 검증하는 테스트가 Ljung-Box 검정(p > 0.05면 백색잡음 = 모형 적합 성공!)입니다.'
              },
              {
                term: 'ACF vs PACF (일상 비유)',
                easy: 'ACF는 "할아버지(t-2)가 아버지(t-1)를 거쳐 나(t)에게 준 간접 영향까지 합친 총 닮은 정도", PACF는 "아버지 영향을 빼고 할아버지와 나만의 순수 직접 닮은 정도"입니다.',
                analogy: '어제 매출(t-1)이 오늘(t)에 영향을 주고 그저께(t-2)가 어제에 영향을 주면, 그저께와 오늘 사이 ACF는 크지만 PACF는 0으로 뚝 끊어집니다(AR(1)의 특징!).',
                examTip: '비정상(추세 존재) 시계열의 ACF는 시차가 커져도 0으로 떨어지지 않고 천천히 1 근처에서 질질 끌려 내려옵니다 → 즉시 차분(d) 신호!'
              }
            ],
            changes: [
              { type: 'add', text: '백색잡음 3대 조건(E=0 · Var=σ² · Cov(k≠0)=0) 및 95% 신뢰구간 ±1.96/√n 정의' },
              { type: 'add', text: 'ACF(직접+간접 상관) vs PACF(중간 시차 통제한 순수 직접 상관) 비교' }
            ],
            paper: '<b>핵심 원전:</b> George E. P. Box & Gwilym M. Jenkins (1970/2015), <i>Time Series Analysis: Forecasting and Control</i>',
            hud: [
              { label: '백색잡음', value: '모든 Lag k≥1에서 ρₖ = 0', level: 'good' },
              { label: '신뢰구간 밴드', value: '± 1.96 / √n (95%)', level: 'neutral' },
              { label: '비정상 ACF 특징', value: '느리게 감쇠 (차분 필요!)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 't2', x: 30, y: 60, w: 150, h: 120, tone: 'blue', title: 'Y_(t-2)', sub: '2시점 전 (그저께)', lines: ['• 과거 관측값'] },
                { id: 't1', x: 250, y: 60, w: 150, h: 120, tone: 'violet', title: 'Y_(t-1)', sub: '1시점 전 (어제)', badge: '중간 매개', badgeTone: 'violet', lines: ['• 직접 전파 경로'] },
                { id: 't0', x: 470, y: 60, w: 150, h: 120, tone: 'green', pulse: true, title: 'Y_t', sub: '현재 시점 (오늘)', lines: ['• 예측 대상 시점'] },
                { id: 'wn', x: 650, y: 40, w: 144, h: 165, tone: 'neutral', title: '백색잡음 εₜ', sub: '이상적 잔차', badge: '목표 상태', badgeTone: 'green', lines: ['• E(εₜ) = 0', '• Var = σ² 일정', '• 모든 k≥1: ρₖ=0'] },
                { id: 'cmp', x: 38, y: 235, w: 745, h: 152, tone: 'sand', title: 'ACF(자기상관) vs PACF(편자기상관) 직관 비교', sub: 'ACF(lag 2) = [Y_(t-2) → Y_(t-1) → Y_t 간접경로] + [Y_(t-2) → Y_t 직접경로] 모두 합산', badge: 'Box-Jenkins 핵심', badgeTone: 'amber', lines: ['• PACF(lag 2) = 중간 매개 Y_(t-1)의 영향을 제거하고 남은 [Y_(t-2) → Y_t 순수 직접 연결]만 측정!', '• Python 실기: from statsmodels.graphics.tsaplots import plot_acf, plot_pacf (2개 나란히 시각화 필수)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 180 120 L 250 120', style: 'normal', label: 'φ1', labelX: 215, labelY: 106 },
                { id: 'w2', d: 'M 400 120 L 470 120', style: 'normal', label: 'φ1', labelX: 435, labelY: 106 },
                { id: 'w3', d: 'M 105 60 Q 325 18 545 60', style: 'ok', label: 'PACF(lag 2): 직접 영향만', labelX: 325, labelY: 30 },
                { id: 'w4', d: 'M 650 120 L 620 120', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'warn', count: 1, speed: 0.36 }
              ]
            }
          },
          {
            short: 'AR · MA · ARMA 판독 매트릭스 (Cut-off vs Tail-off)',
            badge: 'ADP 100% 출제',
            badgeTone: 'violet',
            title: 'AR(p)는 PACF가 p 이후 뚝 끊기고, MA(q)는 ACF가 q 이후 뚝 끊깁니다!',
            body: '<p>ADP 필기·실기 통틀어 가장 출제 빈도가 높은 공식이 바로 <b>ACF / PACF 패턴 판독표</b>입니다. ① <b>AR(p) 자기회귀 모형</b>(과거 <code>p</code>개 시점의 <code>Y</code> 값이 현재 <code>Y</code>를 직접 결정): <b>ACF는 지수적/사인파로 서서히 감소(Tail-off)</b>하고, <b>PACF는 시차 <code>p</code> 이후 0으로 급격히 절단(Cut-off)</b>됩니다.</p><p>② <b>MA(q) 이동평균 모형</b>(과거 <code>q</code>개 시점의 백색잡음 충격 <code>ε</code>이 현재 <code>Y</code>에 영향): 정확히 대칭으로 <b>ACF가 시차 <code>q</code> 이후 0으로 절단(Cut-off)</b>되고, <b>PACF가 서서히 감소(Tail-off)</b>합니다. ③ <b>ARMA(p, q) 혼합 모형</b>: <b>ACF와 PACF 모두 절단 없이 서서히 감소(Tail-off)</b>하므로, 후보 <code>(p, q)</code> 조합을 <b>AIC/BIC 최솟값</b>으로 탐색합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '1초 암기 치트키: "AR = P(ACF) 절단 / MA = A(CF) 절단"!',
              text: '영어 글자 매칭으로 외우세요: AR(p) → PACF가 시차 p에서 컷오프! / MA(q) → ACF가 시차 q에서 컷오프! (MA에 A가 있으니 ACF 절단, 나머지는 PACF 절단). 전용 실험실 Lab 2에서 직접 패턴을 판독해 볼 수 있습니다.'
            },
            glossary: [
              {
                term: '절단(Cut-off) vs 점진적 감소(Tail-off)',
                easy: 'Cut-off는 특정 시차 k까지 막대가 신뢰구간 밖에 있다가 k+1부터 0 근처(밴드 안)로 뚝 떨어지는 현상이고, Tail-off는 시차가 늘면서 꼬리처럼 서서히 줄어드는 현상입니다.',
                analogy: 'Cut-off는 2층에서 뚝 끊기는 계단, Tail-off는 서서히 내려가는 미끄럼틀에 비유할 수 있습니다.',
                examTip: 'PACF가 lag 1, 2에서 유의하고 lag 3부터 0으로 뚝 끊기며 ACF가 서서히 감소한다면 정답은 AR(2)입니다!'
              },
              {
                term: '가역성(Invertibility) vs 정상성(Stationarity)',
                easy: 'AR(p) 모형이 안정적으로 수렴하려면 특성방정식 근 조건(예: AR(1)에서 |φ₁| < 1)인 "정상성"이 필요하고, MA(q) 모형이 유일한 표현을 가지려면(|θ₁| < 1) "가역성" 조건이 필요합니다.',
                analogy: 'AR(1)에서 φ=1.2면 어제 충격이 매일 1.2배씩 커져 폭발하지만 |φ|<1이면 점차 잦아듭니다. 모든 유한 MA(q)는 항상 정상(Stationary)입니다!',
                examTip: '필기 함정 단골: "MA(q) 모형은 항상 정상성을 만족한다(O)" · "AR(p) 모형은 항상 정상성을 만족한다(X, |φ|<1 조건 필요)"!'
              }
            ],
            changes: [
              { type: 'add', text: 'AR(p) · MA(q) · ARMA(p,q) ACF/PACF 절단(Cut-off) vs 감소(Tail-off) 3×2 매트릭스' },
              { type: 'add', text: 'AR 정상성 조건(|φ|<1) vs MA 항상 정상·가역성(|θ|<1) 필기 핵심 정리' }
            ],
            paper: '<b>핵심 교과서:</b> Hyndman & Athanasopoulos (2021), <i>FPP3</i> Ch. 9.3~9.5',
            hud: [
              { label: 'AR(p)', value: 'ACF 감소 · PACF p에서 절단', level: 'good' },
              { label: 'MA(q)', value: 'ACF q에서 절단 · PACF 감소', level: 'good' },
              { label: 'ARMA(p,q)', value: '둘 다 감소 → AIC/BIC 탐색', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'ar', x: 24, y: 40, w: 235, h: 195, tone: 'blue', pulse: true, title: 'AR(p) · 자기회귀', sub: 'Yₜ = c + φ1Yₜ₋₁ + … + εₜ', badge: 'PACF 시차 p 절단', badgeTone: 'blue', lines: ['• ACF: 지수/사인파 감소', '• PACF: lag p 이후 0 절단', '• 정상 조건: |φ| < 1 (AR1)', '• 과거 자신의 값을 기억'] },
                { id: 'ma', x: 292, y: 40, w: 235, h: 195, tone: 'violet', pulse: true, title: 'MA(q) · 이동평균', sub: 'Yₜ = μ + εₜ + θ1εₜ₋₁ + …', badge: 'ACF 시차 q 절단', badgeTone: 'violet', lines: ['• ACF: lag q 이후 0 절단', '• PACF: 지수/사인파 감소', '• 항상 정상성 만족!', '• 가역성 조건: |θ| < 1'] },
                { id: 'arma', x: 560, y: 40, w: 232, h: 195, tone: 'green', title: 'ARMA(p, q) · 혼합', sub: 'AR(p) + MA(q) 결합', badge: '둘 다 점진 감소', badgeTone: 'green', lines: ['• ACF: 서서히 감소', '• PACF: 서서히 감소', '• 눈대중 식별 한계 존재', '• 해결: AIC/BIC 그리드 탐색'] },
                { id: 'wn2', x: 55, y: 276, w: 710, h: 110, tone: 'sand', title: '예외 체크 2가지: ① 모든 lag에서 ACF·PACF가 0 (밴드 안) → 백색잡음 ARIMA(0,0,0)!', sub: '② ACF가 lag 1,2,3…20까지 계속 0.9→0.8→0.7로 느리게 내려감 → 비정상(추세 존재) → 차분 d=1 먼저 수행!', lines: ['• Lab 2 시계열 판독기에서 실제 막대 패턴별 ARIMA(p,d,q) 자동 진단을 연습해 보세요.'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 138 L 292 138', style: 'normal', label: '대칭', labelX: 275, labelY: 122 },
                { id: 'w2', d: 'M 527 138 L 560 138', style: 'ok', label: '결합', labelX: 543, labelY: 122 },
                { id: 'w3', d: 'M 410 235 L 410 276', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-5-3-arima-boxjenkins',
        unit: '5-3',
        title: 'ARIMA(p,d,q) 모형 구축(Box-Jenkins 4단계) & Ljung-Box 잔차 진단',
        subtitle: '식별 → 모수 추정(MLE) → 잔차 진단(Ljung-Box · 정규성) → 미래 예측까지 이어지는 시계열 완성 루프',
        tags: [
          { text: 'ARIMA', tone: 'blue' },
          { text: 'Box-Jenkins', tone: 'mint' }
        ],
        goals: [
          'ARIMA(p, d, q) 각 차수(자기회귀 p · 차분 d · 이동평균 q)와 특수 케이스(랜덤워크 0,1,0 · 지수평활 0,1,1) 이해',
          'Box-Jenkins 4단계(식별 → 추정 → 진단 → 예측) 및 Ljung-Box 검정(H0: 잔차에 자기상관 없음 = 백색잡음) 마스터',
          'Python statsmodels ARIMA() 적합, AIC/BIC 비교, 예측 신뢰구간(conf_int) 및 RMSE/MAPE 평가 코드 체득'
        ],
        legend: [
          { kind: 'data', label: 'Box-Jenkins 순방향' },
          { kind: 'warn', label: '진단 실패 재식별' },
          { kind: 'ok', label: '최종 미래 예측' }
        ],
        steps: [
          {
            short: 'Box-Jenkins 4단계 & ARIMA 특수 케이스',
            badge: 'ARIMA 핵심',
            badgeTone: 'blue',
            title: '차분 d번으로 정상화한 뒤 AR(p)와 MA(q)를 합친 것이 바로 ARIMA(p, d, q)입니다',
            body: '<p><span class="term">ARIMA(p, d, q)</span>는 <b>AutoRegressive(p) + Integrated(차분 d회) + Moving Average(q)</b>의 약자입니다. 원 시계열을 <code>d</code>번 차분해 정상 시계열로 만든 뒤 <code>ARMA(p, q)</code> 모형을 적합합니다. 자주 출제되는 특수 케이스: <code>ARIMA(0,0,0)</code> = 백색잡음, <code>ARIMA(0,1,0)</code> = 랜덤워크, <code>ARIMA(0,1,1)</code> = 단순지수평활(SES)과 동치, <code>ARIMA(p,0,0)</code> = AR(p).</p><p>모형 구축은 <b>Box-Jenkins 4단계</b>를 따릅니다: <b>① 모형 식별</b>(ADF로 <code>d</code> 결정, 차분 후 ACF/PACF로 후보 <code>p, q</code> 선정), <b>② 모수 추정</b>(MLE로 계수 추정 및 AIC/BIC 최소 모형 선택), <b>③ 모형 진단</b>(잔차가 백색잡음인지 검증), <b>④ 미래 예측</b>(테스트 구간 예측 + 신뢰구간 + 역변환).</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '주의: AIC/BIC로 비교할 때는 차분 차수 d가 같아야 공정합니다!',
              text: '차분 d=0인 모형과 d=1인 모형은 종속변수 데이터 자체(우도 스케일)가 달라지므로 AIC/BIC를 직접 비교할 수 없습니다! d는 ADF/KPSS 검정으로 먼저 고정하고, 같은 d 안에서 (p, q) 조합끼리 AIC/BIC를 비교하세요.'
            },
            glossary: [
              {
                term: 'ARIMA(p, d, q)',
                easy: '비정상 시계열을 d번 차분해 평탄하게 만든 뒤, 과거 p개 값(AR)과 과거 q개 오차(MA)를 조합해 미래를 예측하는 대표적 통계 시계열 모형입니다.',
                analogy: '경사진 언덕(추세)을 d번 깎아 평지로 만든 뒤, 어제까지의 관성(AR)과 최근 돌발 충격의 여파(MA)를 더해 내일 값을 맞히는 예측기입니다.',
                examTip: 'Python: <code>from statsmodels.tsa.arima.model import ARIMA; model = ARIMA(train, order=(p, d, q)).fit()</code>.'
              },
              {
                term: 'auto_arima(pmdarima) vs 수동 그리드 탐색',
                easy: '후보 (p,d,q) 조합을 자동으로 돌려 AIC/BIC 최소 모형을 찾아주는 도구이지만, 시험장 오프라인 환경에 pmdarima가 설치 안 된 경우도 있어 itertools.product 이중 루프를 직접 짤 줄 알아야 합니다.',
                analogy: '자동 변속기(auto_arima)가 편하지만, 시험장 차가 수동 변속기(statsmodels 루프)일 수 있으니 직접 기어 넣는 법도 익혀두는 전략입니다.',
                examTip: '실기에서는 <code>p, q in range(0, 3)</code> 9개 조합을 <code>try/except</code> 루프로 돌려 AIC 표를 출력하면 라이브러리 미설치 리스크가 0%입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Box-Jenkins 4단계(식별 → 추정 → 진단 → 예측) 및 ARIMA 특수 케이스 정리' },
              { type: 'mod', text: '서로 다른 d 간 AIC/BIC 직접 비교 금지 규칙 명시' }
            ],
            paper: '<b>핵심 교과서:</b> Box, Jenkins, Reinsel & Ljung (2015), <i>Time Series Analysis (5th ed.)</i>',
            hud: [
              { label: 'ARIMA(0,1,0)', value: '랜덤워크 (Random Walk)', level: 'neutral' },
              { label: 'AIC 비교 조건', value: '동일한 차분 d 내에서만!', level: 'warn' },
              { label: '모수 추정', value: 'MLE (최대우도추정)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'b1', x: 22, y: 44, w: 172, h: 175, tone: 'blue', title: '1. 모형 식별', sub: 'd · p · q 후보 선정', badge: 'ADF + ACF/PACF', badgeTone: 'blue', lines: ['• ADF/KPSS → d 확정', '• 차분 후 ACF/PACF', '• 후보 (p,q) 범위 설정'] },
                { id: 'b2', x: 222, y: 44, w: 172, h: 175, tone: 'violet', title: '2. 모수 추정', sub: 'MLE + AIC/BIC 비교', badge: '최소 AIC 선택', badgeTone: 'violet', lines: ['• 동일 d 내 그리드 탐색', '• 각 계수 p < 0.05 확인', '• 간결한 최적 차수 확정'] },
                { id: 'b3', x: 422, y: 44, w: 175, h: 175, tone: 'amber', pulse: true, title: '3. 잔차 진단', sub: '백색잡음 여부 검정', badge: 'Ljung-Box p>0.05', badgeTone: 'amber', lines: ['• Ljung-Box: 자기상관 X?', '• 잔차 ACF 밴드 내부?', '• Q-Q Plot 정규성 확인'] },
                { id: 'b4', x: 625, y: 44, w: 168, h: 175, tone: 'green', title: '4. 미래 예측', sub: 'Out-of-sample 평가', badge: 'RMSE · MAPE', badgeTone: 'green', lines: ['• test 구간 예측 생성', '• 95% 신뢰구간 시각화', '• 로그 변환 시 exp() 복원'] },
                { id: 'fb', x: 95, y: 278, w: 630, h: 108, tone: 'sand', title: '진단 실패(Ljung-Box p < 0.05) 시: 잔차에 아직 못 뽑은 패턴이 남아 있음 → 1단계로 회귀!', sub: '해결: p, q 차수 상향 조정 · 계절성(s) 누락 시 SARIMA로 전환 · 변동성 군집(금융) 시 GARCH 결합', lines: ['• 로그 변환을 했었다면 최종 예측값과 신뢰구간을 np.exp()로 역변환한 뒤 RMSE/MAPE를 계산해야 합니다!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 132 L 222 132', style: 'normal' },
                { id: 'w2', d: 'M 394 132 L 422 132', style: 'normal' },
                { id: 'w3', d: 'M 597 132 L 625 132', style: 'ok', label: '통과', labelX: 611, labelY: 116 },
                { id: 'w4', d: 'M 510 219 L 510 252 L 108 252 L 108 219', style: 'warn', label: '잔차 자기상관 발견 시 재식별', labelX: 309, labelY: 268 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.36 }
              ]
            }
          },
          {
            short: 'Ljung-Box 잔차 검정 & 예측 성능 평가',
            badge: '진단 & 평가',
            badgeTone: 'green',
            title: 'Ljung-Box 검정의 p-value가 0.05보다 커야(H0 기각 실패) 잔차가 백색잡음이라는 합격 도장입니다',
            body: '<p>ARIMA 모델을 적합하고 끝내면 ADP 실기에서 절반만 맞춘 셈입니다. 반드시 <b>잔차 진단(<span class="term">Ljung-Box 검정</span>)</b>으로 잔차 속에 남은 자기상관이 없는지 확인해야 합니다. Ljung-Box 검정의 귀무가설은 <b>H₀: 시차 1~h까지 잔차의 자기상관이 모두 0이다(백색잡음이다)</b>입니다. 따라서 <b><code>p-value > 0.05</code>(H₀ 기각 실패)</b>여야 "모형이 패턴을 잘 뽑아냈고 잔차는 순수 잡음이다"라고 합격 판정합니다.</p><p>예측 성능 평가에서는 시계열 순서를 절대 섞지 말고(<b><code>shuffle=False</code></b>) 마지막 구간을 테스트셋으로 떼어내 <b>RMSE · MAE · MAPE(평균절대백분율오차, <code>y=0</code>이면 폭증 주의 → sMAPE/MASE 대안)</b>로 평가하며, <code>res.plot_diagnostics()</code> 4분할 플롯을 리포트에 첨부하면 완벽합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '귀무가설 방향 총정리: ADF vs Ljung-Box',
              text: '① ADF(정상성 검정): H0 = 비정상 → p < 0.05여야 통과! / ② Ljung-Box(잔차 진단): H0 = 백색잡음(자기상관 없음) → p > 0.05여야 통과! 두 검정의 합격 방향이 반대이니 실기 해석 문장을 절대 헷갈리지 마세요.'
            },
            glossary: [
              {
                term: '융-박스 검정(Ljung-Box Test)',
                easy: '모형 적합 후 남은 잔차들에 아직 뽑아내지 못한 시간 패턴(자기상관)이 남아 있는지 시차 1~h를 한꺼번에 검사하는 포트만토(Portmanteau) 검정입니다.',
                analogy: '체에 쌀(신호)을 걸러낸 뒤 남은 물(잔차) 속에 쌀알이 더 남아 있는지 확인하는 최종 품질 검사입니다. p>0.05면 쌀알 0개(합격)!',
                examTip: 'Python: <code>from statsmodels.stats.diagnostic import acorr_ljungbox; acorr_ljungbox(res.resid, lags=[10], return_df=True)</code>.'
              },
              {
                term: 'plot_diagnostics() 4분할 그래프',
                easy: 'statsmodels ARIMA 결과 객체가 한 줄로 그려주는 ① 표준화 잔차 시계열, ② 잔차 히스토그램+정규밀도, ③ Q-Q Plot, ④ 잔차 ACF(Correlogram) 4종 종합 진단표입니다.',
                analogy: '자동차 계기판의 엔진·오일·배터리·타이어 4대 경고등을 한눈에 보여주는 종합 진단 패널입니다.',
                examTip: 'ADP 실기 시계열 문제에서 <code>res.plot_diagnostics(figsize=(10, 8))</code> 한 줄만 추가해도 채점자에게 압도적인 전문성을 어필할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Ljung-Box 검정(H0=백색잡음 · p>0.05 통과)과 ADF(p<0.05 통과) 방향 대조' },
              { type: 'add', text: 'plot_diagnostics() 4분할 진단 및 시계열 평가 지표(RMSE·MAE·MAPE) 정리' }
            ],
            paper: '<b>원전:</b> Greta M. Ljung & George E. P. Box (1978), <i>On a Measure of Lack of Fit in Time Series Models</i> (Biometrika)',
            hud: [
              { label: 'Ljung-Box 통과', value: 'p-value > 0.05 (백색잡음)', level: 'good' },
              { label: '분할 원칙', value: '시간 순서 유지 (shuffle=False)', level: 'warn' },
              { label: 'MAPE 주의', value: '실제값 y=0 포함 시 발산', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'd1', x: 24, y: 40, w: 180, h: 175, tone: 'blue', title: '1. 표준화 잔차 플롯', sub: '평균 0 · 일정 폭', lines: ['• 추세·주기 없이 무작위', '• 특정 구간 진폭 폭증 X', '• 이상치 스파이크 점검'] },
                { id: 'd2', x: 218, y: 40, w: 180, h: 175, tone: 'violet', title: '2. 히스토그램 & Q-Q', sub: '잔차 정규성 진단', lines: ['• N(0,1) 밀도와 일치', '• Q-Q 직선 위 정렬', '• Jarque-Bera 참고'] },
                { id: 'd3', x: 412, y: 40, w: 185, h: 175, tone: 'green', pulse: true, title: '3. 잔차 ACF & Ljung-Box', sub: '자기상관 0 검정', badge: 'p > 0.05 합격!', badgeTone: 'green', lines: ['• 모든 lag 막대가 밴드 안', '• acorr_ljungbox() > 0.05', '• 백색잡음 확인 완료'] },
                { id: 'd4', x: 611, y: 40, w: 182, h: 175, tone: 'amber', title: '4. 테스트 구간 예측', sub: 'get_forecast(steps=h)', badge: 'RMSE · MAPE', badgeTone: 'amber', lines: ['• 미래 예측 + 95% CI', '• 롤링 예측(Walk-Forward)', '• 역변환(exp) 후 오차 산출'] },
                { id: 'sum', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '시계열 실기 감점 방지 3대 수칙 (statsmodels)', sub: '① train/test 무작위 셔플 절대 금지  |  ② ADF(p<0.05 정상) vs Ljung-Box(p>0.05 백색잡음) 반대 방향 정확 서술', lines: ['• ③ 예측 시계열이 멀어질수록 ARIMA 95% 신뢰구간이 나팔처럼 넓어지는 이유(예측 오차 분산 누적)까지 코멘트하면 완벽!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 204 128 L 218 128', style: 'normal' },
                { id: 'w2', d: 'M 398 128 L 412 128', style: 'ok' },
                { id: 'w3', d: 'M 597 128 L 611 128', style: 'ok' },
                { id: 'w4', d: 'M 504 215 L 480 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-5-4-sarima-decomposition',
        unit: '5-4',
        title: '계절성 SARIMA · 지수평활법(Holt-Winters) · 시계열 분해법',
        subtitle: '월별(s=12)·분기별(s=4)·주별(s=7) 계절 주기를 포착하는 SARIMA와 가법/승법 분해·삼중지수평활',
        tags: [
          { text: 'SARIMA', tone: 'violet' },
          { text: '지수평활·분해', tone: 'blue' }
        ],
        goals: [
          '시계열 4대 구성요소(추세 T · 계절성 S · 순환 C · 불규칙 I)와 가법(Additive) vs 승법(Multiplicative) 분해 선택 기준 이해',
          '단순(SES) → 이중(Holt 선형추세) → 삼중 지수평활(Holt-Winters 계절성 포함) 진화 구조 파악',
          'SARIMA(p, d, q)(P, D, Q)s 의 계절 차수 판독(lag s, 2s, 3s 스파이크)과 외생변수 결합 SARIMAX 실기 코드 마스터'
        ],
        legend: [
          { kind: 'data', label: '추세·계절 성분 분해' },
          { kind: 'signal', label: '계절 시차(s, 2s) 포착' },
          { kind: 'ok', label: 'SARIMA/ETS 예측' }
        ],
        steps: [
          {
            short: '시계열 분해(가법 vs 승법) & 지수평활법 3단계',
            badge: '분해 & 평활',
            badgeTone: 'blue',
            title: '계절 진폭이 일정하면 가법(T+S+I), 수준이 커질수록 계절 폭도 비례해 커지면 승법(T×S×I)입니다',
            body: '<p>시계열 데이터는 4가지 성분 — <b>추세(Trend, 장기 방향) · 계절성(Seasonality, 고정 주기 s) · 순환(Cycle, 비고정 경기 파동) · 불규칙(Irregular, 잡음)</b> — 으로 분해됩니다. 추세가 올라가도 여름-겨울 매출 격차가 항상 +100만 원으로 일정하면 <b>가법 모형(<code>Y = T + S + I</code>)</b>, 매출이 2배가 될 때 여름-겨울 격차도 2배로 커지면 <b>승법 모형(<code>Y = T × S × I</code>, 로그 취하면 가법 변환!)</b>을 선택합니다.</p><p>최근 데이터일수록 지수적으로 높은 가중치(<code>α, β, γ</code>)를 주는 <b>지수평활법</b>은 3단계로 발전합니다: ① <b>단순지수평활(SES)</b>: 추세·계절 없음(수준 <code>α</code>만), ② <b>홀트 선형추세(Holt)</b>: 추세 추가(<code>α, β</code>), ③ <b>홀트-윈터스(Holt-Winters 삼중지수평활)</b>: 추세 + 계절성 모두 반영(<code>α, β, γ</code>, 가법/승법 선택 가능).</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '계절성(Seasonality) vs 순환(Cycle) 필기 1초 구분',
              text: '계절성은 주기가 정확히 고정되고 예측 가능(예: 12개월, 4분기, 7일)하지만, 순환은 경기 침체·호황처럼 주기가 불규칙(보통 2년 이상)하고 길이가 매번 다릅니다.'
            },
            glossary: [
              {
                term: '가법 분해(Additive) vs 승법 분해(Multiplicative)',
                easy: '가법 분해는 추세와 계절을 더해서(T+S+I) 계절 변동 폭이 일정할 때 쓰고, 승법 분해는 곱해서(T×S×I) 데이터 수준이 커질수록 계절 진폭도 함께 커질 때 씁니다.',
                analogy: '매년 여름 에어컨 판매량이 항상 "+500대" 늘면 가법, 전체 매출의 "+30%"씩 늘어나 매출 규모에 비례해 출렁이면 승법입니다.',
                examTip: 'Python: <code>from statsmodels.tsa.seasonal import seasonal_decompose, STL</code>. 이상치에 강건하고 시간에 따라 변하는 계절성까지 잡으려면 <code>STL</code>(LOESS 분해)이 최신 표준입니다.'
              },
              {
                term: '홀트-윈터스(Holt-Winters) 삼중지수평활',
                easy: '수준(α) + 추세(β) + 계절성(γ) 3개 평활 계수를 동시에 업데이트해 추세와 계절성이 공존하는 시계열을 빠르고 직관적으로 예측하는 모형입니다.',
                analogy: '기본 체력(수준) + 매달 성장 속도(추세) + 계절별 컨디션 기복(계절성)을 모두 최신 기록에 가중치를 두어 업데이트하는 코치입니다.',
                examTip: 'Python: <code>from statsmodels.tsa.holtwinters import ExponentialSmoothing</code> (<code>trend="add"</code>, <code>seasonal="mul"</code>, <code>seasonal_periods=12</code>).'
              }
            ],
            changes: [
              { type: 'add', text: '시계열 4성분(T·S·C·I) 및 가법(T+S+I) vs 승법(T×S×I) 선택 기준 정리' },
              { type: 'add', text: '지수평활 3단계(SES → Holt → Holt-Winters) 및 statsmodels STL 분해 소개' }
            ],
            paper: '<b>핵심 교과서:</b> Hyndman & Athanasopoulos (2021), <i>FPP3</i> Ch. 3 (Decomposition) & Ch. 8 (Exponential Smoothing)',
            hud: [
              { label: '가법 vs 승법', value: '일정 진폭(+) vs 비례 진폭(×)', level: 'good' },
              { label: '삼중 지수평활', value: 'Holt-Winters (수준·추세·계절)', level: 'good' },
              { label: '강건 분해', value: 'STL (이상치 강건 LOESS)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'dec', x: 24, y: 40, w: 235, h: 180, tone: 'blue', title: '시계열 분해 (Decompose)', sub: 'Y = T, S, C, I 성분 분리', badge: 'EDA 필수 시각화', badgeTone: 'blue', lines: ['• 가법(Additive): Y = T + S + I', '  (계절 진폭 크기 일정)', '• 승법(Multiplicative): Y = T×S×I', '  (수준↑ → 계절 폭↑, log→가법)'] },
                { id: 'ses', x: 292, y: 40, w: 235, h: 180, tone: 'violet', title: '지수평활 3단계 진화', sub: '최근 관측치에 지수 가중치', badge: 'α · β · γ', badgeTone: 'violet', lines: ['• 1단계 SES: 수준(α)만', '• 2단계 Holt: + 추세(β)', '• 3단계 Holt-Winters:', '  + 계절성(γ, add/mul)'] },
                { id: 'stl', x: 560, y: 40, w: 232, h: 180, tone: 'green', pulse: true, title: '실무·실기 추천: STL', sub: 'LOESS 기반 계절-추세 분해', badge: '이상치 강건', badgeTone: 'green', lines: ['• 계절 패턴의 점진 변화 허용', '• 극단 이상치 영향 최소화', '• statsmodels.tsa.seasonal.STL'] },
                { id: 'diff', x: 55, y: 268, w: 710, h: 118, tone: 'sand', title: '필기 단골 비교: 계절성(Seasonality) vs 순환(Cycle)', sub: '계절성 = 고정된 짧은 주기(일/주/월/분기, 1년 이내 반복)   |   순환 = 비고정 장기 파동(경기 사이클, 2년 이상 불규칙)', lines: ['• 지수평활 가중치 α ∈ (0, 1): α가 1에 가까울수록 "가장 최근 값"에 민감 반응, 0에 가까울수록 과거 평균처럼 매끄럽게 평활!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'normal' },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok' },
                { id: 'w3', d: 'M 410 220 L 410 268', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'SARIMA(p,d,q)(P,D,Q)s & SARIMAX 외생변수',
            badge: '계절 ARIMA',
            badgeTone: 'violet',
            title: 'ACF의 시차 s, 2s, 3s(예: 12, 24, 36개월)마다 높은 봉우리가 솟으면 SARIMA가 정답입니다',
            body: '<p>일반 ARIMA는 인접 시점(lag 1, 2) 관계만 잡으므로, 12개월마다 반복되는 항공 여객수나 7일마다 반복되는 주말 매출을 제대로 예측하지 못합니다. 이를 확장한 <span class="term">SARIMA(p, d, q)(P, D, Q)s</span>는 <b>비계절 부분 <code>(p, d, q)</code></b>(lag 1, 2, 3…)에 <b>계절 부분 <code>(P, D, Q)s</code></b>(주기 <code>s</code>의 배수인 lag <code>s, 2s, 3s…</code>)를 곱셈 결합한 모형입니다.</p><p>예컨대 월별 데이터(<code>s=12</code>)에서 1차 계절차분(<code>D=1: Yₜ - Yₜ₋₁₂</code>) 후 ACF의 lag 12에서만 뚝 끊기고(Cut-off) PACF가 lag 12, 24, 36에서 서서히 줄어든다면 계절 MA(1) → <code>(P,D,Q)s = (0,1,1)12</code>입니다. 여기에 기온·프로모션·환율 같은 <b>외생 설명변수 <code>X</code></b>까지 투입하면 <b><code>SARIMAX</code></b>가 되어 정형 피처와 시계열 자기상관을 동시에 결합할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'ADP 실기 SARIMAX 한 줄 표준 코드',
              text: 'from statsmodels.tsa.statespace.sarimax import SARIMAX; res = SARIMAX(y_train, exog=X_train, order=(1,1,1), seasonal_order=(0,1,1,12)).fit(). exog를 생략하면 그대로 순수 SARIMA가 됩니다!'
            },
            glossary: [
              {
                term: 'SARIMA(p,d,q)(P,D,Q)s',
                easy: '일반 ARIMA(p,d,q)에 계절 주기 s(월=12, 분기=4, 주=7) 간격으로 반복되는 계절 자기회귀(P)·계절 차분(D)·계절 이동평균(Q)을 추가한 확장 모형입니다.',
                analogy: '어제 기온(비계절 p,q)뿐 아니라 정확히 1년 전 오늘 기온(계절 P,Q, s=12)까지 함께 참고해 내일 기온을 예측하는 이중 달력 예측기입니다.',
                examTip: '계절 차분 D는 거의 0 또는 1만 사용합니다(D=2 이상은 극히 드물며, d + D ≤ 2 유지가 Hyndman FPP3 권장 원칙입니다).'
              },
              {
                term: 'SARIMAX (외생변수 결합)',
                easy: 'SARIMA 모형에 외부 설명변수 X(할인 행사 여부, 금리, 기온 등)를 회귀항으로 함께 넣어 예측력을 높이는 상태공간 모형입니다.',
                analogy: '작년 여름 아이스크림 판매 패턴(SARIMA)에 "내일 폭염 경보 예보(외생변수 X)"를 추가 입력해 판매량을 정밀 보정하는 방식입니다.',
                examTip: '미래 h스텝을 예측(get_forecast(steps=h, exog=X_test))할 때는 미래 시점의 외생변수 X_test 값이 반드시 사전에 주어져야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'SARIMA(p,d,q)(P,D,Q)s 비계절(lag 1,2) vs 계절(lag s, 2s) 차수 판독 체계 완성' },
              { type: 'add', text: 'SARIMAX 외생변수(exog) 결합 및 statsmodels 구현 패턴 정리' }
            ],
            paper: '<b>핵심 교과서:</b> Hyndman & Athanasopoulos (2021), <i>FPP3</i> Ch. 9.9 (Seasonal ARIMA); Statsmodels <code>SARIMAX</code> 문서',
            hud: [
              { label: '계절 주기 s', value: '월=12 · 분기=4 · 주=7', level: 'neutral' },
              { label: '차분 권장', value: 'd + D <= 2 (과차분 방지)', level: 'warn' },
              { label: '만능 클래스', value: 'SARIMAX(order, seasonal_order)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'non', x: 24, y: 40, w: 235, h: 180, tone: 'blue', title: '비계절 파트 (p, d, q)', sub: '단기 시차: lag 1, 2, 3…', badge: '인접 시점 패턴', badgeTone: 'blue', lines: ['• d: 일반 차분 (Yₜ - Yₜ₋₁)', '• p: PACF lag 1,2… 절단', '• q: ACF lag 1,2… 절단', '• 직전 시점 관성·충격 반영'] },
                { id: 'sea', x: 292, y: 40, w: 235, h: 180, tone: 'violet', pulse: true, title: '계절 파트 (P, D, Q)s', sub: '계절 시차: lag s, 2s, 3s…', badge: '주기 s (12/4/7)', badgeTone: 'violet', lines: ['• D: 계절 차분 (Yₜ - Yₜ₋ₛ)', '• P: PACF lag s, 2s 절단', '• Q: ACF lag s, 2s 절단', '• 예: Airline 모델 (0,1,1)(0,1,1)12'] },
                { id: 'exg', x: 560, y: 40, w: 232, h: 180, tone: 'green', title: '+ 외생변수 X (SARIMAX)', sub: '회귀 피처 + 시계열 오차', badge: '실무 확장', badgeTone: 'green', lines: ['• 프로모션·휴일·날씨·금리', '• exog=X_train 인자 전달', '• 예측 시 X_test 필수 입력', '• ARIMAX / SARIMAX 통합'] },
                { id: 'code', x: 55, y: 268, w: 710, h: 118, tone: 'neutral', title: '실기 최강 팁: SARIMA vs Holt-Winters vs Prophet 비교 전략', sub: 'ADP 실기 시계열 문제에서 SARIMA(통계 정석)를 주 모델로 적합하고, Holt-Winters(또는 머신러닝 시차 피처)와 Test RMSE를 비교하면 최고점!', lines: ['• 코드: SARIMAX(y, order=(p,d,q), seasonal_order=(P,D,Q,s), enforce_stationarity=False, enforce_invertibility=False).fit()'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'ok', label: '× 결합', labelX: 275, labelY: 114 },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok', label: '+ X', labelX: 543, labelY: 114 },
                { id: 'w3', d: 'M 410 220 L 410 268', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
