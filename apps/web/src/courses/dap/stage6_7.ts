import type { CourseModule } from '@diagram-hub/shared';

export const dapStage6_7: CourseModule[] = [
  {
    id: 'dap-m6',
    code: 'Stage 6',
    title: '[5과목] 물리 데이터베이스 설계와 이용',
    color: '#d97706',
    lessons: [
      {
        id: 'dap-6-1-denormalization',
        unit: '6-1',
        title: '논리→물리 변환 & 반정규화 (성능 vs 무결성 트레이드오프)',
        subtitle: '정규화된 논리 모델을 DBMS 테이블로 변환하고, 성능 병목 시 최후의 카드로 꺼내는 반정규화 10대 기법',
        tags: [
          { text: '5과목 DB설계', tone: 'sand' },
          { text: '반정규화', tone: 'violet' }
        ],
        goals: [
          '논리 모델 → 물리 모델 1차 변환 규칙(엔터티→테이블, 속성→컬럼, 식별자→PK/UK, 관계→FK) 숙지',
          '반정규화(Denormalization) 적용 전 반드시 검토해야 할 4대 사전 대안(뷰·클러스터링·인덱스·응용로직) 암기',
          '테이블 반정규화(병합·분할·추가), 컬럼 반정규화(중복·파생·이력·PK), 관계 반정규화(중복관계) 기법 구분'
        ],
        legend: [
          { kind: 'meta', label: '사전 대안 우선 검토' },
          { kind: 'warn', label: '반정규화 (무결성 비용)' },
          { kind: 'ok', label: '조회 성능 최적화' }
        ],
        steps: [
          {
            short: '반정규화 절차와 4대 사전 대안',
            badge: '필기 최빈출',
            badgeTone: 'amber',
            title: '반정규화는 "무결성"을 담보로 "조회 속도"를 사는 최후의 수단입니다: 반드시 4대 대안부터 검토하세요',
            body: '<p>논리 모델을 물리 테이블로 변환한 뒤 대량 조회 쿼리가 느려지면, 개발자들은 쉽게 데이터를 중복 저장하는 <span class="term">반정규화(Denormalization)</span>를 떠올립니다. 하지만 반정규화는 <b>데이터 중복을 의도적으로 허용</b>하므로 입력·수정·삭제 성능이 떨어지고 데이터 불일치(무결성 훼손) 위험이 급증합니다.</p><p>따라서 K-DATA 표준 절차는 <b>① 반정규화 대상 조사(범위·빈도·대량 조인) → ② 다른 해결 방법 검토(4대 사전 대안) → ③ 최후의 수단으로 반정규화 적용</b> 순서를 강제합니다. 4대 사전 대안은 <b>① 뷰(View) 생성 ② 클러스터링 적용 ③ 인덱스 조정 ④ 응용 애플리케이션(캐시·배치) 처리</b>이며, 이것으로 해결되지 않을 때만 반정규화를 수행합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 단골 함정: 뷰(View)를 만들면 조인 성능이 저절로 빨라진다? → X!',
              text: '일반 뷰(View)는 SQL 가독성과 접근 편의성만 높여줄 뿐 실제 조인 비용을 줄여주지는 않습니다(성능 향상은 실체화 뷰인 Materialized View 또는 인덱스/클러스터링이 담당). 다만 "반정규화 전 검토 대안 4가지" 중 하나로 뷰가 항상 출제되므로 4가지를 묶어 암기하세요!'
            },
            glossary: [
              {
                term: '반정규화 (Denormalization)',
                easy: '정규화된 데이터 모델에서 조회 성능 향상이나 개발·운영 단순화를 위해 의도적으로 테이블·컬럼·관계를 중복·통합·분리하는 물리 설계 기법입니다.',
                analogy: '창고(정규화 테이블)에서 매번 물건을 꺼내오기 번거로워 자주 팔리는 물건 일부를 매장 진열대(중복 컬럼)에 복사해 두고 대신 재고 수량을 양쪽 다 맞춰야 하는 방식입니다.',
                examTip: '반정규화는 "조회 성능 ↑, 입력/수정/삭제 성능 ↓, 데이터 무결성 위험 ↑"의 명확한 트레이드오프가 있습니다.'
              },
              {
                term: '반정규화 4대 사전 검토 대안',
                easy: '반정규화를 적용하기 전에 먼저 시도해야 하는 비침습적 대안으로 ① 뷰(View) ② 클러스터링 ③ 인덱스 조정 ④ 애플리케이션 로직 개선입니다.',
                analogy: '수술(반정규화)을 하기 전에 약물치료·물리치료·식단조절(인덱스·클러스터·캐시)로 먼저 치료를 시도하는 의료 원칙과 같습니다.',
                examTip: '5과목 객관식에서 "반정규화 수행 절차" 순서와 "다른 방법 유도 검토 항목"은 거의 매 회차 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '절차: 1. 대상 조사 → 2. 다른 대안 검토(뷰·클러스터·인덱스·앱) → 3. 제한적 반정규화 적용' },
              { type: 'mod', text: '반정규화 시 중복 데이터 동기화 방안(트리거·배치·트랜잭션) 반드시 동반 설계' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 5과목 1장 논리→물리 변환 및 반정규화',
            hud: [
              { label: '핵심 순서', value: '조사 → 4대 대안 → 적용', level: 'good' },
              { label: '4대 사전 대안', value: '뷰 · 클러스터 · 인덱스 · 앱', level: 'good' },
              { label: '부작용', value: 'DML 저하 · 무결성 훼손 위험', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 110, w: 170, h: 198, tone: 'blue', title: '1. 반정규화 대상 조사', sub: '성능 병목 SQL 식별', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 대량 범위 조회 빈도', '• 다중 테이블 조인 깊이', '• 통계/집계 처리 부하', '• 대용량 테이블 분포'] },
                { id: 's2', x: 224, y: 110, w: 230, h: 198, tone: 'green', pulse: true, title: '2. 4대 사전 대안 검토', sub: '무결성 훼손 없는 해결 우선!', badge: 'TRY FIRST', badgeTone: 'green', lines: ['• ① 뷰(View) / MView 활용', '• ② 클러스터링 (I/O 인접화)', '• ③ 결합·커버링 인덱스 튜닝', '• ④ 애플리케이션 캐시/로직'] },
                { id: 's3', x: 486, y: 38, w: 302, h: 158, tone: 'amber', pulse: true, title: '3. 최후 수단: 반정규화 적용', sub: '테이블 · 컬럼 · 관계 기법', badge: 'LAST RESORT', badgeTone: 'amber', lines: ['• 대안으로 목표 SLA 미달 시 적용', '• 반드시 중복 데이터 동기화 로직 설계', '• 데이터 품질(정합성) 주기적 대사 필수'] },
                { id: 's4', x: 486, y: 226, w: 302, h: 158, tone: 'violet', title: '논리 → 물리 1차 변환 기본 규칙', sub: '반정규화 이전 표준 매핑', badge: 'TRANSFORM', badgeTone: 'violet', lines: ['• 엔터티 → 테이블 / 속성 → 컬럼', '• 주식별자 → PK / 보조식별자 → UK', '• 관계 → FK / 슈퍼·서브 → 3대 변환'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 209 L 224 209', style: 'normal' },
                { id: 'w2', d: 'M 454 170 L 486 117', style: 'warn', label: '미해결 시', labelX: 468, labelY: 130 },
                { id: 'w3', d: 'M 454 248 L 486 305', style: 'ok', label: '기본 변환', labelX: 468, labelY: 290 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '테이블 · 컬럼 · 관계 반정규화 기법',
            badge: '10대 기법 총정리',
            badgeTone: 'violet',
            title: '테이블은 "병합·분할·추가", 컬럼은 "중복·파생·이력", 관계는 "중복관계"로 조인을 단축합니다',
            body: '<p>반정규화 기법은 크게 <b>테이블 · 컬럼 · 관계</b> 3개 축으로 분류됩니다. 시험에서는 각 사례가 어느 기법에 해당하는지 정확히 짝짓는 문제가 단골입니다.</p><p>① <b>테이블 반정규화</b>: <b>병합</b>(1:1, 1:N, 슈퍼/서브 통합), <b>분할</b>(컬럼이 너무 많아 자주 쓰는 컬럼만 떼는 <b>수직 분할</b> vs 대량 행을 날짜·지역으로 쪼개는 <b>수평 분할/파티셔닝</b>), <b>추가</b>(중복·통계·이력·부분 테이블 신설).<br/>② <b>컬럼 반정규화</b>: 조인을 줄이려 부모 속성을 내려놓는 <b>중복 컬럼 추가</b>, 합계·평균을 미리 계산해 두는 <b>파생 컬럼 추가</b>, 최근 거래일 같은 <b>이력 테이블 기능성 컬럼 추가</b>, PK 내부 특정 값을 따로 빼는 <b>응용시스템 오작동/PK 컬럼 추가</b>.<br/>③ <b>관계 반정규화</b>: <code>[A] → [B] → [C] → [D]</code>의 3단 조인을 줄이기 위해 <code>[A] → [D]</code> 지름길 FK를 직접 추가하는 <b>중복 관계 추가</b>(데이터 무결성 파괴 없이 조인만 단축해 가장 안전!).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험장 핵심 비교: 왜 "관계 반정규화(중복관계)"가 컬럼 반정규화보다 안전한가?',
              text: '컬럼 반정규화(예: 주문에 고객명 복사)는 고객 개명 시 불일치 위험이 크지만, 관계 반정규화(예: 주문상세에 고객ID FK 추가)는 불변의 식별자(PK)만 지름길로 연결하므로 데이터 무결성 훼손 위험이 훨씬 적으면서 다단계 조인을 제거할 수 있습니다!'
            },
            glossary: [
              {
                term: '수직 분할 (Vertical Partitioning) vs 수평 분할',
                easy: '수직 분할은 한 테이블의 컬럼(열)을 자주 쓰는 핵심 컬럼과 대용량/저빈도 컬럼으로 나누는 것이고, 수평 분할은 행(Row)을 기간·지역 기준으로 나누는 것입니다.',
                analogy: '수직 분할은 학생부에서 "기본인적사항"과 "장문 상담일지"를 별도 장부로 나누는 것, 수평 분할은 "2024년부/2025년부"로 연도별 분권하는 것입니다.',
                examTip: '한 행의 길이가 블록 크기보다 커져 행 체이닝(Row Chaining)/행 이주(Migration)가 발생할 때 수직 분할이 특효약입니다!'
              },
              {
                term: '중복 관계 추가 (관계 반정규화)',
                easy: '여러 엔터티를 거쳐야 하는 먼 조인 경로(A→B→C→D)를 단축하기 위해 최상위 부모(A)와 최하위 자식(D) 사이에 직접 FK 관계를 하나 더 추가하는 기법입니다.',
                analogy: '지하철 3번 갈아타야 하는 A역과 D역 사이에 급행 직통 셔틀 노선 하나를 신설하는 것과 같습니다.',
                examTip: '데이터 무결성을 가장 적게 해치면서 다단계 조인 비용을 획기적으로 줄이는 반정규화 기법으로 자주 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '테이블 반정규화: 병합(1:1·1:N·슈퍼/서브) · 분할(수직/수평) · 추가(중복·통계·이력·부분)' },
              { type: 'add', text: '컬럼 반정규화(중복·파생·이력·PK) & 관계 반정규화(다단계 조인 단축 지름길 FK)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 5과목 1장 반정규화 유형별 상세 기법',
            hud: [
              { label: '행 체이닝 해결', value: '테이블 수직 분할', level: 'good' },
              { label: '집계 고속화', value: '통계 테이블 · 파생 컬럼', level: 'warn' },
              { label: '가장 안전한 기법', value: '관계 반정규화 (중복관계)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'tb', x: 24, y: 38, w: 234, h: 348, tone: 'blue', title: '1. 테이블 반정규화', sub: '병합 · 분할 · 추가', badge: 'TABLE', badgeTone: 'blue', lines: ['• 병합: 1:1 / 1:N / 슈퍼서브 통합', '• 수직 분할: 저빈도/대용량 컬럼 분리', '  (행 체이닝·행 이주 방지!)', '• 수평 분할: 기간/지역별 행 분리', '• 추가: 통계·중복·이력·부분 테이블'] },
                { id: 'cl', x: 292, y: 38, w: 234, h: 348, tone: 'amber', title: '2. 컬럼 반정규화', sub: '조인 제거 & 사전 계산', badge: 'COLUMN', badgeTone: 'amber', lines: ['• 중복 컬럼: 조인 방지용 부모 컬럼 복사', '• 파생 컬럼: 합계·평균 사전 계산 저장', '• 이력 기능성: 최신여부·시작/종료일', '• PK 컬럼 분리: 복합의미 PK 분해', '• 주의: 갱신 동기화 누락 시 불일치!'] },
                { id: 'rl', x: 560, y: 38, w: 230, h: 348, tone: 'green', pulse: true, title: '3. 관계 반정규화', sub: '중복 관계 (지름길 FK)', badge: 'RELATION', badgeTone: 'green', lines: ['• [A] ─< [B] ─< [C] ─< [D] 구조에서', '  [A] ──(직통 FK)──< [D] 추가!', '• 장점: B·C 조인 생략으로 초고속 조회', '• 장점: 불변 키(FK) 복제라 무결성', '  훼손 위험이 컬럼 복제보다 최소!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 258 212 L 292 212', style: 'normal' },
                { id: 'w2', d: 'M 526 212 L 560 212', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-6-2-storage-index',
        unit: '6-2',
        title: '인덱스 · 파티션 · 클러스터 물리 저장 구조 및 용량 산정',
        subtitle: '디스크 블록 I/O를 100배 줄이는 물리 액세스 구조 설계와 테이블스페이스 용량 공식',
        tags: [
          { text: '인덱스·파티션', tone: 'blue' },
          { text: '클러스터·용량', tone: 'sand' }
        ],
        goals: [
          'B-Tree 인덱스(고카디널리티 OLTP) vs Bitmap 인덱스(저카디널리티 DW/분석) 선택 기준 및 결합 인덱스 컬럼 순서 공식 숙지',
          '파티셔닝 4대 유형(Range·List·Hash·Composite)과 파티션 프루닝(Pruning), 그리고 클러스터(단일·다중 테이블) 원리 이해',
          '물리 DB 용량 산정 요소(행 길이, 블록 크기, PCTFREE, 초기/증가 건수, 인덱스 오버헤드) 파악'
        ],
        legend: [
          { kind: 'ok', label: '프루닝 · 인덱스 고속 탐색' },
          { kind: 'meta', label: '물리 저장 구조 매핑' },
          { kind: 'warn', label: 'DML 락 · 쓰기 비용 주의' }
        ],
        steps: [
          {
            short: '인덱스 · 클러스터 물리 설계',
            badge: '액세스 최적화',
            badgeTone: 'blue',
            title: 'OLTP는 B-Tree, 분석(DW) 저분포 컬럼은 Bitmap, 같은 키 데이터를 물리적으로 붙일 땐 클러스터를 씁니다',
            body: '<p>물리 DB 성능의 핵심은 디스크 블록 I/O 최소화입니다. <span class="term">B-Tree 인덱스</span>는 균형 트리(Root→Branch→Leaf) 구조로 동시 DML이 많은 <b>OLTP 환경</b>과 선택도가 좋은(고유값 많은) 컬럼에 필수입니다. 결합 인덱스 컬럼 순서는 <b>① 항상 쓰이는 컬럼 → ② 등치(<code>=</code>) 조건 컬럼 → ③ 범위(<code>BETWEEN/&gt;</code>)·정렬 컬럼</b> 순으로 배치합니다.</p><p>반면 <span class="term">Bitmap 인덱스</span>는 성별·등급처럼 <b>고유값 수(Cardinality)가 매우 적고</b> <code>AND/OR</code> 복합 조건 조회가 많은 <b>DW/OLAP</b>에 강력하지만, 1건 수정 시 비트맵 구간 전체에 락이 걸려 OLTP에서는 금물입니다. <span class="term">클러스터(Cluster)</span>는 같은 클러스터 키를 가진 행들을 <b>물리적으로 인접한 블록에 함께 저장</b>해 조회·조인 I/O를 줄이는 구조입니다(단, INSERT/UPDATE 비용 증가).</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 단골 비교: 인덱스 과다 생성의 부작용 & Bitmap 인덱스 금기 영역',
              text: '인덱스를 테이블당 무작정 10개씩 만들면 INSERT/UPDATE/DELETE 때마다 모든 인덱스를 함께 갱신해야 해 DML 성능이 급락하고 디스크가 낭비됩니다. 또한 Bitmap 인덱스는 동시 DML이 빈번한 OLTP 트랜잭션 테이블에 절대 생성하면 안 됩니다!'
            },
            glossary: [
              {
                term: 'B-Tree vs Bitmap 인덱스',
                easy: 'B-Tree는 고유값이 많고 쓰기가 잦은 OLTP 표준 인덱스이고, Bitmap은 고유값이 적고(성별·지역) 읽기 위주인 DW 분석용 비트 배열 인덱스입니다.',
                analogy: 'B-Tree가 책 뒤의 "가나다 찾아보기"라면, Bitmap은 항목별 O/X(1/0) 체크표로 여러 조건을 비트 연산으로 한 번에 교집합하는 방식입니다.',
                examTip: '결합 인덱스 순서: "등치(=) 조건 선행, 범위(BETWEEN/LIKE) 조건 후행" 공식은 DAP와 SQLP 공통 최빈출입니다.'
              },
              {
                term: '클러스터 (Cluster — 단일 / 다중 테이블)',
                easy: '동일한 키 값을 가진 데이터 행들을 디스크의 같은 데이터 블록에 물리적으로 모아 저장해 랜덤 I/O를 획기적으로 줄이는 저장 구조입니다.',
                analogy: '도서관 책들을 출판사별로 흩어놓지 않고 자주 같이 빌리는 "부서별 사원 서류"를 아예 같은 서랍(블록)에 묶어 보관하는 방식입니다.',
                examTip: '다중 테이블 클러스터는 조인 성능이 극대화되지만, 단일 테이블 풀스캔과 대량 DML(입력/수정) 성능은 저하됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'B-Tree(OLTP · 등치선행 결합인덱스) vs Bitmap(DW · 저카디널리티 AND/OR)' },
              { type: 'add', text: '클러스터(단일·다중 테이블 물리 인접 저장): 조회·조인 고속화 vs DML 부하 증가' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 5과목 2장 물리 데이터 저장 구조 설계',
            hud: [
              { label: 'OLTP 표준', value: 'B-Tree (등치 → 범위 순)', level: 'good' },
              { label: 'DW 저분포', value: 'Bitmap (OLTP DML 금물)', level: 'warn' },
              { label: '물리 인접화', value: '클러스터 (조인↑ · DML↓)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'bt', x: 24, y: 38, w: 234, h: 348, tone: 'blue', pulse: true, title: 'B-Tree 인덱스', sub: 'OLTP 핵심 표준', badge: 'OLTP', badgeTone: 'blue', lines: ['• Root → Branch → Leaf(ROWID)', '• 고유값 많을수록(고분포) 유리', '• 결합 순서: 등치(=) → 범위', '• 동시 INSERT/UPDATE 우수', '• 주의: 컬럼 가공·부정형 무효'] },
                { id: 'bm', x: 292, y: 38, w: 234, h: 348, tone: 'violet', title: 'Bitmap 인덱스', sub: 'DW · 다차원 분석 특화', badge: 'OLAP/DW', badgeTone: 'violet', lines: ['• 값별 0/1 비트맵 압축 저장', '• 고유값 적을수록(성별·등급) 유리', '• AND/OR/COUNT 초고속 비트연산', '• NULL 값도 인덱스에 포함!', '• 금기: OLTP 동시 DML(락 경합!)'] },
                { id: 'cl', x: 560, y: 38, w: 230, h: 348, tone: 'amber', title: '클러스터 (Cluster)', sub: '물리 블록 인접 배치', badge: 'STORAGE', badgeTone: 'amber', lines: ['• 같은 키 행을 동일 블록에 저장', '• 단일 클러스터: 범위 조회 고속', '• 다중 클러스터: 조인 I/O 급감', '• 단점: 입력·수정·풀스캔 저하', '• 적합: 읽기 집중·키 변경 적음'] }
              ],
              wires: [
                { id: 'w1', d: 'M 258 212 L 292 212', style: 'normal' },
                { id: 'w2', d: 'M 526 212 L 560 212', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '파티셔닝 4대 유형과 용량 산정',
            badge: '대용량 설계',
            badgeTone: 'green',
            title: '파티셔닝으로 거대 테이블을 물리적으로 쪼개 "필요한 조각만 읽고(Pruning)" 오래된 조각을 1초 만에 버립니다',
            body: '<p>수억 건이 쌓이는 주문·로그 테이블은 논리적으로는 1개 테이블로 유지하되 물리적으로 여러 세그먼트로 분할 저장하는 <span class="term">파티셔닝(Partitioning)</span>이 필수입니다. 4대 유형은 ① <b>Range(범위)</b>: 월별/연도별 날짜 구간 분할(가장 빈번 · 이력 삭제 <code>DROP PARTITION</code> 초고속) ② <b>List(목록)</b>: 지역(서울/부산)·사업부 등 이산 값 지정 ③ <b>Hash(해시)</b>: 해시 함수로 균등 분산(병렬 I/O 최적화, 단 범위 프루닝 불가) ④ <b>Composite(복합)</b>: Range + Hash 또는 Range + List 결합입니다.</p><p>또한 물리 DB 구축 전 디스크 부족 장애를 막기 위해 <b>DB 용량 산정</b>을 수행합니다. 이때 단순 <code>행 길이 × 예상 건수</code>만 곱하면 안 되고, <b>블록 헤더 공간 + 향후 UPDATE 확장을 위한 여유공간(<code>PCTFREE</code>) + 인덱스 용량 + 로그/임시 영역 + 향후 3~5년 증가율</b>을 반드시 합산해야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험 단골 포인트: PCTFREE(갱신 여유공간) vs PCTUSED',
              text: 'PCTFREE는 한 데이터 블록 안에 나중에 행 크기가 커질 UPDATE를 대비해 비워두는 비율(예: 10~20%)입니다. PCTFREE가 너무 작으면 UPDATE 시 행이 다른 블록으로 이사 가는 "행 이주(Row Migration)"가 발생해 I/O가 2배로 뜁니다!'
            },
            glossary: [
              {
                term: '파티션 프루닝 (Partition Pruning)',
                easy: 'SQL WHERE 절의 파티션 키 조건을 보고 관련 없는 파티션은 아예 읽지 않고 해당 파티션만 골라 스캔하는 최적화 원리입니다.',
                analogy: '10년 치 일기장 10권 중 "2025년 3월 기록"을 찾을 때 2016~2024년 책 9권은 쳐다보지도 않고 2025년 1권만 펼치는 원리입니다.',
                examTip: '파티션 키 컬럼을 함수로 가공하면(예: SUBSTR(ord_dt,1,6)) 프루닝이 깨져 전체 파티션을 다 읽게 됩니다!'
              },
              {
                term: 'PCTFREE & 행 이주 (Row Migration)',
                easy: 'PCTFREE는 UPDATE로 행 길이가 늘어날 것에 대비해 블록에 남겨두는 여유 비율이며, 이게 부족해 행 전체가 다른 블록으로 옮겨가는 현상이 행 이주입니다.',
                analogy: '책장 한 칸을 100% 꽉 채워두면 새 수정 페이지를 끼워 넣을 자리가 없어 통째로 다른 칸으로 옮기고 원래 칸에 메모만 남겨두는 비효율입니다.',
                examTip: 'INSERT만 있고 UPDATE가 거의 없는 이력/로그 테이블은 PCTFREE를 낮게(0~5%) 잡아 저장 밀도를 높입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '파티셔닝 4종: Range(날짜·이력삭제) · List(지역/코드) · Hash(균등분산) · Composite(복합)' },
              { type: 'add', text: '용량 산정: (평균행길이 × 건수) + 블록헤더 + PCTFREE 여유율 + 인덱스/로그 + 증가율' }
            ],
            paper: '<b>핵심 참고:</b> Oracle VLDB and Partitioning Guide / K-DATA 5과목 2장 파티셔닝과 용량 산정',
            hud: [
              { label: '이력관리 최강', value: 'Range Partition (월/일)', level: 'good' },
              { label: '균등 I/O 분산', value: 'Hash Partition', level: 'neutral' },
              { label: '행 이주 방지', value: '적정 PCTFREE 설정', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'p_rng', x: 24, y: 38, w: 174, h: 176, tone: 'green', pulse: true, title: 'Range 파티션', sub: '날짜·수치 구간', badge: 'MOST USED', badgeTone: 'green', lines: ['• 2024Q1 / 2024Q2...', '• 기간 프루닝 최강', '• 보관만료 DROP 1초'] },
                { id: 'p_lst', x: 222, y: 38, w: 174, h: 176, tone: 'blue', title: 'List 파티션', sub: '명시적 코드 목록', badge: 'LIST', badgeTone: 'blue', lines: ['• 서울/경기/영남...', '• 분포 불균등 가능', '• 지역별 관리 유리'] },
                { id: 'p_hsh', x: 420, y: 38, w: 174, h: 176, tone: 'violet', title: 'Hash 파티션', sub: '해시 함수 균등분산', badge: 'HASH', badgeTone: 'violet', lines: ['• 크기 완벽 균등화', '• 병렬 I/O 경합 해소', '• 범위 프루닝 불가!'] },
                { id: 'p_cmp', x: 618, y: 38, w: 170, h: 176, tone: 'amber', title: 'Composite', sub: 'Range + Hash/List', badge: 'HYBRID', badgeTone: 'amber', lines: ['• 1차 월별 Range', '• 2차 고객ID Hash', '• 초대용량 DW 표준'] },
                { id: 'cap', x: 24, y: 244, w: 764, h: 144, tone: 'sand', title: '물리 DB 용량 산정 공식 (Capacity Planning)', sub: '순수 데이터 크기만 계산하면 오픈 3개월 만에 디스크 풀 장애 발생!', badge: 'CAPACITY', badgeTone: 'amber', lines: ['• 가용 블록 공간 = (블록 크기 - 블록 헤더) × (1 - PCTFREE%)', '• 필요 블록 수 = 총 예상 행 수 ÷ FLOOR(가용 블록 공간 ÷ 평균 행 길이)', '• 총 디스크 용량 = (테이블 공간 + 인덱스 공간 + Undo/Redo/Temp 공간) × (1 + 3~5년 증가율 & 안전계수)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 111 214 L 111 244', style: 'ok' },
                { id: 'w2', d: 'M 309 214 L 309 244', style: 'normal' },
                { id: 'w3', d: 'M 507 214 L 507 244', style: 'normal' },
                { id: 'w4', d: 'M 703 214 L 703 244', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'warn', count: 1, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-6-3-dist-migration',
        unit: '6-3',
        title: 'DB 분산 설계 · 복제(Replication) · 데이터 이행(Migration)',
        subtitle: '글로벌/지역 거점 분산 DB 투명성 6원칙과, 차세대 오픈 성패를 가르는 무결점 데이터 이행 전략',
        tags: [
          { text: '분산 DB', tone: 'blue' },
          { text: '데이터 이행', tone: 'mint' }
        ],
        goals: [
          '분산 데이터베이스의 6대 투명성(분할·위치·지역사상·중복·장애·병행 투명성)과 분산 설계 기법(분할·복제·요약) 숙지',
          '분산 트랜잭션 일관성을 보장하는 2단계 커밋(2PC)의 원리와 네트워크 지연/성능 한계 이해',
          '차세대 데이터 이행(Migration) 4단계(계획→추출/변환/적재 ETL→정합성 검증→전환 Cut-over)와 리허설 중요성 파악'
        ],
        legend: [
          { kind: 'meta', label: '분산 투명성 · 2PC 제어' },
          { kind: 'data', label: 'ETL 이행 파이프라인' },
          { kind: 'ok', label: '대사 · 정합성 검증 통과' }
        ],
        steps: [
          {
            short: '분산 DB 투명성과 분산 기법',
            badge: '필기 단골',
            badgeTone: 'blue',
            title: '사용자는 데이터가 서울·부산·미국에 흩어져 있음을 몰라야 합니다 — 이것이 분산 투명성 6원칙입니다',
            body: '<p><span class="term">분산 데이터베이스</span>는 물리적으로 떨어진 여러 노드에 데이터를 나누어 저장하되, 논리적으로는 하나의 단일 DB처럼 사용하는 아키텍처입니다. 이를 위해 반드시 보장해야 할 <b>6대 투명성(Transparency)</b>이 시험 최빈출입니다: ① <b>분할 투명성</b>(테이블이 쪼개진 걸 모름) ② <b>위치 투명성</b>(어느 도시에 있는지 모름) ③ <b>지역사상 투명성</b>(지역 DBMS 차이를 모름) ④ <b>중복 투명성</b>(복제본 존재를 모름) ⑤ <b>장애 투명성</b>(한 노드 장애에도 정상 동작) ⑥ <b>병행 투명성</b>(다수 동시 트랜잭션 간섭 없음).</p><p>분산 배치 기법은 <b>테이블 위치 분산</b>(지사별 독립 배치), <b>테이블 분할</b>(수평/수직), <b>테이블 복제</b>(부분/광역 복제 — 조회↑, 동기화 비용↑), <b>테이블 요약</b>(지사 요약 → 본사 통합 요약) 4가지로 나뉘며, 여러 노드에 걸친 분산 트랜잭션의 원자성은 <b>2단계 커밋(2PC: Prepare → Commit)</b> 프로토콜로 보장합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험장 구분 팁: 실시간 동기 복제 vs 비동기(배치) 복제 & 요약 분산',
              text: '실시간 동기 복제(2PC)는 정합성은 완벽하지만 네트워크 지연과 한 노드 장애 시 전체 멈춤(Blocking) 문제가 큽니다. 그래서 실무에서는 공통코드·기준정보는 비동기 복제(Replication)로, 전국 매출 분석은 야간 배치 요약(Summary) 분산으로 처리합니다.'
            },
            glossary: [
              {
                term: '분산 DB 6대 투명성 (분·위·지·중·장·병)',
                easy: '사용자가 데이터의 분할·물리 위치·지역 매핑·복제 중복·노드 장애·동시 실행을 의식하지 않고 단일 DB처럼 쓰는 성질입니다.',
                analogy: '클라우드 드라이브에 파일을 올릴 때 데이터가 어느 나라 서버 몇 번 디스크에 복제 저장됐는지 사용자가 전혀 신경 쓰지 않는 것과 같습니다.',
                examTip: '6대 투명성 명칭과 정의 매칭(특히 위치 vs 분할 vs 중복 투명성)은 5과목 객관식 단골 문항입니다.'
              },
              {
                term: '2단계 커밋 (2PC, Two-Phase Commit)',
                easy: '분산된 여러 DB 노드가 모두 준비 완료(Phase 1: Prepare)라고 응답할 때만 일제히 확정(Phase 2: Commit)하고, 하나라도 실패하면 전부 취소(Rollback)하는 합의 규약입니다.',
                analogy: '단체 사진 찍을 때 "준비됐나요?(Prepare)" 전원 확인 후 "찰칵!(Commit)" 누르고, 한 명이라도 눈 감으면 전원 다시 찍는 절차입니다.',
                examTip: '원자성은 보장하지만 코디네이터 장애 시 참여 노드가 락을 잡은 채 멈추는 블로킹(Blocking) 단점이 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '분산 6대 투명성: 분할 · 위치 · 지역사상 · 중복 · 장애 · 병행 투명성' },
              { type: 'add', text: '분산 배치 4대 기법: 위치 분산 · 분할(수평/수직) · 복제(부분/광역) · 요약(분석/통합)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 5과목 3장 분산 데이터베이스 설계',
            hud: [
              { label: '6대 투명성', value: '분·위·지·중·장·병', level: 'good' },
              { label: '배치 4기법', value: '위치 · 분할 · 복제 · 요약', level: 'good' },
              { label: '분산 합의', value: '2PC (Prepare → Commit)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'tr', x: 24, y: 36, w: 764, h: 98, tone: 'violet', pulse: true, title: '분산 DB 6대 투명성 레이어 (단일 논리 DB 환상 제공)', sub: '사용자는 물리 분산·복제·장애를 인식하지 않고 표준 SQL만 실행', badge: '6 TRANSPARENCY', badgeTone: 'violet', lines: ['[1. 분할] | [2. 위치] | [3. 지역사상] | [4. 중복(복제)] | [5. 장애] | [6. 병행(동시성)]'] },
                { id: 'd1', x: 24, y: 168, w: 174, h: 218, tone: 'blue', title: '1. 위치 분산', sub: '업무별 노드 배치', badge: 'LOCATION', badgeTone: 'blue', lines: ['• 본사: 회계/인사', '• 공장: 생산/재고', '• 지역 자치성 높음', '• 타 지사 조회 시 원격'] },
                { id: 'd2', x: 222, y: 168, w: 174, h: 218, tone: 'green', title: '2. 테이블 분할', sub: '수평 · 수직 분할', badge: 'FRAGMENT', badgeTone: 'green', lines: ['• 수평: 지사별 행 분할', '• 수직: 컬럼 분할(PK공통)', '• 중복 없음 · 관리 깔끔', '• 통합 시 UNION/JOIN'] },
                { id: 'd3', x: 420, y: 168, w: 174, h: 218, tone: 'amber', title: '3. 테이블 복제', sub: '부분 · 광역 복제', badge: 'REPLICATE', badgeTone: 'amber', lines: ['• 공통코드/기준정보 배포', '• 로컬 조회 속도 최상', '• 변경 동기화 부하 큼', '• CDC/배치 동기화 활용'] },
                { id: 'd4', x: 618, y: 168, w: 170, h: 218, tone: 'sand', title: '4. 테이블 요약', sub: '분석 · 통합 요약', badge: 'SUMMARY', badgeTone: 'amber', lines: ['• 지사별 일/월 집계 요약', '• 본사 통합 DW 전송', '• 네트워크 전송량 급감', '• 실시간성보다 통계 특화'] }
              ],
              wires: [
                { id: 'w1', d: 'M 111 134 L 111 168', style: 'normal' },
                { id: 'w2', d: 'M 309 134 L 309 168', style: 'ok' },
                { id: 'w3', d: 'M 507 134 L 507 168', style: 'warn' },
                { id: 'w4', d: 'M 703 134 L 703 168', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'meta', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: '무결점 데이터 이행(Migration) 전략',
            badge: '차세대 실전',
            badgeTone: 'green',
            title: '데이터 이행의 성패는 "사전 정제(Cleansing), 3회 이상 리허설, 건수·금액 100% 대사"에서 결정됩니다',
            body: '<p>구 시스템(As-Is)의 데이터를 신 시스템(To-Be)으로 옮기는 <span class="term">데이터 이행(Data Migration / Conversion)</span>은 차세대 프로젝트 오픈 전 가장 위험한 관문입니다. 이행 절차는 <b>① 이행 계획·매핑 정의서 수립 → ② 사전 데이터 정제(오류·중복·고아 데이터 청소) → ③ ETL 이행 프로그램 개발(추출-변환-적재) → ④ 다회차 모의 이행(리허설) 및 검증(건수·금액 합계·샘플링 대사) → ⑤ 본 이행(Cut-over) 및 롤백 플랜 준비</b> 순으로 진행합니다.</p><p>특히 전환 방식은 한 번에 교체하는 <b>일괄 전환(Big Bang)</b>, 업무·지사별로 나누어 옮기는 <b>단계적 전환(Phased)</b>, 구·신 시스템을 일정 기간 동시 가동하며 결과를 대조하는 <b>병행 전환(Parallel)</b> 중 서비스 중단 허용시간(Downtime)과 리스크에 맞춰 선택합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실무 철칙: 쓰레기를 그대로 이사시키면 새집도 쓰레기장이 된다(Garbage In, Garbage Out)!',
              text: '이행 직전에 급하게 데이터를 옮기면 구 시스템의 FK 불일치·오류 코드 때문에 신 시스템의 NOT NULL/FK 제약에 걸려 적재가 전면 실패합니다. 반드시 이행 수개월 전부터 현업과 "사전 데이터 정제(Data Cleansing)"를 완료해야 합니다.'
            },
            glossary: [
              {
                term: '데이터 이행 (Data Migration) & 매핑 정의서',
                easy: '구 시스템(As-Is)의 데이터를 신규 모델(To-Be)의 구조와 표준 코드에 맞게 변환·적재하고 정합성을 검증하는 전환 작업입니다.',
                analogy: '오래된 도서관의 모든 장서를 새 분류 번호 체계로 라벨을 바꿔 붙여 신관 서가로 한 권의 분실 없이 옮기는 대이사입니다.',
                examTip: '이행 검증 3대 축은 "건수(Count) 일치 · 금액/수량 합계(Checksum) 일치 · 업무 규칙/샘플 데이터 정합성 확인"입니다.'
              },
              {
                term: '전환 전략 (Big Bang / Phased / Parallel)',
                easy: '일괄 전환은 특정 시점에 한 번에 교체, 단계적 전환은 모듈/지역별 순차 교체, 병행 전환은 구·신 시스템을 함께 돌려 검증 후 교체하는 방식입니다.',
                analogy: '다리 개통 시 옛 다리를 하루 만에 폐쇄하고 새 다리를 여는 것(일괄) vs 차선별로 순차 개통(단계) vs 양쪽 다 운영하며 안전 확인(병행)입니다.',
                examTip: '금융권 핵심 원장처럼 단 1원의 오차도 허용 불가하면 병행 검증 또는 다회차 리허설 + 즉시 롤백(Fallback) 계획이 필수입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '이행 파이프라인: 매핑 정의 → 사전 정제(Cleansing) → ETL 적재 → 3대 대사 검증' },
              { type: 'add', text: '오픈 리스크 통제: 실운영 규모 3회 이상 모의 리허설(소요시간 측정) + 비상 롤백 계획' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 5과목 3장 데이터베이스 이행 및 전환',
            hud: [
              { label: '사전 필수', value: '오류 데이터 사전 정제', level: 'warn' },
              { label: '검증 3대 축', value: '건수 · 합계금액 · 샘플대사', level: 'good' },
              { label: '오픈 안전망', value: '다회차 리허설 & 롤백 플랜', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 110, w: 168, h: 198, tone: 'amber', title: '1. 매핑 & 사전 정제', sub: 'As-Is → To-Be 규칙', badge: 'CLEANSE', badgeTone: 'amber', lines: ['• 컬럼·코드 변환 매핑표', '• 중복/고아/NULL 오류 청소', '• 이행 제외(폐기) 대상 확정'] },
                { id: 'm2', x: 222, y: 110, w: 170, h: 198, tone: 'blue', title: '2. ETL 추출·변환·적재', sub: '대용량 고속 적재', badge: 'ETL LOAD', badgeTone: 'blue', lines: ['• Direct Path / 병렬 적재', '• 적재 시 인덱스·제약 비활성', '• 적재 완료 후 인덱스 재생성'] },
                { id: 'm3', x: 422, y: 110, w: 170, h: 198, tone: 'violet', pulse: true, title: '3. 3대 정합성 대사', sub: '100% 일치 검증', badge: 'VERIFY', badgeTone: 'violet', lines: ['• 테이블별 총 건수(Count) 대사', '• 잔액·매출 합계(Sum) 대사', '• PK/FK·샘플 정밀 검수'] },
                { id: 'm4', x: 622, y: 110, w: 168, h: 198, tone: 'green', pulse: true, title: '4. 리허설 & Cut-over', sub: '무중단/최소중단 오픈', badge: 'GO-LIVE', badgeTone: 'green', lines: ['• 3회+ 리허설(소요시간 확보)', '• Big Bang/단계/병행 선택', '• 이상 시 즉시 Rollback 기준'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 209 L 222 209', style: 'warn' },
                { id: 'w2', d: 'M 392 209 L 422 209', style: 'normal' },
                { id: 'w3', d: 'M 592 209 L 622 209', style: 'ok', label: '대사 100%', labelX: 607, labelY: 195 }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-6-4-backup-security',
        unit: '6-4',
        title: '백업 · 복구(RPO/RTO) · 보안 · 접근제어 설계',
        subtitle: '장애와 해킹에도 단 1건의 고객 데이터 유실·유출 없이 버티는 데이터베이스 생존 아키텍처',
        tags: [
          { text: '백업·RPO/RTO', tone: 'sand' },
          { text: 'DB 보안·RBAC', tone: 'violet' }
        ],
        goals: [
          '목표복구시점(RPO: 허용 데이터 손실량)과 목표복구시간(RTO: 허용 중단 시간)의 개념 및 백업 유형(Full·증분·차등·아카이브 로그) 구분',
          '트랜잭션 회복 원리(Undo/Redo 로그, 체크포인트, 즉시갱신 vs 지연갱신) 이해',
          'DB 접근통제 모델(DAC·MAC·RBAC), 최소권한 원칙, 그리고 컬럼 암호화/마스킹/감사로그 보안 설계 숙지'
        ],
        legend: [
          { kind: 'warn', label: '장애 발생 · 손실 구간(RPO)' },
          { kind: 'ok', label: '복구 완료 · 보안 방어' },
          { kind: 'meta', label: 'RBAC 권한 통제' }
        ],
        steps: [
          {
            short: 'RPO · RTO와 백업/복구 원리',
            badge: '고가용성',
            badgeTone: 'amber',
            title: 'RPO는 "얼마나 과거로 돌아가도 괜찮은가(데이터 손실)", RTO는 "얼마 만에 살아나야 하는가(중단 시간)"입니다',
            body: '<p>데이터베이스 장애 복구 설계의 두 핵심 지표는 <span class="term">RPO(목표복구시점)</span>와 <span class="term">RTO(목표복구시간)</span>입니다. 장애 발생 시 RPO가 0에 가까워야 한다면(금융 원장) 전체 백업뿐 아니라 <b>실시간 아카이브(Redo) 로그 백업 + 원격지 실시간 복제(DR)</b>가 필수입니다.</p><p>백업은 <b>① 전체 백업(Full)</b>(복구 빠름, 백업 시간·용량 최대), <b>② 증분 백업(Incremental)</b>(직전 백업 이후 변경분만 저장 — 백업 최속, 복구 시 모든 증분 순차 적용 필요), <b>③ 차등 백업(Differential)</b>(마지막 전체 백업 이후 누적 변경분 — 전체 1개+최신 차등 1개로 복구 간결)으로 나뉩니다. 또한 DBMS 내부 회복은 <code>Redo(완료된 트랜잭션 재실행)</code>와 <code>Undo(미완료 트랜잭션 원상복구)</code> 로그, 그리고 주기적 <code>Checkpoint</code>를 조합해 <b>특정 시점 복구(PITR)</b>까지 수행합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험 단골 1초 구분: 증분 백업 vs 차등 백업!',
              text: '월요일 Full 백업 후 화·수·목 변경 시: [증분 백업]은 화(월→화), 수(화→수), 목(수→목)만 저장해 백업은 빠르지만 복구할 때 월+화+수+목 4개를 다 불러야 합니다. [차등 백업]은 목요일 백업에 화~목 변경이 모두 들어있어 복구 시 월(Full)+목(차등) 2개면 끝납니다!'
            },
            glossary: [
              {
                term: 'RPO (Recovery Point Objective) vs RTO (Recovery Time Objective)',
                easy: 'RPO는 장애 시 감수할 수 있는 최대 데이터 손실 시점(얼마나 과거 데이터까지 허용)이고, RTO는 시스템 중단 후 복구 완료까지 허용되는 최대 시간입니다.',
                analogy: '글쓰기 중 정전됐을 때 "최대 5분 전 내용까진 날아가도 됨"이 RPO=5분, "10분 안에 PC가 다시 켜져야 함"이 RTO=10분입니다.',
                examTip: 'RPO=0에 가까우려면 실시간 동기 복제/아카이브 로그가, RTO=0에 가까우려면 Active-Active 이중화(HA)가 필요합니다.'
              },
              {
                term: 'Redo / Undo 로그 & 체크포인트 (Checkpoint)',
                easy: 'Redo는 커밋된 거래를 장애 후 다시 반영하는 기록, Undo는 커밋 전 중단된 거래를 되돌리는 기록, 체크포인트는 메모리 변경분을 디스크에 확정해 복구 구간을 단축하는 기준점입니다.',
                analogy: '게임 세이브 포인트(체크포인트) 이후의 진행 기록만 다시 재생(Redo)하거나 실패한 퀘스트를 취소(Undo)하는 원리입니다.',
                examTip: '지연 갱신(Deferred Update)은 커밋 시에만 DB에 쓰므로 Undo가 필요 없고 Redo만 수행하며, 즉시 갱신(Immediate)은 Undo와 Redo 모두 수행합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'RPO(데이터 손실 허용치) & RTO(서비스 중단 허용시간) 기반 백업·DR 등급 설계' },
              { type: 'add', text: 'Full / 증분(백업↑·복구↓) / 차등(절충) 백업 + Redo/Undo 체크포인트 시점 복구(PITR)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 5과목 4장 데이터베이스 백업과 복구',
            hud: [
              { label: 'RPO (Point)', value: '허용 데이터 손실 시점', level: 'warn' },
              { label: 'RTO (Time)', value: '허용 서비스 복구 시간', level: 'warn' },
              { label: '복구 속도', value: 'Full > 차등 > 증분', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't0', x: 24, y: 38, w: 224, h: 158, tone: 'blue', title: '마지막 백업 시점', sub: 'Full + 차등/증분 + 로그', badge: 'BACKUP', badgeTone: 'blue', lines: ['• 일요일 Full 백업', '• 평일 차등/증분 백업', '• 실시간 Redo 로그 아카이빙'] },
                { id: 'fail', x: 292, y: 38, w: 224, h: 158, tone: 'red', pulse: 'bad', title: '장애 발생 (T_fail)', sub: '디스크 파손 · 오삭제', badge: 'DISASTER', badgeTone: 'red', lines: ['• [백업 ~ 장애] = RPO 구간', '  (로그 복구 시 RPO ≈ 0!)', '• 서비스 중단 시작 시점'] },
                { id: 'rec', x: 560, y: 38, w: 228, h: 158, tone: 'green', pulse: true, title: '복구 완료 (T_ok)', sub: '정상 서비스 재개', badge: 'RECOVERED', badgeTone: 'green', lines: ['• [장애 ~ 복구] = RTO 구간', '• Committed → Redo 재반영', '• Uncommitted → Undo 롤백'] },
                { id: 'b_cmp', x: 24, y: 226, w: 764, h: 160, tone: 'sand', title: '백업 3대 방식 & 회복 기법 핵심 비교', sub: '스토리지 비용 · 백업 윈도우 · RTO의 균형', badge: 'MATRIX', badgeTone: 'amber', lines: ['• Full(전체): 백업 느림·용량 최대 / 복구 1회로 최속  |  Incremental(증분): 백업 최속 / 복구 시 전체+모든 증분 순차 적용', '• Differential(차등): 백업 중간 / 복구 시 Full + 최신 차등 2개로 간결 (실무 표준 조합!)', '• 회복 기법: 즉시 갱신(Immediate) = Undo + Redo 필요  /  지연 갱신(Deferred) = Redo만 필요 (Undo 불필요)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 248 117 L 292 117', style: 'warn', label: 'RPO', labelX: 270, labelY: 103 },
                { id: 'w2', d: 'M 516 117 L 560 117', style: 'ok', label: 'RTO', labelX: 538, labelY: 103 },
                { id: 'w3', d: 'M 404 196 L 404 226', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: 'DB 접근통제(DAC·MAC·RBAC) & 암호화',
            badge: '데이터 보안',
            badgeTone: 'violet',
            title: '최소권한 기반 RBAC 접근제어, 민감컬럼 암호화, 감사로그 3중 방어막으로 데이터 유출을 차단합니다',
            body: '<p>개인정보보호법 등 컴플라이언스 시대에는 DB 보안 설계가 필수입니다. 접근통제 모델 3대장은 시험 단골입니다: ① <b>DAC(임의적 접근통제)</b>: 객체 소유자가 SQL <code>GRANT/REVOKE</code>로 권한 부여(유연하지만 권한 관리 혼란) ② <b>MAC(강제적 접근통제)</b>: 시스템 보안 등급(1급 비밀 등)에 따라 중앙 강제 통제(국방·정보기관) ③ <b>RBAC(역할 기반 접근통제)</b>: 개인이 아니라 <b>직무 역할(Role: 상담원, 정산담당, DBA)</b>에 권한을 부여하고 사용자를 역할에 매핑(기업 표준 · 인사 이동 시 관리 최상!).</p><p>여기에 주민번호·계좌번호·비밀번호 등 민감 컬럼은 <b>양방향(AES-256) 또는 단방향 해시(비밀번호: SHA-256+Salt) 암호화</b>를 적용하고, 테스트/분석 환경에는 <b>데이터 마스킹·가명처리</b>, 운영 DB에는 <b>DB 접근제어 솔루션 및 감사로그(Audit Trail)</b>로 "누가 언제 어떤 고객 정보를 조회했는지" 100% 추적합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '암호화 컬럼과 성능 트레이드오프: 암호화하면 인덱스 범위 검색이 깨진다!',
              text: 'AES 암호화(특히 IV 적용)를 하면 원래 값의 정렬 순서가 사라져 BETWEEN이나 LIKE \'김%\' 범위 검색 인덱스를 탈 수 없게 됩니다. 따라서 암호화는 법적 필수 민감 컬럼에만 선별 적용하고, 등치(=) 검색이 필요하면 별도 단방향 해시 색인 컬럼을 두는 패턴을 씁니다.'
            },
            glossary: [
              {
                term: 'DAC · MAC · RBAC (접근통제 3대 모델)',
                easy: 'DAC는 소유자 재량(GRANT), MAC은 중앙 보안등급 강제(기밀/대외비), RBAC은 직무 역할(Role) 단위로 권한을 부여하는 접근제어 모델입니다.',
                analogy: 'DAC는 집주인이 열쇠를 직접 빌려주는 것, MAC은 군부대 출입등급 통제, RBAC은 "간호사/의사/원무과" 직책별 출입증 발급입니다.',
                examTip: '현대 기업 DB 보안의 표준은 관리 효율성과 최소권한 원칙(Least Privilege) 구현이 가장 뛰어난 RBAC입니다.'
              },
              {
                term: '단방향 해시 vs 양방향 암호화',
                easy: '단방향 해시(SHA-256+Salt)는 복호화가 불가능해 비밀번호 검증에 쓰고, 양방향 암호화(AES-256)는 키로 원문을 복원할 수 있어 주민번호·계좌번호 저장에 씁니다.',
                analogy: '단방향은 고기를 갈아 버거 패티로 만드는 것(원래 고기로 못 돌림), 양방향은 금고에 넣고 열쇠로 다시 꺼내는 것입니다.',
                examTip: '비밀번호는 관리자조차 원문을 알 수 없도록 반드시 솔트(Salt)를 섞은 단방향 해시로 저장해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '접근통제: RBAC 역할 기반 최소권한(Least Privilege) 및 직무 분리(SoD) 설계' },
              { type: 'add', text: '데이터 보호: 비밀번호(단방향 해시+Salt) · 민감정보(양방향 AES) · 마스킹 · 감사로그' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 5과목 4장 데이터베이스 보안 설계',
            hud: [
              { label: '기업 표준 통제', value: 'RBAC (역할 기반 최소권한)', level: 'good' },
              { label: '비밀번호 저장', value: '단방향 해시 + Salt', level: 'good' },
              { label: '암호화 주의', value: '범위검색(BETWEEN) 불가', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'usr', x: 24, y: 108, w: 170, h: 204, tone: 'blue', title: '사용자 · 앱', sub: '신원 인증 (MFA)', badge: 'AUTH', badgeTone: 'blue', lines: ['• 상담원 A', '• 정산담당 B', '• 운영 DBA C', '• 직접 DB 접속 차단'] },
                { id: 'rbac', x: 224, y: 108, w: 204, h: 204, tone: 'violet', pulse: true, title: '1차 방어: RBAC 통제', sub: '역할 기반 최소권한', badge: 'RBAC', badgeTone: 'violet', lines: ['• 역할(Role)별 View/권한', '• 직무 분리(SoD) 적용', '• DB 방화벽 · SQL 통제', '• 대량 조회 즉시 경보'] },
                { id: 'enc', x: 458, y: 38, w: 330, h: 158, tone: 'green', pulse: true, title: '2차 방어: 암호화 & 마스킹', sub: '컬럼 · 전송(TLS) · 저장(TDE)', badge: 'PROTECT', badgeTone: 'green', lines: ['• 비밀번호: 단방향 해시(SHA-256 + Salt)', '• 주민/계좌: 양방향 암호화(AES-256) + 키 분리(KMS)', '• 개발/테스트 DB: 개인정보 가명·마스킹 필수'] },
                { id: 'aud', x: 458, y: 226, w: 330, h: 158, tone: 'amber', title: '3차 방어: 감사로그 (Audit Trail)', sub: '사후 추적 · 법적 증적', badge: 'AUDIT', badgeTone: 'amber', lines: ['• 접속자·IP·시각·SQL·조회건수 전수 기록', '• 관리자(DBA) 작업까지 별도 위변조 방지 저장', '• 이상 행위(심야 대량 추출) 실시간 SIEM 알림'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 210 L 224 210', style: 'normal' },
                { id: 'w2', d: 'M 428 168 L 458 117', style: 'ok', label: '접근 허용', labelX: 443, labelY: 132 },
                { id: 'w3', d: 'M 428 252 L 458 305', style: 'warn', label: '전수 기록', labelX: 443, labelY: 290 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'dap-m7',
    code: 'Stage 7',
    title: '[6과목] 데이터 품질 관리(DQM) & 거버넌스',
    color: '#059669',
    lessons: [
      {
        id: 'dap-7-1-dq-6criteria',
        unit: '7-1',
        title: '데이터 품질 기준 6대 요소 (정확·완전·일관·유효·적시·유일)',
        subtitle: '"좋은 데이터"를 감이 아니라 6가지 객관적 품질 차원으로 정의하고 측정하는 DQM의 출발점',
        tags: [
          { text: '6과목 DQM', tone: 'mint' },
          { text: '품질 6대 기준', tone: 'blue' }
        ],
        goals: [
          '데이터 품질(Data Quality)의 정의(사용자의 요구사항 및 업무 목적 적합성) 이해',
          '핵심 데이터 품질 기준 6대 요소(정확성·완전성·일관성·유효성·적시성·유일성)의 정의와 대표 오류 사례 완벽 구분',
          '데이터 값(Value) 품질뿐 아니라 데이터 구조(Structure) 및 관리 프로세스(Process) 품질까지 아우르는 3대 관점 파악'
        ],
        legend: [
          { kind: 'bad', label: '품질 결함 사례' },
          { kind: 'ok', label: '6대 품질 기준 충족' },
          { kind: 'meta', label: 'DQC 품질 인증 지표' }
        ],
        steps: [
          {
            short: '데이터 품질 6대 핵심 기준',
            badge: '6과목 최빈출',
            badgeTone: 'green',
            title: '고품질 데이터는 정확하고(실제 일치), 완전하며(누락 無), 일관·유효·적시·유일해야 합니다',
            body: '<p><span class="term">데이터 품질(Data Quality)</span>은 단순히 "오타가 없는 것"이 아니라 <b>비즈니스 사용자와 의사결정의 목적에 얼마나 적합한가(Fitness for Use)</b>로 정의됩니다. K-DATA 데이터 품질 기준과 DAMA-DMBOK에서 공통적으로 시험에 나오는 <b>6대 핵심 품질 지표</b>를 사례와 함께 완벽히 구분해야 합니다.</p><p>① <b>정확성(Accuracy)</b>: 데이터가 <b>실제 현실 세계의 사실</b>과 일치하는가(예: 실제 주소와 DB 주소 일치). ② <b>완전성(Completeness)</b>: 필수 데이터에 <b>누락(NULL/공백)</b>이 없는가. ③ <b>일관성(Consistency)</b>: 여러 테이블·시스템 간 <b>서로 모순 없이</b> 일치하는가(예: 주문합계 = 주문상세 합계). ④ <b>유효성(Validity)</b>: 정의된 <b>도메인·형식·코드 범위</b>를 지키는가(예: 2월 31일 입력 불가). ⑤ <b>적시성(Timeliness)</b>: 업무에 필요한 <b>시점에 맞춰 최신 상태</b>로 제공되는가. ⑥ <b>유일성(Uniqueness)</b>: 동일 개체가 <b>중복 저장</b>되지 않았는가.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험장 단골 구분 함정: 정확성(Accuracy) vs 유효성(Validity)!',
              text: '생년월일 컬럼에 "19991345(13월 45일)"가 들어가면 날짜 형식 규칙 위반이므로 [유효성] 오류입니다. 반면 실제 생일이 1995-03-01인 홍길동의 생년월일이 "1998-05-05"로 들어가면 날짜 형식은 멀쩡하지만 현실 사실과 다르므로 [정확성] 오류입니다!'
            },
            glossary: [
              {
                term: '유효성 (Validity) vs 정확성 (Accuracy)',
                easy: '유효성은 값이 허용된 형식·범위·코드 규칙에 맞는지(예: 성별=M/F)이고, 정확성은 그 값이 실제 현실 세계의 진실과 일치하는지입니다.',
                analogy: '전화번호 칸에 "010-1234-5678"처럼 자리수가 맞으면 유효성은 통과지만, 실제 걸었을 때 다른 사람 집이면 정확성 탈락입니다.',
                examTip: '유효성은 DB 프로파일링과 도메인 규칙으로 자동 검출이 쉽지만, 정확성은 원천 증빙(신분증·외부기관)과 대조해야 확인됩니다.'
              },
              {
                term: '완전성 (Completeness) vs 일관성 (Consistency)',
                easy: '완전성은 필수 항목이 빠짐없이 채워진 정도(NULL 비율 반대)이고, 일관성은 서로 다른 테이블·시스템 간 값의 논리적 모순이 없는 정도입니다.',
                analogy: '이력서에 연락처 칸이 비어 있으면 완전성 결함, 앞장에는 "2020년 졸업" 뒷장에는 "2022년 입학"이라 써있으면 일관성 결함입니다.',
                examTip: '선후 관계 오류(예: 퇴사일자 < 입사일자, 배송일자 < 주문일자)는 대표적인 업무규칙(일관성/유효성) 오류입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '6대 품질 차원: 정확성(현실일치) · 완전성(누락無) · 일관성(모순無)' },
              { type: 'add', text: '유효성(형식/코드 준수) · 적시성(시점/최신성) · 유일성(중복無)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 6과목 1장 데이터 품질 기준 / DAMA-DMBOK Ch. 13',
            hud: [
              { label: '형식·코드 규칙', value: '유효성 (Validity)', level: 'good' },
              { label: '현실 사실 일치', value: '정확성 (Accuracy)', level: 'good' },
              { label: '시스템 간 모순無', value: '일관성 (Consistency)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'q1', x: 24, y: 36, w: 234, h: 160, tone: 'blue', title: '1. 정확성 (Accuracy)', sub: '현실 세계 사실과 일치', badge: 'REALITY', badgeTone: 'blue', lines: ['• 고객 실제 거주지 = DB 주소', '• 계좌 실제 잔액 = DB 잔액', '• 원천 증빙·외부 대조로 검증'] },
                { id: 'q2', x: 292, y: 36, w: 234, h: 160, tone: 'violet', title: '2. 완전성 (Completeness)', sub: '필수 데이터 누락 없음', badge: 'NO NULL', badgeTone: 'violet', lines: ['• 필수 속성 NULL·공백 0건', '• 집계 대상 건수 누락 없음', '• NOT NULL 제약으로 방어'] },
                { id: 'q3', x: 560, y: 36, w: 230, h: 160, tone: 'green', title: '3. 일관성 (Consistency)', sub: '테이블·시스템 간 모순 없음', badge: 'COHERENT', badgeTone: 'green', lines: ['• 주문총액 = SUM(주문상세)', '• 영업 매출 = 회계 매출 일치', '• 입사일 ≤ 퇴사일 선후 정합'] },
                { id: 'q4', x: 24, y: 226, w: 234, h: 160, tone: 'amber', title: '4. 유효성 (Validity)', sub: '도메인·형식·코드 준수', badge: 'DOMAIN', badgeTone: 'amber', lines: ['• 날짜: 20250230 입력 차단', '• 코드: 허용 코드표 범위 내', '• 금액: 음수(-500원) 방지'] },
                { id: 'q5', x: 292, y: 226, w: 234, h: 160, tone: 'sand', title: '5. 적시성 (Timeliness)', sub: '필요 시점에 최신 데이터 제공', badge: 'ON TIME', badgeTone: 'amber', lines: ['• 마감 배치 SLA 시간 내 완료', '• 실시간 재고 반영 지연 최소', '• 의사결정 골든타임 준수'] },
                { id: 'q6', x: 560, y: 226, w: 230, h: 160, tone: 'blue', title: '6. 유일성 (Uniqueness)', sub: '중복 개체·레코드 없음', badge: 'UNIQUE', badgeTone: 'blue', lines: ['• 동일 고객 2중 가입 방지', '• PK·Unique Key 중복 0건', '• MDM 골든레코드로 통합'] }
              ],
              wires: [
                { id: 'w1', d: 'M 258 116 L 292 116', style: 'normal' },
                { id: 'w2', d: 'M 526 116 L 560 116', style: 'ok' },
                { id: 'w3', d: 'M 258 306 L 292 306', style: 'warn' },
                { id: 'w4', d: 'M 526 306 L 560 306', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'ok', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w4', kind: 'meta', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '품질 관리 3대 대상 (값·구조·프로세스)',
            badge: 'DQC 체계',
            badgeTone: 'blue',
            title: '데이터 값만 고치면 내일 또 오염됩니다: 값 · 구조(모델) · 관리 프로세스 3가지를 함께 관리합니다',
            body: '<p>한국데이터산업진흥원의 데이터 품질 인증(DQC) 및 가이드에서는 품질 관리 대상을 <b>① 데이터 값(Value) ② 데이터 구조(Structure) ③ 데이터 관리 프로세스(Process)</b>의 3단계로 확장해 관리합니다.</p><p><b>데이터 값</b>은 실제 테이블에 저장된 레코드의 오류율(정합률 %)을 뜻합니다. <b>데이터 구조</b>는 표준화 준수, 정규화 적정성, 논리-물리 모델 일치성, 참조무결성 같은 "그릇의 품질"입니다. 마지막으로 <b>관리 프로세스</b>는 품질 조직·표준 관리·변경 통제·예방 절차 같은 "운영 체계의 품질"입니다. 그릇(구조)과 수도관(프로세스)이 썩어 있으면 물(값)을 아무리 퍼내도 매일 다시 오염됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험 핵심: K-DATA 데이터 품질 관리 대상 3대 영역 = 값 · 구조 · 관리체계',
              text: '데이터 값 품질(DQC-V), 데이터 구조·표준·아키텍처 품질(DQC-S/A), 데이터 관리 성숙도(DQC-M)가 유기적으로 결합해야 지속 가능한 고품질 데이터를 유지할 수 있습니다.'
            },
            glossary: [
              {
                term: '데이터 구조 품질 (Structure Quality)',
                easy: '데이터가 담기는 그릇인 개념·논리·물리 데이터 모델과 표준화, 테이블 정의서·실제 DB 간 일치성이 얼마나 우수한지 평가하는 품질입니다.',
                analogy: '음식 맛(데이터 값) 이전에 주방 위생과 냉장고 설계(데이터 구조)가 제대로 되어 있는지 점검하는 것입니다.',
                examTip: '논리 모델과 물리 DB가 서로 다르게 변질된 상태(불일치)는 대표적인 구조 품질 결함입니다.'
              },
              {
                term: '데이터 관리 성숙도 (DQC-M)',
                easy: '조직이 데이터 품질을 일회성 정제가 아니라 체계적 조직·정책·표준·진단 프로세스로 지속 관리하는 수준(1~5레벨)입니다.',
                analogy: '한 번 대청소하는 것이 아니라 매일 자동으로 청소되고 오염을 예방하는 관리 매뉴얼과 담당 체계 수준입니다.',
                examTip: '단기 오류 정제(값) → 모델/표준 정비(구조) → 거버넌스 내재화(관리 프로세스) 순으로 성숙합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '3대 품질 대상: ① 데이터 값(정합률) ② 데이터 구조(모델·표준 일치) ③ 관리 프로세스(거버넌스)' },
              { type: 'add', text: '사후 오류 수정(값 청소)에서 구조·프로세스 기반 사전 예방 체계로 전환' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 데이터 품질 인증(DQC-V / DQC-M) 가이드라인 & DAP 6과목 1장',
            hud: [
              { label: '대상 1', value: '데이터 값 (오류율·정합률)', level: 'good' },
              { label: '대상 2', value: '데이터 구조 (모델·표준)', level: 'good' },
              { label: '대상 3', value: '관리 프로세스 (거버넌스)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'v', x: 24, y: 108, w: 230, h: 204, tone: 'blue', title: '1. 데이터 값 (Value)', sub: '실제 저장된 레코드 품질', badge: 'DATA', badgeTone: 'blue', lines: ['• 6대 기준(정확·완전·일관...)', '• 프로파일링 · BR 진단', '• 정합률(%) 정량 산출', '• 단발 정제만으론 재발!'] },
                { id: 's', x: 292, y: 108, w: 230, h: 204, tone: 'violet', pulse: true, title: '2. 데이터 구조 (Structure)', sub: '데이터를 담는 그릇의 품질', badge: 'MODEL', badgeTone: 'violet', lines: ['• 데이터 표준 준수율', '• 정규화 & 무결성 제약', '• 논리-물리-실DB 일치성', '• 오류 입력을 구조로 차단'] },
                { id: 'p', x: 560, y: 108, w: 230, h: 204, tone: 'green', pulse: true, title: '3. 관리 프로세스 (Process)', sub: '지속 가능 거버넌스 체계', badge: 'GOVERN', badgeTone: 'green', lines: ['• 품질 관리 조직 · 스튜어드', '• 변경 통제 · 모델 리뷰', '• 상시 모니터링 · 개선 환류', '• 근본적 재발 방지 완성!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 254 210 L 292 210', style: 'ok', label: '구조 보강', labelX: 273, labelY: 196 },
                { id: 'w2', d: 'M 522 210 L 560 210', style: 'ok', label: '체계 정착', labelX: 541, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-7-2-profiling-br',
        unit: '7-2',
        title: '데이터 프로파일링 · 업무규칙(BR) · 품질 진단 실무',
        subtitle: '수억 건의 운영 DB를 X-ray처럼 투시해 숨어 있는 쓰레기 값과 논리 모순을 자동 적발하는 2대 진단 기법',
        tags: [
          { text: '프로파일링', tone: 'mint' },
          { text: '업무규칙(BR)', tone: 'violet' }
        ],
        goals: [
          '데이터 프로파일링(컬럼 분석·구조/키 분석·관계 분석)의 작동 원리와 도출되는 통계 지표 이해',
          '프로파일링으로 잡지 못하는 복잡한 비즈니스 논리 오류를 검출하는 업무규칙(BR: Business Rule) SQL 작성 원리 파악',
          '품질 진단 수행 절차(대상 선정 → 프로파일링 & BR 정의 → 진단 SQL 실행 → 오류율·DQI 산출) 숙지'
        ],
        legend: [
          { kind: 'data', label: '컬럼·구조 프로파일링' },
          { kind: 'meta', label: '업무규칙(BR) 논리 진단' },
          { kind: 'bad', label: '오류 레코드 검출' }
        ],
        steps: [
          {
            short: '데이터 프로파일링 3대 분석',
            badge: '자동 X-ray',
            badgeTone: 'blue',
            title: '데이터 프로파일링은 DB 전체를 스캔해 NULL·패턴·최소/최대·유일성·참조 깨짐을 한 번에 밝혀냅니다',
            body: '<p><span class="term">데이터 프로파일링(Data Profiling)</span>은 품질 진단의 1단계로, 실제 운영 DB에 들어 있는 데이터를 통계적·구조적으로 자동 분석해 <b>실제 데이터의 민낯</b>을 파악하는 기법입니다. 문서에는 "NOT NULL, 8자리 숫자"라고 적혀 있어도 프로파일링을 돌려보면 공백, 음수, <code>99999999</code> 같은 숨은 쓰레기 값이 쏟아져 나옵니다.</p><p>프로파일링은 3단계로 수행됩니다. ① <b>컬럼 분석(Column Analysis)</b>: NULL 건수, 공백, 최소/최대값, 길이 분포, 패턴(<code>999-9999-9999</code>), 고유값 빈도 분석 ② <b>구조/키 분석(Dependency Analysis)</b>: PK 유일성 위반 여부, 함수적 종속성 위반 탐지 ③ <b>관계 분석(Referential Integrity Analysis)</b>: 자식 테이블의 FK 값이 부모 테이블 PK에 실제로 존재하는지(고아 레코드 여부) 검사합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '프로파일링의 강점과 한계: "형식·통계 오류"는 자동 검출, "업무 논리 오류"는 BR 필요!',
              text: '프로파일링은 별도 도메인 지식이 없어도 컬럼 패턴·NULL·PK/FK 깨짐을 자동으로 싹 훑어줍니다. 하지만 "미성년자에게 주류를 판매한 주문"이나 "할인금액이 상품가격보다 큰 오류" 같은 복잡한 업무 논리는 업무규칙(BR)으로 직접 진단해야 합니다.'
            },
            glossary: [
              {
                term: '데이터 프로파일링 (Data Profiling)',
                easy: '실제 DB의 컬럼 값 분포, NULL 비율, 문자열 패턴, 유일성, 테이블 간 참조 무결성을 통계적으로 자동 분석하는 품질 진단 기법입니다.',
                analogy: '건강검진에서 피 한 방울로 혈당·콜레스테롤·간수치 전체를 자동 분석해 이상 항목에 빨간불을 띄우는 혈액검사입니다.',
                examTip: '프로파일링은 품질 진단뿐 아니라 역공학(2과목)과 데이터 이행 사전 정제(5과목)에서도 필수 도구로 쓰입니다.'
              },
              {
                term: '고아 레코드 (Orphan Record)',
                easy: '자식 테이블에 부모 PK를 가리키는 FK 값이 들어 있지만, 정작 부모 테이블에는 해당 행이 삭제되거나 존재하지 않는 참조무결성 오류 데이터입니다.',
                analogy: '주문서에 고객번호 "C999"가 적혀 있는데 고객 명부에는 C999가 아예 없는 주인 잃은 주문서입니다.',
                examTip: '운영 DB에 물리 FK 제약을 걸지 않았을 때 가장 흔히 발생하며, 관계 프로파일링(LEFT JOIN IS NULL)으로 검출합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '컬럼 프로파일링: NULL·패턴·길이·최소/최대·코드 분포 자동 추출' },
              { type: 'add', text: '구조·관계 프로파일링: PK 중복, 함수종속 위반, 부모 없는 고아(Orphan) 레코드 검출' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 6과목 2장 데이터 품질 진단(프로파일링)',
            hud: [
              { label: '컬럼 분석', value: 'NULL · 패턴 · 범위 · 분포', level: 'good' },
              { label: '관계 분석', value: '고아 레코드 (FK 깨짐)', level: 'warn' },
              { label: '보완 수단', value: '복합 논리 → 업무규칙(BR)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'db', x: 24, y: 110, w: 170, h: 198, tone: 'sand', title: '운영 DB 원천', sub: '수천만 건 실데이터', badge: 'TARGET DB', badgeTone: 'amber', lines: ['• 고객 / 상품 / 주문', '• 결제 / 배송 / 이력', '• 문서와 다른 현실 값'] },
                { id: 'p1', x: 232, y: 34, w: 254, h: 108, tone: 'blue', title: '1. 컬럼 분석 (단일 컬럼)', sub: '도메인 · 패턴 · NULL 분포', badge: 'COLUMN', badgeTone: 'blue', lines: ['• 생년월일: 99999999 (이상치 412건)', '• 휴대폰: 패턴 불일치 1,204건'] },
                { id: 'p2', x: 232, y: 160, w: 254, h: 108, tone: 'violet', title: '2. 구조·키 분석 (테이블 내)', sub: '유일성 · 함수 종속 검증', badge: 'KEY / FD', badgeTone: 'violet', lines: ['• 사업자번호 중복 38건 적발', '• 우편번호→시도 불일치 탐지'] },
                { id: 'p3', x: 232, y: 286, w: 254, h: 108, tone: 'amber', title: '3. 관계 분석 (테이블 간)', sub: '참조 무결성(RI) 검사', badge: 'RELATION', badgeTone: 'amber', lines: ['• 부모 고객 없는 주문 95건', '  (고아 레코드 Orphan 검출!)'] },
                { id: 'rep', x: 526, y: 110, w: 262, h: 198, tone: 'green', pulse: true, title: '프로파일링 진단 리포트', sub: '정량 오류율 & BR 후보 도출', badge: 'REPORT', badgeTone: 'green', lines: ['• 항목별 오류 건수·비율(%)', '• 중점 정제 우선순위 선정', '• 추가 업무규칙(BR) 도출 입력'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 170 L 232 88', style: 'normal' },
                { id: 'w2', d: 'M 194 209 L 232 214', style: 'normal' },
                { id: 'w3', d: 'M 194 248 L 232 340', style: 'warn' },
                { id: 'w4', d: 'M 486 88 L 526 170', style: 'ok' },
                { id: 'w5', d: 'M 486 214 L 526 209', style: 'ok' },
                { id: 'w6', d: 'M 486 340 L 526 248', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 1, speed: 0.44 },
                { wire: 'w5', kind: 'ok', count: 1, speed: 0.44 },
                { wire: 'w6', kind: 'ok', count: 1, speed: 0.44 }
              ]
            }
          },
          {
            short: '업무규칙(BR) 진단과 DQI 산출',
            badge: '논리 정합성',
            badgeTone: 'green',
            title: '업무규칙(BR)은 현업 정책을 검증 SQL로 번역해 "퇴사일 < 입사일", "합계 불일치"를 1건도 놓치지 않습니다',
            body: '<p>프로파일링이 1차 건강검진이라면, <span class="term">업무규칙(BR, Business Rule) 진단</span>은 현업의 핵심 비즈니스 논리를 실행 가능한 <b>품질 검증 SQL</b>로 만들어 복합 오류를 잡아내는 정밀 검사입니다. 대표 유형으로는 <b>① 컬럼 간 논리/선후 관계</b>(<code>WHERE 배송일자 &lt; 주문일자</code>), <b>② 계산식 검증</b>(<code>WHERE 결제금액 ≠ 공급가액 + 부가세</code>), <b>③ 테이블 간 집계 일치</b>(<code>주문.총금액 ≠ SUM(주문상세.금액)</code>)가 있습니다.</p><p>프로파일링과 BR 진단이 끝나면 전체 대상 건수 대비 오류 건수 비율을 계산해 <b>정합률 = (1 - 오류건수/전체건수) × 100(%)</b>과 가중치를 반영한 종합 <b>데이터 품질 지수(DQI)</b>를 산출하고 경영진에게 보고합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 핵심: 모든 테이블을 다 진단하려 하지 말고 "CTQ(핵심 품질 지표)"에 집중하라!',
              text: '수천 개 테이블에 수만 개 BR을 만들면 관리 비용에 깔려 죽습니다. 매출·정산·고객·법적 규제에 직결되는 핵심 데이터(CDE: Critical Data Element)와 핵심 품질 특성(CTQ)을 우선 선정해 집중 진단·자동화하는 것이 성공 공식입니다.'
            },
            glossary: [
              {
                term: '업무규칙 (BR) 기반 품질 진단',
                easy: '현업의 업무 규정과 계산·선후 논리를 SQL 조건식으로 구현해 DB에서 위반 레코드를 자동 추출하는 정밀 품질 진단입니다.',
                analogy: '세무 감사에서 "총수입 - 경비 = 순이익"이 안 맞거나 "면허 취득 전 운전 기록"을 찾아내는 자동 감사 공식입니다.',
                examTip: '프로파일링이 단일 컬럼·형식·단순 FK 중심이라면, BR은 다중 컬럼·다중 테이블 간의 복잡한 비즈니스 논리를 검증합니다.'
              },
              {
                term: 'CDE (핵심 데이터 요소) & CTQ (핵심 품질 특성)',
                easy: 'CDE는 조직의 성과·규제에 가장 치명적인 핵심 데이터 항목이고, CTQ는 사용자가 가장 민감하게 요구하는 핵심 품질 요건입니다.',
                analogy: '병원에서 모든 검사를 매일 하지 않고 중환자의 혈압·산소포화도·심박수(CDE/CTQ)를 1순위로 집중 감시하는 것과 같습니다.',
                examTip: '품질 진단의 범위 선정 시 중요도(영향도)와 오류 발생 가능성을 기준으로 CDE/CTQ 우선순위를 매깁니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'BR 3대 유형: 선후관계(입사≤퇴사) · 계산식(공급가+세액=합계) · 테이블 간 집계 대사' },
              { type: 'add', text: '정량 지표화: 오류율(%) · 정합률(%) · DQI(종합 데이터 품질 지수) 산출 및 대시보드화' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 6과목 2장 업무규칙 정의 및 품질 평가',
            hud: [
              { label: 'BR 검증 대상', value: '선후 · 계산식 · 집계 대사', level: 'good' },
              { label: '우선순위', value: 'CDE · CTQ 집중 진단', level: 'good' },
              { label: '핵심 KPI', value: '정합률(%) & DQI 지수', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'br1', x: 24, y: 38, w: 360, h: 158, tone: 'blue', title: 'BR 유형 1: 선후·논리 규칙', sub: '컬럼 간 비즈니스 제약', badge: 'LOGIC BR', badgeTone: 'blue', lines: ['• SELECT * FROM 주문 WHERE 배송일 < 주문일', '• SELECT * FROM 계약 WHERE 해지일 < 가입일', '• SELECT * FROM 회원 WHERE 나이 < 19 AND 주류구매=\'Y\''] },
                { id: 'br2', x: 424, y: 38, w: 364, h: 158, tone: 'violet', title: 'BR 유형 2: 계산·집계 대사 규칙', sub: '수식 및 부모-자식 합계 검증', badge: 'MATH BR', badgeTone: 'violet', lines: ['• 주문.총액 ≠ SUM(주문상세.단가 × 수량)', '• 계좌.현재잔액 ≠ SUM(입금) - SUM(출금)', '• 정산.지급액 ≠ 매출액 - 수수료'] },
                { id: 'dqi', x: 24, y: 226, w: 764, h: 160, tone: 'green', pulse: true, title: '정량 품질 평가 & DQI (Data Quality Index) 산출', sub: '감(느낌)이 아닌 숫자로 품질 개선 추이를 경영진에 보고', badge: 'DQI SCORE', badgeTone: 'green', lines: ['• 항목별 오류율 = (BR/프로파일링 오류 건수 ÷ 전체 검사 건수) × 100%', '• 항목별 정합률 = 100% - 오류율   (예: K-DATA DQC-V 플래티넘 등급 99.97% 이상!)', '• 종합 DQI = Σ(품질 기준별 정합률 × 비즈니스 중요도 가중치) → 월별 추이 모니터링'] }
              ],
              wires: [
                { id: 'w1', d: 'M 204 196 L 204 226', style: 'ok' },
                { id: 'w2', d: 'M 606 196 L 606 226', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-7-3-dq-improvement',
        unit: '7-3',
        title: '데이터 오류 원인 분석(RCA) 및 지속적 품질 개선(PDCA)',
        subtitle: '단순 UPDATE 땜질을 끝내고 오류의 뿌리(입력화면·배치·모델·프로세스)를 뽑아내는 근본 개선 사이클',
        tags: [
          { text: '근본원인 RCA', tone: 'mint' },
          { text: 'PDCA 개선', tone: 'sand' }
        ],
        goals: [
          '데이터 오류 발생의 4대 근본 원인(입력 UI/애플리케이션 결함, 인터페이스/ETL 버그, 데이터 모델·제약 미흡, 업무 프로세스/인적 실수) 분류',
          '오류 데이터 일괄 정제(단기)와 시스템·모델·프로세스 개선(근본 재발 방지)을 결합한 PDCA 품질 개선 사이클 숙지',
          '품질 개선 전후 효과 측정과 지속적 모니터링(상시 DQ 알람) 체계 정착 방법 이해'
        ],
        legend: [
          { kind: 'bad', label: '오류 유입 근본 원인' },
          { kind: 'meta', label: 'RCA 분석 · 개선 설계' },
          { kind: 'ok', label: '재발 방지 · PDCA 순환' }
        ],
        steps: [
          {
            short: '오류 근본원인 분석(RCA)',
            badge: '원인 추적',
            badgeTone: 'amber',
            title: '잘못된 행 1,000건을 SQL로 고쳐도 입력 화면의 검증 로직이 비어 있으면 내일 1,000건이 또 쌓입니다',
            body: '<p>품질 진단에서 오류 데이터를 찾았다면 곧바로 <code>UPDATE</code>로 덮어쓰기 전에 반드시 <span class="term">근본원인 분석(RCA, Root Cause Analysis)</span>을 수행해야 합니다. 5-Why 기법이나 특성요인도(Fishbone)를 통해 "도대체 이 쓰레기 값이 어느 구멍으로 들어왔는가?"를 역추적합니다.</p><p>데이터 오류의 4대 근본 원인은 <b>① 입력 UI/애플리케이션 검증 누락</b>(필수값·형식 체크 없이 자유 텍스트 허용) <b>② 인터페이스·ETL 변환 오류</b>(코드 매핑 누락, 배치 중도 실패 미복구) <b>③ DB 구조·제약조건 미흡</b>(NOT NULL·CHECK·PK/FK 제약 미설정) <b>④ 업무 프로세스·교육 부재</b>(현업의 임의 편법 입력, 예: 전화번호 모르면 <code>000-0000-0000</code> 입력)입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 핵심: 일회성 데이터 정제(Cleansing)보다 "발생 원천 차단(Prevention)"이 10배 중요하다!',
              text: '오류를 사후에 청소하는 비용(보정 비용)보다 입력 화면·DB 제약조건·표준화 단계에서 미리 막는 비용(예방 비용)이 훨씬 저렴합니다. 따라서 품질 개선 계획서에는 반드시 "기존 오류 보정"과 "재발 방지 시스템 개선" 두 트랙이 함께 들어가야 합니다.'
            },
            glossary: [
              {
                term: '근본원인 분석 (RCA, Root Cause Analysis)',
                easy: '드러난 데이터 오류의 표면 증상만 고치지 않고, 오류가 유입·생성된 근본 지점(입력UI·ETL·모델·업무규정)을 찾아내는 분석입니다.',
                analogy: '천장에서 물이 샐 때 바닥 물걸레질(단순 정제)만 반복하지 않고 옥상 방수 균열(근본 원인)을 찾아 보수하는 것입니다.',
                examTip: '특성요인도(Fishbone Diagram), 파레토 차트(상위 20% 원인이 오류 80% 유발), 5-Why가 대표적인 RCA 도구입니다.'
              },
              {
                term: '예방 비용 vs 실패(보정) 비용',
                easy: '예방 비용은 설계·표준화·입력검증에 미리 쓰는 투자이고, 실패 비용은 오류 데이터가 운영에 퍼진 뒤 클레임·재작업·수습에 드는 막대한 손실입니다.',
                analogy: '자동차 정기 엔진오일 교체(예방 비용)를 아끼다가 고속도로에서 엔진이 고장 나 견인·교체(실패 비용)하는 것과 같습니다.',
                examTip: '데이터 품질 비용 곡선에서 예방·평가 투자를 늘릴수록 총 품질 비용(실패 비용 포함)은 급격히 감소합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '4대 근본 원인 분류: 입력 UI · ETL/연계 · DB 모델/제약 · 현업 프로세스' },
              { type: 'add', text: '투트랙 개선: 기존 오류 데이터 일괄 정제(단기) + 유입 원천 차단(근본 재발 방지)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 6과목 3장 데이터 품질 개선 프로세스',
            hud: [
              { label: '분석 도구', value: '5-Why · Fishbone · 파레토', level: 'good' },
              { label: '최우선 전략', value: '원천 유입 차단 (Prevention)', level: 'good' },
              { label: '4대 유입원', value: 'UI · ETL · DB제약 · 업무', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 34, w: 230, h: 108, tone: 'red', title: '원인 1: 입력 UI 결함', sub: '자유 텍스트 · 검증 누락', badge: 'UI BUG', badgeTone: 'red', lines: ['• 형식·필수·코드 콤보 미적용', '• 개선: 프론트/백엔드 검증 강제'] },
                { id: 'c2', x: 24, y: 160, w: 230, h: 108, tone: 'amber', title: '원인 2: ETL/연계 오류', sub: '매핑 누락 · 문자 깨짐', badge: 'ETL BUG', badgeTone: 'amber', lines: ['• 외부 코드 변환 오류·중복 적재', '• 개선: 스테이징 검증 & 재처리'] },
                { id: 'c3', x: 24, y: 286, w: 230, h: 108, tone: 'red', title: '원인 3·4: DB제약 & 편법', sub: '제약 미설정 · 0000 입력', badge: 'PROCESS', badgeTone: 'red', lines: ['• NOT NULL/CHECK/FK 누락', '• 개선: DB 제약 + 현업 규정 정비'] },
                { id: 'rca', x: 294, y: 108, w: 204, h: 204, tone: 'violet', pulse: true, title: '근본원인 분석 (RCA)', sub: '5-Why & 파레토 우선순위', badge: 'RCA', badgeTone: 'violet', lines: ['• 상위 20% 원인이', '  전체 오류의 80% 유발!', '• 단기 보정 + 근본 수정', '  개선 과제 확정'] },
                { id: 'fix', x: 538, y: 108, w: 250, h: 204, tone: 'green', pulse: true, title: '이중 트랙 품질 개선', sub: '정제 + 원천 차단 동시 실행', badge: 'SOLVE', badgeTone: 'green', lines: ['• Track 1: 기발생 오류 정제', '  (현업 확인 후 일괄 보정)', '• Track 2: 재발 방지 적용', '  (UI·ETL·DB제약 영구 수정)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 254 88 L 294 166', style: 'bad' },
                { id: 'w2', d: 'M 254 214 L 294 210', style: 'warn' },
                { id: 'w3', d: 'M 254 340 L 294 254', style: 'bad' },
                { id: 'w4', d: 'M 498 210 L 538 210', style: 'ok', label: '개선 실행', labelX: 518, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'bad', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: 'PDCA 지속적 품질 개선 사이클',
            badge: '상시 운영',
            badgeTone: 'green',
            title: '데이터 품질은 일회성 프로젝트가 아닙니다: 계획(P) → 실행(D) → 진단(C) → 조치(A) 무한 루프로 굴립니다',
            body: '<p>품질 개선을 한 번 끝내고 손을 놓으면 신규 서비스가 출시될 때마다 오류율이 다시 치솟습니다. 따라서 데밍(Deming)의 <span class="term">PDCA(Plan-Do-Check-Act)</span> 사이클을 데이터 품질 관리에 적용해 <b>지속적 품질 개선 체계</b>를 내재화해야 합니다.</p><p>① <b>Plan(계획)</b>: 품질 목표 정합률(예: 99.9%) 설정, 핵심 대상(CDE) 선정 및 진단 기준 수립 ② <b>Do(실행)</b>: 데이터 표준화·모델 검수·입력 검증 구현 및 오류 보정 실행 ③ <b>Check(점검/진단)</b>: 프로파일링·BR 자동 배치 실행 및 DQI 지표 모니터링 ④ <b>Act(조치/환류)</b>: 목표 미달 항목의 근본원인 제거, 프로세스·표준 개정 후 차기 Plan에 반영합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '성공의 열쇠: 품질 지표(DQI)를 현업 부서와 IT 팀의 성과 지표(KPI)와 연결하라!',
              text: '품질 관리를 DA 혼자 외치면 현업은 "내 일도 바쁜데"라며 협조하지 않습니다. 데이터 소유자(Data Owner)와 스튜어드를 공식 지정하고, 월별 DQI 대시보드와 자동 경보(Alert)를 조직 성과 체계에 연동해야 품질이 문화로 자리 잡습니다.'
            },
            glossary: [
              {
                term: 'PDCA 품질 개선 사이클 (Plan-Do-Check-Act)',
                easy: '품질 목표 수립(Plan) → 표준·보정 실행(Do) → 자동 진단·측정(Check) → 근본 개선·환류(Act)를 끊임없이 반복하는 지속 개선 프레임워크입니다.',
                analogy: '건강 관리를 위해 식단 계획(P) → 실천(D) → 월별 인바디 측정(C) → 부족한 운동 보완(A)을 평생 반복하는 루틴입니다.',
                examTip: '6시그마의 DMAIC(정의-측정-분석-개선-통제) 역시 데이터 품질 관리 프로세스 방법론으로 함께 출제됩니다.'
              },
              {
                term: '상시 품질 모니터링 (Continuous DQ Monitoring)',
                easy: '매일/매주 배치로 BR 검증 SQL을 자동 실행해 오류율이 임계치를 넘으면 담당자에게 즉시 경보를 보내는 자동 감시 체계입니다.',
                analogy: '서버 CPU가 90% 넘으면 알람이 울리듯, 고객 데이터 오류 건수가 급증하는 순간 슬랙·메일로 즉각 경고를 띄우는 시스템입니다.',
                examTip: '문제가 수개월 누적된 뒤 연말 감사에서 터지는 참사를 막아 주는 가장 비용 효율적인 운영 방식입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'PDCA 상시 순환: 목표 수립(P) → 보정·구축(D) → 자동 진단(C) → 표준·프로세스 환류(A)' },
              { type: 'add', text: '데이터 소유자(Owner)·스튜어드 KPI 연동 및 자동 DQ 경보 체계 정착' }
            ],
            paper: '<b>핵심 참고:</b> DAMA International (2017), DAMA-DMBOK 2nd Ed. — Ch. 13 Data Quality Management Lifecycle',
            hud: [
              { label: '개선 프레임', value: 'PDCA / DMAIC 순환', level: 'good' },
              { label: '자동 감시', value: '상시 BR 배치 & 임계치 경보', level: 'good' },
              { label: '조직 정착', value: 'Owner/Steward KPI 연계', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'p', x: 28, y: 38, w: 356, h: 160, tone: 'blue', title: '1. Plan (품질 목표 · 계획)', sub: 'CDE 선정 & 목표 정합률 수립', badge: 'PLAN', badgeTone: 'blue', lines: ['• 핵심 데이터(CDE)·품질 지표(CTQ) 선정', '• 목표 DQI(예: 99.95%) 및 진단 주기 확정', '• 데이터 소유자·스튜어드 R&R 지정'] },
                { id: 'd', x: 428, y: 38, w: 356, h: 160, tone: 'violet', title: '2. Do (표준·정제·통제 실행)', sub: '예방 체계 구축 및 오류 보정', badge: 'DO', badgeTone: 'violet', lines: ['• 모델 리뷰·표준 준수·DB 제약 적용', '• UI/ETL 입력 검증 로직 반영', '• 기발생 오류 데이터 정제 실행'] },
                { id: 'c', x: 428, y: 226, w: 356, h: 160, tone: 'amber', pulse: true, title: '3. Check (상시 진단 · 측정)', sub: '자동 프로파일링 · BR 실행', badge: 'CHECK', badgeTone: 'amber', lines: ['• 일/주간 자동 BR 배치 실행', '• 정합률(%)·DQI 대시보드 집계', '• 임계치 초과 시 담당자 즉시 경보'] },
                { id: 'a', x: 28, y: 226, w: 356, h: 160, tone: 'green', pulse: true, title: '4. Act (근본 조치 · 표준 환류)', sub: 'RCA 수행 및 프로세스 개정', badge: 'ACT', badgeTone: 'green', lines: ['• 목표 미달 항목 근본원인(RCA) 제거', '• 표준사전·업무규정·개발가이드 개정', '• 차기 Plan에 고도화 목표 반영!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 118 L 428 118', style: 'normal', label: '실행', labelX: 406, labelY: 105 },
                { id: 'w2', d: 'M 606 198 L 606 226', style: 'warn', label: '진단', labelX: 632, labelY: 215 },
                { id: 'w3', d: 'M 428 306 L 384 306', style: 'ok', label: 'RCA 조치', labelX: 406, labelY: 292 },
                { id: 'w4', d: 'M 206 226 L 206 198', style: 'ok', label: '환류', labelX: 232, labelY: 215 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'meta', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-7-4-lineage-mdm',
        unit: '7-4',
        title: '메타데이터 · 데이터 리니지(Lineage) · 마스터 데이터 관리(MDM)',
        subtitle: '데이터의 출처와 이동 경로를 끝까지 추적하는 리니지와, 전사 핵심 기준정보를 하나로 통합하는 MDM 4대 아키텍처',
        tags: [
          { text: '데이터 리니지', tone: 'blue' },
          { text: 'MDM 아키텍처', tone: 'violet' }
        ],
        goals: [
          '데이터 리니지(Data Lineage: 계보/흐름 추적)의 개념과 장애 원인 역추적(Upstream)·변경 영향도 분석(Downstream) 활용법 이해',
          '마스터 데이터(고객·상품·거래처·조직)의 특징과 참조 데이터(Reference Data: 국가·통화 코드)와의 차이 구분',
          'MDM(마스터 데이터 관리) 4대 구현 아키텍처(레지스트리·통합형·공존형·중앙집중형)의 구조와 골든 레코드(Golden Record) 원리 암기'
        ],
        legend: [
          { kind: 'data', label: '데이터 리니지 계보 흐름' },
          { kind: 'meta', label: 'MDM 골든 레코드 통합' },
          { kind: 'ok', label: '전사 단일 진실(SSOT) 배포' }
        ],
        steps: [
          {
            short: '데이터 리니지(Lineage) & 영향도 분석',
            badge: '현대 거버넌스',
            badgeTone: 'blue',
            title: '데이터 리니지는 "이 대시보드 숫자가 어디서 태어나 어떤 ETL을 거쳐 왔는가"를 보여 주는 데이터 족보입니다',
            body: '<p><span class="term">데이터 리니지(Data Lineage)</span>는 데이터가 원천 OLTP 시스템에서 생성되어 ETL/ELT 변환, 데이터 웨어하우스(DW), 데이터 마트를 거쳐 최종 BI 대시보드·AI 모델에 도달하기까지의 <b>전체 이동·변환 경로를 시각화한 메타데이터 계보</b>입니다.</p><p>리니지는 두 방향에서 폭발적인 위력을 발휘합니다. ① <b>역방향 추적(Upstream / Root Cause)</b>: 경영진 대시보드 매출이 갑자기 틀렸을 때, 거슬러 올라가 어느 ETL 잡이나 원천 컬럼이 깨졌는지 5분 만에 찾아냅니다. ② <b>순방향 영향도 분석(Downstream / Impact Analysis)</b>: 원천 DB의 <code>CUST_GRD_CD</code> 길이를 변경할 때, 하위의 어떤 배치·마트·보고서 47개가 깨질지 수정 전에 미리 파악합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 식품 이력 추적제(농장 → 가공공장 → 물류 → 마트)',
              text: '마트에서 상한 우유가 발견되면 바코드 계보(리니지)를 역추적해 어느 목장·어느 가공라인 문제인지 즉시 찾아내고(Upstream), 특정 공장에 문제가 생기면 출고된 어느 마트들을 회수해야 할지(Downstream) 1초 만에 파악하는 원리입니다.'
            },
            glossary: [
              {
                term: '데이터 리니지 (Data Lineage, 데이터 계보)',
                easy: '데이터의 원천 출처부터 중간 가공(ETL)·저장·최종 소비(리포트/AI)까지의 전체 흐름과 변환 이력을 추적·시각화한 지도입니다.',
                analogy: '강의 발원지부터 지류 합류, 정수장 가공을 거쳐 우리 집 수도꼭지까지 이어지는 상수도 배관 지도입니다.',
                examTip: '금융권 규제(BCBS 239 등)와 현대 데이터 카탈로그(DataHub, OpenMetadata 등)의 핵심 기능으로 최근 출제 비중이 높습니다.'
              },
              {
                term: '영향도 분석 (Impact Analysis)',
                easy: '특정 테이블·컬럼·코드의 구조를 변경했을 때 그 데이터를 참조하는 하위 프로그램·ETL·보고서가 어떤 영향을 받는지 사전 분석하는 활동입니다.',
                analogy: '특정 변전소를 수리할 때 어느 아파트 단지의 전기가 끊길지 미리 시뮬레이션하는 사전 점검입니다.',
                examTip: '순방향 리니지(Downstream)가 바로 변경 영향도 분석의 핵심 엔진입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Upstream(역추적): 리포트 수치 오류 시 문제 ETL·원천 컬럼 5분 내 진단' },
              { type: 'add', text: 'Downstream(영향도 분석): 스키마·코드 변경 전 하위 파급 대상 전수 식별' }
            ],
            paper: '<b>핵심 참고:</b> DAMA International (2017), DAMA-DMBOK 2nd Ed. — Ch. 12 Metadata & Data Lineage',
            hud: [
              { label: '역방향 (Upstream)', value: '오류 근본 원인 추적', level: 'good' },
              { label: '순방향 (Downstream)', value: '변경 파급 영향도 분석', level: 'good' },
              { label: '기반 자산', value: '기술/운영 메타데이터 연동', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 24, y: 110, w: 168, h: 198, tone: 'blue', title: '원천 OLTP DB', sub: '주문 · 결제 · 고객', badge: 'SOURCE', badgeTone: 'blue', lines: ['• TB_ORD_M.ORD_AMT', '• TB_CUST_M.GRD_CD', '• 스키마 변경 출발점'] },
                { id: 'etl', x: 222, y: 110, w: 170, h: 198, tone: 'violet', pulse: true, title: 'ETL / dbt 변환', sub: '정제 · 조인 · 집계', badge: 'TRANSFORM', badgeTone: 'violet', lines: ['• JOB_DAILY_SALES', '• 취소건 제외 필터링', '• 컬럼 단위 변환 식 기록'] },
                { id: 'dw', x: 422, y: 110, w: 170, h: 198, tone: 'amber', title: 'DW / 데이터 마트', sub: 'DM_SALES_SUM', badge: 'WAREHOUSE', badgeTone: 'amber', lines: ['• 일별·등급별 매출 마트', '• 팩트/디멘전 적재', '• 품질 검증(DQ) 통과'] },
                { id: 'bi', x: 622, y: 110, w: 168, h: 198, tone: 'green', pulse: true, title: 'BI 대시보드 · AI', sub: '경영진 보고 · 예측', badge: 'CONSUME', badgeTone: 'green', lines: ['• CEO 매출 대시보드', '• 이탈 예측 ML 피처', '• 이상 시 역추적 출발!'] }
              ],
              wires: [
                { id: 'f1', d: 'M 192 182 L 222 182', style: 'ok', label: '영향도', labelX: 207, labelY: 168 },
                { id: 'f2', d: 'M 392 182 L 422 182', style: 'ok' },
                { id: 'f3', d: 'M 592 182 L 622 182', style: 'ok' },
                { id: 'b1', d: 'M 622 238 L 592 238', style: 'warn', label: '원인역추적', labelX: 607, labelY: 256 },
                { id: 'b2', d: 'M 422 238 L 392 238', style: 'warn' },
                { id: 'b3', d: 'M 222 238 L 192 238', style: 'warn' }
              ],
              packets: [
                { wire: 'f1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'f2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'f3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'b1', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'b2', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'b3', kind: 'warn', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: 'MDM(마스터 데이터 관리) 4대 아키텍처',
            badge: '거버넌스 완결',
            badgeTone: 'violet',
            title: 'MDM은 흩어진 고객·상품 기준정보를 "단 하나의 골든 레코드(Golden Record)"로 통합합니다',
            body: '<p>기업에서 주문·결제 같은 트랜잭션(거래) 데이터는 매일 쌓이지만, 그 거래의 주인공인 <b>고객, 상품, 거래처, 임직원, 조직</b> 같은 핵심 기준정보를 <span class="term">마스터 데이터(Master Data)</span>라고 합니다. 여러 시스템에 중복된 홍길동 정보를 매칭·병합(Match &amp; Merge)해 단 하나의 진실인 <b>골든 레코드(Golden Record)</b>로 통합 관리하는 체계가 <span class="term">MDM(Master Data Management)</span>입니다.</p><p>MDM 구현 아키텍처 4단계(통합 강도 순)는 시험 단골입니다: ① <b>레지스트리형(Registry)</b>: 데이터는 각 시스템에 두고 중앙엔 식별키 매핑(색인)만 보관(구축 최속·읽기 위주) ② <b>통합형(Consolidation)</b>: 각 시스템에서 모아 중앙 골든 레코드를 만들되 <b>분석/DW용으로만 활용</b>(원천 역반영 없음) ③ <b>공존형(Coexistence)</b>: 중앙 골든 레코드를 만들어 원천 시스템에도 <b>양방향 동기화</b> ④ <b>중앙집중형(Centralized / Transactional Hub)</b>: 모든 생성·수정이 오직 중앙 MDM 허브에서만 일어나고 하위 시스템은 구독(최고 정합성, 구축 난이도 최대).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'MDM 4대 아키텍처 1줄 구분 공식 (약한 통합 → 강한 통합)',
              text: '레지스트리(색인만 중앙) → 통합형(중앙 수집·DW 분석용, 원천 미반영) → 공존형(중앙+원천 양방향 동기화) → 중앙집중형(오직 중앙 허브에서만 C/U/D, 최고 일관성)!'
            },
            glossary: [
              {
                term: 'MDM (Master Data Management) & 골든 레코드',
                easy: '전사에 흩어진 고객·상품·거래처 등 핵심 마스터 데이터의 중복을 해소해 단일 진실 버전(골든 레코드)을 생성·배포하는 거버넌스 체계입니다.',
                analogy: '영업·물류·CS팀에 제각각 흩어진 김철수 고객 정보를 대조해 가장 최신·정확한 "공식 마스터 프로필 1장"으로 합쳐 전사에 배포하는 것입니다.',
                examTip: '마스터 데이터(고객·상품·조직)와 참조 데이터(국가코드·통화코드·우편번호 같은 정적 분류표)의 차이를 구분하세요.'
              },
              {
                term: 'MDM 4대 아키텍처 (레·통·공·중)',
                easy: '레지스트리(키 매핑만), 통합형(분석용 수집), 공존형(양방향 동기화), 중앙집중형(단일 허브 직접 관리)의 4가지 구현 스타일입니다.',
                analogy: '각자 명단을 두되 연결표만 두기(레지스트리) → 본사로 취합만 하기(통합) → 서로 동기화(공존) → 본사 단일 장부만 쓰기(중앙집중)입니다.',
                examTip: '초기 리스크를 줄이기 위해 "레지스트리/통합형으로 시작해 공존형·중앙집중형으로 점진 고도화"하는 전략이 일반적입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '마스터 데이터(고객·상품·거래처) 매칭·병합 → 골든 레코드(Golden Record) 생성' },
              { type: 'add', text: '4대 아키텍처 성숙도: 레지스트리 → 통합형(분석) → 공존형(양방향) → 중앙집중형(단일 허브)' }
            ],
            paper: '<b>핵심 참고:</b> DAMA International (2017), DAMA-DMBOK 2nd Ed. — Ch. 10 Reference and Master Data Management',
            hud: [
              { label: '핵심 결과물', value: '골든 레코드 (SSOT)', level: 'good' },
              { label: '분석용 통합', value: '통합형 (Consolidation)', level: 'neutral' },
              { label: '최고 일관성', value: '중앙집중형 (Centralized)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'a1', x: 24, y: 38, w: 174, h: 348, tone: 'sand', title: '1. 레지스트리형', sub: 'Registry (색인만)', badge: 'STYLE 1', badgeTone: 'amber', lines: ['• 데이터: 원천에 유지', '• 중앙: ID 매핑 색인만', '• 장점: 침습 최소·빠름', '• 단점: 원천 수정 불가', '• 강도: 1단계 (최약)'] },
                { id: 'a2', x: 222, y: 38, w: 174, h: 348, tone: 'blue', title: '2. 통합형', sub: 'Consolidation', badge: 'STYLE 2', badgeTone: 'blue', lines: ['• 중앙에 골든레코드 구축', '• 용도: DW·BI 분석 전용', '• 원천으로 역반영 안함', '• 장점: 분석 수치 통일', '• 강도: 2단계 (분석 중심)'] },
                { id: 'a3', x: 420, y: 38, w: 174, h: 348, tone: 'violet', pulse: true, title: '3. 공존형', sub: 'Coexistence', badge: 'STYLE 3', badgeTone: 'violet', lines: ['• 중앙 골든레코드 생성', '• 원천 시스템과 양방향', '  지속 동기화(Sync)', '• 장점: 운영·분석 동시', '• 강도: 3단계 (현실 대안)'] },
                { id: 'a4', x: 618, y: 38, w: 170, h: 348, tone: 'green', pulse: true, title: '4. 중앙집중형', sub: 'Centralized Hub', badge: 'STYLE 4', badgeTone: 'green', lines: ['• 오직 중앙 허브에서만', '  마스터 C/U/D 수행!', '• 하위 시스템은 구독만', '• 장점: 일관성 100%', '• 단점: 구축 비용 최대'] }
              ],
              wires: [
                { id: 'w1', d: 'M 198 212 L 222 212', style: 'normal' },
                { id: 'w2', d: 'M 396 212 L 420 212', style: 'ok' },
                { id: 'w3', d: 'M 594 212 L 618 212', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  }
];
