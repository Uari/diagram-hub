import type { CourseModule } from '@diagram-hub/shared';

export const daStage2_3: CourseModule[] = [
  {
    id: 'da-m2',
    code: 'Stage 2',
    title: '분석용 SQL 마스터',
    color: '#2563eb',
    lessons: [
      {
        id: 'da-2-1-join-fanout',
        unit: '2-1',
        title: 'JOIN·집계 함정과 Fan-out(중복 뻥튀기) 방어',
        subtitle: '주문 테이블과 주문상세·쿠폰 테이블을 그냥 JOIN했다가 매출이 3배 뻥튀기되는 실무 최다 사고 예방',
        tags: [
          { text: '분석 SQL', tone: 'blue' },
          { text: 'Fan-out 방어', tone: 'sand' }
        ],
        goals: [
          '1:N 또는 M:N JOIN 시 행 수가 곱해져 SUM/COUNT가 뻥튀기되는 Fan-out 원리 이해',
          'JOIN 전 CTE에서 그레인(Grain)을 1:1로 맞추는 사전 집계(Pre-Aggregation) 패턴 습득',
          'JOIN 전후 행 수(COUNT)와 키 유일성(COUNT DISTINCT)을 교차 검증하는 안전 습관 정착'
        ],
        legend: [
          { kind: 'bad', label: 'Fan-out 중복 뻥튀기' },
          { kind: 'data', label: 'CTE 사전 집계' },
          { kind: 'ok', label: '정확한 1:1 결합' }
        ],
        steps: [
          {
            short: '1:N JOIN Fan-out 사고',
            badge: '실무 최다 실수',
            badgeTone: 'red',
            title: '주문 1건에 상품이 3개 담기면, 주문 금액 5만 원이 15만 원으로 둔갑합니다',
            body: '<p>데이터 분석가가 현업 보고에서 가장 치명적으로 겪는 사고가 <span class="term">Fan-out(조인 증폭)</span>입니다. 예를 들어 <code>orders</code>(주문 1건당 1행, 결제액 50,000원)와 <code>order_items</code>(주문 1건당 상품 3행)를 그대로 <code>LEFT JOIN</code>한 뒤 <code>SUM(orders.total_amount)</code>를 치면 50,000원이 3번 더해져 <b>150,000원</b>이 됩니다.</p><p>여기에 쿠폰 사용 테이블(1:N)까지 또 JOIN하면 행 수가 <code>3 × 2 = 6배</code>로 불어나 매출 보고서가 완전히 붕괴합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'JOIN 직후 10초 안전 검산 공식',
              text: 'JOIN을 붙이기 전의 `COUNT(*)`와 붙인 뒤의 `COUNT(*)`를 비교하세요. 기준 테이블이 주문(order_id)인데 JOIN 후 행 수가 늘어났다면 100% Fan-out이 발생한 것입니다.'
            },
            glossary: [
              {
                term: 'Fan-out (조인 증폭 / 부채꼴 확산)',
                easy: '1개의 행이 다른 테이블의 여러 행과 매칭되면서 결과 행 수가 몇 배로 늘어나 합계(SUM)가 중복 계산되는 현상입니다.',
                analogy: '가족 대표(1명)의 연봉 5천만 원을 가족 구성원(4명) 명단에 그대로 JOIN해 합산하면 가구 소득이 2억으로 뻥튀기되는 것과 같습니다.',
                examTip: '`SUM(DISTINCT amount)`로 대충 막으면 서로 다른 주문이 우연히 같은 금액(예: 5만원)일 때 진짜 매출까지 날아가므로 절대 금지입니다.'
              },
              {
                term: '그레인 (Grain, 데이터 입도)',
                easy: '테이블의 "1개 행(Row)이 정확히 무엇을 의미하는가"를 정의하는 최소 단위입니다.',
                analogy: '`orders`의 그레인은 "주문 1건", `order_items`의 그레인은 "주문 내 상품 1개"입니다.',
                examTip: '두 테이블을 JOIN할 때는 반드시 양쪽의 그레인이 1:1인지 N:1인지 머릿속으로 먼저 확인해야 합니다.'
              },
              {
                term: '카디널리티 (Cardinality)',
                easy: '두 테이블이 조인 키로 연결될 때 1:1, 1:N, M:N 중 어떤 대응 관계를 갖는지를 뜻합니다.',
                analogy: '학생 1명과 학번은 1:1, 학생 1명과 수강 과목은 1:N 관계입니다.',
                examTip: '테이블 스키마 문서가 없다면 `COUNT(*) = COUNT(DISTINCT key)` 쿼리로 유일성을 직접 검증하세요.'
              }
            ],
            changes: [
              { type: 'del', text: 'orders(1) JOIN order_items(N) 상태에서 orders.amount 직접 SUM' },
              { type: 'add', text: 'JOIN 전후 행 수 비교 및 키 중복 여부(COUNT vs COUNT DISTINCT) 확인' }
            ],
            paper: '<b>참고 문헌:</b> Cathy Tanimura (2021), <i>SQL for Data Analysis</i>, O\'Reilly Media, Ch. 2–3',
            hud: [
              { label: '원본 결제액', value: '50,000원 (1건)', level: 'good' },
              { label: 'Fan-out 결과', value: '150,000원 (3배 오류!)', level: 'bad' },
              { label: '금지 처방', value: 'SUM(DISTINCT) 절대 금지', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ord', x: 24, y: 50, w: 205, h: 135, tone: 'blue', title: 'orders (1행 = 주문 1건)', sub: 'PK: order_id = #101', badge: '1 ROW', badgeTone: 'blue', lines: ['• order_id: 101', '• total_amt: 50,000원', '• user_id: U01'] },
                { id: 'itm', x: 24, y: 230, w: 205, h: 145, tone: 'violet', title: 'order_items (1행 = 상품)', sub: 'FK: order_id = #101 (3행)', badge: 'N ROWS (3)', badgeTone: 'violet', lines: ['• #101 | 셔츠   | 20,000원', '• #101 | 바지   | 20,000원', '• #101 | 양말   | 10,000원'] },
                { id: 'fan', x: 300, y: 110, w: 225, h: 195, tone: 'red', pulse: 'bad', title: '무방비 LEFT JOIN 결과', sub: '행 수 1 → 3으로 Fan-out 발생', badge: 'FAN-OUT ×3', badgeTone: 'red', lines: ['• #101 | 50,000원 | 셔츠', '• #101 | 50,000원 | 바지', '• #101 | 50,000원 | 양말', '→ SUM(total_amt) = 150,000원!'] },
                { id: 'err', x: 590, y: 110, w: 200, h: 195, tone: 'amber', title: '매출 리포트 대참사', sub: '실제 대비 300% 과대 집계', badge: 'CRITICAL BUG', badgeTone: 'red', lines: ['• 장바구니 품목 많을수록 왜곡', '• 객단가(AOV)도 3배 왜곡', '• SUM(DISTINCT) 쓰면 동액', '  타 주문까지 삭제되는 2차 버그'] }
              ],
              wires: [
                { id: 'j1', d: 'M 229 118 L 300 175', style: 'normal' },
                { id: 'j2', d: 'M 229 302 L 300 245', style: 'bad', label: '1:3 증폭', labelX: 264, labelY: 290 },
                { id: 'j3', d: 'M 525 208 L 590 208', style: 'bad', label: '중복 합산', labelX: 557, labelY: 194 }
              ],
              packets: [
                { wire: 'j1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'j2', kind: 'bad', count: 3, speed: 0.45 },
                { wire: 'j3', kind: 'bad', count: 3, speed: 0.4 }
              ]
            }
          },
          {
            short: '사전 집계 CTE & 정합성 검증',
            badge: '안전 SQL 패턴',
            badgeTone: 'green',
            title: 'JOIN하기 전에 CTE에서 같은 그레인(1:1)으로 먼저 접어 두면 Fan-out은 원천 차단됩니다',
            body: '<p>Fan-out을 완벽하게 막는 정석은 <span class="term">사전 집계(Pre-Aggregation) CTE</span>입니다. N쪽 테이블(<code>order_items</code>, <code>coupons</code>)을 먼저 <code>GROUP BY order_id</code>로 요약해 <b>"주문 1건당 1행"</b>으로 만든 뒤에 <code>orders</code>와 1:1 JOIN합니다.</p><p>예시: <code>WITH item_agg AS (SELECT order_id, COUNT(*) AS item_cnt FROM order_items GROUP BY 1) SELECT o.order_id, o.total_amt, COALESCE(i.item_cnt, 0) FROM orders o LEFT JOIN item_agg i ON o.order_id = i.order_id</code>. 또한 <code>LEFT JOIN</code> 우측 테이블 조건을 <code>WHERE</code>에 쓰면 <code>INNER JOIN</code>으로 바뀌므로 반드시 <code>ON</code>절에 써야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'LEFT JOIN + WHERE 함정 주의',
              text: '`LEFT JOIN coupons c ON o.id = c.order_id WHERE c.status = \'USED\'`를 쓰면 쿠폰을 안 쓴 주문(NULL)이 전부 날아갑니다! 쿠폰 미사용 주문도 살리려면 `AND c.status = \'USED\'`를 `ON` 절에 넣거나 CTE 안에서 먼저 필터링하세요.'
            },
            glossary: [
              {
                term: 'CTE (Common Table Expression, WITH절)',
                easy: '복잡한 쿼리를 읽기 쉬운 단계별 임시 테이블 블록(`WITH name AS (...)`)으로 쪼개어 작성하는 SQL 문법입니다.',
                analogy: '요리할 때 재료 손질(CTE 1) → 소스 배합(CTE 2) → 최종 플레이팅(SELECT)으로 공정을 나누어 깔끔하게 조리하는 것과 같습니다.',
                examTip: '중첩 서브쿼리 대신 CTE로 각 단계의 그레인을 주석으로 명시하면 리뷰·디버깅 속도가 3배 빨라집니다.'
              },
              {
                term: '사전 집계 (Pre-Aggregation)',
                easy: '여러 테이블을 JOIN하기 전에 N쪽 테이블을 미리 조인 키 단위로 GROUP BY해 1:1 관계로 축약하는 패턴입니다.',
                analogy: '각 반의 시험 점수표를 전교생 명부에 합치기 전에 먼저 "반별 평균"으로 1행씩 접어두는 것과 같습니다.',
                examTip: 'Fan-out 방지뿐 아니라 JOIN 전에 행 수를 크게 줄여 대용량 DW 쿼리 속도·비용도 함께 절감합니다.'
              },
              {
                term: 'COALESCE (NULL 안전 치환)',
                easy: '왼쪽부터 검사해 NULL이 아닌 첫 번째 값을 반환하는 함수로, LEFT JOIN 후 빈 값을 0으로 채울 때 필수입니다.',
                analogy: '쿠폰 미사용 주문의 할인액이 NULL이면 덧셈 결과 전체가 NULL이 되므로 `COALESCE(discount, 0)`으로 방어합니다.',
                examTip: '`AVG(col)`는 NULL을 분모에서 빼버리므로, 미구매 유저까지 평균 분모에 넣으려면 `COALESCE(col, 0)` 후 AVG해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'N쪽 테이블마다 CTE에서 GROUP BY key로 1:1 그레인 통일 후 JOIN' },
              { type: 'add', text: 'LEFT JOIN 필터는 CTE 내부 또는 ON 절에 배치, NULL은 COALESCE 처리' }
            ],
            paper: '<b>참고 문헌:</b> Cathy Tanimura (2021), <i>SQL for Data Analysis</i>, Ch. 3 (Preparing Data for Analysis)',
            hud: [
              { label: '조인 관계', value: '1:1 안전 결합 보장', level: 'good' },
              { label: '매출 정합성', value: '50,000원 (100% 일치)', level: 'good' },
              { label: 'NULL 방어', value: 'COALESCE · ON절 필터', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 45, w: 210, h: 145, tone: 'blue', title: 'orders (기준 테이블)', sub: '그레인: order_id (1행)', badge: 'BASE 1', badgeTone: 'blue', lines: ['• #101 | 50,000원', '• #102 | 30,000원', '• 총 2행 / 합계 80,000원'] },
                { id: 'c2', x: 24, y: 225, w: 210, h: 150, tone: 'violet', title: 'CTE: item_agg (사전 집계)', sub: 'GROUP BY order_id 적용', badge: 'PRE-AGG 1', badgeTone: 'violet', lines: ['• #101 | item_cnt=3', '• #102 | item_cnt=1', '• N행 → 1행으로 축약 완료'] },
                { id: 'join', x: 305, y: 120, w: 215, h: 175, tone: 'green', pulse: true, title: '안전한 1:1 LEFT JOIN', sub: 'ON o.order_id = i.order_id', badge: 'ZERO FAN-OUT', badgeTone: 'green', lines: ['• #101 | 50,000원 | 3개', '• #102 | 30,000원 | 1개', '• 행 수 2 → 2 (변동 0)', '• NULL → COALESCE(..., 0)'] },
                { id: 'ver', x: 585, y: 120, w: 205, h: 175, tone: 'green', title: '정합성 검증 통과', sub: 'QA 체크리스트 100% PASS', badge: 'VERIFIED', badgeTone: 'green', lines: ['• SUM(total_amt) = 80,000원', '• COUNT(*) = COUNT(DISTINCT)', '• BI 대시보드 안전 적재'] }
              ],
              wires: [
                { id: 's1', d: 'M 234 118 L 305 180', style: 'ok' },
                { id: 's2', d: 'M 234 300 L 305 235', style: 'ok', label: '1:1 정렬', labelX: 270, labelY: 286 },
                { id: 's3', d: 'M 520 208 L 585 208', style: 'ok', label: '검증 완료', labelX: 552, labelY: 194 }
              ],
              packets: [
                { wire: 's1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 's2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 's3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-2-2-window-functions',
        unit: '2-2',
        title: '윈도우 함수 마스터: ROW_NUMBER · LAG/LEAD · 이동평균',
        subtitle: 'GROUP BY로 행을 뭉개지 않고 순위, 전일 대비 증감, 누적합, 7일 이동평균을 단 한 번에 뽑는 무기',
        tags: [
          { text: '윈도우 함수', tone: 'blue' },
          { text: '핵심 SQL', tone: 'mint' }
        ],
        goals: [
          'GROUP BY 집계와 윈도우 함수 OVER(PARTITION BY ... ORDER BY ...)의 구조적 차이 이해',
          'ROW_NUMBER · RANK · DENSE_RANK를 활용한 중복 제거 및 유저별 첫 구매 추출 마스터',
          'LAG/LEAD와 ROWS BETWEEN 프레임으로 WoW 증감률·누적 매출·7일 이동평균 구현'
        ],
        legend: [
          { kind: 'data', label: '파티션 내 행 유지' },
          { kind: 'meta', label: '윈도우 프레임 이동' },
          { kind: 'ok', label: '파생 시계열 지표' }
        ],
        steps: [
          {
            short: 'OVER() & 순위 함수 3종',
            badge: '윈도우 핵심',
            badgeTone: 'blue',
            title: '행을 접어 없애는 GROUP BY와 달리, 윈도우 함수는 각 행의 디테일을 살린 채 통계를 붙입니다',
            body: '<p><span class="term">윈도우 함수(Window Function)</span>는 <code>함수() OVER (PARTITION BY 그룹 ORDER BY 정렬)</code> 문법으로 각 행을 유지하면서 그룹 내 순위·비중·이전 값을 옆 컬럼으로 계산해 붙입니다.</p><p>실무에서 가장 많이 쓰는 패턴은 <code>ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at) = 1</code>로 <b>유저별 첫 구매 주문만 뽑거나 중복 로그를 최신 1건만 남기고 제거</b>하는 것입니다. 동점 처리에 따라 <code>ROW_NUMBER(1,2,3)</code>, <code>RANK(1,1,3)</code>, <code>DENSE_RANK(1,1,2)</code>를 구분해 씁니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'WHERE절에 윈도우 함수를 못 쓰는 이유 (SQL 실행 순서)',
              text: 'SQL은 `FROM → WHERE → GROUP BY → SELECT(윈도우 함수) → ORDER BY` 순으로 실행됩니다. 따라서 `ROW_NUMBER() = 1`로 필터링하려면 CTE로 감싼 뒤 바깥 `WHERE`에서 거르거나, BigQuery/Snowflake의 `QUALIFY` 절을 사용하세요.'
            },
            glossary: [
              {
                term: 'PARTITION BY',
                easy: '윈도우 함수가 계산을 수행할 독립적인 칸막이(그룹)를 나누는 기준입니다.',
                analogy: '전교 등수가 아니라 "각 반(PARTITION BY class_id)" 안에서 따로 1등부터 줄 세우는 것과 같습니다.',
                examTip: '`PARTITION BY`를 비우고 `OVER ()`만 쓰면 테이블 전체를 하나의 창으로 묶어 전체 대비 매출 비중(`amt / SUM(amt) OVER()`)을 쉽게 구합니다.'
              },
              {
                term: 'ROW_NUMBER vs RANK vs DENSE_RANK',
                easy: '동점이 있을 때 ROW_NUMBER는 강제로 1,2,3 / RANK는 1,1,3(건너뜀) / DENSE_RANK는 1,1,2(안 건너뜀)를 부여합니다.',
                analogy: '올림픽 공동 금메달이 2명일 때 다음 선수가 동메달(3위)이면 RANK, 은메달(2위)이면 DENSE_RANK입니다.',
                examTip: '유저별 최신 1건 중복 제거에는 동점이 생겨도 정확히 1행만 뽑아주는 `ROW_NUMBER()`를 반드시 사용해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'OVER(PARTITION BY user_id ORDER BY ts)로 행 손실 없이 순위·비중 산출' },
              { type: 'add', text: 'CTE + WHERE rn = 1 (또는 QUALIFY)로 첫 구매·최신 스냅샷 추출' }
            ],
            paper: '<b>참고 문헌:</b> PostgreSQL / BigQuery Official Docs — Window Functions & Execution Order',
            hud: [
              { label: 'GROUP BY', value: '행 축소 (N행 → 1행)', level: 'neutral' },
              { label: 'WINDOW', value: '행 유지 (N행 → N행)', level: 'good' },
              { label: '중복 제거', value: 'ROW_NUMBER() = 1', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'raw', x: 24, y: 45, w: 220, h: 330, tone: 'blue', title: '원본 주문 테이블 (5행)', sub: '행의 디테일이 그대로 살아있음', badge: 'INPUT ROWS', badgeTone: 'blue', lines: ['• U1 | 01-01 | 20,000원', '• U1 | 01-05 | 35,000원', '• U1 | 01-10 | 15,000원', '• U2 | 01-02 | 50,000원', '• U2 | 01-08 | 50,000원'] },
                { id: 'part', x: 300, y: 45, w: 225, h: 155, tone: 'violet', pulse: true, title: 'PARTITION 1: user_id = U1', sub: 'ORDER BY order_date ASC', badge: 'WINDOW U1', badgeTone: 'violet', lines: ['• rn=1 | 01-01 | 첫 구매 (O)', '• rn=2 | 01-05 | 재구매', '• rn=3 | 01-10 | 재구매'] },
                { id: 'part2', x: 300, y: 220, w: 225, h: 155, tone: 'sand', title: 'PARTITION 2: user_id = U2', sub: '동액(50,000) 순위 비교', badge: 'WINDOW U2', badgeTone: 'amber', lines: ['• ROW_NUMBER: 1, 2 (유일)', '• RANK:       1, 1 (다음 3)', '• DENSE_RANK: 1, 1 (다음 2)'] },
                { id: 'out', x: 585, y: 115, w: 205, h: 190, tone: 'green', title: '실무 활용 결과', sub: 'CTE WHERE rn = 1 필터링', badge: 'DEDUP / FIRST', badgeTone: 'green', lines: ['• 유저별 첫 구매일 추출', '• 최초 유입 채널 매핑', '• 중복 적재 로그 최신 1건 유지', '• 셀프 조인 없이 1회 스캔'] }
              ],
              wires: [
                { id: 'w1', d: 'M 244 130 L 300 120', style: 'normal', label: '칸막이 U1', labelX: 272, labelY: 110 },
                { id: 'w2', d: 'M 244 290 L 300 295', style: 'normal', label: '칸막이 U2', labelX: 272, labelY: 280 },
                { id: 'w3', d: 'M 525 120 L 585 185', style: 'ok' },
                { id: 'w4', d: 'M 525 295 L 585 235', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'LAG/LEAD & 7일 이동평균',
            badge: '시계열 SQL',
            badgeTone: 'green',
            title: '셀프 조인 대신 LAG과 ROWS BETWEEN으로 전주 대비 증감과 추세선을 뽑습니다',
            body: '<p><span class="term">LAG(col, N)</span>은 현재 행 기준 <b>N행 이전 값</b>, <span class="term">LEAD(col, N)</span>는 <b>N행 이후 값</b>을 가져옵니다. 일별 매출 테이블에서 <code>(rev - LAG(rev, 7) OVER (ORDER BY dt)) / LAG(rev, 7) OVER (ORDER BY dt)</code> 한 줄이면 요일 효과를 제거한 전주 동요일 대비 증감률(WoW)이 즉시 나옵니다.</p><p>또한 주말·평일 들쑥날쑥한 노이즈를 매끈하게 펴려면 <code>AVG(rev) OVER (ORDER BY dt ROWS BETWEEN 6 PRECEDING AND CURRENT ROW)</code>로 <span class="term">7일 이동평균(7-Day Moving Average)</span>을 구합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'ROWS BETWEEN vs RANGE BETWEEN 함정',
              text: '중간에 매출이 0원이라 날짜 행 자체가 비어 있는 경우 `ROWS BETWEEN 6 PRECEDING`은 7일이 아니라 "데이터가 있는 이전 6개 행(예: 10일 전)"을 묶어 버립니다. 날짜 차원 테이블(Date Spine)과 LEFT JOIN해 빠진 날짜를 0으로 채운 뒤 이동평균을 계산하세요!'
            },
            glossary: [
              {
                term: 'LAG / LEAD',
                easy: '정렬된 순서에서 바로 앞(LAG)이나 바로 뒤(LEAD) 행의 컬럼 값을 현재 행으로 끌어오는 윈도우 함수입니다.',
                analogy: '가계부에서 오늘 지출 옆 칸에 어제 지출을 나란히 적어 증감액을 바로 빼보는 것과 같습니다.',
                examTip: '유저의 이전 구매일과 현재 구매일 차이를 구해 "재구매 주기(Inter-purchase Time)" 분포를 뽑을 때 단골로 씁니다.'
              },
              {
                term: '이동평균 (Moving Average, 7D MA)',
                easy: '특정 하루의 들쭉날쭉한 변동을 줄이기 위해 최근 N일(보통 7일)의 평균을 하루씩 밀어가며 계산한 추세선입니다.',
                analogy: '평일보다 주말 매출이 항상 2배 높은 쇼핑몰에서 최근 7일 평균을 그리면 요일 파도가 사라지고 진짜 성장 방향이 보입니다.',
                examTip: '누적합(Running Total)은 `ROWS BETWEEN UNBOUNDED PRECEDING AND CURRENT ROW` 프레임을 명시해 의도를 분명히 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'LAG(rev, 7)로 전주 동요일 대비 증감률(WoW) 단일 스캔 계산' },
              { type: 'add', text: 'Date Spine 보정 후 ROWS BETWEEN 6 PRECEDING 7일 이동평균 적용' }
            ],
            paper: '<b>참고 문헌:</b> Cathy Tanimura (2021), <i>SQL for Data Analysis</i>, Ch. 3 (Time Series Analysis)',
            hud: [
              { label: '이전 행 참조', value: 'LAG(val, 1 / 7)', level: 'good' },
              { label: '추세 평활화', value: 'ROWS 6 PRECEDING', level: 'good' },
              { label: '필수 전처리', value: '빈 날짜(Date Spine) 보정', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ts', x: 24, y: 40, w: 380, h: 345, tone: 'blue', title: '일별 매출 노이즈 vs 7일 이동평균 추세', sub: '주말 스파이크를 제거해 진짜 상승/하락 포착', badge: 'MOVING AVG', badgeTone: 'blue', chart: { type: 'equity', series: [{ label: '일별 원시 매출 (요일 변동 큼)', color: '#94a3b8', dashed: true, points: [42, 38, 40, 45, 78, 85, 44, 41, 46, 82, 90, 50] }, { label: '7일 이동평균 (ROWS 6 PRECEDING)', color: '#10b981', points: [52, 53, 54, 55, 57, 58, 59, 61, 63, 65, 68, 70] }] } },
                { id: 'lag', x: 435, y: 40, w: 355, h: 160, tone: 'violet', title: 'LAG / LEAD 활용 3대 패턴', sub: '셀프 조인 없이 O(N log N) 처리', badge: 'LAG / LEAD', badgeTone: 'violet', lines: ['• WoW 증감: (rev - LAG(rev,7)) / LAG(rev,7)', '• 재구매 간격: dt - LAG(dt) OVER(PARTITION BY uid)', '• 다음 페이지 이탈: LEAD(page_name) OVER(...)'] },
                { id: 'frame', x: 435, y: 225, w: 355, h: 160, tone: 'green', pulse: true, title: '윈도우 프레임(Frame) 명세', sub: '계산에 포함할 창(Window) 크기 지정', badge: 'FRAME SPEC', badgeTone: 'green', lines: ['• 7일 이동평균: ROWS BETWEEN 6 PRECEDING', '  AND CURRENT ROW', '• 누적합: ROWS BETWEEN UNBOUNDED PRECEDING', '  AND CURRENT ROW', '• 주의: 누락 날짜는 Date Spine으로 0 채우기'] }
              ],
              wires: [
                { id: 't1', d: 'M 404 120 L 435 120', style: 'normal' },
                { id: 't2', d: 'M 404 300 L 435 300', style: 'ok' }
              ],
              packets: [
                { wire: 't1', kind: 'meta', count: 2, speed: 0.35 },
                { wire: 't2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-2-3-funnel-retention-sql',
        unit: '2-3',
        title: '퍼널·리텐션·세션화(Sessionization) 실전 SQL 패턴',
        subtitle: '날것의 클릭 이벤트 로그에서 30분 세션 ID를 만들고, 퍼널과 코호트 표를 직접 뽑아내는 고급 SQL',
        tags: [
          { text: '세션화 SQL', tone: 'violet' },
          { text: '코호트 SQL', tone: 'mint' }
        ],
        goals: [
          'LAG + 30분 타임아웃 플래그 + 누적 SUM()으로 이벤트 로그 세션화(Sessionization) 구현',
          '조건부 집계(MAX/COUNT CASE WHEN)로 단일 테이블 스캔 퍼널 SQL 작성',
          '유저별 최초 활동일(cohort_date)과 경과일(day_diff)로 코호트 리텐션 테이블 산출'
        ],
        legend: [
          { kind: 'data', label: '원시 이벤트 로그' },
          { kind: 'meta', label: '세션 경계 플래그' },
          { kind: 'ok', label: '퍼널 · 코호트 마트' }
        ],
        steps: [
          {
            short: '30분 기준 세션화(Sessionization)',
            badge: '고급 SQL 필수',
            badgeTone: 'violet',
            title: 'LAG으로 시간 차이를 재고, 30분 넘으면 1을 세워 누적합(SUM)하면 세션 ID가 탄생합니다',
            body: '<p>웹·앱 로그 테이블에는 보통 <code>(user_id, event_time, event_name)</code>만 쌓입니다. 사용자의 한 번 방문 묶음인 <span class="term">세션(Session)</span>을 SQL로 만들려면 업계 표준 <b>30분 비활동 규칙</b>을 3단계 윈도우 함수로 구현합니다.</p><p>① <code>LAG(event_time)</code>로 직전 이벤트 시각을 가져와 차이 계산 → ② 차이가 30분 초과이거나 첫 이벤트면 <code>is_new_session = 1</code>, 아니면 <code>0</code> → ③ <code>SUM(is_new_session) OVER (PARTITION BY user_id ORDER BY event_time)</code>로 누적합을 구하면 유저별 세션 번호(1, 2, 3...)가 완벽히 부여됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'Gaps-and-Islands(섬과 빈틈) 만능 패턴',
              text: '이 "경계에 1 세우기 → 누적 SUM()" 기법은 세션화뿐 아니라 "연속 출석 일수(Streak)", "구독 중단 후 재가입 기간 구분" 등 모든 연속 구간 분석에 그대로 쓰이는 시니어 SQL 단골 면접 패턴입니다.'
            },
            glossary: [
              {
                term: '세션화 (Sessionization)',
                easy: '연속으로 쌓인 원시 클릭 로그를 일정 비활동 시간(보통 30분) 기준으로 끊어 "한 번의 방문 묶음"으로 ID를 붙이는 작업입니다.',
                analogy: 'cctv 출입 기록에서 손님이 매장을 나갔다 30분 이상 지나 다시 들어오면 새로운 방문으로 번호를 매기는 것과 같습니다.',
                examTip: '세션 ID는 `CONCAT(user_id, \'-\', session_num)` 형태로 만들어야 서로 다른 유저의 1번 세션이 충돌하지 않습니다.'
              },
              {
                term: '누적 플래그 합산 (Cumulative Flag Sum)',
                easy: '새 구간이 시작되는 행에만 1을 표시하고 나머지엔 0을 둔 뒤 누적합을 구해 구간 ID를 자동 생성하는 트릭입니다.',
                analogy: '플래그가 `[1, 0, 0, 1, 0, 1]`이면 누적합은 `[1, 1, 1, 2, 2, 3]`이 되어 3개의 세션 묶음이 완성됩니다.',
                examTip: '빅테크·커머스 데이터 분석가 SQL 코딩 테스트에서 가장 변별력 높게 출제되는 핵심 기법입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1단계: LAG(event_time)로 직전 이벤트 대비 경과 시간(분) 산출' },
              { type: 'add', text: '2단계: 30분 초과 시 1 플래그 → 3단계: 누적 SUM()으로 세션 ID 생성' }
            ],
            paper: '<b>참고 문헌:</b> Google Analytics 4 Session Standard / Cathy Tanimura (2021), Ch. 4 (Cohort & Session Analysis)',
            hud: [
              { label: '세션 타임아웃', value: '30분 비활동 기준', level: 'good' },
              { label: '핵심 조합', value: 'LAG + CASE + 누적 SUM', level: 'good' },
              { label: '응용 패턴', value: '연속 출석 · 구간 묶기', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'ev', x: 24, y: 45, w: 225, h: 330, tone: 'blue', title: '1. 원시 클릭 로그 (U1)', sub: '시간순 정렬(ORDER BY ts)', badge: 'RAW EVENTS', badgeTone: 'blue', lines: ['• 10:00 home_view', '• 10:04 item_view (+4m)', '• 10:12 cart_add (+8m)', '• 11:05 home_view (+53m!)', '• 11:10 checkout (+5m)'] },
                { id: 'fl', x: 305, y: 45, w: 220, h: 330, tone: 'amber', title: '2. 30분 초과 플래그', sub: 'CASE WHEN diff > 30 THEN 1', badge: 'FLAG (0/1)', badgeTone: 'amber', lines: ['• 10:00 | NULL  → flag = 1', '• 10:04 | +4m   → flag = 0', '• 10:12 | +8m   → flag = 0', '• 11:05 | +53m  → flag = 1', '• 11:10 | +5m   → flag = 0'] },
                { id: 'sid', x: 580, y: 45, w: 210, h: 330, tone: 'green', pulse: true, title: '3. 누적 SUM → 세션 ID', sub: 'SUM(flag) OVER(PARTITION...)', badge: 'SESSION ID', badgeTone: 'green', lines: ['• 10:00 → U1-S1', '• 10:04 → U1-S1', '• 10:12 → U1-S1 (장바구니)', '• 11:05 → U1-S2 (새 방문)', '• 11:10 → U1-S2 (결제 완료)'] }
              ],
              wires: [
                { id: 'se1', d: 'M 249 210 L 305 210', style: 'normal', label: 'LAG 차이', labelX: 277, labelY: 196 },
                { id: 'se2', d: 'M 525 210 L 580 210', style: 'ok', label: '누적합', labelX: 552, labelY: 196 }
              ],
              packets: [
                { wire: 'se1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'se2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '단일 스캔 퍼널 & 코호트 SQL',
            badge: '실전 쿼리 패턴',
            badgeTone: 'green',
            title: '테이블을 4번 JOIN하지 말고, 유저별 MIN(시각) 1회 집계로 클로즈드 퍼널을 완성하세요',
            body: '<p>초보자는 4단계 퍼널을 구할 때 이벤트 테이블을 4번 셀프 JOIN하다가 쿼리가 타임아웃납니다. 실무 정석은 <b>유저별(또는 세션별) 1회 GROUP BY</b>로 각 단계 최초 도달 시각을 뽑는 것입니다: <code>MIN(CASE WHEN event=\'view\' THEN ts END) AS t1</code>, <code>MIN(CASE WHEN event=\'cart\' THEN ts END) AS t2</code>.</p><p>그다음 바깥 쿼리에서 <code>COUNT(CASE WHEN t1 IS NOT NULL AND t2 >= t1 AND t2 <= t1 + INTERVAL 24 HOUR THEN 1 END)</code>로 순서와 전환 윈도우를 검증하면 <b>단 1회 테이블 스캔</b>으로 초고속 클로즈드 퍼널이 완성됩니다. 코호트 리텐션도 <code>MIN(event_date)</code>로 가입일을 구한 뒤 <code>DATE_DIFF(event_date, cohort_date, DAY)</code>로 경과일별 <code>COUNT(DISTINCT user_id)</code>를 집계합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '코호트 리텐션 분모(Day 0) 고정 트릭',
              text: '리텐션율(%)을 한 쿼리에서 바로 계산하려면 `COUNT(DISTINCT user_id) / FIRST_VALUE(COUNT(DISTINCT user_id)) OVER (PARTITION BY cohort_date ORDER BY day_diff)` 또는 `MAX(cnt) OVER (PARTITION BY cohort_date)`를 분모로 쓰면 별도 JOIN 없이 완성됩니다.'
            },
            glossary: [
              {
                term: '조건부 집계 (Conditional Aggregation)',
                easy: '`COUNT(CASE WHEN 조건 THEN ... END)` 형태로 한 번의 스캔 안에 여러 지표·단계를 동시에 피벗 계산하는 SQL 기법입니다.',
                analogy: '출석부를 4번 처음부터 끝까지 다시 읽지 않고, 한 번 훑으면서 1단계·2단계·3단계 도장을 동시에 체크하는 것과 같습니다.',
                examTip: '셀프 조인 대비 I/O 비용이 1/4 이하로 줄어 대용량 이벤트 테이블에서 압도적으로 빠릅니다.'
              },
              {
                term: '경과일 (Period Index / Day Diff)',
                easy: '사용자의 활동 날짜에서 최초 가입일(코호트 기준일)을 뺀 일수(Day 0, Day 1, Day 7...)입니다.',
                analogy: '모든 학생의 달력 날짜를 "입학 후 며칠째"라는 공통 시계로 맞추어 공정하게 비교하는 좌표 변환입니다.',
                examTip: '미래 날짜가 아직 도래하지 않은 최근 코호트는 Day 30 분모에서 제외해야 리텐션이 급락해 보이는 우측 절단(Right Censoring) 오류를 막습니다.'
              }
            ],
            changes: [
              { type: 'del', text: '대용량 이벤트 테이블 4중 셀프 JOIN → 비용 폭발 및 타임아웃' },
              { type: 'add', text: '유저별 MIN(CASE WHEN) 1회 집계로 순서·윈도우 보장 클로즈드 퍼널 구현' }
            ],
            paper: '<b>참고 문헌:</b> Cathy Tanimura (2021), <i>SQL for Data Analysis</i>, Ch. 4–5 (Cohorts & Funnels)',
            hud: [
              { label: '스캔 횟수', value: '4회 → 1회 (비용 75%↓)', level: 'good' },
              { label: '순서/윈도우', value: 't1 ≤ t2 ≤ t1+24h 검증', level: 'good' },
              { label: '코호트 주의', value: '미도래 코호트(절단) 제외', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'scan', x: 24, y: 120, w: 200, h: 175, tone: 'blue', title: '1회 풀스캔 (events)', sub: '파티션 날짜 범위 지정', badge: 'SINGLE SCAN', badgeTone: 'blue', lines: ['• WHERE event_date >= ...', '• GROUP BY user_id', '• 각 단계 최초 시각 추출'] },
                { id: 'piv', x: 290, y: 45, w: 230, h: 145, tone: 'violet', pulse: true, title: '퍼널 타임스탬프 피벗', sub: '유저 1행에 t1, t2, t3 정렬', badge: 'FUNNEL CTE', badgeTone: 'violet', lines: ['• t1: MIN(view 시각)', '• t2: MIN(cart 시각)', '• t3: MIN(pay 시각)', '• 조건: t1 ≤ t2 ≤ t3 (24h내)'] },
                { id: 'coh', x: 290, y: 225, w: 230, h: 150, tone: 'green', title: '코호트 경과일 매핑', sub: 'cohort_dt vs active_dt', badge: 'COHORT CTE', badgeTone: 'green', lines: ['• cohort_dt = MIN(dt)', '• day_diff = dt - cohort_dt', '• cohort_size = D0 유저수', '• ret_rate = cnt / cohort_size'] },
                { id: 'bi', x: 585, y: 120, w: 205, h: 175, tone: 'green', title: 'BI 요약 마트 완성', sub: 'Looker / Tableau 즉시 연결', badge: 'DASHBOARD', badgeTone: 'green', lines: ['• 단계별 전환율 바차트', '• 코호트 삼각 히트맵', '• 일배치(Airflow/dbt) 자동화'] }
              ],
              wires: [
                { id: 'q1', d: 'M 224 180 L 290 118', style: 'normal' },
                { id: 'q2', d: 'M 224 240 L 290 300', style: 'normal' },
                { id: 'q3', d: 'M 520 118 L 585 180', style: 'ok' },
                { id: 'q4', d: 'M 520 300 L 585 240', style: 'ok' }
              ],
              packets: [
                { wire: 'q1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'q2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'q3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'q4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-2-4-query-cost',
        unit: '2-4',
        title: '대용량 분석 쿼리 비용 절감: 파티션·클러스터링·CTE',
        subtitle: '클라우드 DW(BigQuery · Snowflake)에서 SELECT * 한 번에 수십만 원 과금을 막는 실무 최적화',
        tags: [
          { text: '쿼리 최적화', tone: 'sand' },
          { text: '클라우드 DW', tone: 'blue' }
        ],
        goals: [
          '열 기반(Columnar) 스토리지 DW에서 SELECT *와 LIMIT이 왜 스캔 비용을 못 줄이는지 이해',
          '파티션 프루닝(Partition Pruning)과 클러스터링(Clustering)으로 스캔 바이트를 99% 절감하는 법 습득',
          '반복 조회되는 무거운 쿼리를 요약 마트·머티리얼라이즈드 뷰로 전환하는 비용 관리 전략 정립'
        ],
        legend: [
          { kind: 'bad', label: '풀스캔 과금 폭탄' },
          { kind: 'data', label: '필요 컬럼·파티션만 읽기' },
          { kind: 'ok', label: '비용 98% 절감' }
        ],
        steps: [
          {
            short: 'SELECT * & LIMIT의 배신',
            badge: '과금 함정',
            badgeTone: 'red',
            title: '열 기반 DW에서는 LIMIT 10을 붙여도 10TB를 전부 스캔하고 요금이 그대로 청구됩니다',
            body: '<p>BigQuery·Snowflake·Redshift 같은 현대 분석용 DW는 데이터를 행(Row)이 아니라 <span class="term">컬럼(Columnar) 단위</span>로 압축 저장합니다. 따라서 100개 컬럼 중 3개만 필요할 때 <code>SELECT *</code>를 치면 불필요한 97개 컬럼까지 디스크에서 통째로 읽어 비용이 30배 뜁니다.</p><p>더 흔한 착각은 <code>SELECT * FROM huge_log LIMIT 10</code>입니다. <code>LIMIT</code>은 출력 줄 수만 자를 뿐 <b>스캔 바이트를 줄여 주지 않으므로</b>, 샘플 확인은 반드시 테이블 미리보기(Preview) 기능이나 1일치 파티션 조건을 걸어 실행해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '파티션 컬럼 가공 금지 규칙',
              text: '`WHERE DATE(event_timestamp) = \'2025-05-01\'`처럼 파티션 컬럼에 함수를 씌우면 옵티마이저가 파티션을 못 찾아 전체 연도를 풀스캔합니다! 반드시 `WHERE event_date = \'2025-05-01\'` 또는 범위 조건(`>=` AND `<`)으로 작성하세요.'
            },
            glossary: [
              {
                term: '열 기반 스토리지 (Columnar Storage)',
                easy: '같은 컬럼의 값끼리 모아 저장해 분석 쿼리가 필요한 열만 골라 빠르게 읽을 수 있는 DW 저장 방식입니다.',
                analogy: '도서관 책장 전체를 꺼내지 않고 "가격" 쪽지만 모아 둔 바인더 하나만 펼쳐 합계를 내는 것과 같습니다.',
                examTip: '열 기반 DB에서는 `SELECT *`를 피하고 필요한 컬럼만 명시하는 것만으로 비용과 속도가 수십 배 개선됩니다.'
              },
              {
                term: '파티션 프루닝 (Partition Pruning)',
                easy: '날짜별로 쪼개 저장된 테이블에서 WHERE 조건에 해당하는 날짜 조각만 읽고 나머지는 통째로 건너뛰는 최적화입니다.',
                analogy: '3년 치 영수증 상자 중 "2025년 5월" 라벨이 붙은 상자 1개만 열고 나머지 35개 상자는 열어보지도 않는 것과 같습니다.',
                examTip: 'BigQuery에서 파티션 필터를 강제(`require_partition_filter = true`)해 두면 주니어의 실수 풀스캔 사고를 원천 차단합니다.'
              }
            ],
            changes: [
              { type: 'del', text: 'SELECT * + LIMIT 10 탐색 쿼리 및 파티션 컬럼 함수 가공' },
              { type: 'add', text: '필요 컬럼 명시 + 날짜 파티션 범위 조건으로 스캔 바이트 최소화' }
            ],
            paper: '<b>참고 문헌:</b> Google Cloud BigQuery Best Practices — Controlling Costs & Partition Pruning / Snowflake Micro-partitions',
            hud: [
              { label: 'SELECT * 풀스캔', value: '10 TB 스캔 (고비용)', level: 'bad' },
              { label: '파티션 + 컬럼 지정', value: '0.02 TB (99.8%↓)', level: 'good' },
              { label: '탐색 팁', value: 'Preview 또는 1일 필터', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 360, h: 155, tone: 'red', pulse: 'bad', title: '안티패턴: SELECT * ... LIMIT 10', sub: '3년 치 × 120개 컬럼 전체 스캔', badge: '10 TB SCAN', badgeTone: 'red', lines: ['• WHERE YEAR(dt) = 2025 (프루닝 실패)', '• 120개 컬럼 전부 디스크 I/O 발생', '• LIMIT 10은 요금을 1원도 안 깎아줌'] },
                { id: 'good', x: 24, y: 225, w: 360, h: 155, tone: 'green', pulse: true, title: '최적화: 컬럼 명시 + 파티션 프루닝', sub: '최근 7일 × 필요 컬럼 4개만 스캔', badge: '0.02 TB SCAN', badgeTone: 'green', lines: ['• SELECT user_id, dt, amt, ch', '• WHERE dt BETWEEN \'2025-05-01\' AND \'2025-05-07\'', '• 클러스터링 키(country/ch) 추가 절감'] },
                { id: 'cmp', x: 435, y: 45, w: 355, h: 335, tone: 'blue', title: '쿼리 스캔량 & 실행 시간 비교', sub: '동일한 결과를 내지만 비용은 500배 차이', badge: 'COST IMPACT', badgeTone: 'blue', chart: { type: 'bars', items: [{ label: 'SELECT * 풀스캔', value: 100, color: '#ef4444' }, { label: '컬럼만 명시', value: 18, color: '#f59e0b' }, { label: '파티션 프루닝', value: 4, color: '#3b82f6' }, { label: '파티션+클러스터', value: 1, color: '#10b981' }] } }
              ],
              wires: [
                { id: 'c1', d: 'M 384 122 L 435 122', style: 'bad' },
                { id: 'c2', d: 'M 384 302 L 435 302', style: 'ok' }
              ],
              packets: [
                { wire: 'c1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'c2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '클러스터링 & 요약 마트 전략',
            badge: '엔터프라이즈 튜닝',
            badgeTone: 'green',
            title: 'BI 대시보드가 원시 로그를 매번 스캔하면 파산합니다 — 일별 요약 마트로 방어하세요',
            body: '<p>파티셔닝이 날짜(1차 굵은 분할)를 나눈다면, <span class="term">클러스터링(Clustering)</span>은 각 파티션 내부를 자주 필터링·조인하는 컬럼(예: <code>user_id</code>, <code>country</code>, <code>event_name</code>) 순으로 정렬해 두어 불필요한 블록을 추가 건너뛰게 합니다.</p><p>또한 대시보드 사용자가 필터를 클릭할 때마다 5억 행짜리 원시 로그를 다시 집계하지 않도록, 하루 1회 배치(dbt/Airflow)로 미리 집계해 둔 <span class="term">요약 데이터 마트(Aggregated Mart)</span>나 머티리얼라이즈드 뷰를 연결하면 응답 속도가 20초에서 0.3초로 줄어듭니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '대용량 근사 집계: APPROX_COUNT_DISTINCT',
              text: '수억 행에서 정확한 `COUNT(DISTINCT user_id)`는 엄청난 메모리를 소모합니다. 대시보드 추세 확인용이라면 HyperLogLog 기반 `APPROX_COUNT_DISTINCT(user_id)`를 쓰면 오차 1% 미만으로 속도를 5~10배 높일 수 있습니다.'
            },
            glossary: [
              {
                term: '클러스터링 (Clustering)',
                easy: '파티션 내부 데이터를 자주 조회하는 컬럼 값 기준으로 물리적으로 모아 정렬해 스캔 블록을 줄이는 저장 기법입니다.',
                analogy: '월별 영수증 상자(파티션) 안에서도 카드사별·지점별(클러스터링)로 영수증을 가지런히 묶어 두는 것과 같습니다.',
                examTip: 'WHERE 조건에 가장 자주 쓰이는 고카디널리티 컬럼 순서대로 최대 4개까지 클러스터링 키로 지정합니다.'
              },
              {
                term: '머티리얼라이즈드 뷰 / 요약 마트',
                easy: '복잡한 집계 결과를 미리 계산해 물리 테이블로 저장해 두고, 조회 시 재계산 없이 즉시 읽어오는 구조입니다.',
                analogy: '손님이 주문할 때마다 육수를 6시간 끓이지 않고, 아침에 미리 끓여 둔 육수를 1분 만에 내어주는 것과 같습니다.',
                examTip: '원시 로그(수십억 행) → 일/채널 요약 마트(수만 행)로 1단계만 접어도 BI 비용이 95% 이상 절감됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '날짜 파티션 + 자주 쓰는 필터 키(event_name, country) 클러스터링 조합' },
              { type: 'add', text: 'BI 대시보드 직결용 일별 요약 마트(dbt) 및 APPROX_COUNT_DISTINCT 도입' }
            ],
            paper: '<b>참고 문헌:</b> Valliappa Lakshmanan (2019), <i>Google BigQuery: The Definitive Guide</i>, O\'Reilly Media',
            hud: [
              { label: '2단 최적화', value: '파티션 + 클러스터링', level: 'good' },
              { label: 'BI 응답속도', value: '20초 → 0.3초 단축', level: 'good' },
              { label: '근사 집계', value: 'HyperLogLog 5~10배↑', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'raw', x: 24, y: 120, w: 195, h: 175, tone: 'blue', title: '원시 이벤트 로그', sub: '5억 행/월 (파티션+클러스터)', badge: 'RAW LAYER', badgeTone: 'blue', lines: ['• Partition: event_date', '• Cluster: event_name, os', '• 직접 BI 연결 금지'] },
                { id: 'dbt', x: 290, y: 120, w: 220, h: 175, tone: 'violet', pulse: true, title: '일 1회 증분 배치 (dbt)', sub: '어제 하루 파티션만 처리', badge: 'INCREMENTAL', badgeTone: 'violet', lines: ['• 1일치만 스캔 → 초저비용', '• 중복 제거 + 세션/퍼널 계산', '• 데이터 품질 테스트 자동 실행'] },
                { id: 'mart', x: 580, y: 45, w: 210, h: 140, tone: 'green', title: '일별 요약 마트 (Mart)', sub: '수만 행 초경량 테이블', badge: '0.3s QUERY', badgeTone: 'green', lines: ['• 일·채널·OS별 핵심 지표', '• Looker/Tableau 실시간 응답'] },
                { id: 'adhoc', x: 580, y: 225, w: 210, h: 140, tone: 'amber', title: '임시(Ad-hoc) 심층 분석', sub: '필요 시 원시 로그 1~2주 조회', badge: 'AD-HOC', badgeTone: 'amber', lines: ['• 파티션 + APPROX_COUNT', '• Dry-Run으로 사전 비용 확인'] }
              ],
              wires: [
                { id: 'm1', d: 'M 219 208 L 290 208', style: 'normal', label: '1일 증분', labelX: 254, labelY: 194 },
                { id: 'm2', d: 'M 510 170 L 580 115', style: 'ok', label: '마트 적재', labelX: 545, labelY: 128 },
                { id: 'm3', d: 'M 219 265 L 580 300', style: 'warn', label: '제한적 직접 조회', labelX: 400, labelY: 300 }
              ],
              packets: [
                { wire: 'm1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'm2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'm3', kind: 'warn', count: 1, speed: 0.35 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'da-m3',
    code: 'Stage 3',
    title: 'Python(Pandas) 탐색적 분석 & 전처리',
    color: '#7c3aed',
    lessons: [
      {
        id: 'da-3-1-eda-checklist',
        unit: '3-1',
        title: '체계적 EDA 체크리스트: 분포·왜도·결측·단위 검증',
        subtitle: '모델이나 차트를 그리기 전 5분 만에 데이터의 치명적 결함과 숨은 구조를 발라내는 탐색 루틴',
        tags: [
          { text: 'Pandas EDA', tone: 'violet' },
          { text: '데이터 진단', tone: 'blue' }
        ],
        goals: [
          '데이터 로드 직후 shape·dtype·결측·유일키·최소/최대값 5분 구조 진단 루틴 체득',
          '왜도(Skewness)·이봉분포(Bimodal)·0 과잉(Zero-Inflation)이 시사하는 비즈니스 구조 파악',
          '안스콤 4중주(Anscombe\'s Quartet)처럼 요약 통계만 보지 않고 분포 시각화가 필수인 이유 이해'
        ],
        legend: [
          { kind: 'data', label: '구조·타입 점검' },
          { kind: 'warn', label: '숨은 이상·혼합 분포' },
          { kind: 'ok', label: '정제된 분석 가설' }
        ],
        steps: [
          {
            short: '5분 데이터 구조 진단',
            badge: 'EDA 1단계',
            badgeTone: 'violet',
            title: '평균부터 찍지 말고 행 수, 타입, 중복 키, 음수/미래 날짜부터 의심하세요',
            body: '<p><span class="term">탐색적 데이터 분석(EDA, Exploratory Data Analysis)</span>의 첫 5분은 데이터의 건강검진입니다. 실무 데이터에는 <b>문자열로 저장된 숫자(<code>"1,200"</code>), 음수 나이(<code>-1</code>), 1970년 타임스탬프, 중복 적재된 주문번호</b>가 늘 숨어 있습니다.</p><p>Pandas에서 <code>df.shape</code>, <code>df.info()</code>, <code>df.isna().mean()</code>, <code>df.duplicated(subset=[\'order_id\']).sum()</code>, <code>df.describe(percentiles=[.01,.25,.5,.75,.95,.99])</code> 5줄을 먼저 돌려야 엉뚱한 결론을 피합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실무 단골 함정: 단위(Unit)와 시간대(Timezone) 혼재',
              text: '금액 컬럼에 원화(KRW)와 달러(USD)가 섞여 있거나, 주문 시각은 UTC인데 정산 시각은 KST(UTC+9)로 기록된 사례가 매우 흔합니다. 최솟값·최댓값과 통화·타임존 컬럼을 가장 먼저 교차 확인하세요.'
            },
            glossary: [
              {
                term: 'EDA (Exploratory Data Analysis, 탐색적 데이터 분석)',
                easy: '가설 검정이나 모델링 전에 통계 요약과 시각화로 데이터의 패턴·결함·이상치를 먼저 살펴보는 필수 과정입니다.',
                analogy: '요리를 시작하기 전에 냉장고 재료의 유통기한, 상태, 개수를 먼저 펼쳐 검수하는 것과 같습니다.',
                examTip: '존 튜키(John Tukey)가 창시했으며, 훌륭한 인사이트의 80%는 복잡한 ML이 아니라 꼼꼼한 EDA에서 나옵니다.'
              },
              {
                term: '카디널리티 & 유일키 검증',
                easy: '특정 ID 컬럼이 정말 중복 없이 1행=1개체를 보장하는지(`nunique() == len(df)`) 확인하는 절차입니다.',
                analogy: '회원 명단에 동명이인이 아니라 아예 같은 주민번호가 두 번 들어가 있지는 않은지 점검하는 것과 같습니다.',
                examTip: '문자열 앞뒤 공백(`"Seoul "` vs `"Seoul"`)이나 대소문자 차이로 범주가 쪼개지는지도 `value_counts()`로 확인하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'shape · dtypes · 결측률 · 중복키 · 분위수(P1~P99) 5대 구조 점검' },
              { type: 'add', text: '도메인 상식 검증(음수 매출, 미래 날짜, 통화/타임존 혼재 체크)' }
            ],
            paper: '<b>참고 문헌:</b> John W. Tukey (1977), <i>Exploratory Data Analysis</i> / Wes McKinney (2022), <i>Python for Data Analysis</i> (3rd ed.)',
            hud: [
              { label: '1차 점검', value: 'Shape · Type · Key 유일성', level: 'good' },
              { label: '2차 점검', value: '결측률 · P1/P99 범위', level: 'good' },
              { label: '흔한 결함', value: '중복 · 음수 · 통화 혼재', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'df', x: 24, y: 120, w: 195, h: 175, tone: 'blue', title: '원시 DataFrame 로드', sub: 'CSV / Parquet / DW 추출', badge: 'pd.read_*', badgeTone: 'blue', lines: ['• 120,450행 × 18열', '• 아직 신뢰할 수 없는 상태', '• 즉시 5분 건강검진 착수'] },
                { id: 'chk1', x: 290, y: 40, w: 225, h: 145, tone: 'violet', pulse: true, title: '구조 · 타입 · 키 검증', sub: 'df.info() · duplicated()', badge: 'INTEGRITY', badgeTone: 'violet', lines: ['• order_id 중복 142건 발견!', '• price가 object(문자열) 타입', '• 공백 포함 카테고리 발견'] },
                { id: 'chk2', x: 290, y: 225, w: 225, h: 150, tone: 'amber', title: '범위 · 결측 · 상식 검증', sub: 'describe(P1~P99) · isna()', badge: 'SANITY CHECK', badgeTone: 'amber', lines: ['• age 최소값 = -5 (오류)', '• 2099년 테스트 주문 8건', '• shipping_fee 결측 24%'] },
                { id: 'clean', x: 585, y: 120, w: 205, h: 175, tone: 'green', title: 'EDA 이슈 로그 작성', sub: '전처리 규칙 수립 후 분석', badge: 'ACTIONABLE', badgeTone: 'green', lines: ['• 중복키 제거 기준 확정', '• 테스트 계정/이상일 제외', '• DE팀에 원본 버그 제보'] }
              ],
              wires: [
                { id: 'e1', d: 'M 219 175 L 290 112', style: 'normal' },
                { id: 'e2', d: 'M 219 240 L 290 300', style: 'warn' },
                { id: 'e3', d: 'M 515 112 L 585 175', style: 'ok' },
                { id: 'e4', d: 'M 515 300 L 585 240', style: 'ok' }
              ],
              packets: [
                { wire: 'e1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'e2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'e3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '분포 형태 & 숨은 세그먼트 발견',
            badge: '시각화 탐색',
            badgeTone: 'green',
            title: '평균과 표준편차가 똑같아도, 히스토그램을 그려보면 전혀 다른 세상이 펼쳐집니다',
            body: '<p>통계학의 유명한 <b>안스콤 4중주(Anscombe\'s Quartet)</b>는 평균·분산·상관계수가 소수점 둘째 자리까지 완전히 똑같지만 산점도를 그리면 완전히 다른 4개 데이터를 보여줍니다. EDA에서는 반드시 히스토그램·박스플롯·산점도로 분포 모양을 눈으로 확인해야 합니다.</p><p>특히 봉우리가 2개인 <span class="term">이봉분포(Bimodal Distribution)</span>가 보인다면 서로 성질이 완전히 다른 두 집단(예: 개인 고객 vs 법인 대량 구매자, 봇 vs 사람)이 섞여 있다는 강력한 단서입니다. 또한 결제액처럼 오른쪽 꼬리가 긴 <span class="term">우편향(Right-Skewed)</span> 분포는 로그 축으로 그려야 패턴이 선명해집니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '이봉분포를 발견했을 때의 시니어 행동',
              text: '체류시간 분포에 3초 부근과 180초 부근 두 봉우리가 뜬다면 전체 평균 90초는 아무 의미가 없습니다! 즉시 채널·봇 여부·기기·회원등급별로 색을 나누어(hue) 겹쳐 그려 두 집단의 정체를 분리하세요.'
            },
            glossary: [
              {
                term: '왜도 (Skewness)',
                easy: '분포가 좌우 대칭에서 벗어나 한쪽 꼬리가 길게 늘어진 비대칭 정도입니다.',
                analogy: '소득·결제금액·체류시간은 소수의 초고액 유저 때문에 오른쪽 꼬리가 긴 양(+)의 왜도(우편향)를 띱니다.',
                examTip: '양의 왜도가 크면 [평균 > 중앙값 > 최빈값] 순이 되며, 평균 대신 중앙값과 분위수(IQR)로 보고해야 합니다.'
              },
              {
                term: '이봉분포 (Bimodal Distribution)',
                easy: '히스토그램에서 봉우리(최빈값)가 2개 뚜렷하게 나타나는 분포입니다.',
                analogy: '성인 남녀 키나 평일·주말 주문량을 한꺼번에 섞어 그리면 봉우리가 2개로 갈라집니다.',
                examTip: '이봉분포 발견 = "숨겨진 핵심 세그먼트가 섞여 있다"는 신호이므로 즉시 그룹 분해(Stratification)에 들어갑니다.'
              },
              {
                term: '0 과잉 (Zero-Inflation)',
                easy: '전체 관측치 중 0의 값이 비정상적으로 큰 비중(예: 80% 이상)을 차지하는 분포 특성입니다.',
                analogy: '앱 전체 유저의 월간 결제액을 그리면 90%가 0원(미결제)이고 10%만 양수 분포를 보입니다.',
                examTip: '0 과잉 데이터는 [결제 여부(0 vs >0)]와 [결제자 대상 금액 분포] 2단계(Hurdle)로 쪼개 분석해야 정확합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '요약 통계와 함께 히스토그램·박스플롯·산점도 시각화 필수 병행' },
              { type: 'add', text: '이봉분포·0과잉 발견 시 세그먼트 분리 및 2단계(발생여부×크기) 분해' }
            ],
            paper: '<b>참고 문헌:</b> F. J. Anscombe (1973), <i>Graphs in Statistical Analysis</i>, The American Statistician',
            hud: [
              { label: '우편향(결제액)', value: '로그 변환 · 중앙값 사용', level: 'good' },
              { label: '이봉분포 발견', value: '숨은 2개 집단 분리!', level: 'warn' },
              { label: '0 과잉 데이터', value: '발생률 × 유료분포 분해', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bi', x: 24, y: 40, w: 365, h: 345, tone: 'violet', title: '체류시간 분포: 숨은 이봉분포(Bimodal)', sub: '전체 평균 90초에는 실제 유저가 거의 없음!', badge: 'HISTOGRAM', badgeTone: 'violet', chart: { type: 'bars', items: [{ label: '0~10초 (이탈/봇)', value: 92, color: '#ef4444' }, { label: '30~60초', value: 18, color: '#94a3b8' }, { label: '90초 (평균!)', value: 10, color: '#f59e0b' }, { label: '150~240초(탐색)', value: 84, color: '#10b981' }, { label: '300초+', value: 25, color: '#3b82f6' }] } },
                { id: 'd1', x: 430, y: 40, w: 360, h: 155, tone: 'red', title: '봉우리 A: 0~10초 (즉시 이탈)', sub: '광고 오클릭 · 랜딩 로딩 지연', badge: 'SEGMENT A', badgeTone: 'red', lines: ['• 배너 광고 유입 비중 78%', '• 모바일 이미지 4초 지연 시 이탈', '• 평균 체류시간을 끌어내리는 원인'] },
                { id: 'd2', x: 430, y: 225, w: 360, h: 155, tone: 'green', pulse: true, title: '봉우리 B: 150~240초 (진성 탐색)', sub: '검색/직접 유입 구매 의도 고객', badge: 'SEGMENT B', badgeTone: 'green', lines: ['• 상품 4~6개 비교 후 장바구니 담기', '• 별도 분리해 퍼널·전환 최적화', '• "평균 90초" 착시를 깨고 액션 도출'] }
              ],
              wires: [
                { id: 'b1', d: 'M 389 115 L 430 115', style: 'bad' },
                { id: 'b2', d: 'M 389 295 L 430 295', style: 'ok' }
              ],
              packets: [
                { wire: 'b1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'b2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-3-2-missing-outliers',
        unit: '3-2',
        title: '결측치(MCAR/MAR/MNAR)와 이상치(IQR/Z-Score) 처리 전략',
        subtitle: '무조건 dropna() 하거나 이상치를 지우면 핵심 비즈니스 시그널과 VIP 고객까지 사라집니다',
        tags: [
          { text: '전처리 전략', tone: 'violet' },
          { text: '결측 · 이상치', tone: 'sand' }
        ],
        goals: [
          '결측 발생 메커니즘 3유형(MCAR · MAR · MNAR)을 판별하고 결측 자체를 피처로 활용하는 법 이해',
          'IQR(사분위수 범위) · 수정 Z-Score(MAD)를 이용한 강건한 이상치 탐지 기준 습득',
          '오류(Error) 제거 vs 실제 극단값(VIP) 보존·윈저라이징(Winsorizing) 의사결정 기준 정립'
        ],
        legend: [
          { kind: 'bad', label: '무분별 삭제 편향' },
          { kind: 'warn', label: '결측·이상 원인 진단' },
          { kind: 'ok', label: '도메인 맞춤 처리' }
        ],
        steps: [
          {
            short: '결측치 3유형 (MCAR·MAR·MNAR)',
            badge: '결측 메커니즘',
            badgeTone: 'amber',
            title: '"비어 있는 값(NaN)" 자체가 가장 강력한 정보인 경우가 많습니다',
            body: '<p>초보자는 결측치를 보면 반사적으로 <code>df.dropna()</code>나 평균 대치를 씁니다. 하지만 루빈(Rubin)의 분류에 따라 결측 원인을 먼저 봐야 합니다. ① <span class="term">MCAR(완전 무작위 결측)</span>은 센서 일시 끊김처럼 순수 우연이라 삭제해도 편향이 적습니다.</p><p>② <span class="term">MAR(무작위 결측)</span>은 다른 관측 변수(예: iOS 구버전) 때문에 빠진 경우로 그룹별 대치가 유효합니다. ③ <span class="term">MNAR(비무작위 결측)</span>은 <b>값 자체 때문에 빠진 경우</b>(예: 고소득자가 연봉 응답 거부, 이탈 예정자가 설문 미응답)로, 이때는 삭제하면 심각한 편향이 생기므로 <code>is_missing</code> 지시 변수를 반드시 추가해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '결측이 "없음(0)"을 뜻할 때',
              text: '`coupon_discount`가 NaN인 것은 데이터 유실이 아니라 "쿠폰을 사용하지 않음(0원)"입니다. 비즈니스 의미를 확인하지 않고 평균 쿠폰액 5,000원으로 채우면 매출 원가가 완전히 망가집니다.'
            },
            glossary: [
              {
                term: 'MCAR / MAR / MNAR',
                easy: '결측이 순수 우연(MCAR)인지, 다른 변수 영향(MAR)인지, 빠진 값 자체 때문(MNAR)인지 구분하는 통계 분류입니다.',
                analogy: '체중계 배터리 방전(MCAR), 여성 응답률 저조(MAR), 체중이 많이 나갈수록 기입 회피(MNAR)에 비유할 수 있습니다.',
                examTip: 'MNAR 의심 시 `df[\'col_missing\'] = df[\'col\'].isna().astype(int)` 플래그를 만들면 모델 예측력과 해석력이 크게 올라갑니다.'
              },
              {
                term: '대치 (Imputation)',
                easy: '비어 있는 결측값을 삭제하지 않고 중앙값, 그룹 평균, KNN·회귀 예측값 등 합리적 값으로 채워 넣는 작업입니다.',
                analogy: '가계부에서 하루 식비가 빠졌을 때 그 달 전체를 버리지 않고 평일 평균 식비로 추정해 메우는 것과 같습니다.',
                examTip: '머신러닝 파이프라인에서는 반드시 Train/Test 분할 이후에 Train 통계량만으로 대치해야 데이터 누수(Leakage)를 막습니다.'
              }
            ],
            changes: [
              { type: 'del', text: '원인 파악 없는 일괄 dropna() 또는 전체 평균 대치' },
              { type: 'add', text: '결측의 비즈니스 의미(0 vs 미응답) 확인 및 결측 플래그 변수 생성' }
            ],
            paper: '<b>참고 문헌:</b> Donald B. Rubin (1976), <i>Inference and Missing Data</i>, Biometrika / Bruce & Bruce (2020), Ch. 1',
            hud: [
              { label: 'MCAR (우연)', value: '삭제/단순대치 허용', level: 'good' },
              { label: 'MAR (조건부)', value: '그룹별 · 모델 대치', level: 'warn' },
              { label: 'MNAR (비무작위)', value: '결측 플래그(0/1) 필수', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'nan', x: 24, y: 120, w: 190, h: 175, tone: 'amber', pulse: true, title: '결측치(NaN) 발견', sub: 'df.isna().mean() 점검', badge: 'DIAGNOSE', badgeTone: 'amber', lines: ['• 먼저 "0/해당없음"인지 확인', '• 결측 여부에 따른 타깃(이탈)', '  차이가 있는지 교차 검증'] },
                { id: 'mcar', x: 290, y: 36, w: 225, h: 105, tone: 'green', title: '1. MCAR (순수 무작위)', sub: '네트워크 0.1% 일시 유실', badge: 'LOW BIAS', badgeTone: 'green', lines: ['• 소량이면 행 삭제 / 중앙값 대치'] },
                { id: 'mar', x: 290, y: 162, w: 225, h: 105, tone: 'blue', title: '2. MAR (타 변수 의존)', sub: '특정 OS·연령대에서 결측 집중', badge: 'GROUP IMPUTE', badgeTone: 'blue', lines: ['• 동일 세그먼트 중앙값·KNN 대치'] },
                { id: 'mnar', x: 290, y: 288, w: 225, h: 105, tone: 'red', title: '3. MNAR (값 자체 원인)', sub: '고소득자 미기입 · 불만 미응답', badge: 'HIGH BIAS', badgeTone: 'red', lines: ['• 삭제 시 심각한 왜곡 → 플래그화'] },
                { id: 'act', x: 580, y: 120, w: 210, h: 175, tone: 'violet', title: '안전한 전처리 출력', sub: '편향 최소화 & 시그널 보존', badge: 'PRESERVED', badgeTone: 'violet', lines: ['• 의미 있는 결측 → 0 / "Unknown"', '• MNAR → is_missing 컬럼 추가', '• 전처리 전후 분포 변화 검증'] }
              ],
              wires: [
                { id: 'n1', d: 'M 214 165 L 290 88', style: 'ok' },
                { id: 'n2', d: 'M 214 208 L 290 214', style: 'normal' },
                { id: 'n3', d: 'M 214 250 L 290 340', style: 'bad' },
                { id: 'n4', d: 'M 515 88 L 580 170', style: 'ok' },
                { id: 'n5', d: 'M 515 214 L 580 208', style: 'ok' },
                { id: 'n6', d: 'M 515 340 L 580 250', style: 'warn' }
              ],
              packets: [
                { wire: 'n1', kind: 'ok', count: 1, speed: 0.4 },
                { wire: 'n2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'n3', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'n5', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '이상치 탐지(IQR·MAD) & 윈저라이징',
            badge: '강건한 처리',
            badgeTone: 'green',
            title: '이상치가 "시스템 오류"면 지우고, "VIP 큰손"이면 삭제 대신 캡핑(윈저라이징)하세요',
            body: '<p>이상치(Outlier)를 잡을 때 흔히 쓰는 <b>표준편차(Mean ± 3SD)</b>는 이상치 자체가 평균과 SD를 끌어올려 스스로를 숨기는 <b>마스킹 효과</b>가 있습니다. 따라서 실무에서는 중앙값과 사분위수를 쓰는 <span class="term">IQR 규칙(Q1 - 1.5·IQR ~ Q3 + 1.5·IQR)</span>이나 <span class="term">MAD(중앙값 절대편차)</span>를 우선 사용합니다.</p><p>탐지 후 행동은 두 갈래입니다. ① 테스트 계정·센서 오작동 같은 <b>명백한 오류</b>는 제거합니다. ② 실제 B2B 대량 구매 고객 같은 <b>진짜 극단값</b>은 삭제하면 매출이 사라지므로, 분석 목적에 따라 별도 세그먼트로 떼어내거나 상·하위 1% 값으로 눌러주는 <span class="term">윈저라이징(Winsorizing / Capping)</span>을 적용합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'A/B 테스트에서의 윈저라이징 위력',
              text: '결제 금액(Revenue per User) A/B 테스트에서 대량 구매자 1명이 우연히 B그룹에 들어가면 p-value가 망가집니다. 상위 99% 분위수(예: 50만 원)로 상한을 캡핑하면 분산을 크게 줄여 진짜 효과를 훨씬 안정적으로 탐지할 수 있습니다.'
            },
            glossary: [
              {
                term: 'IQR (Interquartile Range, 사분위수 범위)',
                easy: '상위 25% 경계(Q3)에서 하위 25% 경계(Q1)를 뺀 중간 50% 데이터의 폭입니다.',
                analogy: '반 학생들을 키순으로 세워 양쪽 끝 25%씩을 빼고 가운데 50% 학생들의 키 차이만 재는 것과 같습니다.',
                examTip: '존 튜키의 박스플롯 기준은 `Q1 - 1.5*IQR` 미만 또는 `Q3 + 1.5*IQR` 초과를 이상치 후보로 표시합니다.'
              },
              {
                term: '윈저라이징 (Winsorizing / Capping)',
                easy: '극단적인 이상치 행을 아예 지우지 않고, 지정한 상·하한 경계값(예: 1%, 99% 분위수)으로 값을 눌러 대체하는 기법입니다.',
                analogy: '마라톤 완주 기록 평균을 낼 때 10시간 걸린 1명을 탈락시키지 않고 상한선 4시간으로 기록해 왜곡만 줄이는 것과 같습니다.',
                examTip: 'Pandas에서는 `s.clip(lower=s.quantile(0.01), upper=s.quantile(0.99))` 한 줄로 깔끔하게 구현합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '평균±3SD 대신 이상치에 강건한 IQR · MAD 기준으로 후보 탐지' },
              { type: 'mod', text: '오류(삭제) vs 실제 VIP(분리 분석 또는 99% 윈저라이징 캡핑) 분기' }
            ],
            paper: '<b>참고 문헌:</b> Peter Bruce & Andrew Bruce (2020), <i>Practical Statistics for Data Scientists</i>, Ch. 1 (Robust Estimates)',
            hud: [
              { label: '강건 탐지', value: 'IQR 1.5배 · MAD 기준', level: 'good' },
              { label: '시스템 오류', value: '원인 규명 후 제거', level: 'warn' },
              { label: '진짜 VIP 극단값', value: '세그먼트 분리 · 캡핑', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'det', x: 24, y: 120, w: 205, h: 175, tone: 'blue', title: '강건 이상치 탐지', sub: 'IQR = Q3 - Q1 / MAD', badge: 'DETECT', badgeTone: 'blue', lines: ['• 하한: Q1 - 1.5 × IQR', '• 상한: Q3 + 1.5 × IQR', '• 극단값 샘플 10건 육안 확인'] },
                { id: 'err', x: 300, y: 45, w: 220, h: 145, tone: 'red', title: '유형 A: 데이터 오류/봇', sub: '결제액 -50,000원, 1초에 900클릭', badge: 'DROP / FIX', badgeTone: 'red', lines: ['• 명백한 시스템 버그 · QA 계정', '• 필터링 제외 + 로그팀 수정 요청'] },
                { id: 'vip', x: 300, y: 225, w: 220, h: 150, tone: 'green', pulse: true, title: '유형 B: 실제 고래(VIP)', sub: '법인 대량 주문 1,200만 원', badge: 'PRESERVE', badgeTone: 'green', lines: ['• 회사 매출의 핵심 (삭제 절대 금지)', '• B2B 별도 세그먼트로 분리 분석', '• 회귀/실험 시 .clip(P99) 캡핑'] },
                { id: 'res', x: 585, y: 120, w: 205, h: 175, tone: 'violet', title: '안정된 추정치 확보', sub: '평균 왜곡 제거 & 분산 축소', badge: 'ROBUST', badgeTone: 'violet', lines: ['• 일반 고객 평균 정확도 회복', '• A/B 테스트 검정력 상승', '• VIP 인사이트 별도 보고'] }
              ],
              wires: [
                { id: 'o1', d: 'M 229 175 L 300 118', style: 'bad', label: '오류 판정', labelX: 264, labelY: 130 },
                { id: 'o2', d: 'M 229 240 L 300 300', style: 'ok', label: '실제 극단값', labelX: 264, labelY: 286 },
                { id: 'o3', d: 'M 520 118 L 585 175', style: 'normal' },
                { id: 'o4', d: 'M 520 300 L 585 240', style: 'ok' }
              ],
              packets: [
                { wire: 'o1', kind: 'bad', count: 1, speed: 0.4 },
                { wire: 'o2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'o4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-3-3-reshape-timeseries',
        unit: '3-3',
        title: '피벗·머지·시계열 리샘플링 & 데이터 정합성 검증',
        subtitle: 'Wide↔Long 구조 변환, 안전한 merge(validate=), 그리고 타임존과 누락 날짜를 다루는 Pandas 핵심기',
        tags: [
          { text: 'Pandas 변환', tone: 'violet' },
          { text: '시계열 전처리', tone: 'blue' }
        ],
        goals: [
          '보고서용 Wide 포맷과 분석·시각화용 Tidy(Long) 포맷 간 melt / pivot_table 자유 변환',
          'pd.merge(..., validate="many_to_one", indicator=True)로 Fan-out 및 미매칭 키 즉시 검출',
          'to_datetime · tz_convert · resample · rolling으로 정확한 시계열 정렬 구현'
        ],
        legend: [
          { kind: 'data', label: 'Tidy 구조 변환' },
          { kind: 'ok', label: '검증된 Merge · 시계열' },
          { kind: 'warn', label: '타임존 · 누락일 보정' }
        ],
        steps: [
          {
            short: 'Tidy Data & 안전한 Merge',
            badge: 'Pandas 필수기',
            badgeTone: 'blue',
            title: 'merge에 validate 옵션 하나만 추가해도 SQL Fan-out 같은 조용한 참사를 막습니다',
            body: '<p>해들리 위컴(Hadley Wickham)의 <span class="term">Tidy Data(깔끔한 데이터)</span> 원칙에 따르면 분석·시각화(Seaborn/Plotly)에 최적인 구조는 <b>"각 변수가 하나의 열, 각 관측치가 하나의 행"</b>인 Long 포맷입니다. 월별 매출이 가로로 펼쳐진 엑셀(Wide)은 <code>pd.melt()</code>로 세로로 세우고, 최종 보고 표는 <code>pivot_table()</code>로 다시 펼칩니다.</p><p>두 DataFrame을 합칠 때는 반드시 <code>pd.merge(orders, users, on=\'user_id\', how=\'left\', validate=\'many_to_one\', indicator=True)</code>를 쓰세요. 우측 <code>users</code>에 중복 키가 끼어 있으면 즉시 에러를 던져 <b>조용한 행 뻥튀기를 원천 차단</b>합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'indicator=True 로 미매칭 키 1초 확인',
              text: '`indicator=True`를 켜면 `_merge` 컬럼에 `both`, `left_only`, `right_only`가 찍힙니다. `df[\'_merge\'].value_counts()`를 확인해 예상치 못한 `left_only`(마스터 테이블에 없는 유령 상품/회원)가 없는지 항상 점검하세요.'
            },
            glossary: [
              {
                term: 'Tidy Data (Long 포맷)',
                easy: '날짜·카테고리 같은 차원이 컬럼명에 퍼져 있지 않고 하나의 열로 정돈되어 groupby와 시각화에 최적화된 구조입니다.',
                analogy: '`[1월, 2월, 3월]` 열을 `[월, 매출]` 두 열로 세로 정리하면 연도가 늘어나도 코드를 고칠 필요가 없습니다.',
                examTip: 'Wide→Long은 `pd.melt()`, Long→Wide는 `df.pivot_table(index=..., columns=..., values=..., aggfunc=...)`를 씁니다.'
              },
              {
                term: 'merge validate 옵션',
                easy: 'Pandas merge 시 기대한 조인 관계(`1:1`, `1:m`, `m:1`)가 실제 데이터와 다르면 즉시 예외를 발생시키는 안전장치입니다.',
                analogy: '전기 플러그 모양이 안 맞으면 아예 안 꽂히게 막아 합선(Fan-out) 사고를 예방하는 것과 같습니다.',
                examTip: '실무 스크립트와 배치 코드에서 `validate` 없는 `pd.merge()`는 언제든 숫자를 망가뜨릴 수 있는 시한폭탄입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'pd.melt() / pivot_table()로 Wide ↔ Tidy(Long) 목적별 변환' },
              { type: 'add', text: 'pd.merge()에 validate & indicator=True 의무 적용' }
            ],
            paper: '<b>참고 문헌:</b> Hadley Wickham (2014), <i>Tidy Data</i>, Journal of Statistical Software Vol. 59 No. 10',
            hud: [
              { label: '분석/차트용', value: 'Tidy (Long) 포맷', level: 'good' },
              { label: '머지 안전장치', value: 'validate="m:1" 강제', level: 'good' },
              { label: '미매칭 진단', value: 'indicator=True 점검', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'wide', x: 24, y: 45, w: 225, h: 145, tone: 'sand', title: 'Wide 포맷 (엑셀 보고용)', sub: '2025_01 | 2025_02 | 2025_03', badge: 'WIDE', badgeTone: 'amber', lines: ['• 사람이 눈으로 읽기 편함', '• 월이 늘면 컬럼 계속 추가', '• groupby/차트 자동화 불리'] },
                { id: 'long', x: 24, y: 225, w: 225, h: 150, tone: 'blue', pulse: true, title: 'Tidy / Long 포맷 (분석용)', sub: 'month | category | revenue', badge: 'TIDY DATA', badgeTone: 'blue', lines: ['• pd.melt()로 변환', '• groupby · Seaborn 즉시 호환', '• 시계열·모델 피처 표준 형태'] },
                { id: 'mrg', x: 315, y: 115, w: 225, h: 185, tone: 'violet', title: '검증된 Merge 게이트', sub: 'validate="m:1", indicator=True', badge: 'SAFE MERGE', badgeTone: 'violet', lines: ['• 우측 키 중복 시 즉시 Error!', '• _merge 값 분포 점검:', '  both: 99.4% / left_only: 0.6%', '• 조용한 Fan-out 0건 보장'] },
                { id: 'out', x: 600, y: 115, w: 190, h: 185, tone: 'green', title: '정합성 완료 테이블', sub: '분석 · 피벗 보고서 생성', badge: 'READY', badgeTone: 'green', lines: ['• 행 수 불변 확인 완료', '• 총 매출 합계 100% 일치', '• pivot_table로 최종 요약'] }
              ],
              wires: [
                { id: 'r1', d: 'M 136 190 L 136 225', style: 'normal', label: 'melt()', labelX: 162, labelY: 210 },
                { id: 'r2', d: 'M 249 280 L 315 225', style: 'ok' },
                { id: 'r3', d: 'M 540 208 L 600 208', style: 'ok', label: '검증 통과', labelX: 570, labelY: 194 }
              ],
              packets: [
                { wire: 'r1', kind: 'meta', count: 1, speed: 0.35 },
                { wire: 'r2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'r3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '시계열 리샘플링 & 타임존 보정',
            badge: '시계열 핵심',
            badgeTone: 'green',
            title: 'UTC 로그를 KST로 안 바꾸면 한국 밤 10시 주문이 "다음 날" 매출로 넘어갑니다',
            body: '<p>서버 로그는 국제 표준시(<b>UTC</b>)로 저장되지만, 한국 비즈니스 일매출은 <b>KST(UTC+9)</b> 자정 기준입니다. UTC 그대로 날짜를 자르면 한국 시간 <b>오전 0시~9시 주문이 전날로, 밤 시간 이벤트가 어긋나</b> 프로모션 효과가 반토막 납니다. Pandas에서는 <code>pd.to_datetime(s, utc=True).dt.tz_convert(\'Asia/Seoul\')</code>로 정확히 변환해야 합니다.</p><p>그 후 DatetimeIndex에서 <code>df.resample(\'W-MON\').sum()</code>으로 주간 집계하고, 거래가 없어 빈 날짜는 <code>asfreq(\'D\', fill_value=0)</code>으로 채운 뒤 <code>rolling(7).mean()</code>을 적용해야 정확한 이동평균이 나옵니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'resample(\'W\') 기본값은 일요일 마감!',
              text: 'Pandas `resample(\'W\')`는 기본이 일요일 종료(월~일)이며 라벨도 일요일 날짜로 찍힙니다. 팀 기준이 월요일 시작 라벨이라면 `resample(\'W-MON\', label=\'left\', closed=\'left\')`처럼 경계 옵션을 명시하세요.'
            },
            glossary: [
              {
                term: '리샘플링 (Resampling)',
                easy: '시계열 데이터의 시간 간격을 분→일(다운샘플링) 또는 일→시간(업샘플링) 단위로 재집계하는 연산입니다.',
                analogy: '초 단위로 찍힌 거래 영수증을 "일별 매출 합계"나 "월별 매출 합계" 달력으로 다시 묶는 것과 같습니다.',
                examTip: '다운샘플링 시 매출은 `.sum()`, 활성 유저는 `.nunique()`, 재고는 `.last()`처럼 지표 성격에 맞는 집계 함수를 써야 합니다.'
              },
              {
                term: 'UTC vs KST (Timezone Offset)',
                easy: 'UTC는 세계 협정 표준시이며, 한국 표준시(KST)는 UTC보다 정확히 9시간 빠릅니다(UTC+9).',
                analogy: 'UTC 15:00는 한국 시간 자정(00:00)이므로 타임존 변환을 빼먹으면 하루 경계가 9시간 통째로 밀립니다.',
                examTip: '글로벌 서비스는 DW에 UTC로 저장하고, 분석·대시보드 집계 단계에서만 현지 타임존(`Asia/Seoul`)으로 변환하는 것이 원칙입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'tz_convert("Asia/Seoul")로 UTC → KST 일자 경계 정확 보정' },
              { type: 'add', text: 'asfreq("D", fill_value=0)로 빈 날짜 채운 뒤 rolling(7) 계산' }
            ],
            paper: '<b>참고 문헌:</b> Wes McKinney (2022), <i>Python for Data Analysis</i> (3rd ed.), Ch. 11 (Time Series)',
            hud: [
              { label: '타임존 변환', value: 'UTC → Asia/Seoul (+9h)', level: 'good' },
              { label: '누락 날짜', value: 'asfreq("D", fill_value=0)', level: 'good' },
              { label: '주간 경계', value: 'W-MON · label/closed 명시', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'utc', x: 24, y: 120, w: 195, h: 175, tone: 'amber', title: 'UTC 원시 타임스탬프', sub: '2025-05-01 16:30:00Z', badge: 'UTC+0', badgeTone: 'amber', lines: ['• 그대로 자르면 5월 1일 집계', '• 실제 한국 시각은 5월 2일 01:30', '• 새벽 타임세일 날짜 오류 유발'] },
                { id: 'kst', x: 285, y: 120, w: 215, h: 175, tone: 'blue', pulse: true, title: 'KST 변환 & 빈 날짜 보정', sub: 'tz_convert + asfreq("D")', badge: 'KST + SPINE', badgeTone: 'blue', lines: ['• 2025-05-02 01:30:00+09:00', '• 매출 0원인 날도 행 생성(0)', '• 정렬: sort_index() 필수'] },
                { id: 'rs', x: 570, y: 45, w: 220, h: 145, tone: 'green', title: '리샘플링 (resample)', sub: '일/주/월 비즈니스 달력 집계', badge: 'RESAMPLE', badgeTone: 'green', lines: ['• 매출 → .sum()', '• 유저 → .nunique()', '• 재고/잔액 → .last()'] },
                { id: 'rl', x: 570, y: 225, w: 220, h: 145, tone: 'violet', title: '이동창 (rolling · shift)', sub: '7일 이동평균 & WoW 비교', badge: 'ROLLING', badgeTone: 'violet', lines: ['• .rolling(7).mean()', '• .pct_change(7) → WoW 증감', '• 미래 데이터 누수 없음'] }
              ],
              wires: [
                { id: 'tz1', d: 'M 219 208 L 285 208', style: 'normal', label: '+9시간', labelX: 252, labelY: 194 },
                { id: 'tz2', d: 'M 500 170 L 570 118', style: 'ok' },
                { id: 'tz3', d: 'M 500 245 L 570 298', style: 'ok' }
              ],
              packets: [
                { wire: 'tz1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'tz2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'tz3', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'da-3-4-reproducible-pipeline',
        unit: '3-4',
        title: '재현 가능한 EDA 자동화 파이프라인 설계',
        subtitle: '셀 실행 순서가 꼬인 스파게티 노트북에서 벗어나, 버튼 한 번으로 매주 검증·재현되는 분석 코드 만들기',
        tags: [
          { text: '재현성', tone: 'mint' },
          { text: '파이프라인', tone: 'violet' }
        ],
        goals: [
          '주피터 노트북의 은닉 상태(Hidden State)와 하드코딩이 분석 신뢰도를 무너뜨리는 구조 이해',
          'Pandas 메서드 체이닝(.assign, .query, .pipe)으로 원본 불변·가독성 높은 변환 흐름 구축',
          'assert / Pandera 스키마 검증과 파라미터화로 매주 자동 실행되는 리포트 파이프라인 설계'
        ],
        legend: [
          { kind: 'bad', label: '재현 불가 노트북' },
          { kind: 'data', label: '순수 함수 .pipe()' },
          { kind: 'ok', label: '자동 검증 리포트' }
        ],
        steps: [
          {
            short: '일회성 노트북 지옥 탈출',
            badge: '안티패턴',
            badgeTone: 'red',
            title: '"지난주 숫자 다시 뽑아주세요"에 3시간이 걸린다면, 코드가 아니라 상태가 꼬인 것입니다',
            body: '<p>주피터 노트북에서 셀을 위아래로 마구잡이로 재실행하면 메모리에는 남아있지만 코드에는 지워진 변수(<span class="term">은닉 상태, Hidden State</span>)가 생깁니다. 다음 주에 "Restart & Run All"을 누르면 에러가 나거나 지난주와 다른 숫자가 나오는 참사가 벌어집니다.</p><p>또한 파일 경로(<code>"C:/Users/me/Desktop/final_v3.csv"</code>)와 날짜(<code>"2025-05-01"</code>)가 셀 중간중간 하드코딩되어 있으면 동료가 리뷰하거나 자동화할 수 없습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '커밋·공유 전 절대 규칙: "Restart Kernel & Run All"',
              text: '어떤 분석 리포트든 슬랙이나 팀에 숫자를 공유하기 직전에는 반드시 커널을 완전히 초기화(Restart)하고 1번 셀부터 끝까지 단 한 번에 무오류로 통과하는지 확인하세요.'
            },
            glossary: [
              {
                term: '재현성 (Reproducibility)',
                easy: '누가 언제 다시 실행하더라도 동일한 원본 데이터에서 100% 똑같은 분석 결과와 차트가 나오는 성질입니다.',
                analogy: '손맛으로 대충 끓인 찌개가 아니라 정확한 계량 레시피로 누가 만들어도 같은 맛이 나는 프랜차이즈 표준과 같습니다.',
                examTip: '분석가 신뢰도의 절반은 "지난달 보고서 숫자를 지금 다시 검증해도 정확히 일치하는가"에서 결정됩니다.'
              },
              {
                term: '은닉 상태 (Hidden State)',
                easy: '노트북 셀을 비순차적으로 실행·수정하면서 현재 코드 텍스트와 메모리 속 변수 상태가 어긋나 버린 현상입니다.',
                analogy: '설계도에서는 벽을 지웠는데 실제 모델하우스에는 옛날 벽이 그대로 서 있는 것과 같습니다.',
                examTip: '원본 `df`를 제자리 수정(`inplace=True`)하는 습관을 버리고 새 객체 반환 체이닝을 쓰면 은닉 상태가 급감합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '비순차 셀 실행, 로컬 절대경로 하드코딩, 원본 df 무분별 덮어쓰기' },
              { type: 'add', text: '상단 설정 블록(날짜/경로 파라미터) + Restart & Run All 검증 습관화' }
            ],
            paper: '<b>참고 문헌:</b> Joel Grus / Pimentel et al. (2019), <i>A Large-Scale Study About Quality and Reproducibility of Jupyter Notebooks</i>, MSR',
            hud: [
              { label: '노트북 실패율', value: '재실행 시 약 75% 오류', level: 'bad' },
              { label: '핵심 원인', value: '은닉 상태 · 하드코딩', level: 'bad' },
              { label: '최소 방어선', value: 'Restart & Run All 통과', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'nb', x: 24, y: 50, w: 220, h: 150, tone: 'red', pulse: 'bad', title: '스파게티 노트북', sub: '셀 실행 순서: [1]→[5]→[2]→[4]', badge: 'HIDDEN STATE', badgeTone: 'red', lines: ['• df_final_v2_real 변수 난립', '• inplace=True로 원본 훼손', '• 날짜·경로 15곳 하드코딩'] },
                { id: 'fail', x: 24, y: 230, w: 220, h: 145, tone: 'amber', title: '다음 주 재요청 시 붕괴', sub: 'Restart & Run All 즉시 실패', badge: 'NOT REPRODUCIBLE', badgeTone: 'amber', lines: ['• 지난주 보고 숫자 재현 불가', '• 동료 코드 리뷰 불가능', '• 매주 3시간 수동 복붙 반복'] },
                { id: 'pipe', x: 315, y: 115, w: 220, h: 185, tone: 'blue', pulse: true, title: '모듈화 구조 전환', sub: 'Config → Extract → Clean → Plot', badge: 'CLEAN CODE', badgeTone: 'blue', lines: ['• 상단 CONFIG 1곳에 기간 설정', '• 전처리 로직 함수(.py) 분리', '• 원본 데이터 읽기 전용 유지', '• Git으로 변경 이력 관리'] },
                { id: 'ok', x: 595, y: 115, w: 195, h: 185, tone: 'green', title: '신뢰할 수 있는 자산', sub: '1클릭 주간 자동 갱신', badge: 'REPRODUCIBLE', badgeTone: 'green', lines: ['• 누구나 100% 동일 수치 재현', '• 주간 리포트 3시간 → 1분', '• 시니어 분석가 코드 품격'] }
              ],
              wires: [
                { id: 'p1', d: 'M 134 200 L 134 230', style: 'bad' },
                { id: 'p2', d: 'M 244 130 L 315 180', style: 'normal', label: '리팩토링', labelX: 278, labelY: 140 },
                { id: 'p3', d: 'M 535 208 L 595 208', style: 'ok', label: '자동화', labelX: 565, labelY: 194 }
              ],
              packets: [
                { wire: 'p1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'p2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'p3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '.pipe() 체이닝 & 데이터 계약 검증',
            badge: '자동화 설계',
            badgeTone: 'green',
            title: '함수 파이프라인(.pipe) 끝에 assert / Pandera 검문소를 세워 불량 데이터를 자동 차단하세요',
            body: '<p>Pandas의 <span class="term">메서드 체이닝(.pipe / .assign / .query)</span>을 쓰면 전처리 단계가 위에서 아래로 레시피처럼 읽힙니다: <code>clean_df = (raw.pipe(fix_timezone).pipe(dedup_orders).assign(net_rev=lambda d: d.rev - d.refund).query("net_rev >= 0"))</code>.</p><p>여기에 각 단계마다 <b>데이터 계약(Data Contract)</b> 검증인 <code>assert clean_df[\'order_id\'].is_unique</code>나 <code>Pandera</code> 스키마 체크를 붙이면, 어느 날 원천 DB에 음수 매출이나 NULL 키가 들어왔을 때 <b>잘못된 차트가 임원에게 발송되기 전에 파이프라인이 스스로 멈추고 경고</b>합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '주간 자동화 EDA 리포트 실무 아키텍처',
              text: 'SQL(DW 추출) → Python `.pipe()` 정제 + Pandera 검증 → 지표/차트 생성 → Markdown/HTML 또는 슬랙 요약 전송으로 엮어 두면 반복 리포팅 시간을 아껴 고부가가치 심층 분석에 집중할 수 있습니다.'
            },
            glossary: [
              {
                term: '메서드 체이닝 (.pipe / .assign)',
                easy: '중간 임시 변수를 난립시키지 않고 여러 전처리 함수를 점(.)으로 이어 붙여 원본 불변 파이프라인을 만드는 패턴입니다.',
                analogy: '세차장 컨베이어 벨트처럼 데이터가 [세척 → 헹굼 → 건조] 공정을 순서대로 통과하며 깔끔하게 나오는 구조입니다.',
                examTip: '`.pipe(func)`를 쓰면 복잡한 도메인 전처리 함수를 이름 붙여 삽입할 수 있어 가독성과 단위 테스트가 극대화됩니다.'
              },
              {
                term: '데이터 스키마 검증 (assert / Pandera)',
                easy: '컬럼 타입, 허용 범위(>=0), 결측 금지, 유일키 조건을 코드로 선언해 불량 데이터 유입 시 자동 차단하는 검문소입니다.',
                analogy: '소프트웨어의 단위 테스트(Unit Test)를 데이터프레임 자체에 적용하는 데이터 품질 방화벽입니다.',
                examTip: '최소한 [행 수 > 0, PK 유일성, 핵심 지표 NaN 비율 < 임계치, 총합 범위] 4개 assert만 넣어도 대형 보고 사고를 막습니다.'
              }
            ],
            changes: [
              { type: 'add', text: '.pipe() · .assign() 기반 원본 불변(Immutable) 전처리 파이프라인' },
              { type: 'add', text: 'assert / Pandera 4대 데이터 계약 검문소로 불량 리포트 발송 원천 차단' }
            ],
            paper: '<b>참고 문헌:</b> Matt Harrison (2021), <i>Effective Pandas</i> / Niels Bantilan (2020), <i>Pandera: Statistical Data Validation</i>, SciPy',
            hud: [
              { label: '코드 패턴', value: '.pipe() 순수 함수 체인', level: 'good' },
              { label: '품질 방화벽', value: 'assert / Pandera 게이트', level: 'good' },
              { label: '운영 효과', value: '반복 리포트 완전 자동화', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'in', x: 24, y: 120, w: 170, h: 175, tone: 'blue', title: '1. DW SQL 추출', sub: '파라미터(start_dt)', badge: 'EXTRACT', badgeTone: 'blue', lines: ['• 원본 읽기 전용', '• Parquet 캐싱'] },
                { id: 'ch', x: 235, y: 120, w: 195, h: 175, tone: 'violet', pulse: true, title: '2. .pipe() 정제 체인', sub: '순수 함수 3단계 결합', badge: 'TRANSFORM', badgeTone: 'violet', lines: ['• .pipe(convert_kst)', '• .pipe(dedup_keys)', '• .assign(net_rev=...)', '• 원본 훼손 0%'] },
                { id: 'val', x: 470, y: 120, w: 160, h: 175, tone: 'amber', title: '3. Pandera 검문소', sub: 'Data Contract 체크', badge: 'VALIDATE', badgeTone: 'amber', lines: ['• PK 유일성 OK?', '• 매출 >= 0 OK?', '• 행 수 급감 없음?', '• 실패 시 즉시 중단!'] },
                { id: 'rep', x: 665, y: 120, w: 130, h: 175, tone: 'green', title: '4. 자동 리포트', sub: 'HTML · Slack', badge: 'DELIVER', badgeTone: 'green', lines: ['• 핵심 KPI 요약', '• 이상치 알림', '• 차트 자동 첨부'] }
              ],
              wires: [
                { id: 'a1', d: 'M 194 208 L 235 208', style: 'normal' },
                { id: 'a2', d: 'M 430 208 L 470 208', style: 'normal' },
                { id: 'a3', d: 'M 630 208 L 665 208', style: 'ok' }
              ],
              packets: [
                { wire: 'a1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'a2', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'a3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
