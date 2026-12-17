import type { CourseModule } from '@diagram-hub/shared';

export const daStage8_9: CourseModule[] = [
  {
    id: 'da-m8',
    code: 'Stage 8',
    title: '[심화] 데이터 웨어하우스 · BI · 대시보드 설계',
    color: '#4f46e5',
    lessons: [
      {
        id: 'da-8-1-star-schema',
        unit: '8-1',
        title: 'Kimball 스타 스키마(Fact & Dimension)와 데이터 마트',
        subtitle: '서비스 DB(OLTP)를 그대로 분석하면 조인 12개 지옥이 열리는 이유와 분석용 스타 스키마 설계법',
        tags: [
          { text: '데이터 모델링', tone: 'blue' },
          { text: '스타 스키마', tone: 'violet' }
        ],
        goals: [
          '트랜잭션 중심 OLTP(3정규화)와 대량 집계 중심 OLAP(차원 모델링)의 설계 목적 차이 이해',
          '중앙의 사실(Fact) 테이블과 주변의 차원(Dimension) 테이블로 구성된 Kimball 스타 스키마 설계',
          '그레인(Grain) 선언과 차원 이력 관리(SCD Type 1 vs Type 2)의 실무 적용법 습득'
        ],
        legend: [
          { kind: 'data', label: '차원(Dimension) 속성' },
          { kind: 'meta', label: '외래키(FK) 단순 1-Hop 조인' },
          { kind: 'ok', label: '사실(Fact) 초고속 집계' }
        ],
        steps: [
          {
            short: 'OLTP 3정규화 vs OLAP 분석 마트',
            badge: 'DW 아키텍처 기초',
            badgeTone: 'blue',
            title: '결제 서버용 DB는 쓰기(INSERT)에 최적화되어 있어, 거기서 분석 쿼리를 돌리면 서버가 멈춥니다',
            body: '<p>백엔드 개발자가 운영하는 서비스 DB(<span class="term">OLTP</span>)는 데이터 중복을 없애고 동시 쓰기 정합성을 지키기 위해 테이블을 잘게 쪼개는 <b>제3정규화(3NF)</b>를 따릅니다. 하지만 분석가가 "카테고리·지역·회원등급별 월 매출"을 뽑으려면 10개가 넘는 테이블을 사슬처럼 JOIN해야 하고, 무거운 집계 쿼리가 운영 DB의 CPU를 잡아먹어 실제 고객 결제가 느려집니다.</p><p>따라서 분석 데이터는 별도의 <span class="term">데이터 웨어하우스(OLAP)</span>로 복제한 뒤, 조회 속도와 직관성을 극대화하기 위해 의도적으로 역정규화한 <b>차원 모델링(Dimensional Modeling)</b> 구조로 재설계합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'OLTP vs OLAP 한 줄 비교',
              text: 'OLTP는 "주문 1건을 0.005초 만에 안전하게 저장하는 은행 창구(행 기반)", OLAP는 "1년 치 주문 1억 건을 2초 만에 합산하는 전략 상황실(열 기반)"입니다.'
            },
            glossary: [
              {
                term: 'OLTP vs OLAP',
                easy: 'OLTP는 실시간 결제·회원가입 같은 소량 트랜잭션 처리 DB이고, OLAP는 과거 수억 건 데이터를 집계·분석하는 데이터 웨어하우스입니다.',
                analogy: '편의점 포스기(OLTP)는 바코드 찍을 때 즉시 영수증을 찍어주고, 본사 통계실(OLAP)은 전국 매출을 모아 트렌드를 분석합니다.',
                examTip: '절대 운영 OLTP DB에 직접 무거운 `GROUP BY` 분석 쿼리를 날리지 말고, 읽기 복제본(Read Replica)이나 DW(OLAP)를 사용하세요.'
              },
              {
                term: '데이터 마트 (Data Mart)',
                easy: '전사 DW에서 마케팅·재무·프로덕트 등 특정 팀이 바로 BI·SQL에 쓸 수 있도록 주제별로 미리 정제해 둔 맞춤형 분석 테이블 묶음입니다.',
                analogy: '거대한 농수산물 도매시장(DW)에서 우리 식당에 딱 필요한 손질 야채만 담아 놓은 냉장고(데이터 마트)와 같습니다.',
                examTip: '잘 만든 데이터 마트 하나가 조직 전체의 SQL 중복 작성과 "부서마다 매출 숫자가 다른" 지표 불일치 문제를 종결합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '운영 OLTP 3NF 테이블 10중 JOIN으로 분석 및 서비스 부하 유발' },
              { type: 'add', text: '분석 전용 OLAP 웨어하우스 분리 및 주제별 데이터 마트(스타 스키마) 구축' }
            ],
            paper: '<b>참고 문헌:</b> Ralph Kimball & Margy Ross (2013), <i>The Data Warehouse Toolkit</i> (3rd ed.), Ch. 1',
            hud: [
              { label: 'OLTP (운영DB)', value: '쓰기 최적화 · 3정규화', level: 'neutral' },
              { label: 'OLAP (DW)', value: '대량 집계 최적화 · 열기반', level: 'good' },
              { label: '핵심 이득', value: '단순 JOIN · 전사 지표 통일', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'oltp', x: 24, y: 45, w: 235, h: 155, tone: 'red', title: '운영 OLTP (3정규화)', sub: 'MySQL / PostgreSQL 서비스 DB', badge: '10+ JOINS', badgeTone: 'red', lines: ['• 테이블 수백 개 잘게 정규화', '• 주문 1건 INSERT/UPDATE 특화', '• 직접 분석 시 운영 장애 위험'] },
                { id: 'etl', x: 24, y: 225, w: 235, h: 150, tone: 'violet', title: 'CDC / 배치 동기화', sub: '운영 DB → 클라우드 DW 적재', badge: 'INGESTION', badgeTone: 'violet', lines: ['• 운영 부하 없이 변경 로그 복제', '• BigQuery / Snowflake 적재'] },
                { id: 'olap', x: 325, y: 115, w: 220, h: 185, tone: 'blue', pulse: true, title: 'OLAP 데이터 웨어하우스', sub: 'Kimball 차원 모델 변환', badge: 'STAR MART', badgeTone: 'blue', lines: ['• 사실(Fact) + 차원(Dim) 재구성', '• 부서 공통 매출/유저 정의 통일', '• 1-Hop 단순 JOIN으로 초고속 집계'] },
                { id: 'bi', x: 600, y: 115, w: 190, h: 185, tone: 'green', title: '분석가 & BI 도구', sub: 'Looker · Tableau · SQL', badge: 'SELF-SERVE', badgeTone: 'green', lines: ['• 3줄 SQL로 즉시 리포트', '• 전사 KPI 100% 단일 진실', '• 운영 DB 간섭 0%'] }
              ],
              wires: [
                { id: 'o1', d: 'M 141 200 L 141 225', style: 'normal', label: 'CDC', labelX: 165, labelY: 214 },
                { id: 'o2', d: 'M 259 300 L 325 235', style: 'normal' },
                { id: 'o3', d: 'M 545 208 L 600 208', style: 'ok', label: '고속 조회', labelX: 572, labelY: 194 }
              ],
              packets: [
                { wire: 'o1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'o2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'o3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'Fact & Dimension 스타 스키마 & SCD',
            badge: 'Kimball 핵심',
            badgeTone: 'green',
            title: '가운데에 "측정 숫자(Fact)"를 두고, 사방에 "누가·언제·무엇을(Dimension)"을 별 모양으로 꽂습니다',
            body: '<p>랄프 킴볼(Ralph Kimball)의 <span class="term">스타 스키마(Star Schema)</span>는 중앙에 <b>수치 측정값(수량, 결제액, 할인액)과 외래키</b>만 담은 길고 얇은 <span class="term">사실 테이블(Fact Table)</span>을 두고, 주변에 <b>설명 속성(고객 등급, 상품 카테고리, 달력 요일/공휴일)</b>을 담은 넓고 짧은 <span class="term">차원 테이블(Dimension Table)</span>을 1단계(1-Hop)로 연결합니다.</p><p>실무에서 꼭 알아야 할 디테일이 <b>고객 주소나 VIP 등급이 바뀔 때 과거 이력을 어떻게 남길지</b> 정하는 <span class="term">SCD(Slowly Changing Dimension)</span>입니다. <b>Type 1</b>은 그냥 덮어쓰고, <b>Type 2</b>는 <code>valid_from ~ valid_to</code> 기간을 찍어 새 행을 추가해 "작년 5월 당시 일반 회원이었던 시점의 매출"을 완벽히 보존합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'Kimball 설계 4단계 공식 (면접·실무 필수)',
              text: '① 비즈니스 프로세스 선택(예: 주문 결제) → ② 그레인(Grain) 선언(예: 주문 상세 상품 1개 = 1행) → ③ 차원 식별(날짜, 고객, 상품, 스토어) → ④ 사실(수치) 식별(수량, 단가, 결제액). 2단계 그레인 선언이 흔들리면 전체 마트가 무너집니다.'
            },
            glossary: [
              {
                term: '사실 테이블 (Fact) vs 차원 테이블 (Dimension)',
                easy: 'Fact는 "얼마나(매출·수량)"라는 합산 가능한 수치(동사/사건)를 담고, Dimension은 "누가·언제·어디서·무엇을"이라는 필터·그룹 기준(명사/속성)을 담습니다.',
                analogy: '영수증의 금액·개수가 Fact이고, 영수증 상단의 날짜·지점명·상품명·회원등급이 Dimension입니다.',
                examTip: 'SQL 쿼리에서 `SUM()/COUNT()` 안에 들어가는 컬럼은 Fact에서 오고, `WHERE/GROUP BY`에 들어가는 컬럼은 Dimension에서 옵니다.'
              },
              {
                term: 'SCD Type 2 (천천히 변하는 차원 이력 관리)',
                easy: '고객 등급이나 상품 카테고리가 변경될 때 기존 행을 덮어쓰지 않고 유효기간(start_date, end_date)을 붙여 새 행으로 이력을 누적 저장하는 방식입니다.',
                analogy: '회원이 작년에 "브론즈"였다가 올해 "VIP"가 되었을 때, 작년 매출 보고서에는 당시 등급인 브론즈로 정확히 집계되게 합니다.',
                examTip: 'dbt에서는 `dbt snapshot` 기능 하나로 SCD Type 2 이력 테이블을 몇 줄 설정만으로 자동 구축할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '중앙 Fact(주문/결제 수치) + 주변 Dim(날짜/유저/상품/채널) 1-Hop 스타 스키마 구성' },
              { type: 'add', text: '등급·카테고리 변동 이력 보존을 위해 SCD Type 2(valid_from/to) 적용' }
            ],
            paper: '<b>참고 문헌:</b> Ralph Kimball & Margy Ross (2013), <i>The Data Warehouse Toolkit</i> (3rd ed.), Ch. 2 & 5 (SCD)',
            hud: [
              { label: '중앙 Fact', value: 'SUM/COUNT 수치 + FK', level: 'good' },
              { label: '주변 Dim', value: 'GROUP BY / WHERE 속성', level: 'good' },
              { label: '이력 보존', value: 'SCD Type 2 (유효기간)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'd_dt', x: 24, y: 38, w: 200, h: 120, tone: 'violet', title: 'dim_date (날짜 차원)', sub: 'PK: date_key', badge: 'DIM', badgeTone: 'violet', lines: ['• 요일 · 주차 · 분기', '• 한국 공휴일/명절 여부'] },
                { id: 'd_us', x: 24, y: 268, w: 200, h: 125, tone: 'violet', title: 'dim_user (고객 · SCD2)', sub: 'PK: user_sk (이력키)', badge: 'SCD TYPE 2', badgeTone: 'violet', lines: ['• 가입채널 · 등급(당시)', '• valid_from ~ valid_to'] },
                { id: 'fact', x: 290, y: 110, w: 235, h: 205, tone: 'green', pulse: true, title: 'fact_orders (중심 사실)', sub: '그레인: 주문 내 상품 1건', badge: 'FACT TABLE', badgeTone: 'green', lines: ['• FK: date_key, user_sk', '• FK: product_key, ch_key', '• 수치: quantity (수량)', '• 수치: net_revenue (순매출)', '• 수치: discount_amt (할인)'] },
                { id: 'd_pr', x: 590, y: 38, w: 200, h: 120, tone: 'blue', title: 'dim_product (상품)', sub: 'PK: product_key', badge: 'DIM', badgeTone: 'blue', lines: ['• 대/중/소 카테고리', '• 브랜드 · 원가 · 공급사'] },
                { id: 'd_ch', x: 590, y: 268, w: 200, h: 125, tone: 'blue', title: 'dim_channel (마케팅)', sub: 'PK: channel_key', badge: 'DIM', badgeTone: 'blue', lines: ['• 유입 매체(검색/SNS)', '• 유료(Paid) vs 자연유입'] }
              ],
              wires: [
                { id: 's1', d: 'M 224 98 L 290 165', style: 'ok' },
                { id: 's2', d: 'M 224 330 L 290 260', style: 'ok' },
                { id: 's3', d: 'M 590 98 L 525 165', style: 'ok' },
                { id: 's4', d: 'M 590 330 L 525 260', style: 'ok' }
              ],
              packets: [
                { wire: 's1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 's2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 's3', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 's4', kind: 'meta', count: 1, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-8-2-elt-dbt',
        unit: '8-2',
        title: 'ETL vs ELT & dbt 기반 분석 엔지니어링 (Analytics Engineering)',
        subtitle: '원본을 먼저 DW에 통째로 쌓고 SQL+Git+자동 테스트로 마트를 관리하는 현대 데이터 스택(Modern Data Stack)',
        tags: [
          { text: 'ELT · dbt', tone: 'violet' },
          { text: '분석 엔지니어링', tone: 'mint' }
        ],
        goals: [
          '전통적 ETL(변환 후 적재)에서 클라우드 기반 ELT(선적재 후변환)로 패러다임이 바뀐 이유 이해',
          'dbt의 3단 모델 계층(Staging → Intermediate → Mart)과 모듈화(ref()) 아키텍처 파악',
          'Git 버전 관리 · 자동 데이터 품질 테스트(not_null/unique) · 리니지(Lineage) 문서화의 가치 체득'
        ],
        legend: [
          { kind: 'data', label: 'Raw 선적재 (EL)' },
          { kind: 'meta', label: 'dbt SQL 변환 + 테스트 (T)' },
          { kind: 'ok', label: '검증된 BI 마트' }
        ],
        steps: [
          {
            short: 'ETL에서 ELT로의 패러다임 전환',
            badge: '현대 데이터 스택',
            badgeTone: 'blue',
            title: '클라우드 저장소가 극도로 싸지면서, "먼저 원본을 다 넣고(EL) 필요할 때 SQL로 변환(T)"합니다',
            body: '<p>과거 온프레미스 시절엔 DW 디스크가 비싸서 중간 서버에서 데이터를 먼저 가공한 뒤 꼭 필요한 요약본만 넣는 <span class="term">ETL(Extract → Transform → Load)</span>을 썼습니다. 문제는 분석가가 "어, 3개월 전 원시 로그에 있던 쿠폰 코드 컬럼이 필요해요!"라고 하면 이미 버려져 복구가 불가능했습니다.</p><p>현대 <span class="term">ELT(Extract → Load → Transform)</span>는 Fivetran/Airbyte 등으로 <b>원본 데이터를 가공 없이 클라우드 DW(BigQuery/Snowflake)에 그대로 먼저 적재</b>하고, DW의 강력한 병렬 SQL 연산력으로 분석가·분석 엔지니어가 언제든 원하는 마트로 변환(T)합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '분석 엔지니어(Analytics Engineer)의 부상',
              text: '데이터 엔지니어(파이프라인·인프라 구축)와 데이터 분석가(비즈니스 인사이트·실험) 사이의 간극을 메우며, 소프트웨어 공학(Git · CI/CD · 테스트 · 문서화)을 SQL 데이터 모델링에 적용하는 핵심 직군이 바로 분석 엔지니어입니다.'
            },
            glossary: [
              {
                term: 'ETL vs ELT',
                easy: 'ETL은 적재 전에 외부 서버에서 미리 가공(T→L)하는 전통 방식이고, ELT는 원본을 먼저 DW에 통째로 쌓은 뒤 DW 안에서 SQL로 가공(L→T)하는 현대 방식입니다.',
                analogy: '장본 재료를 마트 주차장에서 다 손질해 들고 오는 것이 ETL, 일단 집 대형 냉장고에 다 넣어두고 요리할 때마다 꺼내 손질하는 것이 ELT입니다.',
                examTip: 'ELT는 원본이 DW에 보존되므로 비즈니스 지표 정의가 바뀌어도 과거 3년 치 마트를 즉시 재계산(Backfill)할 수 있습니다.'
              },
              {
                term: '데이터 리니지 (Data Lineage, 데이터 계보)',
                easy: '특정 대시보드 지표가 어느 원천 테이블과 어떤 중간 SQL 변환을 거쳐 만들어졌는지 추적할 수 있는 족보(의존성 DAG)입니다.',
                analogy: '원천 테이블의 `price` 컬럼 이름이 바뀔 때, 리니지 그래프를 보면 하위 대시보드 14개 중 어느 것들이 깨질지 수정 전에 미리 알 수 있습니다.',
                examTip: 'dbt는 `{{ ref(\'stg_orders\') }}` 문법만 쓰면 모델 간 의존성 리니지 그래프와 문서를 자동으로 생성합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '원본을 버리고 요약만 저장해 소급 재계산이 막히는 경직된 ETL' },
              { type: 'add', text: '클라우드 DW 선적재(EL) + SQL 중심 버전 관리 변환(T)의 ELT 아키텍처' }
            ],
            paper: '<b>참고 문헌:</b> Joe Reis & Matt Housley (2022), <i>Fundamentals of Data Engineering</i>, O\'Reilly Media, Ch. 8',
            hud: [
              { label: '원본 보존', value: 'DW Raw 100% 유지', level: 'good' },
              { label: '지표 재계산', value: '언제든 소급(Backfill) 가능', level: 'good' },
              { label: '변환 엔진', value: 'DW 병렬 SQL + dbt', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 24, y: 120, w: 185, h: 175, tone: 'blue', title: '원천 데이터 (Sources)', sub: '앱 DB · 클릭로그 · 광고API', badge: 'EXTRACT', badgeTone: 'blue', lines: ['• PostgreSQL 주문 DB', '• GA4 / Amplitude 로그', '• Meta · Google Ads 비용'] },
                { id: 'raw', x: 270, y: 120, w: 200, h: 175, tone: 'sand', title: 'DW Raw 레이어 (선적재)', sub: '가공 없이 원본 그대로 보존', badge: 'LOAD FIRST', badgeTone: 'amber', lines: ['• 저렴한 클라우드 스토리지', '• 원본 유실 0% 보장', '• 과거 지표 언제든 재구축'] },
                { id: 'dbt', x: 530, y: 45, w: 260, h: 145, tone: 'violet', pulse: true, title: 'DW 내부 SQL 변환 (dbt)', sub: 'Staging → Intermediate → Mart', badge: 'TRANSFORM (T)', badgeTone: 'violet', lines: ['• Git PR 리뷰 + CI 자동 테스트', '• 리니지(Lineage) 문서 자동화'] },
                { id: 'out', x: 530, y: 225, w: 260, h: 145, tone: 'green', title: '신뢰된 BI · ML · Reverse ETL', sub: '단일 진실 공급원 (SSOT)', badge: 'CONSUME', badgeTone: 'green', lines: ['• 경영 대시보드 · 실험 플랫폼', '• CRM/Braze로 세그먼트 역적재'] }
              ],
              wires: [
                { id: 'e1', d: 'M 209 208 L 270 208', style: 'normal', label: 'E → L', labelX: 240, labelY: 194 },
                { id: 'e2', d: 'M 470 170 L 530 118', style: 'ok', label: 'SQL 변환', labelX: 500, labelY: 128 },
                { id: 'e3', d: 'M 660 190 L 660 225', style: 'ok', label: '테스트 통과', labelX: 702, labelY: 210 }
              ],
              packets: [
                { wire: 'e1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'e2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'e3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'dbt 3단 계층 & 자동 데이터 테스트',
            badge: 'dbt 실무 표준',
            badgeTone: 'green',
            title: '300줄짜리 거대 SQL 1개를 버리고, Staging → Intermediate → Mart 3층 레고 블록으로 조립합니다',
            body: '<p><span class="term">dbt(data build tool)</span>는 분석 SQL을 소프트웨어 코드처럼 3계층으로 모듈화합니다. ① <b>Staging(<code>stg_</code>)</b>: 원천 테이블 1:1 매핑(컬럼명 표준화, 타입·UTC→KST 변환만 수행, JOIN 금지). ② <b>Intermediate(<code>int_</code>)</b>: 비즈니스 로직 결합(세션화, 사전 집계, 결제+환불 정산). ③ <b>Mart(<code>fct_</code>, <code>dim_</code>)</b>: 현업·BI가 바로 쓰는 최종 스타 스키마.</p><p>여기에 YAML 파일로 <code>unique</code>, <code>not_null</code>, <code>accepted_values</code>, <code>relationships</code> 4대 <span class="term">자동 데이터 테스트</span>를 걸어 두면 매일 아침 배치 실행 시 불량 데이터(중복 PK, 음수 매출)를 즉시 슬랙으로 경보합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '지표 단일 진실(SSOT · Semantic Layer)의 완성',
              text: '마케팅팀은 "환불 포함 매출", 재무팀은 "환불 제외 순매출"을 각자 SQL로 계산하면 회의 시간의 절반이 "왜 숫자가 다르죠?" 싸움으로 끝납니다. `fct_orders` 마트와 Semantic Layer에 공식 `net_revenue`를 1곳에 정의해 전사가 동일 레고를 참조하게 만드세요.'
            },
            glossary: [
              {
                term: 'dbt (data build tool)',
                easy: 'SQL SELECT 문만으로 테이블·뷰 변환, 의존성 순서 실행(ref), 자동 품질 테스트, 리니지 문서화, Git 버전 관리를 해결하는 ELT 변환 표준 도구입니다.',
                analogy: '수백 장의 흩어진 SQL 메모지를 체계적인 공장 조립 라인과 품질 검사 시스템으로 승격시켜 주는 플랫폼입니다.',
                examTip: '대용량 테이블은 매일 전체 재생성 대신 `materialized="incremental"` 설정으로 어제 증분 데이터만 추가해 비용을 95% 줄입니다.'
              },
              {
                term: 'SSOT (Single Source of Truth, 단일 진실 공급원)',
                easy: '조직 내 모든 부서와 대시보드가 단 하나의 공식 검증된 정의와 마트 테이블에서 핵심 지표를 가져다 쓰는 거버넌스 원칙입니다.',
                analogy: '모든 팀원이 각자 시계를 맞추지 않고 중앙 표준 시계 하나만 보고 회의 시간을 맞추는 것과 같습니다.',
                examTip: '분석가 커리어에서 "SQL 잘 짜는 사람"을 넘어 "전사 지표 신뢰를 설계하는 시니어"로 도약하는 핵심 역량입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Staging(1:1 정제) → Intermediate(로직 결합) → Mart(fct/dim) 3계층 모듈화' },
              { type: 'add', text: 'unique · not_null · accepted_values · relationships 자동 테스트 CI 파이프라인 구축' }
            ],
            paper: '<b>참고 문헌:</b> dbt Labs Official Best Practices — How We Structure Our dbt Projects (Staging / Intermediate / Marts)',
            hud: [
              { label: '3단 구조', value: 'stg → int → fct/dim', level: 'good' },
              { label: '품질 보증', value: '4대 자동 테스트 CI', level: 'good' },
              { label: '조직 효과', value: '지표 불일치 0건 (SSOT)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'stg', x: 24, y: 115, w: 195, h: 185, tone: 'blue', title: '1. Staging (stg_)', sub: '원천과 1:1 매핑 · 경량 뷰', badge: 'CLEAN', badgeTone: 'blue', lines: ['• stg_orders / stg_users', '• 컬럼명 snake_case 통일', '• UTC → KST 변환', '• JOIN·집계 절대 금지'] },
                { id: 'int', x: 280, y: 115, w: 215, h: 185, tone: 'violet', title: '2. Intermediate (int_)', sub: '도메인 로직·사전집계 블록', badge: 'LOGIC', badgeTone: 'violet', lines: ['• int_order_payments', '• int_user_sessions', '• {{ ref("stg_orders") }}', '• 재사용 가능한 중간 모듈'] },
                { id: 'mrt', x: 555, y: 45, w: 235, h: 145, tone: 'green', pulse: true, title: '3. Marts (fct_ / dim_)', sub: 'BI · 분석가 공식 노출 계층', badge: 'SSOT MART', badgeTone: 'green', lines: ['• fct_orders (incremental)', '• dim_users · dim_products'] },
                { id: 'tst', x: 555, y: 225, w: 235, h: 145, tone: 'amber', title: '자동 테스트 & 리니지', sub: 'dbt test / dbt docs', badge: 'QUALITY GATE', badgeTone: 'amber', lines: ['• unique · not_null · FK 검증', '• 실패 시 BI 갱신 차단 + 알림'] }
              ],
              wires: [
                { id: 'd1', d: 'M 219 208 L 280 208', style: 'normal', label: 'ref()', labelX: 250, labelY: 194 },
                { id: 'd2', d: 'M 495 168 L 555 118', style: 'ok', label: 'ref()', labelX: 525, labelY: 128 },
                { id: 'd3', d: 'M 672 190 L 672 225', style: 'warn', label: 'dbt test', labelX: 706, labelY: 210 }
              ],
              packets: [
                { wire: 'd1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'd2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'd3', kind: 'warn', count: 1, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-8-3-visualization-knaflic',
        unit: '8-3',
        title: '대시보드 시각화 원칙 (Knaflic · Storytelling with Data)',
        subtitle: '눈만 아픈 무지개 파이차트를 버리고, 3초 만에 핵심 메시지가 눈에 꽂히는 시각 위계 설계법',
        tags: [
          { text: '데이터 시각화', tone: 'blue' },
          { text: 'Knaflic 원칙', tone: 'mint' }
        ],
        goals: [
          '인지 부하를 높이는 차트 정크(3D 파이차트 · 격자선 · 이중 Y축 · 무지개 색) 식별 및 제거',
          '전주의적 속성(Preattentive Attributes)과 회색 배경 + 단일 강조색(Gray + Accent) 전략 습득',
          '비교·추세·분포·관계 목적에 맞는 최적의 차트 유형 선택과 결론형 차트 제목 작성법'
        ],
        legend: [
          { kind: 'bad', label: '차트 정크 · 인지 부하' },
          { kind: 'meta', label: '회색 배경 + 단일 강조색' },
          { kind: 'ok', label: '3초 내 핵심 인지' }
        ],
        steps: [
          {
            short: '차트 정크 제거 & 데이터-잉크 비율',
            badge: '시각화 디톡스',
            badgeTone: 'red',
            title: '3D 파이차트와 이중 Y축은 의사결정을 돕는 도구가 아니라 독자를 속이는 착시 장치입니다',
            body: '<p>콜 너스바우머 내플릭(Cole Nussbaumer Knaflic)의 <i>Storytelling with Data</i>가 강조하는 1원칙은 <b>"불필요한 시각 잡음(Clutter)을 철저히 덜어내라"</b>입니다. 인간의 눈은 <b>길이(막대 차트)</b> 차이는 0.1초 만에 정밀하게 비교하지만, <b>각도와 면적(파이차트·도넛차트)</b>은 매우 서툴게 인식합니다. 특히 3D 파이차트는 앞쪽 조각이 실제보다 30% 더 커 보이는 원근 착시를 만듭니다.</p><p>또한 막대 차트의 Y축을 0이 아닌 90부터 잘라 그리면 2% 차이가 5배 차이처럼 왜곡되고, <b>이중 Y축(Dual Axis)</b>은 축 스케일만 슬쩍 바꿔 두 선이 교차하는 지점을 조작할 수 있으므로 별도 상하 패널(Small Multiples)로 분리하는 것이 정석입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '에드워드 터프티(Tufte)의 데이터-잉크 비율(Data-Ink Ratio)',
              text: '차트에 쓰인 잉크 중 "실제 데이터를 표현하는 잉크"의 비율을 극대화하세요. 굵은 테두리, 진한 격자선, 중복된 데이터 라벨+축 눈금, 기울어진 X축 라벨(가로 막대 차트로 회전!)만 지워도 차트가 프로급으로 변신합니다.'
            },
            glossary: [
              {
                term: '차트 정크 (Chartjunk / Clutter)',
                easy: '정보 전달에 아무 도움이 되지 않으면서 독자의 인지 부하(피로도)만 높이는 불필요한 장식(3D, 그림자, 과도한 격자선, 무지개색)입니다.',
                analogy: '핵심 표지판 주변에 현수막과 네온사인이 20개 붙어 있어 운전자가 정작 방향을 못 읽는 것과 같습니다.',
                examTip: '항목 이름이 긴 범주 비교는 세로 막대 대신 "가로 막대 차트(Horizontal Bar)"로 바꾸면 글자가 기울어지지 않아 가독성이 2배 올라갑니다.'
              },
              {
                term: '스몰 멀티플스 (Small Multiples)',
                easy: '선 10개를 한 차트에 스파게티처럼 겹쳐 그리지 않고, 같은 축 스케일의 작은 미니 차트 여러 개를 격자로 나란히 배치하는 기법입니다.',
                analogy: '지역별 매출 선 8개를 한 칸에 겹치면 엉키지만, 2×4 작은 카드로 나란히 놓으면 이상 지역이 1초 만에 보입니다.',
                examTip: '모든 소형 차트의 Y축 최댓값을 동일하게 고정해야 시각적 착시 없이 공정하게 비교됩니다.'
              }
            ],
            changes: [
              { type: 'del', text: '3D 파이차트 · 무지개 12색 · Y축 0 생략 막대 · 이중 Y축 퇴출' },
              { type: 'add', text: '가로 막대 · 선 차트 · Small Multiples 중심으로 데이터-잉크 비율 극대화' }
            ],
            paper: '<b>참고 문헌:</b> Cole Nussbaumer Knaflic (2015), <i>Storytelling with Data</i>, Wiley, Ch. 2–3 / Edward Tufte (1983)',
            hud: [
              { label: '금지 차트', value: '3D 파이 · 이중 Y축', level: 'bad' },
              { label: '막대 Y축', value: '반드시 0에서 시작!', level: 'warn' },
              { label: '긴 라벨 비교', value: '가로 막대 + 내림차순', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 360, h: 155, tone: 'red', pulse: 'bad', title: '나쁜 차트 (인지 부하 폭발)', sub: '독자가 10초 넘게 헤매는 디자인', badge: 'CLUTTER', badgeTone: 'red', lines: ['• 8조각 3D 파이차트 + 무지개색 범례', '• Y축 92~100 절단 → 미세 차이 과장', '• 굵은 회색 배경 + 45도 기울어진 글자'] },
                { id: 'good', x: 24, y: 225, w: 360, h: 155, tone: 'green', pulse: true, title: '좋은 차트 (3초 직관 디자인)', sub: '불필요한 잉크 70% 제거', badge: 'CLEAN DESIGN', badgeTone: 'green', lines: ['• 가로 막대 차트 + 크기 내림차순 정렬', '• 격자선·테두리 제거 + 직접 라벨링', '• 다중 추세는 Small Multiples 분리'] },
                { id: 'map', x: 430, y: 45, w: 360, h: 335, tone: 'blue', title: '분석 목적별 최적 차트 매칭 지도', sub: '예쁜 차트가 아니라 "뇌가 가장 빨리 읽는" 차트', badge: 'CHART GUIDE', badgeTone: 'blue', lines: ['• 범주 크기 비교 → 가로/세로 막대 (Y=0 시작)', '• 시간 흐름 추세 → 선 차트 (Line Chart)', '• 두 연속변수 관계 → 산점도 (Scatter Plot)', '• 데이터 분포 확인 → 히스토그램 / 박스플롯', '• 2축 교차 패턴 → 히트맵 (코호트/시간대)', '• 단일 핵심 KPI → 빅 넘버(Big Number) 카드', '', '※ 파이차트는 2~3개 비중 합이 100%일 때만 제한적 사용'] }
              ],
              wires: [
                { id: 'v1', d: 'M 204 200 L 204 225', style: 'ok', label: '디톡스', labelX: 232, labelY: 214 },
                { id: 'v2', d: 'M 384 300 L 430 300', style: 'normal' }
              ],
              packets: [
                { wire: 'v1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'v2', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '전주의적 속성 & Gray + 1 Accent',
            badge: '시각 위계 전략',
            badgeTone: 'green',
            title: '모든 막대를 회색으로 눌러 두고, 오늘 해결해야 할 막대 1개만 강조색으로 켜세요',
            body: '<p>인간의 시각 피질은 의식적으로 읽기 전에 <b>색상 대비, 크기, 굵기, 위치</b>를 0.2초 만에 자동 포착합니다. 이를 <span class="term">전주의적 속성(Preattentive Attributes)</span>이라 합니다. 모든 항목에 빨강·파랑·노랑·초록을 칠하면 "모든 것이 강조 = 아무것도 강조되지 않음" 상태가 됩니다.</p><p>Knaflic의 가장 강력한 실전 공식은 <b>① 맥락 데이터는 전부 옅은 회색(Gray)으로 처리하고, ② 주목해야 할 핵심 계열 1개만 단일 강조색(Accent)을 입히며, ③ 차트 제목을 "채널별 전환율"이 아니라 "모바일 광고 전환율이 3주 연속 하락해 즉각 점검 필요"라는 결론형(Action Title)으로 바꾸는 것</b>입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '색약(Colorblind) 친화 팔레트 & 대시보드 Z-패턴 배치',
              text: '남성의 약 8%는 적록 색약이므로 빨강-초록 단독 조합 대신 파랑-주황(Blue-Orange) 조합과 텍스트/아이콘 병기를 쓰세요. 또한 대시보드 좌상단(시선 시작점)에 가장 중요한 핵심 KPI 카드 3~4개를 배치하는 F/Z-패턴 위계를 지켜야 합니다.'
            },
            glossary: [
              {
                term: '전주의적 속성 (Preattentive Attributes)',
                easy: '독자가 의식적으로 노력해 읽지 않아도 0.2초 만에 뇌가 즉각 알아채는 색상·굵기·크기·공간 분리 같은 시각적 신호입니다.',
                analogy: '회색 글씨 100줄 속에 단 1개의 진한 파란색 굵은 숫자가 있으면 눈이 자석처럼 거기로 끌리는 원리입니다.',
                examTip: '범례(Legend)를 차트 바깥에 따로 두면 눈이 왔다 갔다 피곤하므로, 선 끝에 직접 색을 맞춰 이름(Direct Labeling)을 적어주세요.'
              },
              {
                term: '결론형 제목 (Action Title / Takeaway Title)',
                easy: '"월별 매출 추이" 같은 단순 주제명 대신, 차트가 말해주는 핵심 인사이트 자체를 1줄로 요약한 제목입니다.',
                analogy: '"2분기 실적"보다 "신규 VIP 구독 확대로 2분기 순매출이 전분기 대비 +24% 성장"이 10배 설득력 있습니다.',
                examTip: '차트 강조색과 제목 속 핵심 키워드의 색을 똑같이 맞춰 주면(Color Coding) 범례 없이도 즉시 이해됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '전 계열 회색 처리 + 핵심 1개 항목만 단일 강조색(Gray + 1 Accent) 적용' },
              { type: 'add', text: '주제형 제목 → 핵심 인사이트가 담긴 결론형 제목(Action Title) + 직접 라벨링' }
            ],
            paper: '<b>참고 문헌:</b> Cole Nussbaumer Knaflic (2015), <i>Storytelling with Data</i>, Ch. 4 (Focus Your Audience\'s Attention)',
            hud: [
              { label: '색상 전략', value: '회색 배경 + 단일 강조색', level: 'good' },
              { label: '제목 원칙', value: '주제명(X) → 결론형(O)', level: 'good' },
              { label: '접근성', value: '파랑·주황 · 직접 라벨링', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bar', x: 24, y: 40, w: 380, h: 345, tone: 'neutral', title: '결론형 제목: "iOS 결제 오류로 4월 전환율이 38% 급락"', sub: '나머지 채널은 회색으로 누르고 문제 지점(iOS)만 강조색 점등', badge: 'GRAY + 1 ACCENT', badgeTone: 'red', chart: { type: 'bars', items: [{ label: 'PC Web (정상)', value: 85, color: '#cbd5e1' }, { label: 'Android (정상)', value: 82, color: '#cbd5e1' }, { label: 'Mobile Web', value: 78, color: '#cbd5e1' }, { label: 'iOS App (장애!)', value: 48, color: '#ef4444' }] } },
                { id: 'z1', x: 435, y: 40, w: 355, h: 155, tone: 'blue', pulse: true, title: '대시보드 3단 정보 위계 (Z-Pattern)', sub: '임원이 10초 만에 전체 건강도를 읽는 구조', badge: 'LAYOUT', badgeTone: 'blue', lines: ['• 1단(최상단): 핵심 KPI 3~4개 + 전주 대비 Δ', '• 2단(중앙): 시계열 추세 & 핵심 병목 차트', '• 3단(하단): 세부 세그먼트 드릴다운 표'] },
                { id: 'z2', x: 435, y: 225, w: 355, h: 155, tone: 'green', title: '시선 유도 4대 체크리스트', sub: '배포 전 최종 점검', badge: 'CHECKLIST', badgeTone: 'green', lines: ['• 색상은 최대 2~3개(회색 + 강조 1~2개)인가?', '• 범례 대신 선/막대에 직접 라벨을 달았는가?', '• 차트 제목만 읽어도 핵심 결론이 이해되는가?'] }
              ],
              wires: [
                { id: 'a1', d: 'M 404 118 L 435 118', style: 'normal' },
                { id: 'a2', d: 'M 404 300 L 435 300', style: 'ok' }
              ],
              packets: [
                { wire: 'a1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'a2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-8-4-executive-storytelling',
        unit: '8-4',
        title: '경영진 보고서 & 액션 아이템 도출 스토리텔링',
        subtitle: '"내가 고생한 분석 과정"을 시간순으로 나열하지 않고, 결론·임팩트·실행안으로 의사결정을 움직이는 법',
        tags: [
          { text: '스토리텔링', tone: 'mint' },
          { text: '의사결정 보고', tone: 'sand' }
        ],
        goals: [
          '주니어의 "탐정 소설식(과정 나열)" 보고서와 시니어의 "피라미드 원칙(결론 우선 · BLUF)" 보고서 차이 이해',
          'SCQA(상황·전개·질문·답변) 구조로 3분 안에 경영진의 주의를 사로잡는 도입부 설계',
          '관찰(What) → 원인(Why) → 기대 임팩트·실행안(So What / Action) 3단 논리로 행동 유도'
        ],
        legend: [
          { kind: 'bad', label: '과정 나열 (읽다 지침)' },
          { kind: 'meta', label: 'BLUF 결론 우선 피라미드' },
          { kind: 'ok', label: '실행 액션 · ROI 합의' }
        ],
        steps: [
          {
            short: '피라미드 원칙 (BLUF) & SCQA',
            badge: '보고서 구조',
            badgeTone: 'blue',
            title: '경영진은 "SQL을 몇 시간 짰는지" 궁금하지 않습니다 — 첫 페이지 3줄에 결론과 액션을 먼저 쓰세요',
            body: '<p>초보 분석가의 보고서는 자신이 작업한 순서 그대로 <b>"1. 데이터 추출 → 2. 결측치 처리 → 3. 상관분석 → ... → 15페이지. 그래서 결론은..."</b> 식으로 흘러갑니다. 바쁜 의사결정자는 3페이지에서 집중력을 잃고 회의를 끝내 버립니다.</p><p>시니어 보고서는 바바라 민토의 <span class="term">피라미드 원칙(Pyramid Principle / BLUF: Bottom Line Up Front)</span>을 따릅니다. 1페이지 맨 위에 <b>핵심 결론 + 권장 액션 + 예상 재무 임팩트</b>를 먼저 선언하고, 뒷페이지에서 이를 뒷받침하는 3개의 핵심 근거와 차트를 펼칩니다. 세부 쿼리·전처리 가정은 전부 <b>부록(Appendix)</b>으로 내립니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '도입부 30초 공식: SCQA 프레임워크',
              text: 'S(상황: 최근 신규 유입은 +15% 성장 중) → C(전개/위기: 그러나 7일 리텐션이 8%p 급락해 매출 정체) → Q(질문: 왜 첫 주 이탈이 커졌고 무엇을 고쳐야 하는가?) → A(답변: 온보딩 2단계 본인인증 이탈이 주원인이며, 후행 인증 전환 시 월 매출 +1.2억 기대).'
            },
            glossary: [
              {
                term: 'BLUF (Bottom Line Up Front · 두괄식 피라미드)',
                easy: '가장 중요한 핵심 결론과 권장 의사결정을 문서 최상단 첫 문단에 먼저 제시하고, 근거와 세부는 그 아래 계층으로 배치하는 보고 방식입니다.',
                analogy: '신문 기사가 헤드라인과 첫 문단에 핵심 사건을 다 알려주고 뒤로 갈수록 세부 취재를 덧붙이는 역피라미드 구조와 같습니다.',
                examTip: '이메일·슬랙 분석 공유도 [1줄 요약 결론] → [권장 액션 2개] → [핵심 차트 1장] → [상세 링크] 순으로 쓰면 읽힘률이 5배 뜁니다.'
              },
              {
                term: 'SCQA (Situation · Complication · Question · Answer)',
                easy: '배경 합의(S) → 문제·긴장(C) → 핵심 질문(Q) → 해결 답안(A) 4박자로 청중을 자연스럽게 결론으로 몰입시키는 스토리텔링 구조입니다.',
                analogy: '갑자기 차트부터 들이밀지 않고 "우리가 왜 이 자리에 모였는지" 30초 만에 공감대를 형성하는 오프닝 공식입니다.',
                examTip: '이미 문제의식이 공유된 긴급 보고에서는 바로 A(결론)부터 말하고 S-C는 1줄로 압축하는 것이 효과적입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '전처리 과정·실패한 시도까지 시간순으로 나열하는 탐정 소설식 보고' },
              { type: 'add', text: '1페이지 Executive Summary(결론·액션·예상 ROI) 우선 배치 + 세부는 Appendix 분리' }
            ],
            paper: '<b>참고 문헌:</b> Barbara Minto (2009), <i>The Pyramid Principle</i> / Cole Nussbaumer Knaflic (2015), Ch. 7 (Lessons in Storytelling)',
            hud: [
              { label: '1페이지 구성', value: 'BLUF 결론 + 액션 + ROI', level: 'good' },
              { label: '도입 공식', value: 'SCQA 30초 공감 설계', level: 'good' },
              { label: '전처리/SQL', value: '본문 제외 → Appendix', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'jr', x: 24, y: 45, w: 230, h: 330, tone: 'red', title: '주니어 보고서 (역순 나열)', sub: '작업한 시간 순서 그대로 작성', badge: 'BAD FLOW', badgeTone: 'red', lines: ['• p.1: 데이터 테이블 소개', '• p.2: 결측치 14% 처리 방법', '• p.3: 히스토그램 6장 나열', '• p.4: XGBoost 파라미터 튜닝', '• p.9: 겨우 결론 2줄 등장', '', '→ 임원: "그래서 우리가 뭘', '   바꿔야 하죠?" (회의 중단)'] },
                { id: 'sr', x: 300, y: 45, w: 240, h: 150, tone: 'green', pulse: true, title: '시니어 1페이지: BLUF 결론', sub: 'SCQA + 핵심 액션 + 예상 임팩트', badge: 'TOP PYRAMID', badgeTone: 'green', lines: ['• 결론: 온보딩 인증 후행 전환 제안', '• 기대: D7 리텐션 +6%p / 월 +1.2억', '• 의사결정 요청: 2주 A/B 테스트 승인'] },
                { id: 'ev', x: 300, y: 225, w: 240, h: 150, tone: 'blue', title: '본문: 핵심 근거 3가지', sub: '결론을 지지하는 차트 1장씩', badge: '3 PILLARS', badgeTone: 'blue', lines: ['• 근거1: 2단계 퍼널 이탈 62% 집중', '• 근거2: 인증 완료자 리텐션 2.3배', '• 근거3: 개발 공수 3일(저비용·저위험)'] },
                { id: 'app', x: 590, y: 115, w: 200, h: 185, tone: 'neutral', title: '부록 (Appendix)', sub: '질문 시 즉시 펼치는 백업', badge: 'BACKUP', badgeTone: 'amber', lines: ['• SQL 쿼리 · 테이블 정의', '• 통계 검정 상세(p, CI)', '• 한계점 · 제외 세그먼트', '• 대안 옵션 비교표'] }
              ],
              wires: [
                { id: 'r1', d: 'M 420 195 L 420 225', style: 'ok', label: '근거 지지', labelX: 456, labelY: 212 },
                { id: 'r2', d: 'M 540 280 L 590 220', style: 'normal', label: '세부 위임', labelX: 565, labelY: 235 }
              ],
              packets: [
                { wire: 'r1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'r2', kind: 'meta', count: 1, speed: 0.35 }
              ]
            }
          },
          {
            short: 'What → Why → So What(Action) 완결',
            badge: '임팩트 완성',
            badgeTone: 'green',
            title: '"매출이 12% 올랐습니다"는 관찰일 뿐 — "그래서 무엇을 해야 하는가(So What)"까지 써야 분석입니다',
            body: '<p>뛰어난 분석 리포트의 모든 슬라이드는 <b>① What(무슨 일이 일어났는가: 객관적 수치) → ② Why(왜 일어났는가: 세그먼트·인과 검증) → ③ So What / Now What(그래서 팀이 무엇을 실행하고 얼마를 벌 것인가)</b>의 3단계를 완주합니다.</p><p>특히 액션을 제안할 때는 <b>단일 정답만 고집하지 말고 [옵션 A: 빠른 저비용 개선 vs 옵션 B: 근본적 개편]의 기대 효과·리스크·개발 공수를 비교표로 제시</b>한 뒤 "저는 A안을 먼저 2주 A/B 테스트할 것을 추천합니다"라고 명확한 추천 의견을 밝히는 것이 시니어의 품격입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '분석의 마지막 1마일: 한계점(Caveats)과 다음 측정 계획',
              text: '데이터의 한계(예: 비로그인 유저 미포함, 명절 특수 가능성)를 먼저 투명하게 밝히는 분석가가 오히려 신뢰를 얻습니다. 그리고 "출시 2주 뒤 이 지표로 성과를 재검증하겠습니다"라는 추적 일정을 달아 의사결정 루프를 닫으세요.'
            },
            glossary: [
              {
                term: 'So What? 테스트',
                easy: '작성한 문장이나 차트 옆에 "그래서 어쩌라고?(So What?)"를 3번 연속 질문해 실제 행동 변화가 나올 때까지 인사이트를 파고드는 점검법입니다.',
                analogy: '"20대 방문이 줄었다"(What) → "인스타 광고 클릭이 줄었다"(Why) → "소재를 숏폼으로 교체해 주간 유입 2천 명 복구하자"(So What!).',
                examTip: 'So What 질문에 답이 나오지 않는 차트는 보고서에서 과감히 삭제해야 핵심 메시지가 선명해집니다.'
              },
              {
                term: '사이징 (Opportunity Sizing / Impact Estimation)',
                easy: '제안한 개선안을 실행했을 때 예상되는 추가 매출이나 비용 절감 규모를 합리적 가정으로 사전에 어림 계산하는 기술입니다.',
                analogy: '"결제 이탈 10%만 줄여도(현재 월 5만 건 × 10% × 객단가 4만 원 = 월 +2억 원)"처럼 임팩트를 원(₩) 단위로 번역합니다.',
                examTip: '보수적(Low) · 기본(Base) · 낙관적(High) 3단계 범위로 사이징하면 과장 없이 경영진의 우선순위 승인을 끌어냅니다.'
              }
            ],
            changes: [
              { type: 'add', text: '모든 인사이트에 What(관찰) → Why(원인) → So What(옵션·추천·임팩트 사이징) 적용' },
              { type: 'add', text: '분석 한계(Caveats) 투명 명시 및 출시 후 효과 추적(Follow-up) 일정 등록' }
            ],
            paper: '<b>참고 문헌:</b> Brent Dykes (2019), <i>Effective Data Storytelling</i>, Wiley',
            hud: [
              { label: '3단 공식', value: 'What → Why → Action', level: 'good' },
              { label: '임팩트 번역', value: '기대 매출(₩) 사이징', level: 'good' },
              { label: '신뢰 장치', value: '한계(Caveat) 투명 공개', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'w1', x: 24, y: 115, w: 175, h: 185, tone: 'blue', title: '1. What (관찰)', sub: '팩트와 수치 확인', badge: 'FACT', badgeTone: 'blue', lines: ['• 장바구니→결제 -12%p', '• 신규 모바일에 집중', '• p < 0.001 검증'] },
                { id: 'w2', x: 230, y: 115, w: 175, h: 185, tone: 'violet', title: '2. Why (원인)', sub: '세그먼트·인과 규명', badge: 'ROOT CAUSE', badgeTone: 'violet', lines: ['• 배송비 3,000원이', '  결제 직전에 첫 노출', '• VOC 불만 64% 일치'] },
                { id: 'w3', x: 436, y: 115, w: 175, h: 185, tone: 'green', pulse: true, title: '3. Action (제안)', sub: '옵션 비교 + 추천안', badge: 'SO WHAT', badgeTone: 'green', lines: ['• 상품상세에 배송비', '  사전 투명 고지', '• 예상 월매출 +8천만', '• 2주 A/B 테스트 제안'] },
                { id: 'w4', x: 642, y: 115, w: 150, h: 185, tone: 'amber', title: '4. Follow-up', sub: '한계 + 추적 루프', badge: 'CLOSE LOOP', badgeTone: 'amber', lines: ['• 비회원 제외 한계 명시', '• 배포 2주 후 성과 복기', '• 조직 학습 축적'] }
              ],
              wires: [
                { id: 'f1', d: 'M 199 208 L 230 208', style: 'normal' },
                { id: 'f2', d: 'M 405 208 L 436 208', style: 'ok' },
                { id: 'f3', d: 'M 611 208 L 642 208', style: 'ok' }
              ],
              packets: [
                { wire: 'f1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'f2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'f3', kind: 'signal', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'da-m9',
    code: 'Stage 9',
    title: '[심화] 도메인별 실전 케이스 스터디',
    color: '#0f766e',
    lessons: [
      {
        id: 'da-9-1-ecommerce-kpi-drop',
        unit: '9-1',
        title: '[이커머스] 전주 대비 매출 18% 급락 원인 분해 (KPI 트리)',
        subtitle: '월요일 아침 9시 긴급 호출! 30분 만에 가짜 장애를 거르고 진짜 원인(iOS 결제 오류)을 잡아내는 실전 시뮬레이션',
        tags: [
          { text: '이커머스 케이스', tone: 'mint' },
          { text: '원인 진단', tone: 'blue' }
        ],
        goals: [
          '지표 급락 시 0순위 확인 사항(데이터 파이프라인 오류 · 계절/휴일 · 외부 경쟁) 5분 점검 루틴 적용',
          '매출 항등식(Traffic × CVR × AOV)과 세그먼트 교차표(OS × 채널 × 신규/기존)로 원인 국소화',
          '단기 긴급 롤백과 재발 방지 모니터링 알람까지 포함한 시니어급 장애 분석 리포트 완성'
        ],
        legend: [
          { kind: 'warn', label: '0단계: 데이터·외부 점검' },
          { kind: 'data', label: 'KPI 트리 분해' },
          { kind: 'bad', label: '범인 특정 (iOS v5.1)' }
        ],
        steps: [
          {
            short: '0단계 점검 & 매출 항등식 분해',
            badge: '긴급 케이스 Part 1',
            badgeTone: 'amber',
            title: '갑자기 매출이 18% 빠졌다면, 분석보다 먼저 "로그 수집 배치 자체가 깨졌는지" 3분 안에 확인하세요',
            body: '<p>현업 지표 급락 사건의 무려 <b>30~40%는 실제 비즈니스 문제가 아니라 데이터 파이프라인 지연·로깅 SDK 누락·지표 정의 변경 같은 "데이터 버그"</b>입니다. 따라서 0단계로 <b>① 배치 적재 완료 여부 ② PG사 실제 정산 금액과 대시보드 일치 여부 ③ 공휴일·대형 프로모션 종료(기저효과) 여부</b>를 먼저 확인합니다.</p><p>데이터가 정상이고 실제 매출이 -18% 하락했다면, 1단계로 매출을 <code>GMV = 방문자(Traffic) × 구매전환율(CVR) × 객단가(AOV)</code>로 분해합니다. 확인 결과 <b>방문자(+1%)와 객단가(-1%)는 멀쩡하고, 오직 전환율(CVR)만 -18% 급락</b>했음이 5분 만에 드러납니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '지표 급락 진단 4대 축 체크리스트 (내부/외부 2×2)',
              text: '① 데이터 오류(로깅/배치/타임존) ② 외부 요인(공휴일·날씨·경쟁사 세일·포털 검색순위) ③ 내부 마케팅(광고 중단·기저효과) ④ 내부 제품/기술(앱 배포·결제 장애·품절). 이 4축을 MECE로 훑으면 놓치는 원인이 없습니다.'
            },
            glossary: [
              {
                term: '기저효과 (Base Effect)',
                easy: '이번 주가 특별히 망한 게 아니라, 비교 기준인 지난주에 대형 할인 행사가 있어 상대적으로 하락폭이 커 보이는 착시 현상입니다.',
                analogy: '블랙프라이데이 다음 주 매출이 -35% 빠졌다고 장애로 오인하지 않으려면 직전 4주 평시 평균과 함께 비교해야 합니다.',
                examTip: '급락 시 반드시 WoW(전주 대비)뿐 아니라 4주 이동평균 대비, 전년 동기(YoY) 대비 3가지 기준선을 동시 점검합니다.'
              },
              {
                term: '기여도 분해 (Mix Shift / Contribution Analysis)',
                easy: '전체 지표 하락(-18%) 중 어느 세그먼트(예: iOS -16%p, Android -2%p)가 전체 하락의 몇 %를 차지하는지 가중 기여도를 계산하는 방법입니다.',
                analogy: '비중이 1%뿐인 브라우저 전환율이 반토막 나도 전체 매출 영향은 0.5%뿐이므로, "하락률 × 비중"인 기여도로 범인을 찾아야 합니다.',
                examTip: '가장 흔한 실수는 변화율(%)만 보고 트래픽 0.3%짜리 소수 세그먼트를 범인으로 지목하는 것입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '0단계: PG사 원장 교차 대조 및 로깅/기저효과 5분 사전 소거' },
              { type: 'add', text: '1단계: Traffic(+1%) · CVR(-18%!) · AOV(-1%) 분해로 전환율 병목 특정' }
            ],
            paper: '<b>참고 문헌:</b> Product Analytics Root Cause Analysis Playbook (Meta / Airbnb Case Study Standards)',
            hud: [
              { label: '0단계 데이터', value: 'PG 원장 일치 (실제 하락)', level: 'warn' },
              { label: 'Traffic / AOV', value: '+1% / -1% (정상 범위)', level: 'good' },
              { label: '전환율 (CVR)', value: '-18.0% 급락 (핵심!)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'al', x: 24, y: 120, w: 190, h: 175, tone: 'red', pulse: 'bad', title: '긴급 알람: GMV -18%', sub: '전주 대비 급락 (월요일 9시)', badge: 'INCIDENT', badgeTone: 'red', lines: ['• 0단계: PG 정산 일치 (진짜 하락)', '• 0단계: 기저효과/공휴일 없음', '• 즉시 KPI 트리 분해 착수'] },
                { id: 't', x: 280, y: 38, w: 225, h: 105, tone: 'green', title: '1. 방문자 (Traffic): +1%', sub: '유입 채널·광고 정상 유지', badge: 'CLEARED', badgeTone: 'green', lines: ['• 검색·SNS·직접 유입 변동 없음'] },
                { id: 'c', x: 280, y: 162, w: 225, h: 105, tone: 'red', pulse: 'bad', title: '2. 구매전환율 (CVR): -18%!', sub: '전체 하락의 96% 기여', badge: 'SUSPECT', badgeTone: 'red', lines: ['• 5.0% → 4.1% 수직 낙하', '• 퍼널 단계 & OS 교차 분해 진입'] },
                { id: 'a', x: 280, y: 286, w: 225, h: 105, tone: 'green', title: '3. 객단가 (AOV): -1%', sub: '상품 단가·수량 정상', badge: 'CLEARED', badgeTone: 'green', lines: ['• 품절/할인 이슈 없음'] },
                { id: 'nxt', x: 570, y: 120, w: 220, h: 175, tone: 'amber', title: '2단계 집중 드릴다운', sub: 'CVR 급락의 정확한 발생 시점과 축', badge: 'DRILL DOWN', badgeTone: 'amber', lines: ['• 시간축: 목요일 14시부터 급락', '• 퍼널축: 결제수단→결제완료', '• 기기축: iOS vs Android vs Web', '• 버전축: 앱 v5.1 배포 대조'] }
              ],
              wires: [
                { id: 'e1', d: 'M 214 170 L 280 90', style: 'ok' },
                { id: 'e2', d: 'M 214 208 L 280 214', style: 'bad' },
                { id: 'e3', d: 'M 214 245 L 280 338', style: 'ok' },
                { id: 'e4', d: 'M 505 214 L 570 208', style: 'bad', label: '드릴다운', labelX: 538, labelY: 196 }
              ],
              packets: [
                { wire: 'e2', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'e4', kind: 'bad', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '세그먼트 교차 드릴다운 & 재발 방지',
            badge: '긴급 케이스 Part 2',
            badgeTone: 'green',
            title: '목요일 오후 2시, iOS 앱 v5.1의 "간편결제 호출" 구간에서만 전환율이 -45% 폭락한 범인을 잡았습니다',
            body: '<p>CVR 급락을 <b>① 시간별(목 14:00 계단식 하락) ② 퍼널 단계별(장바구니는 정상, "결제하기 클릭 → 결제 완료"만 급락) ③ OS × 앱버전 × 결제수단</b>으로 교차 집계하자 <b>전체 하락의 94%가 iOS v5.1 업데이트 직후 특정 간편결제 SDK 타임아웃</b>에서 발생했음이 단 20분 만에 특정됩니다.</p><p>시니어 분석가는 여기서 끝내지 않습니다. ① 즉시 <b>개발팀에 핫픽스/롤백 요청 + 누적 손실액 추산</b> ② 결제 실패 유저에게 <b>자동 사과 + 복구 쿠폰 발송</b> ③ 향후 같은 사고를 10분 만에 잡도록 <b>OS·결제수단별 실시간 전환율 이상탐지 알람</b>을 구축해 케이스를 완결합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시간 그래프의 모양이 원인을 말해준다',
              text: '① 칼로 자른 듯한 계단식 급락(Step Drop) = 90% 이상 내부 코드 배포·결제 장애·광고 중단! ② 2~3주에 걸친 완만한 우하향(Gradual Decay) = 경쟁사 프로모션·검색 순위 하락·상품 품절 누적·계절성 변화!'
            },
            glossary: [
              {
                term: '계단식 하락 (Step Drop) vs 점진적 하락 (Gradual Decay)',
                easy: '특정 시각에 수직으로 꺾이는 계단식 하락은 주로 기술 장애·배포·설정 오류이고, 서서히 내려가는 점진적 하락은 시장·경쟁·품질 변화 신호입니다.',
                analogy: '체온이 1분 만에 0도로 떨어지면 온도계 고장(장애)이고, 사흘에 걸쳐 오르면 감기(점진 변화)인 것과 같습니다.',
                examTip: '시간 단위(Hourly) 그래프를 먼저 그려 배포 이력(Release Log) 타임스탬프와 겹쳐 보는 것이 장애 분석의 최단 경로입니다.'
              },
              {
                term: '포스트모템 (Postmortem, 장애 회고)',
                easy: '누구의 잘못을 탓하지 않고(Blameless) 장애 원인·손실 규모·탐지 지연 이유·재발 방지 모니터링을 문서화하는 조직 학습 절차입니다.',
                analogy: '항공 사고 조사 보고서처럼 한 번 겪은 장애를 알람과 자동 테스트로 영구 예방하는 장치입니다.',
                examTip: '분석가가 "왜 목요일 장애를 월요일까지 4일간 몰랐는가?"에 답하며 OS별 실시간 알람을 제안하면 시니어 신뢰가 급상승합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '시간×퍼널×OS×버전 교차 드릴다운으로 iOS v5.1 간편결제 오류 20분 특정' },
              { type: 'add', text: '즉시 핫픽스 + 피해 유저 CRM 복구 + 실시간 결제수단별 알람 재발 방지' }
            ],
            paper: '<b>참고 문헌:</b> Google SRE Book — Blameless Postmortem Culture & Real-Time Anomaly Alerting',
            hud: [
              { label: '발생 시각', value: '목 14:00 (계단식 급락)', level: 'bad' },
              { label: '특정 원인', value: 'iOS v5.1 간편결제 타임아웃', level: 'bad' },
              { label: '후속 조치', value: '롤백 + 피해복구 + 알람', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 24, y: 40, w: 375, h: 345, tone: 'red', title: '시간별 결제 완료율: 목 14:00 계단식 붕괴', sub: 'iOS v5.1 배포 직후 급락 (Android는 정상 유지)', badge: 'STEP DROP', badgeTone: 'red', chart: { type: 'equity', series: [{ label: 'Android 결제 완료율 (72% 안정 유지)', color: '#10b981', points: [72, 73, 71, 72, 72, 71, 73, 72] }, { label: 'iOS 결제 완료율 (목 14시 배포 후 39% 추락!)', color: '#ef4444', points: [74, 73, 75, 74, 39, 38, 40, 39] }] } },
                { id: 'act1', x: 435, y: 40, w: 355, h: 155, tone: 'blue', pulse: true, title: '즉시 대응 (0~2시간)', sub: '손실 차단 & 피해 유저 회복', badge: 'MITIGATE', badgeTone: 'blue', lines: ['• iOS v5.1 결제 모듈 긴급 롤백 요청', '• 4일간 누적 손실 GMV 1.4억 원 정량 산출', '• 실패 유저 2,800명 타깃 사과·장바구니 복구 푸시'] },
                { id: 'act2', x: 435, y: 225, w: 355, h: 155, tone: 'green', title: '재발 방지 (포스트모템)', sub: '4일 지연 탐지 → 10분 실시간 탐지', badge: 'PREVENT', badgeTone: 'green', lines: ['• OS × 앱버전 × 결제수단별 15분 단위 알람', '• 신규 앱 배포 시 점진적 롤아웃(10% 카나리)', '• 가드레일 지표 통과 확인 후 100% 배포'] }
              ],
              wires: [
                { id: 'k1', d: 'M 399 118 L 435 118', style: 'bad' },
                { id: 'k2', d: 'M 399 300 L 435 300', style: 'ok' }
              ],
              packets: [
                { wire: 'k1', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'k2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-9-2-saas-churn',
        unit: '9-2',
        title: '[SaaS] 구독 이탈 방어 프로젝트 & 아하 모먼트(Aha Moment)',
        subtitle: 'MRR 폭포수와 순매출 유지율(NRR)을 읽고, 데이터로 온보딩 "아하 모먼트"를 발굴·검증하는 SaaS 성장 케이스',
        tags: [
          { text: 'SaaS 케이스', tone: 'violet' },
          { text: 'NRR · 아하모먼트', tone: 'mint' }
        ],
        goals: [
          'MRR 변동 4요소(New · Expansion · Contraction · Churn)와 순매출 유지율(NRR > 100%) 구조 이해',
          '이탈 고객 vs 장기 잔존 고객 행동 비교로 선행 이탈 신호(Health Score) 포착',
          '상관 후보 발굴 → 인과/A/B 검증으로 진짜 온보딩 "아하 모먼트"를 확정하는 2단계 방법론 습득'
        ],
        legend: [
          { kind: 'ok', label: '신규 · 업셀 확장 (NRR↑)' },
          { kind: 'bad', label: '다운그레이드 · 해지 (Churn)' },
          { kind: 'meta', label: '아하 모먼트 인과 검증' }
        ],
        steps: [
          {
            short: 'MRR 폭포수 & NRR(순매출 유지율)',
            badge: 'SaaS 핵심 지표',
            badgeTone: 'violet',
            title: '최상급 SaaS는 신규 영업을 0건 해도 기존 고객 업셀(Expansion)만으로 매년 매출이 커집니다',
            body: '<p>구독(SaaS) 비즈니스에서 월간 반복 매출(<span class="term">MRR</span>)의 순증가는 반드시 4개 항으로 분해합니다: <code>순 MRR 변동 = New MRR(신규) + Expansion MRR(요금제 상향·좌석 추가) - Contraction MRR(하향) - Churn MRR(해지)</code>.</p><p>여기서 기존 고객군만 떼어내 1년 뒤 매출 유지 비율을 잰 것이 <span class="term">NRR(Net Revenue Retention, 순매출 유지율)</span>입니다. <code>NRR = (기초 MRR + Expansion - Contraction - Churn) ÷ 기초 MRR</code>. 해지보다 업셀이 더 커서 <b>NRR이 110~120%를 넘으면(Negative Net Churn)</b> 기업 가치가 폭발합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '구독 해지는 "해지 버튼 누른 날" 일어난 것이 아니다',
              text: '고객은 보통 실제 해지하기 30~60일 전부터 이미 로그인 빈도, 핵심 기능 사용량, 팀원 초대 수가 뚝 떨어집니다. 이 선행 신호를 묶어 "고객 건강 점수(Customer Health Score)"를 만들면 해지 한 달 전에 선제 방어할 수 있습니다.'
            },
            glossary: [
              {
                term: 'NRR (Net Revenue Retention, 순매출 유지율)',
                easy: '신규 고객을 제외하고 기존 구독 고객들이 1년 뒤(업셀·다운그레이드·해지 모두 합산) 원래 매출의 몇 %를 유지·확장하고 있는지 보는 SaaS 최고 핵심 지표입니다.',
                analogy: '기존 단골 10명이 1억 원을 쓰다가 1명이 떠나(-1천만)도 남은 9명이 상위 플랜으로 올려(+2.5천만) 총 1.15억이 되면 NRR = 115%입니다.',
                examTip: '글로벌 상장 B2B SaaS 우수 기준은 NRR ≥ 110~120%, GRR(업셀 제외 순수 유지율) ≥ 85~90%입니다.'
              },
              {
                term: 'Logo Churn vs Revenue Churn',
                easy: 'Logo Churn은 이탈한 "고객사 수 비율"이고, Revenue Churn은 이탈한 "매출 금액 비율"입니다.',
                analogy: '소액 고객 10곳이 떠나도 대형 엔터프라이즈 1곳이 유지되면 Logo Churn은 높아도 Revenue Churn은 낮게 나타납니다.',
                examTip: '두 지표를 반드시 나란히 보고해야 "소상공인 이탈"인지 "핵심 대형 고객 이탈"인지 구분해 대응할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '총 MRR 대신 New · Expansion · Contraction · Churn 4대 폭포수 분해' },
              { type: 'add', text: '로그인·핵심기능 급감 기반 30일 선행 Customer Health Score 알람 구축' }
            ],
            paper: '<b>참고 문헌:</b> Bessemer Venture Partners — <i>State of the Cloud (NRR & SaaS Benchmarks)</i>',
            hud: [
              { label: '핵심 지표', value: 'NRR ≥ 110% (네거티브 천)', level: 'good' },
              { label: '이탈 분해', value: 'Logo vs Revenue Churn', level: 'good' },
              { label: '선행 방어', value: '해지 30일 전 사용량 급감', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'mrr', x: 24, y: 40, w: 380, h: 345, tone: 'violet', title: '월간 MRR 워터폴 분해 (단위: 백만 원)', sub: '기초 100 → Expansion(+22)이 Churn(-10)을 압도 → NRR 110%!', badge: 'MRR WATERFALL', badgeTone: 'violet', chart: { type: 'bars', items: [{ label: '기초 MRR', value: 80, color: '#64748b' }, { label: '+ New (신규)', value: 24, color: '#3b82f6' }, { label: '+ Expansion', value: 18, color: '#10b981' }, { label: '- Churn/축소', value: 10, color: '#ef4444' }, { label: '기말 MRR(122)', value: 98, color: '#6366f1' }] } },
                { id: 'hlth', x: 435, y: 40, w: 355, h: 160, tone: 'red', pulse: 'bad', title: '해지 30일 전 선행 경고 (Health Score)', sub: '이탈 확정 전 선제 개입(CSM) 트리거', badge: 'EARLY SIGNAL', badgeTone: 'red', lines: ['• 주간 핵심 기능 사용량 전월 대비 -50%↓', '• 관리자(Admin) 계정 14일 미접속', '• 미해결 지원 티켓 2건 이상 누적'] },
                { id: 'def', x: 435, y: 225, w: 355, h: 155, tone: 'green', pulse: true, title: '맞춤 방어 플레이북 실행', sub: '세그먼트 규모별 차별 개입', badge: 'RETENTION PLAY', badgeTone: 'green', lines: ['• 대형 고객 → CSM 1:1 온보딩·활용 워크숍', '• 중소 고객 → 자동 인앱 가이드 · 일시정지 옵션', '• 결과: 월 Churn 4.2% → 2.6% 방어'] }
              ],
              wires: [
                { id: 's1', d: 'M 404 120 L 435 120', style: 'warn' },
                { id: 's2', d: 'M 612 200 L 612 225', style: 'ok', label: '선제 개입', labelX: 650, labelY: 214 }
              ],
              packets: [
                { wire: 's1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 's2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '아하 모먼트 발굴 & 인과 검증',
            badge: '상관 → 인과 실전',
            badgeTone: 'green',
            title: '"7일 내 팀원 3명 초대 시 리텐션 4배!" — 먼저 상관으로 후보를 찾고, 반드시 A/B 테스트로 인과를 검증하세요',
            body: '<p>초기 이탈을 막는 가장 강력한 레버는 <span class="term">아하 모먼트(Aha Moment)</span> 발굴입니다. 1단계(상관 탐색)에서는 가입 첫 7일 내 다양한 행동(문서 작성, 팀원 초대, 슬랙 연동)과 <b>3개월 잔존 여부</b>의 상관계수·결정트리 분기점(예: 팀원 <code>≥ 3명</code> 초대)을 찾아 <b>"도달 시 잔존율 72% vs 미도달 18%"</b>라는 후보를 도출합니다.</p><p>하지만 여기서 멈추면 함정에 빠집니다! <b>원래 열심히 쓸 팀이 팀원도 많이 초대한 것(자기선택 편향)</b>일 수 있기 때문입니다. 따라서 2단계(인과 검증)로 <b>온보딩 화면에서 팀원 초대를 쉽게 유도하는 UX 개편 A/B 테스트</b>를 돌려, 초대율이 올랐을 때 실제 3개월 리텐션도 따라 오르는지 확인해야 비로소 진짜 아하 모먼트가 확정됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '아하 모먼트 3대 조건: 도달률 · 변별력 · 인과성',
              text: '리텐션이 95%라도 전체 가입자 중 1%만 하는 행동(예: API 웹훅 연동)은 온보딩 목표로 부적합합니다. ① 충분한 유저에게 유도 가능하고(도달률), ② 잔존/이탈을 크게 가르고(변별력), ③ A/B 테스트로 리텐션 상승이 입증(인과성)되어야 합니다.'
            },
            glossary: [
              {
                term: '상관 후보 → 인과 확정 (Correlation to Causation)',
                easy: '관측 데이터에서 리텐션과 상관이 높은 초기 행동을 후보로 뽑은 뒤, 그 행동을 촉진하는 A/B 테스트로 실제 리텐션이 오르는지 검증하는 2단계 절차입니다.',
                analogy: '마라톤 완주자들이 고급 러닝화를 신었다(상관)고 해서, 초보자에게 비싼 신발을 사주면 완주율이 오르는지 직접 실험(인과)해 보는 것과 같습니다.',
                examTip: '면접에서 "아하 모먼트를 어떻게 찾고 검증하나요?" 질문에 이 2단계(상관 탐색 + 유도 A/B 검증)를 답하면 시니어급 만점입니다.'
              },
              {
                term: 'TTV (Time to Value, 가치 체감 소요시간)',
                easy: '신규 가입자가 계정을 만든 순간부터 아하 모먼트(핵심 가치)에 처음 도달하기까지 걸리는 시간입니다.',
                analogy: '복잡한 10단계 설문을 없애고 템플릿 1클릭으로 첫 대시보드를 2분 만에 띄워 주면 TTV가 극적으로 단축됩니다.',
                examTip: 'TTV 분포의 중앙값과 P75를 줄이는 것이 SaaS 온보딩 팀의 핵심 입력 지표입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1단계: 가입 7일 내 행동 × D90 잔존율 결정트리/로지스틱으로 아하 후보 발굴' },
              { type: 'add', text: '2단계: 팀원 초대 UX 유도 A/B 테스트로 상관이 아닌 진짜 인과 리텐션 상승 입증' }
            ],
            paper: '<b>참고 문헌:</b> Chamath Palihapitiya (Facebook Growth) / Amplitude & Reforge Activation Framework',
            hud: [
              { label: '1단계 상관후보', value: '7일 내 팀원 3명 초대', level: 'neutral' },
              { label: '2단계 인과검증', value: '유도 A/B → D30 +7%p!', level: 'good' },
              { label: '핵심 입력지표', value: 'TTV 단축 · 활성화율', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 115, w: 205, h: 185, tone: 'blue', title: '1단계: 상관 후보 탐색', sub: 'D7 행동 vs D90 잔존 비교', badge: 'CORRELATION', badgeTone: 'blue', lines: ['• 후보A: 팀원 ≥ 3명 (잔존 72%)', '• 후보B: 문서 ≥ 5개 (잔존 58%)', '• 후보C: 슬랙 연동 (잔존 65%)', '• 주의: 아직 자기선택 혼재!'] },
                { id: 'c2', x: 295, y: 115, w: 215, h: 185, tone: 'violet', pulse: true, title: '2단계: 온보딩 A/B 테스트', sub: '초대 링크 원클릭 유도 UX (B안)', badge: 'CAUSAL TEST', badgeTone: 'violet', lines: ['• A안(기존): 7일 내 초대율 22%', '• B안(개편): 7일 내 초대율 36%', '• 검증 질문: B안의 D30·D90', '  리텐션이 실제로 올랐는가?'] },
                { id: 'c3', x: 575, y: 45, w: 215, h: 145, tone: 'green', title: '진짜 아하 모먼트 확정!', sub: 'D30 리텐션 +6.8%p (p<0.01)', badge: 'VERIFIED AHA', badgeTone: 'green', lines: ['• 인과성 입증 완료!', '• 전사 활성화 북극성 지표 승격'] },
                { id: 'c4', x: 575, y: 225, w: 215, h: 145, tone: 'amber', faded: true, title: '가짜 상관일 때 (기각)', sub: '초대율은 올랐는데 리텐션 불변', badge: 'SPURIOUS', badgeTone: 'amber', lines: ['• 억지 초대는 효과 없음 판명', '• 다음 후보(슬랙 연동) 실험 전환'] }
              ],
              wires: [
                { id: 'a1', d: 'M 229 208 L 295 208', style: 'normal', label: '후보 선정', labelX: 262, labelY: 194 },
                { id: 'a2', d: 'M 510 168 L 575 118', style: 'ok', label: '리텐션↑', labelX: 542, labelY: 128 },
                { id: 'a3', d: 'M 510 248 L 575 298', style: 'warn', label: '변화 없음', labelX: 542, labelY: 286 }
              ],
              packets: [
                { wire: 'a1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'a2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'a3', kind: 'warn', count: 1, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-9-3-fintech-attribution',
        unit: '9-3',
        title: '[핀테크 · 마케팅] 이상거래 탐지(FDS) & 마케팅 어트리뷰션(MTA/MMM)',
        subtitle: '금융 사기 0.1%를 50ms 안에 막는 하이브리드 FDS와 쿠키리스 시대의 광고 기여도(MMM · 증분성) 분석',
        tags: [
          { text: '핀테크 FDS', tone: 'sand' },
          { text: 'MMM · 어트리뷰션', tone: 'blue' }
        ],
        goals: [
          '핀테크 이상거래 탐지(FDS)에서 룰 엔진 + 실시간 ML 하이브리드 구조와 오탐(고객 마찰) vs 미탐(금전 손실) 균형 이해',
          '마지막 클릭(Last-Click)의 한계를 넘어 다중접점 기여(MTA) · 미디어 믹스 모델링(MMM) · 증분성(Incrementality) 비교',
          '광고비 체감 수익(Adstock · Diminishing Returns)을 반영한 채널 예산 최적 배분 원리 파악'
        ],
        legend: [
          { kind: 'bad', label: '사기 거래 차단 (FDS)' },
          { kind: 'data', label: '다채널 마케팅 입력' },
          { kind: 'ok', label: '순수 증분 ROAS 최적화' }
        ],
        steps: [
          {
            short: '핀테크 이상거래 탐지 (FDS)',
            badge: '핀테크 실전',
            badgeTone: 'amber',
            title: '사기 거래를 100% 막겠다고 정상 고객 카드까지 차단하면, 사기보다 고객 이탈 손실이 더 큽니다',
            body: '<p>핀테크·카드사 <span class="term">이상거래 탐지 시스템(FDS)</span>은 전체 결제 중 <b>0.05~0.2%의 극소수 사기</b>를 50ms 이내에 판별해야 합니다. 실무에서는 <b>① 1차 룰 엔진(Rule Engine: 해외 직후 10분 내 국내 결제, 블랙리스트 기기 즉시 차단)</b>과 <b>② 2차 실시간 ML 스코어링(LightGBM: 최근 1시간 송금 빈도·평소 단가 대비 배율)</b>을 결합한 하이브리드 구조를 씁니다.</p><p>핵심은 3단계 액션 분기입니다. 위험 점수 <code>< 0.3</code>은 즉시 승인, <code>0.3~0.8</code>은 차단 대신 <b>추가 인증(ARS/생체인증: Step-Up Auth)</b>으로 정상 고객 오탐(False Positive) 마찰을 최소화하고, <code>> 0.8</code>만 자동 차단합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'FDS 분석가의 특유 난제: 지연 라벨(Delayed Label)과 적대적 변화',
              text: '사기 피해 신고(Chargeback)는 결제 후 2주~2달 뒤에야 들어오므로 최근 데이터에 "정상"으로 찍힌 거래 중 사기가 숨어 있습니다. 또한 사기꾼들은 탐지 규칙을 피해 매주 수법을 바꾸므로(Concept Drift) 주간 피처 모니터링과 재학습이 필수입니다.'
            },
            glossary: [
              {
                term: 'FDS (Fraud Detection System, 이상거래 탐지)',
                easy: '실시간 결제·송금 로그에서 평소 패턴과 다른 탈취·사기 징후를 수십 밀리초 안에 탐지해 추가 인증이나 차단을 수행하는 시스템입니다.',
                analogy: '평소 서울에서 1만 원씩 쓰던 카드가 갑자기 새벽 3시 해외 사이트에서 300만 원 결제를 시도할 때 즉시 확인 전화를 거는 보안관입니다.',
                examTip: '단순 개별 거래가 아니라 "최근 5분/1시간/24시간 누적 횟수·금액(Velocity Feature)"이 FDS에서 가장 강력한 피처입니다.'
              },
              {
                term: 'Step-Up Authentication (단계적 추가 인증)',
                easy: '사기 의심도가 중간 구간인 거래를 무조건 거절(고객 불만)하지 않고, 생체인증·OTP 등 1단계 확인을 추가로 요구해 정상 고객을 살리는 UX 전략입니다.',
                analogy: '의심스럽다고 바로 문전박대하지 않고 신분증 한 번만 더 확인해 정당한 고객은 통과시키는 것과 같습니다.',
                examTip: 'FDS 성과 지표는 [사기 차단율(Recall)] + [정상 고객 오탐률(False Positive Rate)] + [최종 순손실액(사기피해 + 오탐이탈)] 3종으로 관리합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '룰 엔진(명백한 사기) + Velocity 피처 ML(신종 패턴) 하이브리드 FDS 구축' },
              { type: 'add', text: '이분법 차단 대신 [통과 / 추가인증(Step-Up) / 자동차단] 3단계 위험 분기 설계' }
            ],
            paper: '<b>참고 문헌:</b> Yann-Aël Le Borgne et al. (2022), <i>Reproducible Machine Learning for Credit Card Fraud Detection</i>',
            hud: [
              { label: '핵심 피처', value: 'Velocity(단기 빈도·급증)', level: 'good' },
              { label: '마찰 최소화', value: '중간 위험 → Step-Up 인증', level: 'good' },
              { label: '실무 난제', value: '지연 라벨 · 사기수법 진화', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'tx', x: 24, y: 120, w: 185, h: 175, tone: 'blue', title: '실시간 결제 요청', sub: '50ms 이내 판정 요구', badge: 'STREAM', badgeTone: 'blue', lines: ['• 1시간 내 거래 빈도', '• 평소 객단가 대비 배율', '• 기기/IP 국가 불일치'] },
                { id: 'hyb', x: 270, y: 120, w: 225, h: 175, tone: 'violet', pulse: true, title: '하이브리드 FDS 엔진', sub: '1차 룰 엔진 + 2차 ML 스코어', badge: 'RULE + ML', badgeTone: 'violet', lines: ['• 블랙리스트/불가능 이동 → 즉차단', '• Velocity 피처 기반 위험점수 s', '• 주간 Concept Drift 모니터링'] },
                { id: 'ok', x: 565, y: 36, w: 225, h: 105, tone: 'green', title: 'Low Risk (s < 0.3): 즉시 승인', sub: '98.5% 정상 고객 무마찰 결제', badge: 'APPROVE', badgeTone: 'green', lines: ['• 쾌적한 결제 UX 유지'] },
                { id: 'mid', x: 565, y: 162, w: 225, h: 105, tone: 'amber', title: 'Mid Risk (0.3~0.8): 추가 인증', sub: '생체/ARS Step-Up 확인', badge: 'STEP-UP', badgeTone: 'amber', lines: ['• 정상 고객 오탐 이탈 방지!'] },
                { id: 'blk', x: 565, y: 288, w: 225, h: 105, tone: 'red', title: 'High Risk (s > 0.8): 자동 차단', sub: '금전 사기 피해 즉시 방어', badge: 'BLOCK', badgeTone: 'red', lines: ['• 사기 조사팀 큐 자동 전달'] }
              ],
              wires: [
                { id: 'f1', d: 'M 209 208 L 270 208', style: 'normal' },
                { id: 'f2', d: 'M 495 165 L 565 88', style: 'ok' },
                { id: 'f3', d: 'M 495 208 L 565 214', style: 'warn' },
                { id: 'f4', d: 'M 495 250 L 565 340', style: 'bad' }
              ],
              packets: [
                { wire: 'f1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'f2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'f3', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'f4', kind: 'bad', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '마케팅 어트리뷰션 (MTA · MMM · 증분성)',
            badge: '마케팅 분석 심화',
            badgeTone: 'blue',
            title: '브랜드 검색 광고가 ROAS 1000%로 찍히는 이유? 이미 살 마음먹은 고객의 마지막 클릭만 가로챘기 때문입니다',
            body: '<p>전통적인 <b>라스트 클릭(Last-Click)</b>은 유튜브로 관심을 끌고 인스타로 비교한 고객이 마지막에 네이버에 회사 이름을 검색해 들어오면 공로의 100%를 검색 광고에 몰아줍니다. 이를 보완하는 3대 프레임워크가 <b>① <span class="term">MTA(다중접점 기여)</span></b>(유저 로그 기반 Shapley/마르코프 분배, 단 iOS ATT 쿠키 제한 취약) ② <b><span class="term">MMM(미디어 믹스 모델링)</span></b>(개인 쿠키 없이 주간 채널별 광고비와 전체 매출의 회귀·잔존효과 Adstock·체감수익 Hill 곡선으로 TV·오프라인까지 포괄) ③ <b><span class="term">증분성 테스트(Geo-Lift 실험)</span></b>입니다.</p><p>현대 마케팅 사이언스의 정답은 <b>"지역 실험(Geo-Lift)으로 채널별 순수 증분 ROAS(iROAS)를 주기적으로 보정(Calibration)해 MMM 예산 최적화에 먹이는 삼각측량(Triangulation)"</b>입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '한계 ROAS(Marginal ROAS)가 평균 ROAS보다 중요하다',
              text: '검색 광고의 평균 ROAS가 500%라도 이미 포화 상태라 1,000만 원을 더 넣었을 때 추가 매출이 800만 원(한계 ROAS 80%)뿐이라면 예산을 더 쓰면 적자입니다! MMM의 체감수익 곡선(Hill Curve) 기울기가 가장 가파른 채널에 다음 1원을 투자하세요.'
            },
            glossary: [
              {
                term: 'MMM (Marketing Mix Modeling, 미디어 믹스 모델링)',
                easy: '개인 추적 쿠키 없이 과거 2~3년 치 주간 채널별 광고비·가격·계절성 집계 데이터로 각 매체의 매출 기여도와 최적 예산을 추정하는 통계 모델입니다.',
                analogy: 'TV·옥외·유튜브·검색 광고비라는 요리 재료를 매주 다르게 넣었을 때 매출이라는 맛이 어떻게 변하는지 역산하는 베이지안 회귀(Robyn/Meridian)입니다.',
                examTip: '광고 효과가 다음 주까지 서서히 남는 **Adstock(이월효과)**과, 돈을 많이 쓸수록 효율이 꺾이는 **Saturation(포화곡선)** 2가지 변환이 MMM의 핵심입니다.'
              },
              {
                term: '증분성 (Incrementality / iROAS)',
                easy: '"광고를 껐더라면 발생하지 않았을 순수 추가 매출 ÷ 광고비"로, 어차피 살 고객을 가로챈 허수 성과를 제거한 진짜 광고 효율입니다.',
                analogy: '부산 지역만 유튜브 광고를 2주 끄고(Geo-Holdout) 서울·대구와 DiD 비교해 진짜 매출이 얼마나 빠지는지 재는 실험입니다.',
                examTip: 'Meta의 오픈소스 `Robyn`과 Google의 `Meridian`은 Geo-Lift 증분 실험 결과를 사전 분포(Prior)로 넣어 MMM 정확도를 획기적으로 높입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '브랜드 검색·리타게팅에 공로를 몰아주는 Last-Click ROAS 맹신' },
              { type: 'add', text: 'MMM(Adstock·포화곡선) + Geo-Lift 증분 실험 삼각측량으로 한계 ROAS 최적화' }
            ],
            paper: '<b>참고 문헌:</b> Jin et al. (2017, Google), <i>Bayesian Methods for Media Mix Modeling with Carryover and Shape Effects</i> / Meta Robyn',
            hud: [
              { label: 'Last-Click', value: '가로채기 왜곡 심각', level: 'bad' },
              { label: 'MMM 핵심', value: 'Adstock + 포화곡선(Hill)', level: 'good' },
              { label: '예산 배분', value: '한계 iROAS 최대화', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'mta', x: 24, y: 40, w: 230, h: 150, tone: 'blue', title: '1. MTA (유저 경로 기여)', sub: 'Shapley / Markov 다중접점', badge: 'DIGITAL FAST', badgeTone: 'blue', lines: ['• 일일 디지털 소재 최적화 강점', '• 한계: iOS 쿠키 차단·TV 불가'] },
                { id: 'mmm', x: 24, y: 225, w: 230, h: 150, tone: 'violet', pulse: true, title: '2. MMM (거시 믹스 모델)', sub: 'Adstock + 체감수익(Saturation)', badge: 'COOKIELESS', badgeTone: 'violet', lines: ['• 개인 쿠키 불필요 · TV/오프라인 포함', '• 채널별 한계 ROAS 예산 배분'] },
                { id: 'geo', x: 315, y: 115, w: 215, h: 185, tone: 'green', pulse: true, title: '3. Geo-Lift 증분 실험', sub: '특정 지역 광고 OFF (DiD/Causal)', badge: 'GROUND TRUTH', badgeTone: 'green', lines: ['• 순수 증분 매출(iROAS) 실측', '• "어차피 살 고객" 허수 제거', '• MMM 모델 보정(Calibration)용', '  정답 앵커 역할 수행'] },
                { id: 'opt', x: 590, y: 115, w: 200, h: 185, tone: 'amber', title: '삼각측량 예산 최적화', sub: 'Triangulation Framework', badge: 'ALLOCATION', badgeTone: 'amber', lines: ['• 포화 채널(검색) 예산 축소', '• 한계효율 높은 신규 채널 증액', '• 동일 예산으로 순증 매출 +22%'] }
              ],
              wires: [
                { id: 'a1', d: 'M 254 115 L 315 175', style: 'normal' },
                { id: 'a2', d: 'M 254 300 L 315 240', style: 'ok', label: '보정 연동', labelX: 285, labelY: 286 },
                { id: 'a3', d: 'M 530 208 L 590 208', style: 'ok', label: '최적 배분', labelX: 560, labelY: 194 }
              ],
              packets: [
                { wire: 'a1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'a2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'a3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-9-4-portfolio-interview',
        unit: '9-4',
        title: '데이터 분석가 포트폴리오 & 실전 케이스 면접 대비',
        subtitle: '서류에서 10초 만에 통과하는 "비즈니스 임팩트형 포트폴리오"와 시니어 케이스 면접 4단계 공식',
        tags: [
          { text: '커리어 완결', tone: 'mint' },
          { text: '면접 프레임워크', tone: 'violet' }
        ],
        goals: [
          '단순 Kaggle 모델 점수 나열에서 벗어나 [비즈니스 문제 → 지표/가설 → 분석/실험 → 정량 임팩트] 포트폴리오 설계',
          '프로덕트 지표 설계 · 지표 급락 진단 · A/B 테스트 설계 3대 실전 케이스 면접 패턴 마스터',
          '면접관과 대화하듯 사고력을 증명하는 4단계 프레임워크(명확화→구조화→트레이드오프→검증) 체화'
        ],
        legend: [
          { kind: 'bad', label: '기술 나열형 탈락 패턴' },
          { kind: 'data', label: '구조화 사고 (4단계)' },
          { kind: 'ok', label: '합격 임팩트 스토리' }
        ],
        steps: [
          {
            short: '합격하는 비즈니스 임팩트 포트폴리오',
            badge: '포트폴리오 전략',
            badgeTone: 'blue',
            title: '"XGBoost AUC 0.89 달성"보다 "이탈 위험군 상위 12% 타깃으로 월 쿠폰비 40% 절감"이 면접을 부릅니다',
            body: '<p>채용 담당자가 하루 50개의 포트폴리오를 볼 때 가장 먼저 탈락시키는 유형은 <b>"타이타닉/집값 데이터로 모델 5개 돌려보고 정확도 0.91 찍었습니다"</b> 같은 <b>도구 자랑형 프로젝트</b>입니다. 현업이 뽑고 싶은 사람은 코드를 치는 기계가 아니라 <b>데이터로 회사의 돈을 벌고 문제를 해결할 파트너</b>입니다.</p><p>합격하는 프로젝트 1건은 반드시 <b>① 문제 정의(왜 중요한가) ② 지표/데이터 설계(어떻게 정의·정제했는가) ③ 핵심 분석·인과/실험(대안 대비 왜 이 방법인가) ④ 실행 액션 & 사이징(얼마의 임팩트가 기대되는가) ⑤ 한계와 후속 과제</b>의 5막 구조로 작성하세요.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '포트폴리오 프로젝트 3개 황금 조합 (초보→시니어)',
              text: '① [SQL + BI] 퍼널/코호트/RFM 대시보드 구축 및 병목 개선 제안 ② [통계/실험] A/B 테스트 설계·SRM/검정력·인과추론(DiD/PSM) 분석 ③ [Python 모델링] 이탈 예측 + 비용행렬 ROI 임계치 최적화. 이 3종이면 어느 기업이든 핵심 역량이 증명됩니다.'
            },
            glossary: [
              {
                term: 'STAR + Impact 구조',
                easy: '이력서·포트폴리오에서 상황(S)·과제(T)·핵심 분석 행동(A)·정량적 비즈니스 결과(R)를 1줄 임팩트 문장으로 압축하는 기술입니다.',
                analogy: '"SQL로 리텐션 분석함"(X) → "코호트 분석으로 D7 이탈 원인을 규명하고 온보딩 A/B 테스트를 설계해 활성화율을 +5.2%p 개선"(O).',
                examTip: '공개 데이터셋(Olist 브라질 이커머스, Instacart 등)을 쓰더라도 가상 PM에게 보고하는 실무 리포트 형식으로 쓰면 차별화됩니다.'
              },
              {
                term: '의사결정 트레이드오프 기록',
                easy: '왜 중앙값을 썼는지, 왜 이상치를 제거하지 않고 캡핑했는지, 왜 이 지표를 가드레일로 뒀는지 분석가의 판단 근거를 명시하는 것입니다.',
                analogy: '면접관은 완성된 그래프보다 "당신이 그 선택을 내린 이유와 다른 대안의 단점"을 물을 때 진짜 실력을 판별합니다.',
                examTip: 'README 맨 위에 3줄 Executive Summary와 핵심 결론 차트 1장을 배치하면 10초 스크리닝을 가볍게 통과합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '단순 모델 정확도 경쟁 · 차트 30장 나열 · 비즈니스 맥락 없는 프로젝트' },
              { type: 'add', text: 'SQL/BI + A/B·인과추론 + ROI 모델링 3종 임팩트 포트폴리오 구성' }
            ],
            paper: '<b>참고 문헌:</b> Emily Robinson & Jacqueline Nolis (2020), <i>Build a Career in Data Science</i>, Manning',
            hud: [
              { label: '서류 핵심', value: '모델 점수(X) → ROI 액션(O)', level: 'good' },
              { label: '추천 3종', value: 'SQL/BI · 실험/인과 · ML ROI', level: 'good' },
              { label: '첫 화면', value: 'README 3줄 요약 + 핵심차트', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 225, h: 330, tone: 'red', title: '탈락하는 포트폴리오', sub: '기술 나열 · 비즈니스 공백', badge: 'REJECTED', badgeTone: 'red', lines: ['• "타이타닉 생존 예측 84%"', '• "라이브러리 10개 다 써봄"', '• 차트 25장, 결론 0줄', '• 왜 이 지표를 썼는지 없음', '• 실행 액션·비용 고려 없음'] },
                { id: 'p1', x: 295, y: 45, w: 230, h: 100, tone: 'blue', title: '프로젝트 1: SQL + BI 마트', sub: '퍼널 · 코호트 · RFM 대시보드', badge: 'FOUNDATION', badgeTone: 'blue', lines: ['• 병목 특정 + 개선 ROI 사이징'] },
                { id: 'p2', x: 295, y: 162, w: 230, h: 100, tone: 'green', pulse: true, title: '프로젝트 2: A/B · 인과추론', sub: '표본설계 · SRM · DiD/PSM', badge: 'DIFFERENTIATOR', badgeTone: 'green', lines: ['• "상관 아닌 인과" 시니어 차별화'] },
                { id: 'p3', x: 295, y: 278, w: 230, h: 100, tone: 'violet', title: '프로젝트 3: 예측 + ROI 임계치', sub: '이탈 분류 · 비용행렬 컷오프 τ*', badge: 'IMPACT ML', badgeTone: 'violet', lines: ['• 쿠폰 순이익 최대화 시뮬레이션'] },
                { id: 'win', x: 580, y: 115, w: 210, h: 185, tone: 'green', title: '5막 스토리 구조', sub: '모든 프로젝트 공통 표준', badge: 'HIRE READY', badgeTone: 'green', lines: ['1. 문제 정의 & BLUF 요약', '2. 지표/가드레일 & 전처리 근거', '3. 핵심 분석 + 트레이드오프', '4. 액션 제안 & 기대 임팩트(₩)', '5. 한계(Caveat) & 검증 계획'] }
              ],
              wires: [
                { id: 'w1', d: 'M 525 95 L 580 165', style: 'ok' },
                { id: 'w2', d: 'M 525 212 L 580 208', style: 'ok' },
                { id: 'w3', d: 'M 525 328 L 580 250', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '케이스 면접 4단계 마스터 공식',
            badge: '실전 면접 완결',
            badgeTone: 'green',
            title: '면접관이 "인스타 릴스 성공 지표를 설계해보세요"라고 물을 때, 바로 답하지 말고 30초 구조부터 잡으세요',
            body: '<p>데이터 분석가 케이스 면접은 크게 <b>① 지표 설계("새 기능 성공 기준은?") ② 지표 급락 진단("DAU가 15% 빠졌다") ③ 실험/인과 설계("A/B 테스트 어떻게 할까?")</b> 3유형으로 수렴합니다. 합격자는 질문을 듣자마자 산발적으로 답하지 않고 반드시 <b>4단계 프레임워크</b>로 대화를 주도합니다.</p><p><b>1. 명확화(Clarify)</b>: 비즈니스 목표·대상·범위를 2개 질문으로 좁히기 → <b>2. 구조화(Structure)</b>: "3가지 축(북극성·입력·가드레일 / MECE 트리)으로 말씀드리겠습니다" 선언 → <b>3. 트레이드오프(Trade-off)</b>: 지표의 단점과 굿하트 부작용(가드레일) 먼저 짚기 → <b>4. 검증/요약(Verify & Summarize)</b>: SRM·노벨티·네트워크 효과 체크 및 20초 최종 요약!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '면접관의 마음을 훔치는 시니어의 3마디',
              text: '① "답변 전에 제품 목표를 수익화인지 리텐션인지 먼저 확인해도 될까요?" ② "이 지표만 올리면 스팸·이탈 부작용이 생길 수 있어 가드레일로 OOO을 같이 보겠습니다." ③ "만약 A/B 테스트가 불가능한 상황이라면 지역 기반 DiD나 권유 실험(IV)으로 우회 검증하겠습니다."'
            },
            glossary: [
              {
                term: '케이스 면접 4단계 (Clarify → Structure → Trade-off → Verify)',
                easy: '정답을 외워 말하는 것이 아니라, 모호한 실무 문제를 면접관과 함께 구조화하고 리스크를 짚어내는 사고 과정을 보여주는 면접 공식입니다.',
                analogy: '요리 대결에서 바로 칼질부터 하지 않고 손님 취향을 먼저 묻고(Clarify) 코스 구성을 설명(Structure)한 뒤 조리하는 셰프와 같습니다.',
                examTip: '말을 시작하기 전 "구조를 정리할 20초 정도 시간을 주시겠습니까?"라고 요청하는 것은 감점이 아니라 시니어다운 침착함으로 가산점을 받습니다.'
              },
              {
                term: '메타 체크 (Sanity Check & Edge Cases)',
                easy: '답변을 마무리하기 전 극단 상황(신규 유저, 네트워크 간섭, 데이터 유실, 장기 효과)에서 내 설계가 깨지지 않는지 스스로 점검하는 습관입니다.',
                analogy: '면접관이 압박 질문을 던지기 전에 내가 먼저 "한 가지 주의할 점은 양면 마켓 간섭입니다"라고 짚어 주도권을 잡는 기술입니다.',
                examTip: 'Stage 0부터 Stage 9까지 배운 모든 무기(MECE·퍼널·SQL·통계·A/B·인과·모델링·DW·스토리텔링)가 바로 이 4단계 안에서 하나로 연결됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Clarify(질문) → Structure(MECE) → Trade-off(가드레일) → Verify(검증) 4단계 체화' },
              { type: 'add', text: '지표 설계 · 급락 진단 · A/B/인과 3대 면접 유형별 표준 체크리스트 완비' }
            ],
            paper: '<b>참고 문헌:</b> Nick Singh & Kevin Huo (2021), <i>Ace the Data Science Interview</i> / Dan Olsen (2015), <i>The Lean Product Playbook</i>',
            hud: [
              { label: '3대 출제 유형', value: '지표설계 · 급락진단 · 실험', level: 'good' },
              { label: '답변 공식', value: 'Clarify→Structure→Trade-off', level: 'good' },
              { label: '코스 완주', value: '초보 → 시니어 40유닛 완료', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 115, w: 175, h: 185, tone: 'blue', title: '1. Clarify (명확화)', sub: '질문으로 범위 좁히기', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 현재 성장 단계는?', '• 목표: 유입 vs 수익?', '• 20초 구조화 요청'] },
                { id: 's2', x: 230, y: 115, w: 175, h: 185, tone: 'violet', pulse: true, title: '2. Structure (구조화)', sub: 'MECE 뼈대 먼저 선언', badge: 'STEP 2', badgeTone: 'violet', lines: ['• 지표: NSM·입력·가드레일', '• 급락: 0단계→KPI트리', '• 실험: 가설·단위·MDE'] },
                { id: 's3', x: 436, y: 115, w: 175, h: 185, tone: 'amber', title: '3. Trade-off (균형)', sub: '단점·부작용 선제 짚기', badge: 'STEP 3', badgeTone: 'amber', lines: ['• 굿하트 부작용 방지', '• 단기 클릭 vs 장기 리텐션', '• 개발 공수 vs ROI'] },
                { id: 's4', x: 642, y: 115, w: 150, h: 185, tone: 'green', title: '4. Verify (검증)', sub: '엣지케이스 & 요약', badge: 'STEP 4', badgeTone: 'green', lines: ['• SRM · 노벨티 · 간섭', '• RCT 불가 시 DiD/IV', '• 20초 BLUF 마무리'] }
              ],
              wires: [
                { id: 'm1', d: 'M 199 208 L 230 208', style: 'normal' },
                { id: 'm2', d: 'M 405 208 L 436 208', style: 'normal' },
                { id: 'm3', d: 'M 611 208 L 642 208', style: 'ok' }
              ],
              packets: [
                { wire: 'm1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'm2', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'm3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
