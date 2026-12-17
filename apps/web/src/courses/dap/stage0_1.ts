import type { CourseModule } from '@diagram-hub/shared';

export const dapStage0_1: CourseModule[] = [
  {
    id: 'dap-m0',
    code: 'Stage 0',
    title: '워밍업 · 데이터 아키텍처(DA)란 무엇인가',
    color: '#0f766e',
    lessons: [
      {
        id: 'dap-0-1-why-da',
        unit: '0-1',
        title: '왜 대기업은 DA를 뽑는가: 사일로 · 중복 · 품질 붕괴',
        subtitle: '데이터가 많아질수록 오히려 의사결정이 마비되는 이유와 전사 데이터 아키텍처의 탄생 배경',
        tags: [
          { text: 'DA 입문', tone: 'mint' },
          { text: '데이터 자산', tone: 'blue' }
        ],
        goals: [
          '부서별 개별 시스템 구축이 초래하는 데이터 사일로(Silo)·중복·불일치의 메커니즘 이해',
          '데이터를 단순 파일이 아닌 전사적 핵심 자산으로 설계하는 데이터 아키텍처(DA)의 목적 파악',
          '표준화·모델링·품질관리가 유기적으로 연결되어 전사 정합성을 지키는 원리 습득'
        ],
        legend: [
          { kind: 'bad', label: '사일로 · 불일치 장애' },
          { kind: 'ok', label: '전사 통합 · 표준 데이터' },
          { kind: 'meta', label: 'DA 거버넌스 통제' }
        ],
        steps: [
          {
            short: '사일로와 불일치의 늪',
            badge: '문제 진단',
            badgeTone: 'red',
            title: '같은 "매출" 숫자가 부서마다 다르면 경영진은 데이터를 믿지 못합니다',
            body: '<p>초기 기업은 영업팀·물류팀·회계팀이 각자 필요한 시스템을 빠르게 따로 만듭니다. 그 결과 똑같은 고객과 주문 정보가 부서별 DB에 서로 다른 컬럼명(<code>CUST_CD</code>, <code>USER_ID</code>, <code>MEM_NO</code>)과 다른 코드값으로 흩어지는 <span class="term">데이터 사일로(Data Silo)</span> 현상이 발생합니다.</p><p>부서 간 데이터가 중복 저장되고 갱신 시점이 어긋나면 <b>데이터 불일치(Inconsistency)</b>가 폭발합니다. 영업팀은 어제 매출을 1억 원이라 보고하고, 회계팀은 8,700만 원이라 보고하는 순간 조직은 데이터를 신뢰하지 못해 다시 직감과 엑셀 수작업으로 퇴행합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '초보자 비유: 제각각의 단위를 쓰는 공장',
              text: 'A 부서는 길이를 센티미터(cm)로, B 부서는 인치(inch)로, C 부서는 자(척)로 부품 도면을 그린다면 조립 라인에서 부품이 하나도 맞지 않습니다. 데이터 사일로는 전사 시스템이 서로 다른 언어와 단위로 데이터를 쌓는 상태입니다.'
            },
            glossary: [
              {
                term: '데이터 사일로 (Data Silo)',
                easy: '부서나 시스템별로 데이터가 고립되어 서로 공유·연계되지 못하고 따로 노는 현상입니다.',
                analogy: '농장의 곡식 창고(사일로)들이 벽으로 막혀 있어 옆 창고에 쌀이 얼마나 남았는지 모르는 상태와 같습니다.',
                examTip: 'DAP 1과목(EA)과 3과목(표준화)에서 "전사 데이터 통합의 필요성"을 묻는 배경 지문으로 자주 등장합니다.'
              },
              {
                term: '데이터 불일치 (Data Inconsistency)',
                easy: '동일한 실세계 사실을 나타내는 데이터가 시스템마다 서로 다른 값으로 저장되어 모순이 생긴 상태입니다.',
                analogy: '주민등록등본에는 서울 거주인데 은행 전산에는 부산 거주, 택배 앱에는 대구 거주로 찍혀 있는 상황입니다.',
                examTip: '중복 저장된 데이터의 갱신 누락(갱신 이상)이 주요 원인이며, 정규화와 표준화·MDM으로 해결합니다.'
              },
              {
                term: '데이터 중복 (Data Redundancy)',
                easy: '같은 의미의 데이터가 여러 테이블이나 시스템에 불필요하게 중복 보관되는 상태입니다.',
                analogy: '가족 연락처를 수첩 5권에 각각 적어두고 번호가 바뀔 때마다 5군데를 모두 고쳐야 하는 비효율입니다.',
                examTip: '단순 저장 공간 낭비보다 "갱신 이상(Update Anomaly)으로 인한 무결성 파괴"가 훨씬 치명적입니다.'
              }
            ],
            changes: [
              { type: 'del', text: '부서별 독립 구축: 동일 고객·주문 엔터티의 중복 생성 및 용어 혼란 발생' },
              { type: 'mod', text: '경영진 리포트 수치 불일치로 데이터 기반 의사결정 신뢰도 급락' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 1과목 1장 데이터 아키텍처 개요',
            hud: [
              { label: '핵심 문제', value: '데이터 사일로 & 중복', level: 'bad' },
              { label: '결과', value: '부서별 수치 불일치', level: 'bad' },
              { label: '운영 비용', value: '인터페이스·수작업 폭증', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'sales', x: 24, y: 34, w: 220, h: 108, tone: 'red', title: '영업 시스템 DB', sub: 'CUST_CD / 매출 1.0억', badge: 'SILO 1', badgeTone: 'red', lines: ['• 코드: 01(법인), 02(개인)', '• 취소 주문 미반영'] },
                { id: 'logi', x: 24, y: 160, w: 220, h: 108, tone: 'amber', title: '물류 시스템 DB', sub: 'USER_ID / 출고 기준', badge: 'SILO 2', badgeTone: 'amber', lines: ['• 코드: C(기업), P(개인)', '• 주소 변경 미동기화'] },
                { id: 'acct', x: 24, y: 286, w: 220, h: 108, tone: 'red', title: '회계 시스템 DB', sub: 'MEM_NO / 매출 0.87억', badge: 'SILO 3', badgeTone: 'red', lines: ['• 코드: BIZ, IND', '• 세금계산서 발행 기준'] },
                { id: 'chaos', x: 294, y: 112, w: 210, h: 196, tone: 'red', pulse: 'bad', title: '스파게티 인터페이스', sub: 'N×(N-1) 점대점 연계', badge: 'CONFLICT', badgeTone: 'red', lines: ['• 용어·도메인 충돌', '• 수동 엑셀 대사 작업', '• 동일 고객 3중 중복', '• 원인 추적 불가'] },
                { id: 'exec', x: 554, y: 120, w: 234, h: 180, tone: 'sand', title: '경영진 의사결정 마비', sub: '"도대체 어느 숫자가 맞나?"', badge: 'TRUST 0%', badgeTone: 'red', lines: ['• 리포트 정합성 붕괴', '• 신규 서비스 출시 지연', '• 데이터 유지보수 비용 폭증'] }
              ],
              wires: [
                { id: 'w1', d: 'M 244 88 L 294 170', style: 'bad', label: 'CUST_CD', labelX: 266, labelY: 115 },
                { id: 'w2', d: 'M 244 214 L 294 214', style: 'warn', label: 'USER_ID', labelX: 269, labelY: 202 },
                { id: 'w3', d: 'M 244 340 L 294 258', style: 'bad', label: 'MEM_NO', labelX: 266, labelY: 314 },
                { id: 'w4', d: 'M 504 210 L 554 210', style: 'bad', label: '불일치', labelX: 529, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'w3', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'bad', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'DA의 전사 청사진',
            badge: '해결책',
            badgeTone: 'green',
            title: '데이터 아키텍처(DA)는 전사 데이터를 하나의 설계도로 통합하는 도시계획입니다',
            body: '<p><span class="term">데이터 아키텍처(Data Architecture, DA)</span>는 기업 전체의 업무 목표를 달성하기 위해 어떤 데이터가 필요하고, 어떤 표준 용어로 정의하며, 어떤 구조(모델)로 저장·흐름·품질 통제를 할지 설계하는 <b>전사 데이터 청사진</b>입니다.</p><p>대기업과 금융·공공기관이 DA 전문가를 채용하는 이유는 개별 프로젝트가 끝난 뒤에도 시스템이 썩지 않게 막기 위해서입니다. <b>데이터 표준화(언어 통일) → 데이터 모델링(구조 통합) → 데이터 품질관리(지속 감시)</b> 3축이 맞물리면 모든 부서가 하나의 진실(Single Source of Truth)을 보게 됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '핵심 통찰: 건물 짓기 전에 도시계획을 먼저 세운다',
              text: '개발자가 개별 아파트(애플리케이션)를 짓는다면, DA는 상하수도·도로망·주소 체계(전사 데이터 표준과 모델)를 설계하는 도시계획가입니다. 도시계획 없이 건물만 올리면 교통 마비(데이터 장애)가 필연적으로 찾아옵니다.'
            },
            glossary: [
              {
                term: '데이터 아키텍처 (Data Architecture)',
                easy: '조직 전체의 데이터 자산에 대한 표준·구조·흐름·저장·품질 기준을 체계화한 마스터 설계도입니다.',
                analogy: '신도시를 건설할 때 구역(주제영역), 도로(데이터 흐름), 주소 규칙(표준화)을 미리 정하는 도시계획도입니다.',
                examTip: 'EA(전사아키텍처)의 4대 영역(BA·AA·DA·TA) 중 비즈니스(BA)와 애플리케이션(AA)의 핵심 연결고리입니다.'
              },
              {
                term: '단일 진실 공급원 (SSOT, Single Source of Truth)',
                easy: '조직 내 모든 구성원이 신뢰하고 참조하는 유일하고 정확한 기준 데이터 원천을 뜻합니다.',
                analogy: '전 세계 시간의 기준이 되는 표준 원자시계(UTC)처럼 모든 시스템이 맞춰야 할 유일한 정답 데이터입니다.',
                examTip: '전사 데이터 모델링과 마스터 데이터 관리(MDM)의 궁극적 목표가 바로 SSOT 확보입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '전사 데이터 표준(단어·용어·도메인·코드) 확립으로 부서 간 언어 통일' },
              { type: 'add', text: '주제영역 기반 통합 ERD와 품질 진단 체계로 SSOT(단일 진실 공급원) 달성' }
            ],
            paper: '<b>핵심 참고:</b> DAMA International (2017), DAMA-DMBOK 2nd Edition — Ch. 4 Data Architecture',
            hud: [
              { label: 'DA 3대 축', value: '표준화 · 모델링 · 품질', level: 'good' },
              { label: '궁극 목표', value: 'SSOT (단일 진실 원천)', level: 'good' },
              { label: '기대 효과', value: '재사용성 · 정합성 극대화', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'std', x: 24, y: 38, w: 220, h: 108, tone: 'violet', title: '1. 데이터 표준화', sub: '단어 · 용어 · 도메인 · 코드', badge: 'LANGUAGE', badgeTone: 'violet', lines: ['• 고객번호 = CUST_NO 통일', '• 법인/개인 코드 전사 공통화'] },
                { id: 'mod', x: 24, y: 162, w: 220, h: 108, tone: 'blue', title: '2. 통합 데이터 모델', sub: '주제영역 · 정규화 ERD', badge: 'STRUCTURE', badgeTone: 'blue', lines: ['• 중복 제거 & 무결성 보장', '• 확장 가능한 핵심 엔터티'] },
                { id: 'dqm', x: 24, y: 286, w: 220, h: 108, tone: 'green', title: '3. 데이터 품질·거버넌스', sub: '프로파일링 · BR · MDM', badge: 'CONTROL', badgeTone: 'green', lines: ['• 6대 품질 지표 상시 진단', '• 메타데이터 · 리니지 추적'] },
                { id: 'hub', x: 294, y: 104, w: 214, h: 212, tone: 'green', pulse: true, title: '전사 데이터 아키텍처', sub: 'Enterprise DA Blueprint', badge: 'SSOT', badgeTone: 'green', lines: ['• 전사 공통 고객/주문 모델', '• 단일 진실 공급원 확립', '• 시스템 간 표준 연계', '• 변경 영향도 즉시 파악'] },
                { id: 'biz', x: 556, y: 104, w: 232, h: 212, tone: 'blue', title: '신뢰 기반 전사 활용', sub: '영업 · 물류 · 회계 · AI', badge: 'VALUE', badgeTone: 'blue', lines: ['• 모든 부서 동일 매출 집계', '• BI · AI 분석 품질 급상승', '• 신규 비즈니스 신속 대응', '• IT 유지보수 비용 절감'] }
              ],
              wires: [
                { id: 'w1', d: 'M 244 92 L 294 164', style: 'ok' },
                { id: 'w2', d: 'M 244 216 L 294 210', style: 'ok' },
                { id: 'w3', d: 'M 244 340 L 294 256', style: 'ok' },
                { id: 'w4', d: 'M 508 210 L 556 210', style: 'ok', label: '표준 제공', labelX: 532, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w4', kind: 'ok', count: 3, speed: 0.5 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-0-2-roles',
        unit: '0-2',
        title: 'DA vs DBA vs 개발자 vs 데이터 분석가의 역할 구분',
        subtitle: '헷갈리기 쉬운 데이터 직군 4인방의 책임 범위와 협업 흐름 한눈에 정리하기',
        tags: [
          { text: '직무 이해', tone: 'blue' },
          { text: '협업 구조', tone: 'sand' }
        ],
        goals: [
          'DA(설계자), DBA(운영·튜닝자), 개발자(구현자), 데이터 분석가(활용자)의 핵심 책임 경계 구분',
          '논리 모델링 중심의 DA와 물리 운영·장애·백업 중심의 DBA 차이점 명확화',
          'SDLC(시스템 개발 생명주기) 각 단계에서 DA가 수행하는 검수·승인 게이트 역할 이해'
        ],
        legend: [
          { kind: 'meta', label: '설계 · 표준 통제 (DA)' },
          { kind: 'data', label: '구축 · 운영 · 분석 흐름' },
          { kind: 'ok', label: '검수 통과 · 협업 산출물' }
        ],
        steps: [
          {
            short: 'DA vs DBA 차이',
            badge: '역할 경계',
            badgeTone: 'blue',
            title: 'DA는 "무엇을 어떤 구조로 담을지" 설계하고, DBA는 "DB가 멈추지 않고 빠르게 돌게" 지킵니다',
            body: '<p>초보자가 가장 많이 헷갈리는 두 직군이 <span class="term">DA(Data Architect)</span>와 <span class="term">DBA(Database Administrator)</span>입니다. 비유하자면 DA는 건물의 평면도와 구조 설계를 그리는 <b>건축가</b>이고, DBA는 완공된 건물의 전기·수도·보안·엘리베이터가 24시간 고장 나지 않게 관리하는 <b>시설관리 책임자</b>입니다.</p><p>DA는 비즈니스 요구사항을 분석해 <b>데이터 표준화, 개념·논리 데이터 모델링, 전사 데이터 흐름</b>을 책임집니다. 반면 DBA는 DA가 넘겨준 설계를 실제 DBMS(Oracle, PostgreSQL 등)에 물리적으로 구축하고 <b>인덱스·SQL 튜닝, 백업/복구, 용량 관리, 장애 대응</b>을 총괄합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험장 구분 공식: 논리·전사 = DA / 물리·운영 = DBA',
              text: '문항에서 "표준 용어 정의", "주제영역 도출", "개념/논리 ERD 설계", "전사 데이터 품질 기준 수립"이 나오면 DA의 역할입니다. 반대로 "테이블스페이스 관리", "백업/복구 수행", "실시간 Lock 장애 해결"은 DBA의 영역입니다.'
            },
            glossary: [
              {
                term: 'DA (Data Architect, 데이터 아키텍트)',
                easy: '비즈니스 요구사항을 바탕으로 전사 데이터 표준, 데이터 모델(ERD), 데이터 흐름과 품질 정책을 설계하는 전문가입니다.',
                analogy: '집을 짓기 전 방 배치와 배관 구조, 표준 자재 규격을 설계하는 수석 건축가입니다.',
                examTip: 'DAP 자격증은 바로 이 DA 역량(전사 EA, 요건 분석, 표준화, 모델링, 물리설계, 품질관리)을 검정합니다.'
              },
              {
                term: 'DBA (Database Administrator)',
                easy: '구축된 데이터베이스 시스템의 성능 튜닝, 백업·복구, 보안 권한, 고가용성 운영을 책임지는 관리자입니다.',
                analogy: '완공된 빌딩의 발전기·보안·승강기 점검과 긴급 수리를 책임지는 시설관리 총괄입니다.',
                examTip: '물리 DB 설계(5과목) 단계에서는 DA와 DBA가 긴밀히 협업하여 반정규화·인덱스·파티션을 확정합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'DA 핵심 영역: 전사 EA, 데이터 표준화, 개념·논리 모델링, 데이터 품질 기준' },
              { type: 'add', text: 'DBA 핵심 영역: DBMS 설치·운영, 백업·복구, 성능 튜닝, 장애·보안 관리' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 1과목 — 데이터 아키텍트의 역할과 책임',
            hud: [
              { label: 'DA 초점', value: '전사 표준 · 논리 모델', level: 'good' },
              { label: 'DBA 초점', value: 'DBMS 운영 · 성능 · 복구', level: 'neutral' },
              { label: '협업 접점', value: '물리 DB 설계 & 반정규화', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'da', x: 28, y: 40, w: 356, h: 162, tone: 'violet', pulse: true, title: 'DA (데이터 아키텍트)', sub: '건축가 · What & Structure', badge: 'DESIGN', badgeTone: 'violet', lines: ['• 전사 데이터 표준화 (단어·용어·도메인)', '• 요구사항 분석 및 개념·논리 모델링', '• 데이터 흐름·품질·거버넌스 정책 수립'] },
                { id: 'dba', x: 428, y: 40, w: 356, h: 162, tone: 'blue', title: 'DBA (DB 관리자)', sub: '시설관리자 · How & Operation', badge: 'OPERATE', badgeTone: 'blue', lines: ['• DBMS 구축·스토리지·용량 관리', '• 백업·복구(RPO/RTO)·고가용성(HA)', '• SQL·인덱스 튜닝 및 실시간 장애 대응'] },
                { id: 'dev', x: 28, y: 230, w: 356, h: 158, tone: 'amber', title: '애플리케이션 개발자', sub: '시공사 · Logic & Feature', badge: 'BUILD', badgeTone: 'amber', lines: ['• 확정된 테이블 기반 CRUD·API 구현', '• 비즈니스 로직 및 화면(UI/UX) 개발', '• DA 표준 준수 여부 검수 요청'] },
                { id: 'anl', x: 428, y: 230, w: 356, h: 158, tone: 'green', title: '데이터 분석가 / 엔지니어', sub: '입주자·활용가 · Insight & AI', badge: 'ANALYZE', badgeTone: 'green', lines: ['• 정제된 DW·마트 데이터로 지표·AI 분석', '• 메타데이터·리니지 참조해 신뢰성 확인', '• 신규 분석 요건을 DA에게 피드백'] }
              ],
              wires: [
                { id: 'w1', d: 'M 384 121 L 428 121', style: 'ok', label: '물리설계', labelX: 406, labelY: 108 },
                { id: 'w2', d: 'M 206 202 L 206 230', style: 'normal', label: '표준·ERD', labelX: 242, labelY: 220 },
                { id: 'w3', d: 'M 606 202 L 606 230', style: 'normal', label: '고속 조회', labelX: 644, labelY: 220 },
                { id: 'w4', d: 'M 384 309 L 428 309', style: 'normal', label: '로그·적재', labelX: 406, labelY: 296 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'SDLC 속 DA 검수 게이트',
            badge: '실무 프로세스',
            badgeTone: 'green',
            title: '개발이 끝나고 고치면 비용이 100배 뜁니다: DA는 설계 단계의 품질 관문입니다',
            body: '<p>시스템 개발 생명주기(<span class="term">SDLC</span>)에서 분석·설계 단계의 데이터 모델 오류를 놓치면, 구현·테스트·운영 단계로 갈수록 수정 비용이 기하급수적으로 폭증합니다. 이미 수천만 건의 데이터가 쌓인 테이블의 기본키(PK)를 바꾸는 작업은 서비스 중단까지 초래하기 때문입니다.</p><p>따라서 성숙한 IT 조직에서는 <b>요구분석 → 논리모델링 → 물리모델링 → 이행</b>의 각 관문마다 DA가 <span class="term">표준 준수율·정규화 적정성·전사 영향도</span>를 검수하고 승인(Sign-off)해야만 개발팀이 DDL을 운영 DB에 반영할 수 있도록 거버넌스를 운영합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 핵심: 모델 리뷰(Model Review)가 최고의 성능 튜닝이다',
              text: '나쁜 데이터 모델 위에 아무리 비싼 서버와 SQL 튜닝을 얹어도 근본 한계가 있습니다. 개발 착수 전 DA의 모델 리뷰 한 번이 운영 5년간의 장애를 예방합니다.'
            },
            glossary: [
              {
                term: 'SDLC (시스템 개발 생명주기)',
                easy: '정보시스템을 기획·분석·설계·구현·테스트·운영·폐기하는 전체 공정 흐름입니다.',
                analogy: '제품의 기획 → 설계도 작성 → 시제품 제작 → 양산 → 사후관리(A/S)까지의 전체 제조 사이클입니다.',
                examTip: 'DA는 특히 분석(요건 도출)과 설계(논리·물리 모델링) 단계에서 핵심 산출물을 주도합니다.'
              },
              {
                term: '데이터 모델 검수 (Model Review)',
                easy: '신규·변경 테이블이 전사 데이터 표준, 정규화 원칙, 업무 규칙에 맞는지 DA가 사전 검증하는 절차입니다.',
                analogy: '건물 시공 허가를 내주기 전 건축심의위원회가 설계도의 안전성과 법규 준수 여부를 심사하는 과정입니다.',
                examTip: '데이터 표준화(3과목)와 품질관리(6과목)에서 "사전 예방적 품질 통제"의 대표 사례로 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '각 SDLC 단계별 DA 품질 게이트(표준 검사·모델 리뷰·DDL 승인) 도입' },
              { type: 'mod', text: '사후 장애 수습 중심에서 설계 단계 사전 예방 중심으로 비용 절감' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 3과목 데이터 표준 관리 프로세스',
            hud: [
              { label: '핵심 관문', value: '표준·모델 사전 검수', level: 'good' },
              { label: '오류 수정 비용', value: '설계 1× vs 운영 100×', level: 'warn' },
              { label: '통제 수단', value: '메타데이터 저장소 연동', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 112, w: 168, h: 196, tone: 'blue', title: '1. 요구분석', sub: '업무 요건 수집', badge: 'REQ', badgeTone: 'blue', lines: ['• 주제영역 식별', '• CRUD 매트릭스', '• 핵심 엔터티 도출'] },
                { id: 's2', x: 222, y: 112, w: 170, h: 196, tone: 'violet', pulse: true, title: '2. 논리·표준 검수', sub: 'DA 핵심 관문', badge: 'DA GATE 1', badgeTone: 'violet', lines: ['• 표준 용어·도메인 검증', '• 정규화(3NF/BCNF)', '• 식별자·관계 리뷰'] },
                { id: 's3', x: 422, y: 112, w: 170, h: 196, tone: 'amber', title: '3. 물리·DDL 승인', sub: 'DA + DBA 협업', badge: 'DA GATE 2', badgeTone: 'amber', lines: ['• 반정규화 타당성 검토', '• 인덱스·파티션 확정', '• 메타 저장소 등록'] },
                { id: 's4', x: 622, y: 112, w: 168, h: 196, tone: 'green', title: '4. 개발·운영·진단', sub: '안정적 서비스', badge: 'PROD', badgeTone: 'green', lines: ['• 개발팀 API 구현', '• DBA 운영·튜닝', '• 상시 품질 진단(DQM)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 210 L 222 210', style: 'normal' },
                { id: 'w2', d: 'M 392 210 L 422 210', style: 'ok', label: '승인', labelX: 407, labelY: 196 },
                { id: 'w3', d: 'M 592 210 L 622 210', style: 'ok', label: 'DDL', labelX: 607, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-0-3-dmbok',
        unit: '0-3',
        title: 'DAMA-DMBOK 11개 지식영역 큰 그림',
        subtitle: '세계 데이터 관리의 바이블 DAMA 바퀴(Wheel)로 DAP 6과목의 전체 지도를 한눈에 조망하기',
        tags: [
          { text: 'DAMA-DMBOK', tone: 'violet' },
          { text: '거버넌스', tone: 'mint' }
        ],
        goals: [
          'DAMA-DMBOK 2nd Edition의 중심축인 데이터 거버넌스(Data Governance)와 10개 실행 영역 구조 파악',
          'DAMA 11개 지식영역이 DAP 6과목(EA·요건·표준화·모델링·DB설계·품질)에 어떻게 매핑되는지 연결',
          '단편적 기술 암기를 넘어 전사 데이터 생애주기 관점에서 각 과목을 통합 이해'
        ],
        legend: [
          { kind: 'meta', label: '데이터 거버넌스 통제축' },
          { kind: 'ok', label: '핵심 설계·구현 영역' },
          { kind: 'data', label: '저장·통합·품질 순환' }
        ],
        steps: [
          {
            short: 'DAMA 바퀴(Wheel) 구조',
            badge: '글로벌 표준',
            badgeTone: 'violet',
            title: '데이터 거버넌스가 바퀴의 중심축(Hub)이고, 10개 지식영역이 바퀴살로 맞물립니다',
            body: '<p>국제 데이터 관리 협회(DAMA International)가 정립한 <span class="term">DAMA-DMBOK 2판(2017)</span>은 전 세계 데이터 아키텍트와 거버넌스 담당자의 표준 교과서입니다. 흔히 <b>DAMA 바퀴(Wheel)</b>로 불리는 이 프레임워크는 정중앙에 <span class="term">데이터 거버넌스(Data Governance)</span>를 두고, 이를 둘러싼 10개의 실행 지식영역으로 총 <b>11개 지식영역</b>을 정의합니다.</p><p>중심축인 거버넌스가 정책·권한·책임(R&amp;R)을 잡아주지 않으면 데이터 모델링, 보안, 통합, 마스터 데이터, 품질관리가 각자 제멋대로 돌아가 바퀴가 굴러가지 못합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 자전거 바퀴의 허브와 10개의 바퀴살',
              text: '거버넌스는 자전거 바퀴의 중심 허브(축)입니다. 모델링·보안·품질·메타데이터 같은 10개 바퀴살이 아무리 튼튼해도 중심 축이 빠지면 바퀴는 즉시 주저앉습니다.'
            },
            glossary: [
              {
                term: 'DAMA-DMBOK (Data Management Body of Knowledge)',
                easy: '국제 데이터 관리 협회(DAMA)가 정리한 전사 데이터 관리 표준 지식체계(2판 기준 11개 영역)입니다.',
                analogy: '프로젝트 관리에 PMBOK이 있다면, 데이터 관리 분야에는 DAMA-DMBOK이 표준 백과사전 역할을 합니다.',
                examTip: 'DMBOK 2판(2017)에서는 1판의 10개 영역에 "데이터 통합 및 상호운용성"이 추가되어 총 11개 영역이 되었습니다.'
              },
              {
                term: '데이터 거버넌스 (Data Governance)',
                easy: '전사 데이터 자산의 관리 정책, 표준, 의사결정 권한과 책임 체계를 수립하고 감독하는 최상위 활동입니다.',
                analogy: '국가의 헌법과 교통법규를 제정하고 집행을 감독하는 컨트롤 타워와 같습니다.',
                examTip: '거버넌스는 직접 테이블을 만드는 실무가 아니라 "계획·감시·통제(Oversight)" 역할임을 기억하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '중심축: 데이터 거버넌스(정책·표준·역할·감독) 확립' },
              { type: 'add', text: '10대 실행 영역: 아키텍처·모델링·저장·보안·통합·문서·MDM·DW/BI·메타·품질' }
            ],
            paper: '<b>핵심 참고:</b> DAMA International (2017), DAMA-DMBOK: Data Management Body of Knowledge (2nd Edition), Ch. 1 & Ch. 3',
            hud: [
              { label: '지식영역 수', value: '총 11개 (중심 1 + 실행 10)', level: 'good' },
              { label: '중심 허브', value: 'Data Governance', level: 'good' },
              { label: '표준 버전', value: 'DMBOK 2nd Ed. (2017)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'left', x: 24, y: 38, w: 230, h: 348, tone: 'blue', title: '설계 · 구축 계열 (5개)', sub: 'Structure & Operation', badge: 'BUILD', badgeTone: 'blue', lines: ['1. 데이터 아키텍처', '2. 데이터 모델링 및 설계', '3. 데이터 저장 및 운영', '4. 데이터 보안', '5. 데이터 통합·상호운용성'] },
                { id: 'hub', x: 294, y: 108, w: 224, h: 208, tone: 'violet', pulse: true, title: '데이터 거버넌스', sub: 'DAMA Wheel Center Hub', badge: 'GOVERNANCE', badgeTone: 'violet', lines: ['• 전사 데이터 전략·정책', '• 데이터 스튜어드 R&R', '• 표준·규정 준수 감독', '• 10개 영역 조율 컨트롤타워'] },
                { id: 'right', x: 558, y: 38, w: 230, h: 348, tone: 'green', title: '활용 · 통제 계열 (5개)', sub: 'Value & Control', badge: 'VALUE', badgeTone: 'green', lines: ['6. 문서 및 콘텐츠 관리', '7. 참조·마스터 데이터(MDM)', '8. 데이터 웨어하우징·BI', '9. 메타데이터 관리', '10. 데이터 품질 관리(DQM)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 294 170 L 254 170', style: 'ok', label: '통제', labelX: 274, labelY: 158 },
                { id: 'w2', d: 'M 254 252 L 294 252', style: 'normal', label: '보고', labelX: 274, labelY: 240 },
                { id: 'w3', d: 'M 518 170 L 558 170', style: 'ok', label: '정책', labelX: 538, labelY: 158 },
                { id: 'w4', d: 'M 558 252 L 518 252', style: 'normal', label: '지표', labelX: 538, labelY: 240 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'DMBOK · DAP 6과목 매핑',
            badge: '과목 지도',
            badgeTone: 'green',
            title: 'DAP 6과목은 DAMA-DMBOK을 실제 프로젝트 수행 순서대로 재배열한 실전 커리큘럼입니다',
            body: '<p>DAMA-DMBOK이 백과사전식 분류라면, 한국데이터산업진흥원(K-DATA)의 <b>DAP 6과목</b>은 실제 기업에서 DA 프로젝트를 수행하는 시간 순서대로 지식영역을 꿰어 놓은 구조입니다.</p><p>먼저 <b>1과목(전사아키텍처)</b>으로 큰 그림을 잡고, <b>2과목(데이터 요건 분석)</b>으로 업무 요구를 뽑아낸 뒤, <b>3과목(데이터 표준화)</b>으로 용어를 통일합니다. 이어 핵심인 <b>4과목(데이터 모델링)</b>으로 논리 구조를 완성하고, <b>5과목(물리 DB 설계)</b>으로 실제 DBMS에 구현한 후, <b>6과목(데이터 품질관리)</b>으로 지속 통제합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '학습 순서 전략: 6과목은 떨어져 있지 않고 하나의 파이프라인이다',
              text: '2과목의 CRUD 매트릭스 결과물이 4과목 엔터티가 되고, 3과목의 표준 용어가 4과목 속성명이 되며, 4과목 논리 모델이 5과목 물리 테이블로 변환됩니다. 이 연결고리를 이해하면 암기량이 절반으로 줄어듭니다.'
            },
            glossary: [
              {
                term: '데이터 생애주기 (Data Lifecycle)',
                easy: '데이터가 기획·생성·저장·활용·공유·보관·폐기되기까지의 전체 수명 주기입니다.',
                analogy: '공산품의 원재료 조달 → 제조 → 유통 → 사용 → 재활용/폐기와 같은 일생입니다.',
                examTip: 'DAP 6과목 전체가 이 데이터 생애주기를 체계적으로 설계하고 관리하는 절차를 다룹니다.'
              },
              {
                term: '데이터 스튜어드 (Data Steward)',
                easy: '현업 부서에서 데이터 표준 준수와 품질 개선을 실무적으로 책임지는 데이터 관리 담당자입니다.',
                analogy: '각 반의 청결과 규칙 준수를 챙기는 학급 반장 같은 현장 책임자입니다.',
                examTip: '거버넌스 조직에서 IT(DA)와 현업(Business)을 잇는 핵심 가교 역할로 3과목·6과목에 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1~3과목(EA·요건·표준화): 전사 기준 수립 및 사전 설계 기반 마련' },
              { type: 'add', text: '4~6과목(모델링·물리설계·품질): 논리·물리 DB 구축 및 지속적 품질 통제' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 전체 목차 구성 및 출제기준',
            hud: [
              { label: '전반부 (1~3과목)', value: 'EA · 요건 · 표준화 (30문항)', level: 'neutral' },
              { label: '핵심부 (4과목)', value: '데이터 모델링 (40문항+실기)', level: 'good' },
              { label: '후반부 (5~6과목)', value: '물리 DB · 품질관리 (30문항)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 40, w: 230, h: 158, tone: 'blue', title: '1~2과목: EA & 요건분석', sub: '20문항 (14점)', badge: 'PLAN', badgeTone: 'blue', lines: ['• 1과목: 전사아키텍처(EA)', '• 2과목: 요구사항·CRUD', '• 주제영역 & 핵심 엔터티'] },
                { id: 'p2', x: 292, y: 40, w: 230, h: 158, tone: 'violet', title: '3과목: 데이터 표준화', sub: '10문항 (7점) + 실기 연계', badge: 'STANDARD', badgeTone: 'violet', lines: ['• 표준 단어·용어·도메인', '• 표준 코드 & 명명 규칙', '• 메타데이터 저장소'] },
                { id: 'p3', x: 560, y: 40, w: 230, h: 158, tone: 'green', pulse: true, title: '4과목: 데이터 모델링', sub: '40문항(28점) + 실기 30점!', badge: 'CORE 58%', badgeTone: 'green', lines: ['• 엔터티·관계·식별자', '• 정규화·이력·슈퍼/서브', '• 합격의 절대 승부처!'] },
                { id: 'p4', x: 140, y: 232, w: 244, h: 156, tone: 'amber', title: '5과목: 물리 DB 설계', sub: '20문항 (14점)', badge: 'PHYSICAL', badgeTone: 'amber', lines: ['• 반정규화 · 인덱스 · 파티션', '• 분산 DB · 이행 · 백업/보안', '• 성능과 무결성 조율'] },
                { id: 'p5', x: 432, y: 232, w: 244, h: 156, tone: 'green', title: '6과목: 데이터 품질(DQM)', sub: '10문항 (7점)', badge: 'QUALITY', badgeTone: 'green', lines: ['• 품질 6대 기준 & 프로파일링', '• 업무규칙(BR) · 원인 개선', '• 리니지 · MDM 거버넌스'] }
              ],
              wires: [
                { id: 'w1', d: 'M 254 119 L 292 119', style: 'normal' },
                { id: 'w2', d: 'M 522 119 L 560 119', style: 'ok' },
                { id: 'w3', d: 'M 675 198 L 384 260', style: 'ok', label: '논리→물리', labelX: 528, labelY: 220 },
                { id: 'w4', d: 'M 384 310 L 432 310', style: 'ok', label: '운영 진단', labelX: 408, labelY: 298 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-0-4-exam-strategy',
        unit: '0-4',
        title: 'DAP 시험 전략: 필기 70 + 실기 30, 75점 돌파 공식',
        subtitle: '240분 시험 시간 배분, 과락 40% 방어선, 그리고 전체 배점의 58%를 차지하는 모델링 공략법',
        tags: [
          { text: '합격 전략', tone: 'mint' },
          { text: '출제 구조', tone: 'sand' }
        ],
        goals: [
          'DAP 시험의 공식 배점 구조(필기 객관식 100문항 70점 + 실기 30점 = 100점, 합격 75점) 숙지',
          '과목별·영역별 40% 미만 과락 기준을 피하면서 안정적으로 75점 이상을 확보하는 득점 시나리오 설계',
          '총 240분(4시간) 고사장 실전 시간 배분 및 실기 ERD 작성 우선순위 전략 수립'
        ],
        legend: [
          { kind: 'ok', label: '고득점 전략 구간' },
          { kind: 'warn', label: '과락 주의 구간 (40% 미만)' },
          { kind: 'meta', label: '시간 배분 통제' }
        ],
        steps: [
          {
            short: '배점 구조와 과락 공식',
            badge: '공식 기준',
            badgeTone: 'amber',
            title: '객관식 100문항(70점) + 실기(30점)에서 총점 75점, 전 과목 40% 이상이 합격선입니다',
            body: '<p>국가공인 <span class="term">DAP(데이터아키텍처 전문가)</span>는 필기와 실기를 한 번에 총 <b>240분(4시간)</b> 동안 치릅니다. 필기 객관식은 6과목 총 100문항(문항당 0.7점 = <b>70점 만점</b>)이며, 실기는 업무 시나리오를 읽고 논리 ERD 작성 및 표준화/모델링 서술을 수행하는 <b>30점 만점</b>으로 구성됩니다.</p><p>합격 기준은 <b>총점 75점 이상</b>이면서, 필기 6과목 각각과 실기 영역 모두 <b>배점의 40% 이상</b>을 넘겨야 합니다. 주목할 점은 4과목 객관식(40문항 = 28점)과 실기(30점)를 합치면 무려 <b>58점(전체 배점의 약 60%)</b>이 데이터 모델링 역량에서 결정된다는 사실입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: 필기를 만점 받아도 실기가 12점 미만이면 과락 탈락!',
              text: '실기 30점의 40%는 12점입니다. 또한 1·2·3·6과목은 각 10문항(7점)이므로 4문항 미만(3문항 이하) 맞히면 과락으로 불합격합니다. 모델링 집중 + 소과목 과락 방어가 핵심입니다.'
            },
            glossary: [
              {
                term: '과락 기준 (영역별 40%)',
                easy: '총점이 75점을 넘더라도 단 한 과목이나 실기에서 만점의 40% 미만 점수를 받으면 불합격 처리되는 제도입니다.',
                analogy: '국영수 평균이 90점이어도 영어에서 35점을 받으면 탈락하는 대학 최저등급 제도와 같습니다.',
                examTip: '10문항 과목은 최소 4문항, 20문항 과목은 8문항, 40문항 과목은 16문항, 실기 30점은 12점 이상이 과락 방어선입니다.'
              },
              {
                term: 'DAP 실기 (데이터 모델링·표준화)',
                easy: '주어진 비즈니스 시나리오 지문을 분석해 손으로 직접 ERD(엔터티·속성·식별자·관계)와 표준 정의를 작성하는 주관식 평가입니다.',
                analogy: '필기가 운전면허 학과시험이라면, 실기는 직접 핸들을 잡고 코스를 주행하는 도로주행 시험입니다.',
                examTip: '실기에서 22~25점을 확보하면 필기에서 53점(약 76문항)만 맞아도 총점 75점을 여유롭게 돌파합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '필기 100문항(70점): EA 10 · 요건 10 · 표준 10 · 모델링 40 · DB설계 20 · 품질 10' },
              { type: 'add', text: '합격 공식: 필기 53~56점(76~80개 정답) + 실기 22~25점 = 총 75~81점 안정 합격' }
            ],
            paper: '<b>핵심 참고:</b> 한국데이터산업진흥원(K-DATA) 데이터자격검정 공식 홈페이지 — DAP 출제기준 및 합격기준',
            hud: [
              { label: '시험 시간', value: '총 240분 (필기+실기 통합)', level: 'neutral' },
              { label: '합격 기준', value: '총점 75↑ & 영역 40%↑', level: 'warn' },
              { label: '모델링 비중', value: '58점 / 100점 (4과목+실기)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 36, w: 230, h: 162, tone: 'blue', title: '필기 소과목 (40문항)', sub: '1·2·3·6과목 각 10문항 = 28점', badge: '28 PTS', badgeTone: 'blue', lines: ['• 1과목 EA (7점) / 과락 4문항', '• 2과목 요건 (7점) / 3과목 표준 (7점)', '• 6과목 품질 (7점) / 목표 22점↑'] },
                { id: 'c2', x: 292, y: 36, w: 230, h: 162, tone: 'amber', title: '필기 5과목 (20문항)', sub: '물리 DB 설계 = 14점', badge: '14 PTS', badgeTone: 'amber', lines: ['• 반정규화·인덱스·파티션', '• 분산·이행·백업·보안', '• 과락 8문항 / 목표 11점↑'] },
                { id: 'c3', x: 560, y: 36, w: 230, h: 162, tone: 'green', pulse: true, title: '필기 4과목 (40문항)', sub: '데이터 모델링 = 28점', badge: '28 PTS', badgeTone: 'green', lines: ['• 전체 필기의 40% 차지!', '• 정규화·식별자·이력·배타관계', '• 과락 16문항 / 목표 23점↑'] },
                { id: 'prac', x: 24, y: 228, w: 498, h: 160, tone: 'violet', pulse: true, title: 'DAP 실기: 업무 시나리오 → 논리 ERD & 표준화 (30점)', sub: '과락선 12점 · 합격권 목표 22~25점', badge: '30 PTS', badgeTone: 'violet', lines: ['• 지문 속 핵심 엔터티·주식별자·관계(기수성·선택성) 완벽 표기', '• M:N 해소, 배타적(Arc) 관계, 선분이력, 슈퍼/서브타입 단골 출제', '• 감점 요소(비정규화 잔존, 잘못된 식별자 관계, 누락 속성) 제로화'] },
                { id: 'pass', x: 560, y: 228, w: 230, h: 160, tone: 'green', title: '75점 돌파 합격 시나리오', sub: '필기 54 + 실기 23 = 77점', badge: 'PASS 75+', badgeTone: 'green', lines: ['• 필기 목표: 78개↑ (54.6점)', '• 실기 목표: 23점↑', '• 전 과목 40% 과락 완전 방어'] }
              ],
              wires: [
                { id: 'w1', d: 'M 254 117 L 292 117', style: 'normal' },
                { id: 'w2', d: 'M 522 117 L 560 117', style: 'ok' },
                { id: 'w3', d: 'M 675 198 L 675 228', style: 'ok' },
                { id: 'w4', d: 'M 522 308 L 560 308', style: 'ok', label: '합산', labelX: 541, labelY: 295 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '240분 실전 시간 배분',
            badge: '고사장 루틴',
            badgeTone: 'green',
            title: '필기 90분으로 끊어내고 실기에 150분을 투자해야 ERD를 두 번 검증할 수 있습니다',
            body: '<p>DAP 고사장에서 떨어지는 가장 흔한 원인은 객관식 100문항에 150분을 써버려 <b>실기 ERD를 초안만 그리다 종이 울리는 참사</b>입니다. 실기 답안지는 수정테이프나 지우개로 깔끔히 정서해야 하므로 초안(연습지) 작성과 본 답안지 정서, 검산까지 최소 <b>130~150분</b>이 필수입니다.</p><p>따라서 <b>① 객관식 100문항(80~90분) → ② OMR 마킹(10분) → ③ 실기 지문 분석 및 연습지 초안(60분) → ④ 답안지 정서(50분) → ⑤ 감점 체크리스트 최종 검산(30분)</b>의 240분 타임라인을 몸에 익혀야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '합격자 팁: 실기 지문을 시작할 때 5분 먼저 훑어라',
              text: '시험 시작 직후 2분만 투자해 실기 도메인(예: 렌터카, 병원, 보험, 물류)을 확인해 두면, 필기 4과목을 풀면서 뇌의 백그라운드에서 해당 업무의 엔터티 구조가 자연스럽게 떠오릅니다.'
            },
            glossary: [
              {
                term: 'IE 표기법 (Information Engineering)',
                easy: '엔터티를 사각형으로, 관계의 기수성(1:N)을 까마귀 발(Crow\'s Foot) 모양으로 그리는 ERD 표기법입니다.',
                analogy: '까마귀 발가락이 여러 갈래로 뻗은 쪽이 "다(Many)"라고 직관적으로 읽히는 도로 표지판입니다.',
                examTip: 'DAP 실기 답안은 보통 IE 표기법 또는 Barker 표기법 중 지문에서 지정한 표기법을 정확히 따라야 합니다.'
              },
              {
                term: '초안(Draft) → 정서(Final) 2단계 작성법',
                easy: '실기 답안지에 바로 그리지 않고 연습지에 엔터티·관계를 먼저 완성해 정규화 검증 후 답안지에 옮겨 적는 전략입니다.',
                analogy: '미술 시험에서 연필 밑그림을 완성해 구도를 맞춘 뒤 마지막에 잉크 펜으로 깔끔하게 선을 따는 방식입니다.',
                examTip: '답안지에 바로 그리면 관계선이 꼬여 겹치거나 수정 시 지저분해져 채점관 가독성이 크게 떨어집니다.'
              }
            ],
            changes: [
              { type: 'add', text: '필기 90분 컷: 문항당 평균 50초 페이스로 100문항 완료 및 OMR 마킹' },
              { type: 'add', text: '실기 150분 확보: 지문 분해 → 연습지 초안 → 답안지 정서 → 감점 0점 검산' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA DAP 실기 검정 유의사항 및 합격자 실전 시간 배분 표준 루틴',
            hud: [
              { label: '필기 목표 시간', value: '90분 (OMR 포함)', level: 'neutral' },
              { label: '실기 확보 시간', value: '150분 (초안+정서+검산)', level: 'good' },
              { label: '최종 검산', value: '최소 20~30분 필수', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 110, w: 168, h: 196, tone: 'blue', title: '0~90분 (90분)', sub: '필기 100문항 + OMR', badge: 'PART 1', badgeTone: 'blue', lines: ['• 1~3·6과목 빠른 풀이', '• 4·5과목 집중 풀이', '• 헷갈리는 문항 체크 후 패스', '• 80분 시점 OMR 마킹'] },
                { id: 't2', x: 222, y: 110, w: 170, h: 196, tone: 'violet', title: '90~150분 (60분)', sub: '지문 독해 & 초안 ERD', badge: 'DRAFT', badgeTone: 'violet', lines: ['• 명사(엔터티)·동사(관계) 밑줄', '• 핵심/행위/이력 엔터티 도출', '• M:N 해소 · Arc · 정규화', '• 연습지에 전체 배치 확정'] },
                { id: 't3', x: 422, y: 110, w: 170, h: 196, tone: 'amber', pulse: true, title: '150~210분 (60분)', sub: '실기 답안지 깔끔 정서', badge: 'FINALIZE', badgeTone: 'amber', lines: ['• 자(Ruler) 활용 선 교차 최소화', '• PK(#)/FK/일반속성 구분 표기', '• 실선(식별)·점선(비식별) 준수', '• 기수성·선택성(O/|) 정확 표기'] },
                { id: 't4', x: 622, y: 110, w: 168, h: 196, tone: 'green', title: '210~240분 (30분)', sub: '감점 제로 최종 검산', badge: 'VERIFY', badgeTone: 'green', lines: ['• 지문 문장별 1:1 누락 대조', '• 1·2·3정규형 위반 여부 재확인', '• 고립 엔터티·오타 점검', '• 제출 직전 수험번호 확인'] }
              ],
              wires: [
                { id: 'w1', d: 'M 192 208 L 222 208', style: 'normal' },
                { id: 'w2', d: 'M 392 208 L 422 208', style: 'ok' },
                { id: 'w3', d: 'M 592 208 L 622 208', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'dap-m1',
    code: 'Stage 1',
    title: '[1과목] 전사아키텍처(EA) 이해',
    color: '#0284c7',
    lessons: [
      {
        id: 'dap-1-1-ea-frameworks',
        unit: '1-1',
        title: 'EA 개념 & 프레임워크: Zachman · TOGAF · 범정부 EA',
        subtitle: '조직의 업무와 IT를 하나의 매트릭스로 정렬하는 전사아키텍처(EA) 3대 대표 프레임워크',
        tags: [
          { text: '1과목 EA', tone: 'blue' },
          { text: 'Zachman·TOGAF', tone: 'violet' }
        ],
        goals: [
          '전사아키텍처(EA/ITA)의 정의와 비즈니스-IT 정렬(Alignment) 가치 이해',
          'Zachman 프레임워크의 6×6 매트릭스(5W1H 관점 × 6개 이해관계자 시각) 구조 암기',
          'TOGAF의 핵심 엔진인 ADM(Architecture Development Method) 순환 프로세스와 범정부 EA 특징 비교'
        ],
        legend: [
          { kind: 'meta', label: 'EA 프레임워크 축' },
          { kind: 'data', label: '아키텍처 산출물' },
          { kind: 'ok', label: '비즈니스-IT 정렬' }
        ],
        steps: [
          {
            short: 'Zachman 6×6 매트릭스',
            badge: '분류형 프레임워크',
            badgeTone: 'blue',
            title: 'Zachman은 기업 전체를 "6가지 질문(5W1H) × 6가지 시각(역할)" 36칸으로 해부합니다',
            body: '<p><span class="term">전사아키텍처(EA, Enterprise Architecture)</span>는 조직의 비전·전략을 달성하기 위해 업무·응용·데이터·기술 요소를 체계적으로 정리한 종합 설계도입니다. EA의 아버지 존 자크만(John Zachman)이 1987년 제안한 <span class="term">Zachman 프레임워크</span>는 아키텍처 산출물을 분류하는 <b>6행 × 6열(36셀) 매트릭스</b>입니다.</p><p>가로(열)는 <b>What(데이터), How(기능), Where(네트워크), Who(사람), When(시간), Why(동기)</b>의 6하원칙이며, 세로(행)는 <b>계획자(범위) → 소유자(비즈니스) → 설계자(시스템) → 개발자(기술) → 하청자(세부구현) → 실제 운영 기업</b>의 추상화 계층입니다. 특히 <b>What(데이터) 열</b>이 바로 DA가 다루는 영역입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '시험 단골 포인트: Zachman은 "분류체계"이지 "방법론"이 아니다!',
              text: 'Zachman 프레임워크는 어떤 산출물이 있어야 하는지 보여주는 분류표(Taxonomy)일 뿐, "어떤 순서로 구축하라"는 절차(프로세스)는 제공하지 않습니다. 절차를 제공하는 대표 프레임워크가 바로 TOGAF ADM입니다.'
            },
            glossary: [
              {
                term: '전사아키텍처 (EA, Enterprise Architecture)',
                easy: '기업의 업무(비즈니스)와 IT 자원(응용·데이터·기술) 간의 관계를 전사 관점에서 정리한 종합 청사진입니다.',
                analogy: '대기업 그룹 전체의 조직도, 업무 매뉴얼, 전산망, 데이터 설계도를 한 권의 통합 지도책으로 묶은 것입니다.',
                examTip: '국내 전자정부법에서는 EA를 "정보기술아키텍처(ITA)"라는 법률 용어로도 사용합니다.'
              },
              {
                term: 'Zachman 프레임워크',
                easy: '6개 관점(What·How·Where·Who·When·Why)과 6개 역할 계층으로 전사 산출물을 36칸에 분류하는 EA 프레임워크입니다.',
                analogy: '도서관의 모든 책을 "주제(가로) × 난이도(세로)"로 정리해 둔 36칸 책장 분류표입니다.',
                examTip: '각 셀은 고유하며 중복되지 않지만, 구체적인 개발 방법론(절차)이 없다는 점이 단점이자 단골 출제 포인트입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '6열(5W1H): What(데이터)·How(기능)·Where(네트워크)·Who(사람)·When(시간)·Why(동기)' },
              { type: 'add', text: '6행(시각): 계획자 → 소유자 → 설계자 → 개발자 → 상세구현자 → 운영조직' }
            ],
            paper: '<b>핵심 참고:</b> John A. Zachman (1987), "A Framework for Information Systems Architecture", IBM Systems Journal',
            hud: [
              { label: '구조', value: '6행(시각) × 6열(5W1H)', level: 'good' },
              { label: 'DA 해당 열', value: 'What (Data) 열', level: 'good' },
              { label: '특징', value: '분류체계 (구축 절차 없음)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'cols', x: 24, y: 34, w: 764, h: 108, tone: 'blue', title: '가로축 6열 (6하원칙 관점 · Columns)', sub: '어느 관점에서 기업을 바라보는가?', badge: '5W1H', badgeTone: 'blue', lines: ['[What: 데이터(DA)] | [How: 기능/프로세스] | [Where: 네트워크] | [Who: 조직/사람] | [When: 시간/이벤트] | [Why: 전략/동기]'] },
                { id: 'rows', x: 24, y: 168, w: 344, h: 222, tone: 'violet', title: '세로축 6행 (이해관계자 시각 · Rows)', sub: '추상적 개념 → 물리적 구현 순서', badge: 'PERSPECTIVE', badgeTone: 'violet', lines: ['1행 계획자(Planner): 범위·목록', '2행 소유자(Owner): 비즈니스 모델(개념)', '3행 설계자(Designer): 시스템 모델(논리)', '4행 개발자(Builder): 기술 모델(물리)', '5행 구현자(Subcontractor): 상세 명세', '6행 운영기업(Enterprise): 실제 가동 시스템'] },
                { id: 'da_cell', x: 408, y: 168, w: 380, h: 222, tone: 'green', pulse: true, title: 'DA 핵심 집중 구역: What(데이터) 열', sub: '행이 내려갈수록 모델이 구체화됨', badge: 'DATA COLUMN', badgeTone: 'green', lines: ['• 1행(계획자): 전사 중요 데이터 주제영역 목록', '• 2행(소유자): 개념 데이터 모델 (핵심 엔터티·관계)', '• 3행(설계자): 논리 데이터 모델 (정규화·식별자)', '• 4행(개발자): 물리 데이터 모델 (테이블·인덱스)', '• 5행(구현자): 실제 DBMS DDL 스크립트', '• 6행(운영): 실제 저장·활용되는 데이터'] }
              ],
              wires: [
                { id: 'w1', d: 'M 200 142 L 200 168', style: 'normal' },
                { id: 'w2', d: 'M 598 142 L 598 168', style: 'ok', label: 'What 열 매핑', labelX: 644, labelY: 158 },
                { id: 'w3', d: 'M 368 279 L 408 279', style: 'ok', label: '교차 셀', labelX: 388, labelY: 266 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'TOGAF ADM & 범정부 EA',
            badge: '프로세스형 프레임워크',
            badgeTone: 'violet',
            title: 'TOGAF는 8단계 순환 방법론(ADM)으로 EA를 실제 구축하고, 범정부 EA는 공공 표준입니다',
            body: '<p>The Open Group이 개발한 <span class="term">TOGAF(The Open Group Architecture Framework)</span>는 전 세계 기업에서 가장 널리 쓰이는 실무형 EA 프레임워크입니다. 핵심 엔진인 <span class="term">ADM(Architecture Development Method)</span>은 <b>요구사항 관리</b>를 중심에 두고 <b>예비(Preliminary) → A(비전) → B(비즈니스) → C(정보시스템: 데이터+응용) → D(기술) → E(기회·솔루션) → F(이행계획) → G(구현 거버넌스) → H(변경관리)</b>의 반복 순환 사이클을 돕니다.</p><p>한국 공공기관에서는 미국 연방 EA(FEAF)를 참고해 행정안전부가 제정한 <span class="term">범정부 EA 프레임워크</span>를 표준으로 채택하며, 5대 참조모델(PRM·BRM·SRM·DRM·TRM)을 통해 중복 투자를 방지합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '3대 프레임워크 핵심 키워드 1줄 비교',
              text: 'Zachman = 6×6 분류 매트릭스(관점×시각) / TOGAF = ADM 순환 개발 방법론 + 엔터프라이즈 연속체 / FEAF·범정부 EA = 공공기관 중심 + 5대 참조모델(PRM/BRM/SRM/DRM/TRM).'
            },
            glossary: [
              {
                term: 'TOGAF ADM (Architecture Development Method)',
                easy: 'TOGAF의 핵심으로, 아키텍처 비전 수립부터 구현·변경관리까지 Phase A~H를 반복 순환하며 EA를 구축하는 절차입니다.',
                analogy: '건축 설계부터 시공·리모델링까지 끊임없이 개선하는 8단계 표준 공정 매뉴얼입니다.',
                examTip: 'ADM의 정중앙에는 모든 단계에 걸쳐 작동하는 "요구사항 관리(Requirements Management)"가 위치합니다.'
              },
              {
                term: 'FEAF / 범정부 EA',
                easy: '미국 연방정부(FEAF) 및 한국 정부(범정부 EA)가 부처 간 중복 정보화 투자를 막기 위해 만든 공공 EA 표준입니다.',
                analogy: '여러 시청과 구청이 똑같은 민원 시스템을 중복 개발하지 않도록 정부가 배포한 표준 설계 지침입니다.',
                examTip: '전자정부법에 근거하여 일정 규모 이상 공공기관은 범정부 EA 수립 및 EAMS 등록이 의무입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'TOGAF ADM: 요구사항 관리를 중심으로 Phase A(비전)~H(변경관리) 반복 순환' },
              { type: 'add', text: '범정부 EA: 아키텍처 매트릭스 + 5대 참조모델 + 성숙도 모델 통합 운영' }
            ],
            paper: '<b>핵심 참고:</b> The Open Group (2022), TOGAF Standard 10th Edition / 행정안전부, 범정부 EA 추진 지침',
            hud: [
              { label: 'TOGAF 핵심', value: 'ADM (Phase A~H 순환)', level: 'good' },
              { label: 'ADM 중심축', value: '요구사항 관리 (Req Mgmt)', level: 'good' },
              { label: '국내 공공 표준', value: '범정부 EA (FEAF 기반)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'pre', x: 24, y: 120, w: 170, h: 180, tone: 'sand', title: 'Preliminary & A', sub: '예비 단계 · 비전 수립', badge: 'VISION', badgeTone: 'amber', lines: ['• EA 원칙·조직 구성', '• 이해관계자 식별', '• 아키텍처 비전 승인'] },
                { id: 'bcd', x: 224, y: 36, w: 230, h: 160, tone: 'blue', pulse: true, title: 'Phase B · C · D', sub: '4대 아키텍처 정의', badge: 'CORE DESIGN', badgeTone: 'blue', lines: ['• B: 비즈니스 아키텍처', '• C: 정보시스템 (데이터+응용)', '• D: 기술 아키텍처 (인프라)'] },
                { id: 'req', x: 224, y: 226, w: 230, h: 158, tone: 'violet', pulse: true, title: '요구사항 관리 (Center)', sub: 'Requirements Management', badge: 'ADM HUB', badgeTone: 'violet', lines: ['• 전 단계(A~H) 요구사항 추적', '• 변경 요청 발생 시 즉시 반영', '• ADM 순환의 중심 제어 엔진'] },
                { id: 'efgh', x: 488, y: 36, w: 300, h: 160, tone: 'green', title: 'Phase E · F · G · H', sub: '이행 계획 · 거버넌스 · 변경', badge: 'EXECUTE', badgeTone: 'green', lines: ['• E: 기회·솔루션 / F: 이행계획(Migration)', '• G: 구현 거버넌스(프로젝트 준수 감시)', '• H: 아키텍처 변경 관리 → 다시 A로 순환'] },
                { id: 'gov', x: 488, y: 226, w: 300, h: 158, tone: 'amber', title: '범정부 EA (한국 공공 표준)', sub: '전자정부법 기반 프레임워크', badge: 'K-GOV EA', badgeTone: 'amber', lines: ['• 4대 아키텍처 + 5대 참조모델 적용', '• 범정부 EA 포털(GEAP) 등록·공유', '• IT 투자 중복성 사전 검토 필수'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 175 L 224 116', style: 'normal' },
                { id: 'w2', d: 'M 454 116 L 488 116', style: 'ok', label: 'Gap→이행', labelX: 471, labelY: 103 },
                { id: 'w3', d: 'M 339 226 L 339 196', style: 'ok', label: '상시 연동', labelX: 374, labelY: 214 },
                { id: 'w4', d: 'M 638 196 L 638 226', style: 'normal', label: '공공 적용', labelX: 672, labelY: 214 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'data', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-1-2-4arch-ref',
        unit: '1-2',
        title: '4대 아키텍처(BA·AA·DA·TA)와 5대 참조모델',
        subtitle: '비즈니스·응용·데이터·기술 아키텍처의 유기적 관계와 PRM·BRM·SRM·DRM·TRM 참조모델',
        tags: [
          { text: '4대 아키텍처', tone: 'blue' },
          { text: '참조모델', tone: 'mint' }
        ],
        goals: [
          'EA를 구성하는 4대 도메인(BA·AA·DA·TA)의 핵심 구성요소와 상호 의존성 이해',
          '데이터 아키텍처(DA)가 비즈니스(BA)와 응용(AA) 사이에서 수행하는 중추적 역할 파악',
          '5대 참조모델(PRM·BRM·SRM·DRM·TRM) 각각의 목적과 시험 단골 구분 포인트 암기'
        ],
        legend: [
          { kind: 'meta', label: '상위→하위 정렬 흐름' },
          { kind: 'ok', label: 'DA 핵심 연계' },
          { kind: 'data', label: '참조모델 매핑' }
        ],
        steps: [
          {
            short: '4대 아키텍처 계층',
            badge: 'EA 도메인',
            badgeTone: 'blue',
            title: '업무(BA)가 목표를 정하면 응용(AA)·데이터(DA)가 이를 구현하고, 기술(TA)이 바닥을 받칩니다',
            body: '<p>전사아키텍처(EA)는 거대한 기업 IT를 4개의 전문 계층으로 분해해 설계합니다. 최상단의 <span class="term">BA(비즈니스 아키텍처)</span>는 조직 구조, 업무 기능, 프로세스를 정의합니다. 그 아래 <span class="term">AA(응용 아키텍처)</span>는 업무를 지원하는 소프트웨어·서비스와 인터페이스를, <span class="term">DA(데이터 아키텍처)</span>는 업무에 쓰이는 전사 데이터 구조와 표준을 정의합니다.</p><p>최하단의 <span class="term">TA(기술 아키텍처)</span>는 응용과 데이터가 안전하게 돌아갈 서버·네트워크·클라우드·DBMS·보안 인프라를 제공합니다. 여기에 최근에는 <b>보안 아키텍처(SA)</b>를 전 계층에 걸쳐 별도로 강조하기도 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '암기 요령: B - A/D - T (비·응·데·기)',
              text: '비즈니스(BA)가 "무슨 일을 하는가"라면, 응용(AA)은 "어떤 프로그램으로", 데이터(DA)는 "어떤 정보 구조로", 기술(TA)은 "어떤 장비·인프라 위에서"를 답합니다.'
            },
            glossary: [
              {
                term: 'BA / AA / DA / TA (4대 아키텍처)',
                easy: '전사아키텍처를 업무(Business), 응용(Application), 데이터(Data), 기술(Technical) 4개 영역으로 나눈 표준 구조입니다.',
                analogy: '식당 경영에서 BA는 메뉴·접객 절차, AA는 포스기·주문앱, DA는 식재료·매출 장부 구조, TA는 주방 화구·냉장고·전기설비입니다.',
                examTip: 'AA(응용)와 DA(데이터)는 CRUD 매트릭스 등을 통해 서로 긴밀하게 매핑·검증되어야 합니다.'
              },
              {
                term: '보안 아키텍처 (SA, Security Architecture)',
                easy: 'BA·AA·DA·TA 전 계층에 걸쳐 인증·접근통제·암호화·개인정보보호 체계를 통합 설계하는 영역입니다.',
                analogy: '건물 각 층마다 독립적으로 설치하는 것이 아니라 출입구·전산실·금고 전체를 아우르는 통합 방범 설계입니다.',
                examTip: '범정부 EA에서는 4대 아키텍처 외에 보안 관점을 전 영역 공통 또는 제5영역(SA)으로 다룹니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'BA(업무 프로세스) → AA(응용 시스템) & DA(전사 데이터 모델) → TA(인프라) 정렬' },
              { type: 'add', text: 'DA와 AA 간 CRUD 매트릭스 매핑으로 누락 기능·고립 데이터 제거' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 1과목 1장 EA 구성요소',
            hud: [
              { label: '최상위 기준', value: 'BA (비즈니스 아키텍처)', level: 'neutral' },
              { label: '정보시스템 축', value: 'AA (응용) · DA (데이터)', level: 'good' },
              { label: '기반 인프라', value: 'TA (기술 아키텍처)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'ba', x: 140, y: 32, w: 540, h: 86, tone: 'blue', title: 'BA (비즈니스 아키텍처 · Business Architecture)', sub: '전사 전략 · 조직 · 업무 기능 · 프로세스 정의', badge: 'LAYER 1', badgeTone: 'blue', lines: ['• "우리 조직이 무엇을 왜 수행하는가?" (최상위 요구 기준)'] },
                { id: 'aa', x: 24, y: 150, w: 360, h: 120, tone: 'amber', title: 'AA (응용 아키텍처 · Application)', sub: '소프트웨어 · 서비스 · 인터페이스', badge: 'LAYER 2A', badgeTone: 'amber', lines: ['• 업무 기능을 지원하는 애플리케이션 목록', '• 시스템 간 연계(API/EAI) 구조 정의'] },
                { id: 'da', x: 432, y: 150, w: 360, h: 120, tone: 'green', pulse: true, title: 'DA (데이터 아키텍처 · Data)', sub: '전사 데이터 표준 · 모델 · 흐름', badge: 'LAYER 2B', badgeTone: 'green', lines: ['• 주제영역 · 개념/논리 데이터 모델', '• 표준 단어/용어/도메인 및 품질 기준'] },
                { id: 'ta', x: 140, y: 304, w: 540, h: 90, tone: 'violet', title: 'TA (기술 아키텍처 · Technical Architecture)', sub: '서버 · 클라우드 · 네트워크 · DBMS · 보안 인프라', badge: 'LAYER 3', badgeTone: 'violet', lines: ['• 응용(AA)과 데이터(DA)가 안정적·고속으로 가동되는 기술 플랫폼'] }
              ],
              wires: [
                { id: 'w1', d: 'M 280 118 L 204 150', style: 'normal' },
                { id: 'w2', d: 'M 540 118 L 612 150', style: 'ok' },
                { id: 'w3', d: 'M 384 210 L 432 210', style: 'ok', label: 'CRUD', labelX: 408, labelY: 196 },
                { id: 'w4', d: 'M 204 270 L 280 304', style: 'normal' },
                { id: 'w5', d: 'M 612 270 L 540 304', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w5', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '5대 참조모델 완전 정복',
            badge: '시험 1순위',
            badgeTone: 'green',
            title: '참조모델(RM)은 여러 기관이 같은 기준으로 EA를 비교·재사용하도록 만든 표준 분류 사전입니다',
            body: '<p>부처나 계열사마다 업무·서비스·데이터 이름을 제각각 붙이면 전사 통합이 불가능합니다. 이를 막기 위해 공통 분류 기준을 미리 정해둔 표준 템플릿이 <span class="term">참조모델(Reference Model, RM)</span>입니다. 시험에는 <b>5대 참조모델</b>의 짝짓기가 단골로 출제됩니다.</p><p>① <b>PRM(성과 참조모델)</b>: IT 투자 성과를 측정하는 표준 지표 ② <b>BRM(업무 참조모델)</b>: 조직도가 아닌 <b>기능 중심</b>으로 업무를 분류 ③ <b>SRM(서비스 컴포넌트 참조모델)</b>: 재사용 가능한 업무·응용 서비스 기능 분류 ④ <b>DRM(데이터 참조모델)</b>: 데이터 기술·공유·문맥 표준 ⑤ <b>TRM(기술 참조모델)</b>: 하드웨어·SW·표준 기술 분류입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '함정 선지 주의: BRM은 "조직 구조 기준"이 아니라 "기능 중심"이다!',
              text: '조직도는 인사 개편 때마다 바뀌지만 고유 업무 기능(예: 세금 징수, 민원 발급)은 변하지 않습니다. 따라서 BRM(업무 참조모델)은 조직 구조와 무관하게 기능(Function) 중심으로 계층화합니다.'
            },
            glossary: [
              {
                term: 'DRM (데이터 참조모델, Data Reference Model)',
                easy: '기관 간 데이터 공유와 재사용을 위해 데이터 설명(Description), 문맥(Context), 공유(Sharing) 3대 영역을 표준화한 모델입니다.',
                analogy: '도서관 간 도서 상호대차를 위해 ISBN 번호·카탈로그 분류법·대출 규격을 통일한 표준입니다.',
                examTip: 'DRM의 3대 표준화 영역은 "데이터 기술(Description) · 데이터 문맥(Context) · 데이터 공유(Sharing)"입니다!'
              },
              {
                term: 'BRM (업무 참조모델) vs SRM (서비스 참조모델)',
                easy: 'BRM은 조직과 무관한 "업무 기능" 분류표이고, SRM은 이를 지원하는 재사용 가능한 "응용 서비스(컴포넌트)" 분류표입니다.',
                analogy: 'BRM이 "결제 처리, 배송 추적" 같은 업무 목록이라면, SRM은 이를 구현해 여러 앱이 가져다 쓰는 "결제 모듈, 지도 API" 카탈로그입니다.',
                examTip: 'PRM(성과) - BRM(업무) - SRM(서비스/응용) - DRM(데이터) - TRM(기술)의 1:1 매핑을 정확히 암기하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '5대 참조모델: PRM(성과)·BRM(업무)·SRM(서비스)·DRM(데이터)·TRM(기술)' },
              { type: 'add', text: 'DRM 3대 축: 데이터 기술(Description) · 데이터 문맥(Context) · 데이터 공유(Sharing)' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 1과목 — 참조모델(PRM/BRM/SRM/DRM/TRM)',
            hud: [
              { label: 'BRM 핵심', value: '조직 무관 · 기능 중심 분류', level: 'good' },
              { label: 'DRM 3대 영역', value: '기술 · 문맥 · 공유', level: 'good' },
              { label: 'PRM 역할', value: 'IT 투자 성과 측정 표준', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'prm', x: 24, y: 34, w: 764, h: 86, tone: 'violet', title: 'PRM (성과 참조모델 · Performance RM)', sub: 'IT 투자가 실제 비즈니스 성과로 이어졌는지 측정하는 공통 지표 체계', badge: 'KPI', badgeTone: 'violet', lines: ['• 측정 영역 → 측정 범주 → 측정 지표 계층으로 EA 투자 효과 평가'] },
                { id: 'brm', x: 24, y: 152, w: 174, h: 234, tone: 'blue', title: 'BRM (업무)', sub: 'Business RM', badge: 'BA 매핑', badgeTone: 'blue', lines: ['• 조직도 배제', '• 기능(Function) 중심', '• 중복 업무 식별', '• 기관 간 연계 기준'] },
                { id: 'srm', x: 222, y: 152, w: 174, h: 234, tone: 'amber', title: 'SRM (서비스)', sub: 'Service Component', badge: 'AA 매핑', badgeTone: 'amber', lines: ['• 재사용 응용 서비스', '• 컴포넌트 분류 체계', '• 중복 개발 방지', '• 공통 모듈 공유'] },
                { id: 'drm', x: 420, y: 152, w: 174, h: 234, tone: 'green', pulse: true, title: 'DRM (데이터)', sub: 'Data RM (핵심)', badge: 'DA 매핑', badgeTone: 'green', lines: ['• ① 데이터 기술', '• ② 데이터 문맥', '• ③ 데이터 공유', '• 표준 메타·교환'] },
                { id: 'trm', x: 618, y: 152, w: 170, h: 234, tone: 'sand', title: 'TRM (기술)', sub: 'Technical RM', badge: 'TA 매핑', badgeTone: 'amber', lines: ['• 기술 서비스 분류', '• 표준 프로파일 연계', '• 상호운용성 확보', '• 신기술 도입 기준'] }
              ],
              wires: [
                { id: 'w1', d: 'M 111 120 L 111 152', style: 'normal' },
                { id: 'w2', d: 'M 309 120 L 309 152', style: 'normal' },
                { id: 'w3', d: 'M 507 120 L 507 152', style: 'ok' },
                { id: 'w4', d: 'M 703 120 L 703 152', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'meta', count: 1, speed: 0.38 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'meta', count: 1, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-1-3-asis-tobe',
        unit: '1-3',
        title: '현행(As-Is) → 목표(To-Be) 아키텍처 & 이행계획 수립',
        subtitle: '현재 모습을 진단하고 이상적 미래 청사진과의 차이(Gap)를 단계별 프로젝트 로드맵으로 메우는 절차',
        tags: [
          { text: 'EA 구축', tone: 'blue' },
          { text: 'Gap 분석', tone: 'sand' }
        ],
        goals: [
          'EA 수립 4단계(방향 수립 → 현행 As-Is 분석 → 목표 To-Be 설계 → 이행계획 수립)의 흐름 이해',
          '현행과 목표 사이의 차이(Gap)를 도출하고 우선순위를 매겨 단계적 이행 로드맵을 짜는 방법 습득',
          '아키텍처 원칙(Principle)과 비전이 목표 아키텍처 설계의 판단 기준이 되는 이유 파악'
        ],
        legend: [
          { kind: 'warn', label: '현행 진단 (As-Is)' },
          { kind: 'ok', label: '목표 설계 (To-Be)' },
          { kind: 'meta', label: 'Gap 분석 · 이행 로드맵' }
        ],
        steps: [
          {
            short: '방향 수립과 As-Is/To-Be',
            badge: 'EA 수립 절차',
            badgeTone: 'blue',
            title: '지금 어디에 있는지(As-Is) 정확히 진단해야 갈 곳(To-Be)까지의 다리를 놓을 수 있습니다',
            body: '<p>EA 구축은 무작정 이상적인 그림을 그리는 작업이 아닙니다. 먼저 경영 전략과 이해관계자 요구를 반영해 <b>아키텍처 비전과 원칙(Principle)</b>을 세우는 <b>1단계(방향 수립)</b>로 출발합니다. 원칙은 "데이터는 전사 공통 자산이다", "단일 원천에서만 생성한다" 같은 흔들리지 않는 헌법입니다.</p><p>이어 <b>2단계 현행 아키텍처(As-Is)</b>에서 현재 운영 중인 업무·응용·데이터·기술 현황과 문제점을 있는 그대로 수집하고, <b>3단계 목표 아키텍처(To-Be)</b>에서 3~5년 뒤 기업이 도달해야 할 이상적 데이터·시스템 청사진을 설계합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실무 함정: As-Is 분석에 지나치게 매몰되지 마라',
              text: '오래된 레거시 시스템을 100% 완벽히 문서화하려다 시간과 예산을 다 써버리는 "분석 마비(Analysis Paralysis)"가 EA 프로젝트 실패의 1순위 원인입니다. As-Is는 목표 수립과 이행에 필요한 적정 수준으로 진단해야 합니다.'
            },
            glossary: [
              {
                term: '아키텍처 원칙 (Architecture Principles)',
                easy: '조직이 IT와 데이터를 설계·도입할 때 반드시 지켜야 할 최상위 판단 규칙과 지침입니다.',
                analogy: '건축 시 "내진 설계 1등급 필수", "친환경 자재 우선"처럼 모든 설계 결정의 기준이 되는 기본 헌장입니다.',
                examTip: '원칙은 이름(Name) · 서술(Statement) · 근거(Rationale) · 영향(Implications) 4가지 항목으로 작성합니다.'
              },
              {
                term: 'As-Is vs To-Be 아키텍처',
                easy: 'As-Is는 현재 운영 중인 시스템의 실제 모습이고, To-Be는 미래 전략을 달성하기 위해 설계한 목표 모습입니다.',
                analogy: '건강검진 결과표가 As-Is라면, 6개월 뒤 목표 체지방률과 식단 계획표가 To-Be입니다.',
                examTip: 'As-Is와 To-Be는 동일한 프레임워크·분류체계(예: 4대 아키텍처)로 그려야 정확한 차이(Gap) 비교가 가능합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1단계 방향 수립: EA 비전·범위·아키텍처 원칙(이름·서술·근거·영향) 정의' },
              { type: 'add', text: '2~3단계: 현행(As-Is) 진단과 목표(To-Be) 청사진을 동일 프레임으로 작성' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 1과목 2장 전사아키텍처 구축',
            hud: [
              { label: '판단 기준', value: '아키텍처 원칙 4요소', level: 'good' },
              { label: '현행 진단', value: 'As-Is (적정 상세도)', level: 'warn' },
              { label: '미래 설계', value: 'To-Be (3~5년 목표)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'dir', x: 24, y: 112, w: 170, h: 196, tone: 'violet', title: '1. EA 방향 수립', sub: '비전 · 범위 · 원칙', badge: 'STEP 1', badgeTone: 'violet', lines: ['• 경영 전략 정렬', '• EA 원칙 4요소 수립', '• 구축 범위·추진조직'] },
                { id: 'asis', x: 224, y: 40, w: 230, h: 158, tone: 'amber', title: '2. 현행 아키텍처 (As-Is)', sub: '현재 시스템 진단', badge: 'BASELINE', badgeTone: 'amber', lines: ['• 현행 BA·AA·DA·TA 수집', '• 데이터 중복·사일로 식별', '• 페인 포인트(Pain Point) 정리'] },
                { id: 'tobe', x: 224, y: 228, w: 230, h: 158, tone: 'green', pulse: true, title: '3. 목표 아키텍처 (To-Be)', sub: '미래 청사진 설계', badge: 'TARGET', badgeTone: 'green', lines: ['• 표준화·통합 데이터 모델', '• 클라우드·모듈화 목표 구조', '• 비전·원칙 100% 반영'] },
                { id: 'gap', x: 492, y: 112, w: 296, h: 196, tone: 'blue', pulse: true, title: '4. Gap 분석 & 이행계획', sub: '차이 도출 → 단계별 로드맵', badge: 'TRANSITION', badgeTone: 'blue', lines: ['• 유지(Retain) / 신규(Add) / 폐기(Eliminate)', '• 투자 대비 효과(ROI)·시급성 평가', '• 단기·중기·장기 이행 과제 포트폴리오', '• 예산·일정·리스크 관리 계획 확정'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 172 L 224 119', style: 'normal' },
                { id: 'w2', d: 'M 194 248 L 224 307', style: 'ok' },
                { id: 'w3', d: 'M 454 119 L 492 178', style: 'warn', label: '현황', labelX: 472, labelY: 136 },
                { id: 'w4', d: 'M 454 307 L 492 242', style: 'ok', label: '목표', labelX: 472, labelY: 288 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: 'Gap 분석과 이행 전략',
            badge: '실행 로드맵',
            badgeTone: 'green',
            title: 'Gap 매트릭스로 "신규 구축·개선·폐기"를 가려내고 단계별 이행계획을 수립합니다',
            body: '<p>현행(As-Is)과 목표(To-Be)를 나란히 비교하는 핵심 기법이 <span class="term">차이 분석(Gap Analysis)</span>입니다. 세로축에 현행 요소를, 가로축에 목표 요소를 배치한 Gap 매트릭스를 그리면 ① 그대로 유지할 것(Included) ② 현행엔 없지만 목표엔 필요한 <b>신규 구축(New)</b> ③ 현행엔 있지만 목표엔 불필요한 <b>폐기 대상(Eliminated)</b>이 명확히 드러납니다.</p><p>도출된 수많은 이행 과제는 예산과 인력이 한정되어 있으므로 <b>비즈니스 가치(효과성)</b>와 <b>구현 난이도/시급성</b>을 기준으로 <b>이행계획(Transition Plan / Migration Plan)</b>을 수립해 1차(Quick-Win) → 2차(핵심 통합) → 3차(고도화)로 나누어 실행합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험 핵심: 이행계획의 핵심 산출물은 "이행 로드맵"과 "과제 정의서"',
              text: '아무리 멋진 To-Be 아키텍처를 그려도 실행 예산과 선후 관계(의존성)가 담긴 이행계획이 없으면 서랍 속 문서로 끝납니다. 특히 데이터 표준화·공통 마스터 구축이 하위 업무 시스템보다 먼저 이행되어야 합니다.'
            },
            glossary: [
              {
                term: 'Gap 분석 (차이 분석)',
                easy: '현행 아키텍처(As-Is)와 목표 아키텍처(To-Be)를 매트릭스로 대조하여 신규 도입·변경·폐기 대상을 식별하는 기법입니다.',
                analogy: '현재 집에 있는 가구 목록과 이사 갈 새집 인테리어 도면을 대조해 새로 살 가구와 버릴 가구를 추리는 작업입니다.',
                examTip: 'TOGAF ADM에서는 Phase B·C·D 각각의 마지막 단계에서 Gap 분석을 수행하여 이행 과제의 재료로 삼습니다.'
              },
              {
                term: '이행계획 (Transition / Migration Plan)',
                easy: 'Gap 분석에서 도출된 과제들의 선후 의존성, 투자 우선순위, 일정, 예산을 정리한 단계별 실행 로드맵입니다.',
                analogy: '노후 공장을 한 번에 멈추지 않고 1라인 → 2라인 → 3라인 순서로 안전하게 교체하는 리모델링 공정표입니다.',
                examTip: '단기 성과(Quick-Win) 과제와 전사 기반(표준화·기반 인프라) 과제의 균형 배치가 중요합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Gap 매트릭스 판별: 유지(Retain) · 신규 구축(Add) · 의도적 폐기(Eliminate)' },
              { type: 'add', text: '우선순위 평가(효과성·시급성·의존성) 기반 1~3단계 이행 로드맵 완성' }
            ],
            paper: '<b>핵심 참고:</b> The Open Group, TOGAF ADM Phase E (Opportunities & Solutions) & Phase F (Migration Planning)',
            hud: [
              { label: 'Gap 분류', value: '유지 · 신규 · 폐기', level: 'good' },
              { label: '우선순위 기준', value: '비즈니스 가치 · 의존성', level: 'good' },
              { label: '1단계 전략', value: '기반 표준 + Quick-Win', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'mat', x: 24, y: 40, w: 230, h: 344, tone: 'blue', title: 'Gap 분석 매트릭스', sub: 'As-Is 행 × To-Be 열 대조', badge: 'GAP MATRIX', badgeTone: 'blue', lines: ['• 교차 O: 현행 유지·고도화', '• As-Is만 O: 폐기(Eliminate)', '• To-Be만 O: 신규(New Build)', '• 누락 항목 점검 → 과제화'] },
                { id: 'prio', x: 292, y: 112, w: 204, h: 200, tone: 'violet', pulse: true, title: '우선순위 포트폴리오', sub: 'ROI · 시급성 · 의존성', badge: 'RANKING', badgeTone: 'violet', lines: ['• 선행 의존성 체크', '• 예산·인력 제약 반영', '• 리스크 대비 효과 산정'] },
                { id: 'w1n', x: 534, y: 34, w: 254, h: 108, tone: 'green', title: 'Phase 1 (단기 · 6개월)', sub: '기반 정비 & Quick-Win', badge: 'WAVE 1', badgeTone: 'green', lines: ['• 전사 데이터 표준화 체계 수립', '• 메타데이터 저장소 도입'] },
                { id: 'w2n', x: 534, y: 160, w: 254, h: 108, tone: 'blue', title: 'Phase 2 (중기 · 1~2년)', sub: '핵심 기간계·데이터 통합', badge: 'WAVE 2', badgeTone: 'blue', lines: ['• 고객/상품 마스터(MDM) 통합', '• 핵심 업무 DB 재구축'] },
                { id: 'w3n', x: 534, y: 286, w: 254, h: 108, tone: 'amber', title: 'Phase 3 (장기 · 3년+)', sub: '전사 분석·AI 고도화', badge: 'WAVE 3', badgeTone: 'amber', lines: ['• 전사 DW/레이크하우스 완성', '• 실시간 품질·거버넌스 자동화'] }
              ],
              wires: [
                { id: 'w1', d: 'M 254 212 L 292 212', style: 'normal' },
                { id: 'w2', d: 'M 496 172 L 534 88', style: 'ok' },
                { id: 'w3', d: 'M 496 212 L 534 214', style: 'ok' },
                { id: 'w4', d: 'M 496 252 L 534 340', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'dap-1-4-ea-governance',
        unit: '1-4',
        title: 'EA 거버넌스 · 관리시스템(EAMS) · 성숙도 모델',
        subtitle: '만들어만 놓고 방치되는 "죽은 EA"를 막는 거버넌스 조직, EAMS, 그리고 5단계 성숙도 측정',
        tags: [
          { text: 'EA 거버넌스', tone: 'violet' },
          { text: '성숙도 모델', tone: 'mint' }
        ],
        goals: [
          'EA 거버넌스 체계(정책·조직·프로세스)와 아키텍처 위원회(ARB)의 사전 통제 역할 이해',
          'EA 산출물을 중앙 저장하고 변경 이력·영향도를 관리하는 EAMS(EA 관리시스템) 기능 파악',
          'EA 성숙도 모델 5단계(초기 → 반복/관리 → 정의 → 정량적 관리 → 최적화)의 특징과 승급 요건 암기'
        ],
        legend: [
          { kind: 'meta', label: '거버넌스 통제·심의' },
          { kind: 'ok', label: '성숙도 고도화' },
          { kind: 'data', label: 'EAMS 현행화 순환' }
        ],
        steps: [
          {
            short: 'EA 거버넌스와 EAMS',
            badge: '지속 관리',
            badgeTone: 'violet',
            title: 'EA는 구축보다 "현행화"가 10배 어렵습니다: 거버넌스와 EAMS가 생명줄입니다',
            body: '<p>수억 원을 들여 EA를 구축해 놓고 1년 뒤 프로젝트들이 EA를 무시한 채 시스템을 바꾸면, EA 문서는 현실과 동떨어진 종이 뭉치가 됩니다. 이를 막기 위한 의사결정·통제 체계가 <span class="term">EA 거버넌스(EA Governance)</span>입니다.</p><p>핵심 기구인 <b>아키텍처 심의위원회(ARB)</b>는 모든 신규 IT 사업이 EA 원칙과 표준을 준수하는지 사전 심사하고, 예외(Waiver)를 엄격히 통제합니다. 또한 모든 아키텍처 산출물은 엑셀 파일이 아니라 중앙 저장소인 <span class="term">EAMS(EA 관리시스템)</span>에 등록해 변경 영향도 분석과 자동 현행화를 수행해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험 핵심: EA 거버넌스의 3대 구성요소 = 조직 · 프로세스 · 정책/표준',
              text: 'EA 거버넌스는 단발성 프로젝트가 아니라 상시 운영 체계입니다. 특히 IT 투자 의사결정(예산 심의) 및 개발 방법론(SDLC)과 연계되어야만 현업과 개발팀이 강제력을 갖고 EA를 따릅니다.'
            },
            glossary: [
              {
                term: 'EA 거버넌스 (EA Governance)',
                easy: '수립된 EA가 실제 IT 투자와 개발 프로젝트에 준수되고 지속적으로 현행화되도록 통제하는 조직·정책·절차 체계입니다.',
                analogy: '도시계획법이 실제로 지켜지도록 건축 허가 심사와 불법 증축 단속을 수행하는 행정 통제 시스템입니다.',
                examTip: '아키텍처 준수성 검토(Compliance Review)와 예외 관리(Dispensation/Waiver)가 거버넌스의 핵심 프로세스입니다.'
              },
              {
                term: 'EAMS (EA Management System)',
                easy: '전사 BA·AA·DA·TA 산출물과 참조모델, 메타데이터를 중앙 DB에 저장하고 조회·영향도 분석을 지원하는 전용 도구입니다.',
                analogy: '도시의 모든 건물 도면과 수도관·전선 지도를 디지털로 통합 관리하는 스마트 GIS 관제 시스템입니다.',
                examTip: 'EAMS는 단순 문서 보관함이 아니라 구성요소 간 연관관계(Traceability) 및 변경 영향도 분석 기능을 제공해야 합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ARB(아키텍처 심의위원회): IT 사업 착수 전 EA 준수 여부 검토 및 승인' },
              { type: 'add', text: 'EAMS(EA 관리시스템): 산출물 중앙 저장·현행화·구성요소 간 영향도 추적' }
            ],
            paper: '<b>핵심 참고:</b> K-DATA (2020), 《데이터아키텍처 전문가 가이드》 1과목 3장 EA 관리 및 활용',
            hud: [
              { label: '핵심 기구', value: 'ARB (아키텍처 심의위)', level: 'good' },
              { label: '중앙 도구', value: 'EAMS (현행화·영향도)', level: 'good' },
              { label: '실효성 열쇠', value: 'IT 예산·SDLC 연계', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'arb', x: 24, y: 112, w: 224, h: 196, tone: 'violet', pulse: true, title: 'EA 거버넌스 · ARB', sub: '조직 · 정책 · 심의 프로세스', badge: 'GOVERN', badgeTone: 'violet', lines: ['• EA 원칙 준수 여부 심사', '• IT 투자 중복성 사전 통제', '• 불가피한 예외(Waiver) 승인', '• CIO·현업·DA 공동 참여'] },
                { id: 'eams', x: 292, y: 112, w: 224, h: 196, tone: 'blue', pulse: true, title: 'EAMS (중앙 저장소)', sub: 'EA Management System', badge: 'REPOSITORY', badgeTone: 'blue', lines: ['• 4대 아키텍처 통합 저장', '• 5대 참조모델 매핑 관리', '• 테이블 변경 시 영향도 추적', '• 버전 및 변경 이력 자동화'] },
                { id: 'proj', x: 560, y: 40, w: 228, h: 158, tone: 'green', title: '신규 IT 프로젝트 / SDLC', sub: 'EA 참조 → 구축 → 현행화', badge: 'COMPLY', badgeTone: 'green', lines: ['• 착수 전 EAMS 현황 조회', '• 준수 검토 통과 후 개발', '• 완료 산출물 EAMS 재등록'] },
                { id: 'kpi', x: 560, y: 226, w: 228, h: 158, tone: 'amber', title: 'EA 성과 · 활용 평가', sub: 'PRM 지표 기반 환류', badge: 'FEEDBACK', badgeTone: 'amber', lines: ['• 중복 투자 절감액 측정', '• 데이터 재사용률 모니터링', '• 차기 EA 고도화 반영'] }
              ],
              wires: [
                { id: 'w1', d: 'M 248 210 L 292 210', style: 'ok', label: '기준 등록', labelX: 270, labelY: 196 },
                { id: 'w2', d: 'M 516 172 L 560 119', style: 'ok', label: '참조·검토', labelX: 538, labelY: 132 },
                { id: 'w3', d: 'M 560 150 L 516 196', style: 'normal', label: '현행화', labelX: 540, labelY: 186 },
                { id: 'w4', d: 'M 516 250 L 560 305', style: 'normal', label: '성과 측정', labelX: 536, labelY: 292 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'data', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: 'EA 성숙도 모델 5단계',
            badge: '단골 출제',
            badgeTone: 'green',
            title: 'EA 성숙도 모델은 조직의 EA 역량을 1단계(초기)부터 5단계(최적화)까지 객관적으로 진단합니다',
            body: '<p>우리 회사의 EA가 제대로 굴러가고 있는지 측정하는 척도가 <span class="term">EA 성숙도 모델(EAMM)</span>입니다. CMMI 및 범정부 EA 성숙도 모델 기준으로 <b>1단계(초기) → 2단계(반복/관리) → 3단계(정의) → 4단계(정량적 관리) → 5단계(최적화)</b>의 5레벨로 평가합니다.</p><p>1단계는 비공식·개인 의존 상태, 2단계는 기초 EA 수립·도입, <b>3단계(정의)</b>는 전사 표준 프로세스 정립 및 조직 내 정착, <b>4단계(정량적 관리)</b>는 성과 지표(KPI)로 정량 측정·통제, <b>5단계(최적화)</b>는 경영 혁신과 지속적 자동 개선에 EA를 전략적으로 활용하는 최고 수준입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '시험장 구분 키워드: 3단계=표준화·정착 / 4단계=정량 측정 / 5단계=지속 혁신',
              text: '객관식 선지에서 "정량적 성과 지표 측정 및 관리"가 나오면 무조건 4단계, "지속적 개선과 비즈니스 혁신 주도"가 나오면 5단계, "전사 표준 프로세스 정의 및 확산"은 3단계로 매칭하세요.'
            },
            glossary: [
              {
                term: 'EA 성숙도 모델 (EAMM)',
                easy: '조직의 EA 도입·관리·활용 수준을 1~5단계로 평가해 현재 위치와 개선 방향을 제시하는 진단 프레임워크입니다.',
                analogy: '태권도 흰띠(1단계)부터 검은띠 사범(5단계)까지 실력 등급과 승급 심사 기준을 정해둔 체계입니다.',
                examTip: '범정부 EA 성숙도 모델은 "EA 관리체계 · EA 수립 · EA 활용" 등 평가 영역별로 1~5단계 수준을 측정합니다.'
              },
              {
                term: '정량적 관리 (Level 4)',
                easy: '느낌이나 정성 평가가 아니라 표준 준수율, 재사용률, ROI 같은 수치 지표로 EA 성과를 측정·통제하는 단계입니다.',
                analogy: '"운동 열심히 했다"가 아니라 스마트워치로 심박수·칼로리·기록을 수치화해 훈련을 조절하는 수준입니다.',
                examTip: 'Level 3(정의)과 Level 4(정량적 관리)의 결정적 차이는 "측정 지표(Metrics) 기반 통제 여부"입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Level 1(초기) → Level 2(관리) → Level 3(정의·표준화) 기반 확립' },
              { type: 'add', text: 'Level 4(정량적 성과 관리) → Level 5(지속적 최적화·비즈니스 혁신)' }
            ],
            paper: '<b>핵심 참고:</b> 행정안전부 범정부 EA 성숙도 측정 모델 / OMB EAAF & GAO EAMMF',
            hud: [
              { label: 'Level 3 키워드', value: '전사 표준화 · 정착', level: 'neutral' },
              { label: 'Level 4 키워드', value: '정량적 KPI 측정·통제', level: 'good' },
              { label: 'Level 5 키워드', value: '지속 개선 · 혁신 주도', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'l1', x: 24, y: 266, w: 136, h: 122, tone: 'red', title: 'Lv.1 초기', sub: 'Initial', badge: 'L1', badgeTone: 'red', lines: ['• 비공식·개인 의존', '• EA 인식 부족'] },
                { id: 'l2', x: 180, y: 212, w: 136, h: 176, tone: 'amber', title: 'Lv.2 관리', sub: 'Managed', badge: 'L2', badgeTone: 'amber', lines: ['• 기초 EA 수립', '• 일부 부서 시범', '• 관리 조직 착수'] },
                { id: 'l3', x: 336, y: 156, w: 138, h: 232, tone: 'blue', title: 'Lv.3 정의', sub: 'Defined', badge: 'L3', badgeTone: 'blue', lines: ['• 전사 표준 정립', '• EAMS 운영 정착', '• 사업 사전 검토', '• 전사 확산'] },
                { id: 'l4', x: 494, y: 98, w: 138, h: 290, tone: 'violet', pulse: true, title: 'Lv.4 정량관리', sub: 'Quantitatively', badge: 'L4', badgeTone: 'violet', lines: ['• KPI 수치 측정', '• 준수율·ROI 분석', '• 투자 의사결정', '• 객관적 통제'] },
                { id: 'l5', x: 652, y: 40, w: 138, h: 348, tone: 'green', pulse: true, title: 'Lv.5 최적화', sub: 'Optimizing', badge: 'L5', badgeTone: 'green', lines: ['• 지속적 자동 개선', '• 신기술 민첩 대응', '• 비즈니스 혁신', '• 전사 가치 극대화'] }
              ],
              wires: [
                { id: 'w1', d: 'M 160 326 L 180 300', style: 'warn' },
                { id: 'w2', d: 'M 316 260 L 336 236', style: 'normal' },
                { id: 'w3', d: 'M 474 202 L 494 176', style: 'ok' },
                { id: 'w4', d: 'M 632 146 L 652 120', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 1, speed: 0.35 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  }
];
