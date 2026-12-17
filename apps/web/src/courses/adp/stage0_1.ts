import type { CourseModule } from '@diagram-hub/shared';

export const adpStage0_1: CourseModule[] = [
  {
    id: 'adp-m0',
    code: 'Stage 0',
    title: 'ADP 전략 · 데이터 이해 · 처리기술',
    color: '#0284c7',
    lessons: [
      {
        id: 'adp-0-1-exam-strategy',
        unit: '0-1',
        title: 'ADP 필기(70점) · 실기 CBT(75점) 합격 구조와 생존 전략',
        subtitle: '국내 최고 난이도 데이터 국가공인 자격증의 필기 5과목·서술형 1문항과 4시간 오픈북 실기 돌파법',
        tags: [
          { text: '합격 전략', tone: 'blue' },
          { text: 'K-DATA 공식', tone: 'mint' }
        ],
        goals: [
          'ADP 필기 5과목(객관식 80문항 + 서술형 1문항) 70점 합격·과목별 40% 과락 기준 파악',
          'ADP 실기 CBT(240분, 인터넷 차단 오픈북) 75점 합격선과 ML·통계·시계열 배점 구조 이해',
          '단순 코드 출력이 아닌 분석 근거·시각화·비즈니스 제언 리포트 채점 포인트 설계'
        ],
        legend: [
          { kind: 'data', label: '과목·문제 흐름' },
          { kind: 'ok', label: '합격선 확보 경로' },
          { kind: 'warn', label: '과락·감점 위험 구간' }
        ],
        steps: [
          {
            short: '필기 5과목 & 70점 컷라인',
            badge: '필기 180분',
            badgeTone: 'blue',
            title: '평균 60점이 아닌 70점 합격선과 서술형 1문항(20점)이 승부를 가릅니다',
            body: '<p><b>ADP(데이터분석 전문가)</b>는 한국데이터산업진흥원(K-DATA)이 주관하는 국가공인 자격으로, 빅데이터분석기사보다 한 단계 높은 <b>필기 총점 70점 이상(과목별 40% 미만 과락)</b>을 요구합니다. 시험 시간은 180분이며, 1~5과목 객관식 80문항(80점)과 <span class="term">서술형 1문항(20점)</span>으로 구성됩니다.</p><p>배점 비중이 가장 큰 <b>4과목(데이터 분석 · 30문항 + 서술형 연계)</b>이 전체 당락의 핵심입니다. 1~3과목과 5과목(시각화)에서 안정적으로 80% 이상을 확보해 점수를 쌓고, 4과목 수리통계·회귀·시계열·마이닝과 서술형 1문항에서 12점 이상을 얻어 <b>75점 안전권</b>을 노리는 것이 정석입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'ADP 필기 서술형(20점) 방어 공식',
              text: '서술형은 주로 4과목(회귀 진단, 시계열 ARIMA, 군집/분류 평가, 분석 기획)에서 출제됩니다. 정의 → 수식/원리 → 장단점 및 실무 적용 3단 구조로 핵심 키워드를 빠짐없이 적어야 부분 점수를 극대화할 수 있습니다.'
            },
            glossary: [
              {
                term: 'ADP(Advanced Data Analytics Professional)',
                easy: '데이터 이해·처리·기획·고급 통계/ML 분석·시각화 전 과정을 전문가 수준으로 검증하는 국내 최고 수준의 국가공인 데이터 분석 자격증입니다.',
                analogy: 'ADsP와 빅데이터분석기사가 운전면허 2종·1종이라면, ADP는 실제 레이싱 트랙에서 차량 세팅부터 주행 리포트까지 완주해야 하는 프로 드라이버 라이선스에 가깝습니다.',
                examTip: '필기 70점(과락 40%), 실기 75점으로 일반 국가기술자격(60점)보다 합격 기준이 10~15점 높으므로 빈틈없는 개념 정리가 필수입니다.'
              },
              {
                term: '과목별 과락(40% 미만)',
                easy: '전체 합산 점수가 70점을 넘더라도 5개 과목 중 단 하나라도 배점의 40% 미만이면 불합격 처리되는 규칙입니다.',
                analogy: '5개 방수 칸막이 중 4개가 튼튼해도 1개에 구멍이 나면 배가 가라앉는 구조와 같습니다.',
                examTip: '문항 수가 적은 1과목(데이터 이해)·5과목(데이터 시각화)은 몇 문제만 틀려도 과락 위험이 생기므로 기출 용어를 꼼꼼히 챙겨야 합니다.'
              },
              {
                term: '응시 자격 요건',
                easy: 'ADP는 경력·학력 요건(예: 관련 석사, 학사+경력, ADsP 취득 등) 중 하나를 충족해야 응시할 수 있는 전문가 등급 자격입니다.',
                analogy: '기술사나 전문의 시험처럼 일정 실무 경험이나 하위 자격(ADsP)을 거친 뒤 도전하는 상위 자격 관문입니다.',
                examTip: '비전공자라도 ADsP(준전문가)를 먼저 취득하면 경력 제한 없이 ADP 응시 자격이 즉시 부여됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '필기 5과목 객관식 80점 + 서술형 20점 = 총 100점 (180분, 70점 이상 합격)' },
              { type: 'mod', text: '4과목(데이터 분석) 고비중 집중 공략 + 1·2·3·5과목 고득점 안전판 구축' }
            ],
            paper: '<b>공식 기준:</b> 한국데이터산업진흥원(K-DATA), <i>국가공인 데이터분석 전문가(ADP) 자격검정 출제기준</i>',
            hud: [
              { label: '필기 합격선', value: '총 70점↑ (과락 40%)', level: 'warn' },
              { label: '문항 구성', value: '객관식 80 + 서술형 1', level: 'neutral' },
              { label: '최대 비중', value: '4과목(통계·ML·시계열)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's12', x: 22, y: 36, w: 172, h: 170, tone: 'blue', title: '1·2과목 이해·처리', sub: '기초 · 빅데이터 인프라', badge: '80%+ 목표', badgeTone: 'blue', lines: ['• DIKW · 5V · 거버넌스', '• HDFS · MapReduce', '• Spark · NoSQL'] },
                { id: 's35', x: 214, y: 36, w: 172, h: 170, tone: 'green', title: '3·5과목 기획·시각화', sub: '방법론 · 인포그래픽', badge: '85%+ 목표', badgeTone: 'green', lines: ['• KDD · CRISP-DM', '• 마스터플랜 · ROI', '• 시간·공간·관계 차트'] },
                { id: 's4', x: 406, y: 36, w: 185, h: 170, tone: 'violet', pulse: true, title: '4과목 데이터 분석', sub: '최대 배점 · 핵심 관문', badge: '핵심 승부처', badgeTone: 'violet', lines: ['• 수리통계 · ANOVA', '• 회귀 · ARIMA 시계열', '• ML · 군집 · 텍스트'] },
                { id: 'essay', x: 611, y: 36, w: 180, h: 170, tone: 'amber', title: '서술형 1문항', sub: '20점 배점 · 논리 전개', badge: '12~16점 방어', badgeTone: 'amber', lines: ['• 정의 + 수식/알고리즘', '• 장단점 및 한계점', '• 실무 활용 제언'] },
                { id: 'pass', x: 115, y: 264, w: 590, h: 126, tone: 'green', title: 'ADP 필기 최종 합격 게이트 (180분)', sub: '총점 70점 이상 AND 5개 과목 모두 40% 이상 득점', badge: 'PASS >= 70', badgeTone: 'green', lines: ['• 객관식 80점 중 58~62점 확보 + 서술형 12~16점 획득 시 70~78점 안정 합격', '• 필기 합격 후 2년간 실기 CBT 응시 자격 부여'] }
              ],
              wires: [
                { id: 'w1', d: 'M 108 206 L 220 264', style: 'ok' },
                { id: 'w2', d: 'M 300 206 L 340 264', style: 'ok' },
                { id: 'w3', d: 'M 498 206 L 460 264', style: 'normal' },
                { id: 'w4', d: 'M 701 206 L 590 264', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'signal', count: 3, speed: 0.48 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: '실기 240분 CBT & 75점 돌파',
            badge: '실기 75점 컷',
            badgeTone: 'red',
            title: 'ADP 실기는 "코드를 돌리는 시험"이 아니라 "분석 보고서를 제출하는 시험"입니다',
            body: '<p>ADP 실기는 <b>4시간(240분) CBT</b>로 진행되며, Python(Jupyter Notebook) 또는 R 환경에서 <b>인터넷이 차단된 상태의 지류/PDF 오픈북</b>(규정에 따라 도서 지참 허용 범위 확인 필요)으로 문제를 풉니다. 합격 기준은 무려 <b>75점 이상</b>으로, 통상 <b>머신러닝 과제(약 50점)</b>와 <b>통계·시계열 분석 과제(약 50점)</b> 두 축으로 출제됩니다.</p><p>빅데이터분석기사와 가장 큰 차이는 <span class="term">채점 방식</span>입니다. 정답 CSV만 내는 것이 아니라, <b>전처리 선택 이유 · 시각화 해석 · 모델 선정 근거 · 가설검정 통계량과 귀무가설 기각 여부 · 실무 시사점</b>을 마크다운(Markdown)과 코드 실행 결과로 깔끔히 제출해야 만점에 가까워집니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실기 탈락 1순위 원인: 근거 없는 코드 나열',
              text: '모델 정확도가 아무리 높아도 "왜 결측치를 KNN으로 대치했는지", "왜 SMOTE 후 F1-Score를 선택했는지", "잔차 정규성이 깨져 비모수 검정으로 전환했는지" 설명을 누락하면 대량 감점됩니다.'
            },
            glossary: [
              {
                term: '오픈북 CBT(인터넷 차단)',
                easy: '외부 검색·AI 사용이 막힌 시험장 PC에서 오프라인 실행 환경(Jupyter 등)과 허용된 참고 자료만으로 분석 보고서를 완성하는 시험 방식입니다.',
                analogy: '요리 경연장에서 레시피 책은 들고 들어갈 수 있지만, 4시간 안에 재료 손질·조리·플레이팅·요리 설명서까지 혼자 끝내야 하는 방식입니다.',
                examTip: '책을 뒤적이는 시간을 줄이려면 전처리·ML·통계검정·시계열 표준 파이프라인을 몸에 익혀두고, 책은 파라미터 이름 확인용으로만 쓰세요.'
              },
              {
                term: 'ML 50점 + 통계 50점 구조',
                easy: '실기 100점 만점이 대체로 머신러닝 종합 과제(EDA·전처리·모델 비교·해석) 절반과 통계/시계열 가설검정 과제 절반으로 나뉘는 출제 패턴입니다.',
                analogy: '전반전은 예측 엔지니어링, 후반전은 수리통계학자로 뛰어야 75점이라는 높은 고지를 넘을 수 있는 2부제 경기입니다.',
                examTip: '한쪽 영역을 통째로 포기하면 최대 50점에 묶여 절대 합격할 수 없습니다. 통계 검정 소문항에서 확실히 35~45점을 챙겨야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '실기 240분(4시간) CBT · 총점 75점 이상 합격 (과락 없음)' },
              { type: 'add', text: '코드 실행 결과 + 시각화 그래프 + 논리적 해석(Markdown) 통합 채점' }
            ],
            paper: '<b>실기 안내:</b> K-DATA ADP 실기 시험 수험자 유의사항 및 Python(pandas·sklearn·scipy·statsmodels) 실행 환경 가이드',
            hud: [
              { label: '실기 합격선', value: '75점 이상 (240분)', level: 'bad' },
              { label: '출제 양축', value: 'ML 50점 + 통계/시계열 50점', level: 'neutral' },
              { label: '고득점 열쇠', value: '근거 서술 + 누수 차단', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ml', x: 24, y: 38, w: 238, h: 196, tone: 'blue', title: '파트 A · 머신러닝 종합 (50점)', sub: '120분 배정 목표', badge: '38~45점 목표', badgeTone: 'blue', lines: ['• EDA · 분포/이상치 시각화', '• 누수 없는 결측·SMOTE', '• 3종 모델 + 교차검증 튜닝', '• SHAP 해석 & 실무 제언'] },
                { id: 'st', x: 291, y: 38, w: 238, h: 196, tone: 'violet', title: '파트 B · 통계/시계열 (50점)', sub: '90분 배정 목표', badge: '38~45점 목표', badgeTone: 'violet', lines: ['• 정규성·등분산 사전 진단', '• ANOVA / 비모수 / 카이제곱', '• 회귀 진단 / 생존·공정능력', '• ADF · ACF/PACF · SARIMA'] },
                { id: 'doc', x: 558, y: 38, w: 234, h: 196, tone: 'amber', title: '채점자 설득 리포트 (공통)', sub: '최종 30분 검산·정리', badge: '감점 방지', badgeTone: 'amber', lines: ['• 가설(H0/H1) 명시', '• 기법 선택 근거 2줄 요약', '• 모든 셀 에러 없이 재실행', '• 결론 수치 + 비즈니스 액션'] },
                { id: 'gate', x: 115, y: 280, w: 590, h: 112, tone: 'green', pulse: true, title: 'ADP 실기 최종 합격 (75점 이상)', sub: 'ML(40+) + 통계/시계열(40+) = 80점+ 안정권 설계', badge: 'PASS >= 75', badgeTone: 'green', lines: ['• 실행 출력 + 그래프 + 논리적 해석이 한 문서에 완결되어야 최종 통과'] }
              ],
              wires: [
                { id: 'w1', d: 'M 143 234 L 250 280', style: 'ok', label: 'ML 50점', labelX: 170, labelY: 260 },
                { id: 'w2', d: 'M 410 234 L 410 280', style: 'normal', label: '통계 50점', labelX: 446, labelY: 260 },
                { id: 'w3', d: 'M 675 234 L 570 280', style: 'warn', label: '리포트 검산', labelX: 648, labelY: 260 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-0-2-dikw-bigdata',
        unit: '0-2',
        title: 'DIKW 피라미드 · 데이터 유형 · 빅데이터 5V와 가치 패러다임',
        subtitle: '1과목 단골 개념: 원시 사실(Data)이 지혜(Wisdom)로 진화하는 계층과 암묵지/형식지 SECI 모델',
        tags: [
          { text: '1과목 핵심', tone: 'blue' },
          { text: '필기 단골', tone: 'sand' }
        ],
        goals: [
          'DIKW 피라미드(Data-Information-Knowledge-Wisdom) 4단계 정의와 예시 정확히 구분',
          '암묵지(Tacit)와 형식지(Explicit)의 4단계 상호작용(SECI 모델: 공통화·표출화·연결화·내면화) 이해',
          '빅데이터 3V/5V 특징과 데이터 유형(정형·반정형·비정형) 및 4대 통계 척도 구분'
        ],
        legend: [
          { kind: 'data', label: '가공·추상화 상승' },
          { kind: 'signal', label: 'SECI 지식 변환' },
          { kind: 'ok', label: '비즈니스 가치 창출' }
        ],
        steps: [
          {
            short: 'DIKW 피라미드 & SECI 지식변환',
            badge: '1과목 1순위',
            badgeTone: 'blue',
            title: '가공되지 않은 숫자(Data)에 맥락·패턴·창의가 더해져 지혜(Wisdom)가 됩니다',
            body: '<p><span class="term">DIKW 피라미드</span>는 데이터가 의사결정 자산으로 고도화되는 4단계 계층입니다. <b>데이터(Data)</b>는 가공 전의 객관적 사실(예: A마트 연필 100원, B마트 200원), <b>정보(Information)</b>는 데이터의 가공·비교로 도출된 의미(A마트 연필이 더 싸다), <b>지식(Knowledge)</b>은 정보를 구조화해 일반화한 규칙(상대적으로 저렴한 A마트에서 문구류를 사야 한다), <b>지혜(Wisdom)</b>는 지식을 다른 영역까지 창의적으로 확장하는 통찰(A마트의 다른 상품들도 저렴할 것이다)입니다.</p><p>또한 조직 내 지식은 개인 머릿속 노하우인 <b>암묵지</b>와 문서·매뉴얼화된 <b>형식지</b>로 나뉘며, 노나카(Nonaka)의 <b>SECI 모델</b>(공통화 → 표출화 → 연결화 → 내면화)을 통해 나선형으로 축적됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'SECI 4단계 암기 치트키 (암→암 / 암→형 / 형→형 / 형→암)',
              text: '공통화(암묵→암묵: 도제식 경험 공유) · 표출화(암묵→형식: 매뉴얼 작성) · 연결화(형식→형식: 문서 결합/DB화) · 내면화(형식→암묵: 매뉴얼을 읽고 체득).'
            },
            glossary: [
              {
                term: 'DIKW 피라미드',
                easy: '단순 사실(Data) → 맥락 있는 정보(Information) → 패턴화된 지식(Knowledge) → 창의적 통찰(Wisdom)으로 올라가는 가치 사다리입니다.',
                analogy: '신호등 불빛 색깔(Data) → "빨간불이다"(Information) → "빨간불엔 멈춰야 한다"(Knowledge) → "비 오는 날엔 제동거리가 기니 노란불부터 미리 감속하자"(Wisdom)와 같습니다.',
                examTip: 'ADP 필기에서는 구체적 문장 예시 4개를 주고 어느 단계에 해당하는지 연결하는 문제가 단골로 출제됩니다.'
              },
              {
                term: '암묵지 vs 형식지',
                easy: '암묵지는 장인의 손맛처럼 말로 적기 어려운 개인 경험이고, 형식지는 레시피·교과서·코드처럼 문서화해 남에게 전달할 수 있는 지식입니다.',
                analogy: '베테랑 분석가의 직관(암묵지)을 팀 위키와 표준 파이썬 템플릿(형식지)으로 정리하는 과정이 바로 "표출화"입니다.',
                examTip: '표출화(암묵→형식)와 내면화(형식→암묵)의 방향을 거꾸로 꼬아 내는 함정 선지를 조심하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'DIKW 4단계(객관적 사실 → 의미 도출 → 패턴 규칙 → 창의적 일반화) 구분' },
              { type: 'add', text: 'SECI 지식 변환 4단계(공통화·표출화·연결화·내면화) 방향 매핑' }
            ],
            paper: '<b>핵심 문헌:</b> Ikujiro Nonaka & Hirotaka Takeuchi (1995), <i>The Knowledge-Creating Company</i>; K-DATA 《데이터 분석 전문가 가이드》 1과목',
            hud: [
              { label: '가치 계층', value: 'Data → Info → Know → Wisdom', level: 'good' },
              { label: '지식 변환', value: 'SECI 4단계 순환', level: 'neutral' },
              { label: '출제 빈도', value: '1과목 최상위 단골', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'd', x: 30, y: 310, w: 360, h: 78, tone: 'neutral', title: '1. Data (데이터)', sub: '가공 전 객관적 사실 · 원시 로그/수치', badge: 'Raw Fact', badgeTone: 'blue', lines: ['• "A마트 100원, B마트 200원"'] },
                { id: 'i', x: 65, y: 220, w: 290, h: 74, tone: 'blue', title: '2. Information (정보)', sub: '가공·비교를 통한 패턴과 의미 부여', lines: ['• "A마트 연필이 100원 더 저렴하다"'] },
                { id: 'k', x: 100, y: 130, w: 220, h: 74, tone: 'violet', title: '3. Knowledge (지식)', sub: '일반화된 규칙 · 예측 가능한 구조', lines: ['• "연필은 A마트에서 사야 유리"'] },
                { id: 'w', x: 130, y: 38, w: 160, h: 76, tone: 'green', pulse: true, title: '4. Wisdom (지혜)', sub: '창의적 통찰 · 확장', badge: '최고 가치', badgeTone: 'green', lines: ['• "타 상품도 저렴할 것"'] },
                { id: 'seci', x: 435, y: 50, w: 355, h: 335, tone: 'sand', title: 'SECI 조직 지식 변환 순환', sub: '암묵지(개인 경험) ↔ 형식지(문서·DB)', badge: '필기 필수', badgeTone: 'amber', lines: ['• 공통화 (Socialization): 암묵 → 암묵', '  예) 멘토링, 현장 관찰, 도제 학습', '• 표출화 (Externalization): 암묵 → 형식', '  예) 분석 매뉴얼·코드 문서화', '• 연결화 (Combination): 형식 → 형식', '  예) 보고서 통합, DW/위키 구축', '• 내면화 (Internalization): 형식 → 암묵', '  예) 가이드 숙독 후 실무 체득'] }
              ],
              wires: [
                { id: 'u1', d: 'M 210 310 L 210 294', style: 'normal' },
                { id: 'u2', d: 'M 210 220 L 210 204', style: 'normal' },
                { id: 'u3', d: 'M 210 130 L 210 114', style: 'ok' },
                { id: 's1', d: 'M 320 165 L 435 165', style: 'ok', label: '지식 자산화', labelX: 378, labelY: 152 }
              ],
              packets: [
                { wire: 'u1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'u2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'u3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 's1', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '빅데이터 5V & 정형·반정형·비정형',
            badge: '데이터 구조',
            badgeTone: 'green',
            title: '빅데이터의 핵심은 "크기"가 아니라 비정형 데이터에서 가치를 뽑아내는 속도입니다',
            body: '<p>빅데이터의 고전적 3V는 <b>규모(Volume) · 다양성(Variety) · 속도(Velocity)</b>이며, 실무 확장을 거쳐 <b>진실성/신뢰성(Veracity)</b>과 <b>가치(Value)</b>를 더한 <span class="term">5V</span>로 정의합니다. 특히 데이터 형태에 따라 스키마가 고정된 <b>정형(RDBMS, CSV)</b>, 스키마 메타데이터가 데이터 안에 포함된 <b>반정형(JSON, XML, HTML, 로그)</b>, 형태가 없는 <b>비정형(텍스트, 이미지, 음성, 영상)</b>으로 구분됩니다.</p><p>또한 빅데이터 시대에는 기존 <b>표본조사 → 전수조사</b>, <b>인과관계 집착 → 상관관계 기반 빠른 예측</b>, <b>사전 정제 완벽주의 → 불완전 데이터 수용(규모로 잡음 상쇄)</b>이라는 3대 패러다임 전환이 일어났습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '반정형(Semi-Structured) 구분 핵심 포인트',
              text: 'JSON, XML, HTML, 센서 로그는 고정된 테이블(행/열)은 없지만 태그나 키-값(Key-Value) 같은 "스키마 정보"를 자체 내장하고 있어 반정형 데이터로 분류됩니다.'
            },
            glossary: [
              {
                term: '빅데이터 5V',
                easy: '데이터의 양(Volume), 종류의 다양성(Variety), 생성·처리 속도(Velocity), 품질 신뢰성(Veracity), 최종 비즈니스 가치(Value) 5가지 핵심 속성입니다.',
                analogy: '아무리 많은 재료(Volume)가 빠르게 들어와도(Velocity), 상한 재료가 섞여 있으면(Veracity 부족) 맛있는 요리(Value)를 만들 수 없는 것과 같습니다.',
                examTip: '기존 3V(양·다양성·속도)에 새로 추가된 2V(가치 Value, 진실성 Veracity / 시각화 Visualization) 구분을 묻는 선지가 자주 나옵니다.'
              },
              {
                term: '정형 · 반정형 · 비정형 데이터',
                easy: '엑셀 표처럼 칸이 딱 정해진 정형, JSON/XML처럼 이름표(태그)가 붙은 반정형, 뉴스 기사·사진·음성처럼 틀이 없는 비정형으로 나뉩니다.',
                analogy: '정형은 이력서 양식, 반정형은 해시태그가 달린 SNS 글, 비정형은 자유 형식의 일기장이나 사진첩에 비유할 수 있습니다.',
                examTip: '웹 로그, XML, JSON, RSS는 비정형이 아니라 "반정형"이며, 파싱(Parsing)을 거쳐 정형화할 수 있다는 점이 시험 포인트입니다.'
              },
              {
                term: '빅데이터 3대 위기요인과 통제방안',
                easy: '사생활 침해(동의→책임 전환), 책임 원칙 훼손(결과 기반 처벌 고수), 데이터 오용(알고리즘 접근 허용·검증)이 대표적 3대 위기입니다.',
                analogy: '영화 "마이너리티 리포트"처럼 예측만으로 범죄자를 미리 체포하면 안 된다는 것이 "책임 원칙 훼손" 방어 논리입니다.',
                examTip: '사생활 침해 대책은 "개인 동의 강화"가 아니라 "데이터 사용자(기업)의 책임 강조"로 패러다임이 이동했다는 점이 단골 정답입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '빅데이터 3V(Volume·Variety·Velocity) → 5V(+Veracity·Value) 확장 정의' },
              { type: 'mod', text: '정형(RDB) · 반정형(JSON/XML/Log) · 비정형(Text/Image/Audio) 분류 체계 정리' }
            ],
            paper: '<b>핵심 문헌:</b> Viktor Mayer-Schönberger & Kenneth Cukier (2013), <i>Big Data</i>; K-DATA 《데이터 분석 전문가 가이드》',
            hud: [
              { label: '빅데이터 특성', value: '5V (규모·다양·속도·진실·가치)', level: 'good' },
              { label: '반정형 대표', value: 'JSON · XML · HTML · Log', level: 'neutral' },
              { label: '위기 통제', value: '동의→책임 · 결과 기반 책임', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'str', x: 24, y: 40, w: 235, h: 170, tone: 'blue', title: '정형 (Structured)', sub: '고정 스키마 · 행/열 구조', badge: 'RDBMS / CSV', badgeTone: 'blue', lines: ['• ERP · CRM · 매출 테이블', '• SQL 즉시 집계 가능', '• 저장/연산 효율 최상'] },
                { id: 'semi', x: 292, y: 40, w: 235, h: 170, tone: 'amber', title: '반정형 (Semi-Structured)', sub: '자체 메타데이터(태그/키) 포함', badge: 'JSON / XML', badgeTone: 'amber', lines: ['• HTML · API 응답 · 센서 로그', '• 스키마 유연 · 파싱 필요', '• NoSQL(MongoDB) 적합'] },
                { id: 'unstr', x: 560, y: 40, w: 232, h: 170, tone: 'violet', title: '비정형 (Unstructured)', sub: '고정 형태 없음 · 전체 80%+', badge: 'Text / Media', badgeTone: 'violet', lines: ['• SNS 텍스트 · 콜센터 음성', '• CCTV 영상 · 의료 이미지', '• NLP · 딥러닝으로 특징 추출'] },
                { id: 'v5', x: 40, y: 256, w: 740, h: 136, tone: 'green', pulse: true, title: '빅데이터 5V 가치 전환 파이프라인 & 3대 위기 통제', sub: 'Volume(규모) · Variety(다양성) · Velocity(속도) + Veracity(신뢰성) → Value(가치)', badge: '5V + GOVERNANCE', badgeTone: 'green', lines: ['• 패러다임 전환: 표본→전수 / 인과→상관 예측 / 완벽정제→잡음 수용', '• 위기 통제: 사생활 침해(사용자 책임제) · 예측 처벌 금지(결과 책임) · 알고리즘 투명성 검증'] }
              ],
              wires: [
                { id: 'w1', d: 'M 141 210 L 200 256', style: 'normal' },
                { id: 'w2', d: 'M 409 210 L 410 256', style: 'warn' },
                { id: 'w3', d: 'M 676 210 L 620 256', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-0-3-science-governance',
        unit: '0-3',
        title: '데이터 사이언스 핵심 역량 · 분석 거버넌스 & 개인정보 비식별화',
        subtitle: '하드 스킬과 소프트 스킬의 조화, 분석 조직 3대 구조(집중·기능·분산), 그리고 가명처리·k-익명성',
        tags: [
          { text: '거버넌스', tone: 'violet' },
          { text: '비식별화', tone: 'blue' }
        ],
        goals: [
          '데이터 사이언티스트의 하드 스킬(통계·ML·코딩)과 소프트 스킬(스토리텔링·도메인 통찰) 균형 이해',
          '기업 내 분석 조직 구조 3종(집중형 · 기능형 · 분산형)의 장단점과 CoE(Center of Excellence) 역할 구분',
          '개인정보 비식별 조치 기법(가명처리·총계·삭제·범주화·마스킹)과 프라이버시 모델(k-익명성·l-다양성·t-근접성) 파악'
        ],
        legend: [
          { kind: 'data', label: '조직·데이터 흐름' },
          { kind: 'ok', label: '안전·균형 구조' },
          { kind: 'warn', label: '재식별·사일로 위험' }
        ],
        steps: [
          {
            short: '데이터 사이언스 & 분석 조직 3구조',
            badge: '조직 설계',
            badgeTone: 'violet',
            title: '분석 인력을 한곳에 모을지(집중), 부서에 흩어둘지(분산)가 성과를 좌우합니다',
            body: '<p><b>데이터 사이언스</b>는 단순 통계학이 아니라 <b>IT/데이터 공학 + 통계/분석 기법 + 비즈니스 도메인/컨설팅</b>의 교집합입니다. 가트너(Gartner)가 강조하듯 기술적 역량인 <b>하드 스킬</b> 못지않게 설득력 있는 시각화·스토리텔링·비즈니스 문제 정의인 <b>소프트 스킬</b>이 프로젝트 성패를 가릅니다.</p><p>기업의 분석 조직은 크게 세 가지로 나뉩니다. ① 전사 전담 부서가 독립 수행하는 <span class="term">집중형</span>(전사 우선순위 조율 유리, 현업과 거리감/중복 가능), ② 각 현업 부서가 각자 수행하는 <span class="term">기능형</span>(현업 밀착, 전사 통합·고급 분석 한계), ③ 분석 전문가를 현업 부서에 파견 배치하는 <span class="term">분산형</span>(신속한 업무 적용과 전사 표준 공유의 절충안)입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '집중형 vs 기능형 vs 분산형 한 줄 구분법',
              text: '집중형은 "별도 분석 본부", 기능형은 "각 부서가 알아서 분석(전담 조직 없음)", 분산형은 "전사 분석 센터(CoE) 소속 인력을 현업에 배치해 두 마리 토끼를 잡는 형태"입니다.'
            },
            glossary: [
              {
                term: '분석 거버넌스(Analytics Governance)',
                easy: '누가 어떤 데이터로, 어떤 표준과 보안 규칙 아래 분석 과제를 우선 선정하고 운영할지 정하는 전사적 관리 체계입니다.',
                analogy: '도시의 신호등·도로교통법·교통관제센터처럼 모든 부서가 충돌 없이 안전하게 데이터를 달리게 하는 운영 질서입니다.',
                examTip: '거버넌스 5대 구성요소: 조직(Organization), 과제 관리 프로세스(Process), 분석 시스템(System), 데이터(Data), 교육·마인드 육성(HR/Culture).'
              },
              {
                term: 'CoE(Center of Excellence)',
                easy: '전사 분석 표준·플랫폼·고급 방법론을 연구하고 현업 부서에 분석가를 지원·파견하는 핵심 전문 조직입니다.',
                analogy: '각 지점에 특급 셰프를 파견하면서도 본사 연구소에서 공통 레시피와 식재료 품질을 관리하는 중앙 주방입니다.',
                examTip: '분산형 또는 하이브리드 조직에서 전사 표준 일관성과 현업 신속성을 동시에 잡기 위해 도입합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '데이터 사이언스 3대 영역(IT · Analytics · Business) 및 하드/소프트 스킬 구분' },
              { type: 'add', text: '분석 조직 3대 구조(집중형 · 기능형 · 분산형) 장단점 비교' }
            ],
            paper: '<b>핵심 문헌:</b> Thomas H. Davenport & D.J. Patil (2012), <i>Data Scientist: The Sexiest Job of the 21st Century</i> (HBR); K-DATA 《ADP 가이드》',
            hud: [
              { label: '집중형', value: '전사 조율↑ · 현업 거리감', level: 'neutral' },
              { label: '기능형', value: '현업 밀착 · 국소 최적화 한계', level: 'warn' },
              { label: '분산형(CoE)', value: '신속 적용 + 표준 공유', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cen', x: 24, y: 40, w: 235, h: 195, tone: 'blue', title: '집중형 (Centralized)', sub: '독립 분석 전담 본부', badge: '전사 전략 유리', badgeTone: 'blue', lines: ['• 장점: 전사 전략 과제 집중', '• 장점: 역량·인프라 공유', '• 단점: 현업과 커뮤니케이션 장벽', '• 단점: 현업과 업무 중복 우려'] },
                { id: 'fun', x: 292, y: 40, w: 235, h: 195, tone: 'amber', title: '기능형 (Functional)', sub: '각 현업 부서가 개별 수행', badge: '사일로 주의', badgeTone: 'amber', lines: ['• 장점: 도메인 이해 높음', '• 단점: 전사 관점 통합 불가', '• 단점: 과거 실적 집계에 국한', '• 단점: 고급 분석 인력 확보 난항'] },
                { id: 'dis', x: 560, y: 40, w: 232, h: 195, tone: 'green', pulse: true, title: '분산형 (Decentralized)', sub: '전문 인력을 현업에 배치', badge: '유연·신속', badgeTone: 'green', lines: ['• 장점: 신속한 현업 Action 적용', '• 장점: Best Practice 전사 공유', '• 장점: 부서 분석 업무와 자연 통합', '• 주의: 부서 간 우선순위 조율 필요'] },
                { id: 'gov', x: 75, y: 276, w: 670, h: 116, tone: 'violet', title: '분석 거버넌스 5대 체계 (Organization · Process · System · Data · Education)', sub: '하드 스킬(통계·ML·엔지니어링) + 소프트 스킬(문제 정의·스토리텔링·도메인 설득)', badge: '전사 통제', badgeTone: 'violet', lines: ['• 단순 인력 배치를 넘어 데이터 표준·보안·과제 우선순위·성과관리(KPI)가 함께 돌아가야 정착'] }
              ],
              wires: [
                { id: 'w1', d: 'M 141 235 L 220 276', style: 'normal' },
                { id: 'w2', d: 'M 409 235 L 410 276', style: 'warn' },
                { id: 'w3', d: 'M 676 235 L 600 276', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.35 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '개인정보 비식별 & k-익명성·l-다양성',
            badge: '데이터 보안',
            badgeTone: 'amber',
            title: '이름만 지워서는 재식별됩니다: 준식별자 보호(k-익명성 · l-다양성 · t-근접성)',
            body: '<p>데이터 활용과 프라이버시 보호를 양립하려면 <b>식별자(이름·주민번호)</b>를 삭제하는 것을 넘어, 조합 시 개인을 특정할 수 있는 <span class="term">준식별자</span>(성별·나이·우편번호 등)를 비식별 처리해야 합니다. 대표 기법은 <b>가명처리 · 총계처리 · 데이터 삭제 · 데이터 범주화(라운딩/상하단 코딩) · 데이터 마스킹</b> 5가지입니다.</p><p>비식별 적정성은 3단계 프라이버시 모델로 검증합니다. ① <b>k-익명성</b>: 동일한 준식별자 조합을 가진 레코드가 최소 <code>k</code>개 이상 존재하도록 보장(동질성 공격 취약), ② <b>l-다양성</b>: 각 동질집합 내에 민감속성(질병 등)이 최소 <code>l</code>종 이상 다양하게 존재(쏠림/유사성 공격 취약), ③ <b>t-근접성</b>: 동질집합 내 민감속성 분포와 전체 데이터 분포의 거리(EMD)가 <code>t</code> 이하가 되도록 강화합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'k-익명성 → l-다양성 → t-근접성 취약점 연쇄 암기',
              text: 'k-익명성은 모든 k명이 같은 병(예: 암)에 걸린 "동질성 공격"에 뚫립니다. 이를 막는 l-다양성도 민감값이 비슷한 중증 질환으로만 쏠리면("유사성 공격") 뚫리므로, 분포 거리까지 맞추는 t-근접성이 최종 보완책입니다.'
            },
            glossary: [
              {
                term: '가명정보 vs 익명정보',
                easy: '가명정보는 추가 정보(매핑 키) 없이는 개인을 알 수 없게 처리한 정보(통계·연구 목적 동의 없이 활용 가능)이고, 익명정보는 어떤 방법으로도 복원이 불가능해 개인정보보호법 적용 대상이 아닙니다.',
                analogy: '가명정보는 사물함 열쇠를 금고에 따로 보관한 상태이고, 익명정보는 열쇠 자체를 녹여 없애버려 영구히 주인을 알 수 없는 상태입니다.',
                examTip: '가명정보는 재식별 금지 의무가 있으며 안전조치 대상이지만, 익명정보는 개인정보가 아니므로 법적 규제에서 제외됩니다.'
              },
              {
                term: 'k-익명성(k-Anonymity)',
                easy: '동일한 준식별자(예: 30대·남성·강남구)를 가진 사람이 데이터 안에 최소 k명 이상 뭉쳐 있게 만들어 1명을 특정하지 못하게 하는 기준입니다.',
                analogy: '군중 속에 똑같은 옷을 입은 사람이 최소 k명 이상 섞여 있으면 특정 인물을 지목할 확률이 1/k 이하로 줄어드는 원리입니다.',
                examTip: '준식별자 조합으로 만든 같은 묶음을 "동질집합(Equivalence Class)"이라 부르며, 이 크기가 k 이상이어야 합니다.'
              },
              {
                term: 't-근접성(t-Closeness)',
                easy: '특정 동질집합 안의 민감 정보 분포가 전체 인구 분포와 크게 다르지 않도록(거리 <= t) 제한하는 가장 엄격한 프라이버시 기준입니다.',
                analogy: '특정 동네(동질집합) 환자의 질병 비율이 전국 평균 분포와 비슷하게 유지되어, 동네만 보고 중증 환자 여부를 짐작하지 못하게 막습니다.',
                examTip: '분포 간 거리 측정에 주로 EMD(Earth Mover Distance)가 쓰이며, l-다양성의 쏠림(Skewness)·유사성(Similarity) 공격을 방어합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '5대 비식별 조치: 가명처리 · 총계처리 · 데이터 삭제 · 데이터 범주화 · 마스킹' },
              { type: 'add', text: '프라이버시 모델 진화: k-익명성 → l-다양성 → t-근접성 방어 계층' }
            ],
            paper: '<b>표준 지침:</b> 개인정보보호위원회·KISA (2024), <i>가명정보 처리 가이드라인</i>; Sweeney (2002) <i>k-Anonymity</i>',
            hud: [
              { label: '1단계 k-익명성', value: '동질집합 >= k (동질성 취약)', level: 'warn' },
              { label: '2단계 l-다양성', value: '민감속성 >= l종 (쏠림 취약)', level: 'neutral' },
              { label: '3단계 t-근접성', value: '전체 분포와 거리 <= t', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'raw', x: 22, y: 42, w: 170, h: 180, tone: 'red', title: '원본 개인정보', sub: '식별자 + 준식별자', badge: '재식별 위험', badgeTone: 'red', lines: ['• 이름: 홍길동 (삭제)', '• 34세 / 남 / 06123', '• 민감: 위암 진단'] },
                { id: 'tech', x: 222, y: 42, w: 175, h: 180, tone: 'blue', title: '5대 비식별 기법', sub: '준식별자 일반화·변환', badge: '가명·범주화', badgeTone: 'blue', lines: ['• 가명처리 · 마스킹', '• 범주화(30대 · 강남)', '• 총계 · 라운딩 · 삭제'] },
                { id: 'kl', x: 427, y: 42, w: 175, h: 180, tone: 'amber', title: 'k-익명 · l-다양성', sub: '동질집합 크기·다양성', badge: '1·2차 방어', badgeTone: 'amber', lines: ['• 동일 조합 >= k명', '• 민감값 >= l종류', '• 한계: 분포 쏠림 노출'] },
                { id: 'tc', x: 632, y: 42, w: 160, h: 180, tone: 'green', pulse: true, title: 't-근접성 검증', sub: '전체 분포와 거리 <= t', badge: '최종 안전', badgeTone: 'green', lines: ['• EMD 분포 거리 통제', '• 쏠림·유사성 공격 방어', '• 안전 데이터 활용'] },
                { id: 'note', x: 95, y: 274, w: 630, h: 112, tone: 'neutral', title: '프라이버시 vs 데이터 유용성(Utility) 트레이드오프', sub: '비식별 강도를 과도하게 높이면 분석 정확도(정보량)가 급감 — 목적에 맞는 적정 k, l, t 설정 필수', lines: ['• 법적 구분: 가명정보(추가정보 결합 시 복원 가능, 연구/통계 허용) vs 익명정보(복원 불가, 법 제외)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 132 L 222 132', style: 'warn' },
                { id: 'w2', d: 'M 397 132 L 427 132', style: 'normal' },
                { id: 'w3', d: 'M 602 132 L 632 132', style: 'ok' },
                { id: 'w4', d: 'M 712 222 L 640 274', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-0-4-hadoop-spark',
        unit: '0-4',
        title: '[2과목] 데이터 수집 · 저장 · 하둡(HDFS/MapReduce) & 스파크 분산 처리',
        subtitle: '2과목 출제 핵심: 수집(Flume·Kafka·Sqoop), 분산 저장(HDFS·NoSQL), 배치 vs 인메모리(Spark RDD)',
        tags: [
          { text: '2과목 핵심', tone: 'blue' },
          { text: '분산 처리', tone: 'violet' }
        ],
        goals: [
          '빅데이터 수집 도구(Flume · Sqoop · Kafka · Chukwa)와 용도별(로그·RDB·스트리밍) 차이 구분',
          '하둡 HDFS(NameNode/DataNode · 블록 128MB · 복제 3)와 MapReduce(Map→Shuffle→Reduce) 작동 원리 이해',
          'Apache Spark의 인메모리 RDD/DataFrame과 DAG 기반 지연 평가(Lazy Evaluation)가 하둡보다 빠른 이유 파악'
        ],
        legend: [
          { kind: 'data', label: '데이터 수집·블록' },
          { kind: 'signal', label: '인메모리 DAG 연산' },
          { kind: 'ok', label: '분석 저장소 적재' }
        ],
        steps: [
          {
            short: '수집 파이프라인 & HDFS·MapReduce',
            badge: '2과목 인프라',
            badgeTone: 'blue',
            title: '테라바이트 데이터를 쪼개어(Block) 3벌 복제하고, 데이터가 있는 곳으로 연산을 보냅니다',
            body: '<p>2과목(데이터 처리 기술 이해)은 대용량 데이터가 분석 모델에 도달하기 전의 <b>수집 → 저장 → 처리</b> 아키텍처를 묻습니다. 수집 단계에서는 RDBMS와 하둡 간 정형 데이터를 양방향 전송하는 <b>Sqoop</b>, 분산 로그를 실시간 수집하는 <b>Flume</b>, 대용량 이벤트 스트림을 Pub/Sub 큐로 중계하는 <b>Apache Kafka</b>가 단골 출제됩니다.</p><p>하둡 분산 파일 시스템(<span class="term">HDFS</span>)은 거대한 파일을 기본 <b>128MB 블록</b>으로 분할해 여러 <b>DataNode</b>에 기본 <b>3벌 복제</b> 저장하며, 메타데이터(파일 위치 지도)는 <b>NameNode</b>가 관리합니다. 연산 프레임워크 <b>MapReduce</b>는 데이터를 네트워크로 옮기지 않고 데이터가 저장된 노드에서 직접 <code>Map</code>(분할 가공) → <code>Shuffle & Sort</code>(키별 정렬) → <code>Reduce</code>(집계)를 수행하는 <b>데이터 지역성(Data Locality)</b>이 핵심입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '수집 도구 3대장 암기 공식',
              text: 'Sqoop = SQL(RDB) ↔ Hadoop 전송 / Flume = 웹·서버 로그 수집 파이프라인 / Kafka = 고성능 분산 메시지 큐(스트리밍 버퍼).'
            },
            glossary: [
              {
                term: 'HDFS(Hadoop Distributed File System)',
                easy: '저렴한 범용 서버 여러 대를 묶어 초대용량 파일을 128MB 조각으로 나누어 3곳씩 복사 저장하는 분산 파일 시스템입니다.',
                analogy: '두꺼운 백과사전을 100쪽씩 찢어 여러 도서관에 3부씩 보관하고, 사서(NameNode)가 어느 책장에 몇 쪽이 있는지 색인표만 들고 있는 구조입니다.',
                examTip: 'NameNode는 파일 메타데이터만 관리하며 단일 장애점(SPOF)이 될 수 있어 Standby NameNode(HA 구성)로 이중화합니다.'
              },
              {
                term: '데이터 지역성(Data Locality)',
                easy: '거대한 데이터를 연산 서버로 끌어오는 대신, 작은 연산 프로그램(Map 코드)을 데이터가 저장된 서버로 보내 실행하는 원칙입니다.',
                analogy: '수천 톤의 광석을 서울 연구실로 옮기지 않고, 분석 장비만 광산 현장으로 가져가서 검사하는 것이 훨씬 빠르고 싼 원리입니다.',
                examTip: '네트워크 병목을 최소화하는 하둡 MapReduce 고성능의 핵심 이유입니다.'
              },
              {
                term: 'NoSQL 4대 유형',
                easy: '관계형 테이블 대신 키-값(Redis), 컬럼 패밀리(HBase·Cassandra), 도큐먼트(MongoDB), 그래프(Neo4j) 형태로 비정형·대용량 데이터를 저장하는 DB입니다.',
                analogy: '모든 물건을 규격 서랍(RDB)에 넣지 않고, 사물함(Key-Value)·서류봉투(Document)·인맥지도(Graph)처럼 형태에 맞는 수납함을 쓰는 것입니다.',
                examTip: 'CAP 이론(일관성 C · 가용성 A · 분단 허용성 P 중 분산 환경에서는 최대 2가지만 완벽 보장)과 BASE(최종 일관성) 개념을 함께 기억하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '수집 도구(Sqoop·Flume·Kafka)와 저장(HDFS 128MB 블록/3복제 · NoSQL 4유형) 매핑' },
              { type: 'add', text: 'MapReduce 3단계(Map → Shuffle/Sort → Reduce)와 데이터 지역성 원리' }
            ],
            paper: '<b>핵심 논문:</b> Jeffrey Dean & Sanjay Ghemawat (2004), <i>MapReduce: Simplified Data Processing on Large Clusters</i> (OSDI); Ghemawat et al. (2003) <i>GFS</i>',
            hud: [
              { label: 'HDFS 블록', value: '128MB · 기본 3복제', level: 'good' },
              { label: '수집 핵심', value: 'Sqoop(RDB) · Flume(Log) · Kafka', level: 'neutral' },
              { label: 'MR 한계', value: '단계별 디스크 I/O 반복', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ing', x: 22, y: 42, w: 170, h: 185, tone: 'blue', title: '1. 데이터 수집', sub: '정형·로그·스트림', badge: 'Ingestion', badgeTone: 'blue', lines: ['• Sqoop: RDB ↔ HDFS', '• Flume: 분산 로그 수집', '• Kafka: 실시간 Pub/Sub'] },
                { id: 'hdfs', x: 222, y: 42, w: 182, h: 185, tone: 'violet', title: '2. HDFS 분산 저장', sub: 'NameNode + DataNodes', badge: '128MB × 3', badgeTone: 'violet', lines: ['• NameNode: 메타데이터', '• DataNode: 실제 블록', '• 장애 시 복제본 자동복구'] },
                { id: 'mr', x: 434, y: 42, w: 182, h: 185, tone: 'amber', title: '3. MapReduce 처리', sub: '배치 분산 연산', badge: 'Disk I/O 발생', badgeTone: 'amber', lines: ['• Map: 로컬 키-값 추출', '• Shuffle: 키별 재분배', '• Reduce: 최종 집계 저장'] },
                { id: 'dw', x: 646, y: 42, w: 146, h: 185, tone: 'green', title: '4. 저장 · 서빙', sub: 'DW · NoSQL', badge: 'Hive / HBase', badgeTone: 'green', lines: ['• Hive: SQL→MR 변환', '• HBase: 컬럼 NoSQL', '• 분석 마트 적재'] },
                { id: 'cap', x: 75, y: 274, w: 670, h: 114, tone: 'neutral', title: '분산 시스템 핵심 이론: CAP (Consistency · Availability · Partition Tolerance) & BASE', sub: '네트워크 단절(P)이 불가피한 분산 클러스터에서는 강한 일관성(CP: HBase/MongoDB)과 가용성(AP: Cassandra) 사이 트레이드오프 선택', lines: ['• 데이터 웨어하우스(DW) 4대 특성: 주제 지향성 · 통합성 · 시계열성(시간성) · 비휘발성(Non-volatile)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 134 L 222 134', style: 'normal' },
                { id: 'w2', d: 'M 404 134 L 434 134', style: 'normal' },
                { id: 'w3', d: 'M 616 134 L 646 134', style: 'ok' },
                { id: 'w4', d: 'M 719 227 L 640 274', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'meta', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: 'Apache Spark 인메모리 & RDD·DAG',
            badge: '고속 분산 처리',
            badgeTone: 'green',
            title: '하둡은 매 단계 디스크에 쓰지만, Spark는 메모리(RAM) 위에서 최대 100배 빠르게 반복 연산합니다',
            body: '<p>하둡 MapReduce는 1번의 Map-Reduce가 끝날 때마다 중간 결과를 HDFS 디스크에 기록하므로, 경사하강법처럼 수십 번 반복하는 머신러닝(Iterative ML)에서 극심한 디스크 I/O 병목이 발생합니다. 이를 해결한 것이 <b>인메모리(In-Memory) 분산 처리 엔진</b>인 <span class="term">Apache Spark</span>입니다.</p><p>Spark의 핵심 추상화는 장애 복구가 가능한 불변 분산 데이터셋인 <b>RDD(Resilient Distributed Dataset)</b>입니다. <code>map</code>·<code>filter</code> 같은 <b>Transformation</b>은 호출 즉시 실행되지 않고 <b>DAG(방향 비순환 그래프)</b> 계보(Lineage)만 쌓아두는 <b>지연 평가(Lazy Evaluation)</b>를 수행하다가, <code>count</code>·<code>collect</code> 같은 <b>Action</b>이 호출될 때 최적화해 한 번에 실행합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'Spark 장애 복구의 비밀: 복제가 아니라 Lineage(계보) 재연산',
              text: 'HDFS는 디스크에 3벌 복제하지만, Spark RDD는 데이터가 메모리에서 날아가도 DAG에 기록된 연산 이력(Lineage)만 따라가면 잃어버린 파티션만 즉시 다시 계산해 복구합니다.'
            },
            glossary: [
              {
                term: 'RDD(Resilient Distributed Dataset)',
                easy: '클러스터 메모리에 분산되어 있으며, 수정은 불가능(Immutable)하지만 장애 시 연산 계보(Lineage)로 스스로 복구(Resilient)되는 Spark 기본 데이터 단위입니다.',
                analogy: '완성된 요리 사진만 복사해 두는 대신 "양파 썰기→볶기→간 맞추기" 레시피 순서표(Lineage)를 쥐고 있어 접시가 깨져도 그 접시만 다시 만드는 방식입니다.',
                examTip: 'RDD 위의 고수준 API인 DataFrame/Dataset은 Catalyst 옵티마이저가 SQL처럼 실행 계획을 자동 최적화해 더 빠릅니다.'
              },
              {
                term: '지연 평가(Lazy Evaluation)',
                easy: '변환(Transformation: map, filter) 명령을 받을 때마다 즉시 계산하지 않고, 최종 결과 요청(Action: collect, count, save)이 올 때까지 미루었다가 최적 경로로 한꺼번에 실행하는 전략입니다.',
                analogy: '심부름 목록을 한 줄 받을 때마다 마트에 매번 다녀오지 않고, 목록을 다 받아 정리한 뒤 마트에 딱 한 번 다녀오는 효율적인 방식입니다.',
                examTip: '필기에서 Transformation(지연)과 Action(실행 트리거) 연산 종류를 구분하는 문제가 자주 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'MapReduce(디스크 기반 배치) vs Spark(인메모리 DAG 기반 반복 연산·스트리밍) 비교' },
              { type: 'add', text: 'RDD 불변성 · Lineage 복구 · Transformation(지연) vs Action(실행) 구조 정리' }
            ],
            paper: '<b>핵심 논문:</b> Matei Zaharia et al. (2012), <i>Resilient Distributed Datasets: A Fault-Tolerant Abstraction for In-Memory Cluster Computing</i> (NSDI)',
            hud: [
              { label: '연산 속도', value: 'RAM 인메모리 최대 100×', level: 'good' },
              { label: '최적화 원리', value: 'DAG · Lazy Evaluation', level: 'good' },
              { label: '생태계 통합', value: 'SQL · Streaming · MLlib', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'mrbox', x: 24, y: 40, w: 345, h: 175, tone: 'amber', title: 'Hadoop MapReduce (디스크 기반)', sub: '반복 ML에서 매 스텝 HDFS 읽기/쓰기 병목', badge: 'Batch 전용', badgeTone: 'amber', lines: ['• Step 1: HDFS Read → Map/Reduce → Disk Write', '• Step 2: HDFS Read → Map/Reduce → Disk Write', '• 대용량 1회 배치에 강하나 반복 연산 느림'] },
                { id: 'spbox', x: 405, y: 40, w: 387, h: 175, tone: 'green', pulse: true, title: 'Apache Spark (인메모리 DAG 엔진)', sub: '메모리 캐싱 + 지연 평가(Lazy)로 파이프라인 최적화', badge: '최대 100× 고속', badgeTone: 'green', lines: ['• Transformation (map/filter/join) → DAG 계보 누적', '• Action (count/collect/write) → 최적 스테이지 일괄 실행', '• Spark SQL · Streaming · MLlib · GraphX 통합 지원'] },
                { id: 'lake', x: 60, y: 262, w: 700, h: 126, tone: 'blue', title: '현대 데이터 플랫폼 진화: DW → Data Lake → Data Lakehouse', sub: '원시 파일(Lake)의 저렴한 확장성 + 트랜잭션/스키마 관리(DW: Delta Lake/Iceberg) 결합', badge: '2과목 최신 출제', badgeTone: 'blue', lines: ['• ETL(적재 전 변환: DW 정형 중심) vs ELT(원본 그대로 Lake 적재 후 필요 시 변환: 빅데이터·클라우드 표준)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 369 128 L 405 128', style: 'ok', label: '진화', labelX: 387, labelY: 114 },
                { id: 'w2', d: 'M 196 215 L 280 262', style: 'warn' },
                { id: 'w3', d: 'M 598 215 L 540 262', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.35 },
                { wire: 'w3', kind: 'signal', count: 3, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'adp-m1',
    code: 'Stage 1',
    title: '[3·5과목] 데이터 분석 기획 & 시각화',
    color: '#0f766e',
    lessons: [
      {
        id: 'adp-1-1-planning-discovery',
        unit: '1-1',
        title: '분석 대상과 방법(4사분면) · Top-Down vs Bottom-Up 과제 발굴',
        subtitle: '무엇을(What)과 어떻게(How)의 인지 여부에 따른 4가지 분석 유형과 두 가지 과제 발굴 접근법',
        tags: [
          { text: '3과목 핵심', tone: 'mint' },
          { text: '과제 발굴', tone: 'blue' }
        ],
        goals: [
          '분석 대상(What)과 분석 방법(How)의 2×2 매트릭스(최적화 · 솔루션 · 통찰 · 발견) 완벽 구분',
          '하향식(Top-Down: 문제 탐색→정의→해결방안→타당성 검토)과 상향식(Bottom-Up: 비지도 탐색·프로토타이핑) 비교',
          '과제 중심(단기·Quick-Win) 접근과 장기 마스터플랜 접근의 혼합 전략 이해'
        ],
        legend: [
          { kind: 'data', label: '비즈니스/데이터 입력' },
          { kind: 'signal', label: '반복·프로토타이핑' },
          { kind: 'ok', label: '분석 과제 확정' }
        ],
        steps: [
          {
            short: '분석 유형 4사분면 (What × How)',
            badge: '3과목 단골',
            badgeTone: 'green',
            title: '문제를 아는지(What), 푸는 법을 아는지(How)에 따라 분석 전략 4가지가 갈립니다',
            body: '<p>데이터 분석 기획의 첫 단추는 현재 조직이 <b>분석 대상(What: 무엇을 분석할지)</b>과 <b>분석 방법(How: 어떻게 분석할지)</b>을 알고 있는지에 따라 4가지 유형으로 분류하는 것입니다.</p><p>① What 알고 How도 앎 → <span class="term">최적화(Optimization)</span>(이미 아는 업무를 더 정밀하게 개선), ② What 알고 How 모름 → <span class="term">솔루션(Solution)</span>(과제는 명확하나 해결 알고리즘을 찾아야 함), ③ What 모르고 How 앎 → <span class="term">통찰(Insight)</span>(보유 기법을 데이터에 적용해 새 현상 포착), ④ What도 모르고 How도 모름 → <span class="term">발견(Discovery)</span>(데이터 자체를 탐색해 아예 새로운 비즈니스 기회 발굴)입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '4사분면 1초 암기 매트릭스',
              text: '둘 다 Known = 최적화 / 대상만 Known = 솔루션 / 방법만 Known = 통찰 / 둘 다 Unknown = 발견. "방법(How)을 모르면 솔루션, 대상(What)을 모르면 통찰"만 기억하면 절대 헷갈리지 않습니다!'
            },
            glossary: [
              {
                term: '최적화(Optimization) vs 발견(Discovery)',
                easy: '최적화는 목적과 해법이 명확한 업무의 효율을 극대화하는 단계이고, 발견은 목적과 해법 모두 미지인 상태에서 새로운 패턴을 찾아내는 탐색 단계입니다.',
                analogy: '최적화는 이미 아는 출근길의 신호 주기를 계산해 5분 단축하는 것이고, 발견은 지도 없이 신대륙을 탐험해 새 항로를 찾는 것과 같습니다.',
                examTip: '4사분면 표의 빈칸을 채우거나, 사례를 주고 해당하는 유형을 고르는 문제가 3과목 최빈출 유형입니다.'
              },
              {
                term: '분석 기획 시 3대 고려사항',
                easy: '① 가용 데이터(Available Data: 유형에 따라 분석 기법 달라짐), ② 적절한 유스케이스(기존 유사 사례 탐색), ③ 장애 요소에 대한 사전 계획(비용·조직 저항·정확도 한계)입니다.',
                analogy: '건축 전 땅(데이터) 조사, 비슷한 건물(유스케이스) 견학, 민원·예산 초과(장애요소) 대비책을 세우는 과정입니다.',
                examTip: '장애 요소로 "일회성 분석으로 그치거나 모델 정확도가 낮아 현업이 불신하는 문제"가 자주 언급됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'What(대상) × How(방법) 4사분면: 최적화 · 솔루션 · 통찰 · 발견 완성' },
              { type: 'add', text: '과제 중심(Speed & Test · Quick-Win) vs 장기 마스터플랜(Accuracy & Deploy) 대비' }
            ],
            paper: '<b>공식 교재:</b> 한국데이터산업진흥원(K-DATA), 《데이터 분석 전문가 가이드》 3과목 데이터 분석 기획',
            hud: [
              { label: 'What O · How O', value: '최적화 (Optimization)', level: 'good' },
              { label: 'What O · How X', value: '솔루션 (Solution)', level: 'neutral' },
              { label: 'What X · How X', value: '발견 (Discovery)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'opt', x: 40, y: 40, w: 345, h: 155, tone: 'green', pulse: true, title: '최적화 (Optimization)', sub: '대상(What): Known · 방법(How): Known', badge: '둘 다 명확', badgeTone: 'green', lines: ['• 기존 업무의 정밀 개선·자동화', '• 예: 수요 예측 오차 최소화, 배송 경로 최적화'] },
                { id: 'sol', x: 430, y: 40, w: 345, h: 155, tone: 'blue', title: '솔루션 (Solution)', sub: '대상(What): Known · 방법(How): Unknown', badge: '해법 탐색', badgeTone: 'blue', lines: ['• 해결할 과제는 명확하나 기법 미정', '• 예: 고객 이탈 원인 규명할 신규 모델 탐색'] },
                { id: 'ins', x: 40, y: 230, w: 345, h: 155, tone: 'violet', title: '통찰 (Insight)', sub: '대상(What): Unknown · 방법(How): Known', badge: '현상 포착', badgeTone: 'violet', lines: ['• 보유 분석 기법으로 숨겨진 패턴 파악', '• 예: 장바구니 연관분석으로 의외의 묶음 상품 발견'] },
                { id: 'dis', x: 430, y: 230, w: 345, h: 155, tone: 'amber', title: '발견 (Discovery)', sub: '대상(What): Unknown · 방법(How): Unknown', badge: '신규 기회', badgeTone: 'amber', lines: ['• 대상·방법 모두 미지, 비지도 탐색 중심', '• 예: 방대한 SNS 텍스트에서 신사업 아이디어 발굴'] }
              ],
              wires: [
                { id: 'w1', d: 'M 430 307 L 385 307', style: 'normal' },
                { id: 'w2', d: 'M 602 230 L 602 195', style: 'normal' },
                { id: 'w3', d: 'M 430 117 L 385 117', style: 'ok', label: '성숙도 상승', labelX: 408, labelY: 102 },
                { id: 'w4', d: 'M 212 230 L 212 195', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.35 },
                { wire: 'w2', kind: 'signal', count: 1, speed: 0.35 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'Top-Down vs Bottom-Up 과제 발굴',
            badge: '발굴 프로세스',
            badgeTone: 'blue',
            title: '문제가 명확하면 하향식(Top-Down), 데이터에서 보물을 찾으려면 상향식(Bottom-Up)입니다',
            body: '<p><span class="term">하향식(Top-Down)</span> 접근법은 현황 분석을 통해 문제가 먼저 주어졌을 때 수행하며 4단계로 진행됩니다: <b>① 문제 탐색(비즈니스 모델 캔버스 5대 영역: 업무·제품·고객·규제/감사·지원 인프라 + 외부 참조 모델 + 분석 유스케이스) → ② 문제 정의 → ③ 해결방안 탐색 → ④ 타당성 검토(경제적·데이터/기술적)</b>.</p><p>반면 문제 정의 자체가 어려운 복잡한 환경에서는 원천 데이터로부터 통찰을 얻는 <span class="term">상향식(Bottom-Up)</span> 접근법(비지도 학습, 프로토타이핑 반복 시행착오)을 사용합니다. 실무에서는 발산(디자인 씽킹 Empathize/Ideate)과 수렴(분석 과제 정의)을 반복하는 <b>혼합 접근법</b>이 가장 강력합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '프로토타이핑(Prototyping)이 필요한 3가지 조건',
              text: '① 문제에 대한 인식이 불명확할 때, ② 필요한 데이터 존재 여부가 불확실할 때, ③ 데이터 사용 목적이 가변적일 때는 완벽한 설계서 대신 빠르게 가설을 검증하는 프로토타이핑이 정답입니다.'
            },
            glossary: [
              {
                term: '하향식 접근법(Top-Down)',
                easy: '비즈니스 목표와 문제점에서 출발해 "이 문제를 풀기 위해 어떤 데이터와 모델이 필요한가"를 내려오며 정의하는 연역적 과제 발굴 방식입니다.',
                analogy: '손님이 "허리가 아프다"고 증상을 먼저 말하면 의사가 원인 부위를 좁혀가며 처방전을 내리는 진료 과정과 같습니다.',
                examTip: '비즈니스 모델 기반 문제 탐색 5대 영역(업무·제품·고객·규제와 감사·지원 인프라)과 타당성 검토 2종(경제적 · 데이터/기술적)을 꼭 암기하세요.'
              },
              {
                term: '상향식 접근법(Bottom-Up)',
                easy: '명확한 문제 정의 없이 보유 데이터를 비지도 학습(군집·연관 등)으로 탐색하면서 의외의 패턴과 과제를 역으로 끌어올리는 귀납적 방식입니다.',
                analogy: '증상이 없어도 종합건강검진 데이터를 훑어보다가 숨겨진 수치를 발견해 예방 치료 계획을 세우는 것과 같습니다.',
                examTip: '기존에 "지도학습"이 상향식에 주로 쓰인다는 오답 선지가 자주 나옵니다. 상향식은 사물 자체를 그대로 보는 "비지도 학습"이 핵심입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '하향식 4단계(문제 탐색 → 문제 정의 → 해결방안 탐색 → 타당성 검토)' },
              { type: 'add', text: '상향식(비지도 탐색 · 프로토타이핑) 및 디자인 씽킹 발산/수렴 결합' }
            ],
            paper: '<b>참고 프레임워크:</b> Alexander Osterwalder (2010), <i>Business Model Generation</i>; IDEO Design Thinking Methodology',
            hud: [
              { label: '하향식(Top-Down)', value: '문제→해결 · 연역적 4단계', level: 'good' },
              { label: '상향식(Bottom-Up)', value: '데이터→통찰 · 비지도/프로토타입', level: 'neutral' },
              { label: '최적 전략', value: '디자인 씽킹(발산↔수렴) 혼합', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 40, w: 170, h: 125, tone: 'blue', title: '1. 문제 탐색', sub: 'BM 5영역 · 외부벤치마킹', badge: 'Top-Down', badgeTone: 'blue', lines: ['• 업무·제품·고객', '• 규제감사·지원인프라'] },
                { id: 't2', x: 224, y: 40, w: 170, h: 125, tone: 'blue', title: '2. 문제 정의', sub: '비즈니스→데이터 문제', lines: ['• 달성 목표(KPI) 설정', '• 필요 데이터 식별'] },
                { id: 't3', x: 424, y: 40, w: 170, h: 125, tone: 'blue', title: '3. 해결방안 탐색', sub: '내부 역량 vs 외부 도입', lines: ['• 기존 시스템 활용 여부', '• 알고리즘·전문인력 검토'] },
                { id: 't4', x: 624, y: 40, w: 168, h: 125, tone: 'green', title: '4. 타당성 검토', sub: '경제적 · 데이터/기술적', badge: '과제 확정', badgeTone: 'green', lines: ['• 비용 대비 ROI 산출', '• 데이터 확보 가능성'] },
                { id: 'bu', x: 45, y: 225, w: 725, h: 160, tone: 'violet', pulse: true, title: '상향식(Bottom-Up) 프로토타이핑 순환 & 디자인 씽킹 혼합 모델', sub: '가설 생성 → 빠른 프로토타입 모델링 → 데이터/현업 피드백 → 가설 재정의 반복', badge: '비지도 탐색', badgeTone: 'violet', lines: ['• 왜 필요한가? 문제 정의가 모호하거나 데이터 존재/목적이 불확실할 때 완벽한 기획서보다 빠른 검증이 안전', '• 디자인 씽킹 결합: 상향식(발산: 새로운 가능성 탐색) ↔ 하향식(수렴: 실행 과제 구체화 및 ROI 검증)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 102 L 224 102', style: 'normal' },
                { id: 'w2', d: 'M 394 102 L 424 102', style: 'normal' },
                { id: 'w3', d: 'M 594 102 L 624 102', style: 'ok' },
                { id: 'w4', d: 'M 250 225 L 250 165', style: 'ok', label: '발산→수렴', labelX: 292, labelY: 198 },
                { id: 'w5', d: 'M 550 165 L 550 225', style: 'warn', label: '피드백 재탐색', labelX: 602, labelY: 198 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'w5', kind: 'warn', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-1-2-methodologies',
        unit: '1-2',
        title: '분석 방법론 3대장 — KDD · CRISP-DM · 빅데이터 분석 방법론 5단계',
        subtitle: '계층적 프로세스 모델(단계-태스크-스텝)과 KDD 5단계, CRISP-DM 6단계, K-DATA 표준 5단계 완전 비교',
        tags: [
          { text: '방법론', tone: 'mint' },
          { text: '필기 필수', tone: 'blue' }
        ],
        goals: [
          '방법론 계층 구조(Phase 단계 → Task 태스크 → Step 스텝)와 산출물 구조 이해',
          'KDD 5단계(선택·전처리·변환·마이닝·해석/평가)와 CRISP-DM 6단계(업무·데이터 이해→준비→모델링→평가→전개) 비교',
          '빅데이터 분석 방법론 5단계(기획→준비→분석→구현→평가)와 폭포수·프로토타입·나선형 모델 구분'
        ],
        legend: [
          { kind: 'data', label: '정방향 프로세스' },
          { kind: 'warn', label: '피드백·반복 루프' },
          { kind: 'ok', label: '최종 배포·운영' }
        ],
        steps: [
          {
            short: 'KDD 5단계 vs CRISP-DM 6단계',
            badge: '표준 방법론',
            badgeTone: 'blue',
            title: 'KDD는 데이터 마이닝 절차에 집중하고, CRISP-DM은 비즈니스 이해와 순환 피드백을 강조합니다',
            body: '<p>데이터 분석 방법론은 개인 역량에 의존하지 않고 일정 품질을 보장하기 위해 <b>단계(Phase) → 태스크(Task) → 스텝(Step)</b>의 3계층(Step은 WBS의 워크 패키지에 해당, 입력·처리·출력으로 구성)으로 설계됩니다.</p><p>전통적 양대 방법론 중 <b>KDD(Knowledge Discovery in Databases)</b>는 <code>데이터셋 선택 → 데이터 전처리 → 데이터 변환 → 데이터 마이닝 → 결과 평가</code> 5단계로 데이터 중심적입니다. 반면 산업계 사실상 표준인 <span class="term">CRISP-DM</span>은 <code>업무 이해 → 데이터 이해 → 데이터 준비 → 모델링 → 평가 → 전개(Deployment)</code> 6단계이며, <b>단방향이 아닌 양방향 피드백 순환</b>이 특징입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'CRISP-DM 4레벨 계층 구조 단골 기출',
              text: '최상위부터 ① 단계(Phases) → ② 일반화 태스크(Generic Tasks) → ③ 세분화 태스크(Specialized Tasks) → ④ 프로세스 실행(Process Instances) 4단계입니다. 순서를 섞어 내는 문제가 빈출합니다.'
            },
            glossary: [
              {
                term: 'CRISP-DM(Cross-Industry Standard Process for Data Mining)',
                easy: '특정 산업에 치우치지 않도록 유럽 컨소시엄이 만든 6단계 순환형 데이터 마이닝 표준 방법론입니다.',
                analogy: '요리를 시작하기 전에 손님 취향(업무 이해)부터 묻고, 재료 손질(준비) 후 맛을 봐서(평가) 덜 익었으면 다시 조리(모델링)로 돌아가는 순환 레시피입니다.',
                examTip: 'CRISP-DM의 "모델링" 단계에서는 모델링 기법 선택·테스트 설계·모델 작성·모델 평가를 수행하며, "평가" 단계는 모델이 비즈니스 목표를 충족하는지 최종 검증합니다.'
              },
              {
                term: 'KDD(Knowledge Discovery in Databases)',
                easy: 'Fayyad(1996)가 정립한 데이터로부터 유용한 지식을 추출하는 5단계 프로파일링 기반 방법론입니다.',
                analogy: '원석(원시 DB)에서 필요한 돌을 골라내고(선택), 흙을 털어내고(전처리), 깎아서(변환), 보석을 감정해(마이닝) 가치를 매기는(평가) 공정입니다.',
                examTip: 'KDD 3단계 "데이터 변환"에는 차원 축소와 변수 생성이 포함되며, 비즈니스 이해나 시스템 전개(Deployment) 단계가 명시적으로 빠져 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '방법론 3계층(단계-태스크-스텝) 및 CRISP-DM 4레벨 계층 구분' },
              { type: 'add', text: 'KDD 5단계 vs CRISP-DM 6단계(업무 이해·전개·양방향 피드백 포함) 비교' }
            ],
            paper: '<b>원전:</b> Fayyad et al. (1996), <i>From Data Mining to Knowledge Discovery in Databases</i>; Chapman et al. (2000), <i>CRISP-DM 1.0</i>',
            hud: [
              { label: 'KDD', value: '5단계 (데이터 중심)', level: 'neutral' },
              { label: 'CRISP-DM', value: '6단계 · 4레벨 · 순환형', level: 'good' },
              { label: 'Step 단위', value: 'WBS 워크패키지(I-P-O)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 22, y: 42, w: 120, h: 118, tone: 'blue', title: '1. 업무 이해', sub: '목표·계획', lines: ['• 비즈니스 목적', '• 프로젝트 계획'] },
                { id: 'c2', x: 156, y: 42, w: 120, h: 118, tone: 'blue', title: '2. 데이터 이해', sub: '수집·EDA', lines: ['• 초기 수집', '• 품질·분포 탐색'] },
                { id: 'c3', x: 290, y: 42, w: 120, h: 118, tone: 'violet', title: '3. 데이터 준비', sub: '정제·통합', lines: ['• 결측·이상치', '• 분석셋 구축'] },
                { id: 'c4', x: 424, y: 42, w: 120, h: 118, tone: 'violet', pulse: true, title: '4. 모델링', sub: '기법·튜닝', lines: ['• 알고리즘 적합', '• 모델 평가'] },
                { id: 'c5', x: 558, y: 42, w: 114, h: 118, tone: 'amber', title: '5. 평가', sub: '목표 부합', lines: ['• 비즈니스 검토', '• 프로세스 점검'] },
                { id: 'c6', x: 686, y: 42, w: 108, h: 118, tone: 'green', title: '6. 전개', sub: '배포·운영', lines: ['• 시스템 적용', '• 모니터링'] },
                { id: 'kdd', x: 42, y: 230, w: 735, h: 154, tone: 'sand', title: 'KDD 5단계 vs CRISP-DM 핵심 차이점 & 프로세스 모델 3종', sub: 'KDD: 선택 → 전처리 → 변환(차원축소) → 데이터 마이닝 → 해석/평가 (업무 이해·전개 단계 부재)', badge: '필기 비교 핵심', badgeTone: 'amber', lines: ['• 폭포수(Waterfall): 순차 진행, 요구사항 명확 시 적합 · 이전 단계 되돌아가기 어려움', '• 프로토타입(Prototype): 시제품 빠르게 만들어 사용자 피드백 반영 반복', '• 나선형(Spiral): 반복 증가하며 위험 분석(Risk Analysis)에 초점 · 대규모/처음 시도하는 분석에 적합'] }
              ],
              wires: [
                { id: 'w1', d: 'M 142 100 L 156 100', style: 'normal' },
                { id: 'w2', d: 'M 276 100 L 290 100', style: 'normal' },
                { id: 'w3', d: 'M 410 100 L 424 100', style: 'normal' },
                { id: 'w4', d: 'M 544 100 L 558 100', style: 'normal' },
                { id: 'w5', d: 'M 672 100 L 686 100', style: 'ok' },
                { id: 'fb1', d: 'M 484 160 L 484 196 L 350 196 L 350 160', style: 'warn', label: '준비↔모델링 반복', labelX: 417, labelY: 214 },
                { id: 'fb2', d: 'M 615 160 L 615 196 L 82 196 L 82 160', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'w5', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'fb1', kind: 'warn', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: '빅데이터 분석 방법론 5단계',
            badge: 'K-DATA 표준',
            badgeTone: 'green',
            title: '분석 기획 → 데이터 준비 → 데이터 분석 → 시스템 구현 → 평가 및 전개',
            body: '<p>K-DATA 《데이터 분석 전문가 가이드》가 제시하는 <span class="term">빅데이터 분석 방법론</span>은 CRISP-DM에 엔터프라이즈 시스템 구현과 프로젝트 위험 관리를 보강한 <b>5단계</b> 구조입니다.</p><p>① <b>분석 기획</b>(비즈니스 이해·프로젝트 범위 설정 SOW·위험 계획 수립), ② <b>데이터 준비</b>(필요 데이터 정의·데이터 스토어 설계·데이터 수집 및 정합성 점검), ③ <b>데이터 분석</b>(분석용 데이터 준비·텍스트/탐색적 분석·모델링·모델 평가 및 검증), ④ <b>시스템 구현</b>(설계 및 구현·시스템 테스트 및 운영), ⑤ <b>평가 및 전개</b>(모델 발전계획 수립·프로젝트 평가 및 보고)로 이어지며, 필요 시 이전 단계로 피드백합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험장 단골 함정: "위험 대응 4전략" & 단계별 태스크 위치',
              text: '위험 대응 4전략은 회피(Avoid)·전이(Transfer)·완화(Mitigate)·수용(Accept)입니다. 또한 "텍스트 분석"과 "탐색적 분석(EDA)"은 2단계(준비)가 아니라 3단계(데이터 분석)에 속합니다!'
            },
            glossary: [
              {
                term: 'SOW(Statement of Work · 프로젝트 범위 정의서)',
                easy: '분석 프로젝트의 목표, 산출물, 범위, 일정, 역할을 이해관계자 간 공식 합의하는 기획 단계 핵심 문서입니다.',
                analogy: '인테리어 공사 전에 "거실과 주방만 3주 안에 리모델링하고 비용은 얼마"라고 서명하는 계약서와 같습니다.',
                examTip: '빅데이터 분석 방법론 1단계(분석 기획)의 "프로젝트 범위 설정" 태스크에서 산출됩니다.'
              },
              {
                term: '위험 대응 4전략(회피·전이·완화·수용)',
                easy: '위험 원인을 아예 제거(회피), 보험·외주로 넘김(전이), 발생 확률·영향을 줄임(완화), 감수하고 비상계획 유지(수용)하는 4가지 관리 방식입니다.',
                analogy: '비 예보 시 소풍 취소(회피), 실내 대관 외주(전이), 우산 챙기기(완화), 그냥 맞고 놀기(수용)로 비유하면 평생 안 잊힙니다.',
                examTip: 'ADP 3과목에서 구체적 시나리오를 주고 4전략 중 무엇인지 고르는 문제가 자주 나옵니다.'
              }
            ],
            changes: [
              { type: 'add', text: '빅데이터 분석 방법론 5단계(기획→준비→분석→구현→평가/전개) 태스크 매핑' },
              { type: 'mod', text: '위험 대응 4전략(회피·전이·완화·수용) 및 데이터 분석 내 추가 데이터 확보 피드백' }
            ],
            paper: '<b>공식 기준:</b> K-DATA 《데이터 분석 전문가 가이드》 3과목 빅데이터 분석 방법론',
            hud: [
              { label: '표준 단계', value: '5단계 (기획→준비→분석→구현→평가)', level: 'good' },
              { label: '피드백 핵심', value: '분석→준비(추가 데이터 확보)', level: 'warn' },
              { label: '위험 대응', value: '회피 · 전이 · 완화 · 수용', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 22, y: 44, w: 144, h: 175, tone: 'blue', title: '1. 분석 기획', sub: 'Planning', badge: 'SOW 작성', badgeTone: 'blue', lines: ['• 비즈니스 이해', '• 범위 설정(SOW)', '• 위험 계획 수립', '  (회피/전이/완화/수용)'] },
                { id: 'p2', x: 180, y: 44, w: 144, h: 175, tone: 'violet', title: '2. 데이터 준비', sub: 'Preparing', lines: ['• 필요 데이터 정의', '• 데이터 스토어 설계', '• 데이터 수집', '• 정합성 점검'] },
                { id: 'p3', x: 338, y: 44, w: 144, h: 175, tone: 'green', pulse: true, title: '3. 데이터 분석', sub: 'Analyzing', badge: '핵심 반복', badgeTone: 'green', lines: ['• 분석용 데이터 준비', '• 텍스트 / EDA 분석', '• 모델링 & 검증', '• 모델 적용성 평가'] },
                { id: 'p4', x: 496, y: 44, w: 144, h: 175, tone: 'amber', title: '4. 시스템 구현', sub: 'Developing', lines: ['• 설계 및 구현', '• 단위/통합 테스트', '• BI/운영 시스템 연동', '• 사용자 교육'] },
                { id: 'p5', x: 654, y: 44, w: 138, h: 175, tone: 'green', title: '5. 평가 · 전개', sub: 'Deploying', badge: '종료/고도화', badgeTone: 'green', lines: ['• 모델 발전계획', '• 프로젝트 평가', '• 최종 보고서 작성', '• 성과 모니터링'] },
                { id: 'loop', x: 75, y: 274, w: 670, h: 112, tone: 'neutral', title: '핵심 피드백 루프 (반복적 고도화)', sub: '3단계(모델링) 성능 미달 시 → 2단계(추가 데이터 확보) 또는 3단계 내(변수 변환/알고리즘 변경)로 즉시 회귀', lines: ['• 주의: "데이터 스토어 설계"는 2단계(준비), "탐색적 분석(EDA)·텍스트 분석"은 3단계(분석) 소속!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 166 130 L 180 130', style: 'normal' },
                { id: 'w2', d: 'M 324 130 L 338 130', style: 'normal' },
                { id: 'w3', d: 'M 482 130 L 496 130', style: 'ok' },
                { id: 'w4', d: 'M 640 130 L 654 130', style: 'ok' },
                { id: 'fb', d: 'M 410 219 L 410 250 L 252 250 L 252 219', style: 'warn', label: '추가 데이터 확보', labelX: 331, labelY: 266 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'fb', kind: 'warn', count: 2, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-1-3-masterplan-maturity',
        unit: '1-3',
        title: '분석 마스터플랜 · ROI 우선순위 매트릭스 · 분석 성숙도 모델',
        subtitle: '시급성 × 난이도 포트폴리오 사분면과 분석 준비도(6영역) · 성숙도(도입-활용-확산-최적화) 진단',
        tags: [
          { text: '마스터플랜', tone: 'blue' },
          { text: '포트폴리오', tone: 'violet' }
        ],
        goals: [
          'ROI 구성 요소(투자비용 3V: 크기·다양성·속도 vs 비즈니스 효과: 가치 Value)와 과제 우선순위 기준 이해',
          '포트폴리오 사분면(시급성 × 난이도)에서 1~4사분면 실행 순서 결정 원리 파악',
          '분석 준비도 6대 영역과 CMMI 기반 분석 성숙도 4단계(도입·활용·확산·최적화) 진단 매트릭스 정복'
        ],
        legend: [
          { kind: 'ok', label: '1순위 최우선 실행' },
          { kind: 'data', label: '단계적 확장 경로' },
          { kind: 'warn', label: '난이도·시급성 조정' }
        ],
        steps: [
          {
            short: 'ROI & 시급성×난이도 우선순위',
            badge: '포트폴리오',
            badgeTone: 'blue',
            title: '시급하고 쉬운 3사분면(Quick-Win)부터 시작할지, 시급하고 어려운 1사분면에 투자할지 결정합니다',
            body: '<p><b>분석 마스터플랜</b>은 발굴된 수많은 분석 과제에 우선순위를 매겨 단계적 로드맵을 짜는 작업입니다. 우선순위 판단의 핵심 축은 <b>전략적 중요도</b>, <b>비즈니스 성과/ROI</b>(투자비용 측면의 <code>3V: 크기·다양성·속도</code> vs 효과 측면의 <code>가치 Value</code>), 그리고 <b>실행 용이성</b>입니다.</p><p>이를 <span class="term">시급성(Y축) × 난이도(X축)</span> 4사분면 포트폴리오로 배치하면: <b>Ⅲ사분면(시급성 高 · 난이도 低)</b>이 즉각 성과(Quick-Win)를 내는 최우선 착수 영역이며, <b>Ⅳ사분면(시급성 低 · 난이도 低)</b>과 <b>Ⅰ사분면(시급성 高 · 난이도 高)</b>은 전략 방향에 따라 <code>Ⅲ → Ⅳ → Ⅱ</code>(난이도 기준) 또는 <code>Ⅲ → Ⅰ → Ⅱ</code>(시급성 기준)로 순서를 조정합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '포트폴리오 4사분면 번호 암기 주의!',
              text: '일반 수학 좌표와 달리 K-DATA 교재 도표에서는 보통 좌상(시급↑ 난이도↓)=Ⅲ사분면(최우선), 우상(시급↑ 난이도↑)=Ⅰ사분면, 좌하(시급↓ 난이도↓)=Ⅳ사분면, 우하(시급↓ 난이도↑)=Ⅱ사분면(후순위)으로 표기합니다. 번호보다 "시급성/난이도 위치"를 함께 확인하세요!'
            },
            glossary: [
              {
                term: 'ROI 관점의 4V 매핑',
                easy: '빅데이터 4V 중 Volume(크기)·Variety(다양성)·Velocity(속도)는 인프라·기술 "투자비용(Investment)" 요소이고, Value(가치)는 "비즈니스 효과(Return)" 요소입니다.',
                analogy: '식당 창업 시 주방 크기·메뉴 수·조리 속도는 투자 비용이고, 손님 만족과 순이익이 돌아오는 가치(Value)입니다.',
                examTip: '"ROI의 투자비용 요소에 해당하지 않는 것은?" 문제의 정답은 언제나 "비즈니스 가치(Value)"입니다.'
              },
              {
                term: '포트폴리오 사분면 우선순위',
                easy: '시급성이 높고 난이도가 낮은 과제를 1순위로 실행해 초기 성공 사례를 만들고, 시급성이 낮고 난이도가 높은 과제는 맨 뒤로 미루는 전략입니다.',
                analogy: '시험 공부를 할 때 출제 빈도 높고 쉬운 단원(Ⅲ)을 먼저 끝내고, 안 나오고 어려운 단원(Ⅱ)은 제일 마지막에 보는 것과 같습니다.',
                examTip: '기술/데이터 난이도를 우선시하면 Ⅲ→Ⅳ→Ⅱ, 비즈니스 시급성을 우선시하면 Ⅲ→Ⅰ→Ⅱ 순으로 진행하며, Ⅰ사분면은 적용 범위를 조정(축소)해 난이도를 낮출 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ROI 매핑: 투자비용(3V: Volume·Variety·Velocity) vs 비즈니스 효과(Value)' },
              { type: 'add', text: '시급성 × 난이도 4사분면 우선순위(Ⅲ 최우선, Ⅱ 최후순위, Ⅰ/Ⅳ 전략 조정)' }
            ],
            paper: '<b>공식 기준:</b> K-DATA 《데이터 분석 전문가 가이드》 3과목 분석 마스터플랜 수립',
            hud: [
              { label: '최우선 착수', value: '시급↑ · 난이도↓ (Ⅲ사분면)', level: 'good' },
              { label: '범위 조정 대상', value: '시급↑ · 난이도↑ (Ⅰ사분면)', level: 'warn' },
              { label: 'ROI 비용요소', value: 'Volume · Variety · Velocity', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'q3', x: 40, y: 40, w: 345, h: 155, tone: 'green', pulse: true, title: 'Ⅲ사분면 · 최우선 실행 (Quick-Win)', sub: '시급성: 높음 (현재) · 난이도: 낮음', badge: '1순위 착수', badgeTone: 'green', lines: ['• 즉각 비즈니스 가치 창출 가능', '• 전사 분석 성공 사례 및 동력 확보'] },
                { id: 'q1', x: 430, y: 40, w: 345, h: 155, tone: 'amber', title: 'Ⅰ사분면 · 중장기 전략 투자', sub: '시급성: 높음 (현재) · 난이도: 높음', badge: '시급 우선 시 2순위', badgeTone: 'amber', lines: ['• 전략적 가치 크나 기술·데이터 장벽 존재', '• 해결책: 분석 범위 분할로 난이도 하향 조정'] },
                { id: 'q4', x: 40, y: 230, w: 345, h: 155, tone: 'blue', title: 'Ⅳ사분면 · 즉각 실행 가능', sub: '시급성: 낮음 (미래) · 난이도: 낮음', badge: '난이도 우선 시 2순위', badgeTone: 'blue', lines: ['• 투입 리소스 적고 바로 구현 가능', '• Ⅲ사분면 이후 안정적 역량 축적 과제'] },
                { id: 'q2', x: 430, y: 230, w: 345, h: 155, tone: 'red', title: 'Ⅱ사분면 · 후순위 보류', sub: '시급성: 낮음 (미래) · 난이도: 높음', badge: '최후순위', badgeTone: 'red', lines: ['• 비용·리스크 대비 즉각 효과 낮음', '• 인프라와 조직 성숙도 확보 후 재검토'] }
              ],
              wires: [
                { id: 'w1', d: 'M 385 117 L 430 117', style: 'warn', label: '시급 기준', labelX: 408, labelY: 102 },
                { id: 'w2', d: 'M 212 195 L 212 230', style: 'ok', label: '난이도 기준', labelX: 256, labelY: 214 },
                { id: 'w3', d: 'M 602 195 L 602 230', style: 'muted' },
                { id: 'w4', d: 'M 385 307 L 430 307', style: 'muted' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '분석 준비도(6영역) & 성숙도(4단계)',
            badge: '진단 모델',
            badgeTone: 'violet',
            title: '우리 회사의 현재 위치를 진단(준비도 × 성숙도)해야 무리 없는 확산 로드맵이 나옵니다',
            body: '<p>거버넌스 체계를 세우기 전, 조직의 현재 수준을 두 가지 축으로 진단합니다. 첫째, <span class="term">분석 준비도(Readiness)</span>는 6개 영역 — <b>업무 파악 · 인력 및 조직 · 분석 기법 · 분석 데이터 · 분석 문화 · IT 인프라</b> — 의 준비 수준을 점수화합니다.</p><p>둘째, CMMI(역량 성숙도 통합 모델)를 차용한 <span class="term">분석 성숙도(Maturity)</span>는 비즈니스·조직역량·IT 3대 부문에 걸쳐 <b>① 도입(환경 구축·실적 집계) → ② 활용(업무 적용·예측/모델링) → ③ 확산(전사 6개 분석 업무 공유·CoE 운영) → ④ 최적화(분석 진화·실시간 혁신)</b> 4단계로 나뉩니다. 두 축을 결합하면 조직을 <b>준비형 · 정착형 · 도입형 · 확산형</b> 4개 사분면으로 분류할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '준비도 × 성숙도 4분면 명칭 암기법',
              text: '준비도 낮음 & 성숙도 낮음 = 준비형 / 준비도 낮음 & 성숙도 높음 = 정착형(이미 쓰는데 기반 보완 필요) / 준비도 높음 & 성숙도 낮음 = 도입형(기반은 다 됐으니 바로 도입!) / 둘 다 높음 = 확산형.'
            },
            glossary: [
              {
                term: '분석 성숙도 4단계(도입-활용-확산-최적화)',
                easy: '기업이 데이터를 단순 실적 집계(도입)에서 예측 활용(활용), 전사 공유·CoE(확산), 실시간 비즈니스 혁신(최적화)까지 발전하는 4단계 척도입니다.',
                analogy: '외국어를 단어 암기(도입) → 여행 회화(활용) → 업무 회의 사용(확산) → 원어민처럼 사고(최적화)로 끌어올리는 단계와 같습니다.',
                examTip: '도입 단계는 DW/DM·OLAP, 활용 단계는 통계·데이터마이닝, 확산 단계는 전사 성과관리·실시간 대시보드, 최적화 단계는 외부 데이터 융합·가치 창출이 키워드입니다.'
              },
              {
                term: '정착형 vs 도입형 (4분면 함정)',
                easy: '정착형은 분석 준비도는 낮지만 성숙도는 높은(일부 부서가 이미 분석을 잘 활용 중) 상태이고, 도입형은 준비도는 높은데 아직 성숙도가 낮은(인프라·데이터는 준비 완료, 적용 시작 단계) 상태입니다.',
                analogy: '정착형은 장비는 낡았지만 실전 경험이 많은 팀, 도입형은 최신 장비를 완비해 막 첫 경기를 앞둔 팀입니다.',
                examTip: '필기에서 "준비도 높음 + 성숙도 낮음"을 정착형으로 바꿔 내는 오답이 자주 출제됩니다. "기반이 준비됐으니 이제 도입(도입형)"으로 외우세요.'
              }
            ],
            changes: [
              { type: 'add', text: '분석 준비도 6대 진단 영역(업무·인력조직·기법·데이터·문화·IT인프라)' },
              { type: 'add', text: '분석 성숙도 4단계(도입→활용→확산→최적화) 및 4분면(준비·정착·도입·확산형) 매핑' }
            ],
            paper: '<b>참조 모델:</b> SEI CMMI (Capability Maturity Model Integration); K-DATA 《ADP 가이드》 3과목 거버넌스 진단',
            hud: [
              { label: '준비도 영역', value: '6대 항목 진단', level: 'neutral' },
              { label: '성숙도 4단계', value: '도입→활용→확산→최적화', level: 'good' },
              { label: '최종 목표', value: '확산형 (준비↑ · 성숙↑)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 40, w: 175, h: 145, tone: 'neutral', title: '1단계 · 도입', sub: '환경 구축 · 집계', lines: ['• 실적/현황 집계', '• DW · DM · OLAP', '• 담당자 개별 수행'] },
                { id: 'm2', x: 222, y: 40, w: 175, h: 145, tone: 'blue', title: '2단계 · 활용', sub: '업무 적용 · 모델링', lines: ['• 미래 결과 예측', '• 통계 · 마이닝 도입', '• 분석 기법 시범 적용'] },
                { id: 'm3', x: 420, y: 40, w: 175, h: 145, tone: 'violet', title: '3단계 · 확산', sub: '전사 공유 · CoE', lines: ['• 전사 성과관리 연계', '• CoE 전문조직 운영', '• 실시간 대시보드'] },
                { id: 'm4', x: 618, y: 40, w: 175, h: 145, tone: 'green', pulse: true, title: '4단계 · 최적화', sub: '진화 · 혁신 내재화', badge: '최고 성숙', badgeTone: 'green', lines: ['• 외부 환경 실시간 융합', '• 비즈니스 모델 혁신', '• 전사 분석 문화 내재화'] },
                { id: 'quad', x: 42, y: 232, w: 736, h: 152, tone: 'sand', title: '분석 준비도(6영역) × 분석 성숙도(4단계) 4사분면 포지셔닝', sub: '준비도 6영역: 업무 파악 · 인력/조직 · 분석 기법 · 분석 데이터 · 분석 문화 · IT 인프라', badge: '진단 매트릭스', badgeTone: 'amber', lines: ['• 준비형 (준비↓ · 성숙↓): 사전 기초 기반 조성 필요  |  • 정착형 (준비↓ · 성숙↑): 현업 활용 중, 전사 기반 보완', '• 도입형 (준비↑ · 성숙↓): 인프라 완비, 분석 즉시 도입  |  • 확산형 (준비↑ · 성숙↑): 전사 확산·최적화 추진'] }
              ],
              wires: [
                { id: 'w1', d: 'M 199 112 L 222 112', style: 'normal' },
                { id: 'w2', d: 'M 397 112 L 420 112', style: 'normal' },
                { id: 'w3', d: 'M 595 112 L 618 112', style: 'ok' },
                { id: 'w4', d: 'M 705 185 L 660 232', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'adp-1-4-visualization',
        unit: '1-4',
        title: '[5과목] 데이터 시각화(시간·분포·관계·비교·공간) & 인포그래픽 설계',
        subtitle: '5과목 고득점 전략: 벤 야우(Ben Yau)의 5대 시각화 목적별 차트 선택과 시각적 인코딩·게슈탈트 원리',
        tags: [
          { text: '5과목 핵심', tone: 'mint' },
          { text: '시각화 설계', tone: 'blue' }
        ],
        goals: [
          '시각화 목적 5대 분류(시간·분포·관계·비교·공간)별로 가장 적합한 차트(체르노프 페이스, 스타차트, 코로플레스 등) 정확히 매칭',
          '시각적 속성(위치·길이·각도·면적·색상)의 지각 정확도 순위와 데이터-잉크 비율(Data-Ink Ratio) 이해',
          '게슈탈트(Gestalt) 시지각 원리(근접성·유사성·폐쇄성·연속성)를 대시보드와 실기 리포트에 적용'
        ],
        legend: [
          { kind: 'data', label: '데이터 유형 입력' },
          { kind: 'signal', label: '시각 인코딩 매핑' },
          { kind: 'ok', label: '고전달력 차트 완성' }
        ],
        steps: [
          {
            short: '5대 시각화 목적별 차트 완벽 매칭',
            badge: '5과목 1순위',
            badgeTone: 'green',
            title: '무엇을 보여주려는가(시간·분포·관계·비교·공간)에 따라 차트 정답이 정해져 있습니다',
            body: '<p>ADP 5과목(데이터 시각화)은 문항 수는 적지만 <b>과락 방지와 평균 견인</b>에 결정적입니다. 네이선 야우(Nathan Yau)의 분류에 따라 시각화 기법은 5가지 목적으로 나뉩니다.</p><p>① <b>시간 시각화</b>: 막대·누적막대·선그래프·점그래프·<b>계단식(Step) 그래프</b>, ② <b>분포 시각화</b>: 파이·도넛·트리맵(Treemap)·누적연속그래프, ③ <b>관계 시각화</b>: 산점도(2변수)·<b>버블차트(3변수: X·Y·크기)</b>·산점도 행렬(다변수), ④ <b>비교 시각화</b>: 히트맵(Heat Map)·<b>체르노프 페이스(Chernoff Faces)</b>·<b>스타차트(레이더)</b>·평행좌표계(Parallel Coordinates), ⑤ <b>공간 시각화</b>: 지도 매핑·<b>단계구분도(Choropleth Map)</b>·카토그램(Cartogram)입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '5과목 특수 차트 3대 단골 기출',
              text: '① 체르노프 페이스 = 다변량 수치를 사람 얼굴(눈·코·입 크기)로 비교, ② 평행좌표계 = 여러 축을 나란히 세워 다차원 관측치를 선으로 연결 비교, ③ 카토그램 = 통계 값에 비례해 지도 면적 자체를 왜곡해 표현.'
            },
            glossary: [
              {
                term: '단계구분도(Choropleth) vs 카토그램(Cartogram)',
                easy: '단계구분도는 실제 지도 모양을 유지하고 값의 크기를 색상 농도로 칠하며, 카토그램은 값(인구·매출 등)에 비례해 지역 면적 자체를 부풀리거나 줄여 그립니다.',
                analogy: '단계구분도는 한국 지도에 인구 밀도를 진한 파랑으로 색칠한 것이고, 카토그램은 서울이 엄청 커지고 강원도가 작아지게 지도를 변형한 것입니다.',
                examTip: '공간 시각화 선지에서 "색상 농도로 표현"이면 단계구분도(코로플레스), "지리 면적을 통계량에 비례해 왜곡"이면 카토그램이 정답입니다.'
              },
              {
                term: '체르노프 페이스(Chernoff Faces) & 스타차트',
                easy: '둘 다 4개 이상의 다변량 데이터를 한눈에 "비교"하기 위한 차트로, 체르노프 페이스는 얼굴 부위에, 스타차트는 방사형 축에 각 변수를 매핑합니다.',
                analogy: '게임 캐릭터 능력치(힘·민첩·지능·체력)를 오각형 거미줄로 보여주면 스타차트, 표정과 이목구비로 보여주면 체르노프 페이스입니다.',
                examTip: '체르노프 페이스는 직관적이지만 어떤 변수를 눈/입에 배치하느냐에 따라 인상이 달라지는 주관성 한계가 있습니다.'
              },
              {
                term: '트리맵(Treemap)',
                easy: '계층적(트리 구조) 데이터의 전체 대비 비중(분포)을 중첩된 직사각형의 면적으로 표현하는 공간 효율적인 시각화입니다.',
                analogy: '주식 시장 섹터별 시가총액 비중을 큰 사각형 안의 작은 사각형들로 꽉 채워 보여주는 히트맵형 지도입니다.',
                examTip: '파이 차트는 항목이 5개 이상이면 각도 비교가 어렵지만, 트리맵은 계층 구조와 다수 항목의 비율을 한 화면에 효과적으로 담습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '5대 목적별 차트 분류: 시간 · 분포 · 관계 · 비교 · 공간 매핑표 정리' },
              { type: 'add', text: '특수 다변량/공간 차트(체르노프·평행좌표계·트리맵·단계구분도·카토그램) 구분' }
            ],
            paper: '<b>핵심 교과서:</b> Nathan Yau (2011), <i>Visualize This</i>; Cole Nussbaumer Knaflic (2015), <i>Storytelling with Data</i>',
            hud: [
              { label: '관계 (3변수)', value: '버블차트 (X·Y·면적)', level: 'good' },
              { label: '다변량 비교', value: '히트맵 · 평행좌표 · 스타', level: 'neutral' },
              { label: '공간 지도', value: '단계구분도 vs 카토그램', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'v1', x: 22, y: 40, w: 146, h: 175, tone: 'blue', title: '시간 (Time)', sub: '추세·변화량', lines: ['• 선그래프', '• 막대/누적막대', '• 계단식(Step)', '• 점그래프'] },
                { id: 'v2', x: 180, y: 40, w: 146, h: 175, tone: 'violet', title: '분포 (Dist)', sub: '전체 대비 비중', lines: ['• 파이 / 도넛', '• 트리맵(계층)', '• 히스토그램', '• 박스플롯'] },
                { id: 'v3', x: 338, y: 40, w: 146, h: 175, tone: 'green', title: '관계 (Rel)', sub: '상관·연관성', lines: ['• 산점도 (2변수)', '• 버블차트 (3변수)', '• 산점도 행렬', '• 네트워크 그래프'] },
                { id: 'v4', x: 496, y: 40, w: 146, h: 175, tone: 'amber', pulse: true, title: '비교 (Comp)', sub: '다변량 대조', badge: '출제 최다', badgeTone: 'amber', lines: ['• 히트맵(Heat)', '• 체르노프 페이스', '• 스타(레이더)차트', '• 평행좌표계'] },
                { id: 'v5', x: 654, y: 40, w: 140, h: 175, tone: 'blue', title: '공간 (Spatial)', sub: '지리·위치 매핑', lines: ['• 단계구분도(색상)', '• 카토그램(면적왜곡)', '• 도트맵 / 등치선', '• 유선도(흐름)'] },
                { id: 'guide', x: 65, y: 266, w: 690, h: 120, tone: 'neutral', title: '시각화 설계 황금률 (Edward Tufte & William Cleveland)', sub: '지각 정확도 순위: 공통 축의 위치(최고) > 길이 > 각도/기울기 > 면적 > 부피 > 색상 농도(최하)', badge: '디자인 원칙', badgeTone: 'blue', lines: ['• Data-Ink Ratio 극대화: 장식(3D 효과, 과한 격자선, 차트 정크)을 지우고 데이터 전달 잉크만 남겨라', '• Lie Factor(거짓 계수) = 1.0 유지: Y축을 임의로 자르거나 2D 반지름을 과장해 면적을 왜곡하지 마라'] }
              ],
              wires: [
                { id: 'w1', d: 'M 95 215 L 180 266', style: 'normal' },
                { id: 'w2', d: 'M 253 215 L 300 266', style: 'normal' },
                { id: 'w3', d: 'M 411 215 L 411 266', style: 'ok' },
                { id: 'w4', d: 'M 569 215 L 520 266', style: 'warn' },
                { id: 'w5', d: 'M 724 215 L 640 266', style: 'normal' }
              ],
              packets: [
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w1', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w5', kind: 'data', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: '게슈탈트 원리 & 탐색적 vs 설명적 시각화',
            badge: '인포그래픽',
            badgeTone: 'violet',
            title: '시각화는 "분석가를 위한 탐색(EDA)"과 "경영진을 위한 설득(인포그래픽)"이 다릅니다',
            body: '<p>데이터 시각화는 목적에 따라 분석가 자신이 패턴과 이상치를 찾기 위해 그리는 <b>탐색적 시각화(Exploratory)</b>와, 이미 찾은 핵심 인사이트를 청중에게 빠르고 명확히 전달하는 <b>설명적 시각화(Explanatory · 인포그래픽)</b>로 구분됩니다.</p><p>인간의 눈이 패턴을 0.2초 만에 묶어 인식하는 <span class="term">게슈탈트(Gestalt) 시지각 원리</span> — <b>근접성(가까이 있으면 한 그룹) · 유사성(색/모양이 같으면 한 그룹) · 폐쇄성(열린 도형도 닫아 인식) · 연속성(흐름 따라 연결) · 전경/배경 분리</b> — 를 활용하면 불필요한 범례나 테두리 없이도 채점자와 의사결정자가 즉시 핵심 수치를 포착합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시각화 윤리 위반(Lie Factor > 1)과 ADP 실기 차트 팁',
              text: '막대그래프의 Y축을 0이 아닌 90부터 시작하면 1% 차이가 10배 커 보이는 왜곡(Lie Factor 급증)이 발생합니다. ADP 실기에서는 그래프마다 제목·축 단위·핵심 해석 2줄을 반드시 붙여야 점수를 얻습니다.'
            },
            glossary: [
              {
                term: '게슈탈트(Gestalt) 시지각 원리',
                easy: '사람의 뇌가 흩어진 점·선·색을 개별 요소가 아니라 근접성·유사성·연속성·폐쇄성 규칙에 따라 하나의 의미 있는 덩어리로 자동 그룹화하는 심리 원리입니다.',
                analogy: '같은 유니폼 색을 입은 선수들이 흩어져 있어도 한 팀으로 보이고(유사성), 가까이 서 있는 사람들이 한 무리로 보이는(근접성) 현상입니다.',
                examTip: 'ADP 5과목에서 근접성·유사성·폐쇄성·연속성·공동운명(같은 방향으로 움직임) 원리의 정의와 예시를 연결하는 문제가 자주 나옵니다.'
              },
              {
                term: '데이터-잉크 비율(Data-Ink Ratio) & 차트 정크',
                easy: '에드워드 터프티(Tufte)가 제시한 개념으로, 전체 잉크 중 실제 데이터를 표현하는 잉크 비중을 높이고 불필요한 장식(3D 그림자·무늬·과한 격자 = 차트 정크)을 제거하는 원칙입니다.',
                analogy: '보고서 본문에 현란한 배경 무늬와 클립아트를 다 지우고 핵심 표와 숫자만 남겨 가독성을 극대화하는 미니멀리즘 편집입니다.',
                examTip: '3D 파이 차트는 원근감 때문에 앞쪽 조각이 실제보다 커 보여 최악의 차트 정크 사례로 꼽힙니다.'
              }
            ],
            changes: [
              { type: 'add', text: '탐색적 시각화(분석가용 EDA) vs 설명적 시각화(청중 설득용 인포그래픽) 구분' },
              { type: 'add', text: '게슈탈트 원리(근접·유사·폐쇄·연속) & Tufte 원칙(Data-Ink · Lie Factor) 정리' }
            ],
            paper: '<b>핵심 교과서:</b> Edward R. Tufte (2001), <i>The Visual Display of Quantitative Information (2nd ed.)</i>',
            hud: [
              { label: '시지각 원리', value: '근접 · 유사 · 폐쇄 · 연속', level: 'good' },
              { label: '왜곡 지표', value: 'Lie Factor = 1.0 유지', level: 'warn' },
              { label: '실기 필수', value: '제목·축 단위 + 2줄 해석', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'eda', x: 24, y: 40, w: 235, h: 180, tone: 'blue', title: '탐색적 시각화 (EDA)', sub: '분석가 자신 → 패턴 발견', badge: 'Exploratory', badgeTone: 'blue', lines: ['• 분포·왜도·이상치 빠른 탐색', '• 히스토그램·박스·산점도 행렬', '• 예쁨보다 정보 밀도·속도 중시'] },
                { id: 'exp', x: 292, y: 40, w: 235, h: 180, tone: 'green', pulse: true, title: '설명적 시각화 (인포그래픽)', sub: '청중·채점자 → 의사결정 설득', badge: 'Explanatory', badgeTone: 'green', lines: ['• 핵심 메시지 1가지를 강조색으로', '• 나머지 배경은 회색(Muted) 처리', '• 액션 결론을 차트 제목에 직접 표기'] },
                { id: 'ges', x: 560, y: 40, w: 232, h: 180, tone: 'violet', title: '게슈탈트 시지각 4원칙', sub: '뇌의 자동 그룹핑 활용', badge: '인지공학', badgeTone: 'violet', lines: ['• 근접성: 여백으로 그룹 구분', '• 유사성: 강조색 1~2개 통일', '• 폐쇄성: 과한 테두리 제거', '• 연속성: 시선 흐름 좌→우 정렬'] },
                { id: 'bad', x: 75, y: 268, w: 670, h: 118, tone: 'red', title: '감점·오해를 부르는 시각화 4대 금기 (Chart Junk & Lie Factor)', sub: '① 3D 원근 왜곡  ② 막대그래프 Y축 절단(0 생략)  ③ 무지개색 10가지 남발  ④ 이중 축(Dual Axis) 임의 스케일', badge: '금기 사항', badgeTone: 'red', lines: ['• ADP 실기 리포트 공식: 핵심 변수 그래프 출력 + "왜 이 분포가 모델링/전처리에 영향을 주는지" 2~3줄 명시'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 130 L 292 130', style: 'ok', label: '정제', labelX: 275, labelY: 116 },
                { id: 'w2', d: 'M 560 130 L 527 130', style: 'normal' },
                { id: 'w3', d: 'M 410 220 L 410 268', style: 'bad', label: '왜곡 차단', labelX: 454, labelY: 245 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'bad', count: 1, speed: 0.35 }
              ]
            }
          }
        ]
      }
    ]
  }
];
