import type { CourseModule } from '@diagram-hub/shared';

export const dapStage8: CourseModule[] = [
  {
    id: 'dap-m8',
    code: 'Stage 8',
    title: '[실기 심화] DAP 실기 30점 — 업무 시나리오 → ERD 완벽 작성',
    color: '#dc2626',
    lessons: [
      {
        id: 'dap-8-1-reading-routine',
        unit: '8-1',
        title: '지문 독해 & 엔터티 · 관계 · 주식별자 10분 추출 루틴',
        subtitle: 'A4 2~3장 분량의 실기 업무 기술서에서 단 1개의 엔터티·규칙도 놓치지 않고 뼈대를 뽑아내는 체계적 분석법',
        tags: [
          { text: '실기 30점', tone: 'violet' },
          { text: '지문 독해 루틴', tone: 'mint' }
        ],
        goals: [
          'DAP 실기 지문의 4대 신호어(명사=엔터티/속성, 동사=관계, "~할 수 있다/반드시"=선택성, "이력을 관리한다"=이력 엔터티) 즉시 해독',
          '문장 번호 매기기 → 핵심 엔터티 도출 → 관계·기수성·선택성 매핑 → 정규화·특수패턴 검증의 10분 초안 루틴 숙지',
          '지문에 명시되지 않은 암묵적 M:N 해소와 다중 발생 PK(순번·일자) 누락 함정 회피'
        ],
        legend: [
          { kind: 'data', label: '지문 텍스트 신호 추출' },
          { kind: 'meta', label: '엔터티·식별자 변환' },
          { kind: 'ok', label: '초안 ERD 골격 완성' }
        ],
        steps: [
          {
            short: '지문 4대 신호어 해독법',
            badge: '실기 1단계',
            badgeTone: 'red',
            title: '실기 지문은 소설이 아니라 "ERD로 번역될 암호문"입니다: 4대 키워드에 밑줄만 그으면 설계가 보입니다',
            body: '<p>DAP 실기(30점)를 처음 마주한 수험생이 가장 당황하는 지점은 A4 2~3페이지에 달하는 긴 업무 기술서입니다. 처음부터 답안지에 네모 박스를 그리려 하면 100% 꼬입니다. 반드시 <b>펜으로 지문의 모든 문장에 번호(①, ②, ③...)를 매기고 4가지 신호어</b>를 표시해야 합니다.</p><p>① <b>엔터티/속성 신호</b>: 반복 등장하는 핵심 명사(예: 고객, 계약, 차량, 정비내역)는 네모 표시, 세부 정보(성명, 일자, 금액)는 괄호 표시.<br/>② <b>기수성/M:N 신호</b>: "여러 개를 가질 수 있고, 반대로 ...도 여러 ..." → 즉시 <code>M:N → 교차 엔터티</code> 표시!<br/>③ <b>선택성 신호</b>: <code>"반드시 ~해야 한다"</code> = 필수(<code>|</code>), <code>"~할 수도 있다 / 없을 수 있다"</code> = 선택(<code>O</code>).<br/>④ <b>심화 패턴 신호</b>: <code>"둘 중 하나만"</code> = <b>배타적(Arc)</b>, <code>"변동 시 과거 내역을 보존 / 특정 시점 조회"</code> = <b>선분이력</b>, <code>"종류에 따라 관리 항목이 다르다"</code> = <b>슈퍼/서브타입</b>!</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실기 채점관의 비밀: 지문의 문장 하나하나가 곧 채점표의 배점 항목 1개다!',
              text: '출제자는 아무 의미 없는 문장을 지문에 넣지 않습니다. "한 주문은 여러 번 나누어 결제할 수 있다"는 문장은 [주문] 1 ──< N [결제]를 체크하라는 채점 항목이고, "쿠폰은 정률 할인과 정액 할인으로 나뉜다"는 슈퍼/서브타입 또는 구분자·속성을 체크하라는 신호입니다!'
            },
            glossary: [
              {
                term: '지문 신호어 매핑 (Text-to-ERD Mapping)',
                easy: '업무 기술서의 한국어 표현("반드시", "여러 건", "둘 중 하나", "변동 이력")을 ERD 기호(필수/선택, 1:N/M:N, Arc, 선분이력)로 1:1 번역하는 독해 기술입니다.',
                analogy: '수학 서술형 문제에서 "모두 합하면"을 "+", "똑같이 나누면"을 "÷"로 번역해 방정식을 세우는 것과 같습니다.',
                examTip: '문장마다 번호를 붙여두고 초안 완성 후 1번 문장부터 끝 문장까지 하나씩 지워가며(체크오프) 빠진 요구사항을 검증하세요.'
              },
              {
                term: '주제영역 중심 배치 (Layout Grouping)',
                easy: 'ERD를 그릴 때 기준정보(기본 엔터티)는 왼쪽·위쪽, 중심 거래 엔터티는 중앙, 행위/이력 엔터티는 오른쪽·아래쪽으로 배치해 선 교차를 줄이는 기술입니다.',
                analogy: '지하철 노선도를 그릴 때 환승역(중심 엔터티)을 가운데 두고 노선이 엉키지 않게 정리하는 레이아웃 설계입니다.',
                examTip: '관계선이 거미줄처럼 교차하면 채점관이 관계선 끝을 추적하다 오독할 수 있으므로, 레이아웃 배치가 곧 점수입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '지문 문장 번호화(1~N) + 4대 신호어(엔터티 · M:N · 선택성 · 특수패턴) 마킹' },
              { type: 'add', text: '좌/상단(기본 마스터) → 중앙(중심 엔터티) → 우/하단(상세/이력) 깔끔 레이아웃' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA DAP 실기 기출 분석 — 업무 기술서 기반 논리 데이터 모델링 표준 절차',
            hud: [
              { label: '1단계', value: '문장 번호화 & 4대 신호 마킹', level: 'good' },
              { label: '핵심 패턴 신호', value: 'Arc · 선분이력 · 슈퍼서브', level: 'warn' },
              { label: '누락 방지', value: '문장 1:1 체크오프 검증', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 36, w: 360, h: 158, tone: 'blue', title: '신호 1: "여러 ~ / 상호 다수"', sub: 'M:N 관계 즉시 포착', badge: 'M:N → 교차', badgeTone: 'blue', lines: ['• "회원은 여러 강좌를 수강, 강좌도 여러 회원"', '• → 교차 엔터티 [수강신청] 신설!', '• "재수강 가능" 문구 → 순번/회차 PK 추가!'] },
                { id: 's2', x: 424, y: 36, w: 364, h: 158, tone: 'violet', title: '신호 2: "둘 중 하나 / 유형별 상이"', sub: '배타(Arc) & 슈퍼/서브 포착', badge: 'ARC / SUB', badgeTone: 'violet', lines: ['• "계약자는 개인 또는 법인 중 택1" → Arc!', '• "상품은 유형별 고유 속성이 다름" → 슈퍼/서브!', '• "결제수단은 카드·계좌·포인트 복합" → 1:N!'] },
                { id: 's3', x: 24, y: 226, w: 360, h: 160, tone: 'amber', title: '신호 3: "과거 시점 조회 / 변동 보존"', sub: '이력 모델(선분 vs 점) 포착', badge: 'HISTORY', badgeTone: 'amber', lines: ['• "특정일 기준 적용 단가/등급 조회" → 선분이력!', '• "상태 변경 시각과 담당자 기록" → 진행이력!', '• 변경되는 속성만 깔끔히 이력 엔터티 분리'] },
                { id: 's4', x: 424, y: 226, w: 364, h: 160, tone: 'green', pulse: true, title: '신호 4: "반드시 / 없을 수도 있다"', sub: '선택성(Optionality) 100% 적중', badge: 'MUST / MAY', badgeTone: 'green', lines: ['• "주문은 반드시 고객을 가짐" → 필수(| · NOT NULL)', '• "미배정 주문 가능 / 추천인 선택" → 선택(O · NULL)', '• "상위 부서가 없는 본사 존재" → 재귀 Optional!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 115 L 424 115', style: 'normal' },
                { id: 'w2', d: 'M 204 194 L 204 226', style: 'warn' },
                { id: 'w3', d: 'M 606 194 L 606 226', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: '10분 골격 추출 실전 루틴',
            badge: '스피드 훈련',
            badgeTone: 'green',
            title: '기본 → 중심 → 행위 → 이력 4계층으로 쌓아 올리면 10분 안에 흔들리지 않는 ERD 골격이 나옵니다',
            body: '<p>신호어를 모두 표시했다면 연습지에 <b>4단계 쌓기(Layering) 루틴</b>으로 초안을 완성합니다. ① <b>1층(기본 엔터티 배치)</b>: 고객, 상품, 점포, 사원 같은 독립 마스터 엔터티를 왼쪽·상단에 배치하고 단일 PK를 부여합니다. ② <b>2층(중심 엔터티 연결)</b>: 주문, 계약, 예약 같은 핵심 사건 엔터티를 가운데 두고 기본 엔터티와 비식별자(점선)로 연결합니다.</p><p>③ <b>3층(교차·상세 엔터티 해소)</b>: M:N을 모두 교차 엔터티(예: 주문상세)로 풀고, 관계 고유 속성(수량·단가)을 채웁니다. ④ <b>4층(이력·특수패턴 보강)</b>: 지문의 선분이력, Arc 배타관계, 슈퍼/서브타입, 1:N 재귀관계를 얹은 뒤 마지막으로 1NF~3NF 위반이 없는지 스캔합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실전 꿀팁: 속성까지 처음부터 다 쓰지 마라 — 골격(엔터티+PK+관계선)부터 확정하라!',
              text: '초안 단계에서 일반 속성 100개를 다 적다가 엔터티 1개를 쪼개야 하면 연습지가 엉망이 됩니다. 먼저 "엔터티명 + PK + 관계선(식별/비식별·기수성·선택성)" 골격을 10분 만에 완성해 검증한 뒤, 일반 속성을 채워 넣는 것이 가장 빠르고 정확합니다.'
            },
            glossary: [
              {
                term: '4계층 골격 적층법 (Base → Main → Detail → History)',
                easy: '독립 마스터(기본) → 핵심 거래(중심) → 상세/교차(행위) → 이력/서브타입 순서로 ERD를 단계적으로 조립하는 실기 작성법입니다.',
                analogy: '레고 집을 지을 때 바닥판(기본) → 기둥(중심) → 방 칸막이(행위) → 지붕과 배관(이력) 순으로 올리는 안정적 공법입니다.',
                examTip: '이 순서대로 그리면 자연스럽게 부모가 좌상단, 자식이 우하단에 배치되어 관계선 교차가 최소화됩니다.'
              },
              {
                term: '고립 엔터티 검증 (Isolated Entity Check)',
                easy: '관계선 없이 혼자 둥둥 떠 있는 엔터티가 없는지 확인하는 기본 검증입니다(공통코드/시스템로그 제외 모든 업무 엔터티는 연결 필수).',
                analogy: '지하철 노선도에 선로와 연결되지 않은 외딴 역이 그려져 있지 않은지 최종 확인하는 점검입니다.',
                examTip: '고립 엔터티가 발견되면 지문에서 빠뜨린 관계가 있거나, 해당 엔터티가 단순 속성·코드일 가능성이 99%입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '10분 골격 루틴: ① 기본 마스터 → ② 중심 거래 → ③ 교차·상세 → ④ 이력·Arc·서브타입' },
              { type: 'add', text: '골격·정규화 확정 후 일반 속성 배치로 수정 시간 70% 단축' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA DAP 실기 고득점 합격자 표준 모델링 워크플로우',
            hud: [
              { label: '배치 순서', value: '기본 → 중심 → 상세 → 이력', level: 'good' },
              { label: '초안 핵심', value: '엔터티 · PK · 관계선 선확정', level: 'good' },
              { label: '선 교차 방지', value: '좌상단 부모 → 우하단 자식', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'l1', x: 24, y: 110, w: 168, h: 198, tone: 'blue', title: '1층: 기본 마스터', sub: '좌·상단 배치 (2분)', badge: 'BASE', badgeTone: 'blue', lines: ['• 고객, 상품, 사원', '• 부서, 지점, 코드', '• 단일 PK 확정'] },
                { id: 'l2', x: 222, y: 110, w: 170, h: 198, tone: 'violet', pulse: true, title: '2층: 중심 거래', sub: '중앙 배치 (3분)', badge: 'MAIN', badgeTone: 'violet', lines: ['• 주문, 계약, 예약', '• 기본과 비식별(점선)', '• 자체 업무키/인조키'] },
                { id: 'l3', x: 422, y: 110, w: 170, h: 198, tone: 'amber', title: '3층: 교차 · 상세', sub: '우측 배치 (3분)', badge: 'DETAIL', badgeTone: 'amber', lines: ['• M:N 전부 해소', '• 주문상세, 결제내역', '• 다중발생 시 순번 PK'] },
                { id: 'l4', x: 622, y: 110, w: 168, h: 198, tone: 'green', pulse: true, title: '4층: 이력 · 특수', sub: '하단 보강 (2분)', badge: 'SPECIAL', badgeTone: 'green', lines: ['• 선분이력 · 진행이력', '• 배타(Arc) · 슈퍼서브', '• 3NF·고립 최종 검증'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 209 L 222 209', style: 'normal' },
                { id: 'w2', d: 'M 392 209 L 422 209', style: 'ok' },
                { id: 'w3', d: 'M 592 209 L 622 209', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-8-2-ecommerce-erd',
        unit: '8-2',
        title: '실전 시나리오 1: 이커머스 주문 · 결제 · 배송 · 취소/이력 ERD 완성',
        subtitle: '실무와 DAP 실기에서 가장 출제 빈도가 높은 "분할 배송 · 복합 결제 · 부분 취소 · 단가 이력" 시나리오 완전 정복',
        tags: [
          { text: '실전 시나리오 1', tone: 'blue' },
          { text: '주문·결제·배송', tone: 'mint' }
        ],
        goals: [
          '이커머스 4대 고난도 요건(① 다중 배송지/분할 배송 ② 복합 결제(카드+포인트) ③ 부분 취소 ④ 주문 시점 단가 보존)을 ERD로 정확히 구현',
          '[주문]과 [배송]의 관계가 1:1이 아니라 "주문상세 단위 분할 배송"일 때 어떻게 해소하는지 비교',
          '상품 단가가 나중에 변해도 과거 주문 금액이 바뀌지 않도록 [주문상세]에 거래 시점 단가를 보존하는 이유 이해'
        ],
        legend: [
          { kind: 'ok', label: '정상 3NF 핵심 모델' },
          { kind: 'warn', label: '실기 최빈출 함정 구간' },
          { kind: 'meta', label: '이력 · 분할 해소' }
        ],
        steps: [
          {
            short: '주문 · 주문상세 · 상품단가이력',
            badge: '시나리오 전반부',
            badgeTone: 'blue',
            title: '상품 단가가 내일 올라가도 어제 주문 금액은 변하면 안 됩니다: [상품단가이력] + [주문상세.주문단가]가 정답입니다',
            body: '<p>이커머스 시나리오의 핵심 요구사항을 분해해 봅시다. ① 한 고객은 여러 번 주문하고(<code>1:N 비식별</code>), 여러 배송지를 미리 등록해 둘 수 있다(<code>[고객] 1 ──&lt; N [고객배송지]</code>). ② 한 주문에는 여러 상품을 담을 수 있다(<code>[주문] 1 ──&lt; N [주문상세] &gt;── 1 [상품]</code>). 이때 <b>같은 주문을 옵션별로 담거나 확장성을 위해 <code>[주문상세]</code> PK는 <code>(주문번호, 주문상세순번)</code></b>으로 잡는 것이 실무·실기 모두에서 안전합니다.</p><p>③ <b>단가 보존 함정</b>: "상품 단가는 수시로 변경되며 과거 변경 이력을 선분이력으로 관리한다" → <code>[상품단가이력(상품CD, 유효시작일, 유효종료일, 판매단가)]</code> 분리! 그리고 <code>[주문상세]</code>에도 <b>주문 당시 확정된 <code>주문단가</code>와 <code>주문수량</code></b>을 반드시 저장해야(스냅샷 성격, 비정규화 아님!) 추후 할인/쿠폰 적용 금액이 영구 보존됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 단골 질문: [주문상세]에 "주문단가"를 넣으면 2NF/3NF 위반인가? → 아니다!',
              text: '현재 [상품.판매단가]는 미래에 바뀔 수 있는 "현재 가격"이고, [주문상세.주문단가]는 "그 거래 시점에 합의된 역사적 체결 가격"으로 의미와 함수적 종속성(주문번호+상세순번 → 주문단가)이 완전히 다릅니다! 따라서 정규화 위반이 아니라 필수 업무 속성입니다.'
            },
            glossary: [
              {
                term: '거래 시점 스냅샷 속성 (Point-in-Time Snapshot)',
                easy: '마스터의 현재 값이 나중에 바뀌더라도 과거 거래 당시의 합의 조건(주문단가, 배송지주소, 적용세율)을 그대로 보존하기 위해 행위 엔터티에 기록하는 속성입니다.',
                analogy: '오늘 마트에서 사과를 1,000원에 샀는데 내일 사과값이 1,500원으로 올라도 내 어제 영수증에는 1,000원이 영구히 찍혀 있어야 하는 원리입니다.',
                examTip: '마스터의 "단가/주소"와 거래 시점의 "주문단가/배송주소"는 결정자가 다르므로 3NF 위반이 아닙니다.'
              },
              {
                term: '주문상세순번 (Line Item Sequence)',
                easy: '주문상세 PK를 (주문번호, 상품코드) 대신 (주문번호, 주문상세순번)으로 잡고 상품코드를 FK로 두어 동일 상품의 다중 옵션/재추가까지 수용하는 설계입니다.',
                analogy: '영수증에 같은 상품이라도 선물포장 1개(1번 줄)와 일반포장 2개(2번 줄)를 별도 줄번호로 깔끔히 적는 방식입니다.',
                examTip: '복합키가 가벼워지고 동일 상품 중복 주문 시 PK 충돌이 없어 실기 채점관이 가장 선호하는 주문상세 PK 패턴입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '주문 골격: [고객] ··< [주문] ──< [주문상세(주문번호, 순번, 주문단가, 수량)] >·· [상품]' },
              { type: 'add', text: '가격 이력: [상품] ──< [상품단가이력(상품CD, 유효시작일, 유효종료일, 판매단가)]' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA DAP 실기 기출 유형 — 유통/이커머스 주문·상품·이력 모델링 패턴',
            hud: [
              { label: '주문상세 PK', value: '(주문번호, 주문상세순번)', level: 'good' },
              { label: '체결가 보존', value: '주문상세.주문단가 (3NF 준수)', level: 'good' },
              { label: '단가 이력', value: '선분이력 (시작~종료일)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cust', x: 24, y: 38, w: 186, h: 158, tone: 'blue', title: '고객', sub: '기본 엔터티', badge: 'BASE', badgeTone: 'blue', lines: ['• # 고객번호 (PK)', '• * 고객명, 연락처', '• * 등급코드'] },
                { id: 'addr', x: 24, y: 226, w: 186, h: 158, tone: 'sand', title: '고객배송지', sub: '1:N 식별 (다중 등록)', badge: '1:N', badgeTone: 'amber', lines: ['• # 고객번호 (PK,FK)', '• # 배송지순번 (PK)', '• * 주소, 기본여부'] },
                { id: 'ord', x: 248, y: 38, w: 214, h: 158, tone: 'violet', pulse: true, title: '주문', sub: '중심 엔터티', badge: 'MAIN', badgeTone: 'violet', lines: ['• # 주문번호 (PK)', '• * 고객번호 (FK·비식별)', '• * 주문일시, 주문상태CD'] },
                { id: 'ordd', x: 248, y: 226, w: 214, h: 158, tone: 'green', pulse: true, title: '주문상세 (교차)', sub: '주문 1:N 식별 + 상품 비식별', badge: 'DETAIL', badgeTone: 'green', lines: ['• # 주문번호 (PK,FK)', '• # 주문상세순번 (PK)', '• * 상품코드 (FK)', '• * 주문수량, 주문단가(보존!)'] },
                { id: 'prd', x: 500, y: 38, w: 288, h: 158, tone: 'blue', title: '상품', sub: '기본 엔터티', badge: 'PRODUCT', badgeTone: 'blue', lines: ['• # 상품코드 (PK)', '• * 상품명, 카테고리CD', '• * 판매상태코드'] },
                { id: 'prch', x: 500, y: 226, w: 288, h: 158, tone: 'amber', title: '상품단가이력 (선분이력)', sub: '상품 1:N 식별 · 시점 조회', badge: 'LINE HIST', badgeTone: 'amber', lines: ['• # 상품코드 (PK,FK)', '• # 유효시작일자 (PK)', '• * 유효종료일자 (99991231)', '• * 판매단가'] }
              ],
              wires: [
                { id: 'w1', d: 'M 117 196 L 117 226', style: 'ok', label: '1:N 식별', labelX: 146, labelY: 214 },
                { id: 'w2', d: 'M 210 117 L 248 117', style: 'normal', label: '비식별', labelX: 229, labelY: 103 },
                { id: 'w3', d: 'M 355 196 L 355 226', style: 'ok', label: '1:N 식별', labelX: 386, labelY: 214 },
                { id: 'w4', d: 'M 500 156 L 462 276', style: 'normal', label: '상품FK', labelX: 492, labelY: 210 },
                { id: 'w5', d: 'M 644 196 L 644 226', style: 'warn', label: '선분이력', labelX: 676, labelY: 214 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w5', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '복합 결제 · 분할 배송 · 부분 취소',
            badge: '시나리오 후반부',
            badgeTone: 'green',
            title: '복합 결제(1:N), 분할·합포장 배송(M:N 해소), 부분 취소(상세별 이력)가 실기 25점의 갈림길입니다',
            body: '<p>이제 합격자와 불합격자를 가르는 후반부 3대 함정을 해결합니다.<br/>① <b>복합 결제</b>: "한 주문에 신용카드 3만 원 + 포인트 5천 원 + 쿠폰 5천 원으로 나누어 결제한다" → <code>[주문]</code>에 결제컬럼을 넣으면 1NF 위반! 반드시 <b><code>[주문] 1 ──&lt; N [결제(결제번호, 주문번호, 결제수단CD, 결제금액, 승인일시)]</code></b>로 분리합니다.</p><p>② <b>분할 배송 &amp; 합포장 배송</b>: "한 주문의 상품 A·B를 따로 배송할 수도 있고(분할), 두 주문의 상품을 한 상자에 묶어 보낼 수도 있다(합포장)" → <code>[주문상세]</code>와 <code>[배송(송장번호)]</code>가 <b>M:N 관계</b>! 따라서 <b><code>[배송상세(배송번호, 주문번호, 주문상세순번, 배송수량)]</code></b> 교차 엔터티로 완벽 해소합니다.<br/>③ <b>부분 취소/반품</b>: 주문 전체가 아니라 <code>[주문상세]</code> 단위로 수량 일부만 취소·반품할 수 있으므로 <b><code>[주문상세] 1 ──&lt; N [취소반품내역]</code></b>에 연결해야 부분 취소가 완벽히 표현됩니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실기 고득점 포인트: [주문]에 붙일 것인가, [주문상세]에 붙일 것인가?',
              text: '"주문 전체 단위" 사건(복합 결제)은 [주문]에 붙이고, "상품별 부분 처리" 사건(분할 배송, 부분 취소/환불, 상품 리뷰)은 반드시 [주문상세]에 붙여야 합니다! 이 레벨(Granularity) 구분이 실기 채점의 핵심 변별력입니다.'
            },
            glossary: [
              {
                term: '단위성 / 세분도 (Granularity)',
                easy: '어떤 사건이나 관계가 부모(주문 전체) 수준에서 일어나는지, 자식(주문상세 품목별) 수준에서 일어나는지 결정하는 데이터 상세 수준입니다.',
                analogy: '영수증 전체에 적용되는 "카드 결제"는 주문 레벨이고, 영수증의 2번 품목만 환불하는 "부분 반품"은 주문상세 레벨입니다.',
                examTip: '실기 지문에서 "품목별·부분·분할"이라는 단어가 나오면 100% [주문]이 아닌 [주문상세]와 관계를 맺으라는 신호입니다!'
              },
              {
                term: '분할 배송 · 합포장 해소 ([배송상세])',
                easy: '하나의 주문상세가 여러 번 나뉘어 배송되거나 여러 주문이 하나의 송장으로 합포장되는 M:N 관계를 [배송상세(배송수량)] 교차 엔터티로 푸는 패턴입니다.',
                analogy: '물류창고에서 사과 10박스 주문 중 오늘 6박스(1번 송장), 내일 4박스(2번 송장)로 나누어 출고하는 실무 전표 구조입니다.',
                examTip: '배송 엔터티에 주문번호 FK 하나만 두면 합포장도 분할배송도 불가능해져 큰 감점을 받습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '복합 결제: [주문] 1 ──< N [결제] (카드·포인트·계좌이체 다중 결제 및 취소 지원)' },
              { type: 'add', text: '분할·합포장 배송: [주문상세] ──< [배송상세(배송수량)] >── [배송(송장)] & 부분취소 [주문상세] ──< [취소반품]' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA DAP 실기 기출 — 복합 결제 · 분할/합포장 배송 · 부분 취소 모델링 해법',
            hud: [
              { label: '복합 결제', value: '[주문] 1:N [결제]', level: 'good' },
              { label: '분할·합포장', value: '[주문상세] M:N [배송] 해소', level: 'good' },
              { label: '부분 취소', value: '[주문상세] 1:N [취소반품]', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ord', x: 24, y: 38, w: 204, h: 158, tone: 'violet', title: '주문 (주문 레벨)', sub: 'PK: 주문번호', badge: 'ORDER', badgeTone: 'violet', lines: ['• # 주문번호 (PK)', '• * 고객번호 (FK)', '• * 주문일시'] },
                { id: 'pay', x: 24, y: 226, w: 204, h: 158, tone: 'blue', pulse: true, title: '결제 (복합 결제 1:N)', sub: '카드+포인트 동시 결제', badge: '1:N PAY', badgeTone: 'blue', lines: ['• # 결제번호 (PK)', '• * 주문번호 (FK)', '• * 결제수단CD, 결제금액', '• * 결제상태CD(승인/취소)'] },
                { id: 'ordd', x: 268, y: 112, w: 214, h: 196, tone: 'green', pulse: true, title: '주문상세 (품목 레벨)', sub: '분할·부분 처리의 중심!', badge: 'GRANULAR', badgeTone: 'green', lines: ['• # 주문번호 (PK,FK)', '• # 주문상세순번 (PK)', '• * 상품코드 (FK)', '• * 주문수량, 주문단가'] },
                { id: 'shpd', x: 522, y: 38, w: 266, h: 158, tone: 'amber', pulse: true, title: '배송상세 + 배송 (M:N 해소)', sub: '분할 배송 & 합포장 완벽 지원', badge: 'SPLIT SHIP', badgeTone: 'amber', lines: ['• [배송상세]: 배송번호+주문+순번', '• * 배송수량 (부분 출고량!)', '• [배송]: 배송번호(PK), 송장번호,', '  택배사CD, 배송지주소(스냅샷)'] },
                { id: 'cncl', x: 522, y: 226, w: 266, h: 158, tone: 'red', title: '취소반품내역 (부분 취소 1:N)', sub: '주문상세 단위 부분 취소/환불', badge: 'PARTIAL', badgeTone: 'red', lines: ['• # 취소반품번호 (PK)', '• * 주문번호, 주문상세순번 (FK)', '• * 구분CD(취소/반품/교환)', '• * 취소수량, 사유CD, 환불금액'] }
              ],
              wires: [
                { id: 'w1', d: 'M 126 196 L 126 226', style: 'ok', label: '1:N 복합결제', labelX: 162, labelY: 214 },
                { id: 'w2', d: 'M 228 117 L 268 175', style: 'ok', label: '1:N 식별', labelX: 250, labelY: 132 },
                { id: 'w3', d: 'M 482 175 L 522 117', style: 'warn', label: '분할배송', labelX: 500, labelY: 132 },
                { id: 'w4', d: 'M 482 245 L 522 305', style: 'bad', label: '부분취소', labelX: 500, labelY: 290 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'bad', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-8-3-complex-erd',
        unit: '8-3',
        title: '실전 시나리오 2: 금융 · 공공 · 제조 복합 시나리오 ERD 완성',
        subtitle: '슈퍼/서브타입 + 배타적(Arc) 관계 + 선분이력 + 계층/BOM이 한 지문에 총출동하는 최상위 실기 문제 격파',
        tags: [
          { text: '실전 시나리오 2', tone: 'violet' },
          { text: '복합 심화 ERD', tone: 'mint' }
        ],
        goals: [
          '금융/보험 시나리오의 핵심 패턴(당사자 슈퍼/서브, 계약-담보 M:N, 담보별 이율 선분이력, 수익자/피보험자 역할 구분) 완벽 설계',
          '공공/제조 시나리오의 핵심 패턴(배타적 Arc 접수 주체, 다단계 조직/분류 재귀, 설비·부품 BOM 및 점검이력) 통합 구현',
          '복합 패턴들이 한 ERD 안에서 충돌하지 않도록 식별자 전략과 역할명을 정교하게 조율하는 시니어 감각 체득'
        ],
        legend: [
          { kind: 'meta', label: '슈퍼/서브 · Arc 구조' },
          { kind: 'ok', label: '선분이력 · BOM 해소' },
          { kind: 'data', label: '역할명 기반 다중 관계' }
        ],
        steps: [
          {
            short: '금융·보험 복합 시나리오 해법',
            badge: '금융 실전',
            badgeTone: 'violet',
            title: '하나의 보험 계약에 "계약자·피보험자·수익자"가 모두 [고객]이라면 역할명과 [계약당사자]로 풉니다',
            body: '<p>금융·보험 도메인은 DAP 실기의 최고 단골입니다. 핵심 지문을 봅시다: ① 고객은 <b>개인고객</b>과 <b>법인고객</b>으로 나뉘며 각각 고유 속성이 다르다 → <b>슈퍼타입 <code>[고객]</code> + 서브타입 <code>[개인고객]</code>/<code>[법인고객]</code></b>(배타적·완전). ② 하나의 보험 계약에는 <b>계약자 1명, 피보험자 1명, 그리고 여러 명의 수익자(지분율 합 100%)</b>가 참여하며 모두 <code>[고객]</code>이다 → 계약자는 <code>[계약]</code>에 역할명 FK(<code>계약자고객ID</code>)로, 다수인 수익자·역할 확장을 위해서는 <b><code>[계약관련자(계약번호, 고객번호, 역할구분CD, 수익지분율)]</code></b> 교차 엔터티로 유연하게 풉니다!</p><p>③ 하나의 계약에는 여러 담보(특약)를 가입할 수 있고(<code>[계약] ──&lt; [계약담보] &gt;── [담보상품]</code>), ④ 각 담보의 기준 요율과 고객의 신용등급은 <b>특정 시점 기준 조회가 필수</b>이므로 <code>[담보요율이력]</code>과 <code>[고객등급이력]</code>을 <b>선분이력</b>으로 완성합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실기 팁: 역할이 고정 1명 vs 여러 명/확장 가능에 따라 설계가 갈린다!',
              text: '계약자가 반드시 1명뿐이라면 [계약]에 FK(계약자ID)를 둘 수 있지만, 수익자가 여러 명이거나 지분에 따라 나뉘고 추후 연대보증인 등 역할이 추가될 수 있다면 반드시 [계약당사자(계약번호, 고객ID, 역할구분CD, 지분율)] 교차 엔터티로 일반화하세요!'
            },
            glossary: [
              {
                term: '당사자 역할 패턴 (Party Role Pattern)',
                easy: '같은 [고객] 엔터티가 계약에서 계약자·피보험자·수익자·보증인 등 다양한 역할을 수행할 때, [계약당사자(역할구분코드)] 교차 엔터티로 통합 관리하는 패턴입니다.',
                analogy: '한 배우가 연극 1막에서는 "왕"으로, 2막에서는 "신하"로 등장할 때 배우 명단과 배역표를 분리해 관리하는 구조입니다.',
                examTip: '금융(계약-당사자), 부동산(거래-매도/매수/중개), 물류(운송-송하인/수하인) 시나리오의 만능 해법입니다.'
              },
              {
                term: '복합 상품-담보 모델 (Product-Coverage)',
                easy: '보험/금융 상품과 이를 구성하는 세부 특약(담보)의 기준 정의 영역과, 실제 고객이 가입한 [계약]-[계약담보] 실행 영역을 대칭으로 설계하는 패턴입니다.',
                analogy: '식당 메뉴판(상품·옵션 정의)과 손님이 실제로 주문한 영수증(계약·계약담보 실행)을 깔끔히 분리하는 구조입니다.',
                examTip: '기준(설계) 영역과 실행(거래) 영역이 거울처럼 대칭을 이루면 금융 ERD 완성도가 급상승합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '고객 슈퍼/서브타입(개인·법인) + [계약당사자(역할구분CD, 지분율)] 당사자 역할 패턴' },
              { type: 'add', text: '기준 영역([상품]-[담보]-[요율이력])과 실행 영역([계약]-[계약담보]) 대칭 완성' }
            ],
            paper: '<b>핵심 참고:</b> Len Silverston (2001), The Data Model Resource Book — Financial & Insurance Party-Agreement Pattern',
            hud: [
              { label: '고객 구조', value: '슈퍼/서브 (개인·법인)', level: 'good' },
              { label: '다중 역할', value: '[계약당사자(역할CD, 지분)]', level: 'good' },
              { label: '요율·등급', value: '선분이력 (유효시작~종료)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c_sup', x: 24, y: 36, w: 224, h: 162, tone: 'violet', pulse: true, title: '고객 (슈퍼/서브)', sub: '개인고객 / 법인고객 분화', badge: 'PARTY', badgeTone: 'violet', lines: ['• # 고객번호 (PK)', '• * 고객구분CD (개인/법인)', '• [서브1] 개인(주민번호)', '• [서브2] 법인(사업자번호)'] },
                { id: 'role', x: 24, y: 226, w: 224, h: 160, tone: 'green', pulse: true, title: '계약당사자 (역할 교차)', sub: '계약자·피보험자·수익자 통합', badge: 'ROLE', badgeTone: 'green', lines: ['• # 계약번호 (PK,FK)', '• # 고객번호 (PK,FK)', '• # 역할구분CD (PK)', '• o 수익지분율(%)'] },
                { id: 'agr', x: 288, y: 36, w: 224, h: 162, tone: 'blue', title: '보험계약 (실행 중심)', sub: '가입 시점 확정 계약', badge: 'CONTRACT', badgeTone: 'blue', lines: ['• # 계약번호 (PK)', '• * 상품코드 (FK)', '• * 계약일자, 만기일자', '• * 계약상태코드'] },
                { id: 'agrd', x: 288, y: 226, w: 224, h: 160, tone: 'blue', title: '계약담보 (가입 특약)', sub: '계약 1:N 식별 + 담보 비식별', badge: 'COVERAGE', badgeTone: 'blue', lines: ['• # 계약번호 (PK,FK)', '• # 담보코드 (PK,FK)', '• * 가입금액, 적용보험료', '• * 보장시작/종료일자'] },
                { id: 'prd', x: 552, y: 36, w: 236, h: 162, tone: 'sand', title: '상품 & 담보 (기준 영역)', sub: '보험상품 1:N 담보 구성', badge: 'CATALOG', badgeTone: 'amber', lines: ['• [보험상품]: 상품CD(PK)', '• [담보]: 담보CD(PK), 담보명', '• 기준 영역과 실행 영역 대칭!'] },
                { id: 'rate', x: 552, y: 226, w: 236, h: 160, tone: 'amber', pulse: true, title: '담보요율이력 (선분이력)', sub: '특정일 적용 요율 고속 조회', badge: 'LINE HIST', badgeTone: 'amber', lines: ['• # 담보코드 (PK,FK)', '• # 유효시작일자 (PK)', '• * 유효종료일자(99991231)', '• * 기준요율'] }
              ],
              wires: [
                { id: 'w1', d: 'M 136 198 L 136 226', style: 'ok', label: '1:N 식별', labelX: 166, labelY: 215 },
                { id: 'w2', d: 'M 288 158 L 248 270', style: 'ok', label: '역할연결', labelX: 268, labelY: 204 },
                { id: 'w3', d: 'M 400 198 L 400 226', style: 'ok', label: '1:N 식별', labelX: 430, labelY: 215 },
                { id: 'w4', d: 'M 552 117 L 512 117', style: 'normal', label: '상품FK', labelX: 532, labelY: 103 },
                { id: 'w5', d: 'M 552 162 L 512 270', style: 'normal', label: '담보FK', labelX: 538, labelY: 215 },
                { id: 'w6', d: 'M 670 198 L 670 226', style: 'warn', label: '선분이력', labelX: 702, labelY: 215 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w5', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w6', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '제조·공공 복합 시나리오 해법',
            badge: '제조·공공 실전',
            badgeTone: 'green',
            title: '설비 BOM(M:N 재귀) + 정비요청 주체 Arc(내부부서 XOR 외부협력사) + 조직 이력을 한 판에 녹여냅니다',
            body: '<p>제조·공공 복합 시나리오의 단골 조합을 완성해 봅시다. ① 공장의 모든 <b>설비 및 부품</b>은 하나의 <code>[품목/설비]</code>로 통합하고, 다단계 조립 구조와 소요수량은 <b><code>[설비BOM(상위설비CD, 하위설비CD, 소요수량)]</code></b>으로 M:N 재귀를 해소합니다. ② 공장 내 <b>조직 계층</b>은 <code>[조직]</code>의 1:N 재귀관계(<code>상위조직CD</code> Optional)로 표현합니다.</p><p>③ <b>배타적 관계(Arc) 함정</b>: "설비 정비 작업은 <b>내부 정비부서</b> 또는 <b>외부 협력업체</b> 중 반드시 한쪽이 담당한다" → <code>[정비작업]</code> 엔터티로 내려오는 <code>[조직]</code>과 <code>[협력업체]</code> 두 비식별자 Optional 관계선을 <b>Arc(호)</b>로 깔끔히 묶습니다! ④ 마지막으로 "정비 접수 → 작업중 → 검수완료 단계별 처리 시각과 담당자를 추적한다" → <code>[정비작업] 1 ──&lt; N [정비진행이력(정비번호, 이력순번, 상태CD, 처리일시)]</code>로 마무리합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '최종 정리: 이 4가지 패턴만 손에 익으면 어떤 DAP 실기 지문이 나와도 당황하지 않는다!',
              text: '① M:N 해소 + 재발생 순번(주문상세/배송상세) ② 슈퍼/서브타입 & 당사자 역할 패턴 ③ 배타적 관계(Arc · 개별 Optional) ④ 선분이력/진행이력 + 계층/BOM 재귀관계. 실기 기출 95%가 이 4대 블록의 조합입니다!'
            },
            glossary: [
              {
                term: '진행이력 (Status Progression History)',
                easy: '업무가 접수 → 진행 → 검수 → 완료로 상태가 전이될 때마다 단계·일시·담당자를 행으로 누적 기록하는 이력 엔터티입니다.',
                analogy: '택배 앱에서 "상품인수 → 옥천허브 → 배송출발 → 배달완료" 타임라인이 시간순으로 한 줄씩 쌓이는 기록입니다.',
                examTip: '접수일시·완료일시를 부모 컬럼에 고정해 두면 반려 후 재접수 같은 반복 단계를 기록할 수 없으므로, 이력 엔터티로 분리하는 것이 정석입니다.'
              },
              {
                term: '설비 BOM + 정비 연계 패턴',
                easy: '설비와 하위 부품을 단일 [설비/품목] + [설비BOM]으로 모델링하고, 고장 정비와 교체 부품 내역을 [정비작업]과 [교체부품내역]으로 연결하는 제조 표준 모델입니다.',
                analogy: '자동차 전체(상위)뿐 아니라 브레이크 패드(하위 부품) 단위까지 하나의 부품표와 정비 이력으로 연결해 수명을 추적하는 구조입니다.',
                examTip: '정비 대상도 설비/부품이고, 교체에 소모된 자재도 설비/부품이므로 [품목]에서 두 개의 역할명 관계가 나갑니다.'
              }
            ],
            changes: [
              { type: 'add', text: '[설비품목] + [설비BOM(상위/하위 역할명)]으로 다단계 설비·부품 구조 완벽 해소' },
              { type: 'add', text: '[정비작업]에 [조직] XOR [협력업체] 배타적(Arc) 관계 + [정비진행이력] 1:N 연결' }
            ],
            paper: '<b>핵심 참고:</b> David C. Hay (1996), Data Model Patterns — Manufacturing BOM & Maintenance Work Order',
            hud: [
              { label: '다단계 설비', value: 'BOM (상위/하위 M:N 재귀)', level: 'good' },
              { label: '담당 주체', value: '조직 XOR 협력사 (Arc)', level: 'good' },
              { label: '단계 추적', value: '[정비진행이력] 1:N 분리', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'eq', x: 24, y: 38, w: 214, h: 158, tone: 'blue', title: '설비품목 (ITEM)', sub: '설비·어셈블리·부품 통합', badge: 'ASSET', badgeTone: 'blue', lines: ['• # 품목코드 (PK)', '• * 품목명, 품목구분CD', '• * 설치위치'] },
                { id: 'bom', x: 24, y: 226, w: 214, h: 158, tone: 'green', title: '설비BOM (M:N 재귀)', sub: '상위/하위 이중 1:N 식별', badge: 'BOM', badgeTone: 'green', lines: ['• # 상위품목CD (PK,FK1)', '• # 하위품목CD (PK,FK2)', '• * 소요수량'] },
                { id: 'wo', x: 282, y: 110, w: 230, h: 202, tone: 'violet', pulse: true, title: '정비작업 (중심 + Arc)', sub: '내부조직 XOR 외부협력사', badge: 'ARC CORE', badgeTone: 'violet', lines: ['• # 정비번호 (PK)', '• * 대상품목CD (FK)', '• o 담당조직CD (FK · Arc)', '• o 협력업체CD (FK · Arc)', '• * 정비요청일, 현재상태CD'] },
                { id: 'org', x: 556, y: 34, w: 232, h: 108, tone: 'amber', title: '조직 (1:N 재귀) [Arc A]', sub: '상위조직CD (Optional)', badge: 'OPT A', badgeTone: 'amber', lines: ['• # 조직코드 (PK)', '• o 상위조직CD (재귀 FK)'] },
                { id: 'vnd', x: 556, y: 160, w: 232, h: 108, tone: 'amber', title: '외부협력업체 [Arc B]', sub: '조직과 배타적(XOR) 관계', badge: 'OPT B', badgeTone: 'amber', lines: ['• # 업체코드 (PK)', '• * 업체명, 사업자번호'] },
                { id: 'hist', x: 556, y: 286, w: 232, h: 108, tone: 'green', pulse: true, title: '정비진행이력 (1:N 식별)', sub: '접수→작업→검수 단계 추적', badge: 'HISTORY', badgeTone: 'green', lines: ['• # 정비번호 (PK,FK), # 순번', '• * 진행상태CD, 처리일시'] }
              ],
              wires: [
                { id: 'w1', d: 'M 100 196 L 100 226', style: 'ok', label: '상위', labelX: 80, labelY: 214 },
                { id: 'w2', d: 'M 164 196 L 164 226', style: 'ok', label: '하위', labelX: 186, labelY: 214 },
                { id: 'w3', d: 'M 238 117 L 282 175', style: 'normal', label: '정비대상', labelX: 258, labelY: 132 },
                { id: 'w4', d: 'M 556 88 L 512 170', style: 'warn', label: 'Arc(O)', labelX: 534, labelY: 114 },
                { id: 'w5', d: 'M 556 214 L 512 214', style: 'warn', label: 'Arc(O)', labelX: 534, labelY: 202 },
                { id: 'w6', d: 'M 512 260 L 556 340', style: 'ok', label: '1:N 이력', labelX: 536, labelY: 315 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 1, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 1, speed: 0.42 },
                { wire: 'w3', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w5', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w6', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-8-4-scoring-checklist',
        unit: '8-4',
        title: '채점 기준표 기반 감점 0점 검증 체크리스트 & 최종 합격 전략',
        subtitle: '다 그려놓고 억울하게 5~8점씩 깎이는 치명적 실수 10가지를 제출 전 30분 안에 전수 소탕하는 최종 검산표',
        tags: [
          { text: '감점 0점 검산', tone: 'mint' },
          { text: '합격 체크리스트', tone: 'violet' }
        ],
        goals: [
          'DAP 실기 채점의 5대 평가 영역(엔터티 도출·식별자 설계·관계 정확성·정규화 준수·표기법/표준 가독성) 배점 구조 이해',
          '수험생이 가장 많이 감점당하는 TOP 8 치명적 실수(M:N 잔존, IE/Barker 혼용, Arc 필수 표기, 2NF/3NF 위반, 역할명 누락 등) 원천 차단',
          '시험 전 마지막 30분 최종 검산 루틴과 합격 직전 최종 마인드셋 확립'
        ],
        legend: [
          { kind: 'bad', label: '치명적 감점 실수' },
          { kind: 'ok', label: '감점 0점 교정 완료' },
          { kind: 'meta', label: '5대 채점 기준 충족' }
        ],
        steps: [
          {
            short: '채점 기준 5대 영역과 TOP 감점 실수',
            badge: '감점 방어',
            badgeTone: 'red',
            title: '실기 점수는 "화려한 그림"이 아니라 "5대 채점 항목의 감점 요인을 얼마나 0에 가깝게 줄였느냐"로 결정됩니다',
            body: '<p>DAP 실기 채점은 감점·부분점수 누적 방식으로 진행됩니다. 채점 기준표의 5대 핵심 축은 <b>① 엔터티 도출 완전성</b>(지문 핵심·교차·이력 엔터티 누락 여부) <b>② 주식별자 적정성</b>(유일·최소·불변성, 재발생 시 순번/일시 포함 여부) <b>③ 관계 정확성</b>(기수성 1:N, 선택성 O/|, 식별 실선 vs 비식별 점선, Arc·재귀) <b>④ 정규화 1·2·3NF 준수</b>(반복 컬럼·부분/이행 종속·미해소 M:N 여부) <b>⑤ 표기법 일관성 및 가독성</b>입니다.</p><p>수험생들이 억울하게 대량 감점당하는 <b>TOP 6 실수</b>를 제출 전 반드시 확인하세요: 1) M:N 미해소 잔존 2) IE 표기법과 Barker 표기법 혼용(예: IE에 # 쓰거나 Barker에 O 쓰기) 3) 배타적(Arc) 관계선을 필수(|)로 잘못 표기 4) 재귀관계(상위부서)를 식별자 실선·필수로 잘못 표기 5) 이중 관계선에 역할명 누락 6) 일반 속성에 <code>상품1, 상품2, 상품3</code> 같은 반복 그룹(1NF 위반) 또는 코드명 중복(3NF 위반) 방치!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '최악의 감점 실수: 지문에서 "IE 표기법으로 작성하시오" 했는데 Barker 기호를 섞어 쓰는 것!',
              text: '실기 문제지 맨 첫 줄의 [작성 유의사항]에 지정된 표기법(대부분 IE 표기법)과 FK 표기 방식(FK 명시 여부, PK 상단 구분선)을 반드시 100% 일관되게 지키세요. 표기법 혼용은 채점관이 전체 모델을 불신하게 만드는 1순위 감점 요인입니다.'
            },
            glossary: [
              {
                term: '표기법 일관성 (Notation Consistency)',
                easy: '답안지 전체에서 지문이 지정한 단일 표기법(IE 또는 Barker)의 기호 규칙(사각형 모양, 실선/점선, 선택성, PK/FK 표기)을 끝까지 통일해 사용하는 원칙입니다.',
                analogy: '국어 시험 답안에 맞춤법과 문장부호를 일관되게 지켜야 채점자가 의도를 정확히 읽을 수 있는 것과 같습니다.',
                examTip: 'IE 표기법 기본 규칙: 각진 사각형 + 상단 PK/하단 일반속성 + 실선(식별)/점선(비식별) + |(필수)/O(선택) + FK 표기!'
              },
              {
                term: '3NF 코드명 중복 함정 (이행 종속)',
                easy: '엔터티 안에 [부서코드]와 [부서명], 혹은 [고객번호]와 [고객명]을 함께 적어두어 이행 함수 종속(3NF 위반)을 범하는 실수입니다.',
                analogy: '주문서에 고객번호(FK)가 이미 있는데 고객이름·고객등급까지 또 적어두어 고객정보 변경 시 불일치를 일으키는 설계 오류입니다.',
                examTip: '실기 논리 ERD에는 반정규화를 절대 하지 마세요! 별도 지시가 없는 한 철저히 3NF(및 BCNF) 정규화 상태로 작성해야 만점입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '5대 채점 기준: 엔터티 완전성 · 식별자 적정성 · 관계 정확성 · 3NF 정규화 · 표기 일관성' },
              { type: 'del', text: 'TOP 6 치명적 감점 요인(M:N 잔존 · 표기 혼용 · Arc/재귀 오류 · 3NF 위반) 전수 제거' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA DAP 실기 검정 평가 기준 및 수험생 최다 감점 유형 분석',
            hud: [
              { label: '논리 ERD 원칙', value: '철저한 3NF (임의 반정규화 금지)', level: 'warn' },
              { label: '표기법 통일', value: '지정 표기법(IE) 100% 준수', level: 'good' },
              { label: '최다 감점', value: 'Arc/재귀 선택성 · M:N 누락', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'err1', x: 24, y: 36, w: 360, h: 108, tone: 'red', title: '감점 1: M:N 미해소 & 1NF/3NF 위반', sub: '예: 연락처1/연락처2, 주문에 고객명 중복', badge: '-5 PTS', badgeTone: 'red', lines: ['• 교정: 교차 엔터티 분리 + 부모 FK만 유지(3NF)'] },
                { id: 'err2', x: 424, y: 36, w: 364, h: 108, tone: 'red', title: '감점 2: IE / Barker 표기법 혼용', sub: '예: IE 점선 쓰면서 O 대신 반쪽 점선 혼용', badge: '-4 PTS', badgeTone: 'red', lines: ['• 교정: 지정 표기법 1종으로 전 엔터티 통일'] },
                { id: 'err3', x: 24, y: 162, w: 360, h: 108, tone: 'amber', title: '감점 3: Arc / 재귀관계 필수·식별 오류', sub: '예: 상위부서코드를 실선(식별)·필수로 표기', badge: '-4 PTS', badgeTone: 'amber', lines: ['• 교정: Arc 각 선 Optional · 재귀는 비식별 Optional'] },
                { id: 'err4', x: 424, y: 162, w: 364, h: 108, tone: 'amber', title: '감점 4: 다중 발생 PK 충돌 & 역할명 누락', sub: '예: 재수강/BOM에서 순번·역할명 빠뜨림', badge: '-3 PTS', badgeTone: 'amber', lines: ['• 교정: 순번/일자 PK 추가 + 상위/하위 역할명 명기'] },
                { id: 'win', x: 24, y: 288, w: 764, h: 102, tone: 'green', pulse: true, title: '감점 0점 방어 성공 = 실기 25점+ 확보 → DAP 최종 합격!', sub: '완벽한 30점을 노리다 미완성으로 내는 것보다, 감점 없는 25점 완성 답안이 100% 합격합니다', badge: '25+ / 30', badgeTone: 'green', lines: ['• 모든 지문 요구사항 반영 + 자(Ruler)로 깔끔한 정서 + 마지막 30분 전수 검산 완료!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 204 270 L 204 288', style: 'ok' },
                { id: 'w2', d: 'M 606 270 L 606 288', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: '제출 직전 30분 최종 검산 루틴',
            badge: '합격 완성',
            badgeTone: 'green',
            title: '마지막 30분, 아래 7단계 검산 체크리스트를 통과하면 DAP 합격증은 이미 당신의 것입니다',
            body: '<p>실기 답안지 정서를 마쳤다면 종료 30분 전 반드시 펜을 잠시 내려놓고 <b>채점관의 눈으로 7단계 최종 검산</b>을 수행합니다.<br/>1) <b>지문 문장 1:1 대조</b>: 처음 번호를 매긴 문장 ①~ 끝까지 답안 ERD에 모두 반영되었는지 체크오프.<br/>2) <b>엔터티·PK 점검</b>: 모든 엔터티에 PK가 1개 이상 존재하는가? 다중 발생 시 순번/일자가 있는가?<br/>3) <b>관계선 끝단 전수 검사</b>: 모든 선 양쪽 끝에 기수성(1/N)과 선택성(O/|)이 빠짐없이 그려졌는가?</p><p>4) <b>식별/비식별 재확인</b>: PK 박스에 FK가 들어갔는데 실선이 아닌 점선으로 그린 불일치는 없는가?(치명적 감점!)<br/>5) <b>정규화 최종 스캔</b>: 부분·이행 종속, M:N 미해소, 반복 속성이 남아 있지 않은가?<br/>6) <b>이력·Arc·역할명 점검</b>: 선분이력에 종료일자(또는 시작일자), Arc에 호선과 Optional, 이중 관계에 역할명이 있는가?<br/>7) <b>표준 용어·가독성</b>: 한글 속성명이 명확하고(분류어 일관), 오타·고립 엔터티·수험번호 누락이 없는가?</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '최종 응원: DAP 9개 스테이지와 3종 실험실을 완주한 당신은 이미 데이터 아키텍트입니다!',
              text: '단순 암기보다 "왜 이 구조여야 무결성과 확장성이 지켜지는가"를 이해했다면 어떤 신유형 지문이 나와도 흔들리지 않습니다. 지금 바로 오른쪽 실험실(Lab)에서 정규화·식별자 전파·선분이력 성능을 직접 손으로 실험하며 최종 감각을 다지세요!'
            },
            glossary: [
              {
                term: '선-PK 일치 검증 (Line-to-PK Consistency)',
                easy: '자식 엔터티의 PK 박스 안에 부모 FK가 들어가 있으면 반드시 식별자 실선, 일반 속성 영역에 있으면 반드시 비식별자 점선인지 1:1 대조하는 검산입니다.',
                analogy: '지도 범례에는 고속도로(실선)라고 해놓고 도로 위에는 비포장도로 기호를 그려둔 모순을 잡아내는 최종 교정입니다.',
                examTip: '손으로 급히 정서하다 보면 실선으로 그려놓고 FK를 일반 속성 칸에 적는 실수가 매우 잦으므로 제출 전 1순위로 체크하세요!'
              },
              {
                term: '전체 완결성 (Completeness of Submission)',
                easy: '일부 엔터티를 완벽히 꾸미다 시간 초과로 절반을 비워두는 대신, 지문의 모든 핵심 영역을 누락 없이 완결된 ERD로 제출하는 실전 원칙입니다.',
                analogy: '미술 실기에서 얼굴만 극사실화로 그리다 몸통을 하얗게 비워두면 낙제하지만, 전체 구도와 비례를 깔끔히 완성하면 고득점을 받는 원리입니다.',
                examTip: '240분 타임라인(필기 90분 → 초안 60분 → 정서 60분 → 검산 30분)을 지켜 반드시 완성된 답안을 제출하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '7단계 최종 검산: 지문 대조 → PK → 선 끝단 → 선-PK 일치 → 3NF → 특수패턴 → 가독성' },
              { type: 'add', text: 'DAP 마스터 코스 9모듈 · 36유닛 · 72스텝 전 과정 완결!' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA DAP 국가공인 자격검정 최종 합격 체크리스트 & 전 과정 총정리',
            hud: [
              { label: '최종 검산', value: '7단계 체크리스트 (30분)', level: 'good' },
              { label: '치명적 일치', value: '실선=PK / 점선=일반FK', level: 'warn' },
              { label: '최종 목표', value: '총점 75↑ 안정 합격!', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'k1', x: 24, y: 38, w: 234, h: 160, tone: 'blue', title: '1~2단계: 지문 & PK 검증', sub: '누락 0 · 충돌 0', badge: 'CHECK 1-2', badgeTone: 'blue', lines: ['• 지문 번호 1~N 전부 체크오프', '• 모든 엔터티 PK 존재 확인', '• 재발생/이력 순번·일자 점검'] },
                { id: 'k2', x: 292, y: 38, w: 234, h: 160, tone: 'violet', pulse: true, title: '3~4단계: 선 끝단 & 선-PK 일치', sub: '가장 빈번한 정서 실수 차단', badge: 'CHECK 3-4', badgeTone: 'violet', lines: ['• 모든 선 양끝 기수성·선택성', '• 식별 실선 = PK 안의 FK 일치!', '• 비식별 점선 = 일반 FK 일치!'] },
                { id: 'k3', x: 560, y: 38, w: 230, h: 160, tone: 'amber', title: '5~6단계: 3NF & 특수패턴', sub: '고득점 변별 포인트 확인', badge: 'CHECK 5-6', badgeTone: 'amber', lines: ['• M:N 잔존·반복·이행종속 0건', '• Arc 호선 & 개별 Optional 확인', '• 선분이력·재귀·역할명 확인'] },
                { id: 'goal', x: 24, y: 228, w: 766, h: 158, tone: 'green', pulse: true, title: '7단계 완료 → DAP 국가공인 데이터아키텍처 전문가 최종 합격!', sub: '필기 6과목(54점+) + 실기 논리 ERD(23점+) = 77점+ 안정 돌파', badge: 'DAP MASTER', badgeTone: 'green', lines: ['• [Stage 0~1] EA · 5대 참조모델  |  [Stage 2~3] CRUD · 표준 3대 사전  |  [Stage 4~5] 모델링 · 정규화 · 이력 · BOM', '• [Stage 6~7] 반정규화 · 인덱스/파티션 · 분산/이행 · DQM/리니지/MDM  |  [Stage 8] 실기 30점 완벽 마스터!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 258 118 L 292 118', style: 'normal' },
                { id: 'w2', d: 'M 526 118 L 560 118', style: 'ok' },
                { id: 'w3', d: 'M 409 198 L 409 228', style: 'ok', label: '최종 통과', labelX: 446, labelY: 215 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 3, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  }
];
