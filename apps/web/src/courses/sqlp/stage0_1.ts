import type { CourseModule } from '@diagram-hub/shared';

export const sqlpStage0_1: CourseModule[] = [
  {
    id: 'sqlp-m0',
    code: 'Stage 0',
    title: '워밍업 · DB 내부 엔진과 옵티마이저 직관',
    color: '#0284c7',
    lessons: [
      {
        id: 'sqlp-0-1-sql-lifecycle',
        unit: '0-1',
        title: 'SQL이 실행되는 3단계: 파싱 → 최적화 → 로우소스 생성',
        subtitle: '우리가 보낸 선언적 SQL 문장이 데이터베이스 내부에서 실제 실행 프로그램으로 번역되는 여정',
        tags: [
          { text: '엔진 기초', tone: 'blue' },
          { text: '옵티마이저', tone: 'mint' }
        ],
        goals: [
          'SQL이 "무엇(What)"만 적는 선언적 언어이며, "어떻게(How)"는 옵티마이저가 결정함을 이해',
          'SQL 파싱(Syntax/Semantic 검사) → 최적화(실행계획 생성) → 로우소스 생성 3단계 흐름 파악',
          '같은 결과를 내는 SQL이라도 실행계획에 따라 속도가 수천 배 차이 나는 이유 체감'
        ],
        legend: [
          { kind: 'data', label: 'SQL 텍스트 / 결과 행' },
          { kind: 'meta', label: '파싱 · 최적화 제어' },
          { kind: 'ok', label: '최적 실행계획 통과' }
        ],
        steps: [
          {
            short: 'SQL 파싱 & 최적화',
            badge: '1~2단계',
            badgeTone: 'blue',
            title: 'SQL은 내비게이션 목적지이고, 옵티마이저는 최적 경로를 찾는 길안내 엔진입니다',
            body: '<p>SQL은 "서울역으로 가줘"처럼 <b>원하는 결과(What)</b>만 선언하는 언어입니다. 실제로 어떤 인덱스를 타고 어떤 테이블부터 읽을지(<b>How</b>)는 DBMS 내부의 두뇌인 <span class="term">SQL 옵티마이저(Optimizer)</span>가 결정합니다.</p><p>SQL이 DB에 도착하면 먼저 <span class="term">SQL 파서(Parser)</span>가 문법(Syntax) 오류와 테이블·컬럼 존재 여부 및 권한(Semantic)을 검사하고 파싱 트리를 만듭니다. 이어서 옵티마이저가 통계정보를 바탕으로 수십 가지 후보 경로의 예상 비용(Cost)을 계산해 가장 저렴한 <span class="term">실행계획(Execution Plan)</span>을 선택합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 내비게이션과 도로 교통정보',
              text: '개발자가 SQL을 작성하는 것은 내비게이션에 목적지를 입력하는 일입니다. 옵티마이저는 실시간 교통정보(통계정보)를 보고 고속도로(인덱스)로 갈지 국도(풀 스캔)로 갈지 결정합니다. SQLP 튜닝은 내비게이션이 엉뚱한 막히는 길로 빠지지 않게 안내하는 기술입니다.'
            },
            glossary: [
              {
                term: 'SQL 파싱 (SQL Parsing)',
                easy: 'SQL 문장의 오타·문법 오류와 테이블 권한을 검사하고 실행 트리로 분해하는 첫 단계입니다.',
                analogy: '요리사가 주문서를 보고 메뉴 이름이 맞는지, 재료 창고 접근 권한이 있는지 확인하는 검수 과정입니다.',
                examTip: '파싱은 Syntax Check(문법) → Semantic Check(의미·권한) → Shared Pool 검색 순서로 진행됩니다.'
              },
              {
                term: '옵티마이저 (Optimizer)',
                easy: 'SQL을 가장 적은 비용과 시간으로 처리할 최적의 실행계획을 자동 생성하는 DBMS 핵심 엔진입니다.',
                analogy: '출발지에서 목적지까지 시간·통행료를 계산해 최적 경로를 추천하는 내비게이션 엔진입니다.',
                examTip: '현대 DBMS는 규칙 기반(RBO)이 아닌 통계정보 기반의 비용 기반 옵티마이저(CBO)를 사용합니다.'
              },
              {
                term: '실행계획 (Execution Plan)',
                easy: '옵티마이저가 선택한 테이블 접근 순서, 인덱스 사용 여부, 조인 방식을 트리 형태로 적은 작업 지시서입니다.',
                analogy: '건축 현장에서 어떤 자재를 먼저 옮기고 어떤 순서로 조립할지 적어둔 시공 설계도입니다.',
                examTip: 'SQLP 3과목과 실기 2유형의 핵심은 실행계획을 읽고 비효율 구간을 진단하는 것입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'SQL Parser: 문법(Syntax)·객체/권한(Semantic) 검증 및 파싱 트리 생성' },
              { type: 'add', text: 'CBO Optimizer: 데이터 딕셔너리·통계정보 기반으로 최소 비용 실행계획 산출' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 1.1 SQL 파싱과 최적화 / K-DATA 《SQL 전문가 가이드》 3과목 1장',
            hud: [
              { label: '입력', value: '선언적 SQL (What)', level: 'neutral' },
              { label: '핵심 엔진', value: 'Parser + CBO Optimizer', level: 'good' },
              { label: '산출물', value: '최적 실행계획 (Plan)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'app', x: 24, y: 120, w: 160, h: 170, tone: 'blue', pulse: true, title: '애플리케이션', sub: 'SQL 요청 전송', badge: 'WHAT', badgeTone: 'blue', lines: ['• SELECT * FROM ord', '• WHERE cust_id = :1', '• "결과"만 선언'] },
                { id: 'parser', x: 225, y: 120, w: 175, h: 170, tone: 'amber', title: '1. SQL 파서', sub: 'Syntax & Semantic', badge: 'PARSE', badgeTone: 'amber', lines: ['• 문법 오류 체크', '• 테이블/컬럼 존재 확인', '• 실행 권한 검증', '• 파싱 트리 생성'] },
                { id: 'opt', x: 440, y: 60, w: 175, h: 185, tone: 'violet', pulse: true, title: '2. CBO 옵티마이저', sub: '후보 경로 비용 비교', badge: 'OPTIMIZE', badgeTone: 'violet', lines: ['• Plan A: Cost 1,850', '• Plan B: Cost 42 (선택)', '• 인덱스/조인 방식 결정', '• 최소 비용 경로 채택'] },
                { id: 'stat', x: 440, y: 278, w: 175, h: 112, tone: 'sand', title: '데이터 딕셔너리', sub: '통계정보 · 히스토그램', badge: 'STATS', badgeTone: 'amber', lines: ['• 테이블 행 수 · 블록 수', '• 인덱스 깊이 · 분포도'] },
                { id: 'plan', x: 650, y: 120, w: 142, h: 170, tone: 'green', title: '최적 실행계획', sub: 'Execution Plan', badge: 'HOW', badgeTone: 'green', lines: ['• Index Range Scan', '• NL Join 선택', '• 다음 단계 전달'] }
              ],
              wires: [
                { id: 'w1', d: 'M 184 205 L 225 205', style: 'normal', label: 'SQL', labelX: 204, labelY: 192 },
                { id: 'w2', d: 'M 400 205 L 440 155', style: 'normal', label: '트리', labelX: 416, labelY: 165 },
                { id: 'w3', d: 'M 527 278 L 527 245', style: 'warn', label: '통계 참조', labelX: 562, labelY: 266 },
                { id: 'w4', d: 'M 615 155 L 650 205', style: 'ok', label: '채택', labelX: 638, labelY: 168 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.35 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '로우소스 생성 & 실행',
            badge: '3단계',
            badgeTone: 'green',
            title: '실행계획은 설계도일 뿐, 로우소스 생성기가 실제 실행 코드를 굽고 실행합니다',
            body: '<p>옵티마이저가 만든 실행계획은 아직 개념적인 청사진입니다. 이를 실제로 데이터를 한 건씩 끌어올리는 <b>실행 가능한 코드(프로시저 형태)</b>로 변환하는 단계가 <span class="term">로우소스 생성기(Row-Source Generator)</span>입니다.</p><p>완성된 실행 코드는 메모리의 <code>Library Cache</code>에 저장된 뒤 <span class="term">SQL 실행 엔진</span>이 호출하여 실제 테이블·인덱스 블록에서 레코드를 읽어 애플리케이션으로 반환합니다. 즉, <b>파싱 → 최적화 → 로우소스 생성</b>은 준비 단계이고, 실제 데이터를 퍼 올리는 것은 실행 단계입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '튜닝의 본질: 읽는 블록 수를 줄여라',
              text: 'SQL 성능의 90% 이상은 실행 단계에서 몇 개의 데이터 블록(I/O)을 읽느냐에 달려 있습니다. 옵티마이저가 좋은 로우소스(예: 인덱스 탐색)를 만들도록 인덱스와 SQL 구조를 설계하는 것이 SQLP의 핵심입니다.'
            },
            glossary: [
              {
                term: '로우소스 생성기 (Row-Source Generator)',
                easy: '옵티마이저가 정한 실행계획을 DBMS가 직접 실행할 수 있는 실행 코드(로우소스 트리)로 바꾸는 모듈입니다.',
                analogy: '건축 설계도를 받아서 공장에서 바로 조립할 수 있는 작업 매뉴얼과 부품 목록으로 변환하는 공정입니다.',
                examTip: 'SQL 최적화 과정은 "SQL 파싱 → SQL 최적화 → 로우소스 생성" 3단계로 암기해야 합니다.'
              },
              {
                term: 'SQL 실행 엔진 (Execution Engine)',
                easy: '생성된 로우소스 코드를 실제로 구동해 데이터 블록을 읽고 조인·정렬하여 결과 행을 돌려주는 실행기입니다.',
                analogy: '조립 매뉴얼을 보고 실제로 창고에서 부품을 꺼내 완성품을 만들어 내보내는 현장 작업팀입니다.',
                examTip: 'SQL은 한 번 최적화해 캐싱해 두고, 실행 단계만 수만 번 재사용하는 구조가 가장 이상적입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Row-Source Generator가 실행계획을 실행 가능한 바이너리 코드로 변환' },
              { type: 'add', text: 'Library Cache에 실행 코드 저장 후 SQL 실행 엔진이 블록 I/O 수행' }
            ],
            paper: '<b>핵심 참고:</b> Oracle Database SQL Tuning Guide — SQL Processing Architecture (Parse / Optimize / Row Source Generation / Execute)',
            hud: [
              { label: '3단계 변환', value: 'Row-Source Generator', level: 'good' },
              { label: '캐시 저장소', value: 'Shared Pool (Library Cache)', level: 'good' },
              { label: '성능 병목 1순위', value: '실행 단계 블록 I/O', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'plan', x: 24, y: 120, w: 155, h: 170, tone: 'violet', title: '실행계획 (청사진)', sub: 'Execution Plan', badge: 'PLAN', badgeTone: 'violet', lines: ['• NESTED LOOPS', '• INDEX RANGE SCAN', '• TABLE ACCESS BY ROWID'] },
                { id: 'rsg', x: 220, y: 120, w: 175, h: 170, tone: 'blue', pulse: true, title: '3. 로우소스 생성기', sub: '실행 가능 코드로 컴파일', badge: 'ROW-SOURCE', badgeTone: 'blue', lines: ['• 청사진 → 실행 트리', '• 라이브러리 캐시에 등록', '• 반복 재사용 준비 완료'] },
                { id: 'exec', x: 435, y: 65, w: 170, h: 165, tone: 'green', pulse: true, title: 'SQL 실행 엔진', sub: '실제 데이터 Fetch', badge: 'EXECUTE', badgeTone: 'green', lines: ['• 버퍼 캐시 블록 탐색', '• 조건 필터링 & 조인', '• 결과 집합 스트리밍'] },
                { id: 'cache', x: 435, y: 265, w: 170, h: 125, tone: 'sand', title: 'Buffer Cache / Disk', sub: '실제 테이블 · 인덱스 블록', badge: 'STORAGE', badgeTone: 'amber', lines: ['• 8KB 블록 단위 I/O', '• 최소 블록 접근이 핵심'] },
                { id: 'res', x: 645, y: 120, w: 146, h: 170, tone: 'green', title: '결과 반환 (Fetch)', sub: '애플리케이션 수신', badge: 'RESULT', badgeTone: 'green', lines: ['• 최종 조건 만족 행', '• 부분범위처리 가능', '• 0.01초 고속 응답'] }
              ],
              wires: [
                { id: 'r1', d: 'M 179 205 L 220 205', style: 'normal' },
                { id: 'r2', d: 'M 395 205 L 435 150', style: 'ok', label: '실행 코드', labelX: 414, labelY: 162 },
                { id: 'r3', d: 'M 520 230 L 520 265', style: 'warn', label: '블록 읽기', labelX: 558, labelY: 252 },
                { id: 'r4', d: 'M 605 150 L 645 205', style: 'ok', label: 'Rows', labelX: 632, labelY: 162 }
              ],
              packets: [
                { wire: 'r1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'r2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'r3', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'r4', kind: 'data', count: 3, speed: 0.5 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-0-2-hard-soft-parsing',
        unit: '0-2',
        title: '하드 파싱 vs 소프트 파싱: 라이브러리 캐시와 바인드 변수',
        subtitle: 'SQL 문장의 공백이나 값 하나만 달라도 CPU가 100%로 치솟는 이유와 바인드 변수의 마법',
        tags: [
          { text: '필수 출제', tone: 'violet' },
          { text: '바인드 변수', tone: 'blue' }
        ],
        goals: [
          '하드 파싱(Hard Parsing)과 소프트 파싱(Soft Parsing)의 CPU·메모리 비용 차이 이해',
          '라이브러리 캐시(Library Cache)가 SQL 텍스트 전체를 키로 삼아 실행계획을 공유하는 원리 파악',
          '리터럴 SQL을 바인드 변수(:cust_id)로 치환해 동시 접속 장애를 막는 방법 습득'
        ],
        legend: [
          { kind: 'bad', label: '하드 파싱 (CPU 폭주)' },
          { kind: 'ok', label: '소프트 파싱 (캐시 재사용)' },
          { kind: 'meta', label: '라이브러리 캐시 조회' }
        ],
        steps: [
          {
            short: '리터럴 SQL과 하드 파싱',
            badge: '장애 패턴',
            badgeTone: 'red',
            title: '고객번호를 문자열로 직접 박으면(리터럴) 매번 옵티마이저가 처음부터 다시 계산합니다',
            body: '<p>DBMS는 <code>SGA</code> 안의 <span class="term">라이브러리 캐시(Library Cache)</span>에 한 번 만든 실행계획을 보관해 두고 재사용합니다. 이때 캐시를 찾는 키는 <b>SQL 문장 텍스트 그 자체</b>입니다.</p><p>만약 애플리케이션에서 <code>WHERE cust_id = \'C001\'</code>, <code>\'C002\'</code>, <code>\'C003\'</code>처럼 값을 직접 붙이면(리터럴 SQL), DB는 이를 <b>완전히 다른 SQL</b>로 인식합니다. 결국 초당 수천 건마다 최적화와 로우소스 생성을 새로 수행하는 <span class="term">하드 파싱(Hard Parsing)</span>이 폭주해 CPU 100% 및 Shared Pool Latch 경합 장애가 터집니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: 대소문자·공백 하나 달라도 하드 파싱!',
              text: '`SELECT * FROM emp`와 `select * from emp`는 사람은 같다고 보지만, 라이브러리 캐시 해시 비교에서는 전혀 다른 SQL로 취급되어 하드 파싱이 발생합니다.'
            },
            glossary: [
              {
                term: '하드 파싱 (Hard Parsing)',
                easy: '라이브러리 캐시에 실행계획이 없어서 옵티마이저가 수십 가지 경로를 새로 계산하고 실행 코드를 생성하는 무거운 작업입니다.',
                analogy: '같은 동네로 배달할 때마다 지도를 버리고 처음부터 도로 전체를 측량해서 새 내비게이션 경로를 계산하는 셈입니다.',
                examTip: '하드 파싱이 과다하면 CPU 사용률 급증과 `library cache latch / mutex` 대기 이벤트가 치솟습니다.'
              },
              {
                term: '라이브러리 캐시 (Library Cache)',
                easy: 'SGA의 Shared Pool 내부에 위치하며, 이미 파싱·최적화된 SQL 실행계획과 커서를 저장·공유하는 메모리 영역입니다.',
                analogy: '자주 찾는 요리 레시피를 주방 벽에 붙여두고 요리사 모두가 꺼내 쓰는 공용 레시피 보드입니다.',
                examTip: 'SQL의 저장 단위는 이름이 아니라 SQL 텍스트 전체이므로 리터럴 값이 바뀌면 캐시 미스가 납니다.'
              },
              {
                term: '리터럴 SQL (Literal SQL)',
                easy: '조건절의 값(`\'C001\'`, `100` 등)을 변수 대신 상수 문자열로 SQL에 직접 끼워 넣은 쿼리입니다.',
                analogy: '이름 칸을 빈칸으로 둔 초대장 대신, 하객 1만 명마다 초대장 디자인을 새로 인쇄하는 방식입니다.',
                examTip: 'OLTP 대량 동시 호출 환경에서 리터럴 SQL은 최악의 안티패턴이지만, 배치·DW의 편향 컬럼에서는 예외적으로 쓸 수 있습니다.'
              }
            ],
            changes: [
              { type: 'del', text: '값마다 서로 다른 SQL 텍스트 유입 → Library Cache 미스 연발' },
              { type: 'mod', text: '매 요청마다 CBO 최적화 + Shared Pool 할당 → CPU 100% 및 Latch 경합' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 1.2 SQL 공유 및 재사용',
            hud: [
              { label: '캐시 히트', value: '0% (매번 Miss)', level: 'bad' },
              { label: '파싱 유형', value: 'Hard Parsing 폭주', level: 'bad' },
              { label: '시스템 영향', value: 'CPU 급등 · Latch 대기', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'q1', x: 22, y: 40, w: 200, h: 98, tone: 'red', title: '요청 1 (리터럴)', sub: 'WHERE id = \'C001\'', badge: 'MISS', badgeTone: 'red', lines: ['• 텍스트 해시: #A101', '• 캐시 없음 → 하드 파싱'] },
                { id: 'q2', x: 22, y: 162, w: 200, h: 98, tone: 'red', title: '요청 2 (리터럴)', sub: 'WHERE id = \'C002\'', badge: 'MISS', badgeTone: 'red', lines: ['• 텍스트 해시: #B209', '• 캐시 없음 → 하드 파싱'] },
                { id: 'q3', x: 22, y: 284, w: 200, h: 98, tone: 'red', title: '요청 3 (리터럴)', sub: 'WHERE id = \'C003\'', badge: 'MISS', badgeTone: 'red', lines: ['• 텍스트 해시: #C844', '• 캐시 없음 → 하드 파싱'] },
                { id: 'lc', x: 295, y: 78, w: 215, h: 255, tone: 'amber', pulse: 'bad', title: 'Library Cache (포화)', sub: 'Shared Pool Latch 경합', badge: 'CACHE FULL', badgeTone: 'red', lines: ['• [#A101] Plan (1회 쓰고 방치)', '• [#B209] Plan (1회 쓰고 방치)', '• [#C844] Plan (기존 캐시 밀어냄)', '• 메모리 단편화 & 경합 폭발'] },
                { id: 'cpu', x: 580, y: 120, w: 210, h: 175, tone: 'red', pulse: 'bad', title: '옵티마이저 CPU 과부하', sub: '매번 최적화 · 코드 생성', badge: 'CPU 100%', badgeTone: 'red', lines: ['• 수십 개 후보 경로 재계산', '• 로우소스 매번 재컴파일', '• 전체 서비스 응답 지연'] }
              ],
              wires: [
                { id: 'h1', d: 'M 222 89 L 295 140', style: 'bad' },
                { id: 'h2', d: 'M 222 211 L 295 205', style: 'bad' },
                { id: 'h3', d: 'M 222 333 L 295 270', style: 'bad' },
                { id: 'h4', d: 'M 510 205 L 580 205', style: 'bad', label: '하드 파싱', labelX: 545, labelY: 192 }
              ],
              packets: [
                { wire: 'h1', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'h2', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'h3', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'h4', kind: 'bad', count: 3, speed: 0.55 }
              ]
            }
          },
          {
            short: '바인드 변수 & 소프트 파싱',
            badge: '핵심 해결책',
            badgeTone: 'green',
            title: '바인드 변수(:id)로 틀을 고정하면 실행계획 1개를 수만 명이 공유합니다',
            body: '<p>조건 값을 SQL 안에 직접 넣지 않고 <code>WHERE cust_id = :cust_id</code>처럼 <span class="term">바인드 변수(Bind Variable)</span>를 사용하면, 고객번호가 바뀌어도 SQL 문장 텍스트는 <b>100% 동일</b>합니다.</p><p>최초 1회만 하드 파싱해 실행계획을 라이브러리 캐시에 올려두면, 이후 수만 번의 요청은 캐시에서 실행 코드를 즉시 꺼내 실행하는 <span class="term">소프트 파싱(Soft Parsing)</span>으로 처리됩니다. CPU 소모가 획기적으로 줄고, 메모리도 단 한 칸만 사용합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실무 체크: PreparedStatement & MyBatis #{}',
              text: 'Java의 `PreparedStatement(?)`, MyBatis의 `#{custId}`가 바인드 변수를 사용하는 정석입니다. 반대로 MyBatis `${custId}`는 문자열 치환(리터럴)이므로 하드 파싱 + SQL 인젝션 위험이 동시에 생깁니다.'
            },
            glossary: [
              {
                term: '바인드 변수 (Bind Variable)',
                easy: 'SQL 문장 안에 값 대신 자리표시자(`:id`, `?`)를 두고 실행 시점에만 파라미터 값을 넘기는 방식입니다.',
                analogy: '빈칸만 뚫어둔 인쇄 템플릿(상장 양식) 1장을 만들고, 수상자 이름만 매번 다르게 찍어내는 것과 같습니다.',
                examTip: '바인드 변수는 OLTP에서 하드 파싱을 제거하지만, 값 분포가 극단적으로 치우친 컬럼에서는 히스토그램 활용을 어렵게 만드는 트레이드오프도 있습니다.'
              },
              {
                term: '소프트 파싱 (Soft Parsing)',
                easy: '파싱 직후 라이브러리 캐시에서 이미 만들어진 실행계획을 찾아 최적화 단계를 건너뛰고 바로 실행하는 과정입니다.',
                analogy: '이미 저장해둔 "회사 가는 길" 즐겨찾기를 눌러 경로 재계산 없이 바로 출발하는 것입니다.',
                examTip: '소프트 파싱은 최적화·로우소스 생성을 생략하므로 하드 파싱 대비 CPU와 Latch 경합이 극적으로 적습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'WHERE cust_id = :id 형태로 SQL 텍스트 표준화 (파라미터 분리)' },
              { type: 'add', text: '최초 1회 하드 파싱 후 이후 요청 99.9% 소프트 파싱 재사용' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 1장 — 바인드 변수의 중요성',
            hud: [
              { label: '캐시 히트율', value: '99.9% (1개 Plan 공유)', level: 'good' },
              { label: '파싱 유형', value: 'Soft Parsing', level: 'good' },
              { label: '보안 부수효과', value: 'SQL Injection 원천 차단', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'b1', x: 22, y: 40, w: 200, h: 98, tone: 'blue', title: '요청 1 (바인드)', sub: 'WHERE id = :1  [:1=C001]', badge: 'HIT', badgeTone: 'green', lines: ['• 텍스트 해시: #S777', '• 값만 파라미터로 전달'] },
                { id: 'b2', x: 22, y: 162, w: 200, h: 98, tone: 'blue', title: '요청 2 (바인드)', sub: 'WHERE id = :1  [:1=C002]', badge: 'HIT', badgeTone: 'green', lines: ['• 텍스트 해시: #S777', '• 동일 실행계획 재사용'] },
                { id: 'b3', x: 22, y: 284, w: 200, h: 98, tone: 'blue', title: '요청 3 (바인드)', sub: 'WHERE id = :1  [:1=C003]', badge: 'HIT', badgeTone: 'green', lines: ['• 텍스트 해시: #S777', '• 동일 실행계획 재사용'] },
                { id: 'lc', x: 295, y: 110, w: 215, h: 195, tone: 'green', pulse: true, title: 'Library Cache (쾌적)', sub: '단 1개의 공유 커서 유지', badge: 'SOFT PARSE', badgeTone: 'green', lines: ['• [#S777] Plan (공유 중)', '• 최적화 단계 100% 생략', '• Shared Pool 메모리 절약', '• Latch 경합 최소화'] },
                { id: 'exec', x: 580, y: 110, w: 210, h: 195, tone: 'green', title: 'SQL 실행 엔진 직행', sub: '파라미터만 바인딩해 실행', badge: 'FAST EXEC', badgeTone: 'green', lines: ['• :1 = C001 / C002 / C003', '• CPU 사용률 안정적 유지', '• 초당 수만 TPS 처리 가능'] }
              ],
              wires: [
                { id: 's1', d: 'M 222 89 L 295 160', style: 'ok' },
                { id: 's2', d: 'M 222 211 L 295 207', style: 'ok' },
                { id: 's3', d: 'M 222 333 L 295 255', style: 'ok' },
                { id: 's4', d: 'M 510 207 L 580 207', style: 'ok', label: '즉시 실행', labelX: 545, labelY: 194 }
              ],
              packets: [
                { wire: 's1', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 's2', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 's3', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 's4', kind: 'data', count: 3, speed: 0.55 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-0-3-buffer-cache-io',
        unit: '0-3',
        title: '메모리(SGA/Buffer Cache) vs 디스크 I/O: 블록 단위 읽기의 원리',
        subtitle: '레코드 1건만 원해도 8KB 블록 통째로 읽는 DBMS 저장 구조와 Single/Multiblock I/O',
        tags: [
          { text: 'I/O 메커니즘', tone: 'blue' },
          { text: '핵심 원리', tone: 'mint' }
        ],
        goals: [
          'DBMS의 최소 I/O 단위가 레코드(Row)가 아니라 블록(Block/Page, 보통 8KB)임을 이해',
          '논리적 I/O(Logical I/O)와 물리적 I/O(Physical I/O), 버퍼 캐시 히트율(BCHR) 공식 파악',
          'Single Block I/O(인덱스)와 Multiblock I/O(Table Full Scan)의 차이와 활용 시점 구분'
        ],
        legend: [
          { kind: 'ok', label: '메모리 캐시 히트 (고속)' },
          { kind: 'warn', label: '디스크 물리 I/O (저속)' },
          { kind: 'data', label: '블록 단위 전송' }
        ],
        steps: [
          {
            short: '블록 I/O & 버퍼 캐시',
            badge: '저장 구조',
            badgeTone: 'blue',
            title: '행 1건만 찾아도 8KB 블록 통째로 읽습니다 — 튜닝의 절대 지표는 논리적 블록 I/O!',
            body: '<p>DBMS는 데이터를 레코드 1개씩 읽지 않고, 수십~수백 개의 레코드가 담긴 <span class="term">데이터 블록(Block, Oracle 기본 8KB)</span> 단위로 읽고 씁니다. 디스크에서 블록을 읽으면 먼저 공유 메모리 영역인 <span class="term">DB 버퍼 캐시(Buffer Cache)</span>에 올려두고, 다음 요청은 디스크 대신 메모리에서 읽습니다.</p><p>SQL 처리 과정에서 메모리 버퍼 캐시에서 읽은 총 블록 수를 <span class="term">논리적 I/O(Logical I/O)</span>, 캐시에 없어 디스크에서 읽어 들인 블록 수를 <b>물리적 I/O(Physical I/O)</b>라고 합니다. 물리 I/O는 캐시 상태에 따라 매번 달라지므로, SQLP에서는 <b>논리적 I/O 자체를 줄이는 것</b>이 진정한 SQL 튜닝입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '!',
              title: 'SQLP 단골 공식: BCHR과 논리 I/O',
              text: '버퍼 캐시 히트율(BCHR) = (1 - 물리 I/O ÷ 논리 I/O) × 100. BCHR이 99%라도 같은 블록을 100만 번 반복해서 읽는 비효율 SQL은 여전히 느리고 래치 경합을 유발합니다. 반드시 "논리 I/O(Buffers/CR)"를 줄여야 합니다!'
            },
            glossary: [
              {
                term: '데이터 블록 (Data Block / Page)',
                easy: 'DBMS가 디스크와 메모리 사이에서 데이터를 읽고 쓰는 최소 단위(보통 8KB)입니다.',
                analogy: '도서관에서 책 한 문장만 보고 싶어도 낱장이 아니라 책 1권(블록)을 통째로 꺼내 책상에 올려두는 것과 같습니다.',
                examTip: '1개 행을 읽더라도 1개 블록 전체를 읽어야 하므로, 블록 안에 유효 데이터가 흩어져 있으면 I/O가 폭증합니다.'
              },
              {
                term: '논리적 I/O vs 물리적 I/O',
                easy: '논리적 I/O는 SQL 수행 중 버퍼 캐시를 거쳐 읽은 총 블록 수이고, 물리적 I/O는 캐시 미스로 디스크에서 직접 읽은 블록 수입니다.',
                analogy: '논리 I/O는 "책상 위 책을 들춰본 총 횟수", 물리 I/O는 "책상에 없어서 서고까지 걸어가 꺼내온 횟수"입니다.',
                examTip: '논리 I/O = 물리 I/O + 메모리 히트 블록 수. 물리 I/O는 제어할 수 없으므로 논리 I/O를 줄이는 것이 튜닝 목표입니다.'
              },
              {
                term: 'DB 버퍼 캐시 (DB Buffer Cache)',
                easy: '디스크 I/O를 줄이기 위해 최근에 읽거나 수정한 데이터 블록을 보관하는 SGA 내 공유 메모리 캐시입니다.',
                analogy: '자주 참고하는 서류를 서고에 넣지 않고 바로 꺼내 볼 수 있게 책상 위에 쌓아 두는 공간입니다.',
                examTip: '메모리에서 블록을 읽을 때도 동시성 보호를 위해 Cache Buffers Chains Latch를 획득해야 하므로 과도한 논리 I/O는 CPU를 태웁니다.'
              }
            ],
            changes: [
              { type: 'add', text: '모든 데이터 접근은 Buffer Cache 경유(Direct Path Read 예외)' },
              { type: 'mod', text: 'BCHR 맹신 금지 → 총 논리적 블록 I/O(consistent gets + db block gets) 절감에 집중' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 1.3 데이터베이스 I/O 메커니즘',
            hud: [
              { label: '최소 I/O 단위', value: '1 Block (8KB)', level: 'neutral' },
              { label: '메모리 vs 디스크', value: '수백~수천 배 속도 차', level: 'warn' },
              { label: '튜닝 핵심 지표', value: '논리적 I/O (CR) 감소', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'srv', x: 24, y: 120, w: 170, h: 170, tone: 'blue', pulse: true, title: '서버 프로세스', sub: 'SQL 블록 요청', badge: 'PROCESS', badgeTone: 'blue', lines: ['• 필요 블록 주소(DBA) 해싱', '• 버퍼 캐시 먼저 탐색', '• 논리 I/O 카운트 +1'] },
                { id: 'bc', x: 255, y: 70, w: 225, h: 265, tone: 'green', pulse: true, title: 'SGA · DB 버퍼 캐시', sub: '메모리 블록 캐시 (ns 단위)', badge: 'LOGICAL I/O', badgeTone: 'green', lines: ['• [Block #101] HIT → 즉시 반환', '• [Block #102] HIT → 즉시 반환', '• [Block #908] MISS → 디스크 요청', '• BCHR = (1 - Phys/Log) × 100'] },
                { id: 'disk', x: 560, y: 70, w: 230, h: 125, tone: 'red', title: '디스크 데이터파일', sub: '물리 I/O (ms 단위 · 수천 배 느림)', badge: 'PHYSICAL I/O', badgeTone: 'red', lines: ['• Block #908 디스크 적재', '• 버퍼 캐시에 복사 후 반환'] },
                { id: 'tip', x: 560, y: 225, w: 230, h: 110, tone: 'amber', title: '튜닝 황금 법칙', sub: '물리 I/O는 통제 불가', badge: 'KEY RULE', badgeTone: 'amber', lines: ['• 논리 I/O 감소 = 물리 I/O 감소', '• 메모리 반복 읽기도 CPU 부하'] }
              ],
              wires: [
                { id: 'b1', d: 'M 194 185 L 255 185', style: 'ok', label: '조회', labelX: 224, labelY: 172 },
                { id: 'b2', d: 'M 255 225 L 194 225', style: 'ok', label: 'HIT 반환', labelX: 224, labelY: 243 },
                { id: 'b3', d: 'M 480 132 L 560 132', style: 'warn', label: 'MISS 시 디스크 I/O', labelX: 520, labelY: 118 }
              ],
              packets: [
                { wire: 'b1', kind: 'data', count: 2, speed: 0.48 },
                { wire: 'b2', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'b3', kind: 'warn', count: 1, speed: 0.25 }
              ]
            }
          },
          {
            short: 'Single vs Multiblock I/O',
            badge: '읽기 방식 비교',
            badgeTone: 'violet',
            title: '소량 정밀 타격은 Single Block, 대량 싹쓸이는 Multiblock I/O가 압도적으로 유리합니다',
            body: '<p>디스크에서 블록을 퍼 올리는 방식은 크게 두 가지입니다. 인덱스를 통해 필요한 행의 주소(ROWID)를 따라 <b>한 번에 1블록씩</b> 읽는 것이 <span class="term">Single Block I/O</span>(Wait Event: <code>db file sequential read</code>)입니다.</p><p>반면 테이블 전체를 훑는 Table Full Scan에서는 인접한 블록을 <b>한 번의 OS I/O 호출로 여러 개(예: 16~128블록, 1MB)씩</b> 통째로 퍼 올리는 <span class="term">Multiblock I/O</span>(Wait Event: <code>db file scattered read</code>)를 씁니다. 따라서 전체 데이터의 10~20% 이상을 읽을 때는 인덱스보다 Table Full Scan이 훨씬 빠릅니다!</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'Wait Event 이름 혼동 주의 (SQLP 단골 함정!)',
              text: '`db file sequential read`는 이름에 sequential이 들어가지만 **Single Block I/O(인덱스 랜덤 액세스)**입니다! 반대로 `db file scattered read`가 **Multiblock I/O(Full Scan)**입니다. 버퍼 캐시에 흩뿌려(scattered) 적재하기 때문에 붙은 이름입니다.'
            },
            glossary: [
              {
                term: 'Single Block I/O',
                easy: 'I/O 호출 1회당 데이터 블록을 정확히 1개씩 읽어오는 방식으로, 주로 인덱스 스캔과 테이블 랜덤 액세스에 사용됩니다.',
                analogy: '장바구니 없이 편의점에 가서 물건 1개씩 사고 돌아오기를 반복하는 방식입니다. 2~3개만 살 때 가장 빠릅니다.',
                examTip: 'Wait Event 이름은 `db file sequential read`이며, 대량 데이터 조회에 쓰이면 I/O 호출 횟수가 폭발합니다.'
              },
              {
                term: 'Multiblock I/O',
                easy: 'I/O 호출 1회당 인접한 여러 블록(db_file_multiblock_read_count 설정, 보통 1MB 단위)을 한꺼번에 읽는 방식입니다.',
                analogy: '대형마트 카트를 끌고 한 통로의 물건을 한 번에 쓸어 담는 방식입니다. 대량 구매(Full Scan) 시 압도적으로 빠릅니다.',
                examTip: 'Wait Event 이름은 `db file scattered read`이며, 같은 익스텐트(Extent) 경계 내에서만 묶어서 읽습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '소량 정밀 조회 → Index + Single Block I/O (db file sequential read)' },
              { type: 'add', text: '대량 배치/집계 조회 → Table Full Scan + Multiblock I/O (db file scattered read)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《SQL 전문가 가이드》 3과목 1장 — Sequential vs Random & Single vs Multiblock I/O',
            hud: [
              { label: 'Single Block', value: '1블록/Call (인덱스)', level: 'good' },
              { label: 'Multiblock', value: '최대 1MB/Call (Full Scan)', level: 'good' },
              { label: '단골 함정', value: 'sequential=Single / scattered=Multi', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'sb_src', x: 24, y: 48, w: 225, h: 145, tone: 'blue', title: 'Single Block I/O', sub: 'db file sequential read', badge: '1 BLOCK / CALL', badgeTone: 'blue', lines: ['• 인덱스 리프 → ROWID 추적', '• 1회 OS Call = 1개 블록(8KB)', '• 소량(1~5%) 조회 시 최강'] },
                { id: 'sb_dst', x: 335, y: 48, w: 455, h: 145, tone: 'sand', title: '소량 정밀 액세스 (OLTP)', sub: '필요한 3개 블록만 핀포인트 접근', badge: '3 CALLS', badgeTone: 'green', lines: ['• Call #1 → Block [14]   |   Call #2 → Block [89]   |   Call #3 → Block [204]', '• 만약 10만 건을 이렇게 읽으면? → 10만 번 랜덤 I/O 재앙!', '• 대량 처리에는 절대 부적합'] },
                { id: 'mb_src', x: 24, y: 230, w: 225, h: 145, tone: 'violet', pulse: true, title: 'Multiblock I/O', sub: 'db file scattered read', badge: 'N BLOCKS / CALL', badgeTone: 'violet', lines: ['• Table Full Scan · Index FFS', '• 1회 OS Call = 연속 128블록(1MB)', '• 대량(15%↑) 조회 시 최강'] },
                { id: 'mb_dst', x: 335, y: 230, w: 455, h: 145, tone: 'green', title: '대량 순차 스캔 (배치 · DW)', sub: '인접 블록을 뭉텅이로 적재 (Extent 경계 내)', badge: 'FEW CALLS', badgeTone: 'green', lines: ['• Call #1 → Block [1..128] 일괄 적재   |   Call #2 → Block [129..256]', '• OS I/O 호출 횟수를 최대 1/128로 압축', '• 버퍼 캐시 곳곳에 흩뿌려 저장(scattered)'] }
              ],
              wires: [
                { id: 'm1', d: 'M 249 120 L 335 120', style: 'normal', label: '1개씩', labelX: 292, labelY: 108 },
                { id: 'm2', d: 'M 249 302 L 335 302', style: 'ok', label: '묶음 읽기', labelX: 292, labelY: 290 }
              ],
              packets: [
                { wire: 'm1', kind: 'warn', count: 2, speed: 0.35 },
                { wire: 'm2', kind: 'ok', count: 4, speed: 0.55 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-0-4-exam-strategy',
        unit: '0-4',
        title: 'SQLP 합격 전략: 필기 70문항 + 실기 2문항(30점), 75점 돌파 로드맵',
        subtitle: '국가공인 SQL 전문가 시험의 출제 비중·과락 기준을 해부하고 75점 이상 확실히 합격하는 전략',
        tags: [
          { text: '시험 전략', tone: 'sand' },
          { text: '합격 로드맵', tone: 'mint' }
        ],
        goals: [
          'SQLP 시험 구성(필기 객관식 70문항 70점 + 실기 서술형 2문항 30점, 총 180분) 완벽 이해',
          '합격 기준(총점 75점 이상 + 과목별 40% 미만 과락 주의)과 실기 2문항의 결정적 비중 파악',
          '초보자부터 실무자까지 10개 스테이지를 75점+ 전략으로 완주하는 학습 우선순위 수립'
        ],
        legend: [
          { kind: 'ok', label: '고배점 핵심 집중 영역' },
          { kind: 'data', label: '과목 점수 합산 흐름' },
          { kind: 'warn', label: '과락 주의선 (40%)' }
        ],
        steps: [
          {
            short: 'SQLP 시험 구조 & 과락선',
            badge: '공식 출제기준',
            badgeTone: 'blue',
            title: '총 180분, 필기 70점 + 실기 30점 중 75점 이상! 실기 한 문제만 놓쳐도 위험합니다',
            body: '<p>한국데이터산업진흥원(K-DATA)이 주관하는 국가공인 <span class="term">SQLP(SQL 전문가)</span>는 단일 시험(180분) 안에 <b>필기 객관식 70문항(각 1점 = 70점)</b>과 <b>실기 필답형 2문항(각 15점 = 30점)</b>을 함께 치릅니다.</p><p>과목 배점은 <b>1과목 데이터 모델링(10문항 · 10점)</b>, <b>2과목 SQL 기본 및 활용(20문항 · 20점)</b>, <b>3과목 SQL 고급 활용 및 튜닝(40문항 · 40점 + 실기 2문항 30점 = 총 70점!)</b>입니다. 총점 <b>75점 이상</b>이어야 하며, <b>어느 한 과목이라도 40% 미만이면 즉시 과락</b> 처리됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '압도적 비중: 3과목 + 실기 = 전체의 70%!',
              text: 'SQLD(개발자)는 1·2과목만 보지만, SQLP는 **3과목(튜닝 객관식 40점 + 실기 30점)**이 전체 배점의 70%를 차지합니다. 또한 1과목은 10문항 중 4문항 미만이면 과락이므로 기본 개념을 절대 소홀히 하면 안 됩니다.'
            },
            glossary: [
              {
                term: 'SQLP 과락 기준 (과목별 40%)',
                easy: '총점이 75점을 넘더라도 1과목(4점 미만), 2과목(8점 미만), 3과목(필기+실기 합산 28점 미만) 중 하나라도 미달이면 불합격하는 규정입니다.',
                analogy: '전 과목 평균이 90점이어도 영어 점수가 기준 미달이면 탈락하는 입시 최저학력기준과 같습니다.',
                examTip: '특히 1과목은 문항 수가 10개뿐이라 6개 이상 안정적으로 확보해야 과락 공포에서 벗어납니다.'
              },
              {
                term: 'SQLP 실기 필답형 (2문항 · 30점)',
                easy: '시험지에 직접 고난도 SQL 작성(1문항 · 15점)과 실행계획 분석 및 인덱스/쿼리 튜닝(1문항 · 15점)을 서술하는 영역입니다.',
                analogy: '객관식 만점이 70점이므로, 실기에서 최소 15~20점 이상을 따내야 75점 합격 문턱을 넘을 수 있는 결정적 관문입니다.',
                examTip: '실기는 부분점수가 존재하므로 백지로 내지 말고 논리적 원인 진단과 인덱스 설계안을 구조화해 적어야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '총 72문항(객관식 70 + 실기 2) / 180분 / 100점 만점 중 75점 합격' },
              { type: 'mod', text: '객관식 70점 만점 구조 → 실기 2문항(30점) 정복이 합격의 필수 조건' }
            ],
            paper: '<b>공식 기준:</b> 한국데이터산업진흥원(K-DATA) 국가공인 SQL 전문가(SQLP) 출제기준 및 시험안내',
            hud: [
              { label: '시험 시간', value: '180분 (72문항)', level: 'neutral' },
              { label: '합격 기준', value: '총 75점↑ (과락 40%)', level: 'warn' },
              { label: '3과목+실기 비중', value: '70점 / 100점 (70%)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 40, w: 215, h: 105, tone: 'blue', title: '1과목: 데이터 모델링', sub: '객관식 10문항 (10점)', badge: '과락 4점', badgeTone: 'amber', lines: ['• 목표: 8~9점 확보', '• 정규화 · 식별자 · 성능모델링'] },
                { id: 's2', x: 24, y: 162, w: 215, h: 105, tone: 'green', title: '2과목: SQL 기본/활용', sub: '객관식 20문항 (20점)', badge: '과락 8점', badgeTone: 'amber', lines: ['• 목표: 17~18점 확보', '• JOIN · 윈도우 · 계층 · 그룹함수'] },
                { id: 's3', x: 24, y: 284, w: 215, h: 105, tone: 'violet', pulse: true, title: '3과목: 고급 SQL · 튜닝', sub: '객관식 40문항 (40점)', badge: '핵심 40%', badgeTone: 'violet', lines: ['• 목표: 32~35점 확보', '• 인덱스 · 조인 · 옵티마이저 · Lock'] },
                { id: 'prac', x: 300, y: 215, w: 235, h: 174, tone: 'amber', pulse: true, title: '실기 필답형 (2문항 · 30점)', sub: '3과목에 합산 (과락 합 28점)', badge: '승부처 30%', badgeTone: 'red', lines: ['• 실기 1번 (15점): 한 방 고급 SQL', '• 실기 2번 (15점): 실행계획 튜닝', '• 목표: 최소 20~24점 확보', '• 부분점수 전략 필수'] },
                { id: 'pass', x: 590, y: 105, w: 202, h: 205, tone: 'green', pulse: true, title: '최종 합격: 75점+', sub: '안전 목표 점수: 80~85점', badge: 'SQLP PASS', badgeTone: 'green', lines: ['• 1과목: 8점', '• 2과목: 17점', '• 3과목 객관식: 34점', '• 실기 2문항: 22점', '• 합계: 81점 합격!'] }
              ],
              wires: [
                { id: 'e1', d: 'M 239 92 L 590 160', style: 'normal' },
                { id: 'e2', d: 'M 239 214 L 590 205', style: 'ok' },
                { id: 'e3', d: 'M 239 336 L 300 320', style: 'warn', label: '3과목 합산', labelX: 268, labelY: 346 },
                { id: 'e4', d: 'M 535 280 L 590 250', style: 'ok', label: '최종 합산', labelX: 562, labelY: 280 }
              ],
              packets: [
                { wire: 'e1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'e2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'e3', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'e4', kind: 'ok', count: 3, speed: 0.5 }
              ]
            }
          },
          {
            short: '180분 배분 & 10단계 학습법',
            badge: '고득점 전략',
            badgeTone: 'green',
            title: '객관식은 100분 안에 끝내고, 실기 2문항에 80분을 투자하는 것이 합격 공식입니다',
            body: '<p>SQLP 시험장에서는 180분이 길어 보이지만, 3과목 실행계획 판독과 실기 2문항 작성·검산에 들어가면 시간이 턱없이 부족합니다. 합격자들의 표준 시간 배분은 <b>객관식 70문항 90~100분(문항당 1.3분) → 실기 1번(SQL 작성) 35분 → 실기 2번(튜닝) 35분 → OMR 마킹 및 검산 10~20분</b>입니다.</p><p>학습은 <b>1·2과목(Stage 1~2)</b>으로 SQL 문법과 모델링 기본기를 다진 뒤, <b>B-Tree 인덱스(Stage 3) → 3대 조인(Stage 4) → 옵티마이저/힌트(Stage 5) → 소트/대량DML/Lock(Stage 6~8) → 실기 서술(Stage 9)</b> 순으로 엔진의 인과관계를 연결해야 암기가 아닌 이해로 고득점이 나옵니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '학습 순서 팁: "친절한 SQL 튜닝" + "노랭이" 병행',
              text: '본 코스의 Stage 3~8은 《친절한 SQL 튜닝》과 공식 가이드의 핵심 원리를 움직이는 도식으로 재구성했습니다. 각 Stage를 마친 뒤 K-DATA 실전문제(노랭이)의 해당 단원 문제를 풀면 합격권에 직행합니다.'
            },
            glossary: [
              {
                term: '1-Pass SQL 작성 원칙',
                easy: '동일 테이블을 여러 번 반복해서 읽지 않고, 윈도우 함수·CASE 집계 등을 활용해 단 한 번의 스캔으로 요구 결과를 뽑아내는 기법입니다.',
                analogy: '마트에서 사과 사러 1번, 배 사러 1번 따로 다녀오는 대신 카트 한 번 끌고 둘 다 담아오는 것입니다.',
                examTip: 'SQLP 실기 1유형은 결과가 맞아도 같은 테이블을 불필요하게 여러 번 스캔하면 감점되는 경우가 많습니다.'
              },
              {
                term: '튜닝 4단계 프레임워크',
                easy: '실기 2유형에서 ① 실행계획 병목 진단 → ② 최적 인덱스 설계 → ③ 힌트·SQL 재작성 → ④ 예상 I/O 개선 효과 순으로 답안을 구성하는 틀입니다.',
                analogy: '의사가 진찰(원인) → 처방(인덱스/SQL) → 예후 설명(성능 개선) 순서로 차트를 작성하는 표준 절차입니다.',
                examTip: '답안에 변경할 인덱스의 컬럼 순서를 정확히 적고, 힌트로 조인 순서와 방식을 명시하면 만점에 가까워집니다.'
              }
            ],
            changes: [
              { type: 'add', text: '시간 배분: 객관식 95분 + 실기 2문항 70분 + 마킹/검산 15분' },
              { type: 'add', text: '학습 구조: 기초(Stage 0~2) → 튜닝 코어(Stage 3~5) → 심화/실기(Stage 6~9)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《SQL 자격검정 실전문제(노랭이)》 및 조시형 (2018) 《친절한 SQL 튜닝》 학습 로드맵',
            hud: [
              { label: '객관식 배분', value: '90~100분 (70문항)', level: 'good' },
              { label: '실기 배분', value: '70분 (2문항 · 30점)', level: 'warn' },
              { label: '검산/마킹', value: '최소 15분 확보', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 55, w: 175, h: 150, tone: 'blue', title: 'Phase 1: 기초 다지기', sub: 'Stage 0 ~ Stage 2', badge: '30점 기반', badgeTone: 'blue', lines: ['• DB 엔진 · 블록 I/O', '• 모델링 · 정규화', '• JOIN · 윈도우 · 계층'] },
                { id: 't2', x: 222, y: 55, w: 185, h: 150, tone: 'violet', pulse: true, title: 'Phase 2: 튜닝 3대 코어', sub: 'Stage 3 ~ Stage 5', badge: '핵심 엔진', badgeTone: 'violet', lines: ['• B-Tree 인덱스 & CF', '• NL / Merge / Hash 조인', '• CBO · 실행계획 · 힌트'] },
                { id: 't3', x: 430, y: 55, w: 175, h: 150, tone: 'amber', title: 'Phase 3: 고난도 심화', sub: 'Stage 6 ~ Stage 8', badge: '변별력 킬러', badgeTone: 'amber', lines: ['• 소트 생략 · 페이징', '• 대량 DML · 파티션 · 병렬', '• Lock · MVCC · 격리수준'] },
                { id: 't4', x: 628, y: 55, w: 164, h: 150, tone: 'green', pulse: true, title: 'Phase 4: 실기 30점', sub: 'Stage 9 워크스루', badge: '합격 완성', badgeTone: 'green', lines: ['• 1유형: 1-Pass SQL', '• 2유형: 실행계획 튜닝', '• 감점 0 체크리스트'] },
                { id: 'bar', x: 24, y: 242, w: 768, h: 145, tone: 'neutral', title: '180분 시험장 골든 타임 배분 차트 (단위: 분)', sub: '실기에 최소 70분 확보해야 안정적 75점+ 달성', chart: { type: 'bars', items: [{ label: '1·2과목 객관식(30문항)', value: 35, color: '#3b82f6' }, { label: '3과목 객관식(40문항)', value: 60, color: '#8b5cf6' }, { label: '실기 1번 (SQL 작성)', value: 35, color: '#f59e0b' }, { label: '실기 2번 (튜닝 서술)', value: 35, color: '#10b981' }, { label: 'OMR 마킹 & 최종 검산', value: 15, color: '#64748b' }] } }
              ],
              wires: [
                { id: 'p1', d: 'M 199 130 L 222 130', style: 'normal' },
                { id: 'p2', d: 'M 407 130 L 430 130', style: 'ok' },
                { id: 'p3', d: 'M 605 130 L 628 130', style: 'ok' }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'p3', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'sqlp-m1',
    code: 'Stage 1',
    title: '[1과목] 데이터 모델링 & 성능 모델링',
    color: '#2563eb',
    lessons: [
      {
        id: 'sqlp-1-1-entity-identifier',
        unit: '1-1',
        title: '엔터티·속성·관계·식별자 핵심: 모델링의 뼈대 세우기',
        subtitle: '업무 데이터를 추상화하는 3단계 모델링과 주식별자·식별자/비식별자 관계의 실전 기준',
        tags: [
          { text: '1과목 핵심', tone: 'blue' },
          { text: 'ERD 기초', tone: 'sand' }
        ],
        goals: [
          '개념·논리·물리 모델링 3단계와 3층 스키마(외부·개념·내부)의 독립성 이해',
          '엔터티 분류(유형/개념/사건 · 기본/중심/행위)와 속성(기본/설계/파생) 구분',
          '주식별자 4대 특징과 식별자 관계(실선) vs 비식별자 관계(점선) 선택 기준 파악'
        ],
        legend: [
          { kind: 'data', label: '식별자 상속 (실선 PK)' },
          { kind: 'meta', label: '비식별자 참조 (점선 FK)' },
          { kind: 'ok', label: '설계 기준 통과' }
        ],
        steps: [
          {
            short: '엔터티 · 속성 · 관계',
            badge: '모델링 3요소',
            badgeTone: 'blue',
            title: '엔터티는 명사(사물), 속성은 성질, 관계는 둘을 잇는 동사입니다',
            body: '<p>데이터 모델링은 현실 세계의 업무를 <b>개념적 → 논리적 → 물리적</b> 3단계로 추상화하는 과정입니다. 그 핵심 구성요소는 관리 대상인 <span class="term">엔터티(Entity)</span>, 엔터티가 갖는 최소 의미 단위인 <span class="term">속성(Attribute)</span>, 그리고 엔터티 간의 업무적 연관성인 <b>관계(Relationship)</b>입니다.</p><p>엔터티는 발생 시점에 따라 <b>기본(키) 엔터티</b>(고객·상품) → <b>중심 엔터티</b>(주문·계약) → <b>행위 엔터티</b>(주문상세·결제이력)로 나뉘며, 속성은 <b>기본·설계·파생 속성</b>으로 구분됩니다. 특히 속성은 반드시 <b>하나의 값(원자성)</b>만 가져야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '1과목 빈출: 엔터티 5대 조건 & 3층 스키마',
              text: '엔터티는 반드시 ① 업무에 필요하고 ② 유일한 식별자가 있으며 ③ 2개 이상의 인스턴스(행)와 ④ 2개 이상의 속성(열)을 갖고 ⑤ 다른 엔터티와 최소 1개 이상의 관계(통계/코드성 예외)가 있어야 합니다.'
            },
            glossary: [
              {
                term: '엔터티 (Entity)',
                easy: '업무에서 데이터를 저장하고 관리해야 하는 사람·사물·사건의 집합(물리적으로는 테이블)입니다.',
                analogy: '학교에서 학생 명부(학생), 교과목 목록(과목), 수강신청서(수강) 각각이 하나의 엔터티입니다.',
                examTip: '발생 시점 분류(기본 → 중심 → 행위)와 유무형 분류(유형 · 개념 · 사건)를 헷갈리지 않게 구분하세요.'
              },
              {
                term: '파생 속성 (Derived Attribute)',
                easy: '다른 속성들을 계산해서 만들어지는 속성(예: 합계금액 = 단가 × 수량, 평균점수)입니다.',
                analogy: '영수증의 품목별 가격만 있으면 언제든 계산할 수 있지만, 편의를 위해 맨 아래 적어둔 총합계 칸입니다.',
                examTip: '파생 속성은 조회 성능을 높여주지만 원본 변경 시 정합성(동기화) 유지 비용이 생기므로 꼭 필요할 때만 둡니다.'
              },
              {
                term: '3층 스키마 (외부 · 개념 · 내부)',
                easy: '사용자 관점(외부), 전사 통합 논리 구조(개념), 물리 저장 구조(내부)를 분리해 데이터 독립성을 보장하는 ANSI-SPARC 구조입니다.',
                analogy: '운전자 계기판(외부)과 차량 설계도(개념), 엔진 내부 배선(내부)을 분리해 배선을 바꿔도 계기판은 그대로 쓰는 원리입니다.',
                examTip: '논리적 독립성은 개념 스키마 변경 시 외부 스키마 불변, 물리적 독립성은 내부 스키마 변경 시 개념/외부 불변입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '발생 시점 분류: 기본(고객) → 중심(주문) → 행위(주문내역/변경이력)' },
              { type: 'add', text: 'IE 표기법(까마귀발) vs Barker 표기법의 선택성(점선/실선)·기수성 구분' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 1과목 1장 — 데이터 모델링의 이해',
            hud: [
              { label: '엔터티 조건', value: '인스턴스 2↑ · 속성 2↑', level: 'good' },
              { label: '속성 원칙', value: '단일 값 (1속성 1값)', level: 'good' },
              { label: '관계 종류', value: '존재 관계 vs 행위 관계', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'base', x: 24, y: 60, w: 225, h: 155, tone: 'blue', title: '기본 엔터티 (Basic)', sub: '독립 생성 · 고유 주식별자', badge: '1단계', badgeTone: 'blue', lines: ['• 예: 고객, 상품, 부서, 사원', '• 타 엔터티로부터 상속 없음', '• 업무의 기준 정보 역할'] },
                { id: 'main', x: 296, y: 60, w: 225, h: 155, tone: 'violet', pulse: true, title: '중심 엔터티 (Main)', sub: '기본 엔터티로부터 파생', badge: '2단계', badgeTone: 'violet', lines: ['• 예: 주문, 계약, 청구, 매출', '• 업무 핵심 프로세스 중심', '• 대량 데이터 발생 시작'] },
                { id: 'act', x: 568, y: 60, w: 225, h: 155, tone: 'green', title: '행위 엔터티 (Active)', sub: '2개 이상 부모에서 파생', badge: '3단계', badgeTone: 'green', lines: ['• 예: 주문상세, 결재이력', '• 가장 빠르게 대량 증가', '• 파티셔닝/튜닝 최우선 대상'] },
                { id: 'sch', x: 24, y: 255, w: 769, h: 135, tone: 'sand', title: 'ANSI-SPARC 3층 스키마와 데이터 독립성', sub: '계층을 분리해 변경 파급을 차단', badge: '3-LEVEL', badgeTone: 'amber', lines: ['• 외부 스키마 (View / 사용자 관점)  <-- 논리적 독립성 -->  개념 스키마 (전사 통합 ERD · 규칙)', '• 개념 스키마 (논리 테이블 구조)    <-- 물리적 독립성 -->  내부 스키마 (인덱스 · 파티션 · 저장 블록)', '• 시험 포인트: ERD에는 존재 관계(부서-사원)와 행위 관계(고객-주문)를 표기법상 구분하지 않음!'] }
              ],
              wires: [
                { id: 'en1', d: 'M 249 137 L 296 137', style: 'normal', label: '1:N', labelX: 272, labelY: 124 },
                { id: 'en2', d: 'M 521 137 L 568 137', style: 'ok', label: '1:N', labelX: 544, labelY: 124 }
              ],
              packets: [
                { wire: 'en1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'en2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '주식별자 & 식별/비식별 관계',
            badge: '실무·시험 단골',
            badgeTone: 'violet',
            title: '부모 PK를 내 PK로 삼으면 식별자(실선), 일반 컬럼으로 두면 비식별자(점선)입니다',
            body: '<p>엔터티의 각 인스턴스를 유일하게 구분하는 <span class="term">주식별자(Primary Key)</span>는 <b>유일성 · 최소성 · 불변성 · 존재성(NOT NULL)</b>의 4가지 특징을 갖습니다.</p><p>부모의 주식별자를 자식의 <b>주식별자(PK) 일부로 상속</b>받으면 <span class="term">식별자 관계(실선)</span>, 자식의 <b>일반 속성(FK)</b>으로만 받으면 <span class="term">비식별자 관계(점선)</span>입니다. 식별자 관계만 무작정 쓰면 손자·증손자 테이블로 내려갈수록 PK 컬럼이 5~6개로 불어나 SQL 조인이 매우 복잡해집니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '식별자 vs 비식별자 선택 기준 (SQLP 1과목 단골)',
              text: '부모 없이 자식이 존재할 수 없고 강한 생명주기를 공유하면 **식별자 관계(실선)**를 씁니다. 반면 부모 없이 자식이 독립 존재하거나, 상속 PK가 너무 길어져 SQL 복잡도가 커지면 **비식별자 관계(점선) + 인조식별자**로 끊어주는 것이 정석입니다.'
            },
            glossary: [
              {
                term: '주식별자 4대 특징 (유·최·불·존)',
                easy: '유일성(중복 불가), 최소성(꼭 필요한 컬럼만), 불변성(값이 바뀌지 않음), 존재성(NULL 불가)을 만족해야 합니다.',
                analogy: '주민등록번호처럼 모든 국민을 중복 없이 구분하고 평생 바뀌지 않으며 비어있을 수 없는 고유 번호입니다.',
                examTip: '대체여부에 따라 본질식별자(업무 의미 있음) vs 인조식별자(일련번호/시퀀스)로 나뉘며, 인조식별자 남용 시 중복 데이터 위험이 생깁니다.'
              },
              {
                term: '식별자 관계 (Identifying Relationship)',
                easy: '부모 엔터티의 PK가 자식 엔터티의 PK 구성요소로 내려오는 강한 연결 관계(ERD 실선)입니다.',
                analogy: '주문서(주문번호) 없이 주문상세(주문번호+순번)가 홀로 존재할 수 없는 종속 구조입니다.',
                examTip: '식별자 관계가 깊어지면 PK 속성 수가 급증해 모든 SQL의 WHERE/JOIN 조건이 길어지는 단점이 있습니다.'
              },
              {
                term: '비식별자 관계 (Non-Identifying Relationship)',
                easy: '부모의 PK를 자식의 PK가 아닌 일반 외래키(FK) 컬럼으로만 참조하는 느슨한 관계(ERD 점선)입니다.',
                analogy: '사원이 독립된 사번(PK)을 갖고 소속 부서코드(FK)만 참고해, 부서가 바뀌어도 사번은 유지되는 구조입니다.',
                examTip: '비식별자 관계가 너무 많으면 조인 단계가 불필요하게 늘어나 조회 성능이 저하될 수 있어 균형이 중요합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '식별자 관계(실선): 강한 종속 · 부모 PK 상속 → 조인 시 부모 생략 가능한 장점 ↔ PK 비대화 단점' },
              { type: 'add', text: '비식별자 관계(점선): 약한 종속 · 일반 FK 참조 → 단순한 PK 유지 ↔ 부모 경유 조인 증가 가능' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 1과목 1장 — 식별자 및 식별/비식별 관계 비교',
            hud: [
              { label: '주식별자 4요건', value: '유일 · 최소 · 불변 · 존재', level: 'good' },
              { label: '식별자(실선)', value: '부모 PK → 자식 PK', level: 'neutral' },
              { label: '비식별자(점선)', value: '부모 PK → 자식 일반 FK', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 45, w: 205, h: 145, tone: 'blue', title: '주문 (부모)', sub: 'PK: 주문번호', badge: 'PARENT', badgeTone: 'blue', lines: ['• 주문번호 (PK)', '• 고객ID (FK)', '• 주문일자'] },
                { id: 'c1', x: 315, y: 45, w: 225, h: 145, tone: 'violet', pulse: true, title: '주문상세 (식별자 관계)', sub: 'PK: 주문번호 + 상품순번', badge: '실선 (PK상속)', badgeTone: 'violet', lines: ['• 주문번호 (PK, FK)', '• 상품순번 (PK)', '• 수량 · 단가', '• 주문 없이 단독 존재 불가'] },
                { id: 'n1', x: 580, y: 45, w: 212, h: 145, tone: 'amber', title: '식별자 남용 시 주의', sub: 'PK 4~5개 누적 위험', badge: 'TRADEOFF', badgeTone: 'amber', lines: ['• 자식의 자식으로 상속 누적', '• 모든 JOIN에 5개 컬럼 연결', '• 일정 깊이에서 비식별 전환'] },
                { id: 'p2', x: 24, y: 235, w: 205, h: 145, tone: 'green', title: '부서 (부모)', sub: 'PK: 부서코드', badge: 'PARENT', badgeTone: 'green', lines: ['• 부서코드 (PK)', '• 부서명', '• 위치'] },
                { id: 'c2', x: 315, y: 235, w: 225, h: 145, tone: 'green', title: '사원 (비식별자 관계)', sub: 'PK: 사번 / FK: 부서코드', badge: '점선 (일반FK)', badgeTone: 'green', lines: ['• 사번 (PK · 독립 식별)', '• 부서코드 (FK · NULL 가능)', '• 부서 이동 시에도 PK 불변'] },
                { id: 'n2', x: 580, y: 235, w: 212, h: 145, tone: 'sand', title: '비식별자 채택 기준', sub: '느슨한 생명주기', badge: 'GUIDELINE', badgeTone: 'blue', lines: ['• 부모 없는 자식 허용 시', '• 부모가 먼저 소멸 가능 시', '• SQL 복잡도 단순화 필요 시'] }
              ],
              wires: [
                { id: 'id1', d: 'M 229 117 L 315 117', style: 'ok', label: '실선 (식별)', labelX: 272, labelY: 103 },
                { id: 'id2', d: 'M 540 117 L 580 117', style: 'warn' },
                { id: 'id3', d: 'M 229 307 L 315 307', style: 'muted', label: '점선 (비식별)', labelX: 272, labelY: 293 },
                { id: 'id4', d: 'M 540 307 L 580 307', style: 'normal' }
              ],
              packets: [
                { wire: 'id1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'id3', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-1-2-normalization-perf',
        unit: '1-2',
        title: '정규화(1NF~BCNF)와 조인 성능의 진실: 정규화가 오히려 빠른 이유',
        subtitle: '삽입·수정·삭제 이상현상을 제거하는 함수적 종속성 분해와 정규화가 조회 성능까지 높이는 메커니즘',
        tags: [
          { text: '1과목 핵심', tone: 'blue' },
          { text: '성능 모델링', tone: 'mint' }
        ],
        goals: [
          '삽입·수정·삭제 이상(Anomaly)과 함수적 종속성(부분·이행·결정자) 원리 이해',
          '제1정규형(1NF) → 제2정규형(2NF) → 제3정규형(3NF) → BCNF 단계별 분해 마스터',
          '"정규화하면 조인 때문에 무조건 느려진다"는 오해를 깨고 블록 밀도 관점의 성능 이점 파악'
        ],
        legend: [
          { kind: 'bad', label: '중복 · 이상현상 위험' },
          { kind: 'ok', label: '정규화 분해 완료' },
          { kind: 'meta', label: '함수적 종속성(FD)' }
        ],
        steps: [
          {
            short: '1NF · 2NF · 3NF · BCNF',
            badge: '정규화 4단계',
            badgeTone: 'blue',
            title: '모든 일반 속성은 오직 주식별자 전체에만, 그리고 직접 종속되어야 합니다',
            body: '<p>테이블에 중복 데이터가 섞여 있으면 한 곳만 고쳐 데이터가 어긋나는 <b>갱신 이상</b>, 불필요한 값이 없으면 입력 못하는 <b>삽입 이상</b>, 하나를 지웠더니 다른 정보까지 날아가는 <b>삭제 이상</b>이 발생합니다. 이를 뿌리 뽑는 절차가 <span class="term">정규화(Normalization)</span>입니다.</p><p><b>1NF</b>는 반복 그룹·다중 값을 쪼개 <b>원자값</b>을 만들고, <b>2NF</b>는 복합 PK의 일부에만 종속된 <b>부분 함수 종속</b>을 제거합니다. <b>3NF</b>는 일반 컬럼이 다른 일반 컬럼을 결정하는 <b>이행 함수 종속(A→B→C)</b>을 분리하며, <b>BCNF</b>는 모든 결정자가 후보키가 되도록 분해합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '1초 암기 공식: "원-부-이-결"',
              text: '1NF = **원**자성 확보 / 2NF = **부**분 함수 종속 제거(복합키일 때만 발생!) / 3NF = **이**행 함수 종속 제거 / BCNF = 모든 **결**정자가 후보키. 단일 컬럼 PK 테이블은 이미 2NF를 자동 만족합니다.'
            },
            glossary: [
              {
                term: '부분 함수 종속 (Partial FD · 2NF 대상)',
                easy: '주식별자가 2개 이상 컬럼(복합키)일 때, 어떤 속성이 PK 전체가 아니라 PK의 일부 컬럼에만 매달려 있는 상태입니다.',
                analogy: 'PK가 (주문번호 + 상품코드)인데 "상품명"은 주문번호와 무관하게 상품코드만으로 정해지므로 상품 테이블로 떼어내야 합니다.',
                examTip: 'PK가 단일 속성이라면 부분 함수 종속 자체가 생길 수 없으므로 1NF만 만족하면 자동으로 2NF입니다.'
              },
              {
                term: '이행 함수 종속 (Transitive FD · 3NF 대상)',
                easy: 'PK(사번) → 일반속성(부서코드) → 일반속성(부서명)처럼 PK가 아닌 일반 컬럼을 거쳐 간접 종속되는 구조입니다.',
                analogy: '사원 명부에 부서명과 부서전화번호를 매번 적어두면, 부서 전화번호가 바뀔 때 사원 1,000명 행을 다 고쳐야 합니다.',
                examTip: 'A→B이고 B→C이면 (A, B)와 (B, C) 테이블로 분리해 B를 외래키로 연결하는 것이 3NF입니다.'
              },
              {
                term: 'BCNF (Boyce-Codd Normal Form)',
                easy: '3NF를 강화한 형태로, 일반 속성이 복합 후보키의 일부를 결정하는 특수한 중복까지 제거해 "모든 결정자가 후보키"가 되게 합니다.',
                analogy: '한 교수는 한 과목만 가르치는데 (학번+과목 → 교수)이면서 동시에 (교수 → 과목)이라면 교수가 결정자이므로 별도 분리합니다.',
                examTip: '결정자(Determinant)가 후보키가 아닌 함수 종속이 남아 있을 때 BCNF 분해를 수행합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1NF(원자값) → 2NF(부분종속 제거) → 3NF(이행종속 제거) → BCNF(결정자=후보키)' },
              { type: 'del', text: '중복 데이터 및 삽입·수정·삭제 이상현상(Anomaly) 원천 차단' }
            ],
            paper: '<b>핵심 참고:</b> E. F. Codd (1970/1972) Relational Normal Forms / K-DATA 《SQL 전문가 가이드》 1과목 2장',
            hud: [
              { label: '암기 공식', value: '원(1) · 부(2) · 이(3) · 결(BCNF)', level: 'good' },
              { label: '단일 PK 테이블', value: '2NF 자동 만족', level: 'neutral' },
              { label: '핵심 효과', value: '무결성 확보 · 중복 제거', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'nf1', x: 24, y: 55, w: 175, h: 170, tone: 'red', title: '1NF (원자값)', sub: '다중값 · 반복속성 제거', badge: '원자성', badgeTone: 'red', lines: ['• 과목: "국어,영어" (X)', '• 행 분리로 1칸 1값', '• 반복 컬럼(매출1..12) 분리'] },
                { id: 'nf2', x: 222, y: 55, w: 175, h: 170, tone: 'amber', title: '2NF (부분종속 제거)', sub: '복합 PK 일부 종속 분리', badge: '부분종속 X', badgeTone: 'amber', lines: ['• PK: (주문ID+상품ID)', '• 상품ID → 상품명 분리', '• 단일 PK면 자동 통과'] },
                { id: 'nf3', x: 420, y: 55, w: 175, h: 170, tone: 'blue', pulse: true, title: '3NF (이행종속 제거)', sub: 'PK → B → C 분리', badge: '이행종속 X', badgeTone: 'blue', lines: ['• 사번 → 부서코드', '• 부서코드 → 부서명', '• 부서 테이블 독립 분리'] },
                { id: 'bcnf', x: 618, y: 55, w: 175, h: 170, tone: 'green', title: 'BCNF (결정자=후보키)', sub: '강한 3NF 완성', badge: '결정자=키', badgeTone: 'green', lines: ['• 모든 X → Y 에서', '• X는 반드시 후보키', '• 이상현상 완벽 제거'] },
                { id: 'anom', x: 24, y: 262, w: 769, h: 125, tone: 'sand', title: '정규화하지 않았을 때 터지는 3대 이상현상(Anomaly)', sub: '데이터 정합성 붕괴 시나리오', badge: 'ANOMALY', badgeTone: 'red', lines: ['• 삽입 이상(Insertion): 사원이 없는 신설 부서를 사원 테이블에 등록할 수 없음', '• 갱신 이상(Update): 부서명이 바뀌었는데 일부 사원 행만 수정되어 데이터 불일치 발생', '• 삭제 이상(Deletion): 부서의 마지막 사원이 퇴사해 행을 지우자 부서 정보까지 통째로 증발'] }
              ],
              wires: [
                { id: 'n1', d: 'M 199 140 L 222 140', style: 'normal' },
                { id: 'n2', d: 'M 397 140 L 420 140', style: 'ok' },
                { id: 'n3', d: 'M 595 140 L 618 140', style: 'ok' }
              ],
              packets: [
                { wire: 'n1', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'n2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'n3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '정규화와 성능의 진실',
            badge: '1과목 단골 함정',
            badgeTone: 'green',
            title: '정규화는 입력/수정 성능을 높이고, 조회 성능도 오히려 빨라지는 경우가 많습니다!',
            body: '<p>초보자들이 가장 많이 빠지는 오해는 "정규화하면 테이블이 쪼개져 조인이 늘어나므로 조회가 무조건 느려진다"는 생각입니다. 하지만 SQLP 시험의 정답은 <b>"정규화는 입력·수정·삭제 성능을 항상 향상시키며, 조회 성능은 향상될 수도 저하될 수도 있다"</b>입니다.</p><p>중복 컬럼을 떼어내면 한 행(Row)의 길이가 얇아져 <b>같은 8KB 블록 안에 훨씬 많은 행이 들어갑니다</b>. 또한 <code>DISTINCT</code>로 중복을 제거하는 소트 작업이 사라지고, 좁은 인덱스 스캔만으로 조회가 끝나 오히려 I/O가 극적으로 줄어듭니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '성능 데이터 모델링 수행 순서 (SQLP 필수 암기)',
              text: '① 정규화 정확히 수행 → ② DB 용량 산정 → ③ 트랜잭션 유형 파악 → ④ 반정규화(필요 시) → ⑤ 이력/PK/FK 조정 → ⑥ 성능 관점 검증. **반드시 정규화를 먼저 완료한 뒤 반정규화를 검토**해야 합니다!'
            },
            glossary: [
              {
                term: '로우 체이닝 / 로우 마이그레이션 (Row Chaining/Migration)',
                easy: '반정규화 등으로 컬럼이 너무 많아져 한 행이 8KB 블록 하나에 안 들어가 여러 블록에 걸쳐 쪼개지거나 이사 가는 현상입니다.',
                analogy: '짐이 너무 커서 택배 상자 1개에 안 들어가 2개 상자에 나눠 담는 바람에 매번 2번 왕복해야 하는 비효율입니다.',
                examTip: '정규화로 행 크기를 슬림하게 유지하면 블록당 저장 행 수가 늘어 I/O 효율이 올라가고 로우 체이닝을 막습니다.'
              },
              {
                term: '입력/수정/삭제 vs 조회 성능 트레이드오프',
                easy: '정규화는 중복이 없어 DML(INSERT/UPDATE/DELETE)과 락 경합을 줄여주며, 조회는 조인 비용과 블록 절감 효과를 비교해 판단합니다.',
                analogy: '창고를 품목별로 정리하면 입고·재고수정은 무조건 빨라지고, 단일 품목 찾기도 빨라집니다. 다만 세트 상품만 매번 두 창고를 다녀야 합니다.',
                examTip: '객관식에서 "정규화는 항상 조회 성능을 저하시킨다"는 선지가 나오면 100% 오답(X)입니다!'
              }
            ],
            changes: [
              { type: 'add', text: '정규화 효과 1: 중복 제거로 행 크기 축소 → 블록당 행 밀도 증가 → I/O 감소' },
              { type: 'add', text: '정규화 효과 2: 마스터 테이블 단독 조회 시 Full Scan 및 DISTINCT 제거' },
              { type: 'mod', text: '조인 부하가 실제로 치명적인 조회만 선별적으로 반정규화 검토' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 1과목 2장 — 정규화와 성능',
            hud: [
              { label: '입력/수정/삭제', value: '항상 성능 향상', level: 'good' },
              { label: '조회 성능', value: '향상 또는 저하 (상황별)', level: 'warn' },
              { label: '선행 원칙', value: '정규화 완료 후 반정규화', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 50, w: 360, h: 175, tone: 'red', title: '비정규 거대 테이블 (중복 컬럼 포함)', sub: '행 크기 2,000B → 1블록에 4행만 저장', badge: 'I/O 낭비', badgeTone: 'red', lines: ['• [매각일자 | 상품명(중복) | 공급사주소(중복) ...]', '• 100만 행 = 25만 블록 스캔 필요', '• "공급사 목록 조회"에도 25만 블록 + DISTINCT 소트', '• 공급사 주소 1건 수정 시 수만 행 Lock 발생'] },
                { id: 'good', x: 430, y: 50, w: 360, h: 175, tone: 'green', pulse: true, title: '정규화 분리 테이블 (슬림 구조)', sub: '행 크기 100B → 1블록에 80행 밀집 저장', badge: 'I/O 1/20 절감', badgeTone: 'green', lines: ['• [공급사(500건, 8블록)] ← [매각내역(100만건, 1.2만블록)]', '• "공급사 목록 조회": 단 8블록 읽기 (DISTINCT 불필요)', '• 공급사 주소 수정: 단 1행만 Lock & Update', '• PK 조인도 인덱스(NL/Hash)로 초고속 처리'] },
                { id: 'seq', x: 24, y: 260, w: 766, h: 128, tone: 'blue', title: '성능 데이터 모델링 6단계 표준 순서 (시험 빈출)', sub: '무조건 정규화가 1번, 반정규화는 4번!', badge: '6 STEPS', badgeTone: 'blue', lines: ['• [1] 정규화 정확히 수행  →  [2] 데이터베이스 용량 산정  →  [3] 트랜잭션 유형 파악', '• [4] 반정규화 (테이블/속성/관계)  →  [5] 이력모델 · PK/FK 조정  →  [6] 성능 관점 모델 검증'] }
              ],
              wires: [
                { id: 'np1', d: 'M 384 137 L 430 137', style: 'ok', label: '정규화', labelX: 407, labelY: 124 }
              ],
              packets: [
                { wire: 'np1', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-1-3-denormalization-subtype',
        unit: '1-3',
        title: '반정규화 & 대량 데이터 파티셔닝 · 슈퍼/서브타입 변환',
        subtitle: '조회 병목을 돌파하는 반정규화 3대 영역과 대량 데이터 분할·슈퍼/서브타입 물리 변환 공식',
        tags: [
          { text: '반정규화', tone: 'violet' },
          { text: '슈퍼/서브타입', tone: 'blue' }
        ],
        goals: [
          '반정규화 사전 검토 4가지 대안(뷰·클러스터링·파티셔닝·응용 로직)과 3대 기법(테이블/컬럼/관계) 정리',
          '수직 분할(로우 체이닝 방지)과 수평 분할(파티셔닝)의 적용 기준 구분',
          '슈퍼타입/서브타입 3가지 물리 변환(One-to-One · Plus · Single)의 트랜잭션별 선택 공식 암기'
        ],
        legend: [
          { kind: 'warn', label: '반정규화 (무결성 주의)' },
          { kind: 'ok', label: '트랜잭션 최적 변환' },
          { kind: 'data', label: '물리 테이블 매핑' }
        ],
        steps: [
          {
            short: '반정규화 기법 & 사전 대안',
            badge: '최후의 수단',
            badgeTone: 'amber',
            title: '반정규화는 무결성을 포기하고 조회 속도를 사는 거래 — 먼저 4가지 대안부터 검토하세요',
            body: '<p><span class="term">반정규화(De-normalization)</span>는 정규화된 테이블을 조회 성능 향상이나 개발 단순화를 위해 의도적으로 <b>통합·분할·중복</b>시키는 기법입니다. 단, 데이터 중복으로 인해 <b>무결성이 깨질 위험</b>이 커지므로 실행 전 반드시 <b>① 뷰(View) 활용 ② 클러스터링 적용 ③ 인덱스 조정 ④ 응용 애플리케이션(캐시 등) 처리</b>로 해결 가능한지 먼저 검토해야 합니다.</p><p>그럼에도 불가피하다면 <b>테이블 반정규화</b>(1:1/1:M 병합, 수직/수평 분할, 통계·이력 테이블 추가), <b>컬럼 반정규화</b>(중복·파생·이력 최신값 컬럼 추가), <b>관계 반정규화</b>(중복 관계 추가)를 적용합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SQLP 1과목 단골 구분: 관계 반정규화의 장점',
              text: '테이블·컬럼 반정규화는 데이터 중복 때문에 무결성 훼손 위험이 크지만, **중복 관계 추가(관계 반정규화)**는 조인 경로를 단축(A→B→C를 A→C로 직접 FK 연결)하면서도 **데이터 무결성을 해치지 않는** 유일한 반정규화 기법입니다!'
            },
            glossary: [
              {
                term: '반정규화 (De-normalization)',
                easy: '정규화 원칙을 의도적으로 완화해 테이블을 합치거나 요약/중복 컬럼을 두어 조인 비용을 줄이는 물리 설계 기법입니다.',
                analogy: '정리된 서랍장에서 매번 3개 서랍을 열기 귀찮아 자주 쓰는 물건 사본을 책상 위에 하나 더 올려두는 것입니다.',
                examTip: '반정규화 전 검토 대안 4가지(뷰, 클러스터링, 인덱스, 애플리케이션 로직)는 객관식 단골 보기로 나옵니다.'
              },
              {
                term: '테이블 수직 분할 vs 수평 분할',
                easy: '수직 분할은 컬럼을 쪼개는 것(자주 쓰는 컬럼 vs 드물게 쓰는 대용량 컬럼), 수평 분할은 행(Row)을 기간/지역별로 쪼개는 것(파티셔닝)입니다.',
                analogy: '수직 분할은 "회원 기본정보"와 "긴 자기소개서"를 분리하는 것이고, 수평 분할은 "2024년 장부"와 "2025년 장부"로 권을 나누는 것입니다.',
                examTip: '컬럼이 너무 많아 디스크 I/O(로우 체이닝)가 늘어날 때는 수직 분할, 행 수가 수천만 건으로 많을 때는 수평 분할(파티셔닝)을 씁니다.'
              }
            ],
            changes: [
              { type: 'add', text: '사전 검토: View · Clustering · Index · Application 로직 우선 적용' },
              { type: 'add', text: '3대 영역: 테이블(병합/분할/추가) · 컬럼(중복/파생/이력) · 관계(중복 FK)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 1과목 2장 — 반정규화와 성능',
            hud: [
              { label: '적용 원칙', value: '대안 4종 검토 후 최소 적용', level: 'warn' },
              { label: '무결성 안전', value: '중복 관계 추가 (경로 단축)', level: 'good' },
              { label: '핵심 리스크', value: '데이터 불일치 · 갱신 비용', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'alt', x: 24, y: 45, w: 235, h: 340, tone: 'blue', title: 'Step 1. 사전 대안 4종 검토', sub: '반정규화 없이 성능 해결 시도', badge: 'FIRST CHECK', badgeTone: 'blue', lines: ['• 1) View 생성 (조인 단순화)', '• 2) 클러스터링 (물리 인접 저장)', '• 3) 인덱스 튜닝 / 파티셔닝', '• 4) 애플리케이션 캐시 처리', '──────────────────────', '• 대안으로 해결 불가 시에만', '  아래 반정규화 단계 진입'] },
                { id: 'tbl', x: 300, y: 45, w: 225, h: 155, tone: 'amber', title: '테이블 반정규화', sub: '병합 · 분할 · 추가', badge: 'TABLE', badgeTone: 'amber', lines: ['• 1:1 / 1:M / 슈퍼·서브 병합', '• 수직 분할 (컬럼 분리)', '• 수평 분할 (파티셔닝)', '• 부분/통계/이력 테이블 추가'] },
                { id: 'col', x: 565, y: 45, w: 225, h: 155, tone: 'red', title: '컬럼 반정규화', sub: '중복 · 파생 · 이력값', badge: 'COLUMN', badgeTone: 'red', lines: ['• 중복 컬럼(고객명 복사)', '• 파생 컬럼(합계/평균 저장)', '• 이력 최신값(최종상태)', '• 무결성 동기화 로직 필수!'] },
                { id: 'rel', x: 300, y: 235, w: 490, h: 150, tone: 'green', pulse: true, title: '관계 반정규화 (중복 관계 추가)', sub: 'A → B → C 다단계 조인을 A → C 직통 FK로 단축', badge: '무결성 유지', badgeTone: 'green', lines: ['• 예: [팀] → [사원] → [프로젝트 투입] 구조에서 [팀] → [프로젝트 투입] 직접 관계 추가', '• 데이터 중복이 아니라 경로(FK)만 추가하므로 정합성 훼손 위험이 가장 적음', '• 단, 중간 테이블 변경 시 FK 일치 여부는 관리 필요'] }
              ],
              wires: [
                { id: 'dn1', d: 'M 259 122 L 300 122', style: 'warn', label: '불가 시', labelX: 280, labelY: 108 },
                { id: 'dn2', d: 'M 525 122 L 565 122', style: 'warn' },
                { id: 'dn3', d: 'M 259 310 L 300 310', style: 'ok' }
              ],
              packets: [
                { wire: 'dn1', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'dn3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '슈퍼/서브타입 3대 변환',
            badge: '1과목 단골 표',
            badgeTone: 'violet',
            title: '슈퍼/서브타입은 데이터 용량과 "함께 조회하느냐, 따로 조회하느냐"로 결정합니다',
            body: '<p>공통 속성은 <b>슈퍼타입</b>(예: 고객)에, 개별 속성은 <b>서브타입</b>(예: 개인고객 · 법인고객)에 두는 논리 모델은 물리 DB로 변환할 때 3가지 선택지가 있습니다.</p><p>① <b>One-to-One (개별 테이블)</b>: 서브타입별로 완전히 따로 처리할 때 유리합니다. ② <b>Plus (슈퍼+서브 테이블)</b>: 슈퍼타입과 서브타입을 함께 처리하되 대량 데이터라 분리 유지가 필요할 때 씁니다. ③ <b>Single (단일 테이블 통합, Roll-up)</b>: 데이터량이 적고 전체를 통합 조회할 때 조인을 없애 최고의 속도를 냅니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '시험장 3초 판별표 (트랜잭션 패턴 매칭)',
              text: '• **개별 서브타입**만 조회 → `One-to-One` (테이블 개별 유지)\n• **슈퍼+서브**를 함께 조회 (대용량) → `Plus` (슈퍼·서브 별도 생성 후 조인)\n• **전체(슈퍼+서브 통합)** 조회 (소/중용량) → `Single` (1개 테이블로 통합, NULL 다수 허용)'
            },
            glossary: [
              {
                term: 'One-to-One 타입 (개별 테이블 변환)',
                easy: '슈퍼타입의 공통 속성을 각 서브타입 테이블마다 복사해 넣고, 서브타입 수만큼 독립 테이블을 만드는 방식입니다.',
                analogy: '개인고객 명부와 법인고객 명부를 아예 별도 책자로 따로 만들어 각 팀이 자기 책만 보는 구조입니다.',
                examTip: '개별 처리 시 조인이 없고 테이블 크기가 작아 빠르지만, 전체 고객 통합 조회 시 `UNION ALL`이 필요합니다.'
              },
              {
                term: 'Plus 타입 (슈퍼+서브 테이블 변환)',
                easy: '논리 모델 그대로 슈퍼타입 1개 + 각 서브타입 테이블들을 모두 만들고 1:1 PK 조인으로 연결하는 방식입니다.',
                analogy: '기본 인적사항 책자 1권과 개인 상세·법인 상세 별책 2권을 두고 필요할 때 같이 펼쳐보는 방식입니다.',
                examTip: '데이터 확장성과 관리가 가장 깔끔하지만, 상세 조회마다 슈퍼↔서브 조인이 발생합니다.'
              },
              {
                term: 'Single 타입 (All-in-One 단일 테이블 변환)',
                easy: '슈퍼타입과 모든 서브타입 속성을 단 하나의 테이블에 합치고 구분코드 컬럼으로 타입을 나누는 방식입니다.',
                analogy: '개인·법인 구분 없이 한 장의 대형 양식에 모든 칸을 넣고 해당 없는 칸은 비워두는(NULL) 방식입니다.',
                examTip: '조인이 0회라 통합 조회가 빠르지만, NULL 컬럼이 많아지고 테이블 폭이 넓어져 대용량에서는 I/O가 증가합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'One-to-One: 개별 트랜잭션 중심 / 테이블 수 = 서브타입 수 / 통합 시 UNION 필요' },
              { type: 'add', text: 'Plus: 슈퍼+서브 혼합 대용량 / 확장성 우수 / 1:1 조인 발생' },
              { type: 'add', text: 'Single: 전체 통합 트랜잭션 / 조인 0회 / NULL 과다 및 I/O 증가 주의' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 1과목 2장 — 대량 데이터에 따른 성능(슈퍼/서브타입 변환)',
            hud: [
              { label: '개별 처리', value: 'One-to-One (개별 테이블)', level: 'good' },
              { label: '슈퍼+서브 대량', value: 'Plus (슈퍼+서브 분리)', level: 'neutral' },
              { label: '전체 통합 소량', value: 'Single (단일 통합)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'sup', x: 255, y: 34, w: 310, h: 98, tone: 'violet', title: '논리 모델: 고객(슈퍼) ⊃ 개인 / 법인(서브)', sub: '공통: 고객ID · 연락처  |  개별: 주민번호 vs 사업자번호', badge: 'LOGICAL', badgeTone: 'violet', lines: ['• 물리 변환 기준: 데이터 용량 + 트랜잭션 유형'] },
                { id: 'm1', x: 24, y: 175, w: 238, h: 215, tone: 'blue', title: '1. One-to-One (개별)', sub: '개인고객 / 법인고객 별도 테이블', badge: '개별 조회 최적', badgeTone: 'blue', lines: ['• [개인고객] = 공통 + 개인속성', '• [법인고객] = 공통 + 법인속성', '• 장점: 개별 조회 조인 X · 소형', '• 단점: 전체 통합 시 UNION 필요', '• 적합: 서브타입 독립 업무'] },
                { id: 'm2', x: 291, y: 175, w: 238, h: 215, tone: 'amber', title: '2. Plus (슈퍼+서브)', sub: '고객 + 개인상세 + 법인상세', badge: '대량 확장 최적', badgeTone: 'amber', lines: ['• [고객] 1:1 [개인] / [법인]', '• 장점: NULL 없음 · 확장성 최고', '• 단점: 조회 시 조인 항상 발생', '• 적합: 대량 데이터 + 슈퍼/서브', '  함께 처리하는 트랜잭션'] },
                { id: 'm3', x: 556, y: 175, w: 238, h: 215, tone: 'green', pulse: true, title: '3. Single (단일 통합)', sub: '고객 1개 테이블 + 유형코드', badge: '통합 조회 최적', badgeTone: 'green', lines: ['• [고객] = 공통+개인+법인+구분', '• 장점: 조인 0회 · SQL 매우 단순', '• 단점: NULL 다수 · 블록 효율↓', '• 적합: 소/중용량 + 전체 고객', '  통합 조회 트랜잭션'] }
              ],
              wires: [
                { id: 'st1', d: 'M 330 132 L 143 175', style: 'normal', label: '개별 처리', labelX: 210, labelY: 148 },
                { id: 'st2', d: 'M 410 132 L 410 175', style: 'warn', label: '슈퍼+서브', labelX: 445, labelY: 154 },
                { id: 'st3', d: 'M 490 132 L 677 175', style: 'ok', label: '전체 통합', labelX: 605, labelY: 148 }
              ],
              packets: [
                { wire: 'st1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'st2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'st3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-1-4-distributed-null',
        unit: '1-4',
        title: '분산 DB · 트랜잭션 ACID · NULL의 3치 논리',
        subtitle: '네트워크로 흩어진 분산 DB의 6대 투명성과 SQLP 1·2과목 단골 함정인 NULL 연산 규칙',
        tags: [
          { text: '분산 DB', tone: 'blue' },
          { text: 'NULL 함정', tone: 'sand' }
        ],
        goals: [
          '분산 데이터베이스의 6대 투명성(분할·위치·지역사상·중복·장애·병행) 암기 및 적용 효과 이해',
          '트랜잭션의 ACID 4대 특성과 COMMIT/ROLLBACK 단위 파악',
          'NULL의 3치 논리(TRUE/FALSE/UNKNOWN)와 집계함수·비교연산·ORDER BY 처리 규칙 완벽 정리'
        ],
        legend: [
          { kind: 'ok', label: '투명성 / 정상 연산' },
          { kind: 'warn', label: 'NULL = UNKNOWN 함정' },
          { kind: 'meta', label: '분산 노드 동기화' }
        ],
        steps: [
          {
            short: '분산 DB 6대 투명성',
            badge: '분산 아키텍처',
            badgeTone: 'blue',
            title: '여러 지역에 쪼개 저장해도 사용자 눈에는 하나의 DB처럼 보여야 합니다(투명성)',
            body: '<p><span class="term">분산 데이터베이스</span>는 물리적으로 떨어진 여러 노드(서울·부산·해외)에 데이터를 분산 저장하되, 논리적으로는 하나의 시스템처럼 동작하게 하는 구조입니다. 이때 사용자가 분산 사실을 몰라도 쓰게 해주는 핵심 성질이 <b>6대 투명성</b>입니다.</p><p>지역 업무를 로컬 노드에서 처리하면 <b>응답 속도·가용성·확장성</b>이 올라가지만, 여러 노드를 걸치는 글로벌 트랜잭션은 <b>네트워크 지연·2단계 커밋(2PC) 오버헤드·설계 복잡도</b>가 커집니다. 따라서 <b>공통코드·마스터 데이터는 복제(Replication)</b>하고, <b>지역별 대용량 트랜잭션은 분할(Fragmentation)</b>하는 것이 정석입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '6대 투명성 암기 키워드: 분-위-지-중-장-병',
              text: '**분**할(쪼개진 줄 모름) · **위**치(어디 저장된 줄 모름) · **지**역사상(로컬 DBMS 종류 모름) · **중**복(복제본 존재 모름) · **장**애(노드 고장 나도 처리) · **병**행(다수 동시 실행 간섭 없음).'
            },
            glossary: [
              {
                term: '위치 투명성 (Location Transparency)',
                easy: '사용자가 데이터가 서울 서버에 있는지 부산 서버에 있는지 물리적 주소를 알 필요 없이 논리적 이름만으로 접근하는 성질입니다.',
                analogy: '웹사이트 도메인만 치면 서버가 한국에 있든 미국에 있든 신경 쓰지 않고 접속하는 것과 같습니다.',
                examTip: '분할 투명성(하나의 논리 테이블이 여러 노드에 쪼개짐)과 위치 투명성(물리 저장 위치 은폐)의 정의를 정확히 구분하세요.'
              },
              {
                term: '분산 DB 복제 vs 분할 전략',
                easy: '읽기가 많고 변경이 적은 마스터/코드성 데이터는 각 노드에 복제(부분/광역 복제)하고, 지역성 강한 대용량 거래는 수평 분할합니다.',
                analogy: '전국 지점에 공통 메뉴판은 복사본을 두고(복제), 각 지점 영수증 장부는 지점별로 따로 보관(분할)하는 방식입니다.',
                examTip: '분산 DB는 "실시간 동기화가 필수인 전사 통합 갱신 업무"에는 오히려 네트워크 비용 때문에 부적합합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '6대 투명성: 분할 · 위치 · 지역사상 · 중복 · 장애 · 병행 투명성' },
              { type: 'add', text: '적용 기준: 로컬 자치성 높은 업무 / 마스터·코드 데이터 복제 시 고성능' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 1과목 2장 — 분산 데이터베이스 데이터에 따른 성능',
            hud: [
              { label: '핵심 원칙', value: '6대 투명성 (분·위·지·중·장·병)', level: 'good' },
              { label: '강점', value: '지역 자치성 · 가용성 · 확장성', level: 'good' },
              { label: '약점', value: '글로벌 트랜잭션 · 동기화 비용', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'usr', x: 24, y: 120, w: 175, h: 170, tone: 'blue', pulse: true, title: '사용자 / 앱', sub: '단일 논리 DB로 인식', badge: 'SINGLE VIEW', badgeTone: 'blue', lines: ['• SELECT * FROM ord', '• 물리 위치 몰라도 됨', '• 복제·분할 여부 은폐'] },
                { id: 'mid', x: 245, y: 55, w: 235, h: 300, tone: 'violet', title: '분산 DBMS (6대 투명성)', sub: '물리 분산을 논리적으로 은폐', badge: 'TRANSPARENCY', badgeTone: 'violet', lines: ['• 1. 분할: 수평/수직 조각 은폐', '• 2. 위치: 물리 노드 주소 은폐', '• 3. 지역사상: 로컬 DB 독립', '• 4. 중복: 복제본 존재 은폐', '• 5. 장애: 노드 장애 자동 복구', '• 6. 병행: 동시 트랜잭션 격리'] },
                { id: 'n1', x: 545, y: 50, w: 245, h: 135, tone: 'green', title: '서울 노드 (Local A)', sub: '수도권 주문 + 공통코드 복제본', badge: 'NODE A', badgeTone: 'green', lines: ['• 로컬 처리 시 초고속 응답', '• 타 노드 장애 시에도 독립 가동'] },
                { id: 'n2', x: 545, y: 225, w: 245, h: 135, tone: 'amber', title: '부산 노드 (Local B)', sub: '영남권 주문 + 공통코드 복제본', badge: 'NODE B', badgeTone: 'amber', lines: ['• 원격 조인 시 네트워크 비용↑', '• 실시간 글로벌 갱신은 주의'] }
              ],
              wires: [
                { id: 'db1', d: 'M 199 205 L 245 205', style: 'ok', label: 'SQL', labelX: 222, labelY: 192 },
                { id: 'db2', d: 'M 480 155 L 545 117', style: 'ok', label: '로컬 라우팅', labelX: 508, labelY: 120 },
                { id: 'db3', d: 'M 480 255 L 545 292', style: 'warn', label: '동기화/분산', labelX: 510, labelY: 290 }
              ],
              packets: [
                { wire: 'db1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'db2', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'db3', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'NULL의 3치 논리 & 집계 규칙',
            badge: '필수 함정 정리',
            badgeTone: 'red',
            title: 'NULL은 0도 공백도 아닌 "알 수 없음(UNKNOWN)" — 사칙연산과 집계함수가 정반대로 놉니다!',
            body: '<p>관계형 DB에서 <span class="term">NULL</span>은 "아직 입력되지 않았거나 알 수 없는 값"을 뜻합니다. 따라서 SQL은 참(TRUE)·거짓(FALSE) 외에 <b>알 수 없음(UNKNOWN)</b>을 포함하는 <span class="term">3치 논리(3-Valued Logic)</span>를 따릅니다.</p><p>핵심은 <b>가로 연산(행 내부 사칙연산·비교)</b>과 <b>세로 연산(집계 함수)</b>의 차이입니다! 가로 연산인 <code>100 + NULL</code>이나 <code>col = NULL</code>은 결과가 무조건 <code>NULL / UNKNOWN</code>이 됩니다. 반면 세로 연산인 <code>SUM(col)</code>, <code>AVG(col)</code>, <code>COUNT(col)</code>은 <b>NULL 행을 아예 제외하고 계산</b>합니다(단, <code>COUNT(*)</code>는 NULL 포함 전체 행 수).</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SQLP 1·2과목 100% 출제 함정 3종',
              text: '1) `SUM(A + B)` vs `SUM(A) + SUM(B)`: 한 행에서 B만 NULL이면 `A+B` 전체가 NULL이 되어 결과가 달라집니다!\n2) `AVG(col)`은 NULL 행을 분모에서도 뺍니다(`AVG(NVL(col, 0))`과 다름).\n3) `ORDER BY` 정렬 시 Oracle은 NULL을 **가장 큰 값**, SQL Server는 **가장 작은 값**으로 취급합니다.'
            },
            glossary: [
              {
                term: '3치 논리 (3-Valued Logic)',
                easy: 'SQL 조건식 평가 결과가 TRUE, FALSE뿐 아니라 NULL 비교 시 나오는 UNKNOWN까지 3가지로 나뉘는 논리 체계입니다.',
                analogy: '"철수 나이가 20살인가?"에 대해 철수 나이를 모르면 "맞다"도 "틀리다"도 아닌 "모른다(UNKNOWN)"로 답하는 것입니다.',
                examTip: '`WHERE` 절은 오직 `TRUE`인 행만 출력하므로 `UNKNOWN`은 버려집니다. `col = NULL` 대신 반드시 `col IS NULL`을 써야 합니다.'
              },
              {
                term: 'NVL / COALESCE / NULLIF',
                easy: '`NVL(a, b)`는 a가 NULL이면 b 반환, `COALESCE(a, b, c)`는 최초의 NOT NULL 반환, `NULLIF(a, b)`는 같으면 NULL 반환입니다.',
                analogy: '`COALESCE`는 1순위·2순위·3순위 비상연락망 중 처음으로 전화를 받는 번호를 선택하는 함수입니다.',
                examTip: '공집합(조회 행이 0건)에 `NVL(col, 0)`을 쓰면 여전히 0건이지만, `NVL(MAX(col), 0)`은 집계함수가 1행(NULL)을 반환하므로 0이 출력됩니다!'
              }
            ],
            changes: [
              { type: 'add', text: '가로 연산(+, -, =, !=): NULL이 하나라도 끼면 결과는 NULL / UNKNOWN' },
              { type: 'add', text: '세로 집계(SUM, AVG, MIN, MAX, COUNT(col)): NULL 행 무시 (COUNT(*)만 포함)' },
              { type: 'mod', text: '정렬 기준: Oracle(NULL = 최대값) vs SQL Server(NULL = 최소값) · NULLS FIRST/LAST 제어' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 1과목 2장 & 2과목 1장 — NULL의 특성',
            hud: [
              { label: 'NULL 비교', value: 'IS NULL / IS NOT NULL', level: 'good' },
              { label: '집계함수', value: 'NULL 제외 (COUNT(*) 예외)', level: 'warn' },
              { label: 'Oracle 정렬', value: 'NULL = 가장 큰 값', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'tbl', x: 24, y: 45, w: 220, h: 175, tone: 'sand', title: '예제 테이블 (3행)', sub: '컬럼 A, 컬럼 B', badge: 'SAMPLE', badgeTone: 'amber', lines: ['• 행1: A = 10,  B = 20', '• 행2: A = 30,  B = NULL', '• 행3: A = NULL, B = 40', '──────────────────', '• NULL은 0이 아니다!'] },
                { id: 'hor', x: 286, y: 45, w: 235, h: 175, tone: 'red', pulse: 'bad', title: '가로 연산: SUM(A + B)', sub: '행별 덧셈 후 세로 합산', badge: '결과 = 30', badgeTone: 'red', lines: ['• 행1: 10 + 20 = 30', '• 행2: 30 + NULL = NULL', '• 행3: NULL + 40 = NULL', '• 최종 합계: 30만 생존!'] },
                { id: 'ver', x: 560, y: 45, w: 232, h: 175, tone: 'green', pulse: true, title: '세로 집계: SUM(A)+SUM(B)', sub: '각 컬럼 NULL 제외 합산', badge: '결과 = 100', badgeTone: 'green', lines: ['• SUM(A) = 10 + 30 = 40', '• SUM(B) = 20 + 40 = 60', '• 40 + 60 = 100 (전혀 다름!)', '• COUNT(A)=2 vs COUNT(*)=3'] },
                { id: 'logic', x: 24, y: 255, w: 768, h: 135, tone: 'blue', title: '3치 논리 진리표 & 진위 함정 요약 (WHERE 절은 TRUE만 통과)', sub: 'TRUE · FALSE · UNKNOWN', badge: '3-VALUED LOGIC', badgeTone: 'blue', lines: ['• TRUE AND UNKNOWN = UNKNOWN (탈락)   |   FALSE AND UNKNOWN = FALSE (탈락)', '• TRUE OR  UNKNOWN = TRUE (통과!)      |   FALSE OR  UNKNOWN = UNKNOWN (탈락)', '• NOT (UNKNOWN)    = UNKNOWN (탈락)   |   따라서 `col NOT IN (1, NULL)`은 무조건 0건 반환!'] }
              ],
              wires: [
                { id: 'nl1', d: 'M 244 132 L 286 132', style: 'bad', label: '행 먼저', labelX: 265, labelY: 118 },
                { id: 'nl2', d: 'M 521 132 L 560 132', style: 'ok', label: 'vs', labelX: 540, labelY: 118 }
              ],
              packets: [
                { wire: 'nl1', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'nl2', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
