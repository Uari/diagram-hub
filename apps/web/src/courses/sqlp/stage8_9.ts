import type { CourseModule } from '@diagram-hub/shared';

export const sqlpStage8_9: CourseModule[] = [
  {
    id: 'sqlp-m8',
    code: 'Stage 8',
    title: '[심화] 동시성 제어 · Lock · MVCC · 격리수준',
    color: '#dc2626',
    lessons: [
      {
        id: 'sqlp-8-1-lock-deadlock',
        unit: '8-1',
        title: 'Lock(Row Lock · Table Lock · TX/TM 락)과 데드락(Deadlock) 메커니즘',
        subtitle: '동시 접속 수천 명이 같은 테이블을 고칠 때 정합성을 지키는 TX/TM 락 구조와 FK 인덱스 누락·데드락 장애',
        tags: [
          { text: 'Lock 메커니즘', tone: 'sand' },
          { text: '동시성 심화', tone: 'violet' }
        ],
        goals: [
          'DML 실행 시 동시에 걸리는 TX Lock(트랜잭션/행 단위 Exclusive)과 TM Lock(테이블 단위 DML 락)의 역할 구분',
          '자식 테이블의 외래키(FK) 컬럼에 인덱스가 없을 때 부모 UPDATE/DELETE가 자식 테이블 전체에 Table Lock을 거는 장애 원리 파악',
          '데드락(Deadlock · ORA-00060)의 교차 잠금 발생 구조와 "모든 트랜잭션의 접근 순서 통일" 예방 공식 습득'
        ],
        legend: [
          { kind: 'ok', label: '정상 행(Row) 단위 동시성' },
          { kind: 'bad', label: 'TM 테이블 락 / 데드락 충돌' },
          { kind: 'meta', label: 'TX 트랜잭션 락 획득' }
        ],
        steps: [
          {
            short: 'TX Lock · TM Lock · FK 인덱스 장애',
            badge: '3과목·실무 필수',
            badgeTone: 'red',
            title: 'DML을 실행하면 행(TX)과 테이블(TM)에 동시에 락이 걸립니다 — FK 인덱스가 없으면 테이블 전체가 얼어붙습니다!',
            body: '<p>Oracle에서 <code>UPDATE</code>나 <code>DELETE</code>를 실행하면 두 가지 DML Lock이 동시에 잡힙니다. ① <span class="term">TX Lock(Transaction Lock · Row Lock)</span>: 수정 중인 <b>특정 행(Row)</b>에 걸려 다른 세션이 같은 행을 동시에 덮어쓰지 못하게 막습니다(서로 다른 행 수정은 얼마든지 동시 가능!). ② <span class="term">TM Lock(Table Lock)</span>: 내가 행을 고치는 동안 누군가 <code>ALTER TABLE / DROP TABLE</code> 같은 DDL로 테이블 구조를 바꾸지 못하게 테이블에 <b>Row Exclusive(RX)</b> 락을 겁니다.</p><p>여기서 실무·시험 최빈출 장애가 터집니다! <b>자식 테이블의 외래키(FK) 컬럼에 인덱스가 없는 상태</b>에서 부모 테이블의 PK를 <code>UPDATE</code>하거나 <code>DELETE</code>하면, DBMS가 참조 무결성을 확인하려고 <b>자식 테이블 전체를 Full Scan하면서 자식 테이블에 강한 TM Lock(Share/Sub-Share)을 걸어 다른 모든 DML을 마비</b>시킵니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'DB 설계 철칙: "FK 컬럼에는 가급적 인덱스를 생성하라!"',
              text: '자식 테이블의 FK 컬럼에 인덱스를 만들어 두면 부모 행 삭제/수정 시 해당 FK 인덱스만 찔러 확인하고 **자식 테이블 전체 TM Lock이 걸리지 않습니다!** (SQLP 3과목 단골 출제 포인트)'
            },
            glossary: [
              {
                term: 'TX Lock (Transaction / Row Lock)',
                easy: '트랜잭션이 특정 행(Row)을 INSERT/UPDATE/DELETE할 때 해당 행에 배타적(Exclusive)으로 거는 잠금으로, COMMIT/ROLLBACK 시 해제됩니다.',
                analogy: '도서관에서 내가 빌려 간 책 1권(행)에만 "대출 중" 딱지를 붙여 다른 사람이 같은 책을 못 고치게 막는 잠금입니다.',
                examTip: 'Oracle은 Row Lock을 메모리에 따로 목록으로 두지 않고 **데이터 블록 헤더(ITL)와 각 행 헤더의 Lock Byte**에 직접 기록해, 100만 행을 잠가도 Lock Escalation(테이블 락 승격)이 절대 발생하지 않습니다!'
              },
              {
                term: 'TM Lock (Table / DML Lock)',
                easy: 'DML 수행 중인 테이블에 다른 세션이 함부로 DDL(컬럼 삭제·테이블 DROP 등)을 못 치도록 테이블 레벨에 거는 보호 잠금입니다.',
                analogy: '방 하나(행)를 수리하는 동안 건물 전체 철거(DDL)가 들어오지 못하게 건물 입구에 "내부 작업 중" 팻말을 걸어두는 것입니다.',
                examTip: '일반 DML끼리는 서로 호환되는 `Row Exclusive(RX)` TM Lock을 잡지만, `LOCK TABLE` · `APPEND` · `FK 인덱스 미생성` 시 호환 불가 TM Lock이 걸려 서비스가 멈춥니다.'
              }
            ],
            changes: [
              { type: 'add', text: '일반 DML = 행 단위 TX Lock(배타적) + 테이블 단위 TM Lock(RX, 타 DML과 공존 OK)' },
              { type: 'del', text: '자식 FK 인덱스 누락 + 부모 PK 삭제/수정 → 자식 테이블 전체 TM Lock 장애 유발!' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.4 Lock과 트랜잭션 동시성 제어 / Oracle Database Concepts',
            hud: [
              { label: 'TX Lock', value: '행(Row) 단위 배타적 잠금', level: 'good' },
              { label: 'Oracle Lock 승격', value: 'Lock Escalation 없음!', level: 'good' },
              { label: 'FK 인덱스 누락 시', value: '자식 테이블 전체 TM Lock!', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'tx1', x: 24, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: '정상 동시성 (행 단위 TX + RX TM)', sub: '세션 A(행 #1 수정) ↔ 세션 B(행 #2 수정)', badge: '동시 수행 OK', badgeTone: 'green', lines: ['• 테이블 TM Lock: 둘 다 RX (서로 호환 O)', '• 행 #1: 세션 A가 TX Lock 보유', '• 행 #2: 세션 B가 TX Lock 보유', '• 서로 다른 행이므로 대기 시간 = 0!', '• DDL(DROP/ALTER)만 TM Lock으로 차단'] },
                { id: 'fk', x: 430, y: 45, w: 360, h: 195, tone: 'red', pulse: 'bad', title: '장애 패턴: 자식 FK 인덱스 누락!', sub: '부모(부서) DELETE → 자식(사원) 전체 TM Lock!', badge: 'enq: TM - contention', badgeTone: 'red', lines: ['• 사원.dept_id (FK)에 인덱스가 없음!', '• 부서 1건 삭제 시 사원 테이블 Full Scan 확인', '• 사원 테이블 전체에 강한 TM Lock 획득!', '• 동시 진행 중인 모든 사원 INSERT/UPDATE 정지!'] },
                { id: 'mode', x: 24, y: 272, w: 766, h: 118, tone: 'blue', title: 'Lock Escalation(락 승격) 비교 — Oracle vs SQL Server (시험 단골)', sub: '동일 테이블에 대량 행을 수정할 때 DBMS별 동작 차이', badge: 'DBMS DIFF', badgeTone: 'blue', lines: ['• **Oracle**: 행 헤더 자체에 Lock Byte 기록 → 1,000만 행 수정해도 메모리 부족 없으며 **Lock Escalation이 절대 없음!**', '• **SQL Server**: 별도 Lock 메모리 구조체 사용 → 일정 임계치 초과 시 메모리 보호를 위해 Row Lock을 **Table Lock으로 승격(Escalation)** 가능!'] }
              ],
              wires: [
                { id: 'lk1', d: 'M 384 142 L 430 142', style: 'bad', label: 'FK 누락 시', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'lk1', kind: 'bad', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '데드락(Deadlock) 메커니즘과 예방',
            badge: '교착 상태 해부',
            badgeTone: 'amber',
            title: '세션 A는 1→2번 순으로, 세션 B는 2→1번 순으로 잠그면 영원히 서로 기다리는 데드락이 터집니다!',
            body: '<p><span class="term">데드락(Deadlock · 교착 상태)</span>은 두 트랜잭션이 각자 자원을 하나씩 잠근 상태에서 <b>상대방이 쥐고 있는 자원을 서로 요구하며 무한 대기에 빠지는 현상</b>입니다. 예를 들어 세션 A가 계좌 #1을 잠그고 #2를 요구하고, 동시에 세션 B가 계좌 #2를 잠그고 #1을 요구하면 교차 잠금이 발생합니다.</p><p>DBMS(Oracle)는 데드락을 몇 초 안에 자동 감지하여, <b>교착을 유발한 한쪽의 "해당 문장(Statement)"만 강제 롤백(<code>ORA-00060</code>)</b>시켜 교착을 풀어줍니다(주의: 전체 트랜잭션이 아니라 마지막 문장만 취소되므로 앱에서 반드시 명시적 `ROLLBACK` 처리 필수!). 가장 완벽한 예방책은 <b>모든 프로그램에서 테이블과 행(PK 순)에 접근하는 잠금 순서를 오름차순으로 통일</b>하는 것입니다!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '시험 단골: ORA-00060 데드락 발생 시 Oracle의 처리 범위',
              text: 'Oracle이 데드락을 감지해 `ORA-00060: deadlock detected` 에러를 던지면, 해당 세션의 **트랜잭션 전체가 롤백되는 것이 아니라 마지막으로 충돌한 SQL 문장 1개만 롤백(Statement-level Rollback)**됩니다! 따라서 개발자는 예외 처리 블록에서 전체 트랜잭션을 `ROLLBACK`할지 재시도할지 반드시 결정해야 합니다.'
            },
            glossary: [
              {
                term: '데드락 (Deadlock · ORA-00060)',
                easy: '둘 이상의 트랜잭션이 서로 상대방이 잠근 자원의 해제를 원형(순환)으로 기다리며 영원히 진행하지 못하는 교착 상태입니다.',
                analogy: '좁은 외나무다리 양쪽 끝에서 두 사람이 동시에 건너와 한가운데서 마주 보고 서로 비키라며 못 움직이는 상황입니다.',
                examTip: '예방 공식 1순위: **다중 행/테이블 수정 시 항상 동일한 순서(예: PK 오름차순)로 접근**, 트랜잭션 길이 최소화, FK 인덱스 생성!'
              },
              {
                term: '블로킹 (Blocking) vs 데드락 (Deadlock)',
                easy: '블로킹은 앞선 트랜잭션이 COMMIT/ROLLBACK할 때까지 뒤 세션이 단순 대기하는 일방적 대기이고, 데드락은 서로가 서로를 막아 영원히 못 풀리는 양방향 교착입니다.',
                analogy: '블로킹은 화장실 1칸 앞에서 줄 서서 기다리는 것(앞사람 나오면 해결), 데드락은 두 사람이 서로 상대방 열쇠를 쥐고 문을 못 여는 것입니다.',
                examTip: '블로킹은 트랜잭션을 짧게 유지(커밋 주기 단축)해 해결하고, 데드락은 접근 순서 통일로 원천 차단합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '교차 접근(A: #1→#2 vs B: #2→#1) → 순환 대기(Deadlock) → ORA-00060 에러 발생' },
              { type: 'add', text: '모든 트랜잭션이 동일 순서(PK 오름차순: #1 → #2)로 잠금 획득 → 순환 대기 원천 봉쇄!' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 4장 — Lock과 데드락(Deadlock)',
            hud: [
              { label: 'Oracle 에러코드', value: 'ORA-00060 (자동 감지)', level: 'bad' },
              { label: '감지 시 취소범위', value: '충돌한 1개 문장만 취소', level: 'warn' },
              { label: '최강 예방법', value: '접근 순서 통일 (PK순)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'sa', x: 24, y: 50, w: 235, h: 155, tone: 'red', pulse: 'bad', title: '세션 A (이체 1→2)', sub: '1) 계좌 #1 TX Lock 획득', badge: 'WAIT #2', badgeTone: 'red', lines: ['• UPDATE acc SET ... ID=1 (성공)', '• UPDATE acc SET ... ID=2 (대기!)', '• 세션 B가 #2 놓기를 무한 대기'] },
                { id: 'sb', x: 24, y: 235, w: 235, h: 155, tone: 'red', pulse: 'bad', title: '세션 B (이체 2→1)', sub: '1) 계좌 #2 TX Lock 획득', badge: 'WAIT #1', badgeTone: 'red', lines: ['• UPDATE acc SET ... ID=2 (성공)', '• UPDATE acc SET ... ID=1 (대기!)', '• 세션 A가 #1 놓기를 무한 대기'] },
                { id: 'dl', x: 315, y: 120, w: 185, h: 185, tone: 'amber', pulse: true, title: '교착 감지 (Deadlock)', sub: '순환 대기 그래프 감지', badge: 'ORA-00060', badgeTone: 'red', lines: ['• A → #2 → B → #1 → A', '• Oracle이 몇 초 내 감지', '• 한쪽 마지막 문장만 취소', '• 앱에서 ROLLBACK 처리!'] },
                { id: 'fix', x: 555, y: 50, w: 237, h: 340, tone: 'green', pulse: true, title: '데드락 원천 예방 3대 공식', sub: '순환 대기의 고리를 끊어라', badge: 'PREVENTION', badgeTone: 'green', lines: ['• 1. 잠금 순서 통일 (최강):', '  이체(1→2)든 이체(2→1)든', '  반드시 **작은 계좌번호(#1)부터**', '  Lock 획득 후 큰 번호(#2) 잠금!', '────────────────────', '• 2. 트랜잭션 길이 극소화:', '  외부 API 호출·화면 입력을', '  트랜잭션 바깥으로 분리', '────────────────────', '• 3. FK 컬럼 인덱스 생성:', '  부모·자식 교차 TM Lock 차단'] }
              ],
              wires: [
                { id: 'dd1', d: 'M 259 127 L 315 180', style: 'bad', label: '#2 요구', labelX: 285, labelY: 135 },
                { id: 'dd2', d: 'M 259 312 L 315 245', style: 'bad', label: '#1 요구', labelX: 285, labelY: 295 },
                { id: 'dd3', d: 'M 500 212 L 555 212', style: 'ok', label: '해결', labelX: 527, labelY: 198 }
              ],
              packets: [
                { wire: 'dd1', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'dd2', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'dd3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-8-2-mvcc-undo-redo',
        unit: '8-2',
        title: 'MVCC(다중 버전 동시성 제어)와 Undo/Redo 로그 · 읽기 일관성',
        subtitle: '읽기가 쓰기를 막지 않고 쓰기도 읽기를 막지 않는 MVCC의 비밀, CR 블록 생성, 그리고 ORA-01555',
        tags: [
          { text: 'MVCC 핵심', tone: 'blue' },
          { text: 'Undo/Redo', tone: 'mint' }
        ],
        goals: [
          'MVCC(Multi-Version Concurrency Control)가 Undo 세그먼트를 이용해 쿼리 시작 시점(SCN)의 스냅샷(CR 블록)을 복원하는 원리 이해',
          'Current Mode(현재 블록 · DML 대상)와 Consistent Mode(CR 블록 · SELECT 읽기 일관성)의 차이 파악',
          'WAL(Write-Ahead Logging) 기반 Redo(장애 복구/Roll Forward) vs Undo(롤백/MVCC)의 역할과 Snapshot Too Old(ORA-01555) 원인·대응 습득'
        ],
        legend: [
          { kind: 'ok', label: 'SELECT → CR 블록 (Lock 없이 읽기)' },
          { kind: 'meta', label: 'Undo 롤백 이미지 적용' },
          { kind: 'bad', label: 'Undo 덮어쓰기 → ORA-01555' }
        ],
        steps: [
          {
            short: 'MVCC & SCN 기반 CR 블록 읽기 일관성',
            badge: 'Oracle/PG 핵심 엔진',
            badgeTone: 'blue',
            title: '누군가 데이터를 고치고 있어도, SELECT는 Undo로 과거 시점(SCN)을 복제해 락 없이 일관되게 읽습니다!',
            body: '<p>전통적인 락 기반 DB에서는 누군가 행을 <code>UPDATE</code> 중이면 다른 사람의 <code>SELECT</code>도 기다려야 했습니다(공유 락 충돌). 반면 Oracle·PostgreSQL·MySQL(InnoDB)은 <span class="term">MVCC(다중 버전 동시성 제어)</span>를 사용하여 <b>"읽기(SELECT)는 쓰기(DML)를 막지 않고, 쓰기도 읽기를 막지 않습니다!"</b></p><p>작동 원리는 절묘합니다: SELECT 쿼리가 시작되는 순간 시스템 시계 번호인 <b>쿼리 시작 <span class="term">SCN(System Change Number)</span></b>을 발급받습니다. 버퍼 캐시에서 블록을 읽을 때, 블록의 최종 수정 SCN이 내 쿼리 시작 SCN보다 크면(내가 읽는 도중 누가 고쳤거나 미커밋 상태!), 메모리에서 블록을 복사한 뒤 <b>Undo 세그먼트의 이전 이미지</b>를 적용해 내 시작 시점 그대로의 <span class="term">CR(Consistent Read) 블록</span>을 만들어 읽어냅니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '문장 수준 읽기 일관성 (Statement-Level Read Consistency)',
              text: '오전 10:00:00에 시작한 `SELECT SUM(잔액) FROM 계좌`가 10초 동안 실행되는 와중에, 10:00:05에 A계좌에서 B계좌로 100만 원 이체가 커밋되어도 MVCC(CR 블록) 덕분에 **정확히 10:00:00 시점의 일관된 합계**가 계산됩니다! (이중 합산/누락 0%)'
            },
            glossary: [
              {
                term: 'MVCC (Multi-Version Concurrency Control)',
                easy: '데이터가 수정될 때 이전 버전을 Undo 공간에 유지해 두고, 읽기 트랜잭션에게는 자신의 시작 시점에 맞는 버전을 락 없이 제공하는 동시성 제어 기법입니다.',
                analogy: '위키피디아 문서를 누군가 편집 중이어도, 독자는 편집이 끝날 때까지 기다리지 않고 직전 확정 버전(리비전)을 편하게 읽는 구조입니다.',
                examTip: 'MVCC 덕분에 SELECT에는 Shared Lock이 전혀 걸리지 않아 읽기/쓰기 간 블로킹이 사라집니다(단, CR 블록 복제 비용과 Undo 관리가 필요).'
              },
              {
                term: 'CR 블록 (Consistent Read) vs Current 블록',
                easy: 'Current 블록은 현재 시점의 진짜 원본 블록(DML 수정 시 필수)이고, CR 블록은 SELECT 읽기 일관성을 위해 Undo를 적용해 복제한 과거 시점 사본 블록입니다.',
                analogy: 'Current는 지금 편집 중인 실시간 문서 원본이고, CR은 5분 전 버전으로 되돌려 인쇄해 준 읽기 전용 사본입니다.',
                examTip: 'AutoTrace의 `consistent gets`가 CR 모드 읽기 횟수이고, `db block gets`가 Current 모드 읽기 횟수입니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'SELECT 시작 시 Query SCN 부여 → 변경 블록 만남 시 Undo 적용해 CR 블록 복제' },
              { type: 'add', text: '읽기(SELECT) ↔ 쓰기(DML) 간 블로킹 0회 + 문장 수준 완벽 읽기 일관성 보장' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.4 동시성 제어와 읽기 일관성 / Oracle Concepts',
            hud: [
              { label: '읽기 vs 쓰기', value: '서로 차단 안 함 (MVCC)', level: 'good' },
              { label: '기준 시계', value: 'Query Start SCN', level: 'good' },
              { label: 'SELECT 모드', value: 'CR Mode (Undo 복원)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'q1', x: 24, y: 45, w: 225, h: 155, tone: 'blue', pulse: true, title: '세션 A: SELECT 실행', sub: 'Query Start SCN = 100', badge: 'NO LOCK!', badgeTone: 'blue', lines: ['• 10:00:00 시작 (SCN=100)', '• Block #50 읽기 시도', '• Block SCN(105) > 내 SCN(100)!', '• 원본 대신 CR 블록 생성 요청'] },
                { id: 'cur', x: 295, y: 45, w: 225, h: 155, tone: 'amber', title: 'Current Block #50 (원본)', sub: 'Block SCN = 105 (세션 B 수정)', badge: 'CURRENT', badgeTone: 'amber', lines: ['• 잔액: 1,000 → 500 변경됨', '• Undo 주소 포인터 보관', '• 세션 B는 대기 없이 수정!'] },
                { id: 'und', x: 295, y: 235, w: 225, h: 155, tone: 'violet', title: 'Undo 세그먼트 (이전 이미지)', sub: 'SCN 105 → 100 복원 기록', badge: 'UNDO', badgeTone: 'violet', lines: ['• 변경 전 값: 잔액 = 1,000', '• 롤백(ROLLBACK) 및', '  MVCC CR 블록 복원 용도'] },
                { id: 'cr', x: 565, y: 95, w: 227, h: 225, tone: 'green', pulse: true, title: 'CR Block #50 (사본 복원)', sub: 'SCN = 100 시점 완벽 재현!', badge: 'CR READ', badgeTone: 'green', lines: ['• Current 복사 + Undo 적용', '• 복원된 잔액 = 1,000 반환!', '• 세션 A는 락 대기 0ms', '• 전체 쿼리 일관성 100% 보장'] }
              ],
              wires: [
                { id: 'mv1', d: 'M 249 122 L 295 122', style: 'normal', label: '조회', labelX: 272, labelY: 108 },
                { id: 'mv2', d: 'M 520 122 L 565 170', style: 'warn', label: '복제', labelX: 545, labelY: 128 },
                { id: 'mv3', d: 'M 520 312 L 565 250', style: 'ok', label: 'Undo 적용', labelX: 542, labelY: 295 }
              ],
              packets: [
                { wire: 'mv1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'mv2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'mv3', kind: 'meta', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'WAL · Redo/Undo · Snapshot Too Old',
            badge: '복구 & ORA-01555',
            badgeTone: 'red',
            title: 'Redo는 정전 복구(Roll Forward), Undo는 취소·MVCC용 — Undo가 덮어씌워지면 ORA-01555가 터집니다!',
            body: '<p>DBMS의 안정성을 지탱하는 두 기둥은 <b>Redo 로그</b>와 <b>Undo 세그먼트</b>입니다. <span class="term">Redo 로그</span>는 데이터 블록을 디스크에 쓰기 전에 변경 내역을 로그 파일에 먼저 순차 기록하는 <b>WAL(Write-Ahead Logging)</b> 원칙으로 동작하며, 정전(Instance Crash) 시 커밋된 변경을 되살리는 <b>Roll Forward</b>에 쓰입니다. 반면 <span class="term">Undo</span>는 트랜잭션 <code>ROLLBACK</code>과 MVCC <b>읽기 일관성(CR 블록)</b>에 쓰입니다.</p><p>여기서 SQLP 3과목 단골 에러가 바로 <span class="term">Snapshot Too Old (ORA-01555)</span>입니다! 1시간짜리 장시간 SELECT 쿼리가 도는 동안 다른 세션들이 빈번히 <code>UPDATE + COMMIT</code>을 하면, 커밋되어 만료된 <b>Undo 공간이 재사용(덮어쓰기)</b>되어 버립니다. 결국 SELECT가 뒤늦게 CR 블록을 복원하려 Undo를 찾았을 때 이미 지워지고 없어 <code>ORA-01555</code> 에러로 뻗어버립니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'ORA-01555 (Snapshot Too Old) 해결 4대 공식 (3과목 빈출)',
              text: '1) **장시간 SELECT SQL 자체를 튜닝해 수행 시간을 단축** (가장 근본적 해법!)\n2) **Undo 테이블스페이스 크기 증설** 및 `UNDO_RETENTION` 보존 시간 확대\n3) 배치 루프 안에서 **불필요하게 너무 자주 COMMIT(Fetch Across Commit)** 하는 습관 제거!\n4) 대량 작업 후 블록 헤더 지연 정리(Delayed Block Cleanout) 방지를 위한 사전 Full Scan/통계 수집.'
            },
            glossary: [
              {
                term: 'WAL (Write-Ahead Logging) & Redo Log',
                easy: '메모리(Buffer Cache)의 데이터 변경 내용을 실제 데이터파일에 쓰기 전에, 반드시 Redo 로그 파일에 먼저 기록하는 복구 핵심 원칙입니다.',
                analogy: '가계부 본장부를 정리하기 전에 모든 영수증 내역을 블랙박스(Redo)에 순서대로 먼저 기록해 두어 불이 나도 복원하는 원리입니다.',
                examTip: '커밋 시 데이터파일(랜덤 I/O)에 바로 안 쓰고 Redo 로그(순차 I/O · LGWR)에만 기록하고 즉시 응답하는 기법이 **Fast Commit**입니다!'
              },
              {
                term: 'Snapshot Too Old (ORA-01555)',
                easy: 'SELECT 쿼리가 읽기 일관성(CR 블록)을 맞추기 위해 과거 버전의 Undo 데이터를 찾으러 갔는데, 이미 다른 트랜잭션이 덮어써 버려 복원에 실패하는 에러입니다.',
                analogy: '장편 소설을 읽는 동안 도서관 직원이 너무 오래된 이전 판본(Undo)을 폐기해 버려 앞뒤 내용을 맞출 수 없게 된 상태입니다.',
                examTip: '루프 안에서 커서를 열어두고 매 100건마다 `COMMIT`하는 **Fetch Across Commit** 패턴이 ORA-01555를 유발하는 대표적 안티패턴입니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'Redo(WAL · Fast Commit · Roll Forward 복구) vs Undo(Rollback · MVCC 읽기 일관성)' },
              { type: 'add', text: 'ORA-01555 해법: SELECT 튜닝(시간 단축) · Undo 공간/보존시간 확대 · Fetch Across Commit 금지' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 4장 — Undo/Redo 및 Snapshot Too Old',
            hud: [
              { label: 'Redo 역할', value: 'WAL · 장애 복구(Roll Forward)', level: 'good' },
              { label: 'Undo 역할', value: 'Rollback · MVCC CR 복원', level: 'good' },
              { label: 'ORA-01555', value: 'Undo 덮어쓰기 → SQL 단축!', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'rd', x: 24, y: 45, w: 360, h: 155, tone: 'blue', title: 'Redo Log (WAL · 순차 I/O)', sub: 'LGWR 프로세스가 커밋 시 즉시 기록', badge: 'RECOVERY', badgeTone: 'blue', lines: ['• 데이터파일 쓰기 전에 로그 먼저 기록(WAL)', '• Fast Commit: Redo만 쓰고 즉시 응답!', '• 장애 시 커밋 완료 데이터 Roll Forward 복구', '• Undo 자체의 변경 내역도 Redo에 기록됨!'] },
                { id: 'ud', x: 430, y: 45, w: 360, h: 155, tone: 'violet', title: 'Undo Segment (롤백 & MVCC)', sub: '변경 전 이미지(Before Image) 보관', badge: 'MVCC / UNDO', badgeTone: 'violet', lines: ['• 트랜잭션 ROLLBACK 시 원상 복구', '• MVCC SELECT 시 과거 CR 블록 생성', '• 커밋 완료된 Undo 슬롯은 순환 재사용됨'] },
                { id: 'err', x: 24, y: 235, w: 766, h: 152, tone: 'red', pulse: 'bad', title: 'ORA-01555: Snapshot Too Old 발생 시나리오 & 4대 처방', sub: '장시간 SELECT(SCN=100) 도중 타 세션이 Undo를 덮어씀!', badge: 'ORA-01555', badgeTone: 'red', lines: ['• [10:00] 장시간 SELECT 시작(SCN=100)  →  [10:20] 타 세션 대량 UPDATE+COMMIT → Undo 공간 덮어쓰기!', '• [10:40] SELECT가 변경된 블록 발견 → SCN=100 Undo 조회 → "이미 덮어씌워져 없음!" → **ORA-01555 중단!**', '• 처방: ① SELECT 튜닝(수행시간 단축) ② Undo 크기/UNDO_RETENTION 확대 ③ 커서 루프 내 과도한 COMMIT 제거!'] }
              ],
              wires: [
                { id: 'ru1', d: 'M 384 122 L 430 122', style: 'normal', label: '보호', labelX: 407, labelY: 108 },
                { id: 'ru2', d: 'M 610 200 L 610 235', style: 'bad', label: '덮어쓰기', labelX: 646, labelY: 220 }
              ],
              packets: [
                { wire: 'ru1', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'ru2', kind: 'bad', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-8-3-isolation-levels',
        unit: '8-3',
        title: 'ANSI 격리 수준 4단계와 3대 이상현상(Dirty · Non-Repeatable · Phantom)',
        subtitle: '동시성(성능)과 일관성(정확도) 사이의 4단계 스펙트럼과 Oracle vs MySQL(InnoDB) 기본 격리수준 비교',
        tags: [
          { text: '격리 수준', tone: 'blue' },
          { text: '3과목 필수표', tone: 'sand' }
        ],
        goals: [
          '3대 동시성 이상현상(Dirty Read · Non-Repeatable Read · Phantom Read)의 정확한 발생 조건과 차이 구분',
          'ANSI/ISO SQL 표준 4단계 격리 수준(Read Uncommitted → Read Committed → Repeatable Read → Serializable) 매트릭스 암기',
          'Oracle 기본값(Read Committed)과 MySQL InnoDB 기본값(Repeatable Read + Gap Lock)의 실무 동작 차이 파악'
        ],
        legend: [
          { kind: 'bad', label: '이상현상 허용 (정합성 취약)' },
          { kind: 'ok', label: '이상현상 차단 (격리 강화)' },
          { kind: 'warn', label: '동시성 ↔ 일관성 트레이드오프' }
        ],
        steps: [
          {
            short: '3대 동시성 이상현상 해부',
            badge: '필수 개념 3종',
            badgeTone: 'amber',
            title: '커밋 안 된 걸 읽으면 Dirty, 같은 행 값이 바뀌면 Non-Repeatable, 없던 행이 튀어나오면 Phantom!',
            body: '<p>여러 트랜잭션이 동시에 돌 때 격리 수준이 낮으면 3가지 대표적인 <b>읽기 이상현상(Read Phenomena)</b>이 발생합니다:</p><p>① <span class="term">Dirty Read</span>: 다른 트랜잭션이 <b>아직 COMMIT도 안 한(롤백될 수도 있는!)</b> 수정 중인 데이터를 읽어버리는 최악의 오류. ② <span class="term">Non-Repeatable Read (Fuzzy Read)</span>: 내 트랜잭션 안에서 <b>같은 행(PK=1)을 두 번 SELECT</b>했는데, 그사이 다른 세션이 <code>UPDATE + COMMIT</code>을 해버려 <b>처음엔 100, 두 번째엔 200으로 값이 달라지는 현상</b>. ③ <span class="term">Phantom Read (유령 읽기)</span>: 범위 조건(<code>WHERE age >= 20</code>)으로 두 번 SELECT했는데, 그사이 다른 세션이 새 행을 <code>INSERT + COMMIT</code>해서 <b>처음엔 없던 유령 행이 두 번째에 갑자기 나타나는 현상</b>!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '1초 구분 공식: "미커밋(Dirty) / UPDATE 변경(Non-Repeatable) / INSERT 유령행(Phantom)"',
              text: 'Non-Repeatable Read는 **기존 행의 값 변경(UPDATE/DELETE)** 때문에 발생하고, Phantom Read는 **범위 조건 안에 새 행의 출현(INSERT)** 때문에 발생합니다! 이 구분이 3과목 객관식 핵심입니다.'
            },
            glossary: [
              {
                term: 'Dirty Read (더티 리드)',
                easy: '다른 트랜잭션이 수정 중이고 아직 확정(COMMIT)하지 않은 데이터를 미리 읽어버리는 현상으로, 상대가 ROLLBACK하면 존재하지도 않은 가짜 데이터를 본 셈이 됩니다.',
                analogy: '동료가 아직 저장도 안 하고 취소할 초안 보고서를 어깨너머로 베껴서 사장님께 보고해 버리는 대형 사고입니다.',
                examTip: '오직 `Read Uncommitted` 수준에서만 허용되며, Oracle은 아예 이 수준을 지원하지 않습니다.'
              },
              {
                term: 'Non-Repeatable Read vs Phantom Read',
                easy: 'Non-Repeatable은 같은 행을 2번 읽을 때 값이 달라지는 현상(UPDATE), Phantom은 같은 범위 쿼리를 2번 돌릴 때 결과 행 개수 자체가 늘어나거나 줄어드는 현상(INSERT)입니다.',
                analogy: '출석부에서 "김철수 점수"가 바뀐 건 Non-Repeatable, "90점 이상 학생 수"가 5명에서 6명으로 갑자기 한 명 늘어난 건 Phantom입니다.',
                examTip: 'Oracle 기본 격리 수준인 `Read Committed`에서는 Non-Repeatable Read와 Phantom Read가 모두 발생할 수 있습니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'Dirty Read: 타 트랜잭션의 미커밋(Uncommitted) 데이터 읽기' },
              { type: 'add', text: 'Non-Repeatable Read: 동일 행 재조회 시 커밋된 UPDATE로 값 불일치' },
              { type: 'add', text: 'Phantom Read: 동일 범위 재조회 시 커밋된 INSERT로 새 유령 행 출현' }
            ],
            paper: '<b>핵심 참고:</b> ANSI/ISO SQL-92 Isolation Levels / K-DATA 《SQL 전문가 가이드》 3과목 4장',
            hud: [
              { label: 'Dirty Read', value: '미커밋 데이터 읽기', level: 'bad' },
              { label: 'Non-Repeatable', value: '같은 행 값 변경(UPDATE)', level: 'warn' },
              { label: 'Phantom Read', value: '범위 내 새 행 출현(INSERT)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 50, w: 235, h: 205, tone: 'red', pulse: 'bad', title: '1. Dirty Read', sub: '미커밋 데이터 읽기 (최악)', badge: 'UNCOMMITTED', badgeTone: 'red', lines: ['• B: 잔액 100 → 500 수정', '• A: 500 읽음 (아직 미커밋!)', '• B: ROLLBACK! (다시 100)', '• A는 유령 숫자 500으로 처리', '• 오직 Level 0에서만 발생'] },
                { id: 'p2', x: 292, y: 50, w: 235, h: 205, tone: 'amber', title: '2. Non-Repeatable Read', sub: '같은 행 2회 조회 시 값 변경', badge: 'UPDATE 충돌', badgeTone: 'amber', lines: ['• A: 1차 SELECT (잔액 = 100)', '• B: UPDATE 잔액=200 + COMMIT', '• A: 2차 SELECT (잔액 = 200!)', '• 한 트랜잭션 내 결과 불일치', '• Read Committed에서 발생'] },
                { id: 'p3', x: 560, y: 50, w: 232, h: 205, tone: 'violet', title: '3. Phantom Read', sub: '범위 재조회 시 새 행 출현', badge: 'INSERT 충돌', badgeTone: 'violet', lines: ['• A: WHERE 나이>=20 (10건)', '• B: 25세 신규 INSERT + COMMIT', '• A: 같은 조건 재조회 (11건!)', '• 없던 유령 행이 갑자기 출현', '• Repeatable Read(표준) 허용'] },
                { id: 'note', x: 24, y: 288, w: 768, h: 100, tone: 'sand', title: '실무 핵심: "문장 수준 일관성" vs "트랜잭션 수준 일관성"', sub: 'Read Committed는 단일 SELECT 안에서는 일관되지만, 두 번의 SELECT 사이는 달라질 수 있다!', badge: 'READ CONSISTENCY', badgeTone: 'blue', lines: ['• Read Committed (Oracle 기본): SELECT 1문장 시작 시점(Query SCN) 기준 일관성 → 2번째 SELECT는 새 SCN을 받음', '• Serializable / Repeatable Read: **트랜잭션 전체 시작 시점(Tx SCN)** 기준으로 고정 → 1·2차 SELECT 결과가 100% 동일!'] }
              ],
              wires: [
                { id: 'ph1', d: 'M 259 152 L 292 152', style: 'warn' },
                { id: 'ph2', d: 'M 527 152 L 560 152', style: 'warn' }
              ],
              packets: [
                { wire: 'ph1', kind: 'warn', count: 1, speed: 0.42 },
                { wire: 'ph2', kind: 'warn', count: 1, speed: 0.42 }
              ]
            }
          },
          {
            short: 'ANSI 4단계 매트릭스 & DBMS 기본값',
            badge: '100% 암기표',
            badgeTone: 'green',
            title: '격리 수준을 높일수록 데이터는 안전해지지만 동시성(처리량)은 떨어집니다 — Oracle은 Read Committed!',
            body: '<p>ANSI 표준 4단계 격리 수준은 위에서 아래로 갈수록 <b>일관성(정확도)은 올라가고 동시성(성능)은 낮아지는</b> 계단식 트레이드오프입니다:</p><p>① <b>Read Uncommitted (Level 0)</b>: Dirty · Non-Repeatable · Phantom <b>3개 다 발생</b>. ② <b>Read Committed (Level 1 · Oracle/PostgreSQL/SQL Server 기본값)</b>: Dirty 차단, Non-Repeatable · Phantom 발생. ③ <b>Repeatable Read (Level 2 · MySQL InnoDB 기본값)</b>: Dirty · Non-Repeatable 차단, 표준상 Phantom 발생(단, InnoDB는 Next-Key/Gap Lock + MVCC로 대부분 방지). ④ <b>Serializable (Level 3)</b>: <b>3개 다 완벽 차단</b> (단, Oracle에서는 트랜잭션 중 남이 수정한 행을 내가 고치려 들면 <code>ORA-08177: can\'t serialize access</code> 에러 발생!).</p>',
            callout: {
              tone: 'insight',
              icon: '!',
              title: '시험장 1초 암기 매트릭스 (계단식 O/X 패턴)',
              text: '• Level 0 (Read Uncommitted): Dirty(**O**) / Non-Rep(**O**) / Phantom(**O**)\n• Level 1 (Read Committed)  : Dirty(X) / Non-Rep(**O**) / Phantom(**O**)  ← **Oracle 기본!**\n• Level 2 (Repeatable Read) : Dirty(X) / Non-Rep(X) / Phantom(**O**)  ← **MySQL 기본!**\n• Level 3 (Serializable)    : Dirty(X) / Non-Rep(X) / Phantom(X)  ← **최고 격리!**'
            },
            glossary: [
              {
                term: 'Read Committed (Oracle 기본 격리 수준)',
                easy: '커밋이 완료된 확정 데이터만 읽을 수 있어 Dirty Read를 막아주며, 동시성과 일관성의 균형이 가장 좋아 대다수 OLTP의 표준입니다.',
                analogy: '결재 도장이 찍힌(COMMIT) 공식 문서만 열람할 수 있게 허용해, 작성 중인 초안을 보는 사고를 막는 기본 보안 등급입니다.',
                examTip: 'Oracle은 4단계 중 `Read Committed`(기본)와 `Serializable`(+ 읽기전용 `Read Only`) 2가지만 공식 지원합니다!'
              },
              {
                term: 'Serializable (직렬화 가능 · 최고 격리 수준)',
                easy: '트랜잭션들이 마치 한 번에 하나씩 순차적으로 실행된 것과 100% 동일한 결과를 보장해 3대 이상현상을 모두 차단하는 최고 수준입니다.',
                analogy: '창구를 1명씩 차례로 입장시켜 어떤 동시 충돌도 없게 만드는 방식으로, 가장 안전하지만 줄이 길어지고 충돌 시 재시도(ORA-08177)가 필요합니다.',
                examTip: 'Oracle의 Serializable은 락으로 SELECT를 막지 않고 **트랜잭션 시작 SCN 기준 MVCC**로 구현하며, 충돌 DML 시 `ORA-08177`을 발생시킵니다.'
              }
            ],
            changes: [
              { type: 'add', text: '계단식 차단: RU(0개 차단) → RC(1개 차단) → RR(2개 차단) → SER(3개 모두 차단)' },
              { type: 'add', text: 'DBMS 기본값: Oracle/PostgreSQL/SQL Server = Read Committed  |  MySQL InnoDB = Repeatable Read' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 4장 — 트랜잭션 격리 수준(Isolation Level)',
            hud: [
              { label: 'Oracle 기본', value: 'Read Committed (Level 1)', level: 'good' },
              { label: 'MySQL 기본', value: 'Repeatable Read (Level 2)', level: 'neutral' },
              { label: '트레이드오프', value: '격리↑ ↔ 동시성(TPS)↓', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'l0', x: 24, y: 42, w: 180, h: 200, tone: 'red', title: '0. Read Uncommitted', sub: 'Oracle 미지원', badge: '동시성 최고', badgeTone: 'red', lines: ['• Dirty Read     : 발생 O', '• Non-Repeatable : 발생 O', '• Phantom Read   : 발생 O', '• 미커밋 초안 읽기 허용', '• 정합성 붕괴 위험 극대'] },
                { id: 'l1', x: 222, y: 42, w: 180, h: 200, tone: 'blue', pulse: true, title: '1. Read Committed', sub: 'Oracle · PG · MSSQL 기본', badge: 'OLTP 표준', badgeTone: 'blue', lines: ['• Dirty Read     : 차단 X', '• Non-Repeatable : 발생 O', '• Phantom Read   : 발생 O', '• 커밋된 데이터만 읽기', '• 동시성/일관성 균형 최적'] },
                { id: 'l2', x: 420, y: 42, w: 180, h: 200, tone: 'violet', title: '2. Repeatable Read', sub: 'MySQL(InnoDB) 기본', badge: '행 일관성', badgeTone: 'violet', lines: ['• Dirty Read     : 차단 X', '• Non-Repeatable : 차단 X', '• Phantom Read   : 발생 O*', '• 같은 행 재조회 값 보장', '• *InnoDB는 GapLock 방어'] },
                { id: 'l3', x: 618, y: 42, w: 174, h: 200, tone: 'green', title: '3. Serializable', sub: '완벽 직렬화 격리', badge: '일관성 최고', badgeTone: 'green', lines: ['• Dirty Read     : 차단 X', '• Non-Repeatable : 차단 X', '• Phantom Read   : 차단 X', '• 동시성 저하 · 충돌 시', '  ORA-08177 재시도 필요'] },
                { id: 'bar', x: 24, y: 274, w: 768, h: 114, tone: 'sand', title: '격리 수준(0 → 3) 상승에 따른 일관성 vs 동시성(TPS) 트레이드오프', sub: '실무에서는 Read Committed를 기본으로 두고, 재고 차감 등 꼭 필요한 구간만 FOR UPDATE / 낙관적 락으로 보완!', badge: 'PRACTICE', badgeTone: 'amber', lines: ['• 무조건 Serializable을 켜면 안전할 것 같지만, 동시 수정 충돌(ORA-08177)과 대기 폭증으로 대규모 OLTP 서비스가 마비됩니다.', '• 따라서 기본은 **Read Committed** + 핵심 잔액/재고 갱신만 다음 유닛(8-4)의 **비관적/낙관적 락**으로 정밀 제어하는 것이 정석!'] }
              ],
              wires: [
                { id: 'il1', d: 'M 204 142 L 222 142', style: 'normal' },
                { id: 'il2', d: 'M 402 142 L 420 142', style: 'ok' },
                { id: 'il3', d: 'M 600 142 L 618 142', style: 'ok' }
              ],
              packets: [
                { wire: 'il1', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'il2', kind: 'ok', count: 1, speed: 0.42 },
                { wire: 'il3', kind: 'ok', count: 1, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-8-4-lock-wait-event',
        unit: '8-4',
        title: '낙관적(Optimistic) vs 비관적(Pessimistic) 락 & Wait Event 성능 진단',
        subtitle: '동시 수정 분실(Lost Update)을 막는 두 가지 실무 동시성 전략과 Oracle 핵심 대기 이벤트(Wait Event) 해독법',
        tags: [
          { text: '동시성 전략', tone: 'violet' },
          { text: 'Wait Event', tone: 'blue' }
        ],
        goals: [
          '두 사용자가 동시에 같은 계좌/재고를 수정할 때 앞선 수정이 덮어씌워지는 Lost Update(갱신 분실) 이해',
          '비관적 락(`SELECT ... FOR UPDATE [NOWAIT | WAIT n | SKIP LOCKED]`) vs 낙관적 락(`WHERE version = :old_ver`)의 선택 기준 파악',
          'Oracle 성능 진단의 핵심 Wait Event 5종(`db file sequential/scattered read`, `enq: TX`, `buffer busy waits`, `latch: cache buffers chains`) 원인 매칭 마스터'
        ],
        legend: [
          { kind: 'warn', label: '비관적 락 (선 잠금 · 대기)' },
          { kind: 'ok', label: '낙관적 락 (버전 검증 · 무대기)' },
          { kind: 'bad', label: 'Wait Event 병목 경고' }
        ],
        steps: [
          {
            short: '비관적 락 vs 낙관적 락 (Lost Update 방어)',
            badge: '실무 동시성 2대장',
            badgeTone: 'blue',
            title: '충돌이 잦은 선착순 재고는 미리 잠그는 비관적 락(FOR UPDATE), 충돌이 드문 수정은 낙관적 락(Version)!',
            body: '<p>Read Committed 환경에서 상담원 A와 B가 동시에 고객 잔액(10,000원)을 읽고 각자 3,000원씩 빼서 7,000원으로 저장하면, 실제로는 4,000원이 되어야 하는데 7,000원으로 덮어씌워지는 <span class="term">Lost Update(갱신 분실)</span> 사고가 터집니다.</p><p>이를 막는 2대 전략: ① <span class="term">비관적 락(Pessimistic Lock)</span>: "분명 충돌 날 거야!"라고 보고 <code>SELECT ... FROM acc WHERE id = 1 FOR UPDATE</code>로 <b>읽는 순간부터 행에 TX Lock</b>을 걸어 남이 못 건드리게 합니다(무한 대기 방지를 위해 <code>NOWAIT</code>, <code>WAIT 3</code>, 큐 처리용 <code>SKIP LOCKED</code> 옵션 필수!). ② <span class="term">낙관적 락(Optimistic Lock)</span>: "충돌은 드물 거야!"라고 보고 락 없이 읽은 뒤, 저장 시 <code>UPDATE acc SET bal = :new, ver = ver + 1 WHERE id = 1 AND ver = :read_ver</code>로 <b>버전 일치 시에만 수정</b>하고 수정 건수가 0이면 재시도합니다!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'FOR UPDATE 3대 옵션 1초 암기 (실무·시험 필수)',
              text: '• `FOR UPDATE NOWAIT`: 이미 누가 잠갔으면 1초도 안 기다리고 즉시 에러(`ORA-00054`) 반환!\n• `FOR UPDATE WAIT 3`: 딱 3초만 기다려 보고 안 풀리면 에러 반환 (온라인 화면 표준!)\n• `FOR UPDATE SKIP LOCKED`: 이미 잠긴 행은 건너뛰고 안 잠긴 다음 행을 집어감 (대기열/배치 워커 큐 구현에 최강!)'
            },
            glossary: [
              {
                term: '비관적 동시성 제어 (Pessimistic Locking)',
                easy: '충돌이 자주 일어난다고 가정하고, 데이터를 조회하는 순간부터 `SELECT ... FOR UPDATE`로 물리적 Lock을 선점해 타인의 접근을 차단하는 방식입니다.',
                analogy: '회의실을 쓸 때마다 아예 들어가기 전부터 열쇠로 문을 잠그고 쓰는 방식입니다. 충돌이 잦은 선착순 티켓팅/재고 차감에 적합합니다.',
                examTip: '옵션 없이 `FOR UPDATE`만 쓰면 상대가 커밋할 때까지 무한 대기에 빠져 커넥션 풀이 고갈되므로 `WAIT n` 또는 `NOWAIT`을 꼭 붙입니다.'
              },
              {
                term: '낙관적 동시성 제어 (Optimistic Locking)',
                easy: '읽기 시점에 DB Lock을 걸지 않고, 수정(UPDATE) 시점의 WHERE 절에 버전 번호(`version`)나 최종수정일시를 비교해 그사이 누가 고쳤는지 검출하는 방식입니다.',
                analogy: '위키 문서 편집 중 문을 잠그지 않되, 저장 버튼을 누를 때 "그사이 다른 사람이 수정했습니다. 새로고침 후 다시 저장하세요"라고 알리는 방식입니다.',
                examTip: 'DB 락 점유 시간이 0이므로 사용자가 화면을 열어두고 오래 고민하는 웹 수정 폼·ERP 화면에서 동시성이 극대화됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '비관적 락(FOR UPDATE WAIT n): 충돌 빈번한 재고/계좌 차감 · 확실한 직렬화' },
              { type: 'add', text: '낙관적 락(WHERE ver = :old_ver): 충돌 드문 일반 웹 수정 · DB 락 점유 0 · 0건 시 재시도' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.4.3 비관적 vs 낙관적 동시성 제어',
            hud: [
              { label: '충돌 빈번(재고)', value: '비관적 락 (FOR UPDATE)', level: 'warn' },
              { label: '충돌 드묾(화면)', value: '낙관적 락 (Version 검증)', level: 'good' },
              { label: '큐 워커 패턴', value: 'FOR UPDATE SKIP LOCKED', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ps', x: 24, y: 45, w: 362, h: 195, tone: 'amber', title: '1. 비관적 락 (Pessimistic · FOR UPDATE)', sub: '조회 시점부터 DB TX Lock 선점', badge: '충돌 잦을 때', badgeTone: 'amber', lines: ['• 1) SELECT * FROM stock WHERE id=1', '     FOR UPDATE WAIT 3;  (즉시 잠금!)', '• 2) 다른 세션은 최대 3초 대기/차단', '• 3) UPDATE stock SET qty=qty-1; COMMIT;', '• 장점: 재시도 0  |  단점: 대기·경합↑'] },
                { id: 'op', x: 430, y: 45, w: 362, h: 195, tone: 'green', pulse: true, title: '2. 낙관적 락 (Optimistic · Version 컬럼)', sub: '조회 시 락 없음 → 저장 시점 버전 검증', badge: '동시성 최강', badgeTone: 'green', lines: ['• 1) SELECT qty, ver FROM stock (ver=5 읽음)', '• 2) 화면 작업 중 DB 락 점유 = 0초!', '• 3) UPDATE stock SET qty=..., ver=ver+1', '     WHERE id=1 AND ver=5;', '• 4) 수정 행수 0건 → 타인 수정 감지(재시도!)'] },
                { id: 'lo', x: 24, y: 272, w: 768, h: 118, tone: 'red', title: '둘 다 안 썼을 때 터지는 사고: Lost Update (갱신 분실)', sub: 'Read Committed만으로는 동시 UPDATE 덮어쓰기를 막지 못한다!', badge: 'LOST UPDATE', badgeTone: 'red', lines: ['• A(잔액 1만 읽음) → B(잔액 1만 읽음) → A(7천원 저장+커밋) → B(자기가 읽은 1만-3천 = 7천원 덮어쓰기+커밋!)', '• 결과: 총 6천원 출금됐는데 잔액이 4천원이 아니라 7천원으로 남는 금융 사고! → 반드시 비관적/낙관적 락으로 방어!'] }
              ],
              wires: [
                { id: 'op1', d: 'M 386 142 L 430 142', style: 'ok', label: '상황 선택', labelX: 408, labelY: 126 }
              ],
              packets: [
                { wire: 'op1', kind: 'ok', count: 1, speed: 0.45 }
              ]
            }
          },
          {
            short: '핵심 Wait Event 5대장 성능 진단',
            badge: 'DBA · SQLP 심화',
            badgeTone: 'violet',
            title: 'DB가 느릴 때 "어디서 기다리고 있는지(Wait Event)" 이름만 보면 튜닝 처방이 3초 만에 나옵니다!',
            body: '<p>Oracle이 느려질 때 AWR 리포트나 <code>V$SESSION</code>에 찍히는 <span class="term">Wait Event(대기 이벤트)</span>는 SQLP 3과목의 고급 단골 주제입니다. 이름과 원인을 정확히 연결해 두세요:</p><p>① <b><code>db file sequential read</code></b>: <b>Single Block I/O</b> 대기 (과도한 인덱스 랜덤 액세스 · 비효율 NL 조인). ② <b><code>db file scattered read</code></b>: <b>Multiblock I/O</b> 대기 (불필요한 대량 Table Full Scan). ③ <b><code>enq: TX - row lock contention</code></b>: 다른 세션이 잠근 행을 수정하려 대기 (트랜잭션 장기화 · 커밋 지연). ④ <b><code>buffer busy waits</code></b>: 여러 세션이 <b>같은 Hot 블록</b>을 동시에 읽고 고치려 충돌 (인덱스 우측 끝 리프 경합 등). ⑤ <b><code>latch: cache buffers chains</code></b>: 과도한 논리 I/O로 버퍼 캐시 해시 체인 래치 경합(SQL 튜닝으로 논리 I/O 축소 필수!).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'Wait Event → 튜닝 처방 1:1 매핑 치트시트',
              text: '• `db file sequential read` ↑ → 결합 인덱스 재설계 · 커버링 인덱스 · 대량이면 Hash Join 전환\n• `db file scattered read` ↑ → 인덱스 추가 · 좌변 컬럼 가공 제거 · 파티션 프루닝 확인\n• `enq: TX - row lock` ↑ → 트랜잭션 길이 단축 · 빠른 COMMIT · 데드락 접근 순서 통일\n• `log file sync` ↑ → 루프 내 불필요한 매 건 COMMIT 제거 (배치 단위 묶음 커밋!)'
            },
            glossary: [
              {
                term: 'Wait Event (대기 이벤트)',
                easy: 'DB 서버 프로세스가 CPU를 쓰지 못하고 디스크 I/O, 락 해제, 래치 획득, 로그 쓰기 완료 등을 기다리며 멈춰 있는 시간과 원인을 분류한 지표입니다.',
                analogy: '응답 시간 = 일한 시간(CPU Time) + 기다린 시간(Wait Time)입니다. 어디서 줄 서느라 시간을 날렸는지 보여주는 CCTV 기록입니다.',
                examTip: '`Response Time = Service Time(CPU) + Wait Time(대기 이벤트 합)` — 튜닝의 최우선은 가장 비중이 큰 Top Wait Event를 잡는 것입니다!'
              },
              {
                term: 'log file sync 대기 이벤트',
                easy: '세션이 `COMMIT`을 호출한 뒤 LGWR 프로세스가 Redo 버퍼를 디스크 Redo 로그 파일에 다 쓸 때까지 기다리는 대기 이벤트입니다.',
                analogy: '마트 계산대에서 물건 100개를 1개씩 결제하고 영수증 출력(COMMIT)을 100번 기다리는 바람에 줄이 밀리는 현상입니다.',
                examTip: '배치 루프 안에서 1건마다 `COMMIT`하면 `log file sync`가 폭발해 10배 느려지므로, 1,000~10,000건 단위로 묶어 커밋해야 합니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'I/O 대기: db file sequential read(Single) vs db file scattered read(Multi)' },
              { type: 'add', text: '경합/커밋 대기: enq: TX(행 락) · buffer busy waits(Hot 블록) · log file sync(과다 커밋)' }
            ],
            paper: '<b>핵심 참고:</b> Oracle Database Performance Tuning Guide — Wait Events / 조시형 《친절한 SQL 튜닝》 Ch. 1 & 7',
            hud: [
              { label: 'sequential read', value: 'Single Block (인덱스 I/O)', level: 'warn' },
              { label: 'scattered read', value: 'Multiblock (Full Scan)', level: 'warn' },
              { label: 'log file sync', value: '과도한 잦은 COMMIT!', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'w1', x: 24, y: 42, w: 235, h: 155, tone: 'blue', title: '1. db file sequential read', sub: 'Single Block I/O 대기', badge: 'INDEX I/O', badgeTone: 'blue', lines: ['• 원인: 과도한 테이블 랜덤 I/O', '  또는 대량 NL 조인 오남용', '• 처방: 결합 인덱스 개선,', '  커버링 인덱스, Hash 전환'] },
                { id: 'w2', x: 292, y: 42, w: 235, h: 155, tone: 'violet', title: '2. db file scattered read', sub: 'Multiblock I/O 대기', badge: 'FULL SCAN', badgeTone: 'violet', lines: ['• 원인: 불필요한 Full Scan', '  (인덱스 누락 · 컬럼 가공)', '• 처방: 인덱스 생성, 좌변', '  가공 제거, 파티션 프루닝'] },
                { id: 'w3', x: 560, y: 42, w: 232, h: 155, tone: 'red', pulse: 'bad', title: '3. enq: TX - row lock', sub: '동일 행 수정 대기', badge: 'LOCK WAIT', badgeTone: 'red', lines: ['• 원인: 장기 미커밋 트랜잭션', '  또는 PK/UK 중복 삽입 충돌', '• 처방: 트랜잭션 단축,', '  배치-온라인 충돌 시간 분리'] },
                { id: 'w4', x: 24, y: 232, w: 362, h: 155, tone: 'amber', title: '4. latch: cache buffers chains / buffer busy', sub: '동일 Hot 블록 집중 접근 경합', badge: 'HOT BLOCK', badgeTone: 'amber', lines: ['• 원인: 비효율 SQL의 과도한 논리 I/O 반복', '  또는 시퀀스 기반 인덱스 맨 우측 리프 동시 INSERT', '• 처방: 논리 I/O(Buffers) 축소 · Hash 파티션/Reverse 인덱스'] },
                { id: 'w5', x: 430, y: 232, w: 362, h: 155, tone: 'green', pulse: true, title: '5. log file sync & library cache mutex', sub: '커밋 폭주 & 하드 파싱 폭주', badge: 'COMMIT / PARSE', badgeTone: 'green', lines: ['• `log file sync` ↑ : 루프 내 매 행 COMMIT → 묶음 커밋!', '• `library cache latch/mutex` ↑ : 리터럴 SQL 하드 파싱', '  → Stage 0에서 배운 바인드 변수(`:1`) 적용으로 즉시 해결!'] }
              ],
              wires: [
                { id: 'we1', d: 'M 259 119 L 292 119', style: 'normal' },
                { id: 'we2', d: 'M 527 119 L 560 119', style: 'warn' }
              ],
              packets: [
                { wire: 'we1', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'we2', kind: 'warn', count: 1, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'sqlp-m9',
    code: 'Stage 9',
    title: '[실기 심화] SQLP 실기 서술형 2문항(30점) 실전 마스터',
    color: '#0f766e',
    lessons: [
      {
        id: 'sqlp-9-1-practical-sql-writing',
        unit: '9-1',
        title: '실기 1유형: 복잡한 업무 요건 → 한 방 SQL(윈도우·집계·선분이력) 작성법',
        subtitle: '15점 배점의 고급 SQL 작성 문항 — 4대 기출 단골 패턴과 1-Pass 스캔 설계 공식 완전 정복',
        tags: [
          { text: '실기 1번 (15점)', tone: 'violet' },
          { text: '한 방 SQL', tone: 'mint' }
        ],
        goals: [
          'SQLP 실기 1번 빈출 4대 패턴(① 연속 구간 병합 ② 선분이력/점이력 변환 ③ 그룹별 Top-N·비율 ④ 누적 차감/배분) 정복',
          '동일 테이블을 2~3번 반복 스캔(셀프 조인/스칼라)하지 않고 윈도우 함수로 1-Pass 완결하는 설계력 습득',
          '연속된 동일 상태/날짜를 그룹화하는 프로 기법(`ROW_NUMBER() 차이` 또는 `LAG() + 누적 SUM()`) 완벽 암기'
        ],
        legend: [
          { kind: 'data', label: '1-Pass 테이블 단일 스캔' },
          { kind: 'meta', label: 'LAG / ROW_NUMBER 그룹키 생성' },
          { kind: 'ok', label: 'GROUP BY 최종 구간 압축' }
        ],
        steps: [
          {
            short: '실기 1유형 4대 단골 패턴',
            badge: '15점 공략',
            badgeTone: 'violet',
            title: 'SQLP 실기 1번은 매 회차 다르지만, 속을 까보면 딱 4가지 핵심 알고리즘의 변주입니다!',
            body: '<p>SQLP 실기 1번(15점)은 1페이지 분량의 업무 요건과 샘플 입출력 표를 주고 <b>"테이블을 최소 횟수(가급적 1회)만 스캔하여 정확히 출력하는 단일 SQL을 작성하라"</b>고 출제됩니다. 낯설어 보이지만 기출을 분석하면 90%가 아래 4대 패턴입니다:</p><p>① <span class="term">연속 구간 병합(Gaps and Islands)</span>: 상태가 바뀌지 않고 이어진 기간을 <code>시작일~종료일</code> 1행으로 합치기. ② <span class="term">선분이력 ↔ 점이력 변환</span>: 시작일시만 있는 점이력에 <code>LEAD(시작일) - 1</code>로 종료일을 붙여 선분이력 만들기(마지막 행은 <code>\'99991231\'</code>). ③ <b>그룹별 최신/Top-N + 집계 동시 추출</b>: <code>ROW_NUMBER()</code>, <code>KEEP (DENSE_RANK LAST ORDER BY ...)</code>. ④ <b>선입선출(FIFO) / 누적 재고 차감</b>: <code>SUM(qty) OVER (ORDER BY dt ROWS UNBOUNDED PRECEDING)</code>!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '연속 구간 병합(Gaps & Islands) 만능 2단계 공식 (실기 최고 빈출!)',
              text: '1단계(변화점 플래그): `LAG(상태) OVER (PARTITION BY 고객 ORDER BY 일자)`와 현재 상태가 다르면 `1`, 같으면 `0`을 부여!\n2단계(그룹번호 부여): 그 플래그(0/1)를 `SUM(flag) OVER (PARTITION BY 고객 ORDER BY 일자 ROWS UNBOUNDED PRECEDING)`으로 누적합하면 **연속된 구간마다 똑같은 그룹번호(1, 1, 1, 2, 2, 3...)**가 붙습니다! 마지막에 `GROUP BY 고객, 그룹번호` + `MIN(일자), MAX(일자)`하면 1-Pass로 완벽 종료!'
            },
            glossary: [
              {
                term: '연속 구간 병합 (Gaps and Islands)',
                easy: '시간순으로 쌓인 이력에서 값이 변하지 않고 연속된 행들을 하나의 시작~종료 구간으로 묶어 압축하는 대표적 고급 SQL 패턴입니다.',
                analogy: '1월(VIP), 2월(VIP), 3월(GOLD), 4월(VIP) 기록을 "1~2월 VIP / 3월 GOLD / 4월 VIP" 3개 구간으로 접어 요약하는 작업입니다.',
                examTip: '그냥 `GROUP BY 고객, 등급`하면 1~2월 VIP와 4월 VIP가 한 덩어리로 합쳐져 오답이 됩니다! 반드시 `LAG + 누적 SUM`으로 분리된 그룹번호를 만들어야 합니다.'
              },
              {
                term: 'KEEP (DENSE_RANK FIRST / LAST ORDER BY ...)',
                easy: 'Oracle GROUP BY 집계 시 특정 정렬 기준의 최솟값/최댓값 행에 딸린 다른 컬럼 값을 서브쿼리 없이 한 방에 뽑아주는 초고속 집계 문법입니다.',
                analogy: '부서별 최고 급여를 뽑으면서 동시에 "그 최고 급여를 받는 사람의 이름"까지 한 줄에 같이 챙겨 나오는 만능 집게입니다.',
                examTip: '`MAX(ename) KEEP (DENSE_RANK LAST ORDER BY sal)` 한 줄로 인라인 뷰와 조인 없이 1-Pass 집계가 가능합니다!'
              }
            ],
            changes: [
              { type: 'add', text: '패턴 1: 연속 구간 병합 → LAG 변화 감지(0/1) + 누적 SUM 그룹키 + GROUP BY MIN/MAX' },
              { type: 'add', text: '패턴 2: 점이력→선분이력 → LEAD(dt, 1, \'99991231\') OVER (PARTITION BY id ORDER BY dt)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《SQL 자격검정 실전문제(노랭이)》 실기 기출 유형 분석 / 조시형 《친절한 SQL 튜닝》',
            hud: [
              { label: '핵심 평가 기준', value: '정확성 + 1-Pass 단일 스캔', level: 'good' },
              { label: '최빈출 테크닉', value: 'LAG + 누적 SUM 그룹핑', level: 'good' },
              { label: '단골 실수', value: '단순 GROUP BY로 구간 혼선', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 's0', x: 24, y: 45, w: 205, h: 195, tone: 'sand', title: '원본 월별 이력 (1-Pass)', sub: '고객 C1의 등급 변화', badge: 'INPUT', badgeTone: 'amber', lines: ['• 01월 | VIP', '• 02월 | VIP  (유지)', '• 03월 | GOLD (변화!)', '• 04월 | VIP  (재변화!)', '• 05월 | VIP  (유지)'] },
                { id: 's1', x: 270, y: 45, w: 235, h: 195, tone: 'blue', pulse: true, title: 'Step 1: LAG 변화 플래그', sub: '이전 등급 ≠ 현재 등급 → 1', badge: 'FLAG 0/1', badgeTone: 'blue', lines: ['• 01월 | VIP  | flag = 1', '• 02월 | VIP  | flag = 0', '• 03월 | GOLD | flag = 1', '• 04월 | VIP  | flag = 1', '• 05월 | VIP  | flag = 0'] },
                { id: 's2', x: 545, y: 45, w: 247, h: 195, tone: 'green', pulse: true, title: 'Step 2: 누적 SUM → GROUP BY', sub: 'grp = SUM(flag) OVER(...)', badge: '3개 구간 압축!', badgeTone: 'green', lines: ['• grp 1: 01~02월 | VIP  (2개월)', '• grp 2: 03~03월 | GOLD (1개월)', '• grp 3: 04~05월 | VIP  (2개월)', '• 01~02월 VIP와 04~05월 VIP를', '  완벽히 분리해 1-Pass 완성!'] },
                { id: 'oth', x: 24, y: 272, w: 768, h: 118, tone: 'violet', title: '함께 챙겨야 할 실기 1유형 나머지 3대 단골 공식', sub: '선분이력 · 누적 차감(FIFO) · 행 복제(Copy_T)', badge: '3 MORE PATTERNS', badgeTone: 'violet', lines: ['• 선분이력 종료일 생성: `NVL(LEAD(start_dt) OVER (PARTITION BY id ORDER BY start_dt) - 1, DATE \'9999-12-31\')`', '• 누적 차감(FIFO 배분): `GREATEST(0, LEAST(현재입고량, 총출고량 - 이전누적입고량))` (ROWS UNBOUNDED PRECEDING)', '• 다중 집계/소계 행 복제: `CROSS JOIN (SELECT LEVEL lv FROM DUAL CONNECT BY LEVEL <= 2)` 또는 `ROLLUP/GROUPING SETS`!'] }
              ],
              wires: [
                { id: 'p1w', d: 'M 229 142 L 270 142', style: 'normal', label: 'LAG', labelX: 249, labelY: 128 },
                { id: 'p2w', d: 'M 505 142 L 545 142', style: 'ok', label: 'SUM', labelX: 525, labelY: 128 }
              ],
              packets: [
                { wire: 'p1w', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'p2w', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '1-Pass 스캔 최적화 & 중복 제거 설계',
            badge: '고득점 감점 방어',
            badgeTone: 'green',
            title: '같은 테이블을 UNION ALL이나 서브쿼리로 3번 읽으면 감점 — CASE 집계 + 윈도우로 1번만 읽으세요!',
            body: '<p>SQLP 실기 1번 채점표에는 반드시 <b>"I/O 효율성(테이블 액세스 횟수 최소화)"</b> 항목이 들어 있습니다! 예를 들어 "1분기 매출, 2분기 매출, 상반기 총합, 전년 동기 대비 증감률"을 구할 때 테이블을 3번 따로 읽어 조인하면 실행 결과는 같아도 절반 가까이 감점될 수 있습니다.</p><p>해결 원칙은 <b>1-Pass 스캔</b>입니다! <code>SUM(CASE WHEN ym BETWEEN \'202501\' AND \'202503\' THEN amt ELSE 0 END)</code>처럼 <b>조건부 집계(CASE + SUM)</b>로 피벗(행→열 변환)하고, 전체 합계나 전월 값은 셀프 조인 대신 <b><code>SUM() OVER()</code> / <code>LAG() OVER()</code></b>로 한 번의 스캔 안에 끝내세요. 또한 <b>1:M 조인 시 1쪽 금액이 M배로 뻥튀기되는 Fan-out 함정</b>은 반드시 M쪽을 먼저 인라인 뷰에서 <code>GROUP BY</code>해 1:1로 만든 뒤 조인해야 합니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실기 1번 최악의 오답 1순위: 1:M:N 다중 조인 Fan-out 뻥튀기!',
              text: '`고객(1) ⋈ 주문(M) ⋈ 반품(N)`을 그대로 3중 조인한 뒤 `SUM(주문금액)`과 `SUM(반품금액)`을 구하면, 주문이 반품 건수(N)만큼 복제되고 반품이 주문 건수(M)만큼 복제되어 금액이 완전히 틀려집니다! 반드시 **주문과 반품을 각각 `고객ID`로 먼저 `GROUP BY` 집계(1:1 축소)**한 뒤 조인(또는 `UNION ALL` 후 `GROUP BY`)하세요!'
            },
            glossary: [
              {
                term: '조건부 집계 (Conditional Aggregation · 피벗)',
                easy: '`SUM(CASE WHEN 조건 THEN 값 ELSE 0 END)`처럼 집계함수 안에 `CASE`를 넣어, 테이블 1회 스캔으로 여러 조건의 열(Column)을 동시에 계산하는 기법입니다.',
                analogy: '영수증 뭉치를 한 번만 훑으면서 왼손엔 현금 합계, 오른손엔 카드 합계를 동시에 계산기에 두드리는 방식입니다.',
                examTip: 'Oracle `PIVOT` 구문을 써도 되지만, 범용성과 복잡한 조건 제어에서는 `SUM(CASE WHEN ...)` 패턴이 실기에서 가장 안전하고 실수가 적습니다.'
              },
              {
                term: 'Fan-out 뻥튀기 방지 (선 집계 후 조인)',
                easy: '1:M과 1:N 관계의 두 상세 테이블을 바로 조인하면 M×N 카테시안 뻥튀기가 생기므로, 각 상세 테이블을 먼저 키별로 `GROUP BY`하여 1:1로 만든 뒤 조인하는 원칙입니다.',
                analogy: '월별 수입 3건과 지출 4건을 바로 짝지으면 12줄로 뻥튀기되므로, 먼저 "월 수입 합계(1줄)"와 "월 지출 합계(1줄)"를 구한 뒤 합치는 것입니다.',
                examTip: 'UNION ALL(구분코드 부여)로 두 이력 테이블을 세로로 합친 뒤 `GROUP BY 고객ID` + `CASE` 집계하는 패턴도 실기 1유형 초고득점 테크닉입니다!'
              }
            ],
            changes: [
              { type: 'del', text: '동일 테이블 다중 셀프조인 / 1:M:N 무작정 조인(금액 Fan-out 뻥튀기)' },
              { type: 'add', text: '1-Pass 조건부 CASE 집계 + 윈도우 함수 + 선(先) GROUP BY(또는 UNION ALL 통합 집계)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《SQL 자격검정 실전문제(노랭이)》 — 고급 SQL 작성 1-Pass 패턴',
            hud: [
              { label: '스캔 횟수', value: '1-Pass (단일 스캔 목표)', level: 'good' },
              { label: '행→열 변환', value: 'SUM(CASE WHEN ...)', level: 'good' },
              { label: '1:M:N 합산', value: '선 집계 후 조인 / UNION ALL', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 360, h: 195, tone: 'red', pulse: 'bad', title: 'X 감점 패턴: 3회 반복 스캔 & Fan-out', sub: '주문(3건) ⋈ 반품(4건) → 12행 뻥튀기!', badge: '오답 + 감점', badgeTone: 'red', lines: ['• 1분기 뷰 + 2분기 뷰 + 3분기 뷰 조인', '  → 동일 테이블 3번 Full Scan (효율 감점!)', '• 고객 1명에 주문 3건 × 반품 4건 = 12행', '  → 주문금액 4배, 반품금액 3배 뻥튀기!'] },
                { id: 'ok', x: 430, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'O 만점 패턴: 1-Pass CASE + UNION ALL', sub: '단 1회 스캔 · 뻥튀기 0% · 간결한 구조', badge: '15점 만점!', badgeTone: 'green', lines: ['• 1개 테이블 다중 분기: `SUM(CASE WHEN ...)`', '• 서로 다른 2개 이력(주문+반품) 합산:', '  (주문 SELECT id, amt, 0 UNION ALL', '   반품 SELECT id, 0, ret_amt) → GROUP BY id!', '• 조인 횟수 0 · 뻥튀기 원천 차단!'] },
                { id: 'chk', x: 24, y: 272, w: 766, h: 118, tone: 'blue', title: '실기 1번 답안 제출 전 30초 자가 검산 루틴', sub: '샘플 데이터 3~4행을 손으로 직접 따라가며(Dry-Run) 검증하라!', badge: 'DRY-RUN', badgeTone: 'blue', lines: ['• [1] 출력 컬럼명(Alias)과 정렬 순서(`ORDER BY`)가 문제 예시 표와 글자 하나까지 일치하는가?', '• [2] NULL 값이 들어왔을 때 `NVL(..., 0)` / `OUTER JOIN` 누락으로 행이 증발하거나 NULL이 찍히지 않는가?', '• [3] 0으로 나누기(`NULLIF(분모, 0)`)와 소수점 반올림(`ROUND(..., 2)`) 조건을 빠뜨리지 않았는가?'] }
              ],
              wires: [
                { id: 'op1', d: 'M 384 142 L 430 142', style: 'ok', label: '1-Pass 전환', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'op1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-9-2-practical-tuning-plan',
        unit: '9-2',
        title: '실기 2유형: 실행계획 분석 → 비효율 원인 진단 & 인덱스/쿼리 튜닝 답안 작성',
        subtitle: '15점 배점의 SQL 튜닝 실기 — 실행통계에서 병목을 적출해 "진단 → 인덱스 → 튜닝 SQL"로 만점 받는 공식',
        tags: [
          { text: '실기 2번 (15점)', tone: 'violet' },
          { text: '튜닝 서술 공식', tone: 'blue' }
        ],
        goals: [
          '실기 2번 문제지(테이블 스키마 · 인덱스 목록 · 원 SQL · ALLSTATS 실행통계)에서 3분 만에 병목 원인을 찾는 독해법 습득',
          '병목 3대 원인(① 비효율 인덱스/랜덤 I/O ② 잘못된 조인 순서·방식 ③ 불필요 소트/반복 스캔)별 정형 처방 매칭',
          '기존 인덱스 변경 vs 신규 인덱스 생성, 힌트 풀세트 작성, 예상 개선 효과를 채점표에 맞춰 서술하는 기술 마스터'
        ],
        legend: [
          { kind: 'bad', label: '병목 적출 (Buffers/A-Rows/Filter)' },
          { kind: 'meta', label: '인덱스 + 조인/소트 처방' },
          { kind: 'ok', label: '만점 튜닝 답안 완성' }
        ],
        steps: [
          {
            short: '실행계획 병목 3대 원인 3분 적출법',
            badge: '진단 루틴',
            badgeTone: 'blue',
            title: '실기 2번 문제지를 받으면 SQL보다 먼저 "실행통계의 Buffers 급증 줄과 Predicate"부터 밑줄 그으세요!',
            body: '<p>실기 2번(15점)은 보통 <b>테이블 건수/크기 + 기존 인덱스 구성 + 느린 SQL + <code>ALLSTATS LAST</code> 실행계획</b>을 제시하고, <b>"① 비효율 원인 분석 ② 최적 인덱스 구성안 ③ 튜닝된 SQL(힌트 포함)"</b>을 요구합니다.</p><p>초보자는 원 SQL만 쳐다보다 시간을 날리지만, 합격자는 <b>실행통계 3곳만 3분 안에 스캔</b>합니다: ① <b><code>Buffers</code>가 갑자기 10,000 이상 폭증한 줄</b> 찾기(자식 Buffers 차감!). ② <b><code>INDEX A-Rows</code> → <code>TABLE A-Rows</code> 급감 + <code>Predicate filter(...)</code></b> 확인(인덱스 컬럼 누락/순서 오류 적발!). ③ <b><code>Starts</code>가 10만인데 <code>NESTED LOOPS</code></b>거나 반대로 <b><code>ROWNUM <= 20</code>인데 <code>HASH JOIN + SORT ORDER BY</code></b>인지 확인(조인 방식·소트 생략 오류 적발!).</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실기 2번 단골 튜닝 시나리오 TOP 5 (이 중 하나가 나옵니다!)',
              text: '1) 결합 인덱스 순서 오류(`(범위, 등치)` → `(등치, 범위)`) + 테이블 필터 컬럼 인덱스 추가\n2) 소량 OLTP 페이징인데 `HASH JOIN + SORT ORDER BY` → `NL + INDEX_DESC + COUNT STOPKEY`로 부분범위처리 복원\n3) 대량 배치인데 `NESTED LOOPS`(Starts 수십만) → `USE_HASH` + 작은 쪽 Build Input 전환\n4) `JOIN + DISTINCT` / `UNION` / 중복 스칼라 서브쿼리 → `EXISTS` / `UNION ALL` / 단일 조인 전환\n5) 좌변 컬럼 가공·묵시적 형변환·인라인 뷰 머징 실패 → 우변 이동 · `NO_MERGE + PUSH_PRED`'
            },
            glossary: [
              {
                term: '실기 2번 문제지 4대 입력 요소',
                easy: '① 테이블/인덱스 정의(PK·인덱스 컬럼 순서·건수) ② 원본 SQL ③ ALLSTATS LAST 실행통계 ④ 제약조건("기존 인덱스 변경 불가/1개만 추가 가능" 등)입니다.',
                analogy: '환자의 기초 건강정보(스키마), 증상(원 SQL), 혈액검사 수치(ALLSTATS), 복용 금지 약물(제약조건) 4가지를 모두 봐야 오진이 없습니다.',
                examTip: '**제약조건("인덱스 추가 불가", "특정 인덱스만 수정 가능", "파티션 키 변경 불가")**을 놓치면 아무리 좋은 답안을 써도 0점 처리되므로 밑줄 3번 그으세요!'
              },
              {
                term: '테이블 액세스 효율 (Index A-Rows vs Table A-Rows)',
                easy: '인덱스에서 뽑은 건수 대비 테이블 필터를 통과해 살아남은 건수의 비율로, 이 비율이 낮을수록(예: 10만 건 읽고 100건 생존 = 0.1%) 심각한 랜덤 I/O 낭비입니다.',
                analogy: '그물로 물고기 10만 마리를 끌어올려 배 위에서 99,900마리를 다시 버리는 낭비입니다. 그물 코(인덱스 컬럼)를 조건에 맞게 좁혀야 합니다.',
                examTip: '테이블 `filter(...)`에 걸린 컬럼을 인덱스 뒤쪽(등치면 앞쪽!)에 추가해 인덱스 단계에서 미리 걸러내는 것이 정석 처방입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1분 차: 문제 제약조건(인덱스 추가 허용 여부 · 바인드/정렬 요구) 체크' },
              { type: 'add', text: '2분 차: Buffers 폭증 구간 · Starts×E-Rows vs A-Rows · Predicate filter 적출' },
              { type: 'add', text: '3분 차: TOP 5 시나리오 중 해당 패턴 매칭 후 인덱스 + 힌트 + SQL 재작성' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《SQL 자격검정 실전문제(노랭이)》 실기 2유형 튜닝 기출 분석',
            hud: [
              { label: '최우선 확인', value: '문제 제약조건 (인덱스 제한)', level: 'bad' },
              { label: '1차 병목 탐지', value: 'Buffers 급증 + filter(...)', level: 'warn' },
              { label: '2차 병목 탐지', value: 'Starts 과다 / SORT 여부', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'st1', x: 24, y: 45, w: 175, h: 195, tone: 'red', pulse: true, title: '1. 제약조건 스캔', sub: '가장 먼저 밑줄 3번!', badge: '1분', badgeTone: 'red', lines: ['• 인덱스 신규 생성 OK?', '• 기존 인덱스 변경만?', '• 부분범위(페이징) 여부', '• 결과 순서 동일 필수?'] },
                { id: 'st2', x: 222, y: 45, w: 175, h: 195, tone: 'amber', title: '2. Buffers & Predicate', sub: '진짜 범인 줄 적출', badge: '2분', badgeTone: 'amber', lines: ['• Buffers 최대 상승 줄', '• Index→Table A-Rows 급감', '• filter(...) 컬럼 확인', '• 좌변 가공/형변환 체크'] },
                { id: 'st3', x: 420, y: 45, w: 175, h: 195, tone: 'violet', title: '3. 조인 & 소트 진단', sub: 'Starts · 조인방식 · SORT', badge: '3분', badgeTone: 'violet', lines: ['• 대량 NL(Starts↑) → Hash', '• 소량/TopN Hash → NL', '• SORT ORDER BY → NOSORT', '• 스칼라/DISTINCT → EXISTS'] },
                { id: 'st4', x: 618, y: 45, w: 174, h: 195, tone: 'green', pulse: true, title: '4. 4단 만점 서술', sub: '채점표 키워드 100% 적중', badge: '완성', badgeTone: 'green', lines: ['• ① 문제 원인 (수치 인용)', '• ② 최적 인덱스 구성안', '• ③ 힌트 포함 튜닝 SQL', '• ④ 예상 실행계획 변화'] },
                { id: 'bot', x: 24, y: 272, w: 768, h: 118, tone: 'sand', title: '실기 2번 인덱스 설계 시 절대 놓치지 말아야 할 황금 균형', sub: '새 인덱스를 남발하지 말고, 기존 인덱스의 컬럼 순서 변경·추가로 기존 쿼리까지 호환되는지 점검!', badge: 'PRO TIP', badgeTone: 'blue', lines: ['• 기존 인덱스 `(A, B)`가 있는데 새 쿼리가 `WHERE A = :1 AND C = :2 ORDER BY B`라면? → 새 인덱스 추가보다 `(A, C, B)` 변경 시 기존 `A` 단독 쿼리 호환 여부까지 코멘트!', '• 단, 문제에서 "신규 인덱스 1개 생성 가능"이라고 명시하면 이 쿼리에 100% 최적화된 `[등치(=) + 정렬/범위 + 커버링]` 인덱스를 깔끔히 제시!'] }
              ],
              wires: [
                { id: 'tu1', d: 'M 199 142 L 222 142', style: 'normal' },
                { id: 'tu2', d: 'M 397 142 L 420 142', style: 'warn' },
                { id: 'tu3', d: 'M 595 142 L 618 142', style: 'ok' }
              ],
              packets: [
                { wire: 'tu1', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'tu2', kind: 'warn', count: 1, speed: 0.45 },
                { wire: 'tu3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '인덱스 · 힌트 · 튜닝 SQL 답안 작성 공식',
            badge: '15점 만점 템플릿',
            badgeTone: 'green',
            title: '채점위원이 10초 만에 15점 만점을 주는 4단 답안 구조로 깔끔하게 적어 내려가세요!',
            body: '<p>실기 2번은 서술형이므로, 머릿속으로 완벽히 튜닝했더라도 <b>채점 기준표의 핵심 키워드</b>를 빠뜨리면 부분 감점을 당합니다. 반드시 아래 <b>4단 표준 템플릿</b>으로 답안지를 구성하세요:</p><p><b>[1. 비효율 원인 진단]</b> 실행계획의 구체적 수치(예: "ORD_X1 인덱스 스캔 후 95,000건 랜덤 액세스 발생, STATUS 필터링으로 99.8% 폐기, Buffers 84,500")를 2~3줄로 짚습니다. <b>[2. 인덱스 재설계안]</b> <code>CREATE INDEX ord_x2 ON ord (status, ord_dt, cust_id);</code>처럼 <b>정확한 테이블명·컬럼 순서</b>와 설계 근거(등치 선행 · 소트 생략)를 명시합니다. <b>[3. 튜닝 SQL]</b> <code>/*+ LEADING(...) USE_NL/USE_HASH(...) INDEX(...) */</code> <b>힌트 풀세트</b>와 리팩토링 SQL을 작성합니다. <b>[4. 기대 효과]</b> "랜덤 액세스 95,000→120회 축소, SORT ORDER BY 소멸 및 COUNT STOPKEY 달성"으로 마무리합니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실기 답안 작성 시 힌트 표기 디테일 (감점 원천 차단)',
              text: '1) 테이블 별칭(Alias)과 힌트 인자 100% 일치 확인 (`FROM orders o` → `INDEX(o ord_x2)`)\n2) 힌트 내 콤마 금지 (`LEADING(c o)`, 공백 구분)\n3) `INDEX_DESC`로 역방향 소트 생략 시에도 **ORDER BY 절은 지우지 말고 반드시 유지**하세요! (옵티마이저가 인덱스를 탈 때는 소트를 자동 생략하고, 혹시 계획이 바뀌어도 결과 정렬 정합성을 보장합니다!)'
            },
            glossary: [
              {
                term: 'ORDER BY 유지 원칙 (INDEX_DESC 튜닝 시)',
                easy: '`INDEX_DESC` 힌트로 소트 생략을 유도했더라도, SQL 문장의 `ORDER BY` 절을 지우지 않고 그대로 두어야 하는 실무·시험 철칙입니다.',
                analogy: '내비게이션이 알아서 지름길(인덱스)로 가주더라도, 목적지 주소(ORDER BY)는 지우지 않고 남겨둬야 혹시 우회해도 목적지가 보장되는 원리입니다.',
                examTip: '`ORDER BY`를 지워버리면 NLJ Batching이나 인덱스 변경 시 정렬 순서가 깨져 **정합성 오류(치명적 감점)**가 됩니다!'
              },
              {
                term: '실행계획 변화 서술 (Before → After)',
                easy: '튜닝 전의 `TABLE ACCESS FULL` / `SORT ORDER BY` / `NESTED LOOPS(대량)`가 튜닝 후 어떤 오퍼레이션으로 바뀌는지 대조 서술하는 항목입니다.',
                analogy: '수술 전후 X-ray 사진을 나란히 붙여 개선 결과를 한눈에 증명하는 최종 소견서입니다.',
                examTip: '구체적인 오퍼레이션 이름(`COUNT STOPKEY`, `HASH JOIN`, `VIEW PUSHED PREDICATE`, `INDEX RANGE SCAN DESCENDING`)을 적으면 채점 신뢰도가 급상승합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '4단 구조: ① 수치 기반 원인 진단 → ② 인덱스 정의(컬럼순서) → ③ 힌트 풀세트 SQL → ④ 실행계획 변화' },
              { type: 'add', text: '정합성 철칙: INDEX_DESC 사용 시에도 ORDER BY 절 유지 · 원 쿼리와 100% 동일 결과 보장' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 실전 튜닝 사례 & SQLP 실기 채점 구조',
            hud: [
              { label: '답안 구조', value: '원인 → 인덱스 → SQL → 효과', level: 'good' },
              { label: '힌트 필수세트', value: 'LEADING + USE_* + INDEX', level: 'good' },
              { label: '정렬 안전장치', value: 'ORDER BY 절 삭제 금지!', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'b1', x: 24, y: 45, w: 360, h: 155, tone: 'blue', title: '[1] 비효율 원인 진단 (2~3줄)', sub: '실행통계 수치 근거 제시', badge: 'STEP 1', badgeTone: 'blue', lines: ['• Buffers 폭증 지점 및 A-Rows 급감 명시', '• Predicate의 filter/좌변가공 지적', '• 잘못된 조인방식/소트 발생 원인 요약'] },
                { id: 'b2', x: 430, y: 45, w: 360, h: 155, tone: 'violet', title: '[2] 최적 인덱스 구성안', sub: '컬럼 순서 + 설계 이유', badge: 'STEP 2', badgeTone: 'violet', lines: ['• `CREATE INDEX idx ON tbl (등치, 범위/정렬)`', '• 등치(`=`) 선행 → 액세스 조건화', '• 정렬 컬럼 포함 → NOSORT · STOPKEY'] },
                { id: 'b3', x: 24, y: 235, w: 360, h: 155, tone: 'green', pulse: true, title: '[3] 튜닝 SQL (힌트 풀세트)', sub: '결과 정합성 100% 동일 검증', badge: 'STEP 3', badgeTone: 'green', lines: ['• `/*+ LEADING(a b) USE_NL(b) INDEX(...) */`', '• Alias 일치 · 콤마 없음 재확인', '• ORDER BY 유지 · 바인드 변수 유지'] },
                { id: 'b4', x: 430, y: 235, w: 360, h: 155, tone: 'amber', title: '[4] 기대 효과 & 실행계획 변화', sub: 'Before → After 명확 대비', badge: 'STEP 4', badgeTone: 'amber', lines: ['• Buffers / 랜덤 액세스 대폭 절감', '• `SORT ORDER BY` 소멸 → `COUNT STOPKEY`', '• 대량 `NESTED LOOPS` → `HASH JOIN`'] }
              ],
              wires: [
                { id: 'tm1', d: 'M 384 122 L 430 122', style: 'ok' },
                { id: 'tm2', d: 'M 610 200 L 204 235', style: 'ok' },
                { id: 'tm3', d: 'M 384 312 L 430 312', style: 'ok' }
              ],
              packets: [
                { wire: 'tm1', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'tm2', kind: 'meta', count: 1, speed: 0.45 },
                { wire: 'tm3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-9-3-scoring-checklist',
        unit: '9-3',
        title: '실전 기출 패턴별 감점 방지 체크리스트: 부분점수까지 싹쓸이하는 답안 기술',
        subtitle: '다 풀고도 아깝게 72~74점으로 낙방하는 수험생들의 단골 감점 실수 10선과 완벽 방어 체크리스트',
        tags: [
          { text: '감점 방지', tone: 'sand' },
          { text: '합격 마무리', tone: 'mint' }
        ],
        goals: [
          'SQLP 실기에서 가장 많은 감점을 부르는 치명적 실수 6종(NULL 누락 · 힌트 오타 · 결과 변경 · 비효율 재스캔 등) 차단',
          '답안 작성 도중 시간이 부족할 때도 핵심 부분점수를 최대한 확보하는 구조화 작성 기술 습득',
          '시험지 여백을 활용한 데이터 시뮬레이션(Dry-Run) 검산법 숙달'
        ],
        legend: [
          { kind: 'bad', label: '치명적 감점 함정' },
          { kind: 'ok', label: '0점 감점 방어 완료' },
          { kind: 'meta', label: '부분점수 확보 전략' }
        ],
        steps: [
          {
            short: '실기 최빈출 감점 함정 6대장',
            badge: '74점 낙방 방지',
            badgeTone: 'red',
            title: '튜닝하겠다고 원 쿼리와 "다른 결과"가 나오게 고치면 그 순간 0점입니다 — 정합성이 1순위입니다!',
            body: '<p>SQLP 합격선(75점) 바로 아래 72~74점에서 고배를 마시는 가장 억울한 이유는 몰라서가 아니라 <b>사소한 감점 실수</b> 때문입니다. 채점 시 가장 치명적인 6대 함정을 시험장 들어가기 전 반드시 머리에 박아두세요:</p><p>① <b>결과 불일치(가장 치명적!)</b>: <code>UNION → UNION ALL</code> 시 중복 가능성을 안 걸러내거나, <code>LEFT OUTER JOIN</code> 우측 조건을 WHERE로 옮겨 행이 누락되는 실수. ② <b>NULL 처리 누락</b>: <code>NOT IN</code>에 NULL 방어 안 함, <code>NVL</code>/<code>LNNVL</code> 누락, <code>COUNT(col)</code> vs <code>COUNT(*)</code> 혼동. ③ <b>힌트 문법 오류</b>: 별칭 미사용, 콤마 오타, <code>LEADING</code> 없는 단독 <code>USE_NL</code>. ④ <b>인덱스 제약 위반</b>: "기존 인덱스 유지" 조건 무시. ⑤ <b>소트 생략 시 <code>ORDER BY</code> 삭제</b>. ⑥ <b>바인드 변수(:1)를 임의 상수로 바꿔 적기</b>!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '절대 철칙: "성능(튜닝)보다 정합성(동일한 결과)이 우선이다!"',
              text: '아무리 Buffers를 100만에서 10으로 줄였어도, NULL 행 1건이 빠지거나 중복 행 1건이 더 나오는 SQL은 튜닝 실패(대폭 감점)입니다. 리팩토링 직후 반드시 **NULL 케이스 · 중복 케이스 · 0건 케이스** 3가지를 10초씩 머릿속으로 대입해 보세요!'
            },
            glossary: [
              {
                term: '튜닝 등가성 (Semantic Equivalence)',
                easy: '튜닝 전 원본 SQL과 튜닝 후 SQL이 어떤 데이터(NULL · 중복 · 빈 집합 · 동점)가 들어와도 100% 동일한 결과 집합을 반환해야 하는 절대 조건입니다.',
                analogy: '수술로 체력을 10배 높였더라도 본래 신체 기능 하나가 빠지면 실패인 것처럼, 결과 100% 동일성이 튜닝의 대전제입니다.',
                examTip: '특히 `OUTER JOIN`, `NULL`, `DISTINCT → EXISTS`, `UNION → UNION ALL + LNNVL` 변환 시 등가성이 깨지기 쉬우니 집중 검산하세요.'
              },
              {
                term: '바인드 변수 & 데이터 타입 보존',
                easy: '원본 SQL에 주어진 바인드 변수명(`:ord_dt`, `:cust_id`)과 컬럼 타입(문자 날짜 `\'20250101\'` vs DATE 타입)을 임의로 바꾸지 않고 그대로 유지하는 원칙입니다.',
                analogy: '클라이언트 앱이 넘겨주는 인터페이스 규격(파라미터 이름과 타입)을 DB 튜너가 마음대로 바꿔버리면 앱이 에러 나는 것과 같습니다.',
                examTip: '문자열 날짜(`VARCHAR2(8)`)에 `DATE` 연산(`+ 1`)을 쓰거나 반대로 `DATE` 컬럼에 `LIKE \'2025%\'`를 쓰는 타입 실수를 조심하세요!'
              }
            ],
            changes: [
              { type: 'del', text: '6대 감점 함정: 결과 불일치 · NULL 미처리 · 힌트 오타 · 제약 위반 · ORDER BY 삭제 · 타입 오류' },
              { type: 'add', text: '제출 전 3중 검산: NULL / 중복 / 0건(경계값) 대입으로 등가성 100% 보증' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA SQLP 실기 채점 유의사항 및 합격자 오답노트 분석',
            hud: [
              { label: '최우선 원칙', value: '결과 100% 등가성 보증', level: 'bad' },
              { label: '3대 경계값 검산', value: 'NULL · 중복 · 0건', level: 'good' },
              { label: '타입 실수 주의', value: 'VARCHAR2 날짜 vs DATE', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 42, w: 235, h: 155, tone: 'red', title: '함정 1: 결과 등가성 파괴', sub: '가장 치명적 대폭 감점', badge: 'CRITICAL', badgeTone: 'red', lines: ['• UNION → UNION ALL 시 중복!', '• OUTER 조건 WHERE 이동', '• 1:M 조인 시 합계 뻥튀기'] },
                { id: 'c2', x: 292, y: 42, w: 235, h: 155, tone: 'red', title: '함정 2: NULL · 타입 실수', sub: '3치 논리 & 날짜 타입', badge: 'NULL TRAP', badgeTone: 'red', lines: ['• NOT IN + NULL (0건!)', '• LNNVL 없이 != 사용', '• VARCHAR2 날짜에 +1 연산'] },
                { id: 'c3', x: 560, y: 42, w: 232, h: 155, tone: 'amber', title: '함정 3: 힌트 무시 오타', sub: '별칭 · 콤마 · 단독 힌트', badge: 'SYNTAX', badgeTone: 'amber', lines: ['• Alias 무시하고 테이블명 기재', '• LEADING(a, b) 콤마 실수', '• LEADING 없이 USE_NL만 기재'] },
                { id: 'c4', x: 24, y: 232, w: 362, h: 155, tone: 'amber', title: '함정 4~5: 제약 무시 & ORDER BY 삭제', sub: '문제 조건 미준수 감점', badge: 'RULE CHECK', badgeTone: 'amber', lines: ['• "인덱스 생성 불가"인데 CREATE INDEX 작성', '• INDEX_DESC 튜닝 후 ORDER BY 절 삭제', '• 바인드 변수(:1)를 임의 리터럴로 변경'] },
                { id: 'ok', x: 430, y: 232, w: 362, h: 155, tone: 'green', pulse: true, title: '감점 0점 방어 5초 최종 체크리스트', sub: '답안지 덮기 전 마지막 확인', badge: 'FINAL CHECK', badgeTone: 'green', lines: ['• [✓] 스키마 컬럼명 · 별칭 철자 100% 일치', '• [✓] NULL / 0건 / 동점자 대입 검증 완료', '• [✓] 1-Pass 스캔 · 힌트 풀세트 확인', '• [✓] 문제 제약조건 및 출력 정렬 순서 일치'] }
              ],
              wires: [
                { id: 'ck1', d: 'M 386 309 L 430 309', style: 'ok', label: '최종 검산', labelX: 408, labelY: 294 }
              ],
              packets: [
                { wire: 'ck1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '부분점수 극대화 & 백지 방지 전략',
            badge: '생존 & 고득점',
            badgeTone: 'green',
            title: '완벽한 정답이 안 떠올라도 절대 백지로 내지 마세요 — 구조화된 논리만 적어도 8~10점을 건집니다!',
            body: '<p>SQLP 실기는 객관식(O/X)과 달리 <b>항목별 부분점수</b>가 세분화되어 채점됩니다. 만약 시험장에서 실기 1번이나 2번이 너무 어렵고 시간이 15분밖에 남지 않았더라도, <b>절대 포기하지 말고 채점 요소별로 최대한 점수를 긁어모아야</b> 합니다.</p><p>① <b>실기 1번 생존 전략</b>: 1-Pass가 당장 안 떠오르면 차라리 <b>정확한 결과가 나오는 2-Pass SQL(CTE `WITH` 절로 단계별 분해)</b>이라도 완벽히 적으세요! 결과 정확성 배점이 훨씬 크고, `WITH` 절로 중간 단계(Step 1 → Step 2 → Step 3)를 나누어 적으면 가독성이 높아 부분점수를 극대화할 수 있습니다. ② <b>실기 2번 생존 전략</b>: SQL 튜닝이 헷갈려도 <b>① 실행계획의 Buffers/filter 병목 원인 ② 올바른 결합 인덱스 설계안 ③ 적용해야 할 조인 방식/힌트 방향</b>을 항목별로 명확히 적으면 최소 60~70% 이상의 부분점수를 확보합니다!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'WITH 절(CTE)은 실기 1번의 최고 가독성 무기!',
              text: '3중·4중 인라인 뷰를 중첩해 쓰면 괄호 짝이 틀리거나 수정할 때 답안지가 엉망이 됩니다. `WITH step1 AS (...), step2 AS (...) SELECT ... FROM step2` 형태로 작성하면 **머릿속 로직이 위에서 아래로 깔끔히 정리**되고, 채점위원도 한눈에 의도를 파악해 고득점을 줍니다!'
            },
            glossary: [
              {
                term: 'CTE (Common Table Expression · WITH 절)',
                easy: '쿼리 상단에 `WITH 이름 AS (SELECT ...)` 형태로 중간 결과 집합을 이름 붙여 정의하고 본 쿼리에서 테이블처럼 참조하는 표준 SQL 구문입니다.',
                analogy: '긴 수학 증명을 한 줄에 괄호 5겹으로 우겨넣는 대신, "보조정리 1 → 보조정리 2 → 최종 결론"으로 단락을 나눠 쓰는 방식입니다.',
                examTip: 'Oracle에서 CTE가 2번 이상 참조되면 Temp 테이블로 자동 구체화(Materialize)될 수 있으며, `/*+ INLINE */` / `/*+ MATERIALIZE */` 힌트로 제어 가능합니다.'
              },
              {
                term: '가독성 인덴트 & 답안지 작성 요령',
                easy: '실기 답안지는 연필/샤프가 아닌 검정 볼펜 작성이 원칙이므로, 문제지 여백에 초안을 100% 완성·검산한 뒤 답안지에 깔끔히 옮겨 적는 전략입니다.',
                analogy: '건축 설계도를 바로 잉크로 그리지 않고 연습지에 스케치와 치수 검산을 끝낸 뒤 정서하는 것과 같습니다.',
                examTip: '볼펜 오기 시 수정테이프 사용 가능 여부를 당일 감독관 안내에 맞춰 확인하고, 두 줄 긋기 정정 시 글자가 겹치지 않게 줄 간격을 넉넉히 쓰세요.'
              }
            ],
            changes: [
              { type: 'add', text: '실기 1번: WITH 절(CTE)로 단계별 가독성 극대화 + 결과 정확성 최우선 확보' },
              { type: 'add', text: '실기 2번: 원인 진단 · 인덱스 구성안 · 힌트/SQL · 기대효과 4개 블록 분리 기재' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 국가공인 SQLP 수험자 유의사항 및 실기 답안 작성 전략',
            hud: [
              { label: '실기 1번 무기', value: 'WITH 절(CTE) 단계 분해', level: 'good' },
              { label: '작성 순서', value: '여백 초안·검산 → 정서', level: 'good' },
              { label: '최악의 선택', value: '백지 제출 (부분점수 0)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'w1', x: 24, y: 45, w: 235, h: 195, tone: 'blue', title: '1. 문제지 여백 초안 (20분)', sub: 'WITH 절로 뼈대 작성 + Dry-Run', badge: 'DRAFT', badgeTone: 'blue', lines: ['• 입출력 샘플 데이터 3행 대입', '• NULL · 동점 · 경계값 검증', '• 컬럼명 · 정렬순서 일치 확인', '• 1-Pass 개선 가능성 1회 점검'] },
                { id: 'w2', x: 292, y: 45, w: 235, h: 195, tone: 'green', pulse: true, title: '2. 답안지 구조화 정서 (15분)', sub: '채점위원이 읽기 편한 포맷', badge: 'WRITE', badgeTone: 'green', lines: ['• 줄바꿈·들여쓰기 깔끔히 유지', '• 2번은 [원인/인덱스/SQL/효과]', '  4개 번호를 달아 명확히 구분', '• 핵심 힌트·인덱스 컬럼 또렷이'] },
                { id: 'w3', x: 560, y: 45, w: 232, h: 195, tone: 'violet', title: '3. 부분점수 채점 비중 (추정)', sub: '15점 만점의 항목별 배분 감각', badge: 'SCORING', badgeTone: 'violet', lines: ['• 1번: 결과정확성(약 10점)', '       + I/O효율·가독성(5점)', '• 2번: 원인진단(3~4점)', '       + 인덱스설계(4~5점)', '       + 튜닝SQL·힌트(6~7점)'] },
                { id: 'go', x: 24, y: 272, w: 768, h: 118, tone: 'sand', title: '합격 마인드셋: "필기 56~60점 + 실기 20~24점 = 80점+ 안정 합격!"', sub: '실기 2문항 중 1문항을 완벽히(13~15점), 나머지 1문항을 부분점수(8~10점)만 받아도 21~25점!', badge: 'TARGET 80+', badgeTone: 'green', lines: ['• 객관식 70점 중 57점(81%) + 실기 30점 중 22점(73%) = **총 79점 (안정적 SQLP 합격!)**', '• 다음 마지막 유닛(9-4)에서 실전과 똑같은 모의 실기 1번·2번 전체 풀이를 함께 완주합니다!'] }
              ],
              wires: [
                { id: 'ps1', d: 'M 259 142 L 292 142', style: 'ok', label: '검산 후', labelX: 275, labelY: 126 },
                { id: 'ps2', d: 'M 527 142 L 560 142', style: 'normal', label: '채점', labelX: 543, labelY: 126 }
              ],
              packets: [
                { wire: 'ps1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'ps2', kind: 'data', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-9-4-final-mock-walkthrough',
        unit: '9-4',
        title: '최종 모의 실기 워크스루: 180분 실전 시뮬레이션 & 75점 돌파 완성',
        subtitle: '지금까지 배운 10개 스테이지 모든 무기를 총동원해 실기 1번(연속 이력 1-Pass)과 실기 2번(12초→0.08초 튜닝)을 완결합니다',
        tags: [
          { text: '최종 모의실기', tone: 'violet' },
          { text: '마스터 완주', tone: 'mint' }
        ],
        goals: [
          '모의 실기 1번(월별 고객 등급 연속 유지 구간 및 최고 유지 기간 집계)을 1-Pass 윈도우 SQL로 완벽 풀이',
          '모의 실기 2번(대용량 주문·상품 조인 + 최신 20건 페이징 12초 → 0.08초)을 4단 만점 답안으로 완벽 풀이',
          'SQLP 전 과정(10모듈 · 40유닛)의 지식 지도를 하나로 통합해 시험장 75점+ 합격을 확신'
        ],
        legend: [
          { kind: 'data', label: '모의 실기 1번 (1-Pass SQL)' },
          { kind: 'ok', label: '모의 실기 2번 (150배 가속 튜닝)' },
          { kind: 'meta', label: '최종 SQLP 합격 완성' }
        ],
        steps: [
          {
            short: '모의 실기 1번 완벽 풀이 (15점)',
            badge: '실전 워크스루 1',
            badgeTone: 'blue',
            title: '[실기 1번] 고객별 월 등급 이력에서 "연속 유지 구간별 시작월·종료월·유지개월수"를 1-Pass로 뽑아라!',
            body: '<p><b>[문제 요건]</b> <code>CUST_GRADE_HIST(cust_id, ym, grade)</code> 테이블(고객당 월 1건, 빠진 월 없음)에서 각 고객의 등급이 끊기지 않고 연속 유지된 구간마다 <code>cust_id, grade, start_ym, end_ym, keep_months</code>를 출력하되, <b>유지 개월 수가 2개월 이상인 구간만</b> <code>cust_id, start_ym</code> 순으로 출력하라. (테이블은 <b>1회만 스캔</b>할 것!)</p><p><b>[15점 만점 풀이]</b> ① <code>WITH t1 AS (SELECT cust_id, ym, grade, CASE WHEN LAG(grade) OVER (PARTITION BY cust_id ORDER BY ym) = grade THEN 0 ELSE 1 END AS chg FROM cust_grade_hist)</code> ② <code>t2 AS (SELECT cust_id, ym, grade, SUM(chg) OVER (PARTITION BY cust_id ORDER BY ym ROWS UNBOUNDED PRECEDING) AS grp FROM t1)</code> ③ <code>SELECT cust_id, grade, MIN(ym) start_ym, MAX(ym) end_ym, COUNT(*) keep_months FROM t2 GROUP BY cust_id, grp, grade HAVING COUNT(*) >= 2 ORDER BY cust_id, start_ym;</code>!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '만점 포인트 3가지 확인 (우리가 배운 Stage 2 + Stage 9 총결산!)',
              text: '1) 테이블 `cust_grade_hist`를 **정확히 1번(1-Pass)**만 스캔!\n2) 누적합에 `ROWS UNBOUNDED PRECEDING`을 명시해 `RANGE` 동점 합산 함정 차단!\n3) `GROUP BY cust_id, grp, grade` + `HAVING COUNT(*) >= 2` + 문제 요구 정렬 `ORDER BY cust_id, start_ym` 100% 일치!'
            },
            glossary: [
              {
                term: 'HAVING COUNT(*) >= 2 (구간 필터링)',
                easy: '연속 구간을 `GROUP BY`로 묶은 뒤, 유지 개월 수(구간 내 행 수)가 2개월 이상인 구간만 깔끔하게 걸러내는 표준 집계 필터입니다.',
                analogy: '연속 출석 구간을 다 묶어둔 뒤 "2일 이상 연속 출석한 기록만 시상 대상"으로 추려내는 마무리 조건입니다.',
                examTip: '만약 중간에 빠진 월(Gap)이 존재할 수 있는 심화 문제라면, `LAG(ym)`과 현재 `ym`이 정확히 1개월 차이(`ADD_MONTHS(TO_DATE(prev_ym,\'YYYYMM\'), 1) = TO_DATE(ym,\'YYYYMM\')`)인지까지 `chg` 조건에 추가합니다!'
              },
              {
                term: 'LAG() 첫 행 NULL 처리 검증',
                easy: '파티션의 첫 번째 행은 `LAG(grade)`가 `NULL`이므로 `NULL = grade`는 UNKNOWN(거짓)이 되어 `ELSE 1`로 정확히 `chg = 1`이 부여됩니다.',
                analogy: '첫 달은 비교할 전달이 없으므로 무조건 새 구간의 시작(1번 깃발)으로 자동 출발하게 설계된 깔끔한 조건식입니다.',
                examTip: '만약 `grade` 컬럼 자체에 NULL이 들어올 수 있다면 `CASE WHEN grade IS NOT NULL AND ...` 또는 `DECODE(LAG(grade), grade, 0, 1)`(Oracle DECODE는 NULL=NULL을 참으로 취급!)로 방어할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 't1(LAG 변화 플래그 0/1) → t2(ROWS 누적 SUM 그룹키) → GROUP BY + HAVING >= 2' },
              { type: 'add', text: '단일 테이블 1-Pass 스캔 · 0% 중복/누락 · 15점 만점 SQL 완성' }
            ],
            paper: '<b>실전 워크스루:</b> SQLP 실기 1유형 대표 기출 변형 (연속 구간 병합 1-Pass 표준 답안)',
            hud: [
              { label: '스캔 횟수', value: '1회 (1-Pass 완벽 달성)', level: 'good' },
              { label: '핵심 무기', value: 'LAG + SUM(ROWS) + HAVING', level: 'good' },
              { label: '예상 득점', value: '15 / 15점 만점!', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 45, w: 235, h: 195, tone: 'blue', title: 'Step 1 (WITH t1): 변화 감지', sub: 'LAG(grade) 비교 → chg(0/1)', badge: '1-PASS SCAN', badgeTone: 'blue', lines: ['• C1 | 2501 | VIP  → chg=1', '• C1 | 2502 | VIP  → chg=0', '• C1 | 2503 | GOLD → chg=1', '• C1 | 2504 | VIP  → chg=1', '• C1 | 2505 | VIP  → chg=0'] },
                { id: 'm2', x: 292, y: 45, w: 235, h: 195, tone: 'violet', pulse: true, title: 'Step 2 (WITH t2): 그룹키 생성', sub: 'SUM(chg) OVER(... ROWS ...)', badge: 'ISLAND ID', badgeTone: 'violet', lines: ['• 2501 | VIP  → grp = 1', '• 2502 | VIP  → grp = 1', '• 2503 | GOLD → grp = 2', '• 2504 | VIP  → grp = 3', '• 2505 | VIP  → grp = 3'] },
                { id: 'm3', x: 560, y: 45, w: 232, h: 195, tone: 'green', pulse: true, title: 'Step 3: 최종 출력 (HAVING >=2)', sub: 'GROUP BY cust_id, grp, grade', badge: '15점 만점!', badgeTone: 'green', lines: ['• C1 | VIP | 2501~2502 | 2개월', '• (grp 2 GOLD 1개월 → 탈락!)', '• C1 | VIP | 2504~2505 | 2개월', '• ORDER BY cust_id, start_ym'] },
                { id: 'ext', x: 24, y: 272, w: 768, h: 118, tone: 'sand', title: '변형 출제 대비: "중간에 빠진 월(Gap)이 있을 때" 1줄 업그레이드!', sub: '등급이 같아도 중간에 1개월 비었으면 새 구간으로 끊어야 할 때', badge: 'UPGRADE', badgeTone: 'amber', lines: ['• `CASE WHEN LAG(grade) OVER(...) = grade AND MONTHS_BETWEEN(TO_DATE(ym,\'YYYYMM\'), TO_DATE(LAG(ym) OVER(...),\'YYYYMM\')) = 1 THEN 0 ELSE 1 END`', '• 이 1줄만 기억하면 "등급 연속 + 날짜 연속" 어떤 변형 문제가 나와도 10분 만에 만점 작성 가능!'] }
              ],
              wires: [
                { id: 'mw1', d: 'M 259 142 L 292 142', style: 'normal' },
                { id: 'mw2', d: 'M 527 142 L 560 142', style: 'ok' }
              ],
              packets: [
                { wire: 'mw1', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'mw2', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '모의 실기 2번 완벽 풀이 (15점)',
            badge: '실전 워크스루 2',
            badgeTone: 'green',
            title: '[실기 2번] 1,000만 건 주문의 최근 완료 20건 조회가 12초! → 0.08초(Buffers 145,000 → 85)로 박살 내라!',
            body: '<p><b>[문제 상황]</b> <code>ORDERS(1,000만건)</code> + <code>PRODUCT(5만건)</code> 조인 후 <code>WHERE o.status = \'PAID\' AND o.ord_dt >= \'20250101\' AND p.cat_cd = \'ELEC\' ORDER BY o.ord_dt DESC, o.ord_id DESC</code> 상위 20건 조회. 기존 인덱스 <code>ORD_X1(ord_dt)</code>로 1월 이후 300만 건을 랜덤 액세스(Buffers 145,000) → <code>HASH JOIN</code> → 전체 <code>SORT ORDER BY</code>로 12초 소요! (제약: <code>ORDERS</code>에 신규 인덱스 1개 생성 가능)</p><p><b>[15점 만점 4단 답안]</b> ① <b>원인</b>: <code>ORD_X1(ord_dt)</code>에 <code>status</code> 없어 300만 건 테이블 랜덤 I/O 후 폐기 + 전체 조인/소트로 부분범위처리 불가. ② <b>인덱스 설계</b>: <code>CREATE INDEX ord_x2 ON orders (status, ord_dt, ord_id, prod_id);</code> (등치 <code>status</code> 선행 + 정렬 <code>ord_dt, ord_id</code>로 <b>소트 생략</b> + <code>prod_id</code> 포함으로 상품 조인 전 필터 효율화!). ③ <b>튜닝 SQL</b>: <code>SELECT * FROM (SELECT /*+ LEADING(o p) USE_NL(p) INDEX_DESC(o ord_x2) INDEX(p prod_pk) */ o.ord_id, o.ord_dt, p.prod_name FROM orders o, product p WHERE o.status = \'PAID\' AND o.ord_dt >= \'20250101\' AND p.prod_id = o.prod_id AND p.cat_cd = \'ELEC\' ORDER BY o.ord_dt DESC, o.ord_id DESC) WHERE ROWNUM <= 20;</code> ④ <b>기대 효과</b>: <code>INDEX RANGE SCAN DESCENDING</code>으로 소트 소멸 + <code>NL 조인</code>으로 <b><code>COUNT STOPKEY</code> 20건 부분범위처리</b> 달성 → Buffers <b>145,000 → ~85 (99.9%↓), 12초 → 0.08초!</b></p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '축하합니다! SQLP 10모듈 · 40유닛 마스터 코스를 완주했습니다!',
              text: '이제 Stage 0의 DB 엔진부터 Stage 9의 실기 30점 워크스루까지 모든 퍼즐이 하나로 연결되었습니다. 상단 **SQLP 실시간 실험실(3 Labs)**에서 조인 I/O · 결합 인덱스 CF · 손익분기점을 직접 실험해 보며 감각을 완성하세요!'
            },
            glossary: [
              {
                term: '부분범위처리 복원 튜닝 공식',
                easy: '`HASH JOIN + SORT ORDER BY`로 전체를 다 읽고 정렬하던 Top-N/페이징 쿼리를 `INDEX_DESC(NOSORT) + NL JOIN + COUNT STOPKEY`로 전환해 앞 20건만 읽고 끝내는 최강 튜닝입니다.',
                analogy: '전교생 1만 명의 성적을 다 합산·정렬해 1~20등을 뽑던 방식에서, 이미 등수순으로 선 줄의 맨 앞 20명만 호명하고 끝내는 방식으로 바꾸는 것입니다.',
                examTip: '단, `p.cat_cd = \'ELEC\'` 조건을 만족하는 상품 비율이 극도로 낮으면(예: 0.01%) 20건을 채울 때까지 한참 뒤져야 하므로, 이때는 `PRODUCT`를 먼저 드라이빙하는 대안도 함께 고려할 줄 알아야 진정한 SQLP 마스터입니다!'
              },
              {
                term: 'Buffers 99.9% 절감의 3박자 시너지',
                easy: '① 등치(`status`) 선행 인덱스(Stage 3) ② 소트 생략 `INDEX_DESC`(Stage 6) ③ `NL Join + COUNT STOPKEY` 부분범위처리(Stage 4·5) 3가지가 결합된 결과입니다.',
                analogy: '좋은 지도(인덱스) + 지름길(NOSORT) + 앞 20곳만 방문(STOPKEY)이 합쳐져 12초 작업을 0.08초로 단축한 종합 예술입니다.',
                examTip: 'SQLP 실기 2유형의 절반 이상이 바로 이 "결합 인덱스 재설계 + 소트 생략 + NL 부분범위처리(또는 대량 Hash 전환)" 조합에서 출제됩니다!'
              }
            ],
            changes: [
              { type: 'del', text: 'Before: ORD_X1(ord_dt) 300만 랜덤 I/O + HASH JOIN + SORT ORDER BY (Buffers 145,000 / 12.0초)' },
              { type: 'add', text: 'After: ORD_X2(status, ord_dt, ord_id) + INDEX_DESC + NL + COUNT STOPKEY (Buffers ~85 / 0.08초!)' }
            ],
            paper: '<b>실전 워크스루:</b> SQLP 실기 2유형 대표 기출 변형 (부분범위처리 + 소트 생략 150배 가속 튜닝)',
            hud: [
              { label: 'Buffers 개선', value: '145,000 → ~85 (99.9%↓)', level: 'good' },
              { label: '응답 시간', value: '12.0초 → 0.08초 (150×)', level: 'good' },
              { label: '코스 완주', value: 'SQLP 40유닛 마스터 완료!', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bf', x: 24, y: 45, w: 360, h: 195, tone: 'red', pulse: 'bad', title: 'BEFORE (12.0초 · Buffers 145,000)', sub: '전체 300만 건 스캔 → 해시 → 전체 소트', badge: '12.0s SLOW', badgeTone: 'red', lines: ['• 1. ORD_X1(ord_dt): 300만건 랜덤 I/O', '• 2. TABLE filter(status=\'PAID\') 대량 폐기', '• 3. HASH JOIN (PRODUCT 5만건과 조인)', '• 4. SORT ORDER BY STOPKEY (전체 읽음!)', '• 부분범위처리 완전 붕괴!'] },
                { id: 'af', x: 430, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'AFTER (0.08초 · Buffers ~85)', sub: 'ORD_X2(status, ord_dt, ord_id) + NL + STOPKEY', badge: '0.08s (150×!)', badgeTone: 'green', lines: ['• 1. INDEX RANGE SCAN DESC (PAID 구간 역순)', '• 2. SORT ORDER BY 완전 소멸 (NOSORT!)', '• 3. NL 조인(PROD_PK)으로 1건씩 즉시 매칭', '• 4. COUNT STOPKEY: ELEC 20건 차면 즉시 종료!', '• 나머지 299만 9,980건은 아예 안 읽음!'] },
                { id: 'ch', x: 24, y: 272, w: 766, h: 118, tone: 'neutral', title: '튜닝 전 vs 튜닝 후 논리적 블록 I/O (Buffers) 극적 비교 (로그 체감)', sub: '단 1개의 최적 결합 인덱스와 힌트 조합이 만들어내는 150배의 마법', chart: { type: 'bars', items: [{ label: 'BEFORE: ORD_X1 + HASH + SORT (145,000 Buffers / 12.0s)', value: 100, color: '#ef4444' }, { label: 'AFTER : ORD_X2 + NL + COUNT STOPKEY (85 Buffers / 0.08s)', value: 2, color: '#10b981' }] } }
              ],
              wires: [
                { id: 'fn1', d: 'M 384 142 L 430 142', style: 'ok', label: '150배 가속!', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'fn1', kind: 'ok', count: 3, speed: 0.55 }
              ]
            }
          }
        ]
      }
    ]
  }
];
