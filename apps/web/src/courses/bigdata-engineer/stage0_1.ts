import type { CourseModule } from '@diagram-hub/shared';

export const bigdataStage0_1: CourseModule[] = [
  {
    id: 'bda-m0',
    code: 'Stage 0',
    title: '시험 전략 & 생초보 용어 워밍업',
    color: '#0284c7',
    lessons: [
      {
        id: 'bda-0-1-exam-strategy',
        unit: '0-1',
        title: '필기 4과목 · 실기 작업형 3유형 합격 구조 완전 해부',
        subtitle: '과락 40점 · 평균 60점 규칙과 실기 CBT 180분(30+40+30점)에서 가장 효율적으로 합격점을 채우는 전략',
        tags: [
          { text: '합격 전략', tone: 'blue' },
          { text: 'K-DATA 공식', tone: 'mint' }
        ],
        goals: [
          '필기 4과목(80문항, 120분)의 과락 40점·평균 60점 합격 기준 파악',
          '실기 작업형 CBT(180분) 1·2·3유형 배점 구조(30+40+30점)와 시간 배분 설계',
          '초보자가 2유형(40점)을 안전판으로 삼아 60점 이상을 확정 짓는 공략법 이해'
        ],
        legend: [
          { kind: 'data', label: '시험 입력·과목 흐름' },
          { kind: 'ok', label: '합격선 확보 경로' },
          { kind: 'warn', label: '과락·감점 주의 구간' }
        ],
        steps: [
          {
            short: '필기 4과목 & 과락 규칙',
            badge: '필기 80문항',
            badgeTone: 'blue',
            title: '평균 60점을 넘어도 한 과목이라도 40점 미만이면 즉시 불합격입니다',
            body: '<p>빅데이터분석기사 필기는 한국데이터산업진흥원(K-DATA)이 주관하며, 총 <b>4과목 × 20문항 = 80문항(120분)</b> 객관식 4지선다로 치러집니다. 합격 기준은 <b>전 과목 평균 60점 이상(48문항 이상)</b>이면서 동시에 <span class="term">과락 기준</span>인 <b>매 과목 40점 이상(8문항 이상)</b>을 모두 충족해야 합니다.</p><p>비전공자 초보자가 가장 많이 떨어지는 구간은 통계·수식이 몰린 <b>2과목(탐색)</b>과 <b>3과목(모델링)</b>입니다. 1과목(기획)과 4과목(결과 해석)에서 75점 이상을 확보해 평균을 끌어올리고, 2·3과목은 핵심 기출 개념으로 안정적 60점을 방어하는 전략이 가장 효율적입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '필기 최단기 합격 공식',
              text: '1과목(기획)과 4과목(평가지표)은 암기 대비 점수 회수가 빠릅니다. 반대로 2·3과목은 개념 용어만 정확히 구분해도 과락을 100% 피할 수 있습니다.'
            },
            glossary: [
              {
                term: '과락(Subject Fail Cutoff)',
                easy: '전체 평균이 합격선(60점)을 넘더라도 특정 한 과목이 40점(20문항 중 8문항) 미만이면 탈락하는 제도입니다.',
                analogy: '국·영·수 평균이 80점이어도 수학이 35점이면 불합격 처리되는 대학 최저 등급 조건과 같습니다.',
                examTip: '4과목 중 약한 과목 1개를 포기하지 말고, 모든 과목에서 최소 10문항(50점) 이상 맞추는 안전 마진을 확보하세요.'
              },
              {
                term: 'K-DATA(한국데이터산업진흥원)',
                easy: '빅데이터분석기사·ADP·SQLP·DAP 등 국내 핵심 데이터 국가기술/국가공인 자격을 주관하는 공공기관입니다.',
                analogy: '운전면허를 도로교통공단이 관리하듯, 데이터 자격증의 출제·채점을 총괄하는 공식 본부입니다.',
                examTip: '출제기준과 공식 수험 환경(Python/R 라이브러리 버전)은 항상 K-DATA 데이터자격검정 공지사항이 최우선 기준입니다.'
              },
              {
                term: 'CBT(Computer Based Test)',
                easy: '종이 시험지 대신 시험장 컴퓨터 화면에서 코드를 작성·실행해 답안을 제출하는 평가 방식입니다.',
                analogy: '연습장에 코드만 적는 시험이 아니라, 실제 파이썬 실행기에서 결과를 확인하고 제출하는 온라인 코딩 테스트입니다.',
                examTip: '실기 시험장은 인터넷이 차단되므로 <code>dir()</code>과 <code>help()</code>로 함수 사용법을 직접 조회하는 습관이 필수입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1~4과목 각 20문항(총 80문항, 120분), 평균 60점 이상 + 과목별 40점 이상 필수' },
              { type: 'mod', text: '1·4과목 고득점(75+) + 2·3과목 안정 방어(60+) 배분 전략 수립' }
            ],
            paper: '<b>공식 기준:</b> 한국데이터산업진흥원(K-DATA), <i>빅데이터분석기사 출제기준 (2024~2026)</i>',
            hud: [
              { label: '필기 문항', value: '4과목 · 80문항 (120분)', level: 'neutral' },
              { label: '합격 조건', value: '평균 60↑ · 과목 40↑', level: 'good' },
              { label: '주요 과락 주의', value: '2과목(통계) · 3과목(ML)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 22, y: 40, w: 170, h: 175, tone: 'blue', title: '1과목 · 분석 기획', sub: '20문항 · 암기/개념', badge: '75점 목표', badgeTone: 'blue', lines: ['• 5V · 위기요인', '• KDD / CRISP-DM', '• 분석 거버넌스'] },
                { id: 's2', x: 222, y: 40, w: 170, h: 175, tone: 'amber', title: '2과목 · 데이터 탐색', sub: '20문항 · 전처리/통계', badge: '과락 주의', badgeTone: 'amber', lines: ['• 결측 · 이상치', '• 인코딩 · PCA', '• 확률분포 · 검정'] },
                { id: 's3', x: 422, y: 40, w: 170, h: 175, tone: 'violet', title: '3과목 · 모델링', sub: '20문항 · ML/DL', badge: '핵심 비중', badgeTone: 'violet', lines: ['• 회귀 · 트리 · SVM', '• 배깅/부스팅 앙상블', '• 군집 · 딥러닝'] },
                { id: 's4', x: 622, y: 40, w: 170, h: 175, tone: 'green', title: '4과목 · 결과 해석', sub: '20문항 · 평가지표', badge: '75점 목표', badgeTone: 'green', lines: ['• 혼동행렬 · ROC', '• RMSE · 교차검증', '• 시각화 · 모니터링'] },
                { id: 'gate', x: 140, y: 265, w: 540, h: 125, tone: 'green', pulse: true, title: '필기 최종 합격 판정 게이트', sub: 'AND 조건: (4과목 평균 >= 60점) AND (모든 과목 >= 40점)', badge: 'PASS >= 60', badgeTone: 'green', lines: ['• 총 80문항 중 48문항 이상 정답 + 매 과목 8문항 이상 정답', '• 필기 합격 후 2년간 실기 응시 자격 유지'] }
              ],
              wires: [
                { id: 'w1', d: 'M 107 215 L 250 265', style: 'ok' },
                { id: 'w2', d: 'M 307 215 L 360 265', style: 'warn' },
                { id: 'w3', d: 'M 507 215 L 460 265', style: 'normal' },
                { id: 'w4', d: 'M 707 215 L 570 265', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.35 },
                { wire: 'w3', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '실기 1·2·3유형 100점 전략',
            badge: '실기 CBT 180분',
            badgeTone: 'green',
            title: '실기 2유형(40점)을 만점 템플릿으로 고정하면 합격이 눈앞에 옵니다',
            body: '<p>실기는 단답형이 폐지되고 <b>100% 작업형 코딩(Python 또는 R, 180분)</b>으로 진행되며, 과락 없이 <b>총점 60점 이상</b>이면 합격입니다. 배점은 <span class="term">작업형 제1유형</span>(Pandas 전처리 3문항 × 10점 = 30점), <span class="term">작업형 제2유형</span>(머신러닝 예측 1문항 = 40점), <span class="term">작업형 제3유형</span>(통계 가설검정·회귀 2세트 × 15점 = 30점)으로 구성됩니다.</p><p>핵심 전략은 정형화된 <b>2유형(40점)</b>에서 안정적인 <code>RandomForest</code> 표준 파이프라인으로 35~40점을 먼저 확보하고, 1유형에서 2문항(20점) + 3유형에서 15~20점을 더해 <b>75점 이상 여유 합격</b>을 노리는 것입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '180분 실전 시간 배분 추천',
              text: '1유형(40분) → 2유형(60분, 결과 CSV 검증 포함) → 3유형(50분) → 전체 검산 및 print/제출 파일 최종 확인(30분) 순서가 가장 안전합니다.'
            },
            glossary: [
              {
                term: '작업형 제2유형(40점 예측 과제)',
                easy: '훈련 데이터(train)로 머신러닝 모델을 학습시켜 평가 데이터(test)의 정답을 예측해 CSV 파일로 제출하는 문제입니다.',
                analogy: '기출문제집으로 공부한 뒤 모의고사 답안지(OMR 카드)를 형식에 맞춰 정확히 마킹해 제출하는 것과 같습니다.',
                examTip: '모델 성능보다 제출 CSV의 컬럼명·행 개수·결측치(NaN) 유무 검증이 1순위입니다. 형식이 틀리면 0점 처리됩니다.'
              },
              {
                term: '작업형 제3유형(30점 통계 검정)',
                easy: '주어진 데이터로 t-검정·카이제곱·ANOVA·회귀분석을 수행하고 통계량·p-value·오즈비 등을 소수점 기준에 맞춰 출력하는 유형입니다.',
                analogy: '실험 데이터를 통계 계산기(scipy/statsmodels)에 넣고 "이 차이가 우연인지 진짜인지" 판정 보고서를 내는 작업입니다.',
                examTip: '반올림 자릿수(예: 소수점 셋째 자리 <code>round(val, 3)</code>)와 단측/양측 검정(<code>alternative</code>) 옵션을 반드시 문제 지문에서 확인하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '1유형(30점 · Pandas) + 2유형(40점 · ML 예측) + 3유형(30점 · 통계 검정)' },
              { type: 'add', text: '과락 없음 · 총점 60점 이상 합격 (단, 2유형 제출 형식 오류 시 0점 주의)' }
            ],
            paper: '<b>실기 안내:</b> K-DATA 빅데이터분석기사 실기 작업형 Python 환경 가이드 (pandas · scikit-learn · scipy · statsmodels)',
            hud: [
              { label: '시험 시간', value: 'CBT 180분 (3시간)', level: 'neutral' },
              { label: '합격 기준', value: '총 60점 이상 (과락 X)', level: 'good' },
              { label: '최고 가성비', value: '2유형 40점 표준 템플릿', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 40, w: 230, h: 195, tone: 'amber', title: '1유형 · 데이터 전처리', sub: '30점 (3문항 × 10점)', badge: '40분 배정', badgeTone: 'amber', lines: ['• Pandas 필터/정렬', '• 결측치 · IQR 이상치', '• groupby · 날짜/문자열', '• 단일 숫자 결과 출력'] },
                { id: 't2', x: 295, y: 40, w: 230, h: 195, tone: 'green', pulse: true, title: '2유형 · ML 모델링 예측', sub: '40점 (1문항 · 핵심 안전판)', badge: '60분 배정', badgeTone: 'green', lines: ['• 분류(ROC-AUC/F1)', '• 회귀(RMSE/R2)', '• RandomForest 표준화', '• result.csv 파일 저장'] },
                { id: 't3', x: 564, y: 40, w: 228, h: 195, tone: 'violet', title: '3유형 · 통계 가설검정', sub: '30점 (2세트 × 15점)', badge: '50분 배정', badgeTone: 'violet', lines: ['• t-검정 · 카이제곱 · ANOVA', '• ols 선형회귀 · logit', '• 통계량 / p-value / 오즈비', '• 소수점 반올림 정밀 출력'] },
                { id: 'pass', x: 110, y: 278, w: 600, h: 115, tone: 'blue', title: '실기 최종 채점 (합계 60점 이상 합격 + 최종 검산 30분)', sub: '목표 시나리오: 1유형(20~30) + 2유형(35~40) + 3유형(20~30) = 75~100점', badge: 'TARGET 75+', badgeTone: 'blue', lines: ['• 2유형 CSV 파일명·컬럼명·행 수·NaN 여부 필수 점검 · 1/3유형 반올림 조건 재확인'] }
              ],
              wires: [
                { id: 'r1', d: 'M 139 235 L 250 278', style: 'warn', label: '30점', labelX: 165, labelY: 260 },
                { id: 'r2', d: 'M 410 235 L 410 278', style: 'ok', label: '40점', labelX: 438, labelY: 260 },
                { id: 'r3', d: 'M 681 235 L 570 278', style: 'normal', label: '30점', labelX: 650, labelY: 260 }
              ],
              packets: [
                { wire: 'r1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'r2', kind: 'ok', count: 3, speed: 0.5 },
                { wire: 'r3', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-0-2-data-scales',
        unit: '0-2',
        title: '데이터 유형(정형·반정형·비정형)과 통계 4대 척도',
        subtitle: '숫자로 적혀 있어도 평균을 내면 안 되는 이유: 명목·서열·등간·비율 척도 완벽 구분',
        tags: [
          { text: '필기 단골', tone: 'blue' },
          { text: '통계 기초', tone: 'mint' }
        ],
        goals: [
          '정형·반정형·비정형 데이터의 저장 형태와 대표 예시 구분',
          '질적(명목·서열)과 양적(등간·비율) 4대 척도의 절대영점·연산 가능 범위 이해',
          '척도에 따라 올바른 전처리(인코딩 vs 스케일링)와 통계 기법을 연결'
        ],
        legend: [
          { kind: 'data', label: '질적(범주형) 데이터' },
          { kind: 'ok', label: '양적(수치형) 데이터' },
          { kind: 'meta', label: '스키마·척도 메타정보' }
        ],
        steps: [
          {
            short: '정형 · 반정형 · 비정형',
            badge: '데이터 형태',
            badgeTone: 'blue',
            title: '고정된 표(스키마)가 있느냐 없느냐에 따라 저장·분석 도구가 달라집니다',
            body: '<p>빅데이터는 구조화 정도에 따라 세 가지로 나뉩니다. <span class="term">정형 데이터(Structured)</span>는 관계형 DB(RDBMS)나 CSV처럼 행과 열의 스키마가 엄격히 고정된 데이터입니다. <span class="term">반정형 데이터(Semi-structured)</span>는 표 형태는 아니지만 JSON·XML·HTML·서버 로그처럼 태그나 키-값(Key-Value)으로 스키마 메타데이터가 데이터 내부에 함께 들어 있습니다.</p><p><span class="term">비정형 데이터(Unstructured)</span>는 텍스트(SNS 글), 이미지, 음성, 동영상처럼 정해진 구조가 없어 자연어 처리(NLP)나 딥러닝(CNN)으로 특징을 추출해야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험장 1초 구분법',
              text: 'JSON·XML·HTML·웹 로그는 고정 테이블이 아니므로 정형이 아니라 반드시 "반정형"입니다. 필기 1과목 단골 함정입니다!'
            },
            glossary: [
              {
                term: '스키마(Schema)',
                easy: '데이터가 어떤 컬럼 이름과 자료형(숫자·문자·날짜)으로 저장되어야 하는지 정해 놓은 설계도입니다.',
                analogy: '이력서 양식에 "이름(문자), 생년월일(날짜), 경력(숫자)" 칸이 미리 그려져 있는 것과 같습니다.',
                examTip: '정형은 스키마가 DB에 고정, 반정형은 데이터 안에 태그/키로 내장, 비정형은 스키마 없음으로 외우세요.'
              },
              {
                term: '반정형 데이터(Semi-structured)',
                easy: '고정된 행·열 표는 아니지만 JSON·XML 태그처럼 구조 정보를 스스로 품고 있는 데이터입니다.',
                analogy: '정해진 양식지는 없지만 항목마다 "이름: 홍길동, 취미: 등산"처럼 라벨 스티커를 붙여 둔 메모입니다.',
                examTip: 'NoSQL(MongoDB), API 응답 JSON, HTML, 센서 로그가 대표 예시로 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '정형(RDB·CSV·Excel) → SQL/Pandas 즉시 집계 가능' },
              { type: 'add', text: '반정형(JSON·XML·로그) → 파싱(Parsing) 후 정형화 또는 NoSQL 저장' },
              { type: 'add', text: '비정형(텍스트·영상·음성) → 토큰화·임베딩·딥러닝 특징 추출 필요' }
            ],
            paper: '<b>참고 문헌:</b> K-DATA, <i>빅데이터분석기사 필기 1과목 — 데이터 유형 분류</i>',
            hud: [
              { label: '정형', value: 'RDB · CSV (고정 스키마)', level: 'good' },
              { label: '반정형', value: 'JSON · XML · 로그', level: 'neutral' },
              { label: '비정형', value: '텍스트 · 이미지 · 영상', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'str', x: 24, y: 70, w: 235, h: 270, tone: 'blue', title: '정형 데이터 (Structured)', sub: '고정된 행·열 스키마', badge: 'TABLE', badgeTone: 'blue', lines: ['• 예시: RDBMS, CSV, ERP', '• 연산: SQL, Pandas 직접 집계', '• 저장: Oracle, PostgreSQL', '• 전처리 난이도: 낮음'] },
                { id: 'semi', x: 292, y: 70, w: 235, h: 270, tone: 'violet', pulse: true, title: '반정형 데이터 (Semi)', sub: '메타정보(태그/키) 내장', badge: 'KEY-VALUE', badgeTone: 'violet', lines: ['• 예시: JSON, XML, HTML, 로그', '• 특징: 스키마 유연(파싱 필요)', '• 저장: MongoDB, Elasticsearch', '• 필기 단골 출제 포인트!'] },
                { id: 'unstr', x: 560, y: 70, w: 235, h: 270, tone: 'amber', title: '비정형 데이터 (Unstructured)', sub: '고정 구조 없음 (80% 비중)', badge: 'RAW MEDIA', badgeTone: 'amber', lines: ['• 예시: SNS 글, 이미지, 음성', '• 처리: NLP, CNN, 임베딩', '• 저장: 데이터 레이크(HDFS/S3)', '• 전처리 난이도: 높음'] }
              ],
              wires: [
                { id: 'd1', d: 'M 259 205 L 292 205', style: 'normal', label: '유연화', labelX: 275, labelY: 188 },
                { id: 'd2', d: 'M 527 205 L 560 205', style: 'warn', label: '비구조화', labelX: 543, labelY: 188 }
              ],
              packets: [
                { wire: 'd1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'd2', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '통계 4대 척도 (명·서·등·비)',
            badge: '절대영점 핵심',
            badgeTone: 'violet',
            title: '섭씨 20도는 10도보다 2배 뜨거운 것이 아닙니다: 등간 vs 비율 척도',
            body: '<p>변수의 성질은 스티븐스(Stevens)의 4대 척도로 구분합니다. <b>질적(범주형)</b>에는 단순 분류만 가능한 <span class="term">명목 척도</span>(성별·혈액형·등번호)와 순서가 있는 <span class="term">서열 척도</span>(학점·만족도 1~5점)가 있습니다. 등번호 10번과 20번의 평균이 15번이 될 수 없듯, 명목 척도는 빈도(최빈값)만 의미가 있습니다.</p><p><b>양적(수치형)</b>에는 간격은 같지만 0이 "없음"을 뜻하지 않는 <span class="term">등간 척도</span>(섭씨 온도·IQ·연도 — 덧셈/뺄셈만 가능)와, 0이 진짜 "무(無)"를 뜻하는 <span class="term">비율 척도</span>(키·무게·매출·나이 — 곱셈/나눗셈 비율 비교 가능)가 있습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '필기 최빈출 함정: 등간 vs 비율',
              text: '섭씨 0℃는 온도가 "없는 것"이 아니므로 등간 척도(20℃ ≠ 10℃의 2배)입니다. 반면 절대온도(Kelvin 0K), 매출액 0원, 나이 0세는 절대영점이 있으므로 비율 척도입니다.'
            },
            glossary: [
              {
                term: '절대영점(Absolute Zero)',
                easy: '숫자 0이 임의로 정한 기준점이 아니라 실제로 대상이 완전히 "0(없음)"임을 의미하는 성질입니다.',
                analogy: '지갑에 0원은 돈이 정말 한 푼도 없는 것(비율)이지만, 섭씨 0도는 물이 어는 기준점일 뿐 열에너지가 0인 게 아닙니다(등간).',
                examTip: '등간 척도와 비율 척도를 가르는 유일한 결정 기준이 바로 절대영점 유무입니다.'
              },
              {
                term: '명목 척도(Nominal) vs 서열 척도(Ordinal)',
                easy: '명목은 이름표(우열 없음), 서열은 등수/등급(순서는 있지만 간격이 균등하지 않음)을 나타내는 범주형 척도입니다.',
                analogy: '명목은 지하철 노선 번호(2호선·3호선), 서열은 영화 별점(1점~5점)입니다.',
                examTip: '명목 척도에는 원-핫 인코딩을, 순서 의미가 큰 서열 척도에는 순서형 인코딩을 주로 적용합니다.'
              },
              {
                term: '리커트 척도(Likert Scale)',
                easy: '설문조사에서 "매우 불만(1) ~ 매우 만족(5)"처럼 5점 또는 7점으로 태도를 측정하는 척도입니다.',
                analogy: '배달 앱 별점 1~5개 평가와 동일한 구조입니다.',
                examTip: '원칙적으로는 서열 척도이나, 실무·통계 분석에서는 간격을 동일하게 가정해 등간 척도처럼 평균을 내기도 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '명목(분류) → 서열(+순서) → 등간(+균등 간격, 가감) → 비율(+절대영점, 승제)' },
              { type: 'mod', text: '오른쪽 척도로 갈수록 더 많은 정보량과 통계 연산(평균·표준편차·비율) 허용' }
            ],
            paper: '<b>원전 이론:</b> S. S. Stevens (1946), <i>On the Theory of Scales of Measurement</i>, Science',
            hud: [
              { label: '질적(범주형)', value: '명목 · 서열 척도', level: 'neutral' },
              { label: '양적(수치형)', value: '등간 · 비율 척도', level: 'good' },
              { label: '비율 핵심 조건', value: '절대영점(0 = 없음)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'sc1', x: 22, y: 75, w: 172, h: 255, tone: 'neutral', title: '1. 명목 척도', sub: '질적 · 단순 분류', badge: '== / !=', badgeTone: 'amber', lines: ['• 성별, 혈액형, 지역', '• 등번호, 우편번호', '• 대푯값: 최빈값', '• 사칙연산 불가'] },
                { id: 'sc2', x: 222, y: 75, w: 172, h: 255, tone: 'blue', title: '2. 서열 척도', sub: '질적 · 순서/등급', badge: '< / >', badgeTone: 'blue', lines: ['• 학점(A/B/C), 순위', '• 만족도(1~5점)', '• 대푯값: 중앙값', '• 간격 동일 보장 X'] },
                { id: 'sc3', x: 422, y: 75, w: 172, h: 255, tone: 'violet', title: '3. 등간 척도', sub: '양적 · 균등 간격', badge: '+ / -', badgeTone: 'violet', lines: ['• 섭씨 온도, IQ, 연도', '• 절대영점 없음!', '• 대푯값: 산술평균', '• "2배" 표현 불가'] },
                { id: 'sc4', x: 622, y: 75, w: 172, h: 255, tone: 'green', pulse: true, title: '4. 비율 척도', sub: '양적 · 절대영점 O', badge: '× / ÷', badgeTone: 'green', lines: ['• 키, 무게, 매출, 나이', '• 절대온도(Kelvin)', '• 기하평균 · 변동계수', '• 모든 사칙연산 가능'] }
              ],
              wires: [
                { id: 'sw1', d: 'M 194 202 L 222 202', style: 'normal' },
                { id: 'sw2', d: 'M 394 202 L 422 202', style: 'normal' },
                { id: 'sw3', d: 'M 594 202 L 622 202', style: 'ok' }
              ],
              packets: [
                { wire: 'sw1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'sw2', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'sw3', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-0-3-platform-ecosystem',
        unit: '0-3',
        title: '데이터 레이크 · DW · 하둡(Hadoop) · 스파크 기초 용어',
        subtitle: '원본을 일단 다 쌓는 레이크와 정제해 보관하는 웨어하우스, 그리고 분산 처리 엔진의 차이',
        tags: [
          { text: '플랫폼 용어', tone: 'blue' },
          { text: '1과목 기초', tone: 'sand' }
        ],
        goals: [
          '데이터 레이크(Schema-on-Read)와 데이터 웨어하우스(Schema-on-Write)의 결정적 차이 이해',
          '데이터 마트(DM)와 ETL vs ELT 파이프라인 흐름 파악',
          '하둡(HDFS·MapReduce)의 디스크 한계와 아파치 스파크(In-Memory RDD)의 속도 우위 구분'
        ],
        legend: [
          { kind: 'data', label: '원시 데이터 적재' },
          { kind: 'ok', label: '정제·고속 처리 흐름' },
          { kind: 'meta', label: '분산 메타·스케줄링' }
        ],
        steps: [
          {
            short: '데이터 레이크 vs DW vs 마트',
            badge: '저장소 계층',
            badgeTone: 'blue',
            title: '일단 원재료째 담는 "레이크" vs 깔끔하게 손질해 쌓는 "웨어하우스"',
            body: '<p>기업의 대용량 저장소는 용도에 따라 층을 나눕니다. <span class="term">데이터 레이크(Data Lake)</span>는 정형·반정형·비정형 원본 데이터를 변환 없이 그대로 저렴하게 저장하고, 나중에 꺼내 쓸 때 구조를 입히는 <b>Schema-on-Read</b> 방식을 씁니다.</p><p>반면 <span class="term">데이터 웨어하우스(DW)</span>는 전사 분석을 위해 미리 정제·통합해 스키마를 맞춰 저장(<b>Schema-on-Write</b>)하며, 4대 특징으로 <b>주제지향성·통합성·시계열성·비휘발성</b>을 가집니다. <span class="term">데이터 마트(DM)</span>는 DW에서 마케팅팀·재무팀 등 특정 부서용으로 잘라낸 소규모 분석 저장소입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '주방 비유로 한 번에 암기',
              text: '데이터 레이크는 흙 묻은 채소까지 다 넣어두는 "대형 식자재 창고", DW는 깨끗이 씻어 분류해 둔 "중앙 냉장고", 데이터 마트는 양식·한식 파트별 "전용 냉장고"입니다.'
            },
            glossary: [
              {
                term: '데이터 웨어하우스(DW) 4대 특징',
                easy: '주제별 정리(주제지향), 전사 표준 통합(통합성), 과거 이력 누적(시계열성), 읽기 전용 유지(비휘발성)를 뜻합니다.',
                analogy: '수년간의 장부를 부서별 통일 양식으로 정리해 두고 절대 지우지 않고 조회만 하는 중앙 기록 보관소입니다.',
                examTip: '필기에서 "DW는 실시간 수정·삭제(휘발성)가 빈번하다"는 보기가 나오면 무조건 오답(비휘발성!)입니다.'
              },
              {
                term: 'ETL vs ELT',
                easy: 'ETL은 추출(E)→변환(T)→적재(L), ELT는 먼저 레이크에 적재(L)한 뒤 필요할 때 변환(T)하는 파이프라인입니다.',
                analogy: '장본 재료를 다듬어서 냉장고에 넣으면 ETL, 일단 다 넣고 요리할 때 다듬으면 ELT입니다.',
                examTip: '클라우드 데이터 레이크 시대에는 원본 보존과 유연성이 뛰어난 ELT 방식이 표준으로 쓰입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '데이터 레이크: 원시 데이터(정형+비정형) 원본 저장, Schema-on-Read' },
              { type: 'add', text: 'DW: 주제지향·통합·시계열·비휘발성 정제 저장소, Schema-on-Write' },
              { type: 'add', text: '데이터 마트: 특정 부서/목적에 특화된 소규모 DW 부분집합' }
            ],
            paper: '<b>핵심 문헌:</b> Bill Inmon (2005), <i>Building the Data Warehouse</i> / Ralph Kimball (2013), <i>The Data Warehouse Toolkit</i>',
            hud: [
              { label: '레이크', value: '원본 저장 (Schema-on-Read)', level: 'neutral' },
              { label: 'DW 4대 속성', value: '주제·통합·시계열·비휘발', level: 'good' },
              { label: '데이터 마트', value: '부서별 소규모 추출', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 24, y: 80, w: 170, h: 255, tone: 'neutral', title: '원천 데이터', sub: '사내 DB · 로그 · SNS', badge: 'RAW', badgeTone: 'amber', lines: ['• 정형(ERP/CRM)', '• 반정형(웹 로그)', '• 비정형(이미지/글)'] },
                { id: 'lake', x: 224, y: 80, w: 175, h: 255, tone: 'violet', title: '데이터 레이크', sub: 'Schema-on-Read', badge: 'ELT', badgeTone: 'violet', lines: ['• 원본 그대로 적재', '• S3 / HDFS 기반', '• 머신러닝 원재료', '• 저장 비용 저렴'] },
                { id: 'dw', x: 429, y: 80, w: 175, h: 255, tone: 'blue', pulse: true, title: '데이터 웨어하우스', sub: 'Schema-on-Write', badge: 'DW 4특징', badgeTone: 'blue', lines: ['• 주제지향 · 통합성', '• 시계열 · 비휘발성', '• 정제된 전사 표준', '• OLAP 집계 최적'] },
                { id: 'dm', x: 634, y: 80, w: 160, h: 255, tone: 'green', title: '데이터 마트 & BI', sub: '부서별 즉시 활용', badge: 'MART', badgeTone: 'green', lines: ['• 마케팅/재무 전용', '• 대시보드 · 리포트', '• 빠른 조회 응답'] }
              ],
              wires: [
                { id: 'ld1', d: 'M 194 207 L 224 207', style: 'normal' },
                { id: 'ld2', d: 'M 399 207 L 429 207', style: 'ok' },
                { id: 'ld3', d: 'M 604 207 L 634 207', style: 'ok' }
              ],
              packets: [
                { wire: 'ld1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'ld2', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'ld3', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          },
          {
            short: '하둡(Hadoop) vs 스파크(Spark)',
            badge: '분산 처리 엔진',
            badgeTone: 'green',
            title: '디스크를 오가는 하둡 맵리듀스 vs 메모리(RAM)로 달리는 아파치 스파크',
            body: '<p>테라바이트급 데이터를 PC 한 대로 처리할 수 없어 등장한 오픈소스 프레임워크가 <span class="term">하둡(Hadoop)</span>입니다. 하둡은 큰 파일을 블록(기본 128MB)으로 쪼개 여러 서버에 복제(기본 3벌) 저장하는 <b>HDFS</b>와, 데이터를 나눠 계산하고(Map) 합치는(Reduce) <b>MapReduce</b>로 이루어집니다.</p><p>하지만 MapReduce는 단계마다 중간 결과를 디스크(HDD)에 썼다 읽어 머신러닝 반복 학습이 매우 느렸습니다. 이를 해결한 <span class="term">아파치 스파크(Apache Spark)</span>는 데이터를 메모리(RAM)에 올려 <span class="term">RDD</span>(탄력적 분산 데이터셋)로 처리해 하둡 대비 최대 수십~100배 빠른 속도를 냅니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험 핵심 비교 포인트',
              text: '하둡(MapReduce) = 디스크 기반 배치 처리(저렴·안정) / 스파크(Spark) = 인메모리(In-Memory) 기반 고속 처리(반복 ML·실시간 스트리밍 강점)!'
            },
            glossary: [
              {
                term: 'HDFS(Hadoop Distributed File System)',
                easy: '초대용량 파일을 잘게 쪼개 저렴한 서버 수십~수백 대에 나눠 복제 저장하는 하둡의 분산 파일 시스템입니다.',
                analogy: '두꺼운 백과사전을 10권으로 분철해 친구 30명에게 복사본까지 나눠 보관해 한 명이 잃어버려도 복구되게 하는 방식입니다.',
                examTip: 'NameNode(메타데이터·위치 관리)와 DataNode(실제 블록 저장)의 역할 구분이 필기에 자주 나옵니다.'
              },
              {
                term: '맵리듀스(MapReduce)',
                easy: '거대한 계산을 여러 서버에 나눠 처리(Map)한 뒤 같은 키끼리 모아 최종 집계(Reduce)하는 분산 프로그래밍 모델입니다.',
                analogy: '전교생 시험지를 반별 선생님 10명이 나눠 채점(Map)하고, 교무실에서 과목별 평균을 합산(Reduce)하는 것과 같습니다.',
                examTip: '중간 결과를 디스크에 저장하므로 반복 연산이 많은 머신러닝에는 스파크보다 불리합니다.'
              },
              {
                term: 'RDD(Resilient Distributed Dataset)',
                easy: '스파크가 데이터를 메모리에 분산 보관하고 장애 시 계보(Lineage)로 자동 복구하는 읽기 전용 데이터 객체입니다.',
                analogy: '요리 레시피(변환 기록)를 메모해 두어 중간에 접시가 깨져도 처음부터 똑같이 다시 만들 수 있는 작업대입니다.',
                examTip: '"인메모리 처리 + 스파크 핵심 추상화 객체" 키워드가 나오면 정답은 RDD입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Hadoop = HDFS(블록 분산·복제 저장) + YARN(자원 관리) + MapReduce(디스크 배치)' },
              { type: 'mod', text: 'Spark = In-Memory RDD/DataFrame 처리로 디스크 I/O 병목 해소' }
            ],
            paper: '<b>원전 논문:</b> Dean & Ghemawat (2004), <i>MapReduce</i> / Matei Zaharia et al. (2012), <i>Resilient Distributed Datasets (Spark)</i>',
            hud: [
              { label: 'Hadoop 저장', value: 'HDFS (NameNode/DataNode)', level: 'neutral' },
              { label: 'MapReduce', value: '디스크 I/O 중심 배치', level: 'warn' },
              { label: 'Apache Spark', value: '인메모리(RAM) · RDD 고속', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'had', x: 24, y: 36, w: 360, h: 170, tone: 'amber', title: 'Hadoop MapReduce (디스크 기반)', sub: '단계마다 HDFS 디스크 읽기/쓰기 반복', badge: 'DISK I/O', badgeTone: 'amber', lines: ['• HDFS: 128MB 블록 분할 + 기본 3중 복제', '• Map(분할 계산) → 디스크 기록 → Reduce(집계)', '• 대용량 1회 배치에 안정적이나 반복 ML 느림'] },
                { id: 'spk', x: 430, y: 36, w: 360, h: 170, tone: 'green', pulse: true, title: 'Apache Spark (인메모리 기반)', sub: 'RAM 위 RDD/DataFrame으로 중간 I/O 제거', badge: 'IN-MEMORY', badgeTone: 'green', lines: ['• 메모리 상주 처리로 MapReduce 대비 최대 100배↑', '• 장애 시 계보(Lineage)로 유실 파티션 자동 복구', '• Spark SQL · MLlib · Streaming 통합 지원'] },
                { id: 'eco', x: 95, y: 248, w: 630, h: 145, tone: 'blue', title: '실무·시험 필수 빅데이터 에코시스템 한눈에 보기', sub: '수집 → 분산 저장 → 자원 관리 → 고속 분석 계층 연결', badge: 'ECOSYSTEM', badgeTone: 'blue', lines: ['• 수집: Kafka(실시간 스트리밍), Flume(로그), Sqoop(RDB↔HDFS), NiFi', '• 저장: HDFS, HBase(NoSQL 컬럼형), Hive(SQL로 하둡 조회)', '• 자원관리/조율: YARN(클러스터 자원 할당), Zookeeper(분산 서버 코디네이션)'] }
              ],
              wires: [
                { id: 'hs1', d: 'M 204 206 L 300 248', style: 'warn', label: '배치 저장소 기반', labelX: 205, labelY: 232 },
                { id: 'hs2', d: 'M 610 206 L 520 248', style: 'ok', label: '고속 ML·스트리밍', labelX: 615, labelY: 232 }
              ],
              packets: [
                { wire: 'hs1', kind: 'warn', count: 2, speed: 0.35 },
                { wire: 'hs2', kind: 'ok', count: 3, speed: 0.55 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-0-4-privacy-deidentification',
        unit: '0-4',
        title: '개인정보 비식별화(가명·익명)와 k-익명성 · l-다양성 · t-근접성',
        subtitle: '데이터 활용과 개인정보 보호의 균형: 1과목 최고 빈출 비식별 조치 기법과 프라이버시 모델 3대장',
        tags: [
          { text: '1과목 최빈출', tone: 'violet' },
          { text: '법규·보안', tone: 'sand' }
        ],
        goals: [
          '가명정보(추가 정보 결합 시 복원 가능)와 익명정보(복원 불가)의 법적 차이 구분',
          '5대 비식별 조치 기법(가명처리·총계처리·데이터 삭제·범주화·데이터 마스킹) 매칭',
          'k-익명성, l-다양성, t-근접성 프라이버시 보호 모델의 보완 관계 이해'
        ],
        legend: [
          { kind: 'warn', label: '재식별 공격 위험' },
          { kind: 'meta', label: '비식별 변환 처리' },
          { kind: 'ok', label: '안전한 분석 활용' }
        ],
        steps: [
          {
            short: '가명·익명 & 5대 비식별 기법',
            badge: '개인정보보호법',
            badgeTone: 'violet',
            title: '이름만 지워도 나이·우편번호·성별을 합치면 누군지 바로 들통납니다',
            body: '<p>우리나라 개인정보보호법은 개인정보를 <span class="term">가명정보</span>(추가 정보 없이는 특정 개인을 알아볼 수 없게 처리 — 통계·과학적 연구·공익 기록보존에 동의 없이 활용 가능)와 <span class="term">익명정보</span>(다른 정보와 결합해도 더 이상 개인을 알아볼 수 없음 — 법 적용 제외)로 구분합니다.</p><p>실무에서 쓰는 5대 비식별 기법은 <b>① 가명처리</b>(홍길동→임꺽정), <b>② 총계처리</b>(개별 연봉→부서 합계·평균), <b>③ 데이터 삭제</b>(주민번호 제거), <b>④ 데이터 범주화</b>(34세→30대, 라운딩/상하단 코딩), <b>⑤ 데이터 마스킹</b>(홍*동, 010-****-1234)입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '범주화 vs 마스킹 1초 구분',
              text: '34세를 "30~39세" 구간으로 묶으면 범주화(일반화), 이름의 가운데 글자를 "*"로 가리면 마스킹(잡음/공백 치환)입니다.'
            },
            glossary: [
              {
                term: '가명정보(Pseudonymized Data)',
                easy: '일부 값을 삭제·대체해 추가 열쇠(대조표) 없이는 누구인지 알 수 없게 만든 정보입니다.',
                analogy: '환자 이름 대신 "환자 #A042" 번호를 붙이고, 이름 대조표는 별도 금고에 분리 보관하는 방식입니다.',
                examTip: '가명정보는 재식별 목적이 금지되며, 통계 작성·과학적 연구·공익적 기록보존 목적으로 정보주체 동의 없이 처리 가능합니다.'
              },
              {
                term: '준식별자(Quasi-Identifier)',
                easy: '혼자서는 누구인지 모르지만, 나이·성별·거주지처럼 2~3개를 조합하면 특정 개인을 찾아낼 수 있는 속성입니다.',
                analogy: '"서울 강남구 + 1991년생 + 의사"처럼 단서를 3개만 합쳐도 특정인이 좁혀지는 조합 키입니다.',
                examTip: '직접식별자(주민번호)는 삭제하고, 준식별자는 범주화·k-익명성으로 보호하는 것이 핵심입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '직접식별자(이름·주민번호) 삭제/가명화 + 준식별자(나이·우편번호) 범주화' },
              { type: 'add', text: '5대 기법: 가명처리 · 총계처리 · 삭제 · 범주화(라운딩/구간화) · 마스킹' }
            ],
            paper: '<b>법령 기준:</b> 개인정보보호위원회, <i>가명정보 처리 가이드라인 (개정판)</i>',
            hud: [
              { label: '가명정보', value: '추가정보 분리 · 연구 활용', level: 'good' },
              { label: '익명정보', value: '복원 불가 · 법 적용 제외', level: 'good' },
              { label: '핵심 표적', value: '준식별자 조합 재식별', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'raw', x: 24, y: 80, w: 220, h: 255, tone: 'red', pulse: 'bad', title: '원본 개인정보', sub: '직접식별자 + 준식별자 노출', badge: 'HIGH RISK', badgeTone: 'red', lines: ['• 이름: 김철수 (직접)', '• 나이: 34세 (준식별)', '• 우편번호: 06234', '• 병명: 당뇨 (민감정보)'] },
                { id: 'proc', x: 298, y: 55, w: 225, h: 305, tone: 'violet', title: '5대 비식별 조치 엔진', sub: '가명 · 총계 · 삭제 · 범주 · 마스킹', badge: 'DE-IDENTIFY', badgeTone: 'violet', lines: ['1. 가명처리: 김철수 → ID_81', '2. 삭제: 주민번호 컬럼 제거', '3. 범주화: 34세 → 30대', '4. 마스킹: 06234 → 062**', '5. 총계처리: 그룹 평균 대체'] },
                { id: 'safe', x: 575, y: 80, w: 220, h: 255, tone: 'green', title: '비식별 데이터셋', sub: '가명정보 / 익명정보 생성', badge: 'SAFE USE', badgeTone: 'green', lines: ['• ID_81 | 30대 | 062** | 당뇨', '• 추가정보 별도 분리 보관', '• 통계·AI 연구 안전 활용'] }
              ],
              wires: [
                { id: 'p1', d: 'M 244 207 L 298 207', style: 'warn', label: '원본 투입', labelX: 271, labelY: 192 },
                { id: 'p2', d: 'M 523 207 L 575 207', style: 'ok', label: '검증 통과', labelX: 549, labelY: 192 }
              ],
              packets: [
                { wire: 'p1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'k-익명성 · l-다양성 · t-근접성',
            badge: '프라이버시 3단계',
            badgeTone: 'green',
            title: 'k명을 똑같이 묶고(k), 민감값을 l종류 섞고(l), 분포 차이까지 t 이하로(t)!',
            body: '<p>비식별 조치가 충분히 안전한지 수학적으로 검증하는 3대 프라이버시 모델은 필기 단골 1순위입니다. <span class="term">k-익명성(k-Anonymity)</span>은 동일한 준식별자 조합(동질집합)에 최소 <b>k명 이상</b>이 속하도록 묶어 연결 공격을 막습니다.</p><p>하지만 3명이 모두 "암" 환자라면 누군지 몰라도 병명이 들통나는 <b>동질성 공격</b>이 가능합니다. 이를 막기 위해 각 동질집합 안에 서로 다른 민감정보가 최소 <b>l개 이상</b> 존재하게 하는 것이 <span class="term">l-다양성(l-Diversity)</span>이고, 나아가 민감정보의 분포가 전체 데이터 분포와 <b>t 이하</b>로 비슷하게 맞춰 쏠림 공격까지 방어하는 것이 <span class="term">t-근접성(t-Closeness)</span>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '단계별 취약점 → 보완 모델 암기 공식',
              text: 'k-익명성(동질성·배경지식 공격 취약) → 보완: l-다양성(쏠림·유사성 공격 취약) → 최종 보완: t-근접성(전체 분포와의 거리 t 이하 유지)!'
            },
            glossary: [
              {
                term: 'k-익명성(k-Anonymity)',
                easy: '같은 조건(예: 30대·남성·강남구)을 가진 레코드가 최소 k개 이상 되도록 만들어 한 명을 특정 못 하게 하는 기준입니다.',
                analogy: '똑같은 교복과 가면을 쓴 사람 k명 사이에 숨어 있어 누가 누구인지 찍을 수 없게 만드는 것입니다.',
                examTip: '약점은 "동질집합의 민감정보가 전부 똑같으면(동질성 공격)" 프라이버시가 뚫린다는 점입니다.'
              },
              {
                term: 'l-다양성(l-Diversity)',
                easy: 'k명으로 묶인 그룹 안에 병명·연봉 같은 민감정보가 최소 l가지 이상 다양하게 섞여 있어야 한다는 기준입니다.',
                analogy: '가면 쓴 3명의 병명이 전부 "위암"이면 안 되고, 최소 "위암·감기·골절"처럼 서로 다른 값 l개가 섞여야 합니다.',
                examTip: '유사한 질병(위암·대장암·폐암 → 모두 암!)이 몰리는 유사성 공격과 특정 값 쏠림 공격에 취약합니다.'
              },
              {
                term: 't-근접성(t-Closeness)',
                easy: '각 그룹 내 민감정보의 확률 분포가 전체 데이터셋의 민감정보 분포와 거리 t 이내로 가깝게 유지하는 가장 엄격한 모델입니다.',
                analogy: '전체 병원의 암 환자 비율이 5%라면, 30대 그룹 안의 암 환자 비율도 5% 근처(차이 t 이하)가 되게 맞추는 것입니다.',
                examTip: '분포 간 거리 측정에 EMD(Earth Mover\'s Distance)를 사용한다는 키워드가 고급 보기로 나옵니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'k-익명성: 동일 준식별자 레코드 >= k개 (연결 공격 방어)' },
              { type: 'add', text: 'l-다양성: 동질집합 내 민감속성 고유값 >= l개 (동질성 공격 방어)' },
              { type: 'add', text: 't-근접성: 그룹 vs 전체 민감속성 분포 거리 <= t (쏠림/유사성 공격 방어)' }
            ],
            paper: '<b>원전 논문:</b> Sweeney (2002) <i>k-Anonymity</i> · Machanavajjhala (2007) <i>l-Diversity</i> · Li et al. (2007) <i>t-Closeness</i>',
            hud: [
              { label: '1단계', value: 'k-익명성 (k명 묶기)', level: 'neutral' },
              { label: '2단계', value: 'l-다양성 (l종 민감값)', level: 'warn' },
              { label: '3단계', value: 't-근접성 (분포 거리 <= t)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ka', x: 24, y: 65, w: 230, h: 270, tone: 'blue', title: '1단계 · k-익명성', sub: '동질집합 크기 >= k', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 준식별자 동일 레코드 k개↑', '• 방어: 레코드 연결 공격', '• 한계: 동질성 공격 취약', '  (k명 모두 병명이 "암")'] },
                { id: 'ld', x: 295, y: 65, w: 230, h: 270, tone: 'violet', title: '2단계 · l-다양성', sub: '민감속성 종류 >= l', badge: 'STEP 2', badgeTone: 'violet', lines: ['• 그룹 내 서로 다른 민감값 l개↑', '• 방어: 동질성 · 배경지식 공격', '• 한계: 쏠림/유사성 공격 취약', '  (위암/폐암 → 어쨌든 암!)'] },
                { id: 'tc', x: 564, y: 65, w: 228, h: 270, tone: 'green', pulse: true, title: '3단계 · t-근접성', sub: '그룹-전체 분포 거리 <= t', badge: 'STEP 3', badgeTone: 'green', lines: ['• 전체 민감값 분포와 유사 유지', '• 거리 척도: EMD 활용', '• 방어: 쏠림 · 유사성 공격', '• 보호 강도 ↑ ↔ 유용성 ↓'] }
              ],
              wires: [
                { id: 'k1', d: 'M 254 200 L 295 200', style: 'warn', label: '보완', labelX: 274, labelY: 185 },
                { id: 'k2', d: 'M 525 200 L 566 200', style: 'ok', label: '보완', labelX: 545, labelY: 185 }
              ],
              packets: [
                { wire: 'k1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'k2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'bda-m1',
    code: 'Stage 1',
    title: '[1과목] 빅데이터 분석 기획',
    color: '#2563eb',
    lessons: [
      {
        id: 'bda-1-1-5v-and-risks',
        unit: '1-1',
        title: '빅데이터 5V 특징 · 가치 패러다임 & 3대 위기요인과 통제방안',
        subtitle: '양(Volume)·다양성(Variety)·속도(Velocity)에서 진실성·가치로, 그리고 사생활·책임·오용의 통제 원칙',
        tags: [
          { text: '1과목 핵심', tone: 'blue' },
          { text: '위기·통제', tone: 'violet' }
        ],
        goals: [
          '빅데이터 3V(Volume·Variety·Velocity)와 확장 5V(+Veracity·Value) 정의 암기',
          '빅데이터 시대의 가치 패러다임 변화(사전처리→사후처리, 표본→전수, 인과→상관) 파악',
          '3대 위기요인(사생활 침해·책임원칙 훼손·데이터 오용)과 각각의 통제방안 1:1 매칭'
        ],
        legend: [
          { kind: 'data', label: '빅데이터 속성' },
          { kind: 'bad', label: '위기요인 발생' },
          { kind: 'ok', label: '통제방안 매칭' }
        ],
        steps: [
          {
            short: '3V → 5V & 패러다임 전환',
            badge: '빅데이터 본질',
            badgeTone: 'blue',
            title: '단순히 크기가 큰 데이터가 아니라, 의사결정 방식 자체를 바꾸는 5V입니다',
            body: '<p>더그 레이니(Doug Laney, 2001)가 제시한 빅데이터의 기본 <span class="term">3V</span>는 <b>규모(Volume)</b>, <b>다양성(Variety</b> — 정형/반정형/비정형), <b>속도(Velocity</b> — 실시간 생성·처리)입니다. 여기에 데이터의 신뢰도를 뜻하는 <b>진실성(Veracity)</b>과 비즈니스 효용을 뜻하는 <b>가치(Value)</b>를 더해 <span class="term">5V</span>라 부릅니다.</p><p>빅데이터가 가져온 분석 패러다임 변화도 시험에 자주 등장합니다: <b>표본조사 → 전수조사</b>, <b>사전처리 → 사후처리</b>(일단 수집 후 필요할 때 정제), <b>질 → 양</b>(다소 거친 대량 데이터가 정교한 소량 데이터를 압도), <b>인과관계 → 상관관계</b>(실시간 비즈니스에서는 빠른 상관 패턴 포착 우선).</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '패러다임 변화 암기 팁',
              text: '과거(소량·비싼 저장): "표본 · 질 · 사전처리 · 인과" → 빅데이터(대량·저렴한 저장): "전수 · 양 · 사후처리 · 상관"으로 대조해 외우면 100% 맞힙니다.'
            },
            glossary: [
              {
                term: '빅데이터 5V',
                easy: 'Volume(규모), Variety(다양성), Velocity(속도)의 기본 3V에 Veracity(진실성/정확성)와 Value(가치)를 더한 5대 특성입니다.',
                analogy: '거대하고(Volume) 다양한(Variety) 재료가 빠르게(Velocity) 쏟아질 때, 상한 걸 거르고(Veracity) 맛있는 요리(Value)를 만드는 과정입니다.',
                examTip: '가끔 Visualization(시각화)이나 Volatility(휘발성)를 붙여 7V로 묻기도 하지만, 기본 3V(양·다양성·속도)와 5V(+진실성·가치)가 정석입니다.'
              },
              {
                term: '사전처리 → 사후처리',
                easy: '예전엔 저장 전 완벽히 정제(사전처리)했지만, 빅데이터는 일단 다 쌓아두고 분석할 때 목적에 맞게 정제(사후처리)합니다.',
                analogy: '사진을 찍자마자 인화해 앨범에 분류하던 과거에서, 스마트폰에 일단 다 찍어두고 나중에 검색·편집하는 변화와 같습니다.',
                examTip: '데이터 레이크의 Schema-on-Read 개념과 정확히 같은 맥락입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '기본 3V(Volume·Variety·Velocity) + 확장 2V(Veracity·Value)' },
              { type: 'mod', text: '표본→전수, 사전처리→사후처리, 질→양, 인과→상관관계 중심 이동' }
            ],
            paper: '<b>원전 출처:</b> Doug Laney (2001), <i>3D Data Management (Gartner)</i> / Mayer-Schönberger & Cukier (2013), <i>Big Data</i>',
            hud: [
              { label: '기본 3V', value: '규모 · 다양성 · 속도', level: 'good' },
              { label: '확장 2V', value: '진실성 · 가치', level: 'good' },
              { label: '패러다임', value: '전수 · 사후처리 · 상관', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'v3', x: 24, y: 45, w: 355, h: 165, tone: 'blue', title: '기본 3V (Gartner · 2001)', sub: '물리적·기술적 빅데이터 속성', badge: 'CORE 3V', badgeTone: 'blue', lines: ['• Volume(규모): TB/PB급 초대용량', '• Variety(다양성): 정형 + 반정형 + 비정형', '• Velocity(속도): 실시간 생성 · 스트리밍'] },
                { id: 'v2', x: 435, y: 45, w: 355, h: 165, tone: 'violet', title: '확장 +2V (5V 완성)', sub: '신뢰성과 비즈니스 성과 속성', badge: 'EXTENDED', badgeTone: 'violet', lines: ['• Veracity(진실성): 노이즈·편향 통제, 신뢰도', '• Value(가치): 수익 창출 · 의사결정 혁신', '• (참고) 7V: Visualization, Volatility'] },
                { id: 'para', x: 65, y: 245, w: 690, h: 145, tone: 'green', pulse: true, title: '빅데이터 가치 패러다임 4대 전환 (과거 → 현재)', sub: '필기 1과목 객관식 단골 비교 표', badge: 'SHIFT', badgeTone: 'green', lines: ['• 표본조사 → 전수조사 (가능한 모든 데이터 N=All 활용)', '• 사전처리 → 사후처리 (원본 적재 후 필요 시 정제)  |  질 → 양 (대량의 거친 데이터 수용)', '• 인과관계(Why) → 상관관계(What) 빠른 패턴 포착 후 비즈니스 즉각 적용'] }
              ],
              wires: [
                { id: 'vw1', d: 'M 200 210 L 290 245', style: 'normal' },
                { id: 'vw2', d: 'M 610 210 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'vw1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'vw2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '3대 위기요인 & 통제방안',
            badge: '1과목 단골 1위',
            badgeTone: 'red',
            title: '위기요인 3가지와 통제방안 3가지를 1:1로 짝짓는 문제가 매 회차 출제됩니다',
            body: '<p>빅데이터의 부작용인 <b>3대 위기요인</b>과 이에 대응하는 <b>3대 통제방안</b>은 1과목에서 가장 확실하게 점수를 주는 영역입니다.</p><p>① <span class="term">사생활 침해</span>(여행 SNS 글로 빈집 털이, 개인 정보 유출) → <b>동의에서 책임으로</b>(수집 시 매번 동의받는 한계를 넘어, 데이터 사용자가 사용 결과에 무거운 책임을 짐). ② <span class="term">책임 원칙의 훼손</span>(영화 마이너리티 리포트처럼 범죄 예측 알고리즘으로 아직 저지르지 않은 일에 불이익 부여) → <b>결과 기반 책임 원칙 고수</b>(예측이 아닌 실제 행위 결과에만 책임). ③ <span class="term">데이터 오용</span>(잘못된 지표·편향된 데이터 해석) → <b>알고리즘 접근 허용</b>(알고리즘리스트 같은 제3자 전문가가 편향·오류를 감사).</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '1:1 짝짓기 암기 문장',
              text: '"사생활 → 동의에서 책임 / 책임원칙 훼손 → 결과 기반 책임 / 데이터 오용 → 알고리즘 접근 허용(알고리즘리스트)" — 서로 섞어 놓는 오답 보기를 조심하세요!'
            },
            glossary: [
              {
                term: '동의에서 책임으로(Privacy Control)',
                easy: '수집할 때 깨알 같은 약관에 동의받는 형식적 절차 대신, 데이터를 활용하는 기업에 강력한 사용 책임을 묻는 원칙입니다.',
                analogy: '식당 입구에서 "배탈 나도 책임 안 짐" 서명을 받는 대신, 위생 사고가 나면 식당이 전액 배상하게 하는 제도입니다.',
                examTip: '"사생활 침해"의 통제방안으로 정확히 연결해야 합니다.'
              },
              {
                term: '알고리즘리스트(Algorithmist)',
                easy: '빅데이터 알고리즘의 공정성·편향·오류를 독립적으로 검증하고 감사하는 데이터 전문가입니다.',
                analogy: '기업 회계장부를 감사하는 공인회계사(CPA)의 역할을 AI·빅데이터 알고리즘 영역에서 수행하는 감사관입니다.',
                examTip: '"데이터 오용" 위기요인의 통제방안인 "알고리즘 접근 허용"과 함께 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '사생활 침해 ↔ 동의에서 책임으로 (데이터 사용자 책임 강화)' },
              { type: 'add', text: '책임 원칙 훼손 ↔ 결과 기반 책임 원칙 고수 (예측만으로 처벌 금지)' },
              { type: 'add', text: '데이터 오용 ↔ 알고리즘 접근 허용 (알고리즘리스트 검증)' }
            ],
            paper: '<b>기출 원전:</b> K-DATA 빅데이터분석기사 1과목 — 빅데이터 위기요인과 통제방안',
            hud: [
              { label: '사생활 침해', value: '동의 → 책임', level: 'good' },
              { label: '책임원칙 훼손', value: '결과 기반 책임 고수', level: 'good' },
              { label: '데이터 오용', value: '알고리즘 접근 허용', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'r1', x: 24, y: 36, w: 315, h: 105, tone: 'red', title: '위기 1 · 사생활 침해', sub: 'SNS·위치정보 조합으로 개인 노출', badge: 'RISK 1', badgeTone: 'red', lines: ['• 익명화 해제 · 개인정보 오남용'] },
                { id: 'r2', x: 24, y: 162, w: 315, h: 105, tone: 'red', title: '위기 2 · 책임 원칙 훼손', sub: '예측 알고리즘으로 잠재 범죄자 낙인', badge: 'RISK 2', badgeTone: 'red', lines: ['• 민주주의 · 자유의지 훼손 (마이너리티 리포트)'] },
                { id: 'r3', x: 24, y: 288, w: 315, h: 105, tone: 'red', title: '위기 3 · 데이터 오용', sub: '편향 데이터·잘못된 상관 해석', badge: 'RISK 3', badgeTone: 'red', lines: ['• 빅데이터 맹신 · 잘못된 의사결정'] },
                { id: 'c1', x: 465, y: 36, w: 325, h: 105, tone: 'green', title: '통제 1 · 동의에서 책임으로', sub: '개인정보 제공자 동의 → 사용자 책임', badge: 'CONTROL 1', badgeTone: 'green', lines: ['• 데이터 활용 주체에 강력한 관리 책임 부과'] },
                { id: 'c2', x: 465, y: 162, w: 325, h: 105, tone: 'green', title: '통제 2 · 결과 기반 책임 원칙 고수', sub: '예측 성향이 아닌 실제 행위 결과로 판단', badge: 'CONTROL 2', badgeTone: 'green', lines: ['• 기존 형사·신용 책임 원칙 유지'] },
                { id: 'c3', x: 465, y: 288, w: 325, h: 105, tone: 'green', pulse: true, title: '통제 3 · 알고리즘 접근 허용', sub: '제3자 전문가(알고리즘리스트) 감사', badge: 'CONTROL 3', badgeTone: 'green', lines: ['• 불이익 발생 시 알고리즘 투명성 검증'] }
              ],
              wires: [
                { id: 'rc1', d: 'M 339 88 L 465 88', style: 'ok', label: '1:1 대응', labelX: 402, labelY: 74 },
                { id: 'rc2', d: 'M 339 214 L 465 214', style: 'ok', label: '1:1 대응', labelX: 402, labelY: 200 },
                { id: 'rc3', d: 'M 339 340 L 465 340', style: 'ok', label: '1:1 대응', labelX: 402, labelY: 326 }
              ],
              packets: [
                { wire: 'rc1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'rc2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'rc3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-1-2-methodologies',
        unit: '1-2',
        title: '분석 방법론 4대장: KDD · CRISP-DM · SEMMA · 빅데이터 방법론',
        subtitle: '프로젝트를 주먹구구로 하지 않고 표준 절차대로 밟아가는 분석 방법론의 단계·순서·차이점',
        tags: [
          { text: '방법론 비교', tone: 'blue' },
          { text: '1과목 필수', tone: 'mint' }
        ],
        goals: [
          'KDD 5단계와 SAS의 SEMMA 5단계 절차 및 특징 비교',
          '가장 출제 빈도가 높은 CRISP-DM 6단계의 순환(피드백) 구조와 4레벨 계층 암기',
          'K-DATA 빅데이터 분석 방법론 5단계(기획→준비→분석→구현→평가) 이해'
        ],
        legend: [
          { kind: 'data', label: '순방향 분석 단계' },
          { kind: 'ok', label: '반복·피드백 루프' },
          { kind: 'meta', label: '계층·산출물' }
        ],
        steps: [
          {
            short: 'KDD · SEMMA · 빅데이터 5단계',
            badge: '절차 비교',
            badgeTone: 'blue',
            title: '데이터에서 지식을 캐내는 KDD, 툴 중심의 SEMMA, 전사 프로젝트용 5단계',
            body: '<p><span class="term">KDD(Knowledge Discovery in Databases)</span>는 Fayyad(1996)가 정립한 데이터 마이닝 중심 5단계로 <b>데이터 선택 → 전처리 → 변환 → 데이터 마이닝 → 해석/평가</b> 순으로 진행됩니다. <span class="term">SEMMA</span>는 통계 소프트웨어 SAS가 제안한 5단계로 <b>Sample(추출) → Explore(탐색) → Modify(수정) → Model(모델링) → Assess(평가)</b>의 약자입니다.</p><p>반면 <b>빅데이터 분석 방법론</b>은 계층적 프로세스(단계 → 태스크 → 스텝)로 구성되며 <b>① 분석 기획 → ② 데이터 준비 → ③ 데이터 분석 → ④ 시스템 구현 → ⑤ 평가 및 전개</b>의 5단계로 기업 프로젝트 전체를 아우릅니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'KDD & SEMMA의 공통 한계',
              text: 'KDD와 SEMMA는 모두 "비즈니스 이해"나 "시스템 배포(전개)" 단계가 빠져 있는 기술 중심 절차입니다. 이 약점을 보완한 것이 바로 CRISP-DM입니다!'
            },
            glossary: [
              {
                term: 'KDD(Knowledge Discovery in Databases)',
                easy: '데이터베이스에서 유용한 패턴과 지식을 발견하기 위한 5단계 표준 절차입니다.',
                analogy: '광산에서 원석을 골라(선택) 씻고(전처리) 제련해(변환) 금을 캐낸 뒤(마이닝) 순도를 감정(평가)하는 과정입니다.',
                examTip: '순서(선택→전처리→변환→마이닝→해석/평가)에서 "전처리"와 "변환"의 순서를 뒤바꾼 함정 보기를 주의하세요.'
              },
              {
                term: 'SEMMA',
                easy: 'SAS 사가 개발한 데이터 마이닝 5단계(Sample-Explore-Modify-Model-Assess) 방법론입니다.',
                analogy: '요리 전에 재료를 맛보고(Explore) 손질한 뒤(Modify) 조리하고(Model) 간을 보는(Assess) 셰프의 순서와 같습니다.',
                examTip: '약자 앞글자 S-E-M-M-A가 그대로 5단계 이름이므로 영어 원문 매칭 문제가 자주 나옵니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'KDD(5): 선택 → 전처리 → 변환 → 데이터 마이닝 → 해석/평가' },
              { type: 'add', text: 'SEMMA(5): Sample → Explore → Modify → Model → Assess' },
              { type: 'add', text: '빅데이터 방법론(5): 분석 기획 → 데이터 준비 → 분석 → 시스템 구현 → 평가·전개' }
            ],
            paper: '<b>원전 문헌:</b> Usama Fayyad et al. (1996), <i>From Data Mining to Knowledge Discovery in Databases</i>, AI Magazine',
            hud: [
              { label: 'KDD', value: '5단계 (기술 중심)', level: 'neutral' },
              { label: 'SEMMA', value: 'SAS 5단계 (S-E-M-M-A)', level: 'neutral' },
              { label: '빅데이터 방법론', value: '3계층(단계·태스크·스텝)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'kdd', x: 24, y: 34, w: 766, h: 105, tone: 'blue', title: 'KDD (5단계 · Fayyad 1996)', sub: '선택(Selection) → 전처리(Preprocessing) → 변환(Transformation) → 마이닝(Mining) → 해석/평가(Evaluation)', badge: '5 STEPS', badgeTone: 'blue', lines: ['• 특징: 데이터베이스 내 패턴 발견 초점 / 비즈니스 기획·배포 단계 미포함'] },
                { id: 'semma', x: 24, y: 160, w: 766, h: 105, tone: 'violet', title: 'SEMMA (5단계 · SAS 제안)', sub: 'Sample(표본추출) → Explore(탐색) → Modify(수정/변환) → Model(모델링) → Assess(평가)', badge: 'SAS 5 STEPS', badgeTone: 'violet', lines: ['• 특징: SAS Enterprise Miner 도구 최적화 / 실무 모델링 절차에 강점'] },
                { id: 'bdm', x: 24, y: 286, w: 766, h: 108, tone: 'green', pulse: true, title: '빅데이터 분석 방법론 (5단계 · 3계층: 단계 → 태스크 → 스텝)', sub: '1.분석기획 → 2.데이터준비 → 3.데이터분석 → 4.시스템구현 → 5.평가 및 전개', badge: 'K-DATA 표준', badgeTone: 'green', lines: ['• 특징: 계층적 폭포수+반복 피드백 결합, 프로젝트 관리·위험 식별·산출물 정의 포함'] }
              ],
              wires: [
                { id: 'm1', d: 'M 407 139 L 407 160', style: 'normal' },
                { id: 'm2', d: 'M 407 265 L 407 286', style: 'ok' }
              ],
              packets: [
                { wire: 'm1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'm2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'CRISP-DM 6단계 & 4레벨 계층',
            badge: '출제 빈도 1위',
            badgeTone: 'green',
            title: '일방향이 아니라 양방향으로 되돌아가는 CRISP-DM 6단계가 표준입니다',
            body: '<p><span class="term">CRISP-DM(Cross-Industry Standard Process for Data Mining)</span>은 유럽 연합 주도로 만든 산업 표준 방법론으로 6단계로 이루어집니다: <b>① 업무 이해(Business Understanding) → ② 데이터 이해(Data Understanding) → ③ 데이터 준비(Data Preparation) → ④ 모델링(Modeling) → ⑤ 평가(Evaluation) → ⑥ 전개(Deployment)</b>.</p><p>중요한 특징은 단방향 폭포수가 아니라 <b>업무 이해 ↔ 데이터 이해</b>, <b>데이터 준비 ↔ 모델링</b>, 그리고 <b>평가 → 업무 이해</b>로 끊임없이 되돌아가는 순환 구조라는 점입니다. 또한 <b>4레벨 계층 구조</b>(단계 Phases → 일반화 태스크 Generic Tasks → 세분화 태스크 Specialized Tasks → 프로세스 실행 Process Instances)를 갖습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험 핵심 함정 2가지',
              text: '1) CRISP-DM은 "단방향 순차 모델이다" → 틀림! (반복·순환 피드백 모델). 2) 4레벨 계층 순서: 단계 → 일반화 태스크 → 세분화 태스크 → 프로세스 실행.'
            },
            glossary: [
              {
                term: 'CRISP-DM',
                easy: '업무 이해부터 데이터 준비·모델링·평가·현업 배포까지 6단계로 반복 순환하는 전 세계 표준 데이터 분석 방법론입니다.',
                analogy: '신메뉴 개발 시 고객 조사(업무이해)→식재료 확인(데이터이해)→손질(준비)→조리(모델링)→시식(평가)→출시(전개)를 맛볼 때마다 다시 수정하는 순환 과정입니다.',
                examTip: '전체 분석 프로젝트 시간의 60~80%가 3단계 "데이터 준비(Data Preparation)"에 투입된다는 점도 자주 출제됩니다.'
              },
              {
                term: 'CRISP-DM 4레벨 계층',
                easy: '가장 큰 틀(단계)에서 시작해 일반화 태스크 → 세분화 태스크 → 실제 현업 실행(프로세스 인스턴스)으로 쪼개지는 4단 구조입니다.',
                analogy: '책의 부(단계) → 장(일반화 태스크) → 절(세분화 태스크) → 실제 풀이 사례(프로세스 실행)와 같습니다.',
                examTip: '빅데이터 분석 방법론(3계층: 단계-태스크-스텝)과 CRISP-DM(4계층)의 층수를 헷갈리지 마세요.'
              }
            ],
            changes: [
              { type: 'add', text: '6단계: 업무이해 ↔ 데이터이해 → 데이터준비 ↔ 모델링 → 평가(→업무이해) → 전개' },
              { type: 'add', text: '4레벨 계층: 단계 → 일반화 태스크 → 세분화 태스크 → 프로세스 실행' }
            ],
            paper: '<b>표준 문서:</b> Chapman et al. (2000), <i>CRISP-DM 1.0: Step-by-Step Data Mining Guide</i>',
            hud: [
              { label: '총 단계', value: '6단계 (순환 피드백)', level: 'good' },
              { label: '계층 구조', value: '4레벨 계층', level: 'neutral' },
              { label: '최대 공수', value: '3단계 데이터 준비(60~80%)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 36, w: 230, h: 135, tone: 'blue', title: '1. 업무 이해', sub: 'Business Understanding', badge: 'PHASE 1', badgeTone: 'blue', lines: ['• 비즈니스 목적 · 성공 기준', '• 분석 과제 정의 · 계획 수립'] },
                { id: 'c2', x: 295, y: 36, w: 230, h: 135, tone: 'blue', title: '2. 데이터 이해', sub: 'Data Understanding', badge: 'PHASE 2', badgeTone: 'blue', lines: ['• 초기 데이터 수집 · EDA', '• 품질 확인 (결측/이상치)'] },
                { id: 'c3', x: 564, y: 36, w: 228, h: 135, tone: 'amber', pulse: true, title: '3. 데이터 준비', sub: 'Data Preparation (최대 공수)', badge: 'PHASE 3', badgeTone: 'amber', lines: ['• 정제 · 파생변수 · 통합', '• 모델 입력 포맷 완성'] },
                { id: 'c4', x: 564, y: 245, w: 228, h: 135, tone: 'violet', title: '4. 모델링', sub: 'Modeling', badge: 'PHASE 4', badgeTone: 'violet', lines: ['• 알고리즘 선택 · 학습', '• 준비↔모델링 반복 순환'] },
                { id: 'c5', x: 295, y: 245, w: 230, h: 135, tone: 'green', title: '5. 평가', sub: 'Evaluation', badge: 'PHASE 5', badgeTone: 'green', lines: ['• 비즈니스 목표 충족 검증', '• 미달 시 1단계로 피드백!'] },
                { id: 'c6', x: 24, y: 245, w: 230, h: 135, tone: 'green', title: '6. 전개', sub: 'Deployment', badge: 'PHASE 6', badgeTone: 'green', lines: ['• 운영 시스템 적용 · 보고서', '• 모니터링 및 유지보수'] }
              ],
              wires: [
                { id: 'cr1', d: 'M 254 103 L 295 103', style: 'normal', label: '↔', labelX: 274, labelY: 90 },
                { id: 'cr2', d: 'M 525 103 L 566 103', style: 'normal' },
                { id: 'cr3', d: 'M 681 171 L 681 245', style: 'warn', label: '↔ 반복', labelX: 720, labelY: 208 },
                { id: 'cr4', d: 'M 566 312 L 525 312', style: 'ok' },
                { id: 'cr5', d: 'M 295 312 L 254 312', style: 'ok' },
                { id: 'cr6', d: 'M 410 245 L 139 171', style: 'warn', label: '재검토 피드백', labelX: 270, labelY: 202 }
              ],
              packets: [
                { wire: 'cr1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'cr3', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'cr5', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'cr6', kind: 'meta', count: 1, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-1-3-problem-discovery',
        unit: '1-3',
        title: '분석 과제 발굴(Top-Down vs Bottom-Up) & 우선순위 매트릭스',
        subtitle: '문제가 명확할 때의 하향식(4단계)과 데이터에서 숨은 가치를 찾는 상향식, 그리고 시급성·난이도 포트폴리오',
        tags: [
          { text: '과제 발굴', tone: 'blue' },
          { text: '우선순위', tone: 'sand' }
        ],
        goals: [
          '분석 대상(What)과 방법(How)의 4사분면(최적화·솔루션·통찰·발견) 분류 이해',
          '하향식(Top-Down 4단계)과 상향식(Bottom-Up · 비지도학습 · 프로토타이핑) 차이 비교',
          '시급성 × 난이도 매트릭스(1~4사분면)에서 우선 적용 영역(3사분면) 판별'
        ],
        legend: [
          { kind: 'data', label: '하향식/상향식 흐름' },
          { kind: 'ok', label: '최우선 실행 영역' },
          { kind: 'warn', label: '난이도·리스크 주의' }
        ],
        steps: [
          {
            short: '하향식(Top-Down) vs 상향식',
            badge: '과제 발굴 2트랙',
            badgeTone: 'blue',
            title: '풀어야 할 문제가 분명하면 Top-Down, 데이터에서 숨은 보물을 찾으면 Bottom-Up',
            body: '<p>분석 과제를 찾는 방법은 크게 두 가지입니다. <span class="term">하향식(Top-Down)</span>은 해결할 비즈니스 문제가 명확히 주어졌을 때 <b>① 문제 탐색 → ② 문제 정의 → ③ 해결방안 탐색 → ④ 타당성 검토</b>의 4단계로 과제를 좁혀갑니다. 문제 탐색 단계에서는 <b>비즈니스 모델 캔버스(업무·제품·고객·규제/감사·지원 인프라 5개 영역)</b>를 활용합니다.</p><p>반면 <span class="term">상향식(Bottom-Up)</span>은 문제 정의 자체가 모호할 때 사내 원천 데이터를 폭넓게 탐색(주로 <b>비지도학습</b>)하여 새로운 통찰과 기회를 찾아내는 방식입니다. 실무에서는 두 방식을 섞어 빠르게 가설을 검증하는 <b>디자인 씽킹(발산↔수렴)</b>과 <b>프로토타이핑</b>을 결합합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험 단골: 분석 대상(What) × 방법(How) 4유형',
              text: '대상O·방법O = 최적화(Optimization) / 대상O·방법X = 솔루션(Solution) / 대상X·방법O = 통찰(Insight) / 대상X·방법X = 발견(Discovery)!'
            },
            glossary: [
              {
                term: '하향식 접근법(Top-Down)',
                easy: '명확한 경영 문제를 먼저 정의하고, 이를 풀기 위해 필요한 데이터와 분석 기법을 아래로 찾아 내려가는 방식입니다.',
                analogy: '"이번 분기 이탈률을 5% 낮추자"는 목표를 먼저 세우고, 이탈 원인 데이터를 수집하는 전략입니다.',
                examTip: '4단계 순서(문제 탐색 → 문제 정의 → 해결방안 탐색 → 타당성 검토)와 비즈니스 모델 5영역이 단골입니다.'
              },
              {
                term: '상향식 접근법(Bottom-Up)',
                easy: '정해진 정답이나 가설 없이 원천 데이터를 먼저 파헤쳐 뜻밖의 패턴과 신규 분석 과제를 도출하는 방식입니다.',
                analogy: '장바구니 영수증을 군집 분석하다가 "기저귀와 맥주가 함께 팔린다"는 의외의 패턴을 발견하는 것과 같습니다.',
                examTip: '정답 라벨이 없는 탐색이므로 주로 "비지도학습(군집·연관규칙)"과 "프로토타이핑"이 연계됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Top-Down: 문제 탐색(비즈니스 모델 5영역) → 정의 → 해결방안 → 타당성 검토' },
              { type: 'add', text: 'Bottom-Up: 데이터 기반 비지도학습 탐색 → 인사이트 도출 → 프로토타이핑' }
            ],
            paper: '<b>참고 기준:</b> K-DATA 빅데이터분석기사 1과목 — 분석 과제 발굴 방법론',
            hud: [
              { label: '하향식', value: '문제 명확 · 4단계', level: 'good' },
              { label: '상향식', value: '비지도학습 · 통찰 발굴', level: 'neutral' },
              { label: '4사분면', value: '최적화·솔루션·통찰·발견', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'td', x: 24, y: 36, w: 355, h: 170, tone: 'blue', title: '하향식 (Top-Down · 문제 주도)', sub: 'What(문제)이 명확할 때 4단계 전개', badge: 'TOP-DOWN', badgeTone: 'blue', lines: ['1. 문제 탐색 (비즈니스 모델 5영역)', '2. 문제 정의 (데이터 문제로 변환)', '3. 해결방안 탐색 (역량·인프라 고려)', '4. 타당성 검토 (경제적·데이터·기술적)'] },
                { id: 'bu', x: 435, y: 36, w: 355, h: 170, tone: 'violet', title: '상향식 (Bottom-Up · 데이터 주도)', sub: '문제가 모호할 때 데이터에서 가치 발견', badge: 'BOTTOM-UP', badgeTone: 'violet', lines: ['• 사내외 원천 데이터 폭넓은 탐색', '• 비지도학습(군집·연관규칙) 중심', '• 프로토타이핑으로 가설 신속 반복', '• 디자인 씽킹(발산→수렴)과 결합'] },
                { id: 'quad', x: 55, y: 245, w: 710, h: 145, tone: 'green', pulse: true, title: '분석 대상(What) × 분석 방법(How) 4유형 매트릭스', sub: '필기 1과목 100% 출제 빈출 개념', badge: '2x2 MATRIX', badgeTone: 'green', lines: ['• 대상 Known + 방법 Known → 최적화 (Optimization): 기존 업무 효율 극대화', '• 대상 Known + 방법 Unknown → 솔루션 (Solution): 알려진 문제의 새 해법 찾기', '• 대상 Unknown + 방법 Known → 통찰 (Insight)  |  대상 Unknown + 방법 Unknown → 발견 (Discovery)'] }
              ],
              wires: [
                { id: 'tb1', d: 'M 201 206 L 300 245', style: 'normal' },
                { id: 'tb2', d: 'M 612 206 L 520 245', style: 'ok' }
              ],
              packets: [
                { wire: 'tb1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'tb2', kind: 'meta', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '우선순위 매트릭스(시급성×난이도)',
            badge: '포트폴리오 4분면',
            badgeTone: 'green',
            title: '시급성은 높고 난이도는 낮은 "3사분면" 과제부터 즉시 착수해야 합니다',
            body: '<p>발굴된 분석 과제 수십 개를 동시에 진행할 수 없으므로 <b>투자 대비 효과(ROI)</b> 기준으로 우선순위를 매깁니다. 핵심 평가 축은 두 가지입니다: 비즈니스 가치와 전략적 중요도를 뜻하는 <span class="term">시급성(Urgency · Value)</span>과, 데이터 확보·기술·비용 장벽을 뜻하는 <span class="term">난이도(Difficulty · Investment)</span>입니다.</p><p>4분면 포트폴리오에서 <b>3사분면(시급성 높음 · 난이도 낮음)</b>이 가장 먼저 실행할 최우선 과제(Quick-Win)입니다. 이후 시급성 중심 전략이면 <b>3 → 4 → 2</b> 순으로, 난이도(기술 장벽 낮은 순) 중심이면 <b>3 → 1 → 2</b> 순으로 확장하며, 1사분면(시급성 낮음·난이도 낮음)은 즉각 적용 가능합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '사분면 번호 암기 주의!',
              text: 'K-DATA 교재 기준 X축=난이도(좌:낮음, 우:높음), Y축=시급성(상:높음, 하:낮음)일 때: 좌상=3사분면(최우선!), 우상=4사분면(전략적 투자), 좌하=1사분면(즉시 적용), 우하=2사분면(추후 고려)입니다.'
            },
            glossary: [
              {
                term: '시급성(Urgency / 비즈니스 가치)',
                easy: '지금 당장 해결했을 때 매출 증대·비용 절감·전략 목표 달성에 얼마나 큰 효과를 내는지를 나타냅니다.',
                analogy: '응급실 트리아지에서 생명에 직결된 환자(높은 시급성)를 먼저 치료하는 기준과 같습니다.',
                examTip: '전략적 중요도와 목표가치(KPI)가 시급성을 결정하는 핵심 요소입니다.'
              },
              {
                term: '난이도(Difficulty / 투자 비용)',
                easy: '데이터 수집 가능성, 알고리즘 복잡도, 예산·인력·기간 등 과제를 완성하기까지 넘어야 할 기술·비용 장벽입니다.',
                analogy: '레시피가 간단하고 재료도 집에 다 있으면 난이도 하, 희귀 재료와 고급 장비가 필요하면 난이도 상입니다.',
                examTip: '시급성↑·난이도↓(3사분면)가 ROI가 가장 높은 1순위 착수 과제입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '3사분면(시급성↑·난이도↓): 최우선 적용 (Quick-Win)' },
              { type: 'add', text: '4사분면(시급성↑·난이도↑): 중장기 전략 투자 (시급성 기준 3→4→2)' },
              { type: 'mod', text: '1사분면(시급성↓·난이도↓): 즉시 적용 가능 / 2사분면(시급성↓·난이도↑): 보류' }
            ],
            paper: '<b>참고 기준:</b> K-DATA 빅데이터분석기사 1과목 — 분석 마스터플랜 우선순위 평가(ROI 포트폴리오)',
            hud: [
              { label: '최우선(1순위)', value: '3사분면 (시급↑·난이↓)', level: 'good' },
              { label: '시급성 우선', value: '3 → 4 → 2 영역', level: 'neutral' },
              { label: '난이도 우선', value: '3 → 1 → 2 영역', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'q3', x: 28, y: 34, w: 355, h: 165, tone: 'green', pulse: true, title: 'III 영역 · 시급성 높음 / 난이도 낮음', sub: '최우선 실행 (Quick-Win · 최고 ROI)', badge: '1순위 착수', badgeTone: 'green', lines: ['• 적은 비용·짧은 기간으로 큰 비즈니스 성과', '• 시급성/난이도 어느 기준이든 무조건 1순위', '• 경영진 신뢰 확보용 초기 성공 사례'] },
                { id: 'q4', x: 432, y: 34, w: 355, h: 165, tone: 'blue', title: 'IV 영역 · 시급성 높음 / 난이도 높음', sub: '전략적 중장기 프로젝트', badge: '시급성 2순위', badgeTone: 'blue', lines: ['• 가치는 크지만 데이터·인프라 투자 필요', '• 시급성 중심 전개 시: III → IV → II', '• 단계적 PoC로 기술 리스크 분할 관리'] },
                { id: 'q1', x: 28, y: 230, w: 355, h: 165, tone: 'amber', title: 'I 영역 · 시급성 낮음 / 난이도 낮음', sub: '현업 즉시 적용 가능', badge: '난이도 2순위', badgeTone: 'amber', lines: ['• 구현이 쉬워 여유 리소스로 신속 처리', '• 난이도 중심 전개 시: III → I → II', '• 단기 업무 자동화·리포트 개선 등'] },
                { id: 'q2', x: 432, y: 230, w: 355, h: 165, tone: 'red', faded: true, title: 'II 영역 · 시급성 낮음 / 난이도 높음', sub: '투자 보류 · 재검토 대상', badge: '최후순위', badgeTone: 'red', lines: ['• 비용·기간은 큰데 당장 비즈니스 효과 낮음', '• 기술 성숙 또는 환경 변화 시 재평가'] }
              ],
              wires: [
                { id: 'qw1', d: 'M 383 116 L 432 116', style: 'ok', label: '시급성 기준', labelX: 407, labelY: 100 },
                { id: 'qw2', d: 'M 205 199 L 205 230', style: 'warn', label: '난이도 기준', labelX: 255, labelY: 215 }
              ],
              packets: [
                { wire: 'qw1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'qw2', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'bda-1-4-governance-maturity',
        unit: '1-4',
        title: '분석 거버넌스 · 조직 구조(집중/기능/분산) & 성숙도 모델',
        subtitle: '기업의 데이터 분석 역량을 진단하는 준비도·성숙도(4단계)와 분석 조직 3가지 배치 형태',
        tags: [
          { text: '거버넌스', tone: 'blue' },
          { text: '성숙도 모델', tone: 'violet' }
        ],
        goals: [
          '분석 거버넌스 5대 구성요소(조직·과제 기획/운영 프로세스·시스템·데이터·교육/마인드 육성) 파악',
          '분석 조직 3유형(집중형·기능형·분산형)의 장단점과 중복/협업 트레이드오프 구분',
          '분석 성숙도 4단계(도입→활용→확산→최적화)와 준비도×성숙도 4분면(정착·준비·확산·도입) 이해'
        ],
        legend: [
          { kind: 'data', label: '조직·프로세스 흐름' },
          { kind: 'ok', label: '성숙도 고도화' },
          { kind: 'warn', label: '중복·사일로 주의' }
        ],
        steps: [
          {
            short: '분석 조직 3유형 (집중·기능·분산)',
            badge: '거버넌스 체계',
            badgeTone: 'blue',
            title: '분석가를 한 곳에 모을까(집중), 부서마다 둘까(기능), 파견 보낼까(분산)?',
            body: '<p><span class="term">분석 거버넌스</span>는 기업이 데이터를 일회성 프로젝트가 아니라 지속 가능한 경영 자산으로 관리하는 체계입니다. 핵심 의사결정 중 하나가 <b>분석 조직 구조</b> 선택입니다.</p><p>① <b>집중 구조</b>: 별도 전담 분석 부서가 전사 과제를 총괄합니다. 전문성과 우선순위 관리가 좋지만, 현업 부서와 분석 업무가 <b>이중화·중복</b>될 수 있습니다. ② <b>기능 구조</b>: 마케팅·영업 등 각 현업 부서가 자체 분석을 수행합니다. 현업 밀착은 좋지만 전사 시각이 부족하고 과거 실적 집계 수준에 머뭅니다. ③ <b>분산 구조</b>: 전담 분석 조직 인력을 현업 부서에 직접 파견 배치해 <b>신속한 협업과 전사 표준</b>을 모두 챙기는 가장 이상적인 형태입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험 1초 판별 키워드',
              text: '"현업과 분석 업무 중복/이원화 가능성" → 집중 구조! / "전사적 핵심 분석이 어렵고 과거 실적 분석 국한" → 기능 구조! / "분석 인력을 현업에 직접 배치·신속 대응" → 분산 구조!'
            },
            glossary: [
              {
                term: '분석 거버넌스(Analytics Governance)',
                easy: '누가 어떤 권한과 절차로 데이터를 수집·분석·활용하고 교육할지 정해 놓은 전사 관리 체계입니다.',
                analogy: '회사에서 돈을 아무나 쓰지 않고 예산 편성·결재·감사 규정을 두듯, 데이터 활용의 교통법규를 정하는 것입니다.',
                examTip: '5대 구성요소: 조직(Organization), 프로세스(Process), 시스템(System), 데이터(Data), 마인드셋/교육(Culture).'
              },
              {
                term: 'CoE(Center of Excellence)',
                easy: '전사 분석 표준·방법론·인재 육성을 이끄는 최정예 분석 전담 조직(센터)을 말합니다.',
                analogy: '각 지점에 레시피와 품질 기준을 전파하는 본사 R&D 센터와 같습니다.',
                examTip: '집중 구조나 분산 구조에서 전사 분석 역량을 유지하는 컨트롤타워 역할을 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '집중 구조: 전사 전담 조직, 전략적 우선순위 강점 ↔ 현업과 이중화 위험' },
              { type: 'add', text: '기능 구조: 각 현업 부서 자체 수행 ↔ 전사 통합 부족·과거 실적 국한' },
              { type: 'add', text: '분산 구조: 전담 인력을 현업에 파견·배치 → 신속 대응 + 베스트 프랙티스 공유' }
            ],
            paper: '<b>참고 기준:</b> K-DATA 빅데이터분석기사 1과목 — 분석 거버넌스 및 조직 구조',
            hud: [
              { label: '집중형', value: '전담 조직 (이중화 주의)', level: 'neutral' },
              { label: '기능형', value: '부서별 자체 (시야 협소)', level: 'warn' },
              { label: '분산형', value: '현업 파견 배치 (최적)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'org1', x: 24, y: 65, w: 235, h: 270, tone: 'blue', title: '1. 집중 구조 (Centralized)', sub: '별도 전사 분석 전담 부서', badge: '전담팀', badgeTone: 'blue', lines: ['• 장점: 전사 핵심 과제 집중', '• 장점: 분석 전문성 극대화', '• 단점: 현업 부서와 분석 업무', '  이중화·중복 발생 가능'] },
                { id: 'org2', x: 292, y: 65, w: 235, h: 270, tone: 'amber', title: '2. 기능 구조 (Functional)', sub: '각 현업 부서가 직접 분석', badge: '부서별', badgeTone: 'amber', lines: ['• 장점: 현업 도메인 이해 높음', '• 단점: 전사적 통합 관점 부족', '• 단점: 단순 과거 실적 집계에', '  국한되기 쉬움 (사일로)'] },
                { id: 'org3', x: 560, y: 65, w: 235, h: 270, tone: 'green', pulse: true, title: '3. 분산 구조 (Decentralized)', sub: '분석가를 현업 부서에 파견 배치', badge: '협업 최적', badgeTone: 'green', lines: ['• 장점: 현업 요구에 신속 대응', '• 장점: 전사 CoE 표준 유지', '• 장점: 분석 결과 즉시 적용', '• 단점: 부서 간 우선순위 조율'] }
              ],
              wires: [
                { id: 'og1', d: 'M 259 200 L 292 200', style: 'normal' },
                { id: 'og2', d: 'M 527 200 L 560 200', style: 'ok' }
              ],
              packets: [
                { wire: 'og1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'og2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '분석 성숙도 4단계 & 준비도 진단',
            badge: 'CMMI 기반 모델',
            badgeTone: 'violet',
            title: '도입 → 활용 → 확산 → 최적화: 우리 회사의 데이터 체력 진단표',
            body: '<p>기업의 현재 분석 수준은 <b>분석 준비도(Readiness: 6개 영역)</b>와 <b>분석 성숙도(Maturity: 3개 부문 — 비즈니스·조직/역량·IT)</b>로 진단합니다. CMMI 모델을 차용한 <span class="term">분석 성숙도 4단계</span>는 <b>① 도입 단계</b>(실적 데이터 기반 단순 집계) → <b>② 활용 단계</b>(미래 예측·시뮬레이션 시작, 담당자 배치) → <b>③ 확산 단계</b>(전사 6개 부서 이상 공유, 실시간 대시보드·분석 CoE 운영) → <b>④ 최적화 단계</b>(분석이 기업 혁신·경영 핵심으로 내재화, 외부 생태계 연계)로 진화합니다.</p><p>준비도(높음/낮음)와 성숙도(높음/낮음)를 교차하면 <b>도입형(준비↓·성숙↓)</b>, <b>준비형(준비↓·성숙↑)</b>, <b>정착형(준비↑·성숙↓)</b>, <b>확산형(준비↑·성숙↑)</b> 4유형으로 처방이 내려집니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '준비형 vs 정착형 헷갈림 주의!',
              text: '준비도↓·성숙도↑ = "준비형"(기본 인프라·데이터 준비가 부족하니 사전 준비부터!), 준비도↑·성숙도↓ = "정착형"(준비는 잘 됐으니 조직에 분석 문화를 정착시킬 차례!)입니다.'
            },
            glossary: [
              {
                term: '분석 준비도(Analytics Readiness)',
                easy: '기업이 데이터 분석을 시작할 기본 여건(업무파악·인력·기법·데이터·문화·IT인프라 6개 영역)이 얼마나 갖춰졌는지 점수화한 지표입니다.',
                analogy: '마라톤을 뛰기 전 운동화·체력·코스 지도가 얼마나 준비됐는지 체크하는 사전 점검표입니다.',
                examTip: '분석 준비도 6개 영역(업무·인력/조직·기법·데이터·문화·IT인프라)을 알아두면 보기를 쉽게 거를 수 있습니다.'
              },
              {
                term: '분석 성숙도 4단계',
                easy: 'CMMI 소프트웨어 성숙도 모델을 데이터 분석에 적용해 "도입 → 활용 → 확산 → 최적화" 4단계로 구분한 기준입니다.',
                analogy: '영어 공부에서 단어 암기(도입) → 회화 시도(활용) → 업무 회의 사용(확산) → 원어민 수준 협상(최적화)의 성장 단계입니다.',
                examTip: '확산 단계(전사 공유·CoE·실시간 대시보드)와 최적화 단계(비즈니스 혁신·외부 환경 연계)의 차이를 꼭 기억하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '성숙도 4단계: 도입(실적 집계) → 활용(예측/시뮬) → 확산(전사 CoE) → 최적화(혁신)' },
              { type: 'add', text: '준비도×성숙도 4유형: 도입형(↓↓) · 준비형(↓↑) · 정착형(↑↓) · 확산형(↑↑)' }
            ],
            paper: '<b>참고 모델:</b> CMMI Institute & K-DATA 분석 성숙도/준비도 진단 프레임워크',
            hud: [
              { label: '성숙도 순서', value: '도입→활용→확산→최적화', level: 'good' },
              { label: '준비↓ · 성숙↑', value: '준비형 (인프라 보강)', level: 'warn' },
              { label: '준비↑ · 성숙↓', value: '정착형 (문화 내재화)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 22, y: 40, w: 172, h: 175, tone: 'neutral', title: '1. 도입 단계', sub: '단순 실적 집계', badge: 'LV 1', badgeTone: 'amber', lines: ['• 과거 실적 데이터', '• 부서 내 개별 리포트', '• DW 기초 구축'] },
                { id: 'm2', x: 222, y: 40, w: 172, h: 175, tone: 'blue', title: '2. 활용 단계', sub: '예측·시뮬레이션', badge: 'LV 2', badgeTone: 'blue', lines: ['• 미래 예측 모델 도입', '• 분석 전담자 배치', '• 데이터 마트 활용'] },
                { id: 'm3', x: 422, y: 40, w: 172, h: 175, tone: 'violet', title: '3. 확산 단계', sub: '전사 공유 · CoE', badge: 'LV 3', badgeTone: 'violet', lines: ['• 전사 CoE 조직 운영', '• 실시간 대시보드', '• 전사 분석 문화 확산'] },
                { id: 'm4', x: 622, y: 40, w: 172, h: 175, tone: 'green', pulse: true, title: '4. 최적화 단계', sub: '경영 혁신 내재화', badge: 'LV 4', badgeTone: 'green', lines: ['• 분석 기반 사업 혁신', '• 외부 빅데이터 연계', '• 자동 의사결정 체계'] },
                { id: 'diag', x: 55, y: 255, w: 710, h: 135, tone: 'blue', title: '분석 준비도(Readiness) × 분석 성숙도(Maturity) 4대 기업 유형 처방', sub: '단골 출제: 준비형 vs 정착형 위치 정확히 구분하기', badge: '4 QUADRANTS', badgeTone: 'blue', lines: ['• 준비도 낮음 + 성숙도 낮음 → 도입형 (분석 환경 기초 구축)  |  준비도 높음 + 성숙도 높음 → 확산형 (지속 고도화)', '• 준비도 낮음 + 성숙도 높음 → 준비형 (데이터·IT 사전 준비 보강)  |  준비도 높음 + 성숙도 낮음 → 정착형 (우선 정착 유도)'] }
              ],
              wires: [
                { id: 'lv1', d: 'M 194 127 L 222 127', style: 'normal' },
                { id: 'lv2', d: 'M 394 127 L 422 127', style: 'normal' },
                { id: 'lv3', d: 'M 594 127 L 622 127', style: 'ok' },
                { id: 'lv4', d: 'M 410 215 L 410 255', style: 'ok' }
              ],
              packets: [
                { wire: 'lv1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'lv2', kind: 'meta', count: 1, speed: 0.45 },
                { wire: 'lv3', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'lv4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  }
];
