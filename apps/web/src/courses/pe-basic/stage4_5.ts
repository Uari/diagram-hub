import type { CourseModule } from '@diagram-hub/shared';

export const peBasicStage4_5: CourseModule[] = [
  {
    id: 'peb-m4',
    code: 'Stage 4',
    title: '데이터베이스 & 데이터 거버넌스',
    color: '#7c3aed',
    lessons: [
      {
        id: 'peb-4-1-norm-acid-cap-pacelc',
        unit: '4-1',
        title: '정규화 · ACID 트랜잭션 vs NoSQL(BASE · CAP · PACELC)',
        subtitle: '이상현상을 제거하는 정규화와 RDBMS(ACID) vs 분산 NoSQL(CAP/PACELC)의 트레이드오프 정복',
        tags: [
          { text: 'DB 핵심', tone: 'violet' },
          { text: 'CAP · PACELC', tone: 'blue' }
        ],
        goals: [
          '삽입·갱신·삭제 이상현상의 원인과 1NF → 2NF → 3NF → BCNF 정규화 분해 원칙 완벽 이해',
          'RDBMS의 ACID(원자·일관·고립·지속성)와 분산 NoSQL의 BASE(최종 일관성) 패러다임 대비',
          'Eric Brewer의 CAP 정리와 Daniel Abadi의 PACELC 정리(평상시 지연 vs 일관성) 도식화'
        ],
        legend: [
          { kind: 'data', label: '정규화 분해 · 트랜잭션' },
          { kind: 'ok', label: '강한 일관성(CP/PC)' },
          { kind: 'warn', label: '고가용성 · 저지연(AP/PA)' }
        ],
        steps: [
          {
            short: '이상현상 · 정규화(1NF~BCNF) & ACID',
            badge: 'RDBMS 원리',
            badgeTone: 'violet',
            title: '정규화는 중복을 쪼개 이상현상을 없애고, ACID는 송금 도중 정전이 나도 돈이 증발하지 않게 지킵니다',
            body: '<p>하나의 테이블에 학생·학과·수강과목을 다 구겨 넣으면 데이터 중복 때문에 <b>삽입·갱신·삭제 이상현상(Anomaly)</b>이 터집니다. 이를 함수적 종속성(FD)에 따라 무손실 분해하는 과정이 <span class="term">정규화(Normalization)</span>입니다: <b>1NF(원자값) → 2NF(부분 함수 종속 제거) → 3NF(이행적 종속 제거) → BCNF(모든 결정자가 후보키)</b> 순으로 정제합니다.</p><p>또한 RDBMS는 논리적 작업 단위인 <span class="term">트랜잭션(Transaction)</span>의 무결성을 <b>ACID</b> 4대 특성으로 보장합니다: <b>A(원자성: All or Nothing) · C(일관성: 제약조건 유지) · I(고립성: 동시 실행 간섭 차단) · D(지속성: 커밋 결과 영구 보존)</b>. 단, 과도한 정규화로 조인이 너무 많아지면 조회 성능을 위해 의도적으로 중복을 허용하는 <b>반정규화</b> 트레이드오프를 적용합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '정규화 1줄 암기 공식: "도·부·이·결·다·조"',
              text: '1NF(<b>도</b>메인 원자값) → 2NF(<b>부</b>분종속 제거) → 3NF(<b>이</b>행종속 제거) → BCNF(<b>결</b>정자=후보키) → 4NF(<b>다</b>치종속 제거) → 5NF(<b>조</b>인종속 제거). 이 6글자만 기억하면 어떤 모델링 문제도 바로 전개할 수 있습니다.'
            },
            glossary: [
              {
                term: '이상현상 (Anomaly: 삽입 · 갱신 · 삭제)',
                easy: '테이블을 잘못 설계해 데이터가 중복 저장됨으로써, 불필요한 값 없이는 입력 못 하거나(삽입), 일부만 수정돼 불일치가 생기거나(갱신), 하나 지우다 다른 정보까지 날아가는(삭제) 오류입니다.',
                analogy: '학생 명단과 학과 사무실 전화번호를 한 엑셀 시트에 같이 적었다가, 마지막 학생이 졸업해 행을 지우는 순간 학과 전화번호까지 영영 사라지는 사고(삭제 이상)입니다.',
                examTip: '정규화는 무손실 조인(Lossless Join)과 함수 종속 보존(Dependency Preservation)을 만족해야 합니다.'
              },
              {
                term: 'ACID (원자성 · 일관성 · 고립성 · 지속성)',
                easy: '은행 계좌이체처럼 여러 SQL을 하나의 묶음으로 처리할 때 전부 성공하거나 전부 취소(A)되고, 규칙 위반(C)·동시 간섭(I)·장애 유실(D)이 없도록 보장하는 4대 성질입니다.',
                analogy: '출금과 입금이 한 쌍으로 묶여, 정전이 나더라도 출금만 되고 입금이 안 되는 반쪽짜리 사고를 원천 차단하는 은행 금고 규칙입니다.',
                examTip: '구현 기술 연결: 원자성/지속성 → 회복(WAL/ARIES), 고립성 → 동시성 제어(2PL/MVCC), 일관성 → 무결성 제약조건/트리거.'
              }
            ],
            changes: [
              { type: 'add', text: '정규화 단계: 1NF(원자값) → 2NF(부분종속 제거) → 3NF(이행종속 제거) → BCNF(결정자=후보키)' },
              { type: 'add', text: 'ACID 보장 메커니즘: A/D(회복 관리자 · Undo/Redo) + I(동시성 제어 · Lock/MVCC) + C(제약조건)' }
            ],
            paper: '<b>원전 논문:</b> E. F. Codd (1970), A Relational Model of Data / Theo Haerder & Andreas Reuter (1983), Principles of Transaction-Oriented Database Recovery (ACID)',
            hud: [
              { label: '정규화 암기', value: '도·부·이·결·다·조', level: 'good' },
              { label: 'ACID 핵심', value: 'All-or-Nothing 무결성', level: 'good' },
              { label: '성능 균형', value: '정규화 <-> 반정규화', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'n1', x: 24, y: 50, w: 166, h: 190, tone: 'red', title: '비정규 릴레이션', sub: '이상현상 3종 발생', badge: 'ANOMALY', badgeTone: 'red', lines: ['• 중복 데이터 폭증', '• 삽입/갱신/삭제 이상', '• 무결성 붕괴 위험'] },
                { id: 'n2', x: 222, y: 50, w: 166, h: 190, tone: 'amber', title: '1NF → 2NF', sub: '원자값 · 부분종속 제거', badge: 'STEP 1~2', badgeTone: 'amber', lines: ['• 반복 그룹 분리(1NF)', '• 복합키 일부에만 종속된', '  속성 별도 분해(2NF)'] },
                { id: 'n3', x: 420, y: 50, w: 166, h: 190, tone: 'blue', title: '3NF → BCNF', sub: '이행종속 · 결정자 정제', badge: 'STEP 3~BC', badgeTone: 'blue', lines: ['• X→Y→Z 이행종속 제거', '• 모든 결정자가 후보키', '• 무손실 분해 보장'] },
                { id: 'n4', x: 618, y: 50, w: 172, h: 190, tone: 'green', pulse: true, title: 'ACID 트랜잭션 보장', sub: 'RDBMS 정합성 완성', badge: 'ACID', badgeTone: 'green', lines: ['• Atomicity (Undo/Redo)', '• Consistency (제약조건)', '• Isolation (2PL/MVCC)', '• Durability (WAL 로그)'] },
                { id: 'db', x: 90, y: 278, w: 640, h: 112, tone: 'violet', title: '설계 트레이드오프: 정규화(쓰기 무결성 극대화) <-> 반정규화(읽기 조인 비용 절감)', sub: '선(先) BCNF까지 완벽 정규화로 모델 정합성 확보 → 후(後) 대량 조회 병목 구간만 제한적 반정규화 적용', badge: 'TRADE-OFF', badgeTone: 'violet', lines: ['• 반정규화 적용 시 트리거·배치 검증으로 데이터 정합성 보완 대책을 반드시 병기해야 기술사 만점!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 190 145 L 222 145', style: 'warn' },
                { id: 'w2', d: 'M 388 145 L 420 145', style: 'normal' },
                { id: 'w3', d: 'M 586 145 L 618 145', style: 'ok' },
                { id: 'w4', d: 'M 410 240 L 410 278', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          },
          {
            short: 'NoSQL(BASE) · CAP 정리 · PACELC',
            badge: '분산 DB 이론',
            badgeTone: 'blue',
            title: '분산 환경에서 네트워크가 끊기면(P) 일관성(C)과 가용성(A) 중 하나는 반드시 포기해야 합니다',
            body: '<p>초대형 트래픽을 수평 확장(Scale-Out)으로 처리하는 분산 NoSQL(Key-Value, Document, Column-Family, Graph)은 엄격한 ACID 대신 <b>BASE(Basically Available · Soft-state · Eventual consistency: 최종 일관성)</b>를 채택합니다.</p><p>이 트레이드오프를 수학적으로 증명한 이론이 Eric Brewer의 <span class="term">CAP 정리</span>입니다: 분산 시스템에서 네트워크 단절(<b>P: Partition Tolerance</b>)은 피할 수 없으므로, 장애 시 <b>CP</b>(일관성 우선, 일부 응답 거부 — HBase·MongoDB·ZooKeeper) 또는 <b>AP</b>(가용성 우선, 잠시 옛 데이터 허용 — Cassandra·DynamoDB) 중 하나를 선택해야 합니다. 여기에 Daniel Abadi는 <span class="term">PACELC 정리</span>를 제시해 "장애(<b>P</b>) 시 A vs C, <b>정상(Else) 시에도 지연시간(L: Latency) vs 일관성(C)</b>을 트레이드오프한다"고 확장했습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'PACELC이 CAP보다 뛰어난 이유: 네트워크가 멀쩡한 평상시(E)의 속도를 설명한다!',
              text: 'CAP은 네트워크 장애(P) 때만 말하지만, 현실의 99.9%는 정상 상태(Else)입니다. 이때 복제본에 동기 확인을 기다리면 <b>일관성(EC)</b>은 높지만 느리고, 바로 응답하면 <b>저지연(EL)</b>이지만 일시 불일치가 생깁니다. 예: Dynamo/Cassandra = <code>PA/EL</code>, Spanner/RDBMS = <code>PC/EC</code>.'
            },
            glossary: [
              {
                term: 'CAP 정리 (Brewer · Gilbert & Lynch)',
                easy: '분산 데이터 저장소는 일관성(C), 가용성(A), 분할 내성(P) 3가지를 동시에 모두 만족할 수 없으며, 현실에서는 P가 필수이므로 CP 또는 AP를 선택해야 한다는 정리입니다.',
                analogy: '서울과 부산 지점 간 전화선이 끊겼을 때(P), 송금을 아예 중단해 잔액 오류를 막을지(CP), 일단 입출금을 계속 받고 나중에 맞출지(AP) 고르는 딜레마입니다.',
                examTip: '분산 시스템에서 "CA 시스템"은 네트워크 분할이 절대 없는 단일 노드 RDBMS에만 해당한다는 점을 짚어주면 깊이가 돋보입니다.'
              },
              {
                term: 'PACELC 정리 (Daniel Abadi, 2012)',
                easy: 'CAP을 확장하여 "분할(P) 발생 시 A와 C 중 택1, 그렇지 않은 정상(E) 상태에서는 저지연(L)과 일관성(C) 중 택1"해야 한다는 현대 분산 DB 분류 모델입니다.',
                analogy: '사고가 나면 안전(C) vs 주행(A)을 고르고, 평상시 고속도로에서도 빠른 도착(L) vs 철저한 점검(C) 사이를 조율하는 원리입니다.',
                examTip: '대표 분류: PA/EL(Cassandra, DynamoDB), PC/EC(Google Spanner, HBase, RDBMS), PA/EC(MongoDB 기본설정 변형).'
              }
            ],
            changes: [
              { type: 'add', text: 'ACID(강한 일관성 · 수직확장 RDBMS) vs BASE(최종 일관성 · 수평확장 NoSQL)' },
              { type: 'add', text: 'CAP(P 발생 시 C vs A) → PACELC(P: A vs C / E: L vs C) 의사결정 트리 완성' }
            ],
            paper: '<b>원전 논문:</b> Eric Brewer (2000/2012), CAP Twelve Years Later / Daniel Abadi (2012), Consistency Tradeoffs in Modern Distributed Database System Design (PACELC), IEEE Computer',
            hud: [
              { label: '장애 시(P)', value: '일관성(C) vs 가용성(A)', level: 'warn' },
              { label: '정상 시(E)', value: '저지연(L) vs 일관성(C)', level: 'good' },
              { label: 'NoSQL 4유형', value: 'KV · Doc · Column · Graph', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'p', x: 24, y: 120, w: 175, h: 175, tone: 'violet', pulse: true, title: '분산 DB 의사결정', sub: 'PACELC 분기점', badge: 'START', badgeTone: 'violet', lines: ['• 멀티 노드 복제 환경', '• 네트워크 분할(P)', '  발생 여부에 따라', '  2대 트레이드오프 분기'] },
                { id: 'p_yes', x: 240, y: 38, w: 245, h: 155, tone: 'red', title: 'IF Partition (P 발생 시)', sub: '네트워크 단절 장애 상태', badge: 'CAP 영역', badgeTone: 'red', lines: ['• PA (가용성 우선): 응답 지속', '  → 잠시 옛 데이터 허용 (BASE)', '• PC (일관성 우선): 오류 반환', '  → 정합성 절대 사수 (금융/재고)'] },
                { id: 'p_no', x: 240, y: 228, w: 245, h: 162, tone: 'blue', pulse: true, title: 'ELSE Normal (E 정상 시)', sub: '99.9% 평상시 운영 상태', badge: 'PACELC 확장', badgeTone: 'blue', lines: ['• EL (저지연 우선): 비동기 복제', '  → 밀리초 초고속 응답', '• EC (일관성 우선): 동기 합의', '  → 복제본 확인 대기(지연↑)'] },
                { id: 'cls', x: 524, y: 38, w: 266, h: 352, tone: 'green', title: '대표 DBMS 유형 매핑표', sub: '답안지 비교표 핵심 예시', badge: 'EXAMPLES', badgeTone: 'green', lines: ['• [PA/EL] Cassandra, DynamoDB', '  → 초고속 쓰기 · 장바구니/로그', '───────────────────', '• [PC/EC] HBase, Google Spanner', '  → 금융 원장 · 글로벌 강일관성', '───────────────────', '• [PA/EC] MongoDB (WriteConcern)', '  → 스키마 유연 + 읽기 일관성', '───────────────────', '• [NewSQL] Spanner, CockroachDB', '  → 수평확장 + 분산 ACID 결합'] }
              ],
              wires: [
                { id: 'w1', d: 'M 199 175 L 240 115', style: 'bad', label: 'P 장애', labelX: 215, labelY: 132 },
                { id: 'w2', d: 'M 199 240 L 240 308', style: 'normal', label: 'E 정상', labelX: 215, labelY: 294 },
                { id: 'w3', d: 'M 485 115 L 524 145', style: 'warn' },
                { id: 'w4', d: 'M 485 308 L 524 275', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-4-2-concurrency-aries',
        unit: '4-2',
        title: '동시성 제어(2PL · MVCC · Timestamp) & 회복(ARIES)',
        subtitle: '수만 명이 동시에 데이터를 고쳐도 꼬이지 않는 2PL·MVCC 원리와 DB 회복의 교과서 ARIES 3단계',
        tags: [
          { text: '동시성 제어', tone: 'blue' },
          { text: 'ARIES 회복', tone: 'violet' }
        ],
        goals: [
          '동시성 미제어 시 4대 오류(갱신분실·오손읽기·반복불가·팬텀)와 직렬가능성(Serializability) 이해',
          '비관적 2PL(엄격 2PL)·타임스탬프·낙관적 검증(OCC)과 현대 DB 표준 MVCC의 동작 차이 비교',
          'Mohan et al.(1992) ARIES 회복 알고리즘의 Steal/No-Force, WAL 및 분석-Redo-Undo 3단계 완벽 암기'
        ],
        legend: [
          { kind: 'data', label: '트랜잭션 Lock · 버전 읽기' },
          { kind: 'ok', label: 'Redo(역사 재연) · 커밋 완료' },
          { kind: 'bad', label: 'Undo(미완료 롤백) · 충돌 차단' }
        ],
        steps: [
          {
            short: '동시성 제어: 2PL · Timestamp · MVCC',
            badge: '동시성 제어',
            badgeTone: 'blue',
            title: '잠금(2PL)은 읽기와 쓰기가 서로 막히지만, MVCC는 과거 스냅샷을 보여줘 읽기가 절대 대기하지 않습니다',
            body: '<p>여러 트랜잭션이 동시에 같은 데이터를 수정할 때 간섭을 막아 <b>직렬 가능성(Serializability)</b>을 보장하는 기술이 <span class="term">동시성 제어(Concurrency Control)</span>입니다. 고전 표준인 <span class="term">2PL(Two-Phase Locking, 2단계 잠금)</span>은 잠금을 얻기만 하는 <b>확장 단계(Growing)</b>와 풀기만 하는 <b>축소 단계(Shrinking)</b>를 분리하며, 연쇄 복귀(Cascading Rollback)를 막기 위해 커밋 시점까지 배타잠금(X-Lock)을 유지하는 <b>엄격 2PL(Strict 2PL)</b>을 사용합니다.</p><p>하지만 2PL은 읽기와 쓰기가 서로 대기하고 데드락이 발생합니다. 이를 혁신한 Oracle·PostgreSQL·MySQL(InnoDB)의 표준이 <span class="term">MVCC(Multi-Version Concurrency Control)</span>입니다. 수정 시 기존 데이터를 Undo/스냅샷 버전으로 보관해 <b>"읽기가 쓰기를 막지 않고, 쓰기가 읽기를 막지 않는(Non-blocking Read)"</b> 고성능 동시성을 실현합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'ANSI 격리 수준 4단계와 이상현상 3종 매핑표 (암기 필수)',
              text: '<b>Read Uncommitted</b>(Dirty/Non-Repeatable/Phantom 모두 발생) → <b>Read Committed</b>(Dirty 차단) → <b>Repeatable Read</b>(Non-Repeatable 차단) → <b>Serializable</b>(Phantom까지 모두 차단).'
            },
            glossary: [
              {
                term: '엄격 2단계 잠금 (Strict 2PL)',
                easy: '트랜잭션이 모든 잠금을 획득한 뒤 해제 단계로 넘어가되, 쓰기 잠금(X-Lock)은 반드시 COMMIT 또는 ROLLBACK 완료 시점에 한꺼번에 해제하는 프로토콜입니다.',
                analogy: '회의실 열쇠를 쓰고 돌려줄 때 작업이 완전히 끝나 최종 서명하기 전까지는 절대 열쇠를 남에게 넘기지 않아 반쪽짜리 수정을 막는 규칙입니다.',
                examTip: '2PL은 직렬가능성을 보장하지만 데드락(Deadlock)을 막지 못하므로 Wait-Die / Wound-Wait 또는 Wait-For Graph 탐지가 별도로 필요합니다.'
              },
              {
                term: 'MVCC (다중 버전 동시성 제어)',
                easy: '데이터가 수정될 때 덮어쓰지 않고 시점(SCN/트랜잭션 ID)별 여러 버전을 유지하여, 조회 트랜잭션이 Lock 대기 없이 자기 시점의 일관된 스냅샷을 읽는 기법입니다.',
                analogy: '공유 문서를 편집하는 중에도 다른 독자는 편집 시작 직전의 깔끔한 "버전 1 사본"을 막힘없이 읽을 수 있게 해주는 구글 문서 버전 관리와 같습니다.',
                examTip: 'MVCC는 읽기-쓰기 경합을 없애지만, 과거 버전 공간(Undo/VACUUM) 관리와 Write Skew(쓰기 편향) 주의가 필요합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '2PL(비관적 잠금): 확장/축소 2단계 + Strict 2PL(연쇄 복귀 방지), 데드락 가능' },
              { type: 'add', text: 'Timestamp(타임스탬프 순서): 데드락 없으나 연쇄 롤백·기아(Starvation) 가능' },
              { type: 'add', text: 'MVCC(다중 버전): 읽기/쓰기 비차단 스냅샷 제공 — 현대 상용/오픈소스 RDBMS 표준' }
            ],
            paper: '<b>핵심 문헌:</b> Jim Gray & Andreas Reuter (1993), Transaction Processing: Concepts and Techniques / ANSI SQL-92 Isolation Levels',
            hud: [
              { label: '비관적 표준', value: 'Strict 2PL (Lock 기반)', level: 'neutral' },
              { label: '현대 표준', value: 'MVCC (스냅샷 비차단 읽기)', level: 'good' },
              { label: '충돌 적을 때', value: 'OCC (낙관적 검증)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'l2pl', x: 24, y: 38, w: 358, h: 235, tone: 'amber', title: '2PL (Strict 2-Phase Locking)', sub: '공유(S) · 배타(X) 잠금으로 충돌 원천 차단', badge: 'LOCK-BASED', badgeTone: 'amber', lines: ['• 확장 단계(Growing): Lock 획득만 허용', '• 축소 단계(Shrinking): Commit 시 일괄 해제', '• 장점: 직렬가능성 보장, 연쇄 복귀 방지', '• 단점: 읽기<->쓰기 상호 대기(Blocking)', '• 데드락 발생 → Wait-Die / Wound-Wait 필요'] },
                { id: 'mvcc', x: 432, y: 38, w: 358, h: 235, tone: 'green', pulse: true, title: 'MVCC (다중 버전 동시성 제어)', sub: 'SCN/TS 스냅샷으로 읽기 무잠금(Non-blocking)', badge: 'MODERN STD', badgeTone: 'green', lines: ['• Writer: 새 버전 생성(Undo에 이전 버전 보관)', '• Reader: 시작 시점(SCN) 이전 버전 즉시 읽기', '• 장점: 읽기<->쓰기 서로 대기 없음(고성능)', '• 적용: Oracle, PostgreSQL, MySQL InnoDB', '• 주의: Undo 비대화(Vacuum) · Write Skew'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'blue', title: '추가 동시성 기법: 타임스탬프 순서(TSO — 데드락 없음) & 낙관적 제어(OCC — Read→Validate→Write)', sub: 'ANSI 격리 수준 4단계: Read Uncommitted → Read Committed → Repeatable Read → Serializable (성능 <-> 정합성 트레이드오프)', badge: 'ISOLATION', badgeTone: 'blue', lines: ['• 충돌이 드문 환경은 OCC(버전 번호 검증), 일반 OLTP는 MVCC + Read Committed/Repeatable Read가 실무 표준'] }
              ],
              wires: [
                { id: 'w1', d: 'M 382 155 L 432 155', style: 'ok', label: '성능 진화', labelX: 407, labelY: 140 },
                { id: 'w2', d: 'M 203 273 L 203 298', style: 'warn' },
                { id: 'w3', d: 'M 611 273 L 611 298', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: 'ARIES 회복 알고리즘 (WAL · 분석-Redo-Undo)',
            badge: 'DB 회복 표준',
            badgeTone: 'violet',
            title: '정전으로 DB가 뻗어도 ARIES는 WAL 로그만 보고 "분석 → Redo(역사 재연) → Undo(미완료 취소)"로 완벽 복구합니다',
            body: '<p>DBMS는 속도를 위해 디스크 대신 메모리 버퍼에서 데이터를 고칩니다. 이때 버퍼 관리 정책이 <b>Steal</b>(미커밋 데이터도 디스크에 내려쓸 수 있음 → <code>Undo</code> 필요)과 <b>No-Force</b>(커밋 시점에 디스크에 안 써도 됨 → <code>Redo</code> 필요)일 때 최고 성능을 냅니다. 이 환경에서 완벽한 장애 복구를 보장하는 현대 RDBMS 표준이 IBM Mohan et al.(1992)의 <span class="term">ARIES(Algorithms for Recovery and Isolation Exploiting Semantics)</span>입니다.</p><p>ARIES의 3대 핵심 원리는 ① <b>WAL(Write-Ahead Logging)</b>(데이터보다 로그를 먼저 디스크에 기록), ② <b>역사 재연(Repeating History during Redo)</b>, ③ <b>Undo 중 변경 로그 기록(CLR: Compensation Log Record)</b>입니다. 장애 재기동 시 정확히 <b>1단계 분석(Analysis) → 2단계 Redo(재실행) → 3단계 Undo(취소)</b> 순으로 복구합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험장 초고득점 포인트: 왜 Redo에서 실패한 트랜잭션까지 다 재연할까?',
              text: 'ARIES는 Redo 단계에서 커밋·미커밋을 가리지 않고 <b>장애 직전 메모리 상태를 그대로 복원(Repeating History)</b>합니다. 그리고 Undo 단계에서 미완료 트랜잭션만 거꾸로 되돌리며 <b>CLR(보상 로그)</b>을 남겨, <b>복구 도중 또 정전이 나더라도</b> 무한 반복 없이 안전하게 이어서 복구합니다!'
            },
            glossary: [
              {
                term: 'WAL (Write-Ahead Logging, 선행 로그 기법)',
                easy: '수정된 데이터 블록을 디스크에 저장하기 전에, 반드시 그 변경 내역(Redo/Undo 로그)을 먼저 순차 디스크 로그 파일에 기록하는 철칙입니다.',
                analogy: '금고에서 현금을 실제로 꺼내기 전에 반드시 입출금 장부(로그)에 먼저 적어두어야 정전이 나도 잔액을 추적할 수 있는 원리입니다.',
                examTip: 'Steal 정책은 Undo를 요구하고, No-Force 정책은 Redo를 요구합니다. ARIES는 Steal + No-Force 조합입니다!'
              },
              {
                term: 'CLR (Compensation Log Record, 보상 로그 레코드)',
                easy: 'Undo(롤백) 작업을 수행할 때 "이 변경을 취소했다"는 사실 자체를 로그에 기록해, 복구 중 2차 장애가 발생해도 이미 취소한 작업을 또 취소하지 않게 하는 안전장치입니다.',
                analogy: '취소 작업 체크리스트에 완료 도장을 찍어두어, 정전 후 다시 켜져도 도장 찍힌 칸은 건너뛰고 남은 항목만 마저 취소하는 장치입니다.',
                examTip: 'ARIES의 3대 핵심 자료구조: LSN(로그 일련번호), DPT(더티 페이지 테이블), ATT(활성 트랜잭션 테이블).'
              }
            ],
            changes: [
              { type: 'add', text: '전제 정책: Steal(Undo 필요) + No-Force(Redo 필요) + WAL(로그 선기록) + 퍼지 체크포인트' },
              { type: 'add', text: 'ARIES 3단계: 1. Analysis(DPT/ATT 재구성) → 2. Redo(역사 재연) → 3. Undo(미완료 역순 취소 + CLR)' }
            ],
            paper: '<b>원전 논문:</b> C. Mohan, D. Haderle, B. Lindsay, H. Pirahesh, P. Schwarz (1992), ARIES: A Transaction Recovery Method Supporting Fine-Granularity Locking and Partial Rollbacks Using Write-Ahead Logging, ACM TODS',
            hud: [
              { label: '버퍼 정책', value: 'Steal + No-Force', level: 'good' },
              { label: '복구 3단계', value: 'Analysis → Redo → Undo', level: 'good' },
              { label: '2차 장애 방어', value: 'WAL + CLR (보상 로그)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'n1', x: 24, y: 50, w: 166, h: 195, tone: 'red', title: '장애 발생 & 재기동', sub: 'Crash → WAL 로그 로드', badge: 'CRASH', badgeTone: 'red', lines: ['• 메모리 버퍼 휘발', '• 디스크 WAL 로그 보존', '• 마지막 Checkpoint', '  위치부터 스캔 시작'] },
                { id: 'n2', x: 222, y: 50, w: 166, h: 195, tone: 'blue', title: '1. Analysis (분석)', sub: '순방향 로그 스캔', badge: 'PHASE 1', badgeTone: 'blue', lines: ['• DPT(더티페이지) 복원', '• ATT(미완료 TX) 식별', '• Redo 시작점(RecLSN)', '  정확히 결정'] },
                { id: 'n3', x: 420, y: 50, w: 166, h: 195, tone: 'green', pulse: true, title: '2. Redo (재실행)', sub: '역사 재연 (순방향)', badge: 'PHASE 2', badgeTone: 'green', lines: ['• RecLSN부터 끝까지', '• PageLSN < LSN이면 재연', '• 장애 직전 상태 100%', '  동일하게 복원'] },
                { id: 'n4', x: 618, y: 50, w: 172, h: 195, tone: 'violet', pulse: true, title: '3. Undo (취소)', sub: '미완료 역방향 롤백', badge: 'PHASE 3', badgeTone: 'violet', lines: ['• ATT의 Loser TX만', '  역순으로 원복', '• Undo마다 CLR 기록', '• 복구 중 재장애 안전!'] },
                { id: 'db', x: 90, y: 280, w: 640, h: 112, tone: 'amber', title: 'ARIES 3대 핵심 원리: ① WAL (로그 선기록)  ② Repeating History (역사 재연)  ③ CLR (보상 로그)', sub: 'Steal(미커밋 디스크 방출 허용) + No-Force(커밋 시 디스크 강제 기록 생략)로 평상시 최고 I/O 성능과 100% 원자성·지속성 동시 달성', badge: 'MOHAN 1992', badgeTone: 'amber', lines: ['• 핵심 관리 테이블: ATT(Active Transaction Table · Loser 추적) + DPT(Dirty Page Table · RecLSN 추적)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 190 148 L 222 148', style: 'bad' },
                { id: 'w2', d: 'M 388 148 L 420 148', style: 'normal' },
                { id: 'w3', d: 'M 586 148 L 618 148', style: 'ok' },
                { id: 'w4', d: 'M 410 280 L 410 245', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'meta', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-4-3-dw-lakehouse-mesh',
        unit: '4-3',
        title: '데이터 웨어하우스 · 데이터 레이크하우스 · 데이터 메시(Data Mesh)',
        subtitle: '정형 분석(DW) → 비정형 통합(레이크하우스) → 도메인 분산화(데이터 메시) 3세대 데이터 플랫폼 진화',
        tags: [
          { text: '데이터 플랫폼', tone: 'blue' },
          { text: 'Data Mesh', tone: 'mint' }
        ],
        goals: [
          '데이터 웨어하우스(DW · Schema-on-Write)와 데이터 레이크(Schema-on-Read)의 장단점 대비',
          '오브젝트 스토리지 위에 ACID·메타데이터 계층을 얹은 데이터 레이크하우스(Delta Lake/Iceberg) 이해',
          'Zhamak Dehghani의 데이터 메시(Data Mesh) 4대 원칙(도메인·제품·셀프서비스·연합 거버넌스) 암기'
        ],
        legend: [
          { kind: 'data', label: '데이터 수집 · 적재(ETL/ELT)' },
          { kind: 'ok', label: '레이크하우스 ACID 계층' },
          { kind: 'meta', label: '도메인 데이터 제품 · 거버넌스' }
        ],
        steps: [
          {
            short: 'DW → 데이터 레이크 → 레이크하우스',
            badge: '플랫폼 진화',
            badgeTone: 'blue',
            title: 'DW의 정합성과 레이크의 저렴한 확장성을 합친 것이 바로 "데이터 레이크하우스"입니다',
            body: '<p><b>1세대 <span class="term">데이터 웨어하우스(DW)</span></b>는 정형 데이터를 ETL로 정제해 적재(<code>Schema-on-Write</code>)하므로 BI 리포트와 ACID 정합성이 뛰어나지만, 비용이 비싸고 이미지·로그 같은 비정형 AI 데이터를 담지 못합니다. <b>2세대 <span class="term">데이터 레이크(Data Lake)</span></b>는 원시 데이터를 저렴한 오브젝트 스토리지(S3/HDFS)에 그대로 쌓고 읽을 때 해석(<code>Schema-on-Read</code>)하지만, 품질 관리가 무너지면 아무도 못 쓰는 <b>데이터 늪(Data Swamp)</b>이 됩니다.</p><p>이를 통합한 <b>3세대 <span class="term">데이터 레이크하우스(Data Lakehouse)</span></b>는 저렴한 데이터 레이크(Parquet) 위에 <code>Delta Lake · Apache Iceberg · Hudi</code> 같은 <b>오픈 테이블 포맷(메타데이터·ACID 트랜잭션 계층)</b>을 올려 BI(SQL)와 AI/ML을 단일 플랫폼에서 동시에 처리합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'Medallion 아키텍처 (Bronze → Silver → Gold) — 레이크하우스 답안 필살기!',
              text: '레이크하우스 내부는 <b>Bronze</b>(원시 데이터 그대로 보존) → <b>Silver</b>(정제·중복제거·조인 통합) → <b>Gold</b>(비즈니스 집계·BI/AI 피처 마트) 3단계 계층으로 데이터 품질을 점진적으로 정련합니다.'
            },
            glossary: [
              {
                term: '데이터 레이크하우스 (Data Lakehouse)',
                easy: '저렴한 대용량 데이터 레이크 스토리지 위에 DW의 ACID 트랜잭션·스키마 강제·타임트래블(버전관리) 기능을 결합한 통합 아키텍처입니다.',
                analogy: '물건을 싸게 쌓아두는 대형 창고(레이크)에 백화점 수준의 바코드 재고관리·품질검수 시스템(DW)을 결합한 스마트 물류센터입니다.',
                examTip: '핵심 기술: 오픈 테이블 포맷(Apache Iceberg · Delta Lake · Hudi) + Medallion(Bronze/Silver/Gold) + 저장/연산 분리.'
              },
              {
                term: 'Schema-on-Write vs Schema-on-Read',
                easy: 'DW는 저장하기 전에 스키마를 엄격히 맞춰 넣고(Write), 레이크는 원시 그대로 저장한 뒤 분석가가 읽을 때 구조를 부여합니다(Read).',
                analogy: '책을 주제별 분류번호까지 다 붙여 서가에 꽂는 것(Write) vs 일단 다 모아두고 필요할 때 분류해 읽는 것(Read)의 차이입니다.',
                examTip: '데이터 늪(Data Swamp) 방지 대책으로 데이터 카탈로그, 리니지, 스키마 진화(Schema Evolution) 통제를 함께 쓰세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'DW(정형·ETL·고비용·ACID) + Data Lake(비정형·ELT·저비용·Data Swamp 위험)' },
              { type: 'add', text: 'Data Lakehouse: Object Storage + 오픈 테이블 포맷(Iceberg/Delta) + Medallion(Bronze→Silver→Gold)' }
            ],
            paper: '<b>원전 논문:</b> Michael Armbrust et al. (2021), Lakehouse: A New Generation of Open Platforms that Unify Data Warehousing and Advanced Analytics, CIDR 2021',
            hud: [
              { label: 'DW 특성', value: 'Schema-on-Write · BI 강점', level: 'neutral' },
              { label: '레이크 위험', value: 'Data Swamp (품질 붕괴)', level: 'warn' },
              { label: '레이크하우스', value: 'Iceberg/Delta + ACID + AI/BI', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'n1', x: 24, y: 50, w: 168, h: 195, tone: 'blue', title: '1세대: DW', sub: 'Schema-on-Write', badge: 'BI / SQL', badgeTone: 'blue', lines: ['• 정형 데이터 · ETL 적재', '• 스타 스키마 · 높은 정합', '• ACID 트랜잭션 보장', '• 한계: 고비용·비정형 불가'] },
                { id: 'n2', x: 222, y: 50, w: 168, h: 195, tone: 'amber', title: '2세대: Data Lake', sub: 'Schema-on-Read', badge: 'RAW / AI', badgeTone: 'amber', lines: ['• 정형/반정형/비정형 수용', '• S3/HDFS 저렴한 확장', '• AI/ML 원천 데이터 공급', '• 한계: Data Swamp·ACID X'] },
                { id: 'n3', x: 420, y: 50, w: 370, h: 195, tone: 'green', pulse: true, title: '3세대: Data Lakehouse (통합 플랫폼)', sub: 'Delta Lake / Apache Iceberg + Medallion 계층', badge: 'UNIFIED', badgeTone: 'green', lines: ['• [Bronze 원시] → [Silver 정제] → [Gold 집계/Feature]', '• 레이크 스토리지 + 메타데이터/ACID/타임트래블 계층', '• BI 대시보드(SQL)와 생성형 AI/ML을 단일 복사본으로 지원', '• 이중 파이프라인(레이크→DW 복제) 제거로 TCO 절감'] },
                { id: 'db', x: 90, y: 280, w: 640, h: 112, tone: 'violet', title: '공통 기반 진화: ETL(적재 전 변환) → ELT(클라우드 분산 엔진에서 적재 후 변환 · dbt)', sub: '저장소(Object Storage)와 연산(Spark/Trino)의 완전 분리(Decoupled Storage & Compute)로 탄력적 비용 최적화', badge: 'MODERN DATA', badgeTone: 'violet', lines: ['• 거대한 중앙 플랫폼의 조직적 병목을 해결하기 위해 다음 단계인 "데이터 메시(Data Mesh)"로 확장'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 148 L 222 148', style: 'normal' },
                { id: 'w2', d: 'M 390 148 L 420 148', style: 'ok', label: '융합', labelX: 405, labelY: 134 },
                { id: 'w3', d: 'M 410 245 L 410 280', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '데이터 메시(Data Mesh) 4대 원칙',
            badge: '분산 아키텍처',
            badgeTone: 'violet',
            title: '중앙 데이터팀 1곳이 전사 데이터를 다 처리하는 병목을 깨고, 각 업무 도메인이 데이터를 "제품"으로 책임집니다',
            body: '<p>레이크하우스로 기술을 통합해도 조직 규모가 커지면 <b>중앙 데이터팀 1곳에 수백 개 부서의 요청이 몰려 거대한 병목</b>이 생기고, 도메인 지식이 없는 중앙팀이 데이터를 오해해 품질이 떨어집니다. 이를 MSA처럼 <b>조직·사회기술적(Socio-technical)으로 분산화</b>한 패러다임이 Zhamak Dehghani(2019)의 <span class="term">데이터 메시(Data Mesh)</span>입니다.</p><p>데이터 메시는 <b>4대 핵심 원칙</b>으로 구성됩니다: <b>① 도메인 지향 분산 소유권</b>(주문·결제·배송 도메인이 자기 분석 데이터 직접 책임), <b>② 제품으로서의 데이터(Data as a Product)</b>(발견·신뢰·주소지정·상호운용 가능한 고품질 SLA 제공), <b>③ 셀프서비스 데이터 플랫폼</b>(공통 인프라를 플랫폼팀이 자동화 제공), <b>④ 연합 전산 거버넌스(Federated Computational Governance)</b>(글로벌 보안·표준은 코드로 자동 강제).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '데이터 메시(Data Mesh) vs 데이터 패브릭(Data Fabric) 1줄 비교!',
              text: '<b>데이터 메시</b>가 도메인팀에 소유권을 분산하는 <b>"조직·프로세스 중심(인간·거버넌스)"</b> 아키텍처라면, <b>데이터 패브릭</b>은 AI·지식그래프·능동적 메타데이터로 이기종 저장소를 자동 연결하는 <b>"기술·자동화 중심"</b> 아키텍처입니다. 둘은 대립이 아니라 상호보완!'
            },
            glossary: [
              {
                term: '데이터 메시 4대 원칙 (Data Mesh)',
                easy: '① 도메인 소유권 ② 제품으로서의 데이터 ③ 셀프서비스 플랫폼 ④ 연합 전산 거버넌스 — 분석 데이터를 중앙 집중에서 도메인 분산으로 전환하는 아키텍처입니다.',
                analogy: '본사 중앙 주방 한 곳에서 전 매장의 요리를 다 만들다 마비되자, 표준 주방 설비(플랫폼)와 위생 규정(거버넌스)만 통일하고 각 지점(도메인)이 자기 대표 메뉴(데이터 제품)를 직접 책임지게 바꾼 것입니다.',
                examTip: 'Data as a Product의 품질 속성(검색가능·이해가능·신뢰가능·접근가능·상호운용·보안)을 함께 언급하면 전문성이 돋보입니다.'
              },
              {
                term: '데이터 패브릭 (Data Fabric)',
                easy: '온프레미스·멀티클라우드에 흩어진 데이터를 물리적으로 옮기지 않고, 능동적 메타데이터(Active Metadata)와 AI/지식그래프로 가상 통합·자동화하는 기술 아키텍처입니다.',
                analogy: '여러 도서관의 책을 한 건물로 옮기지 않고, AI 통합 검색망으로 어디 있는 책이든 즉시 찾아 빌려주는 스마트 상호대차 네트워크입니다.',
                examTip: '기술사 단골 비교표: Data Mesh(도메인 분산 · 조직/문화 중심) vs Data Fabric(메타데이터/AI 자동통합 · 기술 중심).'
              }
            ],
            changes: [
              { type: 'add', text: 'Data Mesh 4원칙: 도메인 소유 + 데이터 제품화 + 셀프서비스 플랫폼 + 연합 전산 거버넌스' },
              { type: 'add', text: 'Data Mesh(조직·도메인 분산) vs Data Fabric(AI·능동 메타데이터 가상 통합) 상호보완 구조' }
            ],
            paper: '<b>핵심 원전:</b> Zhamak Dehghani (2022), Data Mesh: Delivering Data-Driven Value at Scale, O\'Reilly / Gartner Data Fabric Architecture',
            hud: [
              { label: '메시 핵심', value: '도메인 소유 · Data Product', level: 'good' },
              { label: '표준 통제', value: '연합 전산 거버넌스(자동화)', level: 'good' },
              { label: '보완 개념', value: 'Data Fabric (AI 메타데이터)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'd1', x: 24, y: 36, w: 236, h: 158, tone: 'blue', pulse: true, title: '주문 도메인 (Data Product)', sub: '1. 도메인 소유권 + 2. 제품화', badge: 'DOMAIN A', badgeTone: 'blue', lines: ['• 주문팀이 분석 데이터 직접 생성', '• SLA·품질·문서화·API 제공', '• 데이터 프로덕트 오너(DPO)'] },
                { id: 'd2', x: 292, y: 36, w: 236, h: 158, tone: 'green', pulse: true, title: '결제 도메인 (Data Product)', sub: '발견·신뢰·상호운용 보장', badge: 'DOMAIN B', badgeTone: 'green', lines: ['• 표준 스키마·식별자 준수', '• 타 도메인이 안전하게 구독', '• 중앙팀 병목 원천 제거'] },
                { id: 'd3', x: 560, y: 36, w: 230, h: 158, tone: 'violet', title: '고객 도메인 (Data Product)', sub: '독립 수명주기 관리', badge: 'DOMAIN C', badgeTone: 'violet', lines: ['• 개인정보 마스킹 내재화', '• 도메인 지식 기반 고품질 유지', '• AI/BI 소비자 즉시 활용'] },
                { id: 'plat', x: 24, y: 222, w: 766, h: 74, tone: 'amber', title: '3. 셀프서비스 데이터 인프라 플랫폼 (Self-Serve Data Platform)', sub: '스토리지 · 파이프라인 · 카탈로그 · CI/CD를 도메인팀이 클릭만으로 쓸 수 있게 추상화 제공', badge: 'PLATFORM', badgeTone: 'amber' },
                { id: 'gov', x: 24, y: 316, w: 766, h: 76, tone: 'red', title: '4. 연합 전산 거버넌스 (Federated Computational Governance)', sub: '각 도메인 대표가 글로벌 표준·보안·개인정보 정책을 합의하고, 플랫폼에 "정책 코드(Policy-as-Code)"로 자동 강제', badge: 'GOVERNANCE', badgeTone: 'red' }
              ],
              wires: [
                { id: 'w1', d: 'M 260 115 L 292 115', style: 'ok', label: '공유', labelX: 276, labelY: 102 },
                { id: 'w2', d: 'M 528 115 L 560 115', style: 'ok', label: '공유', labelX: 544, labelY: 102 },
                { id: 'w3', d: 'M 410 222 L 410 194', style: 'warn' },
                { id: 'w4', d: 'M 410 316 L 410 296', style: 'bad' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'meta', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-4-4-dqm-mydata-governance',
        unit: '4-4',
        title: '데이터 품질관리(DQM) · 마이데이터 · 데이터 거버넌스',
        subtitle: 'DAMA-DMBOK 기반 전사 데이터 거버넌스, 품질 6대 기준, 그리고 개인정보 전송요구권(마이데이터)',
        tags: [
          { text: '데이터 거버넌스', tone: 'violet' },
          { text: '마이데이터', tone: 'mint' }
        ],
        goals: [
          'DAMA-DMBOK 데이터 거버넌스 체계(조직 CDO·표준·메타데이터·MDM·리니지) 구조 이해',
          '데이터 품질관리(DQM) 6대 기준(정확성·완전성·일관성·유효성·적시성·유일성)과 진단 절차 습득',
          '마이데이터(MyData)의 법적 근거(개인정보 전송요구권)와 API 중계 아키텍처·보안 이슈 파악'
        ],
        legend: [
          { kind: 'meta', label: '거버넌스 정책 · 표준' },
          { kind: 'ok', label: '품질 정제 · 안전한 전송' },
          { kind: 'data', label: '마이데이터 API 흐름' }
        ],
        steps: [
          {
            short: '데이터 거버넌스와 DQM 6대 품질 기준',
            badge: '데이터 품질',
            badgeTone: 'violet',
            title: 'AI 시대의 승패는 모델이 아니라 데이터 품질(DQM)과 전사 데이터 거버넌스가 결정합니다',
            body: '<p><span class="term">데이터 거버넌스(Data Governance)</span>는 전사 데이터를 핵심 경영 자산으로 다루기 위해 <b>원칙·조직(CDO, 데이터 스튜어드)·프로세스·표준</b>을 수립해 통제하는 체계입니다. DAMA-DMBOK(2판)의 수레바퀴 다이어그램에서 데이터 거버넌스는 정중앙 허브에 위치하며, 데이터 아키텍처·모델링·보안·메타데이터·마스터데이터(MDM)·품질관리(DQM) 등 10개 실행 영역을 지휘합니다.</p><p>특히 <span class="term">데이터 품질관리(DQM)</span>는 데이터의 건강 상태를 <b>6대 품질 기준</b>(<b>정확성 · 완전성 · 일관성 · 유효성 · 적시성 · 유일성</b>)으로 진단합니다. <b>데이터 프로파일링</b>과 <b>업무규칙(BR)</b>으로 값·구조·프로세스 오류를 찾아내고, <b>데이터 리니지(Lineage)</b>로 원천까지 역추적해 근본 원인을 개선합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: 'DQM 6대 품질 기준 암기 팁: "정·완·일·유·적·유"',
              text: '<b>정</b>확성(현실 일치) · <b>완</b>전성(NULL/누락 없음) · <b>일</b>관성(시스템 간 값 일치) · <b>유</b>효성(도메인/형식 준수) · <b>적</b>시성(필요 시점 제공) · <b>유</b>일성(중복 없음). 모든 데이터/AI 답안의 품질 평가표로 만능 활용됩니다!'
            },
            glossary: [
              {
                term: '데이터 스튜어드 (Data Steward) & CDO',
                easy: 'CDO(최고데이터책임자)가 전사 데이터 전략과 정책을 총괄한다면, 데이터 스튜어드는 각 현업 도메인에서 실제 데이터 표준·품질·권한을 책임지는 실무 수호자입니다.',
                analogy: 'CDO가 도서관장이라면, 데이터 스튜어드는 각 서가의 책 분류와 파손 여부를 매일 관리하는 전문 사서입니다.',
                examTip: '거버넌스 3요소: 원칙(Policy) · 조직(CDO/위원회/Steward) · 프로세스(표준/품질/보안 통제).'
              },
              {
                term: 'MDM (마스터 데이터 관리) & 데이터 리니지 (Lineage)',
                easy: 'MDM은 고객·상품·거래처 같은 핵심 기준정보의 "단일 진실 공급원(SSOT)"을 유지하는 체계이고, 리니지는 데이터가 어디서 생성돼 어떤 변환을 거쳐 리포트까지 왔는지 추적하는 계보도입니다.',
                analogy: 'MDM은 전사 공식 주민등록등본(SSOT)이고, 리니지는 식품의 농장→가공→유통 원산지 이력 추적 시스템입니다.',
                examTip: 'AI 규제 대응(학습 데이터 출처 투명성)에서 데이터 카탈로그 + 리니지가 핵심 필수 인프라로 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '데이터 거버넌스: 원칙·조직(CDO/Steward)·프로세스 기반 DAMA-DMBOK 11개 영역 통제' },
              { type: 'add', text: 'DQM 6대 기준(정·완·일·유·적·유) + 프로파일링/BR 진단 + MDM(SSOT) & 리니지' }
            ],
            paper: '<b>국제 표준:</b> DAMA International (2017), DAMA-DMBOK 2nd Edition / ISO/IEC 25012 (Data Quality Model) / K-DATA 데이터 품질관리 지침',
            hud: [
              { label: '품질 6대 기준', value: '정·완·일·유·적·유', level: 'good' },
              { label: '기준정보 통합', value: 'MDM (SSOT 단일 진실)', level: 'good' },
              { label: '추적성', value: '메타데이터 + 리니지', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'top', x: 160, y: 34, w: 500, h: 105, tone: 'violet', pulse: true, title: '전사 데이터 거버넌스 허브 (CDO · 위원회 · Data Steward)', sub: 'DAMA-DMBOK 중앙 통제 체계 — 원칙 · 조직 · 프로세스', badge: 'GOVERNANCE', badgeTone: 'violet', lines: ['• 데이터 표준화(단어·용어·도메인) · 보안/개인정보 컴플라이언스 · 데이터 수명주기 통제'] },
                { id: 'b1', x: 24, y: 174, w: 236, h: 216, tone: 'green', title: '데이터 품질관리 (DQM)', sub: 'ISO 25012 · 6대 기준', badge: 'QUALITY', badgeTone: 'green', lines: ['• 정확성 · 완전성 · 일관성', '• 유효성 · 적시성 · 유일성', '• 프로파일링 & 업무규칙(BR)', '• 값/구조/프로세스 3축 진단'] },
                { id: 'b2', x: 292, y: 174, w: 236, h: 216, tone: 'blue', title: '메타데이터 & 리니지', sub: '데이터 카탈로그 · 계보 추적', badge: 'CATALOG', badgeTone: 'blue', lines: ['• 기술/비즈니스/운영 메타', '• 원천→변환→소비 리니지', '• 변경 영향도 사전 분석', '• AI 학습데이터 출처 투명성'] },
                { id: 'b3', x: 560, y: 174, w: 230, h: 216, tone: 'amber', title: '마스터 데이터 (MDM)', sub: 'SSOT 단일 진실 공급원', badge: 'SSOT', badgeTone: 'amber', lines: ['• 고객·상품·조직 기준 통합', '• 중복/불일치 골든레코드화', '• 부서 사일로 데이터 해소', '• 전사 분석 신뢰도 확보'] }
              ],
              wires: [
                { id: 'w1', d: 'M 280 139 L 142 174', style: 'ok' },
                { id: 'w2', d: 'M 410 139 L 410 174', style: 'normal' },
                { id: 'w3', d: 'M 540 139 L 675 174', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '마이데이터(MyData)와 개인정보 전송요구권',
            badge: '데이터 주권',
            badgeTone: 'green',
            title: '마이데이터는 기업이 독점하던 개인정보 통제권을 정보주체(개인)에게 돌려주는 표준 API 생태계입니다',
            body: '<p><span class="term">마이데이터(MyData, 본인신용정보관리업 및 전 분야 확장)</span>는 여러 기관(은행·병원·통신사·공공기관)에 흩어진 내 데이터를 정보주체 본인의 명확한 동의하에 <b>안전한 표준 API</b>로 한곳에 모아 맞춤형 자산관리·헬스케어 등 서비스에 활용하는 체계입니다.</p><p>과거 스크래핑(ID/PW를 맡겨 화면을 긁어오는 위험한 방식)을 금지하고, <b>OAuth 2.0 기반 토큰 인증 + TLS 1.3 상호인증(mTLS) + 표준 REST API</b>로 전환했습니다. 특히 <b>개정 개인정보보호법(제35조의2)</b>에 따라 금융을 넘어 의료·통신·유통 등 전 분야로 <span class="term">개인정보 전송요구권</span>이 확대 시행되면서, 중계기관·정보전송자·마이데이터 사업자 간 보안과 오남용 방지가 핵심 출제 포인트가 되었습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '스크래핑(Scraping) 폐지 → 표준 API 전환의 3대 이유',
              text: '① 고객 인증서·비밀번호 위탁에 따른 <b>자격증명 탈취 위험</b>, ② 필요 이상의 <b>과다 정보 수집</b>(최소수집 원칙 위반), ③ 상대 서버 부하 및 화면 변경 시 <b>장애 취약성</b>을 해결하기 위해 표준 API + OAuth 2.0 범위(Scope) 통제로 전환했습니다.'
            },
            glossary: [
              {
                term: '개인정보 전송요구권 (Data Portability Right)',
                easy: '정보주체가 기업·기관이 보유한 자신의 개인정보를 본인 또는 제3자(마이데이터 사업자)에게 컴퓨터가 처리 가능한 표준 형식으로 전송하라고 요구할 수 있는 법적 권리입니다.',
                analogy: '통신사 번호이동처럼, 은행·병원에 쌓인 내 데이터도 내 동의만으로 원하는 서비스 앱으로 안전하게 옮겨 쓸 수 있는 권리입니다.',
                examTip: 'EU GDPR(제20조)과 한국 개인정보보호법(제35조의2)의 전 분야 마이데이터 확산을 법적 근거로 함께 명시하세요.'
              },
              {
                term: '가명정보 vs 익명정보 (데이터 3법)',
                easy: '가명정보는 추가정보 없이는 특정 개인을 알아볼 수 없게 처리한 정보(통계·연구·공익 목적 동의 없이 활용 가능)이고, 익명정보는 영구히 재식별이 불가능해 법 적용 대상에서 제외됩니다.',
                analogy: '가명정보는 이름을 "환자#402"로 바꾼 차트(대조표와 합치면 누군지 앎)이고, 익명정보는 "30대 남성 평균 혈압 120"처럼 개인을 영원히 알 수 없는 통계값입니다.',
                examTip: '가명정보 결합은 반드시 지정된 "결합전문기관"을 통해서만 수행해야 하며, 재식별 시도 시 형사처벌 대상입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '기존 스크린 스크래핑: 비밀번호 위탁·과다수집·보안 취약 → 원칙적 금지' },
              { type: 'add', text: '마이데이터 표준 API: 정보주체(OAuth2 동의) → 정보전송자 → 중계기관 → 마이데이터 사업자(mTLS)' }
            ],
            paper: '<b>법령 기준:</b> 개인정보보호법 제35조의2 (개인정보 전송요구권) / 신용정보법 / 금융보안원 마이데이터 기술 가이드라인',
            hud: [
              { label: '법적 권리', value: '개인정보 전송요구권', level: 'good' },
              { label: '보안 표준', value: 'OAuth 2.0 + mTLS + 표준 API', level: 'good' },
              { label: '핵심 원칙', value: '최소수집 · 동의 철회권', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'u', x: 24, y: 100, w: 162, h: 205, tone: 'blue', pulse: true, title: '정보주체 (개인)', sub: '데이터 주권 행사', badge: 'OWNER', badgeTone: 'blue', lines: ['• 전송요구권 행사', '• OAuth 2.0 세분화 동의', '  (항목·기간·목적 지정)', '• 언제든 동의 철회 가능'] },
                { id: 'src', x: 222, y: 100, w: 170, h: 205, tone: 'amber', title: '정보전송자', sub: '은행·병원·통신·공공', badge: 'PROVIDER', badgeTone: 'amber', lines: ['• 개인정보 보유 기관', '• 접근토큰(Token) 검증', '• 표준 JSON 포맷 변환', '• 최소 범위 데이터 제공'] },
                { id: 'hub', x: 424, y: 100, w: 162, h: 205, tone: 'violet', title: '중계/종합포털', sub: '표준 API 게이트웨이', badge: 'RELAY', badgeTone: 'violet', lines: ['• mTLS 상호 인증 암호화', '• 전송 이력·동의 영수증', '• 통합 인증(사설/공동)', '• API 규격·보안 통제'] },
                { id: 'biz', x: 618, y: 100, w: 172, h: 205, tone: 'green', pulse: true, title: '마이데이터 사업자', sub: '융합 맞춤 서비스 제공', badge: 'SERVICE', badgeTone: 'green', lines: ['• 자산·건강·생활 통합', '• AI 초개인화 추천', '• 목적 외 이용·제3자 제공', '  엄격 금지 (법적 제재)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 186 165 L 222 165', style: 'normal', label: '전송요구', labelX: 204, labelY: 150 },
                { id: 'w2', d: 'M 392 202 L 424 202', style: 'warn', label: 'API', labelX: 408, labelY: 188 },
                { id: 'w3', d: 'M 586 202 L 618 202', style: 'ok', label: 'mTLS', labelX: 602, labelY: 188 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'peb-m5',
    code: 'Stage 5',
    title: '컴퓨터 구조 · 운영체제 · 알고리즘',
    color: '#d97706',
    lessons: [
      {
        id: 'peb-5-1-cpu-mesi-gpu-npu',
        unit: '5-1',
        title: 'CPU 파이프라이닝 · 캐시 일관성(MESI) · GPU/NPU 아키텍처',
        subtitle: '명령어 병렬 처리의 해저드, 멀티코어 캐시 일관성 MESI 프로토콜, 그리고 AI 시대의 GPU/NPU 구조',
        tags: [
          { text: '컴퓨터 구조', tone: 'sand' },
          { text: 'MESI · NPU', tone: 'violet' }
        ],
        goals: [
          'CPU 파이프라이닝 5단계와 3대 해저드(구조적·데이터·제어 해저드) 및 해결 기법(포워딩·분기예측) 이해',
          '멀티코어 환경의 캐시 일관성 문제와 MESI(Modified·Exclusive·Shared·Invalid) 상태 전이 파악',
          'CPU(저지연·제어) vs GPU(SIMT 대규모 병렬) vs NPU(행렬/텐서 연산 특화·저전력) 아키텍처 비교'
        ],
        legend: [
          { kind: 'data', label: '명령어/데이터 버스 흐름' },
          { kind: 'warn', label: '스누핑(Snooping) 무효화 신호' },
          { kind: 'ok', label: '병렬 가속 처리' }
        ],
        steps: [
          {
            short: '파이프라이닝 해저드 & MESI 캐시 일관성',
            badge: 'CPU · 캐시',
            badgeTone: 'amber',
            title: '멀티코어가 각자 캐시를 갖고 일할 때, 한 코어가 값을 고치면 MESI 프로토콜이 다른 코어 캐시를 무효화합니다',
            body: '<p>CPU는 자동차 조립라인처럼 명령어를 <b>인출(IF)→해독(ID)→실행(EX)→메모리(MEM)→쓰기(WB)</b> 5단계로 겹쳐 실행하는 <span class="term">파이프라이닝(Pipelining)</span>으로 처리량(Throughput)을 높입니다. 이때 발생하는 3대 병목이 <b>구조적 해저드</b>(자원 충돌), <b>데이터 해저드</b>(앞 결과 대기 → <code>Forwarding</code> 해결), <b>제어 해저드</b>(분기 명령 → <code>분기 예측</code> 해결)입니다.</p><p>또한 멀티코어 CPU는 코어마다 독립된 L1/L2 캐시를 가지므로 같은 메모리 주소 값이 서로 달라지는 <b>캐시 일관성(Cache Coherence)</b> 문제가 생깁니다. 이를 해결하는 대표적 스누핑(Snooping) 프로토콜이 캐시 라인을 <b>M(수정됨)·E(독점)·S(공유)·I(무효)</b> 4상태로 관리하는 <span class="term">MESI 프로토콜</span>입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: MESI는 공유 화이트보드 4가지 상태 딱지!',
              text: '나만 복사해 와서 고친 값(<b>M</b>: 메모리와 다름), 나만 갖고 있지만 아직 안 고친 값(<b>E</b>), 여러 코어가 같이 읽는 값(<b>S</b>), 남이 고쳐서 이제 버려야 할 쓰레기 값(<b>I</b>). 누군가 쓰기를 하면 버스(Snooping)로 소리쳐 남의 S를 모두 I로 바꿉니다!'
            },
            glossary: [
              {
                term: '파이프라인 해저드 3종 (구조 · 데이터 · 제어)',
                easy: '파이프라인의 다음 명령어가 하드웨어 충돌(구조), 이전 결과 미완성(데이터), if문 분기 방향 미확정(제어) 때문에 멈추는(Stall) 현상입니다.',
                analogy: '세탁기·건조기·다림질 공정을 겹쳐 돌릴 때 건조기가 1대뿐이거나(구조), 빨래가 덜 말랐거나(데이터), 비가 와서 외출을 취소할지 몰라 멈추는(제어) 상황입니다.',
                examTip: '해결책 짝꿍: 구조적(하버드 구조 분리) · 데이터(Forwarding/Bypassing, 비순차 실행) · 제어(동적 분기 예측, 투기적 실행).'
              },
              {
                term: 'MESI 프로토콜 (Cache Coherence)',
                easy: '멀티코어 캐시 라인을 Modified(수정·유일), Exclusive(깨끗·유일), Shared(깨끗·공유), Invalid(무효) 4상태로 전이시켜 모든 코어가 최신 값을 보게 하는 프로토콜입니다.',
                analogy: '팀원들이 복사해 간 문서 중 한 명이 수정하면 즉시 단체방에 "내 것이 최신본(M)이니 너희 사본은 폐기(I)해!"라고 알리는 규칙입니다.',
                examTip: 'False Sharing(거짓 공유: 서로 다른 변수가 같은 64B 캐시 라인에 묶여 불필요한 M<->I 핑퐁으로 성능이 폭락하는 현상)을 함께 쓰면 고득점입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '파이프라인 3대 해저드: 구조적(자원분리) · 데이터(포워딩) · 제어(분기예측)' },
              { type: 'add', text: 'MESI 4상태(M·E·S·I) + Bus Snooping(버스 감시)으로 멀티코어 캐시 일관성 유지' }
            ],
            paper: '<b>핵심 원전:</b> John L. Hennessy & David A. Patterson (2019), Computer Architecture: A Quantitative Approach (6th Edition)',
            hud: [
              { label: '파이프라인 병목', value: '구조 · 데이터 · 제어 해저드', level: 'warn' },
              { label: '캐시 일관성', value: 'MESI (M·E·S·I) + Snooping', level: 'good' },
              { label: '성능 함정', value: 'False Sharing (거짓 공유)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 38, w: 230, h: 170, tone: 'green', pulse: true, title: 'Core 1 (L1 캐시)', sub: '주소 0x100 값 수정(Write)', badge: 'M (Modified)', badgeTone: 'green', lines: ['• 기존 S → 수정하며 M 전이', '• 버스에 Invalidate 방송', '• 메모리보다 최신값 독점 보유', '• 추후 Write-Back 수행'] },
                { id: 'c2', x: 295, y: 38, w: 230, h: 170, tone: 'red', title: 'Core 2 (L1 캐시)', sub: '버스 감시(Snooping) 수신', badge: 'I (Invalid)', badgeTone: 'red', lines: ['• Core 1의 무효화 신호 감지', '• 기존 S → I(무효) 즉시 전이', '• 다음 읽기 시 캐시 미스 발생', '• 최신값을 Core 1/메모리서 수신'] },
                { id: 'c3', x: 566, y: 38, w: 224, h: 170, tone: 'blue', title: 'Core 3 (L1 캐시)', sub: '다른 주소 0x200 단독 읽기', badge: 'E (Exclusive)', badgeTone: 'blue', lines: ['• 아무도 안 가진 주소 최초 로드', '• E 상태: 메모리와 동일·독점', '• 추후 수정 시 버스 방송 없이', '  즉시 M으로 고속 전이 가능'] },
                { id: 'bus', x: 24, y: 242, w: 766, h: 150, tone: 'amber', title: '공유 시스템 버스 (Bus Snooping) & 메인 메모리 (DRAM)', sub: '코어 수가 64개 이상 대규모일 때는 버스 병목 해소를 위해 디렉터리 기반(Directory-Based) 프로토콜로 확장', badge: 'COHERENCE BUS', badgeTone: 'amber', lines: ['• 4상태 요약: [M: 나만 보유·변경됨]  [E: 나만 보유·깨끗]  [S: 여럿 공유·깨끗]  [I: 무효·폐기]', '• CPU 파이프라이닝(IF-ID-EX-MEM-WB) + 캐시 지역성(시간/공간 지역성) + MESI가 현대 프로세서 성능의 3대 축'] }
              ],
              wires: [
                { id: 'w1', d: 'M 139 208 L 139 242', style: 'ok', label: 'Invalidate 방송', labelX: 192, labelY: 228 },
                { id: 'w2', d: 'M 410 242 L 410 208', style: 'bad', label: 'S → I 무효화', labelX: 462, labelY: 228 },
                { id: 'w3', d: 'M 678 242 L 678 208', style: 'normal', label: '독점 로드', labelX: 722, labelY: 228 }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: 'CPU vs GPU vs NPU (AI 반도체 아키텍처)',
            badge: 'AI 하드웨어',
            badgeTone: 'violet',
            title: 'CPU는 천재 소수(직렬 제어), GPU는 수천 명의 일꾼(병렬 연산), NPU는 AI 행렬 곱셈 전용 가속기입니다',
            body: '<p>생성형 AI와 딥러닝 폭발로 폰 노이만 구조의 메모리 병목(Memory Wall)을 돌파하기 위한 <span class="term">이기종 컴퓨팅(Heterogeneous Computing)</span>이 핵심이 되었습니다. <b>CPU</b>는 복잡한 분기 제어·대용량 캐시·소수 고성능 코어로 <b>저지연(Low Latency) 직렬 처리</b>에 최적화되어 있습니다.</p><p>반면 <b>GPU</b>는 제어부를 줄이고 수천 개의 단순 연산 코어(CUDA/Tensor Core)를 집적해 동일 명령을 대량 데이터에 동시 수행하는 <b>SIMT(고처리량 Throughput)</b> 구조입니다. 여기서 한 걸음 더 나아간 <span class="term">NPU(Neural Processing Unit · TPU)</span>는 딥러닝의 핵심인 <b>행렬 곱셈·누적(MAC)</b>을 시스톨릭 어레이(Systolic Array)와 저정밀도(FP8/INT8)로 초저전력 처리하며, 최근에는 메모리 안에서 직접 연산하는 <b>PIM(Processing-in-Memory)</b>과 <b>HBM(고대역폭 메모리)</b>으로 발전하고 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '답안지 최신 키워드 3종: HBM · 시스톨릭 어레이(Systolic Array) · PIM',
              text: 'AI 반도체의 진짜 병목은 연산 속도가 아니라 "메모리에서 연산기로 가중치를 옮기는 대역폭(Memory Wall)"입니다. DRAM을 수직 적층해 대역폭을 키운 <b>HBM</b>과 메모리 내부에 연산기를 심은 <b>PIM</b>을 해결책으로 제시하세요.'
            },
            glossary: [
              {
                term: 'NPU (Neural Processing Unit · 신경망처리장치)',
                easy: '인공신경망의 대규모 행렬 곱셈·합산(MAC) 연산에 특화 설계되어 GPU 대비 월등한 전력 효율(TOPS/W)을 내는 AI 전용 반도체입니다.',
                analogy: '만능 주방장(CPU)이나 다목적 대형 공장(GPU)이 아니라, 오직 AI 행렬 계산만 초고속·저전력으로 찍어내는 전용 특화 라인입니다.',
                examTip: 'TPU(Google)의 시스톨릭 어레이 구조, 양자화(INT8/FP8) 지원, 온디바이스(Edge) AI 적용 장점이 단골 출제입니다.'
              },
              {
                term: '폰 노이만 병목 (Memory Wall) & HBM / PIM',
                easy: 'CPU/GPU 연산 속도는 빛처럼 빨라졌는데 메모리 전송 속도가 못 따라가 연산기가 놀게 되는 현상(병목)과, 이를 해결하는 고대역폭 적층 메모리(HBM)·연산내장 메모리(PIM)입니다.',
                analogy: '천재 요리사가 칼질은 1초 만에 끝나는데 창고에서 식재료를 가져오는 통로가 좁아 기다리는 병목을, 10차선 엘리베이터(HBM)나 창고 안 도마(PIM)로 해결하는 원리입니다.',
                examTip: 'CXL(Compute Express Link) 메모리 풀링까지 언급하면 최신 컴퓨터 구조 트렌드 만점입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'CPU(소수 고성능·저지연) vs GPU(수천 코어·SIMT·범용 AI 학습) vs NPU(MAC/Systolic·초저전력 추론)' },
              { type: 'add', text: 'Memory Wall 돌파 기술: HBM(수직 적층 고대역폭) · PIM(메모리 내 연산) · CXL(메모리 풀링)' }
            ],
            paper: '<b>핵심 원전:</b> Norman P. Jouppi et al. (2017), In-Datacenter Performance Analysis of a Tensor Processing Unit (Google TPU), ISCA 2017',
            hud: [
              { label: 'CPU 강점', value: '복잡 제어 · 저지연(Latency)', level: 'neutral' },
              { label: 'GPU 강점', value: 'SIMT 병렬 · AI 학습 표준', level: 'good' },
              { label: 'NPU/PIM', value: '행렬 특화 · 전성비 · Memory Wall 해결', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cpu', x: 24, y: 38, w: 236, h: 232, tone: 'blue', title: 'CPU (중앙처리장치)', sub: '소수 고성능 코어 · 직렬 제어', badge: 'LATENCY', badgeTone: 'blue', lines: ['• 거대한 제어장치 + 대용량 캐시', '• 복잡한 분기·OS·트랜잭션 제어', '• 코어 수: 수십 개 수준', '• 목표: 단일 작업 최소 지연', '• 한계: 대규모 행렬 연산 비효율'] },
                { id: 'gpu', x: 292, y: 38, w: 236, h: 232, tone: 'violet', pulse: true, title: 'GPU (그래픽/AI 가속기)', sub: '수천 개 코어 · SIMT 대량 병렬', badge: 'THROUGHPUT', badgeTone: 'violet', lines: ['• 제어 최소화 + 수천 ALU/Tensor', '• 대규모 병렬 부동소수점 연산', '• CUDA 소프트웨어 생태계 장악', '• 용도: 초거대 LLM 학습 · HPC', '• 한계: 높은 소비전력 · 고비용'] },
                { id: 'npu', x: 560, y: 38, w: 230, h: 232, tone: 'green', pulse: true, title: 'NPU / TPU (AI 전용칩)', sub: 'Systolic Array · 행렬 특화', badge: 'EFFICIENCY', badgeTone: 'green', lines: ['• 행렬 곱셈/누적(MAC) 전용 회로', '• 저정밀도(FP8/INT8) 초고효율', '• GPU 대비 압도적 전성비(TOPS/W)', '• 용도: 대규모 추론 · 온디바이스 AI', '• 과제: 컴파일러·SW 생태계 확보'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'amber', title: '폰 노이만 병목(Memory Wall) 돌파 3대 기술: HBM (초고대역폭 적층) · PIM (메모리 내 연산) · CXL (메모리 풀링)', sub: 'AI 시대의 경쟁력은 단순 칩 연산력(FLOPS)을 넘어 메모리 대역폭과 전력 효율(TCO) 최적화 아키텍처로 이동', badge: 'NEXT GEN', badgeTone: 'amber', lines: ['• 학습(GPU + HBM 클러스터)과 추론(NPU + 양자화 + PIM)을 워크로드별로 조합하는 이기종(Heterogeneous) 전략이 핵심'] }
              ],
              wires: [
                { id: 'w1', d: 'M 260 154 L 292 154', style: 'normal' },
                { id: 'w2', d: 'M 528 154 L 560 154', style: 'ok' },
                { id: 'w3', d: 'M 410 270 L 410 298', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-5-2-os-process-deadlock',
        unit: '5-2',
        title: '프로세스 · 스레드 · 스케줄링 · 교착상태(Deadlock) · 동기화',
        subtitle: 'OS 커널의 CPU 배분 원리, 임계영역 동기화(뮤텍스/세마포어), 그리고 교착상태 4대 조건과 해결법',
        tags: [
          { text: '운영체제 OS', tone: 'blue' },
          { text: '데드락 · 동기화', tone: 'sand' }
        ],
        goals: [
          '프로세스(독립 메모리)와 스레드(Code/Data/Heap 공유, Stack 독립)의 문맥교환 비용 차이 이해',
          'CPU 스케줄링(비선점 FCFS/SJF vs 선점 RR/SRTF/MLFQ)과 기아(Starvation)·에이징 파악',
          '교착상태(Deadlock) 4대 필요조건(상호배제·점유대기·비선점·순환대기)과 4대 해결책(예방·회피·탐지·무시) 완벽 암기'
        ],
        legend: [
          { kind: 'data', label: 'CPU 스케줄링 · 상태 전이' },
          { kind: 'bad', label: '교착상태 순환대기(Deadlock)' },
          { kind: 'ok', label: '동기화 · 안전 상태(Banker)' }
        ],
        steps: [
          {
            short: '프로세스/스레드 · CPU 스케줄링 · 동기화',
            badge: 'OS 핵심',
            badgeTone: 'blue',
            title: '스레드는 메모리를 공유해 전환이 빠르지만, 공유 자원 동시 접근을 뮤텍스·세마포어로 반드시 지켜야 합니다',
            body: '<p><span class="term">프로세스(Process)</span>는 실행 중인 프로그램으로 독립된 가상 주소공간(Code·Data·Heap·Stack)과 PCB를 가져 안전하지만 <b>문맥교환(Context Switch)</b> 비용이 큽니다. 반면 <span class="term">스레드(Thread)</span>는 프로세스 내에서 <b>Stack과 레지스터만 독립</b>하고 나머지 메모리(Code·Data·Heap)를 공유해 전환이 초고속이지만, 공유 변수에 동시 접근하면 <b>경쟁 조건(Race Condition)</b>이 터집니다.</p><p>OS는 다중 작업에 CPU를 배분하기 위해 <b>선점형 스케줄링</b>(Round-Robin 시분할, SRTF, <b>MLFQ 다단계 피드백 큐</b>)을 사용하며, 공유 자원 구간인 <b>임계 영역(Critical Section)</b>은 상호배제·진행·한정대기 3조건을 만족하는 <b>뮤텍스(Mutex: 소유권 있는 이진 락)</b>나 <b>세마포어(Semaphore: 카운팅 신호기)</b>로 동기화합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '뮤텍스(Mutex) vs 세마포어(Semaphore) 1초 구분 비유',
              text: '<b>뮤텍스</b>는 열쇠가 1개뿐인 1인 화장실(열쇠를 잠근 사람만 풀 수 있음 — 소유권 O)이고, <b>세마포어</b>는 빈 자리 숫자를 보여주는 공영주차장 전광판(N대 동시 입장 가능, 다른 스레드가 신호 signal 가능 — 소유권 X)입니다.'
            },
            glossary: [
              {
                term: '문맥 교환 (Context Switching)',
                easy: 'CPU가 현재 실행 중인 프로세스/스레드의 상태(레지스터, PC 등)를 PCB/TCB에 저장하고 다음 작업의 상태를 복원해 전환하는 작업입니다.',
                analogy: '요리사가 한식 요리를 잠시 멈추고 진행 메모를 남긴 뒤 중식 요리 레시피로 손을 바꾸는 준비 시간(순수 오버헤드)입니다.',
                examTip: '스레드 전환은 주소공간(페이지 테이블·TLB)을 비우지 않아도 되므로 프로세스 문맥교환보다 훨씬 빠릅니다.'
              },
              {
                term: 'MLFQ (Multi-Level Feedback Queue, 다단계 피드백 큐)',
                easy: '우선순위가 다른 여러 큐를 두고, CPU를 오래 쓰는 작업은 하위 큐로 내리고, 대기 시간이 긴 작업은 에이징(Aging)으로 올려 응답성과 기아 방지를 모두 잡는 현대 OS 표준 스케줄러입니다.',
                analogy: '은행에서 1분짜리 단순 업무는 빠른 창구에서 즉시 처리하고, 오래 걸리는 대출 상담은 전용 상담실로 이동시키되 오래 기다린 손님은 우선 호출하는 방식입니다.',
                examTip: 'SJF/우선순위 스케줄링의 "기아 현상(Starvation)" 해결책이 바로 "에이징(Aging: 대기시간 비례 우선순위 상승)"입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '프로세스(완전 격리 · 고비용 전환) vs 스레드(Heap/Data 공유 · 저비용 전환 · 동기화 필수)' },
              { type: 'add', text: '임계영역 3조건(상호배제·진행·한정대기) + Mutex(이진·소유권) vs Semaphore(카운팅·신호)' }
            ],
            paper: '<b>핵심 원전:</b> Abraham Silberschatz et al. (2018), Operating System Concepts (10th Edition — Dinosaur Book)',
            hud: [
              { label: '스레드 공유', value: 'Code·Data·Heap (Stack 독립)', level: 'good' },
              { label: '현대 스케줄러', value: 'MLFQ + Aging(기아방지)', level: 'good' },
              { label: '동기화 도구', value: 'Mutex · Semaphore · Monitor', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'proc', x: 24, y: 38, w: 358, h: 235, tone: 'blue', title: '프로세스 & 멀티스레드 메모리 구조', sub: '공유 영역(동기화 대상) vs 독립 영역', badge: 'MEMORY', badgeTone: 'blue', lines: ['• [공유] Code(명령어) · Data(전역) · Heap(동적)', '• [독립] Thread 1: Stack + PC + 레지스터', '• [독립] Thread 2: Stack + PC + 레지스터', '• 장점: 고속 문맥교환(TLB 유지) · 통신 간편', '• 위험: 공유 Heap 동시 쓰기 → Race Condition'] },
                { id: 'sync', x: 432, y: 38, w: 358, h: 235, tone: 'green', pulse: true, title: '임계영역 동기화 & CPU 스케줄링', sub: '상호배제 · 진행 · 한정대기 보장', badge: 'SYNC & CPU', badgeTone: 'green', lines: ['• Mutex: 1개 락, 잠근 스레드만 해제(소유권)', '• Semaphore: P(wait)/V(signal), N개 자원 허용', '• Monitor: 언어 차원 캡슐화(Java synchronized)', '• 스케줄링: RR(시분할) · MLFQ(현대 표준)', '• 기아(Starvation) 방지: Aging(노화 기법)'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'amber', title: '프로세스 5상태 전이: New → Ready(준비큐) ⇄ Running(CPU 실행) → Waiting(I/O 대기) → Terminated', sub: '주의: 우선순위 역전(Priority Inversion) 발생 시 우선순위 상속(Priority Inheritance) 프로토콜로 해결!', badge: 'STATE FLOW', badgeTone: 'amber', lines: ['• Running → Ready(타임퀀텀 만료/선점), Running → Waiting(I/O 요청/Lock 대기), Waiting → Ready(I/O 완료 인터럽트)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 382 155 L 432 155', style: 'ok', label: '임계영역 보호', labelX: 407, labelY: 140 },
                { id: 'w2', d: 'M 410 273 L 410 298', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '교착상태(Deadlock) 4대 조건 & 해결전략',
            badge: '필수 암기',
            badgeTone: 'red',
            title: '서로 상대방이 쥔 열쇠를 기다리며 영원히 멈추는 교착상태는 4대 조건 중 1개만 깨면 예방됩니다',
            body: '<p><span class="term">교착상태(Deadlock)</span>는 둘 이상의 프로세스가 서로 점유한 자원을 놓아주기를 무한정 기다리며 시스템이 완전히 멈추는 치명적 장애입니다. Coffman이 증명한 <b>4대 필요조건이 동시에 모두 성립</b>해야 발생합니다: <b>① 상호 배제(Mutual Exclusion) ② 점유와 대기(Hold &amp; Wait) ③ 비선점(No Preemption) ④ 순환 대기(Circular Wait)</b>.</p><p>해결 전략은 4가지입니다: <b>1. 예방(Prevention)</b>(4조건 중 1개 원천 차단 — 자원 번호 오름차순 할당으로 순환대기 제거), <b>2. 회피(Avoidance)</b>(<b>은행원 알고리즘 Banker\'s Algorithm</b>으로 안전 상태 Safe State일 때만 할당), <b>3. 탐지 및 회복(Detection &amp; Recovery)</b>(자원할당그래프/Wait-For Graph 사이클 탐지 후 희생자 종료·롤백), <b>4. 무시(Ostrich 타조 알고리즘)</b>(발생이 드문 범용 OS에서 비용 대비 무시).</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '교착상태 4대 조건 암기 공식: "상 · 점 · 비 · 순"',
              text: '<b>상</b>호배제 · <b>점</b>유와 대기 · <b>비</b>선점 · <b>순</b>환대기! 그리고 실무 DB/OS에서는 예방·회피의 오버헤드가 너무 커서 <b>탐지 후 회복(DBMS 데드락 타임아웃/희생자 롤백)</b> 또는 <b>순환대기 방지(락 획득 순서 통일)</b>를 가장 많이 씁니다.'
            },
            glossary: [
              {
                term: '교착상태 4대 필요조건 (상·점·비·순)',
                easy: '자원을 한 번에 한 명만 쓰고(상호배제), 하나를 쥔 채 남의 것을 기다리고(점유대기), 뺏을 수 없으며(비선점), 원형으로 서로를 기다릴 때(순환대기) 교착상태가 발생합니다.',
                analogy: '외나무다리(상호배제) 양쪽에서 두 사람이 각자 자기 칸을 밟은 채(점유대기) 강제로 밀칠 수 없고(비선점) 서로 비키기만 기다리는(순환대기) 대치 상황입니다.',
                examTip: '4조건 중 하나라도 부정하면 교착상태는 절대 발생하지 않으나, 자원 이용률 저하와 기아 현상이라는 트레이드오프가 따릅니다.'
              },
              {
                term: '은행원 알고리즘 (Banker\'s Algorithm — Dijkstra)',
                easy: '자원을 빌려주기 전에 "이 요청을 들어줘도 모든 프로세스가 안전하게 끝날 수 있는 순서(Safe Sequence)가 존재하는가?"를 미리 시뮬레이션해 안전 상태일 때만 승인하는 회피 기법입니다.',
                analogy: '은행원이 대출을 승인하기 전, 모든 고객이 최대 한도를 요구해도 파산하지 않고 상환 순서를 돌릴 수 있는지 미리 계산해 보는 심사입니다.',
                examTip: '단점: 모든 프로세스의 최대 자원 요구량을 사전에 알아야 하고 프로세스 수가 고정돼야 해 범용 OS에는 적용이 어렵습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '발생 4대 조건(AND 조건): 상호배제 · 점유대기 · 비선점 · 순환대기' },
              { type: 'add', text: '해결 4대 전략: 예방(조건 1개 제거) · 회피(은행원 Safe State) · 탐지/회복(RAG/희생자) · 무시(Ostrich)' }
            ],
            paper: '<b>핵심 원전:</b> E. G. Coffman et al. (1971), System Deadlocks, ACM Computing Surveys / E. W. Dijkstra (1965), Banker\'s Algorithm',
            hud: [
              { label: '발생 4조건', value: '상·점·비·순 (동시 충족)', level: 'bad' },
              { label: '회피 알고리즘', value: 'Banker\'s (Safe State)', level: 'good' },
              { label: '실무 주류', value: '순서 통일 + 탐지/롤백', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 42, w: 185, h: 120, tone: 'red', pulse: true, title: 'Process P1', sub: '자원 R1 점유 중', badge: 'HOLD R1', badgeTone: 'red', lines: ['• 자원 R2 할당 대기', '• R2 없이는 R1 미반납'] },
                { id: 'p2', x: 24, y: 235, w: 185, h: 120, tone: 'red', pulse: true, title: 'Process P2', sub: '자원 R2 점유 중', badge: 'HOLD R2', badgeTone: 'red', lines: ['• 자원 R1 할당 대기', '• 순환대기 사이클 완성!'] },
                { id: 'cond', x: 256, y: 38, w: 246, h: 354, tone: 'amber', title: '교착상태 4대 조건 (상·점·비·순)', sub: '4가지 모두 성립 시 Deadlock', badge: 'COFFMAN 4', badgeTone: 'amber', lines: ['• 1. 상호 배제 (Mutual Exclusion)', '  한 번에 한 프로세스만 사용', '• 2. 점유와 대기 (Hold & Wait)', '  자원 보유한 채 추가 대기', '• 3. 비선점 (No Preemption)', '  강제로 자원을 빼앗지 못함', '• 4. 순환 대기 (Circular Wait)', '  P1→R2→P2→R1 원형 고리'] },
                { id: 'sol', x: 540, y: 38, w: 250, h: 354, tone: 'green', title: '4대 해결 전략 비교', sub: '비용 <-> 안전성 트레이드오프', badge: 'SOLUTIONS', badgeTone: 'green', lines: ['• [예방] 4조건 중 1개 원천 파괴', '  (자원 번호순 할당 → 순환 제거)', '• [회피] Banker\'s Algorithm', '  Safe State 검증 후 할당', '• [탐지·회복] Wait-For Graph', '  사이클 탐지 후 희생자 롤백', '• [무시] 타조 알고리즘(Linux/Win)', '  드문 발생 → 재시작이 저비용'] }
              ],
              wires: [
                { id: 'w1', d: 'M 116 162 L 116 235', style: 'bad', label: 'Wait R2', labelX: 74, labelY: 202 },
                { id: 'w2', d: 'M 140 235 L 140 162', style: 'bad', label: 'Wait R1', labelX: 180, labelY: 202 },
                { id: 'w3', d: 'M 209 195 L 256 195', style: 'warn' },
                { id: 'w4', d: 'M 502 195 L 540 195', style: 'ok', label: '해결', labelX: 521, labelY: 180 }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-5-3-virtual-memory',
        unit: '5-3',
        title: '가상 메모리: 페이징 · 세그멘테이션 · 페이지 교체(LRU/LFU)',
        subtitle: 'RAM보다 큰 프로그램을 실행하는 MMU 주소 변환 원리와 스래싱(Thrashing) 방지 기법',
        tags: [
          { text: '가상 메모리', tone: 'violet' },
          { text: 'OS 성능', tone: 'blue' }
        ],
        goals: [
          '페이징(고정 크기 · 내부 단편화) vs 세그멘테이션(가변 논리 크기 · 외부 단편화) 비교',
          'TLB(고속 주소 캐시)와 페이지 테이블을 통한 가상주소 → 물리주소 변환 흐름 도식화',
          '페이지 교체 알고리즘(OPT · FIFO/Belady 모순 · LRU · LFU · Clock)과 스래싱·워킹셋 이해'
        ],
        legend: [
          { kind: 'data', label: '가상 주소 변환(MMU)' },
          { kind: 'ok', label: 'TLB 캐시 히트 (초고속)' },
          { kind: 'bad', label: 'Page Fault · 스래싱 경보' }
        ],
        steps: [
          {
            short: '페이징 · 세그멘테이션 & TLB 주소 변환',
            badge: '메모리 관리',
            badgeTone: 'blue',
            title: '가상 메모리는 4KB 페이지 조각으로 쪼개 필요한 부분만 RAM에 올려, 물리 RAM보다 큰 앱을 돌립니다',
            body: '<p><span class="term">가상 메모리(Virtual Memory)</span>는 프로그램 전체가 아니라 <b>당장 실행에 필요한 조각만 물리 RAM에 적재(요구 페이징 Demand Paging)</b>하고 나머지는 디스크(Swap)에 두는 핵심 OS 기술입니다. 메모리 분할 방식은 2가지입니다: ① <b>페이징(Paging)</b>은 4KB 고정 크기로 나누어 외부 단편화가 없지만 마지막 조각에 <b>내부 단편화</b>가 생깁니다. ② <b>세그멘테이션(Segmentation)</b>은 코드·스택 등 논리 단위 가변 크기로 나누어 보호·공유에 유리하지만 <b>외부 단편화</b>가 발생합니다.</p><p>CPU가 가상주소를 내면 하드웨어 <span class="term">MMU</span>가 먼저 초고속 연관 캐시인 <span class="term">TLB(Translation Lookaside Buffer)</span>를 조회합니다. TLB 히트면 1사이클 만에 물리주소를 얻고, 미스면 메인 메모리의 페이지 테이블을 조회합니다. 페이지가 RAM에 없으면 <b>Page Fault 인터럽트</b>가 발생해 디스크에서 읽어옵니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 책 전체(디스크) 중 지금 읽는 5쪽(RAM)만 책상에 펼쳐두기',
              text: '1,000페이지 백과사전(가상 메모리)을 작은 책상(RAM)에서 읽을 때, 당장 보는 5페이지만 책상에 두고 필요할 때마다 책장(디스크)에서 바꿔 끼우는 것이 요구 페이징이며, 자주 찾는 쪽번호 포스트잇이 바로 TLB입니다.'
            },
            glossary: [
              {
                term: 'TLB (Translation Lookaside Buffer)',
                easy: '가상 페이지 번호와 물리 프레임 번호의 매핑을 CPU 내부 초고속 하드웨어 캐시에 저장해 메모리 2회 접근을 1회로 줄이는 주소 변환 캐시입니다.',
                analogy: '두꺼운 책의 목차(페이지 테이블)를 매번 맨 앞으로 넘겨 찾지 않고, 자주 보는 장의 쪽번호를 손바닥 메모지에 적어둔 단축표입니다.',
                examTip: '유효 접근 시간(EAT) 공식: 히트율 98%일 때 평균 메모리 접근 속도가 2배 가까이 빨라집니다.'
              },
              {
                term: '내부 단편화 vs 외부 단편화',
                easy: '내부 단편화는 고정 크기 칸(페이지)에 작은 데이터를 넣어 칸 안에 남는 빈 공간이고, 외부 단편화는 가변 크기 할당/해제 후 중간중간 흩어져 못 쓰는 자투리 공간입니다.',
                analogy: '내부 단편화는 10인용 방에 7명이 들어가 3자리가 비는 것이고, 외부 단편화는 주차장 곳곳에 반 칸씩 비어 총합은 2대분인데 차 1대도 못 대는 상황입니다.',
                examTip: '페이징은 외부 단편화 없음(내부만 존재), 세그멘테이션은 내부 단편화 없음(외부만 존재). 현대 x86은 페이징 기반(또는 세그먼트+페이징)을 씁니다.'
              }
            ],
            changes: [
              { type: 'add', text: '페이징(고정 4KB · 외부단편화 X · 내부단편화 O) vs 세그멘테이션(가변 논리 · 보호/공유 유리 · 외부단편화 O)' },
              { type: 'add', text: 'MMU 주소 변환 경로: CPU 가상주소 → TLB 조회(Hit 즉시 변환 / Miss 시 페이지 테이블) → 물리 RAM' }
            ],
            paper: '<b>핵심 원전:</b> Peter J. Denning (1970), Virtual Memory, ACM Computing Surveys / Silberschatz OS Concepts Ch. 9~10',
            hud: [
              { label: '페이징 특성', value: '고정 크기 · 외부단편화 0', level: 'good' },
              { label: '가속 캐시', value: 'TLB (주소 변환 캐시)', level: 'good' },
              { label: '부재 시 처리', value: 'Page Fault → 디스크 로드', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'cpu', x: 24, y: 110, w: 155, h: 195, tone: 'blue', pulse: true, title: 'CPU (가상주소)', sub: '[페이지 p | 오프셋 d]', badge: 'VIRTUAL', badgeTone: 'blue', lines: ['• 논리적 연속 주소 생성', '• 64비트 광대한 주소공간', '• MMU에 변환 요청'] },
                { id: 'tlb', x: 222, y: 40, w: 225, h: 145, tone: 'green', pulse: true, title: 'TLB (고속 주소 캐시)', sub: '연관 메모리 · 98%+ 히트', badge: 'TLB HIT', badgeTone: 'green', lines: ['• p → 프레임 f 즉시 매핑', '• 메모리 추가 접근 0회', '• 지역성(Locality) 극대화'] },
                { id: 'pt', x: 222, y: 222, w: 225, h: 168, tone: 'amber', title: '페이지 테이블 (RAM)', sub: 'TLB Miss 시 조회', badge: 'TLB MISS', badgeTone: 'amber', lines: ['• Valid/Invalid 비트 확인', '• Valid=1: 물리프레임 획득', '• Valid=0: Page Fault 트랩!', '• 다단계 페이지 테이블 절약'] },
                { id: 'ram', x: 492, y: 40, w: 298, h: 165, tone: 'violet', title: '물리 메모리 (RAM · 프레임 f)', sub: '[프레임 f | 오프셋 d] 결합', badge: 'PHYSICAL', badgeTone: 'violet', lines: ['• 비연속 프레임에 안전 분산 적재', '• 프로세스 간 메모리 완벽 격리', '• 빈 프레임 부족 시 교체 알고리즘 가동'] },
                { id: 'disk', x: 492, y: 235, w: 298, h: 155, tone: 'red', title: '디스크 (Swap / Backing Store)', sub: 'Page Fault 시 디스크 I/O (수 ms)', badge: 'SLOW I/O', badgeTone: 'red', lines: ['• RAM 대비 수만 배 느린 지연', '• 필요 페이지만 적재(Demand Paging)', '• 교체 대상 Dirty 페이지는 Write-Back'] }
              ],
              wires: [
                { id: 'w1', d: 'M 179 175 L 222 112', style: 'ok', label: '1차 조회', labelX: 198, labelY: 126 },
                { id: 'w2', d: 'M 179 235 L 222 300', style: 'warn', label: 'Miss 시', labelX: 198, labelY: 288 },
                { id: 'w3', d: 'M 447 112 L 492 112', style: 'ok', label: 'Hit 즉시', labelX: 469, labelY: 98 },
                { id: 'w4', d: 'M 447 310 L 492 310', style: 'bad', label: 'Page Fault', labelX: 469, labelY: 296 },
                { id: 'w5', d: 'M 641 235 L 641 205', style: 'warn', label: 'Swap-In', labelX: 678, labelY: 222 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'w4', kind: 'bad', count: 1, speed: 0.34 },
                { wire: 'w5', kind: 'warn', count: 1, speed: 0.34 }
              ]
            }
          },
          {
            short: '페이지 교체(LRU/LFU)와 스래싱(Thrashing)',
            badge: '교체 · 스래싱',
            badgeTone: 'red',
            title: 'RAM이 꽉 차면 누구를 내쫓을까? LRU가 실무 표준이며, 메모리가 부족하면 CPU가 노는 스래싱이 터집니다',
            body: '<p>RAM 프레임이 가득 찬 상태에서 Page Fault가 나면 기존 페이지 하나를 내쫓는 <b>페이지 교체 알고리즘</b>이 동작합니다. ① <b>OPT(최적)</b>: 미래에 가장 늦게 쓰일 것 교체(이론적 하한선, 구현 불가). ② <b>FIFO</b>: 가장 먼저 들어온 것 교체(프레임을 늘렸는데 오히려 폴트가 늘어나는 <b>Belady\'s Anomaly</b> 발생!). ③ <b>LRU(Least Recently Used)</b>: 가장 오랫동안 안 쓰인 것 교체(시간 지역성 반영, 가장 우수). ④ <b>LFU</b>: 참조 횟수가 가장 적은 것 교체. ⑤ <b>Clock(2차 기회)</b>: 참조 비트로 LRU를 저비용 근사 구현.</p><p>만약 프로세스가 자주 쓰는 핵심 페이지 집합(<span class="term">워킹셋 Working Set</span>)만큼도 RAM을 못 받으면, CPU가 연산 대신 디스크 페이지 교체만 무한 반복하며 <b>CPU 이용률이 0% 가까이 추락하는 <span class="term">스래싱(Thrashing)</span></b>이 발생합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '스래싱(Thrashing) 방지 2대 공식: 워킹셋(Working Set) & PFF(부재 빈도)',
              text: '스래싱이 터지면 다중 프로그래밍 정도(실행 프로세스 수)를 즉시 줄여야 합니다. 사전 예방책으로는 지역성 기반의 <b>워킹셋 모델</b>(각 프로세스에 필요한 최소 프레임 보장)과 <b>PFF(Page Fault Frequency)</b> 상·하한선 동적 프레임 조절이 정석입니다.'
            },
            glossary: [
              {
                term: 'Belady의 모순 (Belady\'s Anomaly)',
                easy: 'FIFO 페이지 교체 알고리즘에서 물리 메모리 프레임 수를 더 늘려줬는데도 오히려 페이지 부재(Page Fault) 횟수가 증가하는 기이한 현상입니다.',
                analogy: '책상을 더 넓혀줬는데 들어온 순서대로만 책을 치우다 보니 자주 보는 사전이 하필 잘못된 타이밍에 밀려나 더 자주 책장에 가야 하는 모순입니다.',
                examTip: '스택 성질(Stack Property)을 만족하는 OPT와 LRU에서는 Belady의 모순이 절대 발생하지 않습니다!'
              },
              {
                term: '스래싱 (Thrashing) & 워킹셋 (Working Set)',
                easy: '스래싱은 메모리 부족으로 실제 연산 시간보다 디스크 페이징(교체) 시간이 압도적으로 커져 시스템 전체가 마비되는 현상이며, 워킹셋은 특정 시간 창 동안 자주 참조되는 핵심 페이지 집합입니다.',
                analogy: '책상이 너무 좁아 1줄 읽을 때마다 책장에 가서 책을 바꿔 오느라 정작 공부는 하나도 못 하는 상태(스래싱)를 막으려면, 최소한 지금 공부하는 교과서+사전(워킹셋)은 책상에 올려둬야 합니다.',
                examTip: '스래싱 발생 시 OS가 CPU 이용률이 낮다고 착각해 프로세스를 더 투입하면 악순환이 폭발한다는 메커니즘을 도식으로 그려 넣으세요.'
              }
            ],
            changes: [
              { type: 'add', text: '페이지 교체: OPT(이론) · FIFO(Belady 모순) · LRU(시간지역성) · LFU(빈도) · Clock(LRU 근사)' },
              { type: 'add', text: '스래싱 해결: 다중프로그래밍 정도 축소 + 워킹셋(Working Set) 모델 + PFF(부재 빈도 제어)' }
            ],
            paper: '<b>원전 논문:</b> Peter J. Denning (1968), The Working Set Model for Program Behavior, Communications of the ACM / Laszlo Belady (1969)',
            hud: [
              { label: '교체 표준', value: 'LRU / Clock (2차 기회)', level: 'good' },
              { label: 'FIFO 함정', value: 'Belady\'s Anomaly 발생', level: 'warn' },
              { label: '치명 장애', value: 'Thrashing → 워킹셋 해결', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'algo', x: 24, y: 38, w: 365, h: 235, tone: 'blue', title: '페이지 교체 알고리즘 5종 비교', sub: 'Page Fault 최소화 경쟁', badge: 'REPLACEMENT', badgeTone: 'blue', lines: ['• OPT: 미래 최장 미사용 교체 (이론 기준)', '• FIFO: 선입선출 (구현 단순 · Belady 모순!)', '• LRU: 최장 미사용 교체 (지역성 반영·우수)', '• LFU: 최소 참조빈도 교체 (초기 편향 주의)', '• Clock(2차기회): Reference Bit로 LRU 근사'] },
                { id: 'thr', x: 425, y: 38, w: 365, h: 235, tone: 'red', pulse: true, title: '스래싱 (Thrashing) 악순환 구조', sub: 'RAM 부족 → CPU 이용률 급락', badge: 'CRITICAL', badgeTone: 'red', lines: ['• 1. 프로세스 과다 투입 → 할당 프레임 부족', '• 2. Page Fault 폭주 → 디스크 Swap I/O 마비', '• 3. CPU가 I/O 대기로 놀며 이용률 급락', '• 4. OS가 유휴로 오인해 새 프로세스 추가 투입', '• 5. 시스템 전체 응답 불가(Thrashing 붕괴)'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'green', title: '스래싱 근본 해결 2대 전략: ① 워킹셋(Working Set · ΣWSS ≤ 총 프레임)   ② PFF (페이지 부재 빈도 상·하한 조절)', sub: '지역성(시간 지역성: 방금 쓴 데이터 재참조 · 공간 지역성: 인접 주소 참조) 원리에 따라 최소 프레임 집합을 보장', badge: 'SOLUTIONS', badgeTone: 'green', lines: ['• 총 워킹셋 합이 가용 RAM을 초과하면 일부 프로세스를 일시 중단(Swap-Out)시켜 다중 프로그래밍 정도를 낮춤'] }
              ],
              wires: [
                { id: 'w1', d: 'M 389 155 L 425 155', style: 'bad', label: 'RAM 한계', labelX: 407, labelY: 140 },
                { id: 'w2', d: 'M 607 273 L 607 298', style: 'ok', label: '근본 해결', labelX: 648, labelY: 288 }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-5-4-algorithms-bigo',
        unit: '5-4',
        title: '핵심 알고리즘: 정렬 · 그래프(다익스트라) · DP · 시간복잡도(Big-O)',
        subtitle: '알고리즘 성능을 판별하는 Big-O 표기법과 시험 단골 정렬·최단경로·동적계획법 패러다임 총정리',
        tags: [
          { text: '알고리즘', tone: 'blue' },
          { text: 'Big-O · DP', tone: 'mint' }
        ],
        goals: [
          '점근적 시간복잡도 Big-O 계층(O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2^N))과 P/NP 이해',
          '주요 정렬 알고리즘(퀵·병합·힙·기수 정렬)의 시간·공간 복잡도와 안정 정렬(Stable Sort) 여부 비교',
          '최단경로(다익스트라 vs 벨만-포드 vs 플로이드-워셜)와 분할정복·그리디·동적계획법(DP) 차이 습득'
        ],
        legend: [
          { kind: 'data', label: '알고리즘 패러다임 선택' },
          { kind: 'ok', label: '다항 시간 최적 해법' },
          { kind: 'bad', label: '지수 폭발 · 최악 케이스 주의' }
        ],
        steps: [
          {
            short: 'Big-O 시간복잡도 & 정렬 알고리즘 비교',
            badge: '복잡도 · 정렬',
            badgeTone: 'blue',
            title: '데이터가 100만 건이면 O(N²)은 몇 시간이 걸리지만, O(N log N) 정렬은 0.1초 만에 끝납니다',
            body: '<p>알고리즘의 효율성은 하드웨어 속도가 아니라 입력 크기 <code>N</code>에 따른 연산량 증가 추세인 <span class="term">Big-O 표기법</span>(최악 시간 상한)으로 평가합니다. 성능 순서는 <code>O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2^N) < O(N!)</code>이며, 다항 시간(P) 안에 풀 수 없는 난제(TSP 등)를 다루는 <b>P vs NP · NP-Complete</b> 개념도 기술사 단골입니다.</p><p>비교 기반 정렬의 이론적 하한은 <code>O(N log N)</code>입니다. <b>퀵 정렬(Quick)</b>은 캐시 지역성이 뛰어나 평균 가장 빠르지만 최악 <code>O(N²)</code>(피벗 편향)·불안정 정렬입니다. <b>병합 정렬(Merge)</b>은 항상 <code>O(N log N)</code>의 <b>안정 정렬(Stable)</b>이나 추가 메모리 <code>O(N)</code>이 필요하고, <b>힙 정렬(Heap)</b>은 제자리 <code>O(1)</code> 공간에 항상 <code>O(N log N)</code>입니다. Python/Java 기본 정렬은 병합+삽입을 합친 <b>Tim Sort</b>입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '안정 정렬(Stable Sort)이란? — DB 다중 정렬(ORDER BY a, b)의 핵심!',
              text: '값이 같은 두 원소의 기존 상대 순서가 정렬 후에도 그대로 유지되면 <b>안정 정렬</b>(삽입·병합·버블·기수·Tim Sort), 뒤바뀔 수 있으면 <b>불안정 정렬</b>(퀵·힙·선택)입니다. 이름순으로 정렬된 목록을 다시 점수순으로 정렬할 때 안정 정렬이어야 동점자 이름순이 깨지지 않습니다.'
            },
            glossary: [
              {
                term: 'Big-O 표기법 (점근적 상한)',
                easy: '입력 크기 N이 무한히 커질 때 알고리즘 실행 시간이 최악의 경우 어떤 함수 속도로 커지는지 최고차항만 남겨 표현한 성능 척도입니다.',
                analogy: '서울에서 부산 갈 때 신호등 몇 초 차이(상수)는 무시하고, 걷기(O(N²))·자전거(O(N))·KTX(O(log N))·순간이동(O(1)) 중 어떤 이동 수단인지 등급으로 보는 것입니다.',
                examTip: 'Big-O(상한 · 최악), Big-Ω(하한 · 최선), Big-Θ(상·하한 일치 · 평균적 정확한 증가율) 3종을 함께 정의하면 완벽합니다.'
              },
              {
                term: 'P · NP · NP-Complete (계산 복잡도 이론)',
                easy: 'P는 다항 시간에 풀리는 문제, NP는 답을 주면 다항 시간에 검증 가능한 문제, NP-Complete는 NP 중 가장 어려워 하나만 P로 풀리면 모든 NP가 P가 되는 핵심 난제 집합입니다.',
                analogy: '스도쿠를 직접 푸는 건 엄청 어렵지만(NP), 남이 풀어온 답안이 맞는지 검산하는 건 몇 초면 끝나는(다항 검증) 성질입니다.',
                examTip: '외판원 문제(TSP), 배낭 문제(Knapsack) 같은 NP-Complete 문제는 실무에서 근사 알고리즘·휴리스틱·유전 알고리즘으로 해결합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Big-O 성능 계층: O(1) 해시 < O(log N) 이진탐색 < O(N log N) 병합/힙 < O(N²) 버블/삽입 < O(2^N)' },
              { type: 'add', text: '정렬 비교표: Quick(평균최속/최악N²/불안정) · Merge(항상NlogN/안정/O(N)공간) · Heap(제자리/불안정) · Radix(O(dN))' }
            ],
            paper: '<b>핵심 원전:</b> Thomas H. Cormen et al. (2022), Introduction to Algorithms (CLRS, 4th Edition, MIT Press)',
            hud: [
              { label: '비교정렬 하한', value: 'Ω(N log N)', level: 'good' },
              { label: '안정 정렬', value: 'Merge · Insertion · Tim', level: 'good' },
              { label: '비비교 선형', value: 'Counting · Radix O(dN)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'tl', x: 24, y: 38, w: 365, h: 165, tone: 'blue', title: '퀵 정렬 (Quick Sort)', sub: '평균 O(N log N) · 최악 O(N²)', badge: 'FASTEST AVG', badgeTone: 'blue', lines: ['• 분할정복: 피벗(Pivot) 기준 좌우 분할', '• 제자리 정렬(O(log N) 스택) · 캐시 친화적', '• 불안정(Unstable) · 랜덤 피벗으로 최악 회피'] },
                { id: 'tr', x: 425, y: 38, w: 365, h: 165, tone: 'green', pulse: true, title: '병합 정렬 (Merge Sort) & Tim Sort', sub: '항상 O(N log N) · 안정 정렬(Stable)', badge: 'STABLE', badgeTone: 'green', lines: ['• 반씩 쪼개 정렬 후 병합 (최악 보장)', '• 단점: 추가 배열 공간 O(N) 필요', '• Tim Sort: 실무 데이터 최적화(Python/Java)'] },
                { id: 'bl', x: 24, y: 228, w: 365, h: 165, tone: 'violet', title: '힙 정렬 (Heap Sort)', sub: '항상 O(N log N) · 추가공간 O(1)', badge: 'IN-PLACE', badgeTone: 'violet', lines: ['• 최대/최소 힙 트리 구성 후 루트 추출', '• 최악 보장과 제자리 공간 동시 충족', '• 우선순위 큐(다익스트라)의 핵심 자료구조'] },
                { id: 'br', x: 425, y: 228, w: 365, h: 165, tone: 'amber', title: '기수 정렬 (Radix) & Big-O / NP', sub: '비교 없는 O(d·N) 선형 정렬', badge: 'LINEAR / NP', badgeTone: 'amber', lines: ['• 자릿수(d)별 버킷 분배 → 안정 정렬', '• 비교 정렬 Ω(N log N) 벽 돌파(정수/문자열)', '• NP-Complete(TSP): 근사·휴리스틱으로 해결'] }
              ],
              wires: [
                { id: 'w1', d: 'M 389 120 L 425 120', style: 'ok' },
                { id: 'w2', d: 'M 206 203 L 206 228', style: 'normal' },
                { id: 'w3', d: 'M 389 310 L 425 310', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '최단경로(다익스트라) & DP · 그리디 패러다임',
            badge: '그래프 · DP',
            badgeTone: 'green',
            title: '음수 간선이 없으면 다익스트라, 중복 부분문제가 겹치면 메모이제이션(DP)으로 지수 시간을 다항 시간으로 꺾습니다',
            body: '<p>네트워크 라우팅(OSPF)과 내비게이션의 핵심인 <b>그래프 최단경로 3대 알고리즘</b>은 조건에 따라 정확히 선택해야 합니다: ① <span class="term">다익스트라(Dijkstra)</span>는 <b>음수 가중치가 없을 때</b> 우선순위 큐(힙)로 단일 출발점 최단경로를 <code>O((V+E) log V)</code>에 구합니다. ② <b>벨만-포드(Bellman-Ford)</b>는 <b>음수 간선과 음수 사이클 탐지</b>가 가능하며(<code>O(VE)</code>, RIP 원리), ③ <b>플로이드-워셜(Floyd-Warshall)</b>은 DP 기반으로 <b>모든 정점 쌍</b> 최단경로를 <code>O(V³)</code>에 계산합니다.</p><p>알고리즘 설계 패러다임 중 <span class="term">동적계획법(DP)</span>은 <b>① 최적 부분 구조</b>와 <b>② 중복 부분 문제</b>가 성립할 때 작은 해를 테이블에 저장(Memoization/Tabulation)해 중복 계산을 제거합니다. 반면 매 순간 최선만 고르는 <b>그리디(Greedy)</b>는 탐욕 선택 속성이 증명된 경우(다익스트라·크루스칼/프림 MST·허프만 코딩)에만 최적해를 보장합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '단골 함정: 왜 다익스트라는 음수 가중치 간선에서 실패할까?',
              text: '다익스트라는 "지금까지 가장 짧은 거리로 꺼낸 정점은 앞으로 다른 경로를 돌아와도 절대 더 짧아지지 않는다"는 그리디 가정을 씁니다. 그런데 음수 간선이 있으면 나중에 돌아온 길이 더 짧아져 이미 확정된 정점 값이 틀어지게 됩니다!'
            },
            glossary: [
              {
                term: '다익스트라 알고리즘 (Dijkstra)',
                easy: '음수 가중치가 없는 그래프에서 시작 정점으로부터 다른 모든 정점까지의 최단 거리를 우선순위 큐(그리디)로 고속 탐색하는 알고리즘입니다.',
                analogy: '내비게이션이 현재 위치에서 가장 가까운 교차로부터 물결처럼 최단 시간을 확정하며 목적지까지 뻗어나가는 탐색입니다.',
                examTip: '최단경로 3대장 비교표: 다익스트라(1:N, 음수X, O(ElogV)) vs 벨만-포드(1:N, 음수O/사이클탐지, O(VE)) vs 플로이드(N:N, DP, O(V³)).'
              },
              {
                term: '동적계획법 (DP · Dynamic Programming)',
                easy: '큰 문제를 겹치는 작은 부분 문제로 나누어, 한 번 계산한 결과를 메모리에 저장(Memoization)해 재사용함으로써 지수 시간 연산을 다항 시간으로 단축하는 기법입니다.',
                analogy: '피보나치 수열을 계산할 때 F(5)를 매번 처음부터 다시 계산하지 않고 노트에 적어두고 꺼내 쓰는 스마트 계산법입니다.',
                examTip: '분할정복(부분문제 독립 — 병합/퀵정렬) vs 동적계획법(부분문제 중복 — 배낭/LCS/플로이드) 구분이 단골 포인트입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '최단경로 3대장: Dijkstra(음수X·OSPF) · Bellman-Ford(음수O·RIP) · Floyd-Warshall(모든 쌍·DP)' },
              { type: 'add', text: '설계 패러다임: 분할정복(독립) vs DP(중복+최적부분구조) vs 그리디(탐욕선택속성·MST)' }
            ],
            paper: '<b>원전 논문:</b> Edsger W. Dijkstra (1959), A Note on Two Problems in Connexion with Graphs / Richard Bellman (1957), Dynamic Programming',
            hud: [
              { label: '다익스트라', value: 'O((V+E)logV) · 음수 X', level: 'good' },
              { label: 'DP 2조건', value: '최적부분구조 + 중복부분문제', level: 'good' },
              { label: 'MST 그리디', value: 'Kruskal · Prim O(ElogV)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'in1', x: 24, y: 38, w: 236, h: 162, tone: 'green', pulse: true, title: '1. 다익스트라 (Dijkstra)', sub: '1:N 최단경로 · O((V+E) log V)', badge: 'GREEDY', badgeTone: 'green', lines: ['• 조건: 음수 가중치 간선 없음', '• 최소 힙(우선순위 큐) 활용', '• 응용: OSPF 라우팅 · 내비게이션'] },
                { id: 'in2', x: 292, y: 38, w: 236, h: 162, tone: 'amber', title: '2. 벨만-포드 (Bellman-Ford)', sub: '1:N 최단경로 · O(V·E)', badge: 'NEG EDGE', badgeTone: 'amber', lines: ['• 조건: 음수 간선 허용', '• V-1회 완화 + 음수 사이클 탐지', '• 응용: RIP 거리벡터 라우팅'] },
                { id: 'in3', x: 560, y: 38, w: 230, h: 162, tone: 'violet', title: '3. 플로이드-워셜 (Floyd)', sub: 'N:N 모든 쌍 · O(V³)', badge: 'DP MATRIX', badgeTone: 'violet', lines: ['• D[i][j] = min(D[i][j], D[i][k]+D[k][j])', '• 경유지 k를 늘려가는 DP 점화식', '• 응용: 전 구간 최단거리 행렬'] },
                { id: 'p1', x: 24, y: 228, w: 236, h: 164, tone: 'blue', title: '분할 정복 (Divide & Conquer)', sub: '부분 문제가 서로 독립', badge: 'D&C', badgeTone: 'blue', lines: ['• 분할 → 정복 → 병합', '• 예: 병합정렬, 퀵정렬, 이진탐색', '• 재귀 트리 높이 O(log N)'] },
                { id: 'p2', x: 292, y: 228, w: 236, h: 164, tone: 'green', pulse: true, title: '동적 계획법 (DP)', sub: '부분 문제가 중복(Overlapping)', badge: 'MEMOIZE', badgeTone: 'green', lines: ['• Top-Down(메모이제이션)', '• Bottom-Up(테이블 타뷸레이션)', '• 예: 배낭(Knapsack), LCS, 편집거리'] },
                { id: 'p3', x: 560, y: 228, w: 230, h: 164, tone: 'sand', title: '그리디 & 탐색 (BFS/DFS/A*)', sub: '탐욕 선택 · 휴리스틱 탐색', badge: 'SEARCH', badgeTone: 'amber', lines: ['• MST: Kruskal(간선) · Prim(정점)', '• BFS(최단 간선수) · DFS(위상정렬)', '• A*: f(n)=g(n)+h(n) 휴리스틱'] }
              ],
              wires: [
                { id: 'w1', d: 'M 260 119 L 292 119', style: 'warn' },
                { id: 'w2', d: 'M 528 119 L 560 119', style: 'normal' },
                { id: 'w3', d: 'M 260 310 L 292 310', style: 'ok' },
                { id: 'w4', d: 'M 528 310 L 560 310', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
