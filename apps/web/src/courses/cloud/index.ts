import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { CloudLab } from './CloudLab';

const modules: CourseModule[] = [
  {
    id: 'cld-m1',
    code: 'Stage 1',
    title: '클라우드 네트워킹 & 보안 기초',
    color: '#059669',
    lessons: [
      {
        id: 'cld-1-1-vpc',
        unit: '1-1',
        title: 'VPC · 퍼블릭/프라이빗 서브넷 & NAT Gateway',
        subtitle: 'DB를 인터넷에서 완전히 숨기면서도 외부 보안 업데이트는 받게 만드는 표준 네트워크 설계',
        tags: [{ text: 'VPC', tone: 'mint' }, { text: '보안 아키텍처', tone: 'blue' }],
        goals: [
          'Internet Gateway(퍼블릭)와 NAT Gateway(프라이빗 아웃바운드 전용)의 역할 구분',
          '웹/프록시는 퍼블릭, API·DB는 프라이빗 서브넷에 격리하는 다층 방어 이해'
        ],
        legend: [
          { kind: 'data', label: '외부 인바운드 요청' },
          { kind: 'ok', label: '내부 격리 통신' },
          { kind: 'bad', label: '외부 직접 접근 차단' }
        ],
        steps: [
          {
            short: '서브넷 격리 구조',
            badge: 'VPC DESIGN',
            badgeTone: 'green',
            title: 'DB에는 절대 공인 IP를 주지 않고 프라이빗 서브넷 뒤에 숨깁니다',
            body: '<p><span class="term">퍼블릭 서브넷</span>에는 로드밸런서·NAT만 두고, 실제 비즈니스 서버와 DB는 <span class="term">프라이빗 서브넷</span>에 배치합니다. 외부 해커가 DB 포트를 직접 두드릴 수 없는 구조입니다.</p>',
            hud: [
              { label: 'Public', value: 'ALB / Nginx / NAT', level: 'good' },
              { label: 'Private', value: 'API · SQLite/Postgres', level: 'good' },
              { label: 'DB 외부 노출', value: '0% (완전 차단)', level: 'good' }
            ],
            diagram: {
              banners: [{ type: 'wall', x: 430, y1: 30, y2: 400, label: 'Private Subnet 방화벽 (외부 인바운드 차단)', tone: 'green' }],
              nodes: [
                { id: 'igw', x: 24, y: 125, w: 165, h: 170, tone: 'blue', title: '인터넷 & IGW', sub: '공인 인터넷 관문', badge: 'PUBLIC', badgeTone: 'blue', lines: ['• HTTPS 443 유입', '• DB 직접 접근 차단'] },
                { id: 'pub', x: 225, y: 80, w: 175, h: 255, tone: 'sand', pulse: true, title: 'Public Subnet', sub: 'ALB + NAT Gateway', badge: 'DMZ', badgeTone: 'blue', lines: ['• TLS 종료 & 라우팅', '• NAT: 내부→외부만 허용', '• 패키지 업데이트 중계'] },
                { id: 'app', x: 485, y: 65, w: 305, h: 125, tone: 'green', pulse: true, title: 'Private Subnet — App/API', sub: '공인 IP 없음 · 내부망 전용', badge: 'PRIVATE', badgeTone: 'green', lines: ['• ALB 보안그룹에서만 트래픽 허용'] },
                { id: 'db', x: 485, y: 230, w: 305, h: 130, tone: 'violet', title: 'Private Subnet — Database', sub: 'App 보안그룹에서만 접속 허용', badge: 'ISOLATED', badgeTone: 'violet', lines: ['• 외부 인터넷 직접 접근 원천 차단'] }
              ],
              wires: [
                { id: 'v1', d: 'M 189 210 L 225 210', style: 'normal' },
                { id: 'v2', d: 'M 400 155 C 440 155 445 128 485 128', style: 'ok', label: '허용', labelX: 445, labelY: 120 },
                { id: 'v3', d: 'M 638 190 L 638 230', style: 'ok', label: '내부 DB', labelX: 682, labelY: 210 }
              ],
              packets: [
                { wire: 'v1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'v2', kind: 'ok', count: 3, speed: 0.4 },
                { wire: 'v3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-1-2-iam',
        unit: '1-2',
        title: 'IAM 최소 권한 원칙 & 시크릿 관리',
        subtitle: '하드코딩된 API 키 유출 사고를 막는 역할(Role) 기반 임시 자격증명 구조',
        tags: [{ text: 'IAM', tone: 'violet' }, { text: '보안', tone: 'sand' }],
        goals: [
          '정적 루트 키 대신 단기 임시 토큰(IAM Role / OIDC)을 써야 하는 이유 이해',
          '코드 저장소와 환경변수/시크릿 매니저 분리 원칙 파악'
        ],
        legend: [
          { kind: 'bad', label: '고정 키 유출 위험' },
          { kind: 'ok', label: '단기 Role 토큰 안전 인증' }
        ],
        steps: [
          {
            short: '최소 권한 Role',
            badge: 'SECURITY',
            badgeTone: 'green',
            title: '서버에 영구 키를 심지 말고, 필요한 권한만 가진 Role을 부착합니다',
            body: '<p>Git에 실수로 올린 <code>.env</code> 키는 몇 분 만에 스캐너 봇에 탈취됩니다. 클라우드에서는 서버(VM/Pod)에 <b>최소 권한 IAM Role</b>을 연결해 1시간마다 자동 갱신되는 임시 토큰을 받아씁니다.</p>',
            hud: [
              { label: '원칙', value: 'Least Privilege', level: 'good' },
              { label: '토큰 수명', value: '단기 자동 회전', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pod', x: 26, y: 120, w: 215, h: 175, tone: 'blue', pulse: true, title: '애플리케이션 컨테이너', sub: '하드코딩 키 0개', badge: 'WORKLOAD', badgeTone: 'blue', lines: ['• 메타데이터/OIDC로 Role 요청', '• 메모리에만 임시 토큰 보관'] },
                { id: 'sts', x: 305, y: 120, w: 210, h: 175, tone: 'violet', title: 'IAM / STS 인증 서버', sub: '정책 검사 & 임시 토큰 발급', badge: 'SHORT-LIVED', badgeTone: 'violet', lines: ['• 허용된 리소스만 접근 가능', '• 1시간 뒤 자동 만료'] },
                { id: 's3', x: 580, y: 120, w: 215, h: 175, tone: 'green', title: '스토리지 / Secret Vault', sub: '감사 로그(Audit) 자동 기록', badge: 'PROTECTED', badgeTone: 'green', lines: ['• 읽기 전용 등 세밀한 권한', '• 이상 접근 즉시 탐지'] }
              ],
              wires: [
                { id: 'im1', d: 'M 241 207 L 305 207', style: 'normal', label: 'Role 요청', labelX: 273, labelY: 193 },
                { id: 'im2', d: 'M 515 207 L 580 207', style: 'ok', label: '임시 토큰', labelX: 547, labelY: 193 }
              ],
              packets: [
                { wire: 'im1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'im2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'cld-m2',
    code: 'Stage 2',
    title: '컨테이너(Docker) & 쿠버네티스',
    color: '#2563eb',
    lessons: [
      {
        id: 'cld-2-1-docker',
        unit: '2-1',
        title: 'Docker 레이어 캐싱 & 멀티스테이지 빌드',
        subtitle: '"내 PC에선 됐는데"를 끝내고 이미지 용량을 1/5로 줄이는 실전 Dockerfile 패턴',
        tags: [{ text: 'Docker', tone: 'blue' }, { text: '최적화', tone: 'mint' }],
        goals: [
          '불변 레이어 캐시 순서를 지켜 빌드 속도를 10배 높이는 방법 이해',
          '빌드 도구(Builder)와 실행 이미지(Runtime)를 분리하는 멀티스테이지 빌드 파악'
        ],
        legend: [
          { kind: 'data', label: '빌드 단계(Builder)' },
          { kind: 'ok', label: '초경량 런타임(Dist)' }
        ],
        steps: [
          {
            short: '멀티스테이지 빌드',
            badge: 'CONTAINER',
            badgeTone: 'blue',
            title: '빌드용 Node/컴파일러는 버리고, 완성된 dist만 초경량 Nginx에 담습니다',
            body: '<p>방금 만든 <b>Diagram Hub</b>의 <code>apps/web/Dockerfile</code>도 1단계(<code>node:24-slim</code>)에서 React를 빌드하고, 2단계(<code>nginx:1.27-alpine</code>)로 결과물만 복사해 이미지 크기를 수십 MB로 줄였습니다.</p>',
            hud: [
              { label: '단일 이미지', value: '~650 MB (무거움)', level: 'bad' },
              { label: '멀티스테이지', value: '~45 MB (초경량)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'b1', x: 26, y: 80, w: 345, h: 265, tone: 'amber', title: 'Stage 1: Builder (node:24-slim)', sub: '소스 컴파일 · 의존성 설치 전용', badge: '650 MB', badgeTone: 'amber', lines: ['• 1. package.json 복사 → npm install (캐시!)', '• 2. src/ 복사 → Vite & tsc 빌드', '• 빌드 끝나면 이 단계는 폐기됨'], chart: { type: 'bars', items: [{ label: 'Node+Deps', value: 90, color: '#f59e0b' }, { label: 'dist', value: 12, color: '#10b981' }] } },
                { id: 'b2', x: 448, y: 80, w: 345, h: 265, tone: 'green', pulse: true, title: 'Stage 2: Runtime (nginx:alpine)', sub: '실제 운영 서버에 올라가는 최종 이미지', badge: '45 MB', badgeTone: 'green', lines: ['• COPY --from=builder /dist 만 추출', '• 빌드 툴·소스가 없어 보안·배포 최상'], chart: { type: 'bars', items: [{ label: 'Alpine', value: 14, color: '#3b82f6' }, { label: 'dist', value: 12, color: '#10b981' }] } }
              ],
              wires: [{ id: 'dk1', d: 'M 371 212 L 448 212', style: 'ok', label: 'dist만 복사', labelX: 409, labelY: 196 }],
              packets: [{ wire: 'dk1', kind: 'ok', count: 3, speed: 0.42 }]
            }
          }
        ]
      },
      {
        id: 'cld-2-2-k8s',
        unit: '2-2',
        title: 'Kubernetes Ingress · Service · Pod 트래픽 흐름',
        subtitle: 'Pod가 죽고 새로 태어나 IP가 계속 바뀌어도 서비스가 끊기지 않는 추상화 원리',
        tags: [{ text: 'Kubernetes', tone: 'blue' }, { text: '오케스트레이션', tone: 'violet' }],
        goals: [
          'Ingress(외부 도메인/TLS) → Service(고정 가상 IP) → Pod(교체 가능한 실행 단위) 계층 이해',
          'Deployment의 자가 치유(Self-healing)가 장애 Pod를 자동 교체하는 흐름 파악'
        ],
        legend: [
          { kind: 'data', label: 'Ingress → Service' },
          { kind: 'ok', label: '정상 Pod 분산' }
        ],
        steps: [
          {
            short: 'K8s 트래픽 라우팅',
            badge: 'KUBERNETES',
            badgeTone: 'blue',
            title: 'Service가 고정 주소판 역할을 해 Pod가 교체돼도 트래픽이 안전하게 흐릅니다',
            body: '<p>쿠버네티스에서 <span class="term">Pod</span>는 언제든 죽고 새 IP로 재생성되는 소모품입니다. 앞에 고정된 <span class="term">Service</span>가 라벨 셀렉터로 살아 있는 Pod만 묶어 트래픽을 자동 분산합니다.</p>',
            hud: [
              { label: 'Pod 수명', value: '일시적 (Ephemeral)', level: 'warn' },
              { label: 'Service', value: '고정 DNS + 자동 분산', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ing', x: 24, y: 125, w: 185, h: 170, tone: 'violet', title: 'Ingress Controller', sub: 'TLS + 도메인/경로 라우팅', badge: 'L7 ENTRY', badgeTone: 'violet', lines: ['• diagram.example.com', '• /api → api-svc'] },
                { id: 'svc', x: 270, y: 125, w: 205, h: 170, tone: 'blue', pulse: true, title: 'ClusterIP Service', sub: '변하지 않는 내부 엔드포인트', badge: 'STABLE IP', badgeTone: 'blue', lines: ['• app=api 라벨 추적', '• Ready 상태 Pod만 라우팅'] },
                { id: 'p1', x: 555, y: 45, w: 235, h: 98, tone: 'green', pulse: true, title: 'Pod #1 (10.244.1.12)', sub: 'Readiness 통과 · 처리 중', badge: 'READY', badgeTone: 'green' },
                { id: 'p2', x: 555, y: 168, w: 235, h: 98, tone: 'green', pulse: true, title: 'Pod #2 (10.244.2.34)', sub: 'Readiness 통과 · 처리 중', badge: 'READY', badgeTone: 'green' },
                { id: 'p3', x: 555, y: 292, w: 235, h: 98, tone: 'amber', title: 'Pod #3 (재시작 중)', sub: '자동 복구(Self-healing) 대기', badge: 'STARTING', badgeTone: 'amber' }
              ],
              wires: [
                { id: 'ks0', d: 'M 209 210 L 270 210', style: 'normal' },
                { id: 'ks1', d: 'M 475 170 C 515 170 515 94 555 94', style: 'ok' },
                { id: 'ks2', d: 'M 475 210 L 555 210', style: 'ok' },
                { id: 'ks3', d: 'M 475 255 C 515 255 515 340 555 340', style: 'muted', label: '대기', labelX: 515, labelY: 320 }
              ],
              packets: [
                { wire: 'ks0', kind: 'data', count: 3, speed: 0.42 },
                { wire: 'ks1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'ks2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'cld-m3',
    code: 'Stage 3',
    title: '무중단 배포 & 관측성(Observability)',
    color: '#6366f1',
    lessons: [
      {
        id: 'cld-3-1-deploy',
        unit: '3-1',
        title: 'Blue-Green & Canary 무중단 배포',
        subtitle: '사용자 단 1명도 에러를 보지 않게 새 버전을 안전하게 전환하고 1초 만에 롤백하는 전략',
        tags: [{ text: 'CI/CD', tone: 'mint' }, { text: '무중단', tone: 'blue' }],
        goals: [
          'Blue-Green(즉시 전환/즉시 롤백)과 Canary(5%→25%→100% 점진 검증)의 차이 비교',
          '에러율 급등 시 자동 롤백으로 피해 반경을 최소화하는 원리 파악'
        ],
        legend: [
          { kind: 'ok', label: '안정 버전(90%)' },
          { kind: 'signal', label: '카나리 검증(10%)' }
        ],
        steps: [
          {
            short: 'Canary 점진 배포',
            badge: 'ZERO DOWNTIME',
            badgeTone: 'green',
            title: '먼저 10% 트래픽만 새 버전(v2)에 흘려보고 지표가 정상이면 100%로 확장합니다',
            body: '<p><span class="term">Canary 배포</span>는 소수 트래픽으로 새 버전의 에러율·응답시간을 실전 검증합니다. 이상이 감지되면 100% 트래픽을 즉시 기존 v1으로 돌려 피해를 10% 이내로 봉쇄합니다.</p>',
            hud: [
              { label: 'v1 (안정)', value: '90% 트래픽', level: 'good' },
              { label: 'v2 (카나리)', value: '10% 검증 중', level: 'warn' },
              { label: '롤백 시간', value: '< 5초', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'rt', x: 26, y: 125, w: 220, h: 175, tone: 'violet', pulse: true, title: '트래픽 가중치 라우터', sub: '가중치 90% : 10% 분할', badge: 'CANARY', badgeTone: 'violet', lines: ['• 에러율 < 0.1% 시 승격', '• 에러 급증 시 자동 롤백'] },
                { id: 'v1', x: 345, y: 55, w: 225, h: 135, tone: 'green', title: 'v1.0 (기존 안정 버전)', sub: '90% 트래픽 처리', badge: '90% LIVE', badgeTone: 'green', lines: ['• 검증 완료된 구버전'] },
                { id: 'v2', x: 345, y: 235, w: 225, h: 135, tone: 'blue', pulse: true, title: 'v2.0 (신규 카나리 버전)', sub: '10% 트래픽 실전 검증', badge: '10% TEST', badgeTone: 'blue', lines: ['• P99 지연·5xx 에러 모니터링'] },
                { id: 'obs', x: 630, y: 125, w: 165, h: 175, tone: 'sand', title: '자동 판정기', sub: 'Metrics 비교', badge: 'AUTO GATE', badgeTone: 'blue', lines: ['• 통과 → 100%', '• 실패 → 0% 롤백'] }
              ],
              wires: [
                { id: 'cn1', d: 'M 246 175 C 295 175 295 122 345 122', style: 'ok', label: '90%', labelX: 295, labelY: 132 },
                { id: 'cn2', d: 'M 246 250 C 295 250 295 302 345 302', style: 'normal', label: '10%', labelX: 295, labelY: 292 },
                { id: 'cn3', d: 'M 570 122 C 600 122 600 185 630 185', style: 'ok' },
                { id: 'cn4', d: 'M 570 302 C 600 302 600 240 630 240', style: 'normal' }
              ],
              packets: [
                { wire: 'cn1', kind: 'ok', count: 4, speed: 0.42 },
                { wire: 'cn2', kind: 'signal', count: 1, speed: 0.36 },
                { wire: 'cn3', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'cn4', kind: 'meta', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-3-2-obs',
        unit: '3-2',
        title: 'Observability 3대 축: Metrics · Logs · Traces',
        subtitle: '새벽 3시 장애 발생 시 5분 만에 근본 원인을 찾아내는 관측성 대시보드 설계',
        tags: [{ text: 'SRE', tone: 'violet' }, { text: '모니터링', tone: 'mint' }],
        goals: [
          'Metrics(이상 감지) → Traces(병목 구간 추적) → Logs(정확한 에러 원인) 3단계 디버깅 흐름 이해'
        ],
        legend: [
          { kind: 'data', label: '지표/추적/로그 수집' },
          { kind: 'ok', label: '근본 원인 5분 파악' }
        ],
        steps: [
          {
            short: '3대 축 연결 디버깅',
            badge: 'OBSERVABILITY',
            badgeTone: 'blue',
            title: 'Metrics로 알람을 받고, Trace로 느린 구간을 짚고, Log로 에러 줄을 확인합니다',
            body: '<p>로그만 쌓아두면 장애가 난 줄도 모릅니다. <b>Metrics(Prometheus/Grafana)</b>로 P99 지연·에러율 알람을 받고, <b>Trace ID</b>로 연결된 <b>구조화 JSON Log</b>를 열어 원인을 즉시 찾습니다.</p>',
            hud: [
              { label: 'Metrics', value: '무엇이 아픈가?', level: 'warn' },
              { label: 'Traces', value: '어디가 느린가?', level: 'good' },
              { label: 'Logs', value: '왜 실패했는가?', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm', x: 26, y: 115, w: 225, h: 190, tone: 'amber', pulse: true, title: '① Metrics (시계열 지표)', sub: 'CPU · RPS · P99 · 5xx 에러율', badge: 'DETECT', badgeTone: 'amber', lines: ['• "API 에러율 5% 돌파!"', '• Slack/Telegram 즉시 알람'] },
                { id: 't', x: 298, y: 115, w: 225, h: 190, tone: 'blue', title: '② Traces (분산 추적)', sub: '요청 1건의 서비스별 소요시간', badge: 'LOCATE', badgeTone: 'blue', lines: ['• Nginx(2ms) → API(8ms)', '• DB 쿼리(3,200ms) 병목 발견!'] },
                { id: 'l', x: 570, y: 115, w: 225, h: 190, tone: 'green', pulse: true, title: '③ Structured Logs', sub: 'trace_id로 에러 문맥 즉시 조회', badge: 'ROOT CAUSE', badgeTone: 'green', lines: ['• SQL Lock Timeout 확인', '• 인덱스 추가로 5분 만에 복구'] }
              ],
              wires: [
                { id: 'ob1', d: 'M 251 210 L 298 210', style: 'warn', label: '추적', labelX: 274, labelY: 196 },
                { id: 'ob2', d: 'M 523 210 L 570 210', style: 'ok', label: 'trace_id', labelX: 546, labelY: 196 }
              ],
              packets: [
                { wire: 'ob1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'ob2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];

const references: ReferenceItem[] = [
  { cat: 'SRE/운영', stage: 'Stage 3', year: '2016', authors: 'Betsy Beyer et al. (Google)', title: 'Site Reliability Engineering: How Google Runs Production Systems', venue: "O'Reilly Media (Free Online)", note: 'SLI/SLO/SLA와 Error Budget 기반의 현대 클라우드 운영 철학 표준서.' },
  { cat: '아키텍처', stage: 'Stage 1-2', year: '2011', authors: 'Adam Wiggins', title: 'The Twelve-Factor App', venue: '12factor.net', note: '환경변수 설정 분리, 무상태 프로세스, 로그 스트림 등 클라우드 네이티브 앱 설계 12원칙.' },
  { cat: '컨테이너/K8s', stage: 'Stage 2', year: '2024', authors: 'CNCF & Kubernetes Docs', title: 'Kubernetes Production Best Practices & Concepts', venue: 'kubernetes.io/docs', note: 'Pod/Service/Ingress/HPA/Readiness Probe 등 실전 클러스터 운영 공식 가이드.' }
];

export const cloudCourse: CoursePlugin = {
  manifest: getCourseManifest('cloud')!,
  modules,
  references,
  LabComponent: CloudLab
};
