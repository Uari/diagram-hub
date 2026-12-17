import type { CourseModule } from '@diagram-hub/shared';

export const sqlpStage6_7: CourseModule[] = [
  {
    id: 'sqlp-m6',
    code: 'Stage 6',
    title: '[심화] 소트 튜닝 & 부분범위처리 · 페이징',
    color: '#d97706',
    lessons: [
      {
        id: 'sqlp-6-1-sort-operations',
        unit: '6-1',
        title: '소트 오퍼레이션 5종: Order By · Group By · Unique · Window · Aggregate',
        subtitle: 'PGA 메모리 소트와 Temp 디스크 소트의 비용 차이, 그리고 실행계획에 찍히는 5대 소트 오퍼레이션 판독',
        tags: [
          { text: '소트 튜닝', tone: 'sand' },
          { text: '3과목 심화', tone: 'violet' }
        ],
        goals: [
          '메모리 소트(Optimal)와 디스크 소트(Onepass/Multipass · Temp TS)가 전체 응답시간과 동시성에 미치는 충격 이해',
          '실행계획에 등장하는 5대 소트 오퍼레이션(SORT AGGREGATE · SORT ORDER BY · SORT GROUP BY · SORT UNIQUE · WINDOW SORT) 구분',
          'SORT AGGREGATE는 실제로 정렬을 안 하며, Oracle 10g+의 HASH GROUP BY / HASH UNIQUE가 정렬 없이 집계함을 파악'
        ],
        legend: [
          { kind: 'ok', label: '메모리 완결 (Optimal / Hash)' },
          { kind: 'bad', label: 'Temp 디스크 소트 (Onepass/Multi)' },
          { kind: 'meta', label: '소트 오퍼레이션 분기' }
        ],
        steps: [
          {
            short: '메모리 소트 vs 디스크 소트',
            badge: '소트 비용 원리',
            badgeTone: 'amber',
            title: '소트는 "부분범위처리를 깨뜨리고" PGA가 넘치면 Temp 디스크에 썼다 읽는 최악의 병목입니다!',
            body: '<p>SQL에서 정렬(Sort)이 무서운 이유는 2가지입니다. 첫째, 100만 건 중 상위 10건만 필요해도 정렬을 하려면 <b>100만 건을 끝까지 다 읽어야 첫 번째 행을 내보낼 수 있으므로 부분범위처리가 깨집니다</b>. 둘째, 정렬 작업 공간인 세션 전용 <b>PGA Sort Area</b>에 데이터가 다 안 들어가면 임시 디스크 공간인 <span class="term">Temp Tablespace</span>에 정렬 조각(Sort Run)을 기록했다가 다시 읽어 병합하는 <b>디스크 소트(Disk Sort)</b>가 발생합니다!</p><p>소트는 PGA 안에서 끝나면 <b>Optimal</b>, 디스크를 1회 오가면 <b>Onepass</b>, 여러 번 오가면 <b>Multipass</b>라고 부릅니다. 따라서 소트 튜닝의 최우선 원칙은 <b>① 불필요한 소트 자체를 제거(UNION→UNION ALL, DISTINCT 남용 제거) ② 인덱스로 소트를 대체(NOSORT) ③ 불가피하면 소트 대상 컬럼/행 수를 최소화</b>하는 것입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '!',
              title: '소트 부하를 줄이는 3단계 방어선',
              text: '1) **소트 없애기**: `UNION → UNION ALL`, 불필요한 `DISTINCT` 제거, `EXISTS` 활용\n2) **인덱스로 소트 대체**: `ORDER BY / GROUP BY` 컬럼 순서에 맞는 인덱스 구성 (`NOSORT`)\n3) **소트 영역 축소**: `SELECT *` 금지(꼭 필요한 컬럼만 정렬!), 조인 후 정렬 대신 먼저 `ROWNUM`/집계 후 조인!'
            },
            glossary: [
              {
                term: 'Optimal vs Onepass vs Multipass 소트',
                easy: '소트가 PGA 메모리에서 한 번에 끝나면 Optimal, Temp 디스크를 1회 경유하면 Onepass, 여러 회 경유하면 Multipass입니다.',
                analogy: '카드 정리를 책상 위에서 끝내면 Optimal, 바닥에 한 번 깔았다 합치면 Onepass, 몇 번씩 옮겨 쌓으면 Multipass입니다.',
                examTip: '대용량 배치에서 Multipass 소트가 뜨면 PGA 크기 조정보다 먼저 SQL의 소트 제거·축소 튜닝을 검토해야 합니다.'
              },
              {
                term: 'Temp Tablespace (임시 테이블스페이스)',
                easy: '정렬(Sort), 해시 조인, 임시 테이블, 비트맵 머지 작업이 PGA 메모리를 초과할 때 디스크로 넘겨 기록하는 공용 임시 저장 공간입니다.',
                analogy: '책상(PGA)이 좁을 때 서류를 잠시 바닥에 내려놓는 임시 작업대이며, 디스크 I/O가 발생하므로 매우 느립니다.',
                examTip: 'Temp I/O는 버퍼 캐시를 거치지 않는 **Direct Path Write Temp / Direct Path Read Temp** 대기 이벤트를 유발합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '소트 발생 → 부분범위처리 파괴 + PGA 포화 시 Temp 디스크 I/O 폭증' },
              { type: 'add', text: '소트 제거(UNION ALL) · 인덱스 대체(NOSORT) · 소트 대상 컬럼 축소(PK만 정렬 후 조인)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 6.1 소트 튜닝 원리',
            hud: [
              { label: 'Optimal', value: 'PGA 메모리 내 완결', level: 'good' },
              { label: 'Onepass/Multipass', value: 'Temp 디스크 I/O 발생', level: 'bad' },
              { label: '핵심 피해', value: '부분범위처리 불가', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'in', x: 24, y: 115, w: 195, h: 185, tone: 'blue', pulse: true, title: '정렬 대상 데이터', sub: 'ORDER BY / GROUP BY', badge: '100만 행', badgeTone: 'blue', lines: ['• 전체를 끝까지 읽어야', '  1번째 결과 출력 가능', '• 부분범위처리 차단!', '• 행 폭이 넓을수록', '  메모리 소모 급증'] },
                { id: 'pga', x: 270, y: 45, w: 235, h: 145, tone: 'green', pulse: true, title: 'Optimal (메모리 소트)', sub: 'PGA Sort Area 내 완결', badge: 'FAST (IN-MEM)', badgeTone: 'green', lines: ['• 디스크 I/O = 0회', '• 필요한 컬럼만 선택해', '  정렬 부피를 줄여야 유지'] },
                { id: 'tmp', x: 270, y: 235, w: 235, h: 145, tone: 'red', pulse: 'bad', title: 'Onepass / Multipass', sub: 'Temp Tablespace 디스크 경유', badge: 'DISK SPILL!', badgeTone: 'red', lines: ['• Direct Path Write/Read Temp', '• Sort Run 조각 쓰고 병합', '• 응답 시간 수십 배 지연!'] },
                { id: 'tun', x: 555, y: 45, w: 237, h: 335, tone: 'amber', title: '소트 튜닝 3대 황금 원칙', sub: 'SQLP 3과목 · 실기 필수', badge: '3 RULES', badgeTone: 'amber', lines: ['• 1. 소트 자체를 제거하라:', '  - UNION → UNION ALL', '  - 불필요 DISTINCT 삭제', '────────────────────', '• 2. 인덱스로 대체하라:', '  - ORDER BY = 인덱스 순', '  - `SORT ORDER BY` 소멸!', '────────────────────', '• 3. 소트 부피를 줄여라:', '  - 가공·조인 전 먼저 Top-N', '  - 정렬 시 `SELECT *` 금지!'] }
              ],
              wires: [
                { id: 'sr1', d: 'M 219 170 L 270 117', style: 'ok', label: 'PGA 충분', labelX: 244, labelY: 126 },
                { id: 'sr2', d: 'M 219 245 L 270 307', style: 'bad', label: 'PGA 초과', labelX: 244, labelY: 294 },
                { id: 'sr3', d: 'M 505 207 L 555 207', style: 'ok', label: '튜닝', labelX: 530, labelY: 194 }
              ],
              packets: [
                { wire: 'sr1', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'sr2', kind: 'bad', count: 2, speed: 0.35 },
                { wire: 'sr3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '5대 소트 오퍼레이션 해부',
            badge: '실행계획 판독',
            badgeTone: 'violet',
            title: '이름에 SORT가 붙어도 "SORT AGGREGATE"는 정렬을 안 하고, "HASH GROUP BY"는 결과를 정렬해주지 않습니다!',
            body: '<p>실행계획에 나타나는 5가지 소트 오퍼레이션의 진짜 동작을 정확히 구별해야 합니다(3과목 단골 함정!):</p><p>① <span class="term">SORT AGGREGATE</span>: <code>SELECT SUM(sal), MAX(sal) FROM emp</code>처럼 전체 행을 1건으로 집계할 때 뜨며, 이름과 달리 <b>실제 정렬을 전혀 수행하지 않고</b> 변수 1개에 누적만 합니다! ② <b>SORT ORDER BY</b>: <code>ORDER BY</code> 정렬. ③ <b>SORT GROUP BY / HASH GROUP BY</b>: Oracle 10g+부터 <code>ORDER BY</code> 없는 <code>GROUP BY</code>는 정렬 대신 <b>HASH GROUP BY</b>를 쓰므로 <b>그룹 결과 순서가 보장되지 않습니다!</b> ④ <b>SORT UNIQUE / HASH UNIQUE</b>: <code>UNION/MINUS/INTERSECT/DISTINCT</code> 중복 제거. ⑤ <b>WINDOW SORT</b>: 윈도우 함수 수행.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실무·시험 초단골 장애: "GROUP BY만 썼는데 정렬이 깨졌어요!"',
              text: '옛날 DB에서는 `GROUP BY`만 써도 `SORT GROUP BY` 덕분에 결과가 정렬되어 나왔습니다. 하지만 현대 DBMS는 빠른 **`HASH GROUP BY`**를 기본 선택하므로, 정렬된 출력이 필요하면 **반드시 `ORDER BY`를 명시**해야 합니다!'
            },
            glossary: [
              {
                term: 'SORT AGGREGATE (무정렬 집계)',
                easy: 'GROUP BY 없이 테이블 전체의 SUM/AVG/COUNT/MIN/MAX를 구할 때 실행계획에 표시되며, 실제로는 정렬 메모리(Sort Area)를 쓰지 않는 단순 누적 연산입니다.',
                analogy: '반 전체 총점을 구할 때 학생들을 성적순으로 줄 세우지 않고, 그냥 출석부 보며 계산기에 차례로 더하는 것과 같습니다.',
                examTip: '객관식에서 "SORT AGGREGATE는 대량 정렬을 수행하므로 PGA Sort Area를 크게 소모한다"는 선지가 나오면 100% 오답(X)입니다!'
              },
              {
                term: 'HASH GROUP BY vs SORT GROUP BY',
                easy: '`HASH GROUP BY`는 해시 테이블로 그룹을 묶어 정렬 비용을 없애고(순서 미보장), `SORT GROUP BY`는 키 순으로 정렬해 그룹을 묶습니다(순서 보장).',
                analogy: '우편물을 지역별 바구니에 바로 던져 담는 게 `HASH GROUP BY`, 가나다순으로 일렬 정렬해 묶는 게 `SORT GROUP BY`입니다.',
                examTip: '인덱스로 이미 정렬된 컬럼을 `GROUP BY`하면 **`SORT GROUP BY NOSORT`**가 떠서 정렬도 해시도 없이 초고속으로 처리됩니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'SORT AGGREGATE = 실제 정렬 X (단순 누적 변수 1개만 사용)' },
              { type: 'add', text: 'HASH GROUP BY / HASH UNIQUE = 정렬 생략 · 빠른 집계 · 출력 순서 미보장' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 6.1.2 소트 오퍼레이션 종류',
            hud: [
              { label: 'SORT AGGREGATE', value: '실제 정렬 안 함! (함정)', level: 'good' },
              { label: 'HASH GROUP BY', value: '빠름 · 순서 미보장!', level: 'warn' },
              { label: 'WINDOW SORT', value: 'OVER(PARTITION/ORDER)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 42, w: 235, h: 150, tone: 'green', pulse: true, title: '1. SORT AGGREGATE', sub: 'SELECT SUM(sal) FROM emp', badge: '정렬 X (함정!)', badgeTone: 'green', lines: ['• 이름만 SORT, 실제 정렬 0!', '• PGA Sort Area 사용 안 함', '• 단 1개 누적 변수로 계산'] },
                { id: 's2', x: 292, y: 42, w: 235, h: 150, tone: 'blue', title: '2. SORT / HASH GROUP BY', sub: 'GROUP BY dept_id', badge: '순서 미보장 주의', badgeTone: 'blue', lines: ['• ORDER BY 없으면 HASH 우선', '• 정렬 필요 시 ORDER BY 필수!', '• 인덱스 활용 시 NOSORT'] },
                { id: 's3', x: 560, y: 42, w: 232, h: 150, tone: 'amber', title: '3. SORT / HASH UNIQUE', sub: 'UNION · DISTINCT · IN서브쿼리', badge: '중복 제거', badgeTone: 'amber', lines: ['• UNION / INTERSECT / MINUS', '• SELECT DISTINCT', '• 불필요 시 UNION ALL 대체'] },
                { id: 's4', x: 24, y: 232, w: 362, h: 155, tone: 'violet', title: '4. SORT ORDER BY (STOPKEY)', sub: 'ORDER BY col [DESC]', badge: '정렬 발생', badgeTone: 'violet', lines: ['• 결과 전체 정렬 (가장 무거움)', '• ROWNUM <= N 결합 시:', '  `SORT ORDER BY STOPKEY` (Top-N 알고리즘)', '• 인덱스 정렬 일치 시 아예 소멸!'] },
                { id: 's5', x: 430, y: 232, w: 362, h: 155, tone: 'violet', title: '5. WINDOW SORT (PUSHED RANK)', sub: 'ROW_NUMBER() OVER(...)', badge: '윈도우 소트', badgeTone: 'violet', lines: ['• 분석/순위 함수 수행 시 발생', '• `WHERE rn <= 10` 조건 결합 시:', '  `WINDOW SORT PUSHED RANK` 작동!', '• 전체 정렬 대신 Top 10만 유지해 메모리 절감'] }
              ],
              wires: [
                { id: 'op1', d: 'M 259 117 L 292 117', style: 'normal' },
                { id: 'op2', d: 'M 527 117 L 560 117', style: 'normal' },
                { id: 'op3', d: 'M 386 309 L 430 309', style: 'ok', label: 'Top-N 최적화', labelX: 408, labelY: 294 }
              ],
              packets: [
                { wire: 'op3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-6-2-nosort-topn',
        unit: '6-2',
        title: '인덱스를 이용한 소트 생략(NOSORT) & Top-N Stopkey 알고리즘',
        subtitle: '인덱스 정렬 순서를 재활용해 ORDER BY를 완전히 증발시키는 공식과 STOPKEY로 10건만 읽고 끝내는 마법',
        tags: [
          { text: '소트 생략', tone: 'mint' },
          { text: 'Top-N 튜닝', tone: 'violet' }
        ],
        goals: [
          '결합 인덱스 `(A, B, C)`에서 어떤 조건과 ORDER BY 조합일 때 소트 오퍼레이션이 생략(NOSORT)되는지 공식 마스터',
          'Top-N 쿼리(`ROWNUM <= 10` / `FETCH FIRST 10 ROWS ONLY`)의 `COUNT STOPKEY`와 `SORT ORDER BY STOPKEY` 차이 이해',
          '소트 생략 실패 원인(혼합 정렬 ASC/DESC, 중간 범위 조건, NULLABLE 컬럼)을 진단하고 해결하는 법 습득'
        ],
        legend: [
          { kind: 'ok', label: '소트 완전 생략 + COUNT STOPKEY' },
          { kind: 'warn', label: 'Top-N 소트 (SORT STOPKEY)' },
          { kind: 'bad', label: '전체 소트 발생 (성능 저하)' }
        ],
        steps: [
          {
            short: '인덱스 소트 생략(NOSORT) 공식',
            badge: '실기 2유형 단골',
            badgeTone: 'green',
            title: '선두 컬럼을 등치(=)로 고정하고, 바로 뒤 컬럼으로 ORDER BY하면 소트가 통째로 증발합니다!',
            body: '<p>B-Tree 인덱스 리프 블록은 이미 <b>키 컬럼 순으로 완벽하게 정렬</b>되어 있습니다. 따라서 결합 인덱스 <code>(부서코드, 입사일)</code>이 있을 때 <code>WHERE 부서코드 = \'D01\' ORDER BY 입사일</code>을 실행하면, <code>D01</code> 구간 안의 리프 레코드는 이미 <code>입사일</code> 순으로 줄 서 있으므로 옵티마이저가 <b><code>SORT ORDER BY</code> 오퍼레이션을 아예 실행계획에서 지워버립니다!</b></p><p>반면 조건절에서 선두 컬럼이 <b>범위 조건</b>(<code>부서코드 >= \'D01\' ORDER BY 입사일</code>)이면 D01의 2025년 뒤에 D02의 2020년이 나와 입사일 정렬이 깨지므로 <b>소트가 다시 살아납니다!</b> 또한 <code>ORDER BY A ASC, B DESC</code>처럼 방향이 섞여 있으면 기본 <code>(A ASC, B ASC)</code> 인덱스로 소트를 생략할 수 없습니다(<code>(A ASC, B DESC)</code> 내림차순 인덱스 필요).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '소트 생략(NOSORT) 3대 성립 공식 (암기 필수)',
              text: '인덱스가 `(A, B, C)`일 때 `ORDER BY` 소트를 없애려면:\n1) **선행 등치 생략 허용**: `WHERE A = :1 ORDER BY B, C` → **NOSORT 성공!**\n2) **역방향 전체 반전 허용**: `WHERE A = :1 ORDER BY B DESC, C DESC` → `INDEX_DESC`로 **NOSORT 성공!**\n3) **실패 패턴**: `WHERE A BETWEEN ... ORDER BY B` (앞에 범위 조건!), `ORDER BY B ASC, C DESC` (방향 불일치!)'
            },
            glossary: [
              {
                term: '소트 생략 (NOSORT)',
                easy: '인덱스 리프 블록의 정렬 순서가 쿼리의 `ORDER BY` 또는 `GROUP BY` 순서와 일치해, 별도의 PGA 정렬 단계를 완전히 건너뛰는 최적화입니다.',
                analogy: '이미 생년월일순으로 정리된 서류함에서 그대로 꺼내주면 되므로 다시 줄 세울 필요가 없는 상태입니다.',
                examTip: '소트가 생략되면 실행계획에서 `SORT ORDER BY` 줄이 아예 사라지며, 그 즉시 **부분범위처리(COUNT STOPKEY)**가 열립니다!'
              },
              {
                term: '내림차순 인덱스 (DESC Index)',
                easy: '`CREATE INDEX idx ON ord (cust_id ASC, ord_dt DESC)`처럼 특정 컬럼만 역순으로 저장해 혼합 정렬(`ORDER BY cust_id ASC, ord_dt DESC`)의 소트를 생략하게 합니다.',
                analogy: '같은 반 학생은 가나다순으로, 각 학생의 시험지는 최신 날짜가 위로 오게 꽂아둔 맞춤형 파일철입니다.',
                examTip: '단, 모든 정렬 컬럼이 다 `DESC`일 때는 굳이 DESC 인덱스를 만들 필요 없이 일반 ASC 인덱스를 `INDEX_DESC`로 거꾸로 읽으면 됩니다!'
              }
            ],
            changes: [
              { type: 'add', text: '결합 인덱스 = [등치(=) 조건 컬럼] + [ORDER BY 정렬 컬럼] 순 배치 → 소트 0회!' },
              { type: 'del', text: '범위 조건 뒤의 ORDER BY · ASC/DESC 혼합 정렬 → 소트 생략 불가' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 6.2 소트가 발생하지 않도록 SQL 작성 / 6.3 인덱스를 이용한 소트 연산 생략',
            hud: [
              { label: 'WHERE A=1 ORDER B', value: '소트 생략 (NOSORT!)', level: 'good' },
              { label: 'WHERE A>1 ORDER B', value: '정렬 깨짐 → SORT 발생', level: 'bad' },
              { label: 'ORDER B DESC, C DESC', value: 'INDEX_DESC로 생략 OK', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ok', x: 24, y: 45, w: 362, h: 195, tone: 'green', pulse: true, title: 'O NOSORT 성공: INDEX (부서, 입사일)', sub: 'WHERE 부서 = \'D01\' ORDER BY 입사일 DESC', badge: 'SORT 0회!', badgeTone: 'green', lines: ['• D01 구간만 INDEX RANGE SCAN DESCENDING', '• 리프 순서: [D01|25-12] → [D01|25-11] → ...', '• 이미 완벽 정렬 → SORT ORDER BY 삭제!', '• ROWNUM <= 10 결합 시 10건만 읽고 끝!'] },
                { id: 'bad', x: 430, y: 45, w: 362, h: 195, tone: 'red', pulse: 'bad', title: 'X NOSORT 실패 2대 케이스', sub: '인덱스를 탔는데도 SORT ORDER BY 발생!', badge: 'FULL SORT', badgeTone: 'red', lines: ['• 실패 1: `WHERE 부서 >= \'D01\' ORDER BY 입사일`', '  → [D01|25년] 뒤에 [D02|19년] 등장(순서 붕괴!)', '• 실패 2: `ORDER BY 부서 ASC, 입사일 DESC`', '  → ASC/DESC 혼합! (일반 인덱스로 역주행 불가)', '• 해결: 범위조건 뒤 배치 또는 DESC 인덱스'] },
                { id: 'rule', x: 24, y: 272, w: 768, h: 118, tone: 'blue', title: '실기 2유형 결합 인덱스 설계 공식 확장판 (조건 + 정렬 통합)', sub: 'WHERE A = :1 AND B BETWEEN :2 AND :3 ORDER BY C DESC', badge: 'DESIGN RULE', badgeTone: 'blue', lines: ['• 선택 1: `(A, B, C)` → B 범위 조건이 액세스 조건으로 스캔량 최소, 단 C 정렬(SORT ORDER BY) 발생 (전체 결과 적을 때 유리)', '• 선택 2: `(A, C, B)` → C 소트 생략(NOSORT) + `ROWNUM <= 10` Top-N 부분범위처리 가능! (B 필터링 탈락이 적을 때 압승!)'] }
              ],
              wires: [
                { id: 'ns1', d: 'M 386 142 L 430 142', style: 'warn', label: '비교', labelX: 408, labelY: 128 }
              ],
              packets: [
                { wire: 'ns1', kind: 'warn', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: 'Top-N Stopkey 알고리즘',
            badge: 'COUNT vs SORT STOPKEY',
            badgeTone: 'violet',
            title: '100만 건에서 상위 10건을 뽑을 때, 10칸짜리 배열만 유지하는 Top-N 소트 vs 10건만 읽는 COUNT STOPKEY!',
            body: '<p>상위 10건만 뽑는 <code>SELECT * FROM (SELECT * FROM ord WHERE ... ORDER BY amt DESC) WHERE ROWNUM <= 10</code>(표준: <code>FETCH FIRST 10 ROWS ONLY</code>)은 소트 생략 여부에 따라 실행계획이 극적으로 갈립니다.</p><p>① <b>최상(소트 생략 성공)</b>: 인덱스가 이미 <code>amt DESC</code> 순이라면 실행계획에 <span class="term">COUNT STOPKEY</span>가 뜨며, 전체 100만 건 중 <b>딱 10건만 읽고 스캔을 즉시 중단</b>합니다(Buffers ≈ 15블록!). ② <b>차선(인덱스 정렬 불가)</b>: 전체를 읽긴 하되 100만 건을 다 정렬하지 않고, <b>크기 10짜리 PGA 배열</b>만 들고 100만 건을 훑으며 10등 안에 드는 값만 갈아 끼우는 <span class="term">SORT ORDER BY STOPKEY</span>(Top-N 소트)가 작동해 Temp 디스크 소트를 100% 막아줍니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Top-N Stopkey가 깨지는 치명적 실수 (ROWNUM 작성 순서!)',
              text: '`SELECT * FROM ord WHERE ROWNUM <= 10 ORDER BY amt DESC`처럼 인라인 뷰 없이 바로 쓰면 **"아무 10건이나 먼저 뽑은 뒤 그 10건만 정렬"**하는 완전히 틀린 결과가 나옵니다! 반드시 인라인 뷰 안에서 `ORDER BY` 후 바깥에서 `ROWNUM <= 10`을 걸어야 합니다.'
            },
            glossary: [
              {
                term: 'COUNT STOPKEY',
                easy: '소트가 생략(NOSORT)된 상태에서 `ROWNUM <= N` 조건을 만나, 정확히 N건만 추출하고 나머지 데이터 스캔을 즉시 멈추는 최강의 최적화입니다.',
                analogy: '이미 성적순으로 줄 서 있는 1만 명 중 앞 10명만 호명하고 뒷사람 9,990명은 쳐다보지도 않고 끝내는 방식입니다.',
                examTip: '실행계획에 `SORT ORDER BY` 없이 `COUNT STOPKEY` + `INDEX RANGE SCAN`이 보이면 튜닝 100점 만점 상태입니다!'
              },
              {
                term: 'SORT ORDER BY STOPKEY (Top-N 소트)',
                easy: '소트를 생략할 수는 없지만 상위 N건만 필요할 때, 전체를 정렬하지 않고 크기 N짜리 메모리 배열만 유지하며 최상위 N개만 추려내는 알고리즘입니다.',
                analogy: '100만 명 달리기 기록을 다 적지 않고, 칠판에 "현재 Top 10" 10줄만 적어두고 10등보다 빠른 선수가 나올 때만 10등을 지우고 교체하는 방식입니다.',
                examTip: '전체 데이터를 읽는 I/O는 발생하지만, PGA 소트 메모리를 극소화해 **Temp 디스크 소트를 원천 차단**하는 큰 효과가 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1등(최상): 인덱스 정렬 + ROWNUM <= N → COUNT STOPKEY (N건만 읽고 종료!)' },
              { type: 'add', text: '2등(차선): 정렬 불가 + ROWNUM <= N → SORT ORDER BY STOPKEY (N칸 배열로 Temp 차단)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 6.3.3 Top-N 쿼리와 STOPKEY 알고리즘',
            hud: [
              { label: 'COUNT STOPKEY', value: 'N건만 읽고 스캔 중단!', level: 'good' },
              { label: 'SORT STOPKEY', value: '전체 읽되 N칸만 소트', level: 'warn' },
              { label: 'ROWNUM 함정', value: '인라인 뷰 ORDER BY 필수', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 45, w: 362, h: 195, tone: 'green', pulse: true, title: '최상: COUNT STOPKEY (NOSORT)', sub: '인덱스 정렬 일치 + ROWNUM <= 10', badge: '10건만 스캔!', badgeTone: 'green', lines: ['• 0 SELECT STATEMENT', '• 1   COUNT STOPKEY', '• 2     VIEW', '• 3       TABLE ACCESS BY ROWID (10건!)', '• 4         INDEX RANGE SCAN DESC (10건!)'] },
                { id: 'c2', x: 430, y: 45, w: 362, h: 195, tone: 'amber', title: '차선: SORT ORDER BY STOPKEY', sub: '인덱스 정렬 불가 → Top-N 소트 작동', badge: 'Temp I/O 0!', badgeTone: 'amber', lines: ['• 0 SELECT STATEMENT', '• 1   COUNT STOPKEY', '• 2     VIEW', '• 3       SORT ORDER BY STOPKEY (10칸 배열)', '• 4         TABLE ACCESS FULL (100만건 읽음)'] },
                { id: 'arr', x: 24, y: 272, w: 768, h: 118, tone: 'violet', title: 'Top-N 소트 내부 동작 원리 (10칸 메모리 배열 유지)', sub: '100만 건 전체를 Temp에 쓰지 않고 10칸만 갈아 끼우기!', badge: 'TOP-N ALGO', badgeTone: 'violet', lines: ['• [1등: 9900] [2등: 9800] ... [10등: 8500]  ← 새 행(8700) 등장 → 10등(8500) 밀어내고 삽입!', '• 새 행(3200) 등장 → 10등(8500)보다 작으므로 즉시 폐기!  → 메모리 사용량 극소 + Temp Spill 0!'] }
              ],
              wires: [
                { id: 'tp1', d: 'M 386 142 L 430 142', style: 'normal', label: '차선책', labelX: 408, labelY: 128 }
              ],
              packets: [
                { wire: 'tp1', kind: 'warn', count: 1, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-6-3-paging-tuning',
        unit: '6-3',
        title: '대용량 게시판 페이징 튜닝: 이전 페이지 스캔 제거 & Keyset 페이징',
        subtitle: '1페이지는 0.01초인데 500페이지는 10초 걸리는 이유와, 실기 단골 3중 인라인뷰 & No-Offset 커서 페이징',
        tags: [
          { text: '페이징 튜닝', tone: 'blue' },
          { text: '실기 빈출', tone: 'violet' }
        ],
        goals: [
          'Oracle 전통적 3중 인라인뷰 페이징(`ROWNUM <= 20` 안쪽 + `rn >= 11` 바깥쪽)의 정확한 작성 구조 이해',
          '페이징 시 불필요한 테이블 랜덤 액세스를 10건으로 줄이는 "인덱스 PK/ROWID 선 페이징 → 나중 테이블 조인" 기법 파악',
          '뒤쪽 페이지(OFFSET 100,000)의 선형 저하를 O(1)로 박살 내는 Keyset(No-Offset · Seek) 페이징 원리 마스터'
        ],
        legend: [
          { kind: 'bad', label: 'OFFSET 누적 스캔 (뒤 페이지 지연)' },
          { kind: 'ok', label: 'Keyset(No-Offset) 직행 (O(1))' },
          { kind: 'meta', label: 'ROWID 선 추출 후 조인' }
        ],
        steps: [
          {
            short: '3중 인라인뷰 & 늦은 테이블 액세스',
            badge: 'Oracle 표준 페이징',
            badgeTone: 'blue',
            title: '20건만 보여줄 건데 앞쪽 10만 건의 테이블 본문과 조인까지 다 읽고 버리면 장애가 납니다!',
            body: '<p>Oracle 전통 페이징의 정석은 <b>3중 구조</b>입니다: 가장 안쪽에서 정렬(인덱스 NOSORT)하고, 중간 뷰에서 <code>ROWNUM rn ... WHERE ROWNUM <= :page * 10</code>으로 <b>STOPKEY</b>를 걸며, 가장 바깥에서 <code>WHERE rn >= (:page - 1) * 10 + 1</code>로 현재 페이지 10건만 잘라냅니다.</p><p>여기서 결정적 튜닝 포인트가 있습니다! 만약 100페이지(991~1,000번째)를 뽑는데 <b>가장 안쪽 뷰에서 5개 테이블을 조인하고 <code>SELECT *</code></b>를 하면, 버려질 앞의 990건까지 전부 테이블 랜덤 액세스와 5중 조인을 990번 수행합니다! 대신 <b>안쪽에서는 커버링 인덱스로 10건의 <code>ROWID</code>(또는 PK)만 뽑고, 바깥에서 딱 10건만 본문 테이블과 조인</b>하면 I/O가 99% 사라집니다!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'SQLP 실기 2유형 만점 테크닉: "ROWID 페이징 + 지연 조인"',
              text: '100페이지(1,000건 스캔)라도 안쪽 뷰가 **인덱스(커버링)**만으로 `ROWID` 10건만 잘라낸 뒤 바깥에서 본 테이블·부서·상품 테이블과 NL 조인하면, 테이블 랜덤 액세스와 조인 횟수가 **1,000회 → 10회**로 1/100 축소됩니다!'
            },
            glossary: [
              {
                term: '3중 인라인뷰 페이징 (ROWNUM 페이징)',
                easy: '`ORDER BY`(안쪽) → `ROWNUM <= 종료행`(중간 STOPKEY) → `rn >= 시작행`(바깥 자르기) 3단으로 구성하는 Oracle 표준 페이징입니다.',
                analogy: '정렬된 책자에서 1~20쪽까지만 먼저 뜯어낸(STOPKEY) 뒤, 그중 11~20쪽만 독자에게 건네는 2단계 절단입니다.',
                examTip: '`WHERE ROWNUM BETWEEN 11 AND 20`을 한 번에 쓰면 1번 행이 탈락하면서 영원히 1번으로 남아 **무조건 0건**이 나옵니다!'
              },
              {
                term: '지연 조인 (Deferred Join / Late Row Lookup)',
                easy: '페이징으로 최종 출력할 N건의 PK/ROWID를 인덱스만으로 먼저 추려낸 뒤, 가장 마지막에 본문 컬럼과 조인 테이블을 붙이는 튜닝 기법입니다.',
                analogy: '서류 1,000건의 첨부파일을 다 복사해서 10건만 고르는 대신, 목차에서 10건 번호만 먼저 고른 뒤 그 10건의 첨부파일만 복사하는 방식입니다.',
                examTip: 'MySQL/PostgreSQL의 `LIMIT 10 OFFSET 10000`에서도 동일한 원리(커버링 인덱스 서브쿼리 → PK 조인)가 극적인 효과를 냅니다.'
              }
            ],
            changes: [
              { type: 'del', text: '안쪽 뷰에서 전체 컬럼 읽기 + 다중 조인 수행 → 앞 페이지 건수만큼 랜덤 I/O 낭비' },
              { type: 'add', text: '안쪽: 인덱스만으로 10건 PK/ROWID 추출(STOPKEY) → 바깥: 10건만 지연 조인!' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 6.3.4 페이징 처리 튜닝',
            hud: [
              { label: 'ROWNUM >= 11 단독', value: '무조건 0건 반환! (함정)', level: 'bad' },
              { label: 'STOPKEY 위치', value: '중간 뷰 ROWNUM <= 끝번호', level: 'good' },
              { label: '지연 조인 효과', value: '테이블 I/O · 조인 1/100↓', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 360, h: 195, tone: 'red', pulse: 'bad', title: 'X 비효율: 조인 먼저, 페이징 나중', sub: '100페이지(991~1000번) 조회 시', badge: '조인 1,000회!', badgeTone: 'red', lines: ['• 1~1,000번 전부 테이블 랜덤 I/O', '• 1~1,000번 전부 3개 테이블 조인', '• 바깥에서 앞 990건 통째로 쓰레기통!', '• 페이지가 뒤로 갈수록 I/O 폭발'] },
                { id: 'ok', x: 430, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'O 지연 조인: 인덱스 페이징 → 10건만 조인', sub: '안쪽 뷰는 커버링 인덱스로 PK/ROWID만!', badge: '조인 딱 10회!', badgeTone: 'green', lines: ['• 1단계: 인덱스 리프만 1,000건 스캔 (초경량)', '• 2단계: 991~1,000번 딱 10건 PK만 통과', '• 3단계: 바깥에서 10건만 본문·타 테이블 조인', '• 랜덤 액세스 및 조인 부하 99% 절감!'] },
                { id: 'sql', x: 24, y: 272, w: 766, h: 118, tone: 'blue', title: 'Oracle 3중 인라인뷰 + 지연 조인 모범 SQL 골격', sub: '실기 2유형 페이징 문제 만점 구조', badge: 'GOLD SQL', badgeTone: 'blue', lines: ['• SELECT b.*, d.dname FROM (SELECT rid FROM (SELECT /*+ INDEX_DESC(o ix) */ o.ROWID rid, ROWNUM rn', '•   FROM ord o WHERE o.cat = :1 AND ROWNUM <= 1000) WHERE rn >= 991) a, ord b, dept d', '•  WHERE b.ROWID = a.rid AND d.dept_id = b.dept_id;  (10건만 ROWID 직행 + NL 조인!)'] }
              ],
              wires: [
                { id: 'pg1', d: 'M 384 142 L 430 142', style: 'ok', label: '지연 조인', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'pg1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'No-Offset (Keyset) 커서 페이징',
            badge: '대용량 최종 병기',
            badgeTone: 'green',
            title: 'OFFSET 100만을 버리고 "마지막 본 키보다 작은 10건"을 찾으면 10만 페이지도 0.005초입니다!',
            body: '<p>지연 조인을 써도 <code>OFFSET 1,000,000</code>(10만 페이지)을 요청하면 인덱스 리프 블록 자체를 100만 건이나 수평 스캔해야 합니다. 이 근본적 한계를 완전히 없애는 현대 웹·모바일(무한 스크롤 / "다음 페이지" 버튼)의 표준 기법이 <span class="term">Keyset 페이징 (No-Offset / Seek Method)</span>입니다.</p><p>페이지 번호 대신 <b>직전 페이지 마지막 행의 정렬 키 값(예: <code>last_dt</code>, <code>last_id</code>)</b>을 다음 요청 조건으로 넘깁니다: <code>WHERE (ord_dt < :last_dt) OR (ord_dt = :last_dt AND ord_id < :last_id)</code> (또는 표준 튜플 비교 <code>(ord_dt, ord_id) < (:last_dt, :last_id)</code>) + <code>ROWNUM <= 10</code>! B-Tree <b>수직 탐색으로 10만 번째 위치로 단번에 점프</b>해 딱 10건만 읽고 끝납니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '주의: 정렬 키에 중복이 있으면 반드시 Unique 키(PK)를 뒤에 묶으세요!',
              text: '`ord_dt < :last_dt`만 쓰면 같은 날짜에 주문이 50건 있을 때 다음 페이지에서 40건이 통째로 누락됩니다! 반드시 `(ord_dt, ord_id)`처럼 **유일성(Unique)을 보장하는 PK를 마지막 키**로 묶어야 중복/누락 없는 완벽한 Keyset 페이징이 됩니다.'
            },
            glossary: [
              {
                term: 'Keyset 페이징 (No-Offset / Seek Method)',
                easy: '몇 번째 행부터 건너뛸지(OFFSET) 세지 않고, "이전 페이지 마지막 행의 키 값 이후부터 N건"을 WHERE 조건으로 바로 찾아가는 O(1) 페이징입니다.',
                analogy: '책을 500쪽까지 1쪽부터 매번 손으로 넘겨 세는(OFFSET) 대신, 저번에 꽂아둔 책갈피(Keyset)를 한 번에 펼쳐 10쪽만 읽는 방식입니다.',
                examTip: '임의 페이지 점프(1→73페이지)가 필요 없는 무한 스크롤·다음 버튼 UI에서는 Keyset 페이징이 OFFSET 대비 수백 배 빠릅니다.'
              },
              {
                term: '튜플 비교 (Row Value Comparison)',
                easy: '`WHERE (ord_dt, ord_id) < (:last_dt, :last_id)`처럼 결합 인덱스 컬럼 순서를 그대로 묶어 비교하는 표준 SQL 문법입니다.',
                analogy: '날짜가 같을 때 번호를 비교하는 복잡한 `OR` 조건을 한 줄의 깔끔한 좌표 비교로 줄여주는 표기법입니다.',
                examTip: 'Oracle에서는 `(a, b) < (1, 2)` 구문 지원 및 인덱스 범위 처리를 버전별로 확인해야 하며, `WHERE a <= :1 AND NOT (a = :1 AND b >= :2)` 형태로 안전하게 풀어쓰기도 합니다.'
              }
            ],
            changes: [
              { type: 'del', text: 'OFFSET 기반 페이징: N페이지로 갈수록 O(N) 선형 성능 저하' },
              { type: 'add', text: 'Keyset(No-Offset) 페이징: 수직 탐색 점프 + 10건 STOPKEY → 몇 만 페이지든 O(1) 일정 속도!' }
            ],
            paper: '<b>핵심 참고:</b> Markus Winand (2012), <i>SQL Performance Explained</i> — Pagination / 조시형 《친절한 SQL 튜닝》 Ch. 6.3',
            hud: [
              { label: 'OFFSET 페이징', value: 'O(N) (뒤 페이지 급락)', level: 'bad' },
              { label: 'Keyset 페이징', value: 'O(1) (항상 10건만!)', level: 'good' },
              { label: '필수 조건', value: '정렬키 + PK 유일성 보장', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'off', x: 24, y: 45, w: 360, h: 195, tone: 'red', title: 'OFFSET 페이징 (10,000페이지)', sub: '앞 100,000건을 매번 수평 스캔 후 폐기', badge: 'O(N) 느림', badgeTone: 'red', lines: ['• Leaf #1 → #2 → #3 → ... → #500', '• 100,000건 다 세고 10건만 출력', '• 뒤쪽 페이지 요청 = DB CPU 급증', '• 실시간 삽입 시 중복/누락 발생'] },
                { id: 'key', x: 430, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'Keyset (No-Offset) 페이징', sub: 'WHERE (dt, id) < (:last_dt, :last_id)', badge: 'O(1) 0.005초!', badgeTone: 'green', lines: ['• Root → Branch → Leaf #500 직행!', '• 수직 탐색 3블록 + 리프 10건 스캔', '• 1페이지나 10만 페이지나 속도 동일', '• COUNT STOPKEY로 10건 읽고 즉시 끝'] },
                { id: 'cht', x: 24, y: 268, w: 766, h: 122, tone: 'neutral', title: '페이지 번호 증가(1p → 10,000p)에 따른 스캔 블록 수 비교', sub: '빨강: OFFSET (선형 폭증)  vs  초록: Keyset No-Offset (완벽 평탄)', chart: { type: 'equity', series: [{ label: 'OFFSET 페이징 (블록 수)', color: '#ef4444', points: [15, 150, 450, 1200, 2800, 5500, 9800] }, { label: 'Keyset No-Offset (블록 수)', color: '#10b981', points: [15, 15, 15, 15, 15, 15, 15] }] } }
              ],
              wires: [
                { id: 'ks1', d: 'M 384 142 L 430 142', style: 'ok', label: 'No-Offset', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'ks1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-6-4-union-exists',
        unit: '6-4',
        title: 'UNION vs UNION ALL · EXISTS vs IN · 세미조인 튜닝 공식',
        subtitle: '불필요한 SORT UNIQUE를 제거하는 상호배타 분기와 EXISTS/IN의 세미조인·드라이빙 방향 완전 정복',
        tags: [
          { text: '소트 제거', tone: 'mint' },
          { text: '세미조인', tone: 'blue' }
        ],
        goals: [
          'UNION이 유발하는 SORT UNIQUE를 상호 배타 조건 + UNION ALL(LNNVL 활용)로 완벽 대체하는 공식 습득',
          'EXISTS(항상 메인 드라이빙? NO — 언네스팅!)와 IN의 실제 실행계획(SEMI JOIN / FILTER) 차이 정확히 이해',
          'DISTINCT 남용을 EXISTS 세미조인으로 전환해 대량 조인+중복제거 소트를 통째로 없애는 실전 튜닝 마스터'
        ],
        legend: [
          { kind: 'bad', label: '불필요 SORT UNIQUE / 1:M 뻥튀기' },
          { kind: 'ok', label: 'UNION ALL / EXISTS 세미조인' },
          { kind: 'meta', label: 'LNNVL 상호 배타 필터' }
        ],
        steps: [
          {
            short: 'UNION → 상호배타 UNION ALL (LNNVL)',
            badge: '소트 제거 1순위',
            badgeTone: 'green',
            title: 'UNION의 중복 제거 소트를 없애려면 아래쪽 쿼리에 LNNVL()로 윗 조건을 배제하고 UNION ALL 하세요!',
            body: '<p>결제일 기준 조회와 배송일 기준 조회를 합치는 쿼리에서 <code>SELECT ... WHERE pay_dt = :dt UNION SELECT ... WHERE ship_dt = :dt</code>를 쓰면, 결제일과 배송일이 같은 주문의 중복을 없애려고 <code>UNION</code>(SORT UNIQUE)을 쓰게 되어 대량 소트가 터집니다.</p><p>튜닝 정답은 <b>아래쪽 쿼리에 윗 조건의 부정을 추가해 두 집합을 완벽히 상호 배타(Disjoint)로 만든 뒤 <code>UNION ALL</code></b>로 바꾸는 것입니다! 이때 <code>pay_dt</code>가 NULL일 수도 있다면 <code>pay_dt != :dt</code>는 NULL 행을 빠뜨리므로, <b>FALSE 또는 UNKNOWN일 때 TRUE를 반환하는 <span class="term">LNNVL(pay_dt = :dt)</span></b> 함수를 쓰면 100% 동일한 결과를 소트 0회로 뽑아냅니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'SQLP 실기·3과목 단골 함수: LNNVL(조건식)',
              text: '`LNNVL(pay_dt = :dt)`는 `pay_dt != :dt OR pay_dt IS NULL`과 100% 동일한 결과를 내는 Oracle 내장 함수입니다! `UNION`을 `UNION ALL`로 바꿀 때 NULL 데이터 누락 함정을 완벽히 방어하는 프로 튜너의 필수 무기입니다.'
            },
            glossary: [
              {
                term: 'LNNVL(condition) 함수',
                easy: '괄호 안의 조건식이 FALSE이거나 NULL(UNKNOWN)이면 TRUE를 반환하고, TRUE일 때만 FALSE를 반환하는 NULL-안전 부정 함수입니다.',
                analogy: '"위쪽 명단에 뽑히지 않은 모든 사람(값이 다르거나 비어있는 사람 포함)"을 한 명도 빠짐없이 챙기는 그물망입니다.',
                examTip: '`UNION → UNION ALL` 변환 시 일반 `!=` 조건을 쓰면 NULL 행이 누락되어 결과가 달라지므로 반드시 `LNNVL()` 또는 `IS NULL` 보완을 넣어야 합니다!'
              },
              {
                term: '상호 배타적(Mutually Exclusive) 분기',
                easy: 'UNION ALL로 합칠 두 SELECT 집합 사이에 단 1건의 교집합(중복)도 생기지 않도록 조건을 논리적으로 완전히 분리하는 기법입니다.',
                analogy: '교집합이 없는 "남학생 명단"과 "여학생 명단"을 합칠 때는 동명이인 검사가 필요 없이 그냥 붙이면 되는 원리입니다.',
                examTip: '옵티마이저가 `OR` 조건을 `UNION ALL`로 분기할 때(OR-Expansion)도 내부적으로 `LNNVL()`을 자동 삽입해 중복을 막습니다.'
              }
            ],
            changes: [
              { type: 'del', text: 'UNION 사용 → 전체 결과 SORT UNIQUE / HASH UNIQUE 발생 (부분범위처리 깨짐)' },
              { type: 'add', text: 'UNION ALL + 아래 쿼리에 LNNVL(윗조건) 추가 → 소트 0회 + NULL 안전 + 100% 동일 결과' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 6.2.1 UNION을 UNION ALL로 대체',
            hud: [
              { label: 'UNION', value: 'SORT UNIQUE (소트 발생)', level: 'bad' },
              { label: 'UNION ALL + LNNVL', value: '소트 0회 · NULL 안전!', level: 'good' },
              { label: '주의 함정', value: '!= 단독 사용 시 NULL 누락', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'u1', x: 24, y: 45, w: 360, h: 195, tone: 'red', title: 'X UNION (중복 제거 소트 발생)', sub: 'WHERE pay_dt=:1  UNION  WHERE ship_dt=:1', badge: 'SORT UNIQUE', badgeTone: 'red', lines: ['• 윗 쿼리(pay_dt) + 아랫 쿼리(ship_dt)', '• 둘 다 만족하는 행 중복 제거 위해', '  전체 결과를 PGA/Temp 정렬!', '• 부분범위처리 불가 + CPU/I/O 낭비'] },
                { id: 'u2', x: 430, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'O UNION ALL + LNNVL(pay_dt = :1)', sub: '완벽한 상호 배타 분할 → 소트 0회!', badge: 'NO SORT!', badgeTone: 'green', lines: ['• 윗 쿼리: WHERE pay_dt = :1', '• 아랫 쿼리: WHERE ship_dt = :1', '             AND LNNVL(pay_dt = :1)', '• pay_dt가 다르거나 NULL인 행만 통과!', '• SORT UNIQUE 완전 소멸 · 부분범위처리 O'] },
                { id: 'ln', x: 24, y: 272, w: 766, h: 118, tone: 'blue', title: 'LNNVL(조건) 진리표 한눈에 보기 (3치 논리 완전 방어)', sub: '조건식이 TRUE일 때만 버리고, FALSE와 UNKNOWN(NULL)은 모두 살린다!', badge: 'LNNVL TABLE', badgeTone: 'blue', lines: ['• pay_dt = \'20250101\' (TRUE)    → LNNVL 결과: FALSE (윗 쿼리에서 이미 뽑았으므로 제외!)', '• pay_dt = \'20250102\' (FALSE)   → LNNVL 결과: TRUE  (통과!)', '• pay_dt IS NULL      (UNKNOWN) → LNNVL 결과: TRUE  (일반 `!=`였다면 탈락했을 행까지 안전 통과!)'] }
              ],
              wires: [
                { id: 'un1', d: 'M 384 142 L 430 142', style: 'ok', label: '튜닝', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'un1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'DISTINCT → EXISTS 세미조인 튜닝',
            badge: '3과목·실기 필수',
            badgeTone: 'violet',
            title: '"주문이 1건이라도 있는 고객"을 JOIN + DISTINCT로 풀면 1,000만 건 조인 후 소트하는 대참사가 납니다!',
            body: '<p>"2025년에 주문 이력이 있는 고객 목록"을 뽑을 때 초보자는 <code>SELECT DISTINCT c.cust_id, c.name FROM cust c JOIN ord o ON ...</code>를 작성합니다. 고객 1명당 주문이 500건씩 있으면 <b>조인 결과가 500배로 뻥튀기된 뒤 <code>DISTINCT</code>(SORT/HASH UNIQUE)로 499건을 다 버리는 최악의 비효율</b>이 터집니다!</p><p>정답은 <b><code>EXISTS</code>(세미조인)</b>입니다: <code>SELECT c.cust_id, c.name FROM cust c WHERE EXISTS (SELECT 1 FROM ord o WHERE o.cust_id = c.cust_id AND o.ord_dt >= \'20250101\')</code>! 고객 1명당 주문을 <b>딱 1건만 발견하는 순간 나머지 499건은 읽지도 않고 즉시 멈추며</b>, 고객 행이 복제되지 않으므로 <code>DISTINCT</code> 소트 자체가 사라집니다!</p>',
            callout: {
              tone: 'tip',
              icon: '!',
              title: '오해 교정: "EXISTS는 무조건 메인 먼저, IN은 무조건 서브쿼리 먼저?" (X!)',
              text: '옛날 RBO 시절 이야기입니다! 현대 CBO는 `IN`과 `EXISTS` 모두 **서브쿼리 언네스팅(Unnesting)**을 통해 `HASH SEMI JOIN` / `NL SEMI JOIN`으로 자유롭게 변환하므로, **어느 쪽을 드라이빙할지는 옵티마이저가 통계정보(또는 `LEADING` 힌트)로 결정**합니다!'
            },
            glossary: [
              {
                term: '세미조인 (Semi Join · EXISTS / IN)',
                easy: '조인 대상 테이블에서 일치하는 행을 **단 1건만 찾으면 즉시 탐색을 멈추고** 메인 테이블 행을 1번만 출력(중복 뻥튀기 없음)하는 조인입니다.',
                analogy: '고객이 올해 구매한 적 있는지 확인할 때, 영수증 500장을 다 세지 않고 첫 영수증 1장만 보이면 "네, 구매 고객 맞습니다!" 하고 바로 넘어가는 방식입니다.',
                examTip: '1:M 관계에서 M쪽 테이블 컬럼을 SELECT하지 않고 존재 여부만 확인할 때는 무조건 `JOIN + DISTINCT` 대신 **`EXISTS`**를 써야 합니다!'
              },
              {
                term: '안티조인 (Anti Join · NOT EXISTS / NOT IN)',
                easy: '매칭되는 행이 단 1건도 없을 때만 메인 행을 출력하며, 반대로 1건이라도 매칭되면 즉시 탈락시키고 탐색을 멈추는 조인입니다.',
                analogy: '올해 미구매 고객을 찾을 때 영수증이 1장이라도 나오면 바로 제외하고 다음 고객으로 넘어가는 방식입니다.',
                examTip: '`NOT IN`은 NULL 포함 시 0건 함정이 있고 Anti Join 변환 조건(NOT NULL 제약)도 까다로우므로 실무·실기는 **`NOT EXISTS`**가 정석입니다!'
              }
            ],
            changes: [
              { type: 'del', text: '1:M 일반 JOIN + DISTINCT → M배 뻥튀기 랜덤 I/O + 대량 HASH/SORT UNIQUE' },
              { type: 'add', text: 'EXISTS 세미조인 전환 → 고객당 1건 확인 즉시 Stop + DISTINCT 소트 완전 소멸!' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 6.2.2 EXISTS 활용 (DISTINCT 제거)',
            hud: [
              { label: 'JOIN + DISTINCT', value: 'M배 뻥튀기 + 소트', level: 'bad' },
              { label: 'EXISTS 세미조인', value: '1건 찾고 Stop · 소트 0!', level: 'good' },
              { label: 'CBO EXISTS vs IN', value: '언네스팅 시 동일 성능', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 360, h: 195, tone: 'red', pulse: 'bad', title: 'X JOIN + DISTINCT (500배 뻥튀기)', sub: 'SELECT DISTINCT c.* FROM cust c JOIN ord o', badge: '500만건 소트!', badgeTone: 'red', lines: ['• 고객 1만 명 × 평균 주문 500건 = 500만 건 조인!', '• 500만 건 전체를 HASH/SORT UNIQUE 중복 제거', '• 최종 출력은 겨우 1만 명...', '• 99.8%의 조인과 소트가 순수 낭비!'] },
                { id: 'ok', x: 430, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'O EXISTS 세미조인 (1건 찾고 즉시 Stop)', sub: 'WHERE EXISTS (SELECT 1 FROM ord o WHERE ...)', badge: '1만건만 확인!', badgeTone: 'green', lines: ['• 고객 1명 → 주문 인덱스에서 1건 발견 즉시 종료!', '• 나머지 499건 주문은 쳐다보지도 않음', '• 고객 행 중복 자체가 없으므로 DISTINCT 소멸!', '• 부분범위처리까지 완벽하게 회복!'] },
                { id: 'hint', x: 24, y: 272, w: 766, h: 118, tone: 'violet', title: '세미조인 실행계획 제어 힌트 3종 (SQLP 3과목 단골)', sub: 'EXISTS/IN 서브쿼리 내부에 힌트 배치', badge: 'SEMI HINTS', badgeTone: 'violet', lines: ['• `/*+ UNNEST NL_SJ */`   : 메인 소량 + 서브쿼리 인덱스 우수 시 (NL 세미조인)', '• `/*+ UNNEST HASH_SJ */` : 양쪽 다 대량일 때 (해시 세미조인 — 소량 쪽 Build)', '• `/*+ NO_UNNEST */`      : 메인이 극소량이고 필터로 처리할 때 (실행계획: FILTER)'] }
              ],
              wires: [
                { id: 'ex1', d: 'M 384 142 L 430 142', style: 'ok', label: '세미조인', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'ex1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'sqlp-m7',
    code: 'Stage 7',
    title: '[심화] 대량 DML · 파티셔닝 · 병렬 처리',
    color: '#ea580c',
    lessons: [
      {
        id: 'sqlp-7-1-bulk-dml',
        unit: '7-1',
        title: '대량 INSERT/UPDATE/DELETE 튜닝: Direct Path Load · Nologging · 인덱스 제어',
        subtitle: '1,000만 건 배치 적재·갱신이 3시간 걸릴 때 30초로 줄이는 Direct Path, CTAS, 인덱스 UNUSABLE 전략',
        tags: [
          { text: '대량 DML', tone: 'sand' },
          { text: '배치 튜닝', tone: 'violet' }
        ],
        goals: [
          '일반 Insert(Conventional Path: Freelist·Buffer Cache·Undo·Redo) vs Direct Path Insert(`/*+ APPEND */` · HWM 위 직접 기록) 차이 이해',
          'Nologging 모드의 동작 조건(Direct Path와 함께일 때만 Redo 최소화!)과 장애 복구 트레이드오프 파악',
          '대량 UPDATE/DELETE 시 Undo/Redo·인덱스 갱신 폭발을 피하는 CTAS · Partition Exchange · 인덱스 UNUSABLE→REBUILD 전략 마스터'
        ],
        legend: [
          { kind: 'bad', label: '일반 DML (Buffer+Undo+Redo+인덱스)' },
          { kind: 'ok', label: 'Direct Path (HWM 위 고속 직행)' },
          { kind: 'warn', label: '배타적 테이블 Lock 주의' }
        ],
        steps: [
          {
            short: 'Direct Path Insert & Nologging',
            badge: '대량 적재 핵심',
            badgeTone: 'blue',
            title: '버퍼 캐시와 Freelist를 건너뛰고 HWM 바깥 디스크에 바로 붓는 /*+ APPEND */가 10배 빠릅니다!',
            body: '<p>일반 <code>INSERT</code>(Conventional Path)는 매 행마다 ① Freelist에서 빈 공간 찾기 ② 버퍼 캐시 적재 ③ Undo/Redo 로그 기록 ④ 인덱스 실시간 갱신을 수행하므로 수천만 건 적재 시 극도로 느립니다.</p><p>반면 <code>INSERT /*+ APPEND */ INTO target SELECT ...</code>를 쓰면 <span class="term">Direct Path Insert</span>가 작동합니다! 버퍼 캐시를 거치지 않고 테이블의 <span class="term">HWM(High Water Mark)</span> 바깥 새 블록에 데이터를 통째로 직행 기록하며 <b>Undo 생성도 거의 0</b>입니다. 여기에 테이블을 <code>NOLOGGING</code> 모드로 바꾸면 <b>Redo 로그까지 최소화</b>되어 속도가 10배 이상 폭발합니다! (단, <b>테이블 Exclusive Lock(TM X)</b>이 걸리므로 온라인 OLTP 중에는 사용 금지!)</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SQLP 3과목 최빈출 함정 3가지 (Direct Path + Nologging)',
              text: '1) **Nologging은 오직 Direct Path Insert(`APPEND`, `CTAS`, `SQL*Loader Direct`)에서만 동작**합니다! 일반 INSERT/UPDATE/DELETE에서는 테이블을 Nologging으로 바꿔도 Redo가 100% 그대로 쌓입니다!\n2) `/*+ APPEND */`는 **Exclusive TM Lock**이 걸려 다른 세션의 DML을 차단하고, HWM 아래 빈 공간(삭제된 자리)을 재사용하지 못해 용량이 커집니다.\n3) Nologging 적재 직후에는 장애 복구(Media Recovery)를 위해 반드시 **백업**을 수행해야 합니다.'
            },
            glossary: [
              {
                term: 'Direct Path Insert (`/*+ APPEND */`)',
                easy: 'DB 버퍼 캐시와 Freelist 탐색을 건너뛰고, 테이블 HWM(사용 경계선) 너머의 새 데이터 블록에 직접 고속 기록하는 대량 적재 기법입니다.',
                analogy: '책장 빈틈을 일일이 찾아 1권씩 꽂는 대신(Conventional), 새 책장을 통째로 갖다 붙이고 박스에서 바로 쏟아붓는(Direct) 방식입니다.',
                examTip: '커밋 전에는 자기 세션조차 방금 `APPEND`로 넣은 테이블을 조회하면 `ORA-12838` 에러가 나므로 즉시 `COMMIT`해야 합니다.'
              },
              {
                term: 'HWM (High Water Mark · 최고 수위선)',
                easy: '테이블 세그먼트에서 데이터가 한 번이라도 저장된 적 있는 최외곽 경계선입니다. Table Full Scan은 항상 HWM까지 모든 블록을 읽습니다.',
                analogy: '홍수 때 물이 찼던 벽면 자국처럼, `DELETE`로 데이터를 다 지워도 HWM은 내려가지 않고 `TRUNCATE`나 `SHRINK`를 해야 초기화됩니다.',
                examTip: '`DELETE`는 HWM을 못 낮춰 빈 블록까지 Full Scan하지만, `TRUNCATE`는 HWM을 즉시 0으로 리셋합니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'INSERT /*+ APPEND */: Buffer Cache · Freelist · Undo 생략 → HWM 위 직접 기록' },
              { type: 'add', text: 'NOLOGGING 결합 시 Redo 로그 최소화 (단, 온라인 DML 차단 Lock & 백업 주의)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.1 대량 DML 튜닝 / Oracle SQL Tuning Guide',
            hud: [
              { label: 'Direct Path', value: 'APPEND (HWM 위 직행)', level: 'good' },
              { label: 'Nologging 적용', value: 'Direct Path 전용!', level: 'warn' },
              { label: '동시성 주의', value: 'TM Exclusive Lock 발생', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 45, w: 360, h: 195, tone: 'red', title: 'Conventional Path (일반 INSERT)', sub: '매 행마다 4중 오버헤드 발생', badge: 'SLOW (배치)', badgeTone: 'red', lines: ['• 1. Freelist 빈 블록 탐색 (경합)', '• 2. DB Buffer Cache 경유 적재', '• 3. Undo + Redo 로그 전량 기록', '• 4. 인덱스 리프 실시간 갱신 & 분할', '• 장점: 동시성 우수 (OLTP용)'] },
                { id: 'd1', x: 430, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'Direct Path (/*+ APPEND */ + NOLOGGING)', sub: '버퍼 캐시 우회 → HWM 너머 고속 기록', badge: '10× FAST!', badgeTone: 'green', lines: ['• 1. Freelist 무시 → HWM 위 새 블록 직행', '• 2. Buffer Cache 경유 안 함 (Direct Write)', '• 3. Undo 극소 + Nologging 시 Redo 최소', '• 주의: Exclusive TM Lock (타 DML 차단)', '• 주의: 적재 완료 후 즉시 COMMIT & 백업!'] },
                { id: 'hwm', x: 24, y: 272, w: 766, h: 118, tone: 'sand', title: 'HWM (High Water Mark)와 DELETE vs TRUNCATE 차이', sub: 'Full Scan은 데이터가 0건이어도 HWM까지 끝까지 읽는다!', badge: 'HWM RULE', badgeTone: 'amber', lines: ['• [데이터 100만건 적재 → HWM=10,000블록] → `DELETE` 전체 삭제 → 여전히 HWM=10,000블록 (Full Scan 시 10,000블록 헛읽기!)', '• `TRUNCATE TABLE` 실행 → Undo/Redo 거의 0 + HWM 즉시 0블록으로 초기화! (롤백 불가 DDL)'] }
              ],
              wires: [
                { id: 'dp1', d: 'M 384 142 L 430 142', style: 'ok', label: '배치 전환', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'dp1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '대량 UPDATE/DELETE & 인덱스 제어',
            badge: '배치 튜닝 실전',
            badgeTone: 'amber',
            title: '테이블의 30% 이상을 고치거나 지울 때는, DML 대신 "새로 만들고 갈아 끼우는(CTAS/Exchange)" 게 50배 빠릅니다!',
            body: '<p>1,000만 건 테이블에서 500만 건을 <code>UPDATE</code>하거나 <code>DELETE</code>할 때 가장 느린 원인은 <b>① 테이블 Undo/Redo 폭증 ② 인덱스가 5개 걸려 있으면 500만 × 5 = 2,500만 번의 인덱스 랜덤 갱신(정렬 유지 + 리프 분할)</b>입니다!</p><p>프로 SQLP 튜너의 대량 변경 3대 공식: ① <b>인덱스 제어</b>: 대량 적재 전 비유니크 인덱스를 <code>UNUSABLE</code> 상태로 꺼두고 <code>APPEND</code> 적재 후 <code>ALTER INDEX ... REBUILD NOLOGGING PARALLEL</code>로 정렬해 한 방에 재생성! ② <b>대량 UPDATE/DELETE 대체</b>: 남길 데이터(또는 수정된 결과)를 <b>CTAS(Create Table As Select)</b>로 새로 만든 뒤 RENAME(또는 <b>파티션 Exchange / TRUNCATE + 재적재</b>)으로 교체! ③ 조인 UPDATE 시 <b>수정 가능 조인 뷰(Updatable Join View)</b> 또는 <b><code>MERGE</code> 문</b>으로 1-Pass 처리!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '수정 가능 조인 뷰(Updatable Join View)의 필수 조건: 키 보존 테이블!',
              text: '`UPDATE (SELECT a.val, b.new_val FROM a JOIN b ON a.id = b.id) SET val = new_val`이 동작하려면, 참조되는 테이블 `b`의 조인 컬럼(`b.id`)에 **UNIQUE / PK 제약조건**이 있어 `a`의 1행이 `b`의 최대 1행과 매칭됨이 보장(**키 보존 테이블**)되어야 합니다! (제약 없으면 `ORA-01779` 에러 → `MERGE` 문으로 깔끔하게 해결!)'
            },
            glossary: [
              {
                term: '인덱스 UNUSABLE → REBUILD 전략',
                easy: '대량 배치 적재 전에 인덱스를 잠시 무효화(UNUSABLE)해 실시간 인덱스 갱신 비용을 없애고, 적재 후 한꺼번에 정렬·재생성하는 기법입니다.',
                analogy: '도서관에 신간 10만 권을 넣을 때 1권마다 색인 카드를 수정하는 대신, 10만 권을 다 꽂은 뒤 색인표를 한 번에 새로 인쇄하는 방식입니다.',
                examTip: 'PK/Unique 인덱스는 제약조건 검증 때문에 UNUSABLE로 막아두기 어려워 보통 Non-Unique 인덱스에 적용하며, `SKIP_UNUSABLE_INDEXES=TRUE`가 필요합니다.'
              },
              {
                term: 'MERGE 문 (Upsert + 대량 조인 갱신)',
                easy: '원본 테이블과 대상 테이블을 딱 한 번 조인하여 매칭되면 `UPDATE`(필요시 `DELETE`), 없으면 `INSERT`를 한 방에 처리하는 표준 SQL입니다.',
                analogy: '회원 명부 업데이트 시 기존 회원은 주소 수정, 신규 회원은 추가 등록을 명단 1번만 훑으며 동시에 끝내는 만능 명령입니다.',
                examTip: 'Oracle `UPDATE ... SET col = (SELECT ...)`의 상관 서브쿼리 반복 실행을 `MERGE` 문으로 바꾸면 Hash Join 1-Pass로 수십 배 빨라집니다!'
              }
            ],
            changes: [
              { type: 'add', text: '대량 INSERT: Non-Unique 인덱스 UNUSABLE → APPEND 적재 → PARALLEL REBUILD' },
              { type: 'add', text: '대량 UPDATE/DELETE: 30%↑ 변경 시 CTAS/파티션 DROP·Exchange 또는 MERGE 1-Pass 활용' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.1.3~7.1.5 인덱스/제약 해제를 통한 대량 DML 튜닝',
            hud: [
              { label: '인덱스 대량 적재', value: 'UNUSABLE → REBUILD', level: 'good' },
              { label: '조인 UPDATE', value: 'MERGE / 키보존 조인뷰', level: 'good' },
              { label: '대량 삭제 최강', value: '파티션 DROP / TRUNCATE', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 45, w: 235, h: 190, tone: 'blue', pulse: true, title: '1. 인덱스 UNUSABLE 전략', sub: '대량 INSERT 시 인덱스 부하 제거', badge: 'REBUILD', badgeTone: 'blue', lines: ['• 1) Non-Unique 인덱스 UNUSABLE', '• 2) /*+ APPEND */ 대량 고속 적재', '• 3) ALTER INDEX REBUILD', '     NOLOGGING PARALLEL 8', '• 4) 적재 후 LOGGING/NOPARALLEL 복구'] },
                { id: 's2', x: 292, y: 45, w: 235, h: 190, tone: 'green', pulse: true, title: '2. CTAS / 파티션 교체', sub: '30%↑ 대량 UPDATE·DELETE 대체', badge: '50× FAST', badgeTone: 'green', lines: ['• Undo/Redo 폭발 원천 차단', '• 남길 데이터만 새 테이블 생성', '• Partition Exchange(메타데이터만', '  포인터 스왑 → 0.1초 교체!)', '• 오래된 데이터는 DROP PARTITION'] },
                { id: 's3', x: 560, y: 45, w: 232, h: 190, tone: 'violet', title: '3. MERGE & 조인 뷰 갱신', sub: '상관 서브쿼리 UPDATE 제거', badge: '1-PASS', badgeTone: 'violet', lines: ['• X: SET col = (SELECT ...)', '  → 매 행마다 서브쿼리 반복!', '• O: MERGE INTO target USING src', '  → Hash Join 1-Pass 갱신!', '• Updatable View는 PK/UK 필수'] },
                { id: 'key', x: 24, y: 268, w: 768, h: 120, tone: 'amber', title: '수정 가능 조인 뷰(Updatable Join View) 핵심 규칙 — ORA-01779 방지', sub: 'SQLP 3과목 단골: "키 보존 테이블(Key-Preserved Table)"이란?', badge: 'KEY-PRESERVED', badgeTone: 'amber', lines: ['• 조인된 결과집합에서도 원래 테이블의 기본키(PK)가 여전히 유일하게 보존되는 테이블만 UPDATE/DELETE 가능!', '• 즉, `A JOIN B`에서 `A`를 수정하려면 반드시 반대편 `B`의 조인 컬럼에 **UNIQUE 인덱스(PK/UK)**가 존재해야 `A`가 1:M으로 복제되지 않아 수정 허용!'] }
              ],
              wires: [
                { id: 'bd1', d: 'M 259 140 L 292 140', style: 'ok' },
                { id: 'bd2', d: 'M 527 140 L 560 140', style: 'ok' }
              ],
              packets: [
                { wire: 'bd1', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'bd2', kind: 'ok', count: 1, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-7-2-partitioning-pruning',
        unit: '7-2',
        title: '파티셔닝 4종(Range·Hash·List·Composite)과 파티션 프루닝(Pruning)',
        subtitle: '10억 건 거대 테이블을 물리적으로 쪼개 관리·성능을 혁신하는 파티셔닝과 불필요한 조각을 건너뛰는 프루닝 원리',
        tags: [
          { text: '파티셔닝', tone: 'blue' },
          { text: '프루닝', tone: 'mint' }
        ],
        goals: [
          '파티셔닝 4종(Range · List · Hash · Composite)의 분할 기준과 실무 적용 대상 구분',
          '정적(Static) 파티션 프루닝과 동적(Dynamic) 파티션 프루닝(`Pstart/Pstop = KEY`)의 실행계획 판독법 이해',
          '파티션 키 컬럼 가공·묵시적 형변환 시 프루닝이 실패해 전체 파티션을 다 읽는 장애 예방'
        ],
        legend: [
          { kind: 'ok', label: '대상 파티션만 정밀 스캔' },
          { kind: 'bad', label: '프루닝 실패 (전 파티션 스캔)' },
          { kind: 'meta', label: '파티션 키 가지치기(Pruning)' }
        ],
        steps: [
          {
            short: '파티셔닝 4대 유형 선택 공식',
            badge: '물리 분할 설계',
            badgeTone: 'blue',
            title: '날짜/이력은 Range, 지역/코드는 List, 균등 분산은 Hash, 초대용량은 Composite(결합)로 쪼갭니다!',
            body: '<p><span class="term">파티셔닝(Partitioning)</span>은 논리적으로는 1개의 테이블이지만, 물리적으로는 여러 개의 독립 세그먼트(파티션)로 쪼개 저장하는 기술입니다. 목적은 <b>① 관리성</b>(3년 지난 월 파티션만 0.1초 만에 DROP · 장애 격리)과 <b>② 성능</b>(필요한 파티션만 스캔하는 프루닝 + 병렬 경합 감소)입니다.</p><p>4대 유형은 명확합니다: ① <b>Range</b>: 날짜·숫자 구간(월별 주문이력 등 가장 흔함). ② <b>List</b>: 불연속 코드값(서울/경기/부산 등 지역별). ③ <b>Hash</b>: 내부 해시 함수로 행을 균등 분산(고객ID 등 편향 없이 경합 분산 · 단, 범위 검색 프루닝 불가!). ④ <b>Composite</b>: Range+Hash 또는 Range+List 2단 결합(월별 Range 후 고객ID Hash 서브파티션).</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'Hash 파티셔닝의 결정적 특징 (SQLP 3과목 단골!)',
              text: 'Hash 파티셔닝은 DBMS가 해시 함수로 자동 분산하므로 **파티션 개수를 2의 제곱수(4, 8, 16, 32)**로 잡아야 완벽하게 균등 분산됩니다! 또한 등치(`=`)와 `IN` 조건에서만 프루닝이 작동하며, **`BETWEEN`이나 `>` 같은 범위 조건에서는 프루닝이 불가능**합니다.'
            },
            glossary: [
              {
                term: 'Range / List / Hash / Composite 파티셔닝',
                easy: '각각 "연속 범위(날짜)", "이산 목록(지역코드)", "해시 균등분산(ID)", "두 방식의 2단 결합" 기준으로 대용량 테이블을 수평 분할하는 방식입니다.',
                analogy: '서류 캐비닛을 연도별(Range), 지점별(List), 사번 끝자리 균등배분(Hash), 연도별 서랍 안의 지점별 폴더(Composite)로 나누는 것과 같습니다.',
                examTip: '이력 데이터의 주기적 삭제(DROP PARTITION)와 기간 조회에는 무조건 **Range 파티셔닝**이 1순위입니다.'
              },
              {
                term: '파티션 프루닝 (Partition Pruning · 가지치기)',
                easy: 'SQL의 WHERE 조건절에 파티션 키가 있을 때, 조건과 무관한 나머지 파티션들은 아예 쳐다보지도 않고 제외(가지치기)하는 핵심 최적화입니다.',
                analogy: '"2025년 3월 주문"을 찾을 때 2020~2024년 서류함 60개는 아예 열지도 않고 2025년 3월 서랍 딱 1개만 여는 것입니다.',
                examTip: '테이블을 100개 파티션으로 쪼개놔도 프루닝이 안 되면 100개를 다 읽으므로, 인덱스 못지않게 프루닝 여부가 생사를 가릅니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'Range(날짜/구간 · 이력 DROP 최적) · List(지역/코드) · Hash(균등분산 · 등치만 프루닝)' },
              { type: 'add', text: 'Composite(Range+Hash / Range+List): 관리성 + 균등 분산/병렬 조인 동시 달성' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 5장 — 파티셔닝 / Oracle VLDB and Partitioning Guide',
            hud: [
              { label: '이력 관리 1위', value: 'Range (월/일 분할)', level: 'good' },
              { label: 'Hash 파티션 수', value: '2의 제곱수 (8, 16, 32)', level: 'good' },
              { label: 'Hash 제약', value: '범위 조건 프루닝 불가', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 45, w: 180, h: 205, tone: 'blue', pulse: true, title: '1. Range 파티션', sub: '연속 구간 분할', badge: '가장 보편적', badgeTone: 'blue', lines: ['• 기준: 주문일자', '• P2501, P2502...', '• 범위/등치 프루닝 O', '• 구 이력 0.1초 DROP', '• 시간순 이력 최강'] },
                { id: 'p2', x: 222, y: 45, w: 180, h: 205, tone: 'green', title: '2. List 파티션', sub: '명시적 코드 목록', badge: '불연속 값', badgeTone: 'green', lines: ['• 기준: 지역/국가코드', '• P_KR, P_US, P_JP', '• DEFAULT 파티션 가능', '• 지역별 업무 격리', '• 범위 기준 분할 X'] },
                { id: 'p3', x: 420, y: 45, w: 180, h: 205, tone: 'violet', title: '3. Hash 파티션', sub: '해시 균등 분산', badge: '2^N 개 권장', badgeTone: 'violet', lines: ['• 기준: 고객ID / 주문ID', '• 데이터 쏠림 완벽 방지', '• `=`, `IN`만 프루닝 O', '• 범위(`>`) 프루닝 X!', '• DML 경합 분산 최적'] },
                { id: 'p4', x: 618, y: 45, w: 174, h: 205, tone: 'amber', title: '4. Composite', sub: '2단 결합 파티션', badge: '초대용량', badgeTone: 'amber', lines: ['• 상위: Range (월별)', '• 하위: Hash (16분할)', '• 이력 DROP + 경합분산', '• 두 장점을 모두 결합', '• DW/금융 표준 구조'] },
                { id: 'pr', x: 24, y: 280, w: 768, h: 110, tone: 'sand', title: '파티션 설계 시 최우선 기준: 관리성(보관주기) + 주요 쿼리 WHERE 조건(프루닝 키)!', sub: '단순히 쪼개기만 하면 오히려 파티션 개수만큼 로컬 인덱스를 여러 번 탐색하는 부작용이 생깁니다', badge: 'DESIGN TIP', badgeTone: 'amber', lines: ['• 예: 월별 Range 파티션(60개월) 테이블을 "주문일자 조건 없이 고객ID로만" 조회하면 → Local Index 60개를 매번 다 뒤져 60배 느려짐!', '• 해결: ① 항상 파티션 키 조건 포함 유도, ② 불가피하면 Global Index 고려 (다음 유닛에서 상세 학습!)'] }
              ],
              wires: [
                { id: 'pt1', d: 'M 204 147 L 222 147', style: 'normal' },
                { id: 'pt2', d: 'M 402 147 L 420 147', style: 'normal' },
                { id: 'pt3', d: 'M 600 147 L 618 147', style: 'ok' }
              ],
              packets: [
                { wire: 'pt1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'pt3', kind: 'ok', count: 1, speed: 0.45 }
              ]
            }
          },
          {
            short: '정적 vs 동적 파티션 프루닝',
            badge: '실행계획 Pstart/Pstop',
            badgeTone: 'violet',
            title: '실행계획의 Pstart/Pstop이 숫자면 정적 프루닝, KEY면 동적 프루닝, 1~MAX면 프루닝 실패입니다!',
            body: '<p>파티션 프루닝이 제대로 작동했는지는 실행계획의 <b><code>Pstart</code>(시작 파티션)</b>와 <b><code>Pstop</code>(종료 파티션)</b> 컬럼으로 1초 만에 판독합니다.</p><p>① <span class="term">정적 프루닝(Static Pruning)</span>: <code>WHERE ord_dt BETWEEN \'20250101\' AND \'20250228\'</code>처럼 조건이 리터럴 상수여서 <b>최적화(파싱) 시점</b>에 읽을 파티션 번호(예: <code>Pstart=13, Pstop=14</code>)가 확정됩니다. ② <span class="term">동적 프루닝(Dynamic Pruning)</span>: 바인드 변수(<code>WHERE ord_dt = :dt</code>)나 NL 조인 조건으로 넘어올 때 <b>실행 시점</b>에 파티션을 결정하며 실행계획에 <code>Pstart=KEY, Pstop=KEY</code>(또는 <code>KEY(I)</code>)로 표시됩니다. ③ <b>프루닝 실패</b>: 파티션 키를 가공(<code>TO_CHAR(ord_dt, \'YYYYMM\') = \'202501\'</code>)하면 <code>Pstart=1, Pstop=60(ALL)</code>로 전체 파티션을 다 스캔하는 재앙이 터집니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '인덱스와 똑같은 철칙: 파티션 키 컬럼도 절대 가공 금지!',
              text: '파티션 키 컬럼 `ord_dt`에 `SUBSTR(ord_dt, 1, 6) = \'202501\'`이나 묵시적 형변환이 걸리면 **파티션 프루닝이 100% 무력화**되어 실행계획에 `PARTITION RANGE ALL (Pstart=1, Pstop=LAST)`가 뜹니다! 반드시 좌변 원본을 유지하세요.'
            },
            glossary: [
              {
                term: '정적 파티션 프루닝 (Static Pruning)',
                easy: '파싱(최적화) 시점에 액세스할 파티션 번호가 미리 확정되는 방식으로, 실행계획의 Pstart/Pstop에 구체적 숫자(예: 3 ~ 5)가 찍힙니다.',
                analogy: '출발 전부터 "3번·4번·5번 창고만 들르면 돼"라고 지도에 숫자를 적어두는 것입니다.',
                examTip: '리터럴 상수 조건일 때 발생하며, 해당 파티션만의 정확한 파티션 레벨 통계정보를 옵티마이저가 사용할 수 있습니다.'
              },
              {
                term: '동적 파티션 프루닝 (Dynamic Pruning)',
                easy: '바인드 변수나 조인/서브쿼리 결과에 따라 실행 시점에 동적으로 대상 파티션을 좁히는 방식으로, 실행계획에 `KEY`가 표시됩니다.',
                analogy: '택배 송장(바인드 변수)을 현장에서 스캔하는 순간 "아, 7번 구역이네!" 하고 그 구역으로 바로 들어가는 방식입니다.',
                examTip: '실행계획에 `PARTITION RANGE SINGLE (Pstart=KEY, Pstop=KEY)`가 뜨면 바인드 변수로도 프루닝이 정상 작동 중이라는 뜻입니다!'
              }
            ],
            changes: [
              { type: 'add', text: '정적 프루닝: Pstart=5, Pstop=5 (상수 조건 · 파싱 시점 확정)' },
              { type: 'add', text: '동적 프루닝: Pstart=KEY, Pstop=KEY (바인드/조인 조건 · 실행 시점 확정)' },
              { type: 'del', text: '파티션 키 좌변 가공 → PARTITION RANGE ALL (Pstart=1, Pstop=60) 프루닝 실패!' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.2 파티션 활용과 프루닝',
            hud: [
              { label: '정적 프루닝', value: 'Pstart/Pstop = 숫자', level: 'good' },
              { label: '동적 프루닝', value: 'Pstart/Pstop = KEY', level: 'good' },
              { label: '프루닝 실패', value: 'PARTITION RANGE ALL', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'q', x: 24, y: 120, w: 205, h: 175, tone: 'blue', pulse: true, title: '파티션 테이블 (60개월)', sub: 'P1(2021-01) ~ P60(2025-12)', badge: '60 PARTS', badgeTone: 'blue', lines: ['• 10억 건 데이터 분산', '• 조건: ord_dt = :dt', '• 키 가공 여부가 핵심!'] },
                { id: 'st', x: 286, y: 40, w: 235, h: 100, tone: 'green', pulse: true, title: '정적 프루닝 (Static)', sub: 'WHERE ord_dt = \'20250115\'', badge: 'Pstart=49, Pstop=49', badgeTone: 'green', lines: ['• PARTITION RANGE SINGLE', '• 60개 중 딱 1개만 스캔!'] },
                { id: 'dy', x: 286, y: 162, w: 235, h: 100, tone: 'violet', title: '동적 프루닝 (Dynamic)', sub: 'WHERE ord_dt = :bind_dt', badge: 'Pstart=KEY, Pstop=KEY', badgeTone: 'violet', lines: ['• 실행 시점에 파티션 결정', '• NL/Hash/Subquery 프루닝 O'] },
                { id: 'fl', x: 286, y: 284, w: 235, h: 100, tone: 'red', pulse: 'bad', title: 'X 프루닝 실패 (키 가공!)', sub: 'WHERE SUBSTR(ord_dt,1,6)=:1', badge: 'Pstart=1, Pstop=60', badgeTone: 'red', lines: ['• PARTITION RANGE ALL!', '• 60개 파티션 전부 헛스캔!'] },
                { id: 'res', x: 570, y: 40, w: 222, h: 344, tone: 'sand', title: '실행계획 키워드 판독표', sub: 'PARTITION RANGE ...', badge: 'PLAN GUIDE', badgeTone: 'amber', lines: ['• `SINGLE` : 1개 파티션만', '• `ITERATOR`: 일부 N개만', '• `INLIST`  : IN 목록 일부', '• `ALL`     : 전체 스캔(경고!)', '──────────────────', '• 조인 시 동적 프루닝:', '  `SUBQUERY` 또는', '  `BF0000` (Bloom Filter)', '  로 Hash 조인에서도', '  파티션 가지치기 가능!'] }
              ],
              wires: [
                { id: 'pr1', d: 'M 229 175 L 286 90', style: 'ok' },
                { id: 'pr2', d: 'M 229 207 L 286 212', style: 'ok' },
                { id: 'pr3', d: 'M 229 240 L 286 334', style: 'bad' },
                { id: 'pr4', d: 'M 521 212 L 570 212', style: 'normal' }
              ],
              packets: [
                { wire: 'pr1', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'pr2', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'pr3', kind: 'bad', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-7-3-local-global-index',
        unit: '7-3',
        title: 'Local Index vs Global Index · Prefixed vs Non-Prefixed 선택 기준',
        subtitle: '파티션 DROP 한 방에 운영 서비스가 마비되는 Global Index UNUSABLE 장애와 4가지 파티션 인덱스 조합',
        tags: [
          { text: '파티션 인덱스', tone: 'violet' },
          { text: '운영 장애 예방', tone: 'sand' }
        ],
        goals: [
          'Local Partitioned Index(테이블 파티션과 1:1 종속)와 Global Index(테이블과 독립)의 구조적 차이 이해',
          'Prefixed(인덱스 선두 = 파티션 키) vs Non-Prefixed(인덱스 선두 ≠ 파티션 키) 4가지 조합의 장단점 정리',
          '파티션 DROP/TRUNCATE 시 Global Index가 UNUSABLE로 뻗는 장애 원인과 `UPDATE GLOBAL INDEXES` / Local 설계 해법 습득'
        ],
        legend: [
          { kind: 'ok', label: 'Local Index (1:1 자동 관리)' },
          { kind: 'bad', label: 'Global UNUSABLE 장애 위험' },
          { kind: 'meta', label: 'Prefixed 선두 키 정렬' }
        ],
        steps: [
          {
            short: 'Local vs Global 파티션 인덱스',
            badge: '3과목 핵심 비교',
            badgeTone: 'blue',
            title: '파티션 1개를 DROP할 때 Local은 해당 조각만 깔끔히 지워지지만, Global은 인덱스 전체가 마비됩니다!',
            body: '<p>파티션 테이블에 인덱스를 만들 때 가장 먼저 결정할 선택이 <b>Local</b>이냐 <b>Global</b>이냐입니다. <span class="term">Local Partitioned Index</span>는 테이블 파티션과 <b>완벽히 1:1로 종속</b>되어 자동으로 같이 생성·분할·삭제됩니다. 3년 전 월 파티션을 <code>DROP PARTITION</code>해도 해당 월 인덱스만 깔끔히 사라져 다른 월 서비스에 영향이 0입니다!</p><p>반면 <span class="term">Global Index</span>(비파티션 또는 별도 키로 파티셔닝)는 하나의 거대한 인덱스가 테이블의 <b>모든 파티션 ROWID</b>를 가리킵니다. 따라서 테이블 파티션을 1개만 <code>DROP/TRUNCATE</code>해도 그 안에 죽은 ROWID가 남아 <b>인덱스 전체가 즉시 <code>UNUSABLE</code> 상태가 되어 운영 쿼리가 에러로 뻗습니다!</b> (방지하려면 <code>UPDATE GLOBAL INDEXES</code> 옵션 필수)</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SQLP 단골 핵심: Local Index로 Unique 제약(PK)을 걸 수 있는 유일한 조건!',
              text: 'Local Index는 파티션끼리 서로 내용을 모릅니다. 따라서 **Local Unique Index(또는 PK)**를 만들려면 반드시 **테이블 파티션 키 컬럼이 인덱스 구성 컬럼에 포함**되어 있어야 합니다! 파티션 키가 없는 순수 `주문번호` PK는 Global Index로만 Unique 보장이 가능합니다.'
            },
            glossary: [
              {
                term: 'Local Partitioned Index',
                easy: '테이블의 각 파티션마다 1:1로 짝지어 생성·관리되는 종속적 파티션 인덱스입니다.',
                analogy: '월별 서류함 12개에 각각 "1월 색인표, 2월 색인표, ... 12월 색인표"를 따로 넣어둔 구조입니다. 1월 서랍을 버려도 2~12월 색인은 멀쩡합니다.',
                examTip: '가용성과 파티션 관리(DROP/EXCHANGE)가 압도적으로 우수하므로, 파티션 테이블의 기본 선택은 항상 Local Index입니다.'
              },
              {
                term: 'Global Index (Global Partitioned / Non-Partitioned)',
                easy: '테이블 파티션 구조와 독립적으로 테이블 전체 데이터를 아우르는 인덱스입니다.',
                analogy: '12개 서류함을 한 권으로 묶은 "전사 통합 색인표"입니다. 날짜 없이 고객번호만으로 찾을 때는 빠르지만, 1월 서랍을 버리면 색인표 전체를 고쳐야 합니다.',
                examTip: '파티션 키 조건 없이 자주 조회하는 OLTP 쿼리에서는 Local Index가 모든 파티션을 다 뒤져 느리므로 Global Index가 필요할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Local Index: 테이블과 1:1 종속 · 파티션 DROP 안전 · Unique 만들려면 파티션 키 포함 필수' },
              { type: 'add', text: 'Global Index: 파티션 키 없는 OLTP 조회 빠름 · 파티션 DROP 시 UNUSABLE(UPDATE GLOBAL INDEXES 필요)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.2.2 인덱스 파티셔닝 / K-DATA 《SQL 전문가 가이드》',
            hud: [
              { label: '관리성/가용성', value: 'Local Index 압승', level: 'good' },
              { label: 'Global DROP 시', value: 'UNUSABLE 장애 주의!', level: 'bad' },
              { label: 'Local Unique 조건', value: '파티션 키 포함 필수!', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'Local Index (1:1 종속 구조)', sub: 'P1(1월) ↔ L_IX1  |  P2(2월) ↔ L_IX2', badge: 'DROP 안전!', badgeTone: 'green', lines: ['• P1 파티션 DROP → L_IX1만 동시 삭제', '• P2~P12 서비스 무중단 정상 가동!', '• 단점: 파티션 키 조건 없으면 12개', '  인덱스 조각을 전부 다 탐색(주의!)', '• Unique 조건: 파티션 키 필수 포함'] },
                { id: 't2', x: 430, y: 45, w: 360, h: 195, tone: 'amber', title: 'Global Index (독립 통합 구조)', sub: 'G_IX 1개가 P1 ~ P12 전체 ROWID 참조', badge: 'DROP 시 UNUSABLE!', badgeTone: 'red', lines: ['• 장점: 파티션 키(날짜) 없이 고객ID만', '  조회해도 단 1번 수직 탐색으로 초고속!', '• 단점: P1 DROP 시 G_IX 전체 UNUSABLE!', '• 방지: `DROP PARTITION ... UPDATE', '  GLOBAL INDEXES` 옵션 필수 (시간 소요)'] },
                { id: 'mat', x: 24, y: 272, w: 766, h: 118, tone: 'blue', title: '실무 선택 의사결정 공식 (Local vs Global)', sub: 'OLTP 접근 패턴과 파티션 유지보수 주기의 균형', badge: 'DECISION', badgeTone: 'blue', lines: ['• 1) 조회 쿼리에 **파티션 키(주문일자)가 항상 포함**된다 → 무조건 **Local Index**!', '• 2) 파티션 키 없이 `주문번호 = :1`로 초당 수천 건 OLTP 단건 조회가 필요하다 → **Global Index** + 이력 삭제 시 `UPDATE GLOBAL INDEXES`!'] }
              ],
              wires: [
                { id: 'lg1', d: 'M 384 142 L 430 142', style: 'warn', label: '트레이드오프', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'lg1', kind: 'warn', count: 1, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Prefixed vs Non-Prefixed 4대 조합',
            badge: 'Oracle 지원 제약',
            badgeTone: 'violet',
            title: '파티션 키가 인덱스 맨 앞에 오면 Prefixed, 아니면 Non-Prefixed — Global Non-Prefixed는 Oracle이 금지합니다!',
            body: '<p>파티션 인덱스는 Local/Global 축과 <b>Prefixed(인덱스 선두 컬럼 = 인덱스 파티션 키)</b> / <b>Non-Prefixed(인덱스 선두 컬럼 ≠ 인덱스 파티션 키)</b> 축을 곱해 총 4가지 조합이 나옵니다.</p><p>① <b>Local Prefixed</b>: 월별 테이블 + Local Index <code>(주문일자, 고객ID)</code> — 범위 조회·프루닝·관리성 모두 무난. ② <b>Local Non-Prefixed</b>: 월별 테이블 + Local Index <code>(고객ID, 주문일자)</code> — <b>실무에서 가장 많이 쓰이는 최강 조합!</b> 날짜 범위 + 고객ID 등치 조건 시 <b>프루닝으로 해당 월만 고르고, 그 안에서 고객ID 등치 선행</b>으로 리프 스캔을 극소화합니다! ③ <b>Global Prefixed</b>: 지원(O). ④ <b>Global Non-Prefixed</b>: Oracle에서 <b>지원하지 않음(생성 불가!)</b>.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '왜 Local Non-Prefixed `(고객ID, 주문일자)`가 실무 최강인가? (SQLP 심화 핵심)',
              text: '`WHERE 고객ID = :1 AND 주문일자 BETWEEN \'20250101\' AND \'20250331\'` 쿼리에서 월별 Range 파티션 테이블에 **Local Non-Prefixed `(고객ID, 주문일자)`**를 만들면:\n1단계: **파티션 프루닝**으로 1·2·3월 3개 파티션만 선택!\n2단계: 각 파티션 안에서는 **등치(`=`) 고객ID가 선두**이므로 1월·2월·3월에서 해당 고객 데이터만 핀포인트 Range Scan!'
            },
            glossary: [
              {
                term: 'Prefixed vs Non-Prefixed 파티션 인덱스',
                easy: '파티션 인덱스의 선두 컬럼이 "인덱스의 파티션 키"와 같으면 Prefixed, 다르면 Non-Prefixed입니다.',
                analogy: '월별 서류함의 색인표가 "날짜순"으로 시작하면 Prefixed, "고객이름순"으로 시작하면 Non-Prefixed입니다.',
                examTip: 'Oracle은 **Global Non-Prefixed 파티션 인덱스를 지원하지 않는다** — SQLP 3과목 객관식 최빈출 정답 선지입니다!'
              },
              {
                term: '파티션 키 + Non-Prefixed 결합 설계',
                easy: '범위 조건(날짜)은 파티션 프루닝으로 1차 걸러내고, 각 파티션 내부 인덱스에서는 등치(`=`) 조건 컬럼을 선두에 세워 2중 최적화하는 전략입니다.',
                analogy: '1차로 "2025년 3월 서랍"만 골라 열고(프루닝), 서랍 안에서는 "김철수" 이름순 색인으로 단번에 찾는 2단 필터입니다.',
                examTip: '단, 날짜(파티션 키) 조건 없이 `고객ID = :1`만 들어오면 모든 파티션을 다 찔러야(PARTITION RANGE ALL) 하므로 주의해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Local Prefixed (O) · Local Non-Prefixed (O, 실무 최강) · Global Prefixed (O)' },
              { type: 'del', text: 'Global Non-Prefixed 파티션 인덱스: Oracle 미지원 (생성 불가!)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 5장 — Local/Global & Prefixed/Non-Prefixed 조합',
            hud: [
              { label: '실무 최강 조합', value: 'Local Non-Prefixed', level: 'good' },
              { label: 'Oracle 미지원', value: 'Global Non-Prefixed (X)', level: 'bad' },
              { label: '시너지 원리', value: '프루닝(범위) + 선두(=)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 45, w: 362, h: 155, tone: 'blue', title: '1. Local Prefixed (지원 O)', sub: '파티션키: 주문일자 | 인덱스: (주문일자, 고객ID)', badge: 'LOCAL PREFIXED', badgeTone: 'blue', lines: ['• 파티션 키가 인덱스 선두에 위치', '• 이력 관리 우수 + 프루닝 우수', '• 단, 날짜가 범위(BETWEEN)면 고객ID 필터링'] },
                { id: 'm2', x: 430, y: 45, w: 362, h: 155, tone: 'green', pulse: true, title: '2. Local Non-Prefixed (지원 O · 실무 최강!)', sub: '파티션키: 주문일자 | 인덱스: (고객ID, 주문일자)', badge: 'BEST PATTERN', badgeTone: 'green', lines: ['• 날짜 범위는 파티션 프루닝으로 1차 절단!', '• 파티션 내부는 등치(=) 고객ID 선두로 핀포인트!', '• 단, 날짜 조건 빠지면 전 파티션 스캔 주의'] },
                { id: 'm3', x: 24, y: 235, w: 362, h: 155, tone: 'amber', title: '3. Global Prefixed (지원 O)', sub: '인덱스 파티션키: 고객ID | 인덱스: (고객ID, 주문일자)', badge: 'GLOBAL PREFIXED', badgeTone: 'amber', lines: ['• 테이블과 다른 키(예: 고객ID Hash)로 인덱스 분할', '• 날짜 조건 없는 OLTP 단건 조회에 유리', '• 테이블 파티션 DROP 시 UNUSABLE 관리 필요'] },
                { id: 'm4', x: 430, y: 235, w: 362, h: 155, tone: 'red', pulse: 'bad', title: '4. Global Non-Prefixed (Oracle 미지원 X!)', sub: 'SQLP 3과목 객관식 단골 오답 함정', badge: 'NOT SUPPORTED', badgeTone: 'red', lines: ['• Oracle DBMS에서 원천적으로 생성 불가!', '• "글로벌 논프리픽스드 인덱스를 생성한다"', '  라는 선지가 나오면 100% 틀린 보기(X)!'] }
              ],
              wires: [
                { id: 'mx1', d: 'M 386 122 L 430 122', style: 'ok' },
                { id: 'mx2', d: 'M 386 312 L 430 312', style: 'bad' }
              ],
              packets: [
                { wire: 'mx1', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'mx2', kind: 'bad', count: 1, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-7-4-parallel-processing',
        unit: '7-4',
        title: '병렬 처리(PARALLEL): QC/Slave 프로세스와 데이터 재분배(PQ)',
        subtitle: '초대용량 배치·집계를 CPU 코어 여러 개로 쪼개 처리하는 병렬 쿼리 아키텍처와 5대 데이터 재분배(TQ)',
        tags: [
          { text: '병렬 처리', tone: 'violet' },
          { text: 'PQ 심화', tone: 'blue' }
        ],
        goals: [
          'Query Coordinator(QC)와 Parallel Slave 프로세스(Producer/Consumer 2세트 = DOP × 2)의 협업 구조 이해',
          '병렬 힌트(`/*+ FULL(t) PARALLEL(t 4) */`) 사용 시 FULL 힌트를 같이 줘야 하는 이유와 Intra/Inter-Operation 병렬 구분',
          '5대 병렬 데이터 재분배 방식(RANGE · HASH · BROADCAST · QC(ORDER/RANDOM) · ROUND-ROBIN)과 파티션 와이즈 조인(PWJ) 마스터'
        ],
        legend: [
          { kind: 'data', label: 'Producer → Consumer 데이터 재분배' },
          { kind: 'ok', label: 'QC 최종 취합 / PWJ 무재분배' },
          { kind: 'warn', label: '테이블 큐(TQ) 통신 비용' }
        ],
        steps: [
          {
            short: 'QC · Slave · DOP × 2 아키텍처',
            badge: '병렬 실행 엔진',
            badgeTone: 'blue',
            title: 'PARALLEL(t 4)를 주면 일꾼(Slave)이 4개가 아니라, 생산자 4명 + 소비자 4명 = 최대 8명이 뜹니다!',
            body: '<p><span class="term">병렬 처리(Parallel Query)</span>는 거대한 테이블 스캔·조인·정렬을 하나의 서버 프로세스가 혼자 처리하지 않고, 사령관인 <span class="term">QC(Query Coordinator)</span>가 작업을 잘게 쪼개(Granule) 여러 명의 일꾼 프로세스(<span class="term">Parallel Slave</span>)에게 나눠 동시에 처리하는 기술입니다.</p><p>중요한 점은 <b>Intra-Operation(작업 내부 분할)</b>과 <b>Inter-Operation(작업 간 파이프라인)</b>입니다! 예를 들어 <code>FULL SCAN + ORDER BY</code>를 <code>DOP=4</code>로 실행하면, 스캔을 맡는 <b>Producer 세트 4명</b>과 정렬을 맡는 <b>Consumer 세트 4명</b>이 동시에 떠서 <b>총 <code>2 × DOP = 8개</code></b>의 병렬 프로세스가 테이블 큐(TQ)를 통해 데이터를 주고받습니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SQLP 단골 실수: PARALLEL 힌트 쓸 때 반드시 FULL()도 함께 적으세요!',
              text: '`/*+ PARALLEL(ord 4) */`만 적고 `FULL(ord)`를 빼먹으면, 옵티마이저가 인덱스를 선택하는 순간 일반 Index Range Scan은 병렬이 안 되어 **힌트가 무시**됩니다! 항상 `/*+ FULL(ord) PARALLEL(ord 4) */` 세트로 적으세요. 또한 OLTP 소량 쿼리에 병렬을 남발하면 CPU 고갈로 DB 전체가 마비됩니다!'
            },
            glossary: [
              {
                term: 'QC (Query Coordinator) & Parallel Slave',
                easy: 'QC는 병렬 쿼리를 지휘하고 최종 결과를 모아 클라이언트에 반환하는 총괄 프로세스이고, Parallel Slave는 할당된 조각(Granule)을 실제 병렬 처리하는 일꾼들입니다.',
                analogy: 'QC는 공사 현장 소장이고, Parallel Slave는 구역별로 나눠 투입된 작업반 인부들입니다.',
                examTip: '병렬 스캔은 버퍼 캐시를 거치지 않고 디스크에서 PGA로 직접 퍼 올리는 **Direct Path Read**를 쓰므로, 스캔 전 해당 테이블의 Dirty 버퍼를 디스크로 내리는 **Checkpoint**가 발생합니다!'
              },
              {
                term: 'DOP (Degree of Parallelism · 병렬도)',
                easy: '하나의 오퍼레이션을 동시에 수행할 병렬 슬레이브 프로세스 개수입니다. Inter-Operation(조인/정렬) 발생 시 최대 `2 × DOP`개의 슬레이브가 할당됩니다.',
                analogy: '1차 공정(재료 손질) 4명 + 2차 공정(조리) 4명이 컨베이어 벨트(테이블 큐)로 동시에 일하면 총 8명이 필요한 원리입니다.',
                examTip: '실행계획의 `TQ`(Table Queue) 컬럼에 `:Q1000`, `:Q1001`처럼 번호가 보이면 Producer → Consumer 간 데이터 재분배 통신이 일어나고 있다는 뜻입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'QC 1개 + Producer Slave(DOP) + Consumer Slave(DOP) = 최대 2×DOP 슬레이브 협업' },
              { type: 'add', text: 'Direct Path Read 기반(버퍼 캐시 우회 · 선행 Checkpoint 발생) → 초대용량 배치 전용' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.3 병렬 처리 / Oracle Database VLDB Guide',
            hud: [
              { label: '최대 슬레이브 수', value: '2 × DOP (Prod + Cons)', level: 'warn' },
              { label: '필수 힌트 세트', value: 'FULL(t) PARALLEL(t 4)', level: 'good' },
              { label: 'I/O 방식', value: 'Direct Path Read (배치용)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'gr', x: 24, y: 50, w: 185, h: 205, tone: 'sand', title: '대용량 테이블 (Granule)', sub: '블록 범위 조각 분할', badge: 'DIRECT READ', badgeTone: 'amber', lines: ['• 조각 #1 (Blk 1~1000)', '• 조각 #2 (Blk 1001~2000)', '• 조각 #3 (Blk 2001~3000)', '• 조각 #4 (Blk 3001~4000)', '• 버퍼 캐시 우회 직행!'] },
                { id: 'pr', x: 255, y: 50, w: 180, h: 205, tone: 'blue', pulse: true, title: 'Producer 세트 (4명)', sub: 'Parallel Scan 수행', badge: 'SET 1 (DOP=4)', badgeTone: 'blue', lines: ['• P000 → 조각 #1 스캔', '• P001 → 조각 #2 스캔', '• P002 → 조각 #3 스캔', '• P003 → 조각 #4 스캔', '• 테이블 큐(TQ)로 전송'] },
                { id: 'cs', x: 480, y: 50, w: 180, h: 205, tone: 'violet', pulse: true, title: 'Consumer 세트 (4명)', sub: '병렬 JOIN / ORDER BY', badge: 'SET 2 (DOP=4)', badgeTone: 'violet', lines: ['• P004 → 구간 A 정렬', '• P005 → 구간 B 정렬', '• P006 → 구간 C 정렬', '• P007 → 구간 D 정렬', '• 총 8개 Slave 동시 가동!'] },
                { id: 'qc', x: 695, y: 80, w: 100, h: 150, tone: 'green', title: 'QC', sub: '최종 취합', badge: 'COORD', badgeTone: 'green', lines: ['• 순서 조립', '• Client 반환'] },
                { id: 'nt', x: 24, y: 285, w: 771, h: 105, tone: 'amber', title: '병렬 처리 실행계획 약어 4종 암기 (IN-OUT 컬럼 해독)', sub: 'SQLP 3과목 단골 판독 문제', badge: 'IN-OUT CODE', badgeTone: 'amber', lines: ['• `P->S` (Parallel to Serial): 슬레이브들이 최종 결과를 QC(직렬)로 모음  |  `S->P`: QC가 슬레이브들에게 뿌림', '• `P->P` (Parallel to Parallel): Producer 슬레이브 → Consumer 슬레이브 데이터 재분배 (TQ 통신 발생!)', '• `PCWP / PCWC`: 같은 슬레이브 내에서 재분배 없이 연속 처리 (통신 비용 0 — 최고 효율!)'] }
              ],
              wires: [
                { id: 'pq1', d: 'M 209 152 L 255 152', style: 'normal' },
                { id: 'pq2', d: 'M 435 152 L 480 152', style: 'warn', label: 'TQ(P->P)', labelX: 457, labelY: 138 },
                { id: 'pq3', d: 'M 660 152 L 695 152', style: 'ok', label: 'P->S', labelX: 677, labelY: 138 }
              ],
              packets: [
                { wire: 'pq1', kind: 'data', count: 3, speed: 0.45 },
                { wire: 'pq2', kind: 'warn', count: 3, speed: 0.45 },
                { wire: 'pq3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '5대 데이터 재분배 & PQ_DISTRIBUTE',
            badge: '3과목 최고난도',
            badgeTone: 'violet',
            title: '두 대용량 테이블을 병렬 조인할 때, 짝이 맞는 행끼리 같은 일꾼에게 보내는 방식이 PQ_DISTRIBUTE입니다!',
            body: '<p>병렬 조인(Hash/Merge)에서 A와 B를 각 4명의 일꾼이 따로 읽으면, 같은 조인 키가 서로 다른 일꾼에게 흩어져 있어 조인할 수 없습니다. 이를 맞추기 위해 Producer → Consumer로 데이터를 다시 나누는 <b>5대 재분배 방식</b>과 <b><code>PQ_DISTRIBUTE</code> 힌트</b>가 SQLP 3과목 최고난도 단골입니다!</p><p>① <b><code>PQ_DISTRIBUTE(b HASH HASH)</code></b>: 양쪽 다 크고 비파티션일 때, 양쪽 모두 조인 키 해시값으로 재분배(같은 키는 같은 일꾼으로!). ② <b><code>PQ_DISTRIBUTE(b BROADCAST NONE)</code></b>: 한쪽(a)이 매우 작을 때 작은 테이블을 모든 Consumer 일꾼에게 통째로 복사(Broadcast)하고 큰 테이블(b)은 제자리 유지! ③ <b><code>PQ_DISTRIBUTE(b NONE NONE)</code></b>: 양쪽 테이블이 <b>같은 조인 키로 이미 동일 파티셔닝</b>되어 재분배 0회로 직행하는 최강의 <span class="term">Full Partition-Wise Join</span>!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'PQ_DISTRIBUTE(inner outer분배 inner분배) 1초 해독 공식!',
              text: '`/*+ PQ_DISTRIBUTE(b BROADCAST NONE) */`에서 **첫 번째 인자(`b`)는 조인 대상(Inner) 테이블**이고, 뒤의 2개 옵션은 **순서대로 `(Outer 분배방식, Inner 분배방식)`**입니다!\n• `NONE NONE` → Full Partition-Wise Join (재분배 0, 최고속!)\n• `PARTITION NONE` / `NONE PARTITION` → Partial Partition-Wise Join (한쪽만 파티션되어 있을 때)\n• `HASH HASH` → 양쪽 다 대량·비파티션\n• `BROADCAST NONE` → Outer가 극소량일 때!'
            },
            glossary: [
              {
                term: 'Partition-Wise Join (PWJ · 파티션 와이즈 조인)',
                easy: '조인하는 두 테이블이 동일한 조인 키로 파티셔닝되어 있어, P1↔P1, P2↔P2처럼 같은 번호 파티션끼리 데이터 재분배 없이 독립 조인하는 최강 기법입니다.',
                analogy: '서울 팀은 서울 명부끼리, 부산 팀은 부산 명부끼리 각자 처리하면 되므로 본사 간에 서류를 택배로 주고받을(재분배) 필요가 0인 구조입니다.',
                examTip: '양쪽 다 동일 파티션이면 **Full PWJ(`NONE NONE`)**, 한쪽만 파티션이면 다른 쪽을 그 파티션 기준으로 보내는 **Partial PWJ(`PARTITION NONE`)**입니다.'
              },
              {
                term: 'BROADCAST vs HASH 재분배',
                easy: 'BROADCAST는 아주 작은 테이블을 모든 일꾼에게 복사해 큰 테이블 이동을 없애고, HASH는 양쪽 다 클 때 조인 키 해시값 기준으로 일꾼별로 나눕니다.',
                analogy: '10줄짜리 코드표는 복사해서 8명에게 다 나눠주고(BROADCAST), 100만 건 두 장부는 끝자리 번호별로 8명에게 분배(HASH)하는 전략입니다.',
                examTip: '큰 테이블에 잘못 `BROADCAST`가 걸리면 `크기 × DOP`만큼 메모리와 통신이 폭발하므로 반드시 작은 쪽에만 Broadcast 해야 합니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'Full PWJ(NONE NONE) > Partial PWJ(PARTITION NONE) > BROADCAST NONE(소량) > HASH HASH(양쪽 대량)' },
              { type: 'add', text: '기타 재분배: RANGE(병렬 ORDER BY 시 구간 분배) · ROUND-ROBIN(무작위 균등 분배)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 7.3.4 병렬 조인과 PQ_DISTRIBUTE 힌트',
            hud: [
              { label: '최고속 PWJ', value: 'NONE NONE (재분배 0)', level: 'good' },
              { label: '한쪽 극소량', value: 'BROADCAST NONE', level: 'good' },
              { label: '양쪽 대량·비파티션', value: 'HASH HASH', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'd1', x: 24, y: 45, w: 235, h: 185, tone: 'green', pulse: true, title: '1. Full PWJ (NONE NONE)', sub: '양쪽 동일 조인키 파티셔닝', badge: '재분배 0 (최고)', badgeTone: 'green', lines: ['• A(P1) ⋈ B(P1) → Slave 1', '• A(P2) ⋈ B(P2) → Slave 2', '• TQ 통신 비용 = 0!', '• Slave 세트도 1세트(DOP)만!'] },
                { id: 'd2', x: 292, y: 45, w: 235, h: 185, tone: 'blue', title: '2. BROADCAST NONE', sub: 'Outer(작음) × Inner(거대)', badge: '소량 복사', badgeTone: 'blue', lines: ['• 작은 A(1,000건)를 모든', '  Consumer Slave에게 복제', '• 거대한 B(1억건)는 이동 X!', '• 큰 테이블 Broadcast는 금물'] },
                { id: 'd3', x: 560, y: 45, w: 232, h: 185, tone: 'violet', title: '3. HASH HASH', sub: '양쪽 다 대량 · 비파티션', badge: '양쪽 해시 분배', badgeTone: 'violet', lines: ['• A, B 모두 Hash(조인키)로', '  동일 Slave에게 라우팅', '• 같은 키끼리 만나 Hash Join', '• 조인 키 편향(Skew) 시 주의'] },
                { id: 'ext', x: 24, y: 265, w: 768, h: 122, tone: 'sand', title: '그 외 2대 재분배 & PQ_DISTRIBUTE 힌트 문법 요약', sub: '5대 재분배 = RANGE · HASH · BROADCAST · QC(ORDER/RANDOM) · ROUND-ROBIN', badge: '5 DISTRIBUTIONS', badgeTone: 'amber', lines: ['• `RANGE` : 병렬 `ORDER BY` / `SORT GROUP BY` 시 첫 번째 일꾼은 A~F, 두 번째는 G~M 구간별로 분배', '• `ROUND-ROBIN` : 파티션·키 무관하게 1번→2번→3번→4번 일꾼에게 돌아가며 균등 배분', '• 힌트 주의: `PQ_DISTRIBUTE(b NONE BROADCAST)`는 b(Inner)가 작을 때 b를 Broadcast, `BROADCAST NONE`은 Outer가 작을 때!'] }
              ],
              wires: [
                { id: 'pqd1', d: 'M 259 137 L 292 137', style: 'ok' },
                { id: 'pqd2', d: 'M 527 137 L 560 137', style: 'normal' }
              ],
              packets: [
                { wire: 'pqd1', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'pqd2', kind: 'data', count: 1, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
