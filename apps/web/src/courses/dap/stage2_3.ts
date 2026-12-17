import type { CourseModule } from '@diagram-hub/shared';

export const dapStage2_3: CourseModule[] = [
  {
    id: 'dap-m2',
    code: 'Stage 2',
    title: '[2과목] 데이터 요건 분석',
    color: '#2563eb',
    lessons: [
      {
        id: 'dap-2-1-req-rtm',
        unit: '2-1',
        title: '업무 요구사항 수집 · 분석 · 추적성 매트릭스(RTM)',
        subtitle: '현업의 모호한 요구를 데이터 요구사항으로 구조화하고 끝까지 누락 없이 추적하는 방법',
        tags: [
          { text: '2과목 요건분석', tone: 'blue' },
          { text: 'RTM 추적성', tone: 'mint' }
        ],
        goals: [
          '데이터 요건 분석 4단계(정보 요구사항 조사 → 정리 → 분석 → 검증)의 체계적 절차 이해',
          '인터뷰·워크숍·문서분석·프로토타이핑 등 요구사항 수집 기법의 장단점 구분',
          '요구사항 추적성 매트릭스(RTM)로 요구사항이 엔터티·테이블·테스트까지 누락 없이 반영됨을 검증하는 원리 파악'
        ],
        legend: [
          { kind: 'data', label: '현업 요구 수집' },
          { kind: 'meta', label: '요건 정제 · 구조화' },
          { kind: 'ok', label: 'RTM 양방향 추적' }
        ],
        steps: [
          {
            short: '정보 요구사항 수집·분석',
            badge: '요건 도출',
            badgeTone: 'blue',
            title: '현업은 "화면이 불편하다"고 말하지만, DA는 그 말 속에서 "숨겨진 데이터와 규칙"을 캐냅니다',
            body: '<p><span class="term">데이터 요건 분석</span>은 비즈니스 업무에 필요한 데이터가 무엇인지 빠짐없이 찾아내어 명확히 문서화하는 2과목의 핵심 활동입니다. 현업 인터뷰, JAD(합동애플리케이션설계) 워크숍, 현행 장표·보고서 분석, 설문조사 등 다양한 기법으로 <span class="term">정보 요구사항</span>을 수집합니다.</p><p>수집된 원시 요구사항에는 부서 간 충돌, 중복 표현, 구현 방식 편향이 섞여 있으므로 <b>기능 요구사항(무엇을 처리하는가)</b>과 <b>비기능 요구사항(성능·보안·보존기간)</b>으로 분류하고, <b>명확성·완전성·일관성·검증 가능성</b> 기준으로 정제해야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 의사의 문진과 혈액검사',
              text: '환자가 "피곤하다"고 말하면 의사가 증상·생활습관을 질문(인터뷰)하고 과거 진료기록(현행 문서)을 대조해 정확한 병명을 진단하듯, DA도 현업의 불평을 데이터 엔터티와 업무 규칙(BR)으로 번역합니다.'
            },
            glossary: [
              {
                term: '정보 요구사항 (Information Requirements)',
                easy: '업무 수행과 의사결정을 위해 시스템이 반드시 저장·가공·제공해야 하는 데이터의 내용과 규칙 명세입니다.',
                analogy: '요리를 시작하기 전에 필요한 식재료 목록과 신선도·용량 조건을 정리한 장보기 리스트입니다.',
                examTip: '정보 요구사항은 데이터 모델링(4과목)의 직접 입력물이므로 누락·모호성이 없어야 합니다.'
              },
              {
                term: 'JAD (Joint Application Design) 워크숍',
                easy: '현업 담당자, DA, 개발자, 진행자(Facilitator)가 한자리에 모여 집중 토론으로 요구사항을 신속히 합의하는 기법입니다.',
                analogy: '건축주·설계사·시공사가 회의실에 모여 2박 3일간 도면 시안을 즉시 수정하며 합의하는 집중 회의입니다.',
                examTip: '부서 간 용어·규칙 충돌을 현장에서 즉시 조정할 수 있어 개별 인터뷰보다 합의 속도가 빠릅니다.'
              },
              {
                term: '업무 규칙 (BR, Business Rule)',
                easy: '조직의 업무를 통제하거나 제약하는 정책·조건(예: "VIP 고객만 분할결제 가능")입니다.',
                analogy: '카드 게임에서 "한 턴에 카드는 최대 2장만 낼 수 있다"처럼 반드시 지켜야 하는 게임 룰입니다.',
                examTip: '업무 규칙은 모델링에서 관계의 선택성(필수/선택), 기수성(1:N), 도메인 제약조건으로 직접 변환됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '다각도 수집: 인터뷰 · JAD 워크숍 · 장표/보고서 분석 · 현행 DB 조사' },
              { type: 'add', text: '요건 정제: 중복 제거 · 부서 간 용어 충돌 해소 · 기능/비기능 요건 분류' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 2과목 1장 정보 요구사항 개요',
            hud: [
              { label: '수집 절차', value: '조사 → 정리 → 분석 → 검증', level: 'good' },
              { label: '합의 기법', value: 'JAD 워크숍 (충돌 해소)', level: 'good' },
              { label: '핵심 산출물', value: '정보 요구사항 정의서', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 24, y: 38, w: 220, h: 344, tone: 'blue', title: '요구사항 원천 (Sources)', sub: '현업 · 문서 · 현행 시스템', badge: 'COLLECT', badgeTone: 'blue', lines: ['• 경영진/실무자 인터뷰', '• JAD 집중 워크숍', '• 엑셀 장표 · 법정 보고서', '• 현행 시스템 화면 · DB', '• 법규 및 컴플라이언스'] },
                { id: 'proc', x: 288, y: 92, w: 230, h: 236, tone: 'violet', pulse: true, title: '요건 정리 · 구조화', sub: '충돌 해소 & 명확화', badge: 'ANALYZE', badgeTone: 'violet', lines: ['• 중복·모호한 표현 제거', '• 기능 vs 비기능 요건 분류', '• 업무 규칙(BR) 명시화', '• 고유 요구사항 ID 부여'] },
                { id: 'out', x: 560, y: 92, w: 228, h: 236, tone: 'green', title: '확정 요구사항 명세', sub: '모델링 직접 입력물', badge: 'VERIFIED', badgeTone: 'green', lines: ['• 완전성 · 일관성 검증', '• 이해관계자 공식 승인', '• 데이터 모델/표준화 연계', '• RTM 추적 기준선 확정'] }
              ],
              wires: [
                { id: 'w1', d: 'M 244 210 L 288 210', style: 'normal', label: '원시 요건', labelX: 266, labelY: 196 },
                { id: 'w2', d: 'M 518 210 L 560 210', style: 'ok', label: '정제·승인', labelX: 539, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: '요구사항 추적성 매트릭스(RTM)',
            badge: '누락 방지',
            badgeTone: 'green',
            title: 'RTM은 요구사항 ID를 엔터티·테이블·테스트까지 1:1로 묶어 "누락"과 "범위 이탈"을 막습니다',
            body: '<p>대규모 프로젝트에서 요구사항이 500건에 달하면, 설계 도중 어떤 요구가 빠졌는지, 반대로 요구에도 없는 테이블을 누군가 임의로 만들었는지 파악하기 어렵습니다. 이를 통제하는 표가 <span class="term">요구사항 추적성 매트릭스(RTM, Requirements Traceability Matrix)</span>입니다.</p><p>RTM은 <b>순방향 추적(Forward: 요구사항 → 엔터티 → 물리 테이블 → 테스트)</b>으로 요구사항 구현 누락을 방지하고, <b>역방향 추적(Backward: 테이블 → 엔터티 → 원본 요구사항)</b>으로 불필요한 기능 추가(Gold Plating)와 변경 시 파급 영향도를 즉시 파악하게 해줍니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험 단골 포인트: 순방향 추적 vs 역방향 추적',
              text: '순방향(Forward)은 "모든 고객 요구가 빠짐없이 설계·테스트에 반영되었는가?"를 검증하고, 역방향(Backward)은 "이 테이블/컬럼이 도대체 어느 요구사항 때문에 존재하는가? 바뀌면 어디가 영향받는가?"를 검증합니다.'
            },
            glossary: [
              {
                term: '요구사항 추적성 매트릭스 (RTM)',
                easy: '각 요구사항에 고유 ID를 붙이고 분석·설계(엔터티)·구현(테이블)·테스트 산출물과 매핑해 연결 상태를 관리하는 표입니다.',
                analogy: '택배 송장 번호 하나로 주문 → 물류센터 → 배송기사 → 수령 완료까지 전 구간을 실시간 추적하는 시스템입니다.',
                examTip: '변경 관리 시 특정 요구사항이 바뀌면 RTM을 타고 영향받는 엔터티와 SQL, 테스트 케이스를 즉시 식별할 수 있습니다.'
              },
              {
                term: '범위 크립 (Scope Creep)',
                easy: '공식 승인 없이 프로젝트 진행 도중 요구사항이 야금야금 늘어나 일정과 예산이 무너지는 현상입니다.',
                analogy: '집 인테리어 공사 중에 "여기도 선반 하나만 추가해 주세요"가 쌓여 공사비와 기간이 두 배가 되는 상황입니다.',
                examTip: 'RTM의 역방향 추적을 통해 근거 요구사항이 없는 불필요한 설계 추가를 차단합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '순방향 추적(Forward): REQ-001 → 엔터티 → 테이블 → 테스트 누락 제로화' },
              { type: 'add', text: '역방향 추적(Backward): 변경 영향도 분석 및 미승인 범위 이탈 차단' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 2과목 2장 정보 요구사항 관리 및 검증',
            hud: [
              { label: '순방향(Forward)', value: '요건 → 설계·테스트 누락 방지', level: 'good' },
              { label: '역방향(Backward)', value: '설계 → 원천 요건 · 영향도', level: 'good' },
              { label: '핵심 키', value: '고유 요구사항 ID', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'r1', x: 24, y: 112, w: 166, h: 196, tone: 'blue', title: '요구사항 ID', sub: 'REQ-001 ~ REQ-500', badge: 'REQ', badgeTone: 'blue', lines: ['• REQ-101: 배송지 다중 등록', '• REQ-102: 쿠폰 중복 제한', '• REQ-103: 등급 변경 이력'] },
                { id: 'r2', x: 220, y: 112, w: 170, h: 196, tone: 'violet', pulse: true, title: '논리 데이터 모델', sub: '엔터티 · 속성 · 관계', badge: 'LOGICAL', badgeTone: 'violet', lines: ['• 고객배송지 엔터티(1:N)', '• 주문할인내역 엔터티', '• 고객등급이력(선분이력)'] },
                { id: 'r3', x: 420, y: 112, w: 170, h: 196, tone: 'amber', title: '물리 테이블 · API', sub: 'TB_CUST_ADDR 등', badge: 'PHYSICAL', badgeTone: 'amber', lines: ['• TB_CUST_ADDR', '• TB_ORD_COUPON', '• TB_CUST_GRD_HIST'] },
                { id: 'r4', x: 620, y: 112, w: 168, h: 196, tone: 'green', title: '검증 · 테스트', sub: 'TC-101 ~ TC-500', badge: 'TEST', badgeTone: 'green', lines: ['• 단위/통합 테스트 통과', '• 요구 대비 100% 반영', '• 변경 시 역추적 완료'] }
              ],
              wires: [
                { id: 'f1', d: 'M 190 185 L 220 185', style: 'ok', label: '순방향', labelX: 205, labelY: 172 },
                { id: 'f2', d: 'M 390 185 L 420 185', style: 'ok' },
                { id: 'f3', d: 'M 590 185 L 620 185', style: 'ok' },
                { id: 'b1', d: 'M 620 238 L 590 238', style: 'warn', label: '역추적', labelX: 605, labelY: 256 },
                { id: 'b2', d: 'M 420 238 L 390 238', style: 'warn' },
                { id: 'b3', d: 'M 220 238 L 190 238', style: 'warn' }
              ],
              packets: [
                { wire: 'f1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'f2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'f3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'b1', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'b2', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'b3', kind: 'warn', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-2-2-crud-matrix',
        unit: '2-2',
        title: '정보 요구사항 상관 분석: CRUD 매트릭스 완전 정복',
        subtitle: '업무 프로세스(행)와 데이터 엔터티(열)를 교차 검증해 유령 테이블과 누락 기능을 잡아내는 마법의 표',
        tags: [
          { text: 'CRUD 매트릭스', tone: 'violet' },
          { text: '상관 분석', tone: 'mint' }
        ],
        goals: [
          '프로세스(How)와 데이터 엔터티(What) 간의 C(생성)·R(읽기)·U(수정)·D(삭제) 상관관계 작성법 습득',
          'CRUD 매트릭스 정합성 검증 규칙(모든 엔터티에 C와 R 필수, 프로세스에 최소 1개 이상 기호 필수) 완벽 암기',
          'CRUD 클러스터링을 통해 독립적인 업무 영역(서브시스템)과 데이터 분포·이행 순서를 도출하는 원리 이해'
        ],
        legend: [
          { kind: 'ok', label: '정상 C·R·U·D 매핑' },
          { kind: 'bad', label: 'C 누락 / R 누락 오류' },
          { kind: 'meta', label: '클러스터링 · 영역 분할' }
        ],
        steps: [
          {
            short: 'CRUD 매트릭스 검증 규칙',
            badge: '필기 최빈출',
            badgeTone: 'violet',
            title: 'C(생성)가 없는 엔터티는 유령 데이터이고, R(읽기)이 없는 엔터티는 쓰레기통입니다',
            body: '<p><span class="term">CRUD 매트릭스</span>는 세로축에 <b>업무 프로세스(단위 기능)</b>를, 가로축에 <b>데이터 엔터티</b>를 놓고 교차 칸에 Create(C), Read(R), Update(U), Delete(D)를 표시하는 상관 분석 도구입니다. 한 칸에 여러 작업이 동시에 일어나면 보통 <code>C &gt; D &gt; U &gt; R</code> 우선순위로 표기하거나 모두 병기합니다.</p><p>CRUD 매트릭스의 진가는 <b>오류 검출</b>에 있습니다. ① 어떤 엔터티 열에 <b>C가 하나도 없으면</b> 데이터를 넣는 프로세스가 누락된 오류입니다. ② 반대로 <b>R이 하나도 없으면</b> 저장만 해두고 아무도 쓰지 않는 불필요한 엔터티입니다. ③ 어떤 프로세스 행에 <b>C·R·U·D가 전혀 없으면</b> 데이터와 무관하거나 분석이 빠진 프로세스입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 단골 함정: C가 반드시 1개만 있어야 하는가? 아니다!',
              text: '엔터티에 C(생성)는 최소 1개 이상 반드시 있어야 하지만, 업무에 따라 두 개 이상의 프로세스(예: 온라인 주문, 전화 주문)가 같은 엔터티에 C를 수행할 수도 있습니다. 단, C가 "0개"이거나 R이 "0개"이면 무조건 결함입니다!'
            },
            glossary: [
              {
                term: 'CRUD 매트릭스 (Process-Entity Matrix)',
                easy: '업무 프로세스(행)가 어떤 데이터 엔터티(열)를 생성(C)·조회(R)·수정(U)·삭제(D)하는지 표로 정리해 정합성을 검증하는 기법입니다.',
                analogy: '회사 직원(행)과 회의실/장비(열) 사용표를 만들어 "아무도 예약 안 하는 방"과 "장비 없이 일하는 팀"을 찾아내는 점검표입니다.',
                examTip: 'DAP 2과목과 4과목 모두에서 1순위로 출제됩니다. "엔터티당 C≥1, R≥1 필수, 프로세스당 최소 1개 이상 필수"를 기억하세요.'
              },
              {
                term: '상관 모델링 (Correlation Modeling)',
                easy: '프로세스 모델(기능)과 데이터 모델(구조)이 서로 모순이나 누락 없이 맞물리는지 교차 검증하는 활동입니다.',
                analogy: '자동차 엔진 설계도(기능)와 차체 프레임 설계도(구조)를 겹쳐 볼트 구멍이 정확히 맞는지 확인하는 검수입니다.',
                examTip: '프로세스 중심 설계와 데이터 중심 설계의 간극을 메워 주는 핵심 다리가 바로 CRUD 매트릭스입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '엔터티(열) 검증: 모든 엔터티는 반드시 최소 1개의 C(생성)와 1개의 R(조회) 보유' },
              { type: 'add', text: '프로세스(행) 검증: 모든 단위 프로세스는 최소 1개 이상의 CRUD 연산 수행' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 2과목 2장 정보 요구사항 상관 분석(CRUD)',
            hud: [
              { label: '엔터티 필수', value: 'C ≥ 1 및 R ≥ 1', level: 'good' },
              { label: 'C 누락 의미', value: '생성 기능 누락 (결함)', level: 'bad' },
              { label: 'R 누락 의미', value: '미사용 엔터티 (결함)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'ok_e', x: 24, y: 38, w: 358, h: 162, tone: 'green', pulse: true, title: '정상 엔터티 · 프로세스 패턴', sub: 'C와 R이 모두 존재하는 건강한 매트릭스', badge: 'VALID', badgeTone: 'green', lines: ['• 회원가입 → [고객: C] [약관: R]', '• 주문접수 → [고객: R] [상품: R] [주문: C]', '• 배송처리 → [주문: U] [배송: C]', '• 정산집계 → [주문: R] [배송: R] [정산: C]'] },
                { id: 'bad_c', x: 424, y: 38, w: 364, h: 162, tone: 'red', pulse: 'bad', title: '결함 1: C(생성)가 0개인 엔터티', sub: '예: [쿠폰이력] 열에 R, U만 있고 C 없음', badge: 'NO CREATE', badgeTone: 'red', lines: ['• 원인: 쿠폰 발급 프로세스 누락', '• 또는 외부 시스템 인터페이스 미정의', '• 조치: 생성 프로세스 추가 또는 연계 명시'] },
                { id: 'bad_r', x: 24, y: 226, w: 358, h: 162, tone: 'amber', title: '결함 2: R(조회)이 0개인 엔터티', sub: '예: [로그백업] 열에 C만 있고 R 없음', badge: 'NO READ', badgeTone: 'amber', lines: ['• 원인: 조회/분석/보고서 기능 누락', '• 또는 불필요한 엔터티 과잉 설계', '• 조치: 활용 프로세스 도출 또는 엔터티 제거'] },
                { id: 'bad_p', x: 424, y: 226, w: 364, h: 162, tone: 'red', title: '결함 3: CRUD가 텅 빈 프로세스', sub: '예: [월말 마감검토] 행이 모두 공백', badge: 'EMPTY ROW', badgeTone: 'red', lines: ['• 원인: 필요한 엔터티 도출 누락', '• 또는 전산화 대상이 아닌 수작업 업무', '• 조치: 대상 엔터티 추가 또는 범위 제외'] }
              ],
              wires: [
                { id: 'w1', d: 'M 382 119 L 424 119', style: 'bad', label: '검출', labelX: 403, labelY: 106 },
                { id: 'w2', d: 'M 203 200 L 203 226', style: 'warn' },
                { id: 'w3', d: 'M 606 200 L 606 226', style: 'bad' }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w3', kind: 'bad', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: 'CRUD 클러스터링 활용',
            badge: '아키텍처 응용',
            badgeTone: 'blue',
            title: 'CRUD의 C를 대각선으로 모으면(Affinity Clustering) 시스템 경계와 개발 순서가 드러납니다',
            body: '<p>CRUD 매트릭스의 행(프로세스)과 열(엔터티)을 무작위로 두지 않고, <b>C(생성) 연산이 왼쪽 위에서 오른쪽 아래 대각선 방향</b>으로 모이도록 재배치하는 기법을 <span class="term">CRUD 클러스터링(친화도 분석)</span>이라고 합니다.</p><p>대각선으로 뭉친 블록 하나하나가 응집도가 높고 결합도가 낮은 <b>독립 업무 영역(서브시스템 / MSA 경계)</b>이 됩니다. 또한 블록 바깥에 찍힌 <code>R</code> 표시들은 시스템 간 <b>데이터 인터페이스(연계)</b>가 필요한 지점을 정확히 알려주며, 상단(먼저 C가 발생하는 마스터 데이터)부터 하단 순서대로 <b>프로젝트 개발 및 데이터 이행 순서</b>를 결정할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험장 핵심: CRUD 매트릭스 활용 목적 5가지',
              text: '① 모델 완전성 검증(C/R 누락 확인) ② 서브시스템/업무영역 도출(클러스터링) ③ 시스템 간 인터페이스 식별(블록 외부 R) ④ 개발·테스트·데이터 이행 우선순위 결정 ⑤ 트랜잭션 부하 및 분산 DB 배치 기초 자료!'
            },
            glossary: [
              {
                term: 'CRUD 클러스터링 (Affinity Clustering)',
                easy: 'CRUD 매트릭스에서 서로 밀접한 프로세스와 엔터티를 대각선 블록으로 묶어 독립적인 시스템 경계를 도출하는 기법입니다.',
                analogy: '같은 도구를 자주 쓰는 작업자들을 공장 내 같은 구역으로 재배치해 이동 거리를 최소화하는 레이아웃 최적화입니다.',
                examTip: '클러스터 블록 내부의 C/U/D는 자체 시스템 책임이고, 블록 바깥에 위치한 R은 타 시스템과의 인터페이스 후보입니다.'
              },
              {
                term: '인터페이스 식별 (Interface Identification)',
                easy: '한 업무 영역에서 생성(C)된 데이터를 다른 업무 영역이 조회(R)할 때 필요한 데이터 연계 경로를 찾아내는 작업입니다.',
                analogy: '영업팀이 만든 고객 명단을 물류팀이 배송을 위해 넘겨받는 공식 전달 통로(API/배치)를 설계하는 것입니다.',
                examTip: '분산 데이터베이스 설계(5과목)에서도 CRUD 매트릭스를 기반으로 데이터 복제/분할 위치를 결정합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '대각선 클러스터링으로 응집도 높은 서브시스템(업무영역) 경계 확정' },
              { type: 'add', text: '클러스터 외부 R(조회) 지점을 시스템 간 데이터 인터페이스로 도출' }
            ],
            paper: '<b>핵심 참고:</b> James Martin (1990), Information Engineering — Entity-Process Affinity Analysis',
            hud: [
              { label: '대각선 블록', value: '서브시스템 · 영역 경계', level: 'good' },
              { label: '블록 외부 R', value: '시스템 간 인터페이스 후보', level: 'warn' },
              { label: '배치 순서', value: '개발 · 이행 우선순위', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 36, w: 230, h: 158, tone: 'blue', pulse: true, title: '클러스터 1: 고객/기준정보', sub: '1순위 개발 · 선행 이행', badge: 'AREA 1', badgeTone: 'blue', lines: ['• 고객등록 [고객: C]', '• 상품등록 [상품: C]', '• 최상단 배치 → 먼저 구축'] },
                { id: 'c2', x: 292, y: 120, w: 230, h: 162, tone: 'violet', pulse: true, title: '클러스터 2: 주문/결제', sub: '2순위 개발 · Area 1 참조(R)', badge: 'AREA 2', badgeTone: 'violet', lines: ['• 주문접수 [주문: C, 고객/상품: R]', '• 결제승인 [결제: C, 주문: U]', '• 외부 R → 고객/상품 API 연계'] },
                { id: 'c3', x: 560, y: 224, w: 230, h: 162, tone: 'green', pulse: true, title: '클러스터 3: 배송/정산', sub: '3순위 개발 · Area 2 참조(R)', badge: 'AREA 3', badgeTone: 'green', lines: ['• 출고지시 [배송: C, 주문: R]', '• 월정산 [정산: C, 결제: R]', '• 하단 배치 → 후속 구축·이행'] },
                { id: 'ext', x: 24, y: 244, w: 230, h: 142, tone: 'amber', title: '클러스터 외부 R = 인터페이스', sub: '결합도 최소화 설계 기준', badge: 'INTERFACE', badgeTone: 'amber', lines: ['• 영역 간 직접 수정(U/D) 금지', '• 소유 영역만 C/U/D, 타 영역은 R', '• MSA·분산 DB 분할의 황금률'] }
              ],
              wires: [
                { id: 'w1', d: 'M 254 115 L 292 175', style: 'ok', label: '외부 R 연계', labelX: 274, labelY: 126 },
                { id: 'w2', d: 'M 522 215 L 560 280', style: 'ok', label: '외부 R 연계', labelX: 546, labelY: 232 },
                { id: 'w3', d: 'M 254 315 L 560 315', style: 'warn', label: '연계 규칙 적용', labelX: 406, labelY: 302 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-2-3-subject-area',
        unit: '2-3',
        title: '주제영역(Subject Area) 분할 및 핵심 엔터티 도출',
        subtitle: '거대한 전사 데이터를 관리 가능한 큰 덩어리로 나누는 Top-Down 설계의 출발점',
        tags: [
          { text: '주제영역', tone: 'blue' },
          { text: '개념 모델링', tone: 'mint' }
        ],
        goals: [
          '주제영역(Subject Area)의 정의와 조직·시스템 구조가 아닌 "업무/데이터 본질" 기준 분할 원칙 이해',
          '전사 최상위 주제영역 → 중분류 → 소분류(엔터티 그룹) 계층화 및 MECE 원칙 적용법 파악',
          '업무 기술서와 요구사항에서 핵심 엔터티(Key Entity)와 중심 관계를 추출하는 Top-Down 접근법 습득'
        ],
        legend: [
          { kind: 'meta', label: 'Top-Down 계층 분할' },
          { kind: 'ok', label: '핵심 엔터티 도출' },
          { kind: 'data', label: '주제영역 간 참조' }
        ],
        steps: [
          {
            short: '주제영역 분할 5대 원칙',
            badge: 'Top-Down',
            badgeTone: 'blue',
            title: '주제영역은 "부서 조직도"가 아니라 변하지 않는 "데이터의 본질(고객·상품·계약)"로 나눕니다',
            body: '<p>수백~수천 개의 엔터티를 한 장의 도면에 다 그리면 아무도 이해할 수 없습니다. 그래서 최상위 수준에서 유사한 성격의 데이터 집합을 크게 묶어 관리하는 논리적 분류 단위가 <span class="term">주제영역(Subject Area)</span>입니다. 예를 들어 금융사라면 <b>당사자(고객), 상품, 계약, 거래, 회계, 조직</b> 등으로 나눕니다.</p><p>주제영역 분할 시 가장 중요한 원칙은 <b>① 현행 조직 구조나 시스템 경계에 종속되지 말 것</b>(조직은 매년 개편되지만 데이터 본질은 안정적), <b>② 상호 배타적이고 전체 포괄적(MECE)일 것</b>(하나의 엔터티는 반드시 단 하나의 주제영역에 소속), <b>③ 최상위 개수는 통상 5~15개 내외로 관리 가능하게 유지할 것</b>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 단골 오답: "하나의 엔터티가 여러 주제영역에 중복 소속될 수 있다" → X!',
              text: '엔터티의 물리적 소유권(주 소속)은 반드시 단 하나의 주제영역에만 속해야 합니다(MECE). 다른 주제영역에서 해당 엔터티를 참조해 관계를 맺을 수는 있지만, 중복 정의해 소유권을 나누면 안 됩니다.'
            },
            glossary: [
              {
                term: '주제영역 (Subject Area)',
                easy: '전사 데이터를 비즈니스 본질과 유사성에 따라 최상위 수준에서 크게 분류한 논리적 데이터 그룹입니다.',
                analogy: '대형마트에서 상품을 담당 직원별이 아니라 "신선식품·가전·의류·생활용품" 같은 본질 카테고리로 구역을 나누는 것과 같습니다.',
                examTip: '주제영역은 조직 변경에 영향을 받지 않는 "안정성"과 중복/누락 없는 "MECE"가 핵심 기준입니다.'
              },
              {
                term: 'MECE (Mutually Exclusive, Collectively Exhaustive)',
                easy: '분류 항목들끼리 서로 겹치지 않으면서(상호 배타적), 전체를 합쳤을 때 빠짐이 없는(전체 포괄적) 분할 원칙입니다.',
                analogy: '피자를 자를 때 조각이 겹치지 않으면서 모든 조각을 합치면 피자 한 판 전체가 되는 깔끔한 분할입니다.',
                examTip: '주제영역 정의뿐 아니라 슈퍼타입/서브타입의 배타적(Disjoint)·완전(Complete) 분할에서도 같은 논리가 쓰입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '전사 최상위 주제영역 5~15개 도출 (조직·시스템 독립, 데이터 본질 기준)' },
              { type: 'add', text: '모든 엔터티를 단 하나의 소유 주제영역에 배정 (MECE 원칙 준수)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 2과목 3장 주제영역 정의 및 핵심 엔터티 도출',
            hud: [
              { label: '분할 기준', value: '데이터 본질 (조직 독립)', level: 'good' },
              { label: '적정 개수', value: '최상위 5~15개 내외', level: 'neutral' },
              { label: '소속 원칙', value: '엔터티 1 : 주제영역 1 (MECE)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ent', x: 190, y: 32, w: 440, h: 96, tone: 'violet', pulse: true, title: '전사 데이터 영역 (Enterprise Data Domain)', sub: '조직도·시스템과 무관한 안정적 최상위 분류', badge: 'TOP-DOWN', badgeTone: 'violet', lines: ['• MECE: 중복 소유 금지 · 전사 업무 100% 포괄'] },
                { id: 's1', x: 24, y: 168, w: 174, h: 218, tone: 'blue', title: '1. 당사자 (Party)', sub: '고객 · 거래처 · 직원', badge: 'SA 1', badgeTone: 'blue', lines: ['• 고객', '• 법인/개인', '• 협력사', '• 임직원'] },
                { id: 's2', x: 222, y: 168, w: 174, h: 218, tone: 'green', title: '2. 상품 (Product)', sub: '판매 대상 · 가격', badge: 'SA 2', badgeTone: 'green', lines: ['• 상품마스터', '• 상품분류', '• 단가이력', '• 옵션/재고'] },
                { id: 's3', x: 420, y: 168, w: 174, h: 218, tone: 'amber', title: '3. 계약/주문', sub: '핵심 거래 행위', badge: 'SA 3', badgeTone: 'amber', lines: ['• 주문/계약', '• 주문상세', '• 결제/청구', '• 배송/이행'] },
                { id: 's4', x: 618, y: 168, w: 170, h: 218, tone: 'sand', title: '4. 지원/공통', sub: '회계 · 기준코드', badge: 'SA 4', badgeTone: 'amber', lines: ['• 전표/정산', '• 조직/점포', '• 공통코드', '• 이력/로그'] }
              ],
              wires: [
                { id: 'w1', d: 'M 280 128 L 111 168', style: 'normal' },
                { id: 'w2', d: 'M 360 128 L 309 168', style: 'ok' },
                { id: 'w3', d: 'M 460 128 L 507 168', style: 'ok' },
                { id: 'w4', d: 'M 540 128 L 703 168', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'data', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '핵심 엔터티 도출과 개념 ERD',
            badge: '개념 설계',
            badgeTone: 'green',
            title: '주제영역 안에서 비즈니스 핵심 명사를 뽑아 "핵심 엔터티 + 주 식별자 + 주요 관계"를 그립니다',
            body: '<p>주제영역이 정해지면 각 주제영역을 대표하는 <span class="term">핵심 엔터티(Key Entity)</span>를 도출합니다. 업무 기술서와 요구사항 명세서에서 반복적으로 등장하는 명사 후보들을 모은 뒤, <b>단순 속성(예: 고객명, 주문금액)이나 단 하나의 인스턴스만 갖는 개념(예: 우리 회사 자체), 업무 프로세스 행위(예: 승인하기)</b>를 걸러냅니다.</p><p>살아남은 핵심 엔터티들(예: 고객, 상품, 주문, 결제)을 주제영역별로 배치하고, 가장 중요한 관계(M:N 포함 가능)와 대략의 주식별자 후보를 연결하면 경영진과 현업이 전사 데이터 구조를 한눈에 소통할 수 있는 <span class="term">개념 데이터 모델(Conceptual ERD)</span>이 완성됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '개념 모델링의 핵심: 완벽한 상세 속성보다 "큰 뼈대와 소통"이 우선이다',
              text: '개념 데이터 모델 단계에서는 모든 컬럼을 나열하거나 M:N을 억지로 다 해소하지 않아도 됩니다. 핵심 엔터티가 빠졌는지, 비즈니스 핵심 관계가 맞는지 현업과 빠르게 합의하는 것이 목적입니다.'
            },
            glossary: [
              {
                term: '핵심 엔터티 (Key Entity)',
                easy: '각 주제영역에서 독립적으로 존재하며 비즈니스의 뼈대를 이루는 최중요 엔터티(예: 고객, 상품, 주문)입니다.',
                analogy: '인체 해부도에서 척추와 주요 뼈대에 해당하는 핵심 골격입니다.',
                examTip: '핵심 엔터티는 대개 타 엔터티의 부모가 되며, 업무에서 가장 먼저 식별되고 다른 엔터티보다 수명이 깁니다.'
              },
              {
                term: '개념 데이터 모델 (Conceptual Data Model)',
                easy: '전사적 관점에서 추상화 수준이 가장 높고 업무 중심적으로 핵심 엔터티와 주요 관계만 표현한 최상위 모델입니다.',
                analogy: '집 전체의 방 배치와 동선만 크게 그린 1차 조감도입니다.',
                examTip: '추상화 수준은 "개념(높음) → 논리(중간) → 물리(낮음/구체적)" 순서로 내려갑니다.'
              }
            ],
            changes: [
              { type: 'add', text: '요구사항 명사 추출 → 속성·단일인스턴스·프로세스 제외 → 핵심 엔터티 선별' },
              { type: 'add', text: '주제영역별 핵심 엔터티와 주요 관계를 연결한 개념 데이터 모델 완성' }
            ],
            paper: '<b>핵심 참고:</b> Richard Barker (1990), CASE*Method: Entity Relationship Modelling — Conceptual Modeling',
            hud: [
              { label: '추출 대상', value: '핵심 엔터티 · 주요 관계', level: 'good' },
              { label: '제외 대상', value: '단순 속성 · 단일 인스턴스', level: 'warn' },
              { label: '추상화 수준', value: '최상위 (현업 소통용)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'txt', x: 24, y: 112, w: 204, h: 196, tone: 'blue', title: '1. 명사 후보 추출', sub: '요구사항 · 장표 분석', badge: 'EXTRACT', badgeTone: 'blue', lines: ['• 고객, 고객명, 상품', '• 주문, 주문일자, 결제', '• 당사(우리회사), 출고하기'] },
                { id: 'flt', x: 264, y: 112, w: 224, h: 196, tone: 'amber', pulse: true, title: '2. 엔터티 필터링', sub: '부적격 후보 탈락', badge: 'FILTER', badgeTone: 'amber', lines: ['• 탈락(속성): 고객명, 주문일자', '• 탈락(1건): 당사(우리회사)', '• 탈락(동사): 출고하기(프로세스)', '• 통과: 고객, 상품, 주문, 결제'] },
                { id: 'crd', x: 526, y: 112, w: 262, h: 196, tone: 'green', pulse: true, title: '3. 개념 ERD (뼈대)', sub: '핵심 엔터티 + 핵심 관계', badge: 'CONCEPTUAL', badgeTone: 'green', lines: ['• [고객] 1 ──< N [주문]', '• [주문] M >──< N [상품] (추후 해소)', '• [주문] 1 ──< N [결제]', '• 현업·경영진 합의 완료!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 228 210 L 264 210', style: 'normal' },
                { id: 'w2', d: 'M 488 210 L 526 210', style: 'ok', label: '선별 통과', labelX: 507, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-2-4-reverse-eng',
        unit: '2-4',
        title: '현행 시스템 역공학(Reverse Engineering) 분석 & 요건 통합',
        subtitle: '설계 문서가 사라진 레거시 DB에서 카탈로그·데이터를 역추적해 숨겨진 진짜 요구사항을 복원하기',
        tags: [
          { text: '역공학', tone: 'violet' },
          { text: 'Bottom-Up', tone: 'sand' }
        ],
        goals: [
          'Top-Down(업무 요건 중심)과 Bottom-Up(현행 DB 역공학 중심) 접근법을 결합하는 하이브리드 전략 이해',
          '물리 DB 카탈로그(DDL)·프로그램 SQL·실데이터 프로파일링을 통한 역공학(Reverse Engineering) 4단계 파악',
          '레거시 DB의 암묵적 FK, 비정규화, 미사용 테이블을 걸러내어 목표 논리 모델에 통합하는 방법 습득'
        ],
        legend: [
          { kind: 'warn', label: '레거시 DB 역공학' },
          { kind: 'meta', label: 'Top-Down vs Bottom-Up 통합' },
          { kind: 'ok', label: '완전한 목표 요건' }
        ],
        steps: [
          {
            short: '역공학 4단계 메커니즘',
            badge: 'Bottom-Up',
            badgeTone: 'amber',
            title: '문서는 거짓말을 하지만 운영 DB의 실제 데이터와 SQL은 진실을 말합니다',
            body: '<p>현실 기업에서 10년 넘게 운영된 레거시 시스템은 설계 문서(ERD)가 아예 없거나 옛날 버전 그대로 방치된 경우가 태반입니다. 이때 운영 중인 물리 DB의 스키마, SQL, 실제 데이터로부터 논리 데이터 모델을 거꾸로 복원해 내는 기법이 <span class="term">역공학(Reverse Engineering)</span>입니다.</p><p>역공학은 <b>① 물리 카탈로그(DDL) 추출 → ② 물리 테이블·컬럼 정제(의미 없는 임시/백업 테이블 제거) → ③ 프로그램 SQL JOIN 조건과 실데이터 값 분석으로 누락된 FK 관계 복원 → ④ 논리 엔터티·표준 용어로 추상화</b>의 4단계로 수행합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실무 핵심: 물리 DB에 FK 제약조건이 없다고 관계가 없는 게 아니다!',
              text: '실무 운영 DB는 성능이나 개발 편의 때문에 물리 FK 제약을 걸지 않는 경우가 많습니다. 따라서 모델링 툴의 자동 역공학만 돌리면 테이블들이 전부 고립되어 나옵니다. 반드시 소스코드 SQL의 JOIN 절과 실데이터 값 분포를 분석해 숨겨진 관계를 복원해야 합니다.'
            },
            glossary: [
              {
                term: '역공학 (Reverse Engineering)',
                easy: '이미 구축되어 운영 중인 물리 데이터베이스(DDL·SQL·실데이터)를 거꾸로 분석해 논리 데이터 모델과 요구사항을 복원하는 기법입니다.',
                analogy: '설계도가 분실된 오래된 시계를 분해해 부품 크기와 맞물림을 측정한 뒤 설계도를 다시 그려내는 작업입니다.',
                examTip: '정공학(Forward: 개념→논리→물리)의 반대 방향이며, 차세대 재구축 프로젝트에서 누락 방지를 위해 필수입니다.'
              },
              {
                term: '시스템 카탈로그 (Data Dictionary)',
                easy: 'DBMS 내부에 테이블, 컬럼, 데이터 타입, PK/FK, 인덱스 등의 메타정보가 자동 저장되어 있는 시스템 테이블 집합입니다.',
                analogy: '도서관 전체 책의 위치·저자·분류 번호가 기록된 사서 전용 마스터 목록 DB입니다.',
                examTip: '역공학 1단계는 바로 이 시스템 카탈로그에서 현행 물리 스키마 메타정보를 추출하는 것으로 시작합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '시스템 카탈로그 추출 → 임시/미사용 테이블 제거 → SQL/실데이터로 숨겨진 관계 복원' },
              { type: 'add', text: '물리 컬럼 약어를 표준 한글 용어로 해독해 현행 논리 모델 완성' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 2과목 — 현행 데이터 모델 분석(역공학)',
            hud: [
              { label: '접근 방향', value: '물리 DB → 논리 모델', level: 'warn' },
              { label: '숨은 관계 복원', value: 'SQL JOIN + 실데이터 분석', level: 'good' },
              { label: '정제 대상', value: '미사용·임시·반정규화 테이블', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'db', x: 24, y: 112, w: 168, h: 196, tone: 'amber', title: '1. 현행 물리 DB', sub: '카탈로그 · DDL 추출', badge: 'LEGACY', badgeTone: 'amber', lines: ['• TB_ORD_2018_BAK', '• TB_CUST (FK 없음)', '• 컬럼명: C_CD, A_01', '• 반정규화 혼재'] },
                { id: 'cln', x: 222, y: 112, w: 170, h: 196, tone: 'blue', title: '2. 정제 · 노이즈 제거', sub: '실데이터 프로파일링', badge: 'CLEAN', badgeTone: 'blue', lines: ['• 건수 0·백업 테이블 삭제', '• 미사용 컬럼(NULL 100%) 제외', '• 중복·임시 테이블 식별'] },
                { id: 'rel', x: 422, y: 112, w: 170, h: 196, tone: 'violet', pulse: true, title: '3. 암묵적 관계 복원', sub: 'SQL & 값 매칭 분석', badge: 'RECOVER', badgeTone: 'violet', lines: ['• 앱 SQL JOIN 조건 스캔', '• 코드·키 값 포함관계 검증', '• 숨겨진 FK·1:N 관계 복원'] },
                { id: 'log', x: 622, y: 112, w: 168, h: 196, tone: 'green', title: '4. 현행 논리 모델', sub: 'As-Is Logical ERD', badge: 'AS-IS ERD', badgeTone: 'green', lines: ['• 한글 업무 용어 복원', '• 현행 업무 규칙 파악', '• Top-Down 모델과 대조'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 210 L 222 210', style: 'warn' },
                { id: 'w2', d: 'M 392 210 L 422 210', style: 'normal' },
                { id: 'w3', d: 'M 592 210 L 622 210', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: 'Top-Down + Bottom-Up 통합',
            badge: '완전성 확보',
            badgeTone: 'green',
            title: 'Top-Down으로 미래의 이상을 그리고, Bottom-Up 역공학으로 현실의 누락을 메꿉니다',
            body: '<p>현업 인터뷰 위주의 <b>Top-Down(하향식)</b>만 고집하면 현업이 "당연히 원래 되던 거라" 말하지 않은 세부 예외 데이터와 레거시 규칙을 빠뜨리기 쉽습니다. 반대로 역공학 위주의 <b>Bottom-Up(상향식)</b>만 고집하면 옛날 시스템의 잘못된 중복과 땜질 구조를 그대로 새 시스템에 복제하는 우를 범합니다.</p><p>따라서 최고의 DA 실무 전략은 <b>Top-Down으로 깨끗한 주제영역과 핵심 목표 모델(To-Be)을 먼저 세우고, Bottom-Up 역공학 결과(As-Is)와 항목별 대조·검증(Mapping)</b>하여 빠진 업무 속성은 흡수하고 낡은 쓰레기 구조는 과감히 버리는 <b>병행(Hybrid) 전략</b>입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험 단골 비교: Top-Down vs Bottom-Up 장단점',
              text: 'Top-Down = 전사 통합성·확장성 우수, 세부 속성 누락 위험 / Bottom-Up = 현행 데이터 정확성·누락 방지 우수, 과거 비효율 구조 답습 위험 → 둘을 결합해 상호 보완하는 것이 정답입니다.'
            },
            glossary: [
              {
                term: '하향식(Top-Down) vs 상향식(Bottom-Up) 모델링',
                easy: 'Top-Down은 전사 전략·주제영역에서 세부 속성으로 내려가는 방식이고, Bottom-Up은 현행 장표·DB 컬럼을 모아 엔터티로 묶어 올리는 방식입니다.',
                analogy: 'Top-Down이 신도시 전체 구획부터 나누고 집을 짓는 것이라면, Bottom-Up은 기존 골목집들의 방들을 측량해 지도를 완성하는 방식입니다.',
                examTip: '차세대 구축에서는 Top-Down으로 골격을 잡고 Bottom-Up으로 세부 속성의 완전성을 검증합니다.'
              },
              {
                term: 'As-Is / To-Be 매핑 정의서',
                easy: '현행 DB의 어떤 테이블·컬럼이 신규 목표 모델의 어느 테이블·컬럼으로 변환·이행되는지 1:1로 기록한 전환 설계서입니다.',
                analogy: '이사할 때 옛집의 어느 방 짐을 새집의 몇 번 방으로 옮길지 적어둔 이삿짐 배치표입니다.',
                examTip: '이 매핑 정의서는 5과목의 데이터 이행(Migration) ETL 스크립트 작성의 직접적인 설계도가 됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Top-Down(신규 요건·미래 확장성) + Bottom-Up(현행 역공학·누락 방지) 병행' },
              { type: 'add', text: 'As-Is · To-Be 매핑 검증으로 완전성 높은 통합 데이터 요건 확정' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 2과목 — 데이터 요건 통합 및 검증',
            hud: [
              { label: 'Top-Down 강점', value: '전사 통합 · 미래 확장성', level: 'good' },
              { label: 'Bottom-Up 강점', value: '현행 세부 규칙 누락 방지', level: 'good' },
              { label: '최종 산출물', value: '통합 요건 + As-Is/To-Be 매핑', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'td', x: 24, y: 40, w: 250, h: 156, tone: 'blue', title: 'Top-Down (하향식)', sub: '비즈니스 전략 · 신규 요구사항', badge: 'IDEAL', badgeTone: 'blue', lines: ['• 주제영역 → 핵심 엔터티', '• 미래 확장·전사 통합 우수', '• 약점: 현행 예외 속성 누락 위험'] },
                { id: 'bu', x: 24, y: 226, w: 250, h: 156, tone: 'amber', title: 'Bottom-Up (상향식 역공학)', sub: '현행 DB · 장표 · 실데이터', badge: 'REALITY', badgeTone: 'amber', lines: ['• 물리 스키마 → As-Is 논리모델', '• 숨은 업무 규칙·예외 포착 우수', '• 약점: 레거시 결함 답습 위험'] },
                { id: 'mrg', x: 318, y: 112, w: 210, h: 196, tone: 'violet', pulse: true, title: '교차 검증 · 통합 매핑', sub: 'Gap 식별 & 정제', badge: 'HYBRID', badgeTone: 'violet', lines: ['• 누락된 현행 필수 속성 흡수', '• 불필요한 중복·폐기 항목 제거', '• As-Is · To-Be 매핑표 작성'] },
                { id: 'fin', x: 568, y: 112, w: 220, h: 196, tone: 'green', pulse: true, title: '확정 목표 데이터 요건', sub: '완전성 + 확장성 달성', badge: 'TARGET', badgeTone: 'green', lines: ['• 3과목(표준화) 입력', '• 4과목(상세 논리모델링) 착수', '• 5과목(데이터 이행) 기준선'] }
              ],
              wires: [
                { id: 'w1', d: 'M 274 118 L 318 178', style: 'ok', label: '미래 골격', labelX: 292, labelY: 132 },
                { id: 'w2', d: 'M 274 304 L 318 242', style: 'warn', label: '현행 검증', labelX: 292, labelY: 288 },
                { id: 'w3', d: 'M 528 210 L 568 210', style: 'ok', label: '확정', labelX: 548, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'dap-m3',
    code: 'Stage 3',
    title: '[3과목] 데이터 표준화',
    color: '#7c3aed',
    lessons: [
      {
        id: 'dap-3-1-std-3pillars',
        unit: '3-1',
        title: '데이터 표준화의 3대 요소: 표준 단어 · 표준 용어 · 표준 도메인',
        subtitle: '표준 단어들이 조립되어 표준 용어가 되고, 마지막 분류어가 데이터 타입(도메인)을 자동 결정하는 마법',
        tags: [
          { text: '3과목 표준화', tone: 'violet' },
          { text: '단어·용어·도메인', tone: 'mint' }
        ],
        goals: [
          '데이터 표준화의 목적(의사소통 명확화, 동음이의어·이음동의어 제거, 데이터 품질·통합성 확보) 이해',
          '표준 단어(기본단어·분류어), 표준 도메인(타입·길이), 표준 용어(속성/컬럼명)의 조립 관계 완벽 파악',
          '표준 용어의 맨 끝 분류어(Class Word)가 표준 도메인(예: 일자→CHAR(8), 금액→NUMBER(15))을 결정하는 원리 숙지'
        ],
        legend: [
          { kind: 'meta', label: '단어 조합 규칙' },
          { kind: 'ok', label: '도메인 자동 매핑' },
          { kind: 'data', label: '표준 용어 산출' }
        ],
        steps: [
          {
            short: '단어 · 도메인 · 용어 조립 원리',
            badge: '표준화 핵심',
            badgeTone: 'violet',
            title: '"주문(수식어) + 일자(분류어)"를 조립하면 용어 "주문일자(ORD_DT)"와 타입 CHAR(8)이 자동 결정됩니다',
            body: '<p><span class="term">데이터 표준화</span>는 조직 전체가 같은 데이터에 대해 <b>단 하나의 이름(용어), 단 하나의 의미, 단 하나의 형식(도메인)</b>을 쓰도록 통일하는 작업입니다. 예를 들어 <code>고객</code>·<code>회원</code>·<code>손님</code> 같은 <b>이음동의어(동의어)</b>는 <code>고객(CUST)</code>으로 통일하고, 같은 단어라도 뜻이 다른 <b>동음이의어</b>(예: <code>계좌</code> vs <code>계정</code>)는 명확히 분리합니다.</p><p>표준화의 3대 핵심 요소는 <b>① 표준 단어</b>(더 이상 쪼갤 수 없는 최소 의미 단위, 예: <code>주문=ORD</code>, <code>일자=DT</code>), <b>② 표준 도메인</b>(데이터 타입과 길이 규격, 예: <code>일자_C8 = CHAR(8)</code>), <b>③ 표준 용어</b>(표준 단어들의 조합으로 만든 실제 속성·컬럼명, 예: <code>주문일자 = ORD_DT</code>)입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험 최빈출 규칙: 용어의 맨 끝 단어는 반드시 "분류어(형식단어)"여야 한다!',
              text: '"주문일자"에서 "주문"은 수식어, 맨 끝의 "일자"는 분류어(Class Word)입니다. 분류어가 "일자"이면 자동으로 "일자 도메인(CHAR(8))"에 매핑되고, "금액"이면 "금액 도메인(NUMBER(15))"에 매핑되어 컬럼마다 타입이 제멋대로 되는 사고를 원천 봉쇄합니다.'
            },
            glossary: [
              {
                term: '표준 단어 & 분류어 (Class Word)',
                easy: '표준 단어는 표준 용어를 구성하는 최소 단위이며, 그중 용어의 맨 끝에 와서 데이터 성격과 도메인을 결정하는 단어가 분류어(형식단어)입니다.',
                analogy: '"사과 주스", "오렌지 주스"에서 앞 단어는 맛을 구별하고 맨 끝 "주스"가 액체 음료(도메인)임을 결정하는 구조와 같습니다.',
                examTip: '분류어 예시: 번호(NO), 코드(CD), 일자(DT), 일시(DTM), 금액(AMT), 수량(QTY), 명(NM), 내용(CN), 여부(YN).'
              },
              {
                term: '표준 도메인 (Standard Domain)',
                easy: '속성이 가질 수 있는 데이터 타입, 길이, 허용 범위(유효값)를 성격별로 미리 규격화해 둔 틀입니다.',
                analogy: '건전지 규격을 AA, AAA, 9V로 표준화해 두어 어느 기기에서나 딱 맞게 끼울 수 있게 만든 규격입니다.',
                examTip: '도메인은 보통 "도메인 그룹(날짜/금액/코드) → 도메인 분류(일자/일시) → 세부 도메인(일자C8)" 계층으로 관리합니다.'
              },
              {
                term: '이음동의어 vs 동음이의어',
                easy: '이음동의어는 뜻은 같은데 이름이 여러 개인 것(고객/회원), 동음이의어는 이름은 같은데 뜻이 다른 것(차: 자동차 vs 마시는 차)입니다.',
                analogy: '표준화는 이음동의어 중 하나만 대표 표준어로 남기고(금칙어 지정), 동음이의어는 의미를 수식어로 구분해 혼선을 없앱니다.',
                examTip: '이음동의어는 "표준어 1개 + 동의어(금칙어) 등록"으로, 동음이의어는 "단어 분리 또는 도메인 구분"으로 해소합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '표준 단어사전: 한글명·영문약어·영문전체명·분류어 여부·금칙어(동의어) 정의' },
              { type: 'add', text: '표준 도메인사전 + 표준 용어사전: [수식어 + 분류어] 조합으로 영문컬럼명과 타입 자동 생성' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 3과목 1장 데이터 표준화 요소',
            hud: [
              { label: '3대 요소', value: '단어 · 도메인 · 용어', level: 'good' },
              { label: '타입 결정자', value: '용어 맨 끝 "분류어"', level: 'good' },
              { label: '해소 대상', value: '이음동의어 · 동음이의어', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'w1', x: 24, y: 38, w: 230, h: 156, tone: 'blue', title: '1. 표준 단어 사전', sub: '최소 의미 단위 (원자)', badge: 'WORD', badgeTone: 'blue', lines: ['• 고객 = CUST (일반단어)', '• 주문 = ORD (일반단어)', '• 일자 = DT (분류어: Y)', '• 금칙어: 회원→고객, 날짜→일자'] },
                { id: 'd1', x: 24, y: 226, w: 230, h: 156, tone: 'amber', title: '2. 표준 도메인 사전', sub: '타입 · 길이 · 형식 규격', badge: 'DOMAIN', badgeTone: 'amber', lines: ['• 일자C8: CHAR(8) YYYYMMDD', '• 금액N15: NUMBER(15)', '• 여부C1: CHAR(1) (Y/N)', '• 코드C4: VARCHAR2(4)'] },
                { id: 'cmb', x: 294, y: 112, w: 204, h: 196, tone: 'violet', pulse: true, title: '표준 용어 조립 규칙', sub: '[수식어...] + [분류어]', badge: 'COMBINE', badgeTone: 'violet', lines: ['• 주문(ORD) + 일자(DT)', '• 끝 단어 "일자" 확인', '• → 일자C8 도메인 자동 결합', '• 예외·임의 작명 원천 차단'] },
                { id: 't1', x: 538, y: 112, w: 250, h: 196, tone: 'green', pulse: true, title: '3. 표준 용어 (컬럼 완성)', sub: '논리 속성 · 물리 컬럼', badge: 'TERM', badgeTone: 'green', lines: ['• 논리명: 주문일자', '• 물리명: ORD_DT', '• 데이터타입: CHAR(8)', '• 전사 모든 테이블 동일 적용!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 254 116 L 294 176', style: 'normal', label: '단어 조합', labelX: 274, labelY: 132 },
                { id: 'w2', d: 'M 254 304 L 294 244', style: 'warn', label: '분류어 매핑', labelX: 272, labelY: 290 },
                { id: 'w3', d: 'M 498 210 L 538 210', style: 'ok', label: '표준 생성', labelX: 518, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '도메인 계층과 약어 규칙',
            badge: '실무 규칙',
            badgeTone: 'blue',
            title: '영문 약어는 유일성을 지켜야 하며, 도메인은 논리 그룹에서 물리 타입으로 계층화합니다',
            body: '<p>표준 단어의 영문 약어를 정할 때 가장 주의할 점은 <b>유일성(Uniqueness)</b>입니다. 예를 들어 <code>고객(CUST)</code>과 <code>관세(CUST)</code>가 같은 약어를 쓰면 물리 컬럼명만 보고 의미를 알 수 없으므로 <code>관세(CSTM)</code>처럼 서로 겹치지 않게 정의해야 합니다. 또한 보통 2~4자 이내의 직관적인 영문 대문자 약어와 밑줄(<code>_</code>) 구분을 사용합니다.</p><p>표준 도메인은 <b>도메인 그룹(예: 날짜, 수량/금액, 명칭, 코드) → 도메인 분류(예: 일자, 일시, 금액) → 물리 도메인(예: 일자C8, 금액N15)</b>의 3계층으로 체계화하면, 추후 DBMS가 Oracle에서 PostgreSQL로 바뀌더라도 논리 도메인 매핑만 바꿔 일괄 전환할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '숫자처럼 보이지만 문자(VARCHAR/CHAR) 도메인으로 잡아야 하는 단골 사례',
              text: '전화번호, 우편번호, 사원번호, 사업자등록번호, 일자(YYYYMMDD)는 숫자로 이루어져 있지만 사칙연산(더하기/평균)을 하지 않고 앞자리 "0"이 유지되어야 하므로 반드시 문자형 도메인(CHAR/VARCHAR)으로 설계합니다!'
            },
            glossary: [
              {
                term: '인포타입 (Infotype / 도메인 분류)',
                easy: '도메인 그룹 아래에서 실제 데이터 형식과 길이를 세부 분류한 중간 개념(예: 날짜 그룹 안의 일자, 연월, 일시)입니다.',
                analogy: '"날짜"라는 큰 서랍 안에 "YYYYMMDD(일자)", "YYYYMM(년월)", "YYYYMMDDHH24MISS(일시)" 칸막이를 나눈 것입니다.',
                examTip: '공공기관 표준화 지침에서는 "도메인 그룹 → 도메인 분류 → 도메인명(예: 일자C8)" 3단계를 표준으로 사용합니다.'
              },
              {
                term: '비연산 숫자 식별자 (문자형 도메인)',
                easy: '숫자 문자로 구성되지만 계산 대상이 아니므로 선행 0 보존과 부분 검색을 위해 CHAR/VARCHAR로 정의하는 속성입니다.',
                analogy: '우편번호 "03154"를 숫자로 저장하면 앞의 0이 날아가 "3154"로 망가지는 것과 같습니다.',
                examTip: 'DAP 3과목과 실기 표준 도메인 정의 문제에서 "전화번호/우편번호/주문번호 = 문자형" 함정이 자주 나옵니다.'
              }
            ],
            changes: [
              { type: 'add', text: '영문 약어 원칙: 유일성 보장 · 직관적 2~4자 축약 · 언더스코어(_) 조합' },
              { type: 'add', text: '도메인 3계층: 도메인 그룹 → 도메인 분류(인포타입) → 물리 타입·길이' }
            ],
            paper: '<b>핵심 참고:</b> 행정안전부, 공공기관의 데이터베이스 표준화 지침 (표준단어·도메인·용어 명명 규칙)',
            hud: [
              { label: '약어 원칙', value: '전사 유일성 (중복 불가)', level: 'warn' },
              { label: '연산 없는 번호', value: 'CHAR / VARCHAR 지정', level: 'good' },
              { label: '도메인 계층', value: '그룹 → 분류 → 세부타입', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'g1', x: 24, y: 40, w: 224, h: 344, tone: 'blue', title: '도메인 그룹 (대분류)', sub: '데이터 본질 성격', badge: 'LEVEL 1', badgeTone: 'blue', lines: ['• 날짜/시간 (DATE)', '• 금액/수량 (NUM)', '• 코드/여부 (CODE)', '• 명칭/내용 (TEXT)', '• 번호/식별 (ID)'] },
                { id: 'g2', x: 292, y: 40, w: 230, h: 344, tone: 'violet', title: '도메인 분류 (인포타입)', sub: '세부 의미·형식 구분', badge: 'LEVEL 2', badgeTone: 'violet', lines: ['• 일자 / 연월 / 일시', '• 금액 / 단가 / 비율', '• 공통코드 / 여부(Y/N)', '• 성명 / 주소 / 비고', '• 전화번호 / 우편번호'] },
                { id: 'g3', x: 564, y: 40, w: 224, h: 344, tone: 'green', pulse: true, title: '세부 도메인 (물리타입)', sub: 'DBMS 독립·매핑 규격', badge: 'LEVEL 3', badgeTone: 'green', lines: ['• 일자C8 → CHAR(8)', '• 금액N15 → NUMBER(15)', '• 여부C1 → CHAR(1)', '• 성명V50 → VARCHAR(50)', '• 우편번호C5 → CHAR(5)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 248 212 L 292 212', style: 'normal', label: '세분화', labelX: 270, labelY: 198 },
                { id: 'w2', d: 'M 522 212 L 564 212', style: 'ok', label: '규격화', labelX: 543, labelY: 198 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-3-2-code-naming',
        unit: '3-2',
        title: '표준 코드(공통코드·유효값) 설계 및 명명 규칙',
        subtitle: '통합코드 vs 개별코드 테이블 설계 트레이드오프와 일관된 데이터베이스 객체 명명 표준',
        tags: [
          { text: '표준 코드', tone: 'violet' },
          { text: '명명 규칙', tone: 'blue' }
        ],
        goals: [
          '코드의 4대 기능(식별·분류·배열·간소화)과 코드 유형(일련·블록·구분·표의·계층 코드) 구분',
          '통합 코드 테이블(공통코드)과 개별 코드 테이블(분리코드)의 선택 기준 및 장단점 완벽 비교',
          '테이블·컬럼·인덱스·제약조건(PK/FK) 등 물리 DB 객체의 표준 명명 규칙(Naming Convention) 이해'
        ],
        legend: [
          { kind: 'ok', label: '표준 코드 설계' },
          { kind: 'warn', label: '무결성·유지보수 트레이드오프' },
          { kind: 'meta', label: '객체 명명 표준' }
        ],
        steps: [
          {
            short: '코드 유형과 통합 vs 개별 코드',
            badge: '설계 선택',
            badgeTone: 'violet',
            title: '단순 분류값은 "공통코드 테이블"로 모으고, 고유 속성과 FK 무결성이 중요하면 "개별 테이블"로 분리합니다',
            body: '<p><span class="term">표준 코드</span>는 성별, 주문상태, 결제수단, 국가처럼 정해진 유효값 목록을 간결한 기호로 약속해 저장 공간·오타·불일치를 줄이는 장치입니다. 코드 설계 방식에는 순서대로 번호를 매기는 <b>일련 코드</b>, 구간을 나누는 <b>블록 코드</b>, 대·중·소 자리로 계층을 표현하는 <b>계층(구분) 코드</b>, 약어로 의미를 바로 알 수 있는 <b>표의(연상) 코드</b>(예: <code>KR</code>, <code>US</code>) 등이 있습니다.</p><p>실무와 시험의 핵심은 <b>통합 코드(공통코드 마스터+상세)</b> vs <b>개별 코드 테이블</b> 선택입니다. 통합 코드는 테이블 개수를 획기적으로 줄이고 코드 관리 화면 하나로 운영할 수 있지만, <b>DB 레벨의 FK 참조 무결성을 직접 걸기 어렵고</b> 코드별 추가 속성을 담기 어렵습니다. 반면 개별 코드 테이블(예: 국가코드, 은행코드)은 고유 속성(환율, SWIFT코드 등)과 엄격한 FK 제약이 필요할 때 사용합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 단골 함정: "의미 있는 코드(계층/표의 코드)"의 치명적 단점은?',
              text: '코드 값 자체에 부서나 등급 같은 업무 의미를 끼워 넣으면(예: A01=서울영업1팀), 추후 조직 개편으로 팀이 이동할 때 PK인 코드값 전체를 뜯어고쳐야 하는 대참사가 발생합니다. 변동 가능성이 큰 항목은 의미 없는 일련번호(인조 코드)가 안전합니다!'
            },
            glossary: [
              {
                term: '통합 코드 (공통코드 테이블)',
                easy: '수십~수백 개의 단순 분류 코드를 [코드그룹] + [코드상세] 2개 테이블에 통합해 중앙 관리하는 설계 방식입니다.',
                analogy: '여러 종류의 소형 나사들을 종류별 박스가 아니라 칸막이 달린 공용 부품함 1개에 모아 관리하는 방식입니다.',
                examTip: '장점: 테이블 수 감소, 관리 일원화 / 단점: 물리 FK 제약 설정 곤란, 코드별 추가 속성 확장 어려움.'
              },
              {
                term: '표의 코드 (Mnemonic Code) vs 일련 코드',
                easy: '표의 코드는 KR(한국), M(남성)처럼 기호만으로 뜻을 연상할 수 있는 코드이고, 일련 코드는 001, 002처럼 의미 없이 순번을 붙인 코드입니다.',
                analogy: '공항 코드 ICN(인천)이 표의 코드라면, 은행 대기표 번호 104번이 일련 코드입니다.',
                examTip: '국제표준(ISO 국가/통화 코드)처럼 변하지 않는 것은 표의 코드가 좋고, 자주 바뀌는 분류는 일련 코드가 유리합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '통합 코드 적용: 단순 상태/구분값, 추가 속성 없음, 빠른 공통 관리 우선' },
              { type: 'add', text: '개별 코드 분리: 고유 속성 다수 보유, 대량 조회, 엄격한 FK 무결성 필수' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 3과목 1장 표준 코드 설계',
            hud: [
              { label: '통합 코드 강점', value: '테이블 축소 · 중앙 관리', level: 'good' },
              { label: '통합 코드 약점', value: 'FK 제약 곤란 · 확장 한계', level: 'warn' },
              { label: '개별 코드 기준', value: '고유 속성 · 엄격 FK 필요', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c_grp', x: 24, y: 38, w: 356, h: 162, tone: 'blue', pulse: true, title: '방식 A: 통합(공통) 코드 테이블', sub: '[공통코드그룹] 1 ──< N [공통코드상세]', badge: 'UNIFIED', badgeTone: 'blue', lines: ['• 그룹: ORD_STAT(주문상태), PAY_MTHD(결제)', '• 장점: 테이블 수 폭증 방지, 공통 UI 관리', '• 단점: 타 테이블과 직접 물리 FK 연결 불가'] },
                { id: 'c_ind', x: 424, y: 38, w: 364, h: 162, tone: 'green', pulse: true, title: '방식 B: 개별(독립) 코드 테이블', sub: '[국가코드] / [은행코드] / [우편번호]', badge: 'SEPARATE', badgeTone: 'green', lines: ['• 고유 속성 보유(예: 국가별 통화·시차·국제전화)', '• 장점: 완벽한 물리 FK 무결성 & 고속 인덱스', '• 단점: 코드 종류마다 테이블·관리화면 증가'] },
                { id: 'c_dec', x: 24, y: 230, w: 764, h: 156, tone: 'violet', title: 'DA 실무 의사결정 기준표 (시험 단골)', sub: '무조건 하나로 통일하지 않고 데이터 성격에 따라 하이브리드 적용', badge: 'DECISION RULE', badgeTone: 'violet', lines: ['• [통합 코드 선택]: 코드값(CD) + 코드명(NM) + 정렬순서만 필요한 단순 구분/상태 코드', '• [개별 테이블 선택]: ① 고유 속성이 2개 이상 ② 계층 구조(대/중/소) ③ 데이터 건수 대량 ④ 강력한 FK 검증 필수', '• [코드값 주의]: 업무 규칙이 자주 바뀌는 대상에는 의미 포함(계층/표의) 코드 대신 인조 일련 코드 사용!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 202 200 L 202 230', style: 'normal' },
                { id: 'w2', d: 'M 606 200 L 606 230', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: 'DB 객체 명명 규칙 표준',
            badge: '명명 표준',
            badgeTone: 'green',
            title: '테이블·인덱스·제약조건의 접두어와 패턴을 통일하면 이름만 보고 구조와 역할을 1초 만에 읽습니다',
            body: '<p>데이터 표준화는 컬럼명에서만 끝나지 않습니다. 테이블, 뷰(View), 인덱스, 시퀀스, PK/FK 제약조건 등 모든 <span class="term">데이터베이스 객체 명명 규칙</span>을 전사 표준으로 정의해야 운영자와 개발자가 헷갈리지 않습니다.</p><p>일반적으로 테이블은 <code>[접두어]_[주제영역]_[업무명]_[유형접미어]</code> 패턴(예: <code>TB_ORD_ORDER_M</code>: 주문 마스터, <code>TB_ORD_ORDER_H</code>: 주문 이력, <code>TB_ORD_ORDER_D</code>: 주문 상세)을 쓰며, 인덱스는 <code>PK_테이블명</code>, <code>IX_테이블명_01</code>, 외래키는 <code>FK_자식테이블_부모테이블</code> 형태로 일관되게 명명합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '테이블 유형 접미어(Suffix) 실무 표준 예시',
              text: '_M(마스터/기본), _D(상세/디테일), _H(이력/히스토리), _L(내역/로그), _S(집계/통계), _C(코드), _R(관계/교차), _I(인터페이스/임시). 접미어만 봐도 이 테이블이 마스터인지 대용량 이력인지 즉시 구분됩니다!'
            },
            glossary: [
              {
                term: '객체 명명 규칙 (Object Naming Convention)',
                easy: '테이블, 컬럼, 인덱스, 뷰, 제약조건 등 모든 DB 객체의 이름을 일정한 접두어·구분자·길이 규칙에 따라 짓는 표준입니다.',
                analogy: '도로명 주소에서 "대로·로·길"과 건물번호 규칙을 통일해 처음 가는 동네에서도 위치를 바로 찾게 하는 체계입니다.',
                examTip: 'DBMS별 최대 식별자 길이 제한(예: 구버전 Oracle 30바이트, 최신 128바이트)과 예약어 회피 규칙도 반드시 포함해야 합니다.'
              },
              {
                term: '테이블 유형 구분자 (Table Type Suffix)',
                easy: '테이블 이름 끝에 _M(마스터), _D(상세), _H(이력), _S(집계) 등을 붙여 데이터 성격과 보관 주기를 드러내는 표기입니다.',
                analogy: '서류 파일명 뒤에 "_원본", "_수정본", "_요약본"을 붙여 열어보지 않고도 용도를 아는 방식입니다.',
                examTip: '물리 DB 설계(5과목)에서 백업·파티셔닝·보관 정책을 수립할 때 테이블 유형 구분이 큰 도움이 됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '테이블 표준: TB_[주제영역]_[엔터티약어]_[유형접미어(_M/_D/_H/_S)]' },
              { type: 'add', text: '인덱스·제약 표준: PK_/UK_/IX_/FK_/VW_/SQ_ 접두어 및 예약어 금지' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 3과목 — 데이터베이스 객체 명명 규칙',
            hud: [
              { label: '테이블 패턴', value: 'TB_주제_약어_유형', level: 'good' },
              { label: '인덱스/제약', value: 'PK_ · IX_ · FK_ 접두어', level: 'good' },
              { label: '주의 제약', value: 'DBMS 예약어·길이 제한', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'tb', x: 24, y: 38, w: 360, h: 160, tone: 'blue', pulse: true, title: '테이블 명명 패턴', sub: 'TB_ORD_PAYMENT_H', badge: 'TABLE', badgeTone: 'blue', lines: ['• TB : 객체 유형 (Table / VW: View)', '• ORD : 주제영역 (주문)', '• PAYMENT : 표준 단어 조합', '• _H : 성격 (_M마스터, _D상세, _H이력)'] },
                { id: 'col', x: 424, y: 38, w: 364, h: 160, tone: 'violet', title: '컬럼 명명 패턴', sub: 'ORD_APRV_DTM / PAY_AMT', badge: 'COLUMN', badgeTone: 'violet', lines: ['• 표준 단어 약어 + "_" 연결', '• 맨 끝 분류어 필수 (DTM, AMT, YN, CD)', '• 동일 의미 컬럼은 전사 동일 이름 사용', '• 약어 임의 생략·개인 취향 금지'] },
                { id: 'idx', x: 24, y: 226, w: 360, h: 160, tone: 'green', title: '인덱스 · 제약조건 패턴', sub: 'PK_ / IX_ / FK_ 접두어 통일', badge: 'INDEX & KEY', badgeTone: 'green', lines: ['• PK_TB_ORD_PAYMENT_H (기본키)', '• IX_TB_ORD_PAYMENT_H_01 (비유일 인덱스)', '• UK_TB_CUST_M_01 (유일 인덱스)', '• FK_TB_ORD_D_TB_ORD_M (외래키)'] },
                { id: 'chk', x: 424, y: 226, w: 364, h: 160, tone: 'amber', title: '필수 금지 · 준수 규칙', sub: '자동 검수 룰셋 적용', badge: 'RULES', badgeTone: 'amber', lines: ['• DBMS 예약어(ORDER, USER, DATE 등) 금지', '• 특수문자 제외(영문 대문자·숫자·"_"만 허용)', '• 숫자로 시작 금지 & 최대 길이 제한 준수', '• 메타데이터 시스템 자동 검증 통과 필수'] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 118 L 424 118', style: 'normal' },
                { id: 'w2', d: 'M 204 198 L 204 226', style: 'ok' },
                { id: 'w3', d: 'M 606 198 L 606 226', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-3-3-std-org-meta',
        unit: '3-3',
        title: '데이터 표준 관리 조직 · 프로세스 · 메타데이터 저장소',
        subtitle: '표준을 만들고 끝내지 않고 전사 시스템에 살아 숨 쉬게 만드는 3박자 거버넌스',
        tags: [
          { text: '표준 관리 조직', tone: 'violet' },
          { text: '메타데이터', tone: 'mint' }
        ],
        goals: [
          '데이터 표준 관리 조직(전사 데이터 관리자 DA, 업무별 데이터 담당자/스튜어드, DBA, 개발자)의 R&R 구분',
          '신규 용어·도메인 신청 → 검토 → 승인 → 메타 반영 → 표준 준수율 점검의 5단계 표준 관리 프로세스 숙지',
          '메타데이터 저장소(Metadata Repository)의 아키텍처 유형(중앙집중형·분산형·혼합형) 비교 이해'
        ],
        legend: [
          { kind: 'meta', label: '표준 승인 · 통제' },
          { kind: 'data', label: '신청 · 메타 동기화' },
          { kind: 'ok', label: '준수율 자동 진단' }
        ],
        steps: [
          {
            short: '표준 관리 조직과 프로세스',
            badge: '거버넌스',
            badgeTone: 'violet',
            title: '현업/개발자가 신규 용어를 신청하면 DA가 중복·규칙을 심사해 승인하고 메타에 등록합니다',
            body: '<p>데이터 표준이 실패하는 1순위 이유는 "표준 정의서 엑셀 파일만 만들고 관리 조직과 절차를 안 만든 것"입니다. 신규 비즈니스가 생기면 새 용어가 매일 필요해지므로, <b>① 전사 데이터 관리자(DA)</b>(표준 제정·심사·최종 승인), <b>② 업무 데이터 담당자(Data Steward)</b>(업무 의미 정의·신규 신청), <b>③ 개발자/모델러</b>(승인된 표준만 사용해 모델링), <b>④ DBA</b>(표준 준수 DDL만 DB 반영)의 명확한 역할 분담이 필수입니다.</p><p>표준 관리 프로세스는 <b>요청(신규/변경 신청) → 영향도·중복 검토 → 표준 위원회/DA 승인 → 메타데이터 저장소 반영·배포 → 모델링 툴/DB 준수율 정기 감사</b>의 폐쇄 루프(Closed Loop)로 돌아갑니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실무 팁: 승인 절차가 너무 느리면 개발자가 표준을 우회(Shadow IT)한다!',
              text: '신규 용어 승인에 2주씩 걸리면 개발팀은 기다리지 못하고 임의 컬럼(TEMP_01 등)을 만들어 버립니다. 따라서 메타데이터 시스템 내 워크플로우로 1~2영업일 이내 신속 심사(SLA)를 보장해야 표준이 정착됩니다.'
            },
            glossary: [
              {
                term: '전사 데이터 관리자 (Enterprise DA)',
                easy: '전사 데이터 표준 정책을 수립하고, 부서 간 충돌하는 용어를 조정하며, 표준 등록을 최종 승인하는 총괄 책임자입니다.',
                analogy: '국립국어원에서 새 단어를 표준국어대사전에 등재할지 최종 심의·승인하는 편찬위원장입니다.',
                examTip: '개별 시스템 개발자가 임의로 표준을 수정할 수 없으며, 반드시 전사 DA의 검토·승인을 거쳐야 합니다.'
              },
              {
                term: '표준 준수율 진단 (Compliance Audit)',
                easy: '실제 운영 DB와 개발 모델의 컬럼명·데이터타입이 전사 메타데이터 표준과 몇 % 일치하는지 자동 비교·점검하는 활동입니다.',
                analogy: '시공 완료된 건물이 건축 표준 규격대로 지어졌는지 감리단이 치수를 재어 검사하는 준공 검사입니다.',
                examTip: '표준화 구축 이후에도 "정기적 준수율 측정 및 미준수 항목 시정 조치"가 유지관리의 핵심입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '역할 분리: 신청(현업/개발) → 심사·승인(전사 DA) → DB 반영 통제(DBA)' },
              { type: 'add', text: '5단계 워크플로우: 신청 → 중복/영향도 검토 → 승인 → 메타 등록 → 준수율 감사' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 3과목 2장 데이터 표준 관리 체계',
            hud: [
              { label: '최종 승인권', value: '전사 데이터 관리자 (DA)', level: 'good' },
              { label: '강제 통제 지점', value: '모델링 툴 & DDL 배포 게이트', level: 'good' },
              { label: '실패 요인', value: '승인 지연 → 임의 컬럼 남발', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'req', x: 24, y: 110, w: 168, h: 198, tone: 'blue', title: '1. 표준 신청', sub: '현업 · 개발자 · 모델러', badge: 'REQUEST', badgeTone: 'blue', lines: ['• 신규 단어/용어/코드 신청', '• 업무 정의 및 출처 작성', '• 메타 포털 워크플로우 접수'] },
                { id: 'rev', x: 222, y: 110, w: 170, h: 198, tone: 'violet', pulse: true, title: '2. DA 검토·승인', sub: '전사 데이터 관리자', badge: 'APPROVE', badgeTone: 'violet', lines: ['• 기존 동의어·중복 확인', '• 분류어-도메인 규칙 검증', '• 변경 시 영향도 파악', '• 신속 SLA 승인/반려'] },
                { id: 'rep', x: 422, y: 110, w: 170, h: 198, tone: 'green', pulse: true, title: '3. 메타 반영·배포', sub: '메타데이터 저장소', badge: 'PUBLISH', badgeTone: 'green', lines: ['• 표준사전 공식 버전 갱신', '• 모델링 툴(DA#/ERwin) 동기화', '• 전사 임직원 실시간 조회'] },
                { id: 'aud', x: 622, y: 110, w: 168, h: 198, tone: 'amber', title: '4. DDL 통제·감사', sub: 'DBA & 자동 진단', badge: 'AUDIT', badgeTone: 'amber', lines: ['• 미준수 DDL 배포 차단', '• 운영 DB vs 메타 자동 대사', '• 표준 준수율(%) 경영 보고'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 209 L 222 209', style: 'normal' },
                { id: 'w2', d: 'M 392 209 L 422 209', style: 'ok', label: '승인', labelX: 407, labelY: 195 },
                { id: 'w3', d: 'M 592 209 L 622 209', style: 'ok', label: '동기화', labelX: 607, labelY: 195 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: '메타데이터 저장소 3대 아키텍처',
            badge: '시험 단골',
            badgeTone: 'blue',
            title: '메타데이터 저장소는 중앙집중형 · 분산형 · 혼합형(허브앤스포크) 3가지 구조로 설계합니다',
            body: '<p><span class="term">메타데이터(Metadata)</span>는 "데이터에 관한 데이터"로, 표준 단어·용어·도메인, ERD 모델, 물리 테이블, ETL 흐름, 품질 규칙을 모두 담는 데이터 카탈로그입니다. 이 메타데이터를 보관하는 저장소(Repository) 아키텍처는 시험 단골 주제입니다.</p><p>① <b>중앙집중형(Centralized)</b>: 모든 메타를 단일 저장소에 집중 보관(일관성 최고, 구축·동기화 부하 큼) ② <b>분산형(Distributed)</b>: 각 시스템이 자체 메타를 보관하고 실시간 조회 연계(최신성 우수, 표준 통합·성능 취약) ③ <b>혼합형(Hybrid / Hub-and-Spoke)</b>: 전사 공통 표준은 중앙 허브에 두고 시스템 고유 메타는 각자 관리해 양쪽 장점을 결합합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험장 구분 공식: 일관성=중앙집중 / 실시간 최신성=분산 / 대기업 실무=혼합형',
              text: '객관식에서 "원천 메타를 복사하지 않고 실시간 접근하여 최신성이 높지만, 조회 성능 저하와 전사 표준 통합이 어려운 구조"라고 나오면 분산형(Distributed)이 정답입니다.'
            },
            glossary: [
              {
                term: '메타데이터 (Metadata)',
                easy: '데이터의 의미, 구조, 위치, 소유자, 생성 규칙, 변경 이력을 설명해 주는 "데이터에 대한 데이터"입니다.',
                analogy: '음악 파일(MP3)이 실제 데이터라면, 가수·앨범·장르·재생시간·작곡가 정보 태그가 메타데이터입니다.',
                examTip: '비즈니스 메타(용어·업무규칙), 기술 메타(테이블·타입·ETL), 운영 메타(배치 로그·접근 이력) 3종으로 나눕니다.'
              },
              {
                term: '혼합형 메타데이터 아키텍처 (Hybrid)',
                easy: '전사 표준과 공통 메타는 중앙 저장소에 통합 관리하고, 개별 시스템의 상세 메타는 분산 유지하며 연계하는 절충 구조입니다.',
                analogy: '중앙 정부는 공통 법령과 주민등록을 관리하고, 각 지방자치단체는 지역 세부 행정 정보를 자체 관리하며 연동하는 구조입니다.',
                examTip: '중앙집중형의 일관성과 분산형의 유연성·확장성을 절충해 대규모 엔터프라이즈에서 가장 많이 채택합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '중앙집중형: 높은 일관성·단일 조회 성능 / 초기 구축·동기화 비용 높음' },
              { type: 'add', text: '분산형: 실시간 최신성·유연성 / 표준 통합 곤란 · 혼합형(Hybrid)으로 절충' }
            ],
            paper: '<b>핵심 참고:</b> DAMA International (2017), DAMA-DMBOK 2nd Ed. — Ch. 12 Metadata Management Architecture',
            hud: [
              { label: '중앙집중형', value: '일관성 최상 · 동기화 부담', level: 'neutral' },
              { label: '분산형', value: '최신성 최상 · 통합 취약', level: 'warn' },
              { label: '혼합형(Hybrid)', value: '공통 중앙 + 상세 분산', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cen', x: 24, y: 40, w: 234, h: 344, tone: 'blue', title: '1. 중앙집중형', sub: 'Centralized Repository', badge: 'CONSISTENT', badgeTone: 'blue', lines: ['• 단일 중앙 DB에 전체 적재', '• 장점: 전사 일관성·검색 고속', '• 단점: 배치 동기화 지연 발생', '• 단점: 거대 조직 확장 부담', '• 적합: 중견·단일 표준 강조'] },
                { id: 'dis', x: 292, y: 40, w: 234, h: 344, tone: 'amber', title: '2. 분산형', sub: 'Distributed Architecture', badge: 'REAL-TIME', badgeTone: 'amber', lines: ['• 원천 시스템 메타 실시간 조회', '• 장점: 복제 없음 · 최신성 100%', '• 단점: 원천 장애 시 조회 불가', '• 단점: 전사 표준 통합 어려움', '• 적합: 이기종·자율 조직'] },
                { id: 'hyb', x: 560, y: 40, w: 230, h: 344, tone: 'green', pulse: true, title: '3. 혼합형 (Hybrid)', sub: 'Hub-and-Spoke 절충', badge: 'ENTERPRISE', badgeTone: 'green', lines: ['• 전사 공통표준 = 중앙 허브', '• 시스템 상세메타 = 로컬 분산', '• 장점: 일관성 + 유연성 동시 확보', '• 단점: 연계 아키텍처 설계 복잡', '• 적합: 대기업 · 금융 · 공공'] }
              ],
              wires: [
                { id: 'w1', d: 'M 258 212 L 292 212', style: 'normal', label: '대조', labelX: 275, labelY: 198 },
                { id: 'w2', d: 'M 526 212 L 560 212', style: 'ok', label: '장점 결합', labelX: 543, labelY: 198 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-3-4-std-practice',
        unit: '3-4',
        title: '표준화 정의서 실무 작성법 (단어·도메인·용어사전 & 실기 연계)',
        subtitle: '실제 프로젝트와 DAP 실기/필기에서 요구하는 표준화 산출물 3종을 직접 조립·검증하는 실전 훈련',
        tags: [
          { text: '표준 정의서', tone: 'mint' },
          { text: '실기 연계', tone: 'violet' }
        ],
        goals: [
          '표준 단어 정의서, 표준 도메인 정의서, 표준 용어 정의서의 필수 관리 항목 완벽 암기',
          '주어진 비표준 현행 컬럼 목록을 분석해 동의어 정리 → 단어 추출 → 도메인 부여 → 표준 용어로 재작성하는 절차 습득',
          '표준화 정의서에서 자주 발생하는 오류(분류어 누락, 도메인 불일치, 약어 충돌)를 즉시 잡아내는 검수 역량 강화'
        ],
        legend: [
          { kind: 'bad', label: '비표준 현행 컬럼' },
          { kind: 'meta', label: '정제 · 표준화 변환' },
          { kind: 'ok', label: '완성 표준 정의서' }
        ],
        steps: [
          {
            short: '비표준 컬럼 → 표준 3대 사전 변환',
            badge: '실전 워크스루',
            badgeTone: 'violet',
            title: '실무에서는 엉망인 현행 컬럼 100개를 수집해 "단어 추출 → 도메인 분류 → 용어 재조립"으로 정제합니다',
            body: '<p>현업 시스템의 컬럼을 뽑아보면 <code>USER_REG_DATE(VARCHAR 10)</code>, <code>MEM_JOIN_DT(CHAR 8)</code>, <code>CUST_CR_YMD(DATE)</code>처럼 똑같은 "고객가입일자"가 제각각입니다. 이를 표준화할 때는 먼저 모든 컬럼의 한글 의미를 해독해 <b>동의어를 하나로 통일</b>합니다(회원/사용자 → <code>고객(CUST)</code>, 등록/생성 → <code>가입(JOIN)</code>, 날짜/YMD → <code>일자(DT)</code>).</p><p>그다음 추출된 단어들을 <b>표준 단어 정의서</b>에 등록하고, 분류어(<code>일자</code>)에 대응하는 <b>표준 도메인 정의서</b>(<code>일자C8 = CHAR(8)</code>)를 확정한 뒤, 최종적으로 <b>표준 용어 정의서</b>에 <code>고객가입일자 / CUST_JOIN_DT / 일자C8 / CHAR(8)</code>으로 단일 확정합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '표준화 작성 순서 100% 공식: ① 단어사전 → ② 도메인사전 → ③ 용어사전 → ④ 코드사전',
              text: '용어는 단어와 도메인의 조합이므로 반드시 단어와 도메인이 먼저 확정되어야 표준 용어를 생성할 수 있습니다. 순서가 뒤바뀌면 용어사전에 미등록 단어와 제멋대로 타입이 섞이게 됩니다.'
            },
            glossary: [
              {
                term: '표준 단어 정의서',
                easy: '표준 단어명, 영문약어, 영문전체명, 단어 정의, 형식단어(분류어) 여부, 동의어(금칙어) 목록을 관리하는 산출물입니다.',
                analogy: '국어사전과 영한사전을 합쳐 놓은 전사 공식 기초 어휘집입니다.',
                examTip: '형식단어(분류어) 여부가 "Y"인 단어는 반드시 연결될 도메인 분류(인포타입)를 함께 명시해야 합니다.'
              },
              {
                term: '표준 용어 정의서',
                easy: '표준 단어를 조합해 만든 업무 속성명, 물리 컬럼명, 연결된 표준 도메인, 데이터 타입·길이, 코드 여부를 정의한 최종 산출물입니다.',
                analogy: '표준 어휘집의 단어를 조합해 실제 설계도면에 쓸 수 있도록 승인한 공식 부품 카탈로그입니다.',
                examTip: '데이터 모델링 시 모든 엔터티의 속성명과 물리 테이블 컬럼명은 이 표준 용어 정의서에 등록된 것만 사용해야 합니다.'
              }
            ],
            changes: [
              { type: 'del', text: '비표준 혼재 제거: USER_REG_DATE / MEM_JOIN_DT / CUST_CR_YMD' },
              { type: 'add', text: '단일 표준 확정: 고객가입일자 (CUST_JOIN_DT · 도메인 일자C8 · CHAR(8))' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 3과목 3장 데이터 표준화 절차 및 산출물',
            hud: [
              { label: '표준화 순서', value: '단어 → 도메인 → 용어 → 코드', level: 'good' },
              { label: '통합 결과', value: '3종 비표준 → 1종 표준', level: 'good' },
              { label: '분류어 검증', value: '끝 단어 "일자" = CHAR(8)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'raw', x: 24, y: 110, w: 174, h: 198, tone: 'red', title: '현행 비표준 컬럼', sub: '3개 시스템 충돌 상태', badge: 'AS-IS', badgeTone: 'red', lines: ['• USER_REG_DATE (V10)', '• MEM_JOIN_DT (C8)', '• CUST_CR_YMD (DATE)', '• 뜻은 모두 "고객가입일자"'] },
                { id: 'step1', x: 226, y: 38, w: 230, h: 156, tone: 'blue', title: '① 표준 단어 정의서', sub: '동의어 제거 · 약어 확정', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 고객(CUST) ← 금칙: 회원,사용자', '• 가입(JOIN) ← 금칙: 등록,생성', '• 일자(DT) [분류어:Y] ← 금칙: YMD'] },
                { id: 'step2', x: 226, y: 226, w: 230, h: 156, tone: 'amber', title: '② 표준 도메인 정의서', sub: '분류어 기반 타입 규격', badge: 'STEP 2', badgeTone: 'amber', lines: ['• 그룹: 날짜 / 분류: 일자', '• 도메인명: 일자C8', '• 물리타입: CHAR(8)', '• 허용형식: YYYYMMDD'] },
                { id: 'step3', x: 494, y: 110, w: 294, h: 198, tone: 'green', pulse: true, title: '③ 최종 표준 용어 정의서', sub: '단어 + 도메인 자동 조립 완료', badge: 'TO-BE STD', badgeTone: 'green', lines: ['• 표준 용어명: 고객가입일자', '• 영문 컬럼명: CUST_JOIN_DT', '• 표준 도메인: 일자C8', '• 타입/길이: CHAR(8) NOT NULL', '• 전사 3개 시스템 동일 적용!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 198 175 L 226 116', style: 'warn' },
                { id: 'w2', d: 'M 198 245 L 226 304', style: 'warn' },
                { id: 'w3', d: 'M 456 116 L 494 175', style: 'ok' },
                { id: 'w4', d: 'M 456 304 L 494 245', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: '표준화 5대 오류 검수 체크리스트',
            badge: '감점 제로',
            badgeTone: 'green',
            title: '실기·필기에서 표준화 정의서의 숨은 오류를 10초 만에 찾아내는 5가지 검수 포인트',
            body: '<p>DAP 필기 3과목과 실기 표준화 문항에서는 "아래 표준 용어/단어/도메인 정의서에서 잘못된 부분을 찾아 수정하시오" 유형이 자주 등장합니다. 아래 <b>5대 검수 체크리스트</b>만 기계적으로 대입하면 숨은 함정을 100% 잡아낼 수 있습니다.</p><p>① <b>분류어 누락</b>: 용어 끝이 일반단어(예: "고객주소지" → 분류어 "주소" 누락)인가? ② <b>분류어-도메인 불일치</b>: 끝이 "여부"인데 타입이 <code>VARCHAR(10)</code>인가? ③ <b>약어 중복·미등록 단어</b>: 단어사전에 없는 약어를 임의로 썼는가? ④ <b>복합단어 미분리</b>: "주문번호"를 하나의 단어로 등록했는가?(주문+번호로 분리 원칙) ⑤ <b>동음이의어 미구분</b>: 같은 영문 약어가 두 뜻으로 충돌하는가?</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '단골 함정: 복합단어는 원칙적으로 분리한다 (단, 예외 허용 기준 존재)',
              text: '"주문일자"는 "주문" + "일자"로 분리해 표준 단어에 등록해야 합니다. 다만 "이메일", "데이터베이스", "주민등록번호"처럼 분리하면 오히려 원래 의미를 잃거나 업계 고유명사로 굳어진 경우에 한해 예외적으로 단일 단어로 인정합니다.'
            },
            glossary: [
              {
                term: '복합단어 분리 원칙',
                easy: '두 개 이상의 의미 단위가 합쳐진 단어(예: 주문금액)는 개별 표준 단어(주문 + 금액)로 분리해 단어사전의 재사용성을 높이는 원칙입니다.',
                analogy: '레고 블록을 완성품 채로 보관하지 않고 기본 블록 단위로 보관해야 수많은 새 작품을 조립할 수 있는 원리입니다.',
                examTip: '분리하면 의미가 훼손되는 고유명사·외래어(예: 인터넷, 팩스, 쿠키)만 예외로 단일 단어 등록을 허용합니다.'
              },
              {
                term: '표준 용어 정합성 검증',
                easy: '용어명, 영문약어 조합 순서, 분류어 일치, 도메인 타입·길이가 단어사전·도메인사전과 100% 일치하는지 교차 체크하는 작업입니다.',
                analogy: '문장의 맞춤법·띄어쓰기·문법 오류를 자동으로 빨간 줄 쳐주는 교정 검수기 역할입니다.',
                examTip: '한글 용어 순서와 영문 약어 순서도 반드시 일치해야 합니다(예: 고객+가입+일자 = CUST_JOIN_DT).'
              }
            ],
            changes: [
              { type: 'add', text: '5대 검수: ① 분류어 누락 ② 도메인 불일치 ③ 약어 충돌 ④ 복합단어 미분리 ⑤ 순서 불일치' },
              { type: 'add', text: '실기 ERD 작성 시 속성명도 표준 용어 규칙(끝에 번호·코드·일자·금액·여부 등) 일관 적용' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 3과목 — 표준화 품질 검증 체크리스트',
            hud: [
              { label: '검수 1순위', value: '분류어 - 도메인 일치', level: 'good' },
              { label: '검수 2순위', value: '복합단어 분리 & 약어 유일', level: 'warn' },
              { label: '실기 가산점', value: '일관된 ERD 속성 명명', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'e1', x: 24, y: 36, w: 360, h: 108, tone: 'red', title: '오류 1: 분류어 누락 · 도메인 불일치', sub: '예: [할인적용] VARCHAR(10)', badge: 'FIX 1', badgeTone: 'red', lines: ['• 수정: [할인적용여부] DC_APLY_YN CHAR(1)'] },
                { id: 'e2', x: 424, y: 36, w: 364, h: 108, tone: 'red', title: '오류 2: 복합단어 미분리 등록', sub: '예: 단어사전에 "회원가입일자" 1개로 등록', badge: 'FIX 2', badgeTone: 'red', lines: ['• 수정: 고객(CUST) + 가입(JOIN) + 일자(DT) 분리'] },
                { id: 'e3', x: 24, y: 162, w: 360, h: 108, tone: 'amber', title: '오류 3: 영문 약어 중복 충돌', sub: '예: 고객(CUST) vs 관세(CUST)', badge: 'FIX 3', badgeTone: 'amber', lines: ['• 수정: 고객(CUST) / 관세(CSTM) 유일성 확보'] },
                { id: 'e4', x: 424, y: 162, w: 364, h: 108, tone: 'amber', title: '오류 4: 비연산 번호의 숫자형 오류', sub: '예: 전화번호 NUMBER(11) → 앞 0 손실!', badge: 'FIX 4', badgeTone: 'amber', lines: ['• 수정: 전화번호 TEL_NO VARCHAR2(20)'] },
                { id: 'ok', x: 24, y: 288, w: 764, h: 102, tone: 'green', pulse: true, title: '검수 통과 = 3과목 필기 만점 + 실기 ERD 속성 감점 0점!', sub: '모든 ERD 속성 끝을 표준 분류어(번호·코드·일자·일시·금액·수량·명·여부)로 마무리', badge: 'PASS', badgeTone: 'green', lines: ['• 실기 답안 작성 시에도 [고객번호, 주문일자, 결제금액, 취소여부]처럼 표준 용어 습관이 채점관 신뢰를 극대화!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 204 270 L 204 288', style: 'ok' },
                { id: 'w2', d: 'M 606 270 L 606 288', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      }
    ]
  }
];
