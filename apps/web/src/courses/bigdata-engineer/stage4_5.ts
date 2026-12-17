import type { CourseModule } from '@diagram-hub/shared';

export const bigdataStage4_5: CourseModule[] = [
  {
    id: 'bda-m4',
    code: 'Stage 4',
    title: '[4과목] 빅데이터 결과 해석 & 평가',
    color: '#059669',
    lessons: [
      {
        id: 'bda-4-1-classification-metrics',
        unit: '4-1',
        title: '분류 평가지표: 혼동행렬 · 정밀도 · 재현율 · F1 & ROC-AUC',
        subtitle: '스팸 필터는 정밀도, 암 진단은 재현율: 혼동행렬 4칸에서 6개 지표와 ROC 곡선까지 완벽 계산',
        tags: [
          { text: '4과목 1순위', tone: 'mint' },
          { text: '계산 단골', tone: 'blue' }
        ],
        goals: [
          '혼동행렬(TP · FP · FN · TN)과 제1종 오류(FP) · 제2종 오류(FN)의 대응 관계 이해',
          '정확도 · 정밀도(Precision) · 재현율(Recall/민감도) · 특이도(Specificity) · F1-Score 공식 암기',
          '임계치(Threshold) 이동에 따른 정밀도-재현율 트레이드오프와 ROC-AUC(0.5~1.0) 해석'
        ],
        legend: [
          { kind: 'ok', label: '정분류 (TP · TN)' },
          { kind: 'bad', label: '오분류 (FP · FN)' },
          { kind: 'meta', label: '임계치 · 곡선 평가' }
        ],
        steps: [
          {
            short: '혼동행렬 4칸 & 5대 공식',
            badge: '필기·실기 최빈출',
            badgeTone: 'green',
            title: '정밀도는 "예측 양성 중 진짜", 재현율은 "실제 양성 중 찾아낸 비율"입니다',
            body: '<p>이진 분류 모델의 성적표인 <span class="term">혼동행렬(Confusion Matrix)</span>은 실제값(True/False)과 예측값(Positive/Negative)을 교차한 4칸입니다: <b>TP</b>(진짜 양성을 양성으로 적중), <b>TN</b>(진짜 음성을 음성으로 적중), <b>FP</b>(음성인데 양성이라 오탐 — <b>1종 오류</b>), <b>FN</b>(양성인데 음성이라 놓침 — <b>2종 오류</b>).</p><p>필기 100% 출제 공식은 <b>정밀도(Precision) = TP / (TP + FP)</b>(예측 양성 기준), <b>재현율(Recall · 민감도 TPR) = TP / (TP + FN)</b>(실제 양성 기준), <b>특이도(Specificity) = TN / (TN + FP)</b>, 그리고 정밀도와 재현율의 <b>조화평균</b>인 <b>F1-Score = 2 × (P × R) / (P + R)</b>입니다. <b>스팸 메일 차단</b>(정상 메일 오탐 방지)은 정밀도가, <b>암 진단 · 사기 탐지</b>(환자/사기 놓침 방지)는 재현율이 핵심입니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'F1-Score는 산술평균이 아니라 "조화평균"!',
              text: '정밀도=1.0, 재현율=0.0일 때 산술평균은 0.5지만, 조화평균 F1-Score는 0.0이 되어 한쪽만 치우친 가짜 고성능을 정확히 걸러냅니다.'
            },
            glossary: [
              {
                term: '정밀도(Precision) vs 재현율(Recall)',
                easy: '정밀도는 모델이 "맞다"고 찍은 것 중 실제 정답 비율이고, 재현율은 실제 정답 전체 중 모델이 안 놓치고 찾아낸 비율입니다.',
                analogy: '어부가 그물을 던져 잡은 것 중 진짜 참치 비율이 정밀도, 바다의 모든 참치 중 그물로 건져 올린 비율이 재현율입니다.',
                examTip: '분모만 기억하세요! 정밀도 분모 = 예측 양성(TP+FP), 재현율 분모 = 실제 양성(TP+FN).'
              },
              {
                term: '특이도(Specificity)와 FPR',
                easy: '특이도는 실제 음성(정상) 중 모델이 음성이라고 정확히 걸러낸 비율 TN/(TN+FP)이며, 1 - 특이도가 바로 거짓 양성률(FPR)입니다.',
                analogy: '건강한 사람 100명 중 95명에게 "정상" 판정을 내리면 특이도 95%, 억울하게 오진한 5%가 FPR입니다.',
                examTip: 'ROC 곡선의 X축이 바로 <code>FPR = 1 - 특이도 = FP / (FP + TN)</code>입니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'Accuracy = (TP+TN)/N  |  Precision = TP/(TP+FP)  |  Recall(TPR) = TP/(TP+FN)' },
              { type: 'add', text: 'Specificity = TN/(TN+FP)  |  F1 = 2·P·R/(P+R) (조화평균)' }
            ],
            paper: '<b>참고 도서:</b> Fawcett (2006), <i>An Introduction to ROC Analysis</i> / Scikit-learn <code>classification_report</code>',
            hud: [
              { label: '스팸/추천', value: '정밀도(Precision) 중시', level: 'neutral' },
              { label: '암/사기/불량', value: '재현율(Recall) 중시', level: 'warn' },
              { label: '불균형 종합', value: 'F1 (조화평균)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'tp', x: 24, y: 38, w: 225, h: 160, tone: 'green', pulse: true, title: 'TP (True Positive)', sub: '실제 양성 → 예측 양성', badge: '적중 ✓', badgeTone: 'green', lines: ['• 암 환자를 암으로 진단', '• Precision · Recall 분자'] },
                { id: 'fn', x: 278, y: 38, w: 225, h: 160, tone: 'red', title: 'FN (False Negative)', sub: '실제 양성 → 예측 음성', badge: '2종 오류(놓침)', badgeTone: 'red', lines: ['• 암 환자를 정상으로 오진!', '• 재현율(Recall) 급락 원인'] },
                { id: 'fp', x: 24, y: 228, w: 225, h: 160, tone: 'amber', title: 'FP (False Positive)', sub: '실제 음성 → 예측 양성', badge: '1종 오류(오탐)', badgeTone: 'amber', lines: ['• 정상 메일을 스팸 처리!', '• 정밀도(Precision) 급락 원인'] },
                { id: 'tn', x: 278, y: 228, w: 225, h: 160, tone: 'blue', title: 'TN (True Negative)', sub: '실제 음성 → 예측 음성', badge: '적중 ✓', badgeTone: 'blue', lines: ['• 정상인을 정상으로 판정', '• 특이도(Specificity) 분자'] },
                { id: 'fm', x: 545, y: 38, w: 248, h: 350, tone: 'violet', title: '핵심 5대 공식 요약', sub: '필기·실기 100% 필수 암기', badge: 'FORMULAS', badgeTone: 'violet', lines: ['1. 정확도 = (TP+TN) / 전체', '2. 정밀도 = TP / (TP+FP)', '3. 재현율 = TP / (TP+FN)', '4. 특이도 = TN / (TN+FP)', '5. F1 = 2·P·R / (P+R)', '   (정밀도·재현율 조화평균)', '• 실험실 1번에서 직접 체험!'] }
              ],
              wires: [
                { id: 'cm1', d: 'M 503 118 L 545 118', style: 'ok' },
                { id: 'cm2', d: 'M 503 308 L 545 308', style: 'normal' }
              ],
              packets: [
                { wire: 'cm1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'cm2', kind: 'meta', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'ROC 곡선 & AUC 해석',
            badge: '실기 2유형 단골',
            badgeTone: 'blue',
            title: '임계치에 흔들리지 않는 만능 성적표: ROC 곡선이 왼쪽 위 모서리에 붙을수록 최고입니다',
            body: '<p>로지스틱 회귀나 랜덤포레스트는 0~1 확률을 출력한 뒤 임계치(Threshold, 기본 0.5)로 0/1을 나눕니다. 임계치를 낮추면 재현율은 올라가지만 정밀도가 떨어지는 <b>트레이드오프</b>가 발생합니다. 모든 가능한 임계치에 대해 모델의 순수 분류 실력을 한 번에 평가하는 그래프가 <span class="term">ROC 곡선</span>입니다.</p><p>ROC 곡선은 <b>X축 = FPR(1 - 특이도, 거짓 양성률)</b>, <b>Y축 = TPR(재현율/민감도)</b>로 그리며, 곡선 아래 면적이 <span class="term">AUC(Area Under Curve)</span>입니다. 무작위 동전 던지기는 대각선(<b>AUC = 0.5</b>), 완벽한 모델은 왼쪽 상단 모서리에 직각으로 붙어 <b>AUC = 1.0</b>이 됩니다. 빅분기 실기 2유형에서 가장 자주 요구하는 평가지표가 바로 <code>roc_auc_score</code>입니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실기 2유형 ROC-AUC 절대 규칙',
              text: '평가지표가 ROC-AUC일 때는 0/1 정수(<code>predict</code>)가 아니라 반드시 양성 클래스 확률(<code>predict_proba(X_test)[:, 1]</code>)을 제출해야 점수가 크게 올라갑니다!'
            },
            glossary: [
              {
                term: 'ROC 곡선(Receiver Operating Characteristic)',
                easy: '분류 임계치를 1에서 0으로 바꿔 가며 X축에 오탐률(FPR = 1-특이도), Y축에 재현율(TPR)을 찍어 연결한 성능 곡선입니다.',
                analogy: '금속탐지기 민감도를 약하게~강하게 돌려보며 "금(TPR)을 많이 찾으면서 돌(FPR)은 덜 줍는 곡선"을 그리는 것입니다.',
                examTip: 'X축 = FPR(= 1 - 특이도), Y축 = TPR(= 민감도 = 재현율). 축 이름을 바꿔 놓는 오답이 자주 나옵니다!'
              },
              {
                term: 'AUC(Area Under the ROC Curve)',
                easy: 'ROC 곡선 아래쪽 넓이(0.5 ~ 1.0)로, 임의의 양성 샘플에 음성 샘플보다 더 높은 점수를 줄 확률을 의미합니다.',
                analogy: '시험 점수 100점 만점으로 환산한 모델의 종합 순위 매기기 능력입니다(0.5=찍기, 0.8↑=우수, 0.9↑=최상).',
                examTip: 'AUC는 클래스 비율 변화와 임계치 설정에 무관(Threshold-invariant)한 장점이 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ROC 곡선: X축 = FPR(1 - 특이도), Y축 = TPR(민감도/재현율)' },
              { type: 'add', text: 'AUC 해석: 1.0(완벽) > 0.8(우수) > 0.5(무작위 대각선) > <0.5(반대 예측)' }
            ],
            paper: '<b>참고 문서:</b> Scikit-learn <code>metrics.roc_auc_score</code> & <code>metrics.roc_curve</code>',
            hud: [
              { label: 'ROC X / Y축', value: 'FPR(1-특이도) / TPR(재현율)', level: 'good' },
              { label: 'AUC 범위', value: '0.5(랜덤) ~ 1.0(완벽)', level: 'good' },
              { label: '실기 2유형 팁', value: 'predict_proba()[:, 1] 제출', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'roc_ch', x: 24, y: 38, w: 355, h: 350, tone: 'blue', title: 'ROC 곡선 비교 (Y=TPR, X=FPR)', sub: '좌상단(0,1)에 가까울수록 AUC → 1.0', badge: 'ROC-AUC', badgeTone: 'blue', chart: { type: 'equity', series: [{ label: '우수 모델 (AUC 0.92)', color: '#10b981', points: [0, 52, 76, 88, 94, 98, 100] }, { label: '보통 모델 (AUC 0.72)', color: '#3b82f6', points: [0, 28, 48, 65, 80, 91, 100] }, { label: '무작위 기준 (AUC 0.50)', color: '#94a3b8', dashed: true, points: [0, 17, 33, 50, 67, 83, 100] }] } },
                { id: 'roc_r1', x: 430, y: 38, w: 360, h: 162, tone: 'green', pulse: true, title: 'ROC-AUC 해석 핵심 기준', sub: '임계치 독립적(Threshold-Free) 순위 평가', badge: 'INTERPRET', badgeTone: 'green', lines: ['• X축 = FPR = FP/(FP+TN) = 1 - 특이도', '• Y축 = TPR = TP/(TP+FN) = 민감도(재현율)', '• AUC = 0.5: 동전 던지기 수준 (변별력 0)', '• AUC → 1.0: 완벽 분류 (좌상단 밀착)'] },
                { id: 'roc_r2', x: 430, y: 226, w: 360, h: 162, tone: 'amber', title: '극심한 불균형과 PR-AUC 보완', sub: '양성이 0.1%일 때의 추가 평가 관점', badge: 'PRO TIP', badgeTone: 'amber', lines: ['• TN이 압도적으로 크면 FPR이 작게 보이는 착시', '• 이 경우 Precision-Recall 곡선(PR-AUC) 병행', '• 실기 2유형에서 ROC-AUC 평가 시 반드시', '  predict_proba(X_test)[:, 1] 사용!'] }
              ],
              wires: [
                { id: 'rc_w1', d: 'M 379 120 L 430 120', style: 'ok' },
                { id: 'rc_w2', d: 'M 379 305 L 430 305', style: 'warn' }
              ],
              packets: [
                { wire: 'rc_w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'rc_w2', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-4-2-regression-cv',
        unit: '4-2',
        title: '회귀 평가지표(MAE·MSE·RMSE·MAPE·R²) & 교차검증(K-Fold)',
        subtitle: '이상치에 민감한 RMSE vs 강건한 MAE, 변수 추가 함정을 막는 수정 R², 그리고 데이터 누수 없는 교차검증',
        tags: [
          { text: '회귀 지표', tone: 'mint' },
          { text: '교차검증', tone: 'blue' }
        ],
        goals: [
          'MAE · MSE · RMSE · MAPE · RMSLE의 수식 특성과 이상치·단위 민감도 비교',
          '결정계수 R²(SSR/SST)의 한계와 변수 개수 페널티를 주는 수정 결정계수(Adjusted R²) 이해',
          'Hold-out · K-Fold · Stratified K-Fold(불균형 분류) · LOOCV 검증 방식 구분'
        ],
        legend: [
          { kind: 'data', label: '오차·폴드 분할' },
          { kind: 'ok', label: '일반화 성능 추정' },
          { kind: 'warn', label: '이상치·과적합 주의' }
        ],
        steps: [
          {
            short: '회귀 지표 5종 & 수정 R²',
            badge: '실기 2유형 회귀',
            badgeTone: 'green',
            title: 'RMSE는 큰 오차를 제곱으로 세게 혼내고, R²는 변수가 늘면 무조건 올라가는 함정이 있습니다',
            body: '<p>연속형 예측(회귀) 모델의 오차(<code>e = y - ŷ</code>)를 재는 대표 지표는 다섯 가지입니다: <b>MAE</b>(절댓값 평균 — 이상치에 강건, 단위 동일), <b>MSE</b>(제곱 평균 — 큰 오차에 강한 패널티, 단위 제곱), <b>RMSE</b>(MSE에 루트 — <b>실기 2유형 회귀 최다 출제</b>, 원본 단위 복원), <b>MAPE</b>(퍼센트 오차 — 단위가 달라도 비교 가능하나 실제값 <code>y=0</code>이면 계산 불가).</p><p>모델의 설명력을 0~1로 나타내는 <span class="term">결정계수 R²</span> = <code>1 - SSE/SST = SSR/SST</code>는 쓸모없는 독립변수라도 계속 추가하면 <b>무조건 증가하는 단점</b>이 있습니다. 이를 해결해 변수 개수(p)에 패널티를 부여한 것이 <span class="term">수정 결정계수(Adjusted R²)</span>이며, 다중회귀 비교에는 반드시 수정 R²를 씁니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SST = SSR + SSE & 수정 R² 필기 단골!',
              text: '총변동(SST) = 회귀변동(SSR) + 오차변동(SSE). R² = SSR/SST = 1 - SSE/SST. 다중회귀에서 무의미한 변수를 넣으면 R²는 오르지만 수정 R²는 떨어집니다!'
            },
            glossary: [
              {
                term: 'RMSE vs MAE',
                easy: 'MAE는 오차의 절댓값 평균, RMSE는 오차를 제곱해 평균 낸 뒤 루트를 씌운 지표입니다(둘 다 0에 가까울수록 우수).',
                analogy: '시험 실수 10점짜리 1번과 2점짜리 5번을 똑같이 취급하면 MAE, 10점짜리 큰 실수를 훨씬 엄격히 감점하면 RMSE입니다.',
                examTip: '오차를 제곱하므로 RMSE ≥ MAE가 항상 성립하며, 이상치가 있을 때 RMSE가 훨씬 민감하게 치솟습니다.'
              },
              {
                term: '수정 결정계수(Adjusted R²)',
                easy: '독립변수 개수가 늘어나면 R²가 인위적으로 올라가는 착시를 막기 위해 자유도(n-p-1)로 보정한 결정계수입니다.',
                analogy: '공부 과목을 늘릴수록 총점은 오르지만, 과목당 평균 효율을 따져 불필요한 과목을 거르는 성적 지표입니다.',
                examTip: '항상 <code>Adjusted R² ≤ R²</code>이며, 변수를 추가했는데 Adjusted R²가 줄어들면 그 변수는 빼야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'MAE(절댓값·이상치 강건) vs MSE/RMSE(제곱·큰 오차 엄격 · 실기 2유형 핵심)' },
              { type: 'add', text: 'MAPE(비율 오차, y=0 불가) · RMSLE(과소예측에 더 큰 패널티, 로그 오차)' },
              { type: 'add', text: 'R² = SSR/SST (변수↑ 무조건 증가) → 다중회귀는 수정 결정계수(Adj R²) 비교' }
            ],
            paper: '<b>참고 문서:</b> Scikit-learn Regression Metrics (`root_mean_squared_error`, `r2_score`, `mean_absolute_error`)',
            hud: [
              { label: '실기 최빈출', value: 'RMSE · R²', level: 'good' },
              { label: '이상치 강건', value: 'MAE (절댓값)', level: 'neutral' },
              { label: '다중회귀 비교', value: '수정 R² (Adj R²)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'err', x: 24, y: 36, w: 355, h: 170, tone: 'blue', title: '오차 크기 지표 (작을수록 우수 ↓)', sub: 'MAE · MSE · RMSE · MAPE · RMSLE', badge: 'ERROR ↓', badgeTone: 'blue', lines: ['• MAE: mean(|y - ŷ|) — 이상치에 강건', '• RMSE: sqrt(mean((y - ŷ)²)) — 큰 오차 민감', '• MAPE: mean(|(y - ŷ)/y|) — y=0 시 발산 주의', '• RMSLE: 과소예측 패널티 ↑ · 스케일 둔감'] },
                { id: 'r2', x: 435, y: 36, w: 355, h: 170, tone: 'green', pulse: true, title: '설명력 지표 (1에 가까울수록 우수 ↑)', sub: 'SST(총변동) = SSR(설명) + SSE(오차)', badge: 'R² / ADJ R²', badgeTone: 'green', lines: ['• R² = SSR / SST = 1 - (SSE / SST)', '• 함정: 무의미한 변수 추가해도 R² 무조건 ↑', '• 수정 R² = 1 - [(1-R²)(n-1) / (n-p-1)]', '• 변수 추가 타당성은 수정 R²로 판정!'] },
                { id: 'py', x: 55, y: 245, w: 710, h: 140, tone: 'violet', title: '실기 2유형 Python 회귀 평가지표 즉시 적용 코드', sub: 'sklearn 버전에 무관하게 100% 동작하는 안전 계산식', badge: 'PYTHON TIP', badgeTone: 'violet', lines: ['• RMSE 안전 공식: rmse = np.sqrt(mean_squared_error(y_val, pred))  # 모든 sklearn 버전 호환!', '• R² 공식: r2 = r2_score(y_val, pred)  |  MAE 공식: mae = mean_absolute_error(y_val, pred)', '• 정보량 기준(변수 선택): AIC = -2ln(L) + 2k  |  BIC = -2ln(L) + k·ln(n) (둘 다 작을수록 우수!)'] }
              ],
              wires: [
                { id: 'rg1', d: 'M 201 206 L 300 245', style: 'normal' },
                { id: 'rg2', d: 'M 612 206 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'rg1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'rg2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '교차검증 (K-Fold · Stratified · LOOCV)',
            badge: '일반화 성능 검증',
            badgeTone: 'blue',
            title: '한 번만 나누면 운에 따라 점수가 흔들립니다: K번 돌아가며 검증하는 K-Fold',
            body: '<p>데이터를 훈련(80%)과 검증(20%)으로 딱 한 번 나누는 <b>홀드아웃(Hold-out)</b>은 빠르지만, 분할 운에 따라 성능이 출렁이고 검증 데이터 20%를 학습에 못 쓰는 낭비가 있습니다. 이를 해결하는 표준 기법이 <span class="term">K-Fold 교차검증</span>입니다. 데이터를 K개(보통 5 또는 10) 덩어리로 나누어 매번 1개를 검증용, K-1개를 훈련용으로 번갈아 써서 <b>K개 점수의 평균</b>을 냅니다.</p><p>타깃 비율이 불균형한 분류 문제에서는 각 폴드마다 원본의 0/1 비율을 똑같이 유지해 나누는 <span class="term">층화 K-Fold(Stratified K-Fold)</span>가 필수입니다. 데이터가 아주 적을 때는 1건만 검증으로 빼고 N-1건으로 N번 학습하는 <b>LOOCV</b>를, 시계열에서는 미래가 과거로 새지 않도록 시간순으로 확장하는 <b>TimeSeriesSplit</b>을 씁니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '교차검증 4종 시험 1초 구분',
              text: 'Hold-out(1회 분할·빠름) / K-Fold(K회 평균·일반) / Stratified K-Fold(불균형 분류·클래스 비율 유지) / LOOCV(N회·극소표본·계산량 매우 큼·편향↓ 분산↑)!'
            },
            glossary: [
              {
                term: '층화 K-Fold(Stratified K-Fold)',
                easy: '각 폴드(조각) 안에 원본 데이터의 정답 클래스 비율(예: 사기 5%, 정상 95%)이 동일하게 들어가도록 보장하는 교차검증입니다.',
                analogy: '학년별 성비(남 60%, 여 40%)를 5개 분반 모두 똑같이 6:4로 맞춰 배정하는 편성 방식입니다.',
                examTip: '분류 문제에서 불균형 데이터 검증 시 반드시 선택해야 하는 정답 보기입니다. 회귀(연속형)에는 기본 K-Fold를 씁니다.'
              },
              {
                term: 'LOOCV(Leave-One-Out Cross-Validation)',
                easy: '전체 N개 데이터 중 딱 1개만 검증용으로 빼고 나머지 N-1개로 학습하기를 N번 반복하는 극단적 K-Fold(K=N)입니다.',
                analogy: '학생 100명 중 1명씩 돌아가며 100번 시험 감독을 맡기고 나머지 99명이 공부하는 방식입니다.',
                examTip: '장점: 데이터 손실 최소(낮은 편향). 단점: N번 학습으로 계산 비용 막대 & 훈련셋이 거의 겹쳐 추정 분산이 큼.'
              }
            ],
            changes: [
              { type: 'add', text: 'Hold-out → K-Fold(5/10겹 평균) → Stratified K-Fold(불균형 분류 필수)' },
              { type: 'add', text: 'LOOCV(K=N, 소표본) · TimeSeriesSplit(시계열 미래 누수 차단)' }
            ],
            paper: '<b>참고 도서:</b> James et al. (2023), <i>ISLP</i> Ch. 5 (Resampling Methods — Cross-Validation)',
            hud: [
              { label: '일반 표준', value: '5-Fold / 10-Fold CV', level: 'good' },
              { label: '불균형 분류', value: 'Stratified K-Fold 필수', level: 'good' },
              { label: '시계열 주의', value: '랜덤 셔플 금지(시간순)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'f1', x: 24, y: 40, w: 235, h: 105, tone: 'blue', title: 'Fold 1 회차', sub: '[검증 1] + [훈련 2·3·4·5]', badge: 'SCORE 1', badgeTone: 'blue', lines: ['• 검증 폴드 #1 성능 측정'] },
                { id: 'f2', x: 24, y: 164, w: 235, h: 105, tone: 'blue', title: 'Fold 2 회차', sub: '[검증 2] + [훈련 1·3·4·5]', badge: 'SCORE 2', badgeTone: 'blue', lines: ['• 검증 폴드 #2 성능 측정'] },
                { id: 'f3', x: 24, y: 288, w: 235, h: 105, tone: 'blue', title: 'Fold 5 회차 (K=5)', sub: '[검증 5] + [훈련 1·2·3·4]', badge: 'SCORE 5', badgeTone: 'blue', lines: ['• 모든 데이터가 1회씩 검증 참여'] },
                { id: 'avg', x: 325, y: 80, w: 205, h: 255, tone: 'green', pulse: true, title: 'K개 점수 평균', sub: 'Mean CV Score 산출', badge: 'GENERALIZE', badgeTone: 'green', lines: ['• 분할 운(변동성) 제거', '• 데이터 낭비 제로', '• 하이퍼파라미터 비교', '  신뢰도 극대화'] },
                { id: 'var', x: 575, y: 40, w: 218, h: 350, tone: 'violet', title: '상황별 검증 선택표', sub: '필기 4과목 100% 매칭', badge: 'GUIDE', badgeTone: 'violet', lines: ['• 대용량·빠른 확인:', '  Hold-out (8:2 분할)', '• 불균형 분류 문제:', '  Stratified K-Fold', '• 표본 극소(n<100):', '  LOOCV (K = N)', '• 시계열 데이터:', '  TimeSeriesSplit'] }
              ],
              wires: [
                { id: 'cv1', d: 'M 259 92 L 325 165', style: 'normal' },
                { id: 'cv2', d: 'M 259 216 L 325 207', style: 'normal' },
                { id: 'cv3', d: 'M 259 340 L 325 250', style: 'normal' },
                { id: 'cv4', d: 'M 530 207 L 575 207', style: 'ok' }
              ],
              packets: [
                { wire: 'cv1', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'cv2', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'cv3', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'cv4', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-4-3-tuning-diagnostics',
        unit: '4-3',
        title: '하이퍼파라미터 튜닝 & 편향-분산 트레이드오프 · 모형 진단',
        subtitle: '과소적합(높은 편향)과 과적합(높은 분산)을 학습곡선으로 진단하고 Grid/Random/Bayesian 튜닝으로 최적화',
        tags: [
          { text: '과적합 진단', tone: 'violet' },
          { text: '튜닝', tone: 'blue' }
        ],
        goals: [
          '편향(Bias)과 분산(Variance)의 트레이드오프와 모델 복잡도에 따른 총 오차 U자 곡선 이해',
          '파라미터(학습으로 추정) vs 하이퍼파라미터(사람이 사전 설정) 및 Grid·Random·Bayesian Search 비교',
          '선형회귀 잔차 진단 4대 가정(선형성·독립성·등분산성·정규성)과 검정 도구 연결'
        ],
        legend: [
          { kind: 'bad', label: '과소/과적합 오차' },
          { kind: 'meta', label: '하이퍼파라미터 탐색' },
          { kind: 'ok', label: '최적 복잡도 균형점' }
        ],
        steps: [
          {
            short: '편향-분산 트레이드오프 & 과적합',
            badge: 'ML 핵심 원리',
            badgeTone: 'red',
            title: '훈련 점수 99%인데 검증 점수 65%라면? 분산이 폭발한 과적합(Overfitting)입니다',
            body: '<p>모델의 총 예측 오차는 <b>총 오차 = 편향²(Bias²) + 분산(Variance) + 줄일 수 없는 잡음</b>으로 분해됩니다. 모델이 너무 단순하면(예: 곡선을 직선으로 근사) 훈련·검증 점수가 모두 낮은 <span class="term">과소적합(Underfitting · 높은 편향, 낮은 분산)</span>이 발생합니다.</p><p>반대로 모델이 너무 복잡하면(예: 깊이 무제한 트리) 훈련 데이터의 잡음까지 외워 훈련 점수는 99%지만 새 데이터에서 폭망하는 <span class="term">과적합(Overfitting · 낮은 편향, 높은 분산)</span>이 생깁니다. 과적합 처방은 <b>① 더 많은 데이터 확보, ② 불필요한 피처 축소/규제(L1/L2), ③ 트리 깊이 제한·가지치기·Dropout, ④ 배깅(랜덤포레스트) 앙상블</b>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '과녁 비유로 편향 vs 분산 1초 완벽 구분',
              text: '편향(Bias) = 화살이 과녁 정중앙에서 빗나간 정도(정확성 부족) / 분산(Variance) = 화살들이 제각각 흩어진 정도(일관성 부족, 과적합)!'
            },
            glossary: [
              {
                term: '편향-분산 트레이드오프(Bias-Variance Tradeoff)',
                easy: '모델을 복잡하게 만들면 편향(단순화 오차)은 줄지만 분산(데이터 민감도)이 커져, 둘의 합이 최소인 "적정 복잡도"를 찾아야 하는 원리입니다.',
                analogy: '기출문제를 대충 훑으면 편향↑(과소적합), 기출 오타까지 토씨 하나 안 틀리고 달달 외우면 분산↑(과적합)으로 새 문제에 약해집니다.',
                examTip: '배깅(Bagging)은 분산을 줄이고, 부스팅(Boosting)은 편향을 줄인다는 사실과 연결해서 꼭 기억하세요!'
              },
              {
                term: '학습 곡선(Learning Curve)',
                easy: '훈련 데이터 크기(또는 학습 횟수)가 늘어나면서 훈련 오차와 검증 오차가 어떻게 변하는지 그린 진단 그래프입니다.',
                analogy: '공부량에 따른 연습문제 성적과 모의고사 성적 추이표입니다. 둘 사이의 간격(Gap)이 크면 과적합입니다.',
                examTip: '훈련·검증 오차가 둘 다 높게 수렴하면 과소적합(모델 복잡도↑ 필요), 둘의 격차가 크면 과적합(데이터↑ 또는 규제↑ 필요)입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '과소적합(높은 편향·낮은 분산) → 모델 복잡도↑ · 피처 추가 · 규제 완화' },
              { type: 'add', text: '과적합(낮은 편향·높은 분산) → 데이터 증강 · 규제(L1/L2) · 가지치기 · 교차검증' }
            ],
            paper: '<b>참고 도서:</b> James et al. (2023), <i>ISLP</i> Ch. 2.2 (The Bias-Variance Trade-Off)',
            hud: [
              { label: '과소적합', value: '높은 편향(Bias ↑)', level: 'warn' },
              { label: '과적합', value: '높은 분산(Variance ↑)', level: 'bad' },
              { label: '최적점', value: '검증 오차 U자 최저점', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bv_ch', x: 24, y: 38, w: 355, h: 350, tone: 'violet', title: '복잡도별 오차 곡선 (U자 밸런스)', sub: '훈련 오차는 계속 ↓ · 검증 오차는 반등 ↑', badge: 'U-CURVE', badgeTone: 'violet', chart: { type: 'equity', series: [{ label: '검증 오차 (U자 최저점이 최적)', color: '#ef4444', points: [88, 62, 42, 34, 48, 68, 86] }, { label: '훈련 오차 (복잡할수록 감소)', color: '#3b82f6', dashed: true, points: [82, 56, 35, 22, 12, 6, 3] }] } },
                { id: 'uf', x: 430, y: 38, w: 360, h: 162, tone: 'amber', title: '과소적합 (Underfitting · 좌측 구간)', sub: '높은 편향(Bias↑) · 낮은 분산', badge: 'TOO SIMPLE', badgeTone: 'amber', lines: ['• 증상: 훈련·검증 점수 모두 낮음', '• 처방: 더 복잡한 모델(비선형·부스팅)', '• 처방: 유의미한 파생변수 추가, 규제 완화'] },
                { id: 'of', x: 430, y: 226, w: 360, h: 162, tone: 'red', pulse: 'bad', title: '과적합 (Overfitting · 우측 구간)', sub: '낮은 편향 · 높은 분산(Variance↑)', badge: 'TOO COMPLEX', badgeTone: 'red', lines: ['• 증상: 훈련 99% vs 검증 65% (큰 격차)', '• 처방: 데이터 확보, 피처 축소, L1/L2 규제', '• 처방: max_depth 제한, Dropout, 배깅 앙상블'] }
              ],
              wires: [
                { id: 'bv1', d: 'M 379 120 L 430 120', style: 'warn' },
                { id: 'bv2', d: 'M 379 305 L 430 305', style: 'bad' }
              ],
              packets: [
                { wire: 'bv1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'bv2', kind: 'bad', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '하이퍼파라미터 튜닝 & 잔차 진단',
            badge: '최적화 · 진단',
            badgeTone: 'green',
            title: '격자 탐색(Grid), 무작위 탐색(Random), 그리고 이전 결과를 학습하는 베이지안 최적화',
            body: '<p>모델 내부에서 데이터가 스스로 학습하는 값(회귀 계수, 신경망 가중치)은 <b>파라미터</b>이고, 학습 전에 사람이 직접 설정하는 값(<code>max_depth</code>, <code>n_estimators</code>, <code>learning_rate</code>, <code>C</code>)은 <span class="term">하이퍼파라미터</span>입니다. 튜닝 3대 기법은 모든 조합을 전수 조사하는 <b>Grid Search</b>(확실하나 조합 폭발), 무작위 표본으로 더 넓고 빠르게 찾는 <b>Random Search</b>(중요 변수 탐색에 유리), 이전 평가 결과로 확률 모델을 갱신해 유망 지점을 똑똑하게 찍는 <b>베이지안 최적화(Bayesian Optimization · Optuna)</b>입니다.</p><p>회귀 모형 적합 후에는 오차인 <b>잔차(Residual)</b>가 4대 가정을 만족하는지 진단합니다: <b>선형성</b>(잔차 산점도 패턴 없음), <b>독립성</b>(<b>Durbin-Watson ≈ 2</b>), <b>등분산성</b>(부채꼴 모양 없음 · Breusch-Pagan), <b>정규성</b>(Q-Q Plot 직선 · Shapiro-Wilk 검정).</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '잔차 진단 검정 도구 1초 암기',
              text: '정규성 = Shapiro-Wilk / Q-Q Plot | 독립성(자기상관) = Durbin-Watson (2에 가까울수록 독립!) | 등분산성 = Levene / Bartlett / 잔차 산점도!'
            },
            glossary: [
              {
                term: 'Grid Search vs Random Search vs Bayesian Optimization',
                easy: 'Grid는 바둑판 전체 전수조사, Random은 무작위 뽑기, Bayesian은 이전 시도 성적을 참고해 다음 후보를 지능적으로 고르는 탐색법입니다.',
                analogy: '보물찾기에서 1m 간격으로 다 파면 Grid, 무작위로 파면 Random, 금속탐지기 반응이 센 주변을 집중 파면 Bayesian입니다.',
                examTip: '하이퍼파라미터 개수가 많을 때는 Grid Search보다 Random Search나 Bayesian Optimization이 훨씬 효율적입니다.'
              },
              {
                term: '더빈-왓슨 통계량(Durbin-Watson)',
                easy: '회귀 잔차들이 서로 독립인지(자기상관이 없는지) 0~4 사이 값으로 검사하는 통계량입니다.',
                analogy: '오늘의 실수가 내일의 실수로 이어지는지(패턴) 아니면 매번 독립적인 우연인지 판정하는 계기판입니다.',
                examTip: '2 근처 = 독립(양호), 0 근처 = 양의 자기상관, 4 근처 = 음의 자기상관! <code>ols().summary()</code>에 기본 출력됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '튜닝: Grid Search(전수) · Random Search(랜덤 효율) · Bayesian(사전 결과 반영 최적)' },
              { type: 'add', text: '회귀 잔차 4대 가정: 선형성 · 독립성(DW≈2) · 등분산성 · 정규성(Q-Q/Shapiro)' }
            ],
            paper: '<b>원전 문헌:</b> Bergstra & Bengio (2012), <i>Random Search for Hyper-Parameter Optimization</i>, JMLR',
            hud: [
              { label: '지능형 튜닝', value: 'Bayesian Optimization', level: 'good' },
              { label: '독립성 검정', value: 'Durbin-Watson ≈ 2', level: 'good' },
              { label: '정규성 검정', value: 'Shapiro-Wilk · Q-Q Plot', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'hp1', x: 24, y: 36, w: 235, h: 170, tone: 'neutral', title: 'Grid Search', sub: '지정된 모든 격자 조합 전수', badge: '전수 탐색', badgeTone: 'amber', lines: ['• 좁은 범위에서 확실한 최적', '• 파라미터 늘면 시간 지수 폭발', '• GridSearchCV(cv=5)'] },
                { id: 'hp2', x: 292, y: 36, w: 235, h: 170, tone: 'blue', title: 'Random Search', sub: '확률분포에서 n_iter회 무작위', badge: '효율 우수', badgeTone: 'blue', lines: ['• 동일 시간 내 더 넓은 영역 탐색', '• 영향력 큰 하이퍼파라미터 포착↑', '• RandomizedSearchCV'] },
                { id: 'hp3', x: 560, y: 36, w: 235, h: 170, tone: 'green', pulse: true, title: 'Bayesian Optimization', sub: '이전 평가 결과 기반 다음점 예측', badge: 'SMART OPT', badgeTone: 'green', lines: ['• Surrogate + Acquisition 함수', '• 적은 시도로 전역 최적 근접', '• 대표 도구: Optuna, Hyperopt'] },
                { id: 'res', x: 45, y: 245, w: 730, h: 145, tone: 'violet', title: '회귀 모형 잔차(Residual = y - ŷ) 4대 가정 진단 체크리스트', sub: '가정 위배 시 로그/제곱근 변환 · 가중최소제곱 · 비선형 모델 전환', badge: 'DIAGNOSTICS', badgeTone: 'violet', lines: ['1. 선형성: 잔차 산점도가 0 주위에 무작위 산포 (U자 곡선이면 비선형 항 추가)', '2. 독립성: Durbin-Watson ≈ 2 (0 근처=양의 자기상관, 4 근처=음의 자기상관)', '3. 등분산성: 잔차 폭이 일정 (나팔 모양이면 로그 변환)  |  4. 정규성: Q-Q Plot 직선, Shapiro p > 0.05'] }
              ],
              wires: [
                { id: 'tn1', d: 'M 259 121 L 292 121', style: 'normal' },
                { id: 'tn2', d: 'M 527 121 L 560 121', style: 'ok' },
                { id: 'tn3', d: 'M 410 206 L 410 245', style: 'ok' }
              ],
              packets: [
                { wire: 'tn1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'tn2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'tn3', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-4-4-visualization-monitoring',
        unit: '4-4',
        title: '목적별 데이터 시각화 차트 선택 & 모델 운영 모니터링(드리프트)',
        subtitle: '시간·분포·관계·구성 4대 목적에 맞는 차트 매칭과, 배포 후 모델 성능 저하(Data/Concept Drift) 감시 체계',
        tags: [
          { text: '시각화', tone: 'mint' },
          { text: '모니터링', tone: 'sand' }
        ],
        goals: [
          '시각화 목적 4유형(시간 추세 · 분포 · 관계 · 구성/비교)별 최적 차트 매칭',
          '히스토그램 vs 막대그래프, 산점도 vs 버블차트, 박스플롯·히트맵의 정확한 용도 구분',
          '배포 모델 성능 저하 원인(데이터 드리프트 vs 개념 드리프트)과 재학습(MLOps) 관리 이해'
        ],
        legend: [
          { kind: 'data', label: '시각화·운영 데이터' },
          { kind: 'warn', label: '드리프트 경보' },
          { kind: 'ok', label: '재학습·인사이트 전달' }
        ],
        steps: [
          {
            short: '목적별 차트 선택 & 시각화 원칙',
            badge: '4과목 필수',
            badgeTone: 'green',
            title: '연속 분포는 히스토그램, 범주 비교는 막대그래프, 두 수치 관계는 산점도입니다',
            body: '<p>필기 4과목에서는 분석 목적에 알맞은 차트를 고르는 문제가 꾸준히 출제됩니다. ① <b>시간 변화(추세)</b>: 꺾은선 그래프(Line Chart) · 영역 차트. ② <b>분포(Distribution)</b>: 연속형 빈도는 <b>히스토그램</b>(막대 사이 간격 없음), 사분위수·이상치 비교는 <b>박스플롯</b>, 밀도 형태는 바이올린 플롯. ③ <b>관계(Relationship)</b>: 두 수치 변수는 <b>산점도(Scatter)</b>, 세 번째 수치(크기)를 추가하면 <b>버블 차트</b>, 다변수 상관행렬은 <b>히트맵(Heatmap)</b>.</p><p>④ <b>비교/구성(Comparison/Composition)</b>: 범주 간 크기 비교는 <b>막대그래프(Bar)</b>(막대 사이 간격 있음), 전체 대비 비율은 파이/누적 막대/트리맵(계층 구조), 다차원 역량 비교는 레이더 차트를 씁니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '히스토그램 vs 막대그래프 1초 구분',
              text: '히스토그램 = 연속형 수치 구간(Bin) 분포, 막대끼리 붙어 있음, X축 순서 변경 불가! / 막대그래프 = 이산형 범주 비교, 막대 사이 떨어져 있음, 크기순 정렬 가능!'
            },
            glossary: [
              {
                term: '산점도(Scatter) vs 버블 차트(Bubble)',
                easy: '산점도는 X·Y 두 연속 변수의 관계를 점으로 찍고, 버블 차트는 거기에 "원의 크기(Z)"를 더해 3개 변수를 동시에 보여줍니다.',
                analogy: 'X=광고비, Y=매출을 점으로 찍으면 산점도, 점 크기로 회사 규모(직원 수)까지 표현하면 버블 차트입니다.',
                examTip: '두 변수 간 선형/비선형 상관관계와 이상치 확인에 가장 먼저 그리는 차트가 산점도입니다.'
              },
              {
                term: '트리맵(Treemap) & 모자이크 플롯',
                easy: '트리맵은 계층적 데이터의 비중을 중첩된 사각형 면적으로 보여주고, 모자이크 플롯은 범주형 변수 2개 이상의 교차 비율을 사각형 면적으로 표현합니다.',
                analogy: '주식 시장 섹터별 시가총액을 큰 네모·작은 네모 타일로 한눈에 보여주는 맵이 트리맵입니다.',
                examTip: '계층 구조 + 전체 대비 비율 = 트리맵, 다차원 상관행렬 색상 표현 = 히트맵으로 매칭하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '시간(꺾은선) · 분포(히스토그램/박스플롯) · 관계(산점도/버블/히트맵) · 구성(막대/트리맵)' },
              { type: 'mod', text: '시각화 3원칙: 불필요한 장식(3D 왜곡·Chartjunk) 제거, Y축 0기준 준수, 핵심 강조' }
            ],
            paper: '<b>참고 도서:</b> Cole Nussbaumer Knaflic (2015), <i>Storytelling with Data</i> / Edward Tufte (2001)',
            hud: [
              { label: '분포 확인', value: '히스토그램 · 박스플롯', level: 'good' },
              { label: '변수 관계', value: '산점도 · 버블 · 히트맵', level: 'good' },
              { label: '왜곡 주의', value: 'Y축 절단 · 3D 파이 금지', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'v1', x: 24, y: 36, w: 355, h: 165, tone: 'blue', title: '1. 비교 & 시간 추세', sub: '범주 크기 비교 · 시계열 변화', badge: 'TREND/BAR', badgeTone: 'blue', lines: ['• 막대그래프: 범주형 비교 (간격 O, 정렬 가능)', '• 꺾은선 그래프: 시간 흐름 추세 · 계절성', '• 레이더 차트: 다변량 항목 밸런스 비교'] },
                { id: 'v2', x: 435, y: 36, w: 355, h: 165, tone: 'green', title: '2. 분포 확인 (Distribution)', sub: '치우침 · 중심 · 이상치 파악', badge: 'DIST', badgeTone: 'green', lines: ['• 히스토그램: 연속형 구간 빈도 (간격 X)', '• 박스플롯: Q1·중앙값·Q3 및 1.5·IQR 이상치', '• 바이올린 / KDE: 확률 밀도 곡선 상세 확인'] },
                { id: 'v3', x: 24, y: 230, w: 355, h: 165, tone: 'violet', title: '3. 관계 파악 (Relationship)', sub: '상관성 · 군집 · 다차원 매트릭스', badge: 'RELATE', badgeTone: 'violet', lines: ['• 산점도(Scatter): 2개 연속 변수 상관 확인', '• 버블 차트: X, Y + 원 크기(3개 수치 변수)', '• 히트맵(Heatmap): 상관계수 행렬 색상 시각화'] },
                { id: 'v4', x: 435, y: 230, w: 355, h: 165, tone: 'amber', title: '4. 구성 & 공간 (Composition)', sub: '전체 대비 비중 · 계층 · 지리', badge: 'PART-WHOLE', badgeTone: 'amber', lines: ['• 파이 / 누적 막대: 전체 100% 중 항목 비중', '• 트리맵(Treemap): 계층 구조 면적 비율', '• 단계구분도(Choropleth): 지역별 지표 색상'] }
              ],
              wires: [
                { id: 'vz1', d: 'M 379 118 L 435 118', style: 'normal' },
                { id: 'vz2', d: 'M 379 312 L 435 312', style: 'ok' }
              ],
              packets: [
                { wire: 'vz1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'vz2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '결과 해석 & 모델 드리프트 모니터링',
            badge: '운영·MLOps',
            badgeTone: 'amber',
            title: '배포한 모델은 시간이 지나면 썩습니다: 데이터 드리프트 vs 개념 드리프트',
            body: '<p>분석 모델은 배포가 끝이 아니라 운영 중 성능 저하를 계속 감시해야 합니다. 운영 환경에서 예측력이 떨어지는 두 가지 대표 원인이 <span class="term">데이터 드리프트(Data Drift)</span>와 <span class="term">개념 드리프트(Concept Drift)</span>입니다.</p><p><b>데이터 드리프트</b>는 입력 변수(X)의 분포 자체가 변하는 현상(예: 신규 10대 고객 유입으로 연령 분포 이동, PSI 지표로 감시)이고, <b>개념 드리프트</b>는 입력(X)과 정답(Y) 사이의 관계 법칙 자체가 바뀌는 현상(예: 팬데믹 이후 같은 소비 패턴이라도 이탈/사기 기준이 바뀜)입니다. 또한 블랙박스 앙상블 모델의 신뢰도를 높이기 위해 <b>Feature Importance</b>나 <b>SHAP / LIME</b> 같은 설명가능 AI(XAI)로 경영진에게 근거를 보고합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '드리프트 2종 1초 구분 공식',
              text: '입력 데이터 X의 분포 변화 = Data Drift (공변량 변화) / X→Y 정답 규칙 자체의 변화 = Concept Drift! 둘 다 탐지 시 최신 데이터로 재학습(Retraining)합니다.'
            },
            glossary: [
              {
                term: '데이터 드리프트 vs 개념 드리프트',
                easy: '데이터 드리프트는 들어오는 입력값(X)의 분포가 달라진 것, 개념 드리프트는 X와 정답(Y)을 잇는 세상 규칙 자체가 바뀐 것입니다.',
                analogy: '갑자기 키 큰 손님만 많이 오면 데이터 드리프트(X 변화), 패션 유행이 바뀌어 같은 키라도 선호하는 옷 사이즈 기준이 바뀌면 개념 드리프트(X→Y 변화)입니다.',
                examTip: 'PSI(Population Stability Index)가 0.25 이상이면 심각한 분포 변화로 간주해 모델 재개발/재학습을 검토합니다.'
              },
              {
                term: 'XAI(설명가능 AI · SHAP / LIME)',
                easy: '랜덤포레스트·딥러닝 같은 블랙박스 모델이 "왜 이런 예측을 했는지" 각 변수의 기여도를 수치로 설명해 주는 기술입니다.',
                analogy: '대출 거절 통보만 하는 AI 대신 "연체 이력(-40점), 소득 안정성(+15점) 때문에 거절됨"이라고 이유서를 써주는 도구입니다.',
                examTip: 'SHAP는 게임이론(샤플리 값) 기반으로 전역/지역 해석이 모두 일관되고, LIME은 특정 1건 주변을 단순 선형 모델로 국소 근사합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Data Drift(입력 분포 P(X) 변화 · PSI 감시) vs Concept Drift(관계 P(Y|X) 변화)' },
              { type: 'add', text: '모델 해석(Feature Importance · SHAP · LIME) + 임계치 기반 자동 재학습 파이프라인' }
            ],
            paper: '<b>원전 논문:</b> Lundberg & Lee (2017), <i>A Unified Approach to Interpreting Model Predictions (SHAP)</i>, NeurIPS',
            hud: [
              { label: 'P(X) 변화', value: 'Data Drift (PSI 감시)', level: 'warn' },
              { label: 'P(Y|X) 변화', value: 'Concept Drift (규칙 변화)', level: 'bad' },
              { label: '모델 설명', value: 'SHAP · LIME (XAI)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'dep', x: 24, y: 80, w: 195, h: 250, tone: 'blue', title: '운영 모델 배포', sub: '실시간/배치 추론 서빙', badge: 'PROD', badgeTone: 'blue', lines: ['• XAI(SHAP/LIME)로', '  비즈니스 근거 보고', '• 초기 성능 기준선 저장'] },
                { id: 'dr1', x: 278, y: 36, w: 235, h: 155, tone: 'amber', title: '데이터 드리프트 감지', sub: '입력 분포 P(X) 이동', badge: 'DATA DRIFT', badgeTone: 'amber', lines: ['• 고객 연령·트래픽 급변', '• PSI >= 0.25 경보 발생', '• 결측·스키마 오류 점검'] },
                { id: 'dr2', x: 278, y: 225, w: 235, h: 155, tone: 'red', pulse: 'bad', title: '개념 드리프트 감지', sub: '예측 관계 P(Y|X) 변질', badge: 'CONCEPT DRIFT', badgeTone: 'red', lines: ['• 경기·트렌드·사기수법 변화', '• 검증 AUC/RMSE 급락', '• 기존 패턴 무효화'] },
                { id: 'ret', x: 572, y: 80, w: 220, h: 250, tone: 'green', pulse: true, title: '재학습 & 재배포', sub: 'MLOps 지속 개선 루프', badge: 'RETRAIN', badgeTone: 'green', lines: ['• 최신 라벨 데이터 수집', '• 챔피언 vs 챌린저 A/B 검증', '• 무중단 모델 버전 교체'] }
              ],
              wires: [
                { id: 'mo1', d: 'M 219 160 L 278 113', style: 'warn' },
                { id: 'mo2', d: 'M 219 245 L 278 302', style: 'bad' },
                { id: 'mo3', d: 'M 513 113 L 572 165', style: 'ok' },
                { id: 'mo4', d: 'M 513 302 L 572 245', style: 'ok' }
              ],
              packets: [
                { wire: 'mo1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'mo2', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'mo3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'mo4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'bda-m5',
    code: 'Stage 5',
    title: '[실기 1유형] Pandas 전처리 30점 공략',
    color: '#d97706',
    lessons: [
      {
        id: 'bda-5-1-indexing-sorting',
        unit: '5-1',
        title: '인덱싱(loc/iloc) · 불리언 필터링 · 정렬 · 상하위 추출 패턴',
        subtitle: '실기 1유형 1번 문항의 정석: 조건 필터링, 다중 정렬, 상위 10% 절삭 후 평균/합계 구하기',
        tags: [
          { text: '실기 1유형', tone: 'sand' },
          { text: 'Pandas 필수', tone: 'blue' }
        ],
        goals: [
          '라벨 기반 loc(끝점 포함) vs 정수 위치 기반 iloc(끝점 미포함)의 결정적 차이 숙달',
          '복합 불리언 필터링(&, |, ~, 괄호 필수)과 isin() 패턴 완벽 활용',
          'sort_values(ascending=...), nlargest(), 상위 N% 슬라이싱(int(len(df)*0.7)) 패턴 암기'
        ],
        legend: [
          { kind: 'data', label: 'DataFrame 입력' },
          { kind: 'meta', label: '조건·정렬 변환' },
          { kind: 'ok', label: '최종 숫자 출력' }
        ],
        steps: [
          {
            short: 'loc vs iloc & 복합 불리언 필터',
            badge: 'Pandas 기본기',
            badgeTone: 'amber',
            title: '괄호를 안 치면 에러 나는 (& / |) 조건과 loc·iloc 슬라이싱 함정 완전 정복',
            body: '<p>실기 1유형은 데이터프레임을 조건에 맞게 깎아 최종 숫자 1개를 <code>print()</code>하는 문제입니다. 행·열 선택에서 <code>df.loc[행라벨, 열이름]</code>은 슬라이싱 <b>끝점을 포함</b>(<code>loc[0:5]</code> → 6행)하지만, 정수 순서 기준인 <code>df.iloc[행번호, 열번호]</code>는 파이썬 리스트처럼 <b>끝점을 제외</b>(<code>iloc[0:5]</code> → 5행)합니다.</p><p>복합 조건 필터링에서는 파이썬의 <code>and/or</code> 대신 반드시 비트 연산자 <code>&amp;</code>(AND), <code>|</code>(OR), <code>~</code>(NOT)를 쓰고 <b>각 조건을 소괄호 <code>()</code>로 묶어야</b> 합니다: <code>cond = (df["age"] &gt;= 30) &amp; (df["city"].isin(["서울", "부산"]))</code> → <code>sub = df[cond]</code>. 원본 훼손 경고(<code>SettingWithCopyWarning</code>)를 피하려면 필터 후 <code>.copy()</code>를 붙이는 습관이 안전합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험장 최다 실수: 괄호 누락 & 정렬 후 인덱스 미초기화',
              text: '1) <code>df[df.a > 1 & df.b < 5]</code>는 연산자 우선순위로 에러 발생! 반드시 <code>df[(df.a > 1) & (df.b < 5)]</code>. 2) 정렬 후 <code>iloc</code> 대신 <code>loc[0]</code>을 쓰면 기존 0번 인덱스가 뽑히므로 <code>reset_index(drop=True)</code>를 꼭 하세요!'
            },
            glossary: [
              {
                term: 'df.loc vs df.iloc',
                easy: 'loc은 인덱스/컬럼 "이름"으로 선택(끝 포함), iloc은 0부터 시작하는 "정수 위치 순서"로 선택(끝 미포함)합니다.',
                analogy: '아파트에서 "301호~305호(이름, 305호 포함)"로 부르면 loc, "앞에서 0번째~5번째 직전(순서)"으로 세면 iloc입니다.',
                examTip: '정렬(<code>sort_values</code>) 직후 상위 10개를 자를 때는 기존 인덱스 번호가 뒤섞여 있으므로 <code>df.iloc[:10]</code>이 가장 안전합니다.'
              },
              {
                term: 'isin() & reset_index(drop=True)',
                easy: 'isin([...])은 목록 중 하나라도 일치하면 True를 반환하고, reset_index(drop=True)는 뒤섞인 행 번호를 0,1,2...로 깔끔히 재정렬합니다.',
                analogy: '여러 OR 조건을 한 줄 체크리스트로 줄여 주는 게 isin, 줄 세운 뒤 번호표를 0번부터 새로 뽑아 주는 게 reset_index입니다.',
                examTip: '<code>drop=True</code>를 빼면 옛날 인덱스가 "index"라는 새 컬럼으로 들어가므로 꼭 <code>drop=True</code>를 넣으세요.'
              }
            ],
            changes: [
              { type: 'add', text: '조건 필터: df[(df["col1"] >= 10) & (df["col2"].isin(["A", "B"]))].copy()' },
              { type: 'add', text: '안전 슬라이싱: sort_values 후 iloc[:k] 또는 reset_index(drop=True) 습관화' }
            ],
            paper: '<b>공식 문서:</b> Pandas User Guide — <i>Indexing and Selecting Data (loc · iloc · Boolean Indexing)</i>',
            hud: [
              { label: '복합 조건', value: '(조건1) & (조건2) 괄호 필수', level: 'warn' },
              { label: '정렬 후 슬라이스', value: '.iloc[:N] 안전 사용', level: 'good' },
              { label: '다중 포함', value: '.isin(["A", "B"])', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 75, w: 215, h: 255, tone: 'blue', title: '1. 데이터 로드 & 탐색', sub: 'pd.read_csv("data.csv")', badge: 'LOAD', badgeTone: 'blue', lines: ['• df.shape, df.info()', '• df.head(3), df.isna().sum()', '• 컬럼명 공백·오타 확인'] },
                { id: 'p2', x: 295, y: 75, w: 230, h: 255, tone: 'amber', pulse: true, title: '2. 불리언 필터링', sub: '괄호 () + & | ~ + isin()', badge: 'FILTER', badgeTone: 'amber', lines: ['• c1 = (df["age"] >= 20)', '• c2 = df["grp"].isin(["A"])', '• sub = df[c1 & c2].copy()', '• 부정 조건: ~df["x"].isna()'] },
                { id: 'p3', x: 580, y: 75, w: 215, h: 255, tone: 'green', title: '3. 안전 인덱싱 추출', sub: 'loc(라벨) vs iloc(위치)', badge: 'SLICE', badgeTone: 'green', lines: ['• df.iloc[:10] → 정확히 10행', '• df.loc[0:9] → 라벨 0~9', '• 정렬 뒤 반드시:', '  .reset_index(drop=True)'] }
              ],
              wires: [
                { id: 'f_w1', d: 'M 239 202 L 295 202', style: 'normal' },
                { id: 'f_w2', d: 'M 525 202 L 580 202', style: 'ok' }
              ],
              packets: [
                { wire: 'f_w1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'f_w2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '다중 정렬 · 상위 N% · 값 치환',
            badge: '기출 빈출 패턴',
            badgeTone: 'green',
            title: '"내림차순 정렬 후 상위 10개 값을 10번째 값으로 치환하라" — 3줄 완성 공식',
            body: '<p>빅분기 실기 1유형 역대 최다 기출 패턴 중 하나가 <b>정렬 + 상하위 N개(또는 상위 70%) 추출 + 치환</b>입니다. 다중 정렬은 <code>df = df.sort_values(["score", "age"], ascending=[False, True])</code>처럼 컬럼별 오름/내림차순을 리스트로 지정합니다.</p><p>예시 기출: <i>"crim 컬럼 내림차순 정렬 후 상위 10개 값을 10번째 값으로 바꾸고, age 80 이상 행의 crim 평균을 구하라"</i> → ① <code>df = df.sort_values("crim", ascending=False).reset_index(drop=True)</code> ② <code>val10 = df.loc[9, "crim"]</code> (0번부터이므로 10번째는 인덱스 9!) ③ <code>df.loc[:9, "crim"] = val10</code> ④ <code>print(round(df[df["age"] &gt;= 80]["crim"].mean(), 2))</code>. 상위 70% 행 추출은 <code>n = int(len(df) * 0.7); top70 = df.iloc[:n]</code> 패턴을 그대로 씁니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '인덱스 0-Based 1초 검산!',
              text: '10번째 값은 인덱스 <code>9</code>(0~9가 10개!)입니다. 상위 10개를 슬라이싱할 때 <code>df.iloc[:10]</code>은 0~9번 10개이고, <code>df.loc[:9]</code>(reset_index 후)도 0~9번 10개입니다. <code>len()</code>으로 행 수를 꼭 출력 확인하세요!'
            },
            glossary: [
              {
                term: 'sort_values() 다중 정렬',
                easy: '첫 번째 컬럼으로 정렬하고 동점일 때 두 번째 컬럼으로 추가 정렬하는 Pandas 메서드입니다.',
                analogy: '시험 등수를 총점 내림차순으로 세우되, 동점자는 나이 오름차순으로 세우는 규칙입니다.',
                examTip: '<code>df.sort_values(["A", "B"], ascending=[False, True])</code>는 원본을 바꾸지 않으므로 반드시 <code>df = ...</code>로 재할당하세요.'
              },
              {
                term: 'nlargest(k, col) / quantile(q)',
                easy: 'nlargest는 특정 컬럼 기준 상위 k개 행을 바로 뽑고, quantile(0.9)는 상위 10% 경계값(90백분위수)을 계산합니다.',
                analogy: '줄을 다 세우지 않고 곧장 1~10등만 호명하는 게 nlargest, 상위 10% 커트라인 점수를 구하는 게 quantile(0.9)입니다.',
                examTip: '동점 처리 방식이 문제에 명시되지 않으면 <code>sort_values</code> 후 <code>iloc[:k]</code>로 자르는 것이 가장 표준적입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '다중 정렬: df.sort_values(["c1","c2"], ascending=[False, True]).reset_index(drop=True)' },
              { type: 'add', text: '상위 k개 치환: val = df.iloc[k-1, col_idx]; df.iloc[:k, col_idx] = val' },
              { type: 'add', text: '상위 70% 분할: df.iloc[:int(len(df) * 0.7)]' }
            ],
            paper: '<b>기출 유형:</b> 빅데이터분석기사 실기 제2회~제9회 작업형 1유형 정렬·치환·상위 추출 표준 패턴',
            hud: [
              { label: '10번째 값', value: 'iloc[9] (0부터 시작!)', level: 'warn' },
              { label: '상위 70%', value: 'iloc[:int(len(df)*0.7)]', level: 'good' },
              { label: '최종 반올림', value: 'round(ans, 소수점자리)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 40, w: 355, h: 165, tone: 'blue', title: 'Step 1 · 정렬 + 인덱스 초기화', sub: 'df = df.sort_values("col", ascending=False)', badge: 'SORT', badgeTone: 'blue', lines: ['• .reset_index(drop=True) 필수 연결!', '• 다중 기준: ascending=[False, True]', '• 결측치 위치 제어: na_position="last"'] },
                { id: 's2', x: 435, y: 40, w: 355, h: 165, tone: 'amber', pulse: true, title: 'Step 2 · 상위 k개 / N% 추출·치환', sub: '10번째 값 = index 9 (주의!)', badge: 'REPLACE', badgeTone: 'amber', lines: ['• v10 = df.loc[9, "col"]', '• df.loc[:9, "col"] = v10  # 0~9 총 10개', '• 상위 70%: sub = df.iloc[:int(len(df)*0.7)]'] },
                { id: 's3', x: 85, y: 245, w: 650, h: 145, tone: 'green', title: 'Step 3 · 조건 집계 & 형식 맞춰 출력 (0점 방지 검산)', sub: '문제 지문의 소수점 자릿수 · 정수 변환(int) 조건 2회 확인', badge: 'PRINT', badgeTone: 'green', lines: ['• ans = df[df["age"] >= 80]["col"].mean()', '• print(round(ans, 2))  # "소수점 셋째 자리에서 반올림" = round(ans, 2)!', '• "정수 부분만 출력 / 버림" = int(ans)  |  "반올림하여 정수" = round(ans)'] }
              ],
              wires: [
                { id: 'sp1', d: 'M 379 122 L 435 122', style: 'normal' },
                { id: 'sp2', d: 'M 612 205 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'sp1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'sp2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-5-2-missing-iqr-code',
        unit: '5-2',
        title: '결측치 · IQR 이상치 탐지 & 파생변수 · 스케일링 실전 코드',
        subtitle: 'fillna 전후 표준편차 차이, IQR 이상치 합계, Min-Max/Z-Score 변환 후 임계치 이상 개수 세기',
        tags: [
          { text: '실기 1유형', tone: 'sand' },
          { text: 'IQR·결측치', tone: 'mint' }
        ],
        goals: [
          '결측치 개수 확인(isna().sum())과 중앙값/최빈값/직전값(ffill) 대치 후 변동량 계산 패턴 숙달',
          'quantile(0.25/0.75)로 IQR 이상치 행을 필터링해 합계·개수를 구하는 공식 5줄 암기',
          '직접 수식 또는 sklearn으로 Min-Max/Z-Score 계산 후 특정 기준 초과 행 수 세기'
        ],
        legend: [
          { kind: 'warn', label: '결측·이상치 필터' },
          { kind: 'meta', label: '수치 변환 계산' },
          { kind: 'ok', label: '정답 집계 출력' }
        ],
        steps: [
          {
            short: '결측치 대치 & 전후 비교 패턴',
            badge: '1유형 단골',
            badgeTone: 'amber',
            title: '최빈값 대치 시 mode()[0]의 [0]을 빼먹으면 결측치가 채워지지 않습니다!',
            body: '<p>실기 1유형에서는 "결측치를 중앙값(또는 최빈값)으로 채우기 전과 후의 표준편차 차이를 절댓값으로 구하라" 같은 전후 비교 문제가 자주 나옵니다. 대치 전 값을 먼저 변수에 저장해야 합니다: <code>before = df["x"].std()</code> → <code>df["x"] = df["x"].fillna(df["x"].median())</code> → <code>after = df["x"].std()</code> → <code>print(round(abs(before - after), 2))</code>.</p><p>특히 <b>최빈값</b>은 <code>df["cat"].mode()</code>가 숫자가 아니라 <b>Series 형태</b>로 반환되므로 반드시 <b><code>df["cat"].mode()[0]</code></b>으로 첫 번째 값을 꺼내 <code>fillna()</code>에 넣어야 합니다. 시계열 결측은 앞 값으로 채우는 <code>df["x"].ffill()</code>, 뒤 값으로 채우는 <code>df["x"].bfill()</code>, 결측이 하나라도 있는 행 삭제는 <code>df.dropna(subset=["col"])</code>을 씁니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '표본 표준편차(ddof=1) vs 모표준편차(ddof=0) 주의!',
              text: 'Pandas의 <code>df["x"].std()</code>는 기본이 표본 표준편차(<code>ddof=1</code>)이고, NumPy의 <code>np.std()</code>는 기본이 <code>ddof=0</code>입니다! 시험에서 별도 언급 없으면 Pandas의 <code>.std()</code>(ddof=1)를 쓰세요.'
            },
            glossary: [
              {
                term: 'mode()[0] (최빈값 스칼라 추출)',
                easy: '최빈값은 동점이 여러 개일 수 있어 Series로 반환되므로, [0] 인덱스로 대표값 하나를 뽑아 쓰는 문법입니다.',
                analogy: '공동 1등 명단 표에서 첫 번째 이름 하나를 꺼내 빈칸 도장으로 찍는 것과 같습니다.',
                examTip: '<code>fillna(df["col"].mode())</code>처럼 [0]을 빼면 빈칸이 그대로 NaN으로 남는 대표 실수입니다!'
              },
              {
                term: 'ffill() / bfill() & dropna(subset=...)',
                easy: 'ffill은 바로 위(과거) 값으로, bfill은 바로 아래(미래) 값으로 결측을 채우고, dropna(subset)는 특정 열이 빈 행만 골라 지웁니다.',
                analogy: '출석부 빈칸을 앞 시간 기록으로 채우면 ffill, 특정 과목 미응시자만 빼면 dropna(subset)입니다.',
                examTip: '<code>dropna()</code>에 <code>subset=["col"]</code> 없이 쓰면 상관없는 다른 열의 결측 행까지 다 날아가니 주의하세요!'
              }
            ],
            changes: [
              { type: 'add', text: '전후 비교: before = df["x"].std() → fillna(median / mode()[0]) → abs(before - after)' },
              { type: 'add', text: '결측 비율 확인: (df.isna().sum() / len(df)).sort_values(ascending=False)' }
            ],
            paper: '<b>공식 문서:</b> Pandas Working with Missing Data (`isna`, `fillna`, `dropna`, `ffill`, `bfill`)',
            hud: [
              { label: '최빈값 대치', value: '.fillna(s.mode()[0])', level: 'warn' },
              { label: '특정열 삭제', value: '.dropna(subset=["c"])', level: 'good' },
              { label: 'Pandas std()', value: '기본 ddof=1 (표본)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'na1', x: 24, y: 75, w: 225, h: 255, tone: 'amber', title: '1. 결측 현황 진단', sub: 'df.isna().sum() / len(df)', badge: 'CHECK NaN', badgeTone: 'amber', lines: ['• 결측 비율 최대 컬럼 찾기:', '  df.isna().mean().idxmax()', '• 전후 비교 시 변경 전', '  통계값 before 먼저 저장!'] },
                { id: 'na2', x: 298, y: 75, w: 225, h: 255, tone: 'violet', pulse: true, title: '2. 유형별 결측 대치', sub: 'median · mode()[0] · ffill', badge: 'FILLNA', badgeTone: 'violet', lines: ['• 중앙값: s.fillna(s.median())', '• 최빈값: s.fillna(s.mode()[0])', '• 앞/뒤값: s.ffill() / s.bfill()', '• 조건삭제: df.dropna(subset=...)'] },
                { id: 'na3', x: 572, y: 75, w: 220, h: 255, tone: 'green', title: '3. 대치 검증 & 출력', sub: 'df.isna().sum() == 0 확인', badge: 'VERIFY', badgeTone: 'green', lines: ['• 대치 후 NaN 잔존 여부 확인', '• diff = abs(before - after)', '• print(round(diff, 2))'] }
              ],
              wires: [
                { id: 'nw1', d: 'M 249 202 L 298 202', style: 'warn' },
                { id: 'nw2', d: 'M 523 202 L 572 202', style: 'ok' }
              ],
              packets: [
                { wire: 'nw1', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'nw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'IQR 이상치 & 스케일링 5줄 공식',
            badge: '만점 치트키',
            badgeTone: 'green',
            title: 'IQR 이상치 필터링과 Min-Max/Z-Score 변환은 시험장 10초 컷 공식입니다',
            body: '<p>실기 1유형의 또 다른 단골은 <b>IQR 이상치 합계/개수</b>와 <b>스케일링 후 특정 값 초과 개수</b>입니다. IQR 5줄 공식은 그대로 외워 쓰세요: <code>q1 = df["x"].quantile(0.25)</code>, <code>q3 = df["x"].quantile(0.75)</code>, <code>iqr = q3 - q1</code>, <code>out = df[(df["x"] &lt; q1 - 1.5*iqr) | (df["x"] &gt; q3 + 1.5*iqr)]</code> → <code>print(out["x"].sum())</code> (또는 <code>len(out)</code>). 만약 평균 ± 1.5×표준편차 기준이 주어지면 <code>m = df["x"].mean(); s = df["x"].std()</code>로 경계를 대체합니다.</p><p>Min-Max 스케일링 후 0.5 초과 개수 세기는 sklearn을 불러올 필요 없이 한 줄 수식이 가장 빠르고 실수가 없습니다: <code>mm = (df["x"] - df["x"].min()) / (df["x"].max() - df["x"].min())</code> → <code>print((mm &gt; 0.5).sum())</code>. Z-Score는 <code>z = (df["x"] - df["x"].mean()) / df["x"].std()</code>입니다!</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'True 개수 세는 초간단 파이썬 꿀팁',
              text: '불리언 시리즈에 <code>.sum()</code>을 붙이면 True=1, False=0으로 자동 합산됩니다! <code>(mm > 0.5).sum()</code>이 <code>len(df[mm > 0.5])</code>보다 훨씬 짧고 깔끔합니다.'
            },
            glossary: [
              {
                term: 'quantile(0.25) / quantile(0.75)',
                easy: '시리즈에서 제1사분위수(하위 25% 지점, Q1)와 제3사분위수(상위 25% 지점, Q3)를 구하는 Pandas 함수입니다.',
                analogy: '100명 줄 세웠을 때 25등 점수와 75등 점수를 즉시 뽑아 주는 계산기입니다.',
                examTip: '<code>IQR = Q3 - Q1</code>. 하한 <code>Q1 - 1.5*IQR</code>, 상한 <code>Q3 + 1.5*IQR</code>에서 미만(<code>&lt;</code>)/초과(<code>&gt;</code>)인지 이하/이상인지 지문을 꼭 확인하세요.'
              },
              {
                term: '파생변수 생성 & np.where()',
                easy: '기존 컬럼을 조합해 새 지표(예: 비율·증감률)를 만들거나, 조건에 따라 값을 다르게 부여하는 <code>np.where(조건, 참값, 거짓값)</code> 패턴입니다.',
                analogy: '엑셀의 IF(조건, 참, 거짓) 수식을 수만 행에 0.01초 만에 일괄 적용하는 벡터 연산입니다.',
                examTip: '복잡한 다중 조건 치환은 <code>df["grade"] = np.where(df["score"] >= 80, "A", "B")</code> 또는 <code>pd.cut()</code>으로 깔끔히 처리합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'IQR 이상치: q1, q3 = s.quantile(0.25), s.quantile(0.75); iqr = q3 - q1' },
              { type: 'add', text: '직접 스케일링: mm = (s - s.min()) / (s.max() - s.min()) → (mm > 0.5).sum()' }
            ],
            paper: '<b>연계 실습:</b> 본 코스 실험실 2번 — IQR 이상치 탐지 & Min-Max vs Z-Score 실시간 체험기',
            hud: [
              { label: 'IQR 추출', value: 'quantile(0.25 / 0.75)', level: 'good' },
              { label: '개수 세기', value: '(조건식).sum()', level: 'good' },
              { label: '조건 분기', value: 'np.where(cond, A, B)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'iq1', x: 24, y: 38, w: 355, h: 170, tone: 'amber', pulse: true, title: '패턴 A · IQR 이상치 5줄 공식', sub: '실기 1유형 최빈출 코드 블록', badge: 'IQR CODE', badgeTone: 'amber', lines: ['q1 = df["x"].quantile(0.25)', 'q3 = df["x"].quantile(0.75)', 'iqr = q3 - q1', 'cond = (df["x"] < q1-1.5*iqr) | (df["x"] > q3+1.5*iqr)', 'print(df[cond]["x"].sum())  # 또는 cond.sum()'] },
                { id: 'iq2', x: 435, y: 38, w: 355, h: 170, tone: 'blue', title: '패턴 B · Min-Max & Z-Score 2줄', sub: 'sklearn 없이 직접 수식으로 초고속 처리', badge: 'SCALING', badgeTone: 'blue', lines: ['mm = (df["x"] - df["x"].min()) / (df["x"].max() - df["x"].min())', 'print((mm > 0.5).sum())', 'z = (df["x"] - df["x"].mean()) / df["x"].std()', 'print((z.abs() > 1.5).sum())'] },
                { id: 'iq3', x: 55, y: 245, w: 710, h: 145, tone: 'green', title: '패턴 C · 파생변수 & 구간화(Binning) 실전 조합', sub: '비율·밀도·증감률 계산 후 조건 필터링까지 원스톱', badge: 'FEATURE', badgeTone: 'green', lines: ['• 파생변수: df["ratio"] = df["sales"] / df["visitors"]  (분모 0 여부 체크!)', '• 조건 분기: df["flag"] = np.where(df["ratio"] >= 0.3, 1, 0)', '• 동일빈도 구간화: pd.qcut(df["age"], q=3, labels=["저","중","고"])  |  동일간격: pd.cut(...)'] }
              ],
              wires: [
                { id: 'qc1', d: 'M 201 208 L 300 245', style: 'warn' },
                { id: 'qc2', d: 'M 612 208 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'qc1', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'qc2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-5-3-groupby-merge',
        unit: '5-3',
        title: 'groupby · agg · transform · pivot_table & merge 집계 마스터',
        subtitle: '그룹별 합계·평균·순위·그룹 평균으로 결측 대치까지, 1유형 고난도 집계 문항을 5줄로 정복',
        tags: [
          { text: 'groupby', tone: 'blue' },
          { text: '실기 1유형', tone: 'sand' }
        ],
        goals: [
          'groupby().agg()와 as_index=False(또는 reset_index())로 그룹별 다중 집계 테이블 생성',
          '그룹별 평균/중앙값으로 결측치를 채우는 transform() 고급 패턴 마스터',
          'pivot_table(index, columns, values, aggfunc)과 pd.merge(on, how) 실전 활용'
        ],
        legend: [
          { kind: 'data', label: '그룹 분할 (Split)' },
          { kind: 'meta', label: '함수 적용 (Apply)' },
          { kind: 'ok', label: '결과 결합 (Combine)' }
        ],
        steps: [
          {
            short: 'groupby · agg · transform',
            badge: 'Split-Apply-Combine',
            badgeTone: 'blue',
            title: '집계 요약은 agg(), 원본 행 길이를 유지하며 그룹 평균을 채울 땐 transform()입니다',
            body: '<p>Pandas 집계는 <b>Split(그룹 분할) → Apply(계산) → Combine(결합)</b> 구조입니다. 부서별 매출 합계와 평균을 한 번에 뽑을 때는 <code>g = df.groupby("dept", as_index=False)["sales"].agg(["sum", "mean", "count"])</code> 또는 딕셔너리 방식 <code>df.groupby("dept").agg(tot=("sales", "sum"), avg=("age", "mean")).reset_index()</code>를 씁니다. 최댓값을 가진 그룹 이름 1개만 뽑을 땐 <code>df.groupby("dept")["sales"].sum().idxmax()</code>가 1초 만에 끝납니다.</p><p>중요한 실기 고난도 패턴은 <b>"각 부서(그룹)의 중앙값으로 해당 부서의 결측치를 채워라"</b>입니다! 이때 <code>groupby().median()</code>은 행 수가 줄어들지만, <b><code>df["x"] = df["x"].fillna(df.groupby("dept")["x"].transform("median"))</code></b>을 쓰면 원본 행 개수 그대로 그룹별 중앙값이 매핑되어 단 한 줄로 완벽히 해결됩니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'transform() 1줄 치트키 암기!',
              text: '<code>df["val"] = df["val"].fillna(df.groupby("grp")["val"].transform("mean"))</code> — 그룹별 결측 대치와 그룹별 Z-Score 표준화에 무조건 쓰이는 1유형 필살기입니다.'
            },
            glossary: [
              {
                term: 'groupby().transform()',
                easy: '그룹별로 계산한 요약값(평균·중앙값·합계)을 원래 데이터프레임의 모든 행 위치에 그대로 브로드캐스팅해 돌려주는 메서드입니다.',
                analogy: '반별 평균 점수를 계산해 성적표 각 학생 옆 칸에 "우리 반 평균" 컬럼으로 그대로 복사해 붙여 넣는 기능입니다.',
                examTip: '그룹별 결측치 대치(<code>fillna</code>)나 "그룹 합계 대비 개인 비율(<code>x / groupby.transform("sum")</code>)" 계산에 최강입니다.'
              },
              {
                term: 'idxmax() / idxmin()',
                easy: '최댓값/최솟값 자체가 아니라, 그 값을 가진 "인덱스(그룹 이름 또는 행 번호)"를 반환하는 메서드입니다.',
                analogy: '최고 매출액(5억) 대신 최고 매출을 올린 "지점명(강남점)"을 바로 알려 주는 함수입니다.',
                examTip: '문제에서 "가장 큰 값을 가진 지역명/연도/부서를 구하라"면 <code>.idxmax()</code>, 값 자체를 물으면 <code>.max()</code>를 씁니다.'
              }
            ],
            changes: [
              { type: 'add', text: '기본 집계: df.groupby(["g1","g2"], as_index=False)["y"].sum()' },
              { type: 'add', text: '그룹별 결측 대치: df["x"].fillna(df.groupby("g")["x"].transform("median"))' },
              { type: 'add', text: '최대 그룹명: df.groupby("g")["y"].mean().idxmax()' }
            ],
            paper: '<b>공식 문서:</b> Pandas User Guide — <i>Group by: split-apply-combine (agg · transform · filter)</i>',
            hud: [
              { label: '요약 집계', value: 'groupby().agg().reset_index()', level: 'good' },
              { label: '그룹별 결측대치', value: 'groupby().transform("median")', level: 'good' },
              { label: '최대 항목명', value: '.idxmax() / .idxmin()', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'sp', x: 24, y: 80, w: 195, h: 250, tone: 'blue', title: '1. Split (그룹 분할)', sub: 'df.groupby("dept")', badge: 'SPLIT', badgeTone: 'blue', lines: ['• 동일 키끼리 묶음 생성', '• 다중 키: ["연도", "지역"]', '• NaN 그룹 기본 제외'] },
                { id: 'ag', x: 280, y: 36, w: 235, h: 155, tone: 'green', title: '2A. agg() 요약 축소', sub: '그룹당 1행으로 압축', badge: '행 수 감소', badgeTone: 'green', lines: ['• .sum(), .mean(), .nunique()', '• .agg(["mean", "std"])', '• 최댓값 그룹명: .idxmax()'] },
                { id: 'tr', x: 280, y: 225, w: 235, h: 155, tone: 'violet', pulse: true, title: '2B. transform() 유지', sub: '원본 행 수 100% 유지!', badge: '행 수 유지', badgeTone: 'violet', lines: ['• 그룹별 결측치 1줄 대치:', '  s.fillna(g["x"].transform("median"))', '• 그룹 비중: x / g.transform("sum")'] },
                { id: 'cb', x: 575, y: 80, w: 218, h: 250, tone: 'amber', title: '3. Combine & 정렬', sub: '.reset_index() 후 정렬', badge: 'OUTPUT', badgeTone: 'amber', lines: ['• 그룹 키를 일반 컬럼 복원', '• .sort_values(ascending=False)', '• 상위 1위 값/이름 출력'] }
              ],
              wires: [
                { id: 'gb1', d: 'M 219 160 L 280 113', style: 'ok' },
                { id: 'gb2', d: 'M 219 245 L 280 302', style: 'normal' },
                { id: 'gb3', d: 'M 515 113 L 575 165', style: 'ok' },
                { id: 'gb4', d: 'M 515 302 L 575 245', style: 'ok' }
              ],
              packets: [
                { wire: 'gb1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'gb2', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'gb3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'gb4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'pivot_table · melt · merge/concat',
            badge: '테이블 재구조화',
            badgeTone: 'violet',
            title: '가로↔세로 변환(pivot_table / melt)과 두 표 합치기(merge / concat) 4대 문법',
            body: '<p>실기 1유형에 "연도별(행) × 지점별(열) 매출 합계표를 만들어 두 지점의 최대 차이를 구하라" 같은 크로스탭 문제가 나오면 <span class="term">pivot_table</span>이 정답입니다: <code>pv = df.pivot_table(index="year", columns="branch", values="sales", aggfunc="sum", fill_value=0)</code>. 반대로 넓은 가로 표(2020년, 2021년, 2022년 컬럼)를 세로 긴 표(year, value)로 녹여낼 때는 <code>pd.melt(df, id_vars=["region"], var_name="year", value_name="val")</code>를 씁니다.</p><p>두 데이터프레임을 합칠 때 키 컬럼을 기준으로 SQL JOIN처럼 옆으로 붙이면 <code>pd.merge(df1, df2, on="id", how="left")</code>(키 이름이 다르면 <code>left_on</code>, <code>right_on</code>), 단순히 위아래(<code>axis=0</code>)나 좌우(<code>axis=1</code>)로 이어 붙이면 <code>pd.concat([df1, df2], axis=0, ignore_index=True)</code>를 씁니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'merge 시 행 개수 뻥튀기(Fan-out) 체크!',
              text: '<code>pd.merge()</code> 직후 반드시 <code>print(len(df1), len(merged))</code>를 찍어 보세요. 조인 키에 중복이 있으면 행 수가 예상보다 폭증해 평균/합계가 완전히 틀어집니다!'
            },
            glossary: [
              {
                term: 'pivot_table() vs melt()',
                easy: 'pivot_table은 긴 표를 엑셀 피벗(행×열 교차표)으로 넓게 펴 주고, melt는 넓은 열들을 다시 세로 긴 형태(Tidy Data)로 접어 줍니다.',
                analogy: '거래 명세서를 달력 표로 정리하면 pivot_table, 달력 표를 다시 한 줄짜리 가계부 목록으로 풀면 melt입니다.',
                examTip: '피벗 후 빈칸(NaN) 때문에 뺄셈이 NaN이 되는 걸 막으려면 <code>fill_value=0</code> 옵션을 넣어 주세요.'
              },
              {
                term: 'pd.merge() vs pd.concat()',
                easy: 'merge는 공통 키 컬럼 값(id 등)을 매칭해 결합(SQL JOIN)하고, concat은 키 매칭 없이 물리적으로 위아래/양옆으로 쌓아 붙입니다.',
                analogy: '학번이 같은 학생의 인적사항과 성적표를 짝지으면 merge, 1반 명단 아래에 2반 명단을 그대로 이어 붙이면 concat입니다.',
                examTip: '<code>how="inner"</code>(교집합, 기본값), <code>how="left"</code>(왼쪽 기준 보존), <code>how="outer"</code>(합집합) 3가지를 정확히 구분하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '교차표: df.pivot_table(index="r", columns="c", values="v", aggfunc="sum", fill_value=0)' },
              { type: 'add', text: '가로→세로: pd.melt(df, id_vars=["id"], var_name="col", value_name="val")' },
              { type: 'add', text: '결합: pd.merge(a, b, on="key", how="left")  |  pd.concat([a, b], ignore_index=True)' }
            ],
            paper: '<b>공식 문서:</b> Pandas User Guide — <i>Merge, join, concatenate and Reshaping (pivot_table · melt)</i>',
            hud: [
              { label: '교차 집계', value: 'pivot_table(fill_value=0)', level: 'good' },
              { label: '가로→세로', value: 'pd.melt(id_vars=...)', level: 'neutral' },
              { label: '키 조인', value: 'pd.merge(on, how="left")', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pv', x: 24, y: 40, w: 355, h: 165, tone: 'violet', title: 'pivot_table (세로 → 가로 교차표)', sub: '행 × 열 매트릭스 집계 + 차이 계산', badge: 'WIDE', badgeTone: 'violet', lines: ['pv = df.pivot_table(index="yr", columns="cat",', '       values="val", aggfunc="mean", fill_value=0)', '• 이후 pv["A"] - pv["B"]로 즉시 차이 계산!'] },
                { id: 'ml', x: 435, y: 40, w: 355, h: 165, tone: 'blue', title: 'pd.melt (가로 → 세로 긴 표)', sub: '여러 연도/월 컬럼을 1개 변수로 통합', badge: 'LONG', badgeTone: 'blue', lines: ['long = pd.melt(df, id_vars=["도시"],', '         var_name="연도", value_name="인구")', '• 이후 groupby("연도")["인구"].sum() 손쉽게 적용'] },
                { id: 'mg', x: 45, y: 245, w: 730, h: 145, tone: 'green', pulse: true, title: '두 테이블 결합: pd.merge(SQL JOIN) vs pd.concat(단순 이어붙이기)', sub: '결합 직후 len(merged)로 행 개수 의도치 않은 증가 여부 반드시 확인!', badge: 'COMBINE', badgeTone: 'green', lines: ['• 키 매칭: pd.merge(df1, df2, on="id", how="left")  # 키 다르면 left_on="a", right_on="b"', '• 위아래 쌓기: pd.concat([train, test], axis=0, ignore_index=True)  # 2유형 원핫인코딩 필수!', '• 좌우 붙이기: pd.concat([X_num, X_cat], axis=1)  # 인덱스 일치 여부 주의!'] }
              ],
              wires: [
                { id: 'pm1', d: 'M 379 122 L 435 122', style: 'normal', label: '역변환 ↔', labelX: 407, labelY: 106 },
                { id: 'pm2', d: 'M 410 205 L 410 245', style: 'ok' }
              ],
              packets: [
                { wire: 'pm1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'pm2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-5-4-datetime-string',
        unit: '5-4',
        title: '날짜/시간(to_datetime · .dt) & 문자열(.str) 가공 실전 패턴',
        subtitle: '실기 1유형 단골 킬러: 연·월·요일 추출, 두 시점의 경과 시간(분/일), 그리고 문자열 분리·포함 필터링',
        tags: [
          { text: '시계열 가공', tone: 'blue' },
          { text: '문자열 .str', tone: 'mint' }
        ],
        goals: [
          'pd.to_datetime() 변환과 .dt 접근자(year·month·day·dayofweek·hour) 패턴 완벽 암기',
          '두 날짜의 차이(Timedelta)를 .dt.days 및 .dt.total_seconds() / 60(분 단위)으로 변환',
          '문자열 .str 접근자(contains·split·replace·strip·slice)로 비정형 컬럼 정제'
        ],
        legend: [
          { kind: 'data', label: '문자열 원본 날짜/텍스트' },
          { kind: 'meta', label: '.dt / .str 파싱' },
          { kind: 'ok', label: '수치·조건 집계 완료' }
        ],
        steps: [
          {
            short: 'to_datetime & .dt 시간차 계산',
            badge: '1유형 최빈출',
            badgeTone: 'blue',
            title: '경과 분(minute)은 .dt.seconds가 아니라 반드시 .dt.total_seconds() / 60으로 구하세요!',
            body: '<p>CSV에서 읽은 날짜는 단순 문자열(<code>object</code>)이므로 먼저 <code>df["dt"] = pd.to_datetime(df["date_str"])</code>로 변환합니다(형식이 특이하면 <code>format="%Y년 %m월 %d일"</code> 지정). 변환 즉시 <b><code>.dt</code> 접근자</b>로 <code>.dt.year</code>, <code>.dt.month</code>, <code>.dt.day</code>, <code>.dt.hour</code>, 그리고 <b>요일 <code>.dt.dayofweek</code> (월=0 ~ 금=4, 토=5, 일=6 → 주말은 <code>>= 5</code>!)</b>를 뽑아냅니다.</p><p>역대 실기에서 가장 많이 틀리는 함정은 <b>두 시각의 차이(Timedelta)를 분·시간으로 환산</b>할 때입니다. <code>diff = df["end"] - df["start"]</code>에서 <code>diff.dt.seconds</code>는 <b>일(days) 단위를 버리고 24시간 미만 나머지 초만 반환</b>하므로 1일 1시간 차이가 1시간으로 잘못 계산됩니다! 반드시 <b><code>diff.dt.total_seconds() / 60</code></b>(총 경과 분)을 써야 100% 정확합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '.dt.seconds 금지 → .dt.total_seconds() 필수!',
              text: '1일 2시간 차이일 때 <code>.dt.seconds</code>는 7,200초(2시간)만 반환하지만, <code>.dt.total_seconds()</code>는 93,600초(26시간)를 정확히 반환합니다! 요일도 월요일=0, 토/일=5/6임을 꼭 기억하세요.'
            },
            glossary: [
              {
                term: '.dt.dayofweek (요일 번호)',
                easy: '날짜에서 요일을 월요일=0, 화=1, 수=2, 목=3, 금=4, 토=5, 일=6의 정수로 반환하는 속성입니다.',
                analogy: '달력의 월~일을 0~6번 번호표로 바꿔 주는 기능입니다. 평일은 < 5, 주말은 >= 5로 1초 만에 거릅니다.',
                examTip: '<code>is_weekend = df["dt"].dt.dayofweek >= 5</code> 패턴은 주말/평일 매출 비교 기출의 정석입니다.'
              },
              {
                term: '.dt.total_seconds()',
                easy: 'Timedelta(시간차)에서 일(days)까지 모두 초 단위로 합산한 전체 경과 초를 실수(float)로 반환하는 메서드입니다.',
                analogy: '"1박 2일 3시간"을 "3시간"만 보지 않고 총 몇 시간(또는 몇 분)인지 통째로 환산해 주는 스톱워치입니다.',
                examTip: '총 분 = <code>.dt.total_seconds() / 60</code>, 총 시간 = <code>.dt.total_seconds() / 3600</code>, 일수 = <code>.dt.days</code>.'
              }
            ],
            changes: [
              { type: 'add', text: '변환: df["d"] = pd.to_datetime(df["d"]) → .dt.year / .dt.month / .dt.dayofweek(월0~일6)' },
              { type: 'add', text: '시간차: (df["end"] - df["start"]).dt.total_seconds() / 60  (초→분 정확 환산)' }
            ],
            paper: '<b>공식 문서:</b> Pandas Time Series / Date functionality (`to_datetime`, `Series.dt`, `Timedelta`)',
            hud: [
              { label: '주말 필터', value: '.dt.dayofweek >= 5', level: 'good' },
              { label: '경과 분 공식', value: '.dt.total_seconds() / 60', level: 'warn' },
              { label: '월별 리샘플', value: '.resample("ME").sum()', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'dt1', x: 24, y: 75, w: 225, h: 255, tone: 'blue', title: '1. datetime 변환', sub: 'pd.to_datetime(df["col"])', badge: 'PARSE', badgeTone: 'blue', lines: ['• 기본: "2024-05-01 14:30"', '• 한글/특수 형식:', '  format="%Y년%m월%d일"', '• 오류 무시: errors="coerce"'] },
                { id: 'dt2', x: 298, y: 75, w: 225, h: 255, tone: 'violet', title: '2. .dt 요소 추출', sub: '연 · 월 · 일 · 요일 · 시', badge: '.DT ACCESS', badgeTone: 'violet', lines: ['• .dt.year / .dt.month', '• .dt.day / .dt.hour', '• .dt.dayofweek:', '  월(0)~금(4), 토(5)·일(6)', '• .dt.to_period("M") → 연-월'] },
                { id: 'dt3', x: 572, y: 75, w: 220, h: 255, tone: 'green', pulse: true, title: '3. 시간차(Timedelta)', sub: 'diff = end - start', badge: 'TOTAL_SEC', badgeTone: 'green', lines: ['• 일수: diff.dt.days', '• 총 분(정확!):', '  diff.dt.total_seconds()/60', '• 주의: .dt.seconds 금지!', '  (일 단위 누락 함정)'] }
              ],
              wires: [
                { id: 'tw1', d: 'M 249 202 L 298 202', style: 'normal' },
                { id: 'tw2', d: 'M 523 202 L 572 202', style: 'ok' }
              ],
              packets: [
                { wire: 'tw1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'tw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '문자열(.str) 추출 · 분리 · 치환',
            badge: '텍스트 정제',
            badgeTone: 'green',
            title: '쉼표 낀 금액("1,200원")이나 주소("서울 강남구")도 .str 3종으로 즉시 수치화합니다',
            body: '<p>Pandas 시리즈의 문자열 메서드는 반드시 앞에 <b><code>.str</code></b>을 붙여 사용합니다. 핵심 5대 메서드는 다음과 같습니다: ① 포함 여부 <code>df["txt"].str.contains("강남", na=False)</code>(결측치 에러 방지를 위해 <code>na=False</code> 필수!), ② 치환 <code>df["price"].str.replace(",", "").str.replace("원", "").astype(float)</code>, ③ 구분자 쪼개기 <code>df["addr"].str.split(" ").str[0]</code> (또는 <code>expand=True</code>로 바로 컬럼 분리).</p><p>④ 앞뒤 공백 제거 <code>df["name"].str.strip()</code>, ⑤ 글자 수·슬라이싱 <code>df["code"].str.len()</code> / <code>df["code"].str[:4]</code>. 특히 <code>str.replace</code>에서 괄호나 <code>$</code> 같은 특수문자를 그대로 지울 때는 정규표현식 충돌을 막기 위해 <b><code>regex=False</code></b>를 넣어 주는 습관이 안전합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '문자열 → 숫자 변환 실전 1줄 패턴',
              text: '<code>df["num"] = df["raw"].str.replace(",", "", regex=False).str.strip().astype(float)</code> — 쉼표·공백·단위가 섞인 컬럼을 1초 만에 계산 가능한 실수로 바꿉니다!'
            },
            glossary: [
              {
                term: '.str.contains(..., na=False)',
                easy: '각 행의 문자열에 특정 단어가 들어 있으면 True를 반환하는 필터 메서드입니다. na=False로 결측치 에러를 방지합니다.',
                analogy: '문서 검색(Ctrl+F) 결과를 모든 행마다 O/X 체크리스트로 만들어 주는 기능입니다.',
                examTip: '결측치(NaN)가 1개라도 있으면 <code>df[df["s"].str.contains("a")]</code>가 ValueError를 뱉으므로 무조건 <code>na=False</code>를 붙이세요!'
              },
              {
                term: '.str.split().str[0] & expand=True',
                easy: '구분자(공백, 쉼표, 하이픈 등)로 문자열을 나눈 뒤 원하는 위치의 조각을 뽑거나 새 컬럼들로 펼치는 문법입니다.',
                analogy: '"서울시-강남구-역삼동"을 하이픈(-)으로 가위질해 첫 번째 조각("서울시")만 꺼내는 작업입니다.',
                examTip: '단어 개수 세기는 <code>df["text"].str.split().str.len()</code> 한 줄로 바로 끝납니다!'
              }
            ],
            changes: [
              { type: 'add', text: '포함 검색: df["c"].str.contains("키워드", na=False)  (OR 검색: "키워드1|키워드2")' },
              { type: 'add', text: '분리/추출: .str.split("-").str[0]  |  .str[:4]  |  단어수 .str.split().str.len()' },
              { type: 'add', text: '수치화: .str.replace(",", "", regex=False).str.strip().astype(float)' }
            ],
            paper: '<b>공식 문서:</b> Pandas Working with Text Data (`Series.str` vectorized string methods)',
            hud: [
              { label: '결측 안전 검색', value: '.str.contains(pat, na=False)', level: 'warn' },
              { label: '조각 추출', value: '.str.split().str[0]', level: 'good' },
              { label: '단위 제거→숫자', value: '.str.replace().astype(float)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'st_raw', x: 24, y: 75, w: 205, h: 255, tone: 'amber', title: '비정형 텍스트 컬럼', sub: '숫자·단위·구분자 혼재', badge: 'DIRTY STR', badgeTone: 'amber', lines: ['• " 12,500원 "', '• "서울시 강남구 역삼동"', '• "PROD-2024-A01"', '• NaN 결측 혼재 가능'] },
                { id: 'st_op', x: 280, y: 40, w: 250, h: 335, tone: 'violet', pulse: true, title: '.str 5대 필수 메서드', sub: '벡터화 고속 문자열 가공', badge: 'STR KIT', badgeTone: 'violet', lines: ['1. .str.strip() : 앞뒤 공백 제거', '2. .str.replace(",", "", regex=False)', '3. .str.contains("강남", na=False)', '4. .str.split(" ").str[1] : 구 추출', '5. .str[:4] / .str.len() : 자르기/길이', '6. .astype(float) : 수치형 변환'] },
                { id: 'st_out', x: 582, y: 75, w: 210, h: 255, tone: 'green', title: '정제 완료 & 집계', sub: '필터·그룹집계 즉시 투입', badge: 'CLEAN', badgeTone: 'green', lines: ['• 12500.0 (float64)', '• "강남구" (파생 컬럼)', '• "2024" (연도 코드)', '• groupby / sum 실행!'] }
              ],
              wires: [
                { id: 'sr1', d: 'M 229 202 L 280 202', style: 'warn' },
                { id: 'sr2', d: 'M 530 202 L 582 202', style: 'ok' }
              ],
              packets: [
                { wire: 'sr1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'sr2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
