import type { CourseModule } from '@diagram-hub/shared';

export const bigdataStage6_7: CourseModule[] = [
  {
    id: 'bda-m6',
    code: 'Stage 6',
    title: '[실기 2유형] Scikit-learn ML 예측 40점 파이프라인',
    color: '#dc2626',
    lessons: [
      {
        id: 'bda-6-1-universal-template',
        unit: '6-1',
        title: '실기 2유형 만능 표준 템플릿 (EDA → 결측 → 인코딩 → 학습 → 제출)',
        subtitle: '어떤 문제가 나와도 30분 안에 35~40점을 확정 짓는 6단계 원스톱 코드 골격',
        tags: [
          { text: '40점 핵심', tone: 'mint' },
          { text: '표준 템플릿', tone: 'blue' }
        ],
        goals: [
          'train/test 로드부터 ID 제거, 타깃 분리(y = train.pop("target"))까지의 전처리 순서 숙달',
          'train+test 병합 후 pd.get_dummies()로 원-핫 인코딩 불일치를 원천 차단하는 비법 이해',
          'train_test_split 검증 → RandomForest/LightGBM 학습 → to_csv(index=False) 표준 파이프라인 완성'
        ],
        legend: [
          { kind: 'data', label: 'Train / Test 입력' },
          { kind: 'meta', label: '전처리 · 분할 · 학습' },
          { kind: 'ok', label: 'result.csv 안전 제출' }
        ],
        steps: [
          {
            short: 'Step 1~3 · 로드·결측·통합 인코딩',
            badge: '전처리 골격',
            badgeTone: 'blue',
            title: 'Train과 Test를 잠깐 합쳐서 get_dummies()를 돌리면 컬럼 불일치 에러가 영원히 사라집니다',
            body: '<p>실기 2유형(40점)은 데이터 탐색(EDA)부터 전처리·학습·제출까지 순서가 완전히 정형화되어 있습니다. 먼저 <code>train.shape, test.shape, train.info(), train.isna().sum()</code>으로 결측치와 <code>object</code>(문자열) 열, 타깃 변수 분포를 확인합니다. 그다음 ID 컬럼은 별도 보관 후 제거하고 타깃을 분리합니다: <code>y = train.pop("target")</code>.</p><p>초보자가 시험장에서 가장 자주 겪는 에러는 <b>Train에만 있는 범주나 Test에만 있는 범주 때문에 원-핫 인코딩 후 컬럼 개수가 달라지는 오류</b>입니다. 해결 치트키는 <b><code>full = pd.concat([train, test], axis=0)</code></b>으로 합친 뒤 결측치 채우기(수치=중앙값, 범주=최빈값)와 <b><code>full = pd.get_dummies(full)</code></b>을 한 번에 수행하고, 다시 <b><code>X = full.iloc[:len(train)]</code></b>, <b><code>X_test = full.iloc[len(train):]</code></b>로 정확히 가르는 것입니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '결측치 + 원-핫 인코딩 6줄 만능 코드',
              text: '<code>for c in full.columns:</code> 수치형(<code>full[c].dtype != "object"</code>)이면 <code>fillna(train[c].median())</code>, 문자형이면 <code>fillna(train[c].mode()[0])</code> → 그다음 <code>full = pd.get_dummies(full)</code>!'
            },
            glossary: [
              {
                term: 'train.pop("target")',
                easy: '데이터프레임에서 타깃(정답) 열을 꺼내 y 변수에 저장함과 동시에 원본 train에서 그 열을 깔끔히 제거하는 메서드입니다.',
                analogy: '시험지에서 정답지만 쏙 빼내어 답안 변수(y)에 따로 쥐고, 문제지(X)만 깔끔히 남기는 동작입니다.',
                examTip: '두 번 실행하면 이미 제거되어 KeyError가 나므로 셀 재실행 시 처음 로드 코드부터 함께 실행하세요.'
              },
              {
                term: '통합 원-핫 인코딩(concat → get_dummies → split)',
                easy: 'Train과 Test를 세로로 합쳐 범주형 컬럼을 한꺼번에 0/1 더미화한 뒤 원래 행 길이로 다시 나누는 실기 안전 패턴입니다.',
                analogy: '같은 시험지 양식(컬럼 구조)으로 A반과 B반 답안지를 동시에 인쇄해 칸 번호가 어긋나지 않게 하는 기법입니다.',
                examTip: '단, 결측 대치용 평균/중앙값은 데이터 누수를 막기 위해 <code>train</code> 기준으로 계산해 채우는 것이 정석입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1단계: train/test 로드 → info() · isna().sum() · y = train.pop("target") · ID 제거' },
              { type: 'add', text: '2단계: 결측 대치(수치=median, 범주=mode()[0]) → concat → pd.get_dummies() → 재분리' }
            ],
            paper: '<b>실기 가이드:</b> K-DATA 빅데이터분석기사 작업형 제2유형 표준 파이프라인 (Pandas + Scikit-learn)',
            hud: [
              { label: '타깃 분리', value: 'y = train.pop("target")', level: 'good' },
              { label: '컬럼 불일치 방어', value: 'concat → get_dummies → split', level: 'good' },
              { label: 'ID 컬럼', value: '제출용 저장 후 X에서 삭제', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'u1', x: 24, y: 75, w: 225, h: 255, tone: 'blue', title: '1. 로드 & 타깃 분리', sub: 'EDA + ID 제거 + pop', badge: 'STEP 1', badgeTone: 'blue', lines: ['• train, test = read_csv()', '• test_id = test.pop("ID")', '• train.pop("ID")', '• y = train.pop("target")', '• isna().sum() 결측 확인'] },
                { id: 'u2', x: 298, y: 75, w: 225, h: 255, tone: 'violet', pulse: true, title: '2. 통합 전처리 & 인코딩', sub: '컬럼 불일치 에러 0% 치트키', badge: 'STEP 2', badgeTone: 'violet', lines: ['• full = pd.concat([train, test])', '• 수치 결측 → median 대치', '• 범주 결측 → mode()[0] 대치', '• full = pd.get_dummies(full)', '• X / X_test 행 길이로 재분할'] },
                { id: 'u3', x: 572, y: 75, w: 220, h: 255, tone: 'green', title: '3. 검증 준비 완료', sub: 'NaN 0개 · 수치형 100%', badge: 'READY', badgeTone: 'green', lines: ['• X.shape[1] == X_test.shape[1]', '• X.isna().sum().sum() == 0', '• 모든 열이 숫자/bool 타입', '• 다음: 모델 학습 & 검증!'] }
              ],
              wires: [
                { id: 'ut1', d: 'M 249 202 L 298 202', style: 'normal' },
                { id: 'ut2', d: 'M 523 202 L 572 202', style: 'ok' }
              ],
              packets: [
                { wire: 'ut1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'ut2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'Step 4~6 · 분할·학습·제출 완성',
            badge: '40점 마무리',
            badgeTone: 'green',
            title: '검증 점수를 확인한 뒤 전체 X로 재학습하거나 최고 모델로 result.csv를 생성합니다',
            body: '<p>전처리가 끝나면 4단계에서 <code>X_tr, X_val, y_tr, y_val = train_test_split(X, y, test_size=0.2, random_state=42)</code>로 검증셋을 나눕니다(분류 문제는 반드시 <b><code>stratify=y</code></b> 추가!). 5단계에서는 <b>랜덤포레스트</b>(<code>RandomForestClassifier(n_estimators=300, max_depth=10, random_state=42)</code>)와 <b>LightGBM</b>(<code>LGBMClassifier</code>) 또는 <b>GradientBoosting</b> 2~3개 모델을 돌려 문제에서 지정한 평가지표(ROC-AUC, F1, RMSE 등)를 비교합니다.</p><p>6단계에서는 검증 점수가 가장 높은 모델로 테스트 데이터를 예측하고 제출 파일을 생성합니다: <code>sub = pd.DataFrame({"pred": pred})</code> → <b><code>sub.to_csv("result.csv", index=False)</code></b>. 마지막으로 반드시 <code>check = pd.read_csv("result.csv"); print(check.head(), check.shape, check.isna().sum())</code>을 실행해 눈으로 확인하고 제출을 마칩니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'index=False 빠뜨리면 즉시 0점!',
              text: '<code>to_csv("result.csv")</code>처럼 <code>index=False</code>를 빼먹으면 <code>Unnamed: 0</code> 인덱스 열이 맨 앞에 추가되어 채점기 형식 오류로 0점 처리됩니다. 무조건 <code>index=False</code>!'
            },
            glossary: [
              {
                term: 'random_state=42 & stratify=y',
                easy: 'random_state는 실행할 때마다 분할·트리 결과가 동일하게 재현되도록 난수 시드를 고정하고, stratify=y는 분류 타깃 비율을 train/val에 동일하게 맞춥니다.',
                analogy: '실험 조건을 똑같이 고정하는 자물쇠가 random_state, 남녀 비율을 반마다 똑같이 맞추는 규칙이 stratify=y입니다.',
                examTip: '회귀 문제(연속형 y)에 <code>stratify=y</code>를 넣으면 에러가 나므로 분류 문제에만 쓰세요!'
              },
              {
                term: 'to_csv("result.csv", index=False)',
                easy: '예측 결과 DataFrame을 지정된 파일명으로 CSV 저장하되, 행 번호(0, 1, 2...)는 제외하고 순수 제출 컬럼만 기록하는 코드입니다.',
                analogy: '답안지에 문제 번호가 이미 칸으로 정해져 있는데 옆에 불필요한 줄 번호를 덧적지 않도록 막는 스위치입니다.',
                examTip: '제출 파일명(예: <code>result.csv</code>)과 요구 컬럼명(예: <code>pred</code>, <code>ID</code> 포함 여부)은 시험마다 다르니 지문을 토씨 하나 안 틀리게 복사하세요!'
              }
            ],
            changes: [
              { type: 'add', text: '4단계: train_test_split(X, y, test_size=0.2, random_state=42, stratify=y[분류시])' },
              { type: 'add', text: '5단계: RandomForest · LightGBM 검증 점수 비교 → 최고 모델 선택' },
              { type: 'add', text: '6단계: pd.DataFrame({"컬럼명": pred}).to_csv("result.csv", index=False) + 재로드 검수' }
            ],
            paper: '<b>참고 문서:</b> Scikit-learn <code>train_test_split</code> & <code>RandomForestClassifier</code> / <code>RandomForestRegressor</code>',
            hud: [
              { label: '분류 분할', value: 'stratify=y 필수 추가', level: 'good' },
              { label: '안전 베이스라인', value: 'RandomForest (300 trees)', level: 'good' },
              { label: '제출 핵심', value: 'to_csv(..., index=False)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 't4', x: 24, y: 75, w: 225, h: 255, tone: 'blue', title: '4. 검증 분할 (8:2)', sub: 'train_test_split(..., 0.2)', badge: 'SPLIT', badgeTone: 'blue', lines: ['• 분류: stratify=y 필수', '• 회귀: stratify 생략', '• random_state=42 고정', '• X_tr/y_tr, X_val/y_val'] },
                { id: 't5', x: 298, y: 75, w: 225, h: 255, tone: 'violet', title: '5. 모델 비교 & 튜닝', sub: 'RF vs LightGBM vs GBM', badge: 'COMPARE', badgeTone: 'violet', lines: ['• 1순위: RandomForest', '• 2순위: LightGBM / XGB', '• 지정 지표(AUC/F1/RMSE)', '  검증 점수 높은 모델 채택', '• max_depth 5~15 튜닝'] },
                { id: 't6', x: 572, y: 75, w: 220, h: 255, tone: 'green', pulse: true, title: '6. 제출 생성 & 검수', sub: 'to_csv("result.csv", index=False)', badge: 'VERIFY!', badgeTone: 'green', lines: ['• check = read_csv("result.csv")', '• len(check) == len(test)', '• 컬럼명 오타 0개 확인', '• check.isna().sum() == 0'] }
              ],
              wires: [
                { id: 'tt1', d: 'M 249 202 L 298 202', style: 'normal' },
                { id: 'tt2', d: 'M 523 202 L 572 202', style: 'ok' }
              ],
              packets: [
                { wire: 'tt1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'tt2', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-6-2-classification-practice',
        unit: '6-2',
        title: '분류 문제 실전: 이진(ROC-AUC · predict_proba) vs 다중 분류(Macro-F1)',
        subtitle: '언제 predict()를 쓰고 언제 predict_proba()[:, 1]을 쓰는지 100% 구분하는 실전 분류 패턴',
        tags: [
          { text: '이진·다중 분류', tone: 'blue' },
          { text: '실기 2유형', tone: 'mint' }
        ],
        goals: [
          '이진 분류 ROC-AUC 평가 시 predict_proba(X_test)[:, 1]로 양성 확률을 추출하는 이유와 순서 확인',
          '다중 분류(클래스 3개 이상)의 Macro-F1(f1_score(..., average="macro"))과 문자열 타깃 처리법 숙달',
          '불균형 분류에서 class_weight="balanced"와 임계치 조정으로 F1 점수 끌어올리기'
        ],
        legend: [
          { kind: 'data', label: '분류 문제 입력' },
          { kind: 'meta', label: '확률/라벨 예측 분기' },
          { kind: 'ok', label: '지표별 최적 제출' }
        ],
        steps: [
          {
            short: '이진 분류 · ROC-AUC & 확률 예측',
            badge: 'predict_proba 필수',
            badgeTone: 'green',
            title: 'ROC-AUC 평가인데 0/1을 제출하면 점수가 뚝 떨어집니다: 반드시 [:, 1] 확률을 내세요!',
            body: '<p>이진 분류(정답 0 또는 1)에서 평가 기준이 <b>ROC-AUC</b>이거나 "양성(1)일 <b>확률</b>을 예측하라"고 명시되면, <code>model.predict(X_test)</code> 대신 반드시 <b><code>pred = model.predict_proba(X_test)[:, 1]</code></b>을 사용해야 합니다. <code>predict_proba()</code>는 <code>[클래스0 확률, 클래스1 확률]</code> 2차원 배열을 반환하므로 두 번째 열(<code>[:, 1]</code>)이 양성 확률입니다.</p><p>검증 시에도 동일하게 <code>val_prob = model.predict_proba(X_val)[:, 1]</code> → <code>print(roc_auc_score(y_val, val_prob))</code>로 확인합니다. 만약 타깃이 숫자 0/1이 아니라 문자열(<code>"Yes"/"No"</code>)이라면 <code>model.classes_</code>를 출력해 <code>"Yes"</code>가 몇 번 인덱스인지 확인하거나, 처음에 <code>y = (y == "Yes").astype(int)</code>로 0/1 정수화해 두면 절대 헷갈리지 않습니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '지문 1초 판독: 확률 제출 vs 라벨 제출',
              text: '• "ROC-AUC 평가 / ~할 확률 예측" → <code>predict_proba(X_test)[:, 1]</code> (0.0~1.0 실수)<br>• "Accuracy / F1-Score 평가 / 클래스(0,1 또는 A,B,C) 예측" → <code>predict(X_test)</code> (정수/문자 라벨)!'
            },
            glossary: [
              {
                term: 'predict_proba(X)[:, 1]',
                easy: '각 행이 양성 클래스(보통 1)에 속할 예측 확률(0~1 사이 실수)만 1차원 배열로 뽑아내는 Scikit-learn 핵심 문법입니다.',
                analogy: '"합격/불합격" 판정 대신 "합격 확률 87.3%"라는 정밀 점수를 받아 순위를 매기는 방식입니다.',
                examTip: '<code>model.classes_</code>가 <code>[0, 1]</code>인지 꼭 확인하세요! 인덱스 1이 곧 두 번째 클래스(1)의 확률 열입니다.'
              },
              {
                term: 'class_weight="balanced"',
                easy: '소수 클래스의 오분류에 자동으로 더 큰 가중치 페널티를 부여해 불균형 데이터에서 재현율과 F1을 높여 주는 모델 옵션입니다.',
                analogy: '희귀 문제(10% 출제)를 틀렸을 때 일반 문제보다 9배 더 크게 감점해 모델이 소수 클래스를 무시 못 하게 만드는 장치입니다.',
                examTip: '<code>RandomForestClassifier(class_weight="balanced")</code>는 SMOTE 라이브러리 없이도 표준 sklearn만으로 불균형을 개선합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ROC-AUC: val_prob = model.predict_proba(X_val)[:, 1]; roc_auc_score(y_val, val_prob)' },
              { type: 'add', text: '문자열 이진 타깃("Yes"/"No") → 미리 (y == "Yes").astype(int) 변환 후 안전 학습' }
            ],
            paper: '<b>참고 문서:</b> Scikit-learn <code>RandomForestClassifier.predict_proba</code> & <code>roc_auc_score</code>',
            hud: [
              { label: 'ROC-AUC 제출', value: 'predict_proba(X_test)[:, 1]', level: 'good' },
              { label: '타깃 순서 확인', value: 'model.classes_ 출력 검수', level: 'warn' },
              { label: '불균형 보정', value: 'class_weight="balanced"', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bi1', x: 24, y: 75, w: 225, h: 255, tone: 'blue', title: '1. 이진 분류 지문 확인', sub: '평가지표 & 제출 형태 판독', badge: 'READ SPEC', badgeTone: 'blue', lines: ['• ROC-AUC / 확률 요청?', '  → predict_proba()[:, 1]', '• F1 / Accuracy / 클래스 요청?', '  → predict()', '• y가 문자면 0/1 정수화!'] },
                { id: 'bi2', x: 298, y: 75, w: 225, h: 255, tone: 'violet', pulse: true, title: '2. 모델 학습 & 검증', sub: 'RandomForest / LightGBM', badge: 'TRAIN', badgeTone: 'violet', lines: ['rf = RandomForestClassifier(', '  n_estimators=300,', '  max_depth=10,', '  random_state=42)', 'p = rf.predict_proba(X_val)[:,1]', 'roc_auc_score(y_val, p)'] },
                { id: 'bi3', x: 572, y: 75, w: 220, h: 255, tone: 'green', title: '3. 확률 결과 검증', sub: '0.0 ~ 1.0 분포 정상 확인', badge: 'CHECK', badgeTone: 'green', lines: ['• pred.min() >= 0 확인', '• pred.max() <= 1 확인', '• 전부 같은 값(상수) 아닌지', '  pd.Series(pred).describe()', '• result.csv 저장 완료!'] }
              ],
              wires: [
                { id: 'bw1', d: 'M 249 202 L 298 202', style: 'normal' },
                { id: 'bw2', d: 'M 523 202 L 572 202', style: 'ok' }
              ],
              packets: [
                { wire: 'bw1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'bw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '다중 분류 · Macro-F1 & 라벨 복원',
            badge: '3개 이상 클래스',
            badgeTone: 'violet',
            title: '다중 분류(A/B/C/D)는 average="macro" 옵션과 원본 라벨 복원을 절대 잊지 마세요',
            body: '<p>클래스가 3개 이상인 <b>다중 분류(Multi-class)</b> 문제(예: 고객 등급 A/B/C/D 또는 0/1/2)는 주로 <b>Macro-F1</b> 또는 <b>Accuracy</b>로 채점됩니다. 이때 <code>f1_score(y_val, pred)</code>를 그냥 호출하면 기본값이 이진용(<code>average="binary"</code>)이라 <b>에러가 발생</b>하므로 반드시 <b><code>f1_score(y_val, pred, average="macro")</code></b>(또는 문제 요구에 따라 <code>"weighted"</code>)를 적어야 합니다.</p><p>또한 <code>RandomForestClassifier</code>는 문자열 타깃(<code>"A","B","C"</code>)을 그대로 넣어도 잘 학습하고 예측하지만, <b>LightGBM/XGBoost</b>는 반드시 <code>0, 1, 2</code> 정수 타깃을 요구합니다. 따라서 <code>LabelEncoder</code>로 <code>y = le.fit_transform(y)</code>했다면, 제출 직전 <b><code>pred = le.inverse_transform(pred)</code></b>로 원래 문자열 라벨을 복원해야 0점을 면합니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '다중 분류 0점 방지 2대 체크',
              text: '1) <code>f1_score(y_val, pred, average="macro")</code> 잊지 말기! 2) LabelEncoder로 타깃을 숫자로 바꿨다면 제출 전 반드시 <code>le.inverse_transform(pred)</code>로 원본 클래스명(예: "Low"/"Mid"/"High") 복원 확인!'
            },
            glossary: [
              {
                term: 'Macro-F1 vs Weighted-F1 vs Micro-F1',
                easy: 'Macro는 모든 클래스의 F1을 동등하게 단순 평균(소수 클래스 중시), Weighted는 클래스별 샘플 수로 가중 평균, Micro는 전체 TP/FP/FN 합산(다중분류에서 Accuracy와 동일)입니다.',
                analogy: '5명짜리 소수 반과 50명짜리 다수 반의 평균을 1:1 동등 반영하면 Macro, 학생 수 비례 반영하면 Weighted입니다.',
                examTip: '빅분기 실기 2유형 다중 분류에서 가장 많이 출제되는 채점 기준이 바로 <code>average="macro"</code>입니다!'
              },
              {
                term: 'LabelEncoder.inverse_transform()',
                easy: '숫자(0, 1, 2)로 인코딩했던 예측 결과를 원래 문자열 클래스명("A", "B", "C")으로 되돌려 주는 복원 함수입니다.',
                analogy: '암호 번호로 바꿨던 정답을 제출 직전에 원래 한국어 이름으로 번역해 주는 해독기입니다.',
                examTip: 'RandomForest만 쓸 때는 원본 y를 그대로 넣어도 되지만, XGBoost/LightGBM 비교 시엔 <code>le.inverse_transform</code>을 꼭 챙기세요.'
              }
            ],
            changes: [
              { type: 'add', text: '다중 분류 검증: f1_score(y_val, pred, average="macro") / accuracy_score(y_val, pred)' },
              { type: 'add', text: 'XGB/LGBM용 타깃 정수화 시 제출 직전 le.inverse_transform(pred) 복원 필수' }
            ],
            paper: '<b>참고 문서:</b> Scikit-learn <code>f1_score</code> (`macro` · `weighted` · `micro`) & <code>LabelEncoder</code>',
            hud: [
              { label: '다중 F1 옵션', value: 'average="macro" 필수', level: 'warn' },
              { label: '예측 메서드', value: 'model.predict(X_test)', level: 'good' },
              { label: '라벨 복원', value: 'le.inverse_transform(pred)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'mc1', x: 24, y: 40, w: 355, h: 165, tone: 'violet', title: '1. 다중 분류 모델 & 타깃 처리', sub: '클래스 3개 이상 (예: A/B/C/D 또는 1/2/3)', badge: 'MULTI-CLASS', badgeTone: 'violet', lines: ['• RandomForest: 문자 y 그대로 학습·예측 가능', '• LightGBM/XGB: y = le.fit_transform(y) 필요', '• 분할 시 여전히 stratify=y 필수 적용!'] },
                { id: 'mc2', x: 435, y: 40, w: 355, h: 165, tone: 'blue', title: '2. Macro-F1 검증 점수 계산', sub: '소수 클래스까지 공평하게 반영하는 지표', badge: 'MACRO-F1', badgeTone: 'blue', lines: ['pred_val = model.predict(X_val)', 'score = f1_score(y_val, pred_val, average="macro")', '• Macro(단순평균) vs Weighted(빈도 가중평균)'] },
                { id: 'mc3', x: 55, y: 245, w: 710, h: 145, tone: 'green', pulse: true, title: '3. 제출 전 클래스 분포 & 원본 라벨 형태 최종 검수', sub: 'le.inverse_transform() 누락으로 0/1/2를 잘못 제출하는 사고 차단', badge: 'VERIFY LABELS', badgeTone: 'green', lines: ['• XGB/LGBM 사용 시: pred_test = le.inverse_transform(model.predict(X_test))', '• 검수 코드: print(pd.Series(pred_test).value_counts())  → 원본 train의 y.value_counts()와 형식·비율 대조!', '• 모든 클래스가 합리적으로 예측되었는지, 1개 클래스로 쏠리지 않았는지 5초 확인!'] }
              ],
              wires: [
                { id: 'mw_1', d: 'M 379 122 L 435 122', style: 'normal' },
                { id: 'mw_2', d: 'M 612 205 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'mw_1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'mw_2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-6-3-regression-practice',
        unit: '6-3',
        title: '회귀 문제 실전: RMSE · R² 최적화 & 타깃 로그변환(log1p)',
        subtitle: '집값·매출·대여량 같은 연속형 예측에서 RMSE를 낮추고 R²를 끌어올리는 실기 2유형 회귀 공식',
        tags: [
          { text: '회귀 실전', tone: 'mint' },
          { text: 'RMSE·R²', tone: 'blue' }
        ],
        goals: [
          'RandomForestRegressor · GradientBoostingRegressor · LGBMRegressor 비교 파이프라인 구축',
          '모든 sklearn 버전에서 안전한 RMSE 계산(np.sqrt(mean_squared_error(...)))과 R² 검증 습관화',
          '가격·매출 등 오른쪽 꼬리가 긴 양수 타깃에 np.log1p / np.expm1 변환을 적용해 RMSE 개선'
        ],
        legend: [
          { kind: 'data', label: '연속형 타깃 입력' },
          { kind: 'meta', label: 'log1p 학습 · expm1 복원' },
          { kind: 'ok', label: 'RMSE 최소화 제출' }
        ],
        steps: [
          {
            short: '회귀 표준 파이프라인 & RMSE/R²',
            badge: '연속형 예측',
            badgeTone: 'blue',
            title: '회귀에서는 stratify=y를 빼고, RMSE는 np.sqrt(mean_squared_error)로 안전하게 계산하세요',
            body: '<p>회귀 문제(예: 중고차 가격, 자전거 대여량, 총 지출액 예측)는 분류와 딱 세 가지만 다릅니다: ① <code>train_test_split</code>에서 <b><code>stratify=y</code>를 쓰지 않습니다</b>. ② 모델은 <code>RandomForestRegressor</code>, <code>LGBMRegressor</code>, <code>GradientBoostingRegressor</code> 같은 <b>Regressor</b> 계열을 씁니다. ③ 예측은 항상 <code>model.predict(X_test)</code>로 연속 실수값을 뽑습니다.</p><p>중요한 버전 팁: Scikit-learn 구버전과 신버전 사이에서 <code>mean_squared_error(y, p, squared=False)</code>가 삭제되고 <code>root_mean_squared_error</code>로 바뀌었습니다. 시험장 버전에 상관없이 100% 에러 없이 동작하는 공식은 <b><code>rmse = np.sqrt(mean_squared_error(y_val, pred))</code></b>입니다! <code>r2_score(y_val, pred)</code>도 함께 출력해 0.7 이상 안정적 설명력이 나오는지 확인하세요.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '버전 무관 100% 안전한 RMSE 공식',
              text: '<code>np.sqrt(mean_squared_error(y_val, pred))</code> — Scikit-learn 1.0이든 1.6이든 어떤 시험장 환경에서도 절대 에러가 나지 않는 만능 RMSE 한 줄입니다!'
            },
            glossary: [
              {
                term: 'RandomForestRegressor vs LGBMRegressor',
                easy: '둘 다 트리 앙상블 회귀 모델이지만, 랜덤포레스트는 튜닝 없이도 안정적이고, LightGBM은 대용량·복잡한 비선형 패턴에서 RMSE를 더 낮추는 데 유리합니다.',
                analogy: '랜덤포레스트는 사계절 미끄러지지 않는 사륜구동 SUV, LightGBM은 트랙에서 최고 기록을 노리는 레이싱카입니다.',
                examTip: '두 모델을 모두 돌려 검증 RMSE가 더 낮은 모델을 고르거나, 두 예측값의 5:5 평균(블렌딩)을 내면 점수가 더욱 안정됩니다!'
              },
              {
                term: '음수 예측 클리핑(np.clip)',
                easy: '가격·판매량·대여량처럼 절대 음수가 될 수 없는 타깃에서 모델이 가끔 음수를 예측할 때 0 이상으로 잘라 주는 후처리입니다.',
                analogy: '"내일 아이스크림 판매량 -3개" 같은 불가능한 답을 자동으로 "0개"로 보정하는 안전장치입니다.',
                examTip: '<code>pred = np.clip(pred, 0, None)</code> 또는 아래 스텝의 <code>log1p/expm1</code>을 쓰면 음수 예측을 완벽히 막아 줍니다.'
              }
            ],
            changes: [
              { type: 'add', text: '회귀 분할: train_test_split(X, y, test_size=0.2, random_state=42) (stratify 없음)' },
              { type: 'add', text: '검증: rmse = np.sqrt(mean_squared_error(y_val, pred)); r2 = r2_score(y_val, pred)' }
            ],
            paper: '<b>참고 문서:</b> Scikit-learn <code>RandomForestRegressor</code> · <code>mean_squared_error</code> · <code>r2_score</code>',
            hud: [
              { label: '안전 RMSE', value: 'np.sqrt(mean_squared_error)', level: 'good' },
              { label: '분할 주의', value: 'stratify=y 사용 금지!', level: 'warn' },
              { label: '성능 강화', value: 'RF + LGBM 5:5 블렌딩', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'rg_1', x: 24, y: 75, w: 225, h: 255, tone: 'blue', title: '1. 회귀 분할 (stratify X)', sub: '연속형 타깃 y 분포 확인', badge: 'SPLIT', badgeTone: 'blue', lines: ['• y.describe() 최솟값·최댓값', '• train_test_split(X, y,', '  test_size=0.2,', '  random_state=42)', '• y.skew() 치우침 체크'] },
                { id: 'rg_2', x: 298, y: 75, w: 225, h: 255, tone: 'violet', pulse: true, title: '2. Regressor 비교·블렌딩', sub: 'RF vs LightGBM vs GBM', badge: 'MODELS', badgeTone: 'violet', lines: ['• m1 = RandomForestRegressor()', '• m2 = LGBMRegressor()', '• RMSE = np.sqrt(MSE)', '• R² = r2_score(y_val, p)', '• 블렌딩: 0.5*p1 + 0.5*p2'] },
                { id: 'rg_3', x: 572, y: 75, w: 220, h: 255, tone: 'green', title: '3. 예측값 범위 검수', sub: '스케일·음수 여부 확인', badge: 'SANITY', badgeTone: 'green', lines: ['• pred 평균이 y 평균과 유사?', '• 양수 타깃이면 음수 0 클리핑', '• np.clip(pred, 0, None)', '• result.csv 저장 완료!'] }
              ],
              wires: [
                { id: 'rw1', d: 'M 249 202 L 298 202', style: 'normal' },
                { id: 'rw2', d: 'M 523 202 L 572 202', style: 'ok' }
              ],
              packets: [
                { wire: 'rw1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'rw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '타깃 로그변환(log1p) & 역변환',
            badge: '고득점 부스터',
            badgeTone: 'green',
            title: '가격·매출이 오른쪽으로 심하게 치우쳤다면 log1p 학습 → expm1 복원으로 RMSE가 뚝 떨어집니다',
            body: '<p>집값·매출·보험료·대여량처럼 모든 값이 0 이상이고 소수의 초고가 데이터 때문에 오른쪽 꼬리가 긴(<code>y.skew() &gt; 1.0</code>) 회귀 문제에서는, <b>타깃 y에 로그 변환</b>을 걸어 학습하면 극단값에 끌려가는 현상이 줄어들어 RMSE와 RMSLE가 눈에 띄게 개선됩니다.</p><p>적용은 단 3줄입니다: ① 학습 전 <code>y_tr_log = np.log1p(y_tr)</code>(0이 있어도 안전한 <code>log(1 + y)</code>), ② <code>model.fit(X_tr, y_tr_log)</code>, ③ 예측 직후 <b>반드시 <code>pred = np.expm1(model.predict(X_val))</code></b>으로 원래 단위로 역변환! 검증 RMSE는 반드시 역변환된 <code>pred</code>와 원본 <code>y_val</code>로 비교해야 공정하며, 점수가 좋아진 경우에만 최종 제출에도 <code>expm1</code>을 적용합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '역변환(expm1) 빼먹으면 대형 사고!',
              text: '타깃에 <code>log1p</code>를 씌워 학습해 놓고 제출 파일에 <code>expm1</code>을 빼먹으면 50,000원짜리 예측이 "10.8"로 제출되어 0점이 됩니다! 반드시 <code>pred.mean()</code>이 원본 <code>y.mean()</code>과 같은 자릿수인지 비교하세요.'
            },
            glossary: [
              {
                term: 'np.log1p(y) ↔ np.expm1(z)',
                easy: 'log1p는 ln(1+y)로 0인 값도 안전하게 로그 압축하고, expm1은 e^z - 1로 정확히 원래 단위로 되돌리는 짝꿍 함수입니다.',
                analogy: '큰 짐을 진공 압축팩에 넣어 운반(log1p)한 뒤, 도착지에서 공기를 다시 불어 원래 크기(expm1)로 복원하는 것과 같습니다.',
                examTip: '음수 값이 포함된 타깃에는 <code>log1p</code>를 쓸 수 없으므로 반드시 <code>y.min() >= 0</code>을 먼저 확인하세요!'
              },
              {
                term: '앙상블 블렌딩(Blending)',
                easy: '랜덤포레스트와 LightGBM처럼 성질이 다른 두 모델의 예측값을 5:5 또는 6:4 가중 평균 내어 예측 분산을 줄이는 간단하고 강력한 기법입니다.',
                analogy: '두 부동산 감정사의 시세 추정치를 평균 내면 한 사람의 극단적 오차를 줄이는 것과 같습니다.',
                examTip: '검증셋에서 <code>0.5*p_rf + 0.5*p_lgbm</code>의 RMSE가 단일 모델보다 낮게 나오면 시험장에서 가장 확실한 40점 전략입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'y.min() >= 0 & y.skew() > 1.0 → np.log1p(y) 학습 후 np.expm1(pred) 역변환 비교' },
              { type: 'add', text: '최종 검수: 제출 pred 평균·표준편차가 원본 train y와 같은 스케일인지 대조' }
            ],
            paper: '<b>참고 문서:</b> NumPy <code>log1p</code> / <code>expm1</code> & Kaggle Tabular Regression Best Practices',
            hud: [
              { label: '적용 조건', value: 'y >= 0 & 왜도(skew) > 1', level: 'neutral' },
              { label: '변환 / 복원', value: 'np.log1p → np.expm1', level: 'good' },
              { label: '치명적 실수', value: 'expm1 누락 (자릿수 검수!)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'lg1', x: 24, y: 80, w: 210, h: 245, tone: 'amber', title: '1. 치우친 원본 타깃 y', sub: '예: 매출 0 ~ 50,000,000원', badge: 'SKEW > 1', badgeTone: 'amber', lines: ['• 극소수 고가 데이터가', '  MSE 제곱 오차를 지배', '• y.min() >= 0 확인'] },
                { id: 'lg2', x: 292, y: 80, w: 230, h: 245, tone: 'violet', pulse: true, title: '2. log1p 변환 & 학습', sub: 'y_log = np.log1p(y_tr)', badge: 'COMPRESS', badgeTone: 'violet', lines: ['• 0~17 사이 정규 분포 근사', '• model.fit(X_tr, y_log)', '• 이상치 영향 대폭 완화', '• 음수 예측 원천 봉쇄'] },
                { id: 'lg3', x: 580, y: 80, w: 212, h: 245, tone: 'green', title: '3. expm1 복원 & 비교', sub: 'pred = np.expm1(raw_pred)', badge: 'RESTORE', badgeTone: 'green', lines: ['• 원래 원/개 단위 복원!', '• 원본 y_val과 RMSE 비교', '• 기존 모델보다 낮으면 채택', '• pred.mean() ≈ y.mean()'] }
              ],
              wires: [
                { id: 'lw1', d: 'M 234 202 L 292 202', style: 'warn', label: 'log1p', labelX: 263, labelY: 188 },
                { id: 'lw2', d: 'M 522 202 L 580 202', style: 'ok', label: 'expm1', labelX: 551, labelY: 188 }
              ],
              packets: [
                { wire: 'lw1', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'lw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-6-4-zero-score-prevention',
        unit: '6-4',
        title: '시험장 0점 방지 최종 체크리스트 & dir()/help() 생존술',
        subtitle: '모델을 아무리 잘 짜도 컬럼명 오타·행 수 불일치·NaN 1개면 0점! 제출 전 60초 자동 검수 스크립트',
        tags: [
          { text: '0점 방지', tone: 'sand' },
          { text: '시험장 생존', tone: 'mint' }
        ],
        goals: [
          '실기 2유형에서 실제 0점이 발생하는 5대 치명 오류(파일명·컬럼명·행수·index·NaN/inf) 완전 차단',
          '인터넷 차단 CBT 시험장에서 dir() · help()로 함수 이름과 파라미터를 10초 만에 찾아내는 법 숙달',
          '실행 시간 초과(타임아웃) 방지 및 제출 직전 5줄 자동 검증 코드 암기'
        ],
        legend: [
          { kind: 'bad', label: '0점 유발 치명 오류' },
          { kind: 'meta', label: '자동 검수 스크립트' },
          { kind: 'ok', label: '안정적 40점 제출' }
        ],
        steps: [
          {
            short: '2유형 0점 방지 5대 검수 스크립트',
            badge: '필수 60초 검수',
            badgeTone: 'red',
            title: '제출 버튼 누르기 전, 이 5줄 검수 코드를 돌리면 형식 0점 사고가 100% 사라집니다',
            body: '<p>빅분기 실기 2유형은 자동 채점기가 제출 CSV를 읽어 점수를 매깁니다. 모델 AUC가 0.95여도 <b>형식이 한 글자라도 어긋나면 즉시 0점</b>입니다. 가장 흔한 5대 사고는 ① 파일명 오타(<code>result.csv</code>), ② 컬럼명 대소문자 오타(예: <code>pred</code> vs <code>Pred</code>, <code>ID</code> 열 포함 여부), ③ <code>index=False</code> 누락으로 <code>Unnamed: 0</code> 생성, ④ <code>test</code> 행을 실수로 <code>dropna()</code>해 행 개수 불일치, ⑤ 예측값에 <code>NaN</code>이나 <code>inf</code> 혼입입니다.</p><p>반드시 코드 맨 마지막에 <b>5줄 검수 블록</b>을 넣고 출력 결과를 눈으로 확인하세요: <code>chk = pd.read_csv("result.csv")</code> → <code>assert len(chk) == len(test)</code> → <code>assert chk.isna().sum().sum() == 0</code> → <code>print(chk.columns.tolist(), chk.shape)</code> → <code>print(chk.head(), chk.describe())</code>!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Test 데이터에 dropna() 절대 금지!',
              text: 'Train 데이터는 결측 행을 삭제해도 되지만, <b>Test 데이터의 행을 단 1개라도 삭제하면 제출 행 수가 줄어들어 무조건 0점</b>입니다! Test 결측치는 무조건 <code>fillna()</code>로 대치하세요.'
            },
            glossary: [
              {
                term: 'assert 검증문',
                easy: '조건이 거짓(False)이면 즉시 AssertionError를 띄워 실수를 강제로 알려 주는 파이썬 자가 점검 명령어입니다.',
                analogy: '비행기 이륙 전 "문 닫힘 확인, 연료 확인" 중 하나라도 안 맞으면 경보음을 울려 이륙을 막는 안전 체크리스트입니다.',
                examTip: '<code>assert len(chk) == len(test)</code>와 <code>assert chk.isna().sum().sum() == 0</code> 두 줄만 넣어도 0점 사고의 90%가 예방됩니다.'
              },
              {
                term: '실행 시간 초과(Timeout · 1분 제한)',
                easy: 'CBT 환경은 코드 실행 제한 시간(보통 1분 내외)이 있어 무거운 GridSearchCV를 돌리다 타임아웃으로 파일이 안 만들어질 수 있습니다.',
                analogy: '요리 경연에서 화려한 메뉴를 하려다 제한 시간 종료로 빈 접시를 내는 상황입니다.',
                examTip: '<code>n_estimators=200~300</code>, <code>n_jobs=-1</code>로 10초 안에 끝나는 깔끔한 코드만 최종 제출 코드에 남기세요!'
              }
            ],
            changes: [
              { type: 'add', text: '5대 점검: 파일명 · 컬럼명(대소문자) · index=False · len(chk)==len(test) · NaN/inf 0개' },
              { type: 'del', text: 'Test 데이터 dropna() 절대 금지 + 최종 제출 코드에서 무거운 GridSearch 제거' }
            ],
            paper: '<b>실기 유의사항:</b> K-DATA 빅데이터분석기사 실기 수험자 안내서 (작업형 제2유형 채점·제출 주의사항)',
            hud: [
              { label: 'Test 결측', value: 'dropna 금지 · fillna 필수', level: 'bad' },
              { label: '행수/결측 검수', value: 'assert 2줄로 100% 방어', level: 'good' },
              { label: '실행 시간', value: '10~20초 이내 완료 권장', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ng', x: 24, y: 40, w: 355, h: 170, tone: 'red', pulse: 'bad', title: '0점 유발 5대 치명 실수', sub: '모델 성능과 무관하게 채점 실패', badge: 'DANGER', badgeTone: 'red', lines: ['1. Test에 dropna() → 행 개수 불일치', '2. to_csv()에 index=False 누락', '3. 컬럼명 대소문자·공백 오타 (pred vs Pred)', '4. ROC-AUC인데 0/1 라벨 제출 / expm1 누락', '5. 무거운 튜닝 코드로 타임아웃 발생'] },
                { id: 'ok', x: 435, y: 40, w: 355, h: 170, tone: 'green', pulse: true, title: '제출 직전 5줄 자동 검수 코드', sub: '에러 없이 통과하면 40점 안전권 진입!', badge: '5-LINE CHECK', badgeTone: 'green', lines: ['chk = pd.read_csv("result.csv")', 'assert len(chk) == len(test)', 'assert chk.isna().sum().sum() == 0', 'print(chk.columns.tolist(), chk.shape)', 'print(chk.head(3), chk.describe())'] },
                { id: 'sub', x: 65, y: 250, w: 690, h: 135, tone: 'blue', title: '최종 제출 전 10초 육안 확인 포인트', sub: '출력된 head()와 describe()를 보고 마지막 3가지만 체크', badge: 'FINAL PASS', badgeTone: 'blue', lines: ['• 1) 컬럼 목록이 지문 예시와 100% 동일한가? (예: ["pred"] 또는 ["ID", "pred"])', '• 2) 예측값이 모두 똑같은 상수(std=0)가 아니고, 분포(min/mean/max)가 원본 y와 자연스러운가?', '• 3) 디버깅용 print()를 정리하고 "최종 실행" 버튼을 한 번 더 눌러 에러 0건 확인 후 제출!'] }
              ],
              wires: [
                { id: 'zc1', d: 'M 379 125 L 435 125', style: 'ok', label: '완벽 차단', labelX: 407, labelY: 110 },
                { id: 'zc2', d: 'M 612 210 L 520 250', style: 'ok' }
              ],
              packets: [
                { wire: 'zc1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'zc2', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          },
          {
            short: 'dir() & help() 시험장 오프라인 생존술',
            badge: 'CBT 오픈북 치트키',
            badgeTone: 'blue',
            title: '인터넷이 끊긴 시험장에서도 dir()과 help()만 알면 모든 함수와 옵션을 10초 만에 찾습니다',
            body: '<p>실기 CBT 환경은 구글 검색이 차단되어 있어 <code>roc_auc_score</code>나 <code>chi2_contingency</code>, <code>ttest_ind</code>의 정확한 철자나 파라미터 이름이 가물가물할 때 당황하기 쉽습니다. 하지만 파이썬 자체에 완벽한 오프라인 매뉴얼이 내장되어 있습니다!</p><p>① <b>모듈 안의 함수 이름 검색</b>: <code>import scipy.stats as stats; print([x for x in dir(stats) if "ttest" in x])</code> → <code>ttest_1samp, ttest_ind, ttest_rel</code>이 즉시 뜹니다! <code>import sklearn.metrics as m; print([x for x in dir(m) if "auc" in x or "f1" in x])</code>로 평가지표 이름도 바로 찾습니다. ② <b>정확한 인자·반환값·예제 조회</b>: <code>help(stats.ttest_ind)</code> 또는 <code>help(stats.chi2_contingency)</code>를 실행하면 파라미터(<code>equal_var</code>, <code>alternative</code>)와 반환 순서(<code>statistic, pvalue, dof, expected</code>)까지 친절히 출력됩니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험장 필수 암기 2줄 (구글 대체)',
              text: '1) 함수 찾기: <code>print([x for x in dir(모듈) if "키워드" in x.lower()])</code><br>2) 사용법·반환순서 보기: <code>help(모듈.함수명)</code> — 이 두 줄만 알면 암기 부담이 절반으로 줄어듭니다!'
            },
            glossary: [
              {
                term: 'dir(모듈 또는 객체)',
                easy: '특정 라이브러리나 객체(DataFrame, 학습된 모델 등)가 가진 모든 함수·속성 이름을 리스트로 보여 주는 파이썬 내장 함수입니다.',
                analogy: '도구 상자를 열었을 때 안에 들어 있는 모든 드라이버·스패너 이름 목록을 한눈에 펼쳐 주는 목차입니다.',
                examTip: '회귀 모델(<code>ols().fit()</code>)에서 속성 이름이 기억 안 나면 <code>[x for x in dir(model) if "p" in x or "r" in x]</code>로 <code>params</code>, <code>pvalues</code>, <code>rsquared</code>를 바로 찾으세요!'
              },
              {
                term: 'help(함수)',
                easy: '해당 함수의 공식 독스트링(파라미터 기본값, 반환 순서, 공식 사용 예제 코드)을 화면에 그대로 출력해 줍니다.',
                analogy: '인터넷이 안 되어도 컴퓨터 안에 저장된 공식 영문 백과사전 해당 페이지를 바로 펼쳐 주는 단축키입니다.',
                examTip: '<code>ttest_ind</code>에서 <code>equal_var=True</code>가 기본인지, <code>alternative="greater"</code>의 방향이 앞그룹 > 뒷그룹인지 5초 만에 공식 확인 가능합니다!'
              }
            ],
            changes: [
              { type: 'add', text: '함수명 탐색: [x for x in dir(stats) if "chi" in x.lower()]' },
              { type: 'add', text: '파라미터·반환값 확인: help(stats.chi2_contingency) / help(model.summary)' }
            ],
            paper: '<b>파이썬 표준:</b> Python Built-in Functions — <code>dir()</code> & <code>help()</code> Interactive Offline Inspection',
            hud: [
              { label: '함수명 검색', value: '[x for x in dir(m) if ...]', level: 'good' },
              { label: '옵션·반환 확인', value: 'help(module.func)', level: 'good' },
              { label: '제출 전 정리', value: 'help() 출력문은 주석 처리', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'dh1', x: 24, y: 75, w: 225, h: 255, tone: 'amber', title: '상황: 함수/옵션이 기억 안 남', sub: 'CBT 시험장 · 인터넷 차단', badge: 'OFFLINE', badgeTone: 'amber', lines: ['• "chi2 철자가 뭐였지?"', '• "alternative가 greater인가?"', '• "ols 잔차 속성이 뭐였지?"', '• "sklearn 지표 이름이..."'] },
                { id: 'dh2', x: 298, y: 75, w: 225, h: 255, tone: 'blue', pulse: true, title: '1단계: dir() 키워드 필터', sub: '모듈/객체 내 이름 즉시 검색', badge: 'DIR()', badgeTone: 'blue', lines: ['[x for x in dir(stats)', ' if "ttest" in x.lower()]', '[x for x in dir(model)', ' if "rsq" in x or "pval" in x]'] },
                { id: 'dh3', x: 572, y: 75, w: 220, h: 255, tone: 'green', title: '2단계: help() 공식 문서', sub: '인자·기본값·반환순서 확인', badge: 'HELP()', badgeTone: 'green', lines: ['• help(stats.ttest_ind)', '• equal_var / alternative 확인', '• 반환 튜플 순서 100% 확인', '• 확인 후 help() 삭제하고 제출!'] }
              ],
              wires: [
                { id: 'dw1', d: 'M 249 202 L 298 202', style: 'warn' },
                { id: 'dw2', d: 'M 523 202 L 572 202', style: 'ok' }
              ],
              packets: [
                { wire: 'dw1', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'dw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'bda-m7',
    code: 'Stage 7',
    title: '[실기 3유형] Scipy/Statsmodels 통계 검정 30점 공략',
    color: '#4f46e5',
    lessons: [
      {
        id: 'bda-7-1-ttest-nonparam',
        unit: '7-1',
        title: 't-검정 3종(단일·독립·대응) & 정규성(Shapiro)·등분산(Levene)·비모수',
        subtitle: '실기 3유형 평균 비교 풀코스: 가정 검정부터 alternative 방향 설정과 비모수 전환까지',
        tags: [
          { text: '실기 3유형', tone: 'violet' },
          { text: 'scipy.stats', tone: 'blue' }
        ],
        goals: [
          '단일(ttest_1samp)·독립(ttest_ind)·대응(ttest_rel) t-검정의 상황별 선택과 코드 작성',
          '정규성(shapiro)과 등분산성(levene → equal_var=True/False) 사전 검정 분기 흐름 마스터',
          '단측 검정(alternative="greater"/"less")의 앞·뒤 그룹 순서와 비모수(mannwhitneyu/wilcoxon) 전환 숙달'
        ],
        legend: [
          { kind: 'data', label: '표본 데이터 입력' },
          { kind: 'meta', label: '가정 검정 분기' },
          { kind: 'ok', label: 't통계량 · p-value 판정' }
        ],
        steps: [
          {
            short: 't-검정 3종 & alternative 방향',
            badge: '3유형 핵심',
            badgeTone: 'violet',
            title: '단일·독립·대응 3가지 함수와 alternative="greater/less" 방향만 잡으면 15점 확보입니다',
            body: '<p>실기 3유형의 평균 비교는 <code>from scipy import stats</code>의 세 함수로 끝납니다: ① <b>단일표본</b>(한 집단 평균이 기준값 μ0와 다른가): <code>stats.ttest_1samp(a, popmean=70, alternative="two-sided")</code>, ② <b>독립표본</b>(서로 다른 두 집단 A vs B 평균 비교): <code>stats.ttest_ind(a, b, equal_var=True, alternative="greater")</code>, ③ <b>대응표본</b>(같은 대상의 처치 전후 Before vs After 비교): <code>stats.ttest_rel(after, before, alternative="greater")</code>.</p><p>초보자가 가장 많이 틀리는 포인트는 <b>단측 검정의 <code>alternative</code> 방향</b>입니다! SciPy는 항상 <b>첫 번째 인자 - 두 번째 인자</b> 기준입니다: <code>ttest_rel(after, before, alternative="greater")</code>는 <b>"after &gt; before(처치 후가 증가했는가)"</b>를 검정합니다! 만약 <code>(before, after)</code> 순으로 넣었다면 <code>alternative="less"</code>로 맞춰야 t-통계량 부호와 p-value가 정확히 나옵니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '지문 순서 함정 1초 방어 공식',
              text: '문제가 "투약 후(after) - 투약 전(before)의 평균 차이를 구하고, 투약 후가 감소했는지 검정하라"면 → <code>ttest_rel(after, before, alternative="less")</code>! 항상 (첫째 인자) [부등호] (둘째 인자) 순으로 읽으세요.'
            },
            glossary: [
              {
                term: '귀무가설(H0) vs 대립가설(H1) & p-value 판정',
                easy: 'H0는 "차이가 없다(현상 유지)", H1은 "차이가 있다(증명하고 싶은 주장)"이며, p-value < α(보통 0.05)이면 H0를 기각(대립가설 채택)합니다.',
                analogy: '재판에서 피고인은 무죄(H0)로 추정하고, 우연히 일어날 확률(p-value)이 5% 미만일 만큼 명백한 증거가 나오면 유죄(H1 채택)를 선고합니다.',
                examTip: '"p < 0.05 → 기각(차이 있음)", "p >= 0.05 → 채택/기각 불가(차이 없음)". "기각/채택" 한글 출력 요구를 주의하세요!'
              },
              {
                term: '독립표본(ttest_ind) vs 대응표본(ttest_rel)',
                easy: '서로 다른 두 그룹(남 vs 여, A반 vs B반) 비교는 독립표본, 같은 사람의 전·후(다이어트 전 vs 후) 짝 비교는 대응표본입니다.',
                analogy: '철수네 반과 영희네 반 성적 비교는 독립표본, 철수네 반의 중간고사 vs 기말고사 성적 비교는 대응표본입니다.',
                examTip: '대응표본은 <code>ttest_rel(after, before)</code>가 <code>ttest_1samp(after - before, 0)</code>과 수학적으로 100% 동일합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '단일: stats.ttest_1samp(x, popmean=m0, alternative="two-sided"|"greater"|"less")' },
              { type: 'add', text: '독립: stats.ttest_ind(a, b, equal_var=True|False)  |  대응: stats.ttest_rel(after, before)' }
            ],
            paper: '<b>공식 문서:</b> SciPy Statistical Functions (`scipy.stats.ttest_1samp`, `ttest_ind`, `ttest_rel`)',
            hud: [
              { label: '단일 / 독립 / 대응', value: '1samp / ind / rel', level: 'good' },
              { label: 'p < 0.05 판정', value: '귀무가설 기각 (유의함)', level: 'good' },
              { label: '단측 주의', value: '첫째 인자 기준 부등호!', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'tt_1', x: 24, y: 40, w: 235, h: 175, tone: 'blue', title: '1. 단일표본 t-검정', sub: '1개 집단 평균 vs 기준값 μ0', badge: '1SAMP', badgeTone: 'blue', lines: ['stats.ttest_1samp(', '  df["x"], popmean=70,', '  alternative="two-sided")', '• 자유도 df = n - 1'] },
                { id: 'tt_2', x: 292, y: 40, w: 235, h: 175, tone: 'violet', pulse: true, title: '2. 독립표본 t-검정', sub: '서로 다른 두 집단 A vs B', badge: 'IND', badgeTone: 'violet', lines: ['stats.ttest_ind(', '  a, b, equal_var=True,', '  alternative="greater")', '• 이분산 시 Welch(False)'] },
                { id: 'tt_3', x: 560, y: 40, w: 235, h: 175, tone: 'green', title: '3. 대응표본 t-검정', sub: '동일 대상 전/후(Before-After)', badge: 'REL', badgeTone: 'green', lines: ['stats.ttest_rel(', '  after, before,', '  alternative="less")', '• 차이(d = after - before) 검정'] },
                { id: 'alt', x: 55, y: 252, w: 710, h: 138, tone: 'amber', title: '단측/양측 검정(alternative) & p-value 판정 공식 (α = 0.05 기준)', sub: 'stat, pval = stats.ttest_...(...) → 항상 (인자1) [방향] (인자2) 기준으로 해석!', badge: 'DECISION', badgeTone: 'amber', lines: ['• 양측("two-sided"): μ1 ≠ μ2  |  우측("greater"): μ1 > μ2  |  좌측("less"): μ1 < μ2', '• 판정 규칙: pval < 0.05 → 귀무가설(H0) 기각 (통계적으로 유의한 차이 있음) / pval >= 0.05 → 기각 불가(채택)'] }
              ],
              wires: [
                { id: 'tw_1', d: 'M 141 215 L 260 252', style: 'normal' },
                { id: 'tw_2', d: 'M 410 215 L 410 252', style: 'ok' },
                { id: 'tw_3', d: 'M 677 215 L 560 252', style: 'ok' }
              ],
              packets: [
                { wire: 'tw_1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'tw_2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'tw_3', kind: 'ok', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '정규성(Shapiro)·등분산(Levene)·비모수',
            badge: '사전 가정 분기',
            badgeTone: 'blue',
            title: 'Shapiro p < 0.05이면 정규성 깨짐 → 즉시 비모수(Mann-Whitney / Wilcoxon)로 전환합니다',
            body: '<p>t-검정은 모수 검정이므로 실기 3유형에서 사전 가정 검정을 함께 묻는 경우가 많습니다. ① <b>정규성 검정</b>: <code>stats.shapiro(a)</code> — 귀무가설이 "정규분포를 따른다"이므로 <b><code>p &gt;= 0.05</code>여야 정규성 만족</b>입니다! 만약 한 집단이라도 <code>p &lt; 0.05</code>로 정규성이 깨지면 비모수 검정으로 전환합니다: 독립 2집단은 <b><code>stats.mannwhitneyu(a, b)</code></b>, 대응 2집단은 <b><code>stats.wilcoxon(after, before)</code></b>.</p><p>② <b>등분산성 검정</b>(정규성 만족한 독립 2집단): <code>stats.levene(a, b)</code>(또는 정규성 확실 시 <code>stats.bartlett(a, b)</code>) — 귀무가설이 "두 집단 분산이 같다"이므로 <b><code>p &gt;= 0.05</code>면 <code>equal_var=True</code>(Student t-test)</b>, <b><code>p &lt; 0.05</code>면 <code>equal_var=False</code>(Welch t-test)</b>를 넣습니다!</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '사전 검정(Shapiro/Levene)은 p >= 0.05가 "통과(만족)"!',
              text: 'Shapiro(H0: 정규성 O)와 Levene(H0: 등분산 O)은 p-value가 0.05 이상이어야 가정을 만족(귀무가설 채택)합니다! p < 0.05일 때 가정이 깨집니다.'
            },
            glossary: [
              {
                term: 'Shapiro-Wilk 검정 & Levene 검정',
                easy: 'Shapiro는 데이터가 정규분포인지 확인하고, Levene은 두 집단 이상의 분산(퍼짐 정도)이 같은지 확인하는 사전 검정입니다.',
                analogy: '경기를 시작하기 전 선수들 체급이 정상 범위인지(정규성)와 양 팀 체급 편차가 비슷한지(등분산성) 먼저 재는 계체량입니다.',
                examTip: '정규성 통과(p≥0.05) + 등분산 기각(p<0.05)이면 <code>ttest_ind(a, b, equal_var=False)</code>(Welch t-검정)를 호출합니다.'
              },
              {
                term: 'Mann-Whitney U & Wilcoxon 부호순위 검정',
                easy: '정규성 가정이 깨졌을 때 값 대신 "순위(등수)"로 두 집단을 비교하는 비모수 검정입니다(독립=Mann-Whitney, 대응=Wilcoxon).',
                analogy: '키(cm)가 이상치로 들쭉날쭉해서 평균을 못 쓸 때, 키 순서 등수로 두 반을 비교하는 공정한 방법입니다.',
                examTip: '3집단 이상 비모수 ANOVA 대안은 <b><code>stats.kruskal(g1, g2, g3)</code></b>(크루스칼-왈리스 검정)입니다!'
              }
            ],
            changes: [
              { type: 'add', text: '정규성(shapiro) p < 0.05 → 비모수 전환: 독립 mannwhitneyu / 대응 wilcoxon / 3집단 kruskal' },
              { type: 'add', text: '등분산(levene) p >= 0.05 → equal_var=True  |  p < 0.05 → equal_var=False (Welch)' }
            ],
            paper: '<b>참고 문서:</b> SciPy <code>shapiro</code> · <code>levene</code> · <code>mannwhitneyu</code> · <code>wilcoxon</code> · <code>kruskal</code>',
            hud: [
              { label: '정규성 통과', value: 'shapiro p >= 0.05', level: 'good' },
              { label: '이분산 t-검정', value: 'levene p<0.05 → equal_var=False', level: 'warn' },
              { label: '비모수 대안', value: 'mannwhitneyu · wilcoxon', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'sh', x: 24, y: 95, w: 205, h: 220, tone: 'blue', pulse: true, title: '1. 정규성 검정', sub: 'stats.shapiro(g)', badge: 'SHAPIRO', badgeTone: 'blue', lines: ['• H0: 정규분포를 따른다', '• p >= 0.05 → 모수 진행', '• p < 0.05 → 비모수 전환!'] },
                { id: 'lv', x: 288, y: 36, w: 235, h: 155, tone: 'green', title: '2A. 등분산 검정 (모수)', sub: 'stats.levene(a, b)', badge: 'p >= 0.05 통과', badgeTone: 'green', lines: ['• p >= 0.05: equal_var=True', '  (Student t-test)', '• p < 0.05: equal_var=False', '  (Welch t-test)'] },
                { id: 'np', x: 288, y: 225, w: 235, h: 155, tone: 'amber', title: '2B. 비모수 검정 전환', sub: '순위 기반 · 정규성 불필요', badge: 'p < 0.05 전환', badgeTone: 'amber', lines: ['• 독립 2집단: mannwhitneyu(a, b)', '• 대응 2집단: wilcoxon(a, b)', '• 독립 3집단+: kruskal(a, b, c)'] },
                { id: 'rs', x: 580, y: 95, w: 212, h: 220, tone: 'violet', title: '3. 최종 결과 출력', sub: 'stat, pval = stats. ...', badge: 'REPORT', badgeTone: 'violet', lines: ['• 검정통계량: round(stat, 3)', '• 유의확률: round(pval, 4)', '• α=0.05 기각/채택 판정'] }
              ],
              wires: [
                { id: 'sh1', d: 'M 229 165 L 288 113', style: 'ok', label: '정규 O', labelX: 258, labelY: 125 },
                { id: 'sh2', d: 'M 229 245 L 288 302', style: 'warn', label: '정규 X', labelX: 258, labelY: 290 },
                { id: 'sh3', d: 'M 523 113 L 580 165', style: 'ok' },
                { id: 'sh4', d: 'M 523 302 L 580 245', style: 'normal' }
              ],
              packets: [
                { wire: 'sh1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'sh2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'sh3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'sh4', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-7-2-chi2-anova',
        unit: '7-2',
        title: '카이제곱 검정(적합도·독립성) & 분산분석(일원·이원 ANOVA)',
        subtitle: '범주형 빈도 교차표는 chi2_contingency, 3개 이상 집단 평균 비교는 f_oneway / anova_lm으로 완벽 정복',
        tags: [
          { text: '카이제곱', tone: 'violet' },
          { text: 'ANOVA', tone: 'blue' }
        ],
        goals: [
          '카이제곱 적합도 검정(chisquare)과 독립성/동질성 검정(pd.crosstab + chi2_contingency) 구현',
          'chi2_contingency 반환값 4개(stat, pval, dof, expected)와 기대빈도 추출 패턴 암기',
          '일원 ANOVA(f_oneway)와 이원 ANOVA(ols + anova_lm, 상호작용 C(a):C(b)) 및 사후검정(Tukey HSD) 이해'
        ],
        legend: [
          { kind: 'data', label: '교차표 · 다집단 입력' },
          { kind: 'meta', label: 'χ² / F 통계량 계산' },
          { kind: 'ok', label: '기대빈도 · p-value 출력' }
        ],
        steps: [
          {
            short: '카이제곱 적합도 & 독립성 검정',
            badge: '3유형 최빈출',
            badgeTone: 'violet',
            title: 'pd.crosstab()으로 교차표를 만들고 chi2_contingency()에 넣으면 4개 답이 한 번에 나옵니다',
            body: '<p>범주형 변수의 빈도(명수·건수) 검정은 <b>카이제곱(χ²) 검정</b>입니다. ① <b>적합도 검정</b>(관측 빈도가 이론 비율과 맞는가, 예: 멘델 유전 비율 3:1): 기대빈도를 총합에 곱해 맞춘 뒤 <code>stat, pval = stats.chisquare(f_obs=[70, 30], f_exp=[75, 25])</code>로 검정합니다(<code>sum(f_obs) == sum(f_exp)</code> 필수!).</p><p>② <b>독립성 / 동질성 검정</b>(예: 성별과 구매 여부가 서로 독립인가): 먼저 <b><code>ct = pd.crosstab(df["gender"], df["buy"])</code></b>로 분할표를 만든 뒤 <b><code>stat, pval, dof, expected = stats.chi2_contingency(ct)</code></b>를 호출합니다! 실기에서는 검정통계량(<code>stat</code>), p-value(<code>pval</code>)뿐 아니라 <b>기대빈도 표(<code>expected</code>)의 특정 셀 값</b>을 묻는 소문항이 매우 자주 출제됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '2×2 분할표의 correction=True(Yates 보정) 주의!',
              text: '<code>chi2_contingency(ct)</code>는 2×2 표일 때 기본으로 <code>correction=True</code>(예이츠 연속성 보정)를 적용합니다. 지문에 "보정 없이(또는 피어슨 카이제곱)"라 적혀 있거나 교과서 수식과 맞추려면 <code>correction=False</code> 옵션을 확인하세요!'
            },
            glossary: [
              {
                term: 'chi2_contingency(ct) 4대 반환값',
                easy: '분할표를 넣으면 순서대로 (1) 카이제곱 통계량, (2) p-value, (3) 자유도 (행-1)*(열-1), (4) 기대빈도 행렬 4개를 반환합니다.',
                analogy: '교차표 하나를 넣으면 통계량·유의확률·자유도·기대빈도 4종 세트가 한꺼번에 나오는 자판기입니다.',
                examTip: '기대빈도 공식 = <code>(행 합계 × 열 합계) / 전체 총합</code>. <code>expected[0, 1]</code>처럼 인덱싱하거나 <code>int(expected[...])</code>로 뽑아 출력합니다.'
              },
              {
                term: '적합도 검정 vs 독립성 검정',
                easy: '적합도는 "1개 범주형 변수"가 기대 비율과 맞는지(자유도 k-1), 독립성은 "2개 범주형 변수"가 서로 연관이 없는지(자유도 (r-1)(c-1)) 검정합니다.',
                analogy: '주사위가 공정한지(1/6씩 나오는지) 확인하면 적합도, 성별과 커피 선호도가 관련 있는지 확인하면 독립성 검정입니다.',
                examTip: '적합도 = <code>stats.chisquare(obs, exp)</code>, 독립성/동질성 = <code>stats.chi2_contingency(ct)</code>!'
              }
            ],
            changes: [
              { type: 'add', text: '적합도: stats.chisquare(f_obs, f_exp)  (합계 일치 필수, df = k - 1)' },
              { type: 'add', text: '독립성: ct = pd.crosstab(df["a"], df["b"]); stat, p, dof, exp = stats.chi2_contingency(ct)' }
            ],
            paper: '<b>공식 문서:</b> SciPy <code>chisquare</code> & <code>chi2_contingency</code> · Pandas <code>crosstab</code>',
            hud: [
              { label: '적합도 (1변수)', value: 'stats.chisquare(obs, exp)', level: 'good' },
              { label: '독립성 (2변수)', value: 'chi2_contingency(crosstab)', level: 'good' },
              { label: '기대빈도 추출', value: '4번째 반환값 expected', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ch1', x: 24, y: 40, w: 355, h: 165, tone: 'blue', title: '1. 적합도 검정 (1개 범주 변수)', sub: '관측 빈도가 이론 비율과 일치하는가?', badge: 'CHISQUARE', badgeTone: 'blue', lines: ['obs = [70, 30]  # 총합 100', 'exp = [100*0.75, 100*0.25]  # 총합 일치!', 'stat, p = stats.chisquare(obs, exp)', '• 자유도 df = 범주 수(k) - 1'] },
                { id: 'ch2', x: 435, y: 40, w: 355, h: 165, tone: 'violet', pulse: true, title: '2. 독립성 검정 (2개 범주 교차표)', sub: 'H0: 두 범주형 변수는 서로 독립이다', badge: 'CONTINGENCY', badgeTone: 'violet', lines: ['ct = pd.crosstab(df["sex"], df["buy"])', 'stat, p, dof, exp = stats.chi2_contingency(ct)', '• 자유도 df = (행 수 - 1) × (열 수 - 1)', '• 2×2 표 보정 여부: correction=True/False'] },
                { id: 'ch3', x: 55, y: 245, w: 710, h: 145, tone: 'green', title: '실기 3유형 카이제곱 소문항 3종 세트 공략', sub: '한 세트(15점)에서 아래 3가지를 순서대로 묻는 패턴이 정석입니다', badge: '3-STEP SCORE', badgeTone: 'green', lines: ['• 소문항 1: 특정 셀의 기대빈도(expected)는? → print(round(exp[행, 열], 3))', '• 소문항 2: 카이제곱 검정통계량(stat)은? → print(round(stat, 3))', '• 소문항 3: 유의수준 0.05에서 p-value와 귀무가설 기각 여부(독립 vs 연관)는? → p < 0.05면 기각(연관 있음!)'] }
              ],
              wires: [
                { id: 'cw1', d: 'M 201 205 L 300 245', style: 'normal' },
                { id: 'cw2', d: 'M 612 205 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'cw1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'cw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '일원/이원 분산분석(ANOVA) & 사후검정',
            badge: '3집단 이상 평균 비교',
            badgeTone: 'blue',
            title: '3개 이상 집단 평균 비교에 t-검정을 반복하면 1종 오류가 폭증하므로 ANOVA(F-검정)를 씁니다',
            body: '<p>A·B·C 세 개 이상 집단의 평균이 모두 같은지(<code>H0: μA = μB = μC</code>) 한 번에 비교하는 기법이 <span class="term">분산분석(ANOVA)</span>입니다. <b>일원 ANOVA</b>(독립변수 1개, 예: 비료 종류 3종에 따른 수확량)는 <code>f_stat, pval = stats.f_oneway(g1, g2, g3)</code> 단 한 줄로 F-통계량과 p-value가 나옵니다(또는 <code>ols("y ~ C(group)", data=df).fit()</code> → <code>sm.stats.anova_lm(model)</code>).</p><p>독립 범주형 변수가 2개인 <b>이원 ANOVA</b>(예: 비료 × 물주기 + 상호작용)는 <code>statsmodels</code>를 씁니다: <code>model = ols("y ~ C(a) + C(b) + C(a):C(b)", data=df).fit()</code>(줄여서 <code>y ~ C(a)*C(b)</code>) → <b><code>sm.stats.anova_lm(model, typ=2)</code></b>로 주효과와 교호작용(상호작용)의 F값·p-value 표를 한 번에 얻습니다! ANOVA가 유의하면 어느 쌍이 다른지 <b>사후검정(Tukey HSD)</b>으로 확인합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'ols 수식에서 C(col)의 역할!',
              text: '집단 컬럼이 숫자(1, 2, 3)로 코딩되어 있을 때 <code>ols("y ~ group")</code>이라고 쓰면 연속형 회귀로 잘못 계산됩니다! 반드시 <b><code>C(group)</code></b>으로 감싸 범주형 요인(Factor)임을 명시하세요!'
            },
            glossary: [
              {
                term: 'F-통계량(집단 간 분산 / 집단 내 분산)',
                easy: '집단 평균들 사이의 차이(MSB)를 집단 내부의 자연스러운 흔들림(MSW)으로 나눈 비율입니다. F가 클수록 집단 차이가 뚜렷합니다.',
                analogy: '세 반의 평균 점수 차이(신호)가 각 반 안의 학생 점수 편차(잡음)보다 훨씬 크면 진짜 실력 차이라고 판정하는 신호 대 잡음비입니다.',
                examTip: 'ANOVA의 귀무가설 기각은 "적어도 한 쌍의 평균이 다르다"는 뜻이지 "모든 집단이 서로 다르다"는 뜻이 아닙니다!'
              },
              {
                term: '사후검정(Post-hoc · Tukey HSD)',
                easy: 'ANOVA에서 차이가 있다고 판정된 뒤, 구체적으로 A-B, B-C, A-C 중 어느 쌍이 유의하게 다른지 1종 오류를 보정해 비교하는 후속 검정입니다.',
                analogy: '전체 반에 차이가 있다는 판정이 난 뒤 "1반과 3반 사이가 진짜 차이 나는구나"를 정확히 짚어 내는 정밀 검사입니다.',
                examTip: 'Python에서는 <code>from statsmodels.stats.multicomp import pairwise_tukeyhsd</code> → <code>pairwise_tukeyhsd(df["y"], df["group"]).summary()</code>로 실행합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '일원 ANOVA: stats.f_oneway(g1, g2, g3)  (비모수 대안: stats.kruskal(g1, g2, g3))' },
              { type: 'add', text: '이원 ANOVA: model = ols("y ~ C(a)*C(b)", data=df).fit(); sm.stats.anova_lm(model)' }
            ],
            paper: '<b>공식 문서:</b> SciPy <code>f_oneway</code> & Statsmodels <code>anova_lm</code> / <code>pairwise_tukeyhsd</code>',
            hud: [
              { label: '일원 ANOVA', value: 'stats.f_oneway(g1, g2, g3)', level: 'good' },
              { label: '이원/상호작용', value: 'ols("y~C(a)*C(b)") + anova_lm', level: 'good' },
              { label: '사후검정', value: 'pairwise_tukeyhsd', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'an1', x: 24, y: 40, w: 355, h: 170, tone: 'blue', title: '1. 일원 분산분석 (One-Way ANOVA)', sub: '독립 요인 1개 · 3개 이상 집단 평균 비교', badge: 'F_ONEWAY', badgeTone: 'blue', lines: ['g1 = df[df["grp"]=="A"]["y"]', 'g2 = df[df["grp"]=="B"]["y"]', 'g3 = df[df["grp"]=="C"]["y"]', 'f_stat, pval = stats.f_oneway(g1, g2, g3)'] },
                { id: 'an2', x: 435, y: 40, w: 355, h: 170, tone: 'violet', pulse: true, title: '2. 이원 분산분석 (Two-Way ANOVA)', sub: '요인 2개 주효과 + 교호작용(C(a):C(b))', badge: 'ANOVA_LM', badgeTone: 'violet', lines: ['from statsmodels.formula.api import ols', 'import statsmodels.api as sm', 'm = ols("y ~ C(a) + C(b) + C(a):C(b)", df).fit()', 'print(sm.stats.anova_lm(m))  # F, PR(>F) 추출'] },
                { id: 'an3', x: 55, y: 248, w: 710, h: 140, tone: 'green', title: 'ANOVA 결과 해석 & 사후검정(Tukey HSD) 주의사항', sub: '정규성 깨지면 stats.kruskal(g1, g2, g3) 비모수로 즉시 대체', badge: 'POST-HOC', badgeTone: 'green', lines: ['• F = MSB(집단간 분산) / MSW(집단내 분산) → F가 크고 p < 0.05면 "적어도 한 집단 평균이 다름"', '• 사후검정: pairwise_tukeyhsd(df["y"], df["grp"], alpha=0.05) → reject=True인 쌍이 유의한 차이!', '• 숫자형 그룹 변수는 반드시 C(col)로 감싸 범주형으로 지정해야 오답을 막습니다.'] }
              ],
              wires: [
                { id: 'aw1', d: 'M 201 210 L 300 248', style: 'normal' },
                { id: 'aw2', d: 'M 612 210 L 520 248', style: 'ok' }
              ],
              packets: [
                { wire: 'aw1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'aw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-7-3-ols-regression',
        unit: '7-3',
        title: '다중선형회귀(statsmodels ols): 계수 · p-value · R² · 예측 추출 실전',
        subtitle: '실기 3유형 최신 출제 1순위: formula API 한 줄로 회귀표 전체를 뽑고 원하는 수치만 정확히 꺼내는 법',
        tags: [
          { text: 'statsmodels', tone: 'violet' },
          { text: '실기 3유형', tone: 'mint' }
        ],
        goals: [
          'statsmodels.formula.api.ols("y ~ x1 + x2 + C(cat)", data=df).fit() 문법 완벽 숙달',
          '회귀 객체 핵심 속성 6종(params · pvalues · rsquared · rsquared_adj · f_pvalue · resid) 추출',
          '신규 데이터 예측(model.predict(new_df))과 신뢰구간·잔차 제곱합·상관계수 검정 연계'
        ],
        legend: [
          { kind: 'data', label: 'Formula 회귀 적합' },
          { kind: 'meta', label: '속성(params/pvalues) 추출' },
          { kind: 'ok', label: '정확한 소수점 답안' }
        ],
        steps: [
          {
            short: 'ols() 적합 & summary() 핵심 6속성',
            badge: '최다 출제 1위',
            badgeTone: 'green',
            title: 'sklearn이 아니라 statsmodels의 ols()를 써야 p-value와 R²가 1초 만에 다 나옵니다!',
            body: '<p>Scikit-learn의 <code>LinearRegression</code>은 예측용이라 <b>p-value와 t-통계량이 안 나옵니다</b>. 실기 3유형 다중선형회귀는 무조건 <b><code>from statsmodels.formula.api import ols</code></b>를 씁니다! <code>model = ols("y ~ x1 + x2 + x3", data=df).fit()</code>을 실행하면 절편(Intercept)이 <b>자동 추가</b>되며, <code>print(model.summary())</code>로 모든 통계표가 출력됩니다.</p><p>소수점 정밀 계산을 위해 직접 꺼내 쓰는 <b>핵심 6대 속성</b>을 꼭 암기하세요: ① 회귀계수 <code>model.params</code> (특정 변수: <code>model.params["x1"]</code>), ② 각 변수의 유의확률 <code>model.pvalues</code>, ③ 결정계수 <code>model.rsquared</code> / 수정 결정계수 <code>model.rsquared_adj</code>, ④ 모형 전체 F-검정 <code>model.fvalue</code> / <code>model.f_pvalue</code>, ⑤ 잔차 <code>model.resid</code> (잔차제곱합 <code>model.ssr</code>), ⑥ 유의한 변수 개수: <code>(model.pvalues[1:] &lt; 0.05).sum()</code>(절편 제외 주의!).</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '유의한 독립변수 개수 셀 때 Intercept(절편) 제외 필수!',
              text: '<code>model.pvalues</code>의 0번 항목은 <b>Intercept(상수항)</b>입니다! "유의수준 0.05에서 유의한 독립변수의 개수는?" 문제에서는 반드시 <code>model.pvalues.drop("Intercept")</code>로 절편을 빼고 세어야 정답입니다!'
            },
            glossary: [
              {
                term: 'ols("y ~ x1 + x2", data=df).fit()',
                easy: 'R 스타일 수식(Formula)으로 다중선형회귀(최소제곱법)를 적합하고 절편(Intercept)까지 자동 포함해 주는 statsmodels 핵심 함수입니다.',
                analogy: '"y를 x1과 x2로 설명해 줘"라고 수식 한 줄만 적으면 계수·p값·R²·F검정 보고서를 통째로 뽑아 주는 통계 비서입니다.',
                examTip: '<code>sm.OLS(y, X)</code>(대문자)를 쓸 때는 절편이 자동으로 안 붙으므로 <code>sm.add_constant(X)</code>를 꼭 넣어야 하지만, 소문자 <code>ols()</code>는 절편이 자동 포함되어 훨씬 안전합니다!'
              },
              {
                term: 'model.params & model.pvalues',
                easy: 'params는 각 독립변수가 1단위 증가할 때 y가 변하는 회귀계수(기울기), pvalues는 그 계수가 0이 아닌 유의미한 영향인지(p < 0.05) 알려 주는 시리즈입니다.',
                analogy: 'params는 각 과목 공부 1시간당 오르는 점수 폭, pvalues는 그 효과가 우연이 아닌 진짜 실력 상승인지의 신뢰도입니다.',
                examTip: '회귀계수가 가장 큰 변수 찾기: <code>model.params.drop("Intercept").idxmax()</code> (절댓값 기준이면 <code>.abs().idxmax()</code>).'
              }
            ],
            changes: [
              { type: 'add', text: '적합: model = ols("y ~ x1 + x2 + C(cat)", data=df).fit(); print(model.summary())' },
              { type: 'add', text: '추출: params · pvalues(Intercept 제외!) · rsquared · rsquared_adj · resid · f_pvalue' }
            ],
            paper: '<b>공식 문서:</b> Statsmodels Formula API (`statsmodels.formula.api.ols` & `RegressionResults`)',
            hud: [
              { label: '절편 자동 포함', value: '소문자 ols("y ~ x1+x2")', level: 'good' },
              { label: '절편 제외 주의', value: '.drop("Intercept")', level: 'warn' },
              { label: '핵심 3속성', value: 'params · pvalues · rsquared', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ol1', x: 24, y: 75, w: 225, h: 255, tone: 'blue', title: '1. Formula 회귀 적합', sub: '절편(Intercept) 자동 추가!', badge: 'OLS FIT', badgeTone: 'blue', lines: ['from statsmodels.formula.api import ols', 'm = ols("y ~ x1 + x2 + C(g)",', '        data=df).fit()', 'print(m.summary())'] },
                { id: 'ol2', x: 298, y: 40, w: 235, h: 330, tone: 'violet', pulse: true, title: '2. 핵심 6대 속성 추출', sub: 'summary() 표의 정밀 float 값', badge: 'ATTRIBUTES', badgeTone: 'violet', lines: ['• m.params["x1"]  (회귀계수)', '• m.pvalues["x1"] (변수 p값)', '• m.rsquared      (결정계수 R²)', '• m.rsquared_adj  (수정 R²)', '• m.fvalue / m.f_pvalue', '• m.resid / m.ssr (잔차·오차제곱합)', '• 절편 제외: .drop("Intercept")'] },
                { id: 'ol3', x: 582, y: 75, w: 210, h: 255, tone: 'green', title: '3. 실전 소문항 답변', sub: '계수 · 유의변수 · R² 출력', badge: '15 POINTS', badgeTone: 'green', lines: ['• 가장 유의한/큰 변수 선택', '• 유의 변수만 재적합 후 R²', '• 신뢰구간: m.conf_int()', '• round(val, 3) 정확 출력'] }
              ],
              wires: [
                { id: 'ow_1', d: 'M 249 202 L 298 202', style: 'normal' },
                { id: 'ow_2', d: 'M 533 202 L 582 202', style: 'ok' }
              ],
              packets: [
                { wire: 'ow_1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'ow_2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '신규 예측 · 신뢰구간 & 상관 검정',
            badge: '심화 소문항 대비',
            badgeTone: 'blue',
            title: '학습된 ols 모델로 새 관측치 예측값·95% 신뢰구간과 피어슨 상관 p-value까지 한 번에!',
            body: '<p>최근 실기 3유형에서는 다중회귀 적합 후 <b>"x1=10, x2=5일 때 예측값(또는 95% 신뢰구간 하한/상한)을 구하라"</b> 또는 <b>"Train으로 적합하고 Test의 RMSE/R²를 구하라"</b>는 응용 소문항이 나옵니다. 신규 1건 예측은 DataFrame으로 만들어 넣으면 됩니다: <code>new_df = pd.DataFrame({"x1": [10], "x2": [5]})</code> → 예측값 <code>pred = model.predict(new_df)</code>, 95% 신뢰/예측구간은 <b><code>sf = model.get_prediction(new_df).summary_frame(alpha=0.05)</code></b>에서 <code>sf["mean"]</code>, <code>sf["mean_ci_lower"]</code>(신뢰구간), <code>sf["obs_ci_lower"]</code>(예측구간)로 즉시 뽑습니다!</p><p>또한 두 연속형 변수의 상관계수와 유의확률을 묻는 소문항은 <b><code>r, pval = stats.pearsonr(df["x"], df["y"])</code></b>(비모수는 <code>stats.spearmanr</code>) 한 줄로 끝납니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '신뢰구간(mean_ci) vs 예측구간(obs_ci) 구분!',
              text: '<code>get_prediction(new_df).summary_frame(alpha=0.05)</code> 표에서 <b>평균의 95% 신뢰구간</b>은 <code>mean_ci_lower / upper</code>, <b>개별 관측치의 95% 예측구간</b>은 <code>obs_ci_lower / upper</code>입니다!'
            },
            glossary: [
              {
                term: 'get_prediction().summary_frame()',
                easy: '회귀 모델에 새 입력값을 넣었을 때 점예측(mean), 평균 신뢰구간(mean_ci), 개별 예측구간(obs_ci)을 표로 한 번에 계산해 줍니다.',
                analogy: '내년 집값 예상치(mean)와 더불어 "평균 시세 범위(신뢰구간)"와 "특정 집 1채의 가격 범위(예측구간)"를 함께 뽑아 주는 기능입니다.',
                examTip: '회귀 계수 자체의 95% 신뢰구간은 <code>model.conf_int(alpha=0.05)</code>로 구합니다(예측 신뢰구간과 구분하세요!).'
              },
              {
                term: 'stats.pearsonr(x, y)',
                easy: '두 연속 변수의 피어슨 상관계수(r)와 "상관계수가 0이다(H0)"에 대한 양측 p-value를 동시에 반환하는 함수입니다.',
                analogy: 'Pandas <code>df.corr()</code>는 상관계수만 알려 주지만, <code>pearsonr</code>은 그 상관이 우연인지 아닌지(p-value)까지 판정해 줍니다.',
                examTip: '결측치(NaN)가 있으면 에러가 나므로 <code>df[["x", "y"]].dropna()</code> 후 호출하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '신규 예측/구간: model.get_prediction(new_df).summary_frame(alpha=0.05)' },
              { type: 'add', text: '계수 95% 신뢰구간: model.conf_int()  |  상관 검정: stats.pearsonr(x, y)' }
            ],
            paper: '<b>공식 문서:</b> Statsmodels <code>get_prediction</code> & <code>conf_int</code> · SciPy <code>pearsonr</code>',
            hud: [
              { label: '신규 예측', value: 'model.predict(new_df)', level: 'good' },
              { label: '예측/신뢰구간', value: 'get_prediction().summary_frame()', level: 'good' },
              { label: '상관 + p값', value: 'stats.pearsonr(x, y)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'pr_1', x: 24, y: 40, w: 355, h: 165, tone: 'blue', title: '1. 신규 관측치 예측 & 구간 추정', sub: 'new_df = pd.DataFrame({"x1":[10], "x2":[5]})', badge: 'PREDICT', badgeTone: 'blue', lines: ['• 점예측: model.predict(new_df)', '• 구간표: sf = model.get_prediction(new_df)', '          .summary_frame(alpha=0.05)', '• mean_ci(신뢰구간) vs obs_ci(예측구간)'] },
                { id: 'pr_2', x: 435, y: 40, w: 355, h: 165, tone: 'violet', title: '2. 계수 신뢰구간 & 잔차 검정', sub: '모형 진단 및 Test셋 회귀 평가 연계', badge: 'INTERVAL', badgeTone: 'violet', lines: ['• 계수 95% 신뢰구간: model.conf_int()', '• Test셋 잔차제곱합: ((y_test - pred)**2).sum()', '• Test R²: r2_score(y_test, model.predict(test))'] },
                { id: 'pr_3', x: 55, y: 245, w: 710, h: 145, tone: 'green', pulse: true, title: '3. 상관계수 유의성 검정 & 다중공선성(VIF) 1줄 확인', sub: '3유형 소문항 단골: 상관 p-value · VIF 최댓값 변수 찾기', badge: 'EXTRA SCORE', badgeTone: 'green', lines: ['• 피어슨 상관 검정: r, pval = stats.pearsonr(df["x"], df["y"])  (비모수: stats.spearmanr)', '• VIF 확인: from statsmodels.stats.outliers_influence import variance_inflation_factor', '• 참고: 독립변수 간 상관계수 행렬(df.corr())에서 절댓값이 가장 큰 쌍을 찾는 문제도 빈출!'] }
              ],
              wires: [
                { id: 'pw1', d: 'M 201 205 L 300 245', style: 'normal' },
                { id: 'pw2', d: 'M 612 205 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'pw1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'pw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-7-4-logit-oddsratio',
        unit: '7-4',
        title: '로지스틱 회귀(statsmodels logit): 오즈비 · 우도비 검정 · 오분류율 실전',
        subtitle: '실기 3유형 최고난도 킬러 완벽 정복: np.exp(params), llr/llr_pvalue, 잔차이탈도, 예측 오분류율까지',
        tags: [
          { text: '3유형 킬러', tone: 'violet' },
          { text: '오즈비·logit', tone: 'mint' }
        ],
        goals: [
          'statsmodels.formula.api.logit("y ~ x1 + x2", data=df).fit() 적합과 오즈비(np.exp(model.params)) 계산',
          '우도비 검정 통계량(llr = -2*(llnull - llf)), p-value(llr_pvalue), 잔차이탈도(-2 * model.llf) 공식 암기',
          '로지스틱 예측 확률(model.predict(test))을 임계치 0.5로 분류해 오분류율(1 - accuracy) 산출'
        ],
        legend: [
          { kind: 'data', label: '이진 타깃(0/1) 적합' },
          { kind: 'meta', label: 'exp(β) · llf/llr 계산' },
          { kind: 'ok', label: '오즈비·오분류율 완성' }
        ],
        steps: [
          {
            short: 'logit() 적합 & 오즈비(Odds Ratio)',
            badge: '3유형 최신 최빈출',
            badgeTone: 'violet',
            title: '계수(params) 그대로 내면 오답! "오즈비"를 물으면 반드시 np.exp(model.params)를 취하세요',
            body: '<p>이진 타깃(0/1, 예: 생존 여부, 질병 발생, 이탈 여부)의 통계적 유의성과 오즈비를 묻는 문제는 <b><code>from statsmodels.formula.api import logit</code></b>으로 풉니다: <code>model = logit("y ~ x1 + x2 + C(sex)", data=df).fit()</code>. (반드시 y는 <b>0과 1의 정수/실수</b>여야 합니다!)</p><p>3유형에서 100% 출제되는 소문항이 <span class="term">오즈비(Odds Ratio)</span>입니다. <code>model.params["x1"]</code>은 로그 오즈(Log-Odds) 기울기이므로, x1이 <b>1단위 증가할 때의 오즈비</b>는 반드시 <b><code>np.exp(model.params["x1"])</code></b>로 변환해야 합니다! 만약 문제가 "x1이 <b>3단위</b> 증가할 때 오즈비는?"라고 응용하면 <b><code>np.exp(model.params["x1"] * 3)</code></b>으로 지수 안에 3을 곱해 계산합니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '오즈비 1단위 vs k단위 공식 & 유의성 확인',
              text: '• 1단위 증가 오즈비 = <code>np.exp(beta)</code><br>• k단위 증가 오즈비 = <code>np.exp(beta * k)</code><br>• 오즈비 > 1이면 발생 가능성 증가, < 1이면 감소, = 1이면 영향 없음!'
            },
            glossary: [
              {
                term: 'logit("y ~ x1 + x2", data=df).fit()',
                easy: '이진 결과(0/1)에 대해 최대우도추정(MLE)으로 로지스틱 회귀를 적합해 계수·z통계량·p값·로그우도(llf)를 모두 계산하는 함수입니다.',
                analogy: '연속형 예측에 ols()가 있다면, 합격/불합격·생존/사망 통계 검정에는 짝꿍 logit()이 있습니다.',
                examTip: '범주형 변수는 <code>C(col)</code>로 감싸고, 타깃 y가 "Yes"/"No"면 먼저 <code>(y=="Yes").astype(int)</code>로 0/1 변환하세요.'
              },
              {
                term: '오즈비(Odds Ratio = exp(β))',
                easy: '다른 변수가 고정된 상태에서 특정 변수 X가 1단위 늘어날 때 사건 발생 오즈(p/(1-p))가 몇 배 변하는지 나타냅니다.',
                analogy: '흡연 여부의 회귀계수가 0.693이면 <code>exp(0.693) = 2.0</code> → 흡연 시 발병 오즈가 2배 높아진다는 뜻입니다.',
                examTip: '지문이 "회귀계수"를 묻는지 "오즈비"를 묻는지 끝까지 읽으세요! 계수는 <code>model.params</code>, 오즈비는 <code>np.exp(model.params)</code>입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '적합: model = logit("y ~ x1 + x2", data=train).fit()  (y는 0/1 정수 필수)' },
              { type: 'add', text: '오즈비: 1단위 = np.exp(model.params["x1"])  |  k단위 = np.exp(model.params["x1"] * k)' }
            ],
            paper: '<b>공식 문서:</b> Statsmodels Discrete Choice Models (`statsmodels.formula.api.logit` & `BinaryResults`)',
            hud: [
              { label: '1단위 오즈비', value: 'np.exp(model.params["x"])', level: 'good' },
              { label: 'k단위 오즈비', value: 'np.exp(beta * k)', level: 'warn' },
              { label: '타깃 조건', value: 'y는 반드시 0 / 1 정수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'lo1', x: 24, y: 75, w: 225, h: 255, tone: 'blue', title: '1. logit 모형 적합', sub: 'statsmodels.formula.api.logit', badge: 'MLE FIT', badgeTone: 'blue', lines: ['from statsmodels.formula.api import logit', 'm = logit("y ~ x1 + x2",', '          data=train).fit()', '• y는 반드시 0 또는 1!', '• m.summary() 전체 확인'] },
                { id: 'lo2', x: 298, y: 75, w: 225, h: 255, tone: 'violet', pulse: true, title: '2. 계수 → 오즈비 변환', sub: '로그 오즈를 배율(OR)로 복원', badge: 'ODDS RATIO', badgeTone: 'violet', lines: ['• 로그오즈 계수: b = m.params["x1"]', '• 1단위 오즈비: np.exp(b)', '• k단위 오즈비: np.exp(b * k)', '• 유의성: m.pvalues["x1"] < 0.05'] },
                { id: 'lo3', x: 572, y: 75, w: 220, h: 255, tone: 'green', title: '3. 오즈비 비즈니스 해석', sub: '1.0을 기준으로 증감 판정', badge: 'INTERPRET', badgeTone: 'green', lines: ['• OR > 1: 발생 오즈 증가', '• OR = 1: 영향 없음 (β=0)', '• OR < 1: 발생 오즈 감소', '• 예: OR=1.25 → 25% 증가'] }
              ],
              wires: [
                { id: 'lw_1', d: 'M 249 202 L 298 202', style: 'normal' },
                { id: 'lw_2', d: 'M 523 202 L 572 202', style: 'ok', label: 'np.exp()', labelX: 547, labelY: 186 }
              ],
              packets: [
                { wire: 'lw_1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'lw_2', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          },
          {
            short: '우도비 검정(llr) · 이탈도 & 오분류율',
            badge: '고난도 30점 완성',
            badgeTone: 'green',
            title: '로그우도(llf), 잔차이탈도(-2×llf), 우도비(llr), 그리고 Test 오분류율까지 4줄 완결!',
            body: '<p>로지스틱 회귀의 고급 소문항 3종도 <code>logit().fit()</code> 객체에 이미 다 계산되어 있습니다! ① <b>로그우도(Log-Likelihood)</b>: <code>model.llf</code>, <b>잔차 이탈도(Residual Deviance)</b> = <b><code>-2 * model.llf</code></b> (<code>glm(..., family=sm.families.Binomial()).fit().deviance</code>와 동일!). ② <b>우도비 검정(Likelihood Ratio Test)</b>: 영모형(절편만) 대비 전체 모형 유의성 통계량 <b><code>model.llr</code></b> (= <code>-2 * (model.llnull - model.llf)</code>)와 유의확률 <b><code>model.llr_pvalue</code></b> (유사 결정계수는 <code>model.prsquared</code>).</p><p>③ <b>평가 데이터 오분류율(Error Rate)</b>: <code>prob = model.predict(test)</code>는 이미 0~1 확률이므로, 임계치 0.5 기준 분류는 <code>pred = (prob &gt;= 0.5).astype(int)</code> → <b>오분류율 = <code>(pred != test["y"]).mean()</code></b> (= <code>1 - accuracy_score(test["y"], pred)</code>)로 단 2줄 만에 정확히 완성됩니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실기 3유형 로지스틱 고급 속성 5대 치트키',
              text: '<code>model.llf</code>(로그우도) · <code>-2 * model.llf</code>(잔차이탈도) · <code>model.llr</code>(우도비 통계량) · <code>model.llr_pvalue</code>(우도비 p값) · <code>(pred != y_test).mean()</code>(오분류율)!'
            },
            glossary: [
              {
                term: '로그우도(llf) & 잔차 이탈도(-2 * llf)',
                easy: '로그우도는 모델이 실제 데이터를 얼마나 잘 설명하는지 나타내는 음수 값(0에 가까울수록 우수)이고, 여기에 -2를 곱한 양수가 잔차 이탈도(Deviance, 작을수록 우수)입니다.',
                analogy: '선형회귀의 오차제곱합(SSE)처럼, 로지스틱 회귀에서 모델이 못 맞춘 오차 크기를 재는 척도가 잔차 이탈도입니다.',
                examTip: '두 중첩 모형(변수 적은 m1 vs 변수 많은 m2) 비교 우도비 통계량은 <code>-2 * (m1.llf - m2.llf)</code>이며, 카이제곱 분포(자유도 = 추가 변수 수)로 p-value를 구합니다!'
              },
              {
                term: '오분류율(Error Rate)',
                easy: '전체 평가 데이터 중 모델이 틀리게 예측한 비율(= 1 - 정확도 = (FP + FN) / N)입니다.',
                analogy: '100문제 중 85개 맞히면 정확도 0.85, 틀린 15개 비율인 0.15가 오분류율입니다.',
                examTip: '정확도(Accuracy)를 물었는지 오분류율(1 - Accuracy)을 물었는지 문제 마지막 줄을 반드시 두 번 확인하세요!'
              }
            ],
            changes: [
              { type: 'add', text: '로그우도/이탈도: model.llf / -2 * model.llf  |  우도비 검정: model.llr, model.llr_pvalue' },
              { type: 'add', text: '오분류율: pred = (model.predict(test) >= 0.5).astype(int); err = (pred != test["y"]).mean()' }
            ],
            paper: '<b>참고 문서:</b> Statsmodels <code>BinaryResults</code> (`llf`, `llnull`, `llr`, `llr_pvalue`, `prsquared`) & GLM Binomial',
            hud: [
              { label: '잔차 이탈도', value: '-2 * model.llf (작을수록↑)', level: 'good' },
              { label: '우도비 검정', value: 'model.llr · llr_pvalue', level: 'good' },
              { label: '오분류율', value: '1 - accuracy (틀린 비율)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'll1', x: 24, y: 40, w: 355, h: 170, tone: 'violet', title: '1. 우도 · 이탈도 · 우도비 검정', sub: '로지스틱 모형 적합도(Goodness-of-Fit)', badge: 'LLR TEST', badgeTone: 'violet', lines: ['• 로그우도: model.llf  (영모형: model.llnull)', '• 잔차 이탈도: -2 * model.llf', '• 우도비 통계량: model.llr = -2*(llnull - llf)', '• 우도비 p값: model.llr_pvalue  |  McFadden R²: prsquared'] },
                { id: 'll2', x: 435, y: 40, w: 355, h: 170, tone: 'green', pulse: true, title: '2. 평가셋 확률 예측 & 오분류율', sub: 'train으로 fit → test로 예측·채점', badge: 'ERROR RATE', badgeTone: 'green', lines: ['prob = model.predict(test)  # 0~1 확률 반환', 'pred = (prob >= 0.5).astype(int)', 'acc = (pred == test["y"]).mean()', 'err = 1 - acc  # 또는 (pred != test["y"]).mean()'] },
                { id: 'll3', x: 55, y: 248, w: 710, h: 140, tone: 'blue', title: '실기 3유형 최종 30점 만점 체크리스트 (전 유형 공통)', sub: '계산 다 맞고도 반올림·단위 실수로 5점씩 깎이는 실수 원천 차단', badge: 'FULL 30 PTS', badgeTone: 'blue', lines: ['1. 지문 확인: "소수점 넷째 자리에서 반올림" → round(x, 3)  |  "소수점 셋째 자리까지 출력" → round(x, 3)', '2. 지문 확인: "정확도" vs "오분류율(1-acc)"  |  "회귀계수(β)" vs "오즈비(exp(β))"  |  "단측" vs "양측"', '3. 실험실 3번에서 t-검정 · 카이제곱 · ANOVA p-value 판정과 scipy 함수를 직접 클릭해 완주하세요!'] }
              ],
              wires: [
                { id: 'lr_w1', d: 'M 201 210 L 300 248', style: 'normal' },
                { id: 'lr_w2', d: 'M 612 210 L 520 248', style: 'ok' }
              ],
              packets: [
                { wire: 'lr_w1', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'lr_w2', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      }
    ]
  }
];
