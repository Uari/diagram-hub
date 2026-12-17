import type { CourseModule } from '@diagram-hub/shared';

export const dapStage4_5: CourseModule[] = [
  {
    id: 'dap-m4',
    code: 'Stage 4',
    title: '[4과목 기초] 개념 · 논리 데이터 모델링 핵심',
    color: '#4f46e5',
    lessons: [
      {
        id: 'dap-4-1-entity-attr',
        unit: '4-1',
        title: '엔터티 분류(기본·중심·행위)와 속성(기본·설계·파생)',
        subtitle: '데이터 모델링의 원자(엔터티와 속성)를 정확히 판별하고 도메인·원자성 원칙을 지키는 법',
        tags: [
          { text: '4과목 핵심', tone: 'violet' },
          { text: '엔터티·속성', tone: 'blue' }
        ],
        goals: [
          '엔터티의 5대 성립 조건(업무 필요성, 유일 식별자, 2개 이상 인스턴스, 2개 이상 속성, 타 엔터티와의 관계) 암기',
          '유무형 분류(유형·개념·사건)와 발생시점 분류(기본·중심·행위 엔터티) 기준 완벽 구분',
          '속성의 분류(기본·설계·파생 속성) 및 1속성 1값(원자성) 원칙과 파생 속성의 무결성 주의점 이해'
        ],
        legend: [
          { kind: 'ok', label: '기본 → 중심 → 행위 발생 흐름' },
          { kind: 'meta', label: '엔터티·속성 분류 기준' },
          { kind: 'warn', label: '파생 속성 무결성 주의' }
        ],
        steps: [
          {
            short: '엔터티 성립 조건과 2대 분류',
            badge: '4과목 출발점',
            badgeTone: 'blue',
            title: '엔터티는 "업무에서 관리할 대상"이며, 발생 시점에 따라 기본 → 중심 → 행위로 진화합니다',
            body: '<p><span class="term">엔터티(Entity)</span>는 업무에 필요하고 유용한 정보를 저장·관리하기 위한 집합(사람·장소·사물·사건·개념)입니다. 엔터티가 되려면 반드시 ① 업무에서 필요할 것 ② 유일한 식별자가 있을 것 ③ <b>2개 이상의 인스턴스(행)</b>와 <b>2개 이상의 속성(열)</b>을 가질 것 ④ 다른 엔터티와 최소 1개 이상의 관계가 있을 것(통계/코드 등 예외 제외)의 조건을 충족해야 합니다.</p><p>시험에 가장 자주 나오는 분류는 <b>발생 시점 기준 3분류</b>입니다. ① <b>기본(키) 엔터티</b>: 타 엔터티에 의존하지 않고 독립 생성(예: <code>고객</code>, <code>상품</code>, <code>사원</code>) ② <b>중심 엔터티</b>: 기본 엔터티로부터 발생해 업무의 중심 역할을 함(예: <code>주문</code>, <code>계약</code>, <code>청구</code>) ③ <b>행위 엔터티</b>: 2개 이상의 부모 엔터티로부터 파생되며 데이터가 수시로 폭증(예: <code>주문상세</code>, <code>결제이력</code>, <code>변경로그</code>)합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '유무형 기준 분류도 함께 암기: 유형 · 개념 · 사건 엔터티',
              text: '물리적 형태가 있는 "사원·상품·장비"는 유형(Tangible) 엔터티, 형태는 없지만 개념으로 관리하는 "조직·보험상품·등급"은 개념(Conceptual) 엔터티, 업무 수행으로 발생하는 "주문·입금·배송"은 사건(Event) 엔터티입니다.'
            },
            glossary: [
              {
                term: '엔터티 (Entity)',
                easy: '데이터베이스에 정보를 저장하고 관리해야 하는 업무상의 독립된 대상 집합(훗날 물리 테이블이 됨)입니다.',
                analogy: '학교에서 관리하는 "학생 명부", "과목 목록", "수강신청 내역" 각각의 장부가 하나의 엔터티입니다.',
                examTip: '인스턴스가 1건뿐이거나(예: 우리 회사 자체), 속성이 1개뿐이면 엔터티가 아니라 상수·코드로 처리합니다.'
              },
              {
                term: '기본 · 중심 · 행위 엔터티',
                easy: '생성 시점과 의존도에 따라 독립적인 기본(고객·상품) → 업무 핵심인 중심(주문·계약) → 상세/이력인 행위(주문목록·결제내역)로 나눈 분류입니다.',
                analogy: '영화에서 기본 엔터티는 "배우·극장", 중심 엔터티는 "상영 예매", 행위 엔터티는 "좌석별 입장/취소 이력"입니다.',
                examTip: '기본 엔터티는 타 엔터티의 PK를 상속받지 않고 고유한 주식별자를 가지며, 행위 엔터티는 데이터량이 가장 많고 자주 변동됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '발생시점 분류: 기본(독립 생성) → 중심(업무 핵심) → 행위(2개 이상 부모, 대량 발생)' },
              { type: 'add', text: '유무형 분류: 유형(물리 실체) · 개념(추상 개념) · 사건(업무 이벤트)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 1장 엔터티와 속성',
            hud: [
              { label: '성립 요건', value: '인스턴스 ≥ 2 & 속성 ≥ 2', level: 'good' },
              { label: '발생시점 3종', value: '기본 → 중심 → 행위', level: 'good' },
              { label: '유무형 3종', value: '유형 · 개념 · 사건', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'base', x: 24, y: 108, w: 224, h: 204, tone: 'blue', pulse: true, title: '1. 기본(키) 엔터티', sub: '독립 생성 · 고유 주식별자', badge: 'FUNDAMENTAL', badgeTone: 'blue', lines: ['• 고객, 상품, 사원, 부서', '• 타 엔터티에 의존 없음', '• 가장 먼저 발생(마스터)', '• 유무형: 유형/개념 주로 해당'] },
                { id: 'main', x: 294, y: 108, w: 224, h: 204, tone: 'violet', pulse: true, title: '2. 중심 엔터티', sub: '기본에서 파생 · 업무 핵심', badge: 'MAIN', badgeTone: 'violet', lines: ['• 주문, 계약, 청구, 대출', '• 기본 엔터티의 관계로 생성', '• 행위 엔터티를 파생시킴', '• 유무형: 주로 사건(Event)'] },
                { id: 'act', x: 564, y: 108, w: 224, h: 204, tone: 'green', title: '3. 행위 엔터티', sub: '2개 이상 부모 · 대량 폭증', badge: 'ACTIVE', badgeTone: 'green', lines: ['• 주문상세, 결재이력, 변경로그', '• 지속적 추가·변경·대량 적재', '• 물리 설계 시 파티셔닝 1순위', '• 분석·집계의 원천 데이터'] }
              ],
              wires: [
                { id: 'w1', d: 'M 248 210 L 294 210', style: 'ok', label: '파생', labelX: 271, labelY: 196 },
                { id: 'w2', d: 'M 518 210 L 564 210', style: 'ok', label: '상세/이력', labelX: 541, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 3, speed: 0.48 }
              ]
            }
          },
          {
            short: '속성 3분류와 원자성 원칙',
            badge: '속성 설계',
            badgeTone: 'violet',
            title: '속성은 더 쪼갤 수 없는 최소 의미 단위(원자값)여야 하며, 파생 속성은 최소화해야 합니다',
            body: '<p><span class="term">속성(Attribute)</span>은 엔터티가 관리하는 더 이상 분리되지 않는 최소 데이터 단위입니다. 하나의 엔터티는 2개 이상의 속성을 가지며, <b>하나의 속성은 한 시점에 단 하나의 값(원자값)</b>만 가져야 합니다. 만약 하나의 속성에 여러 값이 들어간다면(예: 전화번호 3개를 쉼표로 입력) 제1정규형 위반이므로 별도 엔터티로 분리해야 합니다.</p><p>특성에 따라 속성은 3가지로 나뉩니다. ① <b>기본 속성(Basic)</b>: 업무 분석에서 원래부터 존재하는 본래 속성(예: <code>상품명</code>, <code>단가</code>, <code>제조일자</code>) ② <b>설계 속성(Designed)</b>: 업무엔 없지만 데이터 모델링·시스템화를 위해 인위적으로 고안한 속성(예: <code>상품코드</code>, <code>주문일련번호</code>) ③ <b>파생 속성(Derived)</b>: 다른 속성들을 계산·집계해 얻은 값(예: <code>총주문금액</code>, <code>평균평점</code>)입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 단골 포인트: 파생 속성은 조회는 빠르지만 데이터 정합성 깨질 위험이 크다!',
              text: '총주문금액 같은 파생 속성은 주문상세 수량이 바뀔 때마다 함께 UPDATE해야 하므로 갱신 누락 시 불일치가 발생합니다. 논리 모델링에서는 파생 속성을 가급적 배제하고, 성능상 꼭 필요할 때만 물리 반정규화 단계에서 신중히 도입합니다.'
            },
            glossary: [
              {
                term: '기본 · 설계 · 파생 속성',
                easy: '업무 본래의 정보는 기본 속성, 시스템 식별·분류를 위해 만든 코드/일련번호는 설계 속성, 계산으로 뽑아낸 합계/평균은 파생 속성입니다.',
                analogy: '영수증에서 "상품명·단가·수량"은 기본, "영수증번호·결제구분코드"는 설계, "총합계=단가×수량"은 파생 속성입니다.',
                examTip: '시험에서 "일련번호, 상품코드, 상태코드"가 나오면 기본 속성이 아니라 "설계 속성"으로 정확히 분류하세요!'
              },
              {
                term: '속성의 원자성 (Atomicity) & 복합/다중값 속성',
                easy: '한 칸에는 하나의 의미 있는 값만 담아야 하며, 주소(시+구+동) 같은 복합 속성이나 연락처 여러 개 같은 다중값 속성은 분해해야 합니다.',
                analogy: '서류 양식의 "생년월일" 칸에 가족 4명 생일을 한꺼번에 우겨넣지 않고 1인 1칸으로 나누는 원칙입니다.',
                examTip: '다중값 속성은 1:N 자식 엔터티로 분리해야 제1정규형(1NF)을 만족합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '기본 속성(업무 본질) · 설계 속성(코드·인조키) · 파생 속성(계산·집계값) 구분' },
              { type: 'mod', text: '논리 모델에서 파생 속성 최소화 및 다중값 속성 1:N 분리 원칙 적용' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 1장 속성의 분류와 명명',
            hud: [
              { label: '코드·일련번호', value: '설계 속성 (Designed)', level: 'good' },
              { label: '합계·평균값', value: '파생 속성 (최소화 원칙)', level: 'warn' },
              { label: '값 개수 원칙', value: '1속성 1원자값 (1NF)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'b_att', x: 24, y: 40, w: 234, h: 210, tone: 'blue', title: '1. 기본 속성 (Basic)', sub: '업무 본래의 원천 데이터', badge: 'BASIC', badgeTone: 'blue', lines: ['• 고객명, 생년월일', '• 상품단가, 주문수량', '• 입사일자, 배송지주소', '• 전체 속성의 대다수 차지'] },
                { id: 'd_att', x: 292, y: 40, w: 234, h: 210, tone: 'violet', pulse: true, title: '2. 설계 속성 (Designed)', sub: '모델링·규칙화를 위해 고안', badge: 'DESIGNED', badgeTone: 'violet', lines: ['• 고객번호, 주문일련번호', '• 주문상태코드, 결제수단코드', '• 예금분류코드, 등급코드', '• 유일성·분류 편의 확보'] },
                { id: 'v_att', x: 560, y: 40, w: 230, h: 210, tone: 'amber', title: '3. 파생 속성 (Derived)', sub: '타 속성 계산·집계 저장', badge: 'DERIVED', badgeTone: 'amber', lines: ['• 총주문금액 = SUM(단가×수량)', '• 현재잔액, 누적포인트', '• 조회 고속 vs 정합성 위험', '• 논리 배제 → 물리 신중 적용'] },
                { id: 'rule', x: 24, y: 282, w: 766, h: 104, tone: 'green', title: '속성 설계 3대 철칙 (시험·실기 공통)', sub: '엔터티의 무결성을 지키는 기본 조건', badge: '3 RULES', badgeTone: 'green', lines: ['• ① 하나의 속성은 한 시점에 단 1개의 값(원자값)만 저장 (다중값 금지 → 1:N 자식 엔터티 분리)', '• ② 모든 속성은 주식별자에 완전 함수 종속 (부분·이행 종속 제거) · ③ 표준 도메인(타입·길이) 반드시 매핑'] }
              ],
              wires: [
                { id: 'w1', d: 'M 141 250 L 141 282', style: 'normal' },
                { id: 'w2', d: 'M 409 250 L 409 282', style: 'ok' },
                { id: 'w3', d: 'M 675 250 L 675 282', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-4-2-relationships',
        unit: '4-2',
        title: '관계(IE · Barker 표기법 · 기수성 · 선택성 · 재귀관계)',
        subtitle: 'ERD의 선 하나에 담긴 4가지 정보(관계명·기수성·선택성·식별성)를 완벽하게 읽고 그리는 법',
        tags: [
          { text: 'IE·Barker', tone: 'violet' },
          { text: '기수성·선택성', tone: 'mint' }
        ],
        goals: [
          '존재적 관계(소속: 부서-사원)와 행위적 관계(이벤트: 고객-주문)의 성격 차이 구분',
          'IE(Crow\'s Foot) 표기법과 Barker(CASE*Method) 표기법의 기수성·선택성·식별성 기호 완벽 비교',
          '자기 자신과 관계를 맺는 재귀관계(Recursive Relationship, 계층 구조)와 관계 선택성(필수/선택) 판별법 습득'
        ],
        legend: [
          { kind: 'ok', label: 'IE 표기법 (실선·점선·O/|)' },
          { kind: 'meta', label: 'Barker 표기법 (점선·실선·UID Bar)' },
          { kind: 'data', label: '기수성·선택성 매핑' }
        ],
        steps: [
          {
            short: 'IE vs Barker 표기법 완벽 비교',
            badge: '실기 필수',
            badgeTone: 'violet',
            title: 'IE는 "선 전체(실선/점선)"로 식별성을, Barker는 "선 절반(실선/점선)"으로 선택성을 표기합니다!',
            body: '<p>ERD에서 가장 많이 쓰이고 DAP 시험에서 헷갈리기 딱 좋은 함정이 <span class="term">IE 표기법</span>과 <span class="term">Barker 표기법</span>의 <b>실선·점선 의미 차이</b>입니다. 이 차이를 모르면 객관식과 실기에서 정반대로 그리게 됩니다.</p><p>① <b>IE(Information Engineering) 표기법</b>: 선 전체가 <b>실선이면 식별자 관계(PK 상속)</b>, <b>점선이면 비식별자 관계(일반 FK)</b>입니다. 선택성(필수/선택)은 선 끝에 <b>수직선(| = 필수)</b>과 <b>동그라미(O = 선택)</b>로 표시합니다.<br/>② <b>Barker(Oracle CASE*Method) 표기법</b>: 선의 반쪽이 <b>실선이면 필수(Mandatory)</b>, <b>점선이면 선택(Optional)</b>입니다! 그리고 식별자 관계는 자식 쪽 선 위에 짧은 가로선인 <b>UID Bar(—|—)</b>를 얹어 표시합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '절대 암기 공식: IE 점선 = 비식별 / Barker 점선 = 선택(Optional)!',
              text: 'IE에서는 "실선/점선 = 식별/비식별", "동그라미 O = 선택"입니다. 반대로 Barker에서는 동그라미 O를 쓰지 않고 "점선 = 선택, 실선 = 필수", "UID Bar = 식별"로 표기합니다. 시험 문제의 ERD 그림을 볼 때 맨 먼저 IE인지 Barker인지부터 확인하세요!'
            },
            glossary: [
              {
                term: '기수성 (Cardinality / 관계 차수)',
                easy: '두 엔터티 사이에 한 인스턴스가 상대 엔터티 몇 개와 연결될 수 있는지 나타내는 대응 수(1:1, 1:N, M:N)입니다.',
                analogy: '"한 명의 고객은 여러 번 주문할 수 있고(1:N), 하나의 주문은 반드시 한 명의 고객에게 속한다"는 대응 비율입니다.',
                examTip: '까마귀 발(Crow\'s Foot, 三 모양)이 붙은 쪽이 "다(Many, N)"이며, 부모의 PK가 자식 쪽(Many)으로 내려갑니다.'
              },
              {
                term: '선택성 (Optionality / 관계 선택사양)',
                easy: '관계에 참여하는 인스턴스가 상대방을 반드시 가져야 하는지(필수: Mandatory), 없을 수도 있는지(선택: Optional)를 나타냅니다.',
                analogy: '"고객은 아직 주문을 0번 했을 수도 있다(선택)" vs "주문은 고객 없이 존재할 수 없다(필수)"의 차이입니다.',
                examTip: '자식 쪽에서 부모를 바라보는 방향이 필수이면 FK 컬럼은 NOT NULL, 선택이면 FK 컬럼은 NULL 허용이 됩니다!'
              },
              {
                term: 'Barker 표기법 vs IE 표기법',
                easy: '엔터티·속성·관계를 그리는 대표 2대 ERD 표준으로, 특히 Barker는 Softbox(둥근 사각형), #/* /o 기호, UID Bar를 사용합니다.',
                analogy: '같은 음악을 오선지 악보(IE)와 기타 타브 악보(Barker)로 적는 것과 같아, 기호 규칙만 정확히 읽으면 같은 뜻입니다.',
                examTip: 'Barker 속성 기호: # = 주식별자(UID), * = 필수(NOT NULL), o = 선택(NULL 허용).'
              }
            ],
            changes: [
              { type: 'add', text: 'IE 표기법: 실선(식별)·점선(비식별) / | (필수)·O (선택) / 각진 사각형' },
              { type: 'add', text: 'Barker 표기법: 실선(필수)·점선(선택) / UID Bar(식별) / 둥근 사각형(#, *, o)' }
            ],
            paper: '<b>핵심 참고:</b> Richard Barker (1990), CASE*Method: Entity Relationship Modelling / K-DATA 4과목 1장',
            hud: [
              { label: 'IE 실선/점선', value: '식별 vs 비식별 관계', level: 'good' },
              { label: 'Barker 실선/점선', value: '필수 vs 선택 (Optional)', level: 'warn' },
              { label: 'Barker 식별표기', value: 'UID Bar + # 속성', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ie', x: 24, y: 38, w: 360, h: 214, tone: 'blue', pulse: true, title: 'IE 표기법 (Crow\'s Foot)', sub: '각진 사각형 · ERwin / DA# 기본', badge: 'IE NOTATION', badgeTone: 'blue', lines: ['• 식별성: 선 전체 실선(식별) / 점선(비식별)', '• 선택성: 수직선 | (필수) / 원 O (선택)', '• 기수성: 까마귀발(Many) / 단선(One)', '• PK 구분: 상단 박스(PK) / 하단 박스(일반)', '• 예: [고객] |──O< [주문] (점선)'] },
                { id: 'bk', x: 424, y: 38, w: 364, h: 214, tone: 'violet', pulse: true, title: 'Barker 표기법 (CASE*Method)', sub: '둥근 사각형(Softbox) · Oracle 표준', badge: 'BARKER', badgeTone: 'violet', lines: ['• 선택성: 반쪽 실선(필수) / 반쪽 점선(선택)', '• 식별성: 자식 쪽 선 위 UID Bar (—|—)', '• 속성 기호: # (UID/PK), * (필수), o (선택)', '• 서브타입: 부모 박스 안에 자식 박스 내포', '• 주의: 동그라미(O) 기호 사용하지 않음!'] },
                { id: 'read', x: 24, y: 280, w: 764, h: 108, tone: 'green', title: '관계 읽기 공식 (Must / May 문장 독해법)', sub: '실기에서 선택성 오류를 0으로 만드는 양방향 문장 검증', badge: 'READ RULE', badgeTone: 'green', lines: ['• [고객 → 주문]: "하나의 고객은 0개 이상의 주문을 가질 수 있다(May)" → 주문 쪽 기호 = O< (IE) / 점선< (Barker)', '• [주문 → 고객]: "하나의 주문은 반드시 1명의 고객에 속해야 한다(Must)" → 고객 쪽 기호 = | (IE) / 실선 (Barker) → FK NOT NULL!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 145 L 424 145', style: 'normal', label: '대조', labelX: 404, labelY: 132 },
                { id: 'w2', d: 'M 204 252 L 204 280', style: 'ok' },
                { id: 'w3', d: 'M 606 252 L 606 280', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: '존재·행위 관계 & 재귀관계',
            badge: '관계 심화',
            badgeTone: 'green',
            title: '조직도·카테고리처럼 자기 자신을 참조하는 "재귀관계"는 최상위 루트 때문에 반드시 선택(Optional)입니다',
            body: '<p>관계는 의미상 <b>존재에 의한 관계</b>(예: 사원은 부서에 소속된다 — 정적 소속)와 <b>행위에 의한 관계</b>(예: 고객이 상품을 주문한다 — 동적 이벤트)로 구분됩니다. ERD에서는 둘을 같은 선으로 그리지만, 클래스 다이어그램(UML)에서는 존재 관계를 연관(Association), 행위 관계를 의존(Dependency)으로 구분하기도 합니다.</p><p>특수 관계 중 시험 단골이 <span class="term">재귀관계(Recursive / Self-Referencing Relationship)</span>입니다. <code>부서</code> 엔터티가 <code>상위부서코드</code>로 자기 자신을 참조하거나 <code>사원</code>이 <code>관리자사번</code>을 참조하는 구조입니다. 이때 최상위 조직(대표이사·본사)은 상위 부서가 없으므로 <b>부모 방향 선택성은 반드시 선택(Optional, NULL 허용)</b>이어야 하며, <b>비식별자 관계(점선)</b>로 설계해야 무한 루프와 PK 상속 오류를 피합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험 단골 체크: 재귀관계는 왜 비식별자 + 선택(Optional)인가?',
              text: '만약 재귀관계를 필수(NOT NULL)로 설정하면 최상위 루트 행(상위부서=NULL)을 영원히 INSERT할 수 없고, 식별자 관계로 설정하면 PK에 상위PK가 무한 중첩되는 모순이 발생합니다! 그래서 1:N 재귀관계는 항상 "비식별자 + 양쪽 선택(Optional)"입니다.'
            },
            glossary: [
              {
                term: '재귀관계 (Recursive / 순환 관계)',
                easy: '하나의 엔터티가 자기 자신과 부모-자식(1:N) 또는 다대다(M:N) 관계를 맺어 계층이나 네트워크 구조를 표현하는 관계입니다.',
                analogy: '가계도에서 "사람"이라는 한 표 안에 각 사람의 "부모 ID"를 적어 족보 트리를 표현하는 구조입니다.',
                examTip: '1:N 재귀관계(조직도·카테고리)는 자기 안에 상위FK를 두고, M:N 재귀관계(BOM 부품표)는 별도 관계(교차) 엔터티로 해소합니다.'
              },
              {
                term: '관계 페어링 (Relationship Pairing)',
                easy: '두 엔터티의 개별 인스턴스들이 구체적으로 짝을 지어 연결된 하나의 관계 인스턴스(예: "홍길동 - 영업팀")입니다.',
                analogy: '엔터티가 "남자 명단"과 "여자 명단"이라면, 관계 페어링은 실제로 결혼해 짝을 이룬 개별 부부 한 쌍입니다.',
                examTip: '엔터티는 인스턴스들의 집합이고, 관계는 "관계 페어링들의 집합"이라는 정의가 필기 객관식에 그대로 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '존재적 관계(소속·정적) vs 행위적 관계(이벤트·동적) 의미 구분' },
              { type: 'add', text: '1:N 재귀관계 설계 공식: 비식별자 관계(점선) + 상위FK NULL 허용(최상위 루트 지원)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 1장 관계의 정의와 표기법',
            hud: [
              { label: '재귀관계 FK', value: '비식별자 · NULL 허용', level: 'good' },
              { label: '이유', value: '최상위 루트 노드 존재', level: 'good' },
              { label: '관계의 정의', value: '관계 페어링의 집합', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'ex', x: 24, y: 38, w: 358, h: 158, tone: 'blue', title: '존재적 관계 vs 행위적 관계', sub: 'ERD 표기는 동일 · 의미상 구분', badge: 'MEANING', badgeTone: 'blue', lines: ['• 존재적(소속): [부서] ──< [사원] (정적 상태)', '• 행위적(행위): [고객] ──< [주문] (동적 이벤트)', '• UML: 연관(실선) vs 의존(점선 화살표)'] },
                { id: 'rec', x: 424, y: 38, w: 364, h: 158, tone: 'violet', pulse: true, title: '1:N 재귀관계 (Pig\'s Ear)', sub: '[부서] 스스로 상위부서를 참조', badge: 'RECURSIVE', badgeTone: 'violet', lines: ['• PK: 부서코드 (DEPT_CD)', '• FK: 상위부서코드 (UP_DEPT_CD, NULL 허용!)', '• 비식별자(점선) + 양방향 Optional(O)'] },
                { id: 'tree', x: 24, y: 226, w: 764, h: 160, tone: 'green', title: '재귀관계 실데이터 예시: 최상위(루트) 때문에 NULL 필수!', sub: '계층 깊이가 N단계로 늘어나도 테이블 변경 없이 무한 확장 가능', badge: 'TREE DATA', badgeTone: 'green', lines: ['• D001 (대표이사/전사) | 상위부서코드 = NULL  ← Optional(선택)이 아니면 이 행을 INSERT 불가!', '• D010 (IT본부)        | 상위부서코드 = D001  ← 2레벨 하위 조직', '• D101 (데이터아키팀)  | 상위부서코드 = D010  ← 3레벨 하위 조직 (SQL Recursive CTE / CONNECT BY 조회)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 382 117 L 424 117', style: 'normal' },
                { id: 'w2', d: 'M 606 196 L 606 226', style: 'ok', label: '실데이터 검증', labelX: 654, labelY: 214 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-4-3-identifiers',
        unit: '4-3',
        title: '식별자(주식별자·보조·인조) & 식별자 vs 비식별자 관계',
        subtitle: '엔터티의 주민등록번호인 주식별자 4대 특징과, 실무·실기 당락을 가르는 식별자/비식별자 선택 기준',
        tags: [
          { text: '주식별자', tone: 'violet' },
          { text: '식별 vs 비식별', tone: 'mint' }
        ],
        goals: [
          '주식별자의 4대 특징(유일성·최소성·불변성·존재성)과 식별자 4대 분류 체계 완벽 암기',
          '본질식별자(업무 의미) vs 인조식별자(일련번호)의 장단점과 도입 시점 파악',
          '식별자 관계(PK 상속)와 비식별자 관계(일반 FK 상속)의 트레이드오프(PK 비대화 vs 조인 깊이) 완벽 비교'
        ],
        legend: [
          { kind: 'ok', label: '식별자 관계 (강한 종속 · 실선)' },
          { kind: 'warn', label: '비식별자 관계 (약한 종속 · 점선)' },
          { kind: 'bad', label: 'PK 과다 전파 주의' }
        ],
        steps: [
          {
            short: '주식별자 4대 특징과 분류',
            badge: '필기 최빈출',
            badgeTone: 'blue',
            title: '주식별자는 "유일 · 최소 · 불변 · 존재(NOT NULL)" 4박자를 모두 갖춰야 합니다',
            body: '<p><span class="term">주식별자(Primary Identifier, PK)</span>는 엔터티 내 모든 인스턴스를 단 하나로 유일하게 구분해 주는 대표 속성(또는 속성 조합)입니다. 주식별자는 반드시 4가지 성질을 만족해야 합니다. ① <b>유일성</b>(중복 절대 불가) ② <b>최소성</b>(유일성을 만족하는 최소 개수의 속성만 포함) ③ <b>불변성</b>(한 번 지정되면 값이 가급적 변하지 않아야 함 — 변하면 모든 자식 FK가 연쇄 수정!) ④ <b>존재성</b>(항상 값이 있어야 하며 NULL 절대 불가).</p><p>식별자는 4가지 기준으로 분류됩니다. <b>대표성</b>(주식별자 vs 보조식별자), <b>스스로 생성</b>(내부식별자 vs 외부식별자), <b>속성 수</b>(단일식별자 vs 복합식별자), <b>대체 여부</b>(본질식별자 vs 인조식별자). 특히 복합키가 너무 길어지거나 업무키 값이 바뀔 위험이 크면 일련번호 같은 <span class="term">인조식별자(Surrogate Key)</span>를 도입하고 기존 본질식별자는 보조식별자(Unique Index)로 관리합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '인조식별자(Surrogate Key) 남발의 함정: 중복 데이터 유입!',
              text: '인조키(예: SEQ 1, 2, 3...)만 PK로 두고 원래 업무키(예: 사업자등록번호, 상품코드+적용일자)에 Unique 제약을 걸지 않으면, 똑같은 데이터가 다른 SEQ 번호를 달고 중복 INSERT되는 대참사가 발생합니다. 인조키 도입 시 본질키에 반드시 AK(보조식별자/Unique)를 유지하세요!'
            },
            glossary: [
              {
                term: '주식별자 4대 특징 (유·최·불·존)',
                easy: '유일성(중복 불가), 최소성(꼭 필요한 최소 속성), 불변성(값이 바뀌지 않음), 존재성(NULL 불가)의 4가지 필수 조건입니다.',
                analogy: '대한민국 주민등록번호(혹은 학번)는 한 사람만 가리키고(유일), 이름까지 붙일 필요 없으며(최소), 평생 바뀌지 않고(불변), 모든 국민에게 존재합니다(존재).',
                examTip: '선지에서 "자주 변경되는 명칭이나 상태값, 긴 설명 컬럼"은 불변성·효율성 위배로 주식별자 부적격입니다.'
              },
              {
                term: '본질식별자 vs 인조식별자 (Natural vs Surrogate)',
                easy: '본질식별자는 사번·학번처럼 업무에서 자연 발생하는 키이고, 인조식별자는 복잡한 복합키를 대체하려 인위적으로 만든 일련번호(SEQ/UUID)입니다.',
                analogy: '책의 본래 식별정보(출판사+저자+제목+판수)가 본질식별자라면, 이를 13자리 숫자로 단순화한 ISBN 바코드가 인조식별자입니다.',
                examTip: '인조식별자는 조인 단순화와 불변성 확보에 유리하지만, 중복 데이터 방지를 위해 본질키에 Unique 제약이 필수입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '주식별자 4대 성질: 유일성 · 최소성 · 불변성 · 존재성(NOT NULL)' },
              { type: 'add', text: '식별자 4대 분류: 주/보조 · 내부/외부 · 단일/복합 · 본질/인조' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 1장 식별자 도출과 특징',
            hud: [
              { label: '4대 성질', value: '유일 · 최소 · 불변 · 존재', level: 'good' },
              { label: '인조키 장점', value: '복합키 단순화 · 불변성', level: 'good' },
              { label: '인조키 주의', value: '본질키 Unique(AK) 필수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 38, w: 174, h: 158, tone: 'blue', title: '1. 유일성', sub: 'Uniqueness', badge: 'UNIQUE', badgeTone: 'blue', lines: ['• 모든 인스턴스를', '  단 하나로 구분', '• 중복 값 절대 불가'] },
                { id: 'c2', x: 222, y: 38, w: 174, h: 158, tone: 'violet', title: '2. 최소성', sub: 'Minimality', badge: 'MINIMAL', badgeTone: 'violet', lines: ['• 유일성 만족하는', '  최소 속성만 구성', '• 불필요 속성 배제'] },
                { id: 'c3', x: 420, y: 38, w: 174, h: 158, tone: 'amber', title: '3. 불변성', sub: 'Immutability', badge: 'STABLE', badgeTone: 'amber', lines: ['• 한번 부여되면', '  값이 변하지 않음', '• 자식 FK 연쇄수정 방지'] },
                { id: 'c4', x: 618, y: 38, w: 170, h: 158, tone: 'green', title: '4. 존재성', sub: 'Not Null', badge: 'NOT NULL', badgeTone: 'green', lines: ['• 반드시 값이 존재', '• NULL 값 절대 불가', '• 개체 무결성 핵심'] },
                { id: 'sur', x: 24, y: 226, w: 764, h: 160, tone: 'sand', pulse: true, title: '식별자 4대 분류 & 인조식별자 도입 원칙', sub: '실무·실기 핵심 패턴', badge: 'CLASSIFICATION', badgeTone: 'amber', lines: ['• 대표성: 주식별자(PK) vs 보조식별자(AK)  |  생성여부: 내부식별자 vs 외부식별자(FK 상속)', '• 속성수: 단일식별자 vs 복합식별자          |  대체여부: 본질식별자(업무키) vs 인조식별자(SEQ)', '• 원칙: 복합키가 3~4개 이상 비대해지거나 업무키 변경 위험 시 인조식별자 채택 + 본질키에 AK(Unique) 부여!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 111 196 L 111 226', style: 'normal' },
                { id: 'w2', d: 'M 309 196 L 309 226', style: 'normal' },
                { id: 'w3', d: 'M 507 196 L 507 226', style: 'warn' },
                { id: 'w4', d: 'M 703 196 L 703 226', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: '식별자 관계 vs 비식별자 관계',
            badge: '실기 승부처',
            badgeTone: 'green',
            title: '식별자 관계(실선)는 조인을 줄이지만 PK가 눈덩이처럼 커지고, 비식별자(점선)는 PK를 가볍게 지킵니다',
            body: '<p>부모 엔터티의 PK를 자식이 물려받을 때, <b>자식의 PK 구성원으로 편입시키면 <span class="term">식별자 관계(Identifying, IE 실선)</span></b>이고, <b>자식의 일반 속성(FK)으로만 두면 <span class="term">비식별자 관계(Non-Identifying, IE 점선)</span></b>입니다. DAP 필기와 실기에서 가장 높은 변별력을 갖는 핵심 설계 결정입니다.</p><p><b>식별자 관계</b>는 부모 없이는 자식이 독립 존재할 수 없는 강한 종속(예: <code>주문</code> → <code>주문상세</code>, <code>고객</code> → <code>고객등급이력</code>)에 쓰며, 최하위 테이블에도 조부모 PK가 그대로 내려와 <b>중간 테이블 조인 없이 바로 검색</b>할 수 있습니다. 하지만 4~5계층 연속 식별자 관계를 쓰면 <b>PK 컬럼이 5~6개로 비대해지고 SQL WHERE 절이 복잡해지며, 중간 부모 변경이 불가능</b>해집니다. 따라서 부모 없이 존재 가능하거나(약한 종속), 자식이 별도 수명주기를 갖거나, PK가 3~4단계 이상 과도하게 상속될 때는 <b>비식별자 관계</b>로 끊어주어야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '비식별자 관계 전환 4대 기준 (DAP 필기·실기 100% 암기!)',
              text: '① 부모 없이 자식이 독립 존재 가능(Optional FK) ② 부모와 자식의 생명주기(생성·소멸)가 다름(예: 부서-사원, 고객-주문) ③ 여러 부모의 PK가 상속되어 자식 PK가 과도하게 복잡해짐 ④ 자식이 독자적인 별도 주식별자(예: 주문번호)를 갖는 것이 자연스러울 때!'
            },
            glossary: [
              {
                term: '식별자 관계 (Identifying Relationship)',
                easy: '부모의 주식별자가 자식의 주식별자(PK) 일부로 상속되는 강한 종속 관계(IE 실선, Barker UID Bar)입니다.',
                analogy: '아파트 "동 번호(부모)"와 "호수(자식)"가 합쳐져야 하나의 집 주소(101동 502호)가 완성되는 구조입니다.',
                examTip: '장점: 데이터 정합성 강함, 조부모 키로 직행 조회 가능(조인 감소) / 단점: PK 비대화, SQL 복잡도 증가, 부모 변경 불가.'
              },
              {
                term: '비식별자 관계 (Non-Identifying Relationship)',
                easy: '부모의 주식별자가 자식의 PK가 아닌 일반 외래키(FK) 속성으로만 내려가는 약한 종속 관계(IE 점선)입니다.',
                analogy: '사원이 "사번(자체 PK)"을 따로 갖고 "소속부서코드"는 일반 정보로만 적어두어 부서 이동 시에도 사번이 안 바뀌는 구조입니다.',
                examTip: '장점: PK 단순화, 유연한 부모 변경, SQL 간결 / 단점: 최상위 조부모 정보 조회 시 중간 테이블을 모두 조인해야 함.'
              }
            ],
            changes: [
              { type: 'add', text: '식별자 관계(실선): 강한 종속(주문-주문상세, 이력) · 조인 절감 vs PK 비대화' },
              { type: 'add', text: '비식별자 관계(점선): 독립 수명(고객-주문, 부서-사원) · PK 간결 vs 조인 깊이 증가' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 1장 식별자 관계와 비식별자 관계',
            hud: [
              { label: '식별자 관계', value: '강한 종속 · PK 상속(실선)', level: 'neutral' },
              { label: '비식별자 관계', value: '독립 수명 · 일반 FK(점선)', level: 'good' },
              { label: '실험실 연계', value: 'Lab 2에서 PK 전파 실험!', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'id_p', x: 24, y: 38, w: 360, h: 162, tone: 'red', title: '과도한 식별자 관계 연쇄 (주의)', sub: '4단계 실선 상속 → PK 폭증', badge: 'IDENTIFYING', badgeTone: 'red', lines: ['• [회사(A)] ─실선─< [본부(A,B)]', '• ─실선─< [팀(A,B,C)] ─실선─< [프로젝트(A,B,C,D)]', '• 장점: 프로젝트에서 회사(A) 바로 검색(조인 0)', '• 단점: PK 4개 비대 + 팀 이동 시 전체 PK 수정 불가!'] },
                { id: 'nid_p', x: 424, y: 38, w: 364, h: 162, tone: 'green', pulse: true, title: '적절한 비식별자 전환 (권장)', sub: '독립 수명 · 인조키로 깔끔 분리', badge: 'NON-IDENTIFYING', badgeTone: 'green', lines: ['• [고객(CUST_NO)] ··점선··< [주문(ORD_NO, FK:CUST_NO)]', '• [주문(ORD_NO)] ─실선─< [주문상세(ORD_NO, ITEM_SEQ)]', '• 고객-주문: 독립 업무키(비식별자)', '• 주문-주문상세: 강한 종속(식별자) → 황금 조합!'] },
                { id: 'cmp', x: 24, y: 228, w: 764, h: 158, tone: 'blue', title: '식별자 vs 비식별자 트레이드오프 한눈에 비교', sub: '어느 한쪽이 절대 선이 아니라 업무 종속성과 조회 패턴에 따라 균형 선택', badge: 'TRADE-OFF', badgeTone: 'blue', lines: ['• [PK 길이 / 인덱스 크기]: 식별자(길어짐 · 불리)  vs  비식별자(단순 · 유리)', '• [조부모 기준 조회 시 조인 수]: 식별자(적음 · 유리)  vs  비식별자(중간 테이블 경유 · 불리)', '• [부모 변경 유연성 / Optional FK]: 식별자(변경 곤란 · NULL 불가)  vs  비식별자(유연 · NULL 가능)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 119 L 424 119', style: 'ok', label: '균형 설계', labelX: 404, labelY: 106 },
                { id: 'w2', d: 'M 204 200 L 204 228', style: 'warn' },
                { id: 'w3', d: 'M 606 200 L 606 228', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-4-4-mn-arc',
        unit: '4-4',
        title: 'M:N 관계 해소(교차 엔터티) & 배타적(Arc) 관계 설계',
        subtitle: '논리 모델링의 필수 관문인 다대다(M:N) 해소 공식과 상호 배타적 부모를 표현하는 Arc 패턴',
        tags: [
          { text: 'M:N 해소', tone: 'blue' },
          { text: '배타적(Arc)', tone: 'violet' }
        ],
        goals: [
          '개념 모델의 M:N 관계를 물리 DB에 구현할 수 없는 이유와 교차(연관/행위) 엔터티를 통한 1:N + N:1 해소 공식 숙지',
          '교차 엔터티의 PK 설계 패턴(양 부모 PK 복합식별자 vs 동일 쌍 다중 발생 시 순번/일시 추가 또는 인조키)',
          '배타적 관계(Exclusive OR / Arc)의 의미, 표기법, 그리고 물리 구현 2가지(개별 FK 컬럼 vs 구분코드+통합ID) 비교'
        ],
        legend: [
          { kind: 'bad', label: '미해소 M:N (물리 불가)' },
          { kind: 'ok', label: '교차 엔터티 (1:N · N:1)' },
          { kind: 'meta', label: '배타적 Arc 제약' }
        ],
        steps: [
          {
            short: 'M:N 해소와 교차 엔터티 PK 설계',
            badge: '실기 필수 100%',
            badgeTone: 'blue',
            title: 'M:N은 관계형 DB에 넣을 수 없습니다: 가운데 "교차 엔터티"를 세워 1:N과 N:1 두 개로 쪼갭니다',
            body: '<p>개념 모델에서는 <code>[학생] M &gt;──&lt; N [과목]</code>이나 <code>[주문] M &gt;──&lt; N [상품]</code>처럼 다대다(M:N) 관계를 그릴 수 있습니다. 하지만 논리·물리 모델링 단계에서는 M:N을 그대로 테이블로 만들 수 없으므로, 반드시 가운데에 <span class="term">교차 엔터티(Associative / Intersection Entity)</span>를 신설해 <code>[학생] 1 ──&lt; N [수강신청] &gt;── 1 [과목]</code>처럼 <b>두 개의 1:N 관계로 해소</b>해야 합니다.</p><p>이때 실기에서 당락을 가르는 디테일은 <b>"같은 쌍이 여러 번 발생할 수 있는가?"</b>입니다. 만약 한 학생이 같은 과목을 재수강할 수 있다면 <code>(학번, 과목코드)</code>만으로는 PK 중복이 발생하므로 반드시 <b><code>수강학기</code> 또는 <code>수강일련번호</code>를 PK에 추가</b>하거나 별도 인조키를 두어야 합니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실기 만점 디테일: 교차 엔터티에 "관계 고유 속성"과 "다중 발생 키"를 놓치지 마라!',
              text: '[주문]과 [상품] 사이의 [주문상세]에는 "주문수량", "판매단가" 같은 관계 고유 속성이 들어갑니다. 또한 같은 주문 안에서 같은 상품을 옵션만 달리해 2번 담거나, 같은 학생이 같은 과목을 재수강할 수 있다면 양 부모 PK 외에 순번/학기 속성을 반드시 추가해야 합니다!'
            },
            glossary: [
              {
                term: '교차 엔터티 (Intersection / Associative Entity)',
                easy: 'M:N 관계를 해소하기 위해 두 부모 엔터티 사이에 신설하는 중간 엔터티(예: 수강신청, 주문상세, 대출내역)입니다.',
                analogy: '"고객"과 "상품"이 만나는 실제 거래 영수증 항목인 "주문상세"가 바로 교차 엔터티입니다.',
                examTip: '논리 데이터 모델에 M:N 관계가 단 하나라도 남아 있으면 실기에서 큰 감점 요인이 됩니다.'
              },
              {
                term: '관계 고유 속성 (Intersection Attribute)',
                easy: '부모 어느 한쪽에도 속할 수 없고, 두 부모가 만났을 때 비로소 생겨나는 속성(예: 수강성적, 주문수량, 출고단가)입니다.',
                analogy: '학생 성적은 학생만 봐도, 과목만 봐도 알 수 없고 "특정 학생 × 특정 과목 = 수강"에서만 결정됩니다.',
                examTip: '지문에서 "A와 B가 만날 때 발생하는 수량·점수·일자"가 보이면 100% M:N 해소 교차 엔터티의 신호입니다.'
              }
            ],
            changes: [
              { type: 'del', text: 'M:N 직접 연결 제거 (관계형 DB 테이블 구현 불가)' },
              { type: 'add', text: '교차 엔터티 신설(1:N + N:1) + 관계 고유 속성 + 재발생 시 순번/일자 PK 보강' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 1장 M:N 관계의 해소',
            hud: [
              { label: '해소 공식', value: 'M:N → 1:N + 교차 + N:1', level: 'good' },
              { label: '재발생 체크', value: '순번/학기/일시 PK 추가', level: 'warn' },
              { label: '고유 속성', value: '수량·단가·성적 등 배치', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 36, w: 764, h: 98, tone: 'red', title: '해소 전 (개념 모델): [학생] M >────< N [과목] — 논리/물리 구현 불가!', sub: '성적·수강학기를 어디에 넣을 수도 없고 다중값 발생', badge: 'BEFORE', badgeTone: 'red', lines: ['• 학생 테이블에 과목1, 과목2, 과목3... 넣으면 제1정규형(1NF) 심각 위반!'] },
                { id: 'p1', x: 24, y: 176, w: 204, h: 208, tone: 'blue', title: '학생 (부모 1)', sub: '기본 엔터티', badge: '1', badgeTone: 'blue', lines: ['• # 학번 (PK)', '• * 학생명', '• * 학과코드'] },
                { id: 'mid', x: 274, y: 164, w: 272, h: 224, tone: 'green', pulse: true, title: '수강신청 (교차 엔터티)', sub: 'M:N 해소 · 관계 고유 속성 보유', badge: 'MANY (N)', badgeTone: 'green', lines: ['• # 학번 (PK, FK)', '• # 과목코드 (PK, FK)', '• # 수강학기 (PK ← 재수강 대비!)', '• * 수강신청일자', '• o 취득성적 (관계 고유 속성)'] },
                { id: 'p2', x: 590, y: 176, w: 198, h: 208, tone: 'blue', title: '과목 (부모 2)', sub: '기본 엔터티', badge: '1', badgeTone: 'blue', lines: ['• # 과목코드 (PK)', '• * 과목명', '• * 학점'] }
              ],
              wires: [
                { id: 'w1', d: 'M 228 278 L 274 278', style: 'ok', label: '1:N 식별', labelX: 251, labelY: 264 },
                { id: 'w2', d: 'M 590 278 L 546 278', style: 'ok', label: '1:N 식별', labelX: 568, labelY: 264 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: '배타적(Arc) 관계 설계와 물리 구현',
            badge: '고득점 핵심',
            badgeTone: 'violet',
            title: '하나의 자식이 여러 부모 중 "오직 하나(XOR)"와만 관계를 맺을 때 아크(Arc) 호선으로 묶습니다',
            body: '<p>예를 들어 <code>결제</code> 엔터티가 <code>신용카드</code> 또는 <code>계좌이체</code> 중 반드시 한쪽하고만 연결되거나, <code>계약</code>의 당사자가 <code>개인고객</code> 또는 <code>법인고객</code> 중 오직 하나일 때, 이 상호 배타적(Exclusive OR) 제약을 ERD에서 관계선들을 둥근 호(Arc)로 가로질러 묶어 표현하는 것이 <span class="term">배타적 관계(Arc Relationship)</span>입니다.</p><p>배타적 관계에 참여하는 부모 FK들은 논리적으로 <b>각각은 Optional(NULL 허용)</b>이면서, <b>둘 중 정확히 하나만 값이 존재해야 한다(XOR)</b>는 제약이 걸립니다. 물리 DB로 구현할 때는 ① <b>분리 FK 방식</b>(<code>개인고객ID</code>, <code>법인고객ID</code> 컬럼 2개를 두고 DB FK 제약 + CHECK 제약 적용)과 ② <b>통합 FK 방식</b>(<code>당사자구분코드</code> + <code>당사자ID</code> 2컬럼으로 통합 — 컬럼 절감, 단 물리 FK 제약 불가) 중 선택합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험장 필수 판별: Arc 관계의 각 개별 관계선은 왜 Optional(선택)인가?',
              text: '만약 [계약]의 개인고객ID와 법인고객ID를 둘 다 필수(NOT NULL)로 그리면 "한 계약이 개인이면서 동시에 법인이어야 한다(AND)"는 모순이 됩니다! Arc로 묶인 각 부모 방향은 반드시 "개별적으로는 Optional(O), 묶음 전체로는 XOR(택1)"이어야 합니다.'
            },
            glossary: [
              {
                term: '배타적 관계 (Arc / Exclusive OR Relationship)',
                easy: '한 엔터티가 2개 이상의 부모 엔터티 중 단 하나와만 배타적으로(동시 연결 불가) 관계를 맺는 제약 구조입니다.',
                analogy: '기차표 예매자가 "개인 회원"이거나 "법인 고객" 중 딱 한쪽 자격으로만 예약할 수 있는 규칙입니다.',
                examTip: 'DAP 실기 금융·공공 시나리오에서 단골로 출제됩니다. 관계선 2개 이상을 호(Arc)로 연결하고 각 관계는 점선/선택으로 그리세요.'
              },
              {
                term: '분리 FK vs 통합 FK (Arc 물리 구현)',
                easy: 'Arc 부모마다 별도 FK 컬럼을 두는 것이 분리 FK, 구분코드+ID 한 쌍으로 합치는 것이 통합 FK 방식입니다.',
                analogy: '서류에 "주민번호 칸 / 사업자번호 칸"을 따로 두면 분리 FK, "구분(개인/법인) 체크박스 + 번호 칸 1개"로 두면 통합 FK입니다.',
                examTip: '분리 FK는 DBMS가 FK 참조무결성을 보장하지만 NULL 컬럼이 늘고, 통합 FK는 확장성이 좋지만 물리 FK를 못 겁니다.'
              }
            ],
            changes: [
              { type: 'add', text: '논리 표기: 2개 이상 부모 관계선을 Arc(호)로 묶고 개별 관계선은 Optional(선택) 지정' },
              { type: 'add', text: '물리 구현: 분리 FK(물리 FK 보장 + CHECK) vs 통합 FK(구분코드+ID, 확장성 우수)' }
            ],
            paper: '<b>핵심 참고:</b> Richard Barker (1990), CASE*Method — Exclusive Arcs / K-DATA 4과목 배타적 관계',
            hud: [
              { label: '논리 의미', value: 'XOR (둘 중 오직 하나)', level: 'good' },
              { label: '개별 선택성', value: '반드시 Optional (NULL 허용)', level: 'warn' },
              { label: '물리 선택', value: '분리 FK vs 구분코드+통합ID', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'pa', x: 24, y: 38, w: 224, h: 148, tone: 'blue', title: '개인고객 (부모 A)', sub: 'PK: 개인고객번호', badge: 'OPTION A', badgeTone: 'blue', lines: ['• 개인고객번호 (PK)', '• 성명, 생년월일'] },
                { id: 'pb', x: 24, y: 236, w: 224, h: 148, tone: 'blue', title: '법인고객 (부모 B)', sub: 'PK: 법인고객번호', badge: 'OPTION B', badgeTone: 'blue', lines: ['• 법인고객번호 (PK)', '• 법인명, 사업자번호'] },
                { id: 'arc', x: 292, y: 108, w: 204, h: 204, tone: 'violet', pulse: true, title: '배타적 관계 (Arc)', sub: 'Exclusive OR 제약', badge: 'XOR ARC', badgeTone: 'violet', lines: ['• 개인 XOR 법인 (택 1)', '• 각 개별 선 = Optional', '• 동시 값 입력 금지', '• 동시 NULL 입력 금지'] },
                { id: 'imp1', x: 536, y: 38, w: 252, h: 158, tone: 'green', title: '물리 구현 1: 분리 FK', sub: '계약(개인ID, 법인ID)', badge: 'FK SAFE', badgeTone: 'green', lines: ['• 장점: DBMS 물리 FK 보장', '• CHECK((A IS NOT NULL) XOR B)', '• 단점: 부모 추가 시 컬럼 증가'] },
                { id: 'imp2', x: 536, y: 226, w: 252, h: 158, tone: 'amber', title: '물리 구현 2: 통합 FK', sub: '계약(고객구분CD, 고객ID)', badge: 'FLEXIBLE', badgeTone: 'amber', lines: ['• 장점: NULL 없음 · 확장성 최고', '• 단점: 물리 FK 제약 설정 불가', '• 앱/트리거로 무결성 검증 필수'] }
              ],
              wires: [
                { id: 'w1', d: 'M 248 112 L 292 178', style: 'ok', label: 'Optional', labelX: 270, labelY: 132 },
                { id: 'w2', d: 'M 248 310 L 292 242', style: 'ok', label: 'Optional', labelX: 270, labelY: 290 },
                { id: 'w3', d: 'M 496 172 L 536 117', style: 'ok' },
                { id: 'w4', d: 'M 496 248 L 536 305', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'warn', count: 1, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'dap-m5',
    code: 'Stage 5',
    title: '[4과목 심화] 정규화 · 이력관리 · 슈퍼/서브타입',
    color: '#9333ea',
    lessons: [
      {
        id: 'dap-5-1-normalization',
        unit: '5-1',
        title: '함수적 종속성(FD) & 제1·2·3·BCNF·4·5정규화 완전 정복',
        subtitle: '이상현상(삽입·갱신·삭제)을 수학적으로 뿌리 뽑는 정규화 사다리 완전 해부',
        tags: [
          { text: '정규화 1NF~5NF', tone: 'violet' },
          { text: 'BCNF·FD', tone: 'mint' }
        ],
        goals: [
          '데이터 중복이 일으키는 3대 이상현상(삽입·갱신·삭제 이상)과 함수적 종속성(X → Y) 직관 파악',
          '1NF(원자값) → 2NF(부분 종속 제거) → 3NF(이행 종속 제거) → BCNF(모든 결정자가 후보키) 분해 원리 완벽 숙지',
          '다치 종속(4NF)과 조인 종속(5NF)의 개념, 그리고 정규화가 성능에 미치는 진짜 영향(입력↑ · 조회 선별적) 이해'
        ],
        legend: [
          { kind: 'bad', label: '이상현상 · 비정규화' },
          { kind: 'meta', label: '함수적 종속 분해' },
          { kind: 'ok', label: '무손실 정규형 달성' }
        ],
        steps: [
          {
            short: '1NF · 2NF · 3NF 핵심 분해',
            badge: '필기·실기 1순위',
            badgeTone: 'violet',
            title: '"키는 오직 키에, 전체 키에, 오로지 키에만 종속되어야 한다" — 1·2·3정규화 한 줄 공식!',
            body: '<p><span class="term">정규화(Normalization)</span>는 데이터 중복을 제거해 <b>삽입 이상</b>(불필요 정보 없이 못 넣음), <b>갱신 이상</b>(일부만 수정돼 불일치), <b>삭제 이상</b>(하나 지우려다 다른 중요 정보까지 날아감)을 원천 차단하는 무손실 분해 기법입니다. 핵심 개념인 <span class="term">함수적 종속성(X → Y)</span>은 "X(결정자) 값을 알면 Y(종속자) 값이 유일하게 결정된다"는 뜻입니다.</p><p>① <b>1NF(제1정규형)</b>: 모든 속성 값은 <b>원자값</b>이어야 하며 반복 그룹(예: 상품1, 상품2, 상품3)을 제거합니다.<br/>② <b>2NF(제2정규형)</b>: 복합 PK 중 일부에만 종속되는 <b>부분 함수 종속 제거</b>(예: PK가 <code>주문번호+상품코드</code>인데 <code>상품명</code>은 <code>상품코드</code>에만 종속 → 상품 분리).<br/>③ <b>3NF(제3정규형)</b>: PK가 아닌 일반 속성이 다른 일반 속성을 결정하는 <b>이행 함수 종속(A → B → C) 제거</b>(예: <code>주문번호 → 고객ID → 고객등급</code> → 고객 분리).</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '유명한 영문 암기구절 (William Kent): The Key, The Whole Key, and Nothing But The Key!',
              text: '1NF = The Key(원자값과 키 존재), 2NF = The Whole Key(복합키 전체에 완전 종속 — 단일 PK면 자동 2NF!), 3NF = Nothing But The Key(키가 아닌 속성 거쳐 이행 종속 금지).'
            },
            glossary: [
              {
                term: '함수적 종속성 (Functional Dependency, X → Y)',
                easy: '어떤 속성 X(결정자)의 값이 정해지면 다른 속성 Y(종속자)의 값이 반드시 하나로 유일하게 결정되는 관계입니다.',
                analogy: '학번(X)을 알면 학생이름(Y)과 소속학과(Y)가 딱 하나로 정해지지만, 학과를 안다고 학번이 하나로 정해지지는 않습니다.',
                examTip: '복합키가 아닌 "단일 속성 PK"를 가진 테이블은 부분 함수 종속이 원천 불가능하므로 1NF만 만족하면 자동으로 2NF입니다!'
              },
              {
                term: '이상현상 (Anomaly: 삽입 · 갱신 · 삭제)',
                easy: '정규화되지 않은 테이블에 중복 데이터가 섞여 있어 INSERT·UPDATE·DELETE 시 데이터 무결성이 망가지는 부작용입니다.',
                analogy: '주문표에 고객 주소를 매번 적어두면 ① 주문 안 한 신규 고객 등록 불가(삽입) ② 이사 시 일부만 변경(갱신) ③ 주문 취소 시 고객정보까지 증발(삭제)합니다.',
                examTip: 'Lab 1 시뮬레이터에서 비정규 → 1NF → 2NF → 3NF → BCNF 단계별로 이상현상이 사라지는 과정을 직접 체험하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '1NF: 반복 그룹·다중값 제거(원자값) → 2NF: 복합키 부분 종속 제거' },
              { type: 'add', text: '3NF: 일반속성 간 이행 종속(PK → X → Y) 제거로 3대 이상현상 차단' }
            ],
            paper: '<b>핵심 참고:</b> E. F. Codd (1970), "A Relational Model of Data for Large Shared Data Banks", CACM / K-DATA 4과목 2장',
            hud: [
              { label: '1NF 핵심', value: '원자값 (반복그룹 제거)', level: 'good' },
              { label: '2NF 핵심', value: '부분 함수 종속 제거', level: 'good' },
              { label: '3NF 핵심', value: '이행 함수 종속 제거', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'unf', x: 24, y: 108, w: 168, h: 202, tone: 'red', title: '비정규 (UNF)', sub: '반복그룹 · 중복 투성이', badge: 'ANOMALY', badgeTone: 'red', lines: ['• 주문번호, 고객ID, 등급', '• [상품1, 수량1, 상품2...]', '• 삽입·갱신·삭제 이상 폭발'] },
                { id: 'nf1', x: 222, y: 108, w: 170, h: 202, tone: 'amber', title: '1NF (원자값)', sub: '반복그룹 행 분리', badge: '1NF', badgeTone: 'amber', lines: ['• PK: (주문번호, 상품CD)', '• 모든 칸에 단일 원자값', '• 잔존: 상품CD → 상품명', '  (부분 종속 존재!)'] },
                { id: 'nf2', x: 422, y: 108, w: 170, h: 202, tone: 'blue', pulse: true, title: '2NF (완전 종속)', sub: '부분 종속 제거', badge: '2NF', badgeTone: 'blue', lines: ['• [상품(상품CD, 상품명)] 분리', '• [주문상세(주문,상품,수량)]', '• 잔존: 주문→고객ID→등급', '  (이행 종속 존재!)'] },
                { id: 'nf3', x: 622, y: 108, w: 168, h: 202, tone: 'green', pulse: true, title: '3NF (이행 제거)', sub: '비키 결정자 분리', badge: '3NF', badgeTone: 'green', lines: ['• [고객(고객ID, 등급)] 분리', '• [주문(주문번호, 고객ID)]', '• [주문상세] + [상품]', '• 실무·실기 표준 완료!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 209 L 222 209', style: 'warn', label: '원자화', labelX: 207, labelY: 195 },
                { id: 'w2', d: 'M 392 209 L 422 209', style: 'normal', label: '부분분리', labelX: 407, labelY: 195 },
                { id: 'w3', d: 'M 592 209 L 622 209', style: 'ok', label: '이행분리', labelX: 607, labelY: 195 }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'BCNF · 4NF · 5NF와 성능 진실',
            badge: '심화 정규형',
            badgeTone: 'green',
            title: 'BCNF는 "후보키가 아닌 결정자"를 제거하고, 4NF는 "다치 종속", 5NF는 "조인 종속"을 제거합니다',
            body: '<p>3NF를 만족해도 이상현상이 남는 특이 케이스가 있습니다. 예를 들어 <code>[학생, 과목, 담당교수]</code> 테이블에서 PK는 <code>(학생, 과목)</code>인데, "한 교수는 오직 한 과목만 가르친다"는 규칙(<code>담당교수 → 과목</code>)이 있다면 <b>일반 속성(담당교수)이 기본키의 일부(과목)를 결정</b>하게 됩니다. 이를 해결해 <b>"모든 결정자가 후보키가 되도록"</b> 분해하는 것이 <span class="term">BCNF(Boyce-Codd 정규형)</span>입니다.</p><p>그 위에는 한 속성에 대해 독립된 두 다중값이 곱집합으로 중복되는 <b>다치 종속(MVD: A →→ B)</b>을 제거하는 <b>4NF</b>, 세 개 이상의 테이블로 분해했다가 자연 조인할 때 가짜 행이 생기지 않는 <b>조인 종속(JD)</b>을 해소하는 <b>5NF</b>가 있습니다. 또한 시험 단골로 <b>"정규화하면 조회가 무조건 느려진다"는 오해</b>를 조심하세요: 테이블이 작아져 캐시 적중률이 올라가고 단일 테이블 스캔은 오히려 빨라지며, 입력/수정/삭제 성능은 대폭 향상됩니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '정규화 사다리 5단 암기: 두(1) 부(2) 이(3) 결(BCNF) 다(4) 조(5)!',
              text: '1NF(도메인 원자값) → 2NF(부분 종속 제거) → 3NF(이행 종속 제거) → BCNF(결정자이면서 후보키 아닌 것 제거) → 4NF(다치 종속 제거) → 5NF(조인 종속 제거). "두부이결다조" 6글자로 시험장 100% 방어!'
            },
            glossary: [
              {
                term: 'BCNF (Boyce-Codd Normal Form)',
                easy: '3NF를 강화한 정규형으로, 테이블 안의 모든 결정자(X → Y에서 X)가 반드시 후보키(Candidate Key)여야 한다는 조건입니다.',
                analogy: '회사에서 결재 도장을 찍는 사람(결정자)은 예외 없이 공식 팀장 이상(후보키)이어야 한다는 엄격한 권한 규칙입니다.',
                examTip: '대표 예제는 "학생-과목-교수(교수는 한 과목만 담당: 교수→과목)"이며, (학생, 교수)와 (교수, 과목)으로 분해합니다.'
              },
              {
                term: '다치 종속 (MVD, 4NF) vs 조인 종속 (JD, 5NF)',
                easy: '4NF는 서로 무관한 1:N 속성 둘(예: 사원의 보유자격증과 구사언어)이 한 테이블에 곱해져 중복되는 현상을 분리하고, 5NF는 3원 조인 분해 시 무손실을 보장합니다.',
                analogy: '자격증 3개와 언어 2개를 가진 사원을 한 표에 쓰면 3×2=6행이 생기는데, 두 표로 쪼개면 3+2=5행으로 깔끔해지는 것이 4NF입니다.',
                examTip: '4NF = 다치 종속(Multi-Valued Dependency), 5NF = 조인 종속(Join Dependency / PJNF) 매칭은 필기 단골입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'BCNF: 비후보키 결정자 제거(예: 교수→과목) → 4NF: 다치종속(MVD) → 5NF: 조인종속(JD)' },
              { type: 'add', text: '정규화 성능 진실: DML(INSERT/UPDATE/DELETE) 무조건 향상 · SELECT는 조인 증가 vs 블록 축소 트레이드오프' }
            ],
            paper: '<b>핵심 참고:</b> C. J. Date (2003), An Introduction to Database Systems — Normalization (BCNF, 4NF, 5NF)',
            hud: [
              { label: 'BCNF 조건', value: '모든 결정자 = 후보키', level: 'good' },
              { label: '4NF / 5NF', value: '다치종속 / 조인종속 제거', level: 'neutral' },
              { label: '암기 키워드', value: '두-부-이-결-다-조', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bcnf', x: 24, y: 38, w: 360, h: 162, tone: 'violet', pulse: true, title: 'BCNF 예제: (학생, 과목, 교수)', sub: '규칙: 한 교수는 1과목만 강의 (교수 → 과목)', badge: 'BCNF', badgeTone: 'violet', lines: ['• 문제: 결정자 "교수"가 후보키가 아님!', '• 3NF는 만족하지만 교수 삭제 시 과목정보 유실', '• 분해: [수강(학생, 교수)] + [강의(교수, 과목)]', '• 결과: 모든 결정자가 후보키 달성!'] },
                { id: 'nf45', x: 424, y: 38, w: 364, h: 162, tone: 'blue', title: '4NF (다치종속) & 5NF (조인종속)', sub: '독립 다중값 곱집합 제거 & 3원 분해', badge: '4NF · 5NF', badgeTone: 'blue', lines: ['• 4NF 전: 사원(사번, 자격증, 언어) → M×N 행 폭발', '• 4NF 후: [사원자격증] + [사원언어] 분리 (M+N 행)', '• 5NF(PJNF): 3개 이상 릴레이션 무손실 조인 분해'] },
                { id: 'perf', x: 24, y: 228, w: 764, h: 158, tone: 'green', title: '정규화와 데이터베이스 성능의 진실 (필기 단골 함정 타파)', sub: '"정규화 = 느림"은 틀린 상식! I/O 블록 수와 DML 성능을 구분해야 함', badge: 'PERFORMANCE', badgeTone: 'green', lines: ['• [입력/수정/삭제(DML)]: 중복 테이블이 없으므로 락 경합과 갱신량이 줄어 성능이 확실히 빨라짐!', '• [단일 테이블 조회]: 불필요 컬럼이 빠져 행 길이가 줄어드므로 1블록에 더 많은 행이 담겨 I/O가 오히려 감소!', '• [다중 테이블 조회]: 조인이 늘어날 수 있으나, PK/FK 인덱스로 고속 조인 가능 → 검증 후에만 제한적 반정규화!' ] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 119 L 424 119', style: 'normal' },
                { id: 'w2', d: 'M 204 200 L 204 228', style: 'ok' },
                { id: 'w3', d: 'M 606 200 L 606 228', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-5-2-history-modeling',
        unit: '5-2',
        title: '이력 데이터 모델링: 선분이력 vs 점이력 · 최종상태 분리',
        subtitle: '"2024년 5월 10일 당시 이 상품 가격과 고객 등급은?" 시점 조회(Point-in-Time)를 정복하는 이력 설계 패턴',
        tags: [
          { text: '선분이력·점이력', tone: 'violet' },
          { text: '실기 단골', tone: 'mint' }
        ],
        goals: [
          '발생이력(이벤트 로그), 변경이력(속성 값 변화), 진행이력(단계 전이) 3대 이력 유형 구분',
          '점이력(유효시작일자 1개)과 선분이력(유효시작일자 + 유효종료일자 2개)의 PK 설계·조회 SQL·갱신 부하 비교',
          '마스터(최종상태) 테이블과 이력 테이블을 분리·통합할 때의 선택 기준과 정합성 관리 방법 습득'
        ],
        legend: [
          { kind: 'warn', label: '점이력 (서브쿼리·입력 간단)' },
          { kind: 'ok', label: '선분이력 (BETWEEN 고속 조회)' },
          { kind: 'meta', label: '최종상태 분리 전략' }
        ],
        steps: [
          {
            short: '점이력 vs 선분이력 완벽 해부',
            badge: 'DAP 킬러 주제',
            badgeTone: 'violet',
            title: '점이력은 "시작일"만 적어 INSERT가 단순하고, 선분이력은 "시작~종료일"을 닫아 BETWEEN 조회가 압도적으로 빠릅니다',
            body: '<p>비즈니스에서는 상품 단가, 고객 등급, 환율, 보험 요율처럼 시간에 따라 값이 바뀌는 데이터를 과거 특정 시점 기준으로 정확히 복원해야 합니다. 이때 대표 이력 설계 방식이 <b>점이력</b>과 <b>선분이력</b>입니다.</p><p>① <span class="term">점이력(Point History)</span>: 변경이 발생한 시점(<code>유효시작일자</code>) 하나만 PK에 포함해 INSERT합니다. 입력 시 기존 행을 수정할 필요가 없어 <b>DML이 매우 단순</b>하지만, "특정일(2025-05-10) 기준 단가"를 찾으려면 <code>MAX(유효시작일자) &lt;= \'20250510\'</code> 서브쿼리를 타야 해 <b>대량 조인 조회가 복잡·느립니다</b>.<br/>② <span class="term">선분이력(Line / Period History)</span>: <code>유효시작일자</code>와 <code>유효종료일자</code>(최종 행은 <code>99991231</code>)로 구간을 관리합니다. 신규 변경 시 <b>직전 행의 종료일을 UPDATE하고 새 행을 INSERT</b>해야 해 입력은 까다롭지만, 특정 시점 조회가 단순 <code>:기준일 BETWEEN 시작일 AND 종료일</code>로 끝나고 <b>현재값 조회는 <code>종료일 = \'99991231\'</code> 단 한 줄</b>로 초고속 처리됩니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '선분이력 PK 설계 황금 팁: 유효종료일자를 PK에 넣으면 왜 유리한가?',
              text: 'PK를 (상품코드, 유효종료일자, 유효시작일자) 순으로 잡으면, 가장 빈번한 "현재 유효 단가 조회(WHERE 상품코드 = :1 AND 유효종료일자 = \'99991231\')"가 등치(=) 조건으로 PK 인덱스를 정확히 타서 1블록 만에 초고속 조회됩니다! 단, 종료일 UPDATE가 수반됨을 인지하세요.'
            },
            glossary: [
              {
                term: '선분이력 (Line / Effective Period History)',
                easy: '데이터의 유효 기간을 "유효시작일자 ~ 유효종료일자(최종 99991231)"의 연속된 선분으로 저장해 시점 조회를 BETWEEN 한 줄로 처리하는 이력 모델입니다.',
                analogy: '이사 기록을 "2020.01~2022.05 서울, 2022.06~9999.12 부산"처럼 빈틈없는 기간 막대로 적어두는 방식입니다.',
                examTip: '선분 간 겹침(Overlap)이나 공백(Gap)이 없도록 직전 행 종료일 UPDATE + 신규 행 INSERT를 단일 트랜잭션으로 묶어야 합니다.'
              },
              {
                term: '점이력 (Point / Event Date History)',
                easy: '변경이 발생한 기준일자(시작일시) 한 점만 기록하고, 종료 시점은 다음 변경 이력 행의 시작일로 암묵 계산하는 방식입니다.',
                analogy: '통장 거래내역처럼 "3/1 잔액 100만, 3/15 잔액 120만" 발생 시점만 한 줄씩 추가하는 방식입니다.',
                examTip: '입력 빈도가 매우 높거나(초당 수천 건) 과거 시점 조인이 드물면 점이력, 시점 조인·현재값 조회가 압도적이면 선분이력이 유리합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '점이력: PK(ID, 시작일자) · INSERT만 수행(쓰기↑) vs 시점 조회 시 MAX 서브쿼리(읽기↓)' },
              { type: 'add', text: '선분이력: 시작~종료일자(99991231) · 직전행 UPDATE 필요(쓰기↓) vs BETWEEN/등치 초고속(읽기↑)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 2장 이력 데이터 모델링',
            hud: [
              { label: '점이력 강점', value: 'INSERT 전용 · 락 경합 최소', level: 'neutral' },
              { label: '선분이력 강점', value: 'BETWEEN & 99991231 고속 조회', level: 'good' },
              { label: '실험실 연계', value: 'Lab 3에서 비용·성능 비교!', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pt', x: 24, y: 38, w: 360, h: 196, tone: 'amber', title: '점이력 (Point History)', sub: 'PK: (상품CD, 변경일자)', badge: 'POINT', badgeTone: 'amber', lines: ['• P01 | 20240101 | 10,000원', '• P01 | 20240601 | 12,000원', '• 장점: 신규 입력 시 기존 행 UPDATE 불필요', '• 단점: 20240510 단가 조회에 MAX 서브쿼리 필수!'] },
                { id: 'ln', x: 424, y: 38, w: 364, h: 196, tone: 'green', pulse: true, title: '선분이력 (Line History)', sub: '유효시작일자 ~ 유효종료일자(99991231)', badge: 'LINE', badgeTone: 'green', lines: ['• P01 | 20240101 ~ 20240531 | 10,000원', '• P01 | 20240601 ~ 99991231 | 12,000원', '• 장점: :dt BETWEEN 시작 AND 종료 1줄 고속!', '• 단점: 변경 시 직전 행 종료일 UPDATE + INSERT'] },
                { id: 'sel', x: 24, y: 262, w: 764, h: 126, tone: 'violet', title: '선분이력 무결성 2대 원칙 (실무·실기 필수 검증)', sub: '선분이 깨지면 시점 조회 시 0건 또는 2건(중복 Fan-out) 장애 발생!', badge: 'INTEGRITY', badgeTone: 'violet', lines: ['• ① 연속성(No Gap): 이전 종료일 + 1일 = 다음 시작일 (예: 05/31 종료 → 06/01 시작)', '• ② 비중첩(No Overlap): 동일 키에 같은 날짜가 두 선분에 겹치면 조인 시 매출 2배 뻥튀기 장애 발생!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 136 L 424 136', style: 'ok', label: '조회 혁신', labelX: 404, labelY: 122 },
                { id: 'w2', d: 'M 606 234 L 606 262', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '최종상태 분리 vs 통합 전략',
            badge: '이력 아키텍처',
            badgeTone: 'blue',
            title: '최종상태(마스터)와 이력을 분리할지, 이력 테이블 하나에 통합할지는 "현재값 조회 비중"이 결정합니다',
            body: '<p>이력을 설계할 때 두 번째로 마주하는 선택은 <b>① 마스터(최종상태) + 이력 분리 모델</b>(예: <code>상품</code> 마스터에 현재단가를 두고 <code>상품단가이력</code> 테이블을 별도 유지)과 <b>② 이력 통합 모델</b>(마스터에 단가 없이 <code>상품단가이력</code>의 <code>99991231</code> 행이 곧 현재단가)입니다.</p><p><b>분리 모델</b>은 전체 조회의 95% 이상이 "현재 정보"이고 이력 건수가 수백 배 누적될 때 마스터 테이블을 가볍게 유지해 조회 성능이 매우 뛰어납니다(단, 마스터 UPDATE + 이력 INSERT 동기화 필요). 반대로 <b>통합 모델</b>은 이력 건수가 적당하고 데이터 중복 없이 단일 원천(SSOT)의 완벽한 정합성을 원할 때 채택합니다. 또한 변경되는 속성만 따로 떼어내는 <b>속성 단위 이력 분리</b>로 변경이 잦지 않은 속성들의 불필요한 복사를 막습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실기 고득점 팁: "특정 속성만 이력 관리" vs "전체 엔터티 이력 관리"',
              text: '고객 엔터티에 컬럼이 30개 있는데 그중 "고객등급"만 월별 변경 이력을 관리하라고 지문에 나오면, 30개 컬럼을 통째로 이력에 복사하지 말고 [고객] 1 ──< N [고객등급이력(고객ID, 유효시작일, 유효종료일, 등급코드)]처럼 변경 대상 속성만 깔끔히 분리하세요!'
            },
            glossary: [
              {
                term: '최종상태 분리 모델 (Master + History)',
                easy: '현재 유효한 최신 상태만 담는 마스터 테이블과 과거 변경 기록을 누적하는 이력 테이블을 별도로 두는 설계입니다.',
                analogy: '책상 위에 현재 쓰이는 최신 계약서 1장(마스터)만 올려두고, 지난 수정본들은 뒤쪽 서류철(이력)에 보관하는 방식입니다.',
                examTip: '현재값 조회 성능은 최상이나, 마스터와 이력의 최신 행이 불일치하지 않도록 트랜잭션 동기화가 필수입니다.'
              },
              {
                term: '발생 · 변경 · 진행 이력',
                easy: '발생이력은 매번 새 이벤트가 쌓이는 것(거래내역), 변경이력은 속성 값의 변화(등급변경), 진행이력은 상태 전이 단계(접수→심사→승인)를 추적합니다.',
                analogy: '카드 결제 내역(발생), 주소 변경 기록(변경), 택배 집화→간선상차→배달완료 단계 기록(진행)입니다.',
                examTip: '진행이력은 각 단계별 처리일시·담당자를 행으로 쌓거나(유연성↑), 고정 소수 단계라면 컬럼으로 두기도 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '최종상태 분리: 현재값 조회 95%+ & 대량 이력 누적 시 마스터 경량화' },
              { type: 'add', text: '변경 속성 단위 분리: 30개 중 변경되는 1~2개 속성만 별도 이력 엔터티 추출' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 2장 이력 관리 유형과 분리 기준',
            hud: [
              { label: '분리 모델 적합', value: '현재조회 압도적 · 이력 대용량', level: 'good' },
              { label: '통합 모델 적합', value: '중복 제거 · 이력 소량', level: 'neutral' },
              { label: '핵심 원칙', value: '변경 속성만 선별 분리', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 38, w: 360, h: 162, tone: 'blue', pulse: true, title: '전략 A: 최종상태(마스터) + 이력 분리', sub: '[고객(현재등급)] 1 ──< N [고객등급이력]', badge: 'SEPARATE', badgeTone: 'blue', lines: ['• 마스터: 100만 건(최신 상태만 · 초경량)', '• 이력: 5,000만 건(과거 전체 누적)', '• 장점: 현재 등급 조회 시 마스터 1건 즉시 스캔', '• 주의: 변경 시 마스터 UPDATE + 이력 INSERT 동시 처리'] },
                { id: 'm2', x: 424, y: 38, w: 364, h: 162, tone: 'violet', title: '전략 B: 선분이력 단일 통합', sub: '[고객] 1 ──< N [고객등급이력(99991231)]', badge: 'UNIFIED', badgeTone: 'violet', lines: ['• 고객 마스터에 "현재등급" 중복 컬럼 없음', '• 종료일자 = 99991231 행이 곧 최신 상태', '• 장점: 데이터 중복 0% · 완벽한 정합성', '• 주의: 현재값 조회 시 이력 테이블 조인 필요'] },
                { id: 'sub', x: 24, y: 228, w: 764, h: 158, tone: 'green', title: '실무·실기 핵심: 변경 주기가 다른 속성은 이력 엔터티를 따로 떼어낸다!', sub: '전체 컬럼 복사(Snapshot 폭증) 방지', badge: 'GRANULARITY', badgeTone: 'green', lines: ['• 나쁜 예: 고객(30개 컬럼)에서 "등급" 바뀔 때마다 30개 컬럼 전체를 이력에 복사 → 저장공간 15배 낭비!', '• 좋은 예: [고객] ──< [고객등급이력(등급)]  /  [고객] ──< [고객연락처이력(전화,주소)] 변경 주기에 맞춰 분리!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 119 L 424 119', style: 'normal', label: '선택', labelX: 404, labelY: 106 },
                { id: 'w2', d: 'M 204 200 L 204 228', style: 'ok' },
                { id: 'w3', d: 'M 606 200 L 606 228', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-5-3-super-subtype',
        unit: '5-3',
        title: '슈퍼타입 / 서브타입 모델과 물리 변환 3가지',
        subtitle: '공통 속성은 위로 모으고 차이점만 아래로 내리는 일반화/특수화와 One-to-One · Plus · Single 물리 변환 공식',
        tags: [
          { text: '슈퍼/서브타입', tone: 'violet' },
          { text: '3대 변환기법', tone: 'blue' }
        ],
        goals: [
          '슈퍼타입(공통 속성·관계)과 서브타입(고유 속성·관계)의 논리적 도출 기준 및 배타적/포괄적·완전/불완전 구분',
          '물리 변환 3대 기법(One-to-One / Plus / Single Type)의 구조, 장단점, 그리고 SQL 성능 차이 완벽 암기',
          '트랜잭션 처리 패턴(개별 처리 vs 통합 처리)과 데이터 용량에 따른 최적 물리 변환 선택 기준 숙지'
        ],
        legend: [
          { kind: 'meta', label: '슈퍼/서브 논리 계층' },
          { kind: 'ok', label: '트랜잭션 맞춤 물리 변환' },
          { kind: 'warn', label: 'NULL/조인/UNION 트레이드오프' }
        ],
        steps: [
          {
            short: '슈퍼/서브타입 논리 설계',
            badge: '일반화·특수화',
            badgeTone: 'blue',
            title: '공통점은 슈퍼타입으로 올리고, 유형별 전용 속성과 관계만 서브타입으로 내립니다',
            body: '<p>은행의 <code>개인고객</code>과 <code>법인고객</code>은 둘 다 고객번호, 고객명, 주소, 계좌 개설 관계라는 공통점을 갖지만, 개인은 <code>주민등록번호·생년월일</code>을, 법인은 <code>사업자등록번호·대표자명·설립일</code>을 고유하게 갖습니다. 이때 공통 속성과 공통 관계를 상위 <span class="term">슈퍼타입(고객)</span>으로 묶고, 차이점만 하위 <span class="term">서브타입(개인고객, 법인고객)</span>으로 분화시키는 기법이 슈퍼/서브타입 모델링입니다.</p><p>슈퍼타입에는 어떤 서브타입인지 판별하는 <b>구분자(Discriminator, 예: 고객구분코드)</b>가 들어가며, 서브타입 분할은 ① 한 인스턴스가 하나의 서브타입만 갖는 <b>배타적(Disjoint)</b> vs 여러 개 동시 가능한 <b>포괄적(Overlapping)</b>, ② 모든 슈퍼타입이 반드시 서브타입에 속하는 <b>완전(Complete)</b> vs 예외가 있는 <b>불완전(Incomplete)</b>으로 분류됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '언제 서브타입으로 나누고, 언제 단순 코드(구분코드)로 끝내나?',
              text: '유형별로 고유 속성이나 고유 관계가 전혀 없고 이름만 다르면(예: 남/여, 일반/VIP) 단순 구분코드 1개로 끝냅니다! 유형별로 서로 다른 전용 속성이 여러 개 있거나, 특정 유형만 맺는 별도 관계(예: 법인고객만 "담당임원" 관계 보유)가 있을 때 비로소 서브타입을 나눕니다.'
            },
            glossary: [
              {
                term: '슈퍼타입 / 서브타입 (Supertype / Subtype)',
                easy: '공통 속성과 관계를 가진 상위 집합(슈퍼타입) 아래에 고유 속성·관계를 가진 하위 집합(서브타입)을 계층화하는 확장 ERD 모델입니다.',
                analogy: '객체지향(OOP)의 "상속"처럼 "탈것(슈퍼)" 아래에 "승용차·트럭·오토바이(서브)"를 두는 개념입니다.',
                examTip: '슈퍼타입과 서브타입은 동일한 주식별자(PK)를 공유하는 1:1 식별 관계입니다.'
              },
              {
                term: '배타적(Disjoint) vs 포괄적(Overlapping)',
                easy: '한 인스턴스가 서브타입 중 단 하나만 될 수 있으면 배타적(개인 vs 법인), 동시에 둘 이상 될 수 있으면 포괄적(임원이면서 동시에 고객)입니다.',
                analogy: '배타적은 혈액형(A/B/O/AB 중 택1), 포괄적은 동아리 가입(축구부이면서 동시에 밴드부 가능)과 같습니다.',
                examTip: 'Barker 표기법에서는 슈퍼타입 둥근 박스 안에 서브타입 박스들을 직접 그려 넣어 배타적 분할을 표현합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '공통 속성·공통 관계 → 슈퍼타입 상승 / 유형별 고유 속성·관계 → 서브타입 분화' },
              { type: 'add', text: '구분자(Discriminator) 정의 및 배타/포괄 · 완전/불완전 제약 명시' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 2장 슈퍼/서브타입 데이터 모델',
            hud: [
              { label: '도출 기준', value: '유형별 고유 속성 · 고유 관계', level: 'good' },
              { label: 'PK 공유', value: '슈퍼·서브 동일 PK (1:1)', level: 'good' },
              { label: '필수 속성', value: '유형 구분자 (Discriminator)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'sup', x: 210, y: 34, w: 400, h: 138, tone: 'violet', pulse: true, title: '슈퍼타입: 고객 (PARTY / CUSTOMER)', sub: '공통 속성 + 공통 관계 (주문·상담)', badge: 'SUPERTYPE', badgeTone: 'violet', lines: ['• # 고객번호 (PK)', '• * 고객구분코드 (구분자: 개인/법인)', '• * 고객명, 주소, 가입일자'] },
                { id: 'sub1', x: 54, y: 222, w: 320, h: 164, tone: 'blue', title: '서브타입 A: 개인고객', sub: '개인 전용 속성 · 관계', badge: 'SUBTYPE A', badgeTone: 'blue', lines: ['• # 고객번호 (PK, FK — 동일 PK)', '• * 주민등록번호(암호화), 생년월일', '• o 성별코드, 직업코드', '• 고유관계: [개인고객] ──< [가족관계]'] },
                { id: 'sub2', x: 446, y: 222, w: 320, h: 164, tone: 'green', title: '서브타입 B: 법인고객', sub: '법인 전용 속성 · 관계', badge: 'SUBTYPE B', badgeTone: 'green', lines: ['• # 고객번호 (PK, FK — 동일 PK)', '• * 사업자등록번호, 법인등록번호', '• * 대표자명, 업종코드, 설립일자', '• 고유관계: [법인고객] ──< [계열사]'] }
              ],
              wires: [
                { id: 'w1', d: 'M 330 172 L 214 222', style: 'ok', label: '배타(Disjoint)', labelX: 254, labelY: 192 },
                { id: 'w2', d: 'M 490 172 L 606 222', style: 'ok', label: '완전(Complete)', labelX: 568, labelY: 192 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '물리 변환 3대 기법 비교',
            badge: '필기 최빈출 100%',
            badgeTone: 'green',
            title: '데이터 양이 많고 처리 방식이 다르면 One-to-One/Plus, 소량·통합 조회면 Single(Roll-up)로 변환합니다',
            body: '<p>관계형 DBMS에는 상속(슈퍼/서브) 문법이 없으므로, 물리 DB 설계 단계에서 반드시 3가지 테이블 변환 방식 중 하나를 선택해야 합니다. 이 비교표는 DAP 4과목·5과목과 SQLP까지 단골 1순위입니다!</p><p>① <b>One-to-One Type (개별 테이블 유지)</b>: 슈퍼타입 1개 + 서브타입 N개 테이블을 그대로 생성. 확장성·무결성 최고지만, 전체 상세 조회 시 <b>1:1 조인 발생</b>. (적합: 대용량 + 슈퍼+서브 함께 또는 각각 처리)<br/>② <b>Plus Type (Roll-down, 서브타입별 통합)</b>: 슈퍼타입 공통 속성을 각 서브타입 테이블에 내려 합쳐 N개 테이블만 생성. <b>개별 서브타입 조회 최속</b>이나, 전체 고객 통합 조회 시 <b>UNION ALL 필요 &amp; 공통 PK 관리 곤란</b>. (적합: 대용량 + <b>서브타입별 개별 처리</b> 위주)<br/>③ <b>Single Type (Roll-up, 단일 테이블 통합)</b>: 모두 1개 테이블로 합침. <b>조인/UNION 없이 통합 조회 최속</b>이나, 타 유형 컬럼에 <b>NULL 과다 발생 &amp; NOT NULL 제약 설정 불가</b>. (적합: 소용량 + <b>전체 통합 처리</b> 위주)</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험장 1초 매칭 공식: 처리 패턴(트랜잭션) → 최적 변환 방식!',
              text: '① 서브타입별 개별 처리 + 대용량 = Plus Type (Roll-down) / ② 전체 통합 처리 + 소용량 = Single Type (Roll-up) / ③ 슈퍼+서브 함께 처리 + 대용량·확장성 중시 = One-to-One Type (Identity)!'
            },
            glossary: [
              {
                term: 'One-to-One / Plus(Roll-down) / Single(Roll-up)',
                easy: '슈퍼/서브 논리 모델을 물리 테이블로 바꾸는 3가지 공식으로, 각각 "모두 분리(1+N개)", "서브로 내리기(N개)", "하나로 올리기(1개)"입니다.',
                analogy: '공통 서류와 개인/법인 서류를 ① 3개 폴더로 분리(1:1), ② 개인폴더·법인폴더 2개에 공통복사(Plus), ③ 큰 바인더 1권에 다 몰기(Single)로 정리하는 선택입니다.',
                examTip: 'Single Type은 I/O 블록이 커지고 NULL이 많아지며, Plus Type은 전체 통합 조회 시 UNION 성능 저하와 PK 중복 관리가 단점입니다.'
              },
              {
                term: '트랜잭션 유형 기준 변환',
                easy: '데이터 용량과 실제 SQL이 "개별 서브타입만 읽는지" 아니면 "슈퍼타입 전체를 통합 조회하는지"에 따라 물리 변환을 결정하는 원칙입니다.',
                analogy: '손님들이 단품만 시키면 주방 코너를 분리(Plus)하고, 늘 모둠세트를 시키면 한 곳에서 바로 담는(Single) 전략입니다.',
                examTip: '용량이 적으면 Single Type이 조인 없는 단순함 덕분에 가장 유리하고, 용량이 클수록 One-to-One이나 Plus를 검토합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'One-to-One(1+N): 확장성·NOT NULL 유지 / 1:1 조인 발생 (대용량·복합처리)' },
              { type: 'add', text: 'Plus(N): 개별 처리 고속 / UNION·PK관리 부담  |  Single(1): 통합 고속 / NULL 과다' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 4과목 2장 슈퍼/서브타입 변환 기법',
            hud: [
              { label: '개별 처리(대용량)', value: 'Plus Type (Roll-down)', level: 'good' },
              { label: '통합 처리(소용량)', value: 'Single Type (Roll-up)', level: 'good' },
              { label: '확장성·정합성', value: 'One-to-One Type', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 38, w: 234, h: 348, tone: 'blue', title: '1. One-to-One (1+N)', sub: '슈퍼 + 서브 모두 테이블화', badge: 'IDENTITY', badgeTone: 'blue', lines: ['• [고객] + [개인] + [법인]', '• 장점: NULL 없음, 확장성 최고', '• 장점: 서브별 NOT NULL 가능', '• 단점: 상세 조회 시 1:1 조인', '• 적합: 대용량 · 복합 조회'] },
                { id: 't2', x: 292, y: 38, w: 234, h: 348, tone: 'violet', pulse: true, title: '2. Plus (Roll-down · N)', sub: '슈퍼를 각 서브로 내려 합침', badge: 'ROLL-DOWN', badgeTone: 'violet', lines: ['• [개인고객] / [법인고객] (2개)', '• 장점: 개별 유형 조회 초고속', '• 장점: 테이블 크기 분산', '• 단점: 통합 조회 시 UNION ALL', '• 적합: 대용량 · 개별 처리 위주'] },
                { id: 't3', x: 560, y: 38, w: 230, h: 348, tone: 'green', title: '3. Single (Roll-up · 1)', sub: '모든 속성을 1테이블로 통합', badge: 'ROLL-UP', badgeTone: 'green', lines: ['• [통합고객] (단 1개 테이블)', '• 장점: 조인·UNION 없이 단순', '• 단점: 타 유형 컬럼 NULL 폭증', '• 단점: 개별 NOT NULL 제약 불가', '• 적합: 소용량 · 통합 처리 위주'] }
              ],
              wires: [
                { id: 'w1', d: 'M 258 212 L 292 212', style: 'normal' },
                { id: 'w2', d: 'M 526 212 L 560 212', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-5-4-advanced-patterns',
        unit: '5-4',
        title: '시간 · 조직 · 계층 · BOM(Bill of Materials) 고급 모델링 패턴',
        subtitle: 'DAP 실기 최고난도 시나리오(제조 부품표 BOM, 다차원 조직 이력, 기간/배정)를 꿰뚫는 시니어 DA 패턴',
        tags: [
          { text: 'BOM·계층패턴', tone: 'violet' },
          { text: '고급 모델링', tone: 'mint' }
        ],
        goals: [
          '고정 깊이 계층(대/중/소)과 가변 깊이 계층(1:N 재귀관계)의 확장성 차이 및 변환 원리 이해',
          '부품 하나가 여러 완성품에 쓰이고 완성품이 여러 부품을 포함하는 M:N 재귀 구조인 BOM(Bill of Materials) 모델 완벽 설계',
          '다중 조직 체계(인사 조직 vs 프로젝트 매트릭스 조직)와 기간별 소속 이력을 통합하는 추상화(일반화) 패턴 습득'
        ],
        legend: [
          { kind: 'ok', label: 'BOM M:N 재귀 해소' },
          { kind: 'meta', label: '추상화 · 일반화 패턴' },
          { kind: 'data', label: '계층 전개 (정전개/역전개)' }
        ],
        steps: [
          {
            short: 'BOM(부품표) M:N 재귀 모델링',
            badge: '제조·실기 킬러',
            badgeTone: 'violet',
            title: '나사 하나가 TV에도 세탁기에도 들어가면 "1:N 트리"가 아니라 "M:N 네트워크(BOM)"입니다!',
            body: '<p>조직도(부서)는 한 팀이 오직 하나의 상위 본부에만 속하므로 <b>1:N 재귀관계(트리)</b>로 충분합니다. 하지만 제조업의 <span class="term">BOM(Bill of Materials, 자재명세서)</span>은 다릅니다. 자동차(상위)는 수천 개 부품(하위)으로 구성되고, 표준 볼트(하위) 하나는 엔진·문짝·의자 등 수십 개 상위 조립품에 동시에 들어갑니다.</p><p>즉 BOM은 자기 자신과 <b>M:N 재귀관계</b>를 맺으므로, 반드시 <b><code>[품목]</code> 엔터티에서 두 개의 1:N 식별자 관계(상위품목ID + 하위품목ID)가 내려와 만나는 교차 엔터티 <code>[품목구성(BOM)]</code></b>을 만들어 해소해야 합니다! 교차 엔터티에는 <code>소요수량</code>과 필요시 <code>유효시작/종료일자</code>를 담아 <b>정전개(완성품→하위부품)</b>와 <b>역전개(부품→어느 완성품에 쓰이나)</b>를 모두 지원합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실기·필기 핵심: 같은 부모에서 관계선이 2개 내려오면 반드시 "역할명(Role Name)"을 붙여라!',
              text: '[품목]의 PK(품목코드)가 [품목구성]으로 두 번 내려오면 컬럼명이 충돌합니다. 따라서 반드시 역할명(Role Name)을 부여해 "상위품목코드(PK, FK1)"와 "하위품목코드(PK, FK2)"로 명확히 구분해야 합니다! (항공노선의 출발공항/도착공항, 계좌이체의 출금계좌/입금계좌도 동일 패턴!)'
            },
            glossary: [
              {
                term: 'BOM (Bill of Materials, 자재명세서)',
                easy: '완성품을 구성하는 반제품·부품 간의 다단계 조립 관계와 소요 수량을 표현하는 M:N 재귀 데이터 모델입니다.',
                analogy: '요리 레시피에서 "세트메뉴 → 햄버거 → 패티 → 소고기"처럼 상위 요리가 하위 재료로 구성되고, 소금은 여러 요리에 공통 쓰이는 그물망 구조입니다.',
                examTip: 'BOM은 [품목] 1개와 [품목구성(상위품목CD, 하위품목CD, 소요수량)] 교차 엔터티 1개, 총 2개 엔터티로 완성됩니다.'
              },
              {
                term: '역할명 (Role Name)',
                easy: '동일한 부모 엔터티로부터 2개 이상의 관계선이 자식 엔터티로 내려올 때, 각 외래키(FK)의 업무적 역할을 구분하기 위해 붙이는 별칭입니다.',
                analogy: '같은 "사람" 테이블에서 빌려온 ID라도 계약서에는 "매도인ID"와 "매수인ID"로 역할을 구분해 적는 것과 같습니다.',
                examTip: '역할명이 누락되면 동일 컬럼명 중복 오류가 발생하므로 실기 ERD에서 반드시 표기해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'BOM 해소: [품목] 1 ──< N [품목구성(상위품목CD, 하위품목CD, 소요수량)] >── 1 [품목]' },
              { type: 'add', text: '이중 관계선 역할명(Role Name) 필수 부여: 정전개(Explosion)·역전개(Implosion) 지원' }
            ],
            paper: '<b>핵심 참고:</b> David C. Hay (1996), Data Model Patterns: Conventions of Thought — Bill of Materials Pattern',
            hud: [
              { label: 'BOM 구조', value: 'M:N 재귀 → 2개 엔터티', level: 'good' },
              { label: '필수 기법', value: '역할명 (상위/하위 FK 구분)', level: 'warn' },
              { label: '활용 질의', value: '정전개 · 역전개 (재귀 SQL)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'item', x: 24, y: 86, w: 236, h: 244, tone: 'blue', pulse: true, title: '품목 (ITEM)', sub: '완성품 · 반제품 · 원자재 통합', badge: 'ENTITY 1', badgeTone: 'blue', lines: ['• # 품목코드 (PK)', '• * 품목명', '• * 품목구분코드', '  (완성품/반제품/부품)', '• * 기본단위코드'] },
                { id: 'bom', x: 326, y: 86, w: 254, h: 244, tone: 'green', pulse: true, title: '품목구성 (BOM 교차)', sub: 'M:N 재귀 해소 · 역할명 구분', badge: 'BOM CORE', badgeTone: 'green', lines: ['• # 상위품목코드 (PK, FK1)', '• # 하위품목코드 (PK, FK2)', '• # 유효시작일자 (PK, 선택)', '• * 단위소요수량 (관계 속성)', '• o 유효종료일자 (선분이력)'] },
                { id: 'use', x: 616, y: 38, w: 174, h: 156, tone: 'violet', title: '정전개 (Explosion)', sub: '상위 → 하위 탐색', badge: 'TOP-DOWN', badgeTone: 'violet', lines: ['• "자동차 1대 생산에', '  필요한 전체 부품과', '  총 소요수량은?"'] },
                { id: 'rev', x: 616, y: 226, w: 174, h: 156, tone: 'amber', title: '역전개 (Implosion)', sub: '하위 → 상위 탐색', badge: 'BOTTOM-UP', badgeTone: 'amber', lines: ['• "A볼트 불량 발생!', '  영향받는 모든 완성품', '  리콜 대상 추적!"'] }
              ],
              wires: [
                { id: 'w1', d: 'M 260 156 L 326 156', style: 'ok', label: '상위품목(1:N)', labelX: 293, labelY: 142 },
                { id: 'w2', d: 'M 260 258 L 326 258', style: 'ok', label: '하위품목(1:N)', labelX: 293, labelY: 244 },
                { id: 'w3', d: 'M 580 156 L 616 116', style: 'normal' },
                { id: 'w4', d: 'M 580 258 L 616 304', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'warn', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '고정 계층 vs 가변 계층 & 다차원 조직',
            badge: '추상화 패턴',
            badgeTone: 'green',
            title: '조직 개편 때마다 테이블을 고치지 않으려면 "본부·팀·파트"를 하나의 [조직] 엔터티로 추상화합니다',
            body: '<p>초보 모델러가 가장 많이 범하는 실수는 <code>[본부] 1 ──&lt; N [팀] 1 ──&lt; N [파트]</code>처럼 계층 깊이별로 테이블을 고정해 만드는 것입니다. 회사에 "실"이나 "부문" 계층이 새로 생기거나, 본부 직속 파트(중간 계층 생략)가 생기면 테이블 구조 전체가 무너집니다.</p><p>시니어 DA는 이를 <b><code>[조직(조직코드, 조직명, 조직레벨코드)]</code> 단일 엔터티로 추상화</b>합니다. 만약 조직이 단 하나의 상사만 가지면 1:N 재귀관계로, <b>인사 조직과 프로젝트(TF) 조직, 그리고 조직 개편 시점별 이력까지 동시에 관리</b>해야 한다면 BOM과 동일한 <b><code>[조직관계(관계유형CD, 상위조직CD, 하위조직CD, 유효시작일, 유효종료일)]</code></b> 구조로 일반화하면 어떤 조직 개편에도 테이블 수정 0건으로 영구 대응할 수 있습니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '고급 모델링의 정수: Party(당사자) 패턴과 조직관계 일반화',
              text: '실무·실기에서 "개인이면서 동시에 직원이고 거래처 담당자도 될 수 있다"거나 "행정조직과 영업조직 계층이 동시에 존재하며 매년 개편된다"는 지문이 나오면, 고정 테이블 대신 [조직]+[조직관계이력] 또는 [당사자]+[당사자역할] 추상화 패턴이 최고 점수 답안입니다!'
            },
            glossary: [
              {
                term: '일반화 / 추상화 (Generalization / Abstraction)',
                easy: '본부·팀·파트처럼 성격이 본질적으로 같은 다수의 개념을 하나의 상위 엔터티(조직)로 통합해 비즈니스 변화에 유연하게 만드는 설계 기법입니다.',
                analogy: '대분류·중분류·소분류 테이블 3개 대신 "상품분류(분류레벨)" 1개 테이블로 통합해 4단계·5단계 확장에 대비하는 방식입니다.',
                examTip: '추상화 수준이 높을수록 변경 유연성은 극대화되지만, 지나치게 추상화하면 업무 의미가 흐려지고 SQL이 복잡해지므로 적정 균형이 중요합니다.'
              },
              {
                term: '조직관계 이력 패턴 (Temporal Hierarchy)',
                easy: '조직 엔터티와 별개로 조직 간 상하 연결과 관계 유형(인사/영업/TF), 유효기간(선분이력)을 교차 엔터티로 관리하는 고급 패턴입니다.',
                analogy: '올해와 작년의 회사 조직도 스냅샷을 모두 보관해 "작년 3분기 당시 영업1본부 산하 매출"을 정확히 집계하게 해줍니다.',
                examTip: '시점별 조직 개편 이력과 다중 계층(겸직·TF) 요구사항이 함께 주어지면 이 패턴이 유일한 정답입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '경직된 고정 계층([본부]→[팀]→[파트]) 제거: 레벨 추가·생략 시 구조 붕괴' },
              { type: 'add', text: '유연한 추상화([조직] + [조직관계이력]): 다중 계층·조직개편 시점 복원 완벽 지원' }
            ],
            paper: '<b>핵심 참고:</b> Len Silverston (2001), The Data Model Resource Book Vol. 1 — Party & Organization Relationship Patterns',
            hud: [
              { label: '단일 트리 조직', value: '1:N 재귀관계 (상위조직CD)', level: 'neutral' },
              { label: '다중·개편 이력', value: '[조직] + [조직관계이력]', level: 'good' },
              { label: '핵심 효과', value: '조직 개편 시 DDL 변경 0건', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'fix', x: 24, y: 38, w: 358, h: 158, tone: 'red', title: '나쁜 설계: 고정 깊이 계층', sub: '[부문] ──< [본부] ──< [팀] ──< [파트]', badge: 'RIGID', badgeTone: 'red', lines: ['• 5단계 "셀(Cell)" 신설 시 테이블 추가!', '• 본부 직속 팀(중간 생략) 표현 곤란', '• 매년 조직 개편마다 개발 코드 대공사'] },
                { id: 'flx', x: 424, y: 38, w: 364, h: 158, tone: 'green', pulse: true, title: '시니어 설계: [조직] + [조직관계이력]', sub: '추상화 + M:N 재귀 + 선분이력 결합', badge: 'FLEXIBLE', badgeTone: 'green', lines: ['• [조직]: 조직CD(PK), 조직명, 조직레벨CD', '• [조직관계]: 관계유형(인사/TF), 상위CD, 하위CD,', '  유효시작일, 유효종료일(99991231)', '• 어떤 레벨 변화·다중 계층도 DDL 변경 0건!'] },
                { id: 'scn', x: 24, y: 226, w: 764, h: 160, tone: 'violet', title: '실전 시나리오 해결력: 이 패턴이 풀어내는 3가지 난제', sub: 'DAP 실기 금융·공공·대기업 복합 문제 단골 패턴', badge: 'POWER', badgeTone: 'violet', lines: ['• ① 다중 계층: 한 직원이 "인사조직(IT팀)"과 "TF조직(차세대단)" 두 계층에 동시 소속 가능', '• ② 과거 시점 조직도 복원: "2023년 조직개편 이전 기준 본부별 실적" 정확 집계', '• ③ 불균형 트리(Ragged Hierarchy): 2단계 지점과 5단계 본사 조직을 하나의 모델에 자연스럽게 수용!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 382 117 L 424 117', style: 'ok', label: '추상화', labelX: 403, labelY: 104 },
                { id: 'w2', d: 'M 606 196 L 606 226', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
