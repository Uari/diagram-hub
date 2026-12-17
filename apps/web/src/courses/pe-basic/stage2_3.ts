import type { CourseModule } from '@diagram-hub/shared';

export const peBasicStage2_3: CourseModule[] = [
  {
    id: 'peb-m2',
    code: 'Stage 2',
    title: '소프트웨어 공학 & 아키텍처',
    color: '#2563eb',
    lessons: [
      {
        id: 'peb-2-1-sdlc-agile-devsecops',
        unit: '2-1',
        title: 'SDLC: 폭포수 · 애자일 · 스크럼 · DevSecOps',
        subtitle: '예측형(폭포수)에서 적응형(애자일·스크럼), 그리고 보안을 내재화한 DevSecOps 파이프라인까지',
        tags: [
          { text: 'SW 공학', tone: 'blue' },
          { text: 'DevSecOps', tone: 'mint' }
        ],
        goals: [
          '폭포수(Waterfall)·프로토타입·나선형(Spiral)·반복점증형 SDLC 모델의 장단점과 적용 조건 비교',
          '애자일 선언 4대 가치와 스크럼(Scrum) 3역할·3산출물·5이벤트 구조 완벽 암기',
          'Shift-Left 보안 원칙을 CI/CD 파이프라인 전 단계에 통합하는 DevSecOps 아키텍처 도식화'
        ],
        legend: [
          { kind: 'data', label: '개발 · 배포 파이프라인' },
          { kind: 'ok', label: '반복 피드백 · 자동 검증' },
          { kind: 'warn', label: 'Shift-Left 보안 게이트' }
        ],
        steps: [
          {
            short: '폭포수 vs 애자일 · 스크럼',
            badge: 'SDLC 진화',
            badgeTone: 'blue',
            title: '요구사항이 명확하면 폭포수, 불확실성과 변화가 크면 애자일·스크럼을 선택합니다',
            body: '<p><span class="term">SDLC(Software Development Life Cycle)</span>는 소프트웨어의 기획부터 분석·설계·구현·테스트·유지보수까지의 개발 생명주기 모델입니다. 전통적인 <span class="term">폭포수(Waterfall) 모델</span>은 각 단계의 산출물(문서)을 승인받고 다음 단계로 넘어가는 순차적·예측형 모델로, 요구사항이 고정된 공공·금융 대형 SI에 적합하지만 변경 대응이 느립니다.</p><p>반면 <span class="term">애자일(Agile)</span>은 1~4주 단위의 짧은 반복 주기(Sprint)마다 동작하는 소프트웨어를 고객에게 전달하며 피드백을 수용하는 적응형 모델입니다. 대표 프레임워크인 <span class="term">스크럼(Scrum)</span>은 <b>3역할</b>(Product Owner · Scrum Master · 개발팀), <b>3산출물</b>(제품 백로그 · 스프린트 백로그 · 증분 Increment), <b>5이벤트</b>(스프린트 · 계획 · 데일리 스크럼 · 리뷰 · 회고)로 굴러갑니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 아파트 신축(폭포수) vs 팝업 레스토랑 메뉴 개발(애자일)',
              text: '설계도가 완벽히 고정된 30층 아파트는 1층부터 차례대로 올려야 합니다(폭포수). 반면 손님 입맛이 매주 바뀌는 신메뉴는 소량으로 만들어 매일 피드백을 받으며 개선해야 합니다(애자일).'
            },
            glossary: [
              {
                term: '스크럼 3-3-5 구조 (Scrum Framework)',
                easy: '애자일의 대표 실천 프레임워크로 3개 역할(PO·SM·Dev), 3개 산출물(제품/스프린트 백로그·증분), 5개 이벤트로 짧은 반복 개발을 운영합니다.',
                analogy: '축구팀에서 전술 목표를 정하는 감독(PO), 경기 방해 요소를 치워주는 코치(SM), 직접 뛰는 선수들(Dev)이 매 경기 후 비디오 분석(회고)을 하는 체계입니다.',
                examTip: 'PO는 "무엇을 만들지(비즈니스 가치·우선순위)", SM은 "장애물 제거와 스크럼 코칭" 담당이며, 지시형 PM과 다르다는 점을 꼭 명시하세요.'
              },
              {
                term: '나선형 모델 (Spiral Model — Boehm)',
                easy: '계획 → 위험 분석(Risk Analysis) → 공학적 개발 → 고객 평가 4사분면을 나선형으로 반복하며 대규모 프로젝트의 위험을 점진적으로 낮추는 모델입니다.',
                analogy: '미지의 우주선을 만들 때 한 번에 본체를 쏘지 않고, 위험 요소를 분석하며 소형 모형→무인 시험기→유인선으로 단계적 검증하는 방식입니다.',
                examTip: '폭포수와 프로토타입의 장점에 "위험 분석(Risk Analysis)"을 추가한 것이 Boehm 나선형 모델의 핵심 키워드입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '예측형(Waterfall/V-Model): 요구사항 명확, 산출물·감리 중심, 후기 변경 비용 급증' },
              { type: 'add', text: '적응형(Agile/Scrum): 2~4주 Sprint 반복, 고객 피드백 즉각 반영, MVP 빠른 출시' }
            ],
            paper: '<b>핵심 원전:</b> Agile Manifesto (2001) / Ken Schwaber & Jeff Sutherland (2020), The Scrum Guide / Barry Boehm (1988), A Spiral Model',
            hud: [
              { label: '예측형', value: 'Waterfall · V-Model', level: 'neutral' },
              { label: '적응형', value: 'Scrum (3-3-5) · XP · Kanban', level: 'good' },
              { label: '선택 기준', value: '요구사항 불확실성 · 변경 빈도', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'wf', x: 24, y: 38, w: 358, h: 235, tone: 'amber', title: '폭포수 (Waterfall · 예측형)', sub: '순차적 단계 · 엄격한 산출물 통제', badge: 'PLAN-DRIVEN', badgeTone: 'amber', lines: ['• 요구분석 → 설계 → 구현 → 테스트 → 운영', '• 강점: 계약/감리 명확, 대규모 조직 관리', '• 약점: 뒤늦은 결함 발견, 변경 비용 폭증', '• 확장: V-Model(개발<->테스트 1:1 대응)', '• 적합: 국방·원자력·명확한 법정 시스템'] },
                { id: 'ag', x: 432, y: 38, w: 358, h: 235, tone: 'green', pulse: true, title: '애자일 · 스크럼 (Agile · 적응형)', sub: '1~4주 Sprint 반복 · 가치 조기 전달', badge: 'VALUE-DRIVEN', badgeTone: 'green', lines: ['• 3역할: PO(가치) · SM(코칭) · Dev(자율)', '• 3산출물: 제품백로그 · 스프린트백로그 · 증분', '• 5이벤트: Sprint·계획·데일리·리뷰·회고', '• 강점: 빠른 시장 검증, 변경 민첩 수용', '• 적합: 불확실성 높은 플랫폼·AI 신서비스'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'blue', title: '기술사 하이브리드 제언: 공공·엔터프라이즈 현실 적용 전략', sub: '계약·마일스톤은 예측형(워터폴) + 내부 개발 이터레이션은 적응형(애자일) 결합', badge: 'HYBRID', badgeTone: 'blue', lines: ['• 요구사항 확정 영역(코어 회계/법령)은 V-Model로 통제하고, UI/신규 서비스는 2주 스크럼으로 병행 추진'] }
              ],
              wires: [
                { id: 'w1', d: 'M 203 273 L 203 298', style: 'warn' },
                { id: 'w2', d: 'M 611 273 L 611 298', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: 'DevOps에서 DevSecOps(Shift-Left)로',
            badge: '자동화 · 보안',
            badgeTone: 'green',
            title: '배포 직전 보안 점검은 너무 늦습니다 — DevSecOps는 코딩 순간부터 보안을 자동 검증합니다',
            body: '<p>개발팀(Dev: 빠른 변경)과 운영팀(Ops: 안정성)의 벽을 허물고 자동화된 <code>CI/CD</code> 파이프라인으로 배포 속도를 혁신한 문화가 <span class="term">DevOps</span>입니다. 하지만 배포가 하루 수십 번으로 빨라지자, 마지막 단계에 수동 보안 점검을 하는 기존 방식은 거대한 병목이 되었고 취약한 코드가 그대로 운영에 나가는 사고가 속출했습니다.</p><p>이를 해결하기 위해 보안(Sec)을 개발 생명주기 <b>왼쪽(초기 단계)으로 앞당겨(<span class="term">Shift-Left Security</span>)</b> 파이프라인 전 구간에 자동 삽입한 것이 <span class="term">DevSecOps</span>입니다. 코딩 시 <code>SAST</code>(정적분석)·시크릿 스캔, 빌드 시 <code>SCA</code>(오픈소스 취약점·SBOM), 스테이징에서 <code>DAST</code>(동적 모의해킹), 운영에서 <code>IAST/RASP</code>·컨테이너 보안까지 자동 게이트로 통제합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '답안 핵심 무기: SAST · DAST · SCA · SBOM 4종 세트',
              text: 'DevSecOps 도식에 [Plan(위협모델링) → Code/Build(SAST + SCA/SBOM) → Test(DAST + IAST) → Deploy/Operate(CSPM + RASP)]를 단계별로 적어 넣으면 보안과 SW공학을 동시에 잡는 만점 도식이 됩니다.'
            },
            glossary: [
              {
                term: 'Shift-Left Security (보안 좌측 이동)',
                easy: '보안 취약점 점검을 배포 직전(오른쪽)이 아니라 설계·코딩 초기(왼쪽)로 앞당겨 수정 비용을 수십 배 줄이는 원칙입니다.',
                analogy: '자동차가 출고된 뒤 리콜하지 않고, 설계도와 부품 조립 단계마다 불량을 즉시 걸러내는 품질 관리입니다.',
                examTip: 'NIST 연구에 따르면 운영 단계 결함 수정 비용은 설계 단계 대비 최대 30배 이상 높다는 근거를 함께 쓰면 설득력이 극대화됩니다.'
              },
              {
                term: 'SAST · DAST · SCA (보안 자동 검증 3대 도구)',
                easy: 'SAST는 소스코드 정적 분석, DAST는 실행 중인 앱 외부 공격 테스트, SCA는 외부 오픈소스 라이브러리 취약점(CVE) 및 라이선스 검사입니다.',
                analogy: 'SAST는 건축 설계도 검토, DAST는 완공 건물 모의 침투 테스트, SCA는 납품받은 철근·시멘트 원산지와 불량 여부 검사입니다.',
                examTip: 'Log4j 사태 이후 소프트웨어 자재명세서인 SBOM(Software Bill of Materials) 자동 생성과 SW 공급망 보안이 필수 출제 포인트입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Plan/Code: 위협 모델링(STRIDE) + IDE 시크릿 스캔 + SAST(정적 소스 분석)' },
              { type: 'add', text: 'Build/Test: SCA(오픈소스 CVE & SBOM 생성) + 컨테이너 이미지 스캔 + DAST(동적 분석)' },
              { type: 'add', text: 'Operate: IaC 보안 검증 + RASP(런타임 자체 방어) + 지속적 모니터링 피드백' }
            ],
            paper: '<b>국제 표준:</b> NIST SP 800-218 (SSDF: Secure Software Development Framework) / OWASP DevSecOps Maturity Model (DSOMM)',
            hud: [
              { label: '핵심 철학', value: 'Shift-Left Security', level: 'good' },
              { label: '자동 검증', value: 'SAST · SCA(SBOM) · DAST', level: 'good' },
              { label: '공급망 방어', value: 'SSDF · 서명 이미지 배포', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'n1', x: 24, y: 50, w: 166, h: 195, tone: 'blue', title: '1. Plan & Code', sub: 'Shift-Left 시작점', badge: 'SAST', badgeTone: 'blue', lines: ['• 위협 모델링(STRIDE)', '• 시큐어 코딩 가이드', '• Git Secret 스캔', '• SAST 정적 분석'] },
                { id: 'n2', x: 222, y: 50, w: 166, h: 195, tone: 'violet', pulse: true, title: '2. Build & Package', sub: '공급망 검증 (CI)', badge: 'SCA/SBOM', badgeTone: 'violet', lines: ['• SCA 오픈소스 CVE', '• SBOM 자동 생성', '• 컨테이너 이미지 스캔', '• 아티팩트 전자서명'] },
                { id: 'n3', x: 420, y: 50, w: 166, h: 195, tone: 'amber', title: '3. Test & Stage', sub: '실행 환경 검증', badge: 'DAST/IAST', badgeTone: 'amber', lines: ['• DAST 동적 취약점', '• IAST 하이브리드 분석', '• IaC 정책 검증(OPA)', '• 보안 게이트 통과 판정'] },
                { id: 'n4', x: 618, y: 50, w: 172, h: 195, tone: 'green', title: '4. Deploy & Ops', sub: '런타임 방어 (CD)', badge: 'RASP', badgeTone: 'green', lines: ['• 무중단 Canary 배포', '• RASP/WAF 실시간 방어', '• CSPM 클라우드 감사', '• 위협 인텔리전스 환류'] },
                { id: 'db', x: 110, y: 280, w: 600, h: 112, tone: 'red', title: '자동 보안 정책 게이트 (Security Policy Gate · CI/CD Orchestrator)', sub: 'Critical 취약점 1건이라도 발견 시 빌드/배포 자동 차단(Fail-Fast) & 개발자 즉시 피드백', badge: 'AUTO GATE', badgeTone: 'red', lines: ['• 수동 보안 심사의 병목을 제거하고, 모든 코드 커밋에 동일한 보안 기준(NIST SSDF)을 24시간 강제 적용'] }
              ],
              wires: [
                { id: 'w1', d: 'M 190 148 L 222 148', style: 'normal' },
                { id: 'w2', d: 'M 388 148 L 420 148', style: 'warn' },
                { id: 'w3', d: 'M 586 148 L 618 148', style: 'ok' },
                { id: 'w4', d: 'M 410 280 L 410 245', style: 'bad' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'bad', count: 2, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-2-2-requirements-fp',
        unit: '2-2',
        title: '요구공학 & 기능점수(FP) 기반 SW 사업 대가 산정',
        subtitle: '프로젝트 실패의 1위 원인인 요구사항 누락을 막는 요구공학과 객관적 비용 산정 표준(FP)',
        tags: [
          { text: '대가 산정', tone: 'sand' },
          { text: '기능점수 FP', tone: 'violet' }
        ],
        goals: [
          '요구공학 4대 활동(도출·분석·명세·확인) 및 요구사항 추적성 매트릭스(RTM) 이해',
          '기능점수(FP)의 데이터 기능(ILF·EIF)과 트랜잭션 기능(EI·EO·EQ) 5가지 컴포넌트 완벽 구분',
          '정규법 vs 간이법 기능점수 계산 공식과 SW 사업 대가산정 보정계수 적용 원리 습득'
        ],
        legend: [
          { kind: 'data', label: '요구사항 · 데이터 기능' },
          { kind: 'meta', label: '트랜잭션 기능 · 보정' },
          { kind: 'ok', label: '적정 대가 산출' }
        ],
        steps: [
          {
            short: '요구공학(RE)과 추적성 관리',
            badge: '요구공학',
            badgeTone: 'blue',
            title: '요구사항을 잘못 잡으면 아무리 완벽히 코딩해도 프로젝트는 실패합니다',
            body: '<p>소프트웨어 프로젝트 실패 원인의 절반 이상은 "고객이 진짜 원하는 것을 정확히 정의하지 못한 것"에서 비롯됩니다. <span class="term">요구공학(Requirements Engineering)</span>은 이해관계자의 요구를 체계적으로 관리하는 공학 프로세스로 <b>요구사항 개발(도출 → 분석 → 명세 → 확인)</b>과 <b>요구사항 관리(변경 통제 · 베이스라인 · 추적성)</b> 두 축으로 나뉩니다.</p><p>요구사항은 시스템이 수행할 업무 기능인 <b>기능 요구사항(FR)</b>과 성능·보안·가용성·확장성 같은 품질 제약인 <b>비기능 요구사항(NFR)</b>으로 구분됩니다. 모든 요구사항에는 고유 ID를 부여해 설계·코드·테스트케이스까지 전후방으로 연결하는 <span class="term">요구사항 추적성 매트릭스(RTM)</span>를 유지해야 범위 팽창(Scope Creep)을 막을 수 있습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Verification(검증) vs Validation(확인/타당성) — 기술사 평생 단골 구분!',
              text: '<b>Verification(검증)</b>은 "제품을 올바르게 만들었는가(Building the product right — 명세·설계 준수)"이고, <b>Validation(확인)</b>은 "올바른 제품을 만들었는가(Building the right product — 실제 고객 의도 충족)"입니다.'
            },
            glossary: [
              {
                term: '요구사항 추적성 매트릭스 (RTM)',
                easy: '초기 요구사항 ID가 어느 설계서, 어느 소스 모듈, 어느 테스트 케이스에 반영되었는지 표로 연결해 누락과 변경 영향을 추적하는 도구입니다.',
                analogy: '택배 송장 번호 하나로 접수→물류센터→배송기사→수령 완료까지 전 과정을 끊김 없이 추적하는 시스템입니다.',
                examTip: '순방향 추적(요구→설계→테스트: 누락 방지)과 역방향 추적(코드/테스트→요구: 불필요 기능·Gold Plating 방지)을 함께 쓰세요.'
              },
              {
                term: '비기능 요구사항 (NFR · Non-Functional Requirement)',
                easy: '"로그인한다" 같은 기능이 아니라 "동시접속 1만 명에서 응답시간 1초 이내, 가용률 99.95%" 같은 시스템 품질·제약 조건입니다.',
                analogy: '자동차의 "주행한다"는 기능(FR)이고, "시속 100km 가속 5초, 연비 20km/L, 충돌안전 1등급"이 비기능(NFR)입니다.',
                examTip: '아키텍처 스타일(MSA, 캐시, 이중화)을 결정하는 진짜 동인은 기능보다 비기능 요구사항(품질속성)입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '요구사항 개발 4단계: 도출(인터뷰/워크숍) → 분석(모델링/우선순위) → 명세(SRS) → 확인(V&V)' },
              { type: 'add', text: '요구사항 관리: 베이스라인(Baseline) + 형상/변경통제(CCB) + 양방향 추적성(RTM)' }
            ],
            paper: '<b>국제 표준:</b> ISO/IEC/IEEE 29148 (Systems and software engineering — Requirements engineering) / IEEE Std 830 (SRS)',
            hud: [
              { label: '개발 4단계', value: '도출→분석→명세→확인', level: 'good' },
              { label: '핵심 산출물', value: 'SRS · RTM(추적표)', level: 'good' },
              { label: '실패 방지', value: 'Scope Creep · CCB 통제', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'n1', x: 24, y: 50, w: 166, h: 195, tone: 'blue', title: '1. 도출 (Elicitation)', sub: '이해관계자 요구 수집', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 인터뷰 · 설문 · 관찰', '• JAD 워크숍 · 브레인스토밍', '• 프로토타이핑', '• 암묵지 → 명시지화'] },
                { id: 'n2', x: 222, y: 50, w: 166, h: 195, tone: 'violet', title: '2. 분석 (Analysis)', sub: '분류 · 상충 조정 · 모델링', badge: 'STEP 2', badgeTone: 'violet', lines: ['• FR(기능) vs NFR(품질)', '• 모순·중복·모호성 제거', '• MoSCoW 우선순위화', '• Use Case · DFD 모델'] },
                { id: 'n3', x: 420, y: 50, w: 166, h: 195, tone: 'amber', title: '3. 명세 (Specification)', sub: 'SRS 공식 문서화', badge: 'STEP 3', badgeTone: 'amber', lines: ['• IEEE 830 / ISO 29148', '• 명확성·완전성·일관성', '• 검증 가능성(정량 수치)', '• 정형 vs 비정형 명세'] },
                { id: 'n4', x: 618, y: 50, w: 172, h: 195, tone: 'green', pulse: true, title: '4. 확인 (Validation)', sub: '고객 의도 일치 최종 검증', badge: 'STEP 4', badgeTone: 'green', lines: ['• 동료검토 · 인스펙션', '• 프로토타입 시연 확인', '• 인수 테스트 기준 확정', '• 베이스라인(Baseline) 동결'] },
                { id: 'db', x: 110, y: 280, w: 600, h: 112, tone: 'sand', title: '요구사항 관리 기반: RTM (양방향 추적성 매트릭스) & CCB (변경통제위원회)', sub: '요구 ID <-> 설계 <-> 구현 <-> 테스트 1:1 매핑 · 과업 변경 시 영향도 분석 및 적정 대가(과업심의위) 반영', badge: 'RTM & CCB', badgeTone: 'amber', lines: ['• 순방향 추적(누락 방지) + 역방향 추적(불필요 과잉구현 방지)으로 범위 팽창 원천 차단'] }
              ],
              wires: [
                { id: 'w1', d: 'M 190 148 L 222 148', style: 'normal' },
                { id: 'w2', d: 'M 388 148 L 420 148', style: 'normal' },
                { id: 'w3', d: 'M 586 148 L 618 148', style: 'ok' },
                { id: 'w4', d: 'M 410 280 L 410 245', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: '기능점수(FP) SW 대가 산정 공식',
            badge: 'SW 대가 산정',
            badgeTone: 'violet',
            title: '코드 줄 수(LOC)는 개발자마다 다릅니다 — 사용자 관점의 기능 크기(FP)로 공정하게 가격을 매깁니다',
            body: '<p>과거 <code>LOC(Lines of Code)</code> 방식은 같은 기능도 장황하게 코딩하면 비용이 늘어나고 언어(Java vs Python)마다 기준이 달라 공정하지 못했습니다. 이를 대체한 국제 표준(ISO/IEC 20926 · IFPUG)과 한국 SW사업 대가산정 가이드의 핵심 방식이 <span class="term">기능점수(FP: Function Point)</span>입니다.</p><p>FP는 시스템의 기능을 사용자 관점에서 <b>데이터 기능 2종</b>(<code>ILF</code> 내부논리파일, <code>EIF</code> 외부연계파일)과 <b>트랜잭션 기능 3종</b>(<code>EI</code> 외부입력, <code>EO</code> 외부출력, <code>EQ</code> 외부조회) 총 5개 유형으로 분해하여 가중치를 합산합니다. 초기 기획처럼 상세 설계가 없을 때는 평균 가중치(ILF 7.5 · EIF 5.4 · EI 4.0 · EO 5.2 · EQ 3.9)를 곱하는 <b>간이법(기능점수 간이 산정)</b>을 사용하며, 여기에 규모·연계·성능·운영·보안성 <b>보정계수</b>를 곱해 최종 SW 개발비를 산정합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '시험장 암기 팁: 5대 기능 유형 + 간이법 평균 가중치!',
              text: '데이터 기능 2종(ILF 7.5 · EIF 5.4) + 트랜잭션 기능 3종(EI 4.0 · EO 5.2 · EQ 3.9). 특히 <b>EO(계산·가공 포함 출력)</b>와 <b>EQ(단순 조회 출력)</b>의 차이를 구분하는 것이 핵심입니다! (Lab 2에서 직접 계산해 보세요.)'
            },
            glossary: [
              {
                term: 'ILF vs EIF (데이터 기능 2종)',
                easy: 'ILF(내부논리파일)는 우리 시스템 내부에서 직접 생성·수정·유지하는 데이터 그룹이고, EIF(외부연계파일)는 다른 시스템이 관리하는 데이터를 참조만 하는 그룹입니다.',
                analogy: '우리 가게가 직접 쓰고 고치는 매출 장부가 ILF, 국세청에서 조회만 해오는 사업자 정보 장부가 EIF입니다.',
                examTip: 'ILF는 유지보수 책임이 있어 가중치가 가장 높고(간이 7.5), EIF는 읽기 참조만 하므로 상대적으로 낮습니다(간이 5.4).'
              },
              {
                term: 'EI · EO · EQ (트랜잭션 기능 3종)',
                easy: 'EI는 외부에서 데이터를 입력해 ILF를 변경, EO는 수학 계산·파생 데이터를 만들어 출력, EQ는 가공 없이 단순 검색해 출력하는 기능입니다.',
                analogy: '은행 앱에서 계좌이체 등록은 EI, 이자율 계산 후 예상 만기액 리포트 출력은 EO, 현재 잔액 단순 조회는 EQ입니다.',
                examTip: '가공·계산·파생 데이터 생성 유무가 EO(5.2)와 EQ(3.9)를 가르는 유일한 판별 기준입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '데이터 기능: ILF(내부논리파일, 7.5) · EIF(외부연계파일, 5.4)' },
              { type: 'add', text: '트랜잭션 기능: EI(외부입력, 4.0) · EO(외부출력/가공, 5.2) · EQ(외부조회/단순, 3.9)' },
              { type: 'add', text: '최종 개발원가 = 총 기능점수 × FP당 단가 × 보정계수(규모·연계복잡성·성능·운영환경·보안성)' }
            ],
            paper: '<b>공식 기준:</b> 한국소프트웨어산업협회(KOSA), SW사업 대가산정 가이드 / ISO/IEC 20926 (IFPUG Functional Size Measurement)',
            hud: [
              { label: '데이터 기능', value: 'ILF(7.5) · EIF(5.4)', level: 'good' },
              { label: '트랜잭션 기능', value: 'EI(4.0) · EO(5.2) · EQ(3.9)', level: 'good' },
              { label: '보정 5요소', value: '규모·연계·성능·운영·보안', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'in1', x: 24, y: 42, w: 220, h: 155, tone: 'blue', title: '데이터 기능 (저장 관점)', sub: 'DET · RET 복잡도 산정', badge: 'DATA', badgeTone: 'blue', lines: ['• ILF (내부논리파일)', '  우리 시스템이 직접 갱신 (7.5)', '• EIF (외부연계파일)', '  타 시스템 데이터 참조 (5.4)'] },
                { id: 'in2', x: 24, y: 222, w: 220, h: 170, tone: 'violet', title: '트랜잭션 기능 (처리 관점)', sub: 'DET · FTR 복잡도 산정', badge: 'TX', badgeTone: 'violet', lines: ['• EI (외부입력): ILF 갱신 (4.0)', '• EO (외부출력): 계산/가공 (5.2)', '• EQ (외부조회): 단순 검색 (3.9)', '• 언어 독립적 객관 크기'] },
                { id: 'mid', x: 282, y: 95, w: 232, h: 235, tone: 'amber', pulse: true, title: '보정계수 적용 엔진', sub: 'KOSA 대가산정 표준 공식', badge: 'ADJUST', badgeTone: 'amber', lines: ['• 1. SW 규모 보정계수', '• 2. 연계 복잡성 보정계수', '• 3. 성능 요구수준 보정계수', '• 4. 운영환경 호환성 보정', '• 5. 보안성 요구수준 보정', '• 간이법 vs 정규법(상세)'] },
                { id: 'out', x: 552, y: 95, w: 238, h: 235, tone: 'green', title: '최종 SW 개발 사업비', sub: '적정 대가 보장 (SW진흥법)', badge: 'COST', badgeTone: 'green', lines: ['• 개발원가 = FP × 단가 × 보정', '• + 이윤 + 직접경비 산정', '• 발주자·수주자 분쟁 최소화', '• 과업 변경 시 FP 증감으로', '  추가 비용 객관적 재산정'] }
              ],
              wires: [
                { id: 'w1', d: 'M 244 120 L 282 175', style: 'normal' },
                { id: 'w2', d: 'M 244 305 L 282 250', style: 'normal' },
                { id: 'w3', d: 'M 514 212 L 552 212', style: 'ok', label: '대가산출', labelX: 533, labelY: 196 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 3, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-2-3-architecture-iso25010',
        unit: '2-3',
        title: 'SW 아키텍처 스타일(MSA · EDA · Clean) & ISO/IEC 25010',
        subtitle: '모놀리식에서 MSA·이벤트 기반·헥사고날 아키텍처로의 진화와 국제 SW 품질 표준 8대 특성',
        tags: [
          { text: '아키텍처', tone: 'violet' },
          { text: 'ISO 25010', tone: 'mint' }
        ],
        goals: [
          '모놀리식 vs MSA(마이크로서비스) vs EDA(이벤트 기반) 아키텍처의 트레이드오프 완벽 비교',
          'Clean / Hexagonal(Ports & Adapters) 아키텍처의 의존성 역전(DIP) 원리 이해',
          'ISO/IEC 25010 소프트웨어 제품 품질 모델(8대 주특성 + 2023 개정 9대 특성 동향) 암기'
        ],
        legend: [
          { kind: 'data', label: '도메인 요청 · 이벤트 흐름' },
          { kind: 'ok', label: '느슨한 결합 · 독립 확장' },
          { kind: 'meta', label: '품질 속성 검증(ISO 25010)' }
        ],
        steps: [
          {
            short: 'MSA · EDA · Clean/Hexagonal',
            badge: '아키텍처 스타일',
            badgeTone: 'violet',
            title: '아키텍처의 목표는 "변경의 파급 범위를 가두고(결합도↓) 핵심 도메인을 지키는 것"입니다',
            body: '<p>모든 기능이 하나의 배포 단위와 단일 DB에 묶인 <b>모놀리식(Monolithic)</b>은 초기 개발은 빠르지만 규모가 커지면 작은 수정에도 전체를 재배포해야 하고 장애가 전사적으로 전파됩니다. 이를 업무 도메인(DDD Bounded Context) 단위로 쪼개 각자 독립 배포·독립 DB(Database per Service)를 갖게 한 것이 <span class="term">MSA(Microservices Architecture)</span>입니다.</p><p>여기에 서비스 간 동기 호출(REST)의 연쇄 장애를 끊기 위해 Kafka 같은 메시지 브로커로 이벤트를 비동기 발행·구독(Pub/Sub)하는 <span class="term">EDA(Event-Driven Architecture)</span>를 결합합니다. 내부 코드 설계에서는 핵심 비즈니스 도메인을 중앙에 두고 DB·UI·외부 API가 안쪽 인터페이스(Port)에만 의존하게 만드는 <span class="term">클린/헥사고날 아키텍처(Ports &amp; Adapters)</span>가 기술 교체 비용을 극적으로 낮춥니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'MSA 만능주의 경계: 분산 트랜잭션과 운영 복잡도 트레이드오프!',
              text: 'MSA는 독립 배포·확장성을 얻는 대신 네트워크 지연, 분산 트랜잭션(Saga 패턴 필요), 분산 추적(Observability) 비용을 치릅니다. 기술사 답안에는 반드시 API Gateway · Circuit Breaker · Service Mesh · Saga 같은 보완 패턴을 함께 제시하세요.'
            },
            glossary: [
              {
                term: 'MSA (Microservices Architecture)',
                easy: '거대한 시스템을 업무 도메인별 소규모 독립 서비스로 분할해 각각 독립적으로 개발·배포·확장하고 자체 DB를 소유하는 아키텍처입니다.',
                analogy: '거대한 백화점 한 건물 대신 각 전문 상점이 독립적으로 영업하고 인테리어·확장을 자유롭게 하는 스트리트 몰 구조입니다.',
                examTip: 'MSA 핵심 키워드: DDD(Bounded Context), Database per Service, API Gateway, Circuit Breaker, Saga/CQRS.'
              },
              {
                term: 'EDA (Event-Driven Architecture, 이벤트 기반 아키텍처)',
                easy: '서비스끼리 직접 호출하지 않고 "주문완료" 같은 상태 변화(이벤트)를 브로커에 발행하면 관심 있는 서비스가 비동기로 구독해 처리하는 구조입니다.',
                analogy: '손님이 주방장에게 직접 소리치지 않고 주문 게시판(브로커)에 주문표를 걸어두면 요리사·배달원이 각자 타이밍에 처리하는 방식입니다.',
                examTip: '강결합 해소(Decoupling), 스파이크 트래픽 버퍼링, 최종 일관성(Eventual Consistency)이 핵심 장단점입니다.'
              },
              {
                term: '헥사고날 아키텍처 (Hexagonal · Ports & Adapters)',
                easy: '핵심 도메인 로직을 중앙 육각형에 보호하고, 외부 세계(Web, DB, Kafka)는 표준 인터페이스(Port)와 변환기(Adapter)를 통해서만 연결하는 설계입니다.',
                analogy: 'USB-C 표준 단자(Port) 덕분에 마우스·모니터·외장하드(Adapter)를 바꿔 끼워도 노트북 본체(도메인)를 고칠 필요가 없는 원리입니다.',
                examTip: 'SOLID의 의존성 역전 원칙(DIP) 구현체이며, 외부 인프라 없이 도메인 단위 테스트가 매우 쉬워집니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'MSA: 도메인 단위 독립 배포/DB + API Gateway/Circuit Breaker/Saga 보완' },
              { type: 'add', text: 'EDA: 비동기 Pub/Sub 브로커로 서비스 간 시간·공간 결합 제거' },
              { type: 'add', text: 'Clean/Hexagonal: 의존성 방향을 항상 외부(인프라) → 내부(핵심 도메인)로 고정' }
            ],
            paper: '<b>핵심 문헌:</b> Sam Newman (2021), Building Microservices (2nd) / Robert C. Martin (2017), Clean Architecture / Alistair Cockburn (2005), Hexagonal Architecture',
            hud: [
              { label: '분할 기준', value: 'DDD Bounded Context', level: 'good' },
              { label: '결합 해소', value: 'EDA 비동기 브로커', level: 'good' },
              { label: '내부 보호', value: 'Hexagonal (DIP 적용)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'gw', x: 24, y: 110, w: 155, h: 205, tone: 'blue', title: 'API Gateway', sub: '단일 진입점 · 인증', badge: 'EDGE', badgeTone: 'blue', lines: ['• 라우팅 · Rate Limit', '• OAuth2/JWT 검증', '• Circuit Breaker', '• 프로토콜 변환'] },
                { id: 'ms1', x: 218, y: 38, w: 230, h: 155, tone: 'green', pulse: true, title: '주문 MSA (Hexagonal)', sub: 'Port/Adapter + 자체 DB', badge: 'SERVICE A', badgeTone: 'green', lines: ['• 중앙: 주문 핵심 도메인', '• Inbound Port: REST API', '• Outbound Port: DB/Event', '• 독립 배포 & 스케일아웃'] },
                { id: 'ms2', x: 218, y: 228, w: 230, h: 162, tone: 'violet', title: '결제/배송 MSA', sub: '자체 DB · 독립 기술스택', badge: 'SERVICE B', badgeTone: 'violet', lines: ['• 장애 격리 (Bulkhead)', '• Saga 보상 트랜잭션', '• CQRS 읽기/쓰기 분리', '• 독립 장애 복구'] },
                { id: 'eda', x: 488, y: 110, w: 302, h: 205, tone: 'amber', pulse: true, title: 'EDA 이벤트 브로커 (Kafka)', sub: '비동기 Pub/Sub · 느슨한 결합', badge: 'ASYNC EDA', badgeTone: 'amber', lines: ['• Event: OrderCreated → PaymentDone', '• 서비스 간 동기 연쇄 장애 차단', '• 트래픽 폭주 버퍼링 & 재처리(Replay)', '• 최종 일관성(Eventual Consistency)', '• 분산 추적(OpenTelemetry) 필수'] }
              ],
              wires: [
                { id: 'w1', d: 'M 179 180 L 218 115', style: 'normal' },
                { id: 'w2', d: 'M 179 245 L 218 308', style: 'normal' },
                { id: 'w3', d: 'M 448 115 L 488 180', style: 'ok', label: 'Pub', labelX: 468, labelY: 132 },
                { id: 'w4', d: 'M 488 245 L 448 308', style: 'warn', label: 'Sub', labelX: 468, labelY: 294 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: 'ISO/IEC 25010 SW 품질 모델',
            badge: '국제 품질표준',
            badgeTone: 'green',
            title: '좋은 소프트웨어의 기준은 주관적 감이 아닙니다 — ISO/IEC 25010 8대(+안전성) 품질 특성으로 평가합니다',
            body: '<p>발주자와 개발자가 "품질이 좋다/나쁘다"로 싸우지 않으려면 국제 합의 기준이 필요합니다. 과거 ISO/IEC 9126을 대체한 국제 표준 <span class="term">ISO/IEC 25010 (SQuaRE)</span>은 소프트웨어 제품 품질을 전통적인 <b>8대 주특성</b>으로 체계화했습니다: <b>① 기능 적합성 ② 성능 효율성 ③ 호환성 ④ 사용성 ⑤ 신뢰성 ⑥ 보안성 ⑦ 유지보수성 ⑧ 이식성</b>입니다.</p><p>특히 2023년 개정판(<code>ISO/IEC 25010:2023</code>)에서는 자율주행·AI·의료 SW의 중요성을 반영해 <b>⑨ 안전성(Safety)</b>이 9번째 주특성으로 추가되고, 사용성이 <b>상호작용 능력(Interaction Capability)</b>으로, 이식성이 <b>유연성(Flexibility)</b>으로 확장되었습니다. 아키텍처 설계 시 이 특성들 간의 트레이드오프(예: 보안성↑ vs 성능 효율성↓)를 평가하는 기법이 <span class="term">ATAM</span>입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '두문자 암기 공식: "기·성·호·사 · 신·보·유·이 (+안)"',
              text: '<b>기</b>능적합성 · <b>성</b>능효율성 · <b>호</b>환성 · <b>사</b>용성(상호작용) · <b>신</b>뢰성 · <b>보</b>안성 · <b>유</b>지보수성 · <b>이</b>식성(유연성) + 2023 <b>안</b>전성(Safety)! 모든 비기능 요구사항(NFR)과 테스트 답안에 바로 꺼내 쓰는 최강 치트키입니다.'
            },
            glossary: [
              {
                term: 'ISO/IEC 25010 (SQuaRE 제품 품질 모델)',
                easy: '소프트웨어 제품의 품질을 기능·성능·호환·사용·신뢰·보안·유지보수·이식(+2023 안전성) 특성으로 정량 평가하는 국제표준입니다.',
                analogy: '자동차의 품질을 주행성능·연비·부품호환·승차감·고장률·도난방지·수리용이성·충돌안전 항목별 점수로 매기는 신차 안전도 평가표입니다.',
                examTip: '2011년판 8대 특성과 2023년 개정판의 9대 특성(Safety 신설, Usability→Interaction Capability, Portability→Flexibility)을 함께 언급하면 최신성 가산점을 받습니다.'
              },
              {
                term: 'ATAM (Architecture Tradeoff Analysis Method)',
                easy: '아키텍처가 ISO 25010 품질 속성(성능·보안·가용성 등)을 만족하는지 시나리오 기반으로 민감점(Sensitivity Point)과 상충점(Tradeoff Point)을 사전 평가하는 기법입니다.',
                analogy: '비행기를 실제로 제작하기 전 풍동 시뮬레이션으로 속도·연비·강도 사이의 설계 상충 지점을 미리 찾아내는 검증 절차입니다.',
                examTip: 'ATAM 핵심 3키워드: 민감점(Sensitivity Point), 상충점(Tradeoff Point), 품질속성 유틸리티 트리(Utility Tree).'
              }
            ],
            changes: [
              { type: 'add', text: 'ISO/IEC 25010:2011 8대 특성: 기능·성능·호환·사용·신뢰·보안·유지보수·이식' },
              { type: 'mod', text: 'ISO/IEC 25010:2023 개정: 안전성(Safety) 9번째 특성 신설, 상호작용능력·유연성으로 명칭 확대' }
            ],
            paper: '<b>국제 표준:</b> ISO/IEC 25010:2011 & 2023 (Systems and software Quality Requirements and Evaluation — SQuaRE) / SEI ATAM',
            hud: [
              { label: '암기 두문자', value: '기·성·호·사 · 신·보·유·이', level: 'good' },
              { label: '2023 개정', value: '9번째 안전성(Safety) 추가', level: 'good' },
              { label: '설계 평가', value: 'ATAM (민감점 · 상충점)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'top', x: 160, y: 34, w: 500, h: 98, tone: 'blue', pulse: true, title: 'ISO/IEC 25010 (SQuaRE) 소프트웨어 제품 품질 모델', sub: '비기능 요구사항(NFR) 명세 · 품질 테스트 · 아키텍처 평가(ATAM)의 국제 기준', badge: 'ISO 25010', badgeTone: 'blue', lines: ['• 2011판 8대 주특성 → 2023 개정판 9대 주특성(Safety 신설)으로 진화'] },
                { id: 'b1', x: 24, y: 164, w: 236, h: 226, tone: 'green', title: '운영 · 가치 특성 (4종)', sub: '사용자 체감 품질', badge: 'RUNTIME', badgeTone: 'green', lines: ['• 1. 기능 적합성 (완전·정확)', '• 2. 성능 효율성 (시간·자원)', '• 3. 호환성 (공존·상호운용)', '• 4. 사용성 / 상호작용능력', '  (접근성·오류방지·UI미학)'] },
                { id: 'b2', x: 292, y: 164, w: 236, h: 226, tone: 'red', title: '안정 · 보호 특성 (3종)', sub: '장애 · 해킹 · 인명 방어', badge: 'TRUST', badgeTone: 'red', lines: ['• 5. 신뢰성 (성숙·가용·결함허용)', '• 6. 보안성 (기밀·무결·부인방지)', '• 9. 안전성 (Safety · 2023 신설)', '  (운용제약·위험식별·페일세이프)', '• 금융·AI·자율주행 핵심'] },
                { id: 'b3', x: 560, y: 164, w: 230, h: 226, tone: 'violet', title: '진화 · 적응 특성 (2종)', sub: '장기 변경 비용 결정', badge: 'EVOLUTION', badgeTone: 'violet', lines: ['• 7. 유지보수성', '  (모듈성·재사용·시험·수정성)', '• 8. 이식성 / 유연성', '  (적응성·설치성·확장성)', '• MSA/Clean 아키텍처 목표'] }
              ],
              wires: [
                { id: 'w1', d: 'M 280 132 L 142 164', style: 'ok' },
                { id: 'w2', d: 'M 410 132 L 410 164', style: 'bad' },
                { id: 'w3', d: 'M 540 132 L 675 164', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-2-4-software-testing',
        unit: '2-4',
        title: '테스트 기법: 화이트/블랙박스 · 정적/동적 · 자동화 · 회귀',
        subtitle: '결함을 최소 비용으로 찾아내는 테스트 설계 기법과 테스트 피라미드·회귀 자동화 전략',
        tags: [
          { text: 'SW 테스트', tone: 'mint' },
          { text: '품질 보증', tone: 'blue' }
        ],
        goals: [
          '정적 테스트(리뷰·인스펙션·정적분석)와 동적 테스트(화이트박스·블랙박스)의 완벽한 구분',
          '화이트박스 커버리지(구문·분기·조건·MC/DC)와 블랙박스 설계(동등분할·경계값·결정표·상태전이) 습득',
          '테스트 피라미드(단위→통합→E2E)와 CI/CD 기반 회귀 테스트 자동화 전략 파악'
        ],
        legend: [
          { kind: 'data', label: '테스트 케이스 설계' },
          { kind: 'ok', label: '커버리지 · 자동 검증' },
          { kind: 'warn', label: '결함 조기 탐지' }
        ],
        steps: [
          {
            short: '화이트박스 vs 블랙박스 · 정적 테스트',
            badge: '테스트 설계',
            badgeTone: 'blue',
            title: '코드를 실행하지 않는 정적 테스트가 가장 저렴하고, 동적 테스트는 내부(화이트)와 명세(블랙)를 병행합니다',
            body: '<p>소프트웨어 테스트는 실행 여부에 따라 코드를 돌리지 않고 결함을 찾는 <b>정적 테스트</b>(동료검토, 워크스루, 공식 인스펙션, 정적 분석)와 실제 실행해 결과를 확인하는 <b>동적 테스트</b>로 나뉩니다.</p><p>동적 테스트는 내부 구조를 들여다보는 <span class="term">화이트박스 테스트</span>(구문 → 분기 → 조건 → 다중조건 → <b>MC/DC 커버리지</b>)와 내부 코드를 모른 채 명세·입출력만 검증하는 <span class="term">블랙박스 테스트</span>(<b>동등 분할 · 경계값 분석 · 결정표 · 상태 전이 · 페어와이즈</b>)로 구분됩니다. 항공·자동차 안전 분야(DO-178C, ISO 26262)에서는 각 조건이 독립적으로 전체 결과에 영향을 미치는지 검증하는 <b>MC/DC</b>가 필수 표준입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '경계값 분석(BVA)이 강력한 이유: 결함은 경계선에 몰려 산다!',
              text: '나이가 <code>19 <= age <= 65</code>일 때, 개발자들은 <code><</code>와 <code><=</code>를 헷갈려 실수합니다. 그래서 무작위 값 대신 <b>18, 19, 20</b>과 <b>64, 65, 66</b>이라는 경계값을 집중 타격하는 것이 최고의 가성비 테스트입니다.'
            },
            glossary: [
              {
                term: 'MC/DC (Modified Condition/Decision Coverage)',
                easy: '복합 조건문에서 각 개별 조건이 다른 조건과 무관하게 전체 분기 결과(True/False)를 독립적으로 뒤집을 수 있음을 최소 테스트 케이스(N+1개)로 검증하는 최고급 커버리지입니다.',
                analogy: '3개의 스위치가 달린 경보기에서 나머지 스위치는 고정한 채 각 스위치 하나씩만 켜고 끄며 진짜 경보가 바뀌는지 확인하는 정밀 점검입니다.',
                examTip: '커버리지 강도 순서: 구문(Statement) < 분기/결정(Branch) < 조건(Condition) < 결정/조건 < MC/DC < 다중조건(MCC, 2^N).'
              },
              {
                term: '동등 분할(EP) & 경계값 분석(BVA)',
                easy: '동등 분할은 같은 동작을 하는 입력 구간을 대표값 1개씩만 뽑는 기법이고, 경계값 분석은 구간의 경계(min-1, min, max, max+1)를 집중 테스트하는 기법입니다.',
                analogy: '1~100점 시험 채점 프로그램을 검사할 때 50점(대표값)과 함께 합격 경계인 59·60·61점을 집중 확인하는 방식입니다.',
                examTip: '블랙박스 5대 기법(동등분할·경계값·결정표·상태전이·유스케이스/페어와이즈)은 1교시 단답과 2교시 서술 모두 최빈출입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '정적 테스트: 워크스루·인스펙션(Fagan)·정적 분석(SonarQube) — 실행 전 결함 제거' },
              { type: 'add', text: '화이트박스(구조): 구문 → 분기 → 조건 → MC/DC 커버리지' },
              { type: 'add', text: '블랙박스(명세): 동등분할(EP) · 경계값(BVA) · 결정표 · 상태전이 · 페어와이즈(All-Pairs)' }
            ],
            paper: '<b>국제 표준:</b> ISO/IEC/IEEE 29119 (Software Testing Standard) / ISTQB Certified Tester Foundation Level Syllabus',
            hud: [
              { label: '화이트박스 정점', value: 'MC/DC 커버리지', level: 'good' },
              { label: '블랙박스 핵심', value: 'EP · BVA · 결정표 · 상태전이', level: 'good' },
              { label: '비용 최소', value: '정적 인스펙션 조기 발견', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'tl', x: 24, y: 38, w: 365, h: 165, tone: 'blue', title: '정적 테스트 (코드 미실행)', sub: '요구/설계/소스 검토 · 최고 가성비', badge: 'STATIC', badgeTone: 'blue', lines: ['• 비공식 리뷰 → 워크스루 → 공식 인스펙션', '• 정적 분석 도구: 순환복잡도, 잠재 버그', '• 효과: 실행 전 설계·로직 결함 조기 차단'] },
                { id: 'tr', x: 425, y: 38, w: 365, h: 165, tone: 'violet', pulse: true, title: '동적 · 화이트박스 (구조 기반)', sub: '내부 제어흐름 · 커버리지 측정', badge: 'WHITE-BOX', badgeTone: 'violet', lines: ['• 구문(Statement) < 분기(Branch) < 조건', '• MC/DC: 개별 조건 독립 영향 검증(N+1)', '• McCabe 순환복잡도 V(G) = E - N + 2'] },
                { id: 'bl', x: 24, y: 228, w: 365, h: 165, tone: 'green', pulse: true, title: '동적 · 블랙박스 (명세 기반)', sub: '입출력 요구사항 일치 여부 검증', badge: 'BLACK-BOX', badgeTone: 'green', lines: ['• 동등분할(EP) & 경계값분석(BVA)', '• 결정표(복합 조건 조합) · 상태전이(상태기계)', '• 페어와이즈(Pairwise): 2인자 조합 폭발 축소'] },
                { id: 'br', x: 425, y: 228, w: 365, h: 165, tone: 'amber', title: '경험 기반 & 비기능 테스트', sub: '성능 · 부하 · 보안 · 혼돈 공학', badge: 'NFR TEST', badgeTone: 'amber', lines: ['• 탐색적 테스트 · 오류 추정 (Error Guessing)', '• 부하(Load)·스트레스·내구성(Soak) 테스트', '• 모의해킹 · 카오스 엔지니어링(장애 주입)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 389 120 L 425 120', style: 'normal' },
                { id: 'w2', d: 'M 206 203 L 206 228', style: 'ok' },
                { id: 'w3', d: 'M 389 310 L 425 310', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'V-모델 · 테스트 피라미드 · 회귀 자동화',
            badge: '테스트 전략',
            badgeTone: 'green',
            title: '단위 테스트를 탄탄히 깔고(피라미드 하단), 모든 코드 수정마다 회귀 테스트를 자동 실행합니다',
            body: '<p>테스트는 개발 단계에 맞춰 <b>단위(Unit) → 통합(Integration: 하향식 Stub / 상향식 Driver) → 시스템(System) → 인수(Acceptance: 알파/베타)</b> 4단계로 확장됩니다. 현대 애자일·CI/CD 환경에서는 Mike Cohn의 <span class="term">테스트 피라미드(Test Pyramid)</span>에 따라 빠르고 저렴한 <b>단위 테스트(70%)</b>를 밑바탕에 깔고, API 통합 테스트(20%), 느리고 깨지기 쉬운 UI/E2E 테스트(10%)를 꼭대기에 최소화합니다.</p><p>또한 신규 기능을 추가하거나 버그를 고쳤을 때 기존에 잘 되던 기능이 망가지지 않았는지 검증하는 <span class="term">회귀 테스트(Regression Testing)</span>가 필수입니다. 수동으로 매번 돌릴 수 없으므로 CI 파이프라인에 자동 회귀 스위트를 연동해 커밋마다 <b>살충제 패러독스</b>(동일 테스트 반복 시 신규 버그 미탐)를 피하며 케이스를 지속 진화시켜야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '통합 테스트 단골 짝꿍: 하향식(Stub) vs 상향식(Driver)',
              text: '상위 모듈부터 내려오며 아직 없는 하위 모듈을 흉내 내는 가짜 부품이 <b>스텁(Stub)</b>이고, 하위 모듈부터 올라가며 상위 호출자를 대신하는 가짜 운전사가 <b>드라이버(Driver)</b>입니다. (암기: 하-스 / 상-드!)'
            },
            glossary: [
              {
                term: '회귀 테스트 (Regression Testing)',
                easy: '코드 수정·기능 추가·패치 이후에 기존에 정상 동작하던 기능에 부작용(Side-effect) 결함이 생기지 않았는지 재검증하는 테스트입니다.',
                analogy: '자동차 브레이크를 수리한 뒤 브레이크만 확인하지 않고 시동·전조등·와이퍼 등 기존 장치도 다 정상인지 재점검하는 절차입니다.',
                examTip: '전체 재실행(Retest-all)은 비용이 크므로 변경 영향도 기반 선택적 회귀(RTS)와 테스트 우선순위화(TCP) + CI 자동화가 핵심입니다.'
              },
              {
                term: '테스트 피라미드 & 아이스크림 콘 안티패턴',
                easy: '빠른 단위 테스트를 가장 많이(하단), 느린 UI E2E 테스트를 가장 적게(상단) 구성하는 이상적 비율(피라미드)과 그 반대 실패 구조(아이스크림 콘)를 뜻합니다.',
                analogy: '기초 공사를 튼튼히 깔고 꼭대기를 가볍게 올려야 무너지지 않는데, 거꾸로 무거운 UI 수동 테스트에 의존하면 배포가 마비됩니다.',
                examTip: 'ISTQB 테스트 7원칙(결함 존재 증명, 완벽 테스트 불가, 조기 테스트, 결함 집중, 살충제 패러독스, 정황 의존, 오류 부재의 궤변)도 함께 기억하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '4단계 테스트: 단위(Unit) → 통합(하향식 Stub / 상향식 Driver) → 시스템 → 인수(UAT)' },
              { type: 'add', text: '테스트 피라미드(Unit 70% · API/통합 20% · E2E 10%) + CI 자동 회귀 테스트' }
            ],
            paper: '<b>핵심 참고:</b> Mike Cohn (2009), Succeeding with Agile (Test Pyramid) / ISTQB 7 Testing Principles',
            hud: [
              { label: '통합 더미', value: '하향(Stub) · 상향(Driver)', level: 'good' },
              { label: '자동화 비율', value: 'Unit 70 : API 20 : E2E 10', level: 'good' },
              { label: '부작용 방어', value: 'CI 자동 회귀 테스트', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'l1', x: 24, y: 36, w: 510, h: 105, tone: 'amber', title: '상단: E2E / UI 인수 테스트 (약 10%)', sub: '실제 브라우저·사용자 시나리오 (느림 · 유지비용↑)', badge: 'E2E 10%', badgeTone: 'amber', lines: ['• 핵심 결제·가입 등 비즈니스 크리티컬 여정만 선별 자동화', '• 알파(내부 개발자 환경) / 베타(실제 외부 사용자 환경) 인수'] },
                { id: 'l2', x: 24, y: 162, w: 510, h: 105, tone: 'blue', title: '중단: 통합 · API · 계약 테스트 (약 20%)', sub: '모듈·DB·마이크로서비스 간 인터페이스 검증', badge: 'INT 20%', badgeTone: 'blue', lines: ['• 하향식 통합(가짜 하위 Stub) vs 상향식 통합(가짜 상위 Driver)', '• MSA 환경에서는 Consumer-Driven Contract Test 활용'] },
                { id: 'l3', x: 24, y: 288, w: 510, h: 105, tone: 'green', pulse: true, title: '하단: 단위 테스트 (Unit Test · 약 70%)', sub: '함수·클래스 단위 초고속 밀리초 검증 (Mock 활용)', badge: 'UNIT 70%', badgeTone: 'green', lines: ['• TDD(Red→Green→Refactor)로 설계 품질과 커버리지 동시 확보', '• 모든 Git Commit마다 수천 개 자동 회귀 실행'] },
                { id: 'side', x: 568, y: 36, w: 222, h: 357, tone: 'violet', title: '회귀 자동화 & ISTQB 7원칙', sub: '지속적 품질 보증 루프', badge: 'CI/CD QA', badgeTone: 'violet', lines: ['• 살충제 패러독스 방지:', '  테스트 케이스 주기적 갱신', '• 파레토 법칙 (결함 집중):', '  20% 모듈에 80% 결함 집중', '• 테스트 더블(Mock/Stub)', '• 코드 변경 시 자동 회귀', '• 실패 시 배포 즉시 차단'] }
              ],
              wires: [
                { id: 'w1', d: 'M 279 288 L 279 267', style: 'ok' },
                { id: 'w2', d: 'M 279 162 L 279 141', style: 'normal' },
                { id: 'w3', d: 'M 534 214 L 568 214', style: 'warn', label: '자동회귀', labelX: 551, labelY: 198 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'peb-m3',
    code: 'Stage 3',
    title: '프로젝트 관리(PMBOK) & 감리',
    color: '#4f46e5',
    lessons: [
      {
        id: 'peb-3-1-pmbok7-schedule',
        unit: '3-1',
        title: 'PMBOK 7판(원리·성과영역) & 일정관리(CPM · PERT · CCM)',
        subtitle: '프로세스 중심(6판)에서 가치·원리 중심(7판)으로의 대전환과 핵심 공정표(CPM/PERT/CCM) 마스터',
        tags: [
          { text: 'PMBOK 7판', tone: 'violet' },
          { text: '일정 관리', tone: 'blue' }
        ],
        goals: [
          'PMBOK 6판(5프로세스 그룹·10지식영역)과 7판(12원리·8성과영역·가치전달시스템)의 핵심 변화 비교',
          'WBS(작업분류체계) 기반의 주공정법(CPM)과 불확실성을 반영한 PERT 3점 추정 공식 완벽 습득',
          '제약이론(TOC) 기반의 핵심연쇄법(CCM: 자원 경합 및 버퍼 관리) 이해'
        ],
        legend: [
          { kind: 'data', label: '일정 네트워크 · 활동 흐름' },
          { kind: 'bad', label: '주공정(Critical Path · 여유=0)' },
          { kind: 'ok', label: '버퍼 관리 · 가치 전달' }
        ],
        steps: [
          {
            short: 'PMBOK 6판 → 7판 패러다임 전환',
            badge: 'PMBOK 7th',
            badgeTone: 'violet',
            title: 'PMBOK 7판은 "49개 절차 암기"에서 "가치 전달(Value Delivery)과 12원리·8성과영역"으로 탈바꿈했습니다',
            body: '<p>PMI의 <span class="term">PMBOK(Project Management Body of Knowledge)</span> 6판까지는 <b>5개 프로세스 그룹</b>(착수·기획·실행·감시통제·종료)과 <b>10개 지식영역</b>(통합·범위·일정·원가·품질·자원·의사소통·리스크·조달·이해관계자)의 49개 프로세스 중심이었습니다. 하지만 애자일·하이브리드 프로젝트가 확산되면서 경직된 프로세스 중심 모델은 한계에 부딪혔습니다.</p><p>이에 <span class="term">PMBOK 7판(2021)</span>은 산출물(Output)이 아니라 비즈니스 <b>성과(Outcome)와 가치 전달 시스템</b>을 최상위에 두고, <b>12가지 프로젝트 관리 원리</b>(스튜어드십·팀·이해관계자·가치·시스템사고·리더십·테일러링·품질·복잡성·리스크·적응성·변화)와 <b>8개 성과영역</b>(이해관계자·팀·개발접근법·기획·작업·인도·측정·불확실성)으로 대혁신을 이루었습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '답안지 고득점 포인트: 6판과 7판은 대체가 아니라 상호보완!',
              text: '7판은 "무엇을 지향해야 하는가(원리·성과)"와 맞춤화(Tailoring)를 제시하고, 6판의 WBS·CPM·EVM 같은 실무 도구는 여전히 유효합니다. 두 버전의 비교표를 그리면 최신 PM 역량을 완벽히 어필할 수 있습니다.'
            },
            glossary: [
              {
                term: '테일러링 (Tailoring, 맞춤형 조정)',
                easy: '모든 프로젝트에 동일한 관리 절차를 기계적으로 쓰지 않고, 프로젝트의 규모·불확실성·조직 문화에 맞게 개발방식(예측/애자일/하이브리드)과 산출물을 최적화하는 활동입니다.',
                analogy: '기성 등산복 대신 겨울 히말라야인지 여름 뒷산인지에 따라 장비와 복장을 맞춤형으로 꾸리는 준비입니다.',
                examTip: 'PMBOK 7판이 가장 강조하는 핵심 키워드 3가지는 "가치 전달(Value Delivery), 원리 기반(Principle-based), 테일러링(Tailoring)"입니다.'
              },
              {
                term: 'WBS (Work Breakdown Structure, 작업분류체계)',
                easy: '프로젝트 전체 범위를 관리 가능한 최하위 작업 패키지(Work Package)까지 계층적·산출물 중심으로 분해한 100% 범위 지도입니다.',
                analogy: '결혼식 준비 전체를 [예식장·스드메·청첩장·신혼여행]으로 나누고, 각 항목을 세부 체크리스트까지 쪼갠 트리입니다.',
                examTip: 'WBS의 100% 규칙(모든 산출물의 합이 프로젝트 전체 범위와 일치)이 일정(CPM)·원가(EVM)·책임(RACI)의 출발점입니다.'
              }
            ],
            changes: [
              { type: 'del', text: 'PMBOK 6판: 프로세스·ITTO(투입/도구/산출) 중심, 예측형(워터폴) 편중' },
              { type: 'add', text: 'PMBOK 7판: 가치 전달 시스템 + 12원리 + 8성과영역 + 테일러링(애자일/하이브리드 포괄)' }
            ],
            paper: '<b>국제 표준:</b> PMI (2021), A Guide to the Project Management Body of Knowledge (PMBOK Guide — 7th Edition) & Standard for Project Management',
            hud: [
              { label: '핵심 전환', value: '프로세스 → 가치 · 성과', level: 'good' },
              { label: '7판 구조', value: '12 원리 · 8 성과영역', level: 'good' },
              { label: '실무 연결', value: 'Tailoring + 6판 도구(WBS/EVM)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'v6', x: 24, y: 38, w: 358, h: 235, tone: 'amber', title: 'PMBOK 6판 (프로세스 중심)', sub: '5 프로세스 그룹 × 10 지식영역', badge: '6TH ED', badgeTone: 'amber', lines: ['• 49개 표준 프로세스 & ITTO', '• 산출물(Output) 완료 여부 중심', '• 범위·일정·원가·품질·리스크 분절', '• 강점: 명확한 절차·공공 감리 적합', '• 한계: 애자일/고변동 환경 대응 경직'] },
                { id: 'v7', x: 432, y: 38, w: 358, h: 235, tone: 'violet', pulse: true, title: 'PMBOK 7판 (원리 · 가치 중심)', sub: '12대 원리 + 8대 프로젝트 성과영역', badge: '7TH ED', badgeTone: 'violet', lines: ['• 최상위 목표: 가치 전달 시스템(Outcome)', '• 8성과영역: 이해관계자·팀·개발접근·기획', '  ·작업·인도·측정·불확실성 상호연계', '• Tailoring(맞춤화): 워터폴/애자일 포괄', '• 모델·방법·산출물(PMIstandards+) 유연 선택'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'green', title: '가치 전달 흐름: 전략(포트폴리오) → 프로그램 → 프로젝트 → 비즈니스 성과(Outcome)', sub: 'WBS 범위 정의 · 일정(CPM/PERT) · 원가(EVM) 실무 기법은 7판 측정/기획 성과영역의 핵심 도구로 계승', badge: 'VALUE SYSTEM', badgeTone: 'green', lines: ['• 성공 기준 변화: "납기·예산만 맞췄다" → "고객과 조직에 측정 가능한 비즈니스 가치를 전달했다"'] }
              ],
              wires: [
                { id: 'w1', d: 'M 382 155 L 432 155', style: 'ok', label: '패러다임 진화', labelX: 407, labelY: 140 },
                { id: 'w2', d: 'M 611 273 L 611 298', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '일정관리 3대장: CPM · PERT · CCM',
            badge: '일정 · 공정',
            badgeTone: 'blue',
            title: '주공정(CPM)은 1일 늦으면 전체가 지연되고, PERT는 3점 확률 추정, CCM은 자원 경합과 버퍼를 통제합니다',
            body: '<p>프로젝트 일정을 과학적으로 통제하는 3대 핵심 기법을 반드시 구분해야 합니다. ① <span class="term">CPM(Critical Path Method, 주공정법)</span>은 작업 기간이 확정적일 때 전진·후진 계산으로 <b>여유시간(Total Float)이 0인 최장 경로(주공정)</b>를 찾아 집중 관리합니다. 단축이 필요하면 비용을 투입하는 <b>Crashing</b>이나 병렬 수행하는 <b>Fast Tracking</b>을 씁니다.</p><p>② <span class="term">PERT</span>는 신기술처럼 불확실성이 클 때 낙관(O)·최빈(M)·비관(P) 3점 추정으로 기대시간 <code>E = (O + 4M + P) / 6</code>와 표준편차 <code>σ = (P - O) / 6</code>를 산출합니다. ③ <span class="term">CCM(Critical Chain Method, 핵심연쇄법)</span>은 Goldratt의 제약이론(TOC)을 적용해 개별 작업에 숨긴 안전마진을 걷어내고 <b>자원 제약</b>을 반영한 뒤 <b>프로젝트 버퍼·합류 버퍼·자원 버퍼</b>로 통합 관리합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: 'PERT 공식과 CCM 버퍼 3종 — 계산 문제 & 1교시 최빈출!',
              text: 'PERT 기대시간 <code>E = (O + 4M + P)/6</code>, 표준편차 <code>σ = (P - O)/6</code> (95% 신뢰구간 = <code>E ± 2σ</code>). 학생 증후군(마감 직전 착수)과 파킨슨 법칙(주어진 시간 다 쓰기)을 깨는 기법이 바로 CCM입니다! (Lab 2에서 직접 시뮬레이션하세요.)'
            },
            glossary: [
              {
                term: '주공정 (Critical Path) & 여유시간 (Float)',
                easy: '프로젝트 시작부터 종료까지 가장 시간이 오래 걸리는 경로로, 이 경로의 작업이 하루라도 밀리면 전체 납기가 지연됩니다(Total Float = 0).',
                analogy: '코스 요리를 낼 때 가장 오래 끓여야 하는 메인 스튜 조리 시간(주공정)이 늦어지면 샐러드가 아무리 빨리 끝나도 서빙이 밀리는 원리입니다.',
                examTip: '일정 단축 기법 2종: Crashing(자원/비용 추가 투입 → 비용↑) vs Fast Tracking(순차 작업을 병렬 중첩 → 재작업 리스크↑).'
              },
              {
                term: 'CCM (Critical Chain Method, 핵심연쇄법)',
                easy: '작업 순서뿐 아니라 "한정된 인력/자원 경합"까지 고려해 핵심 연쇄를 찾고, 각 작업의 숨은 여유를 모아 프로젝트 말단 버퍼로 통합 관리하는 기법입니다.',
                analogy: '가족 각자 비상금을 조금씩 숨겨두다 낭비하는 대신, 공동 비상금 통장(프로젝트 버퍼) 하나에 모아 위기 때만 꺼내 쓰는 전략입니다.',
                examTip: 'CCM의 3대 버퍼(프로젝트 버퍼 PB, 합류 버퍼 FB, 자원 버퍼 RB)와 학생증후군/파킨슨 법칙 해소를 꼭 적으세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'CPM: 확정적 시간 기반 최장경로(Float=0) 도출 + Crashing/Fast Tracking 단축' },
              { type: 'add', text: 'PERT: 확률적 3점 추정 E=(O+4M+P)/6, σ=(P-O)/6 (베타분포)' },
              { type: 'add', text: 'CCM(TOC): 자원 제약 반영 + 개별 안전마진 제거 → 프로젝트/합류/자원 버퍼 집중 통제' }
            ],
            paper: '<b>핵심 원전:</b> Eliyahu M. Goldratt (1997), Critical Chain / PMI Practice Standard for Scheduling (3rd Edition)',
            hud: [
              { label: 'CPM 핵심', value: '최장경로 (Float = 0)', level: 'bad' },
              { label: 'PERT 공식', value: 'E = (O + 4M + P) / 6', level: 'good' },
              { label: 'CCM 혁신', value: '자원제약 + 통합 버퍼(PB/FB/RB)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's', x: 24, y: 120, w: 120, h: 170, tone: 'blue', title: '착수 (Start)', sub: 'WBS 기준', badge: 'DAY 0', badgeTone: 'blue', lines: ['• 요구 확정', '• 2개 병렬', '  경로 분기'] },
                { id: 'cp1', x: 184, y: 42, w: 205, h: 138, tone: 'red', pulse: true, title: '작업 A: 코어 설계 (주공정)', sub: 'PERT: O=6, M=10, P=14 → E=10일', badge: 'FLOAT 0', badgeTone: 'red', lines: ['• 지연 시 전체 납기 즉각 지연', '• 단축: Crashing / Fast Track'] },
                { id: 'cp2', x: 426, y: 42, w: 205, h: 138, tone: 'red', pulse: true, title: '작업 B: 코어 구현 (주공정)', sub: '기대기간 E = 12일 · σ = 2일', badge: 'FLOAT 0', badgeTone: 'red', lines: ['• 주공정 합계 = 22일 (최장)', '• 자원 경합 시 CCM 버퍼 보호'] },
                { id: 'ncp', x: 260, y: 230, w: 295, h: 150, tone: 'green', title: '작업 C: UI 가이드 (비주공정)', sub: '소요 14일 → 여유시간(Float) = 8일', badge: 'FLOAT +8d', badgeTone: 'green', lines: ['• 주공정(22일) 대비 8일 여유 존재', '• CCM 합류 버퍼(FB) 배치로 주공정 충격 차단', '• 자원 부족 시 이 경로 인력을 주공정에 지원'] },
                { id: 'buf', x: 662, y: 80, w: 128, h: 250, tone: 'amber', title: 'CCM 프로젝트 버퍼 (PB)', sub: '통합 안전마진', badge: 'BUFFER', badgeTone: 'amber', lines: ['• 개별 작업 숨은', '  여유 50% 회수', '• 말단에 통합 배치', '• 버퍼 소진율로', '  신호등(초·노·빨)', '  실시간 통제'] }
              ],
              wires: [
                { id: 'w1', d: 'M 144 175 L 184 111', style: 'bad', label: '주공정', labelX: 162, labelY: 126 },
                { id: 'w2', d: 'M 389 111 L 426 111', style: 'bad' },
                { id: 'w3', d: 'M 631 111 L 662 150', style: 'bad' },
                { id: 'w4', d: 'M 144 245 L 260 305', style: 'ok', label: '여유경로', labelX: 196, labelY: 294 },
                { id: 'w5', d: 'M 555 305 L 662 245', style: 'warn', label: 'FB 합류', labelX: 610, labelY: 292 }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'ok', count: 1, speed: 0.38 },
                { wire: 'w5', kind: 'warn', count: 1, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-3-2-evm-risk',
        unit: '3-2',
        title: '원가관리(EVM: EV · PV · AC · SPI · CPI) & 리스크 관리',
        subtitle: '돈을 절반 썼다고 프로젝트가 절반 끝난 게 아니다 — EVM 성과 측정과 리스크 대응 4전략',
        tags: [
          { text: 'EVM 계산', tone: 'violet' },
          { text: '리스크 관리', tone: 'sand' }
        ],
        goals: [
          'EVM 3대 기본 변수(PV·EV·AC)와 4대 성과 지표(SV·CV·SPI·CPI)의 의미와 계산 공식 완벽 암기',
          '완료 시점 총예산 추정치(EAC = BAC/CPI 등)와 잔여 효율(TCPI) 진단 방법 체득',
          '부정적 리스크(위협) 4대 대응전략(회피·전가·완화·수용)과 긍정적 리스크(기회) 대응 전략 비교'
        ],
        legend: [
          { kind: 'data', label: '계획 가치 (PV)' },
          { kind: 'ok', label: '획득 가치 (EV · 진척)' },
          { kind: 'bad', label: '실제 원가 (AC · 초과 위험)' }
        ],
        steps: [
          {
            short: 'EVM(획득가치관리) 핵심 공식 완전 정복',
            badge: '필수 계산',
            badgeTone: 'red',
            title: 'EVM은 범위·일정·원가를 "돈(가치)" 하나의 단위로 통합해 프로젝트 건강 상태를 X-ray처럼 진단합니다',
            body: '<p>총예산 10억 원 프로젝트에서 5개월 차에 5억 원을 썼다면 잘 되고 있는 걸까요? 만약 실제 완료한 작업(진척도)이 30%(3억 어치)뿐이라면 일정도 밀리고 예산도 폭발한 대재앙입니다. 이를 방지하는 표준 기법이 <span class="term">EVM(Earned Value Management, 획득가치관리)</span>입니다.</p><p>EVM은 단 3개의 숫자에서 출발합니다: <b>PV(계획가치: 오늘까지 했어야 할 예산)</b>, <b>EV(획득가치: 오늘까지 실제 완료한 작업의 예산 가치)</b>, <b>AC(실제원가: 오늘까지 실제 지출한 돈)</b>. 항상 <b>EV를 기준(앞/분자)</b>으로 빼고 나누면 모든 공식이 끝납니다! <code>SV = EV - PV</code>(일정차이), <code>CV = EV - AC</code>(원가차이), <code>SPI = EV / PV</code>(일정효율), <code>CPI = EV / AC</code>(원가효율). <b>1보다 크면 양호, 1보다 작으면 경고!</b></p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '절대 안 까먹는 암기 법칙: "무조건 EV가 주인공(앞·분자)!"',
              text: '차이(Variance)는 <code>EV - 상대</code> (양수면 좋음), 지수(Index)는 <code>EV / 상대</code> (1.0 이상이면 좋음). <b>S(일정)는 P(PV)</b>와 짝이고, <b>C(원가)는 A(AC)</b>와 짝입니다! (Lab 1 EVM 계산기에서 슬라이더로 직접 체감해 보세요.)'
            },
            glossary: [
              {
                term: 'EV · PV · AC (EVM 3대 기본 변수)',
                easy: 'PV는 계획된 진척 예산, EV는 실제로 완성해 획득한 작업의 예산 가치, AC는 그 작업을 하느라 실제 통장에서 빠져나간 비용입니다.',
                analogy: '집 10채를 채당 1억에 짓기로 했는데, 오늘까지 계획은 5채(PV=5억), 실제 완공은 4채(EV=4억), 쓴 돈은 5억(AC=5억)인 상태입니다.',
                examTip: '위 예시에서 SPI = 4/5 = 0.80(일정 지연), CPI = 4/5 = 0.80(예산 초과), 최종 예상 총비용 EAC = BAC/CPI = 10/0.8 = 12.5억입니다.'
              },
              {
                term: 'EAC (Estimate at Completion) & BAC',
                easy: 'BAC는 최초 총승인예산이고, EAC는 현재 원가 효율(CPI)이 끝까지 이어질 때 최종적으로 들 것으로 예측되는 총완료원가입니다.',
                analogy: '여행 예산을 100만 원(BAC) 잡았는데 절반 시점에 25% 과소비 중(CPI=0.8)이라면, 여행 끝에는 125만 원(EAC)이 들 거라는 경고 계산입니다.',
                examTip: '표준 공식: EAC = BAC / CPI (현재 추세 지속 시). 남은 예산 ETC = EAC - AC, 남은 목표 효율 TCPI = (BAC - EV) / (BAC - AC).'
              }
            ],
            changes: [
              { type: 'add', text: '일정 진단: SV = EV - PV (0↑ 양호), SPI = EV / PV (1.0↑ 앞섬, 1.0↓ 지연)' },
              { type: 'add', text: '원가 진단: CV = EV - AC (0↑ 절감), CPI = EV / AC (1.0↑ 절감, 1.0↓ 초과)' },
              { type: 'add', text: '미래 예측: EAC = BAC / CPI, ETC = EAC - AC, VAC = BAC - EAC' }
            ],
            paper: '<b>국제 표준:</b> PMI Practice Standard for Earned Value Management (2nd) / ANSI/EIA-748 EVM Standard',
            hud: [
              { label: '일정 지수', value: 'SPI = EV / PV (≥1.0)', level: 'good' },
              { label: '원가 지수', value: 'CPI = EV / AC (≥1.0)', level: 'good' },
              { label: '완료 예측', value: 'EAC = BAC / CPI', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'in1', x: 24, y: 36, w: 215, h: 105, tone: 'blue', title: 'PV (계획가치 · Plan)', sub: '오늘까지 목표 진척 예산', badge: '예: 5.0억', badgeTone: 'blue', lines: ['• 기준선(PMB) 상 목표치', '• 일정(S) 비교 기준'] },
                { id: 'in2', x: 24, y: 162, w: 215, h: 105, tone: 'green', pulse: true, title: 'EV (획득가치 · Earned)', sub: '실제 완료 작업의 가치', badge: '예: 4.0억', badgeTone: 'green', lines: ['• 모든 공식의 주인공(앞/분자)', '• 실제 진척률 × 총예산(BAC)'] },
                { id: 'in3', x: 24, y: 288, w: 215, h: 105, tone: 'red', title: 'AC (실제원가 · Actual)', sub: '오늘까지 실제 지출 비용', badge: '예: 5.0억', badgeTone: 'red', lines: ['• 인건비·장비비 실제 집행', '• 원가(C) 비교 기준'] },
                { id: 'mid', x: 278, y: 50, w: 238, h: 330, tone: 'violet', pulse: true, title: 'EVM 성과 진단 엔진', sub: '현재 일정 · 원가 동시 판정', badge: 'DIAGNOSIS', badgeTone: 'violet', lines: ['• SV = EV - PV = -1.0억 (지연)', '• SPI = EV / PV = 0.80 (<1 경고)', '────────────────────', '• CV = EV - AC = -1.0억 (초과)', '• CPI = EV / AC = 0.80 (<1 경고)', '────────────────────', '• 4사분면 신호등 즉시 판별'] },
                { id: 'out', x: 554, y: 50, w: 236, h: 330, tone: 'amber', title: '미래 원가 예측 (Forecast)', sub: 'BAC = 10억 기준 최종 예측', badge: 'FORECAST', badgeTone: 'amber', lines: ['• EAC = BAC / CPI', '  = 10 / 0.8 = 12.5억 예상', '• ETC = EAC - AC = 7.5억 추가', '• VAC = BAC - EAC = -2.5억', '• TCPI = (BAC-EV)/(BAC-AC)', '  = 6 / 5 = 1.20 (20% 효율↑ 필수)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 239 88 L 278 140', style: 'normal' },
                { id: 'w2', d: 'M 239 214 L 278 214', style: 'ok' },
                { id: 'w3', d: 'M 239 340 L 278 288', style: 'bad' },
                { id: 'w4', d: 'M 516 214 L 554 214', style: 'warn', label: '예측', labelX: 535, labelY: 198 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: '리스크 관리 프로세스와 4대 대응전략',
            badge: '리스크 통제',
            badgeTone: 'amber',
            title: '리스크는 터진 뒤 수습하는 "이슈(Issue)"가 아니라, 터지기 전에 확률과 영향도를 낮추는 사전 방어입니다',
            body: '<p>프로젝트에서 이미 발생한 문제는 <b>이슈(Issue)</b>이고, 아직 일어나지 않았지만 발생 시 목표에 영향을 주는 불확실한 사건이 <span class="term">리스크(Risk)</span>입니다. 리스크 관리는 <b>식별(리스크 등록부) → 정성적 분석(발생확률×영향도 매트릭스) → 정량적 분석(몬테카를로·EMV 의사결정나무) → 대응 계획 → 감시</b> 순으로 진행됩니다.</p><p>부정적 리스크(위협)에 대한 4대 대응 전략은 <b>① 회피(Avoid: 원인 자체 제거) ② 전가(Transfer: 보험·외주 계약으로 제3자 이전) ③ 완화(Mitigate: 발생확률/영향도 축소) ④ 수용(Accept: 비상예비비 확보 또는 감수)</b>(+ 상위 에스컬레이션)입니다. 반대로 긍정적 리스크(기회)에는 <b>활용(Exploit)·공유(Share)·증대(Enhance)·수용</b> 4전략을 대응시켜 표로 작성하면 완벽합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '예비비 2종 구분: 우발사태 예비비 vs 관리 예비비',
              text: '식별된 리스크(Known-Unknowns)를 위해 PM 권한으로 쓰는 돈이 <b>우발사태 예비비(Contingency Reserve · 원가 기준선 포함)</b>이고, 미식별 리스크(Unknown-Unknowns)를 위해 경영진 승인으로 쓰는 돈이 <b>관리 예비비(Management Reserve · 기준선 외)</b>입니다.'
            },
            glossary: [
              {
                term: '위협 4대 전략 (회피 · 전가 · 완화 · 수용)',
                easy: '위험 요소를 아예 안 쓰거나(회피), 보험·협력사에 넘기거나(전가), 백업/테스트로 줄이거나(완화), 비용 대비 효과상 그냥 감수(수용)하는 4가지 대응입니다.',
                analogy: '태풍 예보 시 여행 취소(회피), 여행자보험 가입(전가), 우비·우산 준비(완화), 비 맞고 일정 진행(수용)하는 선택과 같습니다.',
                examTip: 'EMV(기대화폐가치) = 발생확률 × 영향금액. 정량적 리스크 분석과 의사결정나무 계산에 활용됩니다.'
              },
              {
                term: '리스크 등록부 (Risk Register)',
                easy: '식별된 모든 리스크의 원인, 확률, 영향도, 등급, 담당자(Risk Owner), 대응 계획, 우발 대응(Fallback Plan)을 실시간 추적하는 핵심 산출물입니다.',
                analogy: '병원 응급실의 중증도 분류표(트리아지)처럼 위험도가 높은 항목부터 담당 의사와 처치법을 지정해 두는 관리 대장입니다.',
                examTip: '2차 리스크(대응으로 새로 생긴 위험)와 잔여 리스크(대응 후 남은 위험)까지 모니터링한다는 문장을 넣으면 기술사 수준입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '부정적 리스크(위협) 4전략: 회피(Avoid) · 전가(Transfer) · 완화(Mitigate) · 수용(Accept)' },
              { type: 'add', text: '긍정적 리스크(기회) 4전략: 활용(Exploit) · 공유(Share) · 증대(Enhance) · 수용(Accept)' },
              { type: 'add', text: '예비비 구분: 우발사태 예비비(Known-Unknown, PM) vs 관리 예비비(Unknown-Unknown, 경영진)' }
            ],
            paper: '<b>국제 표준:</b> ISO 31000 (Risk Management Guidelines) / PMBOK Uncertainty Performance Domain',
            hud: [
              { label: '위협 대응', value: '회피·전가·완화·수용', level: 'warn' },
              { label: '기회 대응', value: '활용·공유·증대·수용', level: 'good' },
              { label: '정량 분석', value: 'EMV · 몬테카를로 시뮬레이션', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'tl', x: 24, y: 38, w: 365, h: 165, tone: 'red', pulse: true, title: '회피 (Avoid) — 확률↑ · 영향↑', sub: '위험 원인 자체를 설계에서 제거', badge: 'CRITICAL', badgeTone: 'red', lines: ['• 검증 안 된 신기술 배제, 검증 스택 채택', '• 고위험 범위 축소 또는 일정 연장', '• 기회 대칭: 활용(Exploit — 확실히 쟁취)'] },
                { id: 'tr', x: 425, y: 38, w: 365, h: 165, tone: 'amber', title: '전가 (Transfer) — 확률↓ · 영향↑', sub: '재무적 충격을 제3자에게 이전', badge: 'HIGH IMPACT', badgeTone: 'amber', lines: ['• 사이버 보험 · 손해배상 보증 가입', '• 고정가(FFP) 외주 계약 · SLA 위약금', '• 기회 대칭: 공유(Share — 합작·파트너십)'] },
                { id: 'bl', x: 24, y: 228, w: 365, h: 165, tone: 'blue', title: '완화 (Mitigate) — 확률↑ · 영향↓', sub: '발생 확률이나 피해 규모를 사전 축소', badge: 'PREVENT', badgeTone: 'blue', lines: ['• 프로토타입 검증 · 이중화(HA) · 테스트 강화', '• 전문 인력 사전 투입 · 단계적 전환(Canary)', '• 기회 대칭: 증대(Enhance — 확률/효과 극대화)'] },
                { id: 'br', x: 425, y: 228, w: 365, h: 165, tone: 'green', title: '수용 (Accept) — 확률↓ · 영향↓', sub: '대응 비용 > 피해일 때 감수', badge: 'LOW RISK', badgeTone: 'green', lines: ['• 적극적 수용: 우발사태 예비비(Contingency) 확보', '• 소극적 수용: 발생 시 별도 대응 없이 사후 처리', '• 감시: 트리거(조기경보) 발생 여부 추적'] }
              ],
              wires: [
                { id: 'w1', d: 'M 389 120 L 425 120', style: 'bad' },
                { id: 'w2', d: 'M 206 203 L 206 228', style: 'normal' },
                { id: 'w3', d: 'M 389 310 L 425 310', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-3-3-cmmi-spice-6sigma',
        unit: '3-3',
        title: 'SW 품질관리: CMMI · SPICE(ISO 15504) · 6시그마',
        subtitle: '개인 영웅에 의존하는 조직에서 예측 가능하고 지속 개선하는 고성숙도 SW 조직으로의 도약',
        tags: [
          { text: '품질 성숙도', tone: 'mint' },
          { text: 'CMMI · SPICE', tone: 'blue' }
        ],
        goals: [
          'CMMI 성숙도 5단계(초기·관리·정의·정량적 관리·최적화)와 단계적 vs 연속적 표현 비교',
          'SPICE(ISO/IEC 15504 → 33000)의 2차원 구조(프로세스 차원 × 능력 수준 0~5) 이해',
          '6시그마(DMAIC / DFSS) 통계적 품질혁신과 QA(프로세스 보증) vs QC(산출물 통제) 차이 파악'
        ],
        legend: [
          { kind: 'data', label: '성숙도 단계 상승' },
          { kind: 'ok', label: '정량적 통제 · 최적화' },
          { kind: 'meta', label: '품질 보증(QA/QC)' }
        ],
        steps: [
          {
            short: 'CMMI 5단계 & SPICE(ISO 33000)',
            badge: '성숙도 모델',
            badgeTone: 'blue',
            title: '"좋은 프로세스가 좋은 제품을 만든다" — CMMI 1~5단계로 조직의 개발 역량을 객관화합니다',
            body: '<p>스타 개발자 한 명이 퇴사하면 프로젝트가 망하는 조직은 성숙도 1단계입니다. 미국 카네기멜론대 SEI가 만든 <span class="term">CMMI(Capability Maturity Model Integration)</span>는 조직의 SW/시스템 개발 프로세스 성숙도를 <b>1. 초기(Initial: 영웅 의존) → 2. 관리(Managed: 프로젝트별 관리) → 3. 정의(Defined: 조직 표준 프로세스) → 4. 정량적 관리(Quantitatively Managed: 통계적 예측) → 5. 최적화(Optimizing: 지속적 혁신)</b> 5단계로 평가합니다.</p><p>유럽 중심의 국제표준인 <span class="term">SPICE(ISO/IEC 15504, 현 ISO/IEC 33000 시리즈)</span>는 조직 전체 등급을 매기는 대신 개별 프로세스마다 <b>능력 수준 0~5(불완전→수행→관리→확립→예측→최적화)</b>를 평가하는 2차원 구조이며, 자동차 전장 SW 표준인 <b>Automotive SPICE(A-SPICE)</b>로 현업에서 폭넓게 쓰입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'CMMI 2단계 vs 3단계 핵심 구분 (단골 질문!)',
              text: '<b>2단계(관리)</b>는 "프로젝트 단위"로 일정·예산이 관리되지만 팀마다 방식이 제각각입니다. <b>3단계(정의)</b>가 되어야 비로소 "전사 표준 프로세스"가 확립되어 누구나 표준대로 일하고 테일러링할 수 있습니다.'
            },
            glossary: [
              {
                term: 'CMMI 5단계 (초·관·정·정·최)',
                easy: '조직의 SW 개발 역량을 초기(1)→관리(2)→정의(3)→정량적 관리(4)→최적화(5) 5단계로 진단·개선하는 글로벌 표준 모델입니다.',
                analogy: '식당이 주방장 기분대로 요리(1) → 지점별 레시피(2) → 본사 표준 매뉴얼(3) → 온도·그램 계량 통계 관리(4) → 데이터 기반 신메뉴 자동 혁신(5)으로 크는 과정입니다.',
                examTip: 'CMMI 2.0(3.0)에서는 조직 전체를 평가하는 "단계적(Staged: 1~5)"과 특정 프로세스 영역을 평가하는 "연속적(Continuous: 0~5)"을 통합 개선했습니다.'
              },
              {
                term: 'SPICE (ISO/IEC 15504 → 33000)',
                easy: '소프트웨어 프로세스 평가 국제표준으로, 프로세스 차원(5개 범주)과 능력 수준(0~5단계) 2차원 매트릭스로 개별 프로세스 역량을 정밀 측정합니다.',
                analogy: '종합 성적 한 글자(CMMI 단계적) 대신 국어·영어·수학 과목별 등급표(0~5)를 각각 산출하는 정밀 성적표입니다.',
                examTip: '자동차 자율주행/전장 부품사 필수 인증인 A-SPICE(Automotive SPICE)를 실무 사례로 언급하면 가산점입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'CMMI 5단계: 1.초기(혼돈) → 2.관리(프로젝트) → 3.정의(조직표준) → 4.정량적 관리(통계) → 5.최적화(혁신)' },
              { type: 'add', text: 'SPICE(ISO 15504/33000): 프로세스 차원 × 능력수준(0~5) 2차원 평가, A-SPICE 확장' }
            ],
            paper: '<b>국제 표준:</b> ISACA CMMI V2.0/V3.0 Model / ISO/IEC 33000 Family (구 ISO/IEC 15504 SPICE)',
            hud: [
              { label: 'CMMI 5단계', value: '초·관·정·정·최 (1~5)', level: 'good' },
              { label: 'SPICE 수준', value: '능력수준 0~5 (2차원)', level: 'good' },
              { label: '산업 표준', value: 'A-SPICE (자동차 SW)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 286, w: 138, h: 108, tone: 'red', title: 'Lv 1. 초기', sub: 'Initial (Ad-hoc)', badge: 'CHAOS', badgeTone: 'red', lines: ['• 무질서·영웅의존', '• 결과 예측 불가'] },
                { id: 'm2', x: 180, y: 230, w: 138, h: 164, tone: 'amber', title: 'Lv 2. 관리', sub: 'Managed', badge: 'PROJECT', badgeTone: 'amber', lines: ['• 프로젝트별 계획', '• 일정·비용 추적', '• 성공 경험 반복'] },
                { id: 'm3', x: 336, y: 168, w: 142, h: 226, tone: 'blue', title: 'Lv 3. 정의', sub: 'Defined', badge: 'ORG STD', badgeTone: 'blue', lines: ['• 조직 표준 확립', '• 프로젝트 맞춤화', '• 사전 예방 관리', '• 교육/자산 공유'] },
                { id: 'm4', x: 496, y: 104, w: 142, h: 290, tone: 'violet', pulse: true, title: 'Lv 4. 정량관리', sub: 'Quant. Managed', badge: 'STATS', badgeTone: 'violet', lines: ['• 통계적 공정통제', '• 결함률/생산성', '  정량 지표 예측', '• 편차 원인 분석', '• 6시그마 연계'] },
                { id: 'm5', x: 656, y: 38, w: 134, h: 356, tone: 'green', pulse: true, title: 'Lv 5. 최적화', sub: 'Optimizing', badge: 'INNOVATE', badgeTone: 'green', lines: ['• 지속적 프로세스', '  혁신 및 고도화', '• 근본원인 제거', '• 신기술 자동 도입', '• 최고 성숙도'] }
              ],
              wires: [
                { id: 'w1', d: 'M 162 325 L 180 310', style: 'warn' },
                { id: 'w2', d: 'M 318 265 L 336 250', style: 'normal' },
                { id: 'w3', d: 'M 478 205 L 496 190', style: 'ok' },
                { id: 'w4', d: 'M 638 145 L 656 130', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '6시그마(DMAIC)와 QA vs QC',
            badge: '통계적 품질',
            badgeTone: 'green',
            title: '6시그마는 100만 번 중 결함 3.4개 이하를 목표로 DMAIC 데이터 루프를 돌립니다',
            body: '<p><span class="term">6시그마(Six Sigma)</span>는 모토로라와 GE가 확립한 통계 기반 품질 혁신 방법론으로, 100만 개 기회당 결함 수(DPMO)를 <b>3.4개 이하(99.99966% 무결함)</b>로 줄이는 것을 목표로 합니다. 기존 프로세스 개선에는 <b>DMAIC(정의 Define → 측정 Measure → 분석 Analyze → 개선 Improve → 통제 Control)</b>를, 신제품·신규 프로세스 설계에는 <b>DFSS(DMADV)</b>를 적용합니다.</p><p>또한 품질관리의 기본인 <span class="term">QA(품질보증)</span>와 <span class="term">QC(품질통제)</span>를 명확히 구분해야 합니다. QA는 결함이 애초에 생기지 않도록 <b>프로세스 자체를 개선·감사(사전 예방)</b>하는 활동이고, QC는 완성된 산출물·코드를 <b>검사·테스트하여 결함을 걸러내는(사후 탐지)</b> 활동입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '품질비용(COQ) 원리: 예방비용을 1원 쓰면 실패비용 100원을 아낀다',
              text: '품질비용(Cost of Quality) = <b>적합비용</b>(예방비용 + 평가비용) + <b>부적합비용</b>(내부실패 + 외부실패). 교육·인스펙션(예방)에 투자할수록 고객 장애·소송(외부실패)이 기하급수적으로 줄어듭니다.'
            },
            glossary: [
              {
                term: 'DMAIC (6시그마 5단계 개선 루프)',
                easy: '고객 핵심요구(CTQ)를 정의(D)하고, 현수준을 데이터로 측정(M), 근본원인을 통계 분석(A), 프로세스를 개선(I), 재발 않게 표준 통제(C)하는 절차입니다.',
                analogy: '건강검진(M)으로 혈압 원인을 찾고(A), 식단·운동을 고친 뒤(I), 매일 혈압계로 유지 관리(C)하는 과학적 건강 혁신입니다.',
                examTip: '기존 프로세스 개선은 DMAIC, 신규 설계는 DMADV(DFSS)이며, 6시그마는 1.5σ 치우침을 가정할 때 3.4 DPMO입니다.'
              },
              {
                term: 'QA (품질보증) vs QC (품질통제)',
                easy: 'QA는 "프로세스 중심 · 사전 예방" 활동(표준·감사·교육)이고, QC는 "산출물 중심 · 사후 탐지" 활동(코드리뷰·테스트·검수)입니다.',
                analogy: '위생적인 조리 매뉴얼과 주방 동선을 만드는 것이 QA, 완성된 음식에 머리카락이나 간을 맛봐 불량을 걸러내는 것이 QC입니다.',
                examTip: 'QA는 프로세스 개선(Preventive), QC는 결함 발견(Detective)이라는 대조를 표 1행에 넣으면 깔끔합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '6시그마: 3.4 DPMO 목표, DMAIC(기존 개선) & DMADV/DFSS(신규 설계)' },
              { type: 'add', text: '품질활동 구분: QA(프로세스·예방) vs QC(산출물·탐지) + 품질비용(COQ) 최적화' }
            ],
            paper: '<b>핵심 참고:</b> Philip Crosby / Joseph Juran (Cost of Quality) / ISO 13053 (Quantitative methods in process improvement — Six Sigma)',
            hud: [
              { label: '6시그마 목표', value: '3.4 DPMO (99.99966%)', level: 'good' },
              { label: '개선 절차', value: 'D-M-A-I-C 순환', level: 'good' },
              { label: 'QA vs QC', value: '프로세스 예방 vs 산출물 탐지', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'd', x: 24, y: 50, w: 136, h: 180, tone: 'blue', title: '1. Define', sub: '문제 · CTQ 정의', badge: 'D', badgeTone: 'blue', lines: ['• 고객 핵심품질', '  (CTQ) 식별', '• 범위·목표 설정'] },
                { id: 'm', x: 180, y: 50, w: 136, h: 180, tone: 'violet', title: '2. Measure', sub: '현 수준 계량 측정', badge: 'M', badgeTone: 'violet', lines: ['• 데이터 수집계획', '• 현재 시그마 수준', '  (DPMO) 산출'] },
                { id: 'a', x: 336, y: 50, w: 138, h: 180, tone: 'amber', pulse: true, title: '3. Analyze', sub: '근본 원인 통계분석', badge: 'A', badgeTone: 'amber', lines: ['• 특성요인도(어골)', '• 파레토 · 회귀분석', '• 핵심인자(Vital Few)'] },
                { id: 'i', x: 494, y: 50, w: 138, h: 180, tone: 'green', title: '4. Improve', sub: '최적 개선안 도출', badge: 'I', badgeTone: 'green', lines: ['• 실험계획법(DOE)', '• 프로세스 재설계', '• 파일럿 효과 검증'] },
                { id: 'c', x: 652, y: 50, w: 138, h: 180, tone: 'green', title: '5. Control', sub: '표준화 · 지속 통제', badge: 'C', badgeTone: 'green', lines: ['• 관리도(SPC) 감시', '• 표준 문서화 정착', '• 결함 재발 원천차단'] },
                { id: 'bot', x: 24, y: 266, w: 766, h: 126, tone: 'sand', title: 'QA (품질보증: 프로세스·사전예방)  +  QC (품질통제: 산출물·결함탐지)  →  품질비용(COQ) 최소화', sub: '적합비용(예방 + 평가)에 선투자하여 부적합비용(내부 재작업 + 외부 장애/클레임)을 획기적으로 절감', badge: 'COQ & QA/QC', badgeTone: 'amber', lines: ['• 예방비용(교육·표준화·QA) 1원 투자 > 외부실패비용(장애 배상·신뢰 추락) 100원 절감 효과'] }
              ],
              wires: [
                { id: 'w1', d: 'M 160 140 L 180 140', style: 'normal' },
                { id: 'w2', d: 'M 316 140 L 336 140', style: 'warn' },
                { id: 'w3', d: 'M 474 140 L 494 140', style: 'ok' },
                { id: 'w4', d: 'M 632 140 L 652 140', style: 'ok' },
                { id: 'w5', d: 'M 407 230 L 407 266', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 1, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 1, speed: 0.44 },
                { wire: 'w4', kind: 'ok', count: 1, speed: 0.46 },
                { wire: 'w5', kind: 'meta', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-3-4-is-audit-pmo',
        unit: '3-4',
        title: '정보시스템 감리 & PMO(프로젝트 관리조직) 역할',
        subtitle: '제3자 독립 검증(감리)과 발주자 대리 상시 관리(PMO)의 법적 근거·수행 절차·차이점 완벽 정리',
        tags: [
          { text: '감리 · PMO', tone: 'violet' },
          { text: '전자정부법', tone: 'sand' }
        ],
        goals: [
          '전자정부법 기반 정보시스템 의무 감리 대상 기준(5억 이상 대국민·데이터베이스 구축 등) 파악',
          '감리 3단계(요구정의·설계·종료) 점검 프레임워크(사업관리·응용·DB·시스템/보안) 이해',
          'PMO 3대 유형(지원형·통제형·지시형) 및 감리 vs PMO의 명확한 역할·책임 비교 습득'
        ],
        legend: [
          { kind: 'data', label: '발주자·사업자 사업 수행' },
          { kind: 'meta', label: 'PMO 상시 관리 지원' },
          { kind: 'warn', label: '감리 제3자 독립 점검' }
        ],
        steps: [
          {
            short: '정보시스템 감리 제도와 3단계 점검',
            badge: '감리 체계',
            badgeTone: 'violet',
            title: '감리는 발주자·사업자로부터 독립된 제3자가 프로젝트의 위험과 품질을 객관 점검하는 안전장치입니다',
            body: '<p><span class="term">정보시스템 감리</span>(전자정부법 제57조)는 정보시스템 구축 사업의 효율성을 높이고 안전성을 확보하기 위해, <b>발주기관과 사업자(SI)로부터 독립된 제3자(감리법인)</b>가 사업의 각 단계에서 문제점을 종합 점검하고 개선을 권고하는 제도입니다.</p><p>공공 대국민 서비스나 DB 구축·연계 사업 중 <b>사업비 5억 원 이상</b>(단순 HW 구매 제외)은 의무 감리 대상입니다. 통상 <b>3단계 감리(요구정의 → 설계 → 종료)</b>(단, 20억 미만·6개월 미만 소규모는 2단계)로 수행하며, 감리 점검 프레임워크는 <b>감리 시점 × 감리 영역(사업관리·품질보증 / 응용시스템 / 데이터베이스 / 시스템 아키텍처·보안) × 검토기준(효율성·안전성·준거성 등)</b> 3차원 구조로 구성됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '정보관리기술사와 감리의 연결고리',
              text: '정보관리기술사를 취득하면 공공 정보시스템 감리의 최고 책임자인 <b>수석감리원</b> 자격을 획득할 수 있습니다. 그래서 감리 기준·시정조치 확인·윤리(독립성)는 필기와 2차 면접 모두 단골 출제입니다.'
            },
            glossary: [
              {
                term: '감리 3단계 (요구정의 · 설계 · 종료)',
                easy: '프로젝트 초기에 요구사항 누락을 잡고(요구정의), 코딩 전 설계 결함을 막고(설계), 오픈 전 성능·보안·테스트를 최종 검증(종료)하는 3회 점검 체계입니다.',
                analogy: '건물을 지을 때 기초공사 전 설계심사, 골조 완성 시 중간검사, 입주 전 최종 준공검사를 받는 건축 감리와 같습니다.',
                examTip: '감리 절차: 예비조사 → 감리계획 → 착수회의 → 현장감리 → 감리보고서(안) → 종료회의 → 최종보고서 → 시정조치 확인.'
              },
              {
                term: '시정조치 확인 (Follow-up Audit)',
                easy: '감리보고서에서 지적된 필수 개선 권고 사항을 사업자가 실제로 올바르게 수정했는지 감리법인이 재검증해 확인서를 발급하는 마무리 단계입니다.',
                analogy: '소방 점검에서 지적된 소화기 불량을 교체한 뒤, 소방관이 다시 와서 진짜 교체됐는지 확인 도장을 찍어주는 절차입니다.',
                examTip: '지적 사항은 중요도에 따라 "필수 개선 권고(반드시 시정)"와 "선택 권고"로 나누어 관리합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '의무 감리 기준: 전자정부법 제57조 (대국민·DB·연계 등 5억 원 이상 구축 사업)' },
              { type: 'add', text: '감리 영역 4축: 사업관리·품질 / 응용시스템 / 데이터베이스 / 시스템 아키텍처·보안' }
            ],
            paper: '<b>법령 기준:</b> 전자정부법 제57조~제60조 / 행정안전부 고시 「정보시스템 감리기준」 (NIA 감리점검 가이드)',
            hud: [
              { label: '핵심 원칙', value: '제3자 독립성 · 객관성', level: 'good' },
              { label: '의무 대상', value: '5억 원↑ 공공 구축사업', level: 'neutral' },
              { label: '점검 단계', value: '요구정의 · 설계 · 종료 (3단계)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'own', x: 24, y: 40, w: 225, h: 145, tone: 'blue', title: '발주기관 (Client)', sub: '사업 목표 · 예산 · 검수', badge: 'ORDER', badgeTone: 'blue', lines: ['• 요구사항 제시 및 예산 집행', '• 감리법인 별도 분리 발주', '• 감리 결과 기반 시정 지시'] },
                { id: 'si', x: 565, y: 40, w: 225, h: 145, tone: 'amber', title: '구축 사업자 (SI)', sub: '분석 · 설계 · 개발 · 테스트', badge: 'BUILD', badgeTone: 'amber', lines: ['• 계약 과업 및 산출물 구현', '• 현장감리 자료 제출·인터뷰', '• 지적사항 시정조치 수행'] },
                { id: 'aud', x: 280, y: 40, w: 254, h: 145, tone: 'violet', pulse: true, title: '정보시스템 감리법인', sub: '제3자 독립 검증 (수석감리원)', badge: 'INDEPENDENT', badgeTone: 'violet', lines: ['• 이해충돌 금지 (완전 독립)', '• 3단계(요구·설계·종료) 점검', '• 감리보고서 + 시정조치 확인'] },
                { id: 'fw', x: 24, y: 222, w: 766, h: 170, tone: 'green', title: '감리 점검 4대 핵심 영역 & 8단계 수행 절차', sub: '예비조사 → 계획 → 착수회의 → 현장감리 → 보고서(안) → 종료회의 → 최종보고 → 시정조치 확인', badge: 'FRAMEWORK', badgeTone: 'green', lines: ['• [1. 사업관리/품질] 일정(EVM)·범위·형상·위험관리   • [2. 응용시스템] 요구반영·기능·UI·테스트 적정성', '• [3. 데이터베이스] 표준화·정규화·무결성·데이터이행  • [4. 아키텍처/보안] 성능·가용성·시큐어코딩·개인정보보호'] }
              ],
              wires: [
                { id: 'w1', d: 'M 249 112 L 280 112', style: 'normal', label: '위탁', labelX: 264, labelY: 98 },
                { id: 'w2', d: 'M 534 112 L 565 112', style: 'warn', label: '점검', labelX: 550, labelY: 98 },
                { id: 'w3', d: 'M 407 185 L 407 222', style: 'ok', label: '4대 영역 적용', labelX: 454, labelY: 208 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'PMO 유형과 감리 vs PMO 완벽 비교',
            badge: 'PMO 거버넌스',
            badgeTone: 'blue',
            title: '감리가 특정 시점의 "건강검진 의사"라면, PMO는 발주자 곁에서 매일 관리하는 "전담 주치의"입니다',
            body: '<p>대규모 공공·금융 차세대 프로젝트는 발주기관 담당자가 수백 명의 SI 개발자를 직접 통제하기 어렵습니다. 이를 전문적으로 대행·지원하는 조직이 <span class="term">PMO(Project Management Office)</span>입니다. 전자정부법상 외부 전문기업이 발주자를 대리해 상주 관리하는 <b>전자정부사업관리 위탁(외부 PMO)</b> 제도가 활성화되어 있습니다.</p><p>PMO는 통제 강도에 따라 <b>① 지원형(Supportive: 템플릿·교육·모범사례 제공) ② 통제형(Controlling: 표준 방법론·거버넌스 준수 강제) ③ 지시형(Directive: PM을 직접 파견해 프로젝트 직접 지휘)</b> 3유형으로 나뉩니다. 시험에서는 반드시 <b>감리(독립적 제3자 · 단계별 비상주 점검 · 권고) vs PMO(발주자 대리 · 전 기간 상주 · 직접 관리/지원)</b>를 비교표로 정리해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: 동일 사업에서 PMO 법인과 감리 법인은 겸업 불가!',
              text: 'PMO는 발주자 편에서 프로젝트를 직접 관리·수행하는 당사자이므로, 제3자 객관성을 지켜야 하는 감리 업무를 같은 사업에서 동시에 수행할 수 없습니다(이해상충 금지 원칙).'
            },
            glossary: [
              {
                term: 'PMO 3대 유형 (지원형 · 통제형 · 지시형)',
                easy: '프로젝트에 대한 통제 권한이 낮은 순으로 지원형(조언·문서), 통제형(표준 준수 감시), 지시형(직접 PM 지휘)으로 구분하는 PMI 분류입니다.',
                analogy: '학교에서 학습 자료만 주는 도서관(지원형), 학칙·출결을 점검하는 교무실(통제형), 직접 수업을 이끄는 담임교사(지시형)의 차이입니다.',
                examTip: '공공 외부 PMO 도입 시 발주기관의 책임 회피 방지와 SI 사업자와의 명확한 R&R(역할과 책임) 정의가 핵심 성공 요인입니다.'
              },
              {
                term: '감리 vs PMO 핵심 차이',
                easy: '감리는 "독립된 제3자가 단계별 시점에 사후/중간 점검", PMO는 "발주자 대리인이 착수부터 종료까지 상주하며 사전 예방·상시 관리"하는 차이입니다.',
                analogy: '감리는 분기별 외부 회계감사, PMO는 회사 내부에서 매일 장부와 현금을 관리하는 CFO·재무팀입니다.',
                examTip: '표 컬럼: [구분 | 목적 | 위치/독립성 | 수행시기 | 권한/책임] 5행으로 비교하면 완벽한 10점/25점 핵심표가 됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'PMO 3유형: 지원형(낮은 통제) · 통제형(중간 통제) · 지시형(높은 통제/직접 관리)' },
              { type: 'add', text: '감리(제3자·비상주·단계점검·권고) vs PMO(발주자측·상주·전주기·직접관리) 비교 체계화' }
            ],
            paper: '<b>법령/표준:</b> 전자정부법 제64조의2 (전자정부사업관리의 위탁 · PMO) / PMI PMBOK PMO Classification',
            hud: [
              { label: 'PMO 역할', value: '발주자 대리 · 전주기 상주', level: 'good' },
              { label: '감리 역할', value: '제3자 독립 · 단계별 점검', level: 'good' },
              { label: '필수 원칙', value: '동일 사업 겸업 금지(독립성)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'pmo', x: 24, y: 38, w: 358, h: 235, tone: 'blue', pulse: true, title: 'PMO (프로젝트 관리조직)', sub: '발주자 대리 · 상시 예방 관리', badge: 'CONTINUOUS', badgeTone: 'blue', lines: ['• 위치: 발주기관 측(내부 또는 외부 위탁)', '• 시기: 착수~종료 전 기간 상주 관리', '• 성격: 사전 예방 · 이슈/일정/범위 직접 통제', '• 3유형: 지원형 · 통제형 · 지시형', '• 책임: 사업 목표 달성 공동 책임'] },
                { id: 'aud', x: 432, y: 38, w: 358, h: 235, tone: 'violet', title: '정보시스템 감리 (IS Audit)', sub: '제3자 독립 · 단계별 객관 진단', badge: 'MILESTONE', badgeTone: 'violet', lines: ['• 위치: 발주자·사업자 모두와 독립된 제3자', '• 시기: 요구정의·설계·종료 시점 비상주 점검', '• 성격: 객관적 진단 · 부적합 시정 권고', '• 근거: 전자정부법 제57조 (5억↑ 의무)', '• 책임: 공정한 점검·보고(구축 직접개입 X)'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'green', title: '상호보완 시너지: PMO(상시 예방·관리) + 감리(독립적 객관 검증) 이중 안전망', sub: '전자정부법상 동일 사업에서 PMO와 감리는 별도 법인으로 분리 발주하여 견제와 균형(Check & Balance) 확보', badge: 'SYNERGY', badgeTone: 'green', lines: ['• PMO가 만든 관리 산출물(WBS·EVM·RTM)을 감리가 제3자 시각으로 객관 검증할 때 대형 사업 실패율 최소화'] }
              ],
              wires: [
                { id: 'w1', d: 'M 203 273 L 203 298', style: 'normal' },
                { id: 'w2', d: 'M 611 273 L 611 298', style: 'ok' },
                { id: 'w3', d: 'M 382 155 L 432 155', style: 'warn', label: '견제·분리', labelX: 407, labelY: 140 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      }
    ]
  }
];
