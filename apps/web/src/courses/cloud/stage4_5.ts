import type { CourseModule } from '@diagram-hub/shared';

export const cloudStage4_5: CourseModule[] = [
  {
    id: 'cld-m4',
    code: 'Stage 4',
    title: 'Kubernetes 핵심 아키텍처',
    color: '#4f46e5',
    lessons: [
      {
        id: 'cld-4-1-k8s-arch',
        unit: '4-1',
        title: 'Control Plane(API Server · etcd · Scheduler · Controller) vs Worker Node',
        subtitle: '수백 대 서버의 컨테이너를 지휘하는 쿠버네티스 두뇌(Control Plane)와 실행 현장(Worker Node) 해부',
        tags: [
          { text: 'Kubernetes', tone: 'blue' },
          { text: '클러스터 구조', tone: 'violet' }
        ],
        goals: [
          'Control Plane 4대 컴포넌트(API Server · etcd · Scheduler · Controller Manager)의 역할 분담 이해',
          'Worker Node 3대 컴포넌트(kubelet · kube-proxy · Container Runtime)가 Pod를 실행하는 흐름 파악',
          '모든 컴포넌트가 오직 API Server를 통해서만 etcd와 소통하는 허브-스포크 설계 원리 이해'
        ],
        legend: [
          { kind: 'signal', label: 'API Server 제어 명령' },
          { kind: 'ok', label: 'etcd 상태 저장 / Pod 배치' },
          { kind: 'data', label: 'kubelet 상태 보고' }
        ],
        steps: [
          {
            short: 'Control Plane 두뇌 4총사',
            badge: 'CONTROL PLANE',
            badgeTone: 'violet',
            title: '모든 명령은 API Server로 모이고, 진실은 etcd에 기록되며, Scheduler와 Controller가 현장을 맞춥니다',
            body: '<p>구글의 15년 컨테이너 운영 논문(Borg · Omega)에서 탄생한 <span class="term">Kubernetes</span>는 클러스터를 <b>두뇌(Control Plane)</b>와 <b>근육(Worker Node)</b>으로 철저히 나눕니다.</p><p><span class="term">API Server</span>는 모든 요청의 유일한 관문이며, <span class="term">etcd</span>는 클러스터의 모든 원하는 상태(Desired State)를 Raft 합의로 저장하는 분산 Key-Value DB입니다. <span class="term">Scheduler</span>는 새 Pod가 들어갈 최적 노드를 고르고, <span class="term">Controller Manager</span>는 실제 상태를 목표 상태와 계속 일치시킵니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 대형 물류센터 관제실',
              text: 'API Server는 "관제실 접수 데스크", etcd는 "절대 잃어버리면 안 되는 중앙 장부", Scheduler는 "어느 트럭(노드)에 짐을 실을지 정하는 배차 담당", Controller는 "수량이 모자라면 즉시 채워 넣는 감독관"입니다.'
            },
            changes: [
              { type: 'add', text: 'API Server 단일 관문 + etcd Raft 분산 저장소로 일관된 클러스터 상태 관리' },
              { type: 'add', text: 'Scheduler(배치 결정)와 Controller(상태 수렴)의 느슨한 결합' }
            ],
            paper: '<b>핵심 논문:</b> Brendan Burns et al. (2016), <i>Borg, Omega, and Kubernetes</i>, ACM Queue / CACM',
            hud: [
              { label: '유일 관문', value: 'kube-apiserver', level: 'good' },
              { label: '상태 DB', value: 'etcd (Raft 3~5노드)', level: 'good' },
              { label: '운영 팁', value: 'EKS/GKE 관리형 Control Plane', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'api',
                  x: 24,
                  y: 110,
                  w: 215,
                  h: 200,
                  tone: 'violet',
                  pulse: true,
                  title: 'kube-apiserver',
                  sub: '클러스터 유일 REST 관문',
                  badge: 'HUB',
                  badgeTone: 'violet',
                  lines: ['• kubectl / CI 요청 인증·인가', '• Admission 보안 검증 수행', '• etcd에 직접 접근하는 유일 모듈']
                },
                {
                  id: 'etcd',
                  x: 300,
                  y: 44,
                  w: 215,
                  h: 100,
                  tone: 'green',
                  pulse: true,
                  title: 'etcd (Raft KV Store)',
                  sub: '클러스터의 유일한 진실(SSOT)',
                  badge: 'STATE DB',
                  badgeTone: 'green'
                },
                {
                  id: 'sch',
                  x: 300,
                  y: 166,
                  w: 215,
                  h: 100,
                  tone: 'blue',
                  title: 'kube-scheduler',
                  sub: 'CPU·RAM·Affinity 계산 후 배치',
                  badge: 'SCHEDULER',
                  badgeTone: 'blue'
                },
                {
                  id: 'ctl',
                  x: 300,
                  y: 288,
                  w: 215,
                  h: 100,
                  tone: 'sand',
                  title: 'Controller Manager',
                  sub: 'Deployment · Node 감시 루프',
                  badge: 'RECONCILE',
                  badgeTone: 'amber'
                },
                {
                  id: 'wk',
                  x: 580,
                  y: 110,
                  w: 210,
                  h: 200,
                  tone: 'green',
                  title: 'Worker Node 풀',
                  sub: '실제 앱 Pod가 실행되는 서버들',
                  badge: 'DATA PLANE',
                  badgeTone: 'green',
                  lines: ['• kubelet이 API Server 감시', '• containerd가 컨테이너 실행', '• kube-proxy가 네트워크 라우팅']
                }
              ],
              wires: [
                { id: 'ka1', d: 'M 239 160 C 270 160 270 94 300 94', style: 'ok', label: '저장', labelX: 268, labelY: 106 },
                { id: 'ka2', d: 'M 239 210 L 300 210', style: 'normal', label: '배치', labelX: 268, labelY: 196 },
                { id: 'ka3', d: 'M 239 260 C 270 260 270 338 300 338', style: 'normal', label: '감시', labelX: 268, labelY: 325 },
                { id: 'ka4', d: 'M 515 216 L 580 216', style: 'ok', label: 'Pod 할당', labelX: 547, labelY: 200 }
              ],
              packets: [
                { wire: 'ka1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'ka2', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 'ka3', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 'ka4', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Worker Node 내부 실행 흐름',
            badge: 'WORKER NODE',
            badgeTone: 'green',
            title: 'kubelet이 배정된 Pod 명세를 받아 containerd로 띄우고, kube-proxy가 네트워크를 연결합니다',
            body: '<p>실제 애플리케이션 컨테이너가 돌아가는 물리/가상 서버가 <span class="term">Worker Node</span>입니다. 각 노드에는 3개의 에이전트가 상주합니다.</p><p>① <span class="term">kubelet</span>은 API Server에서 자기 노드에 배정된 Pod 명세를 받아 컨테이너를 띄우고 헬스체크(Probe)를 보고합니다. ② <span class="term">Container Runtime(containerd / CRI-O)</span>은 OCI 이미지를 받아 리눅스 커널 격리로 실행합니다. ③ <span class="term">kube-proxy / CNI(Cilium)</span>는 Pod IP 할당과 Service 로드밸런싱 규칙을 관리합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '알아두면 좋은 변화: Docker Engine → containerd (CRI)',
              text: 'Kubernetes 1.24부터 dockershim이 제거되어 노드 런타임으로 containerd/CRI-O를 직접 씁니다. 하지만 Docker로 빌드한 이미지는 OCI 표준이므로 쿠버네티스에서 100% 그대로 실행됩니다.'
            },
            changes: [
              { type: 'add', text: 'kubelet → CRI(containerd) → Pod 실행 및 주기적 Liveness/Readiness 검증' },
              { type: 'add', text: 'CNI 플러그인(Cilium/Calico)과 kube-proxy로 노드 간 Pod 통신 연결' }
            ],
            paper: '<b>참고 도서:</b> 조훈 외 (2021), 《쿠버네티스/도커》 — Ch.3 쿠버네티스 구성 요소와 노드 통신',
            hud: [
              { label: '노드 에이전트', value: 'kubelet (Pod 생명주기)', level: 'good' },
              { label: '런타임', value: 'containerd (OCI 표준)', level: 'good' },
              { label: '네트워크', value: 'CNI + kube-proxy/eBPF', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'cp',
                  x: 24,
                  y: 120,
                  w: 180,
                  h: 180,
                  tone: 'violet',
                  title: 'Control Plane',
                  sub: 'API Server (Watch 스트림)',
                  badge: 'SPEC',
                  badgeTone: 'violet',
                  lines: ['• "Node-2에 api-pod 띄워라"', '• 상태 보고 수신']
                },
                {
                  id: 'klt',
                  x: 265,
                  y: 55,
                  w: 225,
                  h: 135,
                  tone: 'blue',
                  pulse: true,
                  title: 'kubelet (노드 반장)',
                  sub: 'PodSpec 수신 · Probe 감시',
                  badge: 'AGENT',
                  badgeTone: 'blue',
                  lines: ['• containerd에 CRI 실행 지시', '• 죽은 컨테이너 자동 재시작']
                },
                {
                  id: 'kp',
                  x: 265,
                  y: 235,
                  w: 225,
                  h: 135,
                  tone: 'sand',
                  title: 'kube-proxy / CNI (Cilium)',
                  sub: 'iptables · IPVS · eBPF',
                  badge: 'NETWORK',
                  badgeTone: 'amber',
                  lines: ['• Pod에 고유 IP 부여', '• Service 트래픽을 Pod로 전달']
                },
                {
                  id: 'pods',
                  x: 555,
                  y: 78,
                  w: 235,
                  h: 265,
                  tone: 'green',
                  pulse: true,
                  title: 'containerd → 실행 중 Pods',
                  sub: 'OCI 이미지 Pull & 커널 격리',
                  badge: 'RUNNING',
                  badgeTone: 'green',
                  lines: [
                    '• Pod A: [api-app] (10.244.2.5)',
                    '• Pod B: [worker] (10.244.2.8)',
                    '• Pod C: [app + sidecar]',
                    '• 같은 Pod 내 컨테이너는',
                    '  localhost & 볼륨 공유'
                  ]
                }
              ],
              wires: [
                { id: 'wn1', d: 'M 204 170 C 235 170 235 122 265 122', style: 'normal', label: 'Watch', labelX: 235, labelY: 124 },
                { id: 'wn2', d: 'M 204 250 C 235 250 235 302 265 302', style: 'normal', label: 'Endpoints', labelX: 235, labelY: 294 },
                { id: 'wn3', d: 'M 490 122 C 522 122 522 165 555 165', style: 'ok', label: 'CRI 실행', labelX: 522, labelY: 126 },
                { id: 'wn4', d: 'M 490 302 C 522 302 522 255 555 255', style: 'ok', label: '트래픽', labelX: 522, labelY: 294 }
              ],
              packets: [
                { wire: 'wn1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'wn3', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'wn4', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-4-2-k8s-reconcile',
        unit: '4-2',
        title: '선언형 제어 루프: Pod · ReplicaSet · Deployment 자가 치유(Self-healing)',
        subtitle: '명령을 일일이 내리지 않고 "항상 3개를 유지하라"고 선언하면 죽은 Pod를 스스로 되살리는 제어 원리',
        tags: [
          { text: '선언형', tone: 'mint' },
          { text: 'Self-healing', tone: 'blue' }
        ],
        goals: [
          '명령형(Imperative) 스크립트와 선언형(Declarative) YAML + 조정 루프(Reconciliation Loop)의 차이 이해',
          'Deployment → ReplicaSet → Pod 3단 계층 구조와 장애 Pod 자동 교체 흐름 파악',
          'Startup · Readiness · Liveness 3대 Probe가 트래픽 차단과 재시작을 정밀 제어하는 원리 습득'
        ],
        legend: [
          { kind: 'signal', label: '목표 상태 vs 현재 상태 비교' },
          { kind: 'bad', label: 'Pod 장애(Crash) 발생' },
          { kind: 'ok', label: '자동 재생성(Self-healing)' }
        ],
        steps: [
          {
            short: '선언형 제어 루프(Reconcile)',
            badge: 'DECLARATIVE',
            badgeTone: 'blue',
            title: '"어떻게(How)"가 아니라 "어떤 상태(What: replicas=3)"를 선언하면 에어컨 온도조절기처럼 맞춥니다',
            body: '<p>쿠버네티스의 핵심 철학은 <span class="term">선언형 제어 루프(Reconciliation Loop)</span>입니다. 운영자가 "서버 1번에 컨테이너 띄워"라고 명령(Imperative)하는 대신, YAML에 <b>"api Pod를 항상 3개 유지하라(Desired State)"</b>고 선언합니다.</p><p>컨트롤러는 무한 루프를 돌며 <b>현재 상태(Actual State) ≠ 목표 상태(Desired State)</b>를 감지하는 즉시 차이를 메우는 행동(생성 또는 삭제)을 자동으로 실행합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 자동차 크루즈 컨트롤 / 에어컨 24도 설정',
              text: '"지금 3분간 찬바람 틀어"(명령형)는 햇볕이 강해지면 다시 더워집니다. "항상 24도 유지"(선언형)를 걸어두면 외부 온도가 변해도 센서가 알아서 냉방을 조절합니다.'
            },
            changes: [
              { type: 'add', text: 'Observe(관찰) → Diff(차이 계산) → Act(조치) 무한 수렴 루프 가동' },
              { type: 'del', text: '장애 시 새벽에 운영자가 수동 SSH로 프로세스를 재기동하던 관행 제거' }
            ],
            paper: '<b>핵심 논문:</b> Brendan Burns et al. (2016), <i>Borg, Omega, and Kubernetes</i> — Level-triggered Reconciliation',
            hud: [
              { label: 'Desired State', value: 'replicas: 3', level: 'good' },
              { label: '제어 방식', value: 'Observe → Diff → Act', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'yaml',
                  x: 24,
                  y: 115,
                  w: 205,
                  h: 190,
                  tone: 'violet',
                  title: 'Desired State (YAML)',
                  sub: 'Deployment 선언 명세',
                  badge: 'WHAT',
                  badgeTone: 'violet',
                  lines: ['• image: api:v2.0', '• replicas: 3', '• cpu: 500m / mem: 512Mi']
                },
                {
                  id: 'loop',
                  x: 295,
                  y: 80,
                  w: 230,
                  h: 260,
                  tone: 'blue',
                  pulse: true,
                  title: 'Reconciliation Loop',
                  sub: 'Controller 무한 감시 루프',
                  badge: 'DIFF ENGINE',
                  badgeTone: 'blue',
                  lines: [
                    '• ① Observe: 현재 Pod 2개 확인',
                    '• ② Diff: 목표(3) - 현재(2) = +1',
                    '• ③ Act: 새 Pod 1개 즉시 스케줄링',
                    '• ④ 수렴 완료: 현재(3) == 목표(3)'
                  ]
                },
                {
                  id: 'act',
                  x: 590,
                  y: 115,
                  w: 200,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: 'Actual State (클러스터)',
                  sub: '목표와 자동 일치 유지',
                  badge: 'CONVERGED',
                  badgeTone: 'green',
                  lines: ['• Pod #1: Running', '• Pod #2: Running', '• Pod #3: Running (신규)']
                }
              ],
              wires: [
                { id: 'rc1', d: 'M 229 210 L 295 210', style: 'normal', label: '선언', labelX: 262, labelY: 194 },
                { id: 'rc2', d: 'M 525 170 L 590 170', style: 'ok', label: 'Act(+1)', labelX: 557, labelY: 155 },
                { id: 'rc3', d: 'M 590 250 L 525 250', style: 'normal', label: 'Observe', labelX: 557, labelY: 270 }
              ],
              packets: [
                { wire: 'rc1', kind: 'signal', count: 2, speed: 0.36 },
                { wire: 'rc2', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'rc3', kind: 'data', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: 'Deployment · ReplicaSet · Self-healing',
            badge: 'SELF-HEALING',
            badgeTone: 'green',
            title: 'Pod 하나가 OOM으로 죽거나 노드가 꺼지면 ReplicaSet이 다른 정상 노드에 즉시 새 Pod를 띄웁니다',
            body: '<p>실무에서 Pod를 단독으로 생성하는 일은 거의 없습니다. 항상 <b>Deployment → ReplicaSet → Pod</b> 3단 계층을 사용합니다. <span class="term">ReplicaSet</span>은 지정된 개수(3개)를 지키는 감시자이고, <span class="term">Deployment</span>는 버전 업그레이드(Rolling Update)와 롤백 이력을 관리합니다.</p><p>노드 장애나 크래시로 Pod #3이 죽는 순간, ReplicaSet은 죽은 Pod를 고치려 애쓰지 않고 <b>건강한 다른 워커 노드에 새 Pod #4를 즉시 생성</b>해 복구합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'PodDisruptionBudget(PDB)로 노드 점검 중 전멸 방지',
              text: '클러스터 업그레이드 중 여러 노드가 동시에 재부팅되면 Pod 3개가 한꺼번에 꺼질 수 있습니다. PDB에 minAvailable: 2를 걸어두면 최소 2개는 항상 살아있는 상태로 안전하게 교체됩니다.'
            },
            changes: [
              { type: 'del', text: '크래시/노드 장애 발생한 Pod #3 자동 격리' },
              { type: 'add', text: '정상 워커 노드에 대체 Pod #4 자동 스케줄링 및 Service 편입' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes Docs — Deployments, ReplicaSets &amp; Pod Disruption Budgets',
            hud: [
              { label: '장애 감지', value: '수 초 이내 자동 탐지', level: 'good' },
              { label: '복구 방식', value: '수리 X → 새 Pod 즉시 교체', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'dep',
                  x: 24,
                  y: 120,
                  w: 195,
                  h: 180,
                  tone: 'violet',
                  title: 'Deployment (api)',
                  sub: '버전 · 롤아웃 · 롤백 관리',
                  badge: 'v2.1',
                  badgeTone: 'violet',
                  lines: ['• strategy: RollingUpdate', '• ReplicaSet 버전 제어']
                },
                {
                  id: 'rs',
                  x: 275,
                  y: 120,
                  w: 205,
                  h: 180,
                  tone: 'blue',
                  pulse: true,
                  title: 'ReplicaSet (3/3)',
                  sub: '개수 유지 전담 컨트롤러',
                  badge: 'HEALING',
                  badgeTone: 'blue',
                  lines: ['• Pod #3 죽음 즉시 감지!', '• 정상 노드에 Pod #4 생성']
                },
                {
                  id: 'p1',
                  x: 550,
                  y: 38,
                  w: 240,
                  h: 82,
                  tone: 'green',
                  title: 'Pod #1 (Node-A)',
                  sub: 'Running · Ready',
                  badge: 'OK',
                  badgeTone: 'green'
                },
                {
                  id: 'p2',
                  x: 550,
                  y: 136,
                  w: 240,
                  h: 82,
                  tone: 'green',
                  title: 'Pod #2 (Node-B)',
                  sub: 'Running · Ready',
                  badge: 'OK',
                  badgeTone: 'green'
                },
                {
                  id: 'p3',
                  x: 550,
                  y: 234,
                  w: 240,
                  h: 76,
                  tone: 'red',
                  faded: true,
                  pulse: 'bad',
                  title: 'Pod #3 (OOMKilled)',
                  sub: '장애 발생 → 트래픽 제외',
                  badge: 'DEAD',
                  badgeTone: 'red'
                },
                {
                  id: 'p4',
                  x: 550,
                  y: 324,
                  w: 240,
                  h: 78,
                  tone: 'green',
                  pulse: true,
                  title: 'Pod #4 (Node-C 신규)',
                  sub: '자가 치유로 자동 복제 완료!',
                  badge: 'NEW',
                  badgeTone: 'green'
                }
              ],
              wires: [
                { id: 'sh1', d: 'M 219 210 L 275 210', style: 'normal' },
                { id: 'sh2', d: 'M 480 165 C 515 165 515 79 550 79', style: 'ok' },
                { id: 'sh3', d: 'M 480 195 C 515 195 515 177 550 177', style: 'ok' },
                { id: 'sh4', d: 'M 480 235 C 515 235 515 272 550 272', style: 'bad' },
                { id: 'sh5', d: 'M 480 265 C 515 265 515 363 550 363', style: 'ok', label: '자동 생성', labelX: 514, labelY: 356 }
              ],
              packets: [
                { wire: 'sh1', kind: 'signal', count: 2, speed: 0.36 },
                { wire: 'sh2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sh3', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sh5', kind: 'ok', count: 3, speed: 0.44 }
              ]
            }
          },
          {
            short: '3대 헬스체크: Startup · Readiness · Liveness',
            badge: 'PROBES',
            badgeTone: 'amber',
            title: 'Readiness 실패는 "트래픽만 잠깐 빼기", Liveness 실패는 "컨테이너 재시작"입니다',
            body: '<p>쿠버네티스가 컨테이너가 진짜 살아있는지 아는 비결은 3가지 <span class="term">Probe</span>입니다. <b>Startup Probe</b>는 Java/Spring처럼 부팅이 느린 앱이 켜지는 동안 Liveness가 성급히 죽이지 못하게 기다려 줍니다.</p><p><b>Readiness Probe</b>가 실패하면 컨테이너를 죽이지 않고 <b>Service 로드밸런서 목록에서만 빼서</b> 에러 응답을 막습니다. 반면 <b>Liveness Probe</b>가 연속 실패하면 데드락에 걸렸다고 보고 컨테이너를 <b>강제 재시작</b>합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '치명적 실수: Liveness Probe 안에서 DB 연결까지 체크하기',
              text: 'DB가 3초간 잠깐 느려졌을 때 Liveness가 DB를 체크하면, 모든 API Pod가 "자기가 고장 났다"고 착각해 동시에 전부 재시작되는 연쇄 장애(CrashLoopBackOff)가 터집니다. Liveness는 앱 프로세스 자체의 생존만, 외부 의존성 준비 여부는 Readiness에서 다루세요.'
            },
            changes: [
              { type: 'add', text: 'Readiness(/readyz): 준비 완료된 Pod에만 트래픽 유입 허용' },
              { type: 'add', text: 'Liveness(/livez): 데드락/무한대기 프로세스만 선별 재시작' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes Docs — Configure Liveness, Readiness and Startup Probes',
            hud: [
              { label: 'Startup', value: '느린 기동 보호', level: 'neutral' },
              { label: 'Readiness 실패', value: 'LB 제외 (재시작 X)', level: 'warn' },
              { label: 'Liveness 실패', value: '컨테이너 재시작', level: 'bad' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'st',
                  x: 24,
                  y: 78,
                  w: 235,
                  h: 265,
                  tone: 'sand',
                  title: '① Startup Probe',
                  sub: '초기 부팅 완료 대기',
                  badge: 'BOOT GUARD',
                  badgeTone: 'amber',
                  lines: [
                    '• 무거운 앱(JVM/ML 모델 로드)',
                    '• 통과 전까지 Liveness 유예',
                    '• 제한 시간 초과 시 재시작',
                    '• 기동 후 비활성화'
                  ]
                },
                {
                  id: 'rd',
                  x: 292,
                  y: 78,
                  w: 235,
                  h: 265,
                  tone: 'blue',
                  pulse: true,
                  title: '② Readiness Probe',
                  sub: '트래픽 수신 자격 심사',
                  badge: 'TRAFFIC GATE',
                  badgeTone: 'blue',
                  lines: [
                    '• GET /readyz (5초 간격)',
                    '• 성공 → Service Endpoints 추가',
                    '• 실패 → 트래픽만 즉시 차단',
                    '• 무중단 롤링 배포의 핵심!'
                  ]
                },
                {
                  id: 'lv',
                  x: 560,
                  y: 78,
                  w: 235,
                  h: 265,
                  tone: 'green',
                  pulse: true,
                  title: '③ Liveness Probe',
                  sub: '프로세스 교착(Deadlock) 탐지',
                  badge: 'AUTO RESTART',
                  badgeTone: 'green',
                  lines: [
                    '• GET /livez (10초 간격)',
                    '• 외부 DB 체크 절대 금지!',
                    '• 3회 연속 실패 → kubelet이',
                    '  컨테이너 강제 재시작'
                  ]
                }
              ],
              wires: [
                { id: 'pr1', d: 'M 259 210 L 292 210', style: 'ok' },
                { id: 'pr2', d: 'M 527 210 L 560 210', style: 'ok' }
              ],
              packets: [
                { wire: 'pr1', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'pr2', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-4-3-k8s-networking',
        unit: '4-3',
        title: 'Service(ClusterIP · NodePort · LB) · CoreDNS · Ingress 트래픽 흐름',
        subtitle: 'Pod IP가 시시각각 바뀌어도 외부 도메인에서 내부 컨테이너까지 단 1ms도 끊기지 않는 라우팅 계층',
        tags: [
          { text: 'K8s 네트워크', tone: 'blue' },
          { text: 'Ingress/DNS', tone: 'violet' }
        ],
        goals: [
          'Pod IP의 일시성(Ephemeral)을 감추는 Service 라벨 셀렉터와 CoreDNS(svc.namespace.svc.cluster.local) 원리 이해',
          'ClusterIP(내부 전용) · NodePort(노드 포트) · LoadBalancer(클라우드 L4) 3가지 Service 타입 구분',
          'Ingress / Gateway API가 단일 외부 LB로 여러 도메인·경로·TLS 인증서를 통합 라우팅하는 비용·운영 이점 파악'
        ],
        legend: [
          { kind: 'data', label: '외부 HTTPS → Ingress' },
          { kind: 'ok', label: 'Ready Pod 균등 분산' },
          { kind: 'signal', label: 'CoreDNS 내부 이름 해석' }
        ],
        steps: [
          {
            short: 'Ingress → Service → Ready Pod 흐름',
            badge: 'K8S ROUTING',
            badgeTone: 'blue',
            title: 'Ingress가 도메인·경로를 나누고, Service가 변하지 않는 고정 주소판 역할을 합니다',
            body: '<p>쿠버네티스에서 <span class="term">Pod</span>는 재시작될 때마다 IP가 바뀌는 소모품입니다. 그래서 <span class="term">Service(ClusterIP)</span>가 <code>app=api</code> 라벨을 가진 <b>Ready 상태 Pod 목록(Endpoints)</b>만 실시간 추적하며 고정 가상 IP와 DNS 이름을 제공합니다.</p><p>외부 트래픽이 들어올 때 서비스마다 비싼 클라우드 LoadBalancer를 따로 띄우면 비용이 폭증하므로, 앞단에 <span class="term">Ingress Controller(Nginx / ALB / Envoy Gateway)</span> 1개를 두고 도메인(<code>api.example.com</code>)과 경로(<code>/api</code>)에 따라 각 내부 Service로 분배합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 호텔 프런트(Ingress)와 내선번호(Service)',
              text: '손님(브라우저)이 "결제팀 연결해 주세요"(/pay) 하면 프런트(Ingress)가 결제팀 대표 내선번호(pay-svc)로 돌리고, 대표 번호는 지금 자리(Ready)에 앉아 있는 상담원(Pod) 중 한 명에게 자동으로 이어줍니다.'
            },
            changes: [
              { type: 'add', text: 'Ingress(L7 도메인/경로/TLS) → ClusterIP Service(고정 IP) → Ready Pod 계층 완성' },
              { type: 'add', text: 'Starting/NotReady 상태 Pod는 Service Endpoints에서 자동 제외' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes Docs — Services, Ingress &amp; Gateway API Specification',
            hud: [
              { label: 'Pod IP', value: '일시적 (Ephemeral)', level: 'warn' },
              { label: 'ClusterIP Service', value: '고정 VIP + CoreDNS', level: 'good' },
              { label: 'Ingress / Gateway', value: 'L7 도메인 · TLS 통합', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'ing',
                  x: 24,
                  y: 115,
                  w: 190,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: 'Ingress / Gateway',
                  sub: '단일 외부 LB + TLS 1.3',
                  badge: 'L7 ENTRY',
                  badgeTone: 'violet',
                  lines: ['• /api → api-svc', '• /web → web-svc', '• cert-manager 자동 HTTPS']
                },
                {
                  id: 'svc',
                  x: 275,
                  y: 115,
                  w: 205,
                  h: 190,
                  tone: 'blue',
                  pulse: true,
                  title: 'ClusterIP Service',
                  sub: 'api-svc.prod.svc (고정)',
                  badge: 'STABLE VIP',
                  badgeTone: 'blue',
                  lines: ['• selector: app=api', '• CoreDNS 자동 등록', '• Ready Pod만 분산']
                },
                {
                  id: 'p1',
                  x: 550,
                  y: 44,
                  w: 240,
                  h: 98,
                  tone: 'green',
                  pulse: true,
                  title: 'Pod #1 (10.244.1.12)',
                  sub: 'Readiness 통과 · 처리 중',
                  badge: 'READY',
                  badgeTone: 'green'
                },
                {
                  id: 'p2',
                  x: 550,
                  y: 166,
                  w: 240,
                  h: 98,
                  tone: 'green',
                  pulse: true,
                  title: 'Pod #2 (10.244.2.34)',
                  sub: 'Readiness 통과 · 처리 중',
                  badge: 'READY',
                  badgeTone: 'green'
                },
                {
                  id: 'p3',
                  x: 550,
                  y: 288,
                  w: 240,
                  h: 98,
                  tone: 'amber',
                  title: 'Pod #3 (기동 중)',
                  sub: 'Readiness 대기 → 제외됨',
                  badge: 'NOT READY',
                  badgeTone: 'amber'
                }
              ],
              wires: [
                { id: 'kn0', d: 'M 214 210 L 275 210', style: 'normal' },
                { id: 'kn1', d: 'M 480 165 C 515 165 515 93 550 93', style: 'ok' },
                { id: 'kn2', d: 'M 480 210 L 550 210', style: 'ok' },
                { id: 'kn3', d: 'M 480 255 C 515 255 515 337 550 337', style: 'muted', label: '제외', labelX: 514, labelY: 326 }
              ],
              packets: [
                { wire: 'kn0', kind: 'data', count: 3, speed: 0.42 },
                { wire: 'kn1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'kn2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'ClusterIP · NodePort · LoadBalancer 비교',
            badge: 'SERVICE TYPES',
            badgeTone: 'green',
            title: '내부 통신은 ClusterIP, 외부 통합 진입점은 Ingress + LoadBalancer 조합이 실무 표준입니다',
            body: '<p>쿠버네티스 Service 타입은 노출 범위에 따라 3단계로 계층화됩니다. <span class="term">ClusterIP</span>(기본값)는 클러스터 내부에서만 접근 가능해 DB·내부 API 보호에 쓰입니다.</p><p><span class="term">NodePort</span>는 모든 워커 노드의 30000~32767 포트를 열어 외부와 연결하고, <span class="term">LoadBalancer</span>는 그 위에 AWS NLB/ALB 같은 클라우드 공인 로드밸런서를 자동 프로비저닝합니다. 내부 마이크로서비스 간 호출은 <b>CoreDNS</b> 덕분에 <code>http://payment-svc:8080</code>처럼 짧은 이름으로 바로 호출합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '비용 팁: 마이크로서비스 20개에 LoadBalancer 20개 만들지 마세요',
              text: 'Service마다 type: LoadBalancer를 쓰면 클라우드 LB 요금이 20배 청구됩니다. 모든 내부 서비스는 무료 ClusterIP로 두고, 맨 앞 Ingress Controller 1개에만 LoadBalancer를 연결하세요.'
            },
            changes: [
              { type: 'add', text: '내부 서비스 전체를 ClusterIP로 격리하고 CoreDNS로 서비스 디스커버리' },
              { type: 'mod', text: '단일 LoadBalancer + Ingress(Gateway API)로 외부 진입점 통합' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes DNS for Services and Pods (CoreDNS Specification)',
            hud: [
              { label: 'ClusterIP', value: '내부 전용 (기본 · 무료)', level: 'good' },
              { label: 'NodePort', value: '노드 30000-32767 포트', level: 'neutral' },
              { label: 'LoadBalancer', value: 'Ingress 앞단 1개 통합', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'cip',
                  x: 24,
                  y: 68,
                  w: 238,
                  h: 285,
                  tone: 'green',
                  pulse: true,
                  title: 'ClusterIP (기본값)',
                  sub: '클러스터 내부 통신 전용',
                  badge: 'INTERNAL',
                  badgeTone: 'green',
                  lines: [
                    '• 외부 인터넷 직접 접근 불가',
                    '• CoreDNS: api.prod.svc',
                    '• DB · Redis · 내부 API 표준',
                    '• 추가 클라우드 비용 0원'
                  ]
                },
                {
                  id: 'np',
                  x: 291,
                  y: 68,
                  w: 238,
                  h: 285,
                  tone: 'amber',
                  title: 'NodePort',
                  sub: '모든 노드 :30000~32767 개방',
                  badge: 'NODE PORT',
                  badgeTone: 'amber',
                  lines: [
                    '• <NodeIP>:30080으로 진입',
                    '• 주로 개발/온프레미스 테스트',
                    '• 노드 IP 변경·포트 제약 존재',
                    '• LoadBalancer의 하위 기반'
                  ]
                },
                {
                  id: 'lb',
                  x: 558,
                  y: 68,
                  w: 238,
                  h: 285,
                  tone: 'blue',
                  pulse: true,
                  title: 'LoadBalancer + Ingress',
                  sub: '클라우드 공인 LB 1개 통합',
                  badge: 'PROD ENTRY',
                  badgeTone: 'blue',
                  lines: [
                    '• AWS ALB / NLB / OCI LB 연동',
                    '• 443 포트 단일 진입점 제공',
                    '• 도메인별 ClusterIP로 라우팅',
                    '• Gateway API로 차세대 표준화'
                  ]
                }
              ],
              wires: [
                { id: 'sv1', d: 'M 262 210 L 291 210', style: 'normal' },
                { id: 'sv2', d: 'M 529 210 L 558 210', style: 'ok' }
              ],
              packets: [
                { wire: 'sv1', kind: 'signal', count: 2, speed: 0.36 },
                { wire: 'sv2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'NetworkPolicy로 Pod 간 방화벽 잠그기',
            badge: 'ZERO TRUST K8S',
            badgeTone: 'violet',
            title: '기본 쿠버네티스는 모든 Pod끼리 통신이 열려 있습니다 — NetworkPolicy로 "기본 차단"을 걸어야 합니다',
            body: '<p>많은 초보자가 놓치는 사실은, 쿠버네티스 클러스터의 기본 네트워크 정책이 <b>Allow All(어떤 네임스페이스의 Pod든 DB Pod에 직접 접속 가능)</b>이라는 점입니다. 프론트엔드 Pod 하나가 뚫리면 공격자가 클러스터 안쪽의 결제/DB Pod로 바로 접근할 수 있습니다.</p><p>Cilium이나 Calico 같은 CNI 위에 <span class="term">NetworkPolicy</span>를 선언해 <b>① 기본 전체 차단(Default Deny All)</b>을 먼저 걸고, <b>② <code>role=api</code> 라벨을 가진 Pod에서만 <code>role=db:5432</code> 인그레스 허용</b>처럼 화이트리스트로 구멍을 뚫어야 제로 트러스트가 완성됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: Default Deny Egress 걸 때 CoreDNS(UDP/TCP 53)는 꼭 열어두세요',
              text: '아웃바운드(Egress)까지 기본 차단하면서 kube-system의 CoreDNS 53번 포트를 허용하지 않으면, 모든 Pod가 도메인 이름을 해석하지 못해 통신이 전면 마비됩니다.'
            },
            changes: [
              { type: 'add', text: 'Namespace별 Default-Deny NetworkPolicy 적용으로 기본 내부 자유통신 차단' },
              { type: 'add', text: 'Pod 라벨 기반 화이트리스트(Ingress→API→DB) 마이크로 세그멘테이션 구현' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes Network Policies &amp; Cilium eBPF Zero Trust Networking',
            hud: [
              { label: 'K8s 기본값', value: 'All-to-All 개방 (위험)', level: 'bad' },
              { label: 'NetworkPolicy', value: 'Default Deny + 라벨 허용', level: 'good' },
              { label: '필수 예외', value: 'CoreDNS UDP/TCP 53 허용', level: 'warn' }
            ],
            diagram: {
              banners: [
                {
                  type: 'wall',
                  x: 425,
                  y1: 30,
                  y2: 400,
                  label: 'NetworkPolicy (Cilium / Calico eBPF)',
                  tone: 'green'
                }
              ],
              nodes: [
                {
                  id: 'api',
                  x: 24,
                  y: 62,
                  w: 330,
                  h: 135,
                  tone: 'green',
                  pulse: true,
                  title: 'Pod: role=api (허가된 호출자)',
                  sub: '라벨 일치 → DB:5432 통신 허용',
                  badge: 'ALLOWED',
                  badgeTone: 'green',
                  lines: ['• from: podSelector { role: api }', '• port: 5432 (TCP) 명시적 허용']
                },
                {
                  id: 'web',
                  x: 24,
                  y: 232,
                  w: 330,
                  h: 138,
                  tone: 'red',
                  pulse: 'bad',
                  title: 'Pod: role=frontend (침해 가정)',
                  sub: 'DB 직접 접근 시도 → 커널에서 즉시 DROP',
                  badge: 'BLOCKED',
                  badgeTone: 'red',
                  lines: ['• 화이트리스트에 없는 라벨', '• 횡이동(Lateral Movement) 차단']
                },
                {
                  id: 'db',
                  x: 485,
                  y: 110,
                  w: 305,
                  h: 200,
                  tone: 'violet',
                  pulse: true,
                  title: 'Pod: role=db (보호 대상)',
                  sub: 'Default Deny All 적용 완료',
                  badge: 'ZERO TRUST',
                  badgeTone: 'violet',
                  lines: ['• 오직 role=api의 5432만 수락', '• 타 네임스페이스 접근 0%', '• eBPF 레벨 초고속 패킷 필터링']
                }
              ],
              wires: [
                { id: 'np1', d: 'M 354 130 C 420 130 420 175 485 175', style: 'ok', label: '허용', labelX: 420, labelY: 120 },
                { id: 'np2', d: 'M 354 300 C 420 300 420 250 485 250', style: 'bad', label: 'DROP', labelX: 420, labelY: 312 }
              ],
              packets: [
                { wire: 'np1', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'np2', kind: 'bad', count: 2, speed: 0.3 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-4-4-k8s-state',
        unit: '4-4',
        title: 'ConfigMap · Secret · PVC/StorageClass · StatefulSet 상태 관리',
        subtitle: '설정과 비밀키는 분리 주입하고, DB처럼 고유한 이름과 디스크가 필요한 앱을 다루는 쿠버네티스 저장 계층',
        tags: [
          { text: 'Config/Secret', tone: 'violet' },
          { text: 'PVC/StatefulSet', tone: 'mint' }
        ],
        goals: [
          'ConfigMap(일반 설정)과 Secret(민감 정보 · External Secrets 연동)을 Pod 환경변수/볼륨으로 분리 주입하는 법 이해',
          'PVC(볼륨 요청서) → StorageClass(동적 생성기) → PV(실제 EBS 디스크) 바인딩 흐름 파악',
          'Deployment(무상태 쌍둥이)와 StatefulSet(고정 호스트명 db-0, db-1 + 전용 PVC)의 결정적 차이 이해'
        ],
        legend: [
          { kind: 'signal', label: '설정 · 시크릿 외부 주입' },
          { kind: 'ok', label: '동적 볼륨(PVC → EBS) 마운트' }
        ],
        steps: [
          {
            short: 'ConfigMap · Secret & External Secrets',
            badge: 'CONFIG & SECRET',
            badgeTone: 'violet',
            title: 'K8s Secret은 기본 Base64 인코딩일 뿐입니다 — 운영에서는 KMS 암호화와 External Secrets를 씁니다',
            body: '<p><span class="term">ConfigMap</span>은 포트·로그 레벨 같은 비민감 설정을, <span class="term">Secret</span>은 DB 비밀번호·TLS 인증서를 컨테이너 이미지에서 분리해 환경변수나 마운트 파일로 주입합니다.</p><p>주의할 점은 쿠버네티스 기본 <code>Secret</code>이 암호화가 아니라 단순 <b>Base64 인코딩</b>이라는 사실입니다. 따라서 실무에서는 Git에 Secret YAML을 절대 커밋하지 않고, <b>etcd KMS 암호화</b>와 함께 <b>External Secrets Operator(ESO)</b>로 AWS Secrets Manager / Vault에서 안전하게 동기화합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '함정: Base64는 암호화가 아닙니다!',
              text: 'echo "c2VjcmV0" | base64 -d 한 줄이면 누구나 1초 만에 복호화합니다. GitOps 저장소에는 Sealed Secrets나 ExternalSecret 참조 정의만 올리고 실제 비밀값은 Vault/Secrets Manager에 두세요.'
            },
            changes: [
              { type: 'add', text: 'External Secrets Operator로 클라우드 Vault → K8s Secret 자동 동기화' },
              { type: 'del', text: 'Git 저장소 내 평문/Base64 Secret YAML 직접 커밋 금지' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes Docs — Good Practices for Kubernetes Secrets &amp; External Secrets Operator',
            hud: [
              { label: 'ConfigMap', value: '일반 설정 (YAML/ENV)', level: 'good' },
              { label: '기본 Secret', value: 'Base64 (암호화 아님!)', level: 'warn' },
              { label: '운영 표준', value: 'Vault / Secrets Manager + ESO', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'cm',
                  x: 24,
                  y: 55,
                  w: 225,
                  h: 135,
                  tone: 'blue',
                  title: 'ConfigMap (일반 설정)',
                  sub: 'LOG_LEVEL=info, API_TIMEOUT=5s',
                  badge: 'PLAIN CONFIG',
                  badgeTone: 'blue',
                  lines: ['• Git에 안전하게 버전 관리', '• 환경별(dev/prod) 분리']
                },
                {
                  id: 'vault',
                  x: 24,
                  y: 230,
                  w: 225,
                  h: 140,
                  tone: 'violet',
                  pulse: true,
                  title: 'AWS Secrets Manager / Vault',
                  sub: 'KMS 암호화 + 자동 키 회전',
                  badge: 'ENCRYPTED',
                  badgeTone: 'violet',
                  lines: ['• DB_PASSWORD · JWT_KEY 보관', '• 감사 로그 & 최소 권한 접근']
                },
                {
                  id: 'eso',
                  x: 315,
                  y: 230,
                  w: 190,
                  h: 140,
                  tone: 'sand',
                  pulse: true,
                  title: 'External Secrets',
                  sub: '안전 동기화 오퍼레이터',
                  badge: 'ESO SYNC',
                  badgeTone: 'amber',
                  lines: ['• IAM Role로 비밀 조회', '• K8s Secret 자동 갱신']
                },
                {
                  id: 'pod',
                  x: 565,
                  y: 95,
                  w: 225,
                  h: 225,
                  tone: 'green',
                  pulse: true,
                  title: 'Application Pod',
                  sub: '이미지 수정 없이 설정 주입',
                  badge: '12-FACTOR',
                  badgeTone: 'green',
                  lines: [
                    '• envFrom: ConfigMap + Secret',
                    '• 또는 /etc/secrets 파일 마운트',
                    '• tmpfs(메모리)에 마운트되어',
                    '  노드 디스크에 흔적 미남김'
                  ]
                }
              ],
              wires: [
                { id: 'cs1', d: 'M 249 122 C 400 122 480 155 565 155', style: 'normal', label: '설정 주입', labelX: 405, labelY: 118 },
                { id: 'cs2', d: 'M 249 300 L 315 300', style: 'ok', label: 'KMS', labelX: 282, labelY: 286 },
                { id: 'cs3', d: 'M 505 300 C 535 300 535 255 565 255', style: 'ok', label: '시크릿 주입', labelX: 535, labelY: 294 }
              ],
              packets: [
                { wire: 'cs1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'cs2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'cs3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'PVC 동적 프로비저닝 & StatefulSet',
            badge: 'STATEFUL WORKLOAD',
            badgeTone: 'green',
            title: 'StatefulSet은 각 Pod에 고정 이름(db-0, db-1)과 자기 전용 디스크(PVC)를 영구 매칭합니다',
            body: '<p>쿠버네티스 스토리지는 개발자가 <span class="term">PVC(PersistentVolumeClaim, "SSD 50GB 주세요")</span>를 제출하면 <span class="term">StorageClass</span>가 클라우드 API를 호출해 실제 EBS 디스크(PV)를 자동 생성·부착하는 <b>동적 프로비저닝</b>으로 동작합니다.</p><p>PostgreSQL · Kafka · Redis Cluster처럼 <b>고유한 순서와 개별 디스크가 필요한 앱</b>은 Deployment 대신 <span class="term">StatefulSet</span>을 씁니다. <code>db-0</code>가 죽고 다른 노드에서 되살아나도 여전히 <code>db-0</code>라는 고정 DNS와 기존 <code>pvc-db-0</code> 디스크를 정확히 다시 찾아 붙습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실무 조언: 정말 운영 DB를 K8s StatefulSet에 직접 올릴까요?',
              text: '초중급 팀이라면 무상태 앱은 K8s Deployment에 올리고, DB는 AWS RDS/Aurora 같은 관리형 DB(PaaS)에 맡기는 것이 백업·패치·장애조치 면에서 훨씬 안전하고 생산적입니다.'
            },
            changes: [
              { type: 'add', text: 'PVC → StorageClass(CSI 드라이버) → 클라우드 블록 볼륨 자동 생성' },
              { type: 'add', text: 'StatefulSet으로 고정 네트워크 ID(db-0, db-1) + Pod별 1:1 전용 PVC 보장' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes Docs — StatefulSets &amp; Container Storage Interface (CSI)',
            hud: [
              { label: 'Deployment', value: '무작위 이름 · 디스크 공유/없음', level: 'neutral' },
              { label: 'StatefulSet', value: 'db-0/db-1 고정 + 1:1 전용 PVC', level: 'good' },
              { label: 'StorageClass', value: 'EBS/Disk 자동 프로비저닝', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'sts',
                  x: 24,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'violet',
                  title: 'StatefulSet (db)',
                  sub: 'Headless Service + 순서 보장',
                  badge: 'ORDERED',
                  badgeTone: 'violet',
                  lines: ['• 0 → 1 순서대로 생성', '• volumeClaimTemplates로', '  Pod마다 개별 PVC 자동 생성']
                },
                {
                  id: 'p0',
                  x: 280,
                  y: 55,
                  w: 205,
                  h: 135,
                  tone: 'green',
                  pulse: true,
                  title: 'Pod: db-0 (Primary)',
                  sub: '고정 DNS: db-0.db-svc',
                  badge: 'IDENTITY #0',
                  badgeTone: 'green',
                  lines: ['• 재시작해도 db-0 유지', '• pvc-db-0만 영구 부착']
                },
                {
                  id: 'p1',
                  x: 280,
                  y: 232,
                  w: 205,
                  h: 135,
                  tone: 'blue',
                  pulse: true,
                  title: 'Pod: db-1 (Replica)',
                  sub: '고정 DNS: db-1.db-svc',
                  badge: 'IDENTITY #1',
                  badgeTone: 'blue',
                  lines: ['• db-0으로부터 복제 수신', '• pvc-db-1만 영구 부착']
                },
                {
                  id: 'v0',
                  x: 555,
                  y: 55,
                  w: 235,
                  h: 135,
                  tone: 'sand',
                  title: 'PVC-0 → EBS Volume #0',
                  sub: 'StorageClass: gp3 (CSI 동적)',
                  badge: '1:1 DISK',
                  badgeTone: 'amber',
                  lines: ['• Retain 정책으로 삭제 보호']
                },
                {
                  id: 'v1',
                  x: 555,
                  y: 232,
                  w: 235,
                  h: 135,
                  tone: 'sand',
                  title: 'PVC-1 → EBS Volume #1',
                  sub: 'StorageClass: gp3 (CSI 동적)',
                  badge: '1:1 DISK',
                  badgeTone: 'amber',
                  lines: ['• 노드 이동 시 볼륨 자동 재연결']
                }
              ],
              wires: [
                { id: 'sf1', d: 'M 219 170 C 250 170 250 122 280 122', style: 'ok' },
                { id: 'sf2', d: 'M 219 250 C 250 250 250 300 280 300', style: 'normal' },
                { id: 'sf3', d: 'M 485 122 L 555 122', style: 'ok', label: '마운트', labelX: 520, labelY: 108 },
                { id: 'sf4', d: 'M 485 300 L 555 300', style: 'ok', label: '마운트', labelX: 520, labelY: 286 }
              ],
              packets: [
                { wire: 'sf1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sf3', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sf4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'cld-m5',
    code: 'Stage 5',
    title: '탄력적 확장 & 분산 시스템 복원력',
    color: '#7c3aed',
    lessons: [
      {
        id: 'cld-5-1-autoscaling',
        unit: '5-1',
        title: '오토스케일링 3계층: HPA(Pod) · VPA(리소스) · Cluster Autoscaler(노드)',
        subtitle: '트래픽이 10배 폭주할 때 Pod를 늘리고, 노드가 꽉 차면 VM까지 자동으로 늘려 주는 3단 탄력성',
        tags: [
          { text: 'Auto Scaling', tone: 'mint' },
          { text: 'HPA/Karpenter', tone: 'blue' }
        ],
        goals: [
          'HPA(Pod 수평 증감), VPA(CPU/RAM 요청치 최적화), Cluster Autoscaler/Karpenter(워커 노드 증설)의 역할 구분',
          'HPA 수식(desired = ceil(current × metric / target))과 Pod Request 설정이 필수인 이유 이해',
          '트래픽 급감 시 진동(Flapping)을 막는 Cooldown/Stabilization Window와 KEDA 이벤트 기반 스케일링 파악'
        ],
        legend: [
          { kind: 'signal', label: '지표 수집 · 스케일 판정' },
          { kind: 'ok', label: 'Pod / 노드 자동 증설' },
          { kind: 'warn', label: 'Pending 상태(노드 부족)' }
        ],
        steps: [
          {
            short: 'HPA(Pod) + Cluster Autoscaler(Node) 연동',
            badge: '2-TIER SCALING',
            badgeTone: 'green',
            title: 'HPA가 Pod를 늘렸는데 자리가 없어 Pending이 뜨면, Cluster Autoscaler/Karpenter가 새 VM을 띄웁니다',
            body: '<p>쿠버네티스 오토스케일링은 2단계가 톱니바퀴처럼 맞물려 돌아갑니다. 먼저 <span class="term">HPA(Horizontal Pod Autoscaler)</span>가 CPU 사용률이나 초당 요청 수(RPS)를 보고 목표치(예: 70%)를 넘으면 Pod 복제본을 <code>2 → 6</code>개로 늘립니다.</p><p>새로 생긴 Pod 중 일부가 기존 노드의 CPU/RAM 부족으로 <b>Pending(배치 대기)</b> 상태에 걸리면, <span class="term">Cluster Autoscaler</span> 또는 <span class="term">Karpenter</span>가 이를 감지해 클라우드 API로 새 워커 노드를 30~90초 만에 자동 프로비저닝합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '흔한 실수: resources.requests를 안 적고 HPA를 거는 것',
              text: 'HPA의 CPU 70% 기준은 "노드 전체 CPU"가 아니라 Pod에 선언된 resources.requests.cpu 대비 비율입니다! requests를 누락하면 HPA가 현재 사용률을 계산하지 못해 영원히 작동하지 않습니다.'
            },
            changes: [
              { type: 'add', text: 'HPA: CPU/RPS 지표 기반 Pod 수평 자동 확장 (minReplicas ~ maxReplicas)' },
              { type: 'add', text: 'Karpenter / CA: Pending Pod 감지 시 최적 스펙 워커 노드 자동 프로비저닝' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes HorizontalPodAutoscaler Algorithm &amp; Karpenter Provisioning Architecture',
            hud: [
              { label: 'HPA 공식', value: 'ceil(현재 × 실측/목표)', level: 'good' },
              { label: '노드 확장', value: 'Pending 감지 → VM 추가', level: 'good' },
              { label: '필수 전제', value: 'requests.cpu 명시 필수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'met',
                  x: 24,
                  y: 115,
                  w: 185,
                  h: 190,
                  tone: 'amber',
                  pulse: true,
                  title: '① Metrics Server',
                  sub: 'CPU 92% (목표 70% 초과!)',
                  badge: 'SPIKE',
                  badgeTone: 'amber',
                  lines: ['• 트래픽 3배 급증 감지', '• 15초마다 지표 수집']
                },
                {
                  id: 'hpa',
                  x: 265,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'blue',
                  pulse: true,
                  title: '② HPA Controller',
                  sub: 'Pod 수평 확장 (2 → 5 Pods)',
                  badge: 'POD SCALE',
                  badgeTone: 'blue',
                  lines: ['• desired = ceil(2 × 92/70) = 3+', '• Stabilization Window(5분)로', '  축소 시 출렁임(Flapping) 방지']
                },
                {
                  id: 'ca',
                  x: 545,
                  y: 48,
                  w: 245,
                  h: 140,
                  tone: 'violet',
                  pulse: true,
                  title: '③ Karpenter / CA',
                  sub: 'Pending Pod 감지 시 노드 추가',
                  badge: 'NODE SCALE',
                  badgeTone: 'violet',
                  lines: ['• 기존 노드 자원 부족 → Pending', '• 클라우드 VM 즉시 자동 생성']
                },
                {
                  id: 'vpa',
                  x: 545,
                  y: 230,
                  w: 245,
                  h: 140,
                  tone: 'green',
                  title: '보조: VPA & KEDA',
                  sub: '스펙 추천 · 큐 길이 기반 확장',
                  badge: 'RIGHT-SIZING',
                  badgeTone: 'green',
                  lines: ['• VPA: 적정 CPU/RAM 수치 추천', '• KEDA: SQS/Kafka 큐 0→N 확장']
                }
              ],
              wires: [
                { id: 'as1', d: 'M 209 210 L 265 210', style: 'warn', label: '92%', labelX: 237, labelY: 194 },
                { id: 'as2', d: 'M 480 170 C 512 170 512 118 545 118', style: 'ok', label: 'Pending', labelX: 512, labelY: 122 },
                { id: 'as3', d: 'M 480 250 C 512 250 512 300 545 300', style: 'muted', label: '연계', labelX: 512, labelY: 294 }
              ],
              packets: [
                { wire: 'as1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'as2', kind: 'ok', count: 3, speed: 0.44 }
              ]
            }
          },
          {
            short: 'Flapping 방지 & 예측/이벤트 스케일링',
            badge: 'SCALING TUNING',
            badgeTone: 'violet',
            title: '확장은 빠르게(Scale-out), 축소는 천천히(Scale-in) 해야 진동 장애를 막을 수 있습니다',
            body: '<p>트래픽이 1분마다 출렁일 때 HPA가 Pod를 늘렸다 줄였다 반복하면(<span class="term">Flapping / Thrashing</span>) 기동 중 부하와 연결 끊김이 겹쳐 오히려 응답 시간이 나빠집니다.</p><p>따라서 실무에서는 <b>Scale-out은 15~30초 내 공격적으로</b> 반응하고, <b>Scale-in은 5분(300초) 안정화 윈도우</b>를 두어 서서히 줄입니다. 또한 선착순 티켓팅처럼 예측 가능한 급증에는 <b>예약 스케일링(Scheduled Scaling)</b>으로 10분 전에 미리 워밍업해 둡니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '주의: HPA와 VPA를 같은 CPU 지표에 동시에 걸면 서로 싸웁니다',
              text: 'HPA가 CPU 보고 Pod를 늘리려 할 때 VPA가 Pod 크기를 키우려 들면 충돌합니다. VPA는 Recommendation(추천) 모드로 쓰거나, HPA는 RPS/큐 길이(Custom Metric)에 걸어 역할을 분리하세요.'
            },
            changes: [
              { type: 'add', text: '비대칭 정책: 빠른 Scale-out + 300초 Stabilization Scale-in으로 안정화' },
              { type: 'add', text: '예측 가능한 이벤트(세일/출근 피크)는 사전 예약 워밍업 적용' }
            ],
            paper: '<b>참고 가이드:</b> CNCF KEDA (Kubernetes Event-driven Autoscaling) &amp; HPA Behavior Policies',
            hud: [
              { label: 'Scale-out', value: '즉시 반응 (트래픽 흡수)', level: 'good' },
              { label: 'Scale-in', value: '300초 대기 (진동 방지)', level: 'good' },
              { label: '티켓팅/세일', value: '사전 예약 워밍업 필수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'trf',
                  x: 24,
                  y: 68,
                  w: 365,
                  h: 285,
                  tone: 'blue',
                  title: '트래픽 급증 vs Pod 용량 곡선',
                  sub: '실선: 필요 용량 · 점선: HPA 안정화 유지',
                  badge: 'ASYMMETRIC',
                  badgeTone: 'blue',
                  lines: ['• 급증 시 즉시 Pod 증설(여유율 30%)', '• 급감 후 5분간 계단식 안전 축소'],
                  chart: {
                    type: 'equity',
                    series: [
                      { label: '유입 트래픽', color: '#f59e0b', points: [20, 25, 85, 92, 60, 45, 30, 25] },
                      { label: 'HPA 가용 용량', color: '#10b981', dashed: true, points: [35, 35, 95, 110, 110, 80, 55, 40] }
                    ]
                  }
                },
                {
                  id: 'rules',
                  x: 430,
                  y: 68,
                  w: 362,
                  h: 285,
                  tone: 'green',
                  pulse: true,
                  title: '실전 오토스케일링 4대 튜닝 규칙',
                  sub: '장애 없는 탄력성 체크리스트',
                  badge: 'BEST PRACTICE',
                  badgeTone: 'green',
                  lines: [
                    '• 1. Headroom 확보: 목표 CPU 60~70% 설정',
                    '• 2. minReplicas >= 2 (Multi-AZ 분산)',
                    '• 3. 이미지 경량화로 Pod 기동 < 15초 유지',
                    '• 4. DB 커넥션 풀 상한도 Pod 최대치에 맞춰',
                    '     미리 계산 (PgBouncer / RDS Proxy)'
                  ]
                }
              ],
              wires: [
                { id: 'fl1', d: 'M 389 210 L 430 210', style: 'ok' }
              ],
              packets: [{ wire: 'fl1', kind: 'ok', count: 2, speed: 0.36 }]
            }
          }
        ]
      },
      {
        id: 'cld-5-2-message-queue',
        unit: '5-2',
        title: '메시지 큐(SQS · RabbitMQ · Kafka) 기반 비동기 디커플링 & 백프레셔',
        subtitle: '주문이 초당 1만 건 몰려도 결제 API가 안 죽고, 워커가 자기 속도로 안전하게 소화하는 완충 장치',
        tags: [
          { text: '비동기 큐', tone: 'violet' },
          { text: 'Kafka/SQS', tone: 'mint' }
        ],
        goals: [
          '동기 직결 호출의 연쇄 지연 문제와 메시지 큐 기반 비동기 디커플링(Load Leveling) 원리 이해',
          'SQS/RabbitMQ(작업 큐 · 소비 후 삭제)와 Apache Kafka(분산 로그 · 파티션 · 리플레이)의 구조 차이 파악',
          '중복 전달(At-least-once)에 대비한 멱등성 키(Idempotency Key)와 백프레셔 제어 이해'
        ],
        legend: [
          { kind: 'data', label: '폭주 이벤트 발행(Producer)' },
          { kind: 'ok', label: '일정 속도 소비(Consumer)' },
          { kind: 'signal', label: '멱등성 검증 / 오프셋 커밋' }
        ],
        steps: [
          {
            short: '동기 직결 vs 비동기 큐 완충(Load Leveling)',
            badge: 'DECOUPLING',
            badgeTone: 'green',
            title: '주문 직후 이메일·영수증·포인트 적립을 큐에 넣으면 응답이 3초 → 80ms로 빨라지고 폭주를 버팁니다',
            body: '<p>사용자가 "결제하기"를 눌렀을 때 주문 서버가 <b>이메일 발송 → 알림톡 → 포인트 적립 → 재고 분석</b>까지 모두 동기(Synchronous)로 기다리면, 알림 서버가 느려지는 순간 결제까지 같이 실패합니다.</p><p>중간에 <span class="term">메시지 큐(SQS · RabbitMQ · Kafka)</span>를 두면, 주문 서버는 이벤트만 큐에 넣고 <b>80ms 만에 즉시 응답</b>합니다. 트래픽이 초당 1만 건 폭주해도 큐가 댐(저수지)처럼 충격을 흡수하고, 뒤쪽 워커는 DB가 감당할 수 있는 <b>일정한 속도(Backpressure)</b>로 안전하게 처리합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 카페 진동벨과 주문표 꽂이',
              text: '손님이 50명 몰렸을 때 계산대 직원(API)이 직접 커피까지 내려주면 줄이 멈춥니다. 주문표만 레일(Queue)에 꽂고 진동벨을 주면, 바리스타(Worker)들이 자기 속도에 맞춰 안전하게 음료를 완성합니다.'
            },
            changes: [
              { type: 'add', text: 'API(Producer)와 후처리(Consumer) 사이 메시지 큐 배치로 시간·장애 결합 해제' },
              { type: 'add', text: '큐 깊이(Queue Depth) 기반 KEDA 워커 오토스케일링 연동' }
            ],
            paper: '<b>참고 도서:</b> Martin Kleppmann (2017), <i>DDIA</i> — Ch.11 Stream Processing &amp; Messaging Systems',
            hud: [
              { label: 'API 응답시간', value: '3,200ms → 80ms', level: 'good' },
              { label: '폭주 흡수', value: 'Queue 저수지 완충', level: 'good' },
              { label: '워커 장애 시', value: '메시지 보관 후 재처리', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'prod',
                  x: 24,
                  y: 115,
                  w: 190,
                  h: 190,
                  tone: 'amber',
                  pulse: true,
                  title: '주문 API (Producer)',
                  sub: '초당 10,000건 급증 유입',
                  badge: 'FAST ACK',
                  badgeTone: 'amber',
                  lines: ['• 주문 DB 저장 + 이벤트 발행', '• 80ms 만에 고객에게 완료 응답', '• 후처리 서버 장애와 무관!']
                },
                {
                  id: 'mq',
                  x: 275,
                  y: 95,
                  w: 225,
                  h: 230,
                  tone: 'violet',
                  pulse: true,
                  title: 'Message Queue / Kafka',
                  sub: '충격 흡수 댐 (Load Leveling)',
                  badge: 'BUFFER',
                  badgeTone: 'violet',
                  lines: [
                    '• [Msg 1] [Msg 2] [Msg 3] ...',
                    '• 폭주 트래픽을 안전하게 적재',
                    '• 워커 처리 속도대로 전달',
                    '• Multi-AZ 디스크 영속 보관'
                  ]
                },
                {
                  id: 'c1',
                  x: 565,
                  y: 48,
                  w: 225,
                  h: 98,
                  tone: 'green',
                  pulse: true,
                  title: 'Worker #1 (알림 발송)',
                  sub: '일정 속도로 안전 소비',
                  badge: 'CONSUMER',
                  badgeTone: 'green'
                },
                {
                  id: 'c2',
                  x: 565,
                  y: 166,
                  w: 225,
                  h: 98,
                  tone: 'blue',
                  pulse: true,
                  title: 'Worker #2 (포인트 적립)',
                  sub: '멱등성 키 검증 후 반영',
                  badge: 'IDEMPOTENT',
                  badgeTone: 'blue'
                },
                {
                  id: 'c3',
                  x: 565,
                  y: 284,
                  w: 225,
                  h: 98,
                  tone: 'sand',
                  title: 'Worker #3 (데이터 분석)',
                  sub: 'DW / 로그 적재 독립 실행',
                  badge: 'FAN-OUT',
                  badgeTone: 'amber'
                }
              ],
              wires: [
                { id: 'mq1', d: 'M 214 210 L 275 210', style: 'warn', label: '폭주 발행', labelX: 244, labelY: 194 },
                { id: 'mq2', d: 'M 500 155 C 532 155 532 97 565 97', style: 'ok' },
                { id: 'mq3', d: 'M 500 210 L 565 210', style: 'ok' },
                { id: 'mq4', d: 'M 500 265 C 532 265 532 333 565 333', style: 'normal' }
              ],
              packets: [
                { wire: 'mq1', kind: 'warn', count: 4, speed: 0.46 },
                { wire: 'mq2', kind: 'ok', count: 2, speed: 0.34 },
                { wire: 'mq3', kind: 'ok', count: 2, speed: 0.34 },
                { wire: 'mq4', kind: 'data', count: 2, speed: 0.34 }
              ]
            }
          },
          {
            short: 'SQS/RabbitMQ vs Kafka & 멱등성 필수 원칙',
            badge: 'AT-LEAST-ONCE',
            badgeTone: 'blue',
            title: '분산 큐는 같은 메시지를 2번 보낼 수 있으므로 소비자는 반드시 "멱등성(Idempotency)"을 지켜야 합니다',
            body: '<p><span class="term">SQS / RabbitMQ</span>는 작업(Task)을 1개의 워커가 소비하고 ACK하면 삭제하는 전통적 큐에 강합니다. 반면 <span class="term">Apache Kafka</span>는 이벤트를 디스크의 <b>불변 로그(Partition)</b>에 일정 기간 보관하므로, 여러 Consumer Group이 각자 오프셋을 추적하며 읽고 과거 시점으로 <b>재처리(Replay)</b>할 수 있습니다.</p><p>두 방식 모두 네트워크 끊김 시 <b>최소 1회 전달(At-least-once)</b>로 같은 결제 메시지가 2번 도착할 수 있습니다. 따라서 소비자는 반드시 <code>event_id</code>를 DB 유니크 키/Redis에 기록해 <b>중복 실행돼도 결과가 1번과 같도록(멱등성)</b> 설계해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '멱등성 없는 포인트 워커의 참사',
              text: '워커가 포인트를 1,000원 적립하고 ACK를 보내기 직전 네트워크가 끊기면, 큐는 메시지를 다른 워커에게 재전송합니다. 멱등성 체크가 없으면 고객에게 2,000원이 중복 지급됩니다!'
            },
            changes: [
              { type: 'add', text: 'Consumer에 Unique event_id(Idempotency Key) 검사 도입으로 중복 처리 차단' },
              { type: 'mod', text: '단순 백그라운드 작업은 SQS, 다수 소비자 Fan-out·리플레이는 Kafka 선택' }
            ],
            paper: '<b>참고 논문:</b> Jay Kreps et al. (2011), <i>Kafka: a Distributed Messaging System for Log Processing</i>, NetDB',
            hud: [
              { label: 'SQS / RabbitMQ', value: '작업 큐 · 소비 후 삭제', level: 'good' },
              { label: 'Apache Kafka', value: '로그 보관 · 멀티 그룹 · 리플레이', level: 'good' },
              { label: '필수 방어', value: 'Idempotency Key 중복 차단', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'sqs',
                  x: 24,
                  y: 62,
                  w: 245,
                  h: 295,
                  tone: 'blue',
                  title: '작업 큐 (SQS / RabbitMQ)',
                  sub: '소비 완료(ACK) 시 메시지 삭제',
                  badge: 'TASK QUEUE',
                  badgeTone: 'blue',
                  lines: [
                    '• 용도: 이메일·썸네일·배치 작업',
                    '• 운영: SQS는 완전 관리형 서버리스',
                    '• 장점: 설정 간편 · DLQ 기본 내장',
                    '• 제약: 과거 메시지 재재생 불가'
                  ]
                },
                {
                  id: 'kfk',
                  x: 295,
                  y: 62,
                  w: 245,
                  h: 295,
                  tone: 'violet',
                  pulse: true,
                  title: '이벤트 스트림 (Kafka)',
                  sub: '파티션 Append-only 로그 보관',
                  badge: 'EVENT LOG',
                  badgeTone: 'violet',
                  lines: [
                    '• 용도: 대용량 이벤트 버스 · CDC',
                    '• 장점: Consumer Group별 독립 소비',
                    '• 장점: 오프셋 되감기(Replay) 가능',
                    '• 키 기준 파티션 내 순서 보장'
                  ]
                },
                {
                  id: 'idem',
                  x: 566,
                  y: 62,
                  w: 228,
                  h: 295,
                  tone: 'green',
                  pulse: true,
                  title: '멱등성(Idempotency) 가드',
                  sub: '중복 수신해도 결과 1회 보장',
                  badge: 'MUST HAVE',
                  badgeTone: 'green',
                  lines: [
                    '• 수신: event_id = "ord_991"',
                    '• DB processed_events 조회',
                    '• 이미 존재? → 무시하고 ACK!',
                    '• 신규? → 트랜잭션 처리 + 기록'
                  ]
                }
              ],
              wires: [
                { id: 'ik1', d: 'M 269 210 L 295 210', style: 'muted' },
                { id: 'ik2', d: 'M 540 210 L 566 210', style: 'ok' }
              ],
              packets: [{ wire: 'ik2', kind: 'signal', count: 2, speed: 0.4 }]
            }
          },
          {
            short: 'Transactional Outbox 패턴 (이중 쓰기 해결)',
            badge: 'DATA CONSISTENCY',
            badgeTone: 'green',
            title: '"DB에는 주문이 저장됐는데 Kafka 발행 직전 서버가 죽었다!" — Outbox 패턴으로 유실 0%를 만듭니다',
            body: '<p>주문 API가 ① DB에 주문을 저장(Commit)하고 ② Kafka에 이벤트를 발행하려던 찰나 서버가 꺼지면, <b>주문은 있는데 배송 이벤트가 영원히 증발하는 이중 쓰기(Dual Write) 불일치</b>가 발생합니다.</p><p>실무 해법은 <span class="term">Transactional Outbox 패턴</span>입니다. 같은 DB 트랜잭션 안에서 <code>orders</code> 테이블과 <code>outbox_events</code> 테이블에 <b>원자적으로 함께 저장</b>합니다. 그 뒤 별도 릴레이(Debezium CDC / Polling)가 outbox 테이블을 읽어 Kafka/SQS로 안전하게 전달하므로 데이터 유실이 0%가 됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 우체통(Outbox)에 봉투 넣어두기',
              text: '주문서 작성과 동시에 내 책상 옆 "발송함(Outbox 테이블)"에 배송 요청서를 한 묶음으로 끼워 넣습니다. 우체부(Debezium CDC)가 발송함을 비워 우체국(Kafka)에 배달하므로, 중간에 정전이 나도 편지가 사라지지 않습니다.'
            },
            changes: [
              { type: 'del', text: 'DB 커밋과 별도 브로커 발행을 따로 수행하던 Dual Write 유실 위험 제거' },
              { type: 'add', text: '단일 ACID 트랜잭션(Order + Outbox) + CDC 릴레이로 확실한 이벤트 전달 보장' }
            ],
            paper: '<b>참고 도서:</b> Chris Richardson (2018), <i>Microservices Patterns</i> — Transactional Outbox &amp; Debezium CDC',
            hud: [
              { label: 'DB + Outbox', value: '단일 ACID 트랜잭션', level: 'good' },
              { label: '이벤트 유실', value: '0% (At-least-once 보장)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'tx',
                  x: 24,
                  y: 90,
                  w: 245,
                  h: 240,
                  tone: 'green',
                  pulse: true,
                  title: '① 단일 DB 트랜잭션 (ACID)',
                  sub: 'Orders + Outbox 동시 커밋',
                  badge: 'ATOMIC',
                  badgeTone: 'green',
                  lines: [
                    '• BEGIN TRANSACTION',
                    '• INSERT INTO orders ...',
                    '• INSERT INTO outbox_events ...',
                    '• COMMIT (둘 다 성공 or 둘 다 취소)'
                  ]
                },
                {
                  id: 'cdc',
                  x: 335,
                  y: 115,
                  w: 205,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: '② Relay / Debezium CDC',
                  sub: 'DB WAL 로그 실시간 감지',
                  badge: 'CDC RELAY',
                  badgeTone: 'violet',
                  lines: ['• Outbox 새 행을 즉시 캡처', '• 실패해도 재시도해 유실 0%']
                },
                {
                  id: 'brk',
                  x: 600,
                  y: 115,
                  w: 192,
                  h: 190,
                  tone: 'blue',
                  title: '③ Kafka / SQS 브로커',
                  sub: '배송 · 포인트 워커 전달',
                  badge: 'GUARANTEED',
                  badgeTone: 'blue',
                  lines: ['• 소비자는 멱등성 키 검증', '• 최종 일관성 100% 달성']
                }
              ],
              wires: [
                { id: 'ox1', d: 'M 269 210 L 335 210', style: 'ok', label: 'WAL 캡처', labelX: 302, labelY: 194 },
                { id: 'ox2', d: 'M 540 210 L 600 210', style: 'ok', label: '발행', labelX: 570, labelY: 194 }
              ],
              packets: [
                { wire: 'ox1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'ox2', kind: 'signal', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-5-3-resilience',
        unit: '5-3',
        title: '장애 전파 차단: Timeout · Exponential Backoff · Circuit Breaker · DLQ',
        subtitle: '하위 결제 서버 1곳이 느려졌을 때 전체 마이크로서비스가 도미노처럼 무너지는 연쇄 장애를 끊는 4대 방패',
        tags: [
          { text: '복원력', tone: 'mint' },
          { text: 'Circuit Breaker', tone: 'violet' }
        ],
        goals: [
          'Timeout 미설정과 무지성 즉시 재시도(Retry Storm)가 연쇄 장애(Cascading Failure)를 키우는 구조 이해',
          'Exponential Backoff + Full Jitter로 재시도 트래픽을 분산시키는 수학적 원리 파악',
          'Circuit Breaker 3상태(Closed → Open → Half-Open)와 실패 메시지 격리용 DLQ(Dead Letter Queue) 활용법 습득'
        ],
        legend: [
          { kind: 'bad', label: '연쇄 장애 / Open 상태 즉시 차단' },
          { kind: 'warn', label: '지터 백오프 재시도 / Half-Open 탐색' },
          { kind: 'ok', label: '정상 복구 / Fallback 응답' }
        ],
        steps: [
          {
            short: 'Timeout + Exponential Backoff & Jitter',
            badge: 'RETRY SAFETY',
            badgeTone: 'amber',
            title: '타임아웃 없이 기다리면 스레드가 고갈되고, 똑같은 간격으로 재시도하면 죽어가는 서버를 확인사살합니다',
            body: '<p>외부 API가 응답 없이 행(Hang)에 걸렸을 때 <span class="term">Timeout</span>이 없으면 우리 서버의 모든 스레드/커넥션이 무한 대기하며 몇 초 만에 서비스 전체가 마비됩니다. 모든 네트워크 호출에는 반드시 <b>Connect/Read Timeout</b>을 걸어야 합니다.</p><p>재시도(Retry)도 조심해야 합니다. 1,000개 클라이언트가 에러 직후 똑같이 1초 뒤 동시에 재시도하면(<span class="term">Retry Storm</span>) 복구 중인 서버를 다시 쓰러뜨립니다. 반드시 대기 시간을 2배씩 늘리고(<code>1s → 2s → 4s</code>) 무작위 난수를 섞는 <span class="term">Exponential Backoff + Jitter</span>를 적용해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '중요: 재시도는 멱등한 일시적 오류(503/Timeout)에만 하세요',
              text: '400 Bad Request나 401 인증 오류를 재시도하는 것은 무의미한 부하일 뿐이며, 멱등성 키 없는 결제 POST 요청을 무작정 재시도하면 이중 결제 사고가 납니다.'
            },
            changes: [
              { type: 'add', text: '모든 외부 HTTP/DB 호출에 명시적 Timeout 및 최대 재시도 횟수(2~3회) 제한' },
              { type: 'add', text: 'Exponential Backoff + Full Jitter로 동시 재시도 폭풍(Retry Storm) 분산' }
            ],
            paper: '<b>참고 엔지니어링 글:</b> Marc Brooker / AWS Builders Library (2015), <i>Timeouts, Retries, and Backoff with Jitter</i>',
            hud: [
              { label: 'Timeout', value: '모든 외부 호출 필수', level: 'good' },
              { label: '재시도 전략', value: '2^n + Random Jitter', level: 'good' },
              { label: '금지 사항', value: '무한 재시도 · 비멱등 재시도', level: 'bad' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'storm',
                  x: 24,
                  y: 62,
                  w: 350,
                  h: 295,
                  tone: 'red',
                  faded: true,
                  pulse: 'bad',
                  title: '위험: 고정 간격 재시도 (Retry Storm)',
                  sub: '1,000대 서버가 매 1초마다 동시 폭격',
                  badge: 'CASCADING FAIL',
                  badgeTone: 'red',
                  lines: [
                    '• Timeout 없음 → 워커 스레드 100% 고갈',
                    '• 1초마다 1,000건 동시 재시도 파동',
                    '• 간신히 살아난 하위 DB 다시 즉사'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: 't=1s 폭격', value: 98, color: '#ef4444' },
                      { label: 't=2s 폭격', value: 96, color: '#ef4444' },
                      { label: 't=3s 폭격', value: 94, color: '#ef4444' }
                    ]
                  }
                },
                {
                  id: 'jit',
                  x: 444,
                  y: 62,
                  w: 350,
                  h: 295,
                  tone: 'green',
                  pulse: true,
                  title: '안전: Backoff + Full Jitter',
                  sub: 'sleep = random(0, min(cap, base × 2^n))',
                  badge: 'SPREAD LOAD',
                  badgeTone: 'green',
                  lines: [
                    '• 엄격한 Timeout(예: 1.5초) 설정',
                    '• 대기 시간을 지수 증가 + 랜덤 분산',
                    '• 하위 서버에 회복할 숨 쉴 틈 제공'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '1차 분산', value: 42, color: '#f59e0b' },
                      { label: '2차 분산', value: 26, color: '#3b82f6' },
                      { label: '복구 성공', value: 18, color: '#10b981' }
                    ]
                  }
                }
              ],
              wires: [
                { id: 'bj1', d: 'M 374 210 L 444 210', style: 'ok', label: '지터 적용', labelX: 409, labelY: 194 }
              ],
              packets: [{ wire: 'bj1', kind: 'ok', count: 3, speed: 0.4 }]
            }
          },
          {
            short: 'Circuit Breaker 3상태 & Fallback',
            badge: 'CIRCUIT BREAKER',
            badgeTone: 'violet',
            title: '하위 서비스 에러율이 50%를 넘으면 두꺼비집(Circuit Breaker)을 내려 우리 서버를 보호합니다',
            body: '<p>이미 죽은 추천 서버에 매 요청마다 1.5초씩 타임아웃을 기다려 주는 것도 낭비입니다. <span class="term">Circuit Breaker(서킷 브레이커)</span>는 집의 누전차단기처럼 동작합니다.</p><p>평소 <b>Closed(닫힘)</b> 상태에서 정상 호출하다가 최근 실패율이 임계치(예: 50%)를 넘으면 <b>Open(열림)</b>으로 전환해 하위 호출을 <b>0ms 만에 즉시 차단하고 대체 응답(Fallback: 인기 상품 캐시)</b>을 돌려줍니다. 일정 시간 뒤 <b>Half-Open(반열림)</b>에서 소수 요청만 시험해 성공하면 정상 복귀합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 집 안 누전차단기(두꺼비집)',
              text: '부엌 토스터기(추천 API)가 합선됐을 때 차단기가 내려가면(Open), 부엌만 잠깐 꺼지고 거실·안방(결제·로그인 핵심 기능)은 불이 나지 않고 멀쩡히 유지됩니다(Graceful Degradation).'
            },
            changes: [
              { type: 'add', text: 'Closed → Open(즉시 차단 + Fallback) → Half-Open(탐색 복구) 상태 머신 적용' },
              { type: 'add', text: '핵심 기능과 비핵심 기능의 커넥션 풀을 분리하는 Bulkhead(격벽) 병행' }
            ],
            paper: '<b>참고 도서:</b> Michael Nygard (2018), <i>Release It!</i> (2nd ed.) — Stability Patterns (Circuit Breaker &amp; Bulkhead)',
            hud: [
              { label: 'Closed', value: '정상 통과 · 에러율 감시', level: 'good' },
              { label: 'Open', value: '즉시 차단 + Fallback 응답', level: 'bad' },
              { label: 'Half-Open', value: '소수 프로브로 복구 검증', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'cls',
                  x: 24,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: '① CLOSED (정상)',
                  sub: '트래픽 100% 하위 호출',
                  badge: 'NORMAL',
                  badgeTone: 'green',
                  lines: ['• 슬라이딩 윈도우 에러율 측정', '• 실패율 > 50% 돌파 시', '  → OPEN 상태로 즉시 전환']
                },
                {
                  id: 'opn',
                  x: 300,
                  y: 55,
                  w: 225,
                  h: 145,
                  tone: 'red',
                  pulse: 'bad',
                  title: '② OPEN (차단기 작동)',
                  sub: '하위 호출 0건 · 즉시 Fallback',
                  badge: 'FAIL FAST',
                  badgeTone: 'red',
                  lines: ['• 대기 시간 0ms (스레드 보호)', '• 캐시/기본 추천 목록 반환', '• 30초 쿨다운 후 Half-Open']
                },
                {
                  id: 'ho',
                  x: 300,
                  y: 235,
                  w: 225,
                  h: 140,
                  tone: 'amber',
                  pulse: true,
                  title: '③ HALF-OPEN (회복 시험)',
                  sub: '시험 요청 5건만 조심스레 전송',
                  badge: 'PROBING',
                  badgeTone: 'amber',
                  lines: ['• 시험 성공 → CLOSED 복귀!', '• 또 실패 → 다시 OPEN 연장']
                },
                {
                  id: 'fb',
                  x: 585,
                  y: 115,
                  w: 205,
                  h: 190,
                  tone: 'blue',
                  title: 'Graceful Degradation',
                  sub: '부분 장애에도 서비스 생존',
                  badge: 'FALLBACK',
                  badgeTone: 'blue',
                  lines: ['• 맞춤 추천(장애) → 인기순 대체', '• 결제·주문 핵심 API 100% 정상', '• 사용자 이탈 최소화']
                }
              ],
              wires: [
                { id: 'cb1', d: 'M 239 170 C 270 170 270 125 300 125', style: 'bad', label: '에러>50%', labelX: 268, labelY: 122 },
                { id: 'cb2', d: 'M 412 200 L 412 235', style: 'warn', label: '30초 후', labelX: 446, labelY: 218 },
                { id: 'cb3', d: 'M 300 305 C 268 305 268 255 239 255', style: 'ok', label: '복구 성공', labelX: 268, labelY: 315 },
                { id: 'cb4', d: 'M 525 125 C 555 125 555 175 585 175', style: 'normal', label: '대체 응답', labelX: 556, labelY: 125 }
              ],
              packets: [
                { wire: 'cb1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'cb2', kind: 'warn', count: 2, speed: 0.36 },
                { wire: 'cb3', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'cb4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'DLQ(Dead Letter Queue)로 독약 메시지 격리',
            badge: 'POISON PILL',
            badgeTone: 'red',
            title: '계속 실패하는 불량 메시지(Poison Pill) 1건 때문에 전체 큐가 막히지 않게 DLQ로 빼냅니다',
            body: '<p>비동기 큐에서 JSON 형식이 깨졌거나 존재하지 않는 상품 ID를 담은 불량 메시지(<span class="term">Poison Pill</span>)가 들어오면, 워커가 아무리 재시도해도 영원히 실패하며 정상 메시지들의 처리를 가로막습니다.</p><p>이때 최대 재시도 횟수(예: 3~5회)를 넘긴 메시지는 자동으로 <span class="term">DLQ(Dead Letter Queue, 배달 불능 큐)</span>라는 격리실로 옮기고 즉시 알람을 울립니다. 정상 큐는 막힘없이 흐르고, 개발자는 버그 수정 후 DLQ 메시지를 안전하게 재주입(Redrive)합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'DLQ는 "쓰레기통"이 아닙니다 — 반드시 알람을 거세요',
              text: 'DLQ에 메시지가 1건이라도 쌓이면 Slack/PagerDuty 알람이 울리게 설정해야 합니다. DLQ를 방치하면 고객의 주문·정산 이벤트가 조용히 누락되는 대형 사고로 이어집니다.'
            },
            changes: [
              { type: 'add', text: 'maxReceiveCount 초과 메시지를 DLQ로 자동 격리해 메인 파이프라인 보호' },
              { type: 'add', text: '버그 수정 후 DLQ Redrive로 데이터 유실 없이 일괄 재처리' }
            ],
            paper: '<b>참고 패턴:</b> Gregor Hohpe &amp; Bobby Woolf (2003), <i>Enterprise Integration Patterns</i> — Dead Letter Channel',
            hud: [
              { label: '최대 재시도', value: '3~5회 후 격리', level: 'warn' },
              { label: '메인 큐 흐름', value: '100% 막힘 없음', level: 'good' },
              { label: '복구 방법', value: '버그 패치 → DLQ Redrive', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'mq',
                  x: 24,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'blue',
                  title: 'Main Queue',
                  sub: '정상 + 불량 메시지 유입',
                  badge: 'MAIN',
                  badgeTone: 'blue',
                  lines: ['• 정상 메시지 99.9%', '• 깨진 Poison Pill 0.1%']
                },
                {
                  id: 'wk',
                  x: 280,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: 'Worker 소비 & 판정',
                  sub: '최대 3회 Backoff 재시도',
                  badge: 'MAX 3 TRY',
                  badgeTone: 'violet',
                  lines: ['• 성공 → DB 저장 & ACK', '• 3회 연속 실패 → 격리 이동']
                },
                {
                  id: 'ok',
                  x: 565,
                  y: 55,
                  w: 225,
                  h: 130,
                  tone: 'green',
                  pulse: true,
                  title: '정상 처리 완료',
                  sub: '파이프라인 지연 0%',
                  badge: 'PROCESSED',
                  badgeTone: 'green',
                  lines: ['• 불량 1건이 전체를 못 막음']
                },
                {
                  id: 'dlq',
                  x: 565,
                  y: 230,
                  w: 225,
                  h: 145,
                  tone: 'red',
                  pulse: 'bad',
                  title: 'DLQ (격리 보관함)',
                  sub: 'Slack 알람 + 원인 분석 후 Redrive',
                  badge: 'ISOLATED',
                  badgeTone: 'red',
                  lines: ['• 메시지 원본 14일 보존', '• 버그 수정 뒤 메인 큐로 재주입']
                }
              ],
              wires: [
                { id: 'dq1', d: 'M 219 210 L 280 210', style: 'normal' },
                { id: 'dq2', d: 'M 495 165 C 530 165 530 120 565 120', style: 'ok', label: '성공', labelX: 530, labelY: 124 },
                { id: 'dq3', d: 'M 495 255 C 530 255 530 302 565 302', style: 'bad', label: '3회 실패', labelX: 530, labelY: 294 }
              ],
              packets: [
                { wire: 'dq1', kind: 'data', count: 3, speed: 0.4 },
                { wire: 'dq2', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'dq3', kind: 'bad', count: 1, speed: 0.34 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-5-4-disaster-recovery',
        unit: '5-4',
        title: '재해 복구(DR) 설계: RPO · RTO 지표와 Pilot Light / Warm Standby / Active-Active',
        subtitle: '서울 리전 전체가 마비돼도 1분 만에 도쿄 리전으로 복구하는 RPO·RTO 기반 재해 복구 전략 4단계',
        tags: [
          { text: 'DR / BCP', tone: 'blue' },
          { text: 'RPO/RTO', tone: 'sand' }
        ],
        goals: [
          'RPO(최대 허용 데이터 손실 시점)와 RTO(최대 허용 복구 소요 시간)의 정확한 정의 구분',
          'Backup & Restore → Pilot Light → Warm Standby → Multi-Site Active-Active 4단계 비용-속도 트레이드오프 비교',
          '평소 정기적인 DR 모의훈련(Game Day) 없이는 어떤 DR 설계도 실제 재난에서 실패하는 이유 파악'
        ],
        legend: [
          { kind: 'data', label: '리전 간 DB 복제 / 백업' },
          { kind: 'ok', label: 'Active-Active 실시간 분산' },
          { kind: 'warn', label: '재해 시 DNS Failover 전환' }
        ],
        steps: [
          {
            short: 'RPO(데이터 유실) vs RTO(복구 시간)',
            badge: 'DR METRICS',
            badgeTone: 'blue',
            title: 'RPO는 "과거 몇 분 전까지 데이터를 잃어도 되는가", RTO는 "미래 몇 분 안에 복구해야 하는가"입니다',
            body: '<p>재해 복구(Disaster Recovery) 설계의 출발점은 기술이 아니라 비즈니스 요구 지표 2가지입니다. <span class="term">RPO(Recovery Point Objective)</span>는 재해 시점 기준으로 <b>최대 허용 데이터 손실량(시간)</b>을 뜻합니다. 예를 들어 매일 밤 백업만 한다면 RPO는 24시간입니다.</p><p><span class="term">RTO(Recovery Time Objective)</span>는 재해 발생 후 <b>서비스가 정상 복구되기까지 허용되는 최대 다운타임</b>입니다. RPO와 RTO를 0에 가깝게 줄일수록 인프라 비용은 기하급수적으로 올라갑니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 글쓰기 자동저장(RPO)과 새 노트북 세팅(RTO)',
              text: '문서를 5분마다 자동저장했다면 노트북이 고장 나도 최대 5분 분량만 날아갑니다(RPO=5분). 예비 노트북을 켜서 작업을 재개하는 데 10분이 걸린다면 복구 목표 시간은 10분(RTO=10분)입니다.'
            },
            changes: [
              { type: 'add', text: '비즈니스 중요도(금융 결제 vs 사내 게시판)별로 서로 다른 RPO·RTO 목표 수립' },
              { type: 'mod', text: '무조건 Active-Active가 아닌 비용 대비 최적 DR 등급 선정' }
            ],
            paper: '<b>참고 가이드:</b> AWS Disaster Recovery of Workloads on AWS (RPO/RTO 4 Strategies)',
            hud: [
              { label: 'RPO', value: '허용 데이터 유실 (과거 방향)', level: 'warn' },
              { label: 'RTO', value: '허용 복구 시간 (미래 방향)', level: 'warn' },
              { label: '핵심 원칙', value: '비용 ↔ 복구속도 트레이드오프', level: 'good' }
            ],
            diagram: {
              banners: [
                {
                  type: 'wall',
                  x: 410,
                  y1: 34,
                  y2: 396,
                  label: '재해 발생 시점 (Disaster Event)',
                  tone: 'red'
                }
              ],
              nodes: [
                {
                  id: 'rpo',
                  x: 26,
                  y: 88,
                  w: 340,
                  h: 245,
                  tone: 'amber',
                  pulse: true,
                  title: '← RPO (복구 시점 목표)',
                  sub: '마지막 정상 백업/복제 ~ 재해 순간',
                  badge: 'DATA LOSS LIMIT',
                  badgeTone: 'amber',
                  lines: [
                    '• "최대 몇 분 치 데이터를 잃어도 되나?"',
                    '• 일 1회 스냅샷 → RPO 24시간',
                    '• 타 리전 비동기 DB 복제 → RPO 수 초',
                    '• 동기 복제 / 글로벌 DB → RPO ≈ 0'
                  ]
                },
                {
                  id: 'rto',
                  x: 454,
                  y: 88,
                  w: 340,
                  h: 245,
                  tone: 'blue',
                  pulse: true,
                  title: 'RTO (복구 시간 목표) →',
                  sub: '재해 순간 ~ 서비스 정상 재개',
                  badge: 'DOWNTIME LIMIT',
                  badgeTone: 'blue',
                  lines: [
                    '• "몇 분 안에 다시 서비스가 떠야 하나?"',
                    '• Backup & Restore → RTO 수 시간',
                    '• Pilot Light / Warm → RTO 5~30분',
                    '• Active-Active → RTO < 1분 (거의 0)'
                  ]
                }
              ],
              wires: [
                { id: 'dr1', d: 'M 366 210 L 454 210', style: 'bad', label: '재해 발생', labelX: 410, labelY: 194 }
              ],
              packets: [{ wire: 'dr1', kind: 'bad', count: 2, speed: 0.34 }]
            }
          },
          {
            short: '4단계 DR 전략 (Pilot Light ~ Active-Active)',
            badge: 'DR STRATEGIES',
            badgeTone: 'green',
            title: 'Pilot Light는 불씨(DB 복제)만 살려두고, Active-Active는 양쪽 리전이 평소에도 동시에 일합니다',
            body: '<p>클라우드 DR은 4단계로 나뉩니다. ① <b>Backup &amp; Restore</b>(저렴 · RTO 수 시간), ② <span class="term">Pilot Light</span>(타 리전에 DB 복제 불씨만 켜두고 앱 서버는 재해 시 IaC로 기동 · RTO 십여 분), ③ <span class="term">Warm Standby</span>(축소판 앱 서버까지 상시 가동 후 재해 시 스케일업 · RTO 수 분), ④ <span class="term">Multi-Site Active-Active</span>(두 리전이 평소에도 동시 트래픽 처리 · 비용 2배 · RTO≈0).</p><p>중요한 점은 <b>검증하지 않은 백업과 DR 계획은 재해 당일 100% 실패한다</b>는 것입니다. 분기별 DR 전환 모의훈련(Game Day)으로 실제 RTO를 측정해야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '대부분의 상용 서비스의 가성비 스위트 스팟',
              text: '금융 코어나 글로벌 메신저가 아니라면, 평상시는 Multi-AZ로 운영하고 타 리전에는 Terraform 코드 + DB 크로스리전 복제(Pilot Light ~ Warm Standby)를 두는 것이 비용과 복구력의 황금 균형입니다.'
            },
            changes: [
              { type: 'add', text: '타 리전 크로스-리전 DB 복제 + Terraform 자동 프로비저닝 준비' },
              { type: 'add', text: 'Route53/Cloudflare 헬스체크 기반 DNS 자동 Failover 구성' }
            ],
            paper: '<b>참고 도서:</b> Betsy Beyer et al. (2016/2018), 《Google SRE》 — DiRT (Disaster Recovery Testing)',
            hud: [
              { label: 'Pilot Light', value: 'DB만 상시 복제 · 저비용', level: 'good' },
              { label: 'Warm Standby', value: '축소판 상시 가동 · 수 분 복구', level: 'good' },
              { label: 'Active-Active', value: '실시간 이중화 · 비용 2배+', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 's1',
                  x: 24,
                  y: 62,
                  w: 178,
                  h: 300,
                  tone: 'neutral',
                  title: '① Backup & Restore',
                  sub: 'S3 크로스리전 백업만',
                  badge: '최저 비용',
                  badgeTone: 'blue',
                  lines: ['• RPO: 수 시간', '• RTO: 수 시간', '• 비핵심/내부 도구', '• 평소 대기 서버 0대']
                },
                {
                  id: 's2',
                  x: 222,
                  y: 62,
                  w: 178,
                  h: 300,
                  tone: 'sand',
                  title: '② Pilot Light',
                  sub: 'DB 불씨만 실시간 복제',
                  badge: '가성비 우수',
                  badgeTone: 'amber',
                  lines: ['• RPO: 수 초~수 분', '• RTO: 10~30분', '• 앱 서버는 평시 꺼둠', '• 재해 시 Terraform 기동']
                },
                {
                  id: 's3',
                  x: 420,
                  y: 62,
                  w: 178,
                  h: 300,
                  tone: 'blue',
                  pulse: true,
                  title: '③ Warm Standby',
                  sub: '축소판 전체 스택 상시 ON',
                  badge: '수 분 복구',
                  badgeTone: 'blue',
                  lines: ['• RPO: 수 초', '• RTO: 1~5분', '• 10% 크기 앱 상시 실행', '• 재해 시 즉시 스케일아웃']
                },
                {
                  id: 's4',
                  x: 618,
                  y: 62,
                  w: 178,
                  h: 300,
                  tone: 'green',
                  pulse: true,
                  title: '④ Active-Active',
                  sub: '서울 + 도쿄 동시 서비스',
                  badge: 'ZERO RTO',
                  badgeTone: 'green',
                  lines: ['• RPO: ~0 (글로벌 DB)', '• RTO: < 1분 자동 우회', '• 최고 비용 & 최고 복잡도', '• 금융·핵심 글로벌 서비스']
                }
              ],
              wires: [
                { id: 'ds1', d: 'M 202 212 L 222 212', style: 'normal' },
                { id: 'ds2', d: 'M 400 212 L 420 212', style: 'ok' },
                { id: 'ds3', d: 'M 598 212 L 618 212', style: 'ok' }
              ],
              packets: [
                { wire: 'ds1', kind: 'data', count: 1, speed: 0.32 },
                { wire: 'ds2', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'ds3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
