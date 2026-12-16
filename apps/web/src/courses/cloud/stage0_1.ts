import type { CourseModule } from '@diagram-hub/shared';

export const cloudStage0_1: CourseModule[] = [
  {
    id: 'cld-m0',
    code: 'Stage 0',
    title: '워밍업 · 클라우드 아키텍처의 첫걸음',
    color: '#059669',
    lessons: [
      {
        id: 'cld-0-1-shared-resp',
        unit: '0-1',
        title: '온프레미스 vs IaaS · PaaS · SaaS · Serverless 책임 공유 모델',
        subtitle: '직접 서버실을 짓는 것과 클라우드를 빌려 쓰는 것의 결정적 차이와 보안 책임 경계',
        tags: [
          { text: '클라우드 기초', tone: 'mint' },
          { text: '책임 공유', tone: 'sand' }
        ],
        goals: [
          '온프레미스부터 IaaS·PaaS·Serverless·SaaS까지 관리 범위가 어떻게 줄어드는지 구분',
          '클라우드 사업자(Security OF the Cloud)와 고객(Security IN the Cloud)의 보안 책임 경계 파악',
          '서비스 성장 단계에 맞는 컴퓨팅 추상화 수준 선택 기준 이해'
        ],
        legend: [
          { kind: 'data', label: '고객 직접 관리 영역' },
          { kind: 'ok', label: '클라우드 사업자 관리' },
          { kind: 'warn', label: '책임 경계 · 주의 구간' }
        ],
        steps: [
          {
            short: '피자 비유로 보는 4단계 모델',
            badge: 'FOUNDATION',
            badgeTone: 'green',
            title: '추상화가 올라갈수록 인프라 관리 부담은 줄고, 비즈니스 코드에 집중할 수 있습니다',
            body: '<p>직접 서버를 구매해 전산실에 꽂는 <span class="term">온프레미스(On-Premise)</span>는 하드웨어·전기·냉방까지 모두 책임져야 합니다. 반면 클라우드는 <span class="term">IaaS</span>(가상머신 대여) → <span class="term">PaaS</span>(앱 실행 플랫폼) → <span class="term">Serverless</span>(함수 단위 실행) → <span class="term">SaaS</span>(완성 소프트웨어) 순으로 인프라 운영을 클라우드 사업자에게 위임합니다.</p><p>단, 추상화가 높아질수록 <b>세부 커스터마이징 자유도는 줄어들고 벤더 종속성(Lock-in)</b>이 커지는 트레이드오프가 존재합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 피자 먹기 4단계',
              text: '온프레미스는 밀가루 반죽부터 화덕 설치까지 집에서 다 하는 것, IaaS는 주방과 오븐(VM)만 빌리는 것, PaaS는 반조리 피자를 배달받는 것, SaaS는 피자 가게에서 바로 먹는 것과 같습니다.'
            },
            changes: [
              { type: 'add', text: '물리 서버·네트워크·스토리지 관리 책임을 클라우드로 이전' },
              { type: 'mod', text: '초기 설비 투자(CapEx)에서 사용량 기반 운영비(OpEx)로 전환' }
            ],
            paper: '<b>참고 표준:</b> NIST SP 800-145 (2011), <i>The NIST Definition of Cloud Computing</i>',
            hud: [
              { label: '온프레미스', value: '자유도 100% / 관리 100%', level: 'warn' },
              { label: 'IaaS / PaaS', value: '균형형 인프라 위임', level: 'good' },
              { label: 'Serverless', value: '요청당 과금 · 코드 집중', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'onprem',
                  x: 24,
                  y: 62,
                  w: 174,
                  h: 300,
                  tone: 'amber',
                  title: 'On-Premise',
                  sub: '자체 전산실 운영',
                  badge: '100% 고객',
                  badgeTone: 'amber',
                  lines: [
                    '• 앱 코드 & 데이터',
                    '• 런타임 & OS 패치',
                    '• 가상화 하이퍼바이저',
                    '• 물리 서버 & 스토리지',
                    '• 전원 · 냉방 · 물리보안'
                  ]
                },
                {
                  id: 'iaas',
                  x: 222,
                  y: 62,
                  w: 174,
                  h: 300,
                  tone: 'blue',
                  title: 'IaaS (EC2 / OCI)',
                  sub: '가상머신 · 네트워크 대여',
                  badge: 'OS부터 고객',
                  badgeTone: 'blue',
                  lines: [
                    '• [고객] 앱 · 데이터',
                    '• [고객] OS 패치 · 방화벽',
                    '• ── 책임 경계 ──',
                    '• [클라우드] 가상화',
                    '• [클라우드] 물리 데이터센터'
                  ]
                },
                {
                  id: 'paas',
                  x: 420,
                  y: 62,
                  w: 174,
                  h: 300,
                  tone: 'green',
                  pulse: true,
                  title: 'PaaS / Serverless',
                  sub: 'Cloud Run · Lambda · RDS',
                  badge: '코드만 집중',
                  badgeTone: 'green',
                  lines: [
                    '• [고객] 앱 코드 · 데이터',
                    '• [고객] IAM 권한 설정',
                    '• ── 책임 경계 ──',
                    '• [클라우드] 런타임 · OS',
                    '• [클라우드] 자동 스케일링'
                  ]
                },
                {
                  id: 'saas',
                  x: 618,
                  y: 62,
                  w: 174,
                  h: 300,
                  tone: 'violet',
                  title: 'SaaS',
                  sub: 'Slack · Notion · Gmail',
                  badge: '설정만 관리',
                  badgeTone: 'violet',
                  lines: [
                    '• [고객] 계정 · 데이터 권한',
                    '• ── 책임 경계 ──',
                    '• [클라우드] 앱 전체 운영',
                    '• [클라우드] 백업 · 장애복구',
                    '• [클라우드] 물리 인프라'
                  ]
                }
              ],
              wires: [
                { id: 'w1', d: 'M 198 212 L 222 212', style: 'normal' },
                { id: 'w2', d: 'M 396 212 L 420 212', style: 'ok' },
                { id: 'w3', d: 'M 594 212 L 618 212', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.35 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '책임 공유 모델 보안 함정',
            badge: 'SECURITY BOUNDARY',
            badgeTone: 'red',
            title: '클라우드를 써도 "설정 실수"로 뚫리면 100% 고객 책임입니다',
            body: '<p><span class="term">책임 공유 모델(Shared Responsibility Model)</span>에서 AWS·GCP·OCI 같은 사업자는 <b>클라우드 자체의 보안(Security OF the Cloud)</b>—데이터센터 출입 통제, 물리 서버, 하이퍼바이저—만 책임집니다.</p><p>반면 <b>클라우드 내부의 보안(Security IN the Cloud)</b>—S3 버킷 공개 여부, DB 암호화, 방화벽 포트, IAM 키 관리—은 전적으로 고객 책임입니다. 실제 대형 클라우드 유출 사고의 대다수는 해커의 초능력이 아니라 <b>퍼블릭 S3 버킷 방치나 0.0.0.0/0 포트 개방</b>에서 발생합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '흔한 실수: "AWS 쓰니까 보안은 알아서 되겠지"',
              text: '최고급 보안 아파트(클라우드)에 입주해도 집 현관문(Security Group 22/5432 포트)을 활짝 열어두면 도둑이 들어옵니다. 데이터와 접근 권한 잠금은 입주자(개발자)의 몫입니다.'
            },
            changes: [
              { type: 'add', text: '데이터 암호화 · IAM 최소 권한 · 방화벽 규칙은 고객이 직접 통제' },
              { type: 'del', text: '클라우드 도입만으로 애플리케이션 보안이 자동 보장된다는 오해 제거' }
            ],
            paper: '<b>참고 가이드:</b> AWS Shared Responsibility Model &amp; CNCF Cloud Native Security Whitepaper',
            hud: [
              { label: '사업자 책임', value: '물리 · 하이퍼바이저', level: 'good' },
              { label: '고객 책임', value: 'IAM · 방화벽 · 데이터', level: 'warn' },
              { label: '주요 사고 원인', value: '잘못된 권한 설정', level: 'bad' }
            ],
            diagram: {
              banners: [
                {
                  type: 'wall',
                  x: 410,
                  y1: 32,
                  y2: 398,
                  label: '책임 공유 경계선 (Shared Responsibility)',
                  tone: 'green'
                }
              ],
              nodes: [
                {
                  id: 'provider',
                  x: 28,
                  y: 80,
                  w: 345,
                  h: 270,
                  tone: 'green',
                  title: '클라우드 사업자 (Security OF Cloud)',
                  sub: 'AWS · GCP · Azure · OCI 담당',
                  badge: 'PROVIDER',
                  badgeTone: 'green',
                  lines: [
                    '• 데이터센터 물리 출입 · CCTV · 전원',
                    '• 물리 서버 · 디스크 폐기 · 랙 네트워크',
                    '• 하이퍼바이저 격리 패치',
                    '• 관리형 서비스(RDS/S3) 엔진 패치'
                  ]
                },
                {
                  id: 'cust_ok',
                  x: 445,
                  y: 55,
                  w: 345,
                  h: 145,
                  tone: 'blue',
                  pulse: true,
                  title: '고객 보안 영역 (Security IN Cloud)',
                  sub: '개발자 · DevOps 필수 통제 항목',
                  badge: 'CUSTOMER',
                  badgeTone: 'blue',
                  lines: [
                    '• IAM 권한 최소화 & MFA 활성화',
                    '• 저장(KMS)/전송(TLS 1.3) 암호화',
                    '• 방화벽 인바운드 화이트리스트 제한'
                  ]
                },
                {
                  id: 'cust_bad',
                  x: 445,
                  y: 228,
                  w: 345,
                  h: 145,
                  tone: 'red',
                  pulse: 'bad',
                  title: '고객 설정 실수 → 즉각 침해 사고',
                  sub: '클라우드 사업자가 막아주지 못함',
                  badge: 'BREACH RISK',
                  badgeTone: 'red',
                  lines: [
                    '• S3 버킷 Public Read 실수 개방',
                    '• GitHub에 .env 액세스 키 커밋',
                    '• DB 포트 5432를 0.0.0.0/0 오픈'
                  ]
                }
              ],
              wires: [
                { id: 'sr1', d: 'M 373 140 L 445 128', style: 'ok', label: '기반 제공', labelX: 409, labelY: 112 },
                { id: 'sr2', d: 'M 617 200 L 617 228', style: 'bad', label: '설정 누락 시', labelX: 668, labelY: 215 }
              ],
              packets: [
                { wire: 'sr1', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'sr2', kind: 'bad', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-0-2-region-az',
        unit: '0-2',
        title: '리전(Region) · 가용영역(AZ) · 엣지(Edge)와 물리적 장애 격리',
        subtitle: '데이터센터 한 동이 정전되거나 불이 나도 서비스가 멈추지 않는 글로벌 물리 계층 구조',
        tags: [
          { text: '고가용성', tone: 'mint' },
          { text: '글로벌 인프라', tone: 'blue' }
        ],
        goals: [
          'Region(지리적 묶음), AZ(독립 데이터센터), Edge PoP(사용자 초근접 거점)의 계층 차이 이해',
          'Single-AZ의 단일 장애점(SPOF) 위험과 Multi-AZ 이중화가 정전·화재를 버티는 원리 파악',
          '데이터 주권(법규)과 지연시간(Latency)에 따른 리전 선택 기준 정립'
        ],
        legend: [
          { kind: 'data', label: '사용자 요청 · 글로벌 라우팅' },
          { kind: 'ok', label: 'Multi-AZ 정상 복제/우회' },
          { kind: 'bad', label: 'AZ 물리 장애 발생' }
        ],
        steps: [
          {
            short: 'Region · AZ · Edge 3계층',
            badge: 'GLOBAL TOPOLOGY',
            badgeTone: 'blue',
            title: '리전은 도시, 가용영역(AZ)은 독립된 발전소를 가진 별도 건물입니다',
            body: '<p><span class="term">리전(Region)</span>은 서울(ap-northeast-2)이나 도쿄처럼 지리적으로 독립된 클라우드 거점입니다. 하나의 리전 안에는 보통 3개 이상의 <span class="term">가용영역(AZ, Availability Zone)</span>이 수십 km 떨어져 배치됩니다.</p><p>각 AZ는 <b>전력망·냉각 설비·광케이블이 완전히 분리</b>되어 있으면서도 AZ 간에는 초고속 전용 광망(1~2ms 지연)으로 연결됩니다. 또한 전 세계 주요 도시에 깔린 <span class="term">엣지 로케이션(Edge PoP)</span>은 정적 파일과 DNS를 사용자 가장 가까운 곳에서 응답합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '초보자 비유: 대형 은행의 본점·지점·ATM',
              text: '리전은 "서울 지역 본부", AZ는 서로 다른 구에 지어 정전돼도 독립 작동하는 "제1·제2·제3 데이터센터 건물", 엣지는 동네 편의점마다 놓인 "초근접 ATM(CDN)"에 비유할 수 있습니다.'
            },
            changes: [
              { type: 'add', text: 'AZ 간 전력·냉각·홍수 구역 물리적 분리로 동시 장애 확률 급감' },
              { type: 'add', text: 'Edge PoP 캐싱으로 대륙 간 왕복 지연(RTT) 단축' }
            ],
            paper: '<b>참고 도서:</b> 알렉스 쉬 (2021), 《가상 면접 사례로 배우는 대규모 시스템 설계 기초》 — Ch.1 사용자 수에 따른 규모 확장성',
            hud: [
              { label: 'AZ 간 지연', value: '1 ~ 2 ms (동기 복제 가능)', level: 'good' },
              { label: '물리 격리', value: '독립 변전소 · 광망', level: 'good' },
              { label: 'Edge 역할', value: 'CDN 캐시 · DNS 응답', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'user',
                  x: 24,
                  y: 130,
                  w: 155,
                  h: 165,
                  tone: 'sand',
                  title: '한국/글로벌 사용자',
                  sub: '브라우저 · 모바일 앱',
                  badge: 'CLIENT',
                  badgeTone: 'amber',
                  lines: ['• 가장 가까운 엣지 접속', '• 동적 API는 리전 전달']
                },
                {
                  id: 'edge',
                  x: 225,
                  y: 130,
                  w: 185,
                  h: 165,
                  tone: 'violet',
                  pulse: true,
                  title: 'Edge PoP (CDN/DNS)',
                  sub: '전 세계 400+ 거점',
                  badge: '5~15 ms',
                  badgeTone: 'violet',
                  lines: ['• 이미지·JS 즉시 캐시 응답', '• DDoS 1차 방어 흡수', '• 동적 요청만 리전 포워딩']
                },
                {
                  id: 'az1',
                  x: 485,
                  y: 42,
                  w: 300,
                  h: 105,
                  tone: 'green',
                  pulse: true,
                  title: 'Seoul Region — AZ-a',
                  sub: '독립 변전소 · 전용 광망 (1.2ms)',
                  badge: 'ACTIVE',
                  badgeTone: 'green',
                  lines: ['• App 서버 + Primary DB 배치']
                },
                {
                  id: 'az2',
                  x: 485,
                  y: 168,
                  w: 300,
                  h: 105,
                  tone: 'blue',
                  pulse: true,
                  title: 'Seoul Region — AZ-b',
                  sub: '수십 km 이격 · 독립 냉각/전력',
                  badge: 'ACTIVE',
                  badgeTone: 'blue',
                  lines: ['• App 서버 + Standby DB 동기 복제']
                },
                {
                  id: 'az3',
                  x: 485,
                  y: 294,
                  w: 300,
                  h: 100,
                  tone: 'neutral',
                  title: 'Seoul Region — AZ-c',
                  sub: '쿼럼(Quorum) 투표 & 예비 용량',
                  badge: 'QUORUM',
                  badgeTone: 'blue',
                  lines: ['• 3-AZ 구성 시 과반수 합의 유지']
                }
              ],
              wires: [
                { id: 'r1', d: 'M 179 212 L 225 212', style: 'normal' },
                { id: 'r2', d: 'M 410 175 C 448 175 448 94 485 94', style: 'ok', label: '동적 요청', labelX: 446, labelY: 112 },
                { id: 'r3', d: 'M 410 220 L 485 220', style: 'ok' },
                { id: 'r4', d: 'M 635 147 L 635 168', style: 'ok', label: '동기 복제', labelX: 688, labelY: 160 }
              ],
              packets: [
                { wire: 'r1', kind: 'data', count: 3, speed: 0.44 },
                { wire: 'r2', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'r3', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'r4', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'AZ 장애 시 자동 우회(Failover)',
            badge: 'FAULT ISOLATION',
            badgeTone: 'green',
            title: 'AZ-a에 정전이 나도 로드밸런서가 10초 안에 AZ-b로 트래픽을 우회합니다',
            body: '<p>모든 서버를 AZ-a 하나에만 띄우는 <span class="term">Single-AZ</span> 구성은 저렴하지만, 해당 데이터센터 화재·정전 시 서비스 전체가 멈추는 <b>단일 장애점(SPOF)</b>이 됩니다.</p><p><span class="term">Multi-AZ</span> 아키텍처에서는 로드밸런서가 헬스체크 실패를 감지하는 즉시 장애 AZ를 라우팅에서 제외하고, 남은 AZ-b/c로 트래픽을 자동 분산합니다. 단, <b>AZ 간 데이터 전송 비용(Cross-AZ Traffic Fee)</b>이 과금되므로 불필요한 크로스 AZ 호출을 줄이는 설계도 중요합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: 리전 선택은 나중에 바꾸기 매우 어렵습니다',
              text: '한국 사용자 대상 서비스인데 실수로 미국 동부(us-east-1)에 배포하면 매 API 왕복마다 180ms 이상 지연됩니다. 또한 개인정보보호법 등 데이터 거주지 규제(Data Residency)도 리전 결정 시 반드시 확인해야 합니다.'
            },
            changes: [
              { type: 'del', text: '장애 발생한 AZ-a를 로드밸런서 헬스체크에서 즉시 격리' },
              { type: 'add', text: 'AZ-b가 트래픽과 DB Primary 역할을 인계받아 무중단 유지' }
            ],
            paper: '<b>참고 문서:</b> AWS Well-Architected Framework — Reliability Pillar (Fault Isolation)',
            hud: [
              { label: 'AZ-a 상태', value: '정전 (격리됨)', level: 'bad' },
              { label: '트래픽 전환', value: 'AZ-b · AZ-c 자동 분산', level: 'good' },
              { label: '서비스 가용성', value: '정상 유지', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'alb',
                  x: 26,
                  y: 125,
                  w: 220,
                  h: 175,
                  tone: 'blue',
                  pulse: true,
                  title: 'Multi-AZ Load Balancer',
                  sub: '5초 간격 헬스체크 감시',
                  badge: 'HEALTH CHECK',
                  badgeTone: 'blue',
                  lines: ['• AZ-a 응답 없음 → 제외!', '• 살아있는 AZ-b로 100% 라우팅', '• 사용자 에러 최소화']
                },
                {
                  id: 'dead_az',
                  x: 340,
                  y: 45,
                  w: 230,
                  h: 145,
                  tone: 'red',
                  faded: true,
                  pulse: 'bad',
                  title: 'AZ-a (물리 정전 발생)',
                  sub: '전력 차단 · 서버 응답 불가',
                  badge: 'OUTAGE',
                  badgeTone: 'red',
                  lines: ['• 트래픽 즉시 차단됨', '• 장애 반경 AZ-a로 봉쇄']
                },
                {
                  id: 'live_az',
                  x: 340,
                  y: 230,
                  w: 230,
                  h: 150,
                  tone: 'green',
                  pulse: true,
                  title: 'AZ-b (정상 운영 유지)',
                  sub: '트래픽 인계 & 스케일아웃',
                  badge: 'HEALTHY',
                  badgeTone: 'green',
                  lines: ['• 예비 용량으로 트래픽 흡수', '• Standby DB → Primary 승격']
                },
                {
                  id: 'mon',
                  x: 625,
                  y: 125,
                  w: 170,
                  h: 175,
                  tone: 'violet',
                  title: '자동 복구 · 알림',
                  sub: 'Auto Scaling & SRE',
                  badge: 'RECOVERY',
                  badgeTone: 'violet',
                  lines: ['• AZ-b/c에 Pod 추가', '• 장애 복구 후 재투입']
                }
              ],
              wires: [
                { id: 'f1', d: 'M 246 175 C 292 175 292 118 340 118', style: 'bad', label: '차단', labelX: 292, labelY: 126 },
                { id: 'f2', d: 'M 246 250 C 292 250 292 305 340 305', style: 'ok', label: '100% 우회', labelX: 292, labelY: 296 },
                { id: 'f3', d: 'M 570 305 C 598 305 598 212 625 212', style: 'ok' }
              ],
              packets: [
                { wire: 'f1', kind: 'bad', count: 1, speed: 0.25 },
                { wire: 'f2', kind: 'ok', count: 4, speed: 0.44 },
                { wire: 'f3', kind: 'signal', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-0-3-scaling-stateless',
        unit: '0-3',
        title: 'Scale-up vs Scale-out & 무상태(Stateless) 웹 서버 설계 원칙',
        subtitle: '서버를 10대로 늘렸는데 로그인이 자꾸 풀리는 이유와 공유 세션 스토어 해법',
        tags: [
          { text: '확장성', tone: 'mint' },
          { text: 'Stateless', tone: 'violet' }
        ],
        goals: [
          '수직 확장(Scale-up)의 물리적 한계와 수평 확장(Scale-out)의 탄력성 비교',
          '로컬 메모리 세션(Stateful)이 수평 확장 시 로그인 풀림 장애를 일으키는 원인 이해',
          'Redis/JWT로 상태를 외부화해 서버를 언제든 복제·폐기할 수 있는 Stateless 구조 설계'
        ],
        legend: [
          { kind: 'bad', label: '세션 불일치 · 로그인 풀림' },
          { kind: 'ok', label: 'Stateless 균등 분산' },
          { kind: 'signal', label: '외부 Redis 세션 조회' }
        ],
        steps: [
          {
            short: 'Scale-up vs Scale-out',
            badge: 'SCALING',
            badgeTone: 'blue',
            title: '괴물 서버 1대(Scale-up)보다 평범한 서버 N대(Scale-out)가 클라우드의 핵심입니다',
            body: '<p><span class="term">Scale-up(수직 확장)</span>은 CPU와 RAM을 더 비싼 사양으로 교체하는 방식입니다. 코드 수정이 필요 없어 초반엔 편하지만, 하드웨어 상한선이 있고 교체 시 서버를 재부팅해야 하는 <b>다운타임과 단일 장애점(SPOF)</b> 문제가 남습니다.</p><p><span class="term">Scale-out(수평 확장)</span>은 동일한 사양의 서버를 여러 대 늘려 로드밸런서로 나누는 방식입니다. 트래픽이 10배 폭주해도 서버를 자동으로 늘리고, 새벽엔 줄여서 비용을 아낄 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 카페 바리스타 늘리기',
              text: 'Scale-up은 바리스타 1명에게 팔을 4개로 늘려달라고 요구하는 것(한계가 명확하고 쓰러지면 가게 문 닫음), Scale-out은 바리스타를 5명 고용해 주문 대기열을 나누는 것입니다.'
            },
            changes: [
              { type: 'mod', text: '단일 대형 서버 의존에서 수평 복제 가능한 클러스터 구조로 전환' },
              { type: 'add', text: '1대가 죽어도 나머지 N-1대가 서비스 유지(장애 내성 확보)' }
            ],
            paper: '<b>참고 도서:</b> 알렉스 쉬 (2021), 《가상 면접 사례로 배우는 대규모 시스템 설계 기초》 — 수직적 vs 수평적 규모 확장',
            hud: [
              { label: 'Scale-up', value: '단순함 / 상한·SPOF 존재', level: 'warn' },
              { label: 'Scale-out', value: '무한 확장 · 무중단 내성', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'up',
                  x: 28,
                  y: 62,
                  w: 330,
                  h: 295,
                  tone: 'amber',
                  title: 'Scale-up (수직 확장)',
                  sub: '4 vCPU → 64 vCPU 단일 고성능 서버',
                  badge: 'VERTICAL',
                  badgeTone: 'amber',
                  lines: [
                    '• 장점: 코드 변경 불필요, 구조 단순',
                    '• 한계: 하드웨어 가격 기하급수적 상승',
                    '• 위험: 이 1대가 죽으면 서비스 100% 중단'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '비용/성능', value: 88, color: '#f59e0b' },
                      { label: '장애내성', value: 12, color: '#ef4444' }
                    ]
                  }
                },
                {
                  id: 'out',
                  x: 445,
                  y: 62,
                  w: 345,
                  h: 295,
                  tone: 'green',
                  pulse: true,
                  title: 'Scale-out (수평 확장)',
                  sub: 'Load Balancer + 2 vCPU 서버 × N대',
                  badge: 'HORIZONTAL',
                  badgeTone: 'green',
                  lines: [
                    '• 장점: 트래픽 비례 탄력적 증감 (Auto-Scale)',
                    '• 장점: 1대 고장나도 나머지 서버가 처리',
                    '• 전제조건: 서버 내부에 상태를 두지 않을 것!'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '탄력성', value: 94, color: '#10b981' },
                      { label: '장애내성', value: 92, color: '#3b82f6' }
                    ]
                  }
                }
              ],
              wires: [
                { id: 'sc1', d: 'M 358 210 L 445 210', style: 'ok', label: '클라우드 표준', labelX: 401, labelY: 192 }
              ],
              packets: [{ wire: 'sc1', kind: 'ok', count: 3, speed: 0.4 }]
            }
          },
          {
            short: 'Stateful 함정: 로그인 풀림',
            badge: 'PITFALL',
            badgeTone: 'red',
            title: '서버 메모리에 세션을 저장하면 다음 요청이 다른 서버로 갈 때 로그인이 풀립니다',
            body: '<p>서버를 2대로 늘렸을 때 첫 요청이 <b>Web #1</b>로 가서 로그인 세션을 Web #1 메모리에 저장했다고 합시다. 다음 클릭이 로드밸런서를 거쳐 <b>Web #2</b>로 전달되면, Web #2는 그 사용자를 전혀 모르므로 다시 로그인 화면으로 튕겨냅니다.</p><p>같은 이유로 사용자 업로드 이미지나 로컬 SQLite 파일을 웹 서버 디스크에 저장하면 서버마다 파일이 제각각이 되어 <span class="term">상태 불일치</span> 장애가 발생합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Sticky Session(고정 세션)은 임시방편일 뿐입니다',
              text: '쿠키로 특정 사용자를 무조건 Web #1에만 붙이는 Sticky Session을 쓰면 Web #1이 배포로 재시작될 때 그 서버의 모든 사용자 로그인이 한꺼번에 끊기고, 부하도 불균형해집니다.'
            },
            changes: [
              { type: 'del', text: 'Web #1 로컬 메모리 세션 때문에 Web #2에서 401 인증 실패 발생' }
            ],
            paper: '<b>참고 원칙:</b> Adam Wiggins (2011), <i>The Twelve-Factor App</i> — VI. Processes (Stateless &amp; Share-Nothing)',
            hud: [
              { label: 'Web #1 메모리', value: 'User A 세션 있음', level: 'warn' },
              { label: 'Web #2 메모리', value: 'User A 모름 (401)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'u',
                  x: 24,
                  y: 125,
                  w: 165,
                  h: 170,
                  tone: 'sand',
                  title: '사용자 브라우저',
                  sub: '로그인 후 장바구니 클릭',
                  badge: 'USER A',
                  badgeTone: 'amber',
                  lines: ['• 1차 요청: 로그인 성공', '• 2차 요청: 401 튕김!']
                },
                {
                  id: 'lb',
                  x: 245,
                  y: 125,
                  w: 180,
                  h: 170,
                  tone: 'blue',
                  title: 'Load Balancer',
                  sub: '라운드로빈 균등 분산',
                  badge: 'L7 LB',
                  badgeTone: 'blue',
                  lines: ['• 1차 → Web #1', '• 2차 → Web #2']
                },
                {
                  id: 'w1',
                  x: 510,
                  y: 52,
                  w: 280,
                  h: 135,
                  tone: 'green',
                  title: 'Web #1 (로컬 메모리)',
                  sub: 'Session[A] = 로그인됨',
                  badge: 'HAS STATE',
                  badgeTone: 'green',
                  lines: ['• 로컬 RAM에만 세션 저장', '• 다른 서버와 공유 안 됨']
                },
                {
                  id: 'w2',
                  x: 510,
                  y: 232,
                  w: 280,
                  h: 140,
                  tone: 'red',
                  pulse: 'bad',
                  title: 'Web #2 (로컬 메모리)',
                  sub: 'Session[A] = 없음 (401 에러!)',
                  badge: 'LOGIN LOST',
                  badgeTone: 'red',
                  lines: ['• 사용자 A의 세션 기록 없음', '• 배포/오토스케일 시 재앙 발생']
                }
              ],
              wires: [
                { id: 'st0', d: 'M 189 210 L 245 210', style: 'normal' },
                { id: 'st1', d: 'M 425 170 C 468 170 468 120 510 120', style: 'ok', label: '1차 로그인', labelX: 468, labelY: 125 },
                { id: 'st2', d: 'M 425 250 C 468 250 468 302 510 302', style: 'bad', label: '2차 401!', labelX: 468, labelY: 294 }
              ],
              packets: [
                { wire: 'st0', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'st1', kind: 'ok', count: 2, speed: 0.36 },
                { wire: 'st2', kind: 'bad', count: 3, speed: 0.44 }
              ]
            }
          },
          {
            short: 'Stateless + 공유 저장소 해법',
            badge: 'STATELESS SOLUTION',
            badgeTone: 'green',
            title: '세션은 Redis로, 파일은 S3로 빼내면 웹 서버는 언제든 교체 가능한 부품이 됩니다',
            body: '<p><span class="term">무상태(Stateless)</span> 설계는 웹 서버 안에 사용자별 상태를 단 하나도 남기지 않는 원칙입니다. 세션 정보는 외부 공유 <span class="term">Redis</span>나 서명된 <span class="term">JWT</span>로 옮기고, 업로드 파일은 <span class="term">객체 스토리지(S3)</span>에 저장합니다.</p><p>이제 Web #1·#2·#3은 완전히 동일한 쌍둥이가 되므로 어떤 서버로 요청이 가든 똑같이 동작하고, 트래픽에 따라 서버를 2대에서 50대로 마음껏 늘렸다 줄일 수 있습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'Pets vs Cattle (반려동물 vs 가축) 비유',
              text: '이름을 붙여 애지중지 고쳐 쓰는 서버(Pets)가 아니라, 아프면 즉시 새 것으로 교체해도 티가 나지 않는 무상태 서버(Cattle)로 만드는 것이 클라우드 네이티브의 출발점입니다.'
            },
            changes: [
              { type: 'add', text: '공유 세션 스토어(Redis) + 공용 파일 스토리지(S3)로 상태 외부화' },
              { type: 'add', text: '웹 서버 계층의 자유로운 오토스케일링 및 무중단 교체 달성' }
            ],
            paper: '<b>참고 도서:</b> Martin Kleppmann (2017), <i>Designing Data-Intensive Applications</i> — Shared-Nothing Architecture',
            hud: [
              { label: '웹 서버 계층', value: '100% Stateless', level: 'good' },
              { label: '상태 저장소', value: 'Redis · DB · S3 분리', level: 'good' },
              { label: '오토스케일', value: '즉시 확장/축소 가능', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'lb',
                  x: 24,
                  y: 125,
                  w: 165,
                  h: 170,
                  tone: 'blue',
                  title: 'Load Balancer',
                  sub: '어느 서버로 보내도 OK',
                  badge: 'ANY NODE',
                  badgeTone: 'blue',
                  lines: ['• 완전 균등 분산', '• Sticky 불필요']
                },
                {
                  id: 's1',
                  x: 245,
                  y: 52,
                  w: 210,
                  h: 135,
                  tone: 'green',
                  pulse: true,
                  title: 'Stateless Web #1',
                  sub: '로컬 상태 0%',
                  badge: 'DISPOSABLE',
                  badgeTone: 'green',
                  lines: ['• 언제든 교체 가능', '• Redis에서 세션 조회']
                },
                {
                  id: 's2',
                  x: 245,
                  y: 232,
                  w: 210,
                  h: 135,
                  tone: 'green',
                  pulse: true,
                  title: 'Stateless Web #2',
                  sub: '로컬 상태 0%',
                  badge: 'DISPOSABLE',
                  badgeTone: 'green',
                  lines: ['• Web #1과 완벽 동일', '• 로그인 유지 100%']
                },
                {
                  id: 'state',
                  x: 535,
                  y: 80,
                  w: 255,
                  h: 260,
                  tone: 'violet',
                  pulse: true,
                  title: '외부 공유 상태 계층',
                  sub: '모든 웹 서버가 공통 참조',
                  badge: 'SHARED STATE',
                  badgeTone: 'violet',
                  lines: [
                    '• Redis: 세션 · 캐시 (1ms)',
                    '• Managed DB: 영속 트랜잭션',
                    '• S3: 이미지 · 첨부파일',
                    '• 서버 재시작해도 데이터 안전'
                  ]
                }
              ],
              wires: [
                { id: 'sl1', d: 'M 189 175 C 218 175 218 120 245 120', style: 'ok' },
                { id: 'sl2', d: 'M 189 245 C 218 245 218 300 245 300', style: 'ok' },
                { id: 'sl3', d: 'M 455 120 C 495 120 495 165 535 165', style: 'normal', label: '공유 조회', labelX: 495, labelY: 122 },
                { id: 'sl4', d: 'M 455 300 C 495 300 495 255 535 255', style: 'normal' }
              ],
              packets: [
                { wire: 'sl1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sl2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sl3', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 'sl4', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-0-4-twelve-factor',
        unit: '0-4',
        title: '클라우드 네이티브 교과서: The Twelve-Factor App 핵심 원칙',
        subtitle: '어느 클라우드·컨테이너에 올려도 망가지지 않는 현대 웹 서비스 설계 12원칙 압축 정리',
        tags: [
          { text: '12-Factor', tone: 'blue' },
          { text: '설계 표준', tone: 'mint' }
        ],
        goals: [
          '코드(불변 아티팩트)와 환경설정(Config/Secret)을 엄격히 분리해야 하는 이유 이해',
          '빌드-릴리즈-실행(Build-Release-Run) 분리 및 Graceful Shutdown(Disposability) 이해',
          '로그를 파일이 아닌 표준 출력(stdout) 이벤트 스트림으로 흘려보내는 이유 파악'
        ],
        legend: [
          { kind: 'data', label: '불변 빌드 아티팩트' },
          { kind: 'signal', label: '환경별 Config 주입' },
          { kind: 'ok', label: 'stdout 스트림 · 우아한 종료' }
        ],
        steps: [
          {
            short: '코드·설정 분리 & Build-Release-Run',
            badge: '12-FACTOR CORE',
            badgeTone: 'blue',
            title: '같은 Docker 이미지를 dev·staging·prod에 그대로 배포하고, 환경변수만 바꿔 끼웁니다',
            body: '<p><span class="term">The Twelve-Factor App</span>의 가장 강력한 규칙은 <b>III. Config(설정 분리)</b>와 <b>V. Build, Release, Run</b>입니다. DB 비밀번호나 API 주소를 코드에 하드코딩하면 환경마다 코드를 다시 빌드해야 하고, Git에 시크릿이 유출됩니다.</p><p>대신 <b>1개의 불변 빌드 결과물(Build)</b>에 환경변수(Config)를 결합해 <b>릴리즈(Release)</b>를 만들고, 이를 컨테이너로 <b>실행(Run)</b>하면 "개발 서버에선 됐는데 운영에서 터지는" 현상이 사라집니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '리트머스 시험지: 지금 당장 내 저장소를 GitHub Public으로 열어도 안전한가?',
              text: '12-Factor 원문이 제시하는 최고의 자가진단입니다. 코드를 공개했을 때 DB 비밀번호·결제 키가 하나라도 노출된다면 설정 분리가 깨진 것입니다.'
            },
            changes: [
              { type: 'add', text: '단일 불변 이미지에 환경별 ENV/Secret만 주입하는 릴리즈 구조' },
              { type: 'del', text: '환경별 분기 빌드 및 코드 내 비밀번호 하드코딩 제거' }
            ],
            paper: '<b>원문 표준:</b> Adam Wiggins (2011), <i>The Twelve-Factor App</i> (12factor.net)',
            hud: [
              { label: 'Codebase', value: '1 Repo → N Deploys', level: 'good' },
              { label: 'Config', value: '환경변수/Vault 주입', level: 'good' },
              { label: 'Dev/Prod 일치', value: '동일 이미지 보장', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'build',
                  x: 24,
                  y: 78,
                  w: 205,
                  h: 255,
                  tone: 'blue',
                  title: '① Build (불변 빌드)',
                  sub: 'Git 커밋 → Docker 이미지',
                  badge: 'IMMUTABLE',
                  badgeTone: 'blue',
                  lines: [
                    '• 의존성 명시적 고정(lockfile)',
                    '• 비밀키·환경값 포함 금지',
                    '• 결과물: app:v2.1.0 이미지',
                    '• 모든 환경에서 동일 바이트'
                  ]
                },
                {
                  id: 'cfg',
                  x: 280,
                  y: 42,
                  w: 220,
                  h: 125,
                  tone: 'violet',
                  pulse: true,
                  title: '② Config (환경변수 주입)',
                  sub: 'Secret Manager / K8s Secret',
                  badge: 'ENV INJECT',
                  badgeTone: 'violet',
                  lines: ['• DATABASE_URL (prod)', '• JWT_SECRET · REDIS_HOST']
                },
                {
                  id: 'rel',
                  x: 280,
                  y: 205,
                  w: 220,
                  h: 165,
                  tone: 'sand',
                  title: '③ Release (실행 조합)',
                  sub: 'Build v2.1.0 + Prod Config',
                  badge: 'RELEASE #42',
                  badgeTone: 'amber',
                  lines: [
                    '• 고유 릴리즈 ID 부여',
                    '• 장애 시 Release #41로 즉시 롤백',
                    '• 실행 중 코드 수정 금지'
                  ]
                },
                {
                  id: 'run',
                  x: 560,
                  y: 78,
                  w: 230,
                  h: 255,
                  tone: 'green',
                  pulse: true,
                  title: '④ Run (무상태 프로세스)',
                  sub: 'Dev · Staging · Prod 실행',
                  badge: 'DEV/PROD PARITY',
                  badgeTone: 'green',
                  lines: [
                    '• Backing Service(DB/Redis)는',
                    '  URL만 교체해 연결',
                    '• 포트 바인딩으로 자립 실행',
                    '• 프로세스 복제로 즉시 확장'
                  ]
                }
              ],
              wires: [
                { id: 'tf1', d: 'M 229 260 L 280 260', style: 'normal', label: '이미지', labelX: 254, labelY: 246 },
                { id: 'tf2', d: 'M 390 167 L 390 205', style: 'ok', label: '주입', labelX: 416, labelY: 188 },
                { id: 'tf3', d: 'M 500 280 C 530 280 530 205 560 205', style: 'ok', label: '실행', labelX: 530, labelY: 225 }
              ],
              packets: [
                { wire: 'tf1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'tf2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'tf3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Disposability & Logs 스트림',
            badge: 'CLOUD NATIVE OPS',
            badgeTone: 'green',
            title: '빠르게 뜨고, 우아하게 종료(SIGTERM)하며, 로그는 stdout 스트림으로 흘립니다',
            body: '<p><b>IX. Disposability(처분 가능성)</b> 원칙에 따라 클라우드 앱은 몇 초 안에 기동되어야 하며, 종료 신호(<code>SIGTERM</code>)를 받으면 새 요청을 거절하고 <b>진행 중인 결제/DB 작업만 깔끔히 끝낸 뒤 종료(Graceful Shutdown)</b>해야 합니다.</p><p>또한 <b>XI. Logs</b> 원칙에 따라 컨테이너 내부 디스크에 <code>app.log</code>를 쌓지 말고 <b>표준 출력(stdout)</b>으로 JSON 로그를 찍어야 합니다. 컨테이너가 사라져도 로그 수집 에이전트가 중앙 저장소로 안전하게 보관하기 때문입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '흔한 실수: 컨테이너 디스크에 로그 파일 쌓기',
              text: '컨테이너가 장애로 죽고 새로 뜨면 내부 디스크의 로그 파일도 함께 증발합니다. "왜 죽었는지 보려는데 로그가 같이 사라졌다"는 참사를 막으려면 반드시 stdout으로 출력하세요.'
            },
            changes: [
              { type: 'add', text: 'SIGTERM 수신 → 진행 중 요청 완료 후 안전 종료(Graceful Shutdown)' },
              { type: 'add', text: 'stdout JSON 스트림 → 중앙 로그 파이프라인(Loki/CloudWatch) 자동 수집' }
            ],
            paper: '<b>원문 표준:</b> Adam Wiggins (2011), <i>The Twelve-Factor App</i> — IX. Disposability &amp; XI. Logs',
            hud: [
              { label: '기동 시간', value: '수 초 이내 Fast Startup', level: 'good' },
              { label: '종료 처리', value: 'SIGTERM Graceful Drain', level: 'good' },
              { label: '로그 출력', value: 'stdout → 중앙 수집', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'sig',
                  x: 24,
                  y: 120,
                  w: 195,
                  h: 180,
                  tone: 'amber',
                  title: '오케스트레이터 (K8s)',
                  sub: '배포 교체 / 스케일인 발생',
                  badge: 'SIGTERM',
                  badgeTone: 'amber',
                  lines: ['• 1. LB에서 트래픽 제거', '• 2. 프로세스에 SIGTERM', '• 3. 30초 유예 후 SIGKILL']
                },
                {
                  id: 'app',
                  x: 280,
                  y: 78,
                  w: 245,
                  h: 265,
                  tone: 'green',
                  pulse: true,
                  title: '12-Factor 앱 프로세스',
                  sub: 'Graceful Shutdown & stdout',
                  badge: 'DISPOSABLE',
                  badgeTone: 'green',
                  lines: [
                    '• 새 연결 수락 중단',
                    '• 처리 중인 HTTP 요청 완료',
                    '• DB 커넥션 풀 안전 반환',
                    '• 모든 로그 → stdout JSON 출력',
                    '• 로컬 파일 시스템 무의존'
                  ]
                },
                {
                  id: 'log',
                  x: 585,
                  y: 120,
                  w: 205,
                  h: 180,
                  tone: 'violet',
                  pulse: true,
                  title: '중앙 로그 수집기',
                  sub: 'Fluent Bit → Loki / OpenSearch',
                  badge: 'LOG STREAM',
                  badgeTone: 'violet',
                  lines: ['• 컨테이너 수명과 분리 보관', '• 장애 직전 로그 100% 보존', '• 실시간 검색 및 알람 연동']
                }
              ],
              wires: [
                { id: 'dl1', d: 'M 219 210 L 280 210', style: 'warn', label: 'SIGTERM', labelX: 249, labelY: 194 },
                { id: 'dl2', d: 'M 525 210 L 585 210', style: 'ok', label: 'stdout', labelX: 555, labelY: 194 }
              ],
              packets: [
                { wire: 'dl1', kind: 'warn', count: 2, speed: 0.36 },
                { wire: 'dl2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'cld-m1',
    code: 'Stage 1',
    title: '클라우드 네트워킹 & 제로 트러스트 보안',
    color: '#0d9488',
    lessons: [
      {
        id: 'cld-1-1-vpc',
        unit: '1-1',
        title: 'VPC · 퍼블릭/프라이빗 서브넷 · 라우팅 테이블 격리 설계',
        subtitle: '클라우드 안에 나만의 가상 사설망을 구획하고 DB를 인터넷에서 완벽히 숨기는 표준 설계',
        tags: [
          { text: 'VPC', tone: 'mint' },
          { text: '네트워크 격리', tone: 'blue' }
        ],
        goals: [
          'VPC CIDR 블록을 퍼블릭·프라이빗·DB 서브넷으로 계층 분할(3-Tier)하는 구조 이해',
          '퍼블릭 서브넷과 프라이빗 서브넷을 결정짓는 유일한 기준(라우팅 테이블 IGW 경로) 파악',
          'DB와 내부 API에 공인 IP를 부여하지 않는 심층 방어(Defense in Depth) 적용'
        ],
        legend: [
          { kind: 'data', label: '외부 인바운드 요청' },
          { kind: 'ok', label: '내부 격리 통신 허용' },
          { kind: 'bad', label: '외부 직접 접근 차단' }
        ],
        steps: [
          {
            short: '3-Tier VPC 서브넷 격리',
            badge: 'VPC DESIGN',
            badgeTone: 'green',
            title: '퍼블릭 서브넷에는 관문만 두고, API와 DB는 프라이빗 서브넷 뒤에 숨깁니다',
            body: '<p><span class="term">VPC(Virtual Private Cloud)</span>는 클라우드 안에 나만 쓰는 논리적으로 완전히 격리된 가상 네트워크(예: <code>10.0.0.0/16</code>)입니다. 이를 용도별로 쪼갠 구역을 <span class="term">서브넷(Subnet)</span>이라고 합니다.</p><p>외부와 직접 통신하는 로드밸런서(ALB)만 <b>퍼블릭 서브넷</b>에 배치하고, 실제 비즈니스 로직(App)과 <b>데이터베이스(DB)</b>는 공인 IP가 없는 <b>프라이빗 서브넷</b>에 깊숙이 숨기는 것이 클라우드 네트워크 보안의 제1원칙입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 은행 지점의 3단계 공간 분리',
              text: '퍼블릭 서브넷은 누구나 들어오는 "은행 로비(ALB)", 프라이빗 App 서브넷은 직원 카드키가 필요한 "창구 안쪽 사무실", 프라이빗 DB 서브넷은 이중 철문이 달린 "지하 금고"와 같습니다.'
            },
            changes: [
              { type: 'add', text: 'VPC CIDR(10.0.0.0/16)을 Public / App Private / DB Isolated 3계층 분할' },
              { type: 'del', text: 'DB 및 내부 API 서버의 공인 IP(Public IP) 전면 제거' }
            ],
            paper: '<b>참고 가이드:</b> AWS VPC Best Practices &amp; OCI VCN Reference Architecture',
            hud: [
              { label: 'Public Subnet', value: '10.0.1.0/24 (ALB)', level: 'neutral' },
              { label: 'App Private', value: '10.0.10.0/24 (API)', level: 'good' },
              { label: 'DB 노출률', value: '0% (완전 격리)', level: 'good' }
            ],
            diagram: {
              banners: [
                {
                  type: 'wall',
                  x: 425,
                  y1: 30,
                  y2: 400,
                  label: 'Private Subnet 경계 (외부 인바운드 차단)',
                  tone: 'green'
                }
              ],
              nodes: [
                {
                  id: 'inet',
                  x: 24,
                  y: 125,
                  w: 160,
                  h: 170,
                  tone: 'blue',
                  title: '인터넷 & IGW',
                  sub: '공인 인터넷 관문',
                  badge: 'PUBLIC',
                  badgeTone: 'blue',
                  lines: ['• HTTPS 443 유입', '• DB 직접 접근 불가']
                },
                {
                  id: 'pub',
                  x: 222,
                  y: 78,
                  w: 175,
                  h: 265,
                  tone: 'sand',
                  pulse: true,
                  title: 'Public Subnet',
                  sub: '10.0.1.0/24 (DMZ)',
                  badge: 'ALB / NAT',
                  badgeTone: 'amber',
                  lines: ['• ALB: TLS 종료·분산', '• NAT GW: 아웃바운드', '• Route: 0.0.0.0/0→IGW']
                },
                {
                  id: 'app',
                  x: 480,
                  y: 55,
                  w: 310,
                  h: 135,
                  tone: 'green',
                  pulse: true,
                  title: 'Private Subnet — App/API',
                  sub: '10.0.10.0/24 · 공인 IP 없음',
                  badge: 'PRIVATE',
                  badgeTone: 'green',
                  lines: ['• ALB 보안그룹에서만 트래픽 허용', '• 내부 사설 IP로만 통신']
                },
                {
                  id: 'db',
                  x: 480,
                  y: 230,
                  w: 310,
                  h: 140,
                  tone: 'violet',
                  title: 'Isolated Subnet — Database',
                  sub: '10.0.20.0/24 · 인터넷 경로 없음',
                  badge: 'ISOLATED',
                  badgeTone: 'violet',
                  lines: ['• App 보안그룹에서만 5432 허용', '• 외부 침입 경로 원천 봉쇄']
                }
              ],
              wires: [
                { id: 'v1', d: 'M 184 210 L 222 210', style: 'normal' },
                { id: 'v2', d: 'M 397 150 C 440 150 440 122 480 122', style: 'ok', label: '허용', labelX: 440, labelY: 112 },
                { id: 'v3', d: 'M 635 190 L 635 230', style: 'ok', label: '내부 SQL', labelX: 684, labelY: 210 }
              ],
              packets: [
                { wire: 'v1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'v2', kind: 'ok', count: 3, speed: 0.4 },
                { wire: 'v3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '라우팅 테이블이 결정하는 공개 여부',
            badge: 'ROUTE TABLE',
            badgeTone: 'blue',
            title: '서브넷을 퍼블릭으로 만드는 것은 이름이 아니라 "라우팅 테이블의 0.0.0.0/0 경로"입니다',
            body: '<p>초보자가 가장 많이 헷갈리는 사실은, 서브넷 이름을 <code>private-subnet</code>이라고 지어도 <span class="term">라우팅 테이블(Route Table)</span>에 <code>0.0.0.0/0 → IGW(Internet Gateway)</code>가 연결돼 있으면 퍼블릭 서브넷이 된다는 점입니다.</p><p>클라우드 라우터는 <b>가장 구체적인 프리픽스(Longest Prefix Match)</b>부터 확인합니다. <code>10.0.0.0/16</code>은 VPC 내부(<code>local</code>)로 보내고, 나머지 외부 트래픽(<code>0.0.0.0/0</code>)을 IGW로 보내면 퍼블릭, NAT Gateway로 보내면 프라이빗 서브넷이 됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '흔한 실수: CIDR을 너무 좁게(/24) 잡는 것',
              text: 'VPC를 처음 만들 때 10.0.0.0/24(256개 IP)처럼 너무 작게 만들면, 나중에 Kubernetes Pod IP와 Multi-AZ 서브넷을 늘릴 때 IP가 고갈되어 VPC를 통째로 새로 파야 합니다. 최소 /16(65,536개)으로 넉넉히 시작하세요.'
            },
            changes: [
              { type: 'add', text: 'Public Route Table: 0.0.0.0/0 → Internet Gateway 연결' },
              { type: 'add', text: 'Private Route Table: 0.0.0.0/0 → NAT Gateway 연결(외부 유입 불가)' }
            ],
            paper: '<b>참고 문서:</b> RFC 4632 (CIDR) &amp; AWS VPC Route Tables Specification',
            hud: [
              { label: 'VPC 내부', value: '10.0.0.0/16 → local', level: 'good' },
              { label: 'Public 기본경로', value: '0.0.0.0/0 → IGW', level: 'warn' },
              { label: 'Private 기본경로', value: '0.0.0.0/0 → NAT GW', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'pkt',
                  x: 24,
                  y: 125,
                  w: 185,
                  h: 170,
                  tone: 'sand',
                  title: '출발 패킷 검사',
                  sub: '목적지 IP 매칭',
                  badge: 'LPM RULE',
                  badgeTone: 'amber',
                  lines: ['• 10.0.20.5 → local', '• 8.8.8.8 → 0.0.0.0/0']
                },
                {
                  id: 'rt_pub',
                  x: 270,
                  y: 48,
                  w: 240,
                  h: 145,
                  tone: 'blue',
                  pulse: true,
                  title: 'Public Route Table',
                  sub: '퍼블릭 서브넷 연결',
                  badge: '→ IGW',
                  badgeTone: 'blue',
                  lines: ['• 10.0.0.0/16 → local', '• 0.0.0.0/0 → igw-01a2', '• 양방향 인터넷 통신 가능']
                },
                {
                  id: 'rt_prv',
                  x: 270,
                  y: 230,
                  w: 240,
                  h: 145,
                  tone: 'green',
                  pulse: true,
                  title: 'Private Route Table',
                  sub: '프라이빗 서브넷 연결',
                  badge: '→ NAT GW',
                  badgeTone: 'green',
                  lines: ['• 10.0.0.0/16 → local', '• 0.0.0.0/0 → nat-09f8', '• 나가는 요청만 허용']
                },
                {
                  id: 'igw',
                  x: 585,
                  y: 62,
                  w: 205,
                  h: 115,
                  tone: 'blue',
                  title: 'Internet Gateway',
                  sub: '공인 IP ↔ 사설 IP 1:1',
                  badge: 'IN + OUT',
                  badgeTone: 'blue'
                },
                {
                  id: 'nat',
                  x: 585,
                  y: 245,
                  w: 205,
                  h: 115,
                  tone: 'green',
                  title: 'NAT Gateway',
                  sub: '아웃바운드 단방향 중계',
                  badge: 'OUT ONLY',
                  badgeTone: 'green'
                }
              ],
              wires: [
                { id: 'rt1', d: 'M 209 175 C 240 175 240 120 270 120', style: 'normal' },
                { id: 'rt2', d: 'M 209 245 C 240 245 240 302 270 302', style: 'ok' },
                { id: 'rt3', d: 'M 510 120 L 585 120', style: 'normal', label: '양방향', labelX: 547, labelY: 106 },
                { id: 'rt4', d: 'M 510 302 L 585 302', style: 'ok', label: '단방향', labelX: 547, labelY: 288 }
              ],
              packets: [
                { wire: 'rt1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'rt2', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'rt3', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'rt4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Multi-AZ VPC 실전 CIDR 분할',
            badge: 'MULTI-AZ VPC',
            badgeTone: 'green',
            title: '실무 VPC는 최소 2~3개 AZ에 걸쳐 Public·App·DB 서브넷을 대칭으로 나눠 배치합니다',
            body: '<p>서브넷은 반드시 <b>단일 가용영역(AZ)</b>에 속합니다. 따라서 고가용성 서비스를 만들려면 VPC(<code>10.0.0.0/16</code>) 안에 AZ-a와 AZ-b 각각 Public·Private App·Isolated DB 서브넷을 쌍으로 만들어야 합니다.</p><p>또한 NAT Gateway도 AZ-a에 1개만 두면 AZ-a 정전 시 AZ-b의 프라이빗 서버까지 인터넷이 끊기므로, 엔터프라이즈 환경에서는 <b>AZ마다 NAT Gateway를 1개씩 독립 배치</b>해 Cross-AZ 전송비와 장애 전파를 함께 막습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실전 CIDR 번호 부여 규칙 (외우기 쉬운 대역 설계)',
              text: '10.0.1.0/24(AZ-a Public), 10.0.2.0/24(AZ-b Public) / 10.0.11.0/24(AZ-a App), 10.0.12.0/24(AZ-b App) / 10.0.21.0/24(AZ-a DB), 10.0.22.0/24(AZ-b DB)처럼 십의 자리로 계층, 일의 자리로 AZ를 구분하면 로그만 봐도 위치를 즉시 알 수 있습니다.'
            },
            changes: [
              { type: 'add', text: 'AZ-a / AZ-b 대칭 서브넷 배치 + AZ별 독립 NAT Gateway로 단일 장애점 제거' },
              { type: 'add', text: '체계적 CIDR 넘버링으로 방화벽 규칙 및 VPC Flow Logs 가독성 향상' }
            ],
            paper: '<b>참고 가이드:</b> AWS Multi-AZ VPC Reference Architecture &amp; CIDR Subnetting Best Practices',
            hud: [
              { label: 'VPC CIDR', value: '10.0.0.0/16 (65,536 IP)', level: 'good' },
              { label: '서브넷 구조', value: '2+ AZ 대칭 3-Tier', level: 'good' },
              { label: 'NAT 배치', value: 'AZ별 독립 (SPOF 제거)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'igw',
                  x: 24,
                  y: 120,
                  w: 165,
                  h: 180,
                  tone: 'blue',
                  pulse: true,
                  title: 'VPC (10.0.0.0/16)',
                  sub: 'IGW + Multi-AZ ALB',
                  badge: 'DUAL AZ',
                  badgeTone: 'blue',
                  lines: ['• 트래픽을 AZ-a/b 분산', '• 한쪽 AZ 정전에도 생존']
                },
                {
                  id: 'aza',
                  x: 245,
                  y: 48,
                  w: 545,
                  h: 145,
                  tone: 'green',
                  pulse: true,
                  title: 'AZ-a 대칭 3-Tier (10.0.{1,11,21}.0/24)',
                  sub: 'Public(ALB/NAT-a) → Private App-a → Isolated Primary DB',
                  badge: 'AZ-A',
                  badgeTone: 'green',
                  lines: ['• Public: 10.0.1.0/24 · App: 10.0.11.0/24 · DB: 10.0.21.0/24', '• AZ-a 내부 통신은 Cross-AZ 비용 0원']
                },
                {
                  id: 'azb',
                  x: 245,
                  y: 230,
                  w: 545,
                  h: 145,
                  tone: 'violet',
                  pulse: true,
                  title: 'AZ-b 대칭 3-Tier (10.0.{2,12,22}.0/24)',
                  sub: 'Public(ALB/NAT-b) → Private App-b → Isolated Standby DB',
                  badge: 'AZ-B',
                  badgeTone: 'violet',
                  lines: ['• Public: 10.0.2.0/24 · App: 10.0.12.0/24 · DB: 10.0.22.0/24', '• AZ-a 정전 시 NAT-b와 Standby DB로 무중단 지속']
                }
              ],
              wires: [
                { id: 'mz1', d: 'M 189 175 C 218 175 218 120 245 120', style: 'ok', label: '50%', labelX: 217, labelY: 124 },
                { id: 'mz2', d: 'M 189 245 C 218 245 218 302 245 302', style: 'ok', label: '50%', labelX: 217, labelY: 294 },
                { id: 'mz3', d: 'M 518 193 L 518 230', style: 'normal', label: 'DB 동기 복제', labelX: 572, labelY: 212 }
              ],
              packets: [
                { wire: 'mz1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'mz2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'mz3', kind: 'signal', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-1-2-gateways',
        unit: '1-2',
        title: 'Internet Gateway · NAT Gateway · Bastion · PrivateLink',
        subtitle: '프라이빗 서버가 외부 보안 패치를 받고, 운영자가 안전하게 접속하며, 트래픽 요금도 아끼는 관문 설계',
        tags: [
          { text: 'NAT/IGW', tone: 'blue' },
          { text: 'PrivateLink', tone: 'mint' }
        ],
        goals: [
          'NAT Gateway가 프라이빗 서버의 아웃바운드만 허용하고 인바운드를 차단하는 동작 이해',
          '전통적 Bastion Host(SSH 22 노출)에서 Session Manager(포트 0개 개방)로의 진화 파악',
          'VPC Endpoint / PrivateLink로 S3·외부 API 트래픽을 인터넷 없이 사설망 직결해 보안·비용 동시 절감'
        ],
        legend: [
          { kind: 'ok', label: '허용된 아웃바운드/사설 직결' },
          { kind: 'bad', label: '외부 인바운드 차단' },
          { kind: 'signal', label: '암호화 관리 터널(SSM)' }
        ],
        steps: [
          {
            short: 'NAT Gateway 단방향 출구',
            badge: 'OUTBOUND ONLY',
            badgeTone: 'green',
            title: 'NAT Gateway는 안에서 밖으로 나가는 패킷만 통과시키는 "일방통행 거울"입니다',
            body: '<p>프라이빗 서브넷의 API 서버도 OS 보안 패치(<code>apt update</code>)나 외부 결제(Stripe/Toss) API 호출은 해야 합니다. 이때 <span class="term">NAT Gateway</span>를 퍼블릭 서브넷에 두면, 프라이빗 서버의 사설 IP를 NAT의 공인 IP로 바꿔(SNAT) 외부에 보내고 응답만 되돌려줍니다.</p><p>반대로 외부 해커가 NAT의 공인 IP로 먼저 접속을 시도하면, NAT 변환 테이블에 기록이 없으므로 <b>즉시 폐기(Drop)</b>됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 취조실의 매직 미러(단방향 거울)',
              text: '안쪽(프라이빗 서버)에서는 바깥(외부 API)에 요청을 보내고 답을 볼 수 있지만, 바깥(인터넷)에서는 안쪽 서버가 몇 대 있는지조차 볼 수 없고 문을 열 수도 없습니다.'
            },
            changes: [
              { type: 'add', text: '프라이빗 서버가 공인 IP 없이도 외부 API 호출 및 보안 업데이트 수행' },
              { type: 'del', text: '외부에서 시작된 모든 인바운드 연결 시도를 NAT 계층에서 차단' }
            ],
            paper: '<b>참고 문서:</b> RFC 3022 (Traditional IP Network Address Translator) &amp; AWS NAT Gateway Guide',
            hud: [
              { label: '아웃바운드', value: '허용 (SNAT 변환)', level: 'good' },
              { label: '외부 인바운드', value: '원천 차단 (Drop)', level: 'good' },
              { label: '비용 주의', value: 'GB당 데이터 처리 과금', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'prv',
                  x: 24,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: 'Private API 서버',
                  sub: '10.0.10.25 (사설 IP만 보유)',
                  badge: 'PRIVATE',
                  badgeTone: 'green',
                  lines: ['• 결제 API 호출 시작', '• 출발지: 10.0.10.25', '• 외부에서 직접 접근 불가']
                },
                {
                  id: 'nat',
                  x: 300,
                  y: 95,
                  w: 215,
                  h: 225,
                  tone: 'blue',
                  pulse: true,
                  title: 'NAT Gateway',
                  sub: 'Public Subnet 배치',
                  badge: 'ONE-WAY',
                  badgeTone: 'blue',
                  lines: [
                    '• 10.0.10.25 → 52.78.x.x 변환',
                    '• 세션 테이블에 연결 기록',
                    '• 응답 패킷만 내부로 역전달',
                    '• 미등록 외부 유입: DROP!'
                  ]
                },
                {
                  id: 'ext',
                  x: 580,
                  y: 55,
                  w: 210,
                  h: 135,
                  tone: 'sand',
                  title: '외부 API / 패키지 서버',
                  sub: 'Stripe · Toss · apt repo',
                  badge: 'ALLOWED',
                  badgeTone: 'green',
                  lines: ['• NAT 공인 IP로 요청 수신', '• 정상 응답 반환']
                },
                {
                  id: 'atk',
                  x: 580,
                  y: 230,
                  w: 210,
                  h: 135,
                  tone: 'red',
                  pulse: 'bad',
                  title: '외부 공격자 스캐너',
                  sub: '무단 인바운드 접속 시도',
                  badge: 'DROPPED',
                  badgeTone: 'red',
                  lines: ['• NAT 테이블에 기록 없음', '• 패킷 즉시 폐기']
                }
              ],
              wires: [
                { id: 'n1', d: 'M 239 210 L 300 210', style: 'ok', label: '아웃바운드', labelX: 270, labelY: 195 },
                { id: 'n2', d: 'M 515 160 C 548 160 548 122 580 122', style: 'ok', label: 'SNAT', labelX: 547, labelY: 122 },
                { id: 'n3', d: 'M 580 298 C 548 298 548 255 515 255', style: 'bad', label: '차단', labelX: 547, labelY: 294 }
              ],
              packets: [
                { wire: 'n1', kind: 'ok', count: 3, speed: 0.4 },
                { wire: 'n2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'n3', kind: 'bad', count: 2, speed: 0.3 }
              ]
            }
          },
          {
            short: 'Bastion → SSM & PrivateLink 최적화',
            badge: 'MODERN ACCESS',
            badgeTone: 'violet',
            title: 'SSH 22번 포트 대신 Session Manager를 쓰고, S3 대용량 통신은 PrivateLink로 직결합니다',
            body: '<p>예전에는 프라이빗 서버에 접속하기 위해 퍼블릭 서브넷에 <span class="term">Bastion Host(점프 서버)</span>를 띄우고 SSH 22번 포트를 열었습니다. 하지만 이제는 <b>AWS Systems Manager(SSM) / OCI Bastion</b>처럼 <b>인바운드 포트를 단 1개도 열지 않고</b> IAM 인증으로 접속하는 방식이 표준입니다.</p><p>또한 프라이빗 서버가 S3로 대용량 백업을 보낼 때 NAT Gateway를 거치면 막대한 GB당 요금이 청구됩니다. <span class="term">VPC Endpoint / PrivateLink</span>를 붙이면 인터넷을 거치지 않고 클라우드 백본 사설망으로 직결되어 보안과 비용을 동시에 잡습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실무 FinOps 꿀팁: S3 Gateway Endpoint는 무료입니다',
              text: '프라이빗 서브넷에서 S3/DynamoDB를 자주 읽고 쓴다면 Gateway VPC Endpoint만 라우팅 테이블에 추가하세요. NAT Gateway 데이터 처리 비용($0.045/GB)이 0원으로 떨어집니다.'
            },
            changes: [
              { type: 'del', text: '공인 SSH 22번 포트 및 영구 SSH 개인키 관리 부담 제거' },
              { type: 'add', text: 'PrivateLink/VPC Endpoint로 S3·관리형 서비스 사설 백본 직결' }
            ],
            paper: '<b>참고 가이드:</b> AWS PrivateLink Whitepaper &amp; NIST SP 800-207 (Zero Trust Access)',
            hud: [
              { label: 'SSH 22 포트', value: '0개 개방 (SSM 터널)', level: 'good' },
              { label: 'S3 경로', value: 'VPC Endpoint 직결', level: 'good' },
              { label: 'NAT 트래픽비', value: '최대 90% 절감', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'ops',
                  x: 24,
                  y: 55,
                  w: 210,
                  h: 135,
                  tone: 'violet',
                  title: '운영자 (IAM + MFA)',
                  sub: 'SSH 키 없음 · 22포트 닫힘',
                  badge: 'SSM TUNNEL',
                  badgeTone: 'violet',
                  lines: ['• 모든 명령어 감사 로그 기록', '• 임시 권한으로만 세션 접속']
                },
                {
                  id: 'nat_old',
                  x: 24,
                  y: 235,
                  w: 210,
                  h: 135,
                  tone: 'amber',
                  faded: true,
                  title: '기존: NAT 경유 S3 전송',
                  sub: 'GB당 과금 + 외부 경로',
                  badge: '비용 낭비',
                  badgeTone: 'amber',
                  lines: ['• 대용량 로그/백업 시 요금 폭탄']
                },
                {
                  id: 'prv',
                  x: 300,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: 'Private App 서버',
                  sub: '인바운드 포트 0개 개방',
                  badge: 'ZERO PORT',
                  badgeTone: 'green',
                  lines: ['• SSM 에이전트가 아웃바운드 연결', '• PrivateLink로 S3 직접 통신', '• 인터넷 노출 면적 최소화']
                },
                {
                  id: 'ep',
                  x: 580,
                  y: 115,
                  w: 210,
                  h: 190,
                  tone: 'blue',
                  pulse: true,
                  title: 'VPC Endpoint / S3',
                  sub: '클라우드 사설 백본 직결',
                  badge: 'PRIVATELINK',
                  badgeTone: 'blue',
                  lines: ['• 패킷이 공인 인터넷 미경유', '• S3 Gateway Endpoint 무료', '• 초고속 대역폭 확보']
                }
              ],
              wires: [
                { id: 'pl1', d: 'M 234 122 C 268 122 268 175 300 175', style: 'normal', label: 'SSM', labelX: 268, labelY: 132 },
                { id: 'pl2', d: 'M 515 210 L 580 210', style: 'ok', label: '사설 직결', labelX: 547, labelY: 194 }
              ],
              packets: [
                { wire: 'pl1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'pl2', kind: 'ok', count: 3, speed: 0.44 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-1-3-sg-nacl-waf',
        unit: '1-3',
        title: 'Security Group(Stateful) vs NACL(Stateless) · WAF 방어 계층',
        subtitle: '서브넷 입구(NACL) → 서버 문지기(SG) → 웹 공격 필터(WAF)로 이어지는 3중 방화벽 아키텍처',
        tags: [
          { text: '방화벽', tone: 'violet' },
          { text: 'WAF/L7', tone: 'sand' }
        ],
        goals: [
          'Stateful 방화벽(Security Group)과 Stateless 방화벽(NACL)의 응답 패킷 처리 차이 이해',
          'NACL의 규칙 번호 우선순위(Allow/Deny)와 SG의 보안그룹 체이닝(SG-to-SG) 활용법 파악',
          'L4 방화벽으로 못 막는 SQL Injection·XSS·봇 공격을 차단하는 L7 WAF 역할 이해'
        ],
        legend: [
          { kind: 'data', label: '정상 HTTPS 요청' },
          { kind: 'bad', label: '공격 IP / SQLi 차단' },
          { kind: 'ok', label: 'Stateful 자동 응답 통과' }
        ],
        steps: [
          {
            short: 'Stateful(SG) vs Stateless(NACL)',
            badge: 'L4 FIREWALL',
            badgeTone: 'blue',
            title: 'Security Group은 들어온 손님을 기억(Stateful)하지만, NACL은 나갈 때도 신분증을 다시 검사(Stateless)합니다',
            body: '<p><span class="term">NACL(Network ACL)</span>은 <b>서브넷 경계</b>에 서서 규칙 번호 순서대로 Allow/Deny를 판정합니다. <b>Stateless(무상태)</b>이므로 요청이 들어올 때뿐 아니라 <b>응답이 나갈 때도 임시 포트(1024~65535)를 아웃바운드에 직접 열어줘야</b> 합니다.</p><p>반면 <span class="term">Security Group(SG)</span>은 <b>개별 인스턴스/ENI</b>를 감싸는 <b>Stateful(상태 저장)</b> 방화벽입니다. 인바운드 443을 허용하면 그에 대한 응답 패킷은 아웃바운드 규칙과 무관하게 자동 통과되며, <b>"ALB의 SG에서 온 요청만 허용"</b>처럼 IP가 아닌 SG ID로 연결할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 아파트 정문 경비원(NACL) vs 집 현관문(SG)',
              text: '정문 경비원(NACL)은 특정 악성 IP(차단 리스트)를 단지 입구에서 Deny로 막고 드나들 때마다 명부를 검사합니다. 집 현관문(SG)은 허용된 가족/택배만 들이고 나갈 땐 묻지 않고 보내줍니다.'
            },
            changes: [
              { type: 'add', text: 'NACL: 서브넷 단위 명시적 Deny(악성 IP 대역 차단) 지원' },
              { type: 'add', text: 'SG: Stateful 응답 자동 허용 + 보안그룹 ID 참조 체이닝' }
            ],
            paper: '<b>참고 문서:</b> AWS VPC Security Best Practices — Security Groups vs Network ACLs',
            hud: [
              { label: 'NACL', value: '서브넷 · Stateless · Deny 가능', level: 'warn' },
              { label: 'Security Group', value: '서버 · Stateful · Allow 전용', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'nacl',
                  x: 26,
                  y: 78,
                  w: 225,
                  h: 265,
                  tone: 'amber',
                  title: '① NACL (서브넷 경계)',
                  sub: 'Stateless · 번호순 평가',
                  badge: 'STATELESS',
                  badgeTone: 'amber',
                  lines: [
                    '• #100: 악성 IP → DENY',
                    '• #200: 443 IN → ALLOW',
                    '• #200: Ephemeral OUT → 필수!',
                    '• 응답 패킷도 별도 규칙 검사'
                  ]
                },
                {
                  id: 'sg_alb',
                  x: 310,
                  y: 78,
                  w: 205,
                  h: 265,
                  tone: 'blue',
                  pulse: true,
                  title: '② SG-ALB (Stateful)',
                  sub: '인스턴스/LB 문지기',
                  badge: 'STATEFUL',
                  badgeTone: 'blue',
                  lines: [
                    '• IN: 0.0.0.0/0 : 443 허용',
                    '• 응답 트래픽 자동 허용',
                    '• Allow 규칙만 존재',
                    '• 기본 정책: 모두 거부'
                  ]
                },
                {
                  id: 'sg_app',
                  x: 575,
                  y: 78,
                  w: 215,
                  h: 265,
                  tone: 'green',
                  pulse: true,
                  title: '③ SG-App (SG 체이닝)',
                  sub: 'IP 대신 SG ID 신뢰',
                  badge: 'SG → SG',
                  badgeTone: 'green',
                  lines: [
                    '• IN: Source = sg-alb : 8080',
                    '• ALB IP가 바뀌어도 유지',
                    '• SG-DB는 sg-app만 허용',
                    '• 최소 권한 계층 방어'
                  ]
                }
              ],
              wires: [
                { id: 'fw1', d: 'M 251 210 L 310 210', style: 'normal', label: '서브넷 통과', labelX: 280, labelY: 194 },
                { id: 'fw2', d: 'M 515 210 L 575 210', style: 'ok', label: 'SG 참조', labelX: 545, labelY: 194 }
              ],
              packets: [
                { wire: 'fw1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'fw2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'L7 WAF로 웹 공격 Payload 차단',
            badge: 'L7 DEFENSE',
            badgeTone: 'violet',
            title: '포트 443을 열어둔 이상, 그 안의 SQL Injection과 봇 폭주는 WAF가 막아야 합니다',
            body: '<p>NACL과 Security Group은 IP와 포트 번호(L3/L4)만 봅니다. 웹 서비스는 HTTPS 443 포트를 전 세계에 열어두어야 하므로, 해커가 정상 443 패킷 안에 <b>SQL Injection(<code>OR 1=1</code>)</b>이나 <b>XSS 스크립트</b>, <b>크리덴셜 스터핑 봇</b>을 실어 보내면 L4 방화벽은 그대로 통과시켜 버립니다.</p><p>그래서 CloudFront나 ALB 앞단에 <span class="term">WAF(Web Application Firewall)</span>를 붙여 HTTP 헤더·URL·Body 내용(L7)을 검사하고, Rate Limiting으로 초당 수천 건의 봇 요청을 엣지에서 차단합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: WAF는 만능이 아니므로 앱 코드의 파라미터 바인딩과 함께 써야 합니다',
              text: 'WAF의 OWASP 관리형 규칙은 1차 방어막으로 훌륭하지만, 오탐(False Positive) 방지를 위해 먼저 Count(탐지 전용) 모드로 로그를 검증한 뒤 Block 모드로 전환하는 것이 정석입니다.'
            },
            changes: [
              { type: 'add', text: 'L7 WAF 계층 추가로 SQLi · XSS · 과도한 Rate 요청 엣지 차단' },
              { type: 'add', text: '정상 HTTPS 요청만 ALB → App 서버로 전달해 백엔드 CPU 보호' }
            ],
            paper: '<b>참고 표준:</b> OWASP Top 10 Web Application Security Risks (2021) &amp; OWASP Core Rule Set',
            hud: [
              { label: 'L4 SG/NACL', value: 'IP · 포트 필터링', level: 'good' },
              { label: 'L7 WAF', value: 'SQLi · XSS · Rate Limit', level: 'good' },
              { label: '적용 팁', value: 'Count 모드 검증 → Block', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'req_ok',
                  x: 24,
                  y: 55,
                  w: 185,
                  h: 130,
                  tone: 'green',
                  title: '정상 사용자 요청',
                  sub: 'GET /api/courses (443)',
                  badge: 'LEGIT',
                  badgeTone: 'green',
                  lines: ['• 정상 토큰 & 파라미터']
                },
                {
                  id: 'req_bad',
                  x: 24,
                  y: 235,
                  w: 185,
                  h: 135,
                  tone: 'red',
                  pulse: 'bad',
                  title: '웹 공격 / 봇 트래픽',
                  sub: "POST /login (' OR 1=1--)",
                  badge: 'ATTACK 443',
                  badgeTone: 'red',
                  lines: ['• L4 방화벽은 443이라 통과!']
                },
                {
                  id: 'waf',
                  x: 280,
                  y: 90,
                  w: 230,
                  h: 240,
                  tone: 'violet',
                  pulse: true,
                  title: 'Cloud WAF (L7 검사)',
                  sub: 'OWASP 규칙 + Rate Limit',
                  badge: 'INSPECT L7',
                  badgeTone: 'violet',
                  lines: [
                    '• HTTP Body/Query 정밀 분석',
                    '• SQLi / XSS 패턴 → 403 차단',
                    '• IP당 5분 2000회 초과 → 차단',
                    '• 정상 요청만 오리진 전달'
                  ]
                },
                {
                  id: 'origin',
                  x: 580,
                  y: 115,
                  w: 210,
                  h: 190,
                  tone: 'blue',
                  title: 'ALB → App 클러스터',
                  sub: '정화된 트래픽만 수신',
                  badge: 'PROTECTED',
                  badgeTone: 'blue',
                  lines: ['• 악성 페이로드 0% 유입', '• 봇 폭주에도 CPU 안정 유지']
                }
              ],
              wires: [
                { id: 'wf1', d: 'M 209 120 C 245 120 245 170 280 170', style: 'ok' },
                { id: 'wf2', d: 'M 209 302 C 245 302 245 255 280 255', style: 'bad', label: '403 차단', labelX: 245, labelY: 294 },
                { id: 'wf3', d: 'M 510 210 L 580 210', style: 'ok', label: '정상만 통과', labelX: 545, labelY: 194 }
              ],
              packets: [
                { wire: 'wf1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'wf2', kind: 'bad', count: 2, speed: 0.34 },
                { wire: 'wf3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-1-4-iam-zerotrust',
        unit: '1-4',
        title: 'IAM 최소 권한 · 임시 Role/OIDC · Zero Trust 아키텍처(NIST SP 800-207)',
        subtitle: '하드코딩된 영구 키를 없애고 "절대 믿지 말고 매번 검증하라"는 현대 클라우드 보안 표준',
        tags: [
          { text: 'IAM/OIDC', tone: 'violet' },
          { text: 'Zero Trust', tone: 'mint' }
        ],
        goals: [
          '영구 Access Key의 치명적 위험과 단기 임시 토큰(IAM Role · STS · GitHub OIDC)의 동작 이해',
          '최소 권한 원칙(Least Privilege)을 Action · Resource · Condition으로 좁히는 방법 파악',
          '경계 기반 보안의 한계와 NIST SP 800-207 제로 트러스트 3대 원칙(명시적 검증·최소 권한·침해 가정) 이해'
        ],
        legend: [
          { kind: 'signal', label: 'OIDC / Role 임시 토큰 요청' },
          { kind: 'ok', label: '최소 권한 검증 통과' },
          { kind: 'bad', label: '영구 키 유출 / 과다 권한 차단' }
        ],
        steps: [
          {
            short: '영구 키 제거 & IAM Role / OIDC',
            badge: 'LEAST PRIVILEGE',
            badgeTone: 'green',
            title: '서버나 GitHub Actions에 영구 키를 심지 말고, 1시간짜리 임시 Role 토큰을 발급받으세요',
            body: '<p>개발자가 IAM User의 영구 액세스 키(<code>AKIA...</code>)를 코드나 CI 설정에 저장했다가 실수로 유출하면, 몇 분 만에 해커가 수천만 원어치 채굴 서버를 띄웁니다.</p><p>현대 클라우드에서는 EC2·Pod에 <span class="term">IAM Role(IRSA)</span>을 부착하거나, GitHub Actions에서 <span class="term">OIDC(OpenID Connect)</span> 신원 페더레이션으로 <b>15~60분 뒤 자동 만료되는 임시 토큰(STS)</b>만 발급받아 사용합니다. 유출될 고정 비밀번호 자체가 사라집니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '초보자 비유: 마스터키 vs 일회용 방문증',
              text: '영구 Access Key는 잃어버려도 자물쇠를 바꾸기 전까지 평생 열리는 "건물 마스터키"입니다. IAM Role/OIDC는 1시간 동안 3층 회의실만 열리고 자동 소멸하는 "임시 출입카드"입니다.'
            },
            changes: [
              { type: 'del', text: '코드·CI 환경변수 내 영구 IAM Access Key(AKIA) 전면 폐기' },
              { type: 'add', text: 'STS 임시 토큰(자동 회전) + 특정 버킷/경로 한정 최소 권한 정책 적용' }
            ],
            paper: '<b>참고 표준:</b> NIST SP 800-207 (2020.08), <i>Zero Trust Architecture</i>',
            hud: [
              { label: '고정 키 개수', value: '0개 (Keyless)', level: 'good' },
              { label: '토큰 수명', value: '15 ~ 60분 자동 만료', level: 'good' },
              { label: '권한 범위', value: '특정 리소스만 허용', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'pod',
                  x: 24,
                  y: 110,
                  w: 215,
                  h: 200,
                  tone: 'blue',
                  pulse: true,
                  title: 'Pod / GitHub Actions',
                  sub: '고정 Secret Key 0개',
                  badge: 'KEYLESS',
                  badgeTone: 'blue',
                  lines: ['• OIDC JWT 서명 제시', '• 메타데이터로 Role 요청', '• 메모리에만 임시 토큰 유지']
                },
                {
                  id: 'sts',
                  x: 300,
                  y: 110,
                  w: 215,
                  h: 200,
                  tone: 'violet',
                  pulse: true,
                  title: 'IAM / STS 인증 기관',
                  sub: '신뢰 정책 + 최소 권한 검사',
                  badge: 'SHORT-LIVED',
                  badgeTone: 'violet',
                  lines: ['• repo=main 브랜치인지 확인', '• 1시간 한정 임시 토큰 발급', '• CloudTrail 감사 로그 기록']
                },
                {
                  id: 'res',
                  x: 575,
                  y: 110,
                  w: 215,
                  h: 200,
                  tone: 'green',
                  title: 'S3 / Secret Vault',
                  sub: 's3:GetObject (특정 버킷만)',
                  badge: 'LEAST PRIV',
                  badgeTone: 'green',
                  lines: ['• 지정된 버킷 읽기만 허용', '• 삭제/타 리소스 접근 거부', '• 피해 반경 극소화']
                }
              ],
              wires: [
                { id: 'im1', d: 'M 239 210 L 300 210', style: 'normal', label: 'OIDC 검증', labelX: 270, labelY: 194 },
                { id: 'im2', d: 'M 515 210 L 575 210', style: 'ok', label: '임시 토큰', labelX: 545, labelY: 194 }
              ],
              packets: [
                { wire: 'im1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'im2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Zero Trust (NIST SP 800-207)',
            badge: 'ZERO TRUST',
            badgeTone: 'violet',
            title: '"사내망(VPC 안쪽)이니까 안전하다"는 가정을 버리고, 모든 내부 호출도 매번 검증합니다',
            body: '<p>과거 보안은 성벽(방화벽/VPN) 밖만 막고 안쪽은 무조건 신뢰하는 <b>경계 모델(Castle-and-Moat)</b>이었습니다. 하지만 재택근무·SaaS·마이크로서비스 시대에는 한 번 성벽이 뚫리면 공격자가 내부망을 자유롭게 횡이동(Lateral Movement)할 수 있습니다.</p><p><b>NIST SP 800-207</b> <span class="term">Zero Trust Architecture</span>는 <b>① 모든 요청을 매번 명시적으로 인증·인가(PEP/PDP)</b>하고, <b>② 마이크로서비스 간에도 mTLS로 상호 암호화</b>하며, <b>③ 내부가 이미 침해됐을 수 있다고 가정(Assume Breach)</b>해 세밀하게 격리합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: 'Zero Trust의 3대 핵심 문장',
              text: '1) Never Trust, Always Verify (네트워크 위치가 아니라 신원으로 매번 검증) · 2) Least Privilege (딱 필요한 최소 권한만) · 3) Assume Breach (뚫려도 옆 서버로 못 번지게 마이크로 세그멘테이션).'
            },
            changes: [
              { type: 'del', text: '내부 사설 IP라는 이유만으로 인증을 생략하던 암묵적 신뢰 제거' },
              { type: 'add', text: 'Policy Engine(PDP) + Enforcement Point(PEP) + 서비스 간 mTLS 적용' }
            ],
            paper: '<b>국제 표준:</b> NIST SP 800-207 (2020.08), <i>Zero Trust Architecture</i> — Section 2 Core Components (PE/PA/PEP)',
            hud: [
              { label: '암묵적 신뢰', value: '0% (내부망도 재검증)', level: 'good' },
              { label: '서비스 통신', value: 'mTLS 상호 인증 암호화', level: 'good' },
              { label: '횡이동 방어', value: '마이크로 세그멘테이션', level: 'good' }
            ],
            diagram: {
              banners: [
                {
                  type: 'wall',
                  x: 370,
                  y1: 30,
                  y2: 400,
                  label: 'Policy Enforcement Point (매 요청 인증/인가)',
                  tone: 'green'
                }
              ],
              nodes: [
                {
                  id: 'sub',
                  x: 24,
                  y: 65,
                  w: 280,
                  h: 130,
                  tone: 'blue',
                  title: '요청 주체 (Subject)',
                  sub: '사용자 기기 · 내부 마이크로서비스',
                  badge: 'UNTRUSTED',
                  badgeTone: 'amber',
                  lines: ['• 사내망/VPC 내부라도 기본 미신뢰', '• 기기 상태 + ID 토큰 + mTLS 인증서 제시']
                },
                {
                  id: 'pdp',
                  x: 24,
                  y: 230,
                  w: 280,
                  h: 145,
                  tone: 'violet',
                  pulse: true,
                  title: 'Policy Decision Point (PE/PA)',
                  sub: 'NIST SP 800-207 정책 판정 엔진',
                  badge: 'VERIFY EVERY CALL',
                  badgeTone: 'violet',
                  lines: ['• 신원 + 권한 + 기기 보안 + 위험 점수 평가', '• 요청 1건마다 동적 허용/거부 결정']
                },
                {
                  id: 'svc_ok',
                  x: 435,
                  y: 65,
                  w: 355,
                  h: 130,
                  tone: 'green',
                  pulse: true,
                  title: '인가된 리소스 (결제 API · DB)',
                  sub: 'mTLS 암호화 세션 · 최소 권한 스코프',
                  badge: 'ALLOW + AUDIT',
                  badgeTone: 'green',
                  lines: ['• 검증된 단일 작업만 수행 후 세션 종료']
                },
                {
                  id: 'lat',
                  x: 435,
                  y: 230,
                  w: 355,
                  h: 145,
                  tone: 'red',
                  faded: true,
                  pulse: 'bad',
                  title: '침해 서버의 옆 서비스 횡이동 시도',
                  sub: 'Lateral Movement 차단',
                  badge: 'DENY & ALERT',
                  badgeTone: 'red',
                  lines: ['• 인증서/권한 불일치로 즉시 차단', '• SOC/SIEM 보안 경보 자동 발송']
                }
              ],
              wires: [
                { id: 'zt1', d: 'M 164 195 L 164 230', style: 'normal', label: '실시간 평가', labelX: 215, labelY: 214 },
                { id: 'zt2', d: 'M 304 130 L 435 130', style: 'ok', label: 'mTLS 통과', labelX: 370, labelY: 114 },
                { id: 'zt3', d: 'M 304 302 L 435 302', style: 'bad', label: '횡이동 차단', labelX: 370, labelY: 286 }
              ],
              packets: [
                { wire: 'zt1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'zt2', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'zt3', kind: 'bad', count: 1, speed: 0.3 }
              ]
            }
          }
        ]
      }
    ]
  }
];
