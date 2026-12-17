import type { CourseModule } from '@diagram-hub/shared';

export const sqlpStage2_3: CourseModule[] = [
  {
    id: 'sqlp-m2',
    code: 'Stage 2',
    title: '[2과목] SQL 기본 & 고급 활용',
    color: '#0d9488',
    lessons: [
      {
        id: 'sqlp-2-1-standard-join',
        unit: '2-1',
        title: '표준 JOIN과 논리적 실행 순서: INNER·OUTER·CROSS·NATURAL',
        subtitle: 'SQL을 작성하는 순서와 DB가 평가하는 순서의 차이, 그리고 OUTER JOIN ON vs WHERE 치명적 함정',
        tags: [
          { text: '2과목 핵심', tone: 'mint' },
          { text: '표준 JOIN', tone: 'blue' }
        ],
        goals: [
          'SQL 논리적 실행 순서(FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY)와 별칭(Alias) 스코프 이해',
          'ANSI 표준 JOIN 5종(INNER · LEFT/RIGHT/FULL OUTER · CROSS · NATURAL · USING) 문법 규칙 정리',
          'LEFT OUTER JOIN에서 우측 테이블 조건을 ON 절에 둘 때와 WHERE 절에 둘 때의 결과 차이 완전 파악'
        ],
        legend: [
          { kind: 'data', label: 'SQL 파이프라인 흐름' },
          { kind: 'ok', label: 'OUTER 행 보존' },
          { kind: 'bad', label: 'INNER 변질 (데이터 유실)' }
        ],
        steps: [
          {
            short: 'SQL 논리적 실행 순서',
            badge: '필수 기초',
            badgeTone: 'blue',
            title: 'SELECT를 맨 위에 쓰지만, DB는 FROM부터 읽고 SELECT는 거의 맨 마지막에 처리합니다',
            body: '<p>초보자가 <code>WHERE</code> 절에 <code>SELECT</code>에서 만든 별칭(Alias)을 썼다가 에러를 만나는 이유는 <b>작성 순서</b>와 <b>논리적 실행 순서</b>가 다르기 때문입니다. SQL의 논리적 처리 순서는 반드시 <b>FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY</b> 순으로 흘러갑니다.</p><p>따라서 <code>SELECT</code> 절에서 정의한 컬럼 별칭은 그 이후 단계인 <code>ORDER BY</code>에서만 참조할 수 있으며, <code>WHERE</code>나 <code>GROUP BY</code>, <code>HAVING</code>에서는 쓸 수 없습니다(일부 DBMS 예외 제외, 표준 SQLP 기준). 또한 <code>ORDER BY</code>에는 <code>SELECT</code> 목록에 없는 컬럼도 사용할 수 있으나, <b>GROUP BY 사용 시에는 그룹 컬럼이나 집계함수만</b> 허용됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실무·시험 단골: WHERE vs HAVING 필터 위치',
              text: '그룹핑 전에 걸러낼 일반 조건(예: `dept_id = 10`)은 반드시 `WHERE`에 두어 불필요한 데이터를 미리 버려야 합니다. `HAVING`은 `GROUP BY`로 묶인 뒤 집계 결과(예: `SUM(sal) > 5000`)를 걸러낼 때만 사용합니다.'
            },
            glossary: [
              {
                term: '논리적 실행 순서 (Logical Execution Order)',
                easy: 'SQL 표준이 정의한 절(Clause)별 평가 순서로, `FROM → WHERE → GROUP BY → HAVING → SELECT → ORDER BY` 순입니다.',
                analogy: '요리할 때 재료 창고에서 꺼내고(FROM) 상한 걸 버린 뒤(WHERE) 종류별로 묶어(GROUP BY) 플레이팅(SELECT)하고 번호순 서빙(ORDER BY)하는 순서입니다.',
                examTip: '`WHERE`에서 `SELECT` 별칭 사용 불가, `ORDER BY`에서는 `SELECT` 별칭 사용 가능 — 2과목 단골 선지입니다.'
              },
              {
                term: 'HAVING 절',
                easy: '`GROUP BY`로 그룹화한 결과 집합에 조건을 걸어 특정 그룹만 필터링하는 절입니다.',
                analogy: '반별 평균 점수를 다 계산한 뒤 "평균 80점 이상인 반만 시상대에 올려라"고 거르는 필터입니다.',
                examTip: '`GROUP BY` 없이 테이블 전체를 1개 그룹으로 취급할 때도 `HAVING COUNT(*) > 10`처럼 문법적으로 사용할 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '실행 순서: FROM(1) → WHERE(2) → GROUP BY(3) → HAVING(4) → SELECT(5) → ORDER BY(6)' },
              { type: 'mod', text: 'SELECT 별칭(Alias)은 6단계 ORDER BY에서만 표준 참조 가능' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 2과목 1장 — SELECT 문장 실행 순서',
            hud: [
              { label: '1단계', value: 'FROM · JOIN', level: 'good' },
              { label: '5단계', value: 'SELECT (별칭 생성)', level: 'neutral' },
              { label: '6단계', value: 'ORDER BY (별칭 참조 OK)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'f1', x: 24, y: 50, w: 175, h: 125, tone: 'blue', pulse: true, title: '1. FROM / JOIN', sub: '대상 테이블 집합 구성', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 테이블 읽기 & 조인', '• 테이블 별칭 확정'] },
                { id: 'f2', x: 222, y: 50, w: 175, h: 125, tone: 'amber', title: '2. WHERE', sub: '행(Row) 단위 사전 필터', badge: 'STEP 2', badgeTone: 'amber', lines: ['• 집계함수 사용 불가', '• SELECT 별칭 불가'] },
                { id: 'f3', x: 420, y: 50, w: 175, h: 125, tone: 'violet', title: '3. GROUP BY', sub: '그룹 키별 행 묶기', badge: 'STEP 3', badgeTone: 'violet', lines: ['• 소그룹 분할 생성', '• 집계 계산 준비'] },
                { id: 'f4', x: 618, y: 50, w: 175, h: 125, tone: 'violet', title: '4. HAVING', sub: '그룹 단위 조건 필터', badge: 'STEP 4', badgeTone: 'violet', lines: ['• 집계함수 조건 가능', '• SUM(amt) > 1000'] },
                { id: 'f5', x: 222, y: 235, w: 235, h: 145, tone: 'green', pulse: true, title: '5. SELECT / DISTINCT', sub: '출력 컬럼 계산 · 별칭 탄생', badge: 'STEP 5', badgeTone: 'green', lines: ['• AS 별칭이 비로소 생성됨', '• 윈도우 함수 평가 시점', '• DISTINCT 중복 제거'] },
                { id: 'f6', x: 520, y: 235, w: 273, h: 145, tone: 'green', title: '6. ORDER BY (최종 정렬)', sub: '별칭 · 컬럼 순번(1, 2) 사용 가능', badge: 'STEP 6', badgeTone: 'green', lines: ['• SELECT 별칭 참조 가능', '• TOP-N / FETCH FIRST 적용', '• GROUP BY 시 비집계 컬럼 주의'] }
              ],
              wires: [
                { id: 'sq1', d: 'M 199 112 L 222 112', style: 'normal' },
                { id: 'sq2', d: 'M 397 112 L 420 112', style: 'normal' },
                { id: 'sq3', d: 'M 595 112 L 618 112', style: 'normal' },
                { id: 'sq4', d: 'M 705 175 L 340 235', style: 'ok', label: '그룹 통과', labelX: 525, labelY: 202 },
                { id: 'sq5', d: 'M 457 307 L 520 307', style: 'ok', label: '최종 정렬', labelX: 488, labelY: 294 }
              ],
              packets: [
                { wire: 'sq1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'sq2', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'sq3', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'sq4', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'sq5', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'ANSI JOIN & OUTER 함정',
            badge: '2과목 1순위 함정',
            badgeTone: 'red',
            title: 'LEFT OUTER JOIN 우측 테이블 조건을 WHERE에 쓰면 INNER JOIN으로 돌변합니다!',
            body: '<p>ANSI 표준 JOIN에는 교집합인 <code>INNER JOIN</code>, 기준 테이블의 매칭 실패 행까지 NULL로 살려주는 <code>LEFT/RIGHT/FULL OUTER JOIN</code>, 모든 조합(M×N)을 만드는 <code>CROSS JOIN</code>, 동일 이름 컬럼을 자동 매칭하는 <code>NATURAL JOIN</code>이 있습니다.</p><p>실무와 시험에서 가장 치명적인 함정은 <b>LEFT OUTER JOIN의 필터 위치</b>입니다. 우측 테이블(예: 주문)의 조건 <code>B.status = \'PAID\'</code>를 <b>ON 절</b>에 넣으면 "주문이 없는 고객도 NULL로 살아남지만", <b>WHERE 절</b>에 넣으면 OUTER JOIN으로 생성된 NULL 행들이 WHERE 평가(<code>NULL = \'PAID\' → UNKNOWN</code>)에서 <b>전부 탈락해 INNER JOIN과 똑같아집니다!</b></p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'NATURAL JOIN & USING 절의 필수 문법 함정',
              text: 'Oracle 기준 `NATURAL JOIN`과 `JOIN ... USING (dept_id)`에 사용된 조인 컬럼에는 **절대로 테이블 별칭(예: `A.dept_id`)을 붙이면 안 됩니다(ORA-25155/25154 에러)**! 또한 `USING`에는 괄호가 필수입니다.'
            },
            glossary: [
              {
                term: 'OUTER JOIN ON vs WHERE 차이',
                easy: 'LEFT JOIN에서 우측 테이블 조건을 ON에 쓰면 조인 전에 필터링해 좌측 행을 보존하고, WHERE에 쓰면 조인 후 NULL 행까지 다 지워버립니다.',
                analogy: '전체 직원 명단(좌측)에 "올해 포상 내역(우측)"을 붙일 때, ON에 걸면 포상 없는 직원도 명단에 남지만 WHERE에 걸면 포상자만 남습니다.',
                examTip: 'Oracle 전용 `(+)` 표기법에서도 우측 테이블의 일반 조건에 `(+)`를 빼먹으면 INNER JOIN으로 변질되는 동일한 원리입니다!'
              },
              {
                term: 'NATURAL JOIN vs USING JOIN',
                easy: 'NATURAL JOIN은 두 테이블에서 이름과 데이터 타입이 같은 모든 컬럼을 자동 등치 조인하고, USING은 명시한 공통 컬럼만 등치 조인합니다.',
                analogy: 'NATURAL은 "이름 똑같은 열은 알아서 다 연결해 줘"이고, USING은 "그중에서 부서코드 열만 연결해 줘"입니다.',
                examTip: '둘 다 조인 기준 컬럼이 결과 맨 앞에 1번만 출력되며, 해당 컬럼에 테이블명/별칭 접두사를 붙이면 문법 오류입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'LEFT OUTER JOIN + 우측 조건 ON 절 배치 → 좌측 기준 집합 100% 보존' },
              { type: 'del', text: 'LEFT OUTER JOIN + 우측 조건 WHERE 절 배치 → NULL 탈락으로 INNER JOIN 변질' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 2과목 2장 — 표준 조인(Standard Join)',
            hud: [
              { label: '우측 조건 ON', value: 'OUTER 유지 (NULL 생존)', level: 'good' },
              { label: '우측 조건 WHERE', value: 'INNER 변질 (NULL 탈락)', level: 'bad' },
              { label: 'NATURAL/USING', value: '조인 컬럼 별칭 금지!', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 24, y: 115, w: 200, h: 185, tone: 'blue', title: '기준: 고객 (3명)', sub: 'LEFT OUTER JOIN 주문', badge: 'DRIVING', badgeTone: 'blue', lines: ['• 고객 A → 주문(PAID)', '• 고객 B → 주문(CANCEL)', '• 고객 C → 주문 없음', '──────────────────', '• 조건: status = PAID'] },
                { id: 'on_box', x: 286, y: 40, w: 235, h: 150, tone: 'green', pulse: true, title: 'Case 1: ON 절에 조건 배치', sub: 'ON A.id=B.id AND B.status=PAID', badge: '3행 모두 생존', badgeTone: 'green', lines: ['• 고객 A + PAID 주문', '• 고객 B + NULL (조인 실패)', '• 고객 C + NULL (주문 없음)', '• OUTER 본래 의도 달성!'] },
                { id: 'wh_box', x: 286, y: 225, w: 235, h: 150, tone: 'red', pulse: 'bad', title: 'Case 2: WHERE 절에 조건 배치', sub: 'WHERE B.status = PAID', badge: '1행만 생존 (함정)', badgeTone: 'red', lines: ['• 고객 A + PAID → TRUE', '• 고객 B (CANCEL) → FALSE', '• 고객 C (NULL) → UNKNOWN', '• 결국 INNER JOIN과 동일!'] },
                { id: 'syn', x: 560, y: 40, w: 232, h: 335, tone: 'sand', title: 'ANSI JOIN 5종 시험 요약', sub: '자주 출제되는 문법 체크', badge: 'CHEAT SHEET', badgeTone: 'amber', lines: ['• INNER JOIN: 교집합만', '• LEFT/RIGHT/FULL OUTER:', '  매칭 실패 측 NULL 채움', '• CROSS JOIN: 카테시안 곱', '  (M × N행, ON 절 불가)', '• NATURAL JOIN:', '  ON/USING 불가 · 별칭 금지', '• USING (col):', '  괄호 필수 · 별칭 금지'] }
              ],
              wires: [
                { id: 'jn1', d: 'M 224 168 L 286 115', style: 'ok', label: 'ON 배치', labelX: 252, labelY: 124 },
                { id: 'jn2', d: 'M 224 248 L 286 300', style: 'bad', label: 'WHERE 배치', labelX: 252, labelY: 292 }
              ],
              packets: [
                { wire: 'jn1', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'jn2', kind: 'bad', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-2-2-subquery-set',
        unit: '2-2',
        title: '서브쿼리(스칼라·인라인뷰·중첩) & 집합 연산자',
        subtitle: '위치와 연관성에 따른 서브쿼리 분류, NOT IN의 NULL 재앙, 그리고 UNION vs UNION ALL 비용 차이',
        tags: [
          { text: '서브쿼리', tone: 'blue' },
          { text: '집합 연산자', tone: 'mint' }
        ],
        goals: [
          '스칼라 서브쿼리(SELECT), 인라인 뷰(FROM), 중첩 서브쿼리(WHERE)의 특성과 제약조건 구분',
          'NOT IN 서브쿼리 결과에 NULL이 1건이라도 섞일 때 0건이 나오는 이유와 NOT EXISTS 해결법 이해',
          'UNION · UNION ALL · INTERSECT · MINUS(EXCEPT)의 동작과 정렬/중복제거 비용 비교'
        ],
        legend: [
          { kind: 'ok', label: '고속 / 안전 패턴' },
          { kind: 'bad', label: 'NULL 함정 · 불필요 소트' },
          { kind: 'data', label: '집합 연산 결합' }
        ],
        steps: [
          {
            short: '서브쿼리 분류 & NOT IN 함정',
            badge: '2과목 필수',
            badgeTone: 'violet',
            title: '서브쿼리는 위치별로 역할이 다르고, NOT IN 안에 NULL이 끼면 결과가 통째로 0건이 됩니다',
            body: '<p>서브쿼리는 위치에 따라 ① <code>SELECT</code> 절의 <span class="term">스칼라 서브쿼리</span>(반드시 <b>1행 1컬럼</b> 반환), ② <code>FROM</code> 절의 <span class="term">인라인 뷰(Inline View)</span>(동적 임시 테이블 역할), ③ <code>WHERE/HAVING</code> 절의 <b>중첩 서브쿼리</b>(단일행 `=`, 다중행 `IN/ANY/ALL/EXISTS`)로 나뉩니다.</p><p>시험과 실무에서 가장 무서운 함정은 <code>WHERE dept_id NOT IN (SELECT dept_id FROM B)</code>입니다. 서브쿼리 결과에 <code>NULL</code>이 단 1건이라도 포함되면 <code>dept_id != 10 AND dept_id != NULL</code>로 풀려 모든 행이 <code>UNKNOWN</code>이 되므로 <b>최종 결과가 0건</b>이 됩니다! 반드시 <code>IS NOT NULL</code> 조건을 추가하거나 <code>NOT EXISTS</code>로 작성해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'ALL vs ANY 한 줄 정리',
              text: '`col > ALL (10, 20, 30)`은 모든 값보다 커야 하므로 **최댓값(30)보다 크다(`> MAX`)**와 같고, `col > ANY (10, 20, 30)`은 하나만 이기면 되므로 **최솟값(10)보다 크다(`> MIN`)**와 같습니다.'
            },
            glossary: [
              {
                term: '스칼라 서브쿼리 (Scalar Subquery)',
                easy: 'SELECT 절 등 단일 값이 필요한 위치에 쓰며, 반드시 1개의 행과 1개의 컬럼만 반환해야 하는 서브쿼리입니다.',
                analogy: '엑셀 셀 하나에 `VLOOKUP` 수식을 넣어 딱 1개의 값(부서명 등)만 가져다 채우는 것과 같습니다.',
                examTip: '결과가 2건 이상 나오면 런타임 에러가 나며, 0건이면 에러 대신 `NULL`을 반환합니다(OUTER JOIN과 동일한 효과).'
              },
              {
                term: '연관(Correlated) vs 비연관 서브쿼리',
                easy: '연관 서브쿼리는 서브쿼리 내부에서 메인 쿼리의 컬럼을 참조하는 형태이고, 비연관은 독립적으로 먼저 실행될 수 있는 형태입니다.',
                analogy: '연관 서브쿼리는 "각 직원의 부서 평균 급여보다 많이 받는 직원"처럼 메인 행마다 조건이 달라지는 계산입니다.',
                examTip: '`EXISTS / NOT EXISTS`는 주로 연관 서브쿼리로 작성하며, 조건 만족 행을 1건만 찾으면 즉시 탐색을 멈추는(Semi-Join) 강점이 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '위치별: SELECT(스칼라: 1행1열) · FROM(인라인뷰) · WHERE(중첩: 단일/다중/다중컬럼)' },
              { type: 'del', text: 'NOT IN + NULL 포함 서브쿼리 → 전체 0건 장애 유발 → NOT EXISTS로 안전 전환' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 2과목 2장 — 서브쿼리(Subquery)',
            hud: [
              { label: '스칼라 제약', value: '1행 1컬럼 (0건→NULL)', level: 'neutral' },
              { label: 'NOT IN + NULL', value: '무조건 0건 반환!', level: 'bad' },
              { label: '안전 대안', value: 'NOT EXISTS (NULL 안전)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'sc', x: 24, y: 42, w: 235, h: 150, tone: 'blue', title: '1. 스칼라 서브쿼리', sub: 'SELECT 절 위치', badge: '1행 × 1컬럼', badgeTone: 'blue', lines: ['• 0건 → NULL 반환 (Outer 효과)', '• 2건 이상 → 즉시 에러 발생', '• 내부 캐싱 효과 존재(Stage 4)'] },
                { id: 'iv', x: 292, y: 42, w: 235, h: 150, tone: 'green', title: '2. 인라인 뷰 (Inline View)', sub: 'FROM 절 위치', badge: '동적 테이블', badgeTone: 'green', lines: ['• 실행 시 생성되는 임시 뷰', '• 메인 쿼리에서 뷰 컬럼 참조 OK', '• 뷰 머징(View Merging) 대상'] },
                { id: 'ns', x: 560, y: 42, w: 232, h: 150, tone: 'violet', title: '3. 중첩 서브쿼리', sub: 'WHERE / HAVING 위치', badge: '조건 필터', badgeTone: 'violet', lines: ['• 단일행: =, >, <, >=', '• 다중행: IN, ANY, ALL, EXISTS', '• 다중컬럼: (a, b) IN (...)'] },
                { id: 'trap', x: 24, y: 232, w: 375, h: 155, tone: 'red', pulse: 'bad', title: '치명적 함정: NOT IN (10, 20, NULL)', sub: '전 행이 UNKNOWN으로 전멸', badge: '0 ROWS!', badgeTone: 'red', lines: ['• 전개: col != 10 AND col != 20 AND col != NULL', '• 마지막 `col != NULL`이 항상 UNKNOWN', '• TRUE AND UNKNOWN = UNKNOWN → 0건 출력!'] },
                { id: 'fix', x: 430, y: 232, w: 362, h: 155, tone: 'green', pulse: true, title: '안전 해결: NOT EXISTS (연관 서브쿼리)', sub: 'NULL 행 무시 · 매칭 즉시 중단', badge: 'SAFE & FAST', badgeTone: 'green', lines: ['• WHERE NOT EXISTS (SELECT 1 FROM B WHERE B.id = A.id)', '• `B.id`가 NULL이면 `=` 비교 FALSE → 무시', '• Anti-Join 변환 가능 + 정확한 결과 보장'] }
              ],
              wires: [
                { id: 'sb1', d: 'M 399 309 L 430 309', style: 'ok', label: '안전 변환', labelX: 414, labelY: 295 }
              ],
              packets: [
                { wire: 'sb1', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '집합 연산자 4종 & 정렬 비용',
            badge: '튜닝 연계',
            badgeTone: 'green',
            title: 'UNION은 몰래 전체 정렬(SORT UNIQUE)을 수행합니다 — 중복이 없으면 무조건 UNION ALL!',
            body: '<p>두 개 이상의 <code>SELECT</code> 결과를 위아래로 결합하는 <span class="term">집합 연산자</span>는 컬럼 개수와 대응 데이터 타입이 일치해야 하며, 출력 컬럼명은 <b>맨 첫 번째 SELECT 절</b>의 이름을 따릅니다. <code>ORDER BY</code>는 맨 마지막에 단 한 번만 쓸 수 있습니다.</p><p>핵심은 <code>UNION</code>과 <code>UNION ALL</code>의 성능 차이입니다. <code>UNION</code>(합집합), <code>INTERSECT</code>(교집합), <code>MINUS/EXCEPT</code>(차집합)는 모두 중복 제거를 위해 내부적으로 <b>전체 데이터 정렬(SORT UNIQUE)</b>을 일으켜 대용량에서 심각한 부하를 줍니다. 반면 <span class="term">UNION ALL</span>은 정렬 없이 결과를 그대로 이어 붙여 초고속이며, 부분범위처리도 가능합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 튜닝 공식: 상호 배타 조건 + UNION ALL',
              text: '위 쿼리는 `status = \'A\'`, 아래 쿼리는 `status = \'B\'`처럼 두 결과 집합에 애초에 겹치는 행이 없다면 절대로 `UNION`을 쓰지 말고 `UNION ALL`을 써야 불필요한 정렬(SORT UNIQUE)과 Temp I/O를 100% 없앨 수 있습니다.'
            },
            glossary: [
              {
                term: 'UNION vs UNION ALL',
                easy: '`UNION`은 두 결과를 합친 뒤 정렬하여 중복 행을 1개만 남기고, `UNION ALL`은 중복 검사·정렬 없이 그대로 이어 붙입니다.',
                analogy: '두 학급 명단을 합칠 때 `UNION`은 가나다순으로 다시 줄 세워 동명이인을 빼는 것이고, `UNION ALL`은 명단 2장을 스테이플러로 그냥 묶는 것입니다.',
                examTip: '4개 집합 연산자 중 정렬(SORT)과 중복 제거를 하지 않는 연산자는 오직 `UNION ALL` 하나뿐입니다!'
              },
              {
                term: 'INTERSECT / MINUS (EXCEPT)',
                easy: '`INTERSECT`는 양쪽 모두에 있는 교집합, `MINUS`(Oracle) / `EXCEPT`(표준·SQL Server·PostgreSQL)는 앞 집합에서 뒤 집합을 뺀 차집합입니다.',
                analogy: '작년 구매자 명단과 올해 구매자 명단에서 "2년 연속 구매자"는 `INTERSECT`, "올해 이탈한 고객"은 `MINUS`입니다.',
                examTip: '차집합은 `A MINUS B`와 `B MINUS A`의 결과가 다르므로 순서가 중요하며, `NOT EXISTS`로 대체 튜닝하기도 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '정렬·중복제거 발생: UNION · INTERSECT · MINUS(EXCEPT)' },
              { type: 'add', text: '정렬 없음(고속 · 부분범위처리 가능): UNION ALL 유일' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 2과목 2장 — 집합 연산자(Set Operator)',
            hud: [
              { label: 'UNION ALL', value: '정렬 X · 중복 유지 (최고속)', level: 'good' },
              { label: 'UNION/INTERSECT', value: 'SORT UNIQUE 발생', level: 'warn' },
              { label: '컬럼명/ORDER BY', value: '첫 SELECT 기준 / 맨 끝 1회', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'sa', x: 24, y: 65, w: 180, h: 120, tone: 'blue', title: '집합 A (SELECT 1)', sub: '{ 1, 2, 3 }', badge: 'HEAD NAME', badgeTone: 'blue', lines: ['• 출력 컬럼명 결정', '• ORDER BY 단독 불가'] },
                { id: 'sb', x: 24, y: 230, w: 180, h: 120, tone: 'violet', title: '집합 B (SELECT 2)', sub: '{ 2, 3, 4 }', badge: 'TYPE MATCH', badgeTone: 'violet', lines: ['• 컬럼 수·타입 일치 필수', '• 맨 끝에 ORDER BY 1회'] },
                { id: 'uall', x: 280, y: 40, w: 235, h: 148, tone: 'green', pulse: true, title: 'UNION ALL (정렬 없음)', sub: '결과: { 1, 2, 3, 2, 3, 4 }', badge: 'NO SORT', badgeTone: 'green', lines: ['• 중복 제거 X · 메모리 소트 X', '• 부분범위처리 즉시 가능', '• SQLP 튜닝 최우선 선택'] },
                { id: 'uni', x: 280, y: 225, w: 235, h: 148, tone: 'amber', title: 'UNION (중복 제거 합집합)', sub: '결과: { 1, 2, 3, 4 }', badge: 'SORT UNIQUE', badgeTone: 'amber', lines: ['• 전체 데이터 정렬/해시 부하', '• 대용량 시 Temp 디스크 소트', '• 중복 제거 꼭 필요할 때만'] },
                { id: 'im', x: 560, y: 40, w: 232, h: 333, tone: 'sand', title: '교집합 & 차집합', sub: 'INTERSECT / MINUS(EXCEPT)', badge: 'SET OPS', badgeTone: 'blue', lines: ['• INTERSECT (교집합):', '  결과 → { 2, 3 } (중복 제거)', '──────────────────────', '• A MINUS B (차집합):', '  결과 → { 1 } (순서 민감!)', '──────────────────────', '• 튜닝 팁:', '  상호 배타적 분기 쿼리는', '  UNION → UNION ALL 변경!'] }
              ],
              wires: [
                { id: 'st1', d: 'M 204 115 L 280 115', style: 'ok' },
                { id: 'st2', d: 'M 204 285 L 280 285', style: 'warn' },
                { id: 'st3', d: 'M 204 140 L 280 265', style: 'warn' },
                { id: 'st4', d: 'M 204 265 L 280 140', style: 'ok' }
              ],
              packets: [
                { wire: 'st1', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'st4', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'st2', kind: 'warn', count: 2, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-2-3-group-hierarchy',
        unit: '2-3',
        title: '그룹 함수(ROLLUP·CUBE·GROUPING SETS) & 계층형 쿼리',
        subtitle: '단 한 번의 SQL로 소계·총계를 뽑는 다차원 그룹 함수와 조직도·BOM을 탐색하는 계층형 쿼리',
        tags: [
          { text: '그룹 함수', tone: 'blue' },
          { text: '계층형 쿼리', tone: 'violet' }
        ],
        goals: [
          'ROLLUP(계층적 소계), CUBE(모든 조합 2^N), GROUPING SETS(원하는 조합만)의 결과 행 수와 구조 계산',
          'GROUPING(col) 함수로 "소계 때문에 생긴 NULL"과 "원본 NULL"을 구분하는 기법 마스터',
          'Oracle CONNECT BY(PRIOR 자식 = 부모 정방향 vs 역방향) 및 표준 Recursive CTE(WITH RECURSIVE) 이해'
        ],
        legend: [
          { kind: 'data', label: '그룹 조합 / 계층 전개' },
          { kind: 'ok', label: '순방향 (Top → Down)' },
          { kind: 'warn', label: '역방향 (Bottom → Up)' }
        ],
        steps: [
          {
            short: 'ROLLUP · CUBE · GROUPING SETS',
            badge: '2과목 단골 계산',
            badgeTone: 'blue',
            title: 'ROLLUP은 인자 순서대로 줄여가는 소계(N+1종), CUBE는 모든 조합(2^N종)을 만듭니다',
            body: '<p>보고서에서 부서별·직급별 합계와 전체 총계를 함께 뽑을 때 <code>UNION ALL</code>로 테이블을 3번 읽는 대신 <span class="term">그룹 함수</span>를 쓰면 1번 스캔으로 깔끔하게 처리됩니다.</p><p><code>ROLLUP(A, B)</code>는 인자 순서가 중요하며 <b>(A,B), (A), ()</b> 총 3종(N+1)의 소계를 만듭니다. <code>CUBE(A, B)</code>는 모든 부분집합인 <b>(A,B), (A), (B), ()</b> 총 4종(2^N)을 만들며 인자 순서가 결과 조합에 영향을 주지 않습니다. <code>GROUPING SETS(A, B)</code>는 지정한 <b>(A), (B)</b>만 따로 집계합니다. 소계 행의 NULL은 <code>GROUPING(col) = 1</code>로 판별해 <code>\'소계\'</code> 라벨을 붙입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '시험 단골 괄호 함정: ROLLUP(A, (B, C))',
              text: '괄호로 묶인 `(B, C)`는 **하나의 덩어리 컬럼**으로 취급됩니다! 따라서 `ROLLUP(A, (B, C))`는 `(A, B, C)` → `(A)` → `()` 3가지 조합만 생성하며 `(A, B)`는 나오지 않습니다. `GROUP BY A, ROLLUP(B)`처럼 일부만 ROLLUP하면 전체 총계 `()`가 빠집니다!'
            },
            glossary: [
              {
                term: 'ROLLUP (A, B)',
                easy: '오른쪽 컬럼부터 하나씩 빼가며 계층적 소계와 전체 총계를 생성하는 그룹 함수입니다(순서 중요!).',
                analogy: '연도→월→일 매출에서 "일별 매출 → 월별 소계 → 연도별 소계 → 전체 합계"로 접어 올리는 보고서입니다.',
                examTip: '`ROLLUP(A, B)`와 `ROLLUP(B, A)`는 소계 기준이 다르므로 전혀 다른 결과가 나옵니다.'
              },
              {
                term: 'CUBE (A, B)',
                easy: '지정한 컬럼들로 만들 수 있는 모든 조합(2^N가지)의 다차원 소계를 생성하는 함수입니다.',
                analogy: '피벗 테이블에서 가로 소계(지역별)와 세로 소계(상품별), 전체 총계를 한꺼번에 다 켜는 기능입니다.',
                examTip: '컬럼이 4개만 되어도 16가지 조합을 계산하므로 시스템 부하가 커 꼭 필요한 조합만 `GROUPING SETS`로 지정하는 것이 좋습니다.'
              },
              {
                term: 'GROUPING(col) 함수',
                easy: '해당 행이 소계/총계로 집계되어 `col`이 NULL이 되었으면 `1`, 일반 데이터 행이면 `0`을 반환하는 판별 함수입니다.',
                analogy: '빈칸이 "진짜 미입력(0)"인지 "합계 줄이라 비워둔 것(1)"인지 구분해 주는 표식입니다.',
                examTip: '`CASE WHEN GROUPING(dept) = 1 THEN \'전체합계\' ELSE dept END` 패턴이 2과목·실기 단골입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ROLLUP(A,B) = (A,B), (A), ()  |  CUBE(A,B) = (A,B), (A), (B), ()' },
              { type: 'add', text: 'GROUPING SETS((A,B), (A), ()) === ROLLUP(A,B) 치환 관계 이해' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 2과목 2장 — 그룹 함수(ROLLUP/CUBE/GROUPING SETS)',
            hud: [
              { label: 'ROLLUP(A,B)', value: '(A,B), (A), () [순서중요]', level: 'good' },
              { label: 'CUBE(A,B)', value: '(A,B), (A), (B), () [2^N]', level: 'warn' },
              { label: '소계 판별', value: 'GROUPING(col) = 1', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'r1', x: 24, y: 45, w: 235, h: 195, tone: 'blue', pulse: true, title: 'ROLLUP(부서, 직급)', sub: '계층적 소계 (N+1 = 3종)', badge: '순서 중요!', badgeTone: 'blue', lines: ['• 1. (부서, 직급) 상세 집계', '• 2. (부서, NULL) 부서 소계', '• 3. (NULL, NULL) 전체 총계', '──────────────────', '• (NULL, 직급)은 안 나옴!'] },
                { id: 'c1', x: 292, y: 45, w: 235, h: 195, tone: 'violet', title: 'CUBE(부서, 직급)', sub: '모든 다차원 조합 (2^N = 4종)', badge: '순서 무관', badgeTone: 'violet', lines: ['• 1. (부서, 직급) 상세', '• 2. (부서, NULL) 부서 소계', '• 3. (NULL, 직급) 직급 소계', '• 4. (NULL, NULL) 전체 총계', '• 컬럼 많으면 부하 급증!'] },
                { id: 'g1', x: 560, y: 45, w: 232, h: 195, tone: 'green', title: 'GROUPING SETS(부서, 직급)', sub: '명시한 조합만 골라 집계', badge: '맞춤형 2종', badgeTone: 'green', lines: ['• 1. (부서, NULL) 부서별', '• 2. (NULL, 직급) 직급별', '• 전체 총계 원하면 `()` 추가', '• 가장 유연하고 효율적'] },
                { id: 'gp', x: 24, y: 272, w: 768, h: 118, tone: 'sand', title: 'GROUPING(col) 판별 & 부분 ROLLUP 핵심 함정', sub: '실제 NULL과 집계 NULL을 구분하라', badge: 'EXAM TIP', badgeTone: 'amber', lines: ['• `GROUPING(부서) = 1` → 소계/총계 행! (CASE문으로 "전체합계" 라벨 치환)', '• `GROUP BY 부서, ROLLUP(직급)` (부분 ROLLUP) → `(부서, 직급)`, `(부서)`만 나오고 전체 총계 `()`는 제외됨!'] }
              ],
              wires: [
                { id: 'gr1', d: 'M 259 142 L 292 142', style: 'normal', label: '+B', labelX: 275, labelY: 128 },
                { id: 'gr2', d: 'M 527 142 L 560 142', style: 'ok', label: '선택', labelX: 543, labelY: 128 }
              ],
              packets: [
                { wire: 'gr1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'gr2', kind: 'ok', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '계층형 쿼리 (CONNECT BY / CTE)',
            badge: 'PRIOR 방향 마스터',
            badgeTone: 'violet',
            title: 'PRIOR가 붙은 쪽이 "이전(이미 읽은) 행"입니다 — 이것만 알면 순방향·역방향이 1초에 풀립니다',
            body: '<p>조직도(사장→본부장→팀장→사원)나 부품표(BOM)처럼 자기 자신을 참조하는 트리 구조를 탐색할 때 Oracle은 <span class="term">CONNECT BY</span>, ANSI 표준(PostgreSQL·MySQL·SQL Server)은 <span class="term">WITH RECURSIVE(재귀 CTE)</span>를 사용합니다.</p><p>시험장 1순위 킬러는 <code>PRIOR</code> 위치입니다. <code>PRIOR</code>는 "방금 전 단계(상위) 행의 컬럼"을 뜻합니다. <code>START WITH mgr_id IS NULL</code>(사장 시작) 후 <code>CONNECT BY PRIOR emp_id = mgr_id</code>라고 쓰면 "이전 행의 사번 = 다음 행의 관리자사번"이므로 <b>순방향(부모→자식, Top-Down)</b>이고, <code>CONNECT BY emp_id = PRIOR mgr_id</code>면 <b>역방향(자식→부모, Bottom-Up)</b>입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '계층형 필수 키워드 4대장 (Oracle)',
              text: '• `LEVEL`: 루트=1, 자식=2, 손자=3\n• `CONNECT_BY_ISLEAF`: 말단(자식 없음)=1, 아니면 0\n• `SYS_CONNECT_BY_PATH(col, \'/\')`: 루트부터 현재까지 경로 문자열\n• `ORDER SIBLINGS BY`: 트리 계층을 깨뜨리지 않고 **형제 노드끼리만** 정렬!'
            },
            glossary: [
              {
                term: 'PRIOR 연산자 (Oracle CONNECT BY)',
                easy: '계층 전개 시 "직전 단계(이전 행)에서 읽은 값"을 가리키는 단항 연산자입니다.',
                analogy: '가계도에서 `PRIOR 내이름 = 아버지이름`이면 내 자식을 찾으러 내려가고(순방향), `내이름 = PRIOR 아버지이름`이면 내 조상을 찾으러 올라갑니다(역방향).',
                examTip: '계층형 쿼리의 실행 순서는 `START WITH → CONNECT BY (트리 전개) → WHERE (최종 필터)` 순이므로 WHERE 조건은 전개 후 적용됩니다.'
              },
              {
                term: 'Recursive CTE (WITH RECURSIVE)',
                easy: 'ANSI 표준 재귀 쿼리로, 시작점(Anchor Member)과 자기 자신을 참조하는 재귀부(Recursive Member)를 `UNION ALL`로 연결합니다.',
                analogy: '첫 번째 도미노(Anchor)를 세우고, "앞 도미노가 쓰러지면 다음 도미노를 쓰러뜨려라(Recursive)" 규칙을 반복 실행하는 구조입니다.',
                examTip: '무한 루프(Cycle) 발생 시 Oracle은 `CONNECT BY NOCYCLE`과 `CONNECT_BY_ISCYCLE`로 차단합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '순방향(Top→Down): CONNECT BY PRIOR 자식키(PK) = 부모참조키(FK)' },
              { type: 'add', text: '역방향(Bottom→Up): CONNECT BY 자식키(PK) = PRIOR 부모참조키(FK)' },
              { type: 'mod', text: '형제 정렬은 일반 ORDER BY가 아니라 반드시 ORDER SIBLINGS BY 사용' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 2과목 2장 — 계층형 질의와 셀프 조인',
            hud: [
              { label: '순방향(↓)', value: 'PRIOR emp_id = mgr_id', level: 'good' },
              { label: '역방향(↑)', value: 'emp_id = PRIOR mgr_id', level: 'warn' },
              { label: '형제 정렬', value: 'ORDER SIBLINGS BY', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'lv1', x: 265, y: 36, w: 285, h: 86, tone: 'violet', pulse: true, title: 'LEVEL 1 (Root): 사장 (emp=1, mgr=NULL)', sub: 'START WITH mgr_id IS NULL', badge: 'ROOT', badgeTone: 'violet', lines: ['• PATH: /사장   |   ISLEAF = 0'] },
                { id: 'lv2a', x: 60, y: 162, w: 295, h: 92, tone: 'blue', title: 'LEVEL 2: 본부장 A (emp=2, mgr=1)', sub: 'PRIOR emp(1) = mgr(1) 매칭', badge: 'LEVEL 2', badgeTone: 'blue', lines: ['• PATH: /사장/본부장A   |   ISLEAF = 0'] },
                { id: 'lv2b', x: 465, y: 162, w: 295, h: 92, tone: 'blue', title: 'LEVEL 2: 본부장 B (emp=3, mgr=1)', sub: 'ORDER SIBLINGS BY로 A·B 정렬', badge: 'LEVEL 2', badgeTone: 'blue', lines: ['• PATH: /사장/본부장B   |   ISLEAF = 1 (말단)'] },
                { id: 'lv3a', x: 24, y: 296, w: 365, h: 95, tone: 'green', title: 'LEVEL 3 (Leaf): 팀장 (emp=4, mgr=2)', sub: 'CONNECT_BY_ISLEAF = 1', badge: '순방향 종착', badgeTone: 'green', lines: ['• PATH: /사장/본부장A/팀장', '• 순방향: PRIOR emp_id = mgr_id (↓)'] },
                { id: 'rev', x: 430, y: 296, w: 362, h: 95, tone: 'amber', title: '역방향 전개 (Bottom → Up)', sub: 'START WITH emp_id = 4', badge: '역방향 공식', badgeTone: 'amber', lines: ['• CONNECT BY emp_id = PRIOR mgr_id (↑)', '• 탐색 순서: 팀장(1) → 본부장A(2) → 사장(3)'] }
              ],
              wires: [
                { id: 'tr1', d: 'M 365 122 L 210 162', style: 'ok', label: 'PRIOR=1', labelX: 270, labelY: 136 },
                { id: 'tr2', d: 'M 450 122 L 610 162', style: 'ok', label: 'PRIOR=1', labelX: 545, labelY: 136 },
                { id: 'tr3', d: 'M 207 254 L 207 296', style: 'ok', label: 'PRIOR=2', labelX: 242, labelY: 278 }
              ],
              packets: [
                { wire: 'tr1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'tr2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'tr3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-2-4-window-functions',
        unit: '2-4',
        title: '윈도우 함수(OVER · PARTITION BY · ROWS/RANGE 프레임) 완벽 정복',
        subtitle: '행 수를 줄이지 않고 순위·전후행 비교·이동평균·누적합을 한 방에 구하는 SQLP 실기 최고 무기',
        tags: [
          { text: '실기 1순위', tone: 'violet' },
          { text: '윈도우 함수', tone: 'mint' }
        ],
        goals: [
          'GROUP BY(행 축소) vs 윈도우 함수(원본 행 유지 + 그룹 계산)의 결정적 차이 이해',
          '순위(RANK/DENSE_RANK/ROW_NUMBER), 행순서(FIRST_VALUE/LAG/LEAD), 비율(RATIO_TO_REPORT/PERCENT_RANK/NTILE) 구분',
          '윈도우 프레임 ROWS(물리 행 수) vs RANGE(논리 값 범위 · 동점자 묶음)의 누적합 차이 완벽 마스터'
        ],
        legend: [
          { kind: 'data', label: '파티션 내 윈도우 이동' },
          { kind: 'ok', label: 'ROWS (행 단위 정확 제어)' },
          { kind: 'warn', label: 'RANGE (동점자 합산 기본값!)' }
        ],
        steps: [
          {
            short: '순위 · 행순서 · 비율 함수',
            badge: '실기 필수 무기',
            badgeTone: 'blue',
            title: 'GROUP BY는 행을 뭉개지만, 윈도우 함수는 원본 행을 그대로 살린 채 옆에 분석 결과를 붙입니다',
            body: '<p><span class="term">윈도우 함수(Window Function)</span>는 <code>함수() OVER (PARTITION BY ... ORDER BY ... ROWS/RANGE ...)</code> 문법으로 작성합니다. 테이블을 셀프 조인하지 않고도 단 한 번의 스캔으로 부서 내 순위, 직전 월 대비 증감, 비율 등을 계산할 수 있어 <b>SQLP 실기 1유형의 핵심 무기</b>입니다.</p><p>순위 함수 3총사는 동점자(예: 100, 100, 90) 처리가 다릅니다: <code>RANK()</code>는 <b>1, 1, 3</b>(공동 순위만큼 건너뜀), <code>DENSE_RANK()</code>는 <b>1, 1, 2</b>(안 건너뜀), <code>ROW_NUMBER()</code>는 <b>1, 2, 3</b>(무조건 고유 번호)입니다. 행 이동은 <code>LAG(col, 1)</code>(이전 행)과 <code>LEAD(col, 1)</code>(다음 행)을 씁니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 단골 주의: 윈도우 함수는 WHERE 절에 못 씁니다!',
              text: '윈도우 함수는 논리 실행 순서상 `SELECT` 단계(5단계)에서 평가되므로 `WHERE ROW_NUMBER() OVER(...) <= 3`은 문법 오류입니다! 반드시 **인라인 뷰(FROM 서브쿼리)**로 감싼 뒤 바깥 `WHERE rn <= 3`으로 걸러내야 합니다.'
            },
            glossary: [
              {
                term: 'RANK / DENSE_RANK / ROW_NUMBER',
                easy: '동점 데이터에 순위를 매기는 3가지 방식으로, 각각 "건너뜀(1,1,3)", "이어짐(1,1,2)", "중복없이 고유(1,2,3)"입니다.',
                analogy: '올림픽 공동 금메달 2명 뒤 선수를 동메달(3위)로 주는 게 `RANK`, 은메달(2위)로 주는 게 `DENSE_RANK`, 추첨으로 1·2·3번 부여가 `ROW_NUMBER`입니다.',
                examTip: '그룹별 Top-1 추출 실기 문제에서 동점자를 모두 뽑으려면 `RANK() = 1`, 무조건 1건만 뽑으려면 `ROW_NUMBER() = 1`을 씁니다.'
              },
              {
                term: 'LAG / LEAD 함수',
                easy: '현재 행을 기준으로 파티션 내에서 N칸 앞(이전 행: `LAG`) 또는 N칸 뒤(다음 행: `LEAD`)의 컬럼 값을 가져오는 함수입니다.',
                analogy: '줄 서 있는 상태에서 내 바로 앞사람(LAG)이나 뒷사람(LEAD)의 키를 물어봐서 내 키와 차이를 계산하는 것입니다.',
                examTip: '`LAG(sal, 1, 0)`처럼 3번째 인자에 기본값(0)을 주면 첫 번째 행의 NULL을 깔끔하게 처리할 수 있습니다.'
              },
              {
                term: 'PERCENT_RANK vs CUME_DIST vs NTILE',
                easy: '`PERCENT_RANK`는 (순위-1)/(행수-1)로 0~1 사이(첫 행=0), `CUME_DIST`는 현재 이하 누적비율(0초과~1), `NTILE(4)`는 4등분 버킷 번호입니다.',
                analogy: '시험 등수에서 상위 퍼센트 위치는 `PERCENT_RANK`, 내 점수 이하 누적 비율은 `CUME_DIST`, 1~4등급 나누기는 `NTILE(4)`입니다.',
                examTip: 'SQL Server에는 없는 `RATIO_TO_REPORT`는 파티션 총합 대비 현재 행의 비율(`sal / SUM(sal)`)이며 ORDER BY와 함께 못 씁니다.'
              }
            ],
            changes: [
              { type: 'add', text: '순위(RANK/DENSE_RANK/ROW_NUMBER) · 행순서(LAG/LEAD/FIRST_VALUE/LAST_VALUE)' },
              { type: 'add', text: '윈도우 결과 필터링은 반드시 인라인 뷰로 감싼 외부 WHERE에서 수행' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 2과목 2장 — 윈도우 함수(Window Function)',
            hud: [
              { label: '동점(100,100,90)', value: 'RANK 1,1,3 / DENSE 1,1,2', level: 'good' },
              { label: '전후 행 비교', value: 'LAG(이전) · LEAD(다음)', level: 'good' },
              { label: 'WHERE 사용', value: '불가 (인라인 뷰 필수)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'in', x: 24, y: 45, w: 220, h: 340, tone: 'sand', title: '입력 파티션 (영업팀)', sub: 'ORDER BY 매출 DESC', badge: '4 ROWS', badgeTone: 'amber', lines: ['• 행1: 김철수 | 500만', '• 행2: 이영희 | 500만', '• 행3: 박민수 | 300만', '• 행4: 최지훈 | 100만', '──────────────────', '• 원본 4행 그대로 유지!', '• 셀프 조인 없이 1-Pass'] },
                { id: 'rk', x: 286, y: 45, w: 235, h: 155, tone: 'blue', pulse: true, title: '순위 함수 3종 비교', sub: '동점자(500만) 처리 차이', badge: 'RANKING', badgeTone: 'blue', lines: ['• RANK()       : 1, 1, 3, 4', '• DENSE_RANK() : 1, 1, 2, 3', '• ROW_NUMBER() : 1, 2, 3, 4', '• NTILE(2)     : 1, 1, 2, 2'] },
                { id: 'lg', x: 560, y: 45, w: 232, h: 155, tone: 'violet', title: '행순서 함수 (LAG/LEAD)', sub: '전후 행 값 즉시 참조', badge: 'OFFSET', badgeTone: 'violet', lines: ['• LAG(매출, 1, 0):', '  0, 500, 500, 300', '• LEAD(매출, 1):', '  500, 300, 100, NULL'] },
                { id: 'rt', x: 286, y: 235, w: 506, h: 150, tone: 'green', title: '비율 함수 비교 (4행 기준, 500/500/300/100)', sub: '2과목 단골 계산 공식', badge: 'RATIO', badgeTone: 'green', lines: ['• RATIO_TO_REPORT(매출): 500/1400, 500/1400, 300/1400, 100/1400 (합계=1)', '• PERCENT_RANK(): (RANK-1)/(N-1) → 0, 0, 2/3(0.67), 3/3(1.0)  [항상 0 시작]', '• CUME_DIST()   : (현재 이하 건수)/N → 2/4(0.5), 2/4(0.5), 3/4(0.75), 4/4(1.0)'] }
              ],
              wires: [
                { id: 'wf1', d: 'M 244 122 L 286 122', style: 'ok' },
                { id: 'wf2', d: 'M 521 122 L 560 122', style: 'normal' },
                { id: 'wf3', d: 'M 244 310 L 286 310', style: 'ok' }
              ],
              packets: [
                { wire: 'wf1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'wf3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '윈도우 프레임 (ROWS vs RANGE)',
            badge: '2과목·실기 킬러',
            badgeTone: 'red',
            title: 'ORDER BY만 쓰고 프레임을 생략하면 기본값은 RANGE입니다 — 동점자가 한꺼번에 더해집니다!',
            body: '<p><code>SUM(amt) OVER (ORDER BY dt)</code>처럼 <code>OVER</code> 안에 <code>ORDER BY</code>를 쓰면서 프레임 절을 생략하면, DBMS 기본값은 <span class="term">RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW</span>입니다.</p><p>여기서 결정적 함정이 터집니다! <b>ROWS</b>는 물리적인 행 번호 기준이라 동점 행도 1행씩 따로 누적하지만, <b>RANGE</b>는 <code>ORDER BY</code> 컬럼의 <b>논리적 값 기준</b>이라 <b>값이 같은 동점 행들을 하나의 덩어리로 묶어 한꺼번에 합산</b>합니다. 또한 <code>LAST_VALUE</code>를 파티션 끝값으로 쓰려면 반드시 <code>ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING</code>을 명시해야 합니다!</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'LAST_VALUE의 배신 (SQLP 초단골 함정)',
              text: '`LAST_VALUE(sal) OVER (PARTITION BY dept ORDER BY sal)`만 쓰면 기본 프레임 끝이 `CURRENT ROW`라서 파티션 최댓값이 아니라 **그냥 자기 자신(현재 행)의 급여**가 나옵니다! 파티션 전체 끝값을 보려면 끝 경계를 `UNBOUNDED FOLLOWING`으로 늘려야 합니다.'
            },
            glossary: [
              {
                term: 'ROWS 프레임 (물리적 행 범위)',
                easy: '현재 행을 기준으로 앞뒤 정확히 몇 개의 행(예: `ROWS BETWEEN 2 PRECEDING AND CURRENT ROW` = 최근 3행 이동평균)을 창문에 담을지 지정합니다.',
                analogy: '줄 선 사람들 중 "내 앞 2명부터 나까지 딱 3명"의 점수를 세는 방식입니다.',
                examTip: '동점자가 있어도 1행씩 순차 누적합을 구하려면 반드시 `ROWS UNBOUNDED PRECEDING`을 명시해야 합니다.'
              },
              {
                term: 'RANGE 프레임 (논리적 값 범위 · 기본값)',
                easy: 'ORDER BY 컬럼의 "값"을 기준으로 범위를 지정하며(예: `RANGE BETWEEN 50 PRECEDING AND 50 FOLLOWING`), 동점 값은 항상 같은 범위에 묶입니다.',
                analogy: '"내 점수 -50점부터 +50점 사이에 들어오는 모든 사람"을 묶어 계산하는 방식입니다. 동점자는 당연히 모두 포함됩니다.',
                examTip: '`ORDER BY`가 있는 윈도우 함수에서 프레임 생략 시 기본값은 `RANGE BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW`입니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'ROWS: 물리 행 개수 기준 (동점 행 개별 누적 · N행 이동평균에 필수)' },
              { type: 'add', text: 'RANGE: 논리 값 기준 (기본값 · 동점 행 동시 합산 · 숫자/날짜 범위 이동합)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 2과목 2장 — WINDOWING 절(ROWS vs RANGE)',
            hud: [
              { label: '프레임 생략 기본값', value: 'RANGE UNBOUNDED PRECEDING', level: 'warn' },
              { label: 'ROWS 누적(100,100)', value: '100 → 200 (1행씩)', level: 'good' },
              { label: 'RANGE 누적(100,100)', value: '200 → 200 (동점 묶음!)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'd0', x: 24, y: 45, w: 225, h: 190, tone: 'sand', title: '정렬 데이터 (동점 존재)', sub: 'ORDER BY sal ASC', badge: 'INPUT', badgeTone: 'amber', lines: ['• 행1: sal = 100', '• 행2: sal = 100  (동점!)', '• 행3: sal = 200', '• 행4: sal = 300'] },
                { id: 'r_ok', x: 288, y: 45, w: 235, h: 190, tone: 'green', pulse: true, title: 'ROWS 누적합 (물리 행)', sub: 'ROWS UNBOUNDED PRECEDING', badge: '1행씩 누적', badgeTone: 'green', lines: ['• 행1: 100', '• 행2: 100 + 100 = 200', '• 행3: 200 + 200 = 400', '• 행4: 400 + 300 = 700'] },
                { id: 'rg_w', x: 560, y: 45, w: 232, h: 190, tone: 'red', pulse: 'bad', title: 'RANGE 누적합 (기본값!)', sub: '프레임 생략 시 자동 적용', badge: '동점 동시 합산', badgeTone: 'red', lines: ['• 행1: 100 + 100 = 200 (!)', '• 행2: 100 + 100 = 200 (!)', '• 행3: 200 + 200 = 400', '• 행4: 400 + 300 = 700'] },
                { id: 'key', x: 24, y: 268, w: 768, h: 122, tone: 'blue', title: '실기 빈출 윈도우 프레임 3대 패턴', sub: '그대로 외워 쓰는 공식', badge: 'PATTERNS', badgeTone: 'blue', lines: ['• 3일 이동평균: `AVG(amt) OVER (ORDER BY dt ROWS BETWEEN 2 PRECEDING AND CURRENT ROW)`', '• 정확한 순차 누적합: `SUM(amt) OVER (PARTITION BY id ORDER BY dt ROWS UNBOUNDED PRECEDING)`', '• 파티션 진짜 끝값: `LAST_VALUE(x) OVER (PARTITION BY id ORDER BY dt ROWS BETWEEN UNBOUNDED PRECEDING AND UNBOUNDED FOLLOWING)`'] }
              ],
              wires: [
                { id: 'fr1', d: 'M 249 140 L 288 140', style: 'ok', label: 'ROWS', labelX: 268, labelY: 126 },
                { id: 'fr2', d: 'M 523 140 L 560 140', style: 'bad', label: 'vs RANGE', labelX: 542, labelY: 126 }
              ],
              packets: [
                { wire: 'fr1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'fr2', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'sqlp-m3',
    code: 'Stage 3',
    title: '[3과목 기초] B-Tree 인덱스 구조와 스캔 원리',
    color: '#16a34a',
    lessons: [
      {
        id: 'sqlp-3-1-btree-rowid',
        unit: '3-1',
        title: 'B-Tree 인덱스 구조(Root·Branch·Leaf)와 테이블 랜덤 액세스(ROWID)',
        subtitle: '수천만 건에서 단 3~4블록만에 데이터를 찾는 수직 탐색과, 인덱스가 느려지는 진짜 범인인 ROWID 랜덤 I/O',
        tags: [
          { text: '3과목 핵심', tone: 'mint' },
          { text: 'B-Tree', tone: 'blue' }
        ],
        goals: [
          'B-Tree(Balanced Tree)의 Root · Branch · Leaf 블록 구조와 양방향 연결리스트(Double Linked List) 이해',
          '수직적 탐색(스캔 시작점 찾기)과 수평적 탐색(리프 블록 순차 스캔)의 역할 분리 파악',
          '리프 블록의 ROWID를 들고 테이블을 찾아가는 랜덤 액세스 비용과 커버링 인덱스(Covering Index) 원리 습득'
        ],
        legend: [
          { kind: 'meta', label: '수직적 탐색 (Root→Leaf)' },
          { kind: 'ok', label: '수평적 탐색 (Leaf 스캔)' },
          { kind: 'warn', label: 'ROWID 테이블 랜덤 액세스' }
        ],
        steps: [
          {
            short: 'B-Tree 수직 · 수평 탐색',
            badge: '인덱스 해부',
            badgeTone: 'blue',
            title: '수직 탐색으로 "시작점" 딱 1곳을 찾고, 리프 블록을 옆으로 훑는 수평 탐색으로 데이터를 모읍니다',
            body: '<p>DBMS의 표준 인덱스인 <span class="term">B-Tree(Balanced Tree)</span>는 책 맨 뒤의 "찾아보기(색인)"와 똑같이 <b>키 컬럼 값으로 정렬된 트리</b>입니다. 최상단 <b>Root</b> → 중간 이정표 <b>Branch</b> → 실제 키 값과 <code>ROWID</code>가 정렬된 최하단 <b>Leaf 블록</b>으로 구성되며, 모든 리프 블록까지의 깊이(Height, 보통 3~4)가 항상 같습니다.</p><p>인덱스 탐색은 두 단계입니다. ① <span class="term">수직적 탐색</span>: Root에서 조건을 만족하는 <b>첫 번째 레코드</b>를 찾아 Leaf까지 내려갑니다(단 3~4블록!). ② <span class="term">수평적 탐색</span>: Leaf 블록끼리 앞뒤 포인터(양방향 연결리스트)로 이어져 있으므로 조건이 끝날 때까지 옆으로 훑으며 <code>ROWID</code>를 수집합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 국어사전에서 "사과" 찾기',
              text: '사전 표지(Root)에서 "ㅅ" 목차를 펴고(Branch) "사과"가 시작되는 첫 페이지를 찾는 것이 **수직적 탐색**입니다. 그다음 "사과~"로 시작하는 단어들을 다음 페이지로 넘기며 쭉 읽는 것이 **수평적 탐색**입니다.'
            },
            glossary: [
              {
                term: 'B-Tree 인덱스 (Balanced Tree)',
                easy: '루트에서 어떤 리프 블록까지 내려가든 깊이(Height)가 항상 동일하게 균형 잡힌 정렬 트리 인덱스입니다.',
                analogy: '수천만 권의 책이 있어도 3~4번의 층/구역/서가 안내판만 거치면 정확히 책 위치를 찾아가는 도서관 분류표입니다.',
                examTip: 'B-Tree의 B는 Binary(이진)가 아니라 **Balanced(균형)**입니다! 수천만 건 테이블도 보통 Height가 3~4에 불과합니다.'
              },
              {
                term: '수직적 탐색 vs 수평적 탐색',
                easy: '수직적 탐색은 조건에 맞는 첫 번째 리프 엔트리를 찾는 과정(스캔 시작점)이고, 수평적 탐색은 리프 블록을 좌우로 이동하며 데이터를 읽는 과정입니다.',
                analogy: '지하철 노선도에서 출발역(수직)을 찾은 뒤, 목적지역까지 역을 하나씩 따라가는(수평) 과정입니다.',
                examTip: '인덱스 튜닝의 핵심은 수직 탐색(고정 3~4블록)이 아니라 **수평 탐색량(리프 스캔 범위)과 테이블 랜덤 I/O**를 줄이는 것입니다!'
              },
              {
                term: 'ROWID (행 물리 주소)',
                easy: '테이블의 특정 행이 어느 데이터파일의 몇 번 블록 몇 번째 슬롯에 있는지 가리키는 물리적 주소(포인터)입니다.',
                analogy: '색인표 단어 옆에 적힌 "342쪽 5번째 줄"이라는 정확한 위치 좌표입니다.',
                examTip: '리프 블록에는 [인덱스 키 컬럼 값 + ROWID]만 들어 있으므로, 인덱스에 없는 컬럼을 SELECT하려면 반드시 ROWID로 테이블을 방문해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '수직 탐색: Root → Branch → Leaf (Height = 보통 3~4블록 고정 비용)' },
              { type: 'add', text: '수평 탐색: Leaf 양방향 포인터를 따라 조건 종료 시점까지 순차 스캔' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 2.1 인덱스 구조 및 탐색',
            hud: [
              { label: '트리 깊이(Height)', value: '보통 3~4블록 (균형)', level: 'good' },
              { label: '리프 연결', value: '양방향 리스트 (ASC/DESC)', level: 'good' },
              { label: '핵심 비용', value: '수평 스캔량 + 랜덤 I/O', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'rt', x: 280, y: 34, w: 260, h: 72, tone: 'violet', pulse: true, title: 'Root Block (Height 1)', sub: '[ A~M → Branch1 ]  [ N~Z → Branch2 ]', badge: 'ROOT', badgeTone: 'violet' },
                { id: 'br1', x: 100, y: 138, w: 260, h: 76, tone: 'blue', title: 'Branch Block #1 (Height 2)', sub: '[ A~F → L1 ]  [ G~M → L2 ]', badge: 'BRANCH', badgeTone: 'blue' },
                { id: 'br2', x: 460, y: 138, w: 260, h: 76, tone: 'neutral', faded: true, title: 'Branch Block #2 (Height 2)', sub: '[ N~S → L3 ]  [ T~Z → L4 ]', badge: 'SKIP', badgeTone: 'amber' },
                { id: 'lf1', x: 24, y: 256, w: 235, h: 130, tone: 'green', pulse: true, title: 'Leaf Block #1 (정렬)', sub: '수직 탐색 도착지 (시작점)', badge: 'LEAF #1', badgeTone: 'green', lines: ['• Kim | ROWID #104', '• Kim | ROWID #512', '• Lee | ROWID #029'] },
                { id: 'lf2', x: 292, y: 256, w: 235, h: 130, tone: 'green', title: 'Leaf Block #2 (정렬)', sub: '수평 탐색 계속 → 조건 종료', badge: 'LEAF #2', badgeTone: 'green', lines: ['• Lee | ROWID #881', '• Park | ROWID #305 (Stop!)', '• 양방향 포인터로 연결'] },
                { id: 'lf3', x: 560, y: 256, w: 232, h: 130, tone: 'neutral', faded: true, title: 'Leaf Block #3..N', sub: '스캔하지 않음 (범위 밖)', badge: 'UNREAD', badgeTone: 'amber', lines: ['• Song | ROWID #710', '• Yoon | ROWID #902', '• 수평 탐색 불필요'] }
              ],
              wires: [
                { id: 'bt1', d: 'M 365 106 L 230 138', style: 'normal', label: '수직(1)', labelX: 280, labelY: 118 },
                { id: 'bt2', d: 'M 455 106 L 590 138', style: 'muted' },
                { id: 'bt3', d: 'M 200 214 L 140 256', style: 'normal', label: '수직(2)', labelX: 145, labelY: 234 },
                { id: 'bt4', d: 'M 259 321 L 292 321', style: 'ok', label: '수평→', labelX: 275, labelY: 308 },
                { id: 'bt5', d: 'M 527 321 L 560 321', style: 'muted' }
              ],
              packets: [
                { wire: 'bt1', kind: 'meta', count: 1, speed: 0.45 },
                { wire: 'bt3', kind: 'meta', count: 1, speed: 0.45 },
                { wire: 'bt4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '테이블 랜덤 액세스 & 커버링 인덱스',
            badge: '튜닝 핵심 원리',
            badgeTone: 'amber',
            title: '인덱스를 탔는데도 느린 진짜 이유 90%는 "ROWID 테이블 랜덤 액세스" 때문입니다!',
            body: '<p>초보자들은 실행계획에 <code>INDEX RANGE SCAN</code>이 뜨면 무조건 빠르다고 착각합니다. 하지만 인덱스 리프 블록에서 10만 건의 ROWID를 얻은 뒤, 인덱스에 없는 컬럼(예: 주소·전화번호)을 읽으려 테이블 블록을 10만 번이나 건너뛰며 <span class="term">Single Block 랜덤 액세스</span>를 하면 Table Full Scan보다 10배 이상 느려집니다!</p><p>이 랜덤 액세스를 0번으로 만드는 궁극의 해법이 <span class="term">커버링 인덱스(Covering Index)</span>입니다. 쿼리에서 필요한 <b>모든 컬럼(WHERE + SELECT)을 인덱스에 포함</b>시키면 테이블을 아예 방문하지 않고(<code>TABLE ACCESS BY INDEX ROWID</code> 오퍼레이션 자체가 사라짐) 인덱스 리프만 읽고 초고속으로 종료됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '테이블 랜덤 액세스 감소 3대 전략 (SQLP 단골)',
              text: '1) **인덱스 컬럼 추가**로 테이블 필터링으로 버려지는 랜덤 액세스 제거\n2) **커버링 인덱스**(Include/복합 컬럼)로 테이블 액세스 자체를 0회로 소멸\n3) **IOT(Index-Organized Table) / 클러스터** 또는 대량 조회 시 **Table Full Scan** 전환'
            },
            glossary: [
              {
                term: '테이블 랜덤 액세스 (Table Access by Index ROWID)',
                easy: '인덱스 리프에서 얻은 ROWID 주소를 들고 실제 테이블 블록을 하나씩 건너뛰며(Single Block I/O) 찾아가는 작업입니다.',
                analogy: '책 뒤 색인에서 찾은 "12쪽, 405쪽, 88쪽, 319쪽"을 일일이 뒤적이며 왔다 갔다 펼치는 무거운 작업입니다.',
                examTip: '인덱스 스캔 자체는 가볍지만, 그 뒤에 따라붙는 `TABLE ACCESS BY INDEX ROWID`가 SQL 튜닝 병목의 주범입니다.'
              },
              {
                term: '커버링 인덱스 (Covering Index)',
                easy: 'SQL의 WHERE·JOIN·ORDER BY·SELECT 절에 쓰인 모든 컬럼을 인덱스가 다 품고 있어 테이블에 접근하지 않아도 되는 인덱스입니다.',
                analogy: '색인표에 페이지 번호뿐 아니라 내가 알고 싶었던 핵심 요약까지 다 적혀 있어서 본문을 아예 펼칠 필요가 없는 상태입니다.',
                examTip: '실행계획에서 `TABLE ACCESS BY INDEX ROWID` 줄이 아예 없다면 커버링 인덱스(Index Only Scan)가 성공한 것입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '인덱스에 없는 필터/조회 컬럼 때문에 수만 건 테이블 랜덤 I/O 발생' },
              { type: 'add', text: '핵심 필터·조회 컬럼을 인덱스에 추가(커버링 인덱스) → 테이블 액세스 0회 달성' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 3.1 테이블 액세스 최소화',
            hud: [
              { label: '일반 인덱스 스캔', value: '리프 + ROWID 랜덤 I/O', level: 'warn' },
              { label: '커버링 인덱스', value: '테이블 액세스 0회!', level: 'good' },
              { label: '주의사항', value: '인덱스 과도 비대화(DML부하)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'l1', x: 24, y: 45, w: 235, h: 155, tone: 'amber', title: '일반 인덱스 (dept_id)', sub: 'SELECT sal WHERE dept_id=10', badge: 'ROWID 추적', badgeTone: 'amber', lines: ['• 리프: [10 | #104], [10 | #892]', '• sal 컬럼이 인덱스에 없음!', '• 매 행마다 테이블 블록 점프'] },
                { id: 't1', x: 350, y: 45, w: 440, h: 155, tone: 'red', pulse: 'bad', title: '테이블 블록 (랜덤 I/O 폭발)', sub: 'TABLE ACCESS BY INDEX ROWID', badge: '50,000 RANDOM I/O', badgeTone: 'red', lines: ['• Block #104 읽기 → Block #892 읽기 → Block #019 읽기 ...', '• 조건(sal > 5000) 안 맞는 행도 테이블까지 와서 버림!', '• Single Block I/O 폭증 → 응답 시간 수 초 지연'] },
                { id: 'l2', x: 24, y: 235, w: 345, h: 155, tone: 'green', pulse: true, title: '커버링 인덱스 (dept_id, sal)', sub: 'SELECT sal WHERE dept_id=10 AND sal>5000', badge: 'INDEX ONLY', badgeTone: 'green', lines: ['• 리프 안에 dept_id와 sal 모두 존재!', '• 테이블 블록 방문 횟수 = 0회', '• 실행계획에서 TABLE ACCESS 줄 소멸'] },
                { id: 't2', x: 430, y: 235, w: 360, h: 155, tone: 'neutral', faded: true, title: '테이블 블록 (방문 안 함)', sub: '랜덤 액세스 완전 제거', badge: '0 I/O', badgeTone: 'green', lines: ['• 테이블 I/O 0블록 (100% 절감)', '• 단, 인덱스 컬럼을 무한정 늘리면', '  INSERT/UPDATE 성능 저하되므로 균형 필수'] }
              ],
              wires: [
                { id: 'ra1', d: 'M 259 122 L 350 122', style: 'bad', label: 'ROWID 점프', labelX: 304, labelY: 108 },
                { id: 'ra2', d: 'M 369 312 L 430 312', style: 'muted', label: '접근 불필요', labelX: 400, labelY: 298 }
              ],
              packets: [
                { wire: 'ra1', kind: 'bad', count: 3, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-3-2-index-scan-types',
        unit: '3-2',
        title: '인덱스 스캔 6종: Range·Full·Unique·Skip·Fast Full·Min/Max',
        subtitle: '실행계획에 등장하는 6가지 인덱스 스캔 오퍼레이션의 발동 조건과 I/O 성격 완전 비교',
        tags: [
          { text: '실행계획 핵심', tone: 'blue' },
          { text: '6대 스캔', tone: 'mint' }
        ],
        goals: [
          'Index Unique Scan, Index Range Scan, Index Full Scan의 발동 조건과 정렬 보장 여부 구분',
          '선두 컬럼이 조건에 없을 때 작동하는 Index Skip Scan의 원리와 유리 조건(선두 NDV 작을 때) 이해',
          'Multiblock I/O를 쓰는 Index Fast Full Scan과 단 1회 수직 탐색으로 끝나는 Index Range Scan (Min/Max) 파악'
        ],
        legend: [
          { kind: 'ok', label: '고속 핀포인트 / Multiblock' },
          { kind: 'warn', label: '전체 리프 Single Block 스캔' },
          { kind: 'meta', label: '선두 컬럼 건너뛰기(Skip)' }
        ],
        steps: [
          {
            short: 'Unique · Range · Full Scan',
            badge: '기본 3종',
            badgeTone: 'blue',
            title: '선두 컬럼 조건이 있으면 Range/Unique, 없으면 리프 처음부터 끝까지 훑는 Full Scan입니다',
            body: '<p><b>1. Index Unique Scan</b>: <code>UNIQUE</code> 인덱스의 모든 구성 컬럼을 <b>등치(`=`)</b> 조건으로 조회할 때 발동합니다. 수직 탐색 1번으로 정확히 최대 1건만 찾고 수평 탐색 없이 끝나는 가장 빠른 스캔입니다.</p><p><b>2. Index Range Scan</b>: B-Tree의 가장 흔하고 표준적인 방식으로, <b>인덱스 선두 컬럼</b>이 가공 없이 조건절에 있을 때 필요한 구간만 수평 탐색합니다. <b>3. Index Full Scan</b>: 선두 컬럼 조건이 없어 리프 블록 처음부터 끝까지 <b>Single Block I/O</b>로 쭉 읽습니다. 테이블 전체보다 인덱스 크기가 훨씬 작거나 <b>정렬 순서(ORDER BY)</b>를 그대로 활용(소트 생략)할 때 유리합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험 단골: Unique 인덱스라도 범위 조건이면 Range Scan!',
              text: 'PK(Unique 인덱스)라도 `WHERE emp_id >= 100`처럼 범위 조건이거나, 복합 PK `(a, b)` 중 선두 `a = 1`만 조건으로 주면 Unique Scan이 아니라 **Index Range Scan**으로 동작합니다!'
            },
            glossary: [
              {
                term: 'Index Unique Scan',
                easy: 'Unique/PK 인덱스의 전체 키 컬럼을 `=` 조건으로 찾을 때 수직 탐색만으로 단 1건을 찾아 즉시 끝내는 스캔입니다.',
                analogy: '아파트 동·호수(유일 주소)를 정확히 알고 우편함 딱 1칸만 열어보는 방식입니다.',
                examTip: '수평적 탐색을 하지 않으므로 리프 블록 1개만 읽고 종료되는 최강의 스캔입니다.'
              },
              {
                term: 'Index Full Scan',
                easy: '수직 탐색으로 맨 왼쪽 첫 번째 리프 블록으로 내려간 뒤, 리프 블록 전체를 끝까지 Single Block I/O로 순차 탐색하는 방식입니다.',
                analogy: '책 본문(500쪽)을 다 읽는 대신 얇은 색인표(20쪽) 전체를 가나다순으로 처음부터 끝까지 훑는 것입니다.',
                examTip: 'Single Block I/O이지만 **인덱스 키 순서대로 정렬된 결과**를 보장하므로 `ORDER BY` 소트 생략 및 Top-N 부분범위처리에 매우 유용합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Unique Scan: Unique 인덱스 전 컬럼 `=` 조건 → 수직 탐색만(최대 1건)' },
              { type: 'add', text: 'Range Scan: 선두 컬럼 조건 존재 → 시작~종료 구간 수평 스캔(정렬 보장)' },
              { type: 'add', text: 'Full Scan: 리프 전체 Single Block 스캔(정렬 보장 · 병렬 불가)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 2.3 인덱스 스캔 효율화 / Oracle SQL Tuning Guide',
            hud: [
              { label: 'Unique Scan', value: '수직만 · 최대 1건', level: 'good' },
              { label: 'Range Scan', value: '선두 컬럼 필수 · 정렬 OK', level: 'good' },
              { label: 'Full Scan', value: 'Single I/O · 정렬 OK', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'u1', x: 24, y: 50, w: 235, h: 205, tone: 'green', pulse: true, title: '1. Index Unique Scan', sub: 'PK/UK 전 컬럼 `=` 조건', badge: '최고속', badgeTone: 'green', lines: ['• 수직 탐색 1회 → 끝!', '• 수평 탐색 0회', '• 결과: 0건 또는 1건', '• I/O: Single Block', '• 예: WHERE pk = 1001'] },
                { id: 'r1', x: 292, y: 50, w: 235, h: 205, tone: 'blue', pulse: true, title: '2. Index Range Scan', sub: '선두 컬럼 조건 존재', badge: '표준 스캔', badgeTone: 'blue', lines: ['• 수직(시작점) + 수평(구간)', '• 정렬 순서 자동 보장', '• I/O: Single Block', '• 예: WHERE dept = 10', '• 범위·비유니크 `=` 모두 해당'] },
                { id: 'f1', x: 560, y: 50, w: 232, h: 205, tone: 'amber', title: '3. Index Full Scan', sub: '리프 처음~끝 순차 스캔', badge: '정렬 보장', badgeTone: 'amber', lines: ['• 선두 컬럼 조건 부재 시', '• I/O: Single Block (주의)', '• 정렬 순서 보장 → NOSORT', '• 소량 추출 + ROWNUM 시', '  Table Full Scan보다 유리'] },
                { id: 'sum', x: 24, y: 285, w: 768, h: 102, tone: 'sand', title: '기본 3종 핵심 공통점: 모두 Single Block I/O + 인덱스 키 순서 정렬 보장!', sub: '다음 스텝의 Index Fast Full Scan과 반드시 비교 암기하세요', badge: 'KEY COMPARE', badgeTone: 'blue', lines: ['• Unique / Range / Full Scan은 모두 리프의 논리적 연결리스트를 따라가므로 정렬(ORDER BY) 생략 가능!', '• 반면 병렬 스캔(Parallel)과 Multiblock I/O는 논리 포인터를 무시하는 Fast Full Scan에서만 가능합니다.'] }
              ],
              wires: [
                { id: 'sc1', d: 'M 259 152 L 292 152', style: 'ok' },
                { id: 'sc2', d: 'M 527 152 L 560 152', style: 'warn' }
              ],
              packets: [
                { wire: 'sc1', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'sc2', kind: 'warn', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: 'Skip · Fast Full · Min/Max Scan',
            badge: '심화 3종',
            badgeTone: 'violet',
            title: '선두가 없어도 건너뛰는 Skip, 멀티블록으로 휩쓰는 Fast Full, 한 방에 끝나는 Min/Max!',
            body: '<p><b>4. Index Skip Scan</b>: 결합 인덱스 <code>(성별, 연봉)</code>에서 선두 <code>성별</code> 조건 없이 <code>연봉 = 8000</code>만 조회할 때, 옵티마이저가 성별의 고유값(남/여)별로 루트/브랜치에서 <b>건너뛰며(Skip) Range Scan을 2번</b> 수행하는 기술입니다. 선두 컬럼의 <b>Distinct Value(NDV)가 매우 적고</b> 후행 컬럼 선택도가 좋을 때 빛을 발합니다.</p><p><b>5. Index Fast Full Scan</b>: 인덱스 세그먼트 전체를 물리적 순서대로 <span class="term">Multiblock I/O</span>로 휩쓰는 초고속 스캔입니다(힌트: <code>INDEX_FFS</code>). 대신 <b>정렬 순서가 깨지며</b>, 쿼리의 모든 컬럼이 인덱스에 있을 때(NOT NULL 보장)만 가능합니다. <b>6. Index Range Scan (Min/Max)</b>: <code>MAX/MIN</code> 조회 시 리프의 맨 오른쪽/왼쪽 끝 1블록만 수직 탐색해 즉시 끝납니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'SQLP 3과목 최빈출 비교: Index Full Scan vs Index Fast Full Scan',
              text: '• **Index Full Scan**: Single Block I/O / **결과 정렬 보장(O)** / 병렬 불가(X) / 테이블 액세스 가능(O)\n• **Index Fast Full Scan**: **Multiblock I/O** / **결과 정렬 미보장(X)** / **병렬 처리 가능(O)** / 반드시 **인덱스 내 컬럼만으로 처리(테이블 액세스 X)**!'
            },
            glossary: [
              {
                term: 'Index Skip Scan (힌트: INDEX_SS)',
                easy: '결합 인덱스의 선두 컬럼이 조건절에 빠졌을 때, 선두 컬럼의 고유값(예: 남/여)을 내부적으로 대입해 중간 리프를 건너뛰며 탐색하는 방식입니다.',
                analogy: '성별·이름순 명부에서 "김철수"를 찾을 때, 남자 파트와 여자 파트의 "김" 페이지 딱 2곳만 펼쳐보고 나머지는 건너뛰는 기법입니다.',
                examTip: '선두 컬럼의 고유값 수(NDV)가 적고(예: 성별 2개, 지점코드 5개) 후행 컬럼의 고유값이 많을 때만 효율적입니다.'
              },
              {
                term: 'Index Fast Full Scan (힌트: INDEX_FFS)',
                easy: '인덱스의 트리 구조와 리프 연결리스트를 무시하고 디스크에 저장된 물리 순서대로 Multiblock I/O로 통째로 읽는 초고속 스캔입니다.',
                analogy: '색인표를 가나다순 포인터대로 따라가지 않고, 그냥 색인 뭉치를 통째로 스캐너에 넣고 한 번에 훑어 `COUNT(*)`를 세는 방식입니다.',
                examTip: '정렬이 보장되지 않으므로 `ORDER BY`가 있으면 소트가 발생하며, `NOT NULL` 컬럼이 인덱스에 포함되어야 `COUNT(*)` 등에 활용됩니다.'
              },
              {
                term: 'Index Range Scan (Min/Max)',
                easy: '인덱스가 이미 정렬된 점을 이용해 `MIN()`은 맨 왼쪽 리프 첫 행, `MAX()`는 맨 오른쪽 리프 끝 행만 수직 탐색해 3~4블록만에 끝내는 기법입니다.',
                analogy: '키 순으로 줄 선 10만 명 중 제일 큰 사람을 찾을 때 전원에게 묻지 않고 맨 끝사람 1명만 확인하는 것입니다.',
                examTip: '`SELECT MIN(a), MAX(a)`처럼 한 SQL에 MIN과 MAX를 동시에 쓰면 Min/Max 최적화 대신 Index Full/FFS로 풀릴 수 있습니다!'
              }
            ],
            changes: [
              { type: 'add', text: 'Skip Scan: 선두 NDV 소수 + 후행 조건 존재 시 중간 리프 건너뛰기' },
              { type: 'add', text: 'Fast Full Scan: Multiblock I/O · 병렬 가능 · 정렬 X · 인덱스 단독 처리' },
              { type: 'add', text: 'Min/Max Scan: 리프 양 끝단 1건만 수직 탐색 (단, MAX/MIN 단독 사용 시)' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 2.3 — 6가지 인덱스 스캔 방식 비교',
            hud: [
              { label: 'Skip Scan', value: '선두 NDV 작을 때 유리', level: 'good' },
              { label: 'Fast Full Scan', value: 'Multiblock · 병렬O · 정렬X', level: 'warn' },
              { label: 'Min/Max Scan', value: '수직 1회(3~4블록) 종료', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ss', x: 24, y: 45, w: 235, h: 215, tone: 'violet', title: '4. Index Skip Scan', sub: 'INDEX(성별, 연봉) → 연봉만 조건', badge: 'INDEX_SS', badgeTone: 'violet', lines: ['• [남] 파티션 → 연봉=8000 탐색', '• [여] 파티션 → 연봉=8000 탐색', '• 중간 불필요 리프 블록 Skip!', '• 선두 NDV 적을 때 최강', '  (성별 2개, 상태코드 3개)'] },
                { id: 'ffs', x: 292, y: 45, w: 235, h: 215, tone: 'green', pulse: true, title: '5. Index Fast Full Scan', sub: '리프 물리 순서 통째 스캔', badge: 'MULTIBLOCK', badgeTone: 'green', lines: ['• Multiblock I/O (초고속)', '• 병렬 처리(Parallel) 가능', '• 정렬 순서 미보장 (주의!)', '• 테이블 액세스 불가', '• 모든 필요 컬럼 인덱스 내 존재'] },
                { id: 'mm', x: 560, y: 45, w: 232, h: 215, tone: 'blue', title: '6. Min/Max Scan', sub: 'SELECT MAX(sal) FROM emp', badge: '3~4 BLOCKS', badgeTone: 'blue', lines: ['• Root → 우측 끝 Leaf 직행', '• 맨 끝 1건 읽고 즉시 종료', '• First Row Stopkey 작동', '• 단, 조건 컬럼 + MAX 컬럼이', '  인덱스 선두 구성 일치 필수'] },
                { id: 'cmp', x: 24, y: 292, w: 768, h: 98, tone: 'amber', title: '시험장 단골 함정: Full Scan vs Fast Full Scan 4대 비교표', sub: '표 한 줄로 100% 구분', badge: 'MUST KNOW', badgeTone: 'red', lines: ['• Index Full Scan      : Single Block I/O  |  정렬 보장 O  |  병렬 X  |  테이블 랜덤 액세스 가능 O', '• Index Fast Full Scan : Multiblock I/O    |  정렬 보장 X  |  병렬 O  |  테이블 액세스 불가 (인덱스 내 완결)'] }
              ],
              wires: [
                { id: 'sp1', d: 'M 259 152 L 292 152', style: 'normal' },
                { id: 'sp2', d: 'M 527 152 L 560 152', style: 'ok' }
              ],
              packets: [
                { wire: 'sp1', kind: 'meta', count: 1, speed: 0.42 },
                { wire: 'sp2', kind: 'ok', count: 1, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-3-3-index-traps',
        unit: '3-3',
        title: '인덱스를 못 타는 7대 함정: 컬럼 가공·묵시적 형변환·부정형·LIKE',
        subtitle: '인덱스를 만들어 두고도 Table Full Scan이나 Index Full Scan으로 추락시키는 실무 최악의 작성 실수들',
        tags: [
          { text: '튜닝 필수', tone: 'violet' },
          { text: '인덱스 함정', tone: 'sand' }
        ],
        goals: [
          '좌변 인덱스 컬럼 가공(함수·연산·SUBSTR)이 왜 Index Range Scan을 깨뜨리는지 원리 이해',
          '문자 컬럼에 숫자를 비교할 때 발생하는 묵시적 형변환(TO_NUMBER) 장애와 에러 위험 파악',
          '부정형(!=, NOT IN), 중간 일치 LIKE(%값), IS NULL, OR 조건을 인덱스 친화적 SQL로 리팩토링하는 공식 습득'
        ],
        legend: [
          { kind: 'bad', label: '인덱스 무력화 (Full Scan)' },
          { kind: 'ok', label: 'Range Scan 정상 복구' },
          { kind: 'meta', label: '우변 이동 / FBI 해결' }
        ],
        steps: [
          {
            short: '컬럼 가공 · 묵시적 형변환 · OR',
            badge: '함정 1~3',
            badgeTone: 'red',
            title: '인덱스 컬럼(좌변)에 손을 대는 순간 정렬이 깨져 Range Scan 시작점을 못 찾습니다!',
            body: '<p>인덱스는 <b>원본 컬럼 값 그대로</b> 정렬되어 있습니다. 따라서 <code>WHERE SUBSTR(ord_dt, 1, 6) = \'202501\'</code>이나 <code>WHERE sal * 12 = 6000</code>처럼 <b>인덱스 컬럼(좌변)을 가공</b>하면 수직 탐색 시작점을 찾을 수 없어 Index Range Scan이 불가능해집니다. 반드시 <code>WHERE ord_dt LIKE \'202501%\'</code> 또는 <code>WHERE sal = 6000 / 12</code>처럼 <b>우변(상수 쪽)을 가공</b>해야 합니다.</p><p>더 무서운 함정은 <span class="term">묵시적 형변환</span>입니다. 문자형 인덱스 컬럼 <code>cust_no(VARCHAR2)</code>에 숫자 <code>WHERE cust_no = 10023</code>을 비교하면, Oracle은 문자보다 <b>숫자를 우선</b>하여 내부적으로 <code>WHERE TO_NUMBER(cust_no) = 10023</code>으로 좌변을 가공해 버립니다! 인덱스도 깨지고 문자가 섞인 행이 있으면 에러까지 터집니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '형변환 우선순위 암기 & OR-Expansion',
              text: '1) Oracle에서 `문자 vs 숫자` 비교 시 **문자가 숫자로 변환**(`TO_NUMBER(문자컬럼)`)되어 문자 컬럼 인덱스가 깨집니다. 단, `LIKE` 연산자는 무조건 **문자 비교**이므로 숫자 컬럼에 `num_col LIKE \'10%\'`를 쓰면 숫자 컬럼이 `TO_CHAR`로 가공되어 인덱스가 깨집니다!\n2) `WHERE A = 1 OR B = 2`는 단일 인덱스로 Range Scan 불가 → 옵티마이저가 `USE_CONCAT / OR_EXPAND`로 `UNION ALL` 분기하거나, 직접 `UNION ALL`로 분리합니다.'
            },
            glossary: [
              {
                term: '인덱스 컬럼 가공 (좌변 가공)',
                easy: 'WHERE 절에서 인덱스가 걸린 컬럼에 함수(`NVL`, `TO_CHAR`, `SUBSTR`)나 사칙연산(`+`, `*`)을 직접 씌워 인덱스 정렬 순서를 무력화하는 실수입니다.',
                analogy: '가나다순으로 정리된 사전에서 "두 번째 글자가 \'과\'인 단어"를 찾으려니 처음부터 끝까지 다 뒤져야 하는 상황입니다.',
                examTip: '가공은 항상 우변(비교 값/바인드 변수 쪽)으로 옮기고, 불가피하면 함수 기반 인덱스(FBI)를 검토합니다.'
              },
              {
                term: '묵시적 형변환 (Implicit Type Conversion)',
                easy: '개발자가 서로 다른 데이터 타입(예: VARCHAR2 컬럼 = NUMBER 상수)을 비교할 때 DBMS가 몰래 변환 함수를 씌워 처리하는 동작입니다.',
                analogy: '신분증 번호("00123")를 숫자로 비교했더니 DB가 모든 신분증 번호에 몰래 `TO_NUMBER()`를 씌워 색인이 망가지는 현상입니다.',
                examTip: '실행계획의 Predicate Information에 `filter(TO_NUMBER("CUST_NO")=10023)`가 보이면 100% 묵시적 형변환 장애입니다!'
              }
            ],
            changes: [
              { type: 'del', text: '좌변 가공: SUBSTR(dt,1,6)=\'202501\' · sal*12=6000 · cust_no(문자)=100' },
              { type: 'add', text: '우변 변환: dt BETWEEN \'20250101\' AND \'20250131\' · sal=6000/12 · cust_no=\'100\'' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 2.2 인덱스 기본 사용법 (인덱스 컬럼 가공)',
            hud: [
              { label: '원칙', value: '좌변 원본 유지 · 우변 가공', level: 'good' },
              { label: '문자 vs 숫자', value: '문자 → TO_NUMBER 변환!', level: 'bad' },
              { label: 'LIKE + 숫자컬럼', value: '숫자 → TO_CHAR 변환!', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'bad1', x: 24, y: 45, w: 355, h: 155, tone: 'red', pulse: 'bad', title: 'X 인덱스 파괴 SQL (좌변 가공)', sub: 'Table Full Scan 또는 Index Full Scan 추락', badge: 'FULL SCAN', badgeTone: 'red', lines: ['• WHERE SUBSTR(ord_dt, 1, 6) = \'202501\'', '• WHERE sal * 1.1 >= 5500', '• WHERE cust_no = 10023  (VARCHAR2 컬럼!)', '  → 내부 변환: TO_NUMBER(cust_no) = 10023'] },
                { id: 'ok1', x: 435, y: 45, w: 355, h: 155, tone: 'green', pulse: true, title: 'O 인덱스 정상 SQL (원본 유지)', sub: 'Index Range Scan 초고속 진입', badge: 'RANGE SCAN', badgeTone: 'green', lines: ['• WHERE ord_dt BETWEEN \'20250101\' AND \'20250131\'', '• WHERE sal >= 5500 / 1.1', '• WHERE cust_no = \'10023\' (타입 일치!)', '  → 수직 탐색으로 시작점 즉시 적중'] },
                { id: 'orbox', x: 24, y: 238, w: 766, h: 150, tone: 'amber', title: '함정 3: 서로 다른 컬럼 OR 조건과 OR-Expansion 튜닝', sub: 'WHERE tel = :1 OR email = :2  (각각 별도 인덱스 존재 시)', badge: 'OR EXPANSION', badgeTone: 'amber', lines: ['• 일반 OR 조건 → 단일 인덱스로 둘 다 못 찾음 → Table Full Scan 발생!', '• 해결 1 (옵티마이저 힌트): `/*+ USE_CONCAT */` 또는 최신 `/*+ OR_EXPAND */`', '• 해결 2 (수동 SQL 변환): tel 인덱스 조회 `UNION ALL` email 인덱스 조회 (단, 중복 방지를 위해 `AND LNNVL(tel = :1)` 추가!)'] }
              ],
              wires: [
                { id: 'trp1', d: 'M 379 122 L 435 122', style: 'ok', label: '튜닝', labelX: 407, labelY: 108 }
              ],
              packets: [
                { wire: 'trp1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '부정형 · LIKE % · IS NULL · FBI',
            badge: '함정 4~7',
            badgeTone: 'violet',
            title: '부정형(!=), 중간 일치(%값), 단일 컬럼 NULL은 리프에서 범위를 못 자릅니다',
            body: '<p><b>4. 부정형 비교(`!=`, `<>`, `NOT IN`)</b>: "A가 아닌 모든 값"은 리프 블록 앞뒤 전체에 흩어져 있어 시작·종료점을 잡지 못합니다. 코드값이 몇 개 안 되면 긍정형 <code>IN (\'B\', \'C\')</code>으로 바꾸거나 소수 코드만 걸러냅니다. <b>5. 중간 일치 <code>LIKE \'%삼성%\'</code></b>: 앞 글자를 모르므로 Range Scan 불가! 반드시 전방 일치 <code>LIKE \'삼성%\'</code>만 Range Scan이 됩니다.</p><p><b>6. <code>IS NULL</code> 조건</b>: Oracle B-Tree 인덱스는 <b>구성 컬럼 전체가 NULL인 행은 인덱스에 아예 저장하지 않습니다!</b> 따라서 단일 컬럼 인덱스에 <code>WHERE col IS NULL</code>은 인덱스를 못 탑니다(단, 결합 인덱스에서 다른 컬럼이 NOT NULL이면 저장되므로 인덱스 사용 가능!). <b>7. 불가피한 가공</b>은 <span class="term">함수 기반 인덱스(FBI)</span>로 해결합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'Oracle B-Tree의 NULL 저장 규칙 (SQLP 3과목 단골!)',
              text: 'Oracle B-Tree는 **모든 인덱스 컬럼이 NULL인 행만 제외**합니다. 따라서 `CREATE INDEX idx ON emp(comm, 1)`처럼 상수 `1`을 결합하거나, 결합 인덱스 `(dept_id, comm)`에서 `dept_id`가 NOT NULL이면 `comm IS NULL` 행도 인덱스에 저장되어 `IS NULL` 조건으로 Range Scan이 가능합니다!'
            },
            glossary: [
              {
                term: '함수 기반 인덱스 (FBI: Function-Based Index)',
                easy: '`CREATE INDEX idx ON emp(UPPER(ename))`처럼 가공된 수식 결과 자체를 미리 계산해 정렬 저장해 두는 인덱스입니다.',
                analogy: '영문 이름 사전을 만들 때 아예 모든 이름을 대문자로 통일해 색인표를 미리 인쇄해 두는 방식입니다.',
                examTip: 'FBI를 타려면 SQL 조건절에 인덱스 생성 시 적은 것과 **완전히 동일한 수식**(`UPPER(ename) = \'KIM\'`)을 써야 합니다.'
              },
              {
                term: '전방 일치 vs 중간 일치 LIKE',
                easy: '`LIKE \'ABC%\'`는 앞부분이 고정되어 시작점~끝점을 자르는 Range Scan이 가능하지만, `LIKE \'%ABC%\'`는 처음부터 끝까지 뒤져야 합니다.',
                analogy: '국어사전에서 "한*"로 시작하는 단어는 한 번에 찾지만, "*한*"이 중간에 들어간 단어는 사전 전체를 다 읽어야 합니다.',
                examTip: '중간 일치 검색이 잦은 대용량 텍스트는 B-Tree가 아닌 전문 검색 인덱스(Full-Text / Elasticsearch)를 고려해야 합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '부정형(!=) · 중간 LIKE(%값) · 단일 컬럼 IS NULL → Range Scan 불가' },
              { type: 'add', text: '긍정형 IN 전환 · 전방 LIKE(값%) · 결합 인덱스/상수 결합 NULL 처리 · FBI 도입' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA 《국가공인 SQL 전문가 가이드》 3과목 2장 — 인덱스 사용이 불가능한 경우와 FBI',
            hud: [
              { label: 'LIKE 패턴', value: '\'값%\' OK / \'%값\' 불가', level: 'warn' },
              { label: 'Oracle NULL', value: '전 컬럼 NULL만 미저장', level: 'good' },
              { label: '불가피 가공', value: '함수 기반 인덱스(FBI)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't4', x: 24, y: 45, w: 235, h: 155, tone: 'red', title: '4. 부정형 비교 (!=, NOT IN)', sub: '리프 앞뒤에 산재 → 범위 불가', badge: 'NO RANGE', badgeTone: 'red', lines: ['• X: WHERE status != \'DONE\'', '• O: WHERE status IN (\'WAIT\',\'RUN\')', '• 코드 소수면 긍정형 전환'] },
                { id: 't5', x: 292, y: 45, w: 235, h: 155, tone: 'red', title: '5. 중간 일치 LIKE', sub: '앞 글자 불명 → 시작점 불가', badge: 'NO RANGE', badgeTone: 'red', lines: ['• X: WHERE name LIKE \'%서울%\'', '• O: WHERE name LIKE \'서울%\'', '• 뒤 `%`만 Range Scan 허용'] },
                { id: 't6', x: 560, y: 45, w: 232, h: 155, tone: 'amber', title: '6. Oracle IS NULL 규칙', sub: '전 컬럼 NULL은 리프에 없음', badge: 'ORACLE RULE', badgeTone: 'amber', lines: ['• 단일 idx(comm) + IS NULL → X', '• 결합 idx(dept, comm) → O!', '• 팁: idx(comm, 1) 상수 결합'] },
                { id: 'fbi', x: 24, y: 238, w: 768, h: 150, tone: 'green', pulse: true, title: '7. 불가피한 가공 해법: 함수 기반 인덱스 (FBI) & 비트맵 인덱스 참고', sub: '가공 결과 자체를 B-Tree 리프에 정렬 저장', badge: 'SOLUTION', badgeTone: 'green', lines: ['• CREATE INDEX idx_emp_upper ON emp (UPPER(ename));', '• SELECT * FROM emp WHERE UPPER(ename) = \'SMITH\';  → Index Range Scan 성공!', '• 주의: 대량 DML 시 함수 재계산 부하가 있으며, 조건절 수식이 인덱스 정의식과 글자 하나까지 일치해야 동작'] }
              ],
              wires: [
                { id: 't7w', d: 'M 409 200 L 409 238', style: 'ok', label: '해결 전략', labelX: 446, labelY: 222 }
              ],
              packets: [
                { wire: 't7w', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'sqlp-3-4-composite-cf',
        unit: '3-4',
        title: '결합 인덱스 컬럼 순서 결정 공식 & 클러스터링 팩터(CF)',
        subtitle: 'SQLP 3과목과 실기 2유형의 절대 핵심 — "등치(=) 선행 · 범위 후행" 공식과 물리 정렬도(CF)',
        tags: [
          { text: '실기 최빈출', tone: 'violet' },
          { text: '인덱스 설계', tone: 'mint' }
        ],
        goals: [
          '인덱스 액세스 조건(스캔 범위 축소)과 인덱스 필터 조건(읽고 나서 버림)의 결정적 차이 이해',
          '결합 인덱스 컬럼 순서 3대 공식(① 필수 조건 ② 등치 `=` 선행 · 범위 `BETWEEN/LIKE/>` 후행 ③ 소트 생략) 마스터',
          '클러스터링 팩터(Clustering Factor)의 정의(좋을 때 ≈ 블록 수, 나쁠 때 ≈ 행 수)와 랜덤 I/O 폭발 원리 파악'
        ],
        legend: [
          { kind: 'ok', label: '액세스 조건 (스캔 범위 축소)' },
          { kind: 'bad', label: '필터 조건 (읽고 버리는 낭비)' },
          { kind: 'warn', label: 'CF 악화 (랜덤 I/O 급증)' }
        ],
        steps: [
          {
            short: '결합 인덱스 순서 공식',
            badge: '실기 필수 공식',
            badgeTone: 'blue',
            title: '등치(=) 조건 컬럼을 앞에, 범위(BETWEEN · > · LIKE) 조건 컬럼을 뒤에 세워야 스캔량이 1/100로 줍니다!',
            body: '<p>결합 인덱스에서 가장 중요한 구분은 <span class="term">인덱스 액세스 조건</span>(리프 블록 스캔의 시작과 끝을 딱 잘라주는 조건)과 <span class="term">인덱스 필터 조건</span>(일단 리프를 다 읽은 뒤 조건 안 맞는 걸 버리는 조건)입니다.</p><p>만약 <code>WHERE 주문일자 BETWEEN \'20250101\' AND \'20250131\' AND 상품코드 = \'P100\'</code> 쿼리에 인덱스를 <code>(주문일자, 상품코드)</code>로 만들면, 1월 전체 주문(100만 건)을 다 읽으면서 P100이 아닌 99만 건을 버립니다! 반대로 등치(`=`)를 앞에 둔 <b><code>(상품코드, 주문일자)</code></b>로 만들면 P100의 1월 구간 1만 건만 정확히 짚고 끝납니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '결합 인덱스 컬럼 순서 3대 황금 공식 (실기 2유형 필수)',
              text: '1순위: 조건절에 **항상 등장하는 필수 컬럼**을 앞으로\n2순위: **`=` (등치) 조건 컬럼을 앞**, **`BETWEEN / > / < / LIKE` (범위) 조건 컬럼을 뒤**로! (범위 조건이 나오는 순간 그 뒤 컬럼은 전부 액세스 조건 탈락 → 필터 조건 전락!)\n3순위: 등치 컬럼끼리는 **선택도(분포도)보다 재사용성**을 우선, 단 범위 조건 뒤 `ORDER BY` 정렬 생략이나 `IN-List Iterator` 활용까지 종합 설계!'
            },
            glossary: [
              {
                term: '인덱스 액세스 조건 vs 필터 조건',
                easy: '액세스 조건은 리프 블록 스캔 구간(시작점~종료점) 자체를 줄여주는 조건이고, 필터 조건은 스캔한 리프에서 걸러내는(읽고 버리는) 조건입니다.',
                analogy: '아파트 3동(액세스)만 방문해 101호만 찾는 것과, 1~10동 전체를 다 돌며 101호 빼고 다 지나치는 것(필터)의 차이입니다.',
                examTip: '선두부터 등치(`=`)로 이어지다 **최초로 만나는 범위 조건**까지만 액세스 조건이고, 그 뒤에 오는 모든 컬럼은 인덱스 필터 조건입니다!'
              },
              {
                term: 'IN-List Iterator (IN 조건의 반전)',
                easy: '`col IN (\'A\', \'B\')` 조건을 옵티마이저가 `col = \'A\' UNION ALL col = \'B\'`처럼 등치 수직 탐색 2번으로 풀어 처리하는 기법입니다.',
                analogy: '2개 동만 배달할 때 1~10동을 훑지 않고 A동 입구, B동 입구로 2번 점프하는 방식입니다.',
                examTip: 'IN 조건이 선두에 있어도 IN-List Iterator로 풀리면 후행 컬럼까지 액세스 조건으로 탈 수 있습니다(단, IN 항목 수가 적을 때 유리).'
              }
            ],
            changes: [
              { type: 'del', text: '(범위, 등치) 순서 → 범위 전체 리프 스캔 후 등치 필터링(99% 버림)' },
              { type: 'add', text: '(등치, 범위) 순서 → 양쪽 컬럼 모두 액세스 조건으로 스캔량 극소화' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 2.4 인덱스 설계 / K-DATA 《SQL 전문가 가이드》 3과목 2장',
            hud: [
              { label: '최적 순서', value: '등치(=) 앞 · 범위 뒤', level: 'good' },
              { label: '범위 뒤 컬럼', value: '필터 조건 전락 (낭비)', level: 'bad' },
              { label: '등치끼리 순서', value: '재사용성 · 정렬 생략 고려', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'bad_i', x: 24, y: 45, w: 360, h: 185, tone: 'red', pulse: 'bad', title: 'X 나쁜 인덱스: (주문일자, 상품코드)', sub: '범위(BETWEEN) 선행 → 99% 읽고 버림!', badge: '100만건 스캔', badgeTone: 'red', lines: ['• 01/01: P001(버림), P100(채택), P999(버림)', '• 01/02: P001(버림), P100(채택), P999(버림)', '• ... 01/31까지 1월 전체 리프 훑음!', '• 주문일자=액세스 / 상품코드=필터 전락'] },
                { id: 'ok_i', x: 430, y: 45, w: 360, h: 185, tone: 'green', pulse: true, title: 'O 좋은 인덱스: (상품코드, 주문일자)', sub: '등치(=) 선행 → 필요한 구간만 딱 절단!', badge: '1만건 스캔 (1/100)', badgeTone: 'green', lines: ['• P100 | 01/01 (스캔 시작!)', '• P100 | 01/02 ... P100 | 01/31 (스캔 종료!)', '• 버리는 리프 레코드 = 0건 (효율 100%)', '• 상품코드=액세스 + 주문일자=액세스!'] },
                { id: 'rule', x: 24, y: 262, w: 766, h: 126, tone: 'blue', title: '결합 인덱스 액세스 조건 판별 규칙 (3과목 단골)', sub: 'WHERE A = 1 AND B BETWEEN 10 AND 20 AND C = 5  |  인덱스(A, B, C)', badge: 'ACCESS vs FILTER', badgeTone: 'blue', lines: ['• A (=) : 액세스 조건 (O)   |   B (BETWEEN) : 첫 범위 조건이므로 액세스 조건 (O)', '• C (=) : 앞에 범위 조건(B)이 가로막아 **인덱스 필터 조건(X)**으로 전락!', '• 개선안: 인덱스를 `(A, C, B)`로 바꾸면 A, C, B 세 컬럼 모두 액세스 조건으로 업그레이드!'] }
              ],
              wires: [
                { id: 'ci1', d: 'M 384 137 L 430 137', style: 'ok', label: '순서 변경', labelX: 407, labelY: 122 }
              ],
              packets: [
                { wire: 'ci1', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '클러스터링 팩터 (CF)',
            badge: '3과목 킬러 개념',
            badgeTone: 'violet',
            title: '클러스터링 팩터(CF)가 나쁘면 같은 1,000건을 읽어도 랜덤 I/O가 100배 폭발합니다!',
            body: '<p><span class="term">클러스터링 팩터(Clustering Factor, 군집도)</span>란 <b>"인덱스 리프 블록의 정렬 순서와 실제 테이블 블록에 데이터가 물리적으로 저장된 순서가 얼마나 일치하는가"</b>를 나타내는 옵티마이저 핵심 통계 지표입니다.</p><p>인덱스 순서대로 테이블을 읽을 때 직전 행과 <b>다른 테이블 블록</b>을 방문할 때마다 CF 숫자가 +1 됩니다. 정렬이 완벽하면(Good CF) <b>테이블 전체 블록 수</b>에 가까워져 블록당 100건씩 한 번에 읽고 끝납니다. 반대로 데이터가 뒤죽박죽 흩어져 있으면(Bad CF) <b>테이블 전체 행 수</b>에 육박하여, 1,000건을 읽으려 같은 블록을 수백 번 왔다 갔다 하는 최악의 랜덤 I/O가 터집니다!</p>',
            callout: {
              tone: 'tip',
              icon: '!',
              title: '시험장 1초 판별법: CF 범위 공식',
              text: '`테이블 총 블록 수 (최상)` ≤ **Clustering Factor** ≤ `테이블 총 행 수 (최악)`!\n예: 100만 행(1만 블록) 테이블에서 인덱스 A의 CF=10,200이면 초우량(인덱스 스캔 극유리), 인덱스 B의 CF=980,000이면 최악(옵티마이저가 인덱스를 버리고 Table Full Scan 선택)!'
            },
            glossary: [
              {
                term: '클러스터링 팩터 (Clustering Factor, CF)',
                easy: '인덱스 키 순서대로 테이블 행을 찾아갈 때 테이블 블록이 몇 번이나 바뀌는지(물리적 정렬 일치도) 센 통계 수치입니다.',
                analogy: '인덱스 순서대로 택배를 배달할 때, Good CF는 "1동 101→102→103호" 순서고, Bad CF는 "1동→9동→2동→8동" 왔다 갔다 뛰는 것입니다.',
                examTip: 'CF는 CBO 옵티마이저의 인덱스 비용 계산식에 직접 곱해지므로, CF가 나쁘면 옵티마이저가 인덱스를 외면하고 Full Scan을 택합니다.'
              },
              {
                term: '테이블 재구성 (Reorg) & IOT',
                easy: '특정 인덱스 순서대로 테이블 데이터를 물리적으로 다시 정렬 저장해 CF를 개선하는 작업입니다(단, 다른 인덱스의 CF는 나빠질 수 있음!).',
                analogy: '도서관 책을 "저자순"으로 다시 꽂으면 저자 검색은 초고속이 되지만, 대신 "출판연도순" 검색은 흩어지는 트레이드오프입니다.',
                examTip: '한 테이블에서 CF가 좋은 인덱스는 물리 정렬 구조상 보통 1개(예: 입력 순차 PK/일시 인덱스)뿐입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Good CF (≈ 테이블 블록 수): 인접 행이 같은 블록에 밀집 → 버퍼 핀닝(Pinning)으로 I/O 극소' },
              { type: 'del', text: 'Bad CF (≈ 테이블 행 수): 매 행마다 다른 블록 점프 → 랜덤 I/O 폭발 & 옵티마이저 Full Scan 유도' }
            ],
            paper: '<b>핵심 참고:</b> 조시형 (2018), 《친절한 SQL 튜닝》 Ch. 3.1.2 인덱스 클러스터링 팩터 / Oracle SQL Tuning Guide',
            hud: [
              { label: '최상 CF (Good)', value: '≈ 테이블 블록 수', level: 'good' },
              { label: '최악 CF (Bad)', value: '≈ 테이블 총 행 수', level: 'bad' },
              { label: '옵티마이저 영향', value: 'CF↑ → 인덱스 비용 폭등', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'gi', x: 24, y: 45, w: 362, h: 195, tone: 'green', pulse: true, title: 'Good CF (군집도 최상 · CF ≈ 블록 수)', sub: '인덱스 정렬 순서 == 테이블 물리 저장 순서', badge: '2 BLOCK I/O', badgeTone: 'green', lines: ['• 인덱스: [01/01] [01/02] [01/03] [01/04]', '• 테이블 Block #1: [01/01, 01/02]', '• 테이블 Block #2: [01/03, 01/04]', '• 4건 조회 시 단 2블록만 읽고 끝!', '• 버퍼 Pinning으로 래치 경합까지 최소화'] },
                { id: 'bi', x: 428, y: 45, w: 364, h: 195, tone: 'red', pulse: 'bad', title: 'Bad CF (군집도 최악 · CF ≈ 행 수)', sub: '인덱스 정렬 순서 ≠ 테이블 물리 저장 순서', badge: '4 BLOCK I/O (최악)', badgeTone: 'red', lines: ['• 인덱스: [A] [B] [C] [D] (고객명순)', '• A → Block #42  |  B → Block #07', '• C → Block #91  |  D → Block #42 (재방문!)', '• 매 행마다 다른 블록 점프 → 랜덤 I/O 폭증', '• CBO가 인덱스 포기 후 Full Scan 선택!'] },
                { id: 'cost', x: 24, y: 272, w: 768, h: 118, tone: 'violet', title: 'CBO 옵티마이저 인덱스 비용 핵심 공식 (Stage 5 연계)', sub: 'Cost = BLevel + (Leaf Blocks × 유효선택도) + (Clustering Factor × 테이블선택도)', badge: 'CBO FORMULA', badgeTone: 'violet', lines: ['• 100만 행(1만 블록) 중 1%(=1만 건) 조회 시:', '  - Good CF(10,000) → 예상 테이블 I/O = 10,000 × 0.01 = **100 블록** (인덱스 압승!)', '  - Bad  CF(900,000) → 예상 테이블 I/O = 900,000 × 0.01 = **9,000 블록** (Table Full Scan 압승!)'] }
              ],
              wires: [
                { id: 'cf1', d: 'M 386 142 L 428 142', style: 'warn', label: '비교', labelX: 407, labelY: 128 }
              ],
              packets: [
                { wire: 'cf1', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  }
];
