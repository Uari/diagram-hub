import type { CourseModule } from '@diagram-hub/shared';

export const adpStage6_7: CourseModule[] = [
  {
    id: 'adp-m6',
    code: 'Stage 6',
    title: '[4과목 심화] 데이터 마이닝 · 앙상블 · 텍스트',
    color: '#d97706',
    lessons: [
      {
        id: 'adp-6-1-decision-trees',
        unit: '6-1',
        title: '의사결정나무(CART · C5.0 · CHAID · 엔트로피 · 지니계수)와 가지치기',
        subtitle: '불순도를 가장 크게 떨어뜨리는 분기 기준 3대장과 과적합을 막는 사전/사후 가지치기(CCP)',
        tags: [
          { text: '의사결정나무', tone: 'sand' },
          { text: '4과목 심화', tone: 'blue' }
        ],
        goals: [
          '불순도 지표(지니계수 Gini · 엔트로피 Entropy/정보이득 · 카이제곱/분산감소)의 공식과 알고리즘별 매핑(CART·C5.0·CHAID)',
          '정보이득(ID3)의 다범주 편향 한계와 이를 해결한 정보이득비(C4.5/C5.0 Gain Ratio) 원리 이해',
          '과적합을 막는 사전 가지치기(max_depth · min_samples_leaf)와 사후 가지치기(비용복잡도 CCP α) 비교'
        ],
        legend: [
          { kind: 'data', label: '불순도 감소 분기' },
          { kind: 'warn', label: '과적합·깊은 잎' },
          { kind: 'ok', label: '가지치기 최적 트리' }
        ],
        steps: [
          {
            short: 'CART · C5.0 · CHAID 분기 기준 비교',
            badge: '트리 알고리즘',
            badgeTone: 'amber',
            title: 'CART는 지니계수로 "이진(2갈래)" 분기만 하고, CHAID는 카이제곱으로 "다지(여러 갈래)" 분기합니다',
            body: '<p>의사결정나무는 부모 노드의 불순도(섞임 정도)를 자식 노드에서 가장 크게 낮추는 변수와 분할점을 찾는 화이트박스 모형입니다. 3대 핵심 알고리즘을 정확히 구분해야 합니다: ① <span class="term">CART</span>(scikit-learn 기본): 분류는 <b>지니계수(<code>Gini = 1 - Σpᵢ²</code>)</b>, 회귀는 <b>분산감소량(MSE/SSE)</b>을 쓰며 항상 <b>이진 분기(Binary Split)</b>만 수행합니다.</p><p>② <b>C4.5 / C5.0</b>: ID3의 정보이득(<code>엔트로피 감소량</code>)이 고유값이 많은 변수(예: 고객ID)를 편애하는 문제를 분할정보(Split Info)로 나눈 <b>정보이득비(Gain Ratio)</b>로 해결하며 다지 분기를 지원합니다. ③ <b>CHAID</b>: 이산형 타깃에는 <b>카이제곱 통계량</b>, 연속형 타깃에는 <b>ANOVA F-통계량</b>을 써서 통계적 유의성 기반 다지 분기를 수행합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '불순도 0(순수) vs 최대(50:50 반반) 수치 암기',
              text: '이진 분류(클래스 2개)에서 한 클래스가 100%이면 지니=0, 엔트로피=0(완전 순수). 반반(0.5 : 0.5) 섞여 있을 때 지니 최대값 = 0.5, 엔트로피 최대값 = 1.0(log₂2)입니다!'
            },
            glossary: [
              {
                term: '지니계수(Gini Impurity) vs 엔트로피(Entropy)',
                easy: '둘 다 한 바구니 안에 서로 다른 클래스가 얼마나 뒤섞여 있는지(불순도)를 재는 지표로, 0이면 한 종류만 담긴 완벽한 순수 상태입니다.',
                analogy: '사과만 10개 담긴 상자는 불순도 0, 사과 5개·배 5개가 반반 섞인 상자는 불순도 최대입니다.',
                examTip: '지니계수는 로그 계산이 없어 엔트로피보다 연산이 빠르며, 실무 예측 성능은 거의 동일합니다.'
              },
              {
                term: '정보이득비(Gain Ratio · C4.5/C5.0)',
                easy: '단순 정보이득(엔트로피 감소량)을 "분기가 얼마나 잘게 쪼개졌는가(분할정보량)"로 나누어, 범주가 쓸데없이 많은 변수에 유리해지는 편향을 보정한 지표입니다.',
                analogy: '시험 점수를 무조건 쪼개 1명당 1개 반을 만들면 불순도는 0이 되지만 쓸모가 없으므로, 반 개수에 대한 벌점으로 나누어 공정하게 평가합니다.',
                examTip: 'ADP 필기 단골: ID3(정보이득) → C4.5/C5.0(정보이득비) → CART(지니/분산감소, 이진분기만) → CHAID(카이제곱/F).'
              }
            ],
            changes: [
              { type: 'add', text: 'CART(지니·분산·이진) · C4.5/C5.0(정보이득비·다지) · CHAID(카이제곱/F·다지) 비교표' },
              { type: 'add', text: '이진 분류 불순도 최댓값(Gini 0.5 · Entropy 1.0) 및 순수(0) 기준 정리' }
            ],
            paper: '<b>핵심 원전:</b> Leo Breiman et al. (1984), <i>Classification and Regression Trees (CART)</i>; J. R. Quinlan (1993) <i>C4.5</i>',
            hud: [
              { label: 'CART 분기', value: '지니/분산 · 이진분기 전용', level: 'good' },
              { label: 'C4.5 / C5.0', value: '정보이득비(Gain Ratio)', level: 'neutral' },
              { label: 'CHAID', value: '카이제곱(범주) / F(연속)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'cart', x: 24, y: 40, w: 235, h: 185, tone: 'blue', pulse: true, title: 'CART (sklearn 기본)', sub: '항상 이진(2갈래) 분기', badge: 'Gini · MSE', badgeTone: 'blue', lines: ['• 분류: 지니계수(1 - Σpᵢ²)', '• 회귀: 분산 감소량(MSE)', '• 이진 분기만 허용 (Yes/No)', '• 비용복잡도 가지치기(CCP)'] },
                { id: 'c50', x: 292, y: 40, w: 235, h: 185, tone: 'violet', title: 'ID3 → C4.5 / C5.0', sub: '다지 분기 · 엔트로피 계열', badge: 'Gain Ratio', badgeTone: 'violet', lines: ['• ID3: 정보이득(다범주 편향)', '• C4.5: 정보이득비로 보완', '• 연속형·결측치 자체 처리', '• C5.0: 부스팅 결합 상용화'] },
                { id: 'chaid', x: 560, y: 40, w: 232, h: 185, tone: 'green', title: 'CHAID', sub: '통계 가설검정 기반 다지', badge: 'χ² · ANOVA F', badgeTone: 'green', lines: ['• 범주 타깃: 카이제곱 p-value', '• 연속 타깃: ANOVA F-검정', '• 사전 가지치기(유의수준 중단)', '• 마케팅 세분화에 널리 활용'] },
                { id: 'imp', x: 55, y: 274, w: 710, h: 112, tone: 'sand', title: '트리의 핵심 장단점 (ADP 서술형 단골)', sub: '장점: 스케일링 불필요 · 비선형/상호작용 자동 포착 · 규칙 해석 직관적(White-box)', badge: '트레이드오프', badgeTone: 'amber', lines: ['• 단점: 축에 수직(계단형) 경계만 생성 · 데이터 조금만 바뀌어도 트리 구조 급변(높은 분산/불안정성) → 앙상블(RF)로 극복!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 141 225 L 230 274', style: 'normal' },
                { id: 'w2', d: 'M 409 225 L 410 274', style: 'normal' },
                { id: 'w3', d: 'M 676 225 L 590 274', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '과적합 방지: 사전 가지치기 vs 사후 가지치기(CCP)',
            badge: '가지치기',
            badgeTone: 'green',
            title: '끝까지 자란 트리는 훈련 데이터 100%를 외워버리므로, 비용복잡도(α)로 불필요한 가지를 쳐냅니다',
            body: '<p>의사결정나무에 제약을 두지 않으면 잎 노드(Leaf)마다 표본이 1개씩 남을 때까지 쪼개져 훈련 오차는 0이 되지만 새로운 데이터에서는 참패하는 <b>극심한 과적합</b>에 빠집니다. 이를 통제하는 방법은 두 가지입니다.</p><p>① <b>사전 가지치기(Pre-pruning)</b>: 트리가 자라는 도중에 <code>max_depth</code>(최대 깊이), <code>min_samples_split</code>(분할 최소 표본), <code>min_samples_leaf</code>(잎 최소 표본) 조건으로 조기 중단(빠르지만 근시안적 중단 위험). ② <span class="term">사후 가지치기(Post-pruning · Cost-Complexity Pruning)</span>: 먼저 최대 크기로 트리를 키운 뒤 <b><code>R_α(T) = R(T) + α · |T|</code></b>(오분류 오차 + 복잡도 벌점 × 잎 개수)를 최소화하는 최적 <code>ccp_alpha</code>를 교차검증으로 찾아 불필요한 하위 가지를 잘라냅니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'scikit-learn 사후 가지치기 2줄 코드',
              text: 'path = clf.cost_complexity_pruning_path(X_train, y_train)으로 후보 ccp_alpha 배열을 뽑은 뒤, 교차검증 점수가 최고인 alpha로 DecisionTreeClassifier(ccp_alpha=best_alpha)를 적합합니다.'
            },
            glossary: [
              {
                term: '비용복잡도 가지치기(CCP: Cost-Complexity Pruning)',
                easy: '트리의 오차 R(T)에 잎 노드 개수 |T|만큼 벌점(α·|T|)을 더해, 오차가 거의 안 줄면서 가지만 복잡하게 늘린 부분을 사후에 잘라내는 기법입니다.',
                analogy: '분재 나무를 일단 충분히 키운 뒤, 전체 미관(오차)을 해치지 않는 잔가지들을 가위(α)로 쳐내 균형 잡힌 형태를 만드는 과정입니다.',
                examTip: 'α = 0이면 가지치기 없는 최대 트리(고분산·과적합), α가 매우 크면 루트 노드 1개만 남는 단순 트리(고편향·과소적합)가 됩니다.'
              },
              {
                term: '사전 가지치기(Pre-pruning)의 수평선 효과(Horizon Effect)',
                easy: '현재 한 단계 분기에서는 불순도가 별로 안 줄어들어 미리 멈췄지만, 사실 한 단계만 더 내려가면 엄청난 분류력이 숨어 있던 기회를 놓치는 현상입니다.',
                analogy: '체스에서 1수 앞만 보고 손해 같아서 포기했는데, 2수 앞까지 봤다면 체크메이트였던 기회를 놓치는 것과 같습니다.',
                examTip: '사후 가지치기는 끝까지 키워보고 되돌아오며 쳐내기 때문에 수평선 효과를 피할 수 있는 이론적 장점이 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '사전 가지치기(max_depth · min_samples_leaf) vs 사후 가지치기(CCP: R(T) + α|T|) 비교' },
              { type: 'add', text: '수평선 효과(Horizon Effect)와 ccp_alpha 교차검증 최적화 패턴 정리' }
            ],
            paper: '<b>핵심 교과서:</b> James et al. (2023), <i>ISLP</i> Ch. 8.1 (Tree-Based Methods: Cost Complexity Pruning)',
            hud: [
              { label: '사전 가지치기', value: 'max_depth · min_samples_leaf', level: 'neutral' },
              { label: '사후 가지치기', value: 'R(T) + α|T| (ccp_alpha)', level: 'good' },
              { label: 'α 증가 효과', value: '잎 수↓ · 분산↓ · 편향↑', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'full', x: 24, y: 42, w: 220, h: 175, tone: 'red', title: '최대 성장 트리 (α = 0)', sub: '잎마다 1개 샘플까지 분할', badge: '심각한 과적합', badgeTone: 'red', lines: ['• 훈련 정확도 ≈ 100%', '• 검증 정확도 급락', '• 잡음(Noise)까지 암기'] },
                { id: 'pre', x: 280, y: 42, w: 235, h: 175, tone: 'amber', title: '사전 가지치기 (Pre)', sub: '성장 중 조기 중단', badge: '속도 빠름', badgeTone: 'amber', lines: ['• max_depth / min_leaf 제한', '• 계산 비용 매우 절감', '• 한계: 수평선 효과 위험'] },
                { id: 'post', x: 550, y: 42, w: 242, h: 175, tone: 'green', pulse: true, title: '사후 가지치기 (CCP)', sub: 'R_α(T) = R(T) + α·|T|', badge: '최적 일반화', badgeTone: 'green', lines: ['• 끝까지 키운 뒤 역방향 절단', '• CV로 최적 ccp_alpha 선택', '• 수평선 효과 회피 · 강건'] },
                { id: 'cv', x: 55, y: 266, w: 710, h: 118, tone: 'blue', title: '단일 의사결정나무의 구조적 한계와 다음 단계(앙상블)로의 도약', sub: '가지치기를 해도 단일 트리는 예측 성능이 선형/부스팅보다 떨어지고 분산이 높음 → 수백 개 트리를 결합하는 앙상블로 해결!', lines: ['• 배깅/랜덤포레스트: 깊은 트리들의 분산을 평균으로 상쇄   |   부스팅(XGB/LGBM): 얕은 트리들을 순차 보정해 편향 감소!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 244 130 L 280 130', style: 'warn' },
                { id: 'w2', d: 'M 515 130 L 550 130', style: 'ok' },
                { id: 'w3', d: 'M 671 217 L 600 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-6-2-ensemble',
        unit: '6-2',
        title: '앙상블 학습(Bagging · Random Forest · Boosting · XGBoost · LightGBM · Stacking)',
        subtitle: '분산을 잡는 병렬 배깅과 편향을 잡는 순차 부스팅, 그리고 이질적 모델을 메타 결합하는 스태킹의 수학적 원리',
        tags: [
          { text: '앙상블', tone: 'violet' },
          { text: '실기 주력', tone: 'mint' }
        ],
        goals: [
          '배깅(Bootstrap Aggregating · 병렬 · 분산 감소 · OOB 검증 36.8%)과 랜덤포레스트(피처 무작위 서브셋 √p)의 원리 이해',
          '부스팅(AdaBoost · GBM · XGBoost Level-wise 규제 · LightGBM Leaf-wise 고속 · CatBoost Ordered)의 순차 오차 보정 메커니즘 구분',
          '스태킹(Stacking: Base 모델의 Out-of-Fold 예측값을 Meta 모델의 입력으로 결합)에서 데이터 누수 차단 구조 파악'
        ],
        legend: [
          { kind: 'data', label: '병렬 부트스트랩' },
          { kind: 'signal', label: '순차 잔차 보정' },
          { kind: 'ok', label: '앙상블 최종 결합' }
        ],
        steps: [
          {
            short: '배깅(Bagging) · 랜덤포레스트 · OOB 오차',
            badge: '분산 감소 전략',
            badgeTone: 'blue',
            title: '랜덤포레스트는 데이터(행)뿐 아니라 변수(열)까지 무작위로 가려 트리 간 상관관계를 깨뜨립니다',
            body: '<p><span class="term">배깅(Bagging: Bootstrap Aggregating)</span>은 원본 데이터 <code>n</code>개에서 <b>복원추출(Bootstrap)</b>로 여러 개의 훈련셋을 만들어 <b>병렬로 독립된 트리</b>를 학습한 뒤 다수결(분류) 또는 평균(회귀)으로 결합해 <b>분산(Variance)을 극적으로 낮춥니다</b>. 복원추출 시 한 번도 안 뽑힐 확률은 <code>(1 - 1/n)ⁿ → e⁻¹ ≈ 36.8%</code>이며, 이 남은 36.8% 데이터를 검증용으로 쓰는 것이 공짜 교차검증인 <b>OOB(Out-of-Bag) 오차</b>입니다.</p><p>하지만 강력한 변수 1~2개가 있으면 모든 배깅 트리가 똑같이 생겨(높은 트리 간 상관) 분산 감소가 멈춥니다. <b>랜덤포레스트(Random Forest)</b>는 각 노드 분할마다 전체 <code>p</code>개 변수 중 무작위 일부(분류 <code>√p</code>, 회귀 <code>p/3</code>)만 후보로 열어 <b>트리 간 비상관화(Decorrelation)</b>를 달성합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '배깅(RF) vs 부스팅 핵심 1줄 대비 (필기 100% 출제)',
              text: '배깅/RF = 깊은 트리(저편향·고분산)를 병렬 평균 → "분산(Variance) 감소" 특화, 과적합에 강함! / 부스팅 = 얕은 트리(고편향·저분산)를 순차 잔차 보정 → "편향(Bias) 감소" 특화, 튜닝 안 하면 과적합 주의!'
            },
            glossary: [
              {
                term: '부트스트랩 & OOB(Out-Of-Bag) 오차',
                easy: '크기 n에서 중복을 허용해 n개를 뽑으면 평균 63.2%가 뽑히고 약 36.8%가 남는데, 이 안 뽑힌 36.8% 표본(OOB)으로 해당 트리의 성능을 검증하는 기법입니다.',
                analogy: '모의고사 문제 은행에서 무작위 63%로 공부한 학생에게, 안 본 나머지 37% 문제로 즉시 시험을 쳐서 실력을 재는 자체 검증 방식입니다.',
                examTip: 'scikit-learn에서 <code>RandomForestClassifier(oob_score=True)</code>를 켜면 별도 검증 분할 없이도 <code>rf.oob_score_</code>로 일반화 성능을 즉시 확인할 수 있습니다.'
              },
              {
                term: '트리 비상관화(Decorrelation)',
                easy: '노드를 나눌 때마다 일부 변수만 무작위로 허용해 수백 그루의 트리가 서로 다른 시각으로 학습하게 만드는 랜덤포레스트의 핵심 장치입니다.',
                analogy: '똑같은 전문가 100명보다 각기 다른 자료를 본 다양한 전문가 100명의 투표 평균이 훨씬 정확한 "집단 지성"의 수학적 원리입니다.',
                examTip: '배깅에서 max_features = p(전체)이면 일반 배깅, max_features = "sqrt"(√p)이면 랜덤포레스트가 됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '배깅(복원추출 63.2% · OOB 36.8% · 병렬 분산 감소)과 랜덤포레스트(열 무작위 √p) 구조 정리' },
              { type: 'add', text: '배깅(분산 감소) vs 부스팅(편향 감소) 편향-분산 역할 대비' }
            ],
            paper: '<b>핵심 원전:</b> Leo Breiman (1996), <i>Bagging Predictors</i>; Leo Breiman (2001), <i>Random Forests</i> (Machine Learning)',
            hud: [
              { label: '부트스트랩', value: '63.2% 학습 · 36.8% OOB', level: 'neutral' },
              { label: 'RF 피처샘플', value: '분류 √p · 회귀 p/3', level: 'good' },
              { label: '핵심 효과', value: '병렬 독립 → 분산(Var) 급감', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'orig', x: 24, y: 120, w: 160, h: 155, tone: 'blue', title: '원본 훈련셋 (n)', sub: 'p개 특성 변수', badge: 'Train Data', badgeTone: 'blue', lines: ['• 행: n개 표본', '• 열: p개 피처', '• 복원추출 분기'] },
                { id: 't1', x: 235, y: 36, w: 235, h: 96, tone: 'violet', title: 'Tree 1 (부트스트랩 1)', sub: '행 63.2% + 노드별 열 √p', lines: ['• 깊은 트리 독립 학습 (OOB 36.8%)'] },
                { id: 't2', x: 235, y: 148, w: 235, h: 96, tone: 'violet', title: 'Tree 2 (부트스트랩 2)', sub: '행 63.2% + 노드별 열 √p', lines: ['• 서로 다른 변수 조합으로 분기'] },
                { id: 'tk', x: 235, y: 260, w: 235, h: 96, tone: 'violet', title: 'Tree B (부트스트랩 B)', sub: '행 63.2% + 노드별 열 √p', lines: ['• 트리 간 상관 ↓ (Decorrelation)'] },
                { id: 'agg', x: 525, y: 105, w: 268, h: 185, tone: 'green', pulse: true, title: '병렬 결합 (Aggregating)', sub: '분류: Soft Voting / 회귀: 평균', badge: '분산(Variance) 급감', badgeTone: 'green', lines: ['• Var(평균) = ρσ² + (1-ρ)σ²/B', '• 피처 무작위로 ρ 낮춰 분산 최소화', '• 트리 수 B 늘려도 과적합 안 됨!', '• OOB 점수로 자동 검증 가능'] }
              ],
              wires: [
                { id: 'w1', d: 'M 184 165 L 235 84', style: 'normal' },
                { id: 'w2', d: 'M 184 198 L 235 196', style: 'normal' },
                { id: 'w3', d: 'M 184 230 L 235 308', style: 'normal' },
                { id: 'w4', d: 'M 470 84 L 525 160', style: 'ok' },
                { id: 'w5', d: 'M 470 196 L 525 196', style: 'ok' },
                { id: 'w6', d: 'M 470 308 L 525 235', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w4', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'w5', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w6', kind: 'ok', count: 1, speed: 0.45 }
              ]
            }
          },
          {
            short: '부스팅 3대장(XGB · LGBM · Cat) & Stacking',
            badge: '실기 최강 앙상블',
            badgeTone: 'violet',
            title: '부스팅은 앞선 트리가 틀린 오차(잔차)를 다음 트리가 집중 과외하며 편향을 끝까지 깎아냅니다',
            body: '<p><span class="term">부스팅(Boosting)</span>은 약한 학습기(얕은 트리)를 <b>순차적(Sequential)</b>으로 이어 붙여 이전 모델이 틀린 표본에 가중치를 주거나(<b>AdaBoost</b>), 손실함수의 음의 기울기(<b>잔차, Negative Gradient</b>)를 다음 트리가 학습하도록 보정(<b>GBM</b>)해 <b>편향(Bias)을 극적으로 낮춥니다</b>.</p><p>정형 데이터 실기 최강 3대장: ① <b>XGBoost</b>(2차 테일러 근사 + L1/L2 규제 + 균형 <b>Level-wise</b> 분할 + 결측치 자동 방향 학습), ② <b>LightGBM</b>(오차 큰 리프만 파고드는 <b>Leaf-wise</b> 분할 + 히스토그램 기반 초고속, 단 소규모 데이터 과적합 주의), ③ <b>CatBoost</b>(범주형 자동 타깃인코딩 + 대칭 트리 Oblivious Tree). 서로 다른 계열(예: RF + LGBM + Logistic)의 <b>Out-of-Fold(OOF) 예측값</b>을 메타 모델로 재학습하는 것이 <span class="term">스태킹(Stacking)</span>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'XGBoost(Level-wise) vs LightGBM(Leaf-wise) 핵심 시험 구분',
              text: 'Level-wise는 트리 깊이를 균형 있게 확장해 과적합에 강하고, Leaf-wise는 손실 감소가 가장 큰 리프 하나를 비대칭으로 깊게 파고들어 속도와 정확도가 뛰어나지만 데이터가 적을 때(1만 건 미만) 과적합 위험이 있어 num_leaves 조절이 필수입니다.'
            },
            glossary: [
              {
                term: 'Gradient Boosting(GBM · XGBoost · LightGBM)',
                easy: '1번 모델이 맞추고 남은 "오차(잔차)"를 2번 모델이 맞추고, 또 남은 오차를 3번 모델이 맞추며 학습률(learning_rate)만큼씩 정답에 수렴하는 순차 앙상블입니다.',
                analogy: '모의고사에서 틀린 문제만 오답노트에 적어 2회차에 집중 복습하고, 또 틀린 문제만 3회차에 파고들어 점수를 99점으로 끌어올리는 공부법입니다.',
                examTip: '학습률(learning_rate)을 낮추고 트리 개수(n_estimators)를 늘리며 Early Stopping(조기 종료)을 걸면 부스팅의 과적합을 완벽히 통제할 수 있습니다.'
              },
              {
                term: '스태킹(Stacking · Out-of-Fold 메타 학습)',
                easy: '서로 다른 알고리즘(예: RandomForest, XGBoost, Logistic)이 교차검증(Out-of-Fold)으로 뽑은 예측값을 새로운 입력 변수로 삼아 최종 메타 모델(보통 Ridge/Logistic)이 가중 결합하는 기법입니다.',
                analogy: '내과·외과·영상의학과 전문의 3명의 진단 소견서를 받아 주치의(메타 모델)가 각 의사의 신뢰도를 반영해 최종 진단을 내리는 협진 시스템입니다.',
                examTip: '훈련셋 전체 예측값을 그대로 메타 모델에 넣으면 100% 과적합(누수)이 발생합니다! sklearn <code>StackingClassifier(..., cv=5)</code>는 내부적으로 OOF 예측을 자동 생성해 누수를 차단합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'AdaBoost → GBM → XGBoost(Level-wise·규제) → LightGBM(Leaf-wise·고속) → CatBoost 비교' },
              { type: 'add', text: 'Stacking(OOF 기반 메타 결합) 누수 방지 구조 및 sklearn 구현 정리' }
            ],
            paper: '<b>핵심 논문:</b> Chen & Guestrin (2016), <i>XGBoost</i> (KDD); Ke et al. (2017), <i>LightGBM</i> (NeurIPS); Wolpert (1992), <i>Stacked Generalization</i>',
            hud: [
              { label: 'XGBoost', value: 'Level-wise · L1/L2 규제', level: 'good' },
              { label: 'LightGBM', value: 'Leaf-wise · 초고속 (소표본 주의)', level: 'warn' },
              { label: 'Stacking', value: 'OOF 예측 → 메타 모델 결합', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'b1', x: 22, y: 42, w: 170, h: 155, tone: 'blue', title: '1차 약한 트리 f1', sub: '예측 ŷ1 생성', lines: ['• 얕은 깊이(max_depth=3)', '• 잔차 r1 = y - ŷ1 계산'] },
                { id: 'b2', x: 222, y: 42, w: 170, h: 155, tone: 'violet', title: '2차 트리 f2', sub: '잔차 r1 학습', lines: ['• 학습률 η 반영:', '  ŷ2 = ŷ1 + η·f2(X)', '• 잔차 r2 = y - ŷ2 축소'] },
                { id: 'b3', x: 422, y: 42, w: 170, h: 155, tone: 'green', pulse: true, title: 'M차 트리 fM', sub: 'Early Stopping', badge: '편향 최소화', badgeTone: 'green', lines: ['• 검증 손실 안 줄면 중단', '• XGB: Level-wise 균형', '• LGBM: Leaf-wise 고속'] },
                { id: 'stk', x: 622, y: 42, w: 170, h: 155, tone: 'amber', title: 'Stacking 메타결합', sub: '이질 모델 OOF 통합', badge: '최고 성능', badgeTone: 'amber', lines: ['• RF + LGBM + Logistic', '• OOF 예측 → 메타 입력', '• 최종 Ridge/Logistic'] },
                { id: 'cmp', x: 48, y: 248, w: 724, h: 138, tone: 'sand', title: 'ADP 실기 앙상블 3종 튜닝 핵심 파라미터 지도', sub: '공통: learning_rate(0.01~0.1) ↔ n_estimators(early_stopping) 트레이드오프 + subsample / colsample_bytree(무작위성)', badge: '실기 튜닝 키', badgeTone: 'amber', lines: ['• XGBoost: max_depth(3~8), reg_alpha(L1), reg_lambda(L2), min_child_weight', '• LightGBM: num_leaves(2^depth 미만 설정 필수!), min_child_samples(소표본 과적합 방지 핵심)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 120 L 222 120', style: 'warn', label: 'r1', labelX: 207, labelY: 106 },
                { id: 'w2', d: 'M 392 120 L 422 120', style: 'ok', label: 'r2…', labelX: 407, labelY: 106 },
                { id: 'w3', d: 'M 592 120 L 622 120', style: 'ok', label: 'OOF', labelX: 607, labelY: 106 },
                { id: 'w4', d: 'M 507 197 L 480 248', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-6-3-clustering-association',
        unit: '6-3',
        title: '군집분석(계층적·K-Means·DBSCAN·실루엣) & 연관분석(Apriori·향상도)',
        subtitle: '정답 라벨 없는 데이터에서 자연스러운 고객 군집과 장바구니 동시 구매 규칙을 발굴하는 비지도 학습',
        tags: [
          { text: '군집분석', tone: 'blue' },
          { text: '연관분석', tone: 'sand' }
        ],
        goals: [
          '계층적 군집(최단·최장·평균·와드 연결법 + 덴드로그램), K-Means(원형·이상치 민감), DBSCAN(밀도 기반·비구형·노이즈 탐지) 비교',
          '최적 군집 수 k 선정(Elbow Method + 실루엣 계수 Silhouette -1~+1) 및 표준화 필수 원칙 이해',
          '연관분석(Apriori 빈발항목집합)의 3대 핵심 지표 — 지지도(Support) · 신뢰도(Confidence) · 향상도(Lift) 계산 및 해석 마스터'
        ],
        legend: [
          { kind: 'data', label: '거리·밀도 군집화' },
          { kind: 'signal', label: '실루엣·향상도 평가' },
          { kind: 'ok', label: '세그먼트·규칙 도출' }
        ],
        steps: [
          {
            short: '계층적 · K-Means · DBSCAN & 실루엣 계수',
            badge: '비지도 군집',
            badgeTone: 'blue',
            title: '둥근 덩어리는 K-Means, 초승달·도넛 모양과 노이즈 제거는 밀도 기반 DBSCAN이 압승합니다',
            body: '<p><b>군집분석(Clustering)</b>은 라벨 없이 거리·밀도 유사성에 따라 데이터를 묶으며, 거리 왜곡 방지를 위해 <b>표준화(<code>StandardScaler</code>)가 최우선 선행 조건</b>입니다. ① <b>계층적 군집</b>: 모든 점 쌍의 거리를 재어 병합하며 덴드로그램(Dendrogram)을 그림(<b>최단연결</b>은 사슬 현상 주의, <b>와드(Ward) 연결</b>은 군집 내 분산 증가 최소화해 크기 균형 최강).</p><p>② <b>K-Means</b>: 사전 지정한 <code>k</code>개 중심점(Centroid)과 오차제곱합(SSE/Inertia)을 최소화(빠르지만 구형 군집만 가능·초기값/이상치 민감 → <code>k-means++</code> 초기화 권장). ③ <b>DBSCAN</b>: 반경 <code>eps</code> 내 최소 이웃 <code>min_samples</code> 밀도로 확장해 <b>k를 미리 정할 필요 없고 임의 형태(곡선) 군집과 노이즈(-1) 탐지</b>가 가능합니다. 군집 품질 평가는 <span class="term">실루엣 계수(Silhouette)</span>(<code>-1 ~ +1</code>, <b>1에 가까울수록 응집도↑·분리도↑ 우수</b>)와 <b>Elbow 기법</b>을 함께 봅니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실루엣 계수 공식 s(i) = (b(i) - a(i)) / max(a(i), b(i))',
              text: 'a(i) = 같은 군집 내 평균 거리(작을수록 응집↑), b(i) = 가장 가까운 타 군집까지의 평균 거리(클수록 분리↑). s(i)가 음수면 잘못된 군집에 배정됐다는 뜻이며, 통상 전체 평균 0.5 이상이면 양호한 군집 구조입니다.'
            },
            glossary: [
              {
                term: '실루엣 계수(Silhouette Coefficient)',
                easy: '각 데이터가 자기 군집과는 얼마나 똘똘 뭉쳐 있고(a), 옆 군집과는 얼마나 멀리 떨어져 있는지(b)를 -1에서 +1 사이 점수로 평가하는 군집 품질 지표입니다.',
                analogy: '우리 반 친구들과는 가깝고(a 작음) 옆 반과는 확실히 구분될수록(b 큼) +1에 가까운 완벽한 반 편성 점수입니다.',
                examTip: 'ADP 실기에서 k=2~7까지 K-Means를 돌리며 Inertia(Elbow) 그래프와 <code>silhouette_score(X, labels)</code>를 나란히 제시해 최적 k를 선정하면 만점입니다.'
              },
              {
                term: 'DBSCAN (밀도 기반 군집 · eps & MinPts)',
                easy: '데이터가 빽빽하게 모인 곳을 따라가며 군집을 확장하고, 듬성듬성 떨어진 점들은 자동으로 이상치(Noise = -1)로 걸러내는 비모수 군집 알고리즘입니다.',
                analogy: '우주 사진에서 별이 빽빽한 은하수(모양이 휘어져 있어도)를 하나로 묶고, 뚝 떨어진 외톨이 별은 노이즈로 빼내는 원리입니다.',
                examTip: 'DBSCAN은 군집 개수 k를 입력하지 않지만, 반경 eps와 최소 점 개수 MinPts 설정에 민감하며 밀도가 제각각인 군집엔 약합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '계층적(Ward·덴드로그램) · K-Means(구형·k-means++) · DBSCAN(밀도·노이즈 -1) 3대 군집 비교' },
              { type: 'add', text: '실루엣 계수 s(i) = (b-a)/max(a,b) 및 Elbow 최적 k 결정법 정리' }
            ],
            paper: '<b>핵심 원전:</b> Ester et al. (1996), <i>DBSCAN</i> (KDD); Peter J. Rousseeuw (1987), <i>Silhouettes</i> (J. Comp. Appl. Math.)',
            hud: [
              { label: '사전 필수', value: 'StandardScaler (거리 왜곡 방지)', level: 'warn' },
              { label: '비구형·노이즈', value: 'DBSCAN (k 미지정 · -1 노이즈)', level: 'good' },
              { label: '실루엣 기준', value: '-1~+1 (0.5↑ 양호 · 높을수록↑)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'hie', x: 24, y: 40, w: 235, h: 185, tone: 'blue', title: '계층적 군집 (Hierarchical)', sub: '덴드로그램 · 상향식 병합', badge: 'Ward 연결 추천', badgeTone: 'blue', lines: ['• 사전 k 불필요 (절단선 결정)', '• 최단: 사슬 현상 / 최장: 구형', '• Ward: 군집 내 분산 증가 최소', '• 대용량 O(n²) 계산 부담'] },
                { id: 'km', x: 292, y: 40, w: 235, h: 185, tone: 'violet', pulse: true, title: 'K-Means (분할 군집)', sub: '군집 내 SSE 최소화', badge: '고속 · 구형 특화', badgeTone: 'violet', lines: ['• k 사전 지정 + k-means++', '• 대용량 빠름 · 해석 쉬움', '• 단점: 비구형 불가 · 이상치 민감', '• PAM(K-Medoids)로 이상치 보완'] },
                { id: 'db', x: 560, y: 40, w: 232, h: 185, tone: 'green', title: 'DBSCAN (밀도 기반)', sub: 'Core · Border · Noise(-1)', badge: '임의 형태 + 노이즈', badgeTone: 'green', lines: ['• 반경 eps 내 MinPts 이상 확장', '• 도넛·초승달 모양 완벽 분리', '• 이상치 자동 -1 라벨링', '• 밀도 불균일 시 HDBSCAN 대안'] },
                { id: 'sil', x: 55, y: 274, w: 710, h: 112, tone: 'sand', title: 'ADP 실기 군집 검증 2종 세트: Elbow(Inertia 급감 꺾임점) + 실루엣 계수(Silhouette 최댓값)', sub: '추가 실기 팁: 군집화 완료 후 반드시 각 군집별 변수 평균/중앙값 표(Profiling)를 뽑아 "군집 0 = 고소득 충성고객"처럼 페르소나를 명명하라!', lines: ['• 혼합분포 군집(GMM): 확률 분포(다변량 정규) 기반으로 각 점이 군집에 속할 "확률(Soft Clustering)"을 EM 알고리즘으로 추정'] }
              ],
              wires: [
                { id: 'w1', d: 'M 141 225 L 220 274', style: 'normal' },
                { id: 'w2', d: 'M 409 225 L 410 274', style: 'ok' },
                { id: 'w3', d: 'M 676 225 L 600 274', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '연관분석(Apriori) · 지지도 · 신뢰도 · 향상도(Lift)',
            badge: '장바구니 규칙',
            badgeTone: 'amber',
            title: '신뢰도가 80%라도 원래 누구나 사는 생수라면 의미 없습니다 — 진짜 연관성은 "향상도(Lift) > 1"로 판정합니다',
            body: '<p><b>연관분석(Association Rule Mining)</b>은 거래 영수증 데이터에서 "A를 사면 B도 산다(<code>A → B</code>)"는 규칙을 찾는 비지도 기법입니다. <b>Apriori 알고리즘</b>은 "빈발하지 않은 항목집합의 상위집합도 절대 빈발할 수 없다"는 반단조성 가지치기로 탐색 경우의 수를 극적으로 줄입니다(더 빠른 트리 구조 대안은 <b>FP-Growth</b>).</p><p>규칙 평가 3대 공식은 계산 문제로 100% 출제됩니다: ① <b>지지도(Support)</b> <code>= P(A ∩ B)</code>(전체 거래 중 A와 B가 함께 나온 비율), ② <b>신뢰도(Confidence)</b> <code>= P(B | A) = P(A ∩ B) / P(A)</code>(A를 산 사람 중 B도 산 비율), ③ <span class="term">향상도(Lift)</span> <code>= P(B | A) / P(B) = P(A ∩ B) / (P(A)·P(B))</code>. <b>Lift > 1이면 양(+)의 상관(진짜 시너지)</b>, <b>Lift = 1이면 서로 독립</b>, <b>Lift < 1이면 음(-)의 상관(대체재)</b>입니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '지지도·향상도는 대칭(A→B == B→A), 신뢰도는 비대칭(A→B ≠ B→A)!',
              text: 'P(A∩B)와 Lift는 A와 B의 순서를 바꿔도 값이 똑같지만, 신뢰도 Conf(A→B) = P(A∩B)/P(A)와 Conf(B→A) = P(A∩B)/P(B)는 분모가 달라 값이 다릅니다!'
            },
            glossary: [
              {
                term: '향상도(Lift = Confidence(A→B) / Support(B))',
                easy: 'B가 원래 잘 팔리는 기본 인기를 감안했을 때, A를 산 고객이 B를 살 확률이 우연(독립) 대비 몇 배나 높아졌는지 재는 핵심 지표입니다.',
                analogy: '전체 손님의 90%가 원래 비닐봉투(B)를 사는데 커피(A) 산 사람의 85%가 봉투를 샀다면, 신뢰도는 85%로 높아 보여도 향상도는 0.85/0.90 = 0.94(<1)로 오히려 음의 연관입니다.',
                examTip: 'ADP 필기·실기 모두 "지지도·신뢰도 최소 기준을 통과한 규칙 중 향상도(Lift)가 1보다 큰 규칙"을 최종 유의 규칙으로 채택합니다.'
              },
              {
                term: 'Apriori vs FP-Growth',
                easy: 'Apriori는 후보 조합을 단계마다 생성하며 DB를 여러 번 스캔해 느리지만 직관적이고, FP-Growth는 DB를 딱 2번만 스캔해 압축 트리(FP-Tree)를 만들어 훨씬 빠릅니다.',
                analogy: 'Apriori가 매번 창고에 왔다 갔다 하며 재고를 세는 방식이라면, FP-Growth는 처음 두 번만 창고를 훑어 압축 장부(트리)를 만든 뒤 책상에서 바로 조합을 뽑는 방식입니다.',
                examTip: 'Python 실기: <code>mlxtend.frequent_patterns</code>의 <code>apriori()</code> / <code>fpgrowth()</code> + <code>association_rules(metric="lift", min_threshold=1.0)</code>.'
              }
            ],
            changes: [
              { type: 'add', text: '연관규칙 3대 공식(지지도 · 신뢰도 · 향상도) 및 대칭/비대칭 성질 정리' },
              { type: 'add', text: 'Apriori 반단조성 가지치기 vs FP-Growth 압축 트리 비교' }
            ],
            paper: '<b>핵심 원전:</b> Rakesh Agrawal & Ramakrishnan Srikant (1994), <i>Fast Algorithms for Mining Association Rules (Apriori)</i> (VLDB)',
            hud: [
              { label: 'Lift > 1', value: '양(+)의 연관 (추천 시너지)', level: 'good' },
              { label: 'Lift = 1', value: '상호 독립 (우연 일치)', level: 'neutral' },
              { label: 'Lift < 1', value: '음(-)의 연관 (대체 관계)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'sup', x: 24, y: 42, w: 235, h: 175, tone: 'blue', title: '1. 지지도 (Support)', sub: 'P(A ∩ B) = n(A∩B) / N', badge: '대칭 (A↔B)', badgeTone: 'blue', lines: ['• 전체 거래 중 동시 출현 비율', '• 규칙의 보편성·시장 규모', '• 너무 낮으면 우연/희귀 규칙', '• 최소 지지도(min_sup) 필터'] },
                { id: 'con', x: 292, y: 42, w: 235, h: 175, tone: 'violet', title: '2. 신뢰도 (Confidence)', sub: 'P(B | A) = P(A∩B) / P(A)', badge: '비대칭 (방향 주의)', badgeTone: 'violet', lines: ['• A 구매 시 B 동반 구매 확률', '• 조건부 확률 · 규칙의 강도', '• Conf(A→B) ≠ Conf(B→A)', '• 함정: B 자체가 흔하면 과대!'] },
                { id: 'lif', x: 560, y: 42, w: 232, h: 175, tone: 'green', pulse: true, title: '3. 향상도 (Lift)', sub: 'Conf(A→B) / P(B)', badge: 'Lift > 1 필수!', badgeTone: 'green', lines: ['• 우연(독립) 대비 몇 배 효과?', '• Lift > 1: 양의 연관 (추천!)', '• Lift = 1: 독립 / < 1: 대체', '• 대칭: Lift(A→B)=Lift(B→A)'] },
                { id: 'ex', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '암산 연습: 총 100건 중 기저귀(A)=20건, 맥주(B)=30건, 동시(A∩B)=12건일 때?', sub: '지지도 = 12/100 = 0.12  |  신뢰도(A→B) = 12/20 = 0.60  |  향상도 = 0.60 / 0.30 = 2.0 (> 1 양의 시너지!)', lines: ['• 시간 순서가 추가되면 순차패턴분석(Sequential Pattern Analysis: 예 "카메라 구매 1주 뒤 렌즈 구매")으로 확장!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'normal' },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok', label: '÷ P(B)', labelX: 543, labelY: 114 },
                { id: 'w3', d: 'M 410 217 L 410 266', style: 'ok' }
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
        id: 'adp-6-4-text-mining',
        unit: '6-4',
        title: '텍스트 마이닝(TF-IDF · 코사인 유사도 · 토픽모델링 LDA) & 감성 분석',
        subtitle: '비정형 문서를 수치 벡터(TDM/DTM)로 바꾸고 핵심 키워드·숨은 주제를 추출하는 NLP 통계 원리',
        tags: [
          { text: '텍스트 마이닝', tone: 'violet' },
          { text: 'TF-IDF · LDA', tone: 'blue' }
        ],
        goals: [
          '텍스트 전처리 파이프라인(토큰화·정규화·불용어 제거·어간추출 Stemming vs 표제어추출 Lemmatization) 이해',
          'BoW(DTM)의 한계와 TF-IDF 가중치 공식, 그리고 고차원 희소 벡터 비교에 코사인 유사도를 쓰는 이유 파악',
          '토픽모델링 LDA(Latent Dirichlet Allocation: 문서→토픽 분포, 토픽→단어 분포)와 감성분석·워드임베딩 개요 정리'
        ],
        legend: [
          { kind: 'data', label: '텍스트 토큰·전처리' },
          { kind: 'signal', label: 'TF-IDF·확률 토픽' },
          { kind: 'ok', label: '유사도·주제 추출' }
        ],
        steps: [
          {
            short: '텍스트 전처리 · TF-IDF · 코사인 유사도',
            badge: 'NLP 핵심',
            badgeTone: 'violet',
            title: '"이 문서에는 자주 나오지만, 다른 모든 문서에는 흔하지 않은 단어"에 높은 점수를 주는 것이 TF-IDF입니다',
            body: '<p>비정형 텍스트를 분석하려면 먼저 <b>토큰화(Tokenization) → 불용어(Stopwords: 은/는/이/가, the/a) 제거 → 형태소 정규화(어간 추출 Stemming vs 사전 원형 복원 표제어 추출 Lemmatization)</b>를 거쳐 문서-단어 행렬(<b>DTM</b>)을 만듭니다.</p><p>단순 빈도(BoW)는 모든 문서에 흔한 단어의 영향이 과대평가되므로 <span class="term">TF-IDF</span>를 사용합니다: <code>TF-IDF(t, d) = TF(t, d) × log(N / (1 + DF(t)))</code>. 특정 문서 내 출현 빈도(<b>TF</b>)가 높을수록, 그리고 전체 문서 중 그 단어가 등장한 문서 수(<b>DF</b>)가 적을수록(희소할수록 <b>IDF↑</b>) 가중치가 커집니다. 문서 간 유사도는 문서 길이 차이에 영향을 받지 않고 방향(각도)만 비교하는 <b>코사인 유사도(<code>cos θ = A·B / (‖A‖‖B‖)</code>)</b>가 표준입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'Stemming(어간추출) vs Lemmatization(표제어추출) 차이',
              text: 'Stemming은 규칙으로 단어 끝을 기계적으로 잘라 빠르지만 사전에 없는 형태가 나올 수 있고(예: studies → studi), Lemmatization은 품사를 고려해 정확한 사전 기본형으로 복원합니다(예: am/are/is → be, better → good).'
            },
            glossary: [
              {
                term: 'TF-IDF(Term Frequency - Inverse Document Frequency)',
                easy: '특정 문서 안에서 자주 등장(TF↑)하면서도, 전체 문서 집합에서는 드물게 나타나는(IDF↑) 핵심 키워드에 높은 가중치를 부여하는 텍스트 벡터화 공식입니다.',
                analogy: '수천 건의 뉴스 중 모든 기사에 나오는 "기자", "오늘"은 점수를 0에 가깝게 깎고, 특정 기사에만 집중 등장한 "양자암호"에 높은 점수를 주는 자동 형광펜입니다.',
                examTip: 'Python: <code>TfidfVectorizer(max_features=500, ngram_range=(1,2))</code>. n-gram(바이그램 등)을 켜면 "not good" 같은 어순·부정 의미를 보존할 수 있습니다.'
              },
              {
                term: '코사인 유사도(Cosine Similarity)',
                easy: '두 문서 벡터 사이의 유클리드 거리 대신 "사잇각 θ의 코사인 값(-1~+1, TF-IDF는 0~1)"으로 유사도를 측정해 문서 길이가 달라도 주제 유사성을 정확히 비교합니다.',
                analogy: '같은 내용을 3줄로 요약한 글과 30줄로 늘려 쓴 글은 길이는 10배 차이나지만 방향(각도=0°, cos=1.0)이 완전히 같아 같은 주제로 판별합니다.',
                examTip: '고차원 희소(0이 대부분인) DTM 행렬에서 유클리드 거리는 문서 길이 차이에 왜곡되므로 코사인 유사도가 텍스트 마이닝의 압도적 표준입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '텍스트 전처리(토큰화·불용어·Stemming vs Lemmatization) 및 DTM/TDM 구조 정리' },
              { type: 'add', text: 'TF-IDF 가중치 공식과 코사인 유사도(문서 길이 무관 각도 비교) 원리 정립' }
            ],
            paper: '<b>핵심 교과서:</b> Christopher D. Manning et al. (2008), <i>Introduction to Information Retrieval</i> Ch. 6',
            hud: [
              { label: 'TF-IDF 핵심', value: '문서 내 ↑ · 전체 문서 ↓ = 핵심어', level: 'good' },
              { label: '유사도 표준', value: '코사인 유사도 (길이 무관)', level: 'good' },
              { label: '어순 보완', value: 'N-gram (예: "not good")', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'raw', x: 22, y: 42, w: 170, h: 175, tone: 'neutral', title: '비정형 원문 텍스트', sub: '리뷰·뉴스·민원', lines: ['• 문장/문단 원시 데이터', '• 특수문자·공백 혼재', '• 컴퓨터 직접 연산 불가'] },
                { id: 'pre', x: 220, y: 42, w: 178, h: 175, tone: 'blue', title: '전처리 · 형태소 분석', sub: '토큰 · 불용어 · 원형', badge: '정규화', badgeTone: 'blue', lines: ['• 토큰화(어절/형태소)', '• 불용어(Stopwords) 제거', '• Stemming vs Lemma', '• N-gram 어순 보강'] },
                { id: 'vec', x: 426, y: 42, w: 178, h: 175, tone: 'violet', pulse: true, title: 'DTM & TF-IDF 벡터화', sub: 'TF × log(N / (1+DF))', badge: '희소 행렬', badgeTone: 'violet', lines: ['• 흔한 단어 IDF ≈ 0 감점', '• 핵심 키워드 고가중치', '• TfidfVectorizer()'] },
                { id: 'sim', x: 632, y: 42, w: 162, h: 175, tone: 'green', title: '코사인 유사도 · 분류', sub: 'cos θ = A·B / ‖A‖‖B‖', badge: '문서 길이 무관', badgeTone: 'green', lines: ['• 0(직교) ~ 1(동일방향)', '• 문서 검색 · 클러스터링', '• 감성 분류 ML 입력'] },
                { id: 'w2v', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '희소 표현(BoW/TF-IDF)의 한계 → 밀집 임베딩(Word2Vec · FastText · BERT)으로 진화', sub: 'TF-IDF는 "자동차"와 "승용차"를 완전 다른 직교 축으로 취급(유의어 불가) → Word2Vec(CBOW · Skip-gram)은 주변 문맥으로 의미 유사 벡터 학습!', lines: ['• CBOW: 주변 단어로 중심 단어 예측 (빠름)  |  Skip-gram: 중심 단어로 주변 단어 예측 (희귀 단어 성능 우수)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 130 L 220 130', style: 'normal' },
                { id: 'w2', d: 'M 398 130 L 426 130', style: 'normal' },
                { id: 'w3', d: 'M 604 130 L 632 130', style: 'ok' },
                { id: 'w4', d: 'M 515 217 L 480 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '토픽모델링(LDA) & 감성 분석 실전',
            badge: '토픽모델링',
            badgeTone: 'blue',
            title: 'LDA는 "문서는 여러 토픽의 혼합물이고, 각 토픽은 여러 단어의 확률 분포"라고 역추정하는 생성 모형입니다',
            body: '<p>수만 건의 고객 민원이나 뉴스 기사에서 사람이 일일이 읽지 않고 숨은 주제를 뽑아내는 대표 기법이 <span class="term">LDA(Latent Dirichlet Allocation · 잠재 디리클레 할당)</span>입니다(주의: 판별분석 LDA와 약자는 같지만 완전히 다른 비지도 텍스트 기법!). LDA는 디리클레 사전분포(하이퍼파라미터 <code>α</code>: 문서당 토픽 집중도, <code>β</code>: 토픽당 단어 집중도) 아래 <b>① 문서별 토픽 비율(<code>θ</code>)</b>과 <b>② 토픽별 핵심 단어 분포(<code>φ</code>)</b>를 동시 추정합니다.</p><p>적정 토픽 개수 <code>K</code>는 <b>혼잡도(Perplexity, 낮을수록 예측력↑)</b>와 사람이 해석하기에 얼마나 일관된 단어들이 모였는지 재는 <b>응집도(Coherence Score, 높을수록 의미 명확↑)</b>를 함께 보고 결정합니다. 또한 <b>감성 분석</b>은 감성 사전(Lexicon) 매칭 방식과 라벨링 데이터 기반 지도학습(로지스틱/나이브베이즈/사전학습 모델)으로 나뉩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험장 약어 함정: 판별분석 LDA vs 토픽모델링 LDA',
              text: 'Linear Discriminant Analysis(선형판별분석: 지도학습 분류/차원축소)와 Latent Dirichlet Allocation(잠재 디리클레 할당: 비지도 텍스트 토픽모델링)은 약자만 같고 완전히 다른 모델입니다. 문맥(수치 분류 vs 문서/단어 토픽)으로 즉시 구분하세요!'
            },
            glossary: [
              {
                term: 'LDA 토픽모델링(Latent Dirichlet Allocation)',
                easy: '수많은 문서 집합에서 "이 문서는 경제 70% + IT 30%로 이루어졌고, 경제 토픽은 금리·물가·환율 단어 확률이 높다"는 식으로 숨겨진 주제를 자동 발견하는 확률 모형입니다.',
                analogy: '수천 장의 신문 기사를 섞어 놓았을 때, 함께 자주 쓰이는 단어 무리들을 추적해 정치·경제·스포츠·문화 섹션으로 자동 분류하고 기사별 비율을 매기는 편집장입니다.',
                examTip: 'LSA(SVD 기반 선형대수)는 음수 가중치가 나와 해석이 어렵지만, LDA는 확률 분포(합=1, 0 이상)로 표현되어 해석력이 훨씬 뛰어납니다.'
              },
              {
                term: '혼잡도(Perplexity) vs 응집도(Coherence)',
                easy: '혼잡도는 모델이 문서를 얼마나 헷갈리지 않고 예측하는지(낮을수록 우수), 응집도는 한 토픽에 뽑힌 상위 단어들이 의미적으로 얼마나 잘 어울리는지(높을수록 우수) 재는 지표입니다.',
                analogy: '혼잡도가 시험 점수라면, 응집도는 사람이 토픽 단어 10개를 읽었을 때 "아, 이건 완벽한 부동산 주제네!"라고 고개를 끄덕이는 직관성 점수입니다.',
                examTip: '실무에서는 Perplexity만 낮추면 토픽이 과도하게 쪼개지므로 Coherence Score(c_v)를 우선 참고해 최적 토픽 수 K를 정합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'LDA 토픽모델링(디리클레 α·β · 문서-토픽 θ · 토픽-단어 φ)과 LSA 차이 정리' },
              { type: 'add', text: '토픽 수 평가(Perplexity↓ · Coherence↑) 및 감성분석(사전 기반 vs 지도학습) 비교' }
            ],
            paper: '<b>핵심 원전:</b> David M. Blei, Andrew Y. Ng & Michael I. Jordan (2003), <i>Latent Dirichlet Allocation</i> (JMLR)',
            hud: [
              { label: 'LDA 입력', value: '단어 빈도 행렬 (Count DTM)', level: 'warn' },
              { label: '최적 토픽 K', value: 'Perplexity ↓ · Coherence ↑', level: 'good' },
              { label: '감성분석', value: '사전(비지도) vs 분류(지도)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'doc', x: 24, y: 42, w: 185, h: 175, tone: 'blue', title: '문서 집합 (DTM)', sub: 'CountVectorizer 입력', badge: '단어 빈도', badgeTone: 'blue', lines: ['• M개 문서 × V개 단어', '• LDA는 TF-IDF보다', '  원시 빈도(Count) 정석'] },
                { id: 'lda', x: 242, y: 42, w: 235, h: 175, tone: 'violet', pulse: true, title: 'LDA 생성 확률 모형', sub: 'Dirichlet(α) · Dirichlet(β)', badge: '잠재 토픽 K개', badgeTone: 'violet', lines: ['• 문서→토픽 분포 θ (α 통제)', '• 토픽→단어 분포 φ (β 통제)', '• 변분추론 / 깁스 샘플링 추정'] },
                { id: 'out', x: 510, y: 42, w: 282, h: 175, tone: 'green', title: '토픽 해석 & 감성 결합', sub: '상위 키워드 + 문서별 비중', badge: '비즈니스 인사이트', badgeTone: 'green', lines: ['• 토픽 1: 배송·지연·포장 (42%)', '• 토픽 2: 품질·불량·환불 (35%)', '• 토픽별 긍정/부정 감성 교차분석'] },
                { id: 'eval', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: 'LSA(잠재의미분석 · SVD) vs LDA(잠재 디리클레 할당) 비교 + Python 코드', sub: 'LSA: DTM/TF-IDF에 특이값분해(TruncatedSVD) 적용 (빠르나 확률 해석 불가)  |  LDA: 베이즈 확률 생성 모형 (해석력 최상)', lines: ['• Python: from sklearn.decomposition import LatentDirichletAllocation; lda = LatentDirichletAllocation(n_components=5).fit(dtm)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 130 L 242 130', style: 'normal' },
                { id: 'w2', d: 'M 477 130 L 510 130', style: 'ok' },
                { id: 'w3', d: 'M 360 217 L 360 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'adp-m7',
    code: 'Stage 7',
    title: '[실기 심화 1] 고급 EDA · 전처리 · 누수차단 · 리포트',
    color: '#059669',
    lessons: [
      {
        id: 'adp-7-1-imputation-leakage',
        unit: '7-1',
        title: '복합 결측치 대치(KNN · Iterative Imputer)와 데이터 누수(Leakage) 원천 차단',
        subtitle: '평균 대치만 쓰면 감점되는 ADP 실기: 결측 메커니즘(MCAR/MAR/MNAR) 진단과 Train-Only Fit 절대 철칙',
        tags: [
          { text: '실기 심화', tone: 'mint' },
          { text: '데이터 누수', tone: 'sand' }
        ],
        goals: [
          '결측 메커니즘 3유형(MCAR 완전무작위 · MAR 조건부무작위 · MNAR 비무작위) 구분과 결측 지시변수(Missing Indicator) 활용',
          '단순 대치(중앙값/최빈값) vs 다변량 고급 대치(KNNImputer · IterativeImputer MICE)의 분포 보존 효과 비교',
          '데이터 누수(Data Leakage) 3대 함정(분할 전 스케일링/대치 · 분할 전 SMOTE · 타깃 정보 유출)을 원천 차단하는 코드 설계'
        ],
        legend: [
          { kind: 'bad', label: '데이터 누수 금지 경로' },
          { kind: 'data', label: 'Train-Only 학습(fit)' },
          { kind: 'ok', label: 'Test 안전 변환(transform)' }
        ],
        steps: [
          {
            short: '결측 메커니즘 & KNN · Iterative(MICE) 대치',
            badge: '고급 결측 처리',
            badgeTone: 'green',
            title: '평균 대치는 분산을 인위적으로 찌그러뜨립니다 — 상관 변수가 있다면 KNN 또는 MICE(Iterative)가 정석입니다',
            body: '<p>ADP 실기 데이터에는 결측치가 복합적으로 섞여 출제됩니다. 먼저 결측의 성격 — ① <b>MCAR</b>(완전 무작위 결측: 단순 제거/대치 안전), ② <b>MAR</b>(다른 관측 변수에 의존해 결측: 예 연령대가 높을수록 소득 미기재 → <b>다변량 대치 필수</b>), ③ <b>MNAR</b>(자기 값 자체 때문에 결측: 예 초고소득자만 소득 숨김 → <b>결측 여부 이진 플래그 <code>add_indicator=True</code> 추가 필수</b>) — 을 EDA로 진단합니다.</p><p>단순 평균/중앙값 대치는 이상치·분산 왜곡을 일으키므로, ADP 실기에서는 변수 간 상관관계를 활용하는 <b><code>KNNImputer(n_neighbors=5)</code></b>(사전 스케일링 필수!)나 다중 회귀 연쇄 대치인 <b><code>IterativeImputer</code>(MICE 원리)</b>를 적용하고, <b>대치 전후 분포(KDE/히스토그램) 비교 그래프</b>를 붙여 근거를 입증하면 높은 점수를 얻습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'IterativeImputer(MICE) 실기 임포트 주의사항!',
              text: 'scikit-learn에서 IterativeImputer는 실험적 API이므로 반드시 "from sklearn.experimental import enable_iterative_imputer" 줄을 먼저 선언한 뒤 "from sklearn.impute import IterativeImputer"를 임포트해야 에러가 나지 않습니다!'
            },
            glossary: [
              {
                term: 'KNNImputer vs IterativeImputer(MICE)',
                easy: 'KNNImputer는 결측치가 있는 행과 가장 비슷한 k개 이웃의 값을 평균 내어 채우고, IterativeImputer는 결측 변수를 Y로, 나머지 변수를 X로 회귀 예측하며 라운드별로 반복 정교화해 채웁니다.',
                analogy: '빈칸 채우기에서 KNN은 "성적이 가장 비슷한 친구 5명 평균"을 적고, MICE는 "국어·영어·과학 점수로 수학 점수를 예측하는 공식"을 반복 돌려 채우는 방식입니다.',
                examTip: 'KNNImputer는 유클리드 거리를 쓰므로 반드시 StandardScaler 이후에 적용해야 큰 단위 변수가 이웃을 독점하지 않습니다.'
              },
              {
                term: '결측 지시변수(Missing Indicator)',
                easy: '특정 컬럼 값이 원래 결측이었는지(1) 아니었는지(0)를 별도 이진 피처로 남겨두는 기법입니다.',
                analogy: '"소득 미기재" 자체가 고소득 또는 무직이라는 강력한 힌트일 때, 빈칸을 채우더라도 "원래 비어 있었음" 꼬리표를 남겨 모델이 패턴을 학습하게 돕습니다.',
                examTip: 'SimpleImputer / KNNImputer / IterativeImputer 모두 <code>add_indicator=True</code> 옵션 한 줄로 자동 생성됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '결측 3유형(MCAR · MAR · MNAR)별 최적 대치 전략 및 Missing Indicator 활용' },
              { type: 'add', text: 'KNNImputer(스케일링 선행) · IterativeImputer(enable_iterative_imputer 선행) 실기 패턴' }
            ],
            paper: '<b>핵심 문헌:</b> Stef van Buuren (2018), <i>Flexible Imputation of Missing Data (2nd ed.)</i>; Little & Rubin (2019)',
            hud: [
              { label: '단순 대치 한계', value: '분산 축소 · 상관관계 왜곡', level: 'warn' },
              { label: '다변량 대치', value: 'KNNImputer · IterativeImputer', level: 'good' },
              { label: '리포트 가산점', value: '대치 전/후 KDE 분포 비교', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'diag', x: 24, y: 40, w: 225, h: 180, tone: 'blue', title: '1. 결측 패턴 EDA', sub: '비율 · 분포 · 상관 확인', badge: 'df.isna().mean()', badgeTone: 'blue', lines: ['• 결측률 50%+ → 삭제 검토', '• 타 변수와 결측 상관 → MAR', '• 결측 자체가 신호 → MNAR', '  (add_indicator=True)'] },
                { id: 'sim', x: 288, y: 40, w: 220, h: 180, tone: 'amber', title: '2A. 단순 대치', sub: 'SimpleImputer', badge: '결측률 < 5% 시', badgeTone: 'amber', lines: ['• 수치형: 중앙값(이상치 강건)', '• 범주형: 최빈값 또는 "Missing"', '• 한계: 분포 뾰족해짐(분산↓)'] },
                { id: 'adv', x: 545, y: 40, w: 248, h: 180, tone: 'green', pulse: true, title: '2B. 고급 다변량 대치', sub: 'KNN · Iterative(MICE)', badge: 'ADP 고득점 표준', badgeTone: 'green', lines: ['• KNNImputer: 유사 k이웃 평균', '  (반드시 스케일링 선행!)', '• IterativeImputer: 회귀 반복', '• 시계열: ffill / time 보간'] },
                { id: 'ver', x: 55, y: 268, w: 710, h: 118, tone: 'violet', title: '3. 대치 품질 검증 리포트 (채점자가 가장 좋아하는 그래프)', sub: '대치 전(원본) vs 대치 후(KNN/MICE) 히스토그램·KDE 밀도 곡선을 겹쳐 그려 "원래 데이터 분포가 훼손되지 않았음"을 시각 증명!', lines: ['• 주의: 시계열 결측에 전체 평균이나 bfill(미래값 당겨오기)을 쓰면 미래 정보 누수 발생 → 반드시 ffill 또는 선형/시간 보간!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 249 130 L 288 130', style: 'normal' },
                { id: 'w2', d: 'M 508 130 L 545 130', style: 'ok', label: '고도화', labelX: 526, labelY: 114 },
                { id: 'w3', d: 'M 669 220 L 610 268', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '데이터 누수(Data Leakage) 3대 함정 원천 차단',
            badge: '감점 1순위 방지',
            badgeTone: 'red',
            title: 'Train/Test 분할 전에 스케일링·결측대치·SMOTE를 먼저 돌리면 시험장 모의 성적이 가짜로 뻥튀기됩니다',
            body: '<p>ADP 실기 채점 기준에서 가장 치명적인 논리 감점 요인이 <span class="term">데이터 누수(Data Leakage)</span>입니다. 데이터 누수란 모델 학습(Train) 단계에서 <b>미래 데이터나 평가 데이터(Test/Validation)의 통계량(평균·표준편차·결측대치값·이웃 샘플)이 슬쩍 흘러들어가는 치명적 오류</b>입니다.</p><p><b>3대 절대 금기</b>: ① <code>df</code> 전체에 <code>StandardScaler().fit_transform(df)</code> 후 <code>train_test_split</code> 금지! ② <code>df</code> 전체에 <code>SMOTE().fit_resample(X, y)</code> 후 분할 금지(합성 복제 샘플이 Train과 Test 양쪽에 나뉘어 들어가 테스트 F1=0.99 가짜 점수 발생)! ③ 교차검증(CV) 바깥에서 전처리·오버샘플링 금지 → 반드시 <b>분할 후(또는 CV Fold 내부 Pipeline 안에서) <code>Train</code>에만 <code>fit_transform</code>, <code>Test</code>에는 <code>transform</code>만</b> 호출해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SMOTE 누수 차단 필수 라이브러리: imblearn.pipeline.Pipeline',
              text: '일반 sklearn Pipeline은 SMOTE(fit_resample)를 지원하지 않습니다. 교차검증 폴드 안에서만 오버샘플링을 안전하게 돌리려면 반드시 "from imblearn.pipeline import Pipeline as ImbPipeline"을 사용하세요!'
            },
            glossary: [
              {
                term: '데이터 누수(Data Leakage)',
                easy: '시험을 치기 전에 시험지(Test 데이터)의 힌트가 공부 과정(Train 전처리·모델 학습)에 미리 스며들어 실전에서는 망하는데 모의 점수만 과장되는 오류입니다.',
                analogy: '수능 기출문제집에 올해 실제 수능 시험지 평균점수와 힌트를 몰래 섞어 공부한 뒤 모의평가 100점을 받았다고 착각하는 상황입니다.',
                examTip: 'ADP 실기에서 "데이터 누수 방지를 위해 Train/Test 분할 후 Train 통계량으로만 스케일링·결측 대치를 fit하고 Test에는 transform만 적용했다"는 문장을 꼭 적으세요!'
              },
              {
                term: 'fit_transform() vs transform() 절대 규칙',
                easy: 'fit_transform()은 평균·중앙값·인코딩 사전을 "새로 배우면서 변환"하고, transform()은 Train에서 이미 배운 기준표 그대로 "변환만" 수행합니다.',
                analogy: 'Train 데이터로 줄자 눈금(평균/표준편차)을 만든 뒤(fit), Test 데이터는 그 똑같은 줄자로 재기만(transform) 해야 공정한 평가가 됩니다.',
                examTip: 'Test 데이터에 절대 <code>fit_transform()</code>을 호출하지 마세요! 범주형에 새로운 값이 나올 수 있으므로 <code>OneHotEncoder(handle_unknown="ignore")</code>를 함께 켜두면 에러도 방지됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '데이터 누수 3대 금기(분할 전 스케일링/대치 · 분할 전 SMOTE · CV 외부 전처리) 명시' },
              { type: 'add', text: 'Train-Only fit_transform → Test transform 및 ImbPipeline 구조 확립' }
            ],
            paper: '<b>핵심 문헌:</b> Shachar Kaufman et al. (2012), <i>Leakage in Data Mining: Formulation, Detection, and Avoidance</i> (ACM TKDD)',
            hud: [
              { label: '절대 순서', value: 'Split 먼저 → Train만 fit!', level: 'bad' },
              { label: 'SMOTE 위치', value: 'CV 폴드 내부 Train만 적용', level: 'warn' },
              { label: '안전 장치', value: 'sklearn / imblearn Pipeline', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 38, w: 355, h: 155, tone: 'red', title: '잘못된 순서 (데이터 누수 발생!)', sub: '전체 Scale/Impute/SMOTE → 그다음 Split', badge: '대량 감점!', badgeTone: 'red', lines: ['• Test 평균·분산이 Train 전처리에 유입', '• SMOTE 합성쌍이 Train/Test에 동시 분포', '• 검증 점수 0.99(가짜) → 실전 성능 폭락'] },
                { id: 'good', x: 420, y: 38, w: 372, h: 155, tone: 'green', pulse: true, title: '올바른 순서 (누수 0% 안전 구조)', sub: '1. Split 먼저 → 2. Train만 fit → 3. Test transform', badge: 'ADP 만점 표준', badgeTone: 'green', lines: ['• 1) train_test_split(stratify=y) 최우선 실행', '• 2) Train(또는 CV Train 폴드)만 fit_transform()', '• 3) Test/Val은 오직 transform() (SMOTE X!)'] },
                { id: 'cv', x: 55, y: 244, w: 710, h: 142, tone: 'blue', title: '교차검증(K-Fold) 내부 누수까지 막는 궁극의 해법: imblearn Pipeline', sub: 'ImbPipeline([("prep", ColumnTransformer), ("smote", SMOTE()), ("clf", LGBMClassifier())])', badge: 'Fold별 독립 fit', badgeTone: 'blue', lines: ['• cross_val_score(pipe, X_train, y_train, cv=StratifiedKFold(5)) 호출 시:', '  각 Fold의 4/5 훈련셋에서만 Imputer·Scaler·SMOTE를 fit하고, 남은 1/5 검증셋은 원본 불균형 그대로 평가!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 379 115 L 420 115', style: 'ok', label: '교정', labelX: 400, labelY: 100 },
                { id: 'w2', d: 'M 606 193 L 550 244', style: 'ok' }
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
        id: 'adp-7-2-fe-imbalance',
        unit: '7-2',
        title: '파생변수 엔지니어링 & 클래스 불균형(SMOTE · ADASYN · class_weight) 비교 실험',
        subtitle: '도메인 비율·왜도 교정 피처 생성과 소수 클래스(1~5%) 분류 성능을 끌어올리는 4대 불균형 처방',
        tags: [
          { text: '피처 엔지니어링', tone: 'blue' },
          { text: '불균형 SMOTE', tone: 'mint' }
        ],
        goals: [
          '왜도(Skewness)가 큰 수치 변수 변환(log1p · Yeo-Johnson)과 도메인 비율/상호작용/주기(sin·cos) 파생변수 설계',
          '불균형 데이터 4대 대응법(Random Undersampling · SMOTE · Borderline-SMOTE/ADASYN · 알고리즘 class_weight) 비교',
          '불균형 분류에서 Accuracy 대신 PR-AUC · F1-Score · Macro-F1 · Recall을 평가 지표로 선택하고 논리 서술'
        ],
        legend: [
          { kind: 'data', label: '원본 불균형 입력' },
          { kind: 'signal', label: '파생·리샘플링 실험' },
          { kind: 'ok', label: 'F1 · PR-AUC 극대화' }
        ],
        steps: [
          {
            short: '고급 파생변수(왜도·비율·주기) 엔지니어링',
            badge: '피처 엔지니어링',
            badgeTone: 'blue',
            title: '모델 튜닝으로 1% 올리기보다, 도메인 비율 변수와 분포 변환 1개가 성능을 5~10% 끌어올립니다',
            body: '<p>ADP 실기 머신러닝 파트에는 "의미 있는 파생변수를 생성하고 근거를 설명하시오"라는 소문항이 거의 매 회차 출제됩니다. 실전 만능 파생변수 4대 공식: ① <b>왜도 교정 변환</b>: 오른쪽 꼬리가 긴 금액/조회수(<code>skew > 1</code>)에 <code>np.log1p(x)</code>(0 포함 가능) 또는 음수까지 허용하는 <b>Yeo-Johnson</b>(<code>PowerTransformer</code>) 적용(선형·신경망·KNN에 특효).</p><p>② <b>비율·차이 파생변수</b>: 단순 합계보다 <code>객단가 = 총구매액 / 구매횟수</code>, <code>연체비율 = 연체금액 / 한도</code>처럼 도메인 밀도 비율 생성. ③ <b>구간화(Binning)</b>: 비선형 연령·소득을 <code>pd.qcut</code>(동일 빈도) 또는 도메인 구간으로 범주화. ④ <b>주기성 인코딩</b>: 월(1~12)·시간(0~23)은 12월과 1월이 이웃하므로 <code>sin(2π·m/12)</code>, <code>cos(2π·m/12)</code> 쌍으로 변환해 원형 연속성을 보존합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'Box-Cox vs Yeo-Johnson 변환 1초 구분',
              text: 'Box-Cox는 오직 양수(x > 0) 데이터에만 적용 가능하지만, Yeo-Johnson(sklearn PowerTransformer 기본값)은 0과 음수가 섞인 변수에도 에러 없이 정규분포에 가깝게 변환해 줍니다!'
            },
            glossary: [
              {
                term: '왜도(Skewness) & log1p 변환',
                easy: '분포가 한쪽으로 치우친 정도(양의 왜도 = 오른쪽 긴 꼬리)이며, log(1 + x)를 취해 극단값을 눌러주고 종 모양에 가깝게 펴주는 변환입니다.',
                analogy: '1억 원 연봉자와 3천만 원 직장인을 한 그래프에 그리면 다 왼쪽에 뭉개지는데, 로그 눈금으로 바꾸면 모든 계층의 차이가 고르게 펼쳐집니다.',
                examTip: '일반 <code>np.log(x)</code>는 0이 하나라도 있으면 -inf 에러가 나므로, 음이 아닌 실수에는 항상 <code>np.log1p(x)</code>를 쓰고 역변환은 <code>np.expm1(y)</code>를 씁니다.'
              },
              {
                term: '주기성 사인/코사인 인코딩(Cyclical Encoding)',
                easy: '23시와 0시, 12월과 1월이 숫자상으로는 멀지만 실제로는 바로 옆 시간임을 모델에 알려주기 위해 시계 원 둘레 좌표(sin, cos) 2개로 변환하는 기법입니다.',
                analogy: '자를 둥글게 말아 12와 1이 딱 맞닿은 시계판 좌표로 바꿔주는 작업입니다.',
                examTip: 'sin과 cos 둘 중 하나만 쓰면 서로 다른 두 시각이 같은 값을 가질 수 있으므로 반드시 sin·cos 쌍을 함께 넣어야 고유하게 구분됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '4대 파생변수 전략: 왜도 변환(log1p/Yeo-Johnson) · 비율/밀도 · 구간화 · 주기성(sin/cos)' },
              { type: 'add', text: 'Box-Cox(양수 전용) vs Yeo-Johnson(0·음수 허용) 실기 선택 기준 정리' }
            ],
            paper: '<b>핵심 교과서:</b> Alice Zheng & Amanda Casari (2018), <i>Feature Engineering for Machine Learning</i> (O\'Reilly)',
            hud: [
              { label: '왜도 > 1', value: 'log1p / Yeo-Johnson 변환', level: 'good' },
              { label: '비율 피처', value: '도메인 밀도(금액/횟수) 생성', level: 'good' },
              { label: '시간 피처', value: 'sin + cos 쌍 (원형 연속성)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'f1', x: 22, y: 40, w: 180, h: 180, tone: 'blue', title: '1. 분포·왜도 교정', sub: '|skew| > 1.0 대상', badge: '선형/KNN 필수', badgeTone: 'blue', lines: ['• 0 포함 양수: np.log1p()', '• 음수 포함: Yeo-Johnson', '• 이상치 강건: RobustScaler'] },
                { id: 'f2', x: 218, y: 40, w: 182, h: 180, tone: 'green', pulse: true, title: '2. 도메인 비율·차이', sub: '핵심 신호 응축', badge: '최고 성능 기여', badgeTone: 'green', lines: ['• 객단가 = 매출 / 건수', '• 한도소진율 = 사용 / 한도', '• 증감률 = (최근 - 과거)/과거'] },
                { id: 'f3', x: 416, y: 40, w: 180, h: 180, tone: 'violet', title: '3. 집계 · 주기 인코딩', sub: 'GroupBy · sin/cos', badge: '시계열·범주', badgeTone: 'violet', lines: ['• 그룹 평균 대비 편차', '• 월·요일·시 → sin/cos 쌍', '• 빈도 인코딩 (고카디널리티)'] },
                { id: 'f4', x: 612, y: 40, w: 180, h: 180, tone: 'amber', title: '4. 전/후 효과 검증', sub: '리포트 필수 항목', badge: '근거 입증', badgeTone: 'amber', lines: ['• 타깃 상관/분포 차이 확인', '• CV 점수 개선 전후 비교', '• 효과 없으면 과감히 제거'] },
                { id: 'note', x: 55, y: 268, w: 710, h: 116, tone: 'sand', title: 'Target Encoding(타깃 평균 인코딩) 주의사항: 반드시 Out-of-Fold(sklearn TargetEncoder)로 누수 차단!', sub: '고카디널리티 범주(예: 우편번호 100개)를 원핫 인코딩하면 차원이 폭발하므로 Frequency Encoding 또는 CV 기반 TargetEncoder가 효과적', lines: ['• ADP 리포트 팁: 파생변수 2~3개만 깔끔하게 만들고 "도메인 가설 → 생성 수식 → 타깃과의 관계 그래프" 3박자를 보여주세요.'] }
              ],
              wires: [
                { id: 'w1', d: 'M 202 130 L 218 130', style: 'normal' },
                { id: 'w2', d: 'M 400 130 L 416 130', style: 'ok' },
                { id: 'w3', d: 'M 596 130 L 612 130', style: 'ok' },
                { id: 'w4', d: 'M 702 220 L 640 268', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '클래스 불균형 비교 실험(SMOTE · ADASYN · 가중치)',
            badge: '불균형 단골',
            badgeTone: 'violet',
            title: '무조건 SMOTE가 정답은 아닙니다 — 원본 vs SMOTE vs class_weight 3종을 비교해 최적안을 채택하세요',
            body: '<p>사기 탐지·불량 예측·질병 진단처럼 양성 클래스가 1~10%에 불과한 불균형 데이터는 ADP 실기 단골 주제입니다. 모델이 전부 음성(0)만 찍어도 정확도 95%가 나오므로, 평가지표는 반드시 <b>F1-Score · PR-AUC(Average Precision) · 재현율(Recall) · Balanced Accuracy</b>로 전환해야 합니다.</p><p>처방 4대 기법: ① <b>Random Undersampling</b>(다수 클래스 축소: 빠르지만 정보 손실 큼), ② <span class="term">SMOTE</span>(소수 클래스 k-이웃 선분 위에 합성 샘플 생성: 정보 손실 없으나 경계 잡음 증폭 가능), ③ <b>Borderline-SMOTE / ADASYN</b>(분류 경계 근처의 어려운 소수 샘플에 집중 합성), ④ <b>비용 민감 학습(<code>class_weight="balanced"</code> / <code>scale_pos_weight</code>)</b>(데이터를 인위적으로 안 늘리고 소수 클래스 오분류 손실에 더 큰 벌점 부여 — 실무에서 종종 SMOTE보다 안정적!).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'ADP 실기 불균형 문제 만점 답안 공식',
              text: '① 불균형 비율 확인(value_counts(normalize=True)) → ② "정확도 함정 때문에 F1/PR-AUC를 주 지표로 선정" 명시 → ③ [원본 vs SMOTE vs class_weight] 3가지 전략을 CV로 동일 모델에서 비교 표로 제시 → ④ 검증 F1이 가장 높은 전략 최종 채택!'
            },
            glossary: [
              {
                term: 'SMOTE vs ADASYN',
                easy: 'SMOTE는 모든 소수 클래스 표본에서 균등하게 이웃 사이 합성 데이터를 만들고, ADASYN은 주변에 다수 클래스가 많아 분류하기 "어려운" 소수 표본일수록 더 많은 합성 데이터를 집중 생성합니다.',
                analogy: 'SMOTE가 모든 약한 단원을 고르게 복습하는 것이라면, ADASYN은 자꾸 틀리는 경계 문제(오답 구간)에 더 많은 연습문제를 배정하는 방식입니다.',
                examTip: 'SMOTE 계열은 범주형 변수가 섞여 있으면 원핫 인코딩 후 쓰거나 <code>SMOTENC</code>(수치+범주 혼합 전용)를 사용하며, 반드시 <b>Train 셋에만</b> 적용해야 합니다!'
              },
              {
                term: 'PR-AUC(Precision-Recall AUC) vs ROC-AUC',
                easy: 'ROC-AUC는 다수 음성(TN)이 압도적으로 많을 때 거짓양성률(FPR)이 작게 보여 성능이 실제보다 낙관적으로 보이지만, PR-AUC는 TN을 쓰지 않고 정밀도·재현율만 보아 극심한 불균형에서 훨씬 정직합니다.',
                analogy: '100명 중 1명인 범인을 찾을 때 정상인 99명 맞힌 점수(TN)를 빼고 오직 "범인 검거 정밀도와 놓치지 않은 비율"만 엄격히 채점하는 지표입니다.',
                examTip: 'scikit-learn: <code>average_precision_score(y_test, y_proba)</code>로 PR-AUC를 계산해 ROC-AUC와 함께 보고하면 분석 깊이가 돋보입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '불균형 4대 전략(Undersampling · SMOTE · ADASYN · class_weight) 장단점 및 비교 실험 루틴' },
              { type: 'add', text: '극심한 불균형 평가지표 PR-AUC(average_precision_score) · F1 선정 근거 정립' }
            ],
            paper: '<b>핵심 원전:</b> Chawla et al. (2002), <i>SMOTE</i> (JAIR); He et al. (2008), <i>ADASYN</i> (IJCNN); Saito & Rehmsmeier (2015), <i>The Precision-Recall Plot Is More Informative than the ROC Plot</i> (PLOS ONE)',
            hud: [
              { label: '적용 범위', value: '오직 Train 폴드만 (Test 원본!)', level: 'bad' },
              { label: '비교 필수', value: '원본 vs SMOTE vs class_weight', level: 'good' },
              { label: '핵심 지표', value: 'F1 · PR-AUC · Recall', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'u', x: 22, y: 42, w: 175, h: 175, tone: 'amber', title: 'Undersampling', sub: '다수 클래스 축소', badge: '정보 손실 주의', badgeTone: 'amber', lines: ['• 학습 속도 매우 빠름', '• 유용한 다수 샘플 삭제', '• 초거대 데이터 시 유용'] },
                { id: 'sm', x: 220, y: 42, w: 178, h: 175, tone: 'blue', title: 'SMOTE / SMOTENC', sub: 'k-이웃 선분 보간 합성', badge: '가장 보편적', badgeTone: 'blue', lines: ['• 단순 복제 과적합 완화', '• 범주 혼합 시 SMOTENC', '• 주의: 노이즈 증폭 가능'] },
                { id: 'ad', x: 420, y: 42, w: 178, h: 175, tone: 'violet', title: 'ADASYN / Borderline', sub: '경계 영역 집중 합성', badge: '어려운 샘플 집중', badgeTone: 'violet', lines: ['• 다수 클래스 인접 소수에', '  가중 합성 샘플 생성', '• 결정 경계 정밀 학습'] },
                { id: 'cw', x: 620, y: 42, w: 172, h: 175, tone: 'green', pulse: true, title: 'class_weight="balanced"', sub: '손실함수 가중치 조정', badge: '누수·왜곡 0%', badgeTone: 'green', lines: ['• 합성 노이즈 생성 없음', '• 분포 원본 유지', '• XGB: scale_pos_weight'] },
                { id: 'exp', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: 'ADP 실기 모범 실험 설계: 동일 CV 분할에서 3~4전략의 F1 · PR-AUC · Recall 비교표 출력', sub: '주의: 리샘플링은 확률 보정(Calibration)을 왜곡하므로, 예측 확률 자체(부도율 등)가 중요하면 SMOTE 대신 class_weight 또는 임계치 조정이 정답!', lines: ['• 최종 검증(Test)셋은 실제 운영 환경의 불균형 비율을 그대로 반영해야 하므로 절대 리샘플링하지 않는다!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 110 217 L 200 266', style: 'warn' },
                { id: 'w2', d: 'M 309 217 L 340 266', style: 'normal' },
                { id: 'w3', d: 'M 509 217 L 480 266', style: 'normal' },
                { id: 'w4', d: 'M 706 217 L 620 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-7-3-pipeline-architecture',
        unit: '7-3',
        title: 'ColumnTransformer + Pipeline으로 실기 전처리 · 모델 코드 완벽 구조화',
        subtitle: '수치형과 범주형을 깔끔히 분기 처리하고 교차검증·그리드서치·누수 차단을 단 15줄로 통합하는 프로덕션 템플릿',
        tags: [
          { text: 'Pipeline', tone: 'mint' },
          { text: '실기 템플릿', tone: 'blue' }
        ],
        goals: [
          '수치형(결측→스케일링)과 범주형(결측→원핫/순서 인코딩)을 동시 분기하는 ColumnTransformer 설계 마스터',
          '전처리(preprocessor) + 리샘플링(SMOTE) + 추정기(model)를 하나로 묶는 Pipeline/ImbPipeline 구조 이해',
          'Pipeline 내부 하이퍼파라미터를 GridSearchCV에서 "단계명__파라미터명" 문법으로 안전하게 튜닝하는 법 체득'
        ],
        legend: [
          { kind: 'data', label: '수치·범주 병렬 분기' },
          { kind: 'signal', label: '단일 Pipeline 결합' },
          { kind: 'ok', label: 'CV·튜닝 무결점 실행' }
        ],
        steps: [
          {
            short: 'ColumnTransformer 수치·범주 병렬 파이프라인',
            badge: '실기 만능 템플릿',
            badgeTone: 'green',
            title: '수작업으로 컬럼을 쪼개고 다시 concat하다 실수하지 말고, ColumnTransformer 하나로 자동 결합하세요',
            body: '<p>4시간 ADP 실기에서 수치형 결측 대치·표준화, 범주형 결측 대치·원핫 인코딩을 각각 따로 변수에 담아 수동 <code>pd.concat</code>하면 Test셋에서 컬럼 개수가 어긋나거나 데이터 누수가 터지기 일쑤입니다.</p><p>해결책은 <span class="term"><code>ColumnTransformer</code></span>입니다. <b>수치형 파이프라인</b>(<code>SimpleImputer/KNNImputer → StandardScaler/RobustScaler</code>)과 <b>범주형 파이프라인</b>(<code>SimpleImputer(strategy="most_frequent") → OneHotEncoder(handle_unknown="ignore", drop="first")</code>)을 각각 정의해 <code>ColumnTransformer</code>에 끼워 넣으면, 어떤 데이터프레임이 들어와도 자동으로 타입별 전처리를 끝내고 하나의 행렬로 합쳐줍니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '전처리 후 피처 이름(Feature Names) 뽑아내기 1줄 팁',
              text: 'ColumnTransformer를 통과하면 넘파이 배열로 바뀌어 컬럼명이 사라지지만, scikit-learn 1.0+에서는 "pipe.named_steps[\'prep\'].get_feature_names_out()" 한 줄로 원핫 인코딩된 모든 피처 이름을 즉시 복원해 Feature Importance나 SHAP에 그대로 쓸 수 있습니다!'
            },
            glossary: [
              {
                term: 'ColumnTransformer',
                easy: '데이터프레임의 수치형 열에는 스케일링을, 범주형 열에는 원핫 인코딩을 동시에 각기 다르게 적용해 하나로 합쳐주는 scikit-learn 전처리 분배기입니다.',
                analogy: '세탁물 컨베이어 벨트에서 흰옷(수치형)은 표백 코스로, 색깔옷(범주형)은 울 코스로 자동 분류해 세탁한 뒤 깔끔히 개어 합쳐주는 자동화 라인입니다.',
                examTip: '<code>remainder="drop"</code>(지정 안 한 열 버림) vs <code>remainder="passthrough"</code>(지정 안 한 열 그대로 통과) 옵션을 꼭 명시해 의도치 않은 컬럼 탈락을 막으세요.'
              },
              {
                term: 'OneHotEncoder(handle_unknown="ignore")',
                easy: 'Train셋에는 없던 낯선 범주 값이 Test셋에 등장해도 에러로 멈추지 않고 해당 원핫 열을 모두 0으로 안전하게 처리해 주는 방어 옵션입니다.',
                analogy: '식당 메뉴판에 없는 주문이 들어와도 시스템이 다운되지 않고 "기타(0)"로 우아하게 처리하는 예외 방어 장치입니다.',
                examTip: '<code>pd.get_dummies()</code>는 Train과 Test의 컬럼 개수가 달라져 실기장에서 자주 에러를 유발합니다. 파이프라인에는 항상 <code>OneHotEncoder(handle_unknown="ignore")</code>가 압도적으로 안전합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '수치형(Impute→Scale) + 범주형(Impute→OneHot) 병렬 ColumnTransformer 표준 템플릿 구축' },
              { type: 'add', text: 'get_feature_names_out()으로 파이프라인 출력 컬럼명 복원 팁 정리' }
            ],
            paper: '<b>공식 문서:</b> Scikit-learn User Guide — <i>Pipelines and Composite Estimators (ColumnTransformer)</i>',
            hud: [
              { label: '에러 방지', value: 'handle_unknown="ignore"', level: 'good' },
              { label: '컬럼 복원', value: 'get_feature_names_out()', level: 'good' },
              { label: '누수 방어', value: 'CV 폴드마다 자동 독립 fit', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'in', x: 24, y: 120, w: 155, h: 150, tone: 'blue', title: 'Raw DataFrame', sub: 'X_train / X_test', lines: ['• 수치형 num_cols', '• 범주형 cat_cols', '• 결측·스케일 혼재'] },
                { id: 'num', x: 222, y: 42, w: 238, h: 125, tone: 'violet', title: '수치형 Pipeline (num)', sub: 'num_cols 분기', badge: 'Impute → Scale', badgeTone: 'violet', lines: ['• 1) KNNImputer / Median', '• 2) Standard / RobustScaler'] },
                { id: 'cat', x: 222, y: 196, w: 238, h: 125, tone: 'amber', title: '범주형 Pipeline (cat)', sub: 'cat_cols 분기', badge: 'Impute → Encode', badgeTone: 'amber', lines: ['• 1) SimpleImputer("most_freq")', '• 2) OneHotEncoder(ignore)'] },
                { id: 'ct', x: 500, y: 112, w: 135, h: 145, tone: 'green', pulse: true, title: 'Column\nTransformer', sub: '병합 출력', badge: '통합 행렬', badgeTone: 'green' },
                { id: 'clf', x: 662, y: 112, w: 132, h: 145, tone: 'blue', title: 'SMOTE +\nClassifier', sub: 'fit / predict', badge: '누수 0%', badgeTone: 'blue' }
              ],
              wires: [
                { id: 'w1', d: 'M 179 165 L 222 104', style: 'normal' },
                { id: 'w2', d: 'M 179 225 L 222 258', style: 'warn' },
                { id: 'w3', d: 'M 460 104 L 500 165', style: 'ok' },
                { id: 'w4', d: 'M 460 258 L 500 205', style: 'ok' },
                { id: 'w5', d: 'M 635 184 L 662 184', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w5', kind: 'signal', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'Pipeline 내부 튜닝(step__param) & 다모델 비교 루프',
            badge: '실기 자동화',
            badgeTone: 'blue',
            title: '전처리 단계까지 포함해 "모델명__파라미터" 이중 언더스코어(__)로 한 번에 교차검증 튜닝합니다',
            body: '<p><code>ColumnTransformer</code>와 모델을 <code>Pipeline([("prep", preprocessor), ("model", clf)])</code>로 묶으면 실기 코드가 극적으로 간결해집니다. 3~4개 후보 모델(예: <code>LogisticRegression</code>, <code>RandomForest</code>, <code>XGBoost</code>, <code>LightGBM</code>)을 딕셔너리에 넣고 <code>for</code> 루프 하나로 동일한 <code>StratifiedKFold(5)</code> 교차검증 점수 표를 10초 만에 뽑아낼 수 있습니다.</p><p>또한 <code>GridSearchCV</code>나 <code>RandomizedSearchCV</code>에 파이프라인을 통째로 넘길 때는 <code>"단계이름__하이퍼파라미터"</code>(이중 언더스코어 <code>__</code>) 문법을 씁니다. 예: <code>{"prep__num__imputer__n_neighbors": [3, 5], "model__max_depth": [4, 6, 8], "model__learning_rate": [0.03, 0.1]}</code>. 전처리 하이퍼파라미터와 모델 하이퍼파라미터를 <b>누수 없이 동시 최적화</b>하는 최상급 기법입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실기 시간 단축 핵심: n_jobs=-1 & random_state=42 고정',
              text: '시험장 PC의 멀티코어를 활용하되(n_jobs=-1, 단 메모리 부족 시 n_jobs=2), 모든 분할·샘플링·모델에 random_state=42를 고정해야 셀을 다시 실행했을 때 리포트에 쓴 숫자와 출력 결과가 100% 일치합니다!'
            },
            glossary: [
              {
                term: '이중 언더스코어 문법(step__param)',
                easy: 'Pipeline 안에 들어 있는 특정 단계(예: "model")의 세부 파라미터(예: "max_depth")를 GridSearchCV에서 지정하기 위해 "__"로 연결하는 규칙입니다.',
                analogy: '택배 주소에 "아파트동__호수"처럼 계층을 구분해 정확한 위치에 파라미터 값을 배달하는 경로 표기법입니다.',
                examTip: '중첩 파이프라인(Pipeline 안의 ColumnTransformer 안의 단계)도 <code>prep__num__scaler__with_mean</code>처럼 "__"로 계속 이어서 접근할 수 있습니다.'
              },
              {
                term: '재현성(Reproducibility · random_state)',
                easy: '난수 시드(random_state=42)를 고정해 코드를 몇 번을 다시 돌려도 정확히 동일한 분할·학습·점수가 나오게 보장하는 원칙입니다.',
                analogy: '채점자가 내가 제출한 코드를 위에서 아래로 다시 실행(Restart & Run All)했을 때 보고서 숫자와 똑같이 나오게 만드는 안전장치입니다.',
                examTip: '시드를 안 고정하면 마지막 재실행 시 F1 점수가 바뀌어 마크다운 본문에 적은 수치와 달라지는 감점 사고가 발생합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '다모델 동일 CV 벤치마크 루프 및 Pipeline GridSearchCV(step__param) 문법 정리' },
              { type: 'add', text: '재현성(random_state 고정) 및 멀티코어 실행 주의사항 확립' }
            ],
            paper: '<b>공식 문서:</b> Scikit-learn <code>GridSearchCV</code> & Imbalanced-learn <code>imblearn.pipeline.Pipeline</code>',
            hud: [
              { label: '튜닝 문법', value: 'step__param (이중 언더스코어)', level: 'good' },
              { label: '재현성 필수', value: '모든 곳에 random_state=42', level: 'warn' },
              { label: '코드 효율', value: '전처리 1회 정의 → 4모델 재사용', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'dict', x: 24, y: 40, w: 235, h: 175, tone: 'blue', title: '1. 후보 모델 딕셔너리', sub: '이질적 계열 3~4종 구성', badge: '공정 비교', badgeTone: 'blue', lines: ['• 선형: Logistic / Ridge', '• 배깅: RandomForest', '• 부스팅: XGBoost / LGBM', '• 공통 prep 파이프라인 공유'] },
                { id: 'cv', x: 292, y: 40, w: 235, h: 175, tone: 'violet', title: '2. 5-Fold CV 일괄 벤치마크', sub: 'cross_validate(return_train=True)', badge: '과적합 진단', badgeTone: 'violet', lines: ['• Train 점수 vs Val 점수 동시출력', '• Mean ± Std 표로 비교', '• 상위 2개 모델 튜닝 대상 선정'] },
                { id: 'gs', x: 560, y: 40, w: 232, h: 175, tone: 'green', pulse: true, title: '3. GridSearchCV 정밀 튜닝', sub: 'param_grid={"model__...": [...]}', badge: '최적 파이프라인', badgeTone: 'green', lines: ['• 전처리+모델 파라미터 동시탐색', '• best_estimator_ 즉시 추출', '• 최종 1회만 X_test 평가!'] },
                { id: 'code', x: 55, y: 266, w: 710, h: 118, tone: 'neutral', title: '핵심 원칙: 테스트셋(X_test)은 오직 최종 선정된 모델의 성능 보고를 위해 딱 1번만 열어본다!', sub: 'X_test 점수를 보면서 하이퍼파라미터를 반복 수정하면 X_test에 과적합(Test Leakage) 발생 → 반드시 CV Validation 점수로 모델·파라미터 선택!', lines: ['• 실기 리포트 표: [모델명 | Train F1 | CV Val F1 | Test F1 | 소요시간] 5열 비교표를 만들면 채점 기준표 만점!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 128 L 292 128', style: 'normal' },
                { id: 'w2', d: 'M 527 128 L 560 128', style: 'ok' },
                { id: 'w3', d: 'M 676 215 L 610 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-7-4-reporting-storytelling',
        unit: '7-4',
        title: 'ADP 실기 채점자 설득형 시각화 · 분석 리포트 논리 서술법',
        subtitle: '같은 코드를 짜고도 68점(불합격)과 84점(합격)을 가르는 "Why → How → So What" 답안 작성 공식',
        tags: [
          { text: '리포트 전략', tone: 'mint' },
          { text: '75점 돌파', tone: 'sand' }
        ],
        goals: [
          'ADP 실기 채점 루브릭 5대 요소(EDA 통찰 · 전처리 타당성 · 모델링 비교 · 통계 가정검증 · 비즈니스 제언) 파악',
          '모든 코드 블록 아래에 붙이는 3단 논리 템플릿(관찰 수치 What → 선택 근거 Why → 다음 조치 So What) 습득',
          '채점자가 3초 만에 이해하는 고가독성 시각화(한글 깨짐 방지 · 서브플롯 · 수치 주석) 구성법 체득'
        ],
        legend: [
          { kind: 'data', label: '관찰 수치(What)' },
          { kind: 'signal', label: '분석 근거(Why)' },
          { kind: 'ok', label: '액션 제언(So What)' }
        ],
        steps: [
          {
            short: '채점 루브릭 5대 요소 & Why→How→So What',
            badge: '고득점 공식',
            badgeTone: 'green',
            title: '채점자는 코드를 한 줄씩 디버깅하지 않습니다 — 출력 표·그래프와 당신의 "논리적 근거"를 채점합니다',
            body: '<p>ADP 실기에서 75점을 못 넘는 수험생의 80%는 <b>"코드는 다 돌았는데 해석과 근거를 안 적어서"</b> 떨어집니다. ADP는 단순 코딩 테스트가 아니라 <b>데이터 분석 전문가의 컨설팅 보고서</b> 평가입니다. 예를 들어 결측치를 중앙값으로 채웠다면 그냥 <code>fillna(median)</code>만 치지 말고, <i>"변수 A는 왜도 2.8로 오른쪽 꼬리가 길고 극단 이상치가 4.2% 존재하므로 평균 왜곡을 피하기 위해 중앙값(또는 KNN)으로 대치함"</i>이라고 <b>2줄 근거</b>를 남겨야 합니다.</p><p>모든 소문항에 <b>[What(핵심 수치) → Why(이 기법을 택한 통계적·도메인 이유) → So What(다음 분석 단계 또는 현업 액션)]</b> 3단 마크다운 구조를 적용하면 부분 점수 누락이 0에 수렴합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '소문항별 3단 마크다운 만능 문장 템플릿',
              text: '① EDA: "[수치] 분포상 X는 우측 왜도(2.4), 타깃 비율은 92:8 불균형 → [조치] 로그변환 및 F1/PR-AUC 지표 선정." / ② 통계: "[가설] H0/H1 명시 → [사전검정] Shapiro p=0.002 정규성 기각 → [본검정] Kruskal-Wallis p=0.011로 H0 기각 → [사후] A-C 집단 유의차 확인."'
            },
            glossary: [
              {
                term: 'ADP 실기 채점 루브릭(Rubric)',
                easy: '정답 숫자 하나만 보는 것이 아니라 ① 문제 이해·EDA, ② 전처리·가정검증 논리, ③ 모델 비교·튜닝, ④ 결과 해석·시각화, ⑤ 한계점 및 실무 제언으로 나누어 항목별 배점하는 기준표입니다.',
                analogy: '수학 서술형 시험에서 최종 답이 조금 달라도 풀이 과정과 공식 적용 근거가 완벽하면 10점 중 8~9점을 받는 것과 같습니다.',
                examTip: '모델 성능이 기대보다 낮게 나와도 당황하지 마세요! "표본 수 부족·비선형성 한계로 F1=0.68에 그쳤으며, 향후 외부 변수 X 추가 및 임계치 0.35 하향 조정으로 개선 가능"이라고 쓰면 오히려 고득점입니다.'
              },
              {
                term: '실행 가능성(Restart & Run All 무오류)',
                easy: '제출 직전 노트북의 모든 셀을 처음부터 끝까지 에러 없이 다시 실행해 코드·출력·그래프가 완벽히 살아 있는지 확인하는 필수 마감 절차입니다.',
                analogy: '보고서 인쇄 전에 깨진 이미지나 오타가 없는지 최종 PDF 미리보기를 확인하는 단계입니다.',
                examTip: '셀 순서를 뒤죽박죽 실행하다 변수 정의를 지워버리면 채점 환경에서 에러가 날 수 있으니, 종료 15분 전에는 반드시 전체 재실행을 점검하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '채점 루브릭 5대 항목 및 [What → Why → So What] 3단 리포트 공식 정립' },
              { type: 'add', text: '성능 저조 시 방어적 한계점·개선 제언 서술 전략 및 제출 전 재실행 체크리스트' }
            ],
            paper: '<b>참고 도서:</b> Cole Nussbaumer Knaflic (2015), <i>Storytelling with Data</i>; K-DATA ADP 실기 수험 가이드',
            hud: [
              { label: '답안 3단 공식', value: 'What(수치)→Why(근거)→So What', level: 'good' },
              { label: '최대 감점 요인', value: '근거 없는 전처리·모델 선택', level: 'bad' },
              { label: '마감 15분 전', value: '전체 셀 에러 없이 재실행', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'w', x: 24, y: 42, w: 235, h: 175, tone: 'blue', title: '1. What (핵심 수치·관찰)', sub: '표와 그래프에서 팩트 인용', badge: '객관적 근거', badgeTone: 'blue', lines: ['• 결측률, 왜도, 상관계수', '• 통계량, 자유도, p-value', '• CV F1 · Test ROC-AUC', '• 구체적 숫자를 본문에 명시'] },
                { id: 'y', x: 292, y: 42, w: 235, h: 175, tone: 'violet', pulse: true, title: '2. Why (기법 선택 논리)', sub: '"왜 이 방법을 썼는가?"', badge: 'ADP 핵심 배점', badgeTone: 'violet', lines: ['• 왜 평균 아닌 KNN 대치인가?', '• 왜 Accuracy 아닌 F1인가?', '• 왜 ANOVA 아닌 Kruskal인가?', '• 왜 d=1 차분을 선택했는가?'] },
                { id: 's', x: 560, y: 42, w: 232, h: 175, tone: 'green', title: '3. So What (액션·제언)', sub: '분석 결과 → 의사결정 연결', badge: '전문가 차별화', badgeTone: 'green', lines: ['• 핵심 영향 변수 기반 정책 제안', '• 임계치 조정 시 기대 ROI 효과', '• 현재 모델 한계점 & 보완 방향'] },
                { id: 'chk', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: '시각화 실전 팁: 시험장 환경에서 한글 폰트가 깨지면(□□□) 과감히 영문 라벨을 쓰고 마크다운에 한글 해석!', sub: 'plt.rcParams["axes.unicode_minus"] = False 설정 · 서브플롯(plt.subplots(1, 3, figsize=(15, 4)))으로 그래프를 한눈에 비교 배치', lines: ['• 그래프를 20장씩 세로로 길게 늘어놓지 말고, 핵심 3~4개 서브플롯에 제목·범례·기준선(axvline/axhline)을 깔끔하게 넣으세요!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'normal' },
                { id: 'w2', d: 'M 527 130 L 560 130', style: 'ok' },
                { id: 'w3', d: 'M 410 217 L 410 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '고급 EDA 체크리스트 10분 완주 루틴',
            badge: 'EDA 표준화',
            badgeTone: 'blue',
            title: '초반 15분 안에 데이터 구조·결측·이상치·타깃 불균형·다중공선성 5대 지뢰를 전부 발견합니다',
            body: '<p>실기 문제를 받자마자 모델링부터 돌리면 데이터에 숨은 함정(예: 음수 나이, 문자열로 저장된 숫자, 타깃에 포함된 미래 컬럼, 중복 행, ID 컬럼)을 놓쳐 후반에 전부 갈아엎게 됩니다. <b>10분 표준 EDA 5단계 루틴</b>을 자동화해 두세요.</p><p>① <b>구조·타입·중복</b>: <code>df.info()</code>, <code>df.duplicated().sum()</code>, 상수/ID 컬럼 식별. ② <b>결측치 지도</b>: 컬럼별 결측 건수·비율 표 출력. ③ <b>타깃(Y) 분포</b>: 분류는 <code>value_counts(normalize=True)</code>(불균형 확인), 회귀는 히스토그램+왜도(로그변환 여부). ④ <b>수치형 이상치·분포</b>: <code>df.describe().T</code>에서 min/max 상식 위배(음수 가격 등) + 박스플롯(IQR). ⑤ <b>상관관계 히트맵</b>: 피처 간 <code>|r| > 0.85</code>(다중공선성) 및 타깃과의 핵심 상관 변수 포착!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '숨은 지뢰 1순위: df.describe()에서 "999 / -1 / 0" 위장 결측치!',
              text: 'ADP 실기 데이터는 NaN 대신 "-999", "9999", "?", "Unknown" 같은 특수값으로 결측치를 숨겨 놓는 경우가 매우 많습니다! df.isna()가 0이라고 안심하지 말고 반드시 min/max와 범주형 unique() 값을 눈으로 확인하세요.'
            },
            glossary: [
              {
                term: '위장 결측치(Disguised Missing Values)',
                easy: '실제로는 알 수 없는 결측값인데 NaN이 아니라 -1, 0(예: 혈압 0), 999, "?" 같은 정상 데이터 모양으로 들어 있는 함정 값입니다.',
                analogy: '건강검진표의 키 항목이 비어 있어야 하는데 시스템 기본값 "0cm"나 "999cm"가 입력되어 평균 키를 망가뜨리는 상황입니다.',
                examTip: '혈압=0, 나이=-5, 날짜="9999-12-31" 같은 도메인 불가능 값을 <code>np.nan</code>으로 먼저 치환한 뒤 결측 대치를 수행해야 감점을 피합니다.'
              },
              {
                term: 'EDA→전처리 연결 고리(Traceability)',
                easy: 'EDA에서 발견한 모든 문제점(예: 위장 결측 3%, 왜도 2.5, 다중공선성 r=0.93)이 다음 전처리 단계에서 정확히 어떻게 해결되었는지 1:1로 대응시키는 보고서 원칙입니다.',
                analogy: '의사가 진찰(EDA)에서 발견한 증상 3가지를 처방전(전처리)에서 빠짐없이 3가지 약으로 대응시키는 것과 같습니다.',
                examTip: 'EDA에서 "이상치가 많다"고 적어 놓고 정작 다음 셀에서 아무 조치도 안 하고 넘어가면 논리 불일치로 감점됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '10분 표준 EDA 5단계 루틴(구조·결측·타깃·이상치·상관) 완성' },
              { type: 'add', text: '위장 결측치(-999 · 0 · ?) 탐지 및 EDA→전처리 1:1 추적성 원칙 정리' }
            ],
            paper: '<b>핵심 교과서:</b> John W. Tukey (1977), <i>Exploratory Data Analysis</i>; Bruce & Bruce (2020) Ch. 1',
            hud: [
              { label: 'EDA 소요시간', value: '초반 15분 내 완결', level: 'good' },
              { label: '지뢰 점검', value: '위장결측(-1/999/?) · 중복행', level: 'warn' },
              { label: '논리 연결', value: 'EDA 발견 → 전처리 1:1 대응', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'e1', x: 22, y: 42, w: 142, h: 175, tone: 'blue', title: '1. 구조·중복', sub: 'info · shape', lines: ['• 행/열 개수', '• object 숫자 오류', '• 중복행·ID 제거'] },
                { id: 'e2', x: 178, y: 42, w: 144, h: 175, tone: 'amber', title: '2. 결측·위장값', sub: 'isna + unique', badge: '-999 주의!', badgeTone: 'amber', lines: ['• NaN 비율 표', '• 0/-1/999/?', '• np.nan 치환'] },
                { id: 'e3', x: 336, y: 42, w: 146, h: 175, tone: 'violet', title: '3. 타깃(Y) 진단', sub: '불균형 · 왜도', lines: ['• 분류: 클래스 비율', '• 회귀: skew 확인', '• 평가지표 확정'] },
                { id: 'e4', x: 496, y: 42, w: 144, h: 175, tone: 'red', title: '4. 이상치 탐색', sub: 'describe · IQR', lines: ['• min/max 상식검토', '• 박스플롯 시각화', '• 클리핑/강건스케일'] },
                { id: 'e5', x: 654, y: 42, w: 140, h: 175, tone: 'green', pulse: true, title: '5. 상관·VIF', sub: 'heatmap · 타깃관계', badge: '전처리 직결', badgeTone: 'green', lines: ['• |r|>0.85 공선성', '• 핵심 예측변수', '• 파생변수 착안'] },
                { id: 'plan', x: 55, y: 266, w: 710, h: 118, tone: 'sand', title: 'EDA 마감 3줄 요약 박스 (전처리 로드맵 선언)', sub: '"본 EDA 결과 ① 결측 8%(MAR) → KNN 대치, ② 타깃 9:1 불균형 → F1/PR-AUC 선정 및 SMOTE 비교, ③ X3-X4 r=0.94 → 파생비율 결합"', lines: ['• 채점자는 이 3줄 요약만 읽고도 "데이터를 완벽히 장악한 전문가"라는 확신을 갖게 됩니다!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 164 130 L 178 130', style: 'normal' },
                { id: 'w2', d: 'M 322 130 L 336 130', style: 'warn' },
                { id: 'w3', d: 'M 482 130 L 496 130', style: 'normal' },
                { id: 'w4', d: 'M 640 130 L 654 130', style: 'ok' },
                { id: 'w5', d: 'M 724 217 L 640 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w5', kind: 'signal', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
