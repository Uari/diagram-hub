import type { CourseModule } from '@diagram-hub/shared';

export const sqlpStage4_5: CourseModule[] = [
  {
    id: 'sqlp-m4',
    code: 'Stage 4',
    title: '[3과목 핵심] 조인 메커니즘 3대장 완전 해부',
    color: '#7c3aed',
    lessons: [
      {
        id: 'sqlp-4-1-nl-join',
        unit: '4-1',
        title: 'Nested Loop Join(NL 조인): 드라이빙 테이블과 부분범위처리',
        subtitle: '이중 for문처럼 한 건씩 인덱스로 찾아가는 OLTP 최강 조인과 드라이빙 테이블 선택 공식',
        tags: [
          { text: '3대 조인 1번', tone: 'violet' },
          { text: 'OLTP 필수', tone: 'mint' }
        ],
        goals: [
          'Nested Loop Join(NL 조인)이 프로그래밍의 중첩 for문과 동일하게 작동하는 메커니즘 이해',
          '드라이빙(Outer) 테이블에서 추출되는 건수가 적고, 드리븐(Inner) 테이블 조인 컬럼에 인덱스가 필수인 이유 파악',
          'NL 조인의 최대 강점인 부분범위처리(Partial Range Processing)와 Oracle Prefetch/Batching 튜닝 원리 습득'
        ],
        legend: [
          { kind: 'data', label: 'Outer 1건씩 전달' },
          { kind: 'ok', label: 'Inner 인덱스 탐색 & 즉시 출력' },
          { kind: 'bad', label: 'Inner 랜덤 액세스 폭발 위험' }
        ],
        steps: [
          {
            short: 'NL 조인 원리 & 드라이빙 선택',
            badge: '중첩 루프',
            badgeTone: 'blue',
            title: '바깥(Outer) 테이블에서 1건 꺼낼 때마다 안쪽(Inner) 인덱스를 찌르는 이중 for문입니다!',
            body: '<p><span class="term">Nested Loop Join(NL 조인)</span>은 먼저 읽는 <span class="term">드라이빙 테이블(Outer Table)</span>에서 조건을 만족하는 행을 <b>한 건</b> 꺼낸 뒤, 그 조인 키 값을 들고 <span class="term">드리븐 테이블(Inner Table)</span>의 <b>인덱스를 탐색</b>해 매칭 행을 즉시 결과로 내보내는 과정을 반복합니다.</p><p>따라서 NL 조인의 성능은 <b>"Outer 테이블에서 조건 필터링 후 몇 건이 나오느냐"</b>에 전적으로 좌우됩니다! Outer에서 50건이 나오면 Inner 인덱스를 50번만 탐색해 0.01초만에 끝나지만, Outer에서 10만 건이 나오면 Inner를 10만 번 랜덤 액세스하여 장애가 터집니다. 또한 Inner 조인 컬럼에 인덱스가 없으면 Outer 1건마다 Inner 전체를 Full Scan하는 대재앙이 벌어집니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '드라이빙 테이블 황금 규칙 (초보 오해 주의!)',
              text: '"전체 크기가 작은 테이블을 드라이빙하라"는 반쪽짜리 지식입니다! 정확한 정답은 **"WHERE 조건으로 필터링한 뒤 결과 건수가 더 적게 나오는 테이블"**을 드라이빙(Outer)으로 삼고, 반대편(Inner) 테이블의 조인 컬럼에 인덱스를 두는 것입니다.'
            },
            glossary: [
              {
                term: '드라이빙 테이블 (Driving / Outer Table)',
                easy: '조인할 때 먼저 접근하여 조건에 맞는 행을 꺼내 조인을 주도(Drive)하는 선행 테이블입니다.',
                analogy: '이중 for문에서 바깥쪽 루프(`for i in outer`)에 해당하는 테이블로, 루프 회전수를 결정합니다.',
                examTip: 'NL 조인에서는 드라이빙 결과 건수 = Inner 테이블 조인 시도(Probe) 횟수이므로 반드시 결과 건수가 적은 쪽을 먼저 읽어야 합니다.'
              },
              {
                term: '드리븐 테이블 (Driven / Inner Table)',
                easy: '드라이빙 테이블에서 넘어온 조인 키 값을 받아 매칭되는 데이터를 탐색당하는 후행 테이블입니다.',
                analogy: '이중 for문에서 안쪽 루프(`for j in inner`)에 해당하며, 매 회전마다 찾아가기 위해 반드시 인덱스가 있어야 합니다.',
                examTip: 'NL 조인의 실행계획에서 **위쪽(먼저 나오는) 자식이 Outer(드라이빙)**이고 **아래쪽 자식이 Inner(드리븐)**입니다.'
              },
              {
                term: 'NL 조인 힌트 (`LEADING` + `USE_NL`)',
                easy: '`/*+ LEADING(a) USE_NL(b) */`처럼 조인 순서(`a → b`)와 Inner 테이블(`b`) 접근 방식(NL)을 옵티마이저에 지시하는 힌트입니다.',
                analogy: '내비게이션에 "A 지점을 먼저 들른 뒤(LEADING) B 지점은 골목길(USE_NL)로 들어가라"고 지정하는 명령입니다.',
                examTip: '`USE_NL(b)`만 단독으로 쓰면 옵티마이저가 `b`를 먼저 읽을 수도 있으므로 반드시 `LEADING(a b)`로 순서를 함께 고정해야 합니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'Outer 1건 추출 → Inner 인덱스 수직/수평 탐색 → Inner 테이블 랜덤 I/O → 즉시 반환' },
              { type: 'mod', text: 'NL 조인 적합 조건: 소량 OLTP 조회 + Inner 조인 컬럼 인덱스 존재 + 비등치(>, BETWEEN) 조인 가능' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 4.1 NL 조인 / K-DATA 《SQL 전문가 가이드》 3과목 3장',
            hud: [
              { label: '적합 환경', value: '소량 OLTP · 부분범위처리', level: 'good' },
              { label: 'Inner 필수조건', value: '조인 컬럼 인덱스 필수!', level: 'warn' },
              { label: '대량 데이터 시', value: '랜덤 I/O 폭발 (부적합)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'out', x: 24, y: 55, w: 215, h: 205, tone: 'blue', pulse: true, title: '1. Driving (Outer): 사원', sub: 'WHERE 입사일 >= 20250101', badge: '50건 추출', badgeTone: 'blue', lines: ['• 1건씩 차례로 꺼냄', '• 행 #1 (dept=10) ──→', '• 행 #2 (dept=20) ──→', '• ... 총 50회 반복 호출', '• 결과 건수 적을수록 최고!'] },
                { id: 'idx', x: 295, y: 55, w: 215, h: 205, tone: 'violet', pulse: true, title: '2. Inner 인덱스 탐색', sub: '부서_PK (dept_id)', badge: '50회 수직탐색', badgeTone: 'violet', lines: ['• dept=10 → ROWID 획득', '• dept=20 → ROWID 획득', '• Single Block 랜덤 I/O', '• 인덱스 없으면 50번', '  테이블 Full Scan 재앙!'] },
                { id: 'inn', x: 565, y: 55, w: 225, h: 205, tone: 'green', title: '3. Driven (Inner): 부서', sub: 'ROWID 테이블 액세스', badge: '즉시 반환', badgeTone: 'green', lines: ['• 매칭 1건 찾자마자', '  기다리지 않고 즉시 출력!', '• 전체 끝날 때까지 대기 X', '• 부분범위처리(OLTP) 최강'] },
                { id: 'code', x: 24, y: 292, w: 766, h: 98, tone: 'sand', title: 'NL 조인 의사코드 & 튜닝 핵심 체크포인트', sub: '/*+ LEADING(e) USE_NL(d) INDEX(d dept_pk) */', badge: 'PSEUDOCODE', badgeTone: 'amber', lines: ['• for (e in 사원_조건통과_50건) { for (d in 부서_인덱스탐색(e.dept_id)) { if (d.조건) emit(e, d); } }', '• 체크: ① Outer 건수가 과다하지 않은가? ② Inner 조인 컬럼이 인덱스 선두에 있는가? ③ Inner 테이블 필터로 버려지는 건수가 많지 않은가?'] }
              ],
              wires: [
                { id: 'nl1', d: 'M 239 157 L 295 157', style: 'normal', label: '1건씩', labelX: 267, labelY: 143 },
                { id: 'nl2', d: 'M 510 157 L 565 157', style: 'ok', label: 'ROWID', labelX: 537, labelY: 143 }
              ],
              packets: [
                { wire: 'nl1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'nl2', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '부분범위처리 & Prefetch/Batching',
            badge: 'NL 강점 & 확장',
            badgeTone: 'green',
            title: '전체 결과가 100만 건이어도 첫 화면 10건만 뽑고 멈출 수 있는 유일한 조인이 NL입니다!',
            body: '<p>Sort Merge 조인이나 Hash 조인은 전체 데이터를 끝까지 읽어 정렬하거나 해시 테이블을 다 만들어야 첫 번째 결과를 내보냅니다. 반면 <span class="term">NL 조인</span>은 한 건씩 순차적으로 조인해 즉시 반환하므로, <code>ROWNUM <= 10</code>이나 게시판 첫 페이지를 띄울 때 <b>10건만 찾으면 즉시 멈추는 <span class="term">부분범위처리</span></b>가 가능합니다!</p><p>또한 최신 Oracle은 NL 조인의 랜덤 I/O 대기 시간을 줄이기 위해 ① 디스크에서 읽을 테이블 블록들을 미리 한꺼번에 퍼 올리는 <b>Table Prefetch</b>, ② Inner ROWID를 모았다가 배치로 테이블을 읽는 <b>Batch I/O</b>(실행계획에 <code>NESTED LOOPS</code>가 두 번 중첩되어 표시됨) 기능을 지원합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '!',
              title: '실행계획에 NESTED LOOPS가 2번 겹쳐 나오는 이유 (SQLP 3과목 출제!)',
              text: 'Oracle 11g부터 도입된 **NLJ Batching** 실행계획은 안쪽 `NESTED LOOPS`에서 Outer와 Inner 인덱스(ROWID 수집)를 먼저 조인하고, 바깥쪽 `NESTED LOOPS`에서 모은 ROWID들로 Inner 테이블 블록을 배치 I/O로 읽습니다. 단, Batch I/O 발동 시 **결과 정렬 순서가 살짝 바뀔 수 있으므로** 정렬이 필요하면 `ORDER BY`를 명시해야 합니다!'
            },
            glossary: [
              {
                term: '부분범위처리 (Partial Range Processing)',
                easy: '전체 쿼리 결과를 끝까지 다 만들지 않고, 클라이언트가 요청한 앞쪽 N건(예: 1페이지 20건)만 찾으면 즉시 전송하고 작업을 멈추는 처리 방식입니다.',
                analogy: '도서관 책 10만 권 목록을 다 뽑아줄 필요 없이, 손님이 요청한 상위 10권만 먼저 꺼내 건네고 대기하는 방식입니다.',
                examTip: '조인 방식 중 **NL 조인**만이 부분범위처리를 완벽하게 지원하며, `ORDER BY` 소트가 끼어들면 부분범위처리가 깨집니다(인덱스 NOSORT 제외).'
              },
              {
                term: 'NLJ Batching (배치 I/O)',
                easy: 'NL 조인 시 Inner 테이블의 블록이 버퍼 캐시에 없을 때 매번 디스크를 기다리지 않고, 여러 ROWID를 모았다가 한꺼번에 디스크에서 읽어오는 최적화입니다.',
                analogy: '서고에서 책 1권 찾고 돌아오기를 10번 반복하는 대신, 청구번호 10개를 메모지에 적어 한 번에 10권을 꺼내오는 방식입니다.',
                examTip: '실행계획에서 `NESTED LOOPS`가 2단 중첩되고 안쪽에 `INDEX RANGE SCAN`, 바깥쪽에 `TABLE ACCESS BY INDEX ROWID`가 보이면 NLJ Batching입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '부분범위처리: 100만 건 대상이어도 앞 10건 Fetch 후 즉시 중단 → 초고속 OLTP 응답' },
              { type: 'add', text: 'Oracle NL 확장: Table Prefetch (인접 블록 선적재) · NLJ Batching (2단 중첩 실행계획)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 4.1.4 NL 조인 확장 메커니즘(Prefetch/Batch I/O)',
            hud: [
              { label: '부분범위처리', value: 'NL 조인만 완벽 지원!', level: 'good' },
              { label: 'NLJ Batching', value: 'NESTED LOOPS 2단 중첩', level: 'neutral' },
              { label: '정렬 주의', value: 'Batch I/O 시 ORDER BY 명시', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'prp', x: 24, y: 45, w: 362, h: 195, tone: 'green', pulse: true, title: '부분범위처리 (TOP 10 즉시 멈춤)', sub: '전체 100만 건 중 10건만 Fetch', badge: '0.005초 종료', badgeTone: 'green', lines: ['• Outer에서 10건만 읽고 Inner 10회 조인', '• 10건 채우는 순간 즉시 Client 반환 & Stop!', '• 나머지 999,990건은 아예 읽지 않음', '• 조건: 소트(ORDER BY) 생략 가능해야 함'] },
                { id: 'bat', x: 428, y: 45, w: 364, h: 195, tone: 'violet', title: 'NLJ Batching (2단 중첩 실행계획)', sub: 'NESTED LOOPS 2회 중첩 구조', badge: 'BATCH I/O', badgeTone: 'violet', lines: ['• 0  NESTED LOOPS (테이블 Batch I/O)', '• 1    NESTED LOOPS (ROWID 수집)', '• 2      TABLE ACCESS (Outer)', '• 3      INDEX RANGE SCAN (Inner IDX)', '• 4    TABLE ACCESS BY ROWID (Inner)'] },
                { id: 'cmp', x: 24, y: 272, w: 768, h: 118, tone: 'blue', title: '3대 조인 중 NL 조인의 독보적 포지션', sub: '언제 NL 조인을 선택해야 하는가?', badge: 'WHEN TO USE NL', badgeTone: 'blue', lines: ['• [O] 소량 OLTP 조회 · 게시판/목록 첫 페이지 부분범위처리 · Inner에 좋은 인덱스가 있을 때 · 비등치(>, BETWEEN) 조인', '• [X] 대량 배치(수십만 건 조인) · Inner 조인 컬럼에 인덱스가 없을 때 → 반드시 Hash Join 또는 Sort Merge Join으로 전환!'] }
              ],
              wires: [
                { id: 'nb1', d: 'M 386 142 L 428 142', style: 'ok', label: '확장', labelX: 407, labelY: 128 }
              ],
              packets: [
                { wire: 'nb1', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-4-2-sort-merge-join',
        unit: '4-2',
        title: 'Sort Merge Join: PGA 소트 영역과 비등치(Non-Equi) 조인',
        subtitle: '양쪽 테이블을 PGA 메모리에서 먼저 정렬한 뒤 지퍼처럼 순차 병합하는 2단계 조인 메커니즘',
        tags: [
          { text: '3대 조인 2번', tone: 'violet' },
          { text: 'PGA 정렬', tone: 'blue' }
        ],
        goals: [
          'Sort Merge Join의 2단계(① 소트 단계: 양쪽 집합을 PGA에 정렬 ② 머지 단계: 순차 스캔 병합) 이해',
          'SGA(래치 경합) 대신 독립 메모리인 PGA를 사용해 대량 데이터에서 NL보다 빠른 물리적 이유 파악',
          'Hash Join이 불가능한 비등치 조인(`BETWEEN`, `>`, `<`)과 이미 정렬된(인덱스) 대량 조인에서의 강점 습득'
        ],
        legend: [
          { kind: 'data', label: '테이블 읽기 → PGA 정렬' },
          { kind: 'ok', label: '지퍼(Zipper) 순차 병합' },
          { kind: 'warn', label: '메모리 부족 시 Temp 소트' }
        ],
        steps: [
          {
            short: '소트 단계 + 머지 단계 2단계',
            badge: 'PGA 기반 조인',
            badgeTone: 'blue',
            title: '두 카드 뭉치를 각각 번호순 정렬(PGA)한 뒤, 맨 위부터 지퍼처럼 한 번에 훑으며 합칩니다',
            body: '<p><span class="term">Sort Merge Join(소트 머지 조인)</span>은 이름 그대로 <b>① 소트(Sort) 단계</b>와 <b>② 머지(Merge) 단계</b>로 나뉩니다. 먼저 양쪽 테이블에서 조건에 맞는 데이터를 읽어 각 세션의 전용 메모리인 <span class="term">PGA(Sort Area)</span>에 조인 컬럼 순으로 정렬해 둡니다(부족하면 Temp 테이블스페이스 디스크 사용).</p><p>정렬이 끝나면 머지 단계에서 두 정렬 집합을 <b>위에서 아래로 딱 한 번 순차 스캔</b>하며 일치하는 키를 지퍼처럼 맞물려 출력합니다. 이때 두 번째 테이블은 이미 PGA에 올라와 있으므로 <b>SGA 버퍼 캐시의 래치(Latch) 경합이 전혀 없고</b>, Inner 인덱스도 필요 없어 대량 조인에서 NL보다 압도적으로 빠릅니다!</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 수험번호표 1,000장씩 짝 맞추기',
              text: 'NL 조인은 A 뭉치에서 1장 뽑을 때마다 B 뭉치 색인을 1,000번 뒤지는 것이고, Sort Merge 조인은 **A와 B를 각각 번호순으로 쫙 줄 세운 뒤** 양손 검지로 맨 위부터 동시에 내려오며 같은 번호를 짝짓는 방식입니다.'
            },
            glossary: [
              {
                term: 'PGA (Program Global Area)',
                easy: '각 DB 세션(서버 프로세스)이 혼자 독점해서 쓰는 전용 메모리 영역으로, 정렬(Sort Area)과 해시(Hash Area) 작업이 수행됩니다.',
                analogy: '공용 서고(SGA)와 달리 내 책상 서랍(PGA)은 남과 열쇠(Latch)를 다툴 필요가 없어 읽기 속도가 매우 빠릅니다.',
                examTip: 'Sort Merge와 Hash Join은 모두 PGA를 사용하므로, SGA 버퍼 캐시를 반복 탐색하는 NL 조인보다 대량 처리 시 래치 경합이 훨씬 적습니다.'
              },
              {
                term: '소트 머지 조인의 드라이빙 순서',
                easy: '양쪽을 모두 정렬한 뒤 병합하므로, 드라이빙 테이블 순서가 NL 조인만큼 치명적이지는 않습니다(단, 첫 번째 테이블 정렬 생략 가능 시 유리).',
                analogy: '두 카드 뭉치를 다 정렬해 놓고 맞물리기 때문에 어느 쪽을 왼손에 쥐든 병합 속도는 비슷합니다.',
                examTip: '머지 단계는 PGA 내부의 NL 루프와 구조가 유사하지만, 이미 정렬되어 있어 "스캔 시작점을 기억(이전 위치 이후부터 탐색)"하므로 전체 1회 스캔으로 끝납니다!'
              }
            ],
            changes: [
              { type: 'add', text: '1단계(Sort): 양쪽 테이블을 조인 키 기준 PGA Sort Area에 정렬 저장' },
              { type: 'add', text: '2단계(Merge): 정렬된 두 집합을 순차 스캔 병합 (SGA 래치 경합 X · Inner 인덱스 불필요)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 4.2 소트 머지 조인',
            hud: [
              { label: '작업 공간', value: 'PGA Sort Area (래치 X)', level: 'good' },
              { label: 'Inner 인덱스', value: '불필요 (Full Scan + Sort)', level: 'good' },
              { label: '부분범위처리', value: '불가 (전체 정렬 선행)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ta', x: 24, y: 45, w: 185, h: 145, tone: 'blue', title: '테이블 A (사원)', sub: '조건 필터 후 읽기', badge: 'FULL/IDX', badgeTone: 'blue', lines: ['• [dept: 30, 10, 20]', '• 뒤죽박죽 상태', '• PGA로 적재'] },
                { id: 'tb', x: 24, y: 235, w: 185, h: 145, tone: 'violet', title: '테이블 B (부서)', sub: '조건 필터 후 읽기', badge: 'FULL/IDX', badgeTone: 'violet', lines: ['• [dept: 20, 30, 10]', '• Inner 인덱스 불필요', '• PGA로 적재'] },
                { id: 'sa', x: 265, y: 45, w: 215, h: 145, tone: 'amber', pulse: true, title: '1단계: PGA Sort (A)', sub: 'SORT JOIN (오름차순)', badge: 'SORT A', badgeTone: 'amber', lines: ['• [10] → [20] → [30]', '• PGA 전용 메모리 (래치 X)', '• 넘치면 Temp 디스크 사용'] },
                { id: 'sb', x: 265, y: 235, w: 215, h: 145, tone: 'amber', pulse: true, title: '1단계: PGA Sort (B)', sub: 'SORT JOIN (오름차순)', badge: 'SORT B', badgeTone: 'amber', lines: ['• [10] → [20] → [30]', '• PGA 전용 메모리 (래치 X)', '• 정렬 완료까지 대기'] },
                { id: 'mg', x: 545, y: 105, w: 245, h: 205, tone: 'green', pulse: true, title: '2단계: MERGE JOIN', sub: '지퍼(Zipper) 순차 병합', badge: '1-PASS MERGE', badgeTone: 'green', lines: ['• A[10] == B[10] → 출력!', '• A[20] == B[20] → 출력!', '• A[30] == B[30] → 출력!', '• 시작 위치 기억해 재탐색 X', '• 결과도 조인 키 순 자동 정렬'] }
              ],
              wires: [
                { id: 'sm1', d: 'M 209 117 L 265 117', style: 'normal' },
                { id: 'sm2', d: 'M 209 307 L 265 307', style: 'normal' },
                { id: 'sm3', d: 'M 480 117 L 545 170', style: 'ok', label: '정렬 A', labelX: 512, labelY: 126 },
                { id: 'sm4', d: 'M 480 307 L 545 245', style: 'ok', label: '정렬 B', labelX: 512, labelY: 295 }
              ],
              packets: [
                { wire: 'sm1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'sm2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'sm3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'sm4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '언제 Sort Merge를 쓰는가?',
            badge: '해시 조인과의 비교',
            badgeTone: 'violet',
            title: '해시 조인이 못 하는 "비등치 조인(BETWEEN, >, <)" 대량 처리의 최강 해결사입니다!',
            body: '<p>대량 등치(`=`) 조인에서는 대부분 Hash Join이 Sort Merge보다 빠릅니다(정렬 비용이 없기 때문). 그렇다면 Sort Merge Join은 언제 살아남아 빛을 발할까요? SQLP 3과목에 반드시 출제되는 <b>3대 활용 조건</b>이 있습니다.</p><p>① <b>비등치 조인(Non-Equi Join)</b>: <code>A.dt BETWEEN B.start_dt AND B.end_dt</code>나 <code>A.sal > B.min_sal</code>처럼 `=`이 없는 조인은 Hash Join이 원천 불가능하므로 Sort Merge가 유일한 대량 대안입니다. ② <b>조인 조건식이 아예 없는 카테시안 조인</b>. ③ <b>First(Outer) 테이블에 조인 컬럼 인덱스가 이미 있어 정렬을 생략(NOSORT)</b>하고 부분범위처리 효과를 일부 얻을 때입니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'SQLP 단골 핵심: Sort Merge의 First 테이블 정렬 생략!',
              text: 'Sort Merge에서 **First(첫 번째) 테이블**을 조인 컬럼 인덱스로 읽으면 이미 정렬되어 있으므로 `SORT JOIN` 오퍼레이션이 **생략**됩니다! 단, **Second(두 번째) 테이블**은 인덱스가 있어도 PGA에 적재해야 하므로 항상 `SORT JOIN`이 수행됩니다.'
            },
            glossary: [
              {
                term: '비등치 조인 (Non-Equi Join)',
                easy: '조인 조건에 등호(`=`) 없이 범위 연산자(`BETWEEN`, `>`, `<`, `>=`, `<=`)만 사용하는 조인입니다.',
                analogy: '학생 점수가 어느 등급 구간(90~100=A, 80~89=B)에 속하는지 범위표와 연결하는 조인입니다.',
                examTip: 'Hash Join은 해시 함수 특성상 `=`(등치) 조건이 최소 1개 이상 필수이므로, 비등치 대량 조인은 Sort Merge(`USE_MERGE`)를 사용합니다.'
              },
              {
                term: 'USE_MERGE 힌트',
                easy: '`/*+ LEADING(a) USE_MERGE(b) */`처럼 옵티마이저에게 두 테이블을 Sort Merge Join으로 결합하도록 지시하는 힌트입니다.',
                analogy: '옵티마이저에게 "해시나 NL 쓰지 말고 양쪽을 정렬해서 지퍼 병합해라"고 명시적으로 지시하는 명령입니다.',
                examTip: '결과를 조인 컬럼 순으로 `ORDER BY`해야 하는 대량 쿼리에서도 Sort Merge는 정렬을 1번으로 재활용할 수 있어 유리할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '활용 1: 대량 비등치 조인(BETWEEN, >, <) — Hash Join 원천 불가 영역' },
              { type: 'add', text: '활용 2: First 테이블이 조인 컬럼 인덱스로 이미 정렬되어 SORT 생략 가능할 때' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 3장 — 소트 머지 조인의 특징과 활용',
            hud: [
              { label: '비등치 대량 조인', value: 'Sort Merge 최강!', level: 'good' },
              { label: 'First 정렬 생략', value: '인덱스 활용 시 가능', level: 'good' },
              { label: '대량 등치(`=`)', value: '보통 Hash Join 우세', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 45, w: 235, h: 190, tone: 'green', pulse: true, title: '1. 비등치 대량 조인', sub: 'BETWEEN · > · < · >=', badge: 'HASH 불가!', badgeTone: 'green', lines: ['• Hash Join 원천 불가능!', '• NL 조인은 대량 랜덤 I/O 폭발', '• Sort Merge가 유일한 대량 해법', '• 예: 선분이력 구간 매칭'] },
                { id: 'c2', x: 292, y: 45, w: 235, h: 190, tone: 'blue', title: '2. First 테이블 정렬 생략', sub: '인덱스 선두 = 조인 컬럼', badge: 'SORT 1회 절감', badgeTone: 'blue', lines: ['• Outer: 인덱스 스캔 → SORT 생략!', '• Inner: PGA SORT JOIN 수행', '• 결과도 조인 키 순 정렬 유지', '• ORDER BY 소트까지 연쇄 절감'] },
                { id: 'c3', x: 560, y: 45, w: 232, h: 190, tone: 'amber', title: '3. 조인 조건 없는 조인', sub: 'CROSS JOIN (카테시안)', badge: 'MERGE JOIN CARTESIAN', badgeTone: 'amber', lines: ['• 조인 조건 누락 시 발생', '• M × N 건 폭발 주의', '• 의도적 복제(Copy_T) 시', '  실기 1유형에서 활용!'] },
                { id: 'sum', x: 24, y: 268, w: 768, h: 120, tone: 'sand', title: '시험장 1초 정리: Sort Merge vs NL vs Hash 비교 포인트', sub: '대량 데이터 등치(`=`)는 Hash, 대량 비등치는 Sort Merge, 소량/부분범위처리는 NL!', badge: 'DECISION RULE', badgeTone: 'violet', lines: ['• NL Join: 소량 OLTP · 부분범위처리 O · Inner 인덱스 필수 · 비등치 가능', '• Sort Merge: 대량 비등치(`BETWEEN`) · 정렬 비용 존재 · SGA 래치 경합 X · Inner 인덱스 불필요', '• Hash Join: 대량 등치(`=`) 최고속 · 정렬 비용 X · Build Input 크기(작은 쪽)가 핵심!'] }
              ],
              wires: [
                { id: 'sc1', d: 'M 259 140 L 292 140', style: 'ok' },
                { id: 'sc2', d: 'M 527 140 L 560 140', style: 'normal' }
              ],
              packets: [
                { wire: 'sc1', kind: 'ok', count: 1, speed: 0.42 },
                { wire: 'sc2', kind: 'data', count: 1, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-4-3-hash-join',
        unit: '4-3',
        title: 'Hash Join: Build Input · Probe Input · 해시 체인',
        subtitle: '대량 배치·DW 등치 조인의 절대 제왕 — 작은 쪽으로 해시맵을 만들고 큰 쪽이 O(1)로 찌르는 원리',
        tags: [
          { text: '3대 조인 3번', tone: 'violet' },
          { text: '대량 조인 1위', tone: 'mint' }
        ],
        goals: [
          'Hash Join의 Build 단계(작은 집합으로 PGA 해시 테이블 생성)와 Probe 단계(큰 집합이 해시 함수로 탐색) 완벽 이해',
          'Build Input 선택의 황금 공식(① 작은 결과 집합 ② 조인 키 중복 적음)과 `SWAP_JOIN_INPUTS` 힌트 활용법 파악',
          '해시 조인의 제약(등치 `=` 조건 필수)과 PGA 초과 시 Temp Spill(Grace Hash Join) 성능 저하 원인 이해'
        ],
        legend: [
          { kind: 'ok', label: 'Build Input (작은 테이블 → PGA)' },
          { kind: 'data', label: 'Probe Input (큰 테이블 → O(1) 탐색)' },
          { kind: 'bad', label: 'Temp 디스크 Spill (성능 급락)' }
        ],
        steps: [
          {
            short: 'Build Input & Probe Input 원리',
            badge: '대량 등치 최강',
            badgeTone: 'green',
            title: '작은 테이블로 PGA에 사물함(해시 테이블)을 짓고, 큰 테이블이 1건씩 즉시 찾아 꺼냅니다!',
            body: '<p><span class="term">Hash Join(해시 조인)</span>은 정렬도, 인덱스도, 랜덤 액세스도 필요 없는 <b>대량 등치(`=`) 조인의 절대 최강자</b>입니다. 실행은 2단계입니다.</p><p>① <b>Build 단계</b>: 두 테이블 중 조건 필터 후 <b>결과 크기가 더 작은 집합(<span class="term">Build Input</span>)</b>을 읽어 조인 컬럼에 해시 함수를 적용해 세션 전용 메모리 <b>PGA Hash Area</b>에 해시 테이블(버킷 + 해시 체인)을 생성합니다. ② <b>Probe 단계</b>: 반대편 큰 집합(<span class="term">Probe Input</span>)을 순차 스캔하며 조인 컬럼에 <b>똑같은 해시 함수</b>를 돌려 해당 버킷을 O(1)로 찔러 매칭 결과를 즉시 반환합니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '핵심: Build Input은 반드시 "작고, 조인 키 중복이 적은 쪽"!',
              text: '1) Build Input이 **작아야** PGA 메모리에 쏙 들어가 디스크(Temp)로 넘치지 않습니다.\n2) Build Input의 조인 키에 **중복(Hash Key 중복)이 적어야** 한 버킷 안의 해시 체인이 짧아져 탐색이 O(1)로 유지됩니다!\n3) 반대로 Probe Input은 아무리 커도(1억 건!) 메모리에 올리지 않고 1건씩 흘려보내므로 메모리 부담이 0입니다.'
            },
            glossary: [
              {
                term: 'Build Input (빌드 인풋)',
                easy: '해시 조인에서 먼저 읽어 PGA 메모리에 해시 테이블을 구축하는 데 쓰이는 "작은 쪽" 테이블(결과 집합)입니다.',
                analogy: '찾아보기 쉬운 우편 사물함(해시 테이블)을 책상 위에 미리 만들어 두기 위해 사용하는 얇은 명단입니다.',
                examTip: '실행계획에서 `HASH JOIN` 바로 아래 **위쪽(첫 번째) 자식이 Build Input**, 아래쪽(두 번째) 자식이 Probe Input입니다!'
              },
              {
                term: 'Probe Input (프로브 인풋)',
                easy: 'Build가 끝난 뒤 순차적으로 읽으면서 해시 테이블의 버킷을 탐색(Probe)해 짝을 맞추는 "큰 쪽" 테이블입니다.',
                analogy: '완성된 사물함 앞에 택배 100만 개를 한 개씩 가져다 대며 맞는 칸을 1초 만에 찾아내는 대량 물량입니다.',
                examTip: 'Probe Input은 메모리에 적재하지 않고 스트리밍 처리하므로, Probe 단계에서는 부분범위처리처럼 첫 결과가 바로 나오기 시작합니다.'
              },
              {
                term: '해시 체인 (Hash Chain)',
                easy: '서로 다른 키가 같은 해시 버킷에 배정(충돌)되거나 조인 키 값이 중복될 때, 버킷 안에 연결리스트로 매달리는 엔트리 목록입니다.',
                analogy: '사물함 10번 칸에 같은 성씨("김") 서류가 500장 몰려 있으면, 칸을 열어도 500장을 일일이 다 뒤져야 느려지는 원리입니다.',
                examTip: 'Build Input에 조인 키 중복이 너무 많으면 해시 체인이 길어져 해시 조인 CPU 시간이 급증합니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'Build 단계: 작은 테이블 → PGA Hash Area에 해시 테이블 구축 (O(N))' },
              { type: 'add', text: 'Probe 단계: 큰 테이블 → 같은 해시 함수로 버킷 O(1) 탐색 후 즉시 매칭' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 4.3 해시 조인 / Oracle Database SQL Tuning Guide',
            hud: [
              { label: 'Build Input', value: '작은 집합 · 중복 적음', level: 'good' },
              { label: 'Probe Input', value: '큰 집합 (메모리 부담 0)', level: 'good' },
              { label: '탐색 복잡도', value: 'O(1) 해시 버킷 직행', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bi', x: 24, y: 45, w: 205, h: 145, tone: 'green', pulse: true, title: '1. Build Input (작은 쪽)', sub: '부서 (1,000건 · 2MB)', badge: 'BUILD', badgeTone: 'green', lines: ['• 먼저 전체 스캔', '• Hash(dept_id) 계산', '• PGA 메모리에 통째 적재'] },
                { id: 'ht', x: 286, y: 45, w: 235, h: 215, tone: 'violet', pulse: true, title: 'PGA Hash Area (해시 테이블)', sub: '사물함(Bucket) + 해시 체인', badge: 'IN-MEMORY O(1)', badgeTone: 'violet', lines: ['• Bucket #01 → [dept=10: 영업]', '• Bucket #02 → [dept=20: 개발]', '• Bucket #03 → [dept=30: 기획]', '• SGA 래치 경합 전혀 없음!', '• 키 중복 적을수록 체인 짧음'] },
                { id: 'pi', x: 24, y: 235, w: 205, h: 145, tone: 'blue', title: '2. Probe Input (큰 쪽)', sub: '주문 (500만 건 · 4GB)', badge: 'PROBE', badgeTone: 'blue', lines: ['• Multiblock Full Scan', '• 1건씩 Hash(dept_id) 계산', '• 메모리에 저장 안 함!'] },
                { id: 'out', x: 575, y: 80, w: 215, h: 225, tone: 'green', title: '3. 초고속 매칭 출력', sub: '정렬 X · 랜덤 I/O X', badge: 'FAST JOIN', badgeTone: 'green', lines: ['• Probe 1건 → Bucket #02 직행', '• 일치 확인 → 즉시 결과 방출', '• 인덱스 전혀 없어도 초고속', '• 대량 배치/집계 1순위 선택!'] }
              ],
              wires: [
                { id: 'hj1', d: 'M 229 117 L 286 117', style: 'ok', label: 'Build', labelX: 257, labelY: 103 },
                { id: 'hj2', d: 'M 229 307 L 286 215', style: 'normal', label: 'Probe', labelX: 252, labelY: 282 },
                { id: 'hj3', d: 'M 521 170 L 575 170', style: 'ok', label: '매칭!', labelX: 548, labelY: 156 }
              ],
              packets: [
                { wire: 'hj1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'hj2', kind: 'data', count: 3, speed: 0.5 },
                { wire: 'hj3', kind: 'ok', count: 3, speed: 0.52 }
              ]
            }
          },
          {
            short: '해시 조인 제약 & Temp Spill & 힌트',
            badge: '실무 튜닝 킬러',
            badgeTone: 'amber',
            title: 'Build Input이 PGA를 넘치면 디스크(Temp)로 쏟아집니다 — SWAP_JOIN_INPUTS로 방향을 뒤집으세요!',
            body: '<p>해시 조인의 치명적 장애 2가지를 반드시 알아야 합니다. 첫째, <b>등치(`=`) 조인 조건이 하나도 없으면 해시 조인을 절대 못 씁니다</b>(해시 함수는 값이 정확히 같을 때만 같은 버킷을 찾기 때문). 둘째, 옵티마이저가 통계 오류로 <b>큰 테이블을 Build Input으로 잘못 선택</b>해 PGA Hash Area를 초과하면, 데이터를 임시 디스크(Temp Tablespace)에 파티션별로 썼다가 다시 읽는 <b>Temp Spill(Onepass/Multipass Hash Join)</b>이 발생해 속도가 수십 배 추락합니다!</p><p>3개 이상 테이블을 해시 조인할 때 Build Input을 명시적으로 바꾸려면 <code>/*+ LEADING(a b c) USE_HASH(b) USE_HASH(c) SWAP_JOIN_INPUTS(c) */</code> 힌트를 씁니다. 또한 <b>수행 빈도가 매우 높은 초소량 OLTP 쿼리</b>에 해시 조인을 남발하면 CPU와 PGA 메모리가 폭주하므로 반드시 NL 조인을 써야 합니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SQLP 3과목 단골 힌트: SWAP_JOIN_INPUTS vs NO_SWAP_JOIN_INPUTS',
              text: '`/*+ LEADING(a b c) USE_HASH(b) USE_HASH(c) */`에서 `(a+b)` 조인 결과(대량)와 작은 코드 테이블 `c`를 해시 조인할 때, 기본값은 `(a+b)`가 Build가 되어 메모리가 터집니다! 이때 `SWAP_JOIN_INPUTS(c)`를 추가하면 작은 `c`가 **Build Input**으로 올라가(Right-Deep Tree) 메모리를 극적으로 아낍니다.'
            },
            glossary: [
              {
                term: 'Temp Spill (Grace Hash Join · 디스크 해시)',
                easy: 'Build Input이 PGA Hash Area에 다 안 들어가서, 양쪽 테이블을 해시 파티션으로 쪼개 Temp 디스크에 기록했다가 한 조각씩 다시 메모리로 올려 조인하는 현상입니다.',
                analogy: '책상(PGA)이 좁아서 서류를 바닥(Temp 디스크)에 분류해 쌓아뒀다가 한 묶음씩 다시 책상에 올려 작업하는 느린 상황입니다.',
                examTip: 'Build Input을 작은 쪽으로 바꾸고, SELECT 절에 불필요한 대용량 컬럼(예: `SELECT *`)을 빼서 Build 메모리 크기를 줄여야 합니다.'
              },
              {
                term: 'SWAP_JOIN_INPUTS(t)',
                easy: '해시 조인 시 지정한 테이블 `t`를 Probe가 아니라 **Build Input(위쪽 자식)**으로 강제 전환하는 Oracle 핵심 힌트입니다.',
                analogy: '3개 이상 조인에서 "거대한 중간 결과 말고 새로 들어온 작은 테이블 `c`로 사물함(Build)을 만들어라!"고 방향을 바꾸는 스위치입니다.',
                examTip: '반대로 `NO_SWAP_JOIN_INPUTS(t)`는 `t`를 반드시 Probe Input(아래쪽 자식)으로 두도록 강제합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '큰 테이블이 Build로 선택 → PGA 초과 → Temp Spill(디스크 I/O 폭발)' },
              { type: 'add', text: 'SWAP_JOIN_INPUTS(작은테이블)로 Build 전환 + OLTP 고빈도 소량 쿼리는 NL 유지' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 4.3.2~4.3.4 대용량 해시 조인과 조인 순서 제어',
            hud: [
              { label: '필수 조건', value: '등치(`=`) 조건 1개 이상', level: 'warn' },
              { label: 'Build 전환 힌트', value: 'SWAP_JOIN_INPUTS(t)', level: 'good' },
              { label: 'OLTP 고빈도', value: '해시 남발 금지 (CPU/PGA↑)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 360, h: 190, tone: 'red', pulse: 'bad', title: 'X 잘못된 Build (Left-Deep 폭발)', sub: '(A+B) 결과 500만 건이 Build Input!', badge: 'TEMP SPILL', badgeTone: 'red', lines: ['• 0 HASH JOIN', '• 1   HASH JOIN (A+B: 500만 건 → Build!)', '• 2     TABLE A / TABLE B', '• 3   TABLE C (코드 500건 → Probe)', '• PGA 폭발 → Temp 디스크 쓰기/읽기!'] },
                { id: 'ok', x: 430, y: 45, w: 360, h: 190, tone: 'green', pulse: true, title: 'O SWAP_JOIN_INPUTS(C) (Right-Deep)', sub: '작은 C(500건)를 Build Input으로 역전!', badge: 'IN-MEMORY', badgeTone: 'green', lines: ['• 0 HASH JOIN', '• 1   TABLE C (500건 → Build! PGA 100KB)', '• 2   HASH JOIN (A+B: 500만 건 → Probe)', '• 3     TABLE A / TABLE B', '• Temp 사용 0! 메모리 내에서 초고속 완결'] },
                { id: 'rule', x: 24, y: 268, w: 766, h: 120, tone: 'amber', title: '해시 조인 사용 금지(주의) 체크리스트 (SQLP 3과목 단골)', sub: '무조건 해시 조인이 만능은 아닙니다!', badge: 'CAUTION', badgeTone: 'amber', lines: ['• 1) 수행 빈도가 초당 수백~수천 회인 소량 OLTP 쿼리 → 해시 테이블 생성·해제 반복으로 CPU/PGA 경합 발생 (NL 조인 필수!)', '• 2) 비등치(`BETWEEN`, `>`, `<`)만 있는 조인 → 해시 조인 원천 불가 (Sort Merge 또는 NL 조인 사용)'] }
              ],
              wires: [
                { id: 'sw1', d: 'M 384 140 L 430 140', style: 'ok', label: 'SWAP', labelX: 407, labelY: 126 }
              ],
              packets: [
                { wire: 'sw1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-4-4-scalar-unnesting',
        unit: '4-4',
        title: '스칼라 서브쿼리 캐싱 & 서브쿼리 언네스팅(Unnesting)/푸싱(Pushing)',
        subtitle: '옵티마이저의 고급 쿼리 변환(Query Transformation) — 스칼라 캐싱의 빛과 그림자, UNNEST·PUSH_PRED 완벽 해부',
        tags: [
          { text: '쿼리 변환', tone: 'violet' },
          { text: '3과목 킬러', tone: 'blue' }
        ],
        goals: [
          '스칼라 서브쿼리가 내부 PGA 해시 캐시로 입력값→출력값을 캐싱해 성능을 극대화하는 원리와 캐시 충돌 함정 이해',
          '중첩 서브쿼리를 일반 조인으로 풀어내는 서브쿼리 언네스팅(UNNEST vs NO_UNNEST)의 동작 원리 파악',
          '인라인 뷰 안으로 조인 조건을 밀어 넣어 부분범위처리를 살리는 조인 조건 푸싱(PUSH_PRED) 마스터'
        ],
        legend: [
          { kind: 'ok', label: '캐시 히트 / 쿼리 변환 최적화' },
          { kind: 'warn', label: '캐시 충돌 / 반복 필터 실행' },
          { kind: 'meta', label: '옵티마이저 쿼리 변환' }
        ],
        steps: [
          {
            short: '스칼라 서브쿼리 캐싱 원리',
            badge: '캐시 히트 vs 미스',
            badgeTone: 'blue',
            title: '스칼라 서브쿼리는 입력값 종류가 적을 때(코드성) 캐시로 날아다니지만, 종류가 많으면 독이 됩니다!',
            body: '<p><code>SELECT e.emp_id, (SELECT d.dname FROM dept d WHERE d.dept_id = e.dept_id) FROM emp e</code>처럼 SELECT 절에 쓴 <span class="term">스칼라 서브쿼리</span>는 메인 행마다 1번씩 실행되므로 얼핏 느려 보입니다. 하지만 Oracle은 실행 시 PGA에 작은 <b>입출력 캐시(Query Execution Cache)</b>를 만들어 <code>(입력 dept_id=10 → 출력 \'영업부\')</code>를 기억합니다!</p><p>사원이 100만 명이어도 부서가 10개뿐이면 <b>실제 부서 테이블 조회는 단 10번만 수행</b>하고 나머지 999,990번은 메모리 캐시에서 꺼내므로 일반 조인보다 빠를 수도 있습니다! 반대로 입력값 종류가 수만 개(예: 고객ID)로 캐시 크기를 넘으면 <b>매번 캐시 미스 + 해시 충돌 + NL 조인 반복</b>으로 최악의 성능 저하가 터지므로 일반 <code>LEFT OUTER JOIN</code>(Hash)으로 풀어야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '스칼라 서브쿼리 2대 실무 제약 (SQLP 실기 2유형 단골)',
              text: '1) 스칼라 서브쿼리는 한 번에 **1개 컬럼**만 반환하므로, 부서명·위치·부서장 3개를 뽑으려 스칼라 서브쿼리를 3개 쓰면 같은 테이블을 3번 반복 액세스하는 최악의 쿼리가 됩니다! → `LEFT OUTER JOIN`으로 통합!\n2) 입력값(NDV)이 많은 대용량 조인에서는 스칼라 서브쿼리를 제거하고 Hash Outer Join으로 변환해야 합니다.'
            },
            glossary: [
              {
                term: '스칼라 서브쿼리 캐싱 (Scalar Subquery Caching)',
                easy: '스칼라 서브쿼리의 입력값과 반환값을 세션 메모리(PGA)에 캐싱해 두고, 같은 입력값이 들어오면 쿼리를 다시 실행하지 않고 바로 돌려주는 기능입니다.',
                analogy: '국가코드(KR→한국, US→미국)를 매번 사전에 찾지 않고, 한 번 찾은 10개 국가는 포스트잇에 적어두고 100만 번 재활용하는 것입니다.',
                examTip: '입력값의 고유 개수(NDV)가 적고(코드 테이블 등) 메인 건수가 많을 때 효과적이며, 입력값 NDV가 크면 캐시 충돌로 오히려 느려집니다.'
              },
              {
                term: '스칼라 서브쿼리 언네스팅 (Oracle 12c+)',
                easy: '최신 옵티마이저가 캐시 효율이 낮은 스칼라 서브쿼리를 자동으로 `LEFT OUTER JOIN`으로 변환(Unnesting)하여 Hash Join 등을 태우는 기능입니다.',
                analogy: '포스트잇에 다 못 적을 만큼 종류가 많으면 아예 정식 조인(Hash Join)으로 방식을 바꿔주는 자동 최적화입니다.',
                examTip: '스칼라 서브쿼리에서 2개 이상 컬럼을 가져와야 할 때 억지로 문자열 연결(`a||\'|\'||b`)을 쓰기도 하지만, 정석은 조인 변환입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '입력값 NDV 소수(예: 공통코드 20종) → 스칼라 캐싱 극대화 (조인보다 빠를 수 있음)' },
              { type: 'del', text: '입력값 NDV 다수(예: 주문/고객ID 50만 종) → 캐시 미스 폭주 → LEFT OUTER JOIN 변환' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 4.4.1 스칼라 서브쿼리 캐싱 효과',
            hud: [
              { label: '코드성(소수 NDV)', value: '캐싱 효과 극대화!', level: 'good' },
              { label: '고유값 다수 NDV', value: '캐시 충돌 → JOIN 전환', level: 'bad' },
              { label: '다중 컬럼 필요 시', value: '스칼라 반복 금지!', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ok', x: 24, y: 45, w: 360, h: 195, tone: 'green', pulse: true, title: 'O 캐싱 대성공 (코드성 · NDV=10)', sub: '사원 10만 건 → 부서코드 10종', badge: '10회만 조회!', badgeTone: 'green', lines: ['• 입력 [10] → DB 조회 → 캐시 저장(영업)', '• 입력 [10] → 캐시 HIT! (DB 조회 0회)', '• 총 10만 행 중 99,990회 캐시 HIT', '• 버퍼 I/O 극소화 · 초고속 완료'] },
                { id: 'bad', x: 430, y: 45, w: 360, h: 195, tone: 'red', pulse: 'bad', title: 'X 캐싱 대실패 (고객ID · NDV=10만)', sub: '주문 10만 건 → 고객ID 거의 다 다름', badge: '10만회 조회!', badgeTone: 'red', lines: ['• PGA 캐시(수백~수천 엔트리) 즉시 포화', '• 매 행마다 해시 충돌 + 캐시 미스', '• 매번 고객 테이블 랜덤 액세스 반복', '• 해법: LEFT OUTER JOIN + USE_HASH!'] },
                { id: 'multi', x: 24, y: 272, w: 766, h: 118, tone: 'amber', title: '실기 2유형 단골 비효율: 동일 테이블 스칼라 서브쿼리 3회 중복 호출', sub: 'SELECT (SELECT dname ...), (SELECT loc ...), (SELECT mgr ...) FROM emp', badge: 'ANTI-PATTERN', badgeTone: 'red', lines: ['• 같은 `dept` 테이블을 3개의 스칼라 서브쿼리로 3번 중복 조회 → I/O 3배 낭비!', '• 튜닝 정답: `FROM emp e LEFT OUTER JOIN dept d ON e.dept_id = d.dept_id`로 1회 조인 통합!'] }
              ],
              wires: [
                { id: 'sc1', d: 'M 384 142 L 430 142', style: 'warn', label: '대조', labelX: 407, labelY: 128 }
              ],
              packets: [
                { wire: 'sc1', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '언네스팅(UNNEST) & 푸싱(PUSH_PRED)',
            badge: '3과목 고급 힌트',
            badgeTone: 'violet',
            title: '서브쿼리를 조인으로 풀어주는 UNNEST와, 조인 조건을 뷰 안으로 밀어 넣는 PUSH_PRED!',
            body: '<p>옵티마이저의 <span class="term">쿼리 변환(Query Transformation)</span> 중 시험에 가장 자주 나오는 두 가지가 <b>언네스팅</b>과 <b>조인 조건 푸싱</b>입니다.</p><p>① <span class="term">서브쿼리 언네스팅(UNNEST)</span>: <code>WHERE EXISTS (...)</code> 같은 중첩 서브쿼리를 메인 쿼리와 동등한 레벨의 <b>일반 조인(Semi/Anti Join)</b>으로 풀어주어, 옵티마이저가 <b>Hash Join이나 드라이빙 순서 변경</b>까지 자유롭게 선택하게 합니다(반대: <code>NO_UNNEST</code>는 메인 1건마다 필터 방식으로 실행). ② <span class="term">조인 조건 푸싱(PUSH_PRED)</span>: <code>GROUP BY</code> 등이 있어 뷰 머징이 안 되는 인라인 뷰(<code>NO_MERGE</code>) 안쪽으로 바깥 테이블의 조인 키를 밀어 넣어, 뷰 전체를 다 집계하지 않고 <b>필요한 소량 건만 인덱스 NL 조인</b>하게 만드는 마법 같은 기법입니다!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실행계획 판독 키워드 2종 (SQLP 3과목 단골)',
              text: '• `NO_UNNEST` → 실행계획에 **`FILTER`** 오퍼레이션 등장 (메인 1건마다 서브쿼리 반복 필터)\n• `UNNEST` → 실행계획에 **`HASH JOIN SEMI` / `NESTED LOOPS SEMI`** 등장\n• `PUSH_PRED` → 실행계획에 **`VIEW PUSHED PREDICATE`** 등장 (뷰 안쪽에서 인덱스 Range Scan 성공!)'
            },
            glossary: [
              {
                term: '서브쿼리 언네스팅 (Subquery Unnesting · UNNEST)',
                easy: 'WHERE 절의 중첩 서브쿼리를 풀어서 메인 테이블과 평등한 조인(Semi Join / Anti Join) 형태로 재작성하는 옵티마이저 쿼리 변환입니다.',
                analogy: '하청업체(서브쿼리)에 매 건마다 따로 전화 확인(FILTER)하는 대신, 명단을 한 테이블에 펼쳐 놓고 Hash/Merge/NL 중 최적 조인을 고르는 것입니다.',
                examTip: '힌트 조합: `/*+ UNNEST HASH_SJ */` (해시 세미조인), `/*+ UNNEST NL_SJ */`, 또는 메인 결과가 극소량일 때 `/*+ NO_UNNEST */`로 필터 유지.'
              },
              {
                term: '조인 조건 푸싱 (Join Predicate Pushdown · PUSH_PRED)',
                easy: '머징되지 않은 인라인 뷰(`NO_MERGE`, GROUP BY/UNION 뷰 등) 내부로 바깥 테이블의 조인 조건을 밀어 넣어, 뷰 안에서 인덱스를 타게 만드는 기법입니다.',
                analogy: '전국 고객의 주문 합계를 다 계산한 뒤 VIP 10명만 고르는 대신, VIP 10명의 ID를 주문 집계 창구 안으로 밀어 넣어 10명 치만 집계하는 것입니다.',
                examTip: '실행계획에 `VIEW PUSHED PREDICATE`가 뜨면 성공! 반드시 `NO_MERGE` + NL 조인 환경에서 작동합니다(Hash 조인에서는 불가!).'
              }
            ],
            changes: [
              { type: 'add', text: 'UNNEST: 중첩 서브쿼리 → Semi/Anti Join 변환 (Hash/Merge/NL 자유 선택)' },
              { type: 'add', text: 'PUSH_PRED: NO_MERGE 인라인 뷰 내부로 조인 조건 밀어넣기 → 뷰 전체 스캔 제거' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 4.4 서브쿼리 조인 & 뷰 머징/푸싱',
            hud: [
              { label: 'UNNEST 결과', value: 'SEMI / ANTI JOIN 변환', level: 'good' },
              { label: 'NO_UNNEST 결과', value: 'FILTER 오퍼레이션', level: 'neutral' },
              { label: 'PUSH_PRED 결과', value: 'VIEW PUSHED PREDICATE', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'u1', x: 24, y: 45, w: 362, h: 155, tone: 'violet', pulse: true, title: '1. 서브쿼리 언네스팅 (UNNEST)', sub: 'WHERE EXISTS (SELECT 1 FROM B WHERE B.id=A.id)', badge: 'SEMI JOIN', badgeTone: 'violet', lines: ['• NO_UNNEST: FILTER (항상 A → B 순서 고정)', '• UNNEST   : HASH JOIN SEMI / NL SEMI 전환', '• 장점: B를 먼저 드라이빙하거나 Hash 조인 가능!'] },
                { id: 'p0', x: 24, y: 235, w: 362, h: 155, tone: 'red', title: 'X 푸싱 실패 (뷰 전체 먼저 집계)', sub: 'VIP 고객(10명) ⋈ [전체 1억건 주문 GROUP BY]', badge: '1억건 스캔!', badgeTone: 'red', lines: ['• GROUP BY 때문에 뷰 머징 불가', '• 전체 고객 1억 건을 다 GROUP BY 한 뒤', '• 겨우 VIP 10명과 조인 → 수십 초 소요!'] },
                { id: 'p1', x: 430, y: 45, w: 362, h: 345, tone: 'green', pulse: true, title: '2. 조인 조건 푸싱 (/*+ NO_MERGE PUSH_PRED */)', sub: '실행계획: VIEW PUSHED PREDICATE', badge: '10명만 집계!', badgeTone: 'green', lines: ['• 바깥 VIP 고객(10명)을 NL 드라이빙!', '• 고객 ID 1건씩 인라인 뷰 내부로 푸싱(Push):', '  `WHERE 주문.cust_id = 고객.cust_id`', '──────────────────────────────', '• 뷰 내부 실행:', '  - 전체 1억 건 스캔 X', '  - 인덱스(cust_id)로 VIP 10명 주문만 Range Scan!', '  - 10명 치만 초고속 GROUP BY 완료', '──────────────────────────────', '• 필수 전제: NO_MERGE + NL Join (Hash 불가)'] }
              ],
              wires: [
                { id: 'pp1', d: 'M 386 312 L 430 312', style: 'ok', label: 'PUSH_PRED', labelX: 408, labelY: 296 }
              ],
              packets: [
                { wire: 'pp1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'sqlp-m5',
    code: 'Stage 5',
    title: '[3과목 핵심] 옵티마이저 · 실행계획 · 통계정보 · 힌트',
    color: '#9333ea',
    lessons: [
      {
        id: 'sqlp-5-1-cbo-cost',
        unit: '5-1',
        title: 'CBO(비용 기반 옵티마이저) 비용 계산식: 선택도와 카디널리티',
        subtitle: '옵티마이저가 인덱스를 쓸지 Table Full Scan을 쓸지 결정하는 수학 공식과 손익분기점(5~15%)',
        tags: [
          { text: 'CBO 핵심', tone: 'violet' },
          { text: '비용 계산', tone: 'blue' }
        ],
        goals: [
          '규칙 기반(RBO)과 비용 기반(CBO)의 차이 및 CBO의 3요소(질의변환기 · 비용예측기 · 계획생성기) 이해',
          '선택도(Selectivity = 1 / NDV)와 카디널리티(Cardinality = 총 행 수 × 선택도) 계산 공식 마스터',
          'Table Full Scan(Multiblock) vs Index Range Scan(Single Block)의 비용 손익분기점(보통 5~15%) 원리 파악'
        ],
        legend: [
          { kind: 'data', label: '통계정보 입력' },
          { kind: 'ok', label: '낮은 비용 (채택)' },
          { kind: 'bad', label: '높은 비용 (기각)' }
        ],
        steps: [
          {
            short: '선택도 & 카디널리티 공식',
            badge: '3과목 계산 단골',
            badgeTone: 'blue',
            title: '카디널리티(예상 건수) 예측이 틀리면, 옵티마이저의 조인 방식과 인덱스 선택이 도미노처럼 무너집니다!',
            body: '<p>현대 DBMS의 <span class="term">CBO(Cost-Based Optimizer)</span>는 테이블·인덱스 통계정보를 읽어 <b>"이 조건을 통과할 행이 몇 건인가?"</b>를 먼저 예측합니다. 전체 행 중 조건을 만족할 비율을 <span class="term">선택도(Selectivity)</span>, 실제 예상 결과 건수를 <span class="term">카디널리티(Cardinality)</span>라고 합니다.</p><p>히스토그램이 없는 균등 분포 등치(`=`) 조건에서 기본 공식은 매우 단순합니다: <b>선택도 = <code>1 / NDV</code></b>(고유값 수의 역수), <b>카디널리티 = <code>총 행 수(Num_Rows) × 선택도</code></b>! 복합 조건 <code>A = 1 AND B = 2</code>는 독립 가정 하에 <code>선택도(A) × 선택도(B)</code>로 곱합니다(만약 A와 B가 상관관계가 강하면 카디널리티를 너무 작게 추정하는 함정이 생깁니다).</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '시험장 필수 계산 공식 3줄 (NULL 포함 주의!)',
              text: '• **등치(`=`) 선택도** = `1 / NDV` (NULL이 있을 경우 정확히는 `(1 - Num_Nulls / Num_Rows) / NDV`)\n• **카디널리티** = `Num_Rows × 선택도`\n• **범위(`>`, `BETWEEN`) 선택도** = `(조건 구간 폭) / (Max - Min)`\n• 예: 100만 행, 부서 NDV=20 → 선택도 = 1/20 = 0.05(5%), 카디널리티 = 50,000건!'
            },
            glossary: [
              {
                term: '선택도 (Selectivity)',
                easy: '전체 레코드 중에서 특정 조건절을 만족해 살아남을 것으로 예상되는 행의 비율(0 ~ 1 사이 값)입니다.',
                analogy: '전교생 1,000명 중 "1학년"의 비율이 33%(0.33), "김철수"의 비율이 0.1%(0.001)인 것과 같습니다. 낮을수록 인덱스에 유리합니다!',
                examTip: '선택도가 낮다(= 0.001, 0.1%) = 변별력이 좋다 = 인덱스 효율이 높다! "선택도가 좋다"는 말이 숫자가 작다는 뜻임에 주의하세요.'
              },
              {
                term: '카디널리티 (Cardinality)',
                easy: '특정 실행 단계(스캔·조인)를 거친 뒤 출력될 것으로 예상되는 결과 행의 개수(`총 행 수 × 선택도`)입니다.',
                analogy: '비율(선택도 5%)에 전체 인원(100만 명)을 곱해 "예상 참석자 5만 명"이라는 실제 인원수를 뽑아낸 것입니다.',
                examTip: 'CBO가 NL 조인을 쓸지 Hash 조인을 쓸지 결정하는 1순위 근거가 바로 예상 카디널리티(E-Rows)입니다.'
              },
              {
                term: 'NDV (Number of Distinct Values)',
                easy: '특정 컬럼에 존재하는 서로 다른 고유값의 개수입니다(예: 성별 NDV=2, 시도 NDV=17, 주민번호 NDV=총행수).',
                analogy: '카드 덱에서 무늬(하트·스페이드·다이아·클로버)의 NDV는 4이고, 전체 카드 번호의 NDV는 52입니다.',
                examTip: 'NDV가 클수록 선택도(1/NDV)가 작아져 인덱스 효율이 좋아집니다.'
              }
            ],
            changes: [
              { type: 'add', text: '선택도(Selectivity) = 1 / NDV  |  카디널리티(Cardinality) = Num_Rows × Selectivity' },
              { type: 'add', text: 'CBO 3대 모듈: 질의변환기(Transformer) → 비용예측기(Estimator) → 계획생성기(Plan Generator)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 5.1 통계정보와 비용 계산 원리',
            hud: [
              { label: '선택도(=)', value: '1 / NDV (낮을수록 유리)', level: 'good' },
              { label: '카디널리티', value: '총 행 수 × 선택도', level: 'good' },
              { label: '상관 컬럼 함정', value: '선택도 과소추정 → 확장통계', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'st', x: 24, y: 45, w: 225, h: 175, tone: 'sand', title: '테이블 통계정보', sub: 'DBMS_STATS 수집값', badge: 'STATS', badgeTone: 'amber', lines: ['• Num_Rows = 1,000,000행', '• Blocks = 10,000블록', '• dept_id NDV = 20개', '• status NDV = 5개'] },
                { id: 'est', x: 295, y: 45, w: 235, h: 175, tone: 'violet', pulse: true, title: 'CBO 비용예측기 (Estimator)', sub: 'WHERE dept=10 AND status=A', badge: 'CALCULATE', badgeTone: 'violet', lines: ['• 선택도(dept) = 1/20 = 0.05', '• 선택도(status) = 1/5 = 0.20', '• 결합 선택도 = 0.05 × 0.2 = 0.01', '• 카디널리티 = 100만×0.01 = 1만건'] },
                { id: 'gen', x: 575, y: 45, w: 215, h: 175, tone: 'green', title: '계획생성기 (Plan Gen)', sub: '최소 비용(Cost) Plan 선택', badge: 'MIN COST', badgeTone: 'green', lines: ['• Plan 1 (Index): Cost 920', '• Plan 2 (Full) : Cost 2,710', '• → Plan 1 (Index) 채택!', '• 단, E-Rows 틀리면 오판!'] },
                { id: 'warn', x: 24, y: 255, w: 766, h: 132, tone: 'blue', title: '실무 핵심 함정: 컬럼 간 강한 상관관계 (예: 시=서울 AND 구=강남구)', sub: '독립 곱셈 공식의 과소추정 오류와 해결책(확장 통계)', badge: 'CORRELATION', badgeTone: 'blue', lines: ['• 서울(1/17) × 강남구(1/250) = 1/4,250로 계산하지만, 실제로는 강남구면 100% 서울이므로 실제 비율은 1/250!', '• 카디널리티를 17배나 작게 착각 → 옵티마이저가 대량인데도 NL 조인 선택 → 성능 장애!', '• 해결책: **결합 컬럼 확장 통계(Extended Statistics · Column Group)** 또는 **다이나믹 샘플링** 활용!'] }
              ],
              wires: [
                { id: 'cb1', d: 'M 249 132 L 295 132', style: 'normal' },
                { id: 'cb2', d: 'M 530 132 L 575 132', style: 'ok', label: '1만건', labelX: 552, labelY: 118 }
              ],
              packets: [
                { wire: 'cb1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'cb2', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'Index vs Table Full Scan 손익분기점',
            badge: '5~15% 법칙',
            badgeTone: 'amber',
            title: '인덱스가 무조건 빠르지 않습니다! 보통 전체의 5~15%를 넘으면 Table Full Scan이 역전합니다',
            body: '<p>CBO가 인덱스 스캔 비용을 계산하는 기본 공식은 <b><code>Cost = BLevel + (Leaf_Blocks × 인덱스선택도) + (Clustering_Factor × 테이블선택도)</code></b>입니다. 반면 Table Full Scan 비용은 전체 블록을 Multiblock I/O로 묶어 읽으므로 <b><code>Cost ≈ Table_Blocks / mread_factor</code></b> 수준으로 매우 낮게 책정됩니다.</p><p>따라서 추출 비율(선택도)이 커질수록 인덱스는 <b>Single Block 랜덤 I/O</b>가 가파르게 치솟아, 보통 <b>전체 데이터의 5~15%</b>(CF가 나쁘면 1~3%만 넘어도!) 구간에서 <b>Table Full Scan(Multiblock 순차 I/O)</b>에게 완패하게 됩니다. 직접 우측 상단 <b>SQLP 실험실(Lab 3)</b>에서 손익분기점을 체험해 볼 수 있습니다!</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '인덱스 손익분기점이 높아지는(인덱스가 더 유리해지는) 조건',
              text: '1) **클러스터링 팩터(CF)**가 매우 좋을 때 (테이블 블록 수에 근접)\n2) 테이블에 컬럼이 매우 많아(행 폭이 넓어) Full Scan 블록 수가 거대할 때\n3) **커버링 인덱스**로 테이블 액세스가 아예 없을 때 (이 경우 50% 이상도 Index FFS가 빠름!)'
            },
            glossary: [
              {
                term: '인덱스 손익분기점 (Break-even Point)',
                easy: '인덱스 + 테이블 랜덤 액세스 비용과 Table Full Scan 비용이 교차하는 추출 비율(보통 전체의 5~15%, CF가 나쁘면 1~3%)입니다.',
                analogy: '편의점에서 1~5개 살 때는 가까워서 빠르지만, 20개 이상 장 볼 때는 대형마트(Full Scan)에 한 번 가는 게 훨씬 빠른 기준점입니다.',
                examTip: '손익분기점을 넘는 대량 조회에 억지로 `/*+ INDEX */` 힌트를 주면 오히려 성능이 수십 배 느려집니다.'
              },
              {
                term: 'I/O 비용 모델 vs CPU 비용 모델',
                easy: '초기 CBO는 예상 디스크 I/O 호출 횟수만으로 비용을 계산했으나, 현대 시스템 통계(System Statistics) 기반 CBO는 I/O 시간 + CPU 연산 시간까지 통합 계산합니다.',
                analogy: '이동 거리(I/O)만 따지다가, 실제 고속도로 속도(Multiblock)·국도 속도(Single)·신호 대기(CPU)까지 합산해 총 소요시간으로 계산하는 진화입니다.',
                examTip: '실행계획의 `Cost` 값은 Single Block I/O 1회를 1로 환산한 상대적 예상 시간 단위입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '소량 추출(< 5~15%): Index Range Scan (Single Block) 압승' },
              { type: 'add', text: '대량 추출(> 5~15%): Table Full Scan (Multiblock I/O) 역전 압승' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 3.1.3 인덱스 손익분기점',
            hud: [
              { label: '일반 손익분기점', value: '전체의 5 ~ 15%', level: 'warn' },
              { label: 'CF 악화 시', value: '1 ~ 3%에서도 Full 역전', level: 'bad' },
              { label: 'Full Scan 무기', value: 'Multiblock 순차 I/O', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ch', x: 24, y: 40, w: 485, h: 350, tone: 'neutral', title: '추출 비율(0%~30%)에 따른 예상 비용 교차 곡선', sub: '빨강: Index + 랜덤 I/O (가파른 상승)  vs  파랑: Table Full Scan (일정)', chart: { type: 'equity', series: [{ label: 'Index Range + 랜덤 I/O', color: '#ef4444', points: [20, 180, 420, 780, 1250, 1850, 2600] }, { label: 'Table Full Scan (Multiblock)', color: '#2563eb', dashed: true, points: [850, 850, 850, 850, 850, 850, 850] }] } },
                { id: 'z1', x: 538, y: 40, w: 254, h: 162, tone: 'green', pulse: true, title: '교차점 왼쪽 (< 10%)', sub: 'Index Range Scan 구간', badge: 'INDEX WIN', badgeTone: 'green', lines: ['• 소량 OLTP 조회', '• 필요한 블록만 핀포인트', '• CF 좋을수록 구간 확대', '• 커버링 시 압도적 우위'] },
                { id: 'z2', x: 538, y: 228, w: 254, h: 162, tone: 'blue', title: '교차점 오른쪽 (> 10%)', sub: 'Table Full Scan 구간', badge: 'FULL WIN', badgeTone: 'blue', lines: ['• 대량 배치 · 집계 · DW', '• Multiblock 1MB씩 적재', '• 추출률 늘어도 비용 고정', '• 억지 INDEX 힌트 금지!'] }
              ],
              wires: [
                { id: 'bp1', d: 'M 509 121 L 538 121', style: 'ok' },
                { id: 'bp2', d: 'M 509 309 L 538 309', style: 'normal' }
              ],
              packets: [
                { wire: 'bp1', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'bp2', kind: 'data', count: 1, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-5-2-execution-plan',
        unit: '5-2',
        title: '실행계획(EXPLAIN PLAN / DBMS_XPLAN) 읽는 법 완벽 마스터',
        subtitle: 'SQLP 3과목 객관식과 실기 2유형의 기본기 — 실행 순서 판독 공식과 E-Rows vs A-Rows · Buffers 분석',
        tags: [
          { text: '실기 필수', tone: 'violet' },
          { text: '실행계획 판독', tone: 'mint' }
        ],
        goals: [
          '트리 형태 실행계획의 실행 순서 공식("가장 안쪽(깊이) 먼저 · 같은 깊이는 위에서 아래로") 100% 숙달',
          'Predicate Information의 `access(...)`와 `filter(...)`를 보고 인덱스 효율을 3초 만에 진단하는 기술 습득',
          '예상 계획(EXPLAIN PLAN: E-Rows)과 실제 실행 통계(GATHER_PLAN_STATISTICS: A-Rows · Buffers · Starts) 차이 완벽 이해'
        ],
        legend: [
          { kind: 'meta', label: '트리 실행 순서 (안→밖, 위→아래)' },
          { kind: 'ok', label: 'access 조건 (효율적)' },
          { kind: 'bad', label: 'E-Rows ≠ A-Rows / Buffers 폭발' }
        ],
        steps: [
          {
            short: '실행계획 트리 판독 공식',
            badge: '3과목 100% 출제',
            badgeTone: 'blue',
            title: '들여쓰기가 "가장 안쪽"인 줄부터, 같은 깊이라면 "위에서 아래"로 읽으면 절대 틀리지 않습니다!',
            body: '<p>SQLP 3과목 단골 문제 중 하나가 "다음 실행계획의 실행 순서를 올바르게 나열한 것은?"입니다. 규칙은 단 2줄입니다: <b>① 자식 노드(들여쓰기가 더 안쪽)가 부모 노드보다 먼저 실행된다. ② 같은 부모 밑의 형제 노드(들여쓰기 깊이 동일)는 위쪽이 먼저, 아래쪽이 나중에 실행된다.</b></p><p>예를 들어 <code>0 SELECT → 1 NESTED LOOPS → (2 TABLE ACCESS A, 3 TABLE ACCESS B → 4 INDEX RANGE SCAN B_IDX)</code> 구조라면, 가장 안쪽 형제인 <b>2(A 읽기)</b>가 1번, 그다음 2의 동생인 3의 자식 <b>4(B 인덱스)</b>가 2번, 이어서 부모 <b>3(B 테이블)</b>이 3번, 둘을 합치는 <b>1(NL 조인)</b>이 4번, 최종 <b>0(SELECT)</b>이 5번입니다!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '5초 검산법: "자식은 부모보다 먼저, 형은 동생보다 먼저"',
              text: 'NL 조인에서는 **형(위쪽) 1건 → 동생(아래쪽) 탐색 → 부모(NL)**가 반복되므로 순서가 `2 → 4 → 3 → 1 → 0`입니다. 이 순서를 기계적으로 뽑아낼 수 있어야 3과목과 실기를 자신 있게 풀 수 있습니다.'
            },
            glossary: [
              {
                term: '실행계획 실행 순서 (Execution Order)',
                easy: '트리 구조 실행계획에서 각 오퍼레이션(ID)이 실제로 데이터를 생산하고 소비하는 순서로, "깊이 우선 · 위에서 아래(Post-order)" 규칙을 따릅니다.',
                analogy: '요리 트리에서 재료 손질(리프 노드)이 끝나야 볶기(중간 부모)를 하고, 볶아야 최종 담기(루트 0번)를 하는 것과 같습니다.',
                examTip: '부모와 자식 간에는 자식이 무조건 먼저지만, `2`(깊이2)와 `4`(깊이3)처럼 부모가 다를 때는 **형제인 2와 3 중 형(2)이 먼저**입니다!'
              },
              {
                term: 'DBMS_XPLAN.DISPLAY vs DISPLAY_CURSOR',
                easy: '`EXPLAIN PLAN` + `DISPLAY`는 쿼리를 실행하지 않고 예상 계획만 보여주고, `DISPLAY_CURSOR`는 실제 실행된 커서의 계획과 런타임 통계를 보여줍니다.',
                analogy: '`EXPLAIN PLAN`은 출발 전 예상 내비게이션이고, `DISPLAY_CURSOR`는 실제 주행 후 기록된 블랙박스·연비 리포트입니다.',
                examTip: '`EXPLAIN PLAN`은 바인드 변수 타입을 무조건 VARCHAR2로 가정하고 피킹을 안 하므로, 실제 운영 튜닝은 반드시 `DISPLAY_CURSOR`를 봅니다!'
              }
            ],
            changes: [
              { type: 'add', text: '판독 규칙 1: 부모보다 자식이 먼저 (들여쓰기 안쪽 우선)' },
              { type: 'add', text: '판독 규칙 2: 형제끼리는 위쪽(형)이 아래쪽(동생)의 전체 서브트리보다 먼저' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 1장 — 실행계획 분석 / 조시형 《친절한 SQL 튜닝》 Ch. 5.2',
            hud: [
              { label: '부모 vs 자식', value: '자식(안쪽)이 먼저!', level: 'good' },
              { label: '형 vs 동생', value: '위쪽(형) 서브트리 먼저!', level: 'good' },
              { label: '실제 실행 확인', value: 'DISPLAY_CURSOR 사용', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'plan', x: 24, y: 40, w: 430, h: 350, tone: 'sand', title: '예제 실행계획 (Id | Operation)', sub: '들여쓰기 레벨을 눈으로 추적하세요', badge: 'PLAN TREE', badgeTone: 'amber', lines: ['• 0  SELECT STATEMENT', '• 1    NESTED LOOPS', '• 2      TABLE ACCESS BY INDEX ROWID | EMP', '• 3        INDEX RANGE SCAN          | EMP_DT_IX', '• 4      TABLE ACCESS BY INDEX ROWID | DEPT', '• 5        INDEX UNIQUE SCAN         | DEPT_PK', '────────────────────────────────────', '• 형(2)의 자식(3) 먼저: 3 → 2', '• 동생(4)의 자식(5) 다음: 5 → 4', '• 부모 조인 → 최종 출력: 1 → 0'] },
                { id: 'ord', x: 495, y: 40, w: 297, h: 170, tone: 'green', pulse: true, title: '정확한 실행 순서 정답', sub: '3 → 2 → 5 → 4 → 1 → 0', badge: 'POST-ORDER', badgeTone: 'green', lines: ['• [1] ID 3: EMP_DT_IX 스캔', '• [2] ID 2: EMP 테이블 읽기 (Outer)', '• [3] ID 5: DEPT_PK 탐색 (Inner)', '• [4] ID 4: DEPT 테이블 읽기', '• [5] ID 1: NL 조인 → [6] ID 0: 반환'] },
                { id: 'warn', x: 495, y: 235, w: 297, h: 155, tone: 'blue', title: '실전 암기 주의 (형제 우선!)', sub: '가장 깊은 5번이 1등이 아니다!', badge: 'TRAP CHECK', badgeTone: 'red', lines: ['• 만약 ID 2가 리프(깊이2)이고', '  ID 5가 깊이3이어도,', '  ID 2가 형(Outer)이므로', '  무조건 ID 2가 먼저 실행됨!'] }
              ],
              wires: [
                { id: 'ep1', d: 'M 454 125 L 495 125', style: 'ok', label: '판독', labelX: 474, labelY: 112 }
              ],
              packets: [
                { wire: 'ep1', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'Predicate · A-Rows · Buffers 진단',
            badge: '실기 2유형 핵심',
            badgeTone: 'violet',
            title: '튜닝의 90%는 Predicate의 access/filter와 A-Rows(실제 행 수) · Buffers(논리 I/O)에 답이 있습니다!',
            body: '<p><code>/*+ GATHER_PLAN_STATISTICS */</code> 힌트를 넣고 <code>DBMS_XPLAN.DISPLAY_CURSOR(NULL, NULL, \'ALLSTATS LAST\')</code>를 실행하면 SQLP 실기 2유형 시험지에 나오는 <b>실제 실행 통계표</b>가 출력됩니다. 여기서 가장 먼저 봐야 할 4대 지표는 <b>Starts(실행 횟수), E-Rows(예상 행), A-Rows(실제 행), Buffers(누적 논리 I/O)</b>입니다.</p><p>진단 공식은 명쾌합니다! ① <b>E-Rows와 A-Rows가 10배 이상 차이</b>나면 통계정보 노후화·히스토그램 부재·컬럼 상관관계 문제입니다. ② <b>INDEX 단계 A-Rows는 50만인데 바로 위 TABLE ACCESS 단계 A-Rows가 100건</b>이라면 테이블까지 랜덤 액세스한 뒤 99.98%를 버렸다는 증거입니다(<code>Predicate Information</code>의 <code>filter(...)</code> 확인 → 해당 컬럼을 인덱스에 추가!).</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'Buffers 숫자는 "누적(Cumulative)" 값임을 기억하세요!',
              text: 'Oracle `ALLSTATS LAST`의 `Buffers` 컬럼은 **자식 단계의 I/O까지 모두 누적 합산**된 숫자입니다. 따라서 특정 단계 자체의 순수 I/O를 보려면 `현재 줄 Buffers - 직계 자식들 Buffers 합`으로 계산해야 진짜 범인 단계를 정확히 짚어냅니다!'
            },
            glossary: [
              {
                term: 'E-Rows vs A-Rows (예상 행 vs 실제 행)',
                easy: 'E-Rows는 옵티마이저가 통계로 추측한 행 수이고, A-Rows는 실제 쿼리를 돌려 나온 행 수입니다.',
                analogy: '기상청 예보(E-Rows: 비 5mm)와 실제 강수량(A-Rows: 폭우 200mm)의 차이처럼, 둘의 괴리가 크면 잘못된 대비(나쁜 실행계획)를 하게 됩니다.',
                examTip: 'Starts가 1,000이고 E-Rows가 5일 때 실제 비교는 `E-Rows × Starts (= 5,000)` vs `A-Rows`로 비교해야 정확합니다!'
              },
              {
                term: 'Predicate Information (access vs filter)',
                easy: '실행계획 하단에 출력되며, 각 조건이 스캔 범위를 줄이는 `access(...)`로 쓰였는지, 읽고 버리는 `filter(...)`로 쓰였는지 알려주는 진단표입니다.',
                analogy: '건강검진 결과지 하단의 의사 상세 소견서로, 어느 조건이 인덱스를 제대로 탔는지 100% 까발려 줍니다.',
                examTip: '`TABLE ACCESS BY INDEX ROWID` 줄에 `filter(...)`가 있고 A-Rows가 급감했다면, 그 컬럼을 인덱스에 추가하는 것이 실기 2유형 정답 패턴입니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'GATHER_PLAN_STATISTICS + ALLSTATS LAST로 Starts · E-Rows · A-Rows · Buffers 확보' },
              { type: 'add', text: 'Predicate의 access/filter와 단계별 A-Rows 급감 구간으로 병목 3초 적출' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 5.2 실행계획과 AutoTrace / DBMS_XPLAN',
            hud: [
              { label: 'Starts × E-Rows', value: 'A-Rows와 대조 검증', level: 'warn' },
              { label: 'Buffers 급증 구간', value: '자식 차감해 범인 적출', level: 'bad' },
              { label: 'Predicate 확인', value: 'access(O) vs filter(낭비)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'stat', x: 24, y: 40, w: 465, h: 205, tone: 'red', pulse: 'bad', title: '실기 2유형 실행통계 예시 (ALLSTATS LAST)', sub: 'Id | Operation | Starts | E-Rows | A-Rows | Buffers', badge: '병목 적출!', badgeTone: 'red', lines: ['• 1 | TABLE ACCESS BY ROWID (ORD) | 1 | 500 |    120 | 84,500', '• 2 |   INDEX RANGE SCAN (ORD_X1) | 1 | 500 | 95,000 |    620', '──────────────────────────────────────────', '• Predicate Information:', '  1 - filter("STATUS"=\'CANCEL\')   <-- 95,000건 중 120건 생존!', '  2 - access("ORD_DT">=\'20250101\')'] },
                { id: 'diag', x: 525, y: 40, w: 267, h: 205, tone: 'green', pulse: true, title: '3초 진단 & 튜닝 처방', sub: 'Buffers 84,500 → 140 (99.8%↓)', badge: 'SOLUTION', badgeTone: 'green', lines: ['• 진단: ORD_X1에 STATUS 없음', '• 95,000번 랜덤 I/O 후 99.8% 버림!', '• 처방: 결합 인덱스 재설계', '  `ORD_X1 (STATUS, ORD_DT)`', '• 등치(=) STATUS 선행 →', '  access 조건으로 완벽 승격!'] },
                { id: 'cols', x: 24, y: 272, w: 768, h: 118, tone: 'blue', title: 'ALLSTATS LAST 4대 핵심 컬럼 암기 (SQLP 실기 필수 해독)', sub: '이 4개 숫자만 보면 모든 튜닝 문제가 뚫립니다', badge: '4 METRICS', badgeTone: 'blue', lines: ['• `Starts`: 해당 오퍼레이션이 몇 번 호출되었는가 (NL Inner에서 10만이면 Outer 과다 경고!)', '• `E-Rows` vs `A-Rows`: 예상 vs 실제 건수 괴리 → 통계정보·히스토그램·상관관계 오류 진단', '• `Buffers`: 메모리 논리 I/O (누적값!)  |  `Reads`: 디스크 물리 I/O  |  `OMem / 1Mem / Used-Mem`: PGA 소트/해시 메모리'] }
              ],
              wires: [
                { id: 'dg1', d: 'M 489 142 L 525 142', style: 'ok', label: '처방', labelX: 507, labelY: 128 }
              ],
              packets: [
                { wire: 'dg1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-5-3-histogram-peeking',
        unit: '5-3',
        title: '히스토그램(Frequency/Height-Balanced)과 바인드 변수 피킹 함정',
        subtitle: '데이터가 한쪽에 99% 쏠린 편향(Skew) 컬럼의 통계 해법과 바인드 변수 피킹이 부르는 기습 장애',
        tags: [
          { text: '통계정보 심화', tone: 'violet' },
          { text: '바인드 피킹', tone: 'sand' }
        ],
        goals: [
          '데이터 편향(Skew)이 있을 때 기본 선택도(1/NDV)가 틀리는 이유와 히스토그램의 역할 이해',
          '도수분포(Frequency), 높이균형(Height-Balanced), 하이브리드(Hybrid) 히스토그램의 생성 조건(NDV vs 버킷 수) 구분',
          '바인드 변수 피킹(Bind Peeking)의 작동 원리와 첫 실행 값에 따라 실행계획이 망가지는 장애 및 대응(ACS · 리터럴/분기) 습득'
        ],
        legend: [
          { kind: 'warn', label: '데이터 편향 (99% vs 1%)' },
          { kind: 'ok', label: '히스토그램 / ACS 적응 실행' },
          { kind: 'bad', label: '잘못된 피킹 계획 고정' }
        ],
        steps: [
          {
            short: '히스토그램 3종과 데이터 편향',
            badge: 'Skew 해결사',
            badgeTone: 'blue',
            title: '완료(99%)와 대기(1%)가 섞인 컬럼은 1/2(50%)이 아닙니다 — 히스토그램으로 실제 분포를 알려주세요!',
            body: '<p>100만 건 주문 테이블의 <code>status</code> 컬럼에 값이 딱 2개(<code>DONE</code> 99만 건, <code>WAIT</code> 1만 건) 있다고 합시다. 히스토그램이 없으면 CBO는 균등 분포로 착각해 둘 다 <b>선택도 1/2 = 50%(50만 건)</b>으로 계산하고 <code>WAIT</code> 조회마저 Table Full Scan해 버립니다!</p><p>이때 <span class="term">히스토그램(Histogram)</span>을 수집하면 값별 실제 빈도를 버킷(기본 최대 254개)에 기록합니다. ① <b>도수분포(Frequency)</b>: <code>NDV ≤ 버킷 수</code>일 때 값마다 버킷 1개씩 정확히 빈도 저장. ② <b>높이균형(Height-Balanced)</b>: <code>NDV > 버킷 수</code>일 때 각 버킷에 동일한 행 수를 담아 인기값(Popular Value)을 표현(12c부터는 <b>Top-Frequency / Hybrid</b>로 고도화).</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '히스토그램 종류 3초 판별 (3과목 빈출)',
              text: '• `NDV ≤ 254(최대 버킷 수)` → **도수분포(Frequency) 히스토그램** (가장 정확!)\n• `NDV > 254` → 구버전 **높이균형(Height-Balanced)** / Oracle 12c+ **하이브리드(Hybrid)** 또는 **Top-Frequency**(상위 99% 이상이 254개 이내일 때).'
            },
            glossary: [
              {
                term: '데이터 편향 (Data Skew)',
                easy: '특정 컬럼의 값들이 골고루 분포하지 않고 소수 값(예: 주문상태 \'완료\' 99%)에 극단적으로 몰려 있는 현상입니다.',
                analogy: '전체 주민 중 99%가 서울에 살고 1%만 제주에 사는데, 평균적으로 50:50이라고 가정하면 완전히 틀리는 상황입니다.',
                examTip: '편향이 심한 컬럼에는 히스토그램을 생성해야 CBO가 소수값(\'WAIT\')에는 인덱스를, 다수값(\'DONE\')에는 Full Scan을 정확히 고릅니다.'
              },
              {
                term: '도수분포 vs 높이균형 히스토그램',
                easy: '도수분포는 고유값(NDV)이 버킷 수 이하일 때 값별 건수를 정확히 기록하고, 높이균형은 NDV가 더 클 때 전체 행을 N등분해 경계값만 기록합니다.',
                analogy: '도수분포는 반별 인원을 정확히 적은 표이고, 높이균형은 전교생을 100명씩 줄 세워 매 100번째 학생의 번호만 적어둔 요약표입니다.',
                examTip: '히스토그램은 **리터럴 SQL**이나 **최초 바인드 피킹** 시에만 활용되며, 바인드 변수를 쓰면 최적화 시점에 값을 몰라 효과가 제한됩니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'NDV ≤ 버킷 수 → Frequency(도수분포) 히스토그램으로 100% 정확한 선택도 계산' },
              { type: 'add', text: 'NDV > 버킷 수 → Height-Balanced / Hybrid 히스토그램으로 인기값 편향 반영' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 5.1.3 히스토그램 / Oracle Database SQL Tuning Guide',
            hud: [
              { label: 'NDV ≤ 버킷수', value: 'Frequency (도수분포)', level: 'good' },
              { label: 'NDV > 버킷수', value: 'Height-Balanced / Hybrid', level: 'neutral' },
              { label: '주요 대상', value: '편향(Skew) 심한 조건 컬럼', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'no', x: 24, y: 45, w: 360, h: 185, tone: 'red', title: 'X 히스토그램 없음 (균등 가정)', sub: 'status = \'WAIT\' (실제 1% · 1만 건)', badge: '50% 오판!', badgeTone: 'red', lines: ['• NDV = 2 → 선택도 = 1/2 = 50%!', '• CBO 예상: 50만 건 나올 거야...', '• 결정: Table Full Scan (대참사!)', '• 1만 건 찾으려 100만 건 전체 스캔'] },
                { id: 'yes', x: 430, y: 45, w: 360, h: 185, tone: 'green', pulse: true, title: 'O 도수분포 히스토그램 적용', sub: 'Bucket1: DONE(99만) | Bucket2: WAIT(1만)', badge: '1% 정확 예측!', badgeTone: 'green', lines: ['• `status = \'WAIT\'` → 선택도 1% → Index!', '• `status = \'DONE\'` → 선택도 99% → Full!', '• 값에 따라 최적 실행계획 자동 분기', '• 편향(Skew) 컬럼 튜닝의 핵심 도구'] },
                { id: 'typ', x: 24, y: 265, w: 766, h: 122, tone: 'violet', title: '히스토그램 3종 구조 비교 (Oracle 기준)', sub: '버킷 수(기본 최대 254)와 고유값 수(NDV)의 관계', badge: 'HISTOGRAMS', badgeTone: 'violet', lines: ['• 1. Frequency (도수분포)    : NDV ≤ 버킷 수 → 각 값당 버킷 1개 (정확도 100%)', '• 2. Height-Balanced (높이균형): NDV > 버킷 수 → 동일 행 수로 버킷 분할 (2개 이상 버킷 차지 = 인기값)', '• 3. Hybrid (12c+ 표준)       : 같은 값이 여러 버킷에 쪼개지지 않고 빈도까지 함께 기록해 정확도 대폭 향상'] }
              ],
              wires: [
                { id: 'hs1', d: 'M 384 137 L 430 137', style: 'ok', label: '히스토그램', labelX: 407, labelY: 122 }
              ],
              packets: [
                { wire: 'hs1', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '바인드 변수 피킹 & 대응 전략',
            badge: '실무 기습 장애',
            badgeTone: 'red',
            title: '하드 파싱 시 첫 손님이 넘긴 바인드 값을 훔쳐보고(Peeking) 실행계획을 굳혀버리는 함정!',
            body: '<p>바인드 변수(<code>WHERE status = :1</code>)를 쓰면 최적화 시점에 값을 몰라 히스토그램을 못 씁니다. 이를 해결하려 Oracle은 최초 하드 파싱 시 <b>첫 번째로 들어온 바인드 값을 살짝 훔쳐보고(<span class="term">Bind Variable Peeking</span>)</b> 실행계획을 만듭니다.</p><p>문제는 여기서 터집니다! 만약 밤새 캐시가 비워진 뒤 아침 첫 호출이 <b><code>:1 = \'DONE\'</code>(99만 건)</b>이면 <b>Table Full Scan</b> 계획이 캐시에 고정되어, 그 뒤 하루 종일 들어오는 수만 번의 <code>\'WAIT\'</code>(1만 건) 호출까지 전부 Full Scan을 타며 DB가 뻗어버립니다! 반대로 <code>\'WAIT\'</code>가 먼저 오면 99만 건 조회가 인덱스 랜덤 I/O로 뻗습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '바인드 피킹 장애 3대 대응 전략 (SQLP 3과목 단골!)',
              text: '1) **적응형 커서 공유(ACS: Adaptive Cursor Sharing)**: Oracle 11g+가 실행 통계를 모니터링하다 편향 감지 시 값 구간별 별도 자식 커서(Child Cursor) 자동 생성.\n2) **값 종류가 극소수(2~5개)이고 편향이 극심한 조건**: 차라리 `status` 조건만 **리터럴 SQL**로 쓰거나, 애플리케이션에서 SQL을 **2개로 분기**(UNION ALL 분기 포함)!\n3) 배치/DW처럼 수행 빈도가 낮은 대용량 SQL은 리터럴 + 히스토그램 활용.'
            },
            glossary: [
              {
                term: '바인드 변수 피킹 (Bind Variable Peeking)',
                easy: '바인드 변수 SQL을 최초 하드 파싱할 때, 옵티마이저가 첫 실행에 넘어온 실제 바인드 값을 훔쳐보고 히스토그램에 대입해 실행계획을 세우는 기능입니다.',
                analogy: '단체 손님 예약을 받으면서 맨 처음 문 열고 들어온 1명의 식성만 보고 100명 치 메뉴를 통일해 고정시켜 버리는 상황입니다.',
                examTip: '피킹된 첫 값이 대표성이 없으면(예: 극단값/99%값) 이후 모든 호출이 잘못된 실행계획을 공유하는 장애가 발생합니다.'
              },
              {
                term: '적응형 커서 공유 (ACS: Adaptive Cursor Sharing)',
                easy: '바인드 피킹의 부작용을 해결하기 위해, 바인드 값에 따라 실제 I/O가 크게 달라지면 실행계획을 여러 개의 자식 커서로 자동 분기·공유하는 기능입니다.',
                analogy: '소량 손님용 메뉴(인덱스)와 대량 손님용 메뉴(Full Scan)를 각각 따로 준비해 손님 규모에 맞춰 내어주는 스마트 주방입니다.',
                examTip: 'ACS가 작동하려면 해당 컬럼에 히스토그램이 존재해야 하며, 초기 몇 번의 비효율 실행을 겪은 뒤에야 Bind-Aware로 전환됩니다.'
              }
            ],
            changes: [
              { type: 'del', text: '편향 컬럼 + 바인드 변수 피킹 → 첫 실행 값에 따라 잘못된 실행계획 고정 장애' },
              { type: 'add', text: '대응: ACS 활용 · 극소수 편향 코드는 SQL 분기(UNION ALL) 또는 제한적 리터럴 적용' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 1.2 & 5.1 — 바인드 변수 부작용과 피킹',
            hud: [
              { label: '피킹 시점', value: '최초 하드 파싱 1회', level: 'warn' },
              { label: '장애 원인', value: '첫 값 편향 → 전 요청 고정', level: 'bad' },
              { label: '근본 해법', value: 'SQL 분기 / ACS / 제한적 리터럴', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 45, w: 220, h: 145, tone: 'red', pulse: 'bad', title: '09:00 첫 요청 (하드 파싱)', sub: ':status = \'DONE\' (99만 건)', badge: 'PEEKING!', badgeTone: 'red', lines: ['• 옵티마이저가 DONE 훔쳐봄', '• "99만 건이네? Full Scan!"', '• 캐시에 Full Scan 고정!'] },
                { id: 'c2', x: 24, y: 235, w: 220, h: 145, tone: 'amber', title: '09:01~18:00 수만 회 요청', sub: ':status = \'WAIT\' (1만 건)', badge: 'SOFT PARSE', badgeTone: 'amber', lines: ['• 같은 SQL 텍스트 → 캐시 HIT', '• 1만 건인데도 강제로', '  Table Full Scan 수행 (장애!)'] },
                { id: 'lc', x: 300, y: 95, w: 210, h: 225, tone: 'red', title: 'Library Cache (단일 커서)', sub: 'Plan = TABLE FULL SCAN', badge: 'WRONG PLAN', badgeTone: 'red', lines: ['• 첫 손님(DONE) 기준으로', '  하루 종일 실행계획 고정', '• 반대로 WAIT가 첫 손님이면', '  DONE(99만건)이 인덱스 I/O로', '  DB 전체 장애 발생!'] },
                { id: 'fix', x: 560, y: 45, w: 232, h: 335, tone: 'green', pulse: true, title: 'SQLP 정답 해결책 3종', sub: '편향 컬럼 바인드 방어', badge: 'SOLUTIONS', badgeTone: 'green', lines: ['• 1. SQL 분기 (가장 확실):', '  WAIT 전용 쿼리(INDEX)', '  DONE 전용 쿼리(FULL)', '──────────────────', '• 2. 제한적 리터럴 허용:', '  값 2~3개뿐이면 하드 파싱', '  부담이 거의 0에 수렴!', '──────────────────', '• 3. ACS (Oracle 11g+):', '  값 구간별 다중 자식 커서', '  자동 생성 (Bind-Aware)'] }
              ],
              wires: [
                { id: 'pk1', d: 'M 244 117 L 300 165', style: 'bad', label: 'Plan 고정', labelX: 272, labelY: 126 },
                { id: 'pk2', d: 'M 244 307 L 300 255', style: 'warn', label: '재사용 피해', labelX: 272, labelY: 296 },
                { id: 'pk3', d: 'M 510 207 L 560 207', style: 'ok', label: '해결', labelX: 535, labelY: 194 }
              ],
              packets: [
                { wire: 'pk1', kind: 'bad', count: 2, speed: 0.45 },
                { wire: 'pk2', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'pk3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-5-4-sql-hints',
        unit: '5-4',
        title: '주요 SQL 힌트 실전 적용: LEADING · USE_NL · USE_HASH · INDEX · PUSH_PRED',
        subtitle: '옵티마이저를 완벽하게 통제하는 핵심 힌트 세트와, 실기에서 힌트가 조용히 무시되는 치명적 실수 방지법',
        tags: [
          { text: '실기 필수 무기', tone: 'violet' },
          { text: 'SQL 힌트', tone: 'mint' }
        ],
        goals: [
          '조인 순서(`LEADING`/`ORDERED`)와 조인 방식(`USE_NL`/`USE_MERGE`/`USE_HASH`/`SWAP_JOIN_INPUTS`) 힌트 조합법 완벽 습득',
          '액세스 경로(`INDEX`/`INDEX_DESC`/`INDEX_FFS`/`FULL`)와 쿼리 변환(`NO_MERGE`/`UNNEST`/`PUSH_PRED`) 힌트 마스터',
          '테이블 별칭(Alias) 불일치·콤마 오타·논리 불가능 지시 등 힌트가 무시(Ignore)되는 5대 함정 완벽 차단'
        ],
        legend: [
          { kind: 'ok', label: '정상 적용된 힌트 조합' },
          { kind: 'bad', label: '무시(Ignore)되는 잘못된 힌트' },
          { kind: 'meta', label: '옵티마이저 경로 고정' }
        ],
        steps: [
          {
            short: '조인 순서 · 조인 방식 힌트 세트',
            badge: '실기 필수 조합',
            badgeTone: 'blue',
            title: '힌트는 "순서(LEADING) + 방식(USE_NL/HASH) + 인덱스(INDEX)" 3박자를 세트로 묶어 지시하세요!',
            body: '<p>초보자가 가장 많이 하는 실수는 <code>/*+ USE_NL(b) */</code>만 달랑 하나 적어 두는 것입니다. 이 힌트는 "b가 Inner(후행)가 될 때 NL로 조인하라"는 뜻일 뿐, <b>옵티마이저가 b를 먼저(Outer로) 읽어버리면 아무 효력이 없습니다!</b></p><p>따라서 SQLP 실기 2유형과 실무에서는 반드시 <b>① 조인 순서: <code>LEADING(a b c)</code></b>(또는 FROM 절 순서대로 고정하는 <code>ORDERED</code>), <b>② 조인 방식: <code>USE_NL(b) USE_HASH(c)</code></b>(해시 Build 전환 시 <code>SWAP_JOIN_INPUTS(c)</code>), <b>③ 액세스 경로: <code>INDEX(a idx_a1) INDEX(b idx_b1)</code></b>을 빠짐없이 세트로 명시해야 옵티마이저가 100% 의도대로 움직입니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: 힌트 안에 콤마(,) 금지 & 별칭(Alias) 필수 일치!',
              text: '• `/*+ LEADING(a, b) */` (X, 콤마 금지!) → `/*+ LEADING(a b) */` (O, 공백 구분! 단, 힌트 인자 간 공백만 허용)\n• `FROM emp e`처럼 별칭 `e`를 줬으면 반드시 `/*+ INDEX(e emp_x1) */`로 **별칭 `e`**를 써야 합니다! 원래 테이블명 `emp`를 쓰면 힌트가 에러 없이 조용히 무시됩니다!'
            },
            glossary: [
              {
                term: 'LEADING(a b c) vs ORDERED',
                easy: '`LEADING(a b c)`는 FROM 절 위치와 무관하게 `a → b → c` 순으로 조인 순서를 지정하고, `ORDERED`는 FROM 절에 적힌 순서 그대로 고정합니다.',
                analogy: '`LEADING`은 "김→이→박 순으로 입장해"이고, `ORDERED`는 "지금 서 있는 줄 순서 그대로 입장해"입니다.',
                examTip: 'SQLP 실기 답안에서는 FROM 절을 고치지 않아도 되므로 `ORDERED`보다 **`LEADING(a b c)`**를 쓰는 것이 훨씬 깔끔하고 안전합니다.'
              },
              {
                term: 'USE_NL / USE_HASH / USE_MERGE',
                easy: '지정한 테이블을 조인할 때(Inner/Probe 역할) 각각 Nested Loop, Hash, Sort Merge 방식을 쓰도록 강제하는 힌트입니다.',
                analogy: '운송 경로에서 B 창고 들를 때는 오토바이(NL), C 물류센터 갈 때는 대형트럭(HASH)을 쓰라고 지정하는 배차 지시입니다.',
                examTip: '두 테이블 `/*+ USE_NL(a b) */`를 같이 적으면 "a, b 중 어느 쪽이 Inner가 되든 NL을 쓰라"는 뜻이지만, `LEADING`과 함께 쓰는 습관이 정석입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '완벽 세트 공식: /*+ LEADING(a b) USE_NL(b) INDEX(a idx_a) INDEX(b idx_b) */' },
              { type: 'del', text: '단독 USE_NL(b) · 테이블 별칭 미사용 · 힌트 내 콤마/오타 → 무언의 힌트 무시!' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 5.3 옵티마이저 힌트 활용',
            hud: [
              { label: '순서 + 방식', value: 'LEADING + USE_NL/HASH 세트', level: 'good' },
              { label: '별칭 규칙', value: 'Alias 지정 시 반드시 Alias!', level: 'warn' },
              { label: '문법 오류 시', value: '에러 없이 조용히 무시!', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'h1', x: 24, y: 45, w: 235, h: 175, tone: 'blue', pulse: true, title: '1. 조인 순서 고정', sub: 'LEADING(a b c)', badge: 'ORDER', badgeTone: 'blue', lines: ['• a(드라이빙) → b → c', '• FROM 절 순서 무관', '• ORDERED: FROM 순서 고정', '• 콤마 금지: 공백 구분!'] },
                { id: 'h2', x: 292, y: 45, w: 235, h: 175, tone: 'violet', pulse: true, title: '2. 조인 방식 지정', sub: 'USE_NL(b) USE_HASH(c)', badge: 'METHOD', badgeTone: 'violet', lines: ['• b 조인: Nested Loop', '• c 조인: Hash Join', '• Build 전환 필요 시:', '  `SWAP_JOIN_INPUTS(c)`'] },
                { id: 'h3', x: 560, y: 45, w: 232, h: 175, tone: 'green', title: '3. 액세스 경로 지정', sub: 'INDEX(a ix1) FULL(c)', badge: 'ACCESS', badgeTone: 'green', lines: ['• `INDEX(a ix_a1)`', '• `INDEX_DESC(a ix_a1)`', '• `INDEX_FFS(b ix_b2)`', '• `FULL(c)` (Table Full)'] },
                { id: 'err', x: 24, y: 255, w: 768, h: 132, tone: 'red', title: '실기 감점 1순위: 힌트가 조용히 무시(Ignore)되는 4대 실수', sub: 'Oracle은 힌트 오타가 나도 문법 에러를 내지 않고 그냥 주석 취급합니다!', badge: 'IGNORE TRAPS', badgeTone: 'red', lines: ['• 1) `FROM emp e`인데 `/*+ INDEX(emp ix1) */`처럼 별칭(`e`) 대신 테이블명 사용 → 즉시 무시!', '• 2) `/*+` 사이 공백(`/* +`) 또는 힌트명 오타(`USE_NLL`) · 인자 사이 콤마(`,`) → 즉시 무시!', '• 3) `WHERE sal > 100` 비등치 조인에 `USE_HASH` 지정 등 물리적으로 불가능한 지시 → 무시!'] }
              ],
              wires: [
                { id: 'ht1', d: 'M 259 132 L 292 132', style: 'ok' },
                { id: 'ht2', d: 'M 527 132 L 560 132', style: 'ok' }
              ],
              packets: [
                { wire: 'ht1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'ht2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '액세스 · 쿼리 변환 · 병렬 힌트 총정리',
            badge: '3과목·실기 치트시트',
            badgeTone: 'green',
            title: '실기 시험장에 들고 가는 필수 힌트 12선 — 정확히 적고 실행계획 변화까지 설명하세요',
            body: '<p>조인 힌트 외에 SQLP 3과목과 실기에서 고득점을 가르는 핵심 힌트는 <b>액세스/소트 제어</b>와 <b>쿼리 변환 제어</b>입니다. 특히 내림차순 <code>ORDER BY dt DESC</code>의 소트를 생략할 때는 <code>INDEX_DESC(t idx_dt)</code>를, 커버링 카운트·집계에는 <code>INDEX_FFS(t idx)</code>를 씁니다.</p><p>또한 뷰 머징을 막아 조인 조건 푸싱을 유도할 때는 <code>/*+ NO_MERGE(v) PUSH_PRED(v) */</code>, 서브쿼리를 해시 세미조인으로 풀 때는 서브쿼리 안에 <code>/*+ UNNEST HASH_SJ */</code>, 반대로 필터 유지가 빠를 때는 <code>/*+ NO_UNNEST */</code>를 적습니다. <b>주의</b>: <code>/*+ INDEX(a (col1 col2)) */</code>처럼 인덱스 이름 대신 <b>컬럼 목록</b>으로 지정하는 표준 표기법도 지원됩니다!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '서브쿼리/인라인 뷰 힌트 위치 팁 (`QB_NAME` 활용)',
              text: '서브쿼리나 인라인 뷰 안을 제어할 때는 해당 `SELECT` 바로 뒤에 직접 힌트를 적거나(예: `SELECT /*+ UNNEST HASH_SJ */ ...`), 메인 쿼리에서 `/*+ UNNEST(@subq) */`처럼 쿼리 블록 이름(`/*+ QB_NAME(subq) */`)으로 지정할 수 있습니다.'
            },
            glossary: [
              {
                term: 'INDEX_DESC(t idx)',
                easy: 'B-Tree 인덱스 리프 블록을 오른쪽 끝(큰 값)에서 왼쪽(작은 값)으로 역방향 스캔하도록 지시하는 힌트입니다.',
                analogy: '국어사전을 "ㅎ" 끝 페이지부터 앞으로 넘겨가며 최신 날짜·큰 숫자부터 꺼내는 방식입니다.',
                examTip: '`ORDER BY dt DESC` + `ROWNUM <= 10` 페이징 튜닝에서 소트를 없애는(NOSORT) 실기 최빈출 힌트입니다!'
              },
              {
                term: 'NO_MERGE / MERGE 힌트',
                easy: '인라인 뷰를 메인 쿼리와 하나로 합칠지(`MERGE`, 기본 동작) 아니면 독립된 뷰 블록으로 유지할지(`NO_MERGE`) 제어합니다.',
                analogy: '서브 레시피를 본 요리에 섞어 한 번에 조리할지(MERGE), 따로 완성해 접시에 담아 합칠지(NO_MERGE) 고르는 스위치입니다.',
                examTip: '`ROWNUM`이 뷰 안에 있거나 `GROUP BY`/`DISTINCT`가 있으면 자동 머징이 막히며, 의도적으로 `PUSH_PRED`를 태울 때 `NO_MERGE`를 함께 씁니다.'
              }
            ],
            changes: [
              { type: 'add', text: '액세스: INDEX · INDEX_DESC · INDEX_FFS · INDEX_SS · FULL' },
              { type: 'add', text: '쿼리변환: NO_MERGE · PUSH_PRED · UNNEST · NO_UNNEST · USE_CONCAT' },
              { type: 'add', text: '특수: APPEND(Direct Path) · PARALLEL(t 4) · FIRST_ROWS(10) · ALL_ROWS' }
            ],
            paper: '<b>핵심 참고:</b> Oracle Database SQL Tuning Guide — Optimizer Hints Reference / K-DATA 《SQL 전문가 가이드》 3과목',
            hud: [
              { label: '역방향 정렬생략', value: 'INDEX_DESC (최빈출)', level: 'good' },
              { label: '뷰 푸싱 조합', value: 'NO_MERGE + PUSH_PRED', level: 'good' },
              { label: '최적화 목표', value: 'ALL_ROWS vs FIRST_ROWS(N)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'g1', x: 24, y: 42, w: 245, h: 162, tone: 'blue', title: '1. 액세스 & 최적화 목표', sub: '스캔 방식 및 비용 목표', badge: 'ACCESS', badgeTone: 'blue', lines: ['• `INDEX(t ix)` / `FULL(t)`', '• `INDEX_DESC(t ix)` (역순)', '• `INDEX_FFS(t ix)` (멀티블록)', '• `INDEX_SS(t ix)` (스킵스캔)', '• `FIRST_ROWS(10)` / `ALL_ROWS`'] },
                { id: 'g2', x: 288, y: 42, w: 245, h: 162, tone: 'violet', pulse: true, title: '2. 쿼리 변환 제어', sub: '뷰 머징 · 서브쿼리 · 푸싱', badge: 'TRANSFORM', badgeTone: 'violet', lines: ['• `MERGE(v)` / `NO_MERGE(v)`', '• `PUSH_PRED(v)` (조건 푸싱)', '• `UNNEST` / `NO_UNNEST`', '• `HASH_SJ` / `NL_SJ` (세미)', '• `USE_CONCAT` / `OR_EXPAND`'] },
                { id: 'g3', x: 552, y: 42, w: 240, h: 162, tone: 'green', title: '3. 대량 DML · 병렬', sub: 'Stage 7 심화 연계', badge: 'BULK / PQ', badgeTone: 'green', lines: ['• `APPEND` (Direct Path Insert)', '• `PARALLEL(t 4)` (병렬 4도)', '• `PQ_DISTRIBUTE(b HASH HASH)`', '• `GATHER_PLAN_STATISTICS`', '• `DRIVING_SITE(t)` (분산DB)'] },
                { id: 'ex', x: 24, y: 235, w: 768, h: 152, tone: 'sand', title: '실기 2유형 만점 힌트 적용 모범 예시', sub: '인덱스 생성안 + 완벽한 힌트 3박자 조합', badge: 'GOLD TEMPLATE', badgeTone: 'amber', lines: ['• SELECT /*+ LEADING(c o) USE_NL(o) INDEX(c cust_grade_ix) INDEX_DESC(o ord_cust_dt_ix) */', '•        c.cust_name, o.ord_dt, o.ord_amt', '•   FROM customer c, orders o', '•  WHERE c.grade = \'VIP\' AND o.cust_id = c.cust_id AND ROWNUM <= 20;', '• 효과: VIP 소량 드라이빙 → 주문 역순 인덱스 NL 조인 → 소트 없이 20건 채우고 즉시 STOPKEY 종료!'] }
              ],
              wires: [
                { id: 'hs1', d: 'M 269 123 L 288 123', style: 'normal' },
                { id: 'hs2', d: 'M 533 123 L 552 123', style: 'ok' }
              ],
              packets: [
                { wire: 'hs1', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'hs2', kind: 'ok', count: 1, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
