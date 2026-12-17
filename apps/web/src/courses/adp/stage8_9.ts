import type { CourseModule } from '@diagram-hub/shared';

export const adpStage8_9: CourseModule[] = [
  {
    id: 'adp-m8',
    code: 'Stage 8',
    title: '[실기 심화 2] ML 튜닝 · Stacking · SHAP 해석',
    color: '#db2777',
    lessons: [
      {
        id: 'adp-8-1-model-benchmark-stacking',
        unit: '8-1',
        title: '3종 이상 모델 비교 전략(Baseline → Tree Ensemble → Stacking/Voting)',
        subtitle: '같은 계열 트리만 3개 돌리면 감점! 선형·배깅·부스팅 이질적 조합과 OOF 스태킹으로 성능과 논리를 동시 확보',
        tags: [
          { text: '모델 비교', tone: 'blue' },
          { text: 'Stacking · Voting', tone: 'violet' }
        ],
        goals: [
          '서로 다른 학습 원리를 가진 3~4개 후보 모델(선형/규제 · 배깅 RF · 부스팅 XGB/LGBM · MLP/SVM) 선정 근거 수립',
          'Hard Voting vs Soft Voting(확률 평균, ROC-AUC/F1 우수)과 Stacking(OOF 기반 메타 학습) 비교',
          '성능(점수)뿐 아니라 학습/추론 속도 · 해석력 · 과적합 간극(Train-Val Gap)까지 비교표로 제시하는 방법 체득'
        ],
        legend: [
          { kind: 'data', label: '이질적 Base 모델' },
          { kind: 'signal', label: 'OOF 메타 결합' },
          { kind: 'ok', label: '최종 챔피언 선정' }
        ],
        steps: [
          {
            short: '이질적 3~4종 모델 비교 & 선정 논리',
            badge: '모델링 전략',
            badgeTone: 'blue',
            title: 'RandomForest·ExtraTrees·DecisionTree 3개만 비교하지 마세요 — 서로 다른 계열을 섞어야 다양성과 가산점이 생깁니다',
            body: '<p>ADP 실기 문제에는 보통 <i>"3가지 이상의 머신러닝 알고리즘을 적용하여 성능을 비교하고 최종 모델을 선정하시오"</i>라는 조건이 주어집니다. 가장 이상적인 4종 조합은 ① <b>선형 베이스라인</b>(분류: <code>LogisticRegression</code> / 회귀: <code>Ridge·Lasso</code> — 해석력 기준선), ② <b>배깅 트리</b>(<code>RandomForest</code> — 안정적 분산 감소), ③ <b>부스팅 트리</b>(<code>XGBoost</code> 또는 <code>LightGBM</code> — 비선형 고성능), ④ <b>커널/신경망 또는 앙상블 결합</b>(<code>SVM/MLP</code> 또는 <code>Voting/Stacking</code>)입니다.</p><p>최종 모델 선정 시 <b>단순히 Test 점수가 0.002 높은 모델</b>을 무조건 뽑기보다, <b>CV 평균 ± 표준편차, Train-Val 과적합 격차, 추론 속도, 변수 해석 용이성</b>을 4열 비교표로 정리해 합리적 선택 근거를 제시하면 만점에 도달합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '모델 다양성(Diversity)이 앙상블 성능의 엔진입니다',
              text: '선형 모델(전역 선형 경계) + 랜덤포레스트(축 수직 계단 분할) + 부스팅(순차 잔차 보정)은 서로 틀리는 데이터 샘플이 달라, 이들을 결합(Soft Voting / Stacking)할 때 오차가 상쇄되어 단일 모델보다 높은 일반화 성능을 냅니다.'
            },
            glossary: [
              {
                term: '베이스라인 모델(Baseline Model)',
                easy: '복잡한 튜닝이나 앙상블을 적용하기 전, 단순하고 빠른 기본 모델(예: Logistic/Ridge/Dummy)로 먼저 찍어두는 기준 점수입니다.',
                analogy: '신제품 운동화 성능을 입증하려면 먼저 기존 기본 운동화로 달린 기록(베이스라인)이 있어야 몇 초 빨라졌는지 말할 수 있는 것과 같습니다.',
                examTip: 'ADP 리포트에서 "선형 베이스라인(F1=0.71) 대비 피처 엔지니어링 + 튜닝 LGBM(F1=0.84)으로 +0.13p 개선"처럼 증분을 수치로 적으세요.'
              },
              {
                term: '과적합 간극(Train-Validation Gap)',
                easy: '훈련셋 점수와 검증셋(CV) 점수의 차이로, 예컨대 Train F1=0.99인데 Val F1=0.78이면 모델이 훈련 데이터를 외워버린 심각한 과적합 상태입니다.',
                analogy: '집에서 푼 연습문제는 100점인데 시험장 모의고사는 78점이라면 실전 응용력이 부족한 상태입니다.',
                examTip: 'cross_validate(..., return_train_score=True)를 켜서 비교표에 Train과 Val 점수를 나란히 출력하면 과적합 진단 배점을 자동 획득합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '이질적 4계열 모델 조합(선형 베이스라인 · 배깅 RF · 부스팅 XGB/LGBM · 결합 Voting/Stacking)' },
              { type: 'add', text: '성능·표준편차·과적합 격차·해석력 4축 챔피언 선정 비교표 기준 확립' }
            ],
            paper: '<b>핵심 교과서:</b> Hastie, Tibshirani & Friedman (2009), <i>The Elements of Statistical Learning (ESL 2nd ed.)</i> Ch. 16',
            hud: [
              { label: '모델 구성', value: '선형 + 배깅 + 부스팅 (+결합)', level: 'good' },
              { label: '비교 지표', value: 'CV Mean ± Std + Train Gap', level: 'good' },
              { label: '감점 주의', value: '단일 계열만 3종 나열 금지', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 22, y: 42, w: 175, h: 175, tone: 'blue', title: '1. 선형 베이스라인', sub: 'Logistic / Ridge / Lasso', badge: '기준선 · 해석↑', badgeTone: 'blue', lines: ['• 스케일링 필수', '• 계수/오즈비 직관적', '• 비선형 패턴 한계'] },
                { id: 'm2', x: 218, y: 42, w: 178, h: 175, tone: 'violet', title: '2. 배깅 (RF)', sub: 'RandomForest', badge: '저분산 · 안정', badgeTone: 'violet', lines: ['• 튜닝 적어도 강건', '• 이상치·다중공선성 강함', '• OOB 자체 검증 가능'] },
                { id: 'm3', x: 416, y: 42, w: 178, h: 175, tone: 'green', pulse: true, title: '3. 부스팅', sub: 'XGBoost / LightGBM', badge: '최고 정형 성능', badgeTone: 'green', lines: ['• 잔차 순차 학습(저편향)', '• 비선형·상호작용 최강', '• 과적합 튜닝·EarlyStop'] },
                { id: 'm4', x: 614, y: 42, w: 178, h: 175, tone: 'amber', title: '4. 앙상블 결합', sub: 'Soft Voting / Stacking', badge: '이질 결합 시너지', badgeTone: 'amber', lines: ['• 서로 다른 오차 상쇄', '• 확률 평균(Soft Voting)', '• OOF 메타학습(Stacking)'] },
                { id: 'tbl', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '최종 챔피언 선정 4대 기준표 (단순 1등 점수만 보지 않는다!)', sub: '① CV 평균 점수 (주 지표: F1/ROC-AUC/RMSE)  |  ② Fold 간 표준편차(안정성)  |  ③ Train-Val 격차(과적합)  |  ④ 속도·해석력', lines: ['• 예: "Stacking(0.852)과 튜닝 LGBM(0.849)의 차이가 0.003에 불과하므로 추론 속도와 SHAP 해석력이 우월한 LGBM을 최종 선정"'] }
              ],
              wires: [
                { id: 'w1', d: 'M 110 217 L 200 266', style: 'normal' },
                { id: 'w2', d: 'M 307 217 L 340 266', style: 'normal' },
                { id: 'w3', d: 'M 505 217 L 480 266', style: 'ok' },
                { id: 'w4', d: 'M 703 217 L 620 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'Soft Voting vs Stacking(OOF) 실전 구현',
            badge: '고급 앙상블',
            badgeTone: 'violet',
            title: '단순 다수결(Hard)보다 확률 평균(Soft Voting)이, 가중치를 데이터로 학습하면 Stacking이 더 정교합니다',
            body: '<p>이질적 Base 모델 3종(예: <code>Logistic</code> + <code>RandomForest</code> + <code>LightGBM</code>)을 결합하는 방법은 두 가지입니다. ① <b>Voting</b>: 각 모델의 최종 클래스 투표(Hard Voting)보다 예측 확률 <code>predict_proba()</code>을 가중 평균내는 <span class="term">Soft Voting</span>이 모델의 확신도(0.95 vs 0.51)를 반영해 ROC-AUC와 F1이 일관되게 높습니다.</p><p>② <span class="term">Stacking</span>(<code>StackingClassifier</code> / <code>StackingRegressor</code>): 3개 Base 모델이 <b>5-Fold Out-of-Fold(OOF)</b>로 생성한 검증 예측 확률(3개 컬럼)을 입력받아, 최종 <b>메타 모델(<code>final_estimator</code>: 과적합 방지를 위해 단순한 <code>LogisticRegression</code> 또는 <code>RidgeCV</code> 권장!)</b>이 최적 결합 가중치를 학습합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Stacking 메타 모델은 반드시 단순한 선형 모델로 두세요!',
              text: '메타 모델(final_estimator)에 또 복잡한 XGBoost를 넣으면 Base 모델들의 예측값에 과적합해 테스트 성능이 떨어집니다. 메타 모델은 LogisticRegression(분류) 또는 RidgeCV(회귀)가 정석입니다!'
            },
            glossary: [
              {
                term: 'Hard Voting vs Soft Voting',
                easy: 'Hard Voting은 3개 모델이 낸 0/1 표를 다수결로 뽑고, Soft Voting은 각 모델이 낸 양성 확률(예: 0.45, 0.48, 0.96 → 평균 0.63)을 평균 내어 판정합니다.',
                analogy: 'Hard는 심사위원 3명의 O/X 거수 투표이고, Soft는 심사위원 3명의 100점 만점 점수 평균으로 훨씬 세밀한 확신도를 반영합니다.',
                examTip: 'Soft Voting을 쓰려면 모든 Base 모델이 <code>predict_proba()</code>를 지원해야 합니다(SVC는 반드시 <code>probability=True</code> 옵션 필요).'
              },
              {
                term: 'Out-of-Fold(OOF) 예측',
                easy: '5-Fold CV에서 각 폴드의 모델이 자신이 학습하지 않은 1/5 검증 조각에 대해서만 예측한 값을 모아 전체 훈련셋 길이의 누수 없는 예측 벡터를 만드는 기법입니다.',
                analogy: '5개 모의고사 시험을 돌아가며 치되, 자기가 공부한 답안지가 아니라 처음 보는 문제로만 성적표를 채워 메타 모델에 넘기는 공정한 방식입니다.',
                examTip: 'sklearn <code>StackingClassifier(estimators=..., final_estimator=LogisticRegression(), cv=5)</code>가 내부에서 OOF를 자동 처리합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Hard vs Soft Voting(확률 평균 · SVC probability=True 주의) 비교' },
              { type: 'add', text: 'Stacking OOF 생성 원리 및 단순 선형 메타 모델(Logistic/Ridge) 선택 기준' }
            ],
            paper: '<b>핵심 원전:</b> David H. Wolpert (1992), <i>Stacked Generalization</i> (Neural Networks); Scikit-learn Ensemble User Guide',
            hud: [
              { label: 'Voting 추천', value: 'voting="soft" (확률 평균)', level: 'good' },
              { label: 'Stacking 메타', value: '단순 선형(Logistic/Ridge)', level: 'good' },
              { label: '누수 방지', value: '내부 cv=5 OOF 자동 생성', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'x', x: 24, y: 120, w: 145, h: 150, tone: 'blue', title: 'X_train', sub: '5-Fold 분할', lines: ['• 이질 Base 모델', '• 각각 OOF 생성'] },
                { id: 'b1', x: 210, y: 40, w: 195, h: 86, tone: 'blue', title: 'Base 1 · Logistic', sub: '선형 확률 → OOF_1' },
                { id: 'b2', x: 210, y: 148, w: 195, h: 86, tone: 'violet', title: 'Base 2 · RandomForest', sub: '배깅 확률 → OOF_2' },
                { id: 'b3', x: 210, y: 256, w: 195, h: 86, tone: 'green', title: 'Base 3 · LightGBM', sub: '부스팅 확률 → OOF_3' },
                { id: 'oof', x: 445, y: 112, w: 145, h: 155, tone: 'amber', title: '메타 피처 행렬', sub: '[OOF_1, 2, 3]', badge: '누수 0%', badgeTone: 'amber', lines: ['• 3열 확률 벡터', '• X_test는 평균'] },
                { id: 'meta', x: 625, y: 112, w: 168, h: 155, tone: 'green', pulse: true, title: 'Meta Learner', sub: 'Logistic / Ridge', badge: '최종 예측', badgeTone: 'green', lines: ['• 단순 선형 결합', '• 모델별 가중치 학습', '• 과적합 최소화'] }
              ],
              wires: [
                { id: 'w1', d: 'M 169 160 L 210 83', style: 'normal' },
                { id: 'w2', d: 'M 169 195 L 210 191', style: 'normal' },
                { id: 'w3', d: 'M 169 230 L 210 299', style: 'normal' },
                { id: 'w4', d: 'M 405 83 L 445 155', style: 'ok' },
                { id: 'w5', d: 'M 405 191 L 445 190', style: 'ok' },
                { id: 'w6', d: 'M 405 299 L 445 225', style: 'ok' },
                { id: 'w7', d: 'M 590 190 L 625 190', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w5', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w7', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-8-2-cv-tuning',
        unit: '8-2',
        title: '교차검증(StratifiedKFold · GroupKFold · TimeSeriesSplit) & 하이퍼파라미터 튜닝',
        subtitle: '데이터 구조에 맞는 4대 교차검증 선택과 Grid · Random · Bayesian(Optuna) 탐색 효율 극대화',
        tags: [
          { text: '교차검증', tone: 'blue' },
          { text: '튜닝 전략', tone: 'mint' }
        ],
        goals: [
          '데이터 유형별 교차검증 분할기 선택(일반 KFold · 불균형 StratifiedKFold · 동일 개체 GroupKFold · 시계열 TimeSeriesSplit)',
          'TimeSeriesSplit(확장 윈도우 Walk-Forward)이 시계열 데이터에서 무작위 K-Fold를 대체해야 하는 이유 완벽 이해',
          'GridSearchCV · RandomizedSearchCV · HalvingGridSearchCV / Optuna의 탐색 효율 비교 및 실기 시간 통제법 마스터'
        ],
        legend: [
          { kind: 'data', label: '과거/훈련 폴드' },
          { kind: 'signal', label: '검증 폴드 평가' },
          { kind: 'ok', label: '최적 파라미터 수렴' }
        ],
        steps: [
          {
            short: '데이터 구조별 4대 교차검증(TimeSeriesSplit 핵심)',
            badge: '검증 설계',
            badgeTone: 'blue',
            title: '시계열이나 환자/고객 반복 데이터에 일반 K-Fold를 쓰면 미래 정보와 동일인 정보가 새어 나갑니다',
            body: '<p>모든 데이터에 무조건 <code>KFold(5)</code>를 쓰면 숨은 누수가 터집니다. 데이터 구조에 따라 4대 분할기를 정확히 선택해야 합니다: ① <b><code>KFold</code></b>: 독립적인 회귀 데이터, ② <span class="term"><code>StratifiedKFold</code></span>: 분류(특히 불균형) 데이터에서 모든 폴드의 클래스 비율을 동일하게 유지, ③ <b><code>GroupKFold</code></b>: 같은 고객·환자·공장의 여러 행이 Train과 Val에 동시에 들어가지 않도록 그룹 단위 분리(예: 환자 ID별 분리).</p><p>④ <span class="term"><code>TimeSeriesSplit</code></span>: 시간 순서가 있는 데이터에서 무작위 셔플을 하면 미래(2025년) 데이터로 과거(2024년)를 맞추는 치명적 미래 누수가 발생합니다. <code>TimeSeriesSplit</code>은 <b>항상 과거 데이터로만 학습하고 직후 미래 구간을 검증하는 확장 윈도우(Expanding Window)</b> 방식으로 시계열 ML 성능을 정직하게 측정합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'ADP 실기 가산점 팁: GroupKFold와 TimeSeriesSplit 언급!',
              text: '데이터에 날짜 컬럼이나 고객ID 중복 행이 보이면 "시간 순서(또는 동일 ID)에 따른 데이터 누수를 막기 위해 일반 K-Fold 대신 TimeSeriesSplit(또는 GroupKFold)을 적용했다"고 명시하면 실무급 검증 역량으로 인정받습니다.'
            },
            glossary: [
              {
                term: 'TimeSeriesSplit (시계열 교차검증)',
                easy: '시간 순서를 절대 섞지 않고 Fold 1(1~3월 학습→4월 검증), Fold 2(1~4월 학습→5월 검증), Fold 3(1~5월 학습→6월 검증)처럼 과거로만 미래를 평가하는 분할기입니다.',
                analogy: '내일 주가를 맞히는 모의투자에서 절대 내일 신문을 미리 보지 않고 오직 어제까지의 뉴스로만 매일 실전 테스트하는 백테스팅과 같습니다.',
                examTip: '<code>TimeSeriesSplit(n_splits=5, gap=0)</code>에서 <code>gap</code> 옵션을 주면 훈련 끝과 검증 시작 사이에 안전 완충 기간을 둘 수 있습니다.'
              },
              {
                term: 'StratifiedKFold (층화 K-폴드)',
                easy: '분류 문제에서 각 폴드마다 양성/음성 클래스 비율이 원본 데이터와 똑같이 유지되도록 나누는 표준 교차검증 방식입니다.',
                analogy: '양성 환자가 5%뿐인 데이터에서 운 나쁘게 어떤 검증 폴드에 양성 환자가 0명 들어가는 참사를 원천 방지합니다.',
                examTip: '회귀 문제에서 연속형 타깃 Y가 심하게 치우쳐 있으면 Y를 <code>pd.qcut</code>으로 5~10개 구간화한 뒤 StratifiedKFold를 적용하는 고급 기법도 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '4대 교차검증(KFold · StratifiedKFold · GroupKFold · TimeSeriesSplit) 선택 지도 완성' },
              { type: 'add', text: '시계열/반복 개체 데이터에서 무작위 분할 시 발생하는 미래·개체 누수 차단' }
            ],
            paper: '<b>핵심 교과서:</b> Hyndman & Athanasopoulos (2021), <i>FPP3</i> Ch. 5.10 (Time Series Cross-Validation); Scikit-learn Cross-Validation Guide',
            hud: [
              { label: '불균형 분류', value: 'StratifiedKFold(n_splits=5)', level: 'good' },
              { label: '시계열 ML', value: 'TimeSeriesSplit (미래 차단)', level: 'good' },
              { label: '동일 ID 반복', value: 'GroupKFold (그룹 단위 분리)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'sf', x: 24, y: 40, w: 365, h: 165, tone: 'blue', title: 'StratifiedKFold (불균형 분류 표준)', sub: '모든 Fold에 양성/음성 비율(예: 10:90) 균등 보존', badge: '분류 필수', badgeTone: 'blue', lines: ['• Fold 1: [Val 10%] | Train 90%', '• Fold 2: Train | [Val 10%] | Train', '• 소수 클래스 누락 없이 안정적 F1 평가'] },
                { id: 'gk', x: 422, y: 40, w: 368, h: 165, tone: 'violet', title: 'GroupKFold (동일 고객/환자/매장 분리)', sub: '같은 Group ID는 Train과 Val에 절대 동시 존재 X', badge: '개체 누수 차단', badgeTone: 'violet', lines: ['• 예: 환자 A의 10개 진료기록 → 전부 Train 또는 Val', '• 새로운 미지의 고객에 대한 진짜 일반화력 평가'] },
                { id: 'ts', x: 24, y: 230, w: 766, h: 156, tone: 'green', pulse: true, title: 'TimeSeriesSplit (시계열 Expanding Window — 과거 → 미래 단방향 검증)', sub: '무작위 셔플 절대 금지! 시간 t 이전 데이터로만 학습(fit)하고 t 이후 구간을 평가(score)', badge: '시계열 ML 필수', badgeTone: 'green', lines: ['• Split 1: [Train: T1~T2] ──→ [Val: T3]          |   • Split 2: [Train: T1~T3] ──→ [Val: T4]', '• Split 3: [Train: T1~T4] ──→ [Val: T5]          |   • Split 4: [Train: T1~T5] ──→ [Val: T6]', '• 고정 창 크기를 원하면 max_train_size 옵션 지정(Rolling/Sliding Window 전환 가능)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 206 205 L 206 230', style: 'normal' },
                { id: 'w2', d: 'M 606 205 L 606 230', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'Grid vs Random vs Bayesian(Optuna) 튜닝 전략',
            badge: '효율 튜닝',
            badgeTone: 'green',
            title: '시험장에서 500개 조합 GridSearch 돌리다 시간 날리지 마세요 — RandomizedSearch로 20회 만에 99% 지점을 찾습니다',
            body: '<p>하이퍼파라미터 튜닝에는 3대 탐색 전략이 있습니다. ① <b><code>GridSearchCV</code></b>: 지정한 모든 격자 조합을 전수 탐색(조합이 20~30개 이하일 때만 적합; 파라미터 5개×4후보×5폴드 = 5,120회 학습으로 시험장 시간 초과!). ② <span class="term"><code>RandomizedSearchCV</code></span>: 확률 분포에서 <code>n_iter=20~30</code>개 조합만 무작위 샘플링 — Bergstra & Bengio(2012) 논문에 따르면 중요 파라미터가 일부에 집중된 ML에서는 <b>Random Search가 같은 시간 안에 Grid보다 훨씬 넓은 값을 훑어 우수</b>합니다.</p><p>③ <b>베이지안 최적화(Optuna · TPE)</b>: 이전 탐색 결과를 반영해 유망한 영역에 집중 탐색합니다. 시험장에서는 <b>1단계 RandomizedSearchCV(넓은 범위 25회) → 2단계 좁은 범위 GridSearchCV(또는 Early Stopping 보정)</b> 2단 전략이 시간 대비 최고 효율입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '부스팅 튜닝 황금 순서 (다 건드리지 말고 핵심 4개만!)',
              text: '① max_depth / num_leaves (트리 복잡도 제어 — 가장 큰 영향!), ② min_child_samples / min_child_weight (리프 최소 표본 — 과적합 억제), ③ subsample & colsample_bytree (0.7~0.9 무작위성), ④ learning_rate(0.03~0.1) + n_estimators.'
            },
            glossary: [
              {
                term: 'RandomizedSearchCV vs GridSearchCV',
                easy: 'GridSearch는 바둑판 교차점을 빠짐없이 다 찌르는 전수 탐색이고, RandomizedSearch는 정해진 횟수(n_iter)만큼 무작위 좌표를 찔러 중요 축의 더 다양한 값을 빠르게 탐색합니다.',
                analogy: '넓은 보물섬에서 1m 간격으로 다 파는 것(Grid)보다, 탐지기로 핵심 구역을 무작위 30곳 빠르게 찌르고(Random) 반응 온 곳만 집중 파는 전략이 훨씬 빠릅니다.',
                examTip: '시험장 실행 시간이 2분을 넘기지 않도록 <code>n_iter=20</code>, <code>cv=3~5</code>, <code>scoring="f1"</code>(문제 평가 지표 일치!)으로 통제하세요.'
              },
              {
                term: '베이지안 최적화(Bayesian Optimization · TPE)',
                easy: '이전 시도들의 하이퍼파라미터와 검증 점수 기록을 바탕으로 확률 대리모형(Surrogate)을 업데이트하며 "다음에 가장 점수가 높을 것 같은 지점"을 지능적으로 고르는 탐색법입니다.',
                analogy: '무작정 눈감고 다트를 던지지 않고, 이전 화살이 꽂힌 점수를 보고 과녁 중심으로 조준을 계속 수정하며 쏘는 스마트 사수입니다.',
                examTip: '시험장에 Optuna가 설치되어 있다면 활용하되, 미설치 환경에서도 100% 작동하는 sklearn <code>RandomizedSearchCV</code>를 기본 무기로 준비하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'GridSearchCV · RandomizedSearchCV · Bayesian(Optuna) 효율 비교 및 2단계 실기 튜닝 루틴' },
              { type: 'add', text: '부스팅 핵심 4대 하이퍼파라미터(깊이·최소표본·서브샘플·학습률) 우선순위 정리' }
            ],
            paper: '<b>핵심 논문:</b> James Bergstra & Yoshua Bengio (2012), <i>Random Search for Hyper-Parameter Optimization</i> (JMLR)',
            hud: [
              { label: '실기 시간관리', value: 'RandomizedSearch(n_iter=20~30)', level: 'good' },
              { label: '튜닝 1순위', value: 'max_depth · num_leaves', level: 'neutral' },
              { label: 'scoring 주의', value: '문제 요구 지표(f1/neg_rmse) 일치', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'g', x: 24, y: 42, w: 235, h: 175, tone: 'amber', title: 'GridSearchCV (격자 전수)', sub: '모든 조합 Π(후보수) 실행', badge: '시간 폭발 주의', badgeTone: 'amber', lines: ['• 좁은 범위 정밀 탐색용', '• 중요치 않은 축에 시간 낭비', '• 실기에서는 <= 30조합 권장'] },
                { id: 'r', x: 292, y: 42, w: 235, h: 175, tone: 'green', pulse: true, title: 'RandomizedSearchCV', sub: '고정 예산 n_iter=20~30', badge: '실기 최강 가성비', badgeTone: 'green', lines: ['• 모든 축에서 고유값 다양 탐색', '• 실행 시간 예측·통제 완벽', '• sklearn 내장 (미설치 위험 0)'] },
                { id: 'b', x: 560, y: 42, w: 232, h: 175, tone: 'violet', title: 'Bayesian (Optuna/TPE)', sub: '이전 결과 학습 → 지능 탐색', badge: '고차원 효율↑', badgeTone: 'violet', lines: ['• 획득함수(EI/TPE)로 다음점 선택', '• Pruning으로 저성능 조기 중단', '• 환경 설치 여부 사전 확인'] },
                { id: 'sc', x: 55, y: 266, w: 710, h: 118, tone: 'blue', title: '실기 실수 1순위: GridSearchCV의 scoring 문자열! (회귀 오차는 "neg_" 접두사 필수)', sub: '회귀 RMSE = "neg_root_mean_squared_error"  |  분류 = "f1" / "f1_macro" / "roc_auc" / "average_precision"', lines: ['• 이유: sklearn 탐색기는 점수가 "클수록 좋다"고 가정하므로, 작을수록 좋은 RMSE/MAE에 음수(-)를 붙여 최대화함!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'ok', label: '효율↑', labelX: 275, labelY: 114 },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok', label: '지능화', labelX: 543, labelY: 114 },
                { id: 'w3', d: 'M 410 217 L 410 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-8-3-shap-xai',
        unit: '8-3',
        title: 'Feature Importance · Permutation Importance & SHAP(TreeExplainer) 해석',
        subtitle: '블랙박스 앙상블을 투명하게 열어 "어떤 변수가, 어느 방향(+/-)으로, 왜 이 예측을 만들었는지" 설명하는 XAI 실전',
        tags: [
          { text: 'XAI · SHAP', tone: 'violet' },
          { text: '비즈니스 해석', tone: 'mint' }
        ],
        goals: [
          'MDI(트리 기본 feature_importances_)의 고카디널리티·수치형 편향 한계와 Permutation Importance의 장점 이해',
          'SHAP(SHapley Additive exPlanations: 게임이론 섀플리 값)의 전역(Summary/Beeswarm) + 국소(Waterfall/Force) 해석법 마스터',
          'PDP(부분의존도)와 SHAP을 결합해 방향성(+/-)과 비선형 임계 구간을 비즈니스 액션으로 번역하는 리포트 기술 습득'
        ],
        legend: [
          { kind: 'data', label: '모델·검증셋 입력' },
          { kind: 'signal', label: '섀플리 기여도 분해' },
          { kind: 'ok', label: '방향성·액션 도출' }
        ],
        steps: [
          {
            short: 'MDI 한계 vs Permutation Importance & PDP',
            badge: '해석 가능성(XAI)',
            badgeTone: 'blue',
            title: '트리 기본 중요도(MDI)는 "방향(+/-)"을 모르고 연속형 변수를 편애합니다 — Permutation과 PDP로 보완하세요',
            body: '<p>트리의 기본 <code>model.feature_importances_</code>(MDI: 불순도 감소 평균)는 ① <b>훈련셋 기준</b>이라 과적합 변수가 높게 뜰 수 있고, ② 고유값이 많은 연속형/고카디널리티 변수를 과대평가하며, ③ 변수가 클수록 타깃이 <b>올라가는지(+) 내려가는지(-) 방향을 전혀 알려주지 못합니다</b>.</p><p>이를 보완하는 모델 불문(Model-Agnostic) 2종 기법: ① <span class="term">Permutation Importance</span>(<code>sklearn.inspection.permutation_importance</code>): <b>검증셋(X_val/X_test)</b>에서 특정 변수 1개 열의 값만 무작위로 뒤섞었을 때 <b>모델 점수가 얼마나 추락하는지</b>를 재어 진짜 예측 기여도를 공정하게 평가합니다. ② <b>PDP(부분의존도, <code>PartialDependenceDisplay</code>)</b>: 다른 변수를 평균화하고 특정 변수 값을 변화시킬 때 예측 확률이 어떻게 꺾이는지(방향성·비선형 변곡점) 시각화합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '시험장 오프라인 환경에서 shap 패키지가 없다면?',
              text: '시험장 환경에 shap가 미설치된 경우에도 scikit-learn 내장 permutation_importance()와 PartialDependenceDisplay.from_estimator()는 100% 작동하므로 최고의 XAI 대체 카드입니다!'
            },
            glossary: [
              {
                term: 'Permutation Importance (순열 중요도)',
                easy: '검증 데이터에서 특정 변수 1개의 값들을 무작위 셔플해 망가뜨렸을 때 모델 성능(F1/RMSE)이 크게 떨어질수록 그 변수가 진짜 중요하다고 판정하는 기법입니다.',
                analogy: '축구팀에서 특정 선수 1명의 눈을 가렸을 때 팀 승률이 얼마나 곤두박질치는지로 그 선수의 진짜 공헌도를 재는 공정한 테스트입니다.',
                examTip: '주의: 두 변수가 매우 강한 상관(r=0.95)이면 하나를 섞어도 다른 변수가 대신 커버해 둘 다 순열 중요도가 낮게 나올 수 있습니다 → 상관행렬과 함께 해석!'
              },
              {
                term: 'PDP(Partial Dependence Plot · 부분의존도)',
                easy: '특정 변수 X가 커질 때 모델의 평균 예측값이 올라가는지, 내려가는지, 혹은 특정 임계값(예: 연체 2회 이상)에서 급격히 치솟는지 곡선으로 보여주는 그래프입니다.',
                analogy: '단순히 "나이가 중요하다"를 넘어 "나이가 45세를 넘는 순간 이탈 확률이 12%에서 38%로 급등한다"는 구체적 임계점을 찾는 그래프입니다.',
                examTip: 'ADP 실기 리포트에서 변수 중요도 막대만 붙이지 말고 상위 2개 변수의 PDP 방향성까지 언급하면 완벽한 비즈니스 제언이 됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'MDI(기본 중요도) 3대 한계 vs Permutation Importance(검증셋 공정 평가) 비교' },
              { type: 'add', text: 'PDP(PartialDependenceDisplay)로 변수 방향성(+/-) 및 비선형 임계점 도출' }
            ],
            paper: '<b>핵심 교과서:</b> Christoph Molnar (2022), <i>Interpretable Machine Learning</i>; Breiman (2001) Permutation Importance',
            hud: [
              { label: 'MDI 한계', value: '훈련셋 편향 · 방향(+/-) 부재', level: 'warn' },
              { label: '순열 중요도', value: '검증셋 셔플 → 공정 기여도', level: 'good' },
              { label: '방향성 확인', value: 'PDP / ICE 곡선으로 시각화', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'mdi', x: 24, y: 42, w: 235, h: 175, tone: 'amber', title: '1. MDI (기본 중요도)', sub: 'model.feature_importances_', badge: '빠르나 편향 주의', badgeTone: 'amber', lines: ['• 훈련셋 분기 불순도 합산', '• 연속형·고카디널리티 과대', '• +/- 방향 정보 전혀 없음'] },
                { id: 'perm', x: 292, y: 42, w: 235, h: 175, tone: 'blue', title: '2. Permutation Importance', sub: '검증셋 열 셔플 → 성능 하락폭', badge: '모델 불문 · 공정', badgeTone: 'blue', lines: ['• 모든 모델(SVM/Stacking) 적용', '• 검증셋 일반화 기여도 측정', '• 음수면 오히려 방해(잡음) 변수'] },
                { id: 'pdp', x: 560, y: 42, w: 232, h: 175, tone: 'green', pulse: true, title: '3. PDP & ICE 곡선', sub: 'PartialDependenceDisplay', badge: '방향 · 임계점', badgeTone: 'green', lines: ['• X 증가 시 예측 상승/하락 확인', '• 비선형 꺾임 구간(임계치) 포착', '• 비즈니스 정책 기준선 도출'] },
                { id: 'code', x: 55, y: 266, w: 710, h: 118, tone: 'neutral', title: 'scikit-learn 내장 XAI 2줄 코드 (오프라인 시험장 100% 보장)', sub: 'r = permutation_importance(best_pipe, X_test, y_test, n_repeats=10, scoring="f1", random_state=42)', lines: ['• from sklearn.inspection import PartialDependenceDisplay; PartialDependenceDisplay.from_estimator(best_pipe, X_test, ["top_col1", "top_col2"])'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'ok', label: '보완', labelX: 275, labelY: 114 },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok', label: '+방향', labelX: 543, labelY: 114 },
                { id: 'w3', d: 'M 410 217 L 410 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'SHAP(섀플리 값) 전역 & 국소(개별 고객) 해석',
            badge: 'XAI 최강자',
            badgeTone: 'violet',
            title: 'SHAP는 "기준 예측값(평균) + 각 변수별 기여도 합 = 최종 예측값"으로 개별 고객 1명의 예측 이유까지 정확히 분해합니다',
            body: '<p><span class="term">SHAP(SHapley Additive exPlanations)</span>은 협력 게임이론의 <b>섀플리 값(Shapley Value)</b>을 머신러닝에 적용해, 모든 변수 조합에서의 한계 기여도를 공정하게 가중 평균낸 현대 XAI의 황금 표준입니다. 결정적 장점은 <b>가법성(Additivity)</b>: <code>f(x) = E[f(X)] (기준값) + φ₁ + φ₂ + … + φₚ</code>로 정확히 합산됩니다.</p><p>트리 앙상블(RF·XGB·LGBM)에는 다항시간 초고속 연산인 <b><code>shap.TreeExplainer(model)</code></b>을 사용합니다. ① <b>전역 해석(Beeswarm Summary Plot)</b>: Y축은 중요도 순위, X축은 SHAP 값(+/- 방향), 점 색상은 원본 변수 크기(빨강=높음, 파랑=낮음)를 한 장에 압축해 보여줍니다. ② <b>국소 해석(Waterfall Plot)</b>: 특정 고객 1명이 왜 이탈 확률 82%로 예측됐는지 변수별 밀고 당긴 기여도를 계단식으로 설명합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'SHAP Beeswarm(Summary Plot) 5초 판독 공식',
              text: '맨 위 변수에서 "빨간 점(값이 큰 데이터)들이 오른쪽(SHAP > 0)에 몰려 있으면 양(+)의 영향(값이 클수록 이탈 확률↑)", "빨간 점들이 왼쪽(SHAP < 0)에 몰려 있으면 음(-)의 영향(값이 클수록 이탈 확률↓)"입니다!'
            },
            glossary: [
              {
                term: 'SHAP(SHapley Additive exPlanations)',
                easy: '게임이론에서 팀 상금을 각 선수의 공정한 기여도로 나누듯, 모델 예측값에서 각 변수가 몇 점씩 플러스(+) 또는 마이너스(-)로 기여했는지 정확히 계산하는 XAI 기법입니다.',
                analogy: '대출 거절 점수(기본 50점 → 최종 85점)를 "연체이력(+25점) + 소득부족(+15점) + 장기근속(-5점) = +35점 상승"처럼 영수증 항목별로 투명하게 분해해 줍니다.',
                examTip: 'SHAP의 3대 이론적 공리: 국소 정확성(Local Accuracy: 합이 예측값 일치) · 결측성(Missingness) · 일관성(Consistency).'
              },
              {
                term: '전역 해석(Global) vs 국소 해석(Local)',
                easy: '전역 해석은 "전체 데이터에서 어떤 변수가 전반적으로 중요한가(Summary Plot)"이고, 국소 해석은 "특정 1명의 고객이 왜 이렇게 예측됐는가(Waterfall/Force Plot)"입니다.',
                analogy: '전역 해석은 "전체 학생 성적에 공부시간이 가장 중요하다", 국소 해석은 "철수가 92점을 받은 건 수학 +12점, 영어 -3점 덕분이다"입니다.',
                examTip: 'ADP 리포트에서 전역(Beeswarm) + 오분류/고위험 사례 1건의 국소(Waterfall) 해석을 함께 제시하면 전문가급 차별화가 완성됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'SHAP 섀플리 값 가법 분해(f(x) = Base + Σφⱼ) 및 TreeExplainer 고속 계산 원리' },
              { type: 'add', text: 'Beeswarm(전역: 중요도+방향+값크기) & Waterfall(국소: 개별 사례) 판독법 정리' }
            ],
            paper: '<b>핵심 논문:</b> Scott M. Lundberg & Su-In Lee (2017), <i>A Unified Approach to Interpreting Model Predictions (SHAP)</i> (NeurIPS)',
            hud: [
              { label: '핵심 성질', value: 'Base + Σφⱼ = f(x) (가법성)', level: 'good' },
              { label: '트리 고속기', value: 'shap.TreeExplainer(model)', level: 'good' },
              { label: 'Beeswarm 판독', value: '색(값크기) × X축(SHAP +/-)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'base', x: 24, y: 42, w: 170, h: 175, tone: 'neutral', title: '기준값 E[f(X)]', sub: '전체 평균 예측 확률', badge: '예: 0.20', badgeTone: 'blue', lines: ['• 아무 피처 모를 때', '  모델의 기본 기대값', '• 출발 기준선'] },
                { id: 'phi', x: 222, y: 42, w: 280, h: 175, tone: 'violet', pulse: true, title: '변수별 SHAP 기여도 분해 (Σ φⱼ)', sub: '모든 부분집합 한계기여도 가중평균', badge: 'TreeExplainer', badgeTone: 'violet', lines: ['• 연체횟수=3회  →  φ1 = +0.42 (위험↑)', '• 최근접속=60일 →  φ2 = +0.28 (위험↑)', '• VIP등급=Yes   →  φ3 = -0.08 (방어↓)', '• 합계: +0.62 이동'] },
                { id: 'pred', x: 530, y: 42, w: 262, h: 175, tone: 'green', title: '최종 예측 & 2대 시각화', sub: 'f(x) = 0.20 + 0.62 = 0.82', badge: '완벽 합산 일치', badgeTone: 'green', lines: ['• 전역: summary_plot(Beeswarm)', '  → 중요도 + 방향 + 분포 1장 압축', '• 국소: waterfall_plot(사례 1건)', '  → 개별 고객 이탈 사유 설명'] },
                { id: 'biz', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: 'SHAP → 비즈니스 액션 번역 공식 (ADP 실기 최종 제언 필수 패턴)', sub: '"SHAP 분석 결과 연체횟수(φ=+0.42)와 미접속일수(φ=+0.28)가 핵심 이탈 동인 → 미접속 30일 도달 시 선제 쿠폰 발송 정책 제언"', lines: ['• 주의: SHAP은 인과(Causality)가 아니라 모델의 "상관 기반 예측 기여도"임을 명시하고 A/B 테스트 검증을 제안하면 완벽!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 130 L 222 130', style: 'normal' },
                { id: 'w2', d: 'M 502 130 L 530 130', style: 'ok' },
                { id: 'w3', d: 'M 661 217 L 600 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-8-4-threshold-error-analysis',
        unit: '8-4',
        title: '잔차 · 오분류 사례 심층 진단 & 임계치(Threshold) 최적화 · 최종 제언',
        subtitle: '기본 임계치 0.5를 그대로 쓰면 손해! 비즈니스 비용 행렬에 맞춘 컷오프 최적화와 오차 분석으로 80점대 돌파',
        tags: [
          { text: '임계치 최적화', tone: 'mint' },
          { text: '오류 분석', tone: 'sand' }
        ],
        goals: [
          '분류 기본 임계치 0.5의 한계(불균형·비대칭 오분류 비용)와 Youden\'s J / F1 최대 / ROI 비용 최적화 임계치 탐색',
          '회귀 잔차 분석(큰 오차 구간 탐색·과소/과대 예측 패턴)과 분류 오분류(FP/FN) 사례 프로파일링 방법 습득',
          '모델의 한계점(표본 편향·외부 변수 부재·드리프트)과 운영 모니터링·단계적 적용 제언 작성법 완결'
        ],
        legend: [
          { kind: 'data', label: '예측 확률 p̂ 산출' },
          { kind: 'signal', label: '임계치 θ 스윕' },
          { kind: 'ok', label: '최적 ROI · F1 달성' }
        ],
        steps: [
          {
            short: '분류 임계치(Threshold) 최적화 (F1 · Youden J · ROI)',
            badge: '성능 추가 도약',
            badgeTone: 'green',
            title: '모델을 다시 학습하지 않고도 임계치를 0.50 → 0.32로 조정하는 것만으로 F1과 수익이 확 올라갑니다',
            body: '<p>대부분의 수험생이 <code>model.predict(X_test)</code>(고정 임계치 <b>0.50</b>)만 쓰고 끝냅니다. 하지만 양성 비율이 10%인 불균형 문제나, <b>미탐(FN: 암 환자/사기 놓침) 비용이 오탐(FP: 추가 정밀검사 비용)보다 10배 비싼 비대칭 비즈니스</b>에서는 0.50이 최악의 기준선일 수 있습니다.</p><p><code>y_proba = model.predict_proba(X_val)[:, 1]</code>을 뽑은 뒤 <b>검증셋(Val/OOF)</b>에서 임계치 <code>θ</code>를 0.05~0.95로 스윕하며 ① <b>F1 최대 임계치</b>(<code>precision_recall_curve</code> 활용), ② <b>Youden\'s J 최대(<code>TPR - FPR</code>, ROC 좌상단 최단거리)</b>, ③ <b>기대 비용 최소화(<code>Cost = c_FP·FP + c_FN·FN</code>)</b> 중 문제 목적에 맞는 최적 <code>θ*</code>를 찾고 Test셋에 적용합니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '임계치 탐색도 반드시 Validation(또는 OOF)에서 찾고 Test에 적용!',
              text: 'Test셋의 정답을 보고 F1이 최대인 임계치를 고르면 Test 누수(과적합)입니다! 반드시 Train의 OOF 예측 확률로 최적 임계치 θ*를 확정한 뒤, 그 고정된 θ*로 Test셋을 판정하세요.'
            },
            glossary: [
              {
                term: 'Youden\'s J 통계량 (TPR - FPR 최대화)',
                easy: 'ROC 곡선 위에서 재현율(민감도)과 특이도의 합이 최대가 되는(J = Sensitivity + Specificity - 1) 균형 최적 임계치 기준입니다.',
                analogy: '범인 검거율(TPR)은 최대한 높이면서 억울한 시민 체포율(FPR)은 최대한 낮추는 ROC 곡선 위 가장 왼쪽 위 모서리 지점입니다.',
                examTip: 'Python: <code>fpr, tpr, th = roc_curve(y_val, proba); best_th = th[np.argmax(tpr - fpr)]</code> 단 두 줄로 계산됩니다.'
              },
              {
                term: '비용 민감 임계치(Cost-Sensitive Threshold)',
                easy: '오탐 1건 비용(c_FP)과 미탐 1건 손실(c_FN)이 주어졌을 때 이론적 최적 임계치 θ* = c_FP / (c_FP + c_FN)로 의사결정 경계를 설정하는 방법입니다.',
                analogy: '사기 1건 놓치면 100만 원 손실(c_FN), 의심 확인 전화 1건에 1만 원 비용(c_FP)이면 사기 확률이 1%만 넘어도(θ*=1/101≈0.01) 확인 전화를 거는 것이 경제적입니다.',
                examTip: 'ADP 실기 리포트 말미에 이 비용 행렬 기반 임계치 전략을 2줄만 덧붙여도 비즈니스 감각 만점을 받습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '임계치 최적화 3대 기준(F1 최대 · Youden\'s J · 비용 행렬 ROI) 및 OOF 누수 방지 규칙' },
              { type: 'add', text: 'roc_curve / precision_recall_curve 기반 최적 임계치 추출 2줄 코드 정리' }
            ],
            paper: '<b>핵심 원전:</b> Charles Elkan (2001), <i>The Foundations of Cost-Sensitive Learning</i> (IJCAI); Youden (1950)',
            hud: [
              { label: 'F1 최대화', value: 'precision_recall_curve 스윕', level: 'good' },
              { label: 'ROC 최적점', value: 'argmax(TPR - FPR) Youden J', level: 'good' },
              { label: '누수 차단', value: 'Val/OOF에서 θ* 결정 → Test 적용', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'pr', x: 24, y: 42, w: 185, h: 175, tone: 'blue', title: '1. OOF 예측 확률', sub: 'predict_proba()[:, 1]', badge: '0.00 ~ 1.00', badgeTone: 'blue', lines: ['• Train CV OOF 확률 추출', '• Test 확률은 최종 평가용', '• 확률 보정(CalibratedCV)'] },
                { id: 'sw', x: 242, y: 42, w: 235, h: 175, tone: 'violet', pulse: true, title: '2. 임계치 θ 스윕 탐색', sub: '0.05 → 0.95 구간 비교', badge: '기본 0.5 탈피!', badgeTone: 'violet', lines: ['• θ ↓ → Recall ↑ · Precision ↓', '• θ ↑ → Precision ↑ · Recall ↓', '• 목표별 최적 θ* 산출:', '  F1 최대 / Youden J / 비용최소'] },
                { id: 'ap', x: 510, y: 42, w: 282, h: 175, tone: 'green', title: '3. Test 적용 & 개선 비교', sub: '(test_proba >= θ*).astype(int)', badge: '전/후 비교표', badgeTone: 'green', lines: ['• 기본 θ=0.50: F1 0.72 / Rec 0.61', '• 최적 θ=0.33: F1 0.81 / Rec 0.84', '• 모델 재학습 없이 +0.09p 개선!'] },
                { id: 'cost', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '비즈니스 비용 최적화 공식: θ* = c_FP / (c_FP + c_FN) (예: 미탐이 오탐보다 9배 비싸면 θ* = 0.10)', sub: '리포트 어필 포인트: "의료·이상거래처럼 FN 비용이 압도적이면 재현율 90% 이상을 보장하는 낮은 임계치(0.25~0.35)로 운영할 것을 제언"', lines: ['• 회귀 모델의 경우에도 단순 RMSE뿐 아니라 "과소예측(재고 품절) vs 과대예측(재고 폐기)" 비대칭 손실(Quantile Loss) 관점을 언급 가능!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 130 L 242 130', style: 'normal' },
                { id: 'w2', d: 'M 477 130 L 510 130', style: 'ok' },
                { id: 'w3', d: 'M 651 217 L 600 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '오분류 · 잔차 심층 진단 & 최종 한계·제언 작성',
            badge: '보고서 마감',
            badgeTone: 'violet',
            title: '"어디서 틀렸는가(Error Analysis)"를 파헤쳐 다음 개선안을 적는 순간, 당신의 답안은 시니어 레벨이 됩니다',
            body: '<p>최종 테스트 점수를 뽑고 바로 끝내지 마세요. <b>오류 분석(Error Analysis)</b> 5분 투자가 ADP 실기 마지막 소문항("분석 결과 해석 및 한계점·제언")의 배점을 통째로 가져옵니다. 분류에서는 <code>FP</code>(거짓 양성)와 <code>FN</code>(놓친 양성) 샘플만 따로 필터링해 맞춘 샘플과 주요 변수 평균을 비교하고, 회귀에서는 <code>|y - ŷ|</code>가 가장 큰 상위 5% 잔차 구간(예: 초고가 주택 구간에서 체계적 과소예측)을 산점도로 짚어냅니다.</p><p>마지막 결론 박스는 <b>① 핵심 정량 성과(베이스라인 대비 개선폭) → ② 핵심 영향 요인 기반 현업 액션 2가지 → ③ 현재 데이터의 한계(표본 크기·미관측 외부변수·데이터 드리프트) 및 차기 고도화 로드맵(A/B 검증·재학습 주기)</b> 3단으로 닫으면 완벽합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '모델 운영(MLOps) 제언 1줄 가산점 키워드',
              text: '"운영 배포 후 계절·시장 변화로 입력 분포가 변하는 데이터 드리프트(Data Drift)와 예측 성능 저하(Concept Drift)를 PSI 지표로 월별 모니터링하고, 성능 임계치 하회 시 자동 재학습 파이프라인 가동을 제언한다."'
            },
            glossary: [
              {
                term: '오류 분석(Error Analysis)',
                easy: '전체 평균 점수만 보고 넘어가지 않고, 모델이 유독 크게 틀린 오분류(FN/FP)나 큰 잔차 사례들만 모아 공통된 원인을 파헤치는 진단 과정입니다.',
                analogy: '모의고사 총점 85점만 확인하지 않고, 틀린 15점 문항을 펼쳐 "기하 단원 도형 문제에서만 12점을 잃었다"고 원인을 특정하는 오답 분석입니다.',
                examTip: '회귀에서는 <code>Actual vs Predicted</code> 대각선 산점도와 <code>Residual vs Predicted</code> 플롯 2장을 나란히 붙이면 과소/과대 예측 구간이 한눈에 보입니다.'
              },
              {
                term: '데이터 드리프트(Data Drift) & 개념 드리프트(Concept Drift)',
                easy: '데이터 드리프트는 입력 변수 X의 분포가 변하는 현상(예: 신규 고객층 유입), 개념 드리프트는 X와 Y 사이의 관계 규칙 자체가 변하는 현상(예: 경기 침체로 소비 패턴 변화)입니다.',
                analogy: '시험 과목의 출제 범위가 바뀌면 데이터 드리프트, 정답 채점 기준 자체가 바뀌면 개념 드리프트입니다.',
                examTip: 'ADP 실기 최종 제언에 드리프트 모니터링(PSI)과 주기적 재학습(Retraining)을 언급하면 프로덕션 관점의 완성도가 크게 올라갑니다.'
              }
            ],
            changes: [
              { type: 'add', text: '분류(FP/FN 프로파일링) · 회귀(상위 5% 잔차 진단) 오류 분석 루틴 정리' },
              { type: 'add', text: '3단 최종 결론 프레임워크(정량 성과 → 현업 액션 → 한계·드리프트 모니터링 제언)' }
            ],
            paper: '<b>참고 도서:</b> Andrew Ng (2018), <i>Machine Learning Yearning</i> (Error Analysis); Chip Huyen (2022) <i>Designing Machine Learning Systems</i>',
            hud: [
              { label: '오류 진단', value: 'FN/FP 비교 · 잔차 상위 5%', level: 'good' },
              { label: '현업 제언', value: '핵심 변수 + 임계치 정책', level: 'good' },
              { label: '운영 관점', value: '드리프트(PSI) · 재학습 주기', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'err', x: 24, y: 42, w: 235, h: 175, tone: 'red', title: '1. 오류 심층 분석', sub: '틀린 샘플(FN/FP · 큰 잔차)', badge: '원인 규명', badgeTone: 'red', lines: ['• FN 그룹 vs TP 그룹 변수 비교', '• 회귀: 고가 구간 과소예측 포착', '• 데이터 라벨 노이즈/누락 확인'] },
                { id: 'act', x: 292, y: 42, w: 235, h: 175, tone: 'blue', title: '2. 현업 액션 제언', sub: 'SHAP + 임계치 → 실행 전략', badge: '비즈니스 가치', badgeTone: 'blue', lines: ['• Top 3 영향 변수 관리 KPI화', '• 고위험군(상위 10%) 집중 케어', '• 비용 최적 임계치 θ* 운영'] },
                { id: 'ops', x: 560, y: 42, w: 232, h: 175, tone: 'green', pulse: true, title: '3. 한계 & 운영 고도화', sub: '지속 가능한 ML 운영', badge: '전문가 마감', badgeTone: 'green', lines: ['• 데이터 편향·외부변수 한계 명시', '• Data/Concept Drift 감시(PSI)', '• A/B 테스트 검증 & 월별 재학습'] },
                { id: 'fin', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: 'ADP 실기 머신러닝 파트 최종 마감 체크리스트 (50점 중 42~48점 목표)', sub: '① EDA→전처리 1:1 근거  |  ② 누수 0% Pipeline  |  ③ 불균형/파생변수 비교  |  ④ 3종+ 모델 CV표  |  ⑤ SHAP+임계치+제언', lines: ['• 위 5대 체크포인트가 모두 코드 출력 + 2~3줄 마크다운 해석으로 연결되어 있으면 머신러닝 파트는 완벽 합격권입니다!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'normal' },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok' },
                { id: 'w3', d: 'M 410 217 L 410 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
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
    id: 'adp-m9',
    code: 'Stage 9',
    title: '[실기 심화 3] 고난도 통계검정 & 시계열 CBT 완결',
    color: '#dc2626',
    lessons: [
      {
        id: 'adp-9-1-advanced-stat-tests',
        unit: '9-1',
        title: '이원 ANOVA · 비모수 검정 · 카이제곱/피셔 & 맥니마 실전 풀이 워크스루',
        subtitle: '실기 통계 파트 50점을 확실하게 회수하는 4단계 만능 풀이 프레임워크와 함정 회피 코드',
        tags: [
          { text: '실기 통계', tone: 'violet' },
          { text: '풀이 공식', tone: 'mint' }
        ],
        goals: [
          '모든 통계 가설검정 소문항에 적용하는 4단계 만능 답안 구조(가설 설정 → 가정 검정 → 본검정/사후검정 → 결론 해석) 체득',
          '연속형(t · Welch · ANOVA · Kruskal · Friedman)과 범주형(χ² · Fisher · McNemar · Cochran Q) 실전 분기 트리 완성',
          '자유도·기대빈도·단측/양측 옵션(alternative) 실수로 인한 치명적 오답 원천 방지'
        ],
        legend: [
          { kind: 'data', label: '데이터 유형 판별' },
          { kind: 'signal', label: '가정 검증 분기' },
          { kind: 'ok', label: '검정·사후·결론' }
        ],
        steps: [
          {
            short: '통계 소문항 4단계 만능 답안 템플릿',
            badge: '통계 50점 공식',
            badgeTone: 'violet',
            title: '가설(H0/H1) 명시 → 정규성/등분산 사전검정 → 본검정·사후검정 → 유의수준 α 결론 4단만 지키면 감점이 없습니다',
            body: '<p>ADP 실기 통계 파트(약 50점)는 머신러닝보다 <b>채점 기준이 훨씬 명확해</b> 제대로 풀면 고득점을 확정 짓는 효자 영역입니다. 모든 통계 검정 문항에 아래 <b>4단계 표준 템플릿</b>을 기계적으로 적용하세요.</p><p>① <b>가설 설정</b>: 귀무가설 <code>H₀</code>와 대립가설 <code>H₁</code>(양측 ≠ vs 단측 >/< 여부 지문에서 정밀 확인!) 명시, ② <b>사전 가정 검정</b>: 연속형이면 <code>Shapiro-Wilk</code>(정규성) + <code>Levene</code>(등분산성), 분할표면 기대빈도 5 미만 셀 비율 확인, ③ <b>본검정 (+ 사후검정)</b>: 가정 결과에 맞춰 모수/비모수 최적 함수 실행 후 검정통계량·자유도·p-value 출력(3집단 이상 유의 시 Tukey HSD 또는 Dunn 사후검정 필수!), ④ <b>최종 결론</b>: "유의수준 α=0.05 하에서 p=0.012 < 0.05이므로 H₀를 기각한다" + 실질 차이 해석.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '전용 실험실 Lab 3(통계 검정 선택 내비게이터)을 적극 활용하세요!',
              text: '본 코스의 Lab 3에서 [변수 유형 · 집단 수 · 독립/대응 · 정규성/등분산성]을 클릭하면 최적 검정법 + 사후검정 + 바로 복사할 수 있는 Python scipy/statsmodels 코드가 즉시 추천됩니다.'
            },
            glossary: [
              {
                term: '단측 검정(One-sided) vs 양측 검정(Two-sided) 지문 판별',
                easy: '"차이가 있는가/다른가"는 양측(two-sided), "더 높은가/향상되었는가/감소했는가"처럼 방향이 지정되면 단측(greater 또는 less) 검정입니다.',
                analogy: '"두 반 점수가 다른가?"는 양쪽 꼬리를 다 보고, "신규 반이 기존 반보다 더 높은가?"는 오른쪽 꼬리 한쪽만 봅니다.',
                examTip: 'scipy 최신 버전은 <code>ttest_ind</code>, <code>ttest_rel</code>, <code>wilcoxon</code>, <code>mannwhitneyu</code> 모두 <code>alternative="two-sided"|"greater"|"less"</code> 인자를 직접 지원합니다(단, g1과 g2의 입력 순서와 부등호 방향을 꼭 검산하세요!).'
              },
              {
                term: 'Welch t-검정 & Welch ANOVA',
                easy: '정규성은 충족하지만 집단 간 분산이 다를 때(Levene p < 0.05), 자유도를 보정해 등분산 가정 없이도 정확하게 평균 차이를 검정하는 기법입니다.',
                analogy: '두 반의 성적 편차가 크게 다를 때 무리하게 합동 분산을 쓰지 않고 각 반 분산을 따로 반영해 공정하게 비교하는 보정 t-검정입니다.',
                examTip: 'Python: 2집단은 <code>stats.ttest_ind(g1, g2, equal_var=False)</code>, 3집단 이상은 <code>statsmodels.stats.oneway.anova_oneway(data, groups, use_var="unequal")</code>.'
              }
            ],
            changes: [
              { type: 'add', text: '실기 통계 4단계 만능 답안 구조(가설 → 사전 가정 → 본/사후검정 → 결론) 확립' },
              { type: 'add', text: '단측/양측 alternative 방향 검산 및 Welch t/ANOVA 분기 정리' }
            ],
            paper: '<b>실기 레퍼런스:</b> SciPy <code>scipy.stats</code> & Statsmodels <code>stats.oneway</code> / <code>multicomp</code> 공식 문서',
            hud: [
              { label: '답안 4단계', value: '가설→가정→본/사후→결론', level: 'good' },
              { label: '이분산 대안', value: 'equal_var=False (Welch)', level: 'neutral' },
              { label: '함정 주의', value: '단측 alternative 순서 검산', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 22, y: 42, w: 175, h: 175, tone: 'blue', title: '1. 가설 & 척도 파악', sub: 'H0 / H1 · 양측 vs 단측', badge: '지문 정독', badgeTone: 'blue', lines: ['• 연속형 vs 범주형', '• 집단 수(1/2/3+)', '• 독립 vs 대응(전후)', '• 방향(≠ vs > / <)'] },
                { id: 's2', x: 220, y: 42, w: 178, h: 175, tone: 'amber', title: '2. 사전 가정 진단', sub: '정규·등분산·기대빈도', badge: '분기 결정', badgeTone: 'amber', lines: ['• 정규: stats.shapiro()', '• 등분산: stats.levene()', '• 분할표: E < 5 비율', '• 근거 수치 출력 필수'] },
                { id: 's3', x: 420, y: 42, w: 178, h: 175, tone: 'violet', pulse: true, title: '3. 본검정 + 사후검정', sub: '최적 모수/비모수 실행', badge: '통계량 · p-val', badgeTone: 'violet', lines: ['• t / Welch / ANOVA', '• Wilcoxon/MW/Kruskal', '• χ² / Fisher / McNemar', '• 3집단+ 유의→Tukey'] },
                { id: 's4', x: 620, y: 42, w: 172, h: 175, tone: 'green', title: '4. 최종 결론 서술', sub: 'α=0.05 기준 판정', badge: '완벽 마감', badgeTone: 'green', lines: ['• p < α → H0 기각', '• p ≥ α → 기각 불가', '• 평균/중앙값 실제 차이', '  수치 함께 보고'] },
                { id: 'chk', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '고득점 방어 팁: 정규성 경계(p ≈ 0.04~0.06)이거나 소표본(n=15)이면?', sub: '모수 검정(t/ANOVA)과 비모수 검정(Mann-Whitney/Kruskal) 두 결과를 모두 돌려 일치 여부를 확인하고, 가정 결과에 맞는 쪽을 주 결론으로 채택하라!', lines: ['• 예: "Shapiro p=0.03으로 정규성 위배되어 Kruskal-Wallis를 주 검정으로 채택(p=0.008), 참고용 ANOVA도 p=0.011로 일관된 결론"'] }
              ],
              wires: [
                { id: 'w1', d: 'M 197 130 L 220 130', style: 'normal' },
                { id: 'w2', d: 'M 398 130 L 420 130', style: 'warn' },
                { id: 'w3', d: 'M 598 130 L 620 130', style: 'ok' },
                { id: 'w4', d: 'M 509 217 L 480 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '기출 복합 통계 함정 4선(비율·분산·상관·다중비교)',
            badge: '실기 지뢰 회피',
            badgeTone: 'red',
            title: '모비율 2집단 z-검정, 모분산 카이제곱 검정, 스피어만/켄달 상관처럼 의외의 소문항이 당락을 가릅니다',
            body: '<p>t-검정과 ANOVA만 준비하면 시험장에서 꼭 나오는 <b>4대 틈새 통계 검정</b>에서 10~15점을 통째로 잃습니다. ① <b>단일/2표본 모비율 검정</b>: 예 "A사이트 전환율(45/300)과 B사이트 전환율(62/300) 차이" → <code>statsmodels.stats.proportion.proportions_ztest(count=[45, 62], nobs=[300, 300])</code>.</p><p>② <b>단일 모분산 검정(카이제곱)</b>: <code>χ² = (n - 1)s² / σ₀²</code> (자유도 <code>n-1</code>, <code>stats.chi2.cdf</code>/<code>sf</code>로 p-value 직접 계산!). ③ <b>두 집단 모분산비 F-검정</b>: <code>F = s₁² / s₂²</code>(단, 정규성 민감하므로 등분산 사전검정엔 <code>stats.levene</code>이 안전). ④ <b>상관검정 3종</b>: 정규·선형 = <code>pearsonr</code>, 비정규·단조·이상치 = <code>spearmanr</code>, 소표본·동순위(Tie) 많음 = <code>kendalltau</code>!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'stats.chi2_contingency(..., correction=False) 야츠 연속성 보정 주의!',
              text: '2×2 분할표에서 scipy의 chi2_contingency()는 기본값이 correction=True(Yates 보정)라 수기 계산 χ²와 값이 조금 다릅니다. 문제에 "연속성 보정 미적용"이나 R/교과서 공식과 일치시키려면 correction=False 여부를 반드시 확인·명시하세요!'
            },
            glossary: [
              {
                term: 'proportions_ztest (모비율 z-검정)',
                easy: '성공 횟수와 전체 시행 횟수로 주어진 1개 또는 2개 집단의 비율(전환율·불량률·지지율) 차이를 정규 근사로 검정하는 함수입니다.',
                analogy: 'A안(300명 중 45명 클릭)과 B안(300명 중 62명 클릭)의 클릭률 차이가 우연인지 A/B 테스트로 판정하는 대표 함수입니다.',
                examTip: '2×2 분할표의 카이제곱 독립성 검정(correction=False)과 양측 proportions_ztest의 p-value는 수학적으로 완벽히 일치(z² = χ²)합니다!'
              },
              {
                term: '스피어만(Spearman ρ) vs 켄달 타우(Kendall τ)',
                easy: '둘 다 정규성 가정 없는 비모수 순위 상관계수이며, 스피어만은 순위 간 피어슨 상관, 켄달 타우는 모든 데이터 쌍의 순서 일치(Concordant) vs 불일치(Discordant) 비율로 계산합니다.',
                analogy: '두 심사위원의 순위표가 얼마나 비슷한지 잴 때, 등수 차이 제곱을 쓰면 스피어만, 두 참가자씩 짝지어 우열 판정이 일치하는 쌍 비율을 세면 켄달 타우입니다.',
                examTip: '표본이 매우 작거나(n<30) 같은 등수(Tie)가 많을 때는 스피어만보다 켄달 타우(<code>stats.kendalltau</code>)가 통계적 성질이 더 안정적입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '틈새 기출 4선: proportions_ztest · 단일 모분산 χ² · F 분산비 · 상관 3종(Pearson/Spearman/Kendall)' },
              { type: 'add', text: 'chi2_contingency Yates 연속성 보정(correction=True/False) 차이 명시' }
            ],
            paper: '<b>실기 레퍼런스:</b> Statsmodels <code>proportions_ztest</code> & SciPy <code>pearsonr / spearmanr / kendalltau</code>',
            hud: [
              { label: '모비율 검정', value: 'proportions_ztest (z² = χ²)', level: 'good' },
              { label: '단일 모분산', value: 'χ² = (n-1)s² / σ0² (df=n-1)', level: 'neutral' },
              { label: '2×2 카이제곱', value: 'correction=False 여부 명시', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 42, w: 180, h: 175, tone: 'blue', title: '모비율 z-검정', sub: '불량률 · 전환율 비교', badge: 'proportions_ztest', badgeTone: 'blue', lines: ['• 1표본: value=p0 지정', '• 2표본: count, nobs 배열', '• 양측 시 χ²(보정X)와', '  p-value 완벽 일치!'] },
                { id: 'p2', x: 218, y: 42, w: 182, h: 175, tone: 'amber', title: '모분산 검정 (χ² / F)', sub: '산포·품질 균일성', badge: '공정 편차 검정', badgeTone: 'amber', lines: ['• 단일분산: (n-1)s²/σ0²', '• 2분산비: F = s1² / s2²', '• 등분산 사전검정은', '  Levene(강건) 표준'] },
                { id: 'p3', x: 416, y: 42, w: 180, h: 175, tone: 'violet', title: '상관분석 3종', sub: '선형 vs 비모수 순위', badge: '이상치·소표본', badgeTone: 'violet', lines: ['• Pearson: 정규·선형', '• Spearman: 비선형 단조', '• Kendall τ: 소표본·동순위', '• 상관계수 + p-val 병기'] },
                { id: 'p4', x: 612, y: 42, w: 180, h: 175, tone: 'green', pulse: true, title: 'Yates 보정 체크', sub: 'chi2_contingency', badge: 'correction 옵션', badgeTone: 'green', lines: ['• 2×2 기본값 True(보수적)', '• 수기 공식과 비교 시', '  correction=False 지정', '• 적용 여부 리포트 명시'] },
                { id: 'tip', x: 55, y: 266, w: 710, h: 118, tone: 'neutral', title: '실기 검산 트릭: 2집단 모비율 검정 ↔ 2×2 카이제곱(correction=False) 교차 검증!', sub: '두 방법의 p-value가 소수점 끝자리까지 똑같이 나오는지 확인하면 코드 입력 실수(성공/실패 셀 뒤바뀜 등)를 100% 잡아낼 수 있습니다.', lines: ['• 예: count=[45, 62], nobs=[300, 300] ↔ 분할표 [[45, 255], [62, 238]] (전체 300에서 성공 뺀 "실패 수" 넣기 주의!)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 114 217 L 230 266', style: 'ok' },
                { id: 'w2', d: 'M 702 217 L 590 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-9-2-special-stats',
        unit: '9-2',
        title: 'ADP 단골 특수 통계 — 공정능력(Cp/Cpk) · 관리도 & 생존분석(Kaplan-Meier/Log-Rank)',
        subtitle: '제조 품질관리(6시그마)와 의학/구독 이탈 생존분석처럼 ADP 실기에서 불시에 등장하는 킬러 토픽 완전 대비',
        tags: [
          { text: '품질 · 공정능력', tone: 'sand' },
          { text: '생존분석', tone: 'violet' }
        ],
        goals: [
          '공정능력지수 Cp(산포 능력) vs Cpk(평균 치우침까지 반영한 실제 능력) 공식과 1.33 합격 판정 기준 완벽 마스터',
          '통계적 공정관리(SPC: X̄-R 관리도 ±3σ)와 이상 원인(Special Cause) 판정 원리 이해',
          '생존분석의 중도절단(Censoring) 개념, 카플란-마이어(Kaplan-Meier) 생존곡선, 로그순위(Log-Rank) 검정 및 콕스 비례위험모형 파악'
        ],
        legend: [
          { kind: 'data', label: '공정·생존 관측' },
          { kind: 'warn', label: '규격 이탈·중도절단' },
          { kind: 'ok', label: 'Cpk · Log-Rank 판정' }
        ],
        steps: [
          {
            short: '품질관리 공정능력지수(Cp · Cpk) & 관리도(SPC)',
            badge: '제조 기출 킬러',
            badgeTone: 'amber',
            title: 'Cp는 공정 정밀도(폭)만 보지만, Cpk는 평균이 규격 상한/하한으로 치우친 정도까지 냉정히 감점합니다',
            body: '<p>ADP 실기 통계 파트에 제조·품질 데이터가 나오면 단골로 등장하는 개념이 <span class="term">공정능력지수(Process Capability Index)</span>입니다. 규격 상한을 <code>USL</code>, 규격 하한을 <code>LSL</code>, 공정 평균을 <code>μ</code>, 공정 표준편차를 <code>σ</code>라 할 때: ① <b><code>Cp = (USL - LSL) / (6σ)</code></b>는 공정의 산포가 규격 폭 안에 몇 번 들어가는지 잠재력만 측정합니다(평균이 한쪽으로 쏠려 불량이 쏟아져도 Cp는 높게 나오는 한계!).</p><p>② 이를 보완한 <b><code>Cpk = min( (USL - μ)/(3σ), (μ - LSL)/(3σ) )</code></b>는 평균 치우침까지 반영한 <b>실제 공정능력</b>입니다(항상 <code>Cpk ≤ Cp</code>, 평균이 규격 정중앙일 때만 <code>Cpk = Cp</code>). 판정 기준: <b><code>Cpk ≥ 1.33</code>이면 양호(충분)</b>, <code>1.00 ~ 1.33</code>이면 주의(관리 필요), <code>< 1.00</code>이면 부적합(규격 이탈 불량 발생)입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '관리한계선(UCL/LCL = μ ± 3σ) vs 규격한계선(USL/LSL) 구분!',
              text: '규격한계(USL/LSL)는 고객·설계가 정한 합격 기준이고, 관리한계(UCL/LCL)는 공정 자체의 자연 변동(±3σ)에서 산출한 모니터링 경보선입니다. 공정 데이터 점이 UCL/LCL 밖으로 나가거나 한쪽에 7~8점 연속 몰리면 "이상 원인(관리 이탈)"입니다.'
            },
            glossary: [
              {
                term: 'Cp vs Cpk (공정능력지수)',
                easy: 'Cp는 공정의 흔들림(6σ)이 규격 폭에 비해 얼마나 좁은지 재는 잠재 능력이고, Cpk는 평균이 규격 중앙에서 벗어난 치우침까지 반영해 불량 위험을 정확히 재는 실질 능력입니다.',
                analogy: '차 폭이 주차장 칸보다 좁아도(Cp 높음) 한쪽 선에 바짝 붙어 주차하면 문이 안 열리는 것(Cpk 낮음)과 같습니다.',
                examTip: '항상 Cpk ≤ Cp이며, Cpk < 1.0(불량 발생), 1.0 ≤ Cpk < 1.33(보통/관리 필요), Cpk ≥ 1.33(양호), Cpk ≥ 1.67(우수) 기준을 암기해 두세요.'
              },
              {
                term: '관리도(SPC: X̄-R Control Chart)',
                easy: '공정에서 주기적으로 뽑은 부분군의 평균(X̄)과 범위(R)를 시간순으로 찍어 중심선(CL)과 상·하 관리한계(UCL/LCL = ±3σ)를 벗어나는 이상 징후를 실시간 감시하는 그래프입니다.',
                analogy: '환자의 심박수 모니터에 정상 상한/하한 경보선을 그어 두고, 선을 넘는 순간 즉시 알람을 울려 사고를 예방하는 장치입니다.',
                examTip: '우연 원인(Common Cause: 자연 변동)은 공정 개선이 필요하고, 이상 원인(Special Cause: 설비 고장·원자재 불량)은 즉시 원인 제거 대상입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '공정능력지수 Cp = (USL-LSL)/(6σ) vs Cpk = min((USL-μ)/3σ, (μ-LSL)/3σ) 공식 및 1.33 기준' },
              { type: 'add', text: '규격한계(USL/LSL) vs 관리한계(UCL/LCL ±3σ) 및 X̄-R 관리도 원리 정리' }
            ],
            paper: '<b>핵심 교과서:</b> Douglas C. Montgomery (2019), <i>Introduction to Statistical Quality Control (8th ed.)</i>',
            hud: [
              { label: '항상 성립', value: 'Cpk <= Cp (중앙 일치 시 =)', level: 'neutral' },
              { label: '합격 기준', value: 'Cpk >= 1.33 양호 (<1 불량)', level: 'good' },
              { label: '관리한계', value: 'CL ± 3σ (규격선과 별개!)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'cp', x: 24, y: 42, w: 235, h: 175, tone: 'blue', title: '잠재 공정능력 (Cp)', sub: '(USL - LSL) / (6 · σ)', badge: '산포 정밀도만', badgeTone: 'blue', lines: ['• 평균 위치(μ) 무시!', '• 폭이 좁으면 무조건 큼', '• 한계: 치우친 불량 미탐지'] },
                { id: 'cpk', x: 292, y: 42, w: 235, h: 175, tone: 'green', pulse: true, title: '실질 공정능력 (Cpk)', sub: 'min((USL-μ)/3σ, (μ-LSL)/3σ)', badge: '치우침 반영 · 필수', badgeTone: 'green', lines: ['• 항상 Cpk ≤ Cp 성립', '• Cpk < 1.00: 부적합(불량)', '• 1.00~1.33: 관리 필요', '• Cpk ≥ 1.33: 공정 양호!'] },
                { id: 'spc', x: 560, y: 42, w: 232, h: 175, tone: 'amber', title: '관리도 (SPC · ±3σ)', sub: '우연 원인 vs 이상 원인', badge: '실시간 감시', badgeTone: 'amber', lines: ['• X̄ 관리도: 평균 변동 감시', '• R/S 관리도: 산포 변동 감시', '• ±3σ 이탈 · 7점 연속 한쪽', '  → 즉시 이상 원인 조사'] },
                { id: 'py', x: 55, y: 266, w: 710, h: 118, tone: 'neutral', title: 'Python 실기 공정능력 3줄 계산 & 규격 이탈 불량률(PPM) 추정', sub: 'cp = (usl - lsl) / (6 * std);  cpk = min((usl - mean)/(3 * std), (mean - lsl)/(3 * std))', lines: ['• 예상 불량률(정규 가정): stats.norm.cdf(lsl, mean, std) + stats.norm.sf(usl, mean, std) (× 1,000,000 = PPM)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'ok', label: '+치우침', labelX: 275, labelY: 114 },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'normal' },
                { id: 'w3', d: 'M 410 217 L 410 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '생존분석(중도절단 · Kaplan-Meier · Log-Rank · Cox)',
            badge: '고급 통계 확장',
            badgeTone: 'violet',
            title: '연구가 끝날 때까지 이탈(사망)하지 않은 "중도절단(Censored)" 데이터를 버리지 않고 살리는 것이 생존분석입니다',
            body: '<p>구독 서비스 고객 유지 기간, 설비 고장까지의 수명, 환자 생존 기간을 일반 회귀나 t-검정으로 분석하면 <b>관찰 종료 시점까지 아직 사건이 안 일어난 <span class="term">우측 중도절단(Right-Censored)</span> 데이터</b>를 처리할 수 없어 심각한 편향이 생깁니다. 이를 해결하는 전용 통계 분야가 <b>생존분석(Survival Analysis)</b>입니다.</p><p>핵심 3대 도구: ① <span class="term">카플란-마이어(Kaplan-Meier) 추정량</span>: 사건 발생 시점마다 생존확률 <code>S(t) = Π (1 - dᵢ / nᵢ)</code>을 곱해 계단식 생존곡선과 <b>중앙 생존시간(<code>S(t) = 0.5</code> 시점)</b>을 추정(중도절단 표본은 그 시점까지 분모 위험집합 <code>nᵢ</code>에 기여 후 제외!). ② <b>로그순위 검정(Log-Rank Test)</b>: 두 집단의 전체 생존곡선에 통계적 차이가 있는지 검정(비모수 χ² 기반). ③ <b>콕스 비례위험모형(Cox PH)</b>: 여러 공변량(나이·요금제 등)이 위험률에 미치는 <b>위험비(Hazard Ratio = exp(β))</b>를 추정하는 준모수 회귀입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '오프라인 시험장 생존분석 코드 대비 (lifelines vs 순수 NumPy/Pandas)',
              text: 'lifelines가 설치돼 있으면 KaplanMeierFitter · logrank_test · CoxPHFitter로 3줄 만에 끝나지만, 미설치 시에도 statsmodels.duration.survfunc.SurvfuncRight / survdiff (내장!)로 카플란-마이어와 로그순위 검정을 100% 수행할 수 있습니다!'
            },
            glossary: [
              {
                term: '중도절단(Censoring · Event=0)',
                easy: '관찰 기간이 끝났거나 중간에 추적 연락이 끊겨 "최소한 t일까지는 생존(유지)했다는 사실"만 알고 정확한 사건 시점은 모르는 불완전 관측 데이터입니다.',
                analogy: '1년 구독 추적 실험에서 365일째까지 아직 해지 안 한 고객은 "최소 365일 이상 유지"라는 귀중한 정보를 담고 있어 절대 버리면 안 됩니다.',
                examTip: '생존분석 데이터는 항상 2개 컬럼 쌍 — (관찰 기간 T, 사건 발생 여부 E: 1=사건발생, 0=중도절단) — 으로 구성됩니다.'
              },
              {
                term: '위험비(Hazard Ratio · Cox 비례위험모형)',
                easy: '다른 조건이 같을 때 설명변수 X가 1단위 증가하면 매 순간 사건(이탈/고장/사망)이 발생할 위험률(Hazard)이 몇 배가 되는지 나타내는 exp(β) 값입니다.',
                analogy: '로지스틱 회귀의 오즈비(OR)와 비슷하지만, "최종 발생 여부"가 아니라 "시간당 사건 발생 속도(위험률)"의 배수입니다(HR=2.0이면 이탈 속도가 2배 빠름).',
                examTip: 'Cox PH 모형은 기준 위험함수 h0(t)의 분포를 가정하지 않는 "준모수(Semi-parametric)" 모형이며, 두 집단의 위험비가 시간에 따라 일정하다는 "비례위험 가정"이 핵심입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '생존분석 3대장(Kaplan-Meier 생존곡선 · Log-Rank 집단 비교 · Cox PH 위험비) 정리' },
              { type: 'add', text: 'statsmodels.duration.survfunc 내장 함수 기반 오프라인 시험장 대비 코드 명시' }
            ],
            paper: '<b>핵심 원전:</b> Kaplan & Meier (1958), <i>Nonparametric Estimation from Incomplete Observations</i> (JASA); D. R. Cox (1972) <i>Regression Models and Life-Tables</i>',
            hud: [
              { label: '데이터 쌍', value: '(기간 T, 사건 E=1 / 절단 E=0)', level: 'neutral' },
              { label: '집단 비교', value: 'Log-Rank Test (survdiff)', level: 'good' },
              { label: '다변량 회귀', value: 'Cox PH · 위험비 HR=exp(β)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cen', x: 24, y: 42, w: 180, h: 175, tone: 'amber', title: '생존 데이터 (T, E)', sub: '중도절단(Censored) 보존', badge: 'E=1사건 / E=0절단', badgeTone: 'amber', lines: ['• 일반 평균/회귀 시 편향!', '• 절단 고객도 t시점까지', '  위험집합(nᵢ)에 반영'] },
                { id: 'km', x: 222, y: 42, w: 185, h: 175, tone: 'blue', pulse: true, title: 'Kaplan-Meier 추정', sub: 'S(t) = Π (1 - dᵢ / nᵢ)', badge: '계단식 생존곡선', badgeTone: 'blue', lines: ['• 비모수 생존함수 추정', '• 중앙 생존시간: S(t)=0.5', '• statsmodels SurvfuncRight'] },
                { id: 'lr', x: 425, y: 42, w: 175, h: 175, tone: 'violet', title: 'Log-Rank 검정', sub: '두 집단 생존곡선 비교', badge: 'H0: S1(t)=S2(t)', badgeTone: 'violet', lines: ['• 전체 기간 누적 비교', '• 기대 vs 관측 사건수 χ²', '• statsmodels survdiff()'] },
                { id: 'cox', x: 618, y: 42, w: 174, h: 175, tone: 'green', title: 'Cox 비례위험모형', sub: 'h(t|X) = h0(t)·exp(Xβ)', badge: '위험비 HR=exp(β)', badgeTone: 'green', lines: ['• 준모수 다변량 회귀', '• HR > 1: 위험(이탈) ↑', '• 비례위험 가정 검정'] },
                { id: 'code', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '시험장 무설치 안전 코드 (statsmodels.duration 기본 내장!)', sub: 'from statsmodels.duration.survfunc import SurvfuncRight, survdiff  |  from statsmodels.duration.hazard_regression import PHReg', lines: ['• stat, pval = survdiff(df["time"], df["event"], df["group"])  →  lifelines가 없어도 생존곡선·로그순위·Cox 모두 실행 가능!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 204 130 L 222 130', style: 'normal' },
                { id: 'w2', d: 'M 407 130 L 425 130', style: 'ok' },
                { id: 'w3', d: 'M 600 130 L 618 130', style: 'ok' },
                { id: 'w4', d: 'M 512 217 L 480 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-9-3-timeseries-cbt-walkthrough',
        unit: '9-3',
        title: '시계열 실기 풀코스: 전처리 → ADF → ACF/PACF → SARIMA → 미래 예측 전체 풀이',
        subtitle: '실기 시험장에서 시계열 세트를 만나면 그대로 따라 치는 6단계 무결점 End-to-End 파이프라인',
        tags: [
          { text: '시계열 실기', tone: 'blue' },
          { text: 'End-to-End', tone: 'mint' }
        ],
        goals: [
          '시계열 날짜 인덱스 정규화(to_datetime · set_index · asfreq · 시간 보간 interpolate)로 SARIMAX 경고·에러 제거',
          'Train/Test 시간 분할 → 분산 로그변환 → ADF/KPSS → ACF/PACF → AIC 그리드 탐색 6단계 코드 흐름 완성',
          'Ljung-Box 잔차 진단 + 예측값 역변환(exp) + Test RMSE/MAPE 및 95% 신뢰구간 시각화 리포트 완결'
        ],
        legend: [
          { kind: 'data', label: '인덱스·변환·분할' },
          { kind: 'signal', label: '차수 탐색·잔차 진단' },
          { kind: 'ok', label: '미래 예측·역변환' }
        ],
        steps: [
          {
            short: '1~3단계: 날짜 인덱스·보간 → 분할 → 정상성·차수 식별',
            badge: '실기 전반부',
            badgeTone: 'blue',
            title: '날짜 주기(freq)가 빠져 있으면 statsmodels SARIMA가 경고를 쏟아냅니다 — asfreq()로 빈 날짜부터 채우세요',
            body: '<p>시계열 실기에서 첫 10분이 전체 안정성을 결정합니다. <b>1단계(인덱스·결측 보간)</b>: <code>pd.to_datetime()</code>으로 변환 후 정렬(<code>sort_index()</code>), <code>asfreq("MS")</code>(월초) 또는 <code>asfreq("D")</code>(일별)로 주기를 명시하면 누락된 날짜가 NaN 행으로 드러납니다. 이 결측은 미래 누수가 없는 <code>interpolate(method="time")</code> 또는 <code>ffill()</code>로 채우고 <code>STL</code> 분해로 추세·계절성(<code>s</code>)을 확인합니다.</p><p><b>2단계(시간순 분할)</b>: 마지막 <code>h</code>개(예: 최근 12개월 또는 20%)를 <code>test</code>로 떼어내고 오직 <code>train</code>에서만 분석합니다. <b>3단계(정상성 & 식별)</b>: 진폭이 커지면 <code>np.log(train)</code> → <code>adfuller(train_log)</code> 확인(p≥0.05면 <code>diff()</code>, 계절성 있으면 <code>diff(s)</code>) → 정상화된 <code>train</code>의 <code>plot_acf</code> / <code>plot_pacf</code>로 후보 <code>(p,d,q)(P,D,Q)s</code> 범위를 확정합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '시계열 로그 변환 적용 시 train과 test 관리 팁',
              text: 'train_log = np.log(train)으로 모형을 적합하고, 예측 결과(pred_log)와 신뢰구간(ci_log)을 뽑은 뒤 np.exp(pred_log)로 원래 스케일로 되돌려 원본 test와 RMSE/MAPE를 계산하면 단위 오류가 0%입니다!'
            },
            glossary: [
              {
                term: 'asfreq() & interpolate(method="time")',
                easy: '시계열 날짜 간격을 일정한 주기(일 D, 월초 MS, 월말 ME, 분기 QS)로 강제 정렬하고, 비어 있는 날짜 구간을 시간 간격에 비례해 부드럽게 보간하는 함수입니다.',
                analogy: '하루가 빠진 일기장 달력에 빈 날짜 페이지를 끼워 넣고, 어제와 내일 기온을 참고해 빠진 날 기온을 자연스럽게 메우는 작업입니다.',
                examTip: '주기가 설정되지 않은 시리즈를 SARIMAX에 넣으면 ValueWarning과 함께 날짜 인덱싱 예측이 꼬일 수 있으므로 <code>asfreq()</code>가 필수입니다.'
              },
              {
                term: '계절 주기 s 파악하기',
                easy: '시간별 데이터(24), 일별 주간 패턴(7), 월별 연간 패턴(12), 분기별(4)처럼 반복 주기를 파악해 STL 분해와 SARIMA의 s 자리에 넣는 핵심 값입니다.',
                analogy: '노래의 박자가 4분의 4박자인지 3박자인지 먼저 파악해야 리듬에 맞춰 다음 박자를 예측할 수 있는 것과 같습니다.',
                examTip: 'ACF 그래프에서 lag 12, 24, 36(또는 7, 14, 21)마다 규칙적으로 막대가 튀어 오르면 그 간격이 곧 정확한 계절 주기 s입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '시계열 실기 전반부 3단계(인덱스/asfreq/보간 → 시간순 분할 → 로그/ADF/ACF 식별) 코드 루틴' },
              { type: 'add', text: '월초(MS)/일(D)/분기(QS) 주기 고정 및 STL 분해 사전 시각화 흐름 정립' }
            ],
            paper: '<b>실기 레퍼런스:</b> Pandas Time Series Guide & Statsmodels <code>SARIMAX</code> / <code>adfuller</code> / <code>STL</code>',
            hud: [
              { label: '1단계 필수', value: 'sort_index + asfreq + 보간', level: 'good' },
              { label: '2단계 분할', value: '마지막 h구간 Test (셔플 X)', level: 'warn' },
              { label: '3단계 식별', value: 'log → diff → ADF → ACF/PACF', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 42, w: 235, h: 175, tone: 'blue', title: 'Step 1 · 인덱스 & 분해', sub: 'to_datetime → asfreq → STL', badge: '누락 날짜 탐지', badgeTone: 'blue', lines: ['• sort_index() 시간순 정렬', '• asfreq("MS"/"D") 주기 고정', '• interpolate("time") 보간', '• STL 분해로 T·S·진폭 확인'] },
                { id: 't2', x: 292, y: 42, w: 235, h: 175, tone: 'amber', title: 'Step 2 · 시간순 분할', sub: 'train = y[:-h], test = y[-h:]', badge: '미래 누수 0%', badgeTone: 'amber', lines: ['• 절대 무작위 셔플 금지!', '• 마지막 12개월/20% Test', '• 이후 모든 검정·식별은', '  오직 train에서만 수행'] },
                { id: 't3', x: 560, y: 42, w: 232, h: 175, tone: 'violet', pulse: true, title: 'Step 3 · 정상화 & 식별', sub: 'log → diff(d, D) → ACF/PACF', badge: 'd, D, p, q 확정', badgeTone: 'violet', lines: ['• 진폭 확대 → np.log(train)', '• adfuller() p<0.05까지 차분', '• plot_acf / plot_pacf 출력', '• 후보 차수 범위 결정'] },
                { id: 'note', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '실기 체크포인트: 원본 vs 차분 후 그래프와 ADF p-value 변화를 반드시 표로 대조 출력하라!', sub: '예: "원본 ADF p=0.812(비정상) → 로그+1차차분 ADF p=0.0014(정상) → d=1 확정, lag 12 주기 스파이크 확인 → s=12 SARIMA 채택"', lines: ['• 이 3단계 논리 흐름이 완벽하면 시계열 문제 배점의 절반 이상을 이미 확보한 상태입니다!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'normal' },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok' },
                { id: 'w3', d: 'M 676 217 L 600 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '4~6단계: AIC 탐색 → 잔차 진단 → 예측·역변환·비교',
            badge: '실기 후반부',
            badgeTone: 'green',
            title: '후보 SARIMA 중 최소 AIC 모형을 고르고, Ljung-Box 통과 후 Holt-Winters와 Test RMSE를 비교해 마감합니다',
            body: '<p><b>4단계(모형 적합 & AIC/BIC 탐색)</b>: 확정된 <code>(d, D, s)</code> 안에서 <code>p, q ∈ {0, 1, 2}</code>, <code>P, Q ∈ {0, 1}</code> 조합을 <code>try/except</code> 루프로 돌려 <b>AIC/BIC 최솟값 모형</b>을 선정합니다(경고 억제: <code>warnings.filterwarnings("ignore")</code>). <b>5단계(잔차 진단)</b>: 선정 모형의 <code>res.plot_diagnostics()</code>와 <code>acorr_ljungbox(res.resid, lags=[10])</code>을 출력해 <b>p-value > 0.05(백색잡음 충족)</b>를 검증합니다.</p><p><b>6단계(미래 예측 & 최종 비교)</b>: <code>fc = res.get_forecast(steps=len(test))</code>로 예측 평균과 <b>95% 신뢰구간(<code>fc.conf_int()</code>)</b>을 뽑아 역변환(<code>np.exp</code>)한 뒤, <b>Train + Test 실제값 + 예측값 + 95% 신뢰구간 음영</b> 그래프를 1장에 그리고 <b>SARIMA vs Holt-Winters(또는 Naive 계절 베이스라인)</b>의 <b>RMSE · MAE · MAPE</b> 비교표로 완벽히 마무리합니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시계열 실기 최상급 가산점: 계절 나이브(Seasonal Naive) 베이스라인 대비 개선율!',
              text: '"단순 전년 동월 값 예측(Seasonal Naive RMSE=42.1) 및 Holt-Winters(RMSE=28.4) 대비 SARIMA(1,1,1)(0,1,1)12가 Test RMSE=21.7(MAPE 3.8%)로 가장 우수하며 잔차 Ljung-Box p=0.41로 백색잡음 조건을 만족한다"고 닫으면 만점입니다!'
            },
            glossary: [
              {
                term: 'get_forecast(steps=h) & conf_int()',
                easy: 'statsmodels SARIMAX에서 미래 h스텝의 점예측(predicted_mean)과 95% 예측 신뢰구간(하한·상한 conf_int)을 동시에 반환하는 핵심 예측 메서드입니다.',
                analogy: '내일 날씨를 "25도"라는 숫자 하나만 말하지 않고 "23~27도 사이(95% 신뢰)"라는 오차 범위까지 함께 제시하는 기상청 예보 방식입니다.',
                examTip: '로그 변환 모형에서 <code>np.exp(fc.predicted_mean)</code>은 엄밀히 중앙값 예측(기하평균)이며, 평균 보정이 필요하면 분산의 절반(<code>exp(μ + σ²/2)</code>)을 언급할 수 있습니다.'
              },
              {
                term: '계절 나이브(Seasonal Naive) 베이스라인',
                easy: '복잡한 모델 없이 "올해 7월 예측값 = 작년 7월 실제값(Y_(t-s))"으로 단순 예측하는 시계열 최소 기준선입니다.',
                analogy: '정교한 AI 모델이 최소한 "작년 오늘 매출 그대로 찍기"보다는 훨씬 잘 맞춰야 가치가 있음을 증명하는 기준선입니다.',
                examTip: '이 단순 기준선 대비 SARIMA의 RMSE 개선율을 함께 적으면 분석 보고서의 설득력이 급상승합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '시계열 실기 후반부 3단계(AIC 그리드 탐색 → Ljung-Box/plot_diagnostics → 예측·역변환·비교표)' },
              { type: 'add', text: 'SARIMA vs Holt-Winters vs Seasonal Naive 3종 Test RMSE/MAPE 비교 마감 패턴' }
            ],
            paper: '<b>핵심 교과서:</b> Hyndman & Athanasopoulos (2021), <i>FPP3</i> Ch. 5.8 (Evaluating Point Forecast Accuracy)',
            hud: [
              { label: '4단계 탐색', value: 'try/except 루프 최소 AIC', level: 'good' },
              { label: '5단계 진단', value: 'Ljung-Box p > 0.05 통과', level: 'good' },
              { label: '6단계 비교', value: 'SARIMA vs Holt-Winters RMSE', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't4', x: 24, y: 42, w: 235, h: 175, tone: 'blue', title: 'Step 4 · AIC/BIC 탐색', sub: '동일 (d,D) 내 그리드 루프', badge: 'try/except 안전', badgeTone: 'blue', lines: ['• SARIMAX(order, seasonal)', '• 후보 (p,q)(P,Q) 조합 평가', '• AIC 최소 + 계수 유의성', '• 수렴 실패 조합 예외 스킵'] },
                { id: 't5', x: 292, y: 42, w: 235, h: 175, tone: 'violet', title: 'Step 5 · 잔차 진단', sub: 'plot_diagnostics + Ljung-Box', badge: 'p > 0.05 합격', badgeTone: 'violet', lines: ['• acorr_ljungbox() > 0.05', '• 잔차 ACF 밴드 내부 확인', '• Q-Q 정규성 · 분산 일정', '• 미통과 시 차수 보완'] },
                { id: 't6', x: 560, y: 42, w: 232, h: 175, tone: 'green', pulse: true, title: 'Step 6 · 예측 & 비교', sub: 'get_forecast + 95% CI', badge: '최종 리포트', badgeTone: 'green', lines: ['• 로그 시 np.exp() 역변환', '• Train/Test/예측/CI 1장 plot', '• Holt-Winters와 RMSE 비교', '• 비즈니스 수요 제언 마감'] },
                { id: 'code', x: 55, y: 266, w: 710, h: 118, tone: 'neutral', title: 'ADP 실기 시계열 100점 예측 그래프 필수 요소 4가지', sub: 'plt.plot(train) + plt.plot(test, label="Actual") + plt.plot(pred, "--", label="Forecast") + plt.fill_between(ci.index, ci.iloc[:,0], ci.iloc[:,1], alpha=0.2)', lines: ['• 예측 그래프 밑에 RMSE · MAE · MAPE 3대 지표 비교표를 붙이면 시계열 파트는 사실상 만점 보장입니다!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'normal' },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok' },
                { id: 'w3', d: 'M 676 217 L 600 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-9-4-cbt-time-strategy',
        unit: '9-4',
        title: '4시간(240분) 오픈북 CBT 시간 배분 · 코드 검증 & 75점 돌파 실전 전략',
        subtitle: '시험 당일 240분을 분 단위로 쪼개어 에러 없이 모든 소문항을 완주하고 75점 벽을 넘는 최종 체크리스트',
        tags: [
          { text: '240분 전략', tone: 'sand' },
          { text: '최종 합격', tone: 'mint' }
        ],
        goals: [
          '240분 실기 타임라인(문제 파악 10분 · ML 파트 110분 · 통계/시계열 파트 90분 · 재실행/리포트 마감 30분) 확립',
          '인터넷 차단 환경에서 dir() · help() · inspect.signature()로 함수 시그니처를 10초 만에 조회하는 생존 기술 체득',
          '제출 직전 치명적 감점(에러 셀 · 미실행 출력 · 근거 누락 · 파일명 오류)을 0으로 만드는 최종 검수 체크리스트 완성'
        ],
        legend: [
          { kind: 'data', label: '시간 블록 진행' },
          { kind: 'warn', label: '타임오버 방어선' },
          { kind: 'ok', label: '75점+ 최종 제출' }
        ],
        steps: [
          {
            short: '240분 실전 타임라인 & 부분 점수 극대화 전략',
            badge: '4시간 타임라인',
            badgeTone: 'red',
            title: '머신러닝 튜닝에 3시간을 쓰면 통계 50점이 백지가 되어 무조건 탈락합니다 — 110분 타임박스를 엄수하세요',
            body: '<p>ADP 실기 240분(4시간)은 길어 보이지만, EDA와 GridSearch에 빠지면 순식간에 2시간 반이 증발합니다. 합격자들의 공통 철칙은 <b>엄격한 타임박스(Time-boxing)</b>입니다: ① <b>0~10분(전체 조감)</b>: ML·통계 모든 소문항과 데이터 파일(행/열·타깃·시계열 여부) 훑고 전략 수립, ② <b>10~120분(ML 파트 110분)</b>: EDA 15분 → 전처리/파이프라인 25분 → 3종 모델·불균형 비교 30분 → 튜닝·SHAP·임계치·리포트 40분(<b>120분 땡 하면 미련 없이 통계 파트로 이동!</b>).</p><p>③ <b>120~210분(통계·시계열 파트 90분)</b>: 쉬운 통계 소문항부터 빠르게 점수 회수 → 4단계 템플릿으로 가설·가정·검정·결론 완결, ④ <b>210~240분(최종 마감 30분)</b>: 미완성 마크다운 해석 보강 + <b>Restart & Run All 전체 재실행 검증</b> + 제출 형식(PDF/HTML/ipynb 규정 확인) 최종 점검입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험장 생존 원칙: 100점짜리 1파트보다 80점짜리 2파트가 무조건 합격입니다!',
              text: 'ML 파트에서 F1을 0.84에서 0.85로 올리려고 40분을 더 쓰는 건 최악의 전략입니다(배점 차이 0~1점). 그 40분으로 통계 소문항 2~3개를 완벽히 풀면 20~25점을 더 벌어 가볍게 80점대로 합격합니다!'
            },
            glossary: [
              {
                term: '타임박싱(Time-boxing)',
                easy: '각 문제 파트에 최대 투입 시간(ML 110분, 통계 90분)을 미리 못 박아 두고, 시간이 끝나면 다음 파트로 강제 이동해 백지 제출 참사를 막는 시간 관리법입니다.',
                analogy: '마라톤에서 초반 10km를 전력 질주하다 후반에 기권하지 않도록 5km마다 정해진 페이스 시계를 맞추고 달리는 전략입니다.',
                examTip: '통계 파트가 더 자신 있다면 아예 <b>통계 파트(90분)를 먼저 100% 끝내 45점을 확보</b>한 뒤 ML 파트(120분)에 진입하는 역순 전략도 매우 강력합니다!'
              },
              {
                term: '오프라인 내장 도움말(help · dir · ?)',
                easy: '인터넷이 끊긴 Jupyter 환경에서 함수 이름 뒤에 물음표(예: stats.mannwhitneyu?)를 붙이거나 dir(stats)를 쳐서 공식 문서와 파라미터 이름을 즉시 확인하는 생존 기술입니다.',
                analogy: '인터넷 검색창 대신 파이썬 내부에 기본 탑재된 오프라인 공식 백과사전을 1초 만에 펼쳐 보는 단축키입니다.',
                examTip: '<code>?func</code>(요약 도움말), <code>??func</code>(소스코드 포함), <code>[m for m in dir(stats) if "test" in m]</code> 키워드 검색 3종을 손에 익혀 두세요.'
              }
            ],
            changes: [
              { type: 'add', text: '240분 4블록 타임라인(10분 조감 → 110분 ML → 90분 통계 → 30분 재실행 마감)' },
              { type: 'add', text: '오프라인 내장 도움말(? / dir / 키워드 필터링) 생존 기술 정리' }
            ],
            paper: '<b>실전 전략:</b> K-DATA ADP 실기 CBT 응시 규정 및 고득점 합격자 공통 시간 배분 분석',
            hud: [
              { label: 'ML 타임박스', value: '최대 110분 엄수', level: 'warn' },
              { label: '통계 타임박스', value: '90분 (우선 확보 가능)', level: 'good' },
              { label: '최종 검수', value: '마감 30분 전 전체 재실행', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'b1', x: 22, y: 42, w: 145, h: 175, tone: 'neutral', title: '0~10분 (10m)', sub: '전체 문제 조감', badge: '전략 수립', badgeTone: 'blue', lines: ['• 모든 소문항 확인', '• 데이터 크기·타입', '• 통계/시계열 난이도', '• 풀이 순서 확정'] },
                { id: 'b2', x: 184, y: 42, w: 192, h: 175, tone: 'blue', title: '10~120분 (110m)', sub: 'ML 파트 (50점)', badge: '타임박스 엄수!', badgeTone: 'amber', lines: ['• EDA 15m + 전처리 25m', '• 3종 모델·SMOTE 30m', '• 튜닝·SHAP·제언 40m', '• 120분 도달 시 강제이동'] },
                { id: 'b3', x: 393, y: 42, w: 192, h: 175, tone: 'violet', pulse: true, title: '120~210분 (90m)', sub: '통계 · 시계열 (50점)', badge: '확실한 점수밭', badgeTone: 'violet', lines: ['• 4단계 템플릿 기계적용', '• 가설·사전검정·사후', '• 시계열 6단계 완주', '• 쉬운동작 먼저 회수'] },
                { id: 'b4', x: 602, y: 42, w: 190, h: 175, tone: 'green', title: '210~240분 (30m)', sub: '검산 · 재실행 · 제출', badge: '합격 확정 구간', badgeTone: 'green', lines: ['• Restart & Run All', '• 에러 셀 0개 확인', '• 마크다운 근거 보강', '• 최종 저장·제출 완료'] },
                { id: 'surv', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '오프라인 시험장 함수명 잊었을 때 5초 복구 커맨드', sub: '[x for x in dir(stats) if "rank" in x]   |   help(stats.kruskal)   |   SARIMAX? (Jupyter 파라미터 즉시 팝업)', lines: ['• 중간중간 Ctrl+S(수시 저장) 필수! 무거운 GridSearch는 n_iter=20으로 제한해 커널 다운·메모리 초과를 원천 차단하세요.'] }
              ],
              wires: [
                { id: 'w1', d: 'M 167 130 L 184 130', style: 'normal' },
                { id: 'w2', d: 'M 376 130 L 393 130', style: 'warn', label: '120m', labelX: 384, labelY: 114 },
                { id: 'w3', d: 'M 585 130 L 602 130', style: 'ok', label: '210m', labelX: 593, labelY: 114 },
                { id: 'w4', d: 'M 697 217 L 620 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '최종 제출 전 10대 무결점 체크리스트',
            badge: '75점+ 최종 완결',
            badgeTone: 'green',
            title: '이 10가지 최종 점검을 통과한 답안지는 75점 합격선을 여유롭게 뛰어넘습니다',
            body: '<p>시험 종료 20분 전, 새로운 모델을 더 돌리지 말고 아래 <b>ADP 실기 최종 10대 무결점 체크리스트</b>로 감점 구멍을 모조리 메우세요. ① 모든 셀 <code>Restart & Run All</code> 에러 0개 및 그래프 출력 보존, ② <code>random_state=42</code> 고정으로 본문 숫자와 셀 출력 100% 일치, ③ ML 분할 전 전처리/SMOTE <b>데이터 누수 0건</b>, ④ EDA에서 지적한 모든 문제(결측·이상치·왜도·불균형)가 전처리에 1:1 반영, ⑤ <b>3종 이상 이질 모델 CV 비교표</b> + 최종 선정 근거 서술.</p><p>⑥ 변수 중요도(Permutation/SHAP) + 방향성 + 비즈니스 제언 포함, ⑦ 통계 모든 소문항에 <b>H₀/H₁ 명시 + 정규성/등분산 사전검정 + 통계량·p-value·결론</b> 완비, ⑧ 3집단 이상 유의 시 <b>사후검정(Tukey/Dunn)</b> 누락 없음, ⑨ 시계열 <b>ADF 정상성 + Ljung-Box 잔차진단 + Test 예측·CI 그래프</b> 완비, ⑩ 문제 번호별 마크다운 헤더(<code>## 1-1</code>, <code>## 2-1</code>)로 채점자 가독성 극대화!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '축하합니다! ADP 마스터 코스 10모듈 · 40유닛 · 80스텝 전 과정을 완주했습니다',
              text: '이제 전용 실험실(Lab 1 Ridge/Lasso · Lab 2 ARIMA 판독기 · Lab 3 통계 검정 내비게이터)에서 핵심 직관을 반복 훈련하고, 기출 모의 데이터로 240분 리허설을 2회만 완주하면 ADP 최종 합격이 눈앞에 있습니다!'
            },
            glossary: [
              {
                term: '답안 구조화(Markdown Header 체계)',
                easy: '시험지 문제 번호(1-1, 1-2, 2-1…)와 정확히 일치하는 큰 제목 헤더와 요약 표를 넣어 채점자가 원하는 답을 1초 만에 찾게 만드는 편집 습관입니다.',
                analogy: '목차와 소제목이 깔끔한 논문과 아무 구분 없이 글만 빽빽한 메모지 중 어느 쪽이 채점자에게 높은 점수를 받을지는 자명합니다.',
                examTip: '각 소문항 맨 아래에 "**[결론 요약]** ..." 굵은 글씨 2줄을 달아 두면 채점 시 누락 없이 모든 배점을 챙길 수 있습니다.'
              },
              {
                term: '240분 모의 리허설(Mock Exam)',
                easy: '실제 시험과 똑같이 인터넷을 끄고 타이머 4시간을 켠 채 ML 1세트 + 통계/시계열 1세트를 처음부터 끝까지 완주해 보는 최종 실전 훈련입니다.',
                analogy: '수영 이론서를 다 읽고도 물에 들어가 4시간 완영을 한 번 해봐야 호흡과 페이스 조절이 몸에 익는 것과 같습니다.',
                examTip: '최소 2회 이상 오프라인 리허설을 돌리며 자주 까먹는 statsmodels/scipy 임포트 경로를 자신만의 1장 요약 치트시트로 정리하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '최종 제출 전 10대 무결점 체크리스트(ML 6항목 + 통계/시계열 3항목 + 가독성 1항목)' },
              { type: 'add', text: 'ADP 10모듈 40유닛 완주 및 3종 인터랙티브 실험실·240분 리허설 연계' }
            ],
            paper: '<b>마스터 완주:</b> K-DATA ADP 필기 5과목(70점↑) + 실기 CBT(75점↑) 통합 최종 체크리스트',
            hud: [
              { label: '완주 범위', value: '10모듈 · 40유닛 · 80스텝', level: 'good' },
              { label: '최종 목표', value: '필기 70+ · 실기 75+ 돌파', level: 'good' },
              { label: '실전 마무리', value: '실험실 3종 + 240분 리허설', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 40, w: 235, h: 185, tone: 'blue', title: 'ML 파트 5대 검수', sub: '50점 중 42점+ 확보', badge: '누수 0%', badgeTone: 'blue', lines: ['• EDA→전처리 1:1 근거', '• Split 후 Train만 fit/SMOTE', '• 이질 3종+ 모델 CV 표', '• SHAP/순열 + 임계치 최적화', '• 한계점 & 현업 제언 3줄'] },
                { id: 'c2', x: 292, y: 40, w: 235, h: 185, tone: 'violet', title: '통계 · 시계열 4대 검수', sub: '50점 중 40점+ 확보', badge: '가정·진단 완비', badgeTone: 'violet', lines: ['• H0/H1 · 단측/양측 명시', '• Shapiro/Levene/기대빈도', '• 3집단+ 유의 시 사후검정', '• ADF(p<0.05) + Ljung-Box', '  (p>0.05) + 예측 CI 그래프'] },
                { id: 'c3', x: 560, y: 40, w: 232, h: 185, tone: 'amber', title: '실행 · 가독성 검수', sub: '감점 0점 방어', badge: 'Restart & Run All', badgeTone: 'amber', lines: ['• 에러 셀 0개 완벽 실행', '• random_state 재현성 일치', '• 문제번호 ## 헤더 정리', '• 소문항별 [결론 요약] 굵게', '• 제출 파일명·포맷 최종확인'] },
                { id: 'win', x: 70, y: 274, w: 680, h: 112, tone: 'green', pulse: true, title: 'ADP (데이터분석 전문가) 최종 합격! — 필기 70점↑ · 실기 75점↑ 달성', sub: '수리통계 · 회귀 · 시계열 ARIMA · 앙상블 · XAI · 컨설팅 리포트까지 전 영역을 장악한 데이터 분석 전문가 완성', badge: 'ADP MASTER PASS', badgeTone: 'green', lines: ['• 다음 스텝: 상단 [ADP 실전 실험실] 탭에서 3종 인터랙티브 시뮬레이터로 감각을 100% 체화하세요!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 141 225 L 250 274', style: 'ok' },
                { id: 'w2', d: 'M 409 225 L 410 274', style: 'ok' },
                { id: 'w3', d: 'M 676 225 L 570 274', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
