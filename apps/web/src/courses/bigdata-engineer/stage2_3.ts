import type { CourseModule } from '@diagram-hub/shared';

export const bigdataStage2_3: CourseModule[] = [
  {
    id: 'bda-m2',
    code: 'Stage 2',
    title: '[2과목] 빅데이터 탐색 & 전처리',
    color: '#0891b2',
    lessons: [
      {
        id: 'bda-2-1-missing-outliers',
        unit: '2-1',
        title: '데이터 정제: 결측치(MCAR·MAR·MNAR) & 이상치(IQR·ESD) 탐지',
        subtitle: '빈칸이 왜 비었는지 파악해 올바르게 채우고, 사분위수(IQR)와 표준편차로 극단값을 정확히 솎아내는 법',
        tags: [
          { text: '2과목 핵심', tone: 'blue' },
          { text: '실기 연계', tone: 'mint' }
        ],
        goals: [
          '결측치 발생 메커니즘 3종(MCAR · MAR · MNAR)과 대치 기법(단순·평균·중앙값·KNN·다중대치) 구분',
          'IQR(Q3 - Q1) 기반 1.5×IQR 이상치 경계식과 ESD(평균 ± 3σ) 방식 비교',
          '이상치를 무조건 삭제하면 안 되는 비즈니스 상황(사기 탐지·VIP 고객) 이해'
        ],
        legend: [
          { kind: 'warn', label: '결측·이상치 감지' },
          { kind: 'meta', label: '통계적 대치/판정' },
          { kind: 'ok', label: '정제 완료 데이터' }
        ],
        steps: [
          {
            short: '결측치 유형(MCAR/MAR/MNAR) & 대치',
            badge: '결측치 처리',
            badgeTone: 'amber',
            title: '결측치를 무작정 삭제하면 표본 편향이 생깁니다: 원인별 대치 전략',
            body: '<p>결측치(Missing Value, <code>NaN</code>)는 빈 이유에 따라 3가지로 나뉩니다. <span class="term">MCAR(완전 무작위 결측)</span>은 센서 일시 오류처럼 다른 변수와 전혀 무관하게 우연히 빈 경우로, 단순 삭제해도 편향이 적습니다. <span class="term">MAR(무작위 결측)</span>은 여성 응답자가 몸무게를 덜 적는 것처럼 <b>관측된 다른 변수</b>와 관련되어 빈 경우입니다.</p><p>가장 까다로운 <span class="term">MNAR(비무작위 결측)</span>은 소득이 매우 높거나 낮은 사람이 소득 칸을 비우는 것처럼 <b>결측된 값 자체의 크기</b>와 관련이 있어 단순 평균 대치 시 심각한 왜곡이 발생합니다. 실무·시험에서는 결측 비율이 작으면 삭제, 수치형에 이상치가 많으면 <b>중앙값(Median)</b>, 범주형은 <b>최빈값(Mode)</b>, 고급 기법은 <b>KNN·회귀·다중대치(MICE)</b>를 씁니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '평균 대치 vs 중앙값 대치 선택 기준',
              text: '데이터에 극단적인 이상치(왜도)가 있으면 평균이 끌려가므로 반드시 "중앙값(Median)"으로 채워야 합니다. 결측치가 20% 이상이면 변수 제거 또는 다중대치를 검토합니다.'
            },
            glossary: [
              {
                term: 'MCAR / MAR / MNAR',
                easy: '결측이 완전 우연(MCAR)인지, 다른 컬럼 때문인지(MAR), 아니면 빈 값 자체의 비밀 때문인지(MNAR)를 나누는 3유형입니다.',
                analogy: '설문지가 찢어져 안 보이면 MCAR, 젊은 층만 집 전화번호를 비웠으면 MAR, 고소득자가 연봉을 숨겼으면 MNAR입니다.',
                examTip: 'Rubin의 결측 3유형은 필기 2과목과 ADP 단골입니다. "다른 변수와 관련 = MAR, 자기 자신의 값과 관련 = MNAR"로 구분하세요.'
              },
              {
                term: '단순 대치 vs 다중 대치(Multiple Imputation)',
                easy: '단순 대치는 평균·중앙값 등 값 하나로 채우는 것이고, 다중 대치는 대치→분석→통합 3단계로 불확실성까지 반영해 여러 번 추정합니다.',
                analogy: '빈칸을 한 사람이 추측해 채우면 단순 대치, 전문가 5명이 각자 추정한 뒤 결과를 종합 평균내면 다중 대치입니다.',
                examTip: '평균 단순 대치는 데이터의 "분산(표준편차)을 실제보다 과소추정"하는 단점이 시험에 자주 나옵니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'MCAR(완전무작위) · MAR(타 변수 의존) · MNAR(결측값 자체 의존) 구분' },
              { type: 'add', text: '대치법: 삭제(Listwise/Pairwise) · 평균/중앙값/최빈값 · KNN · 다중대치(MICE)' }
            ],
            paper: '<b>원전 문헌:</b> Little & Rubin (2019), <i>Statistical Analysis with Missing Data</i> (3rd ed.)',
            hud: [
              { label: '이상치 많을 때', value: '중앙값(Median) 대치', level: 'good' },
              { label: '평균 대치 함정', value: '분산 과소추정 주의', level: 'warn' },
              { label: '최난이도 결측', value: 'MNAR (비무작위)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'ms1', x: 24, y: 40, w: 230, h: 155, tone: 'blue', title: 'MCAR (완전 무작위)', sub: '순수 우연(전산 오류)', badge: 'LOW BIAS', badgeTone: 'blue', lines: ['• 다른 변수·자신과 무관', '• 완전제거법(삭제) 가능'] },
                { id: 'ms2', x: 24, y: 225, w: 230, h: 155, tone: 'amber', title: 'MAR / MNAR', sub: '패턴이 존재하는 결측', badge: 'BIAS RISK', badgeTone: 'amber', lines: ['• MAR: 타 관측변수 의존', '• MNAR: 누락값 자체 의존'] },
                { id: 'imp', x: 300, y: 80, w: 225, h: 255, tone: 'violet', pulse: true, title: '결측치 처리 전략 선택', sub: '결측률과 분포에 따라 분기', badge: 'IMPUTE', badgeTone: 'violet', lines: ['• 결측 < 5%: 행 삭제 고려', '• 수치형(정규): 평균 대치', '• 수치형(왜도): 중앙값 대치', '• 범주형: 최빈값 대치', '• 정밀 보정: KNN · MICE'] },
                { id: 'out', x: 575, y: 95, w: 220, h: 225, tone: 'green', title: '정제된 학습 데이터', sub: '분산 왜곡 최소화 완료', badge: 'CLEAN', badgeTone: 'green', lines: ['• 모델 에러(NaN) 방지', '• Train 기준 통계값으로', '  Test 결측치도 동일 대치', '  (Data Leakage 차단!)'] }
              ],
              wires: [
                { id: 'mw1', d: 'M 254 117 L 300 170', style: 'normal' },
                { id: 'mw2', d: 'M 254 302 L 300 245', style: 'warn' },
                { id: 'mw3', d: 'M 525 207 L 575 207', style: 'ok', label: '대치 완료', labelX: 550, labelY: 192 }
              ],
              packets: [
                { wire: 'mw1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'mw2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'mw3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '이상치 탐지 (IQR vs ESD)',
            badge: '실기 1유형 직결',
            badgeTone: 'green',
            title: '박스플롯의 1.5 × IQR 공식은 필기와 실기 1유형 모두의 1순위 필수 공식입니다',
            body: '<p><span class="term">이상치(Outlier)</span>는 정상 관측 범위에서 크게 벗어난 극단값입니다. 가장 자주 쓰는 비모수 탐지법이 사분위수 기반 <span class="term">IQR(Interquartile Range)</span> 방식입니다. <code>IQR = Q3(75%) - Q1(25%)</code>일 때, <b>하한선 <code>Q1 - 1.5 * IQR</code> 미만</b>이거나 <b>상한선 <code>Q3 + 1.5 * IQR</code> 초과</b>인 데이터를 이상치로 판정합니다.</p><p>데이터가 정규분포를 따른다면 평균(μ)에서 표준편차(σ)의 <b>3배를 벗어나는 값(|Z| &gt; 3)</b>을 이상치로 잡는 <span class="term">ESD(Extreme Studentized Deviation)</span> 기법을 씁니다. 단, 이상치는 입력 오류일 수도 있지만 카드 부정거래(FDS)나 초우량 VIP처럼 <b>가장 가치 있는 핵심 신호</b>일 수도 있으므로 도메인 확인 후 제거·대체(윈저라이징)·유지를 결정해야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실기 1유형 IQR 암기 공식',
              text: 'Q1 = df["x"].quantile(0.25), Q3 = df["x"].quantile(0.75), IQR = Q3 - Q1 → 이상치 조건: (df["x"] < Q1 - 1.5*IQR) | (df["x"] > Q3 + 1.5*IQR)!'
            },
            glossary: [
              {
                term: 'IQR(사분위수 범위, Interquartile Range)',
                easy: '데이터를 크기순으로 세웠을 때 상위 25%(Q3) 지점과 하위 25%(Q1) 지점 사이의 거리(중간 50%의 폭)입니다.',
                analogy: '반 학생을 키 순서대로 세워 가장 큰 25%와 가장 작은 25%를 뺀 "보통 키 학생들"의 키 범위입니다.',
                examTip: '평균·표준편차보다 극단값의 영향을 덜 받아(강건함, Robust) 박스플롯 이상치 기준으로 표준 채택됩니다.'
              },
              {
                term: 'ESD(Extreme Studentized Deviation)',
                easy: '데이터가 정규분포를 따를 때 평균으로부터 표준편차 3배(±3σ, 전체의 99.7% 밖)를 넘는 값을 이상치로 판정하는 방법입니다.',
                analogy: '평균 70점, 표준편차 5점인 시험에서 55점 미만이나 85점 초과를 극단값으로 표시하는 규칙입니다.',
                examTip: '정규분포에서 ±1σ ≈ 68%, ±2σ ≈ 95%, ±3σ ≈ 99.7%의 경험 법칙(68-95-99.7)도 꼭 기억하세요.'
              },
              {
                term: '윈저라이징(Winsorizing)',
                easy: '이상치를 삭제하지 않고 상한선/하한선(예: 상위 99% 또는 Q3 + 1.5*IQR) 값으로 눌러 맞춰 주는 기법입니다.',
                analogy: '마이크 소리가 너무 크면 녹음을 끊는 대신 최대 볼륨 제한기(리미터)로 깎아내는 것과 같습니다.',
                examTip: '표본 수를 줄이지 않으면서 극단값의 회귀선 왜곡을 막을 때 자주 쓰입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'IQR 방식: [Q1 - 1.5×IQR, Q3 + 1.5×IQR] 밖 → 분포 가정 없는 강건 탐지' },
              { type: 'add', text: 'ESD 방식: 평균 ± 3σ (|Z| > 3) 밖 → 정규분포 가정 시 활용' },
              { type: 'mod', text: '처리 선택: 오류면 제거/윈저라이징, 사기탐지/VIP면 별도 플래그 보존' }
            ],
            paper: '<b>원전 문헌:</b> John W. Tukey (1977), <i>Exploratory Data Analysis</i> (Boxplot & 1.5×IQR 정의)',
            hud: [
              { label: 'IQR 공식', value: 'Q1-1.5·IQR ~ Q3+1.5·IQR', level: 'good' },
              { label: 'ESD 기준', value: '평균 ± 3σ (99.7% 밖)', level: 'neutral' },
              { label: '주의사항', value: '사기탐지 등 핵심 신호 보존', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'iqr', x: 24, y: 40, w: 360, h: 175, tone: 'green', pulse: true, title: 'IQR (박스플롯 · 비모수 방식)', sub: 'IQR = Q3(75%) - Q1(25%)', badge: 'ROBUST', badgeTone: 'green', lines: ['• 하한(Lower): Q1 - 1.5 × IQR', '• 상한(Upper): Q3 + 1.5 × IQR', '• 극단값에 강건(정규분포 가정 불필요)', '• 실기 1유형 최다 출제 공식!'] },
                { id: 'esd', x: 430, y: 40, w: 360, h: 175, tone: 'blue', title: 'ESD (Z-Score · 정규분포 방식)', sub: '평균(μ) ± 3 × 표준편차(σ)', badge: '±3 SIGMA', badgeTone: 'blue', lines: ['• Z = (X - μ) / σ 계산 후 |Z| > 3 판정', '• 정규분포의 99.7% 바깥(양끝 0.3%)', '• 데이터 자체가 심하게 치우치면 부정확', '• 소표본보다 대표본 정규 데이터에 적합'] },
                { id: 'act', x: 75, y: 255, w: 670, h: 135, tone: 'amber', title: '이상치 발견 후 3가지 실무 대응 분기', sub: '무조건 삭제(Drop)는 금물 — 발생 원인을 먼저 판별', badge: 'DECISION', badgeTone: 'amber', lines: ['1. 입력/센서 명백한 오류 (예: 나이 -5세, 999세) → 삭제 또는 결측 변환 후 중앙값 대치', '2. 실제 극단값이나 모델 왜곡 우려 → 상/하한선 클리핑(윈저라이징) 또는 로그 변환', '3. 사기 거래(FDS)·고장 예지·VIP 고객 → 삭제 금지! 별도 타깃/파생변수로 핵심 활용'] }
              ],
              wires: [
                { id: 'ow1', d: 'M 204 215 L 300 255', style: 'ok' },
                { id: 'ow2', d: 'M 610 215 L 520 255', style: 'normal' }
              ],
              packets: [
                { wire: 'ow1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'ow2', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-2-2-scaling-encoding',
        unit: '2-2',
        title: '변수 변환: 표준화·정규화·로그변환 & 원-핫/레이블 인코딩',
        subtitle: '단위가 다른 수치 변수의 체급을 맞추고, 글자(범주형)를 머신러닝이 읽을 수 있는 숫자로 바꾸는 공식',
        tags: [
          { text: '스케일링', tone: 'blue' },
          { text: '인코딩', tone: 'mint' }
        ],
        goals: [
          'Z-Score 표준화(평균 0, 표준편차 1)와 Min-Max 정규화([0, 1] 구간) 수식 및 이상치 민감도 비교',
          '왜도(비대칭)를 완화하는 로그 변환(log1p)과 박스-콕스(Box-Cox) 변환 이해',
          '원-핫 인코딩(명목형·더미 함정) vs 레이블 인코딩(트리·서열형)의 올바른 적용 기준 파악'
        ],
        legend: [
          { kind: 'data', label: '원본 변수 입력' },
          { kind: 'meta', label: '수치·범주 변환' },
          { kind: 'ok', label: '모델 입력 완료' }
        ],
        steps: [
          {
            short: '표준화(Z) vs 정규화(Min-Max)',
            badge: '스케일링 핵심',
            badgeTone: 'blue',
            title: '연봉(5천만)과 나이(30)를 그대로 넣으면 거리 기반 모델은 연봉만 봅니다',
            body: '<p>KNN·SVM·K-Means·신경망처럼 <b>거리나 기울기</b>를 계산하는 모델은 변수 단위 크기에 극도로 민감합니다. 이를 맞추는 두 가지 대표 기법이 <span class="term">표준화(Standardization · Z-Score)</span>와 <span class="term">정규화(Normalization · Min-Max)</span>입니다.</p><p><b>Z-Score 표준화</b>는 <code>(X - μ) / σ</code>로 평균 0, 표준편차 1로 변환하며 상하한이 없어 이상치에 비교적 덜 찌그러집니다. <b>Min-Max 정규화</b>는 <code>(X - min) / (max - min)</code>으로 모든 값을 정확히 <b>0~1 사이</b>에 가두지만, 극단적인 최댓값이 하나만 끼어도 나머지 정상 값이 0 근처로 뭉개집니다. 이상치가 심하면 중앙값과 IQR을 쓰는 <code>RobustScaler</code>나 오른쪽 꼬리가 긴 분포를 펴는 <b>로그 변환(<code>np.log1p</code>)</b>을 씁니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '트리 모델과 데이터 누수(Leakage) 주의!',
              text: '1) 의사결정나무·랜덤포레스트·XGBoost 같은 트리 모델은 크기 비교만 하므로 스케일링 영향이 거의 없습니다. 2) 스케일러는 반드시 Train에만 fit()하고 Test에는 transform()만 적용해야 합니다!'
            },
            glossary: [
              {
                term: 'Z-Score 표준화(StandardScaler)',
                easy: '각 값에서 평균을 빼고 표준편차로 나눠 평균 0, 분산 1인 표준정규분포 눈금으로 통일하는 변환입니다.',
                analogy: '국어(100점 만점)와 토익(990점 만점) 점수를 "평균보다 몇 표준편차 위인지(표준점수)"로 환산해 공정하게 비교하는 것입니다.',
                examTip: 'PCA(주성분분석), SVM, 로지스틱 회귀, 신경망 전에 가장 널리 쓰이는 기본 스케일러입니다.'
              },
              {
                term: 'Min-Max 정규화(MinMaxScaler)',
                easy: '최솟값을 0, 최댓값을 1로 고정해 모든 데이터를 [0, 1] 구간에 비례 축소하는 변환입니다.',
                analogy: '아무리 긴 자라도 시작을 0%, 끝을 100% 눈금으로 맞춰 비율로 표현하는 방식입니다.',
                examTip: '이상치가 하나라도 있으면 분모(max - min)가 커져 정상 데이터가 한쪽에 몰리는 치명적 단점이 있습니다.'
              },
              {
                term: '로그 변환(Log Transformation)',
                easy: '소득·집값처럼 오른쪽 꼬리가 매우 긴 양수 데이터에 로그(log)를 씌워 정규분포에 가깝게 대칭화하는 기법입니다.',
                analogy: '10원·100원·1,000원·10,000원처럼 10배씩 뛰는 격차를 1·2·3·4처럼 고른 간격으로 펴주는 돋보기입니다.',
                examTip: '0이 포함된 컬럼은 log(0) 오류를 막기 위해 <code>np.log1p(x)</code>(= log(1+x))를 쓰고, 예측 후 <code>np.expm1</code>으로 복원합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'StandardScaler: (x - mean)/std → 평균 0, 표준편차 1 (이상치 비교적 안정)' },
              { type: 'add', text: 'MinMaxScaler: (x - min)/(max - min) → [0, 1] 고정 (이상치에 매우 민감)' },
              { type: 'add', text: 'RobustScaler(중앙값·IQR) & Log/Box-Cox 변환(오른쪽 치우침 완화)' }
            ],
            paper: '<b>참고 문서:</b> Scikit-learn User Guide — <i>Preprocessing Data (StandardScaler · MinMaxScaler · RobustScaler)</i>',
            hud: [
              { label: 'Z-Score', value: '평균 0 · 표준편차 1', level: 'good' },
              { label: 'Min-Max', value: '0 ~ 1 (이상치 취약)', level: 'warn' },
              { label: '트리 모델', value: '스케일링 영향 미미', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'sc_a', x: 24, y: 45, w: 235, h: 295, tone: 'blue', title: 'Z-Score 표준화', sub: 'z = (x - μ) / σ', badge: 'MEAN 0 · STD 1', badgeTone: 'blue', lines: ['• 결과: 평균 0, 분산 1', '• 범위 제한 없음(-∞ ~ +∞)', '• 이상치에 Min-Max보다 강건', '• 추천: PCA, SVM, 회귀,', '  K-Means, 신경망'] },
                { id: 'sc_b', x: 292, y: 45, w: 235, h: 295, tone: 'amber', title: 'Min-Max 정규화', sub: 'x\' = (x - min) / (max - min)', badge: 'RANGE [0, 1]', badgeTone: 'amber', lines: ['• 결과: 정확히 0 ~ 1 구간', '• 약점: 이상치 1개에 전체 쏠림', '• 추천: 이미지 픽셀(0~255),', '  거리 기반(이상치 제거 후)', '• 실기 1유형 계산 단골!'] },
                { id: 'sc_c', x: 560, y: 45, w: 235, h: 295, tone: 'green', pulse: true, title: 'Robust & 로그 변환', sub: '이상치·왜도 심할 때 해결사', badge: 'SKEW FIX', badgeTone: 'green', lines: ['• RobustScaler: (x - Q2)/IQR', '  → 이상치 영향 완전 차단', '• log1p(x): 오른쪽 긴 꼬리', '  (매출·집값) 정규성 회복', '• Box-Cox: 최적 λ 자동 탐색'] }
              ],
              wires: [
                { id: 'sl1', d: 'M 259 192 L 292 192', style: 'normal' },
                { id: 'sl2', d: 'M 527 192 L 560 192', style: 'ok' }
              ],
              packets: [
                { wire: 'sl1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'sl2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '범주형 인코딩 (원-핫 vs 레이블)',
            badge: '문자 → 숫자 변환',
            badgeTone: 'violet',
            title: '서울=0, 부산=1, 제주=2로 바꾸면 선형 모델은 "제주가 부산의 2배"라고 착각합니다',
            body: '<p>Scikit-learn 모델은 문자열 범주(예: 지역, 상품군)를 그대로 넣으면 에러가 나므로 숫자로 바꾸는 <b>인코딩(Encoding)</b>이 필수입니다. <span class="term">레이블 인코딩(Label Encoding)</span>은 각 범주에 0, 1, 2 정수를 매깁니다. 의사결정나무·랜덤포레스트·LightGBM 같은 트리 모델은 분기 기준으로만 쓰므로 괜찮지만, 선형회귀·KNN에서는 <b>없는 크기 순서가 생겨 치명적 오류</b>가 납니다.</p><p>반면 <span class="term">원-핫 인코딩(One-Hot Encoding)</span>은 범주마다 새 컬럼을 만들어 해당 항목만 1, 나머지는 0으로 표시(<code>pd.get_dummies</code>)해 순서 왜곡을 없앱니다. 단, 범주 종류가 수백 개인 고카디널리티 컬럼은 차원이 폭발하므로 주의해야 하며, 회귀분석에서는 <b>다중공선성(더미 변수 함정)</b>을 막기 위해 <code>drop_first=True</code>로 1개 열을 제거합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실기 2유형 인코딩 황금 공식',
              text: 'Train과 Test의 범주 종류가 다를 수 있으므로 <code>pd.concat([X_train, X_test])</code> 후 <code>pd.get_dummies()</code>로 한 번에 원-핫 인코딩한 뒤 다시 나누면 컬럼 불일치 에러가 0%입니다!'
            },
            glossary: [
              {
                term: '원-핫 인코딩(One-Hot Encoding)',
                easy: '범주 개수만큼 0과 1로 이루어진 이진 컬럼(더미 변수)을 만들어 해당하는 한 칸만 1(Hot)로 켜는 방식입니다.',
                analogy: '빨강·파랑·초록을 1·2·3번이 아니라 [빨강 여부, 파랑 여부, 초록 여부] 스위치 3개로 바꾸는 것입니다.',
                examTip: '순서가 없는 명목 척도 + 선형/거리 기반 모델의 표준 인코딩입니다.'
              },
              {
                term: '더미 변수 함정(Dummy Variable Trap)',
                easy: '범주가 k개일 때 더미 변수를 k개 전부 넣으면 마지막 변수가 나머지 k-1개의 합으로 완벽히 예측되어 다중공선성이 생기는 현상입니다.',
                analogy: '성별이 남/여 둘뿐일 때 "남성=0"이면 자동으로 "여성=1"이므로 두 컬럼을 다 넣으면 정보가 중복됩니다.',
                examTip: '선형·로지스틱 회귀에서는 k-1개만 넣는 <code>drop_first=True</code> 옵션을 기억하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '레이블 인코딩: 0, 1, 2 정수 부여 → 트리 계열·서열형 변수에 적합' },
              { type: 'add', text: '원-핫 인코딩: 0/1 이진 열 생성 → 명목형·선형/거리 모델에 필수 (차원의 저주 주의)' }
            ],
            paper: '<b>참고 문서:</b> Pandas <code>get_dummies</code> & Scikit-learn <code>OneHotEncoder</code> / <code>OrdinalEncoder</code>',
            hud: [
              { label: '명목+선형모델', value: '원-핫 인코딩 필수', level: 'good' },
              { label: '트리 모델', value: '레이블·원-핫 모두 OK', level: 'good' },
              { label: '회귀 주의', value: '더미 함정 (k-1개 사용)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'cat', x: 24, y: 95, w: 200, h: 220, tone: 'neutral', title: '범주형 원본 컬럼', sub: '지역: [서울, 부산, 제주]', badge: 'OBJECT', badgeTone: 'amber', lines: ['• 문자열(object) 타입', '• ML 모델 직접 입력 불가', '• 순서 없는 명목 척도'] },
                { id: 'lbl', x: 295, y: 36, w: 495, h: 155, tone: 'amber', title: '1. 레이블 인코딩 (LabelEncoder)', sub: '서울 → 0  |  부산 → 1  |  제주 → 2', badge: '트리·서열용', badgeTone: 'amber', lines: ['• 장점: 컬럼 수 증가 없음 (고카디널리티에 유리)', '• 함정: 선형회귀·KNN은 2(제주) > 1(부산) > 0(서울)로 오해!', '• 적합: RandomForest, XGBoost, LightGBM 또는 서열 척도'] },
                { id: 'ohe', x: 295, y: 225, w: 495, h: 160, tone: 'green', pulse: true, title: '2. 원-핫 인코딩 (pd.get_dummies / OneHotEncoder)', sub: '서울:[1,0,0]  |  부산:[0,1,0]  |  제주:[0,0,1]', badge: '선형·명목용', badgeTone: 'green', lines: ['• 장점: 모든 범주가 동등한 거리 (순서 왜곡 0%)', '• 주의: 회귀분석 시 다중공선성 방지 위해 drop_first=True (k-1개)', '• 한계: 고유값이 너무 많으면 희소 행렬(차원의 저주) 발생'] }
              ],
              wires: [
                { id: 'ec1', d: 'M 224 165 L 295 113', style: 'warn', label: '정수 매핑', labelX: 260, labelY: 122 },
                { id: 'ec2', d: 'M 224 245 L 295 305', style: 'ok', label: '0/1 벡터화', labelX: 260, labelY: 295 }
              ],
              packets: [
                { wire: 'ec1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'ec2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-2-3-pca-imbalance',
        unit: '2-3',
        title: '차원 축소(PCA · 요인분석) & 불균형 데이터 처리(SMOTE)',
        subtitle: '변수 100개를 핵심 축 5개로 압축해 차원의 저주를 깨고, 1% 희소 클래스를 학습시키는 샘플링 기술',
        tags: [
          { text: '차원 축소', tone: 'violet' },
          { text: '불균형 데이터', tone: 'blue' }
        ],
        goals: [
          '차원의 저주와 변수 선택(Filter·Wrapper·Embedded) vs 변수 추출(PCA·LDA)의 차이 이해',
          'PCA(분산 최대화·비지도·사전 표준화 필수)와 요인분석·LDA(클래스 분리·지도) 비교',
          '클래스 불균형 해결법: 언더샘플링(Tomek Links) vs 오버샘플링(SMOTE 합성 생성) 원리 파악'
        ],
        legend: [
          { kind: 'data', label: '고차원·불균형 원본' },
          { kind: 'meta', label: '축소/합성 변환' },
          { kind: 'ok', label: '최적화된 학습셋' }
        ],
        steps: [
          {
            short: 'PCA · 요인분석 · 변수선택',
            badge: '차원 축소 핵심',
            badgeTone: 'violet',
            title: '정보 손실은 최소화하면서 변수 개수를 확 줄이는 PCA: 표준화가 선행 필수입니다',
            body: '<p>변수가 너무 많으면 데이터가 공간에 듬성듬성 퍼져 과적합되는 <span class="term">차원의 저주(Curse of Dimensionality)</span>가 발생합니다. 해결책은 원래 변수의 부분집합을 고르는 <b>변수 선택(Feature Selection</b> — Filter/Wrapper/Embedded)과, 기존 변수를 조합해 새 축을 만드는 <b>변수 추출(Feature Extraction)</b>로 나뉩니다.</p><p>대표 기법인 <span class="term">PCA(주성분분석)</span>는 정답(y)을 쓰지 않는 <b>비지도</b> 방식으로, 데이터 <b>분산이 최대가 되는 직교(서로 독립) 축</b>을 차례로 찾습니다. 단위가 큰 변수에 분산이 독점되지 않도록 <b>반드시 사전에 Z-Score 표준화</b>를 해야 하며, 주성분 개수는 <b>누적 설명분산 비율(보통 70~90%)</b>이나 <b>스크리 도표(Scree Plot) 팔꿈치 지점</b>, 고윳값(Eigenvalue) ≥ 1 기준으로 정합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'PCA vs 요인분석 vs LDA 시험 비교표',
              text: 'PCA = 비지도 · 분산 최대화 · 직교 주성분(해석 어려움) / 요인분석 = 숨은 잠재 요인 발견(회전으로 해석 용이, 변수 개수 미리 지정) / LDA = 지도학습(정답 y 사용) · 클래스 간 분산 최대화 & 클래스 내 분산 최소화!'
            },
            glossary: [
              {
                term: 'PCA(주성분분석, Principal Component Analysis)',
                easy: '상관관계가 높은 여러 변수를 서로 독립적인(직교) 소수의 "주성분(PC1, PC2...)"으로 압축하는 차원 축소 기법입니다.',
                analogy: '3차원 찻잔의 모양이 가장 잘 드러나는 각도(분산 최대)로 그림자를 비춰 2차원 사진으로 찍어내는 것과 같습니다.',
                examTip: 'PCA는 다중공선성 제거에도 탁월하지만, 생성된 주성분(PC1)의 비즈니스 해석력이 떨어진다는 단점이 단골입니다.'
              },
              {
                term: '스크리 도표(Scree Plot)',
                easy: '주성분 번호별 고윳값(설명력)을 꺾은선으로 그려 기울기가 완만해지는 "팔꿈치(Elbow)" 지점에서 주성분 개수를 정하는 그래프입니다.',
                analogy: '산비탈이 가파르게 내려오다 평평해지기 시작하는 지점에서 "여기까지만 챙기면 충분하다"고 자르는 기준선입니다.',
                examTip: '고윳값(Eigenvalue) 1 이상(카이저 기준) 또는 누적 분산 기여율 80% 이상과 함께 주성분 개수 결정법으로 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '변수 선택: Filter(상관/카이제곱) · Wrapper(전진/후진/RFE) · Embedded(Lasso/트리 중요도)' },
              { type: 'add', text: 'PCA: 표준화 필수 → 공분산행렬 고유분해 → 분산 최대 직교축 추출 (비지도)' },
              { type: 'add', text: 'LDA: 타깃 y 활용, 클래스 간 거리 최대화 + 클래스 내 분산 최소화 (지도)' }
            ],
            paper: '<b>원전 문헌:</b> Ian Jolliffe (2002), <i>Principal Component Analysis</i> / James et al. (2023), <i>ISLP</i> Ch. 12',
            hud: [
              { label: 'PCA 전제', value: '사전 표준화(Z-Score) 필수', level: 'warn' },
              { label: 'PCA 성격', value: '비지도 · 분산 최대 직교축', level: 'good' },
              { label: 'LDA 성격', value: '지도 · 클래스 분리 최대화', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'hi', x: 24, y: 80, w: 195, h: 250, tone: 'red', title: '고차원 원본 (p=100)', sub: '차원의 저주 · 다중공선성', badge: 'HIGH DIM', badgeTone: 'red', lines: ['• 상관 높은 중복 변수', '• 거리 계산 무의미화', '• 사전 표준화 필수!'] },
                { id: 'sel', x: 278, y: 36, w: 235, h: 155, tone: 'blue', title: '변수 선택 (Selection)', sub: '원본 변수 일부 유지 (해석 ↑)', badge: 'KEEP RAW', badgeTone: 'blue', lines: ['• Filter: 상관계수·분산·카이제곱', '• Wrapper: 전진/후진/단계적/RFE', '• Embedded: Lasso(L1)·트리 중요도'] },
                { id: 'ext', x: 278, y: 225, w: 235, h: 155, tone: 'violet', pulse: true, title: '변수 추출 (Extraction)', sub: '선형 결합으로 새 축 생성', badge: 'NEW AXES', badgeTone: 'violet', lines: ['• PCA: 비지도 · 분산 최대 직교', '• LDA: 지도 · 클래스 분리 극대화', '• 요인분석: 잠재 공통요인 탐색'] },
                { id: 'lo', x: 572, y: 80, w: 220, h: 250, tone: 'green', title: '저차원 압축 (k=5)', sub: '누적 분산 80%+ 보존', badge: 'COMPACT', badgeTone: 'green', lines: ['• 학습 속도 대폭 향상', '• 노이즈·과적합 억제', '• 2D/3D 시각화 가능', '• (단, PCA 해석력 저하)'] }
              ],
              wires: [
                { id: 'pc1', d: 'M 219 160 L 278 113', style: 'normal' },
                { id: 'pc2', d: 'M 219 245 L 278 302', style: 'ok' },
                { id: 'pc3', d: 'M 513 113 L 572 165', style: 'normal' },
                { id: 'pc4', d: 'M 513 302 L 572 245', style: 'ok' }
              ],
              packets: [
                { wire: 'pc1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'pc2', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'pc3', kind: 'ok', count: 1, speed: 0.4 },
                { wire: 'pc4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '불균형 데이터 & SMOTE 원리',
            badge: '샘플링 전략',
            badgeTone: 'blue',
            title: '정상 99%, 사기 1%일 때 전부 "정상"이라 찍어도 정확도 99%가 나오는 함정',
            body: '<p>신용카드 사기, 암 진단, 불량품 탐지처럼 소수 클래스가 1~5%뿐인 <span class="term">클래스 불균형(Class Imbalance)</span> 데이터에서는 모델이 다수 클래스만 찍어도 정확도(Accuracy)가 높게 나와 소수 클래스를 아예 놓칩니다.</p><p>해결법은 두 방향입니다. <b>언더샘플링(Under-sampling)</b>은 다수 클래스를 줄여 비율을 맞추지만(랜덤 삭제, 경계 잡음 제거 <b>Tomek Links</b>) 중요한 정보 손실 위험이 있습니다. <b>오버샘플링(Over-sampling)</b>은 소수 클래스를 늘리는데, 단순 복제는 과적합을 부르므로 소수 클래스 이웃(KNN) 사이에 가상의 새 샘플을 선형 보간으로 합성하는 <span class="term">SMOTE</span>가 표준입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SMOTE 적용 시 절대 금지 실수!',
              text: 'SMOTE는 반드시 train_test_split() 이후 "훈련 데이터(Train)에만" 적용해야 합니다. 전체 데이터에 먼저 SMOTE를 돌리면 검증 데이터에 가짜 복제본이 섞여 성능이 뻥튀기되는 심각한 데이터 누수가 생깁니다!'
            },
            glossary: [
              {
                term: 'SMOTE(Synthetic Minority Over-sampling Technique)',
                easy: '소수 클래스 데이터를 단순 복사하지 않고, 가까운 이웃(k-NN) 두 점 사이의 선분 위에 새로운 가상 데이터를 합성해 만드는 오버샘플링 기법입니다.',
                analogy: '희귀 새 사진 2장을 똑같이 복사하는 대신, 두 사진의 특징을 자연스럽게 섞어 새로운 각도의 사진을 생성하는 것과 같습니다.',
                examTip: '과적합을 줄여 주지만, 소수 클래스가 고차원이나 노이즈 경계에 흩어져 있으면 경계가 흐려질 수 있어 Borderline-SMOTE나 ADASYN으로 보완합니다.'
              },
              {
                term: '토멕 링크(Tomek Links)',
                easy: '서로 다른 클래스에 속하면서 가장 가까운 이웃 쌍을 찾아, 경계를 흐리는 다수 클래스 샘플을 제거하는 언더샘플링 기법입니다.',
                analogy: '국경선에 섞여 경계를 헷갈리게 만드는 다수 측 잡음 표본만 쏙 빼내 국경선을 또렷하게 정리하는 작업입니다.',
                examTip: '언더샘플링 대표 기법으로 필기 2과목에 SMOTE(오버)와 짝지어 자주 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '언더샘플링: 랜덤 축소 · Tomek Links · CNN → 학습 빠름 ↔ 정보 손실 위험' },
              { type: 'add', text: '오버샘플링: 랜덤 복제(과적합) → SMOTE · ADASYN(KNN 보간 합성 생성)' },
              { type: 'mod', text: 'Train 세트에만 적용 + 평가지표는 Accuracy 대신 F1 / ROC-AUC / PR-AUC 사용' }
            ],
            paper: '<b>원전 논문:</b> N. V. Chawla et al. (2002), <i>SMOTE: Synthetic Minority Over-sampling Technique</i>, JAIR',
            hud: [
              { label: '언더샘플링', value: 'Tomek Links (정보손실 주의)', level: 'warn' },
              { label: '오버샘플링', value: 'SMOTE (KNN 선분 합성)', level: 'good' },
              { label: '필수 규칙', value: 'Train 분할 후에만 적용', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'imb', x: 24, y: 95, w: 205, h: 225, tone: 'red', pulse: 'bad', title: '극심한 불균형 (99:1)', sub: '정상 9,900건 vs 사기 100건', badge: 'IMBALANCED', badgeTone: 'red', lines: ['• 전부 정상 찍어도 Acc 99%', '• 사기 재현율(Recall) = 0%', '• Train/Test 먼저 분할!'] },
                { id: 'und', x: 288, y: 36, w: 235, h: 155, tone: 'amber', title: '언더샘플링 (Under)', sub: '다수 클래스를 축소', badge: 'REDUCE MAJOR', badgeTone: 'amber', lines: ['• Random Under-sampling', '• Tomek Links (경계 정리)', '• 장점: 학습 속도 빠름', '• 단점: 정상 데이터 정보 손실'] },
                { id: 'ovr', x: 288, y: 225, w: 235, h: 155, tone: 'green', pulse: true, title: '오버샘플링 (SMOTE)', sub: '소수 클래스 KNN 선분 합성', badge: 'SYNTHETIC', badgeTone: 'green', lines: ['• 단순 복제 대비 과적합 감소', '• ADASYN: 경계 부근 집중 생성', '• 장점: 정보 손실 없음', '• 단점: 노이즈 증폭 · 학습량 증가'] },
                { id: 'bal', x: 580, y: 95, w: 215, h: 225, tone: 'blue', title: '균형 학습셋 & 평가', sub: '모델 학습 + 올바른 지표', badge: 'F1 · AUC', badgeTone: 'blue', lines: ['• Test는 원본 비율 유지!', '• Accuracy 대신 F1-Score,', '  ROC-AUC, PR-AUC 평가', '• class_weight="balanced" 병행'] }
              ],
              wires: [
                { id: 'im1', d: 'M 229 165 L 288 113', style: 'warn' },
                { id: 'im2', d: 'M 229 245 L 288 302', style: 'ok' },
                { id: 'im3', d: 'M 523 113 L 580 165', style: 'normal' },
                { id: 'im4', d: 'M 523 302 L 580 245', style: 'ok' }
              ],
              packets: [
                { wire: 'im1', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'im2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'im3', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'im4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-2-4-stats-distributions',
        unit: '2-4',
        title: '기술통계(왜도·첨도·상관) & 핵심 확률분포 6대장',
        subtitle: '평균·중앙값·최빈값의 대소 관계로 분포 꼬리를 읽고, 이산·연속 6대 확률분포의 출제 포인트를 한 번에 정리',
        tags: [
          { text: '기술통계', tone: 'blue' },
          { text: '확률분포', tone: 'violet' }
        ],
        goals: [
          '왜도(Skewness > 0 오른쪽 꼬리: 최빈 < 중앙 < 평균)와 첨도(Kurtosis) 해석 마스터',
          '피어슨(선형·연속) vs 스피어만(순위·비선형 단조) 상관계수 차이 구분',
          '이산(이항·포아송) 및 연속(정규·t·카이제곱·F) 6대 확률분포의 용도와 검정 연결'
        ],
        legend: [
          { kind: 'data', label: '이산 확률분포' },
          { kind: 'ok', label: '연속 확률분포' },
          { kind: 'meta', label: '통계 검정 연결' }
        ],
        steps: [
          {
            short: '왜도 · 첨도 & 상관계수 2종',
            badge: '분포 모양 읽기',
            badgeTone: 'blue',
            title: '왜도 > 0이면 꼬리가 오른쪽으로 길고, 평균이 가장 오른쪽으로 끌려갑니다',
            body: '<p>데이터의 분포 모양은 <span class="term">왜도(Skewness)</span>와 <span class="term">첨도(Kurtosis)</span>로 수치화합니다. <b>정적 왜도(왜도 &gt; 0)</b>는 소득 분포처럼 꼬리가 <b>오른쪽</b>으로 길게 늘어진 형태이며, 극단적 큰 값들이 평균을 끌어당겨 <b>최빈값 &lt; 중앙값 &lt; 평균</b> 순서가 됩니다. 반대로 <b>부적 왜도(왜도 &lt; 0)</b>는 꼬리가 왼쪽으로 길어 <b>평균 &lt; 중앙값 &lt; 최빈값</b>이 됩니다.</p><p>두 변수의 관계는 <span class="term">피어슨 상관계수(r)</span>(연속형·선형 관계, 이상치에 민감)와 순위 기반 비모수 <span class="term">스피어만 상관계수(ρ)</span>(서열형·비선형 단조 관계, 이상치에 강건)로 측정합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '왜도 방향 절대 안 헷갈리는 법',
              text: '"왜도의 부호 = 긴 꼬리의 방향(+는 오른쪽, -는 왼쪽) = 평균이 끌려가는 방향!" 이 한 줄만 기억하면 대소 비교 문제를 1초 만에 풉니다.'
            },
            glossary: [
              {
                term: '왜도(Skewness)',
                easy: '분포가 좌우 대칭(0)에서 어느 쪽으로 꼬리가 길게 치우쳤는지 나타내는 비대칭도 지표입니다.',
                analogy: '동네 카페에 억만장자 1명이 들어오면 꼬리가 오른쪽(+)으로 길어지며 평균 재산만 폭등하는 현상입니다.',
                examTip: '왜도 > 0 → 오른쪽 꼬리(정적 편포) → 최빈 < 중앙 < 평균. 필기 2과목 최빈출 공식입니다.'
              },
              {
                term: '첨도(Kurtosis)',
                easy: '분포의 중심이 정규분포보다 얼마나 뾰족하고 꼬리가 두꺼운지를 나타내는 지표입니다.',
                analogy: '정규분포(기준 3, 초과첨도 0)보다 뾰족한 산봉우리면 양의 첨도, 납작한 언덕이면 음의 첨도입니다.',
                examTip: 'SciPy·Pandas의 <code>kurt()</code>는 정규분포 기준이 0(초과첨도 = 원첨도 - 3)임을 참고하세요.'
              },
              {
                term: '피어슨(Pearson) vs 스피어만(Spearman) 상관',
                easy: '피어슨은 두 연속 변수의 직선(선형) 강도, 스피어만은 값을 등수(순위)로 바꾼 뒤 측정하는 비모수 상관입니다.',
                analogy: '키와 몸무게의 직선 관계는 피어슨, 수학 등수와 과학 등수의 일치도는 스피어만으로 잽니다.',
                examTip: '상관계수 r = 0이라고 두 변수가 완전히 독립인 것은 아닙니다(2차 곡선 같은 비선형 관계는 피어슨이 0으로 나옵니다!).'
              }
            ],
            changes: [
              { type: 'add', text: '왜도 > 0 (오른쪽 긴 꼬리): 최빈 < 중앙 < 평균  |  왜도 < 0 (왼쪽 긴 꼬리): 평균 < 중앙 < 최빈' },
              { type: 'add', text: '피어슨(연속·선형·모수) vs 스피어만/켄달(순위·비선형 단조·비모수)' }
            ],
            paper: '<b>참고 도서:</b> Peter Bruce & Andrew Bruce (2020), <i>Practical Statistics for Data Scientists</i>, Ch. 1',
            hud: [
              { label: '왜도 > 0', value: '오른쪽 꼬리 · 최빈<중앙<평균', level: 'good' },
              { label: '피어슨 r', value: '선형 관계 (-1 ~ +1)', level: 'neutral' },
              { label: '스피어만 ρ', value: '순위 기반 · 비모수', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'sk1', x: 24, y: 38, w: 235, h: 170, tone: 'amber', title: '부적 왜도 (왜도 < 0)', sub: '왼쪽으로 긴 꼬리 (좌측 편포)', badge: 'LEFT TAIL', badgeTone: 'amber', lines: ['• 예: 매우 쉬운 시험 점수', '• 평균 < 중앙값 < 최빈값', '• 평균이 왼쪽 극단값에 끌림'] },
                { id: 'sk2', x: 292, y: 38, w: 235, h: 170, tone: 'green', title: '대칭 분포 (왜도 = 0)', sub: '정규분포 기준 모양', badge: 'SYMMETRIC', badgeTone: 'green', lines: ['• 평균 = 중앙값 = 최빈값', '• 초과첨도 = 0 (원첨도 3)', '• 68% - 95% - 99.7% 법칙'] },
                { id: 'sk3', x: 560, y: 38, w: 235, h: 170, tone: 'blue', pulse: true, title: '정적 왜도 (왜도 > 0)', sub: '오른쪽으로 긴 꼬리 (우측 편포)', badge: 'RIGHT TAIL', badgeTone: 'blue', lines: ['• 예: 개인 소득, 집값, 매출', '• 최빈값 < 중앙값 < 평균', '• 로그 변환(log1p) 적용 대상!'] },
                { id: 'cor', x: 55, y: 248, w: 710, h: 140, tone: 'violet', title: '공분산(단위 의존) → 상관계수(-1 ~ +1 표준화) 비교', sub: 'r = Cov(X, Y) / (σ_X · σ_Y)  |  상관관계 ≠ 인과관계!', badge: 'CORRELATION', badgeTone: 'violet', lines: ['• 피어슨(Pearson): 등간·비율 척도, 선형 관계 측정 (이상치에 민감, 비선형 포착 불가)', '• 스피어만(Spearman) · 켄달(Kendall): 서열(순위) 기반 비모수 상관 (이상치 강건, 단조 비선형 포착)'] }
              ],
              wires: [
                { id: 'st1', d: 'M 141 208 L 260 248', style: 'warn' },
                { id: 'st2', d: 'M 410 208 L 410 248', style: 'ok' },
                { id: 'st3', d: 'M 677 208 L 560 248', style: 'normal' }
              ],
              packets: [
                { wire: 'st1', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'st2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'st3', kind: 'data', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '핵심 확률분포 6대장 & 검정 연결',
            badge: '실기 3유형 토대',
            badgeTone: 'violet',
            title: '이항·포아송(이산)과 정규·t·카이제곱·F(연속)가 그대로 실기 3유형 검정이 됩니다',
            body: '<p>확률분포는 크게 셀 수 있는 <b>이산형</b>과 연속 측정값인 <b>연속형</b>으로 나뉩니다. 이산형의 양대 산맥은 독립 베르누이 시행을 n번 반복해 성공 횟수를 세는 <span class="term">이항분포 B(n, p)</span>(평균 np, 분산 np(1-p))와, 정해진 시간·공간 내 희귀 사건 발생 횟수를 다루는 <span class="term">포아송분포</span>(예: 1시간당 콜센터 전화 수, <b>평균 = 분산 = λ</b>)입니다.</p><p>연속형 4대장은 통계 검정의 뼈대입니다: <b>정규분포</b>(모분산 알 때 Z-검정), <b>t-분포</b>(모분산 모르고 소표본일 때 평균 비교, 자유도↑→정규분포 수렴), <b>카이제곱(χ²) 분포</b>(분산 추정 및 범주형 적합도/독립성 검정), <b>F-분포</b>(두 분산의 비율 비교 및 3집단 이상 <b>분산분석 ANOVA</b>).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '포아송 & t-분포 최빈출 암기 포인트',
              text: '1) 포아송분포는 "기댓값(평균) = 분산 = λ"가 유일한 특징! 2) t-분포는 정규분포보다 꼬리가 두껍고, 표본 수(자유도)가 커지면(n≥30) 표준정규분포에 수렴합니다.'
            },
            glossary: [
              {
                term: '포아송 분포(Poisson Distribution)',
                easy: '단위 시간·면적당 평균 λ번 일어나는 드문 사건이 정확히 k번 발생할 확률을 나타내는 이산분포입니다.',
                analogy: '하루 평균 3건 발생하는 교차로 교통사고가 내일 5건 일어날 확률을 계산하는 모델입니다.',
                examTip: '평균과 분산이 모두 λ로 같고, 이항분포에서 n이 매우 크고 p가 매우 작을 때 포아송 분포로 근사합니다.'
              },
              {
                term: '자유도(Degrees of Freedom, df)',
                easy: '통계량을 계산할 때 자유롭게 변할 수 있는 독립적인 값의 개수입니다(예: 표본분산은 n-1).',
                analogy: '숫자 3개의 평균이 10이어야 한다면 앞의 두 개는 마음대로 골라도 마지막 하나는 자동 결정되므로 자유도는 3-1 = 2입니다.',
                examTip: 't-분포, 카이제곱 분포, F-분포의 모양을 결정하는 핵심 파라미터입니다.'
              },
              {
                term: '중심극한정리(CLT, Central Limit Theorem)',
                easy: '모집단이 어떤 모양이든 표본 크기 n이 충분히 크면(보통 n ≥ 30) "표본평균들의 분포"가 정규분포에 가까워진다는 정리입니다.',
                analogy: '주사위 하나는 평평한 균등분포지만, 주사위 30개를 굴려 평균을 낸 값들을 모으면 종 모양 정규분포가 됩니다.',
                examTip: '모집단 분포를 몰라도 표본이 크면 정규성 근사로 신뢰구간·가설검정을 쓸 수 있게 해주는 통계학의 기둥입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '이산형: 베르누이(1회) → 이항(n회, np/npq) · 포아송(희귀사건, 평균=분산=λ)' },
              { type: 'add', text: '연속형: 정규(종모양) · t(평균검정) · 카이제곱(교차표/분산) · F(분산비/ANOVA)' }
            ],
            paper: '<b>참고 도서:</b> Bruce & Bruce (2020), <i>Practical Statistics for Data Scientists</i>, Ch. 2',
            hud: [
              { label: '포아송 핵심', value: '평균 = 분산 = λ', level: 'good' },
              { label: '평균 검정', value: 't-분포 (꼬리 두꺼움)', level: 'neutral' },
              { label: '범주 / 다집단', value: 'χ² 검정 / F(ANOVA)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'dis', x: 24, y: 40, w: 355, h: 165, tone: 'amber', title: '이산 확률분포 (셀 수 있는 횟수)', sub: '베르누이 · 이항 · 포아송 · 기하', badge: 'DISCRETE', badgeTone: 'amber', lines: ['• 이항 B(n,p): n번 중 성공 k번 | E=np, V=np(1-p)', '• 포아송(λ): 단위시간 희귀사건 | E = V = λ', '• 기하분포: 첫 성공까지의 시행 횟수'] },
                { id: 'con', x: 435, y: 40, w: 355, h: 165, tone: 'blue', title: '연속 확률분포 (측정 · 검정용)', sub: '정규 · t · 카이제곱(χ²) · F 분포', badge: 'CONTINUOUS', badgeTone: 'blue', lines: ['• 정규분포: CLT 기반, 68-95-99.7 경험법칙', '• t-분포: 소표본·모분산 미지 → 자유도↑ 정규수렴', '• χ²(카이제곱): 표준정규 제곱합 · 비대칭 양수'] },
                { id: 'map', x: 55, y: 245, w: 710, h: 145, tone: 'green', pulse: true, title: '실기 3유형 통계 검정과의 1:1 직결 지도', sub: '필기 확률분포가 실기 scipy.stats 함수로 그대로 연결됩니다', badge: 'STAGE 7 연결', badgeTone: 'green', lines: ['• t-분포 → 단일/독립/대응 표본 평균 비교 (ttest_1samp / ttest_ind / ttest_rel)', '• χ² 분포 → 범주형 적합도 · 독립성 검정 (chisquare / chi2_contingency)', '• F-분포 → 두 분산의 비, 3개 이상 집단 평균 비교 ANOVA (f_oneway / anova_lm)'] }
              ],
              wires: [
                { id: 'pr1', d: 'M 201 205 L 300 245', style: 'warn' },
                { id: 'pr2', d: 'M 612 205 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'pr1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'pr2', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'bda-m3',
    code: 'Stage 3',
    title: '[3과목] 빅데이터 모델링',
    color: '#7c3aed',
    lessons: [
      {
        id: 'bda-3-1-supervised-core',
        unit: '3-1',
        title: '지도학습 핵심: 회귀 · 로지스틱 · 의사결정나무 · SVM · KNN',
        subtitle: '정답(y)이 있는 데이터를 예측하는 5대 기초 알고리즘의 원리, 불순도 지표, 장단점 비교',
        tags: [
          { text: '3과목 핵심', tone: 'violet' },
          { text: '지도학습', tone: 'blue' }
        ],
        goals: [
          '선형회귀(OLS·다중공선성 VIF·규제 Ridge/Lasso)와 로지스틱 회귀(시그모이드·오즈비) 구분',
          '의사결정나무 분기 기준(지니 불순도 · 엔트로피/정보이득)과 가지치기(Pruning) 이해',
          'SVM(초평면·마진 최대화·커널 트릭)과 KNN(게으른 학습·거리·k 선택) 특징 비교'
        ],
        legend: [
          { kind: 'data', label: '입력 피처 (X)' },
          { kind: 'meta', label: '경계·분기 학습' },
          { kind: 'ok', label: '예측값 출력 (ŷ)' }
        ],
        steps: [
          {
            short: '선형/규제 회귀 & 로지스틱 회귀',
            badge: '선형 모델 2대장',
            badgeTone: 'blue',
            title: '이름은 "로지스틱 회귀"지만, 출력은 0~1 확률로 변환하는 대표적인 분류 모델입니다',
            body: '<p><span class="term">선형회귀(Linear Regression)</span>는 오차 제곱합을 최소화하는 <b>최소제곱법(OLS)</b>으로 연속형 숫자를 예측합니다. 독립변수끼리 상관이 너무 높아 계수가 흔들리는 <b>다중공선성(VIF ≥ 10 주의)</b>이나 과적합을 막기 위해 페널티를 주는 규제 회귀가 쓰입니다: 가중치 제곱합(L2)을 줄이는 <b>Ridge</b>와, 절댓값 합(L1)으로 불필요한 변수의 계수를 <b>정확히 0</b>으로 만들어 변수 선택까지 하는 <b>Lasso</b>입니다.</p><p><span class="term">로지스틱 회귀(Logistic Regression)</span>는 선형 결합에 <b>시그모이드(Sigmoid)</b> 함수를 씌워 0~1 확률을 출력하는 <b>분류</b> 알고리즘이며, <b>최대우도추정(MLE)</b>으로 학습하고 계수에 지수(<code>exp(β)</code>)를 취해 <b>오즈비(Odds Ratio)</b>로 해석합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Ridge(L2) vs Lasso(L1) 필기 1초 구분',
              text: 'L1 규제 = Lasso(계수를 정확히 0으로 → 자동 변수 선택 기능!) / L2 규제 = Ridge(계수를 0에 가깝게 축소, 0은 안 됨) / L1+L2 결합 = ElasticNet!'
            },
            glossary: [
              {
                term: '다중공선성(Multicollinearity) & VIF',
                easy: '독립변수(X)들끼리 서로 너무 강하게 닮아 있어서 회귀 계수 추정이 불안정해지는 현상입니다. VIF(분산팽창인수)가 10 이상이면 심각합니다.',
                analogy: '"키(cm)"와 "키(inch)" 두 변수를 동시에 넣으면 둘 중 누가 몸무게에 얼마나 기여했는지 모델이 갈팡질팡하는 현상입니다.',
                examTip: '해결법: 상관 높은 변수 제거, PCA 주성분 변환, Ridge/Lasso 규제 회귀 적용.'
              },
              {
                term: '오즈(Odds)와 오즈비(Odds Ratio)',
                easy: '오즈는 성공 확률 / 실패 확률(p / (1-p))이고, 오즈비는 X가 1단위 커질 때 오즈가 몇 배 변하는지(exp(β))를 뜻합니다.',
                analogy: '합격 확률이 75%(실패 25%)면 오즈는 3이며, 공부 1시간 늘렸을 때 오즈비가 1.5라면 합격 오즈가 1.5배 커진다는 뜻입니다.',
                examTip: '실기 3유형 로지스틱 회귀에서 <code>np.exp(model.params["x"])</code>로 오즈비를 구하는 문제가 단골로 출제됩니다!'
              }
            ],
            changes: [
              { type: 'add', text: '선형회귀(OLS, 연속형) + 규제: Ridge(L2, 축소) vs Lasso(L1, 계수 0 변수선택)' },
              { type: 'add', text: '로지스틱 회귀(MLE, 시그모이드 0~1 확률, 분류 모델, 오즈비 exp(β))' }
            ],
            paper: '<b>참고 도서:</b> James et al. (2023), <i>An Introduction to Statistical Learning (ISLP)</i>, Ch. 3, 4, 6',
            hud: [
              { label: 'Lasso (L1)', value: '계수 0 → 변수 선택', level: 'good' },
              { label: 'Ridge (L2)', value: '계수 제곱 축소', level: 'neutral' },
              { label: '로지스틱 회귀', value: '분류 · MLE · 오즈비', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'lin', x: 24, y: 40, w: 355, h: 170, tone: 'blue', title: '선형회귀 & 규제(Ridge · Lasso)', sub: '연속형 y 예측 · 최소제곱법(OLS)', badge: 'REGRESSION', badgeTone: 'blue', lines: ['• 4대 가정: 선형·독립·등분산·정규성', '• 다중공선성 진단: VIF >= 10 주의', '• Ridge(L2): 가중치² 축소 (0 안 됨)', '• Lasso(L1): |가중치| 축소 → 계수 0 선택'] },
                { id: 'log', x: 435, y: 40, w: 355, h: 170, tone: 'violet', pulse: true, title: '로지스틱 회귀 (Logistic)', sub: '이진 분류 · 시그모이드(0~1 확률)', badge: 'CLASSIFY', badgeTone: 'violet', lines: ['• 추정법: 최대우도추정(MLE, OLS 아님!)', '• 로짓 변환: ln(p / (1-p)) = β0 + β1X', '• 오즈비(OR) = exp(β1) → X 1증가 시 배율', '• 임계치(보통 0.5)로 0/1 최종 분류'] },
                { id: 'syn', x: 65, y: 250, w: 690, h: 135, tone: 'green', title: '선형 모델 시험장 3초 판별 핵심 체크', sub: '필기 3과목 + 실기 3유형(ols / logit) 동시 적중', badge: 'EXAM KEY', badgeTone: 'green', lines: ['• 선형회귀의 오차 독립성 검정 = Durbin-Watson 통계량 (2에 가까우면 독립, 0/4면 자기상관)', '• 로지스틱 회귀는 이름만 회귀이지 "지도학습 분류" 모델이며, 비용함수는 크로스 엔트로피(Log Loss) 사용'] }
              ],
              wires: [
                { id: 'lr1', d: 'M 201 210 L 300 250', style: 'normal' },
                { id: 'lr2', d: 'M 612 210 L 520 250', style: 'ok' }
              ],
              packets: [
                { wire: 'lr1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'lr2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '의사결정나무 · SVM · KNN',
            badge: '비선형 3대장',
            badgeTone: 'violet',
            title: '스무고개 트리(지니/엔트로피), 도로 폭 최대화 SVM, 이웃 투표 KNN',
            body: '<p><span class="term">의사결정나무(Decision Tree)</span>는 스무고개처럼 질문을 분기해 데이터를 순수한 집단으로 나눕니다. 분류 트리는 <b>지니 불순도(CART)</b> 또는 <b>엔트로피/정보이득(ID3·C4.5)</b>이 가장 많이 줄어드는 분기를 고르고, 회귀 트리는 분산(MSE) 감소를 씁니다. 트리가 너무 깊어지면 과적합되므로 <b>가지치기(Pruning · max_depth 제한)</b>가 필수입니다.</p><p><span class="term">SVM(서포트 벡터 머신)</span>은 두 클래스를 가르는 초평면 중 경계에 가장 가까운 데이터(서포트 벡터)와의 거리인 <b>마진(Margin)을 최대화</b>하며, 비선형 데이터는 <b>커널 트릭(RBF 등)</b>으로 고차원에 올려 분리합니다. <span class="term">KNN(K-최근접 이웃)</span>은 학습 단계에서 모델을 만들지 않고 예측 시점에만 가장 가까운 k개 이웃의 다수결로 답하는 <b>게으른 학습(Lazy Learning)</b>이며, 사전 스케일링이 필수입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'KNN의 k값 변화 & 과적합 관계',
              text: 'k가 너무 작으면(예: k=1) 잡음에 민감해 과적합(분산↑), k가 너무 크면 경계가 뭉개져 과소적합(편향↑)이 됩니다. 동점 방지를 위해 보통 홀수 k를 씁니다.'
            },
            glossary: [
              {
                term: '지니 불순도(Gini) & 엔트로피(Entropy)',
                easy: '한 상자 안에 서로 다른 클래스가 얼마나 뒤섞여 있는지(혼잡도)를 재는 지표입니다. 0에 가까울수록 한 종류만 담긴 순수한 상태입니다.',
                analogy: '빨간 공만 10개 있으면 불순도 0(완벽 정리), 빨강 5개·파랑 5개 섞이면 불순도 최대입니다.',
                examTip: 'CART 알고리즘은 "지니 지수"(이진 분기), ID3/C4.5는 "엔트로피·정보이득", CHAID는 "카이제곱"을 분기 기준으로 씁니다.'
              },
              {
                term: 'SVM 커널 트릭(Kernel Trick)',
                easy: '평면에서 직선으로 못 자르는 데이터를 고차원 공간으로 직접 계산하지 않고 내적 함수(RBF·다항식)로 빠르게 매핑해 선형 분리하는 기법입니다.',
                analogy: '책상 위에 섞인 바둑돌을 못 가르지만, 책상을 툭 쳐서 공중(3차원)으로 띄운 순간 판자로 싹 가르는 마술과 같습니다.',
                examTip: 'SVM 규제 파라미터 C가 클수록 오분류를 엄격히 막아(하드 마진 성향) 과적합 위험이 커집니다.'
              }
            ],
            changes: [
              { type: 'add', text: '의사결정나무: CART(지니)·C4.5(엔트로피)·CHAID(카이제곱) + 가지치기 과적합 방지' },
              { type: 'add', text: 'SVM: 마진 최대화 + 서포트 벡터 + 커널 트릭(RBF/Poly) + 스케일링 필수' },
              { type: 'add', text: 'KNN: 게으른 학습(Lazy) + 거리 기반(스케일링 필수) + 작은 k=과적합' }
            ],
            paper: '<b>참고 도서:</b> James et al. (2023), <i>ISLP</i> Ch. 8 (Trees) & Ch. 9 (SVM)',
            hud: [
              { label: '결정트리', value: '지니·엔트로피 · 가지치기', level: 'good' },
              { label: 'SVM 핵심', value: '마진 최대화 · 커널 트릭', level: 'good' },
              { label: 'KNN 성격', value: '게으른 학습 · 스케일링 필수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'dt', x: 24, y: 60, w: 235, h: 280, tone: 'green', title: '의사결정나무 (Tree)', sub: '불순도 감소 스무고개 분기', badge: '해석력 최고', badgeTone: 'green', lines: ['• 분류: 지니(CART), 엔트로피', '• 회귀: 분산(MSE) 감소량', '• 스케일링 불필요 · 비모수', '• 약점: 과적합 쉬움 → 가지치기', '  (max_depth, min_samples)'] },
                { id: 'svm', x: 292, y: 60, w: 235, h: 280, tone: 'violet', pulse: true, title: 'SVM (서포트 벡터 머신)', sub: '마진(Margin) 최대 초평면', badge: '고차원 강점', badgeTone: 'violet', lines: ['• 경계 점(서포트 벡터)만 결정', '• 비선형 → 커널 트릭(RBF)', '• C 클수록 오분류 허용 ↓(과적합)', '• 스케일링 필수 · 고차원 우수', '• 대용량 시 학습 속도 느림'] },
                { id: 'knn', x: 560, y: 60, w: 235, h: 280, tone: 'blue', title: 'KNN (K-최근접 이웃)', sub: '거리 가까운 k개 이웃 다수결', badge: 'LAZY LEARN', badgeTone: 'blue', lines: ['• 학습 단계 없음 (예측 시 계산)', '• 유클리드/맨해튼 거리 활용', '• 스케일링 필수 · 차원의 저주', '• k 작음 → 과적합(분산↑)', '• k 큼 → 과소적합(편향↑)'] }
              ],
              wires: [
                { id: 'su1', d: 'M 259 200 L 292 200', style: 'normal' },
                { id: 'su2', d: 'M 527 200 L 560 200', style: 'normal' }
              ],
              packets: [
                { wire: 'su1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'su2', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-3-2-ensemble',
        unit: '3-2',
        title: '앙상블 학습: 배깅(랜덤포레스트) vs 부스팅(XGBoost · LightGBM) & 스태킹',
        subtitle: '실기 2유형 40점을 책임지는 정형 데이터 최강자: 병렬 투표(분산 감소)와 순차 오답노트(편향 감소)',
        tags: [
          { text: '실기 2유형 핵심', tone: 'mint' },
          { text: '앙상블', tone: 'violet' }
        ],
        goals: [
          '배깅(부트스트랩 병렬 학습·분산 감소)과 랜덤포레스트(피처 무작위 추가)의 원리 이해',
          '부스팅(오답 가중치/잔차 순차 학습·편향 감소) 계열 4종(AdaBoost·GBM·XGBoost·LightGBM) 비교',
          '스태킹(Stacking)의 메타 모델 구조와 보팅(Hard vs Soft Voting) 차이 파악'
        ],
        legend: [
          { kind: 'data', label: '부트스트랩·병렬 흐름' },
          { kind: 'warn', label: '잔차 오답 순차 보정' },
          { kind: 'ok', label: '최종 앙상블 예측' }
        ],
        steps: [
          {
            short: '배깅 & 랜덤포레스트 (병렬 분산↓)',
            badge: '분산 감소',
            badgeTone: 'blue',
            title: '여러 트리가 각자 다른 표본과 변수로 독립 투표해 과적합(분산)을 잡습니다',
            body: '<p>결정트리 하나는 불안정해 과적합되기 쉽지만, 수백 개의 트리를 묶으면 성능이 극적으로 올라갑니다. <span class="term">배깅(Bagging = Bootstrap Aggregating)</span>은 원본 데이터에서 <b>중복을 허용해 복원추출(부트스트랩)</b>한 여러 샘플로 트리를 <b>병렬(독립) 학습</b>시킨 뒤, 분류는 다수결(Voting), 회귀는 평균(Averaging)으로 합쳐 <b>분산(과적합)을 줄입니다</b>.</p><p><span class="term">랜덤포레스트(Random Forest)</span>는 배깅에 한 가지를 더했습니다: 노드 분기마다 전체 변수가 아닌 <b>무작위 일부 변수(Feature Subsampling)</b>만 후보로 삼아 트리끼리 똑같아지는 현상을 막습니다. 부트스트랩에 뽑히지 않은 약 36.8% 데이터를 검증에 쓰는 <b>OOB(Out-of-Bag)</b> 오차 계산도 가능합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실기 2유형 1순위 안전 모델 = 랜덤포레스트',
              text: '하이퍼파라미터에 덜 민감하고 과적합 방어력이 뛰어나, 빅분기 실기 2유형에서 <code>RandomForestClassifier / Regressor</code>만 안정적으로 써도 40점 만점에 근접합니다.'
            },
            glossary: [
              {
                term: '부트스트랩(Bootstrap)',
                easy: '원본 데이터 N개에서 중복을 허용해(복원추출) 같은 크기 N개의 표본을 여러 번 뽑는 통계 샘플링 기법입니다.',
                analogy: '구슬 100개가 든 주머니에서 하나를 뽑아 기록하고 다시 넣기를 100번 반복해 새로운 시험지를 여러 벌 만드는 것입니다.',
                examTip: '부트스트랩 1회 시행 시 한 데이터가 한 번도 안 뽑힐 확률은 약 36.8%(1/e)이며, 이 남은 표본을 OOB(Out-of-Bag) 검증 데이터로 씁니다.'
              },
              {
                term: '하드 보팅(Hard) vs 소프트 보팅(Soft Voting)',
                easy: '하드 보팅은 모델들의 최종 예측 라벨 다수결, 소프트 보팅은 모델들이 예측한 "확률의 평균"으로 결정하는 방식입니다.',
                analogy: '3명의 판사가 "유죄/무죄" 손 들기로 정하면 하드 보팅, 각자의 유죄 확신도(%)를 평균 내면 소프트 보팅입니다.',
                examTip: '일반적으로 확률 정보를 살리는 소프트 보팅이 하드 보팅보다 성능이 우수합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '배깅: 복원추출(부트스트랩) + 병렬 독립 학습 → 분산(Variance) 감소 효과' },
              { type: 'add', text: '랜덤포레스트: 배깅 + 무작위 피처 선택 → 트리 간 상관관계 감소 · OOB 검증 지원' }
            ],
            paper: '<b>원전 논문:</b> Leo Breiman (2001), <i>Random Forests</i>, Machine Learning Vol. 45',
            hud: [
              { label: '학습 방식', value: '병렬 독립 (부트스트랩)', level: 'good' },
              { label: '핵심 효과', value: '분산(과적합) 대폭 감소', level: 'good' },
              { label: 'OOB 비율', value: '미추출 약 36.8% 검증 활용', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'orig', x: 24, y: 115, w: 185, h: 190, tone: 'blue', title: '원본 훈련셋 (N건)', sub: '중복 허용 복원추출', badge: 'BOOTSTRAP', badgeTone: 'blue', lines: ['• 샘플 #1, #2, #3 생성', '• 미추출 36.8% → OOB'] },
                { id: 't1', x: 278, y: 34, w: 235, h: 105, tone: 'green', title: '결정트리 #1 (병렬)', sub: '랜덤 피처 부분집합 A', badge: 'TREE 1', badgeTone: 'green', lines: ['• 독립 학습 → 예측: A (0.8)'] },
                { id: 't2', x: 278, y: 162, w: 235, h: 105, tone: 'green', title: '결정트리 #2 (병렬)', sub: '랜덤 피처 부분집합 B', badge: 'TREE 2', badgeTone: 'green', lines: ['• 독립 학습 → 예측: A (0.7)'] },
                { id: 't3', x: 278, y: 290, w: 235, h: 105, tone: 'green', title: '결정트리 #3 (병렬)', sub: '랜덤 피처 부분집합 C', badge: 'TREE 3', badgeTone: 'green', lines: ['• 독립 학습 → 예측: B (0.4)'] },
                { id: 'agg', x: 580, y: 100, w: 215, h: 220, tone: 'violet', pulse: true, title: '집계 (Aggregating)', sub: '분류: 투표 / 회귀: 평균', badge: '분산 ↓', badgeTone: 'violet', lines: ['• Soft Voting 확률 평균', '• 개별 트리 오차 상쇄', '• 과적합 억제 · 안정적 성능'] }
              ],
              wires: [
                { id: 'bg1', d: 'M 209 170 L 278 86', style: 'normal' },
                { id: 'bg2', d: 'M 209 210 L 278 214', style: 'normal' },
                { id: 'bg3', d: 'M 209 250 L 278 342', style: 'normal' },
                { id: 'bg4', d: 'M 513 86 L 580 170', style: 'ok' },
                { id: 'bg5', d: 'M 513 214 L 580 210', style: 'ok' },
                { id: 'bg6', d: 'M 513 342 L 580 250', style: 'ok' }
              ],
              packets: [
                { wire: 'bg1', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'bg2', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'bg3', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'bg4', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'bg5', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'bg6', kind: 'ok', count: 1, speed: 0.5 }
              ]
            }
          },
          {
            short: '부스팅(XGB · LGBM) & 스태킹',
            badge: '편향 감소 · 고성능',
            badgeTone: 'violet',
            title: '앞 모델이 틀린 오답에 집중해 순차적으로 실력을 끌어올리는 부스팅 4형제',
            body: '<p><span class="term">부스팅(Boosting)</span>은 여러 약한 학습기(얕은 트리)를 <b>순차적(직렬)</b>으로 연결해, 이전 모델이 틀린 데이터에 가중치를 높여(AdaBoost) 또는 이전 모델의 <b>잔차(오차)를 다음 모델이 직접 예측</b>해(GBM) <b>편향(Bias)을 강력하게 줄입니다</b>. 단, 너무 오래 학습하면 과적합 위험이 있으므로 학습률(<code>learning_rate</code>) 조절이 중요합니다.</p><p>현대 정형 데이터 경진대회를 석권한 <b>XGBoost</b>는 GBM에 규제(L1/L2)·병렬화·결측치 자동 처리를 더했고, <b>LightGBM</b>은 트리를 수평(Level-wise) 대신 손실이 큰 잎만 파고드는 <b>리프 중심 분할(Leaf-wise)</b>로 속도를 혁신했습니다(소표본 &lt; 1만 건은 과적합 주의). <span class="term">스태킹(Stacking)</span>은 서로 다른 알고리즘들의 예측값을 입력으로 받아 최종 <b>메타 모델</b>이 한 번 더 학습합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '배깅 vs 부스팅 100% 출제 비교',
              text: '배깅(병렬 · 분산 감소 · 과적합에 강함) vs 부스팅(직렬/순차 · 편향 감소 · 성능 우수하나 과적합·이상치 민감). XGBoost = Level-wise, LightGBM = Leaf-wise!'
            },
            glossary: [
              {
                term: 'GBM(Gradient Boosting Machine)',
                easy: '경사하강법(Gradient Descent) 원리로 이전 트리가 남긴 잔차(정답 - 예측값)를 다음 트리가 계속 메워 나가는 부스팅 기법입니다.',
                analogy: '모의고사 오답노트를 만들어 틀린 유형만 집중 재공부하는 2회독·3회독 학습법과 같습니다.',
                examTip: 'AdaBoost는 틀린 샘플의 "가중치"를 올리고, GBM은 "잔차(기울기)"를 직접 타깃으로 학습하는 차이가 있습니다.'
              },
              {
                term: 'Leaf-wise(리프 중심 분할 · LightGBM)',
                easy: '트리의 균형을 맞추려 모든 가지를 넓히는 대신, 오차 손실이 가장 크게 줄어드는 잎 노드 하나만 깊게 분할하는 고속 전략입니다.',
                analogy: '전 과목을 골고루 1페이지씩 보기보다, 점수가 가장 많이 오르는 취약 단원만 끝까지 파고드는 전략입니다.',
                examTip: '대용량 데이터에서 매우 빠르고 정확하지만, 데이터가 적을 때(예: 수천 건 미만)는 비대칭 깊은 트리로 과적합되기 쉽습니다.'
              },
              {
                term: '스태킹(Stacking)',
                easy: '랜덤포레스트·XGBoost·로지스틱 회귀 등 서로 다른 기반 모델들의 예측 결과를 새 피처로 삼아 최종 메타 모델이 학습하는 2단 앙상블입니다.',
                analogy: '내과·외과·영상의학과 의사 3명의 소견서를 모아 최종 주치의(메타 모델)가 종합 진단을 내리는 구조입니다.',
                examTip: '메타 모델 과적합을 막기 위해 기반 모델의 예측값은 반드시 교차검증(Out-of-Fold)으로 생성합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'AdaBoost(오분류 가중치) → GBM(잔차 학습) → XGBoost(규제·Level-wise) → LightGBM(Leaf-wise)' },
              { type: 'add', text: '스태킹(Stacking): 이종 모델 예측값 → 메타 모델 2차 학습' }
            ],
            paper: '<b>원전 논문:</b> Chen & Guestrin (2016), <i>XGBoost</i> (KDD) / Ke et al. (2017), <i>LightGBM</i> (NeurIPS)',
            hud: [
              { label: '부스팅 원리', value: '순차 학습 · 편향(Bias) ↓', level: 'good' },
              { label: 'XGB vs LGBM', value: 'Level-wise vs Leaf-wise', level: 'good' },
              { label: '부스팅 주의', value: '이상치·과적합 민감', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'b1', x: 24, y: 40, w: 170, h: 175, tone: 'blue', title: '약한 트리 #1', sub: '초기 예측 ŷ1 생성', badge: 'ROUND 1', badgeTone: 'blue', lines: ['• 정답 y와 오차 발생', '• 잔차 r1 = y - ŷ1', '• 다음 모델에 전달'] },
                { id: 'b2', x: 224, y: 40, w: 170, h: 175, tone: 'amber', title: '약한 트리 #2', sub: '잔차 r1 집중 학습', badge: 'ROUND 2', badgeTone: 'amber', lines: ['• 오답 패턴 보정', '• 잔차 r2 더 작아짐', '• learning_rate 적용'] },
                { id: 'b3', x: 424, y: 40, w: 170, h: 175, tone: 'violet', title: '약한 트리 #M', sub: '남은 미세 오차 보정', badge: 'ROUND M', badgeTone: 'violet', lines: ['• 직렬 순차 누적', '• 편향(Bias) 극소화', '• 조기종료로 과적합 방어'] },
                { id: 'bf', x: 624, y: 40, w: 170, h: 175, tone: 'green', pulse: true, title: '최종 부스팅 예측', sub: 'ŷ = ŷ1 + η·f2 + ...', badge: 'HIGH ACC', badgeTone: 'green', lines: ['• XGBoost (Level-wise)', '• LightGBM (Leaf-wise)', '• CatBoost (범주형 특화)'] },
                { id: 'cmp', x: 55, y: 255, w: 710, h: 135, tone: 'blue', title: '앙상블 3대 방식 핵심 요약 (필기 3과목 최빈출)', sub: '배깅 · 부스팅 · 스태킹 1초 구분표', badge: 'SUMMARY', badgeTone: 'blue', lines: ['• 배깅(Bagging · RF): 병렬 독립 학습 → 분산(과적합) 감소 · 이상치에 비교적 강건', '• 부스팅(XGB · LGBM): 직렬 오답 보정 → 편향(오차) 감소 · 최고 성능 ↔ 과적합/이상치 주의', '• 스태킹(Stacking): 이종 모델 예측값을 입력으로 메타 모델이 최종 예측 (CV 기반 OOF 필수)'] }
              ],
              wires: [
                { id: 'bo1', d: 'M 194 127 L 224 127', style: 'warn', label: '잔차', labelX: 209, labelY: 112 },
                { id: 'bo2', d: 'M 394 127 L 424 127', style: 'warn', label: '잔차', labelX: 409, labelY: 112 },
                { id: 'bo3', d: 'M 594 127 L 624 127', style: 'ok' },
                { id: 'bo4', d: 'M 410 215 L 410 255', style: 'ok' }
              ],
              packets: [
                { wire: 'bo1', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'bo2', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'bo3', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'bo4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-3-3-unsupervised',
        unit: '3-3',
        title: '비지도학습: K-Means · 계층적 군집 · DBSCAN & 연관규칙(Apriori)',
        subtitle: '정답 라벨 없이 비슷한 고객을 묶는 3대 군집 알고리즘과 장바구니 분석(지지도·신뢰도·향상도) 계산 공식',
        tags: [
          { text: '군집분석', tone: 'violet' },
          { text: '연관규칙', tone: 'sand' }
        ],
        goals: [
          'K-Means(거리·구형·초기값 민감·엘보/실루엣), 계층적 군집(덴드로그램·연결법), DBSCAN(밀도·이상치 분리) 비교',
          '실루엣 계수(-1~+1)의 의미와 군집 평가 기준 이해',
          '연관규칙(Apriori) 3대 지표(지지도·신뢰도·향상도 > 1) 수식 계산 완벽 마스터'
        ],
        legend: [
          { kind: 'data', label: '라벨 없는 원본 데이터' },
          { kind: 'meta', label: '유사도·밀도·지지도 계산' },
          { kind: 'ok', label: '군집/규칙 발견' }
        ],
        steps: [
          {
            short: 'K-Means · 계층적 · DBSCAN',
            badge: '군집 3대장',
            badgeTone: 'violet',
            title: '초승달 모양 군집과 노이즈가 섞여 있다면 K-Means가 아니라 DBSCAN을 써야 합니다',
            body: '<p><span class="term">군집분석(Clustering)</span>은 정답(y) 없이 비슷한 데이터를 묶어 <b>군집 내 응집도는 높이고 군집 간 분리도는 최대화</b>하는 비지도학습입니다. <b>K-Means</b>는 미리 군집 수 k를 지정하고 중심점(Centroid)을 반복 갱신하며 빠르지만, 초기값·이상치에 민감하고 <b>구형(원형) 군집</b>만 잘 찾습니다. 최적 k는 <b>엘보 기법(SSE 급감 지점)</b>이나 <b>실루엣 계수(+1에 가까울수록 우수)</b>로 정합니다.</p><p><b>계층적 군집</b>은 k를 미리 정하지 않고 <b>덴드로그램(나무 그림)</b>을 그려 원하는 높이에서 자릅니다(단일·완전·평균·와드 연결법). <b>DBSCAN</b>은 반경(ε) 내 최소 점 개수(MinPts)로 밀도가 높은 영역을 묶어 <b>기하학적 비구형 군집과 이상치(Noise) 분리</b>에 탁월하며 k 지정이 불필요합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '군집 3대장 1초 매칭 키워드',
              text: 'K-Means = k 사전 지정 · 평균 중심 · 이상치 민감(대안: K-Medoids) / 계층적 = 덴드로그램 · 와드(Ward) 연결 / DBSCAN = 밀도 기반 · k 불필요 · 초승달 모양 & 잡음(Noise) 탐지!'
            },
            glossary: [
              {
                term: '실루엣 계수(Silhouette Score)',
                easy: '각 데이터가 자기 군집과는 얼마나 가깝고(a), 가장 가까운 남의 군집과는 얼마나 떨어져 있는지(b)를 -1~+1로 점수화한 지표입니다.',
                analogy: '우리 반 친구들과는 꼭 붙어 있고 옆 반과는 멀리 떨어져 있을수록 +1에 가까운 좋은 반 배정입니다.',
                examTip: '공식: s = (b - a) / max(a, b). 1에 가까울수록 우수, 0이면 경계, 음수(-)면 잘못된 군집 배정입니다.'
              },
              {
                term: 'DBSCAN(밀도 기반 군집)',
                easy: '반경(eps) 안에 점이 MinPts개 이상 모여 있는 핵심점을 연결해 군집을 만들고, 동떨어진 점은 노이즈로 떼어내는 알고리즘입니다.',
                analogy: '밤하늘 인공위성 사진에서 불빛이 빽빽하게 이어진 도시 구역을 자동으로 묶고, 외딴집 하나는 노이즈로 구분하는 방식입니다.',
                examTip: '군집 개수 k를 미리 정할 필요가 없고 이상치에 강건하다는 점이 K-Means와의 결정적 차이입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'K-Means: k 지정 · 빠름 · 구형 특화 ↔ 초기값/이상치 민감 (K-Means++, K-Medoids 보완)' },
              { type: 'add', text: '계층적 군집: 덴드로그램 · 병합/분할 · 연결법(최단/최장/평균/와드)' },
              { type: 'add', text: 'DBSCAN: 밀도(eps, MinPts) · 비구형·이상치 분리 우수 · k 지정 불필요' }
            ],
            paper: '<b>원전 논문:</b> Ester et al. (1996), <i>DBSCAN</i> (KDD) / Rousseeuw (1987), <i>Silhouettes</i>',
            hud: [
              { label: 'K-Means', value: 'k 지정 · 구형 · 엘보/실루엣', level: 'neutral' },
              { label: '계층적', value: '덴드로그램 · 와드 연결', level: 'neutral' },
              { label: 'DBSCAN', value: '밀도 · 비구형 · 노이즈 분리', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cl1', x: 24, y: 55, w: 235, h: 295, tone: 'blue', title: '1. K-Means (분할 군집)', sub: '중심점(평균) 거리 최소화', badge: 'k 사전지정', badgeTone: 'blue', lines: ['• 빠르고 대용량에 적합', '• 구형(원형) 분포만 잘 분할', '• 이상치·초기 중심에 민감', '• 최적 k: 엘보(SSE), 실루엣', '• 스케일링 필수!'] },
                { id: 'cl2', x: 292, y: 55, w: 235, h: 295, tone: 'amber', title: '2. 계층적 군집', sub: '덴드로그램(계통도) 생성', badge: '트리 구조', badgeTone: 'amber', lines: ['• k 사전 지정 불필요', '• 연결법: 최단·최장·평균·와드', '• 와드(Ward): 군집 내 분산 최소', '• 계산량 O(n²~n³) → 대용량 불리', '• 한 번 합치면 되돌리기 불가'] },
                { id: 'cl3', x: 560, y: 55, w: 235, h: 295, tone: 'green', pulse: true, title: '3. DBSCAN (밀도 기반)', sub: '반경(eps) + 최소점(MinPts)', badge: '비구형·노이즈', badgeTone: 'green', lines: ['• k 사전 지정 불필요!', '• 초승달·고리 모양 군집 포착', '• 핵심점 · 경계점 · 노이즈 구분', '• 이상치 자동 분리 탁월', '• 밀도 편차 큰 데이터엔 약함'] }
              ],
              wires: [
                { id: 'cu1', d: 'M 259 202 L 292 202', style: 'normal' },
                { id: 'cu2', d: 'M 527 202 L 560 202', style: 'ok' }
              ],
              packets: [
                { wire: 'cu1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'cu2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '연관규칙 (지지도·신뢰도·향상도)',
            badge: '필기 계산 단골',
            badgeTone: 'amber',
            title: '신뢰도가 높아도 원래 잘 팔리는 상품일 수 있습니다: 진짜 연관성은 향상도(Lift) > 1!',
            body: '<p>장바구니 분석(예: 기저귀 → 맥주)에 쓰이는 <span class="term">연관규칙(Association Rule · Apriori)</span>은 세 가지 수식이 필기 계산 문제로 매번 출제됩니다. 전체 거래 중 A와 B가 함께 등장한 비율이 <b>지지도(Support)</b> = <code>P(A ∩ B)</code>, A를 산 사람 중 B도 산 조건부 확률이 <b>신뢰도(Confidence)</b> = <code>P(B|A) = P(A ∩ B) / P(A)</code>입니다.</p><p>하지만 우유처럼 누구나 사는 상품은 신뢰도가 착시로 높게 나옵니다. 이를 바로잡는 지표가 <span class="term">향상도(Lift)</span> = <code>P(A ∩ B) / (P(A) · P(B)) = 신뢰도 / P(B)</code>입니다. <b>Lift &gt; 1이면 양의 상관(진짜 시너지)</b>, <b>Lift = 1이면 서로 독립(무관)</b>, <b>Lift &lt; 1이면 음의 상관(대체재)</b>입니다. <b>Apriori 알고리즘</b>은 최소 지지도 미만 항목의 상위 조합을 미리 잘라내는 가지치기로 탐색량을 줄입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실전 계산 10초 예시',
              text: '총 100건 중 빵=50건, 우유=40건, 빵&우유=30건일 때: 지지도 = 30/100 = 0.3 / 신뢰도(빵→우유) = 30/50 = 0.6 / 향상도 = 0.6 / 0.4 = 1.5 (>1 양의 상관!).'
            },
            glossary: [
              {
                term: '향상도(Lift)',
                easy: 'A와 B가 우연히 함께 팔릴 확률 대비 실제로 얼마나 더 자주 함께 팔렸는지 나타내는 배율 지표입니다.',
                analogy: '평소 우유 구매율이 40%인데 빵 산 손님은 60%가 우유를 샀다면 향상도 = 60/40 = 1.5배(빵이 우유 판매를 1.5배 끌어올림)입니다.',
                examTip: 'Lift > 1(양의 연관), Lift = 1(독립), Lift < 1(음의 연관) 해석과 <code>신뢰도 / P(B)</code> 공식은 반드시 암기하세요.'
              },
              {
                term: 'Apriori vs FP-Growth',
                easy: 'Apriori는 빈발 항목을 단계별 후보 생성으로 찾고, FP-Growth는 트리에 압축 저장해 후보 생성 없이 훨씬 빠르게 찾습니다.',
                analogy: 'Apriori가 매번 장부 전체를 다시 훑어 짝을 세는 방식이라면, FP-Growth는 장부를 요약 트리 한 장에 정리해 한 번에 읽는 고속 방식입니다.',
                examTip: 'Apriori의 단점(DB 반복 스캔·후보 폭발)을 보완한 알고리즘이 FP-Growth입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '지지도 P(A∩B) · 신뢰도 P(A∩B)/P(A) · 향상도 P(A∩B)/(P(A)·P(B))' },
              { type: 'add', text: 'Lift > 1 양의 상관 · Lift = 1 독립 · Lift < 1 음의 상관 (A→B와 B→A의 Lift는 동일)' }
            ],
            paper: '<b>원전 논문:</b> Agrawal & Srikant (1994), <i>Fast Algorithms for Mining Association Rules (Apriori)</i>, VLDB',
            hud: [
              { label: '지지도', value: 'P(A ∩ B)', level: 'neutral' },
              { label: '신뢰도', value: 'P(A ∩ B) / P(A)', level: 'neutral' },
              { label: '향상도(Lift)', value: '>1 양 · =1 독립 · <1 음', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'tx', x: 24, y: 75, w: 205, h: 255, tone: 'neutral', title: '장바구니 거래 (N=100)', sub: '영수증 트랜잭션 집계', badge: 'DATA', badgeTone: 'amber', lines: ['• P(빵) = 50 / 100 = 0.5', '• P(우유) = 40 / 100 = 0.4', '• P(빵∩우유) = 30 / 100', '• 최소 지지도 가지치기', '  (Apriori / FP-Growth)'] },
                { id: 'sup', x: 288, y: 34, w: 225, h: 105, tone: 'blue', title: '1. 지지도 (Support)', sub: 'P(A ∩ B) = 0.30', badge: '동시 빈도', badgeTone: 'blue', lines: ['• 전체 중 A와 B가 함께 나온 비율'] },
                { id: 'cnf', x: 288, y: 162, w: 225, h: 105, tone: 'violet', title: '2. 신뢰도 (Confidence)', sub: 'P(A∩B) / P(A) = 0.60', badge: '조건부확률', badgeTone: 'violet', lines: ['• 빵을 샀을 때 우유도 살 확률', '• 방향성 있음: (A→B ≠ B→A)'] },
                { id: 'lft', x: 288, y: 290, w: 225, h: 105, tone: 'green', pulse: true, title: '3. 향상도 (Lift)', sub: '신뢰도 / P(B) = 1.50', badge: '핵심 판정', badgeTone: 'green', lines: ['• 우연 대비 실제 동시 구매 배수', '• 대칭: Lift(A→B) = Lift(B→A)'] },
                { id: 'jdg', x: 572, y: 75, w: 220, h: 255, tone: 'green', title: '향상도 판정 & 전략', sub: 'Lift = 1.50 → 추천 채택!', badge: 'LIFT > 1', badgeTone: 'green', lines: ['• Lift > 1: 양의 상관 (묶음 진열)', '• Lift = 1: 서로 독립 (무관)', '• Lift < 1: 음의 상관 (대체재)', '• 지지도·신뢰도·향상도', '  3개 모두 충족 시 최종 채택'] }
              ],
              wires: [
                { id: 'ar1', d: 'M 229 145 L 288 86', style: 'normal' },
                { id: 'ar2', d: 'M 229 202 L 288 214', style: 'normal' },
                { id: 'ar3', d: 'M 229 260 L 288 342', style: 'ok' },
                { id: 'ar4', d: 'M 513 342 L 572 245', style: 'ok', label: '1.5 > 1', labelX: 542, labelY: 312 }
              ],
              packets: [
                { wire: 'ar1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'ar2', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'ar3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'ar4', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-3-4-deep-learning',
        unit: '3-4',
        title: '딥러닝 기초: MLP · 활성화/손실함수 · CNN/RNN & 과적합 방지',
        subtitle: '기울기 소실을 깬 ReLU, 이미지의 CNN vs 시퀀스의 RNN/Transformer, 드롭아웃·배치정규화 핵심 정리',
        tags: [
          { text: '딥러닝 기초', tone: 'violet' },
          { text: '3과목 마무리', tone: 'blue' }
        ],
        goals: [
          '단층 퍼셉트론의 XOR 한계와 다층 퍼셉트론(MLP) · 오차역전파(Backpropagation) 원리 이해',
          '활성화 함수(Sigmoid · Tanh · ReLU · Softmax)와 문제별 손실함수(MSE · Cross-Entropy) 매칭',
          'CNN(합성곱·풀링)·RNN/LSTM(기울기 소실 해결)·과적합 방지(Dropout·BatchNorm·Early Stopping) 정리'
        ],
        legend: [
          { kind: 'data', label: '순전파(Forward)' },
          { kind: 'warn', label: '역전파(Gradient)' },
          { kind: 'ok', label: '규제·최적화' }
        ],
        steps: [
          {
            short: 'MLP · 역전파 & 활성화/손실함수',
            badge: '신경망 원리',
            badgeTone: 'violet',
            title: '시그모이드의 기울기 소실 문제를 ReLU가 해결하면서 딥러닝 시대가 열렸습니다',
            body: '<p>초기 단층 퍼셉트론은 직선 하나로 나눌 수 없는 <b>XOR 문제</b>를 풀지 못했습니다. 은닉층을 쌓은 <span class="term">다층 퍼셉트론(MLP)</span>과 출력 오차를 뒤로 전달해 가중치를 수정하는 <b>오차역전파(Backpropagation · 연쇄법칙)</b>로 이를 극복했습니다.</p><p>신경망에 비선형성을 넣는 <span class="term">활성화 함수</span>는 용도가 명확합니다: 은닉층에서 시그모이드(0~1)를 여러 층 쌓으면 미분값이 0.25 이하로 계속 곱해져 앞층 학습이 멈추는 <b>기울기 소실(Vanishing Gradient)</b>이 생기므로, 양수 구간 기울기가 1인 <b>ReLU(max(0, x))</b>가 표준입니다. 출력층에는 회귀=항등함수(손실 MSE), 이진분류=<b>Sigmoid</b>(Binary Cross-Entropy), 다중분류=<b>Softmax</b>(Categorical Cross-Entropy)를 씁니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '출력층 활성화 × 손실함수 100% 출제 매칭',
              text: '회귀 → 선형(항등) + MSE / 이진분류 → Sigmoid + Binary Cross-Entropy / 다중분류 → Softmax(합=1) + Categorical Cross-Entropy!'
            },
            glossary: [
              {
                term: '기울기 소실(Vanishing Gradient)',
                easy: '신경망이 깊어질수록 역전파되는 미분값(기울기)이 점점 0에 가까워져 입력층 근처 가중치가 전혀 학습되지 않는 현상입니다.',
                analogy: '100명이 일렬로 귓속말을 전할 때 매번 목소리가 1/4로 작아지면 첫 사람에게는 아무 소리도 안 들리는 현상입니다.',
                examTip: '원인: Sigmoid/Tanh의 작은 미분값. 해결책: ReLU 계열 활성화 함수, Batch Normalization, ResNet 잔차 연결.'
              },
              {
                term: '옵티마이저(Optimizer · SGD → Adam)',
                easy: '손실함수가 최소가 되는 가중치를 찾아 내려가는 최적화 알고리즘입니다.',
                analogy: '안개 낀 산에서 가장 낮은 골짜기를 찾아 내려갈 때 보폭(학습률)과 관성(모멘텀)을 조절하는 길잡이입니다.',
                examTip: '모멘텀(관성)과 RMSProp(적응적 학습률)의 장점을 결합한 <b>Adam</b>이 가장 널리 쓰이는 기본 옵티마이저입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'XOR 한계 → MLP(은닉층) + 오차역전파(연쇄법칙)로 비선형 문제 해결' },
              { type: 'add', text: '은닉층: ReLU(기울기 소실 방어, Dead ReLU는 Leaky ReLU 보완) / 출력층: Sigmoid·Softmax' }
            ],
            paper: '<b>원전 문헌:</b> Rumelhart, Hinton & Williams (1986), <i>Back-propagation</i> / Goodfellow et al. (2016), <i>Deep Learning</i>',
            hud: [
              { label: '은닉층 표준', value: 'ReLU (기울기 소실↓)', level: 'good' },
              { label: '다중분류 출력', value: 'Softmax + Cross-Entropy', level: 'good' },
              { label: '표준 옵티마이저', value: 'Adam (Momentum+RMSProp)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'in', x: 24, y: 75, w: 170, h: 255, tone: 'blue', title: '입력층 (Input)', sub: '피처 벡터 X 투입', badge: 'X1..Xp', badgeTone: 'blue', lines: ['• 가중합 z = Wx + b', '• 표준화 입력 권장'] },
                { id: 'hid', x: 230, y: 75, w: 185, h: 255, tone: 'violet', pulse: true, title: '은닉층 (Hidden)', sub: 'ReLU 활성화 함수', badge: 'NON-LINEAR', badgeTone: 'violet', lines: ['• ReLU: max(0, z)', '• Sigmoid 기울기 소실', '  문제를 혁신적 해결', '• 음수 죽음 → LeakyReLU'] },
                { id: 'out', x: 450, y: 75, w: 175, h: 255, tone: 'green', title: '출력층 (Output)', sub: '문제별 활성화 분기', badge: 'PREDICT', badgeTone: 'green', lines: ['• 회귀: 선형 (MSE)', '• 이진: Sigmoid', '• 다중: Softmax(합=1)'] },
                { id: 'bp', x: 655, y: 75, w: 140, h: 255, tone: 'amber', title: '손실 & 역전파', sub: 'Adam 가중치 갱신', badge: 'BACKPROP', badgeTone: 'amber', lines: ['• 손실 L 계산', '• 편미분 연쇄법칙', '• W ← W - η·∇L'] }
              ],
              wires: [
                { id: 'dl1', d: 'M 194 185 L 230 185', style: 'normal' },
                { id: 'dl2', d: 'M 415 185 L 450 185', style: 'normal' },
                { id: 'dl3', d: 'M 625 185 L 655 185', style: 'ok' },
                { id: 'dl4', d: 'M 655 280 L 415 280', style: 'warn', label: '오차 역전파(∇L)', labelX: 535, labelY: 266 }
              ],
              packets: [
                { wire: 'dl1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'dl2', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'dl3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'dl4', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'CNN · RNN/LSTM & 과적합 방지',
            badge: '아키텍처 & 규제',
            badgeTone: 'green',
            title: '이미지는 CNN(필터·풀링), 시퀀스는 RNN/LSTM/Transformer, 과적합은 Dropout으로 막습니다',
            body: '<p>비정형 데이터별 대표 딥러닝 구조는 필기 단골입니다. <span class="term">CNN(합성곱 신경망)</span>은 이미지의 공간 정보를 유지한 채 <b>합성곱(Convolution) 필터</b>로 특징 맵을 뽑고 <b>풀링(Pooling · Max Pooling)</b>으로 크기를 줄여 파라미터를 대폭 절감합니다. <span class="term">RNN(순환 신경망)</span>은 이전 시점 은닉 상태를 넘겨 시계열·텍스트를 처리하지만, 문장이 길어지면 앞 기억을 잊는 <b>장기 의존성 문제</b>가 있어 게이트(망각·입력·출력)를 단 <b>LSTM / GRU</b>와 셀프 어텐션 기반 <b>Transformer</b>로 발전했습니다.</p><p>딥러닝의 과적합 방지 4대 기술은 <b>드롭아웃(Dropout</b> — 학습 시 뉴런을 무작위로 꺼 공적응 방지), <b>배치 정규화(Batch Normalization)</b>, <b>조기 종료(Early Stopping</b> — 검증 오차 상승 시 중단), <b>데이터 증강(Augmentation)</b>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '드롭아웃(Dropout) 시험 함정!',
              text: '드롭아웃은 "학습(Training)할 때만" 뉴런을 무작위로 끄고, 실제 평가·추론(Inference)할 때는 모든 뉴런을 다 켠 상태에서 가중치 스케일만 맞춰 예측합니다!'
            },
            glossary: [
              {
                term: 'CNN 합성곱(Convolution) & 풀링(Pooling)',
                easy: '합성곱은 작은 돋보기(커널/필터)로 이미지를 훑어 윤곽·패턴을 찾고, 풀링은 핵심 대표값(최댓값 등)만 남겨 해상도를 줄이는 연산입니다.',
                analogy: '사진 전체를 1픽셀씩 외우지 않고, 귀·눈·코 특징 도장을 찍어낸 뒤(합성곱) 핵심 특징만 요약(풀링)하는 과정입니다.',
                examTip: '패딩(Padding)은 외곽 정보 손실 방지 및 출력 크기 유지, 스트라이드(Stride)는 필터 이동 보폭을 뜻합니다.'
              },
              {
                term: '배치 정규화(Batch Normalization)',
                easy: '각 층을 통과하는 미니배치 데이터의 분포를 평균 0, 분산 1로 정규화해 내부 공변량 변화를 줄이고 학습 속도와 안정성을 높이는 기법입니다.',
                analogy: '계주에서 다음 주자에게 바통을 넘기기 전에 매번 보폭과 속도를 일정하게 맞춰 주어 안정적으로 빨리 뛰게 만드는 장치입니다.',
                examTip: '기울기 소실 완화, 큰 학습률 허용, 약한 규제(과적합 완화) 효과를 동시에 얻습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'CNN(이미지: 합성곱+풀링+패딩) · RNN→LSTM/GRU(장기의존성 해결) · Transformer(어텐션)' },
              { type: 'add', text: '과적합 방지: Dropout(학습 시만 적용) · BatchNorm · Early Stopping · L1/L2 · Augmentation' }
            ],
            paper: '<b>원전 논문:</b> Srivastava et al. (2014), <i>Dropout</i> / Hochreiter & Schmidhuber (1997), <i>LSTM</i> / Vaswani et al. (2017), <i>Attention Is All You Need</i>',
            hud: [
              { label: '이미지 특화', value: 'CNN (합성곱 · 풀링)', level: 'good' },
              { label: '시퀀스 특화', value: 'LSTM · GRU · Transformer', level: 'good' },
              { label: '과적합 방어', value: 'Dropout · BatchNorm · 조기종료', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'cnn', x: 24, y: 36, w: 355, h: 170, tone: 'blue', title: 'CNN (이미지 · 공간 패턴)', sub: 'Convolution → ReLU → Pooling → FC', badge: 'VISION', badgeTone: 'blue', lines: ['• 필터(커널) 공유로 파라미터 수 대폭 감소', '• Max Pooling: 위치 이동 불변성 + 차원 축소', '• 패딩(Padding): 테두리 손실 방지 / 스트라이드: 보폭'] },
                { id: 'rnn', x: 435, y: 36, w: 355, h: 170, tone: 'violet', title: 'RNN · LSTM · Transformer (시퀀스)', sub: '텍스트 · 음성 · 시계열 순서 처리', badge: 'SEQUENCE', badgeTone: 'violet', lines: ['• 기본 RNN: 길어지면 장기 의존성·기울기 소실', '• LSTM(3게이트) / GRU(2게이트): 장기 기억 보존', '• Transformer: 순차 제거, 셀프 어텐션 병렬 처리'] },
                { id: 'reg', x: 55, y: 245, w: 710, h: 145, tone: 'green', pulse: true, title: '딥러닝 과적합 방지 4대 핵심 장치 (필기 3과목 최빈출)', sub: '훈련 정확도만 100%고 검증 오차가 치솟을 때 즉시 처방', badge: 'REGULARIZATION', badgeTone: 'green', lines: ['1. Dropout: 학습 시 뉴런 무작위 비활성화 (추론 시엔 전체 사용!) → 앙상블과 유사한 효과', '2. Early Stopping: 검증 손실(Val Loss)이 더 이상 줄지 않고 반등하면 즉시 학습 중단', '3. Batch Normalization(층별 분포 정규화)  |  4. Data Augmentation(회전·반전 등 훈련 데이터 증강)'] }
              ],
              wires: [
                { id: 'ar_1', d: 'M 201 206 L 300 245', style: 'normal' },
                { id: 'ar_2', d: 'M 612 206 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'ar_1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'ar_2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
