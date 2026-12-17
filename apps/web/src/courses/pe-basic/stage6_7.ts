import type { CourseModule } from '@diagram-hub/shared';

export const peBasicStage6_7: CourseModule[] = [
  {
    id: 'peb-m6',
    code: 'Stage 6',
    title: '네트워크 · 분산 시스템 · 클라우드',
    color: '#0891b2',
    lessons: [
      {
        id: 'peb-6-1-tcp-bgp-quic-sdn',
        unit: '6-1',
        title: 'TCP/IP · 라우팅(BGP) · HTTP/3(QUIC) · SDN/NFV',
        subtitle: '인터넷의 심장 TCP/BGP부터 UDP 기반 초고속 HTTP/3(QUIC), 소프트웨어 정의 네트워크 SDN/NFV까지',
        tags: [
          { text: '네트워크 핵심', tone: 'blue' },
          { text: 'QUIC · SDN', tone: 'mint' }
        ],
        goals: [
          'TCP 3-Way Handshake · 흐름/혼잡제어(AIMD·BBR)와 자율시스템(AS) 간 BGP 경로벡터 라우팅 이해',
          'HTTP/2의 TCP HoL Blocking 한계를 해결한 UDP + TLS 1.3 내장 HTTP/3(QUIC) 원리 파악',
          '제어평면과 데이터평면을 분리하는 SDN(OpenFlow)과 가상화 NFV의 아키텍처 차이 습득'
        ],
        legend: [
          { kind: 'data', label: '패킷 전송 · 스트림 다중화' },
          { kind: 'ok', label: '0-RTT · 고속 경로 제어' },
          { kind: 'meta', label: 'SDN 제어평면 · BGP 정책' }
        ],
        steps: [
          {
            short: 'TCP/IP · BGP & HTTP/3 (QUIC)',
            badge: '인터넷 프로토콜',
            badgeTone: 'blue',
            title: 'HTTP/3(QUIC)는 TCP를 버리고 UDP 위에 독립 스트림과 TLS 1.3을 내장해 연결 지연과 패킷 막힘을 깼습니다',
            body: '<p>인터넷은 TCP/IP 4계층 위에서 동작하며, 신뢰성 전송을 맡는 <b>TCP</b>는 3-Way Handshake, 흐름제어(슬라이딩 윈도우), 혼잡제어(Slow Start · AIMD · Google BBR)를 수행합니다. 전 세계 통신사(AS: 자율시스템) 간에는 정책 기반 경로벡터 프로토콜인 <span class="term">BGP(Border Gateway Protocol)</span>가 최적 경로를 교환합니다(내부는 OSPF/RIP).</p><p>하지만 TCP 기반의 HTTP/2는 패킷 1개만 손실되어도 모든 다중화 스트림이 멈추는 <b>TCP HoL(Head-of-Line) Blocking</b>과 TCP+TLS 2~3 RTT 연결 지연이 한계였습니다. 이를 혁신한 <span class="term">HTTP/3 (QUIC · RFC 9000/9114)</span>는 <b>UDP</b> 위에서 ① <b>TLS 1.3 기본 내장(1-RTT / 재연결 0-RTT)</b>, ② <b>독립 스트림 전송(HoL Blocking 제거)</b>, ③ <b>Connection ID 기반 연결 마이그레이션</b>(Wi-Fi→5G 전환 시 끊김 없음)을 실현했습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: HTTP/2(1차선 고속도로) vs HTTP/3 QUIC(독립 멀티 차선)',
              text: 'HTTP/2는 하나의 TCP 차선 안에 여러 화물을 묶어 보내다 맨 앞 트럭 1대가 고장 나면(패킷 손실) 뒤차 전체가 멈춥니다(HoL Blocking). HTTP/3 QUIC은 화물마다 독립 차선을 써서 1개가 재전송되어도 나머지는 그대로 달립니다!'
            },
            glossary: [
              {
                term: 'QUIC & HTTP/3 (RFC 9000 / 9114)',
                easy: 'TCP 대신 UDP 위에 신뢰성·혼잡제어·TLS 1.3 암호화를 통합 구현해 연결 지연을 0~1 RTT로 줄이고 스트림 간 HoL 블로킹을 없앤 차세대 웹 전송 프로토콜입니다.',
                analogy: '신분 확인(TLS)과 입장권 발권(TCP)을 두 번 줄 서지 않고 한 창구에서 동시에 끝낸 뒤(1-RTT), Wi-Fi에서 5G로 갈아타도 손목띠(Connection ID)로 끊김 없이 입장하는 VIP 패스입니다.',
                examTip: 'HTTP/1.1 → HTTP/2(이진프레임·멀티플렉싱·HPACK) → HTTP/3(UDP/QUIC·QPACK·0-RTT·Connection ID) 3세대 비교표가 최빈출입니다.'
              },
              {
                term: 'BGP (Border Gateway Protocol)',
                easy: '전 세계 인터넷 사업자(AS) 사이에서 네트워크 도달 경로를 교환하는 유일한 표준 외부 라우팅 프로토콜(EGP)로, 단순 최단거리가 아니라 사업자 정책(AS-Path)으로 경로를 결정합니다.',
                analogy: '국가 간 항공편을 정할 때 직선거리만 보지 않고 영공 통과 협정과 항공사 제휴 정책(Policy)을 반영해 경유지를 결정하는 국제 관제 규약입니다.',
                examTip: 'BGP 하이재킹(경로 탈취) 보안 위협과 이를 막는 RPKI(경로 출처 암호 검증)를 함께 쓰면 네트워크 보안 융합 고득점입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '라우팅 구분: IGP(내부 AS: OSPF 링크상태 / RIP 거리벡터) vs EGP(외부 AS 간: BGP 경로벡터)' },
              { type: 'add', text: 'HTTP/3(QUIC): UDP 기반 + TLS 1.3 내장(0/1-RTT) + 독립 스트림(HoL 제거) + Connection ID 마이그레이션' }
            ],
            paper: '<b>국제 표준:</b> IETF RFC 9000 (QUIC Transport Protocol) / RFC 9114 (HTTP/3) / RFC 4271 (BGP-4)',
            hud: [
              { label: 'HTTP/3 기반', value: 'UDP + QUIC + TLS 1.3', level: 'good' },
              { label: '핵심 혁신', value: '0/1-RTT · HoL 제거 · 모바일 유지', level: 'good' },
              { label: 'AS 간 라우팅', value: 'BGP-4 (정책 · RPKI 보안)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'h2', x: 24, y: 38, w: 358, h: 235, tone: 'amber', title: 'HTTP/2 (TCP + TLS 1.3)', sub: '커널 TCP 의존 · 연결 지연 및 HoL 한계', badge: 'TCP BASED', badgeTone: 'amber', lines: ['• 연결 수립: TCP 1-RTT + TLS 1-RTT = 2 RTT', '• 패킷 1개 손실 → TCP 순서 보장으로 전 스트림 정지', '  (Transport 계층 HoL Blocking 발생)', '• IP 변경(Wi-Fi→5G) 시 4-Tuple 깨져 재연결', '• 헤더 압축: HPACK'] },
                { id: 'h3', x: 432, y: 38, w: 358, h: 235, tone: 'green', pulse: true, title: 'HTTP/3 (UDP + QUIC)', sub: '사용자 공간 QUIC · 전송+보안 통합', badge: 'QUIC STD', badgeTone: 'green', lines: ['• 연결 수립: 핸드셰이크 통합 1-RTT / 재연결 0-RTT', '• 스트림별 독립 재전송 → HoL Blocking 원천 해소', '• Connection ID(64bit)로 IP 바뀌어도 세션 유지', '• 패킷 헤더까지 암호화 → 중간장비 간섭 차단', '• 헤더 압축: QPACK (순서 독립)'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'blue', title: '인터넷 라우팅 계층: 내부 IGP (OSPF 다익스트라 · RIP 벨만포드)  <->  자율시스템(AS) 간 EGP (BGP-4 경로벡터)', sub: 'TCP 혼잡제어 진화: 패킷 손실 기반(Reno/CUBIC) → 대역폭·지연 측정 기반(Google BBR)으로 고대역폭망 효율 극대화', badge: 'ROUTING & TCP', badgeTone: 'blue', lines: ['• BGP 경로 탈취(Hijacking) 방어를 위해 암호화 인증 기반의 RPKI(Resource Public Key Infrastructure) 도입 확산'] }
              ],
              wires: [
                { id: 'w1', d: 'M 382 155 L 432 155', style: 'ok', label: '차세대 전환', labelX: 407, labelY: 140 },
                { id: 'w2', d: 'M 410 273 L 410 298', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'SDN(소프트웨어 정의 네트워크) & NFV',
            badge: '네트워크 가상화',
            badgeTone: 'violet',
            title: 'SDN은 라우터의 두뇌(제어)와 몸통(전달)을 분리하고, NFV는 전용 보안장비를 범용 서버 SW로 가상화합니다',
            body: '<p>전통적 네트워크 장비(라우터·스위치·방화벽)는 벤더 종속 하드웨어 안에 제어 두뇌와 패킷 전달 회로가 일체형으로 묶여 있어, 수백 대 장비 정책을 사람이 일일이 SSH로 고쳐야 했습니다. <span class="term">SDN(Software-Defined Networking)</span>은 장비에서 <b>제어평면(Control Plane: 경로 계산 두뇌)</b>을 뽑아내 중앙의 <b>SDN 컨트롤러</b>로 집중시키고, 하단 스위치는 <b>데이터평면(Data Plane: 고속 포워딩)</b>만 수행하게 분리합니다(표준 프로토콜: <code>OpenFlow</code>).</p><p>이와 짝을 이루는 <span class="term">NFV(Network Functions Virtualization)</span>는 방화벽·로드밸런서·DPI·NAT 같은 고가의 전용 하드웨어 네트워크 장비를 <b>범용 x86 서버 위의 가상 머신/컨테이너(VNF/CNF)</b>로 소프트웨어화하는 기술입니다. SDN과 NFV는 결합되어 클라우드 VPC와 5G 네트워크 슬라이싱의 핵심 기반이 됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'SDN vs NFV 완벽 1줄 구분 (단골 비교 문제!)',
              text: '<b>SDN</b>은 "네트워크의 <b>제어(두뇌)와 전달(몸통)을 분리</b>해 중앙에서 프로그래밍(OpenFlow)"하는 기술이고, <b>NFV</b>는 "전용 네트워크 장비(방화벽·LB)를 <b>범용 서버 위 소프트웨어(VNF/CNF)로 가상화</b>"해 CAPEX를 줄이는 기술입니다.'
            },
            glossary: [
              {
                term: 'SDN 3계층 구조 (응용 · 제어 · 인프라)',
                easy: '상단 비즈니스 앱(Northbound API) → 중앙 SDN 컨트롤러(제어평면) → 하단 스위치(Southbound API/OpenFlow · 데이터평면)로 분리한 프로그래밍 가능한 네트워크입니다.',
                analogy: '교차로마다 따로 돌던 신호등을 중앙 교통관제센터(SDN 컨트롤러)가 한꺼번에 원격 제어하고, 현장 신호등(스위치)은 지시대로 불만 켜는 구조입니다.',
                examTip: 'Northbound API(REST: 앱<->컨트롤러)와 Southbound API(OpenFlow/NETCONF: 컨트롤러<->스위치) 용어를 도식에 정확히 표기하세요.'
              },
              {
                term: 'NFV & MANO (ETSI 표준 아키텍처)',
                easy: '범용 서버(NFVI) 위에 가상 네트워크 기능(VNF: 가상 방화벽·라우터 등)을 띄우고, 이를 자동 배포·확장·오케스트레이션하는 관리 체계(MANO)입니다.',
                analogy: '계산기·카메라·MP3 전용 기기를 따로 사지 않고 스마트폰(범용 HW) 하나에 앱(VNF)으로 설치해 쓰는 것과 같습니다.',
                examTip: 'ETSI NFV 3대 구성요소: NFVI(가상 인프라) · VNF(가상 네트워크 기능, 최근 컨테이너 기반 CNF 진화) · NFV-MANO(관리/오케스트레이션).'
              }
            ],
            changes: [
              { type: 'add', text: 'SDN: Control Plane(중앙 컨트롤러) <-> Data Plane(스위치) 분리, Northbound(REST) · Southbound(OpenFlow)' },
              { type: 'add', text: 'NFV: 전용 HW → 범용 서버(NFVI) + VNF/CNF + MANO 자동 오케스트레이션' }
            ],
            paper: '<b>국제 표준:</b> ONF (Open Networking Foundation) SDN Architecture & OpenFlow / ETSI NFV Architectural Framework (MANO)',
            hud: [
              { label: 'SDN 핵심', value: '제어/데이터 평면 분리', level: 'good' },
              { label: '표준 인터페이스', value: 'Northbound / OpenFlow', level: 'good' },
              { label: 'NFV 핵심', value: '전용장비 SW화(VNF/CNF)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'l1', x: 24, y: 36, w: 510, h: 100, tone: 'blue', title: 'SDN 응용 계층 (Application Plane)', sub: '트래픽 엔지니어링 · 보안 정책 · 로드밸런싱 · 5G 슬라이싱 앱', badge: 'NORTHBOUND', badgeTone: 'blue', lines: ['• REST API(Northbound)를 통해 네트워크 전체를 코드(Programmable)로 제어'] },
                { id: 'l2', x: 24, y: 162, w: 510, h: 100, tone: 'violet', pulse: true, title: 'SDN 제어 계층 (Control Plane — 중앙 컨트롤러)', sub: '전역 네트워크 토폴로지 인지 · 최적 경로 계산 · Flow Table 생성', badge: 'CONTROLLER', badgeTone: 'violet', lines: ['• 단일 장애점(SPOF) 방지를 위해 분산 컨트롤러 클러스터(Raft 기반 ONOS/ODL) 구성'] },
                { id: 'l3', x: 24, y: 288, w: 510, h: 104, tone: 'green', title: 'SDN 인프라 계층 (Data Plane — 범용 스위치)', sub: 'Southbound API (OpenFlow · P4 · NETCONF)로 Flow Rule 수신', badge: 'SOUTHBOUND', badgeTone: 'green', lines: ['• 두뇌 없이 Flow Table 매칭 기반 초고속 패킷 포워딩만 전담'] },
                { id: 'side', x: 568, y: 36, w: 222, h: 356, tone: 'amber', title: 'NFV (네트워크 기능 가상화)', sub: 'ETSI NFV · SDN과 시너지', badge: 'VNF / CNF', badgeTone: 'amber', lines: ['• 전용 HW(방화벽·IPS·LB)', '  → 범용 x86 서버 SW 전환', '• [VNF/CNF] 가상 방화벽 등', '• [NFVI] 하이퍼바이저/K8s', '• [MANO] 자동 배포·확장', '• 효과: CAPEX/OPEX 절감', '  및 벤더 종속 탈피'] }
              ],
              wires: [
                { id: 'w1', d: 'M 279 136 L 279 162', style: 'normal', label: 'REST', labelX: 306, labelY: 152 },
                { id: 'w2', d: 'M 279 262 L 279 288', style: 'ok', label: 'OpenFlow', labelX: 318, labelY: 278 },
                { id: 'w3', d: 'M 534 212 L 568 212', style: 'warn', label: '연계', labelX: 551, labelY: 198 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-6-2-consensus-raft-saga',
        unit: '6-2',
        title: '분산 합의(Paxos · Raft) · 일관성 모델 · 분산 트랜잭션(2PC · Saga)',
        subtitle: '여러 서버가 네트워크 장애 속에서도 하나의 진실에 합의하는 Raft와 MSA 분산 트랜잭션 Saga 패턴',
        tags: [
          { text: '분산 합의', tone: 'violet' },
          { text: '2PC · Saga', tone: 'blue' }
        ],
        goals: [
          '분산 시스템의 합의 문제(FLP 불가능성)와 Paxos 대비 이해하기 쉽게 설계된 Raft(리더 선출·로그 복제) 원리 이해',
          '강한 일관성(선형화 가능성)부터 인과적 일관성·최종 일관성까지의 일관성 스펙트럼 파악',
          '강결합 블로킹 한계의 2PC(2단계 커밋)와 MSA 표준 비동기 보상 트랜잭션 Saga(코레오그래피 vs 오케스트레이션) 비교'
        ],
        legend: [
          { kind: 'meta', label: '리더 선출 · 쿼럼 투표' },
          { kind: 'ok', label: '로그 복제 · 정상 진행' },
          { kind: 'bad', label: '실패 시 보상 트랜잭션(Saga)' }
        ],
        steps: [
          {
            short: '분산 합의: Paxos & Raft 알고리즘',
            badge: '분산 합의',
            badgeTone: 'violet',
            title: 'Kubernetes(etcd)와 분산 DB가 스플릿 브레인 없이 하나로 합의하는 비결이 바로 "Raft 과반수 쿼럼"입니다',
            body: '<p>서버 5대로 구성된 클러스터에서 2대가 고장 나거나 네트워크가 끊겨도 남은 서버들이 "현재 리더가 누구고, 최신 데이터가 무엇인지" 모순 없이 동의하게 만드는 기술이 <span class="term">분산 합의(Distributed Consensus)</span>입니다. 비잔틴 장애(악의적 변조)가 없는 일반 장애(Crash Fault) 환경의 고전은 Leslie Lamport의 <b>Paxos</b>이지만 구현이 극도로 난해했습니다.</p><p>이를 인간이 이해하기 쉽게 분해해 현대 표준(etcd, CockroachDB, Consul)이 된 알고리즘이 Ongaro &amp; Ousterhout(2014)의 <span class="term">Raft</span>입니다. Raft는 ① <b>리더 선출(Leader Election)</b>(Follower → Candidate → 과반수 투표 <code>N/2 + 1</code> 획득 시 Leader, 논리 시간 Term 증가), ② <b>로그 복제(Log Replication)</b>(모든 쓰기는 리더가 받아 과반수 팔로워에 기록 후 커밋), ③ <b>안전성(Safety)</b> 3단계로 동작합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '왜 분산 클러스터 노드는 항상 3대·5대·7대 "홀수"로 구성할까?',
              text: 'Raft는 <b>과반수(Quorum = ⌊N/2⌋ + 1)</b>가 살아있어야 합의합니다. 3대면 1대 장애 허용(과반 2대), 4대여도 과반은 3대라 여전히 1대 장애만 허용되므로 4대는 3대보다 비용만 비싸고 이득이 없습니다! 5대면 2대 장애까지 견딥니다(<code>2f + 1</code> 공식).'
            },
            glossary: [
              {
                term: 'Raft 합의 알고리즘 (Ongaro & Ousterhout, 2014)',
                easy: '모든 노드를 Leader·Follower·Candidate 3상태로 나누고, 랜덤 타임아웃 기반 리더 선출과 과반수 로그 복제로 Paxos와 동일한 안전성을 단순하게 구현한 합의 알고리즘입니다.',
                analogy: '국회에서 임기(Term)마다 과반수 찬성으로 의장(Leader)을 뽑고, 모든 법안(로그)은 의장이 발의해 과반수 의원 장부에 적혀야 최종 확정(Commit)되는 민주 절차입니다.',
                examTip: '일반 장애(CFT: Paxos/Raft → 2f+1 노드) vs 악의적 위변조 장애(BFT: PBFT/블록체인 → 3f+1 노드) 구분을 꼭 기억하세요!'
              },
              {
                term: '스플릿 브레인 (Split-Brain)',
                easy: '네트워크 단절로 클러스터가 두 쪽으로 갈라졌을 때, 양쪽이 서로 자신이 리더라고 착각해 데이터를 따로 수정하며 정합성이 영구 파괴되는 치명적 장애입니다.',
                analogy: '연락이 끊긴 두 지점장이 각자 본사 대표를 자처하며 같은 상품을 두 고객에게 중복 판매하는 대형 사고입니다.',
                examTip: 'Raft는 오직 과반수(Quorum)를 확보한 쪽만 리더가 되고 소수 파티션은 쓰기를 거부하므로 스플릿 브레인을 원천 차단합니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Raft 3대 메커니즘: 리더 선출(Term + 랜덤 타임아웃) · 로그 복제(과반수 Quorum) · 안전성(Safety)' },
              { type: 'add', text: '장애 허용 공식: CFT(Paxos/Raft) = 2f+1 노드 vs BFT(PBFT/블록체인) = 3f+1 노드' }
            ],
            paper: '<b>원전 논문:</b> Diego Ongaro & John Ousterhout (2014), In Search of an Understandable Consensus Algorithm (Raft), USENIX ATC / Leslie Lamport (1998), Paxos',
            hud: [
              { label: '현대 표준', value: 'Raft (etcd · K8s · TiKV)', level: 'good' },
              { label: '과반수 쿼럼', value: '2f + 1 (홀수 노드 구성)', level: 'good' },
              { label: '비잔틴 허용', value: 'PBFT (3f + 1 노드)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'cli', x: 24, y: 120, w: 148, h: 175, tone: 'blue', title: '클라이언트', sub: '쓰기 요청 (Set X=7)', badge: 'CLIENT', badgeTone: 'blue', lines: ['• 모든 쓰기 요청은', '  반드시 현재 Leader로', '  전달 (단일 창구)'] },
                { id: 'ldr', x: 214, y: 70, w: 205, h: 270, tone: 'violet', pulse: true, title: 'Leader (Term #4)', sub: '과반수 투표로 선출된 유일 리더', badge: 'LEADER', badgeTone: 'violet', lines: ['• 1. 로컬 로그에 [X=7] 추가', '• 2. AppendEntries RPC로', '  전 Follower에 복제 전송', '• 3. 과반수(3/5) ACK 수신 시', '  Commit 확정 & 응답 반환', '• 주기적 Heartbeat 송신'] },
                { id: 'f1', x: 468, y: 38, w: 322, h: 102, tone: 'green', title: 'Follower 1 & 2 (정상 · 과반수 충족)', sub: '로그 기록 완료 → ACK 응답 반환', badge: 'QUORUM OK', badgeTone: 'green', lines: ['• Leader + Follower 2대 = 3/5 (과반수 달성 → 커밋 성공!)'] },
                { id: 'f2', x: 468, y: 164, w: 322, h: 102, tone: 'amber', title: 'Follower 3 (지연 · 추후 동기화)', sub: 'Heartbeat 수신 · 누락 로그 자동 추격', badge: 'SYNCING', badgeTone: 'amber', lines: ['• 타임아웃 만료 전 Heartbeat 받으면 Follower 유지'] },
                { id: 'f3', x: 468, y: 290, w: 322, h: 102, tone: 'red', title: 'Follower 4 (장애/단절 · 무시)', sub: '5노드 클러스터는 최대 2대 장애까지 무중단', badge: 'FAULTY', badgeTone: 'red', lines: ['• 소수 파티션에 고립돼도 과반 불가 → Split-Brain 차단'] }
              ],
              wires: [
                { id: 'w1', d: 'M 172 205 L 214 205', style: 'normal' },
                { id: 'w2', d: 'M 419 135 L 468 89', style: 'ok', label: 'Append', labelX: 442, labelY: 96 },
                { id: 'w3', d: 'M 419 205 L 468 215', style: 'warn' },
                { id: 'w4', d: 'M 419 275 L 468 340', style: 'bad', label: '단절', labelX: 444, labelY: 322 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'w4', kind: 'bad', count: 1, speed: 0.3 }
              ]
            }
          },
          {
            short: '분산 트랜잭션: 2PC vs Saga 패턴',
            badge: '분산 트랜잭션',
            badgeTone: 'green',
            title: 'MSA에서 DB마다 잠금을 거는 2PC는 너무 느립니다 — 실패 시 "보상 트랜잭션"으로 되돌리는 Saga가 표준입니다',
            body: '<p>주문·결제·재고 서비스가 각자 다른 DB를 쓰는 MSA 환경에서는 단일 ACID 트랜잭션을 쓸 수 없습니다. 전통적 해결책인 <span class="term">2PC(Two-Phase Commit, 2단계 커밋)</span>는 조정자(Coordinator)가 <b>1단계 준비(Prepare: 전원 락 획득 및 투표) → 2단계 커밋(Commit/Abort)</b>으로 강한 일관성을 맞추지만, <b>동기 블로킹(성능 폭락)</b>과 <b>조정자 단일 장애점(SPOF)</b> 때문에 MSA에는 부적합합니다.</p><p>현대 MSA 표준인 <span class="term">Saga 패턴</span>은 거대한 분산 트랜잭션을 각 서비스의 <b>로컬 트랜잭션 연쇄(T1 → T2 → T3)</b>로 쪼개 즉시 커밋(최종 일관성)하고, 만약 T3(배송)가 실패하면 이미 완료된 T2(결제 취소)·T1(주문 취소)을 역순으로 되돌리는 <b>보상 트랜잭션(Compensating Transaction)</b>을 실행합니다. 구현 방식은 이벤트 자율 연계인 <b>코레오그래피(Choreography)</b>와 중앙 지휘자 방식인 <b>오케스트레이션(Orchestration)</b> 두 가지입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Saga 실무 필수 짝꿍 패턴 2가지: Transactional Outbox & 멱등성(Idempotency)',
              text: 'DB 커밋은 됐는데 Kafka 이벤트 발행 직전 서버가 죽으면 데이터가 꼬입니다(이중 쓰기 문제). 이를 막기 위해 같은 DB 트랜잭션 안에 Outbox 테이블을 함께 기록하고(<b>Transactional Outbox + CDC</b>), 중복 메시지가 와도 결과가 같도록 <b>멱등성 키</b>를 보장해야 합니다.'
            },
            glossary: [
              {
                term: '2PC (Two-Phase Commit, 2단계 커밋)',
                easy: '중앙 조정자가 참여 DB 전원에게 "커밋 준비됐니?(Prepare)" 물어 모두 찬성하면 "커밋해!(Commit)"를 지시하는 동기식 강한 일관성 프로토콜입니다.',
                analogy: '결혼식 주례(조정자)가 신랑·신부 양쪽에게 "서약합니까?"(1단계) 묻고 둘 다 "예" 하면 "성혼을 선언합니다"(2단계) 하는 방식인데, 주례가 기절하면 하객 모두가 무한 대기합니다.',
                examTip: '2PC 한계(동기 블로킹, Lock 장기 점유, 조정자 SPOF, NoSQL 미지원)를 쓰고 해결책으로 Saga를 전개하면 완벽한 서술 흐름입니다.'
              },
              {
                term: 'Saga 패턴 (보상 트랜잭션 · Choreography vs Orchestration)',
                easy: '각 마이크로서비스가 자기 DB만 로컬 커밋하고 다음 서비스에 이벤트를 넘기며, 중간에 실패하면 이전 단계를 취소하는 역방향 보상 로직을 실행해 최종 일관성을 맞추는 패턴입니다.',
                analogy: '항공권→호텔→렌터카를 차례로 예약하다 렌터카가 매진되면, 이미 결제된 호텔과 항공권을 차례로 환불 신청(보상)해 원상 복구하는 여행 예약 방식입니다.',
                examTip: '서비스가 2~3개로 단순하면 Choreography(이벤트 브로커 자율), 복잡하고 순서·모니터링이 중요하면 Orchestration(중앙 Saga 오케스트레이터)을 선택합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '2PC: Prepare/Commit 강한 일관성(ACID) vs 동기 블로킹·SPOF·MSA 부적합' },
              { type: 'add', text: 'Saga: 로컬 트랜잭션 연쇄 + 실패 시 보상 트랜잭션(최종 일관성) + Outbox/멱등성 보완' }
            ],
            paper: '<b>원전 논문:</b> Hector Garcia-Molina & Kenneth Salem (1987), Sagas, ACM SIGMOD / Chris Richardson (2018), Microservices Patterns',
            hud: [
              { label: '2PC 특성', value: '강한 일관성 · 블로킹 한계', level: 'warn' },
              { label: 'Saga 핵심', value: '로컬 커밋 + 보상 트랜잭션', level: 'good' },
              { label: '정합성 보완', value: 'Outbox 패턴 + 멱등성(Idempotent)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 42, w: 170, h: 145, tone: 'blue', title: 'T1: 주문 생성', sub: 'Order DB 로컬 커밋', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 상태: PENDING', '• Outbox 이벤트 발행', '• Lock 즉시 해제'] },
                { id: 't2', x: 228, y: 42, w: 170, h: 145, tone: 'green', title: 'T2: 결제 승인', sub: 'Payment DB 로컬 커밋', badge: 'STEP 2', badgeTone: 'green', lines: ['• 카드 승인 완료', '• 재고 차감 이벤트 전달', '• 비동기 고속 진행'] },
                { id: 't3', x: 432, y: 42, w: 170, h: 145, tone: 'red', pulse: true, title: 'T3: 재고 차감 실패!', sub: 'Inventory DB 재고 부족', badge: 'FAIL!', badgeTone: 'red', lines: ['• OutOfStock 예외 발생', '• 실패 이벤트 즉시 발행', '• 보상 체인 트리거!'] },
                { id: 'comp', x: 24, y: 228, w: 578, h: 162, tone: 'amber', pulse: true, title: '역방향 보상 트랜잭션 체인 (Compensating Transactions)', sub: 'C2: 결제 승인 취소(환불)  →  C1: 주문 상태 CANCELLED 변경  →  최종 일관성(Eventual Consistency) 회복', badge: 'ROLLBACK SAGA', badgeTone: 'amber', lines: ['• 2PC처럼 타 DB에 Lock을 걸지 않아 초고성능 유지 (단, 중간 상태 노출(ACD) → 시맨틱 락/PENDING 상태로 방어)', '• 구현 2종: [Choreography] 브로커 자율 연동(단순) vs [Orchestration] 중앙 Saga 지휘자(복잡한 흐름·가시성 우수)'] },
                { id: 'vs', x: 626, y: 42, w: 164, h: 348, tone: 'violet', title: '2PC vs Saga 요약', sub: '아키텍트 선택 기준', badge: 'COMPARE', badgeTone: 'violet', lines: ['• [2PC]', '  강한 일관성(ACID)', '  동기 블로킹/저성능', '  조정자 SPOF 위험', '  동종 RDBMS 적합', '─────────────', '• [Saga]', '  최종 일관성(BASE)', '  비동기 고확장성', '  보상 로직 구현 필수', '  Outbox + 멱등성'] }
              ],
              wires: [
                { id: 'w1', d: 'M 194 114 L 228 114', style: 'ok' },
                { id: 'w2', d: 'M 398 114 L 432 114', style: 'bad' },
                { id: 'w3', d: 'M 517 187 L 517 228', style: 'bad', label: '보상시작', labelX: 554, labelY: 210 },
                { id: 'w4', d: 'M 110 228 L 110 187', style: 'warn', label: 'C1 원복', labelX: 146, labelY: 210 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-6-3-cloud-k8s-serverless',
        unit: '6-3',
        title: '클라우드 네이티브 · 가상화 · 컨테이너 · Kubernetes · 서버리스',
        subtitle: 'VM에서 컨테이너(Namespaces/cgroups)·Kubernetes 제어루프·서버리스(FaaS)까지 클라우드 인프라 완전 정복',
        tags: [
          { text: '클라우드 네이티브', tone: 'mint' },
          { text: 'Kubernetes', tone: 'blue' }
        ],
        goals: [
          '하이퍼바이저 가상화(VM: Guest OS 포함)와 OS 수준 컨테이너(Namespaces·cgroups 커널 공유) 비교',
          'Kubernetes 아키텍처(Control Plane: API Server/etcd/Scheduler/Controller vs Worker Node: kubelet/Pod) 도식화',
          '클라우드 서비스 모델(IaaS·PaaS·SaaS·FaaS/서버리스)과 클라우드 네이티브 4대 기둥 이해'
        ],
        legend: [
          { kind: 'meta', label: 'K8s 제어루프 · 스케줄링' },
          { kind: 'ok', label: '컨테이너 격리 · 오토스케일' },
          { kind: 'data', label: '워크로드 실행 · 트래픽' }
        ],
        steps: [
          {
            short: 'VM vs 컨테이너 & 클라우드 네이티브',
            badge: '가상화 · 컨테이너',
            badgeTone: 'blue',
            title: '컨테이너는 무거운 Guest OS를 걷어내고 리눅스 커널을 공유해 밀리초 만에 기동하는 경량 격리 기술입니다',
            body: '<p>전통적 <b>하이퍼바이저 가상화(VM)</b>는 물리 서버 위에 Type-1/2 하이퍼바이저를 띄우고 VM마다 <b>독립된 Guest OS 전체</b>를 설치하므로 보안 격리는 강하지만 무겁고 부팅이 느립니다. 반면 <span class="term">컨테이너(Docker/OCI)</span>는 호스트 리눅스 커널을 공유하면서 커널 기능인 <b>Namespaces</b>(프로세스·네트워크·파일시스템 시야 격리)와 <b>cgroups</b>(CPU·메모리 자원 상한 통제)만으로 가볍게 격리해 이미지 크기 수십 MB, 초 단위 기동을 달성합니다.</p><p>CNCF가 정의한 <span class="term">클라우드 네이티브(Cloud Native)</span>는 단순히 서버를 클라우드로 옮기는(Lift &amp; Shift) 것이 아니라 <b>① 마이크로서비스(MSA) ② 컨테이너 ③ CI/CD 자동화 ④ DevOps &amp; 불변 인프라(Immutable Infrastructure)</b> 4대 기둥으로 클라우드의 탄력성을 극대화하는 아키텍처입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '컨테이너 보안 약점과 최신 보완책: 마이크로 VM (Firecracker · Kata Containers)',
              text: '컨테이너는 호스트 커널을 공유하므로 커널 취약점이 뚫리면 호스트 전체로 탈출(Container Escape)할 위험이 있습니다. 이를 보완하기 위해 AWS Lambda 등은 VM 수준의 강한 격리와 컨테이너 속도를 합친 <b>마이크로 VM(Firecracker)</b>을 사용합니다.'
            },
            glossary: [
              {
                term: 'Namespaces & cgroups (리눅스 컨테이너 2대 원리)',
                easy: 'Namespaces는 각 컨테이너가 자기만의 독립된 서버처럼 느끼게 시야(PID·NET·MNT)를 격리하고, cgroups는 한 컨테이너가 CPU·메모리를 독식하지 못하게 사용량을 제한하는 리눅스 커널 기능입니다.',
                analogy: '쉐어하우스에서 방 벽(Namespaces)으로 사생활을 분리하고, 방마다 전기·수도 계량기 상한선(cgroups)을 걸어두는 것과 같습니다.',
                examTip: '컨테이너는 가상 머신이 아니라 "격리된 리눅스 프로세스"이며, OverlayFS(Union File System)로 레이어 이미지를 효율적으로 공유합니다.'
              },
              {
                term: '서버리스 (Serverless · FaaS & BaaS)',
                easy: '개발자가 서버 프로비저닝·패치·확장을 전혀 신경 쓰지 않고 함수 코드(FaaS: AWS Lambda 등)만 올리면, 이벤트 발생 시 자동 실행되고 실제 실행 밀리초(ms)만큼만 과금되는 모델입니다.',
                analogy: '자가용(IaaS)을 사서 주차·정비하지 않고, 필요할 때만 앱으로 호출해 탄 거리만큼만 요금을 내는 호출 택시(FaaS)입니다.',
                examTip: '서버리스의 장점(유휴비용 0, 자동 확장)과 3대 한계(Cold Start 지연, 벤더 종속성 Lock-in, 장시간/상태유지 작업 부적합)를 함께 쓰세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'VM(하이퍼바이저 + Guest OS · 강한 격리/무거움) vs 컨테이너(커널 공유 · Namespaces/cgroups · 초경량)' },
              { type: 'add', text: '서비스 모델 진화: On-Premise → IaaS → PaaS → CaaS(K8s) → FaaS(Serverless) → SaaS' }
            ],
            paper: '<b>국제 표준:</b> CNCF (Cloud Native Computing Foundation) Cloud Native Definition / NIST SP 800-145 (Cloud Computing Definition)',
            hud: [
              { label: '컨테이너 원리', value: 'Namespaces + cgroups', level: 'good' },
              { label: '클라우드 네이티브', value: 'MSA·컨테이너·CI/CD·DevOps', level: 'good' },
              { label: '서버리스 주의', value: 'Cold Start · 벤더 종속', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'vm', x: 24, y: 38, w: 358, h: 235, tone: 'amber', title: '가상 머신 (VM · Hypervisor)', sub: '하드웨어 추상화 · 독립 Guest OS', badge: 'HEAVY / SAFE', badgeTone: 'amber', lines: ['• [App A + Bin] / [App B + Bin]', '• [Guest OS A (GB)] / [Guest OS B (GB)]', '• [Hypervisor (KVM / ESXi)]', '• [Host OS / 물리 서버]', '• 강점: 완전한 커널 격리 · 이기종 OS 지원'] },
                { id: 'ctr', x: 432, y: 38, w: 358, h: 235, tone: 'green', pulse: true, title: '컨테이너 (Docker · OCI)', sub: 'OS 커널 공유 · Namespaces + cgroups', badge: 'LIGHT / FAST', badgeTone: 'green', lines: ['• [App A + Lib] / [App B + Lib] (MB 단위)', '• [Container Runtime (containerd)]', '• [Host Linux Kernel 공유 (Namespaces/cgroups)]', '• 강점: 초 단위 기동 · 높은 집적도 · 이식성', '• 보안 보완: 최소권한·seccomp·마이크로 VM'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'blue', title: '클라우드 책임 공유 진화: On-Premise → IaaS(VM/네트워크) → PaaS(런타임) → FaaS(서버리스 함수) → SaaS(완제품)', sub: '클라우드 네이티브 4대 기둥: MSA + 컨테이너(K8s) + CI/CD 자동화 + DevOps/관측성(Observability) + FinOps 비용 최적화', badge: 'CLOUD MODEL', badgeTone: 'blue', lines: ['• 서버리스(FaaS): 이벤트 구동·초당 과금·자동 0→N 확장 (단, Cold Start·실행시간 제한·벤더 종속성 트레이드오프)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 382 155 L 432 155', style: 'ok', label: '경량화 진화', labelX: 407, labelY: 140 },
                { id: 'w2', d: 'M 410 273 L 410 298', style: 'normal' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Kubernetes(K8s) 아키텍처와 선언적 제어루프',
            badge: '오케스트레이션',
            badgeTone: 'green',
            title: 'Kubernetes는 "원하는 상태(YAML)"만 선언하면, 죽은 컨테이너를 스스로 살려내는 자율 제어루프 엔진입니다',
            body: '<p>수천 개의 컨테이너를 수동으로 관리할 수 없으므로 배포·확장·자가치유·네트워킹을 자동화하는 사실표준 오케스트레이터가 <span class="term">Kubernetes(K8s)</span>입니다. K8s는 <b>선언적(Declarative) 제어 루프</b> 원리로 작동합니다: 사용자가 YAML로 "웹 서버 Pod 3개 유지(Desired State)"를 선언하면, 컨트롤러가 현재 상태(Current State)를 끊임없이 감시(Reconcile)하여 1대가 죽어도 즉시 새 노드에 자동 재생성합니다.</p><p>아키텍처는 두뇌인 <b>Control Plane</b>(<code>API Server</code> 단일 관문 · <code>etcd</code> Raft 기반 분산 상태 저장소 · <code>Scheduler</code> 최적 노드 배치 · <code>Controller Manager</code> 상태 일치 루프)과 일꾼인 <b>Worker Node</b>(<code>kubelet</code> 에이전트 · <code>kube-proxy</code> 네트워크 · <code>Pod</code> 최소 배포 단위)로 명확히 나뉩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '답안지 만점 K8s 확장 키워드: HPA · Service Mesh(Istio) · GitOps(ArgoCD)',
              text: 'CPU/메모리 부하에 따라 Pod 수를 자동 늘리는 <b>HPA</b>, 사이드카 프록시(Envoy)로 서비스 간 mTLS 암호화·트래픽 제어를 담당하는 <b>Service Mesh(Istio)</b>, Git 저장소를 단일 진실로 삼아 자동 배포하는 <b>GitOps</b>를 함께 연결하면 시니어 아키텍트 답안이 됩니다.'
            },
            glossary: [
              {
                term: '선언적 제어 루프 (Reconciliation Loop)',
                easy: '명령을 일일이 지시하지 않고 "목표 상태(Desired State)"만 선언해 두면, 시스템이 "현재 상태(Actual State)"와 비교해 차이가 날 때마다 자동으로 복구·일치시키는 원리입니다.',
                analogy: '에어컨에 "24도 유지"만 설정해 두면 온도계가 26도를 감지할 때 알아서 냉방을 켜고 24도가 되면 끄는 자동 온도조절기(Thermostat)입니다.',
                examTip: 'K8s의 모든 상태는 etcd(Raft 합의 알고리즘 기반 Key-Value DB)에 저장되며, 모든 컴포넌트는 오직 API Server를 통해서만 통신합니다.'
              },
              {
                term: 'Pod & Service Mesh (Sidecar 패턴)',
                easy: 'Pod는 K8s에서 IP와 볼륨을 공유하는 최소 배포 단위(1개 이상 컨테이너)이며, Service Mesh는 모든 Pod 옆에 프록시(사이드카)를 붙여 앱 코드 수정 없이 암호화(mTLS)·관측·서킷브레이커를 제공하는 계층입니다.',
                analogy: 'Pod가 사무실 한 칸이라면, Service Mesh 사이드카는 모든 사무실 문 앞에 배치되어 출입증 검사(mTLS)와 우편 배달을 대신해 주는 전담 비서입니다.',
                examTip: '최근에는 사이드카 자원 오버헤드를 줄이는 eBPF 기반 사이드카리스(Ambient Mesh / Cilium) 진화도 주목받고 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Control Plane: API Server(관문) · etcd(Raft 저장소) · Scheduler(배치) · Controller Manager(자가치유)' },
              { type: 'add', text: 'Worker Node: kubelet(노드 관리) · kube-proxy(네트워크) · Container Runtime · Pod + HPA/Service Mesh' }
            ],
            paper: '<b>핵심 원전:</b> Brendan Burns et al. (2016), Borg, Omega, and Kubernetes, Communications of the ACM / Kubernetes Official Architecture Docs',
            hud: [
              { label: '핵심 원리', value: '선언적 제어루프(Self-Healing)', level: 'good' },
              { label: '상태 저장소', value: 'etcd (Raft 분산 합의)', level: 'good' },
              { label: '확장 생태계', value: 'HPA · Istio(Mesh) · GitOps', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'usr', x: 24, y: 110, w: 146, h: 195, tone: 'blue', title: '개발자 / GitOps', sub: 'YAML 목표상태 선언', badge: 'DESIRED', badgeTone: 'blue', lines: ['• kubectl / ArgoCD', '• replicas: 3 선언', '• Ingress 트래픽 규칙', '• HPA 오토스케일'] },
                { id: 'cp', x: 210, y: 38, w: 265, h: 352, tone: 'violet', pulse: true, title: 'Control Plane (두뇌)', sub: '선언적 제어 루프 오케스트레이션', badge: 'MASTER', badgeTone: 'violet', lines: ['• [kube-apiserver] 유일한 REST 관문', '• [etcd] 클러스터 전체 상태(Raft 합의)', '• [kube-scheduler] 자원 기반 노드 배치', '• [controller-manager] 자가치유 루프', '  (Desired State == Actual State 유지)', '• [cloud-controller] LB/스토리지 연계'] },
                { id: 'w1', x: 516, y: 38, w: 274, h: 162, tone: 'green', pulse: true, title: 'Worker Node 1', sub: 'kubelet · kube-proxy · containerd', badge: 'NODE 1', badgeTone: 'green', lines: ['• Pod A (App + Envoy Sidecar)', '• Pod B (App + Envoy Sidecar)', '• 장애 감지 시 kubelet이 즉시 보고'] },
                { id: 'w2', x: 516, y: 228, w: 274, h: 162, tone: 'amber', title: 'Worker Node 2 (자가치유 대상)', sub: 'Service / Ingress 로드밸런싱', badge: 'NODE 2', badgeTone: 'amber', lines: ['• Pod C (트래픽 폭주 시 HPA 증설)', '• Service Mesh(Istio): mTLS · 추적', '• 노드 다운 시 타 노드에 Pod 재생성'] }
              ],
              wires: [
                { id: 'w1', d: 'M 170 205 L 210 205', style: 'normal', label: 'YAML', labelX: 190, labelY: 190 },
                { id: 'w2', d: 'M 475 140 L 516 118', style: 'ok', label: '배치/제어', labelX: 496, labelY: 110 },
                { id: 'w3', d: 'M 475 270 L 516 308', style: 'warn', label: '자가치유', labelX: 496, labelY: 306 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-6-4-5g-edge-iot-twin',
        unit: '6-4',
        title: '5G/6G · 엣지 컴퓨팅(MEC) · IoT · 디지털 트윈',
        subtitle: '초고속·초저지연·초연결 이동통신, 현장 실시간 처리(MEC), 그리고 물리 세계를 복제한 디지털 트윈',
        tags: [
          { text: '5G · 6G', tone: 'blue' },
          { text: '엣지 · 트윈', tone: 'mint' }
        ],
        goals: [
          '5G 3대 핵심 특성(eMBB·URLLC·mMTC)과 네트워크 슬라이싱, 6G(테라헤르츠·위성 NTN·AI 네이티브) 비전 이해',
          '클라우드 중앙 처리의 지연·대역폭 한계를 극복하는 엣지 컴퓨팅(MEC)과 IoT 경량 프로토콜(MQTT/CoAP) 파악',
          '디지털 트윈 5단계 성숙도(모사→관제→모의→연합→자율)와 CPS(사이버물리시스템) 연계 구조 습득'
        ],
        legend: [
          { kind: 'data', label: 'IoT 센서 · 실시간 텔레메트리' },
          { kind: 'ok', label: '엣지 초저지연 제어(MEC)' },
          { kind: 'meta', label: '디지털 트윈 시뮬레이션 환류' }
        ],
        steps: [
          {
            short: '5G/6G 네트워크 슬라이싱 & MEC 엣지',
            badge: '차세대 통신',
            badgeTone: 'blue',
            title: '자율주행차는 중앙 클라우드 왕복 50ms도 치명적입니다 — 5G URLLC와 기지국 엣지(MEC)가 1ms로 반응합니다',
            body: '<p><span class="term">5G 이동통신(IMT-2020)</span>은 3대 핵심 시나리오로 정의됩니다: ① <b>eMBB(초고속 광대역, 최대 20Gbps)</b> ② <b>URLLC(초저지연·고신뢰, 1ms 이하 — 자율주행·원격수술)</b> ③ <b>mMTC(초연결, 1km²당 100만 IoT 기기)</b>. 이를 단일 물리망에서 구현하는 핵심 기술이 SDN/NFV로 가상 전용망을 목적별로 쪼개는 <b>네트워크 슬라이싱(Network Slicing)</b>입니다. 차세대 <b>6G(IMT-2030)</b>는 테라헤르츠(THz) 대역, 저궤도 위성 통합(NTN), AI 네이티브 무선망으로 확장됩니다.</p><p>또한 모든 센서·영상 데이터를 멀리 있는 중앙 클라우드로 보내면 지연시간과 백홀 트래픽이 폭발합니다. 데이터를 발생한 현장(기지국·공장) 바로 옆에서 실시간 처리하는 <span class="term">엣지 컴퓨팅(Edge / MEC: Multi-access Edge Computing)</span>이 URLLC와 결합되어 즉각 제어를 실현합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 대뇌(중앙 클라우드) vs 척수 반사신경(엣지 컴퓨팅)',
              text: '뜨거운 냄비에 손이 닿았을 때 뇌(클라우드)까지 신호를 보내 고민하면 화상을 입습니다. 손 근처 척수(엣지/MEC)가 0.001초 만에 반사적으로 손을 떼고, 사후 분석·학습 데이터만 대뇌(클라우드)로 올리는 구조입니다!'
            },
            glossary: [
              {
                term: '네트워크 슬라이싱 (Network Slicing)',
                easy: '하나의 물리적 5G 네트워크 인프라를 SDN/NFV 기술로 논리적으로 분할해 자율주행용(초저지연), 영상용(초고속), IoT용(초연결) 독립 가상망을 각각 SLA 보장하며 제공하는 기술입니다.',
                analogy: '하나의 8차선 고속도로를 구급차 전용차선(URLLC), 대형 화물차선(eMBB), 소형 배달차선(mMTC)으로 완전히 분리해 서로 방해받지 않게 운영하는 것입니다.',
                examTip: '5G 코어망(SBA: 서비스 기반 아키텍처)과 단독모드(SA: Standalone)가 진정한 네트워크 슬라이싱과 URLLC의 전제 조건입니다.'
              },
              {
                term: 'MEC (Multi-access Edge Computing)',
                easy: '이동통신 기지국 등 사용자와 가장 가까운 네트워크 경계(Edge)에 소형 클라우드 연산·캐싱 서버를 배치해 지연시간을 1ms 수준으로 단축하고 민감 데이터의 외부 유출을 막는 기술입니다.',
                analogy: '모든 주문을 본사 중앙 물류창고에서 배송하지 않고, 동네마다 미니 편의점 창고를 두어 5분 만에 배달하는 초근접 물류 전략입니다.',
                examTip: '엣지 컴퓨팅 3대 효과: ① 초저지연(Real-time) ② 백홀 대역폭 절감 ③ 민감 데이터 로컬 처리로 보안/프라이버시 강화.'
              }
            ],
            changes: [
              { type: 'add', text: '5G 3대 축(eMBB·URLLC·mMTC) + 네트워크 슬라이싱(SDN/NFV) → 6G(THz·NTN 위성·AI 네이티브)' },
              { type: 'add', text: 'Cloud-Edge-Device 3계층 협업: 엣지(실시간 제어/필터링) + 클라우드(대규모 AI 학습/장기 저장)' }
            ],
            paper: '<b>국제 표준:</b> ITU-R M.2083 (IMT-2020 5G) & IMT-2030 (6G Framework) / ETSI MEC Architecture',
            hud: [
              { label: '5G 3대 축', value: 'eMBB · URLLC · mMTC', level: 'good' },
              { label: '핵심 기술', value: 'Network Slicing · MEC', level: 'good' },
              { label: '6G 비전', value: 'THz · NTN 위성 · AI-Native', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'dev', x: 24, y: 90, w: 185, h: 220, tone: 'blue', title: 'IoT · 현장 단말', sub: '자율주행 · 스마트팩토리', badge: 'DEVICE', badgeTone: 'blue', lines: ['• 초저전력 경량 프로토콜', '  MQTT(TCP Pub/Sub)', '  CoAP(UDP RESTful)', '• 대규모 센서 데이터 생성', '• 온디바이스 AI(NPU)'] },
                { id: 'edge', x: 246, y: 90, w: 235, h: 220, tone: 'green', pulse: true, title: '5G 기지국 & MEC 엣지', sub: '1ms 초저지연 현장 처리', badge: 'EDGE / MEC', badgeTone: 'green', lines: ['• URLLC 슬라이스: 긴급 제동', '• eMBB 슬라이스: 4K 영상분석', '• mMTC 슬라이스: 100만 센서', '• 민감 데이터 로컬 처리(보안)', '• 요약 결과만 상단 클라우드 전송'] },
                { id: 'cld', x: 518, y: 90, w: 272, h: 220, tone: 'violet', title: '중앙 클라우드 (Core AI)', sub: '전사 통합 분석 · AI 모델 학습', badge: 'CLOUD', badgeTone: 'violet', lines: ['• 전국 엣지 데이터 통합 축적', '• 대규모 딥러닝/LLM 재학습', '• 경량화된 추론 모델을 다시', '  엣지 노드로 OTA 배포', '• 6G NTN(위성)으로 음영지역 해소'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 175 L 246 175', style: 'ok', label: '1ms', labelX: 227, labelY: 160 },
                { id: 'w2', d: 'M 246 225 L 209 225', style: 'ok', label: '제어', labelX: 227, labelY: 245 },
                { id: 'w3', d: 'M 481 175 L 518 175', style: 'normal', label: '요약', labelX: 499, labelY: 160 },
                { id: 'w4', d: 'M 518 225 L 481 225', style: 'warn', label: 'AI배포', labelX: 499, labelY: 245 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w4', kind: 'meta', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: 'IoT 프로토콜 & 디지털 트윈 5단계 성숙도',
            badge: '디지털 트윈',
            badgeTone: 'green',
            title: '디지털 트윈은 단순 3D 모형이 아닙니다 — 현실과 실시간 동기화해 미래를 시뮬레이션하고 현실을 자율 제어합니다',
            body: '<p>수백만 개 저전력 센서를 연결하는 IoT 계층에서는 무거운 HTTP 대신 경량 프로토콜을 씁니다: 브로커 기반 Pub/Sub 메시징인 <b>MQTT(TCP · QoS 0/1/2)</b>와 초저전력 REST 방식인 <b>CoAP(UDP)</b>가 대표적입니다. 이렇게 수집된 현실 세계의 물리 객체(공장·도시·인체·발전소) 데이터를 가상 공간에 똑같이 복제해 실시간 동기화하는 기술이 <span class="term">디지털 트윈(Digital Twin)</span>입니다.</p><p>ETRI/ISO 23247 기준 디지털 트윈은 <b>1단계 모사(Mirroring: 3D 시각화) → 2단계 관제(Monitoring: 실시간 상태 연동) → 3단계 모의(Modeling/Simulation: What-If 미래 예측) → 4단계 연합(Federated: 타 트윈 간 연계) → 5단계 자율(Autonomous: AI 기반 현실 자동 최적화·제어)</b> 5단계로 성숙합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '디지털 트윈 vs 단순 시뮬레이션(CAD)의 결정적 차이',
              text: '기존 시뮬레이션은 고정된 과거 가정값으로 한 번 계산하고 끝나는 단방향(Offline)입니다. 반면 디지털 트윈은 IoT 센서로 현실 상태를 <b>실시간 양방향 동기화(Closed-Loop)</b>하며, 가상에서 검증한 최적 제어 명령을 현실 액추에이터에 즉시 되돌려 반영합니다.'
            },
            glossary: [
              {
                term: 'MQTT vs CoAP (IoT 2대 경량 프로토콜)',
                easy: 'MQTT는 TCP 위에서 브로커를 통해 발행/구독(Pub/Sub)하는 1:N 메시징 표준이고, CoAP는 UDP 위에서 HTTP처럼 요청/응답(1:1 REST)하는 초경량 프로토콜입니다.',
                analogy: 'MQTT는 아파트 방송국(브로커)에 공지를 올리면 구독 세대가 다 듣는 방식이고, CoAP는 무전기로 상대방에게 직접 짧게 묻고 답하는 방식입니다.',
                examTip: 'MQTT QoS 3단계: 0(최대 1회·보장X), 1(최소 1회·중복가능), 2(정확히 1회·4단계 핸드셰이크).'
              },
              {
                term: '디지털 트윈 5단계 성숙도 (모·관·모·연·자)',
                easy: '1.모사(3D 복제) → 2.관제(실시간 모니터링) → 3.모의(What-If 예측) → 4.연합(이기종 트윈 협업) → 5.자율(AI 자율제어) 순으로 진화하는 모델입니다.',
                analogy: '스마트 공장의 3D 도면 보기(1) → 실시간 온도 확인(2) → 설비 고장 시점 예측(3) → 공장+물류+전력망 트윈 통합(4) → AI가 스스로 설비 속도 조절(5)로 발전합니다.',
                examTip: '국제표준 ISO 23247(제조 디지털 트윈 프레임워크)과 CPS(사이버물리시스템)를 함께 제시하면 전문성이 돋보입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'IoT 경량 전송: MQTT(TCP · Pub/Sub · QoS 0/1/2) vs CoAP(UDP · RESTful · DTLS 보안)' },
              { type: 'add', text: '디지털 트윈 5단계(모사→관제→모의→연합→자율) + 현실<->가상 양방향 Closed-Loop 동기화' }
            ],
            paper: '<b>국제 표준:</b> ISO 23247 (Digital Twin Framework for Manufacturing) / ETRI 디지털 트윈 5단계 성숙도 모델 / OASIS MQTT v5.0',
            hud: [
              { label: 'IoT 프로토콜', value: 'MQTT(TCP) · CoAP(UDP)', level: 'good' },
              { label: '트윈 5단계', value: '모사·관제·모의·연합·자율', level: 'good' },
              { label: '핵심 루프', value: '현실 <-> 가상 실시간 양방향', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'phy', x: 24, y: 42, w: 220, h: 218, tone: 'blue', title: '물리 세계 (Physical Twin)', sub: '스마트팩토리 · 도시 · 에너지망', badge: 'REAL WORLD', badgeTone: 'blue', lines: ['• IoT 센서: 온도·진동·영상 수집', '• MQTT/CoAP 초경량 전송', '• 액추에이터: 제어 명령 실행', '• 현장 장애·마모 실시간 발생'] },
                { id: 'vir', x: 288, y: 42, w: 230, h: 218, tone: 'green', pulse: true, title: '가상 세계 (Digital Twin)', sub: '물리 법칙 + AI 예측 엔진', badge: 'VIRTUAL TWIN', badgeTone: 'green', lines: ['• 3D 공간 동기화 (실시간 반영)', '• What-If 시뮬레이션(고장 예측)', '• 강화학습 기반 최적 제어 도출', '• 타 도메인 트윈과 연합(Federated)'] },
                { id: 'lv', x: 560, y: 42, w: 230, h: 218, tone: 'violet', title: '성숙도 5단계 (모·관·모·연·자)', sub: 'ISO 23247 · ETRI 기준', badge: 'MATURITY', badgeTone: 'violet', lines: ['• Lv 1. 모사 (3D 외형 복제)', '• Lv 2. 관제 (실시간 모니터링)', '• Lv 3. 모의 (미래 시뮬레이션)', '• Lv 4. 연합 (다중 트윈 연계)', '• Lv 5. 자율 (AI 자동 제어 환류)'] },
                { id: 'bot', x: 24, y: 292, w: 766, h: 100, tone: 'amber', title: '핵심 가치: 물리 세계에서 위험하고 비싼 실험(화재·설비고장·교통마비)을 가상에서 수만 번 먼저 검증 후 안전하게 제어!', sub: '보안 과제: IoT 단말 경량 암호 · 펌웨어 무결성(Secure Boot) · 가상→현실 제어 명령 위변조 차단(OT/ICS 보안) 필수', badge: 'CLOSED LOOP', badgeTone: 'amber', lines: ['• 5G/6G + MEC + AI + 디지털 트윈 4대 기술이 융합되어 차세대 스마트 시티·자율제조(CPS)를 완성'] }
              ],
              wires: [
                { id: 'w1', d: 'M 244 115 L 288 115', style: 'ok', label: '센서 동기화', labelX: 266, labelY: 100 },
                { id: 'w2', d: 'M 288 185 L 244 185', style: 'warn', label: '자율 제어', labelX: 266, labelY: 204 },
                { id: 'w3', d: 'M 518 150 L 560 150', style: 'normal' },
                { id: 'w4', d: 'M 403 260 L 403 292', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'peb-m7',
    code: 'Stage 7',
    title: '정보보안 & 암호학 핵심',
    color: '#dc2626',
    lessons: [
      {
        id: 'peb-7-1-crypto-pki-pqc',
        unit: '7-1',
        title: '대칭 · 비대칭 · 해시 · 전자서명 · PKI & 양자내성암호(PQC)',
        subtitle: '기밀성·무결성·인증·부인방지 4대 보안 목표를 구현하는 현대 암호학과 양자컴퓨터 대비 PQC 전환',
        tags: [
          { text: '암호학 필수', tone: 'violet' },
          { text: 'PKI · PQC', tone: 'blue' }
        ],
        goals: [
          '대칭키(AES·ARIA) · 비대칭키(RSA·ECC) · 해시(SHA-256)의 역할과 하이브리드 암호화(TLS) 원리 이해',
          '전자서명(송신자 개인키 서명 → 공개키 검증)과 PKI(CA · X.509 · CRL/OCSP) 신뢰 체계 도식화',
          '양자컴퓨터(쇼어/그로버 알고리즘)의 위협과 NIST 표준 양자내성암호(PQC: ML-KEM·ML-DSA) 이해'
        ],
        legend: [
          { kind: 'data', label: '평문 · 암호문 · 세션키' },
          { kind: 'ok', label: '전자서명 · 인증서 검증' },
          { kind: 'bad', label: '양자 위협 → PQC 방어' }
        ],
        steps: [
          {
            short: '현대 암호 3요소 · 전자서명 · PKI',
            badge: '암호학 기초',
            badgeTone: 'blue',
            title: '속도는 대칭키(AES), 키 교환·서명은 비대칭키(RSA/ECC), 위변조 검증은 해시(SHA)가 분업합니다',
            body: '<p>정보보안의 3대 요소(<b>CIA: 기밀성·무결성·가용성</b>) + <b>인증·부인방지</b>는 3가지 암호 기술의 조합으로 달성됩니다. ① <b>대칭키 암호</b>(AES, 국산 ARIA/LEA)는 암·복호화 키가 같아 초고속이지만 <b>키 배송 문제</b>와 키 개수 폭발(<code>n(n-1)/2</code>)이 한계입니다. ② <b>비대칭키(공개키) 암호</b>(RSA, ECC)는 공개키·개인키 쌍으로 키 배송과 전자서명을 해결하지만 대칭키보다 수백 배 느립니다. ③ <b>일방향 해시</b>(SHA-256/SHA-3)는 무결성을 검증합니다.</p><p>실제 인터넷(TLS)은 비대칭키로 안전하게 세션키를 교환한 뒤 본문은 대칭키로 암호화하는 <b>하이브리드 암호</b>를 씁니다. <span class="term">전자서명</span>은 문서 해시를 <b>송신자 개인키로 암호화</b>(→ 수신자가 송신자 공개키로 검증)해 무결성·인증·부인방지를 동시에 보장하며, 이 공개키의 주인이 진짜인지 보증하는 인프라가 <span class="term">PKI(공개키 기반구조 · CA · CRL/OCSP)</span>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '초보자 최대 혼동 주의: "기밀성 암호화" vs "전자서명"의 키 방향!',
              text: '<b>비밀 메시지 전송(기밀성)</b>은 <b>수신자의 공개키</b>로 잠그고 수신자만 자기 개인키로 풉니다. 반면 <b>전자서명(인증·부인방지)</b>은 <b>송신자의 개인키</b>로 도장을 찍고 누구나 송신자 공개키로 진짜 도장인지 확인합니다!'
            },
            glossary: [
              {
                term: '하이브리드 암호화 & 전자봉투 (Digital Envelope)',
                easy: '대용량 데이터는 빠른 대칭키(세션키)로 암호화하고, 그 작은 대칭키만 수신자의 공개키로 안전하게 감싸서 보내는(전자봉투) 방식입니다.',
                analogy: '무거운 금괴는 튼튼한 철제 금고(대칭키)에 넣고, 그 금고 열쇠 하나만 수신자 전용 우편함(공개키)에 넣어 보내는 지혜로운 결합입니다.',
                examTip: 'TLS 1.3에서는 키 교환 시 과거 세션키가 뚫려도 이전 통신이 복호화되지 않는 "완전 순방향 비밀성(PFS: ECDHE)"을 강제합니다.'
              },
              {
                term: 'PKI (공개키 기반구조) & OCSP / CRL',
                easy: '신뢰할 수 있는 인증기관(CA)이 개인/서버의 공개키에 전자서명한 인증서(X.509)를 발급·관리하고, 폐기된 인증서를 목록(CRL)이나 실시간 조회(OCSP)로 검증하는 체계입니다.',
                analogy: '행정안전부(CA)가 사진과 이름이 일치한다는 신분증(X.509 인증서)을 발급하고, 분실 신고된 신분증인지 실시간 조회(OCSP)해 주는 국가 신원 시스템입니다.',
                examTip: 'OCSP의 서버 부하·프라이버시 문제를 개선한 "OCSP Stapling(웹 서버가 CA 서명 응답을 미리 받아 TLS 시 함께 제시)"을 꼭 언급하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '암호 3대장: 대칭키(AES/GCM · 고속 기밀) + 비대칭키(RSA/ECC · 키교환/서명) + 해시(SHA-256 · 무결성)' },
              { type: 'add', text: 'PKI 구성: CA(인증기관) · RA(등록기관) · 디렉터리 · X.509 인증서 · CRL/OCSP Stapling' }
            ],
            paper: '<b>국제 표준:</b> NIST FIPS 197 (AES) / FIPS 180-4 (SHA) / ITU-T X.509 (PKI) / IETF RFC 8446 (TLS 1.3)',
            hud: [
              { label: '암호화 방향', value: '수신자 공개키 → 수신자 개인키', level: 'good' },
              { label: '전자서명 방향', value: '송신자 개인키 → 송신자 공개키', level: 'good' },
              { label: '실무 표준', value: 'AES-GCM + ECDHE(PFS)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'snd', x: 24, y: 40, w: 225, h: 170, tone: 'blue', title: '송신자 (전자서명 + 봉투)', sub: '무결성 · 인증 · 기밀성 생성', badge: 'SENDER', badgeTone: 'blue', lines: ['• 1. 본문 → 대칭 세션키 암호화', '• 2. 세션키 → 수신자 공개키 봉인', '• 3. 해시(SHA) → 송신자 개인키 서명', '  (부인방지 · 위변조 원천 차단)'] },
                { id: 'pki', x: 288, y: 40, w: 240, h: 170, tone: 'violet', pulse: true, title: 'PKI 신뢰 체계 (CA · OCSP)', sub: '공개키 위조(MITM) 차단', badge: 'TRUST CA', badgeTone: 'violet', lines: ['• CA: X.509 공개키 인증서 발급', '• RA: 신원 확인 대행', '• CRL(폐기목록) / OCSP(실시간)', '• OCSP Stapling으로 지연·노출 해결'] },
                { id: 'rcv', x: 566, y: 40, w: 224, h: 170, tone: 'green', pulse: true, title: '수신자 (검증 + 복호화)', sub: '4대 보안 목표 동시 달성', badge: 'RECEIVER', badgeTone: 'green', lines: ['• 1. CA 체인으로 인증서 검증', '• 2. 송신자 공개키로 서명 확인', '• 3. 수신자 개인키로 세션키 개봉', '• 4. 대칭키로 본문 고속 복호화'] },
                { id: 'bot', x: 24, y: 245, w: 766, h: 148, tone: 'amber', title: '블록 암호 운영모드 진화: ECB(패턴 노출 취약) → CBC(초기화벡터 IV, 순차) → CTR(병렬) → GCM(암호화+무결성 AEAD)', sub: '대칭키(AES/ARIA/LEA · 기밀성) + 비대칭키(RSA/ECC · 키교환/인증) + 해시(SHA-2/3 · 무결성/HMAC)의 완벽한 분업', badge: 'CRYPTO MAP', badgeTone: 'amber', lines: ['• 주의: 양자컴퓨터의 쇼어(Shor) 알고리즘이 RSA/ECC의 수학적 난제를 깨뜨릴 위협 → 양자내성암호(PQC) 전환 가속!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 249 125 L 288 125', style: 'normal', label: '인증서', labelX: 268, labelY: 110 },
                { id: 'w2', d: 'M 528 125 L 566 125', style: 'ok', label: '검증통과', labelX: 547, labelY: 110 },
                { id: 'w3', d: 'M 408 210 L 408 245', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          },
          {
            short: '양자 위협 & 양자내성암호(PQC) 전환',
            badge: '차세대 암호',
            badgeTone: 'red',
            title: '양자컴퓨터의 쇼어 알고리즘은 RSA·ECC를 무력화합니다 — NIST 표준 PQC(ML-KEM·ML-DSA)로 전환해야 합니다',
            body: '<p>대규모 양자컴퓨터가 실용화되면 <b>쇼어(Shor) 알고리즘</b>이 소인수분해(RSA)와 이산대수(ECC/DH) 문제를 다항 시간에 풀어버려 현재의 인터넷 공개키 암호와 전자서명이 완전히 붕괴합니다. 또한 <b>그로버(Grover) 알고리즘</b>은 대칭키·해시 탐색 속도를 제곱근(<code>2^n → 2^(n/2)</code>)으로 줄이므로 AES-128을 <b>AES-256</b>으로 키 길이를 2배 늘려야 합니다.</p><p>심지어 공격자가 지금 암호화된 기밀 데이터를 미리 수집해 두었다가 미래 양자컴퓨터로 푸는 <b>HNDL(Harvest Now, Decrypt Later)</b> 공격은 이미 진행 중입니다. 이를 막기 위해 양자컴퓨터로도 풀기 어려운 수학 문제(격자·해시 기반)를 쓰는 SW 방식이 <span class="term">양자내성암호(PQC: Post-Quantum Cryptography)</span>이며, 2024년 NIST가 <b>ML-KEM(구 Kyber · 키 캡슐화)</b>, <b>ML-DSA(구 Dilithium · 전자서명)</b>, <b>SLH-DSA(구 SPHINCS+)</b>를 최초 공식 표준(FIPS 203/204/205)으로 확정했습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'QKD(양자키분배) vs PQC(양자내성암호) 완벽 비교 + 암호 민첩성!',
              text: '<b>QKD</b>는 광자 물리 법칙(도청 시 양자 상태 붕괴) 기반의 <b>전용 하드웨어/광케이블</b> 방식이라 초고보안 백본에 적합하고, <b>PQC</b>는 기존 인터넷·모바일에 <b>소프트웨어 패치로 즉시 적용</b> 가능합니다. 전환기에는 기존 ECC+PQC를 결합한 <b>하이브리드 모드</b>와 알고리즘 교체가 쉬운 <b>암호 민첩성(Crypto-Agility)</b> 확보가 핵심입니다!'
            },
            glossary: [
              {
                term: '쇼어(Shor) vs 그로버(Grover) 양자 알고리즘',
                easy: '쇼어는 소인수분해/이산대수를 다항 시간에 풀어 RSA·ECC를 완전 무력화하고, 그로버는 전수 탐색을 루트(√N)로 단축해 대칭키/해시의 안전 강도를 절반으로 낮춥니다.',
                analogy: '쇼어는 공개키 자물쇠를 만능 마스터키로 한 번에 여는 기술이고, 그로버는 대칭키 비밀번호 대입 속도를 제곱근만큼 앞당겨 키 길이를 2배로 늘리게 만드는 기술입니다.',
                examTip: '대응책: 비대칭키(RSA/ECC) → PQC(ML-KEM/ML-DSA) 전면 교체, 대칭키/해시 → 키 길이 2배 확대(AES-256, SHA-384/512).'
              },
              {
                term: 'NIST PQC 표준 3종 (FIPS 203 · 204 · 205)',
                easy: '2024년 미국 NIST가 최종 표준화한 양자내성암호로, 격자 기반 키교환 ML-KEM(Kyber), 격자 기반 서명 ML-DSA(Dilithium), 해시 기반 서명 SLH-DSA(SPHINCS+)입니다.',
                analogy: '양자컴퓨터조차 풀 수 없는 초고차원 미로(격자 문제)를 활용해 새로 만든 차세대 국가 표준 자물쇠 3종 세트입니다.',
                examTip: '한국 역시 국가정보원·과기정통부 주도 KpqC(한국형 양자내성암호) 공모 및 2035년 국가 PQC 전환 마스터플랜을 추진 중임을 함께 언급하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '양자 위협: Shor(RSA/ECC 붕괴) · Grover(AES/SHA 강도 반감) + HNDL(선 수집 후 복호화)' },
              { type: 'add', text: '대응 표준: NIST PQC (FIPS 203 ML-KEM · FIPS 204 ML-DSA · FIPS 205 SLH-DSA) + Crypto-Agility' }
            ],
            paper: '<b>국제 표준:</b> NIST FIPS 203 (ML-KEM) · FIPS 204 (ML-DSA) · FIPS 205 (SLH-DSA, 2024.08 확정) / 과기정통부·국정원 양자내성암호 전환 마스터플랜',
            hud: [
              { label: '비대칭 대응', value: 'ML-KEM · ML-DSA (격자)', level: 'good' },
              { label: '대칭키 대응', value: 'AES-256 (키 길이 2배)', level: 'good' },
              { label: '전환 전략', value: 'Hybrid PQC + 암호 민첩성', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'th', x: 24, y: 40, w: 225, h: 215, tone: 'red', pulse: true, title: '양자컴퓨터 위협 (Q-Day)', sub: 'HNDL 공격 이미 진행 중', badge: 'THREAT', badgeTone: 'red', lines: ['• Shor 알고리즘:', '  RSA · ECC · DH 완전 붕괴', '• Grover 알고리즘:', '  AES-128 → 64bit 수준 하락', '• HNDL: 지금 탈취 → 미래 해독'] },
                { id: 'pqc', x: 288, y: 40, w: 240, h: 215, tone: 'green', pulse: true, title: 'PQC (양자내성암호 · SW)', sub: 'NIST 2024 공식 표준 확정', badge: 'NIST PQC', badgeTone: 'green', lines: ['• FIPS 203: ML-KEM (격자 키교환)', '• FIPS 204: ML-DSA (격자 서명)', '• FIPS 205: SLH-DSA (해시 서명)', '• 기존 SW/인터넷 인프라 즉시 적용', '• KpqC 한국형 PQC 병행 추진'] },
                { id: 'qkd', x: 566, y: 40, w: 224, h: 215, tone: 'blue', title: 'QKD (양자키분배 · HW)', sub: '양자 물리 법칙 기반', badge: 'PHYSICS', badgeTone: 'blue', lines: ['• 복제불가·관측붕괴 원리', '• 도청 시 즉시 탐지(이론 안전)', '• 전용 양자 장비/광망 필요', '• 국방·금융 백본 구간 특화', '• PQC와 상호보완 계층 적용'] },
                { id: 'bot', x: 24, y: 288, w: 766, h: 104, tone: 'violet', title: '엔터프라이즈 PQC 전환 로드맵: ① 암호자산 식별(CBOM) → ② 하이브리드(ECC+ML-KEM) 적용 → ③ 암호 민첩성(Crypto-Agility)', sub: '암호 알고리즘이 하드코딩되지 않고 설정 변경만으로 즉시 새 암호로 교체 가능한 아키텍처(Crypto-Agility) 확보가 기술사 핵심 제언', badge: 'MIGRATION', badgeTone: 'violet', lines: ['• 대칭키/해시는 AES-256 · SHA-384/512로 상향하고, 인증서·TLS·VPN은 우선순위에 따라 단계적 PQC 전환 추진'] }
              ],
              wires: [
                { id: 'w1', d: 'M 249 148 L 288 148', style: 'ok', label: 'SW 방어', labelX: 268, labelY: 132 },
                { id: 'w2', d: 'M 528 148 L 566 148', style: 'normal', label: '상호보완', labelX: 547, labelY: 132 },
                { id: 'w3', d: 'M 408 255 L 408 288', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-7-2-auth-oauth-fido-rbac',
        unit: '7-2',
        title: '인증 · 접근통제: OAuth 2.0 / OIDC · FIDO2 · RBAC / ABAC · SSO',
        subtitle: '비밀번호 없는 FIDO2 생체인증, 위임 인가 OAuth 2.0 + OIDC, 그리고 Zero Trust 시대의 ABAC 접근통제',
        tags: [
          { text: '인증 · 인가', tone: 'blue' },
          { text: 'OAuth2 · ABAC', tone: 'violet' }
        ],
        goals: [
          '인증(Authentication: 누구인가)과 인가(Authorization: 무엇을 할 수 있는가)의 명확한 분리',
          'OAuth 2.0(Authorization Code + PKCE) 인가 흐름과 신원 인증 계층 OIDC(ID Token), FIDO2/Passkey 이해',
          '접근통제 모델 진화(DAC → MAC → RBAC → ABAC)와 SSO(SAML/OIDC) · MFA 아키텍처 도식화'
        ],
        legend: [
          { kind: 'data', label: '인증 · 인가 토큰 흐름' },
          { kind: 'ok', label: '생체 공개키 · 정책 허용' },
          { kind: 'warn', label: '최소권한 · 동적 속성 검증' }
        ],
        steps: [
          {
            short: 'OAuth 2.0 · OIDC · FIDO2(Passkey)',
            badge: '현대 인증/인가',
            badgeTone: 'blue',
            title: 'OAuth 2.0은 "권한 위임(인가)"이고, OIDC가 "로그인(인증)"을 얹으며, FIDO2는 비밀번호 자체를 없앱니다',
            body: '<p>초보자가 가장 많이 혼동하는 개념이 <span class="term">OAuth 2.0</span>과 <span class="term">OIDC(OpenID Connect)</span>입니다. OAuth 2.0은 내가 구글 비밀번호를 타사 앱에 주지 않고도 "내 캘린더 읽기 권한만 빌려주는(<b>인가 Authorization</b>)" 프로토콜이며, 가장 안전한 표준 흐름은 <b>Authorization Code + PKCE</b>(가로채기 방어)입니다. 이 OAuth 2.0 위에 JWT 형식의 <b>ID Token</b>(사용자 신원 정보)을 얹어 표준 로그인(<b>인증 Authentication · SSO</b>)을 완성한 것이 <b>OIDC</b>입니다.</p><p>한편 비밀번호 유출·피싱 사고를 근본 차단하는 차세대 인증 표준이 <span class="term">FIDO2 (WebAuthn + CTAP2 · Passkey)</span>입니다. 생체정보(지문·얼굴)는 절대 서버로 전송되지 않고 내 기기 보안칩(TEE) 안에서 개인키를 여는 데만 쓰이며, 서버에는 오직 <b>공개키</b>만 저장해 피싱 사이트 도메인이 다르면 서명 자체가 거부됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'FIDO2/Passkey가 피싱에 100% 강한 이유: 도메인 바인딩(Origin Binding)!',
              text: '가짜 피싱 사이트(<code>g00gle.com</code>)에 속아 들어가도, 브라우저(WebAuthn)가 도메인 주소(Origin)를 암호학적으로 묶어 검증하므로 내 기기의 Passkey가 아예 동작하지 않아 크리덴셜 스터핑과 피싱을 원천 봉쇄합니다.'
            },
            glossary: [
              {
                term: 'OAuth 2.0 (Authorization Code + PKCE) vs OIDC',
                easy: 'OAuth 2.0은 Access Token으로 API 접근 권한을 위임(인가)하는 표준이고, OIDC는 그 위에 ID Token(JWT)을 추가해 사용자 신원을 확인(인증·SSO)하는 프로토콜입니다.',
                analogy: '호텔 프런트에서 신분증 확인 후 발급받는 방 카드키(특정 방만 열 수 있음)가 OAuth Access Token이고, 신분 확인서 자체가 OIDC ID Token입니다.',
                examTip: 'OAuth 2.1 드래프트에서는 취약한 Implicit/Password Grant가 폐기되고, 모든 클라이언트에 Authorization Code + PKCE 적용이 필수화되었습니다.'
              },
              {
                term: 'FIDO2 / Passkey (WebAuthn + CTAP2)',
                easy: '비밀번호 대신 기기 내부의 생체인증 + 공개키 암호(개인키는 기기 영구 보관, 공개키만 서버 저장)로 피싱·서버 해킹 유출을 원천 차단하는 차세대 인증 표준입니다.',
                analogy: '지문 정보 자체를 은행에 맡기지 않고, 내 스마트폰 금고 안에서만 지문으로 전자도장(개인키)을 꺼내 서명한 결과만 은행에 보내는 방식입니다.',
                examTip: '인증 3요소: 지식(PW) · 소유(OTP/스마트폰) · 생체(지문/안면) 중 2가지 이상을 결합하는 것이 MFA(다중인증)입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'OAuth 2.0(인가 · Access Token · PKCE) + OIDC(인증 · ID Token/JWT · SSO 표준)' },
              { type: 'add', text: 'FIDO2(WebAuthn + CTAP2): 생체 로컬 검증 + 공개키 서명 + 도메인 바인딩(피싱 원천 차단)' }
            ],
            paper: '<b>국제 표준:</b> IETF RFC 6749 & RFC 7636 (OAuth 2.0 + PKCE) / OpenID Connect Core 1.0 / W3C WebAuthn & FIDO Alliance FIDO2',
            hud: [
              { label: '인가 표준', value: 'OAuth 2.0 (Code + PKCE)', level: 'good' },
              { label: '인증/SSO', value: 'OIDC (JWT ID Token) · SAML', level: 'good' },
              { label: '피싱 차단', value: 'FIDO2 / Passkey (공개키)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'u', x: 24, y: 42, w: 185, h: 215, tone: 'blue', pulse: true, title: '사용자 & FIDO2 기기', sub: '생체인증 · 패스키(TEE)', badge: 'AUTHN', badgeTone: 'blue', lines: ['• 지문/안면은 기기 내부만 사용', '• 서버로 생체정보 전송 0%', '• 도메인(Origin) 바인딩 서명', '• 비밀번호·피싱 원천 차단'] },
                { id: 'idp', x: 246, y: 42, w: 235, h: 215, tone: 'violet', pulse: true, title: '인증 서버 (IdP / OIDC)', sub: 'OAuth 2.0 + OpenID Connect', badge: 'IDP / SSO', badgeTone: 'violet', lines: ['• 1. Authorization Code 발급', '• 2. PKCE Code Verifier 검증', '• 3. ID Token(JWT: 신원 인증)', '  + Access Token(권한 인가) 발급', '• 1회 로그인으로 전사 SSO 연동'] },
                { id: 'res', x: 518, y: 42, w: 272, h: 215, tone: 'green', title: '클라이언트 앱 & 리소스 API', sub: '토큰 서명/범위(Scope) 검증', badge: 'AUTHZ', badgeTone: 'green', lines: ['• JWKS 공개키로 JWT 무결성 검증', '• Scope 최소권한 범위만 허용', '• Access Token 짧은 만료(15분)', '• Refresh Token Rotation으로 탈취 방어'] },
                { id: 'bot', x: 24, y: 290, w: 766, h: 102, tone: 'amber', title: 'SSO(Single Sign-On) 양대 표준 비교: SAML 2.0 (XML · 기업/공공 웹) vs OIDC (JSON/JWT · 모바일·MSA·클라우드 표준)', sub: '인증(Authentication: Who are you?) → 인가(Authorization: What can you do?) → 감사(Accounting: What did you do?) — AAA 프레임워크', badge: 'AAA & SSO', badgeTone: 'amber', lines: ['• JWT 주의사항: Payload는 암호화가 아닌 Base64 인코딩이므로 민감정보 저장 금지, 짧은 수명 + Revocation 전략 필수'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 148 L 246 148', style: 'ok', label: 'FIDO2', labelX: 227, labelY: 132 },
                { id: 'w2', d: 'M 481 148 L 518 148', style: 'normal', label: 'Tokens', labelX: 499, labelY: 132 },
                { id: 'w3', d: 'M 408 257 L 408 290', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          },
          {
            short: '접근통제 모델 진화: DAC → MAC → RBAC → ABAC',
            badge: '접근통제',
            badgeTone: 'violet',
            title: '직급(RBAC)만으로는 클라우드·Zero Trust를 못 지킵니다 — 시간·위치·기기 위험도까지 보는 ABAC로 진화합니다',
            body: '<p>인증된 사용자가 허용된 자원만 쓰도록 통제하는 <span class="term">접근통제(Access Control)</span>는 4단계로 발전했습니다. ① <b>DAC(임의적 접근통제)</b>: 파일 소유자가 권한을 자유 부여(유연하나 트로이목마 취약 — Linux <code>chmod</code>). ② <b>MAC(강제적 접근통제)</b>: 중앙 관리자가 보안등급(1급·2급)으로 강제 통제(Bell-LaPadula 기밀성: No Read Up / No Write Down, Biba 무결성 — 군사·SELinux).</p><p>③ <b>RBAC(역할 기반 접근통제)</b>: 사람 대신 직무 역할(팀장·개발자·감사자)에 권한을 부여해 관리 효율과 직무분리(SoD)를 달성했으나, 예외가 늘면 <b>역할 폭발(Role Explosion)</b>이 생깁니다. ④ <span class="term">ABAC(속성 기반 접근통제)</span>: 주체(부서)·객체(기밀등급)·행위(다운로드)·<b>환경(야간·해외 IP·기기 보안상태)</b> 속성을 정책 엔진(PDP/PEP)이 동적 평가하는 <b>Zero Trust 핵심 접근통제</b>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'MAC 2대 보안 모델 암기 치트키: Bell-LaPadula(기밀성) vs Biba(무결성)',
              text: '<b>Bell-LaPadula(기밀성)</b>는 "위 등급 비밀을 읽지 말고(<b>No Read Up</b>), 아래 등급에 비밀을 흘리지 마라(<b>No Write Down</b>)". <b>Biba(무결성)</b>는 정확히 반대로 "아래 저품질 데이터를 읽지 말고(<b>No Read Down</b>), 위 고급 문서를 오염시키지 마라(<b>No Write Up</b>)"입니다!'
            },
            glossary: [
              {
                term: 'RBAC vs ABAC (역할 기반 vs 속성 기반)',
                easy: 'RBAC는 "개발팀 과장" 같은 정적 역할로 권한을 부여하고, ABAC는 "개발팀 과장 + 사내 보안 노트북 + 평일 9~18시 + 국내 IP"처럼 동적 문맥 속성을 조합해 실시간 인가합니다.',
                analogy: 'RBAC는 "직원증 있으면 출입" 방식이고, ABAC는 "직원증 + 근무시간 + 보안검색 통과 + 지정 구역"을 모두 만족할 때만 문이 열리는 스마트 게이트입니다.',
                examTip: 'ABAC 아키텍처 핵심 컴포넌트(NIST SP 800-162): PEP(정책집행점) · PDP(정책결정점) · PAP(정책관리점) · PIP(속성정보점).'
              },
              {
                term: '직무 분리 (SoD) & 최소 권한 원칙 (Least Privilege)',
                easy: '최소 권한은 업무에 꼭 필요한 최소 접근권만 부여하는 원칙이고, 직무 분리는 송금 요청자와 승인자를 분리해 1인이 혼자 부정행위를 저지르지 못하게 막는 내부 통제입니다.',
                analogy: '핵미사일 발사 버튼을 한 사람이 못 누르고 두 명의 장교가 각자 열쇠를 동시에 돌려야 작동하는 안전장치(SoD)입니다.',
                examTip: 'Zero Trust(NIST SP 800-207)의 "절대 신뢰하지 말고 항상 검증하라(Never Trust, Always Verify)"가 바로 ABAC + 최소권한 + 지속인증의 결합입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '접근통제 4대 모델: DAC(소유자) → MAC(등급/BLP·Biba) → RBAC(역할/SoD) → ABAC(동적 속성/Zero Trust)' },
              { type: 'add', text: 'ABAC 표준 실행 구조: PEP(차단/허용) <-> PDP(정책 판단) ← PIP(속성 수집) · PAP(정책 정의)' }
            ],
            paper: '<b>국제 표준:</b> NIST SP 800-162 (Guide to ABAC Definition and Considerations) / NIST SP 800-207 (Zero Trust Architecture)',
            hud: [
              { label: 'MAC 2모델', value: 'BLP(기밀) · Biba(무결)', level: 'neutral' },
              { label: '엔터프라이즈', value: 'RBAC (직무분리 SoD)', level: 'good' },
              { label: 'Zero Trust', value: 'ABAC (PEP/PDP 동적 평가)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'dac', x: 24, y: 38, w: 172, h: 162, tone: 'sand', title: '1. DAC (임의적)', sub: '소유자 재량 권한 부여', badge: 'OWNER', badgeTone: 'amber', lines: ['• ACL / Linux chmod', '• 유연하나 권한 남용', '• 트로이목마 취약'] },
                { id: 'mac', x: 220, y: 38, w: 172, h: 162, tone: 'red', title: '2. MAC (강제적)', sub: '보안등급 중앙 강제', badge: 'LABEL', badgeTone: 'red', lines: ['• BLP(기밀: NRU/NWD)', '• Biba(무결: NRD/NWU)', '• 국방 · SELinux'] },
                { id: 'rbac', x: 416, y: 38, w: 172, h: 162, tone: 'blue', title: '3. RBAC (역할기반)', sub: '직무 Role에 권한 매핑', badge: 'ROLE', badgeTone: 'blue', lines: ['• 관리 효율 · 직무분리', '• 기업 표준 접근통제', '• 한계: 역할 폭발'] },
                { id: 'abac', x: 612, y: 38, w: 178, h: 162, tone: 'green', pulse: true, title: '4. ABAC (속성기반)', sub: '동적 문맥 실시간 평가', badge: 'ZERO TRUST', badgeTone: 'green', lines: ['• 주체+객체+행위+환경', '• 위치/시간/기기상태', '• XACML · OPA 정책'] },
                { id: 'arch', x: 24, y: 232, w: 766, h: 160, tone: 'violet', title: 'Zero Trust / ABAC 정책 엔진 표준 아키텍처 (PEP · PDP · PIP · PAP)', sub: '요청 유입 → [PEP 정책집행점] 차단 대기 → [PDP 정책결정점]이 [PAP 정책] + [PIP 실시간 속성]으로 Permit/Deny 판단', badge: 'NIST 800-162', badgeTone: 'violet', lines: ['• 예시 정책: IF (부서==재무 AND 행위==조회 AND 기기==EDR정상 AND 위치==국내 AND 시간==09~18) THEN PERMIT ELSE MFA/DENY', '• 실무 제언: 기본 뼈대는 관리 쉬운 RBAC로 두고, 고위험 자원·클라우드 접근에만 ABAC를 결합(Hybrid RBAC+ABAC)하는 전략이 최적'] }
              ],
              wires: [
                { id: 'w1', d: 'M 196 119 L 220 119', style: 'normal' },
                { id: 'w2', d: 'M 392 119 L 416 119', style: 'normal' },
                { id: 'w3', d: 'M 588 119 L 612 119', style: 'ok' },
                { id: 'w4', d: 'M 701 200 L 701 232', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-7-3-owasp-waf-siem-soar',
        unit: '7-3',
        title: '네트워크 · 웹 보안: OWASP Top 10 · WAF · IPS · SIEM · SOAR',
        subtitle: '치명적 웹 취약점 방어(시큐어 코딩·WAF)부터 다계층 심층방어와 AI 보안관제(SIEM·SOAR·XDR)까지',
        tags: [
          { text: 'OWASP · WAF', tone: 'sand' },
          { text: 'SIEM · SOAR', tone: 'violet' }
        ],
        goals: [
          'OWASP Top 10 핵심 취약점(접근통제 깨짐·SQL Injection·XSS·CSRF·SSRF)의 공격 원리와 시큐어 코딩 방어법 이해',
          '심층방어(Defense in Depth) 관점의 L3/L4 방화벽·IPS·DDoS 대응·L7 WAF의 계층별 역할 구분',
          '통합 로그 상관분석(SIEM)에서 플레이북 기반 자동 대응(SOAR) 및 XDR로의 보안관제(SOC) 진화 파악'
        ],
        legend: [
          { kind: 'bad', label: '웹/네트워크 공격 트래픽' },
          { kind: 'warn', label: '계층별 탐지·차단(IPS/WAF)' },
          { kind: 'ok', label: 'SIEM 분석 · SOAR 자동대응' }
        ],
        steps: [
          {
            short: 'OWASP Top 10 웹 취약점과 시큐어 코딩',
            badge: '웹 보안 핵심',
            badgeTone: 'red',
            title: 'WAF가 1차 방패라면, 근본 치료는 코드에서 입력값과 권한을 검증하는 "시큐어 코딩"입니다',
            body: '<p>전 세계 웹 해킹의 대부분을 분류하는 표준 지표가 <span class="term">OWASP Top 10</span>입니다. 최상위 위협인 <b>A01 Broken Access Control(취약한 접근통제)</b>은 URL 파라미터(<code>/order/102</code>→<code>103</code>)만 바꿔 남의 정보를 훔치는 <code>IDOR</code> 공격으로, 서버 측 소유권 재검증으로 막습니다. <b>A03 Injection(SQL Injection)</b>은 입력창에 <code>\' OR 1=1 --</code>을 넣어 DB를 탈취하며, 근본 대책은 쿼리와 데이터를 분리하는 <b>Prepared Statement(바인드 변수)</b>입니다.</p><p>또한 악성 스크립트를 심어 사용자 세션 쿠키를 훔치는 <b>XSS</b>(방어: 출력 인코딩 + CSP + <code>HttpOnly</code> 쿠키), 인증된 브라우저로 몰래 요청을 위조하는 <b>CSRF</b>(방어: CSRF 토큰 + <code>SameSite</code> 쿠키), 서버가 내부망을 공격하게 유도하는 <b>A10 SSRF</b>(방어: 화이트리스트 + 메타데이터 IP 차단) 5대 공격은 반드시 원리와 방어책을 짝지어 암기해야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: 'XSS vs CSRF 1초 구분 비유!',
              text: '<b>XSS</b>는 "사용자가 웹사이트를 신뢰하는 점"을 악용해 피해자 브라우저에서 악성 JS를 실행하고, <b>CSRF</b>는 "웹사이트가 로그인된 사용자 브라우저(쿠키)를 신뢰하는 점"을 악용해 피해자 몰래 송금/비번변경 요청을 보내게 만듭니다.'
            },
            glossary: [
              {
                term: 'SQL Injection & Prepared Statement',
                easy: '사용자 입력값이 SQL 명령어로 오해되어 DB가 무단 조회·삭제되는 공격(SQLi)과, SQL 구문 구조를 미리 컴파일하고 입력값은 순수 데이터 파라미터로만 바인딩해 원천 차단하는 방어 코딩입니다.',
                analogy: '계약서 빈칸에 금액만 적어야 하는데 "100원 그리고 집도 넘긴다"라고 몰래 문장을 끼워 넣는 사기(SQLi)를, 숫자가 아니면 아예 못 적는 전용 칸(Prepared Statement)으로 막는 것입니다.',
                examTip: 'WAF 문자열 필터링은 인코딩 우회가 가능하므로 반드시 "Prepared Statement(매개변수화 쿼리)"를 1순위 근본 대책으로 적으세요.'
              },
              {
                term: 'SSRF (Server-Side Request Forgery, 서버 측 요청 위조)',
                easy: '공격자가 취약한 웹 서버를 속여, 외부에서는 접근 불가한 내부망 서버나 클라우드 메타데이터(AWS 169.254.169.254 인증키)에 대신 요청을 보내게 만드는 치명적 클라우드 공격입니다.',
                analogy: '외부인이 건물에 못 들어가니 건물 안에 있는 직원에게 전화해 "사장님 금고 서류 좀 찍어 보내줘"라고 속여 내부 기밀을 빼내는 수법입니다.',
                examTip: '클라우드 환경의 핵심 방어책: URL 화이트리스트 검증, 내부 대역 차단, AWS IMDSv2(세션 토큰 강제) 적용.'
              }
            ],
            changes: [
              { type: 'add', text: '5대 웹 공격 방어 공식: IDOR(서버권한검증) · SQLi(Prepared Statement) · XSS(인코딩/CSP) · CSRF(토큰/SameSite) · SSRF(화이트리스트/IMDSv2)' },
              { type: 'add', text: '심층방어(Defense in Depth): 시큐어 코딩(근본) + L7 WAF(실시간 차단) + RASP(런타임 감시)' }
            ],
            paper: '<b>국제 표준:</b> OWASP Top 10:2021 (Web Application Security Risks) / 행정안전부 SW 개발보안 가이드 (시큐어 코딩)',
            hud: [
              { label: '1위 취약점', value: 'A01 Broken Access Control', level: 'bad' },
              { label: 'SQLi 근본방어', value: 'Prepared Statement', level: 'good' },
              { label: '클라우드 핵심', value: 'A10 SSRF → IMDSv2 방어', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'atk', x: 24, y: 110, w: 160, h: 195, tone: 'red', pulse: true, title: '웹 공격자 (Attacker)', sub: 'OWASP Top 10 시도', badge: 'ATTACK', badgeTone: 'red', lines: ['• SQLi: \' OR 1=1--', '• XSS: <script>탈취', '• CSRF: 요청 위조', '• IDOR: 타인 ID 변조', '• SSRF: 내부망 침투'] },
                { id: 'waf', x: 222, y: 110, w: 175, h: 195, tone: 'amber', title: '1차 방패: L7 WAF', sub: 'HTTP 페이로드 심층검사', badge: 'L7 SHIELD', badgeTone: 'amber', lines: ['• 시그니처 + 행위 탐지', '• SQLi/XSS 패킷 차단', '• 봇·크리덴셜 스터핑 방어', '• 한계: 로직/IDOR 우회 가능'] },
                { id: 'sec', x: 435, y: 38, w: 355, h: 162, tone: 'green', pulse: true, title: '2차 근본방어: 시큐어 코딩 (App 내부)', sub: '입력 검증 · 권한 확인 · 안전한 출력', badge: 'ROOT FIX', badgeTone: 'green', lines: ['• SQLi → Prepared Statement (바인드 변수)', '• XSS → HTML 출력 인코딩 + CSP + HttpOnly', '• CSRF → Anti-CSRF 토큰 + SameSite=Strict/Lax', '• IDOR → 매 요청마다 서버 세션 기반 소유권 검증'] },
                { id: 'cld', x: 435, y: 228, w: 355, h: 162, tone: 'blue', title: '3차 인프라 보호: 내부망 · DB · 클라우드', sub: '최소권한 · SSRF 차단 · 암호화', badge: 'INFRA', badgeTone: 'blue', lines: ['• SSRF 방어: 외부 URL 화이트리스트 + IMDSv2', '• DB 계정 최소권한(DROP/FILE 권한 제거)', '• 중요 정보(비밀번호) Salt + Argon2/bcrypt 해싱', '• DevSecOps(SAST/DAST)로 배포 전 자동 차단'] }
              ],
              wires: [
                { id: 'w1', d: 'M 184 205 L 222 205', style: 'bad', label: 'HTTPS', labelX: 203, labelY: 190 },
                { id: 'w2', d: 'M 397 165 L 435 120', style: 'ok', label: '정상 통과', labelX: 414, labelY: 128 },
                { id: 'w3', d: 'M 397 245 L 435 305', style: 'normal', label: '내부 호출', labelX: 414, labelY: 294 }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: '심층방어(IPS/WAF) & 보안관제(SIEM · SOAR)',
            badge: '보안관제 SOC',
            badgeTone: 'violet',
            title: '하루 수백만 건 경보를 사람이 다 볼 수 없습니다 — SIEM이 상관분석하고 SOAR가 플레이북으로 초 단위 자동 차단합니다',
            body: '<p>단일 보안 장비는 반드시 뚫립니다. 그래서 외부 경계부터 내부 엔드포인트까지 여러 겹의 방벽을 쌓는 <span class="term">심층방어(Defense in Depth)</span>를 구축합니다: <b>DDoS 대응장비</b>(볼륨 공격 차단) → <b>차세대 방화벽(NGFW)</b>(L3/4/7 정책) → <b>IPS</b>(네트워크 침입 차단) → <b>WAF</b>(웹 공격 차단) → <b>EDR</b>(PC/서버 악성행위 탐지).</p><p>이 수십 종 장비에서 쏟아지는 초당 수만 건의 로그를 한곳에 모아 정규화·상관분석하여 진짜 침해(APT)를 찾아내는 두뇌가 <span class="term">SIEM(Security Information and Event Management)</span>입니다. 하지만 경보 피로(Alert Fatigue)로 대응이 늦어지자, 위협 인텔리전스(CTI)와 사전 정의된 <b>플레이북(Playbook)</b>으로 IP 차단·계정 잠금·티켓 발행을 자동 실행하는 <span class="term">SOAR(보안 오케스트레이션·자동화·대응)</span>로 진화했습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'SOC 관제 진화 흐름: ESM → SIEM → SOAR → XDR + AI 관제',
              text: '단순 로그 통합(ESM) → 빅데이터 상관분석·UEBA 이상행위 탐지(<b>SIEM</b>) → 플레이북 자동 대응(<b>SOAR</b>) → 엔드포인트·네트워크·클라우드 원격측정을 AI로 통합 탐지·대응하는 <b>XDR</b>(MITRE ATT&amp;CK 프레임워크 매핑) 흐름을 한 줄로 정리하면 만점입니다!'
            },
            glossary: [
              {
                term: 'SIEM vs SOAR (보안관제 2대 축)',
                easy: 'SIEM은 전사 보안 장비 로그를 수집·상관분석해 위협 경보를 울리는 "탐지·분석 두뇌"이고, SOAR는 그 경보를 받아 사전 시나리오(플레이북)대로 차단·격리까지 자동 실행하는 "자동 대응 손발"입니다.',
                analogy: 'SIEM이 건물 전체 CCTV와 화재센서를 종합 분석해 "3층 전기실 침입!"을 알리는 관제 모니터라면, SOAR는 즉시 3층 출입문을 자동 봉쇄하고 경찰에 신고하는 자동 출동 시스템입니다.',
                examTip: 'SIEM의 한계(오탐/과탐에 따른 경보 피로, 수동 대응 지연) → SOAR 도입(MTTR 단축, 플레이북 표준화, CTI 연계) 인과관계로 서술하세요.'
              },
              {
                term: 'MITRE ATT&CK 프레임워크 & EDR / XDR',
                easy: 'MITRE ATT&CK은 해커의 실제 공격 전술(정찰→초기침투→권한상승→횡적이동→유출)을 체계화한 지식베이스이며, EDR/XDR은 이를 기준으로 단말과 전사 인프라의 은밀한 APT 공격을 탐지·격리합니다.',
                analogy: '범죄 수법 백과사전(ATT&CK)을 학습해 현장의 미세한 이상 징후만으로 침입 단계를 역추적하는 AI 프로파일러(XDR)입니다.',
                examTip: '시그니처 기반 백신/IDS가 못 막는 제로데이·파일리스(Fileless) 공격은 EDR의 행위 기반 탐지와 UEBA로 방어합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '심층방어 4겹: 경계(Anti-DDoS·NGFW) → 네트워크(IPS/NAC) → 앱(WAF) → 단말(EDR)' },
              { type: 'add', text: '보안관제 진화: SIEM(로그 수집·상관분석·UEBA) → SOAR(플레이북 자동 대응·MTTR 단축) → XDR' }
            ],
            paper: '<b>핵심 참고:</b> Gartner SOAR & XDR Architecture / MITRE ATT&CK Enterprise Matrix / NIST SP 800-61 (Incident Handling Guide)',
            hud: [
              { label: '방어 철학', value: '심층방어 (Defense in Depth)', level: 'good' },
              { label: '탐지 두뇌', value: 'SIEM + UEBA (상관분석)', level: 'good' },
              { label: '자동 대응', value: 'SOAR (Playbook · MTTR↓)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'in1', x: 24, y: 36, w: 205, h: 105, tone: 'blue', title: '경계 · 네트워크 센서', sub: 'NGFW · Anti-DDoS · IPS', badge: 'L3~L4', badgeTone: 'blue', lines: ['• 비정상 트래픽·스캔 탐지', '• 침입 패턴 실시간 차단'] },
                { id: 'in2', x: 24, y: 162, w: 205, h: 105, tone: 'amber', title: '웹 · 클라우드 센서', sub: 'WAF · API GW · CSPM', badge: 'L7 APP', badgeTone: 'amber', lines: ['• SQLi/XSS/봇 공격 차단', '• 클라우드 설정오류 감시'] },
                { id: 'in3', x: 24, y: 288, w: 205, h: 105, tone: 'red', title: '엔드포인트 · 계정', sub: 'EDR · IAM · DB접근제어', badge: 'ENDPOINT', badgeTone: 'red', lines: ['• 랜섬웨어·횡적이동 행위탐지', '• 이상 계정 로그인 기록'] },
                { id: 'siem', x: 274, y: 80, w: 240, h: 250, tone: 'violet', pulse: true, title: 'SIEM (상관분석 두뇌)', sub: '수집 · 정규화 · 위협 탐지', badge: 'DETECT', badgeTone: 'violet', lines: ['• 이기종 로그 통합 수집·저장', '• 상관분석 룰 + UEBA(AI)', '• MITRE ATT&CK 전술 매핑', '• 위협 인텔리전스(CTI) 대조', '• 오탐 제거 후 고위험 경보 생성'] },
                { id: 'soar', x: 556, y: 80, w: 234, h: 250, tone: 'green', pulse: true, title: 'SOAR (자동 대응 손발)', sub: 'Playbook 오케스트레이션', badge: 'AUTO ACT', badgeTone: 'green', lines: ['• 방화벽/WAF 악성 IP 자동 차단', '• 감염 PC EDR 즉시 네트워크 격리', '• 탈취 의심 계정 세션 강제 종료', '• 분석가 티켓 발행 & 보고 자동화', '• 효과: MTTR(대응시간) 획기적 단축'] }
              ],
              wires: [
                { id: 'w1', d: 'M 229 88 L 274 150', style: 'normal' },
                { id: 'w2', d: 'M 229 214 L 274 205', style: 'warn' },
                { id: 'w3', d: 'M 229 340 L 274 265', style: 'bad' },
                { id: 'w4', d: 'M 514 205 L 556 205', style: 'ok', label: 'Playbook', labelX: 535, labelY: 190 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'w4', kind: 'ok', count: 3, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-7-4-ismsp-bcp-forensics',
        unit: '7-4',
        title: '관리적 보안: ISMS-P · ISO 27001 · BCP/DRP · 디지털 포렌식',
        subtitle: '국내 최고 보안인증 ISMS-P(101개 기준), 재해복구 RTO/RPO 전략, 그리고 법정 증거능력 5원칙 디지털 포렌식',
        tags: [
          { text: 'ISMS-P · DR', tone: 'mint' },
          { text: '포렌식', tone: 'blue' }
        ],
        goals: [
          'ISMS-P(관리체계 16 + 보호대책 64 + 개인정보 21 = 101개 항목)와 ISO/IEC 27001:2022 구조 이해',
          'BCP/DRP의 핵심 목표 지표 RTO(복구목표시간)·RPO(복구목표시점)와 4대 재해복구센터(Mirror·Hot·Warm·Cold) 비교',
          '디지털 포렌식 5대 원칙(정당성·재현성·신속성·연계보관성·무결성)과 휘발성 수집 순서 숙지'
        ],
        legend: [
          { kind: 'meta', label: 'ISMS-P PDCA 관리체계' },
          { kind: 'ok', label: 'RTO/RPO 재해복구(DR)' },
          { kind: 'warn', label: '포렌식 증거보전(CoC)' }
        ],
        steps: [
          {
            short: 'ISMS-P & ISO/IEC 27001 보안경영체계',
            badge: '보안 인증',
            badgeTone: 'green',
            title: 'ISMS-P는 단발성 점검이 아니라 PDCA로 전사 정보보호와 개인정보를 상시 통제하는 국가 인증체계입니다',
            body: '<p><span class="term">ISMS-P(정보보호 및 개인정보보호 관리체계)</span>는 과기정통부·개인정보보호위원회가 공동 고시하는 국내 최고 수준의 종합 보안 인증입니다. 총 <b>3개 영역 · 101개 인증기준</b>으로 구성됩니다(2023년 개정 반영): <b>① 관리체계 수립 및 운영(16개)</b>(기반마련→위험관리→운영→점검·개선 PDCA), <b>② 보호대책 요구사항(64개)</b>(정책·조직·자산·접근통제·암호·개발·침해·재해복구), <b>③ 개인정보 처리단계별 요구사항(21개)</b>(수집→보유→제공→파기→권리보장).</p><p>글로벌 표준인 <span class="term">ISO/IEC 27001:2022</span>는 기존 14개 통제 도메인(114개)을 <b>4개 대분류(조직적 37 · 인적 8 · 물리적 14 · 기술적 34 = 93개 통제)</b>로 간소화하고 위협 인텔리전스·클라우드 보안·데이터 마스킹 등 11개 최신 통제를 신설했습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: 'ISMS-P 숫자 암기 공식: "16 + 64 + 21 = 101개 (ISMS 단독은 80개)"',
              text: '유효기간은 <b>3년</b>(매년 사후심사 1회, 3년마다 갱신심사)이며, ISP·IDC·상급종합병원·연매출 1,500억↑ 또는 일평균 이용자 100만↑ 사업자는 법적 의무 인증 대상입니다.'
            },
            glossary: [
              {
                term: 'ISMS-P 3대 영역 (16 · 64 · 21 = 101개)',
                easy: '정보보호 관리체계(PDCA 16개) + 기술·관리·물리 보호대책(64개) + 개인정보 생명주기 보호(21개)를 통합 검증하는 국가 인증입니다.',
                analogy: '식당의 위생 관리 시스템(16) + 주방 설비·방역 통제(64) + 식재료 입고부터 폐기까지의 이력 관리(21)를 국가가 종합 인증하는 체계입니다.',
                examTip: '위험관리 4단계(위험분석 → 위험평가 → 정보보호 대책 선정 → 정보보호 계획 수립)와 잔여위험 수용(DoA)을 반드시 서술하세요.'
              },
              {
                term: 'ISO/IEC 27001:2022 (4대 통제 분류 · 93개)',
                easy: '정보보호 경영시스템(ISMS)의 국제표준으로, 2022년 개정판에서 통제 항목을 조직(37)·인적(8)·물리(14)·기술(34) 4대 축으로 현대화했습니다.',
                analogy: '전 세계 어느 나라 기업과 거래해도 통하는 글로벌 보안 신뢰 여권입니다.',
                examTip: '개인정보 확장 표준인 ISO/IEC 27701(PIMS)과 클라우드 보안 표준 ISO/IEC 27017/27018을 함께 언급하면 글로벌 시야가 돋보입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ISMS-P (101개): 관리체계 16(PDCA) + 보호대책 64 + 개인정보 처리단계 21 (유효 3년 · 매년 사후심사)' },
              { type: 'add', text: 'ISO/IEC 27001:2022: 조직(37)·인적(8)·물리(14)·기술(34) 93개 통제로 클라우드/위협인텔리전스 강화' }
            ],
            paper: '<b>공식 기준:</b> KISA 「정보보호 및 개인정보보호 관리체계(ISMS-P) 인증기준 안내서」 / ISO/IEC 27001:2022',
            hud: [
              { label: 'ISMS-P 기준', value: '16 + 64 + 21 = 101항목', level: 'good' },
              { label: 'ISO 27001:2022', value: '4대 영역 · 93개 통제', level: 'good' },
              { label: '핵심 루프', value: '위험평가 기반 PDCA 순환', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'm1', x: 24, y: 38, w: 236, h: 225, tone: 'blue', pulse: true, title: '1. 관리체계 수립·운영', sub: '16개 인증기준 (PDCA)', badge: '16 ITEMS', badgeTone: 'blue', lines: ['• 1.1 관리체계 기반 마련', '  (CISO/CPO · 범위 · 자원)', '• 1.2 위험 관리', '  (자산식별·위험평가·대책)', '• 1.3 관리체계 운영', '• 1.4 점검 및 개선(내부감사)'] },
                { id: 'm2', x: 292, y: 38, w: 236, h: 225, tone: 'violet', title: '2. 보호대책 요구사항', sub: '64개 인증기준 (관·기·물)', badge: '64 ITEMS', badgeTone: 'violet', lines: ['• 정책·조직·외부자 보안', '• 인적·물리적 보안 통제', '• 인증·접근통제·암호화', '• 개발보안(시큐어코딩)', '• 시스템 운영 · 침해사고 대응', '• 재해복구(BCP/DRP)'] },
                { id: 'm3', x: 560, y: 38, w: 230, h: 225, tone: 'green', pulse: true, title: '3. 개인정보 처리단계', sub: '21개 인증기준 (생명주기)', badge: '21 ITEMS', badgeTone: 'green', lines: ['• 3.1 수집 시 보호조치(동의)', '• 3.2 보유 및 이용(가명/분리)', '• 3.3 제공 시 보호(위탁관리)', '• 3.4 파기 시 보호(복구불가)', '• 3.5 정보주체 권리보장', '  (열람·정정·삭제·전송요구)'] },
                { id: 'bot', x: 24, y: 294, w: 766, h: 98, tone: 'amber', title: '글로벌 연계: ISO/IEC 27001:2022 (조직 37 · 인적 8 · 물리 14 · 기술 34 = 93통제) + ISO 27701(개인정보)', sub: 'ISMS-P는 단발성 체크리스트가 아니라, 비즈니스 변화에 맞춰 매년 위험을 재평가하고 개선하는 지속가능 보안 거버넌스', badge: 'GLOBAL STD', badgeTone: 'amber', lines: ['• 실무 제언: 인증 취득 자체보다 자동화된 취약점 진단(CSPM/DevSecOps)과 모의훈련을 연동한 실효적 운영이 핵심'] }
              ],
              wires: [
                { id: 'w1', d: 'M 260 150 L 292 150', style: 'normal' },
                { id: 'w2', d: 'M 528 150 L 560 150', style: 'ok' },
                { id: 'w3', d: 'M 410 263 L 410 294', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: 'BCP/DRP(RTO·RPO) & 디지털 포렌식 5원칙',
            badge: '재해복구 · 포렌식',
            badgeTone: 'amber',
            title: '재해복구는 "얼마나 빨리(RTO) · 데이터 손실 없이(RPO)" 살리느냐이고, 포렌식은 "법정 증거능력"을 지키는 과학입니다',
            body: '<p>화재·지진·랜섬웨어 같은 대형 재난에도 핵심 업무를 이어가는 전사 연속성 계획이 <span class="term">BCP(업무연속성계획 · ISO 22301)</span>이며, 그중 IT 시스템 복구 실행 계획이 <span class="term">DRP(재해복구계획)</span>입니다. 업무영향분석(<b>BIA</b>)으로 <b>RTO(목표복구시간: 서비스 중단 최대 허용시간)</b>와 <b>RPO(목표복구시점: 데이터 유실 최대 허용시간)</b>를 정하고, 비용에 맞춰 <b>Mirror Site(Active-Active · RTO≈0) · Hot Site(수 시간) · Warm Site(수일) · Cold Site(수주)</b> 중 선택합니다.</p><p>침해사고 후 법정에서 유죄 입증을 위해 디지털 증거를 수집·분석하는 <span class="term">디지털 포렌식</span>은 <b>5대 원칙(정당성 · 재현성 · 신속성 · 연계보관성 Chain of Custody · 무결성 Hash)</b>을 지켜야 하며, 전원이 꺼지면 사라지는 <b>휘발성 순서</b>(레지스터/캐시 → RAM → 네트워크/프로세스 → 디스크 → 백업)대로 수집(RFC 3227)하고 쓰기방지장치 + SHA-256 해시로 원본 동일성을 증명합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'RTO vs RPO 1초 구분! (과거 vs 미래 방향)',
              text: '장애 시점을 기준으로 <b>RPO(복구시점)</b>는 <b>"과거 쪽"</b>(마지막 백업 이후 몇 분치 데이터가 날아가도 괜찮은가 — 데이터 손실 한도)이고, <b>RTO(복구시간)</b>는 <b>"미래 쪽"</b>(장애 후 몇 시간 안에 서비스를 다시 띄워야 하는가 — 다운타임 한도)입니다!'
            },
            glossary: [
              {
                term: 'RTO · RPO & 4대 재해복구센터 (Mirror · Hot · Warm · Cold)',
                easy: 'RTO는 서비스 재개 목표 시간, RPO는 허용 가능한 최대 데이터 손실 시점이며, Mirror(실시간 동기화·Active-Active)→Hot→Warm→Cold 순으로 비용은 낮아지고 복구 시간은 길어집니다.',
                analogy: '정전 시 0.1초 만에 자동 전환되는 비상발전기(Mirror/RTO≈0) vs 발전기를 창고에서 꺼내 연결하는 방식(Warm/Cold)의 비용-속도 선택입니다.',
                examTip: '최근에는 전용 물리 DR 센터의 막대한 유휴 비용을 줄이기 위해 평상시 최소 자원만 두다 재해 시 자동 확장하는 "클라우드 Pilot Light / Warm Standby DR"을 제언하세요.'
              },
              {
                term: '디지털 포렌식 5대 원칙 (정·재·신·연·무) & 휘발성 순서',
                easy: '적법 절차(정당성), 동일 조건 동일 결과(재현성), 휘발 전 빠른 수집(신속성), 인수인계 이력 기록(연계보관성 CoC), 해시값 원본 증명(무결성)을 지켜야 법정 증거능력이 인정됩니다.',
                analogy: '범죄 현장에서 영장(정당성)을 받아 지문이 지워지기 전에(신속성) 훼손 없이 밀봉(무결성)하고 누가 언제 옮겼는지 서명 대장(연계보관성)을 남기는 과학수사 절차입니다.',
                examTip: 'RFC 3227 휘발성 수집 순서: CPU 레지스터/캐시 → 메모리(RAM) → 실행 프로세스/네트워크 연결 → 디스크(HDD/SSD) → 원격 로그/백업 매체.'
              }
            ],
            changes: [
              { type: 'add', text: 'BCP/DRP: BIA(업무영향분석) → RTO(다운타임 한도) & RPO(데이터유실 한도) → Mirror/Hot/Warm/Cold' },
              { type: 'add', text: '디지털 포렌식 5원칙(정당·재현·신속·연계보관·무결성) + 쓰기방지장치/해시 + RFC 3227 휘발성 순서' }
            ],
            paper: '<b>국제 표준:</b> ISO 22301 (Business Continuity Management) / IETF RFC 3227 (Guidelines for Evidence Collection and Archiving) / ISO/IEC 27037',
            hud: [
              { label: 'DR 핵심 지표', value: 'RPO(데이터) · RTO(시간)', level: 'good' },
              { label: 'DR 4유형', value: 'Mirror · Hot · Warm · Cold', level: 'good' },
              { label: '포렌식 5원칙', value: '정·재·신·연·무 (CoC·해시)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'dr', x: 24, y: 38, w: 365, h: 235, tone: 'blue', pulse: true, title: 'BCP / DRP 재해복구 아키텍처', sub: 'BIA 기반 RTO · RPO 목표 설계', badge: 'ISO 22301', badgeTone: 'blue', lines: ['• RPO (과거): 허용 최대 데이터 손실 구간', '• RTO (미래): 허용 최대 서비스 중단 시간', '• [Mirror] Active-Active · RTO/RPO ≈ 0 (최고가)', '• [Hot] 실시간/근실시간 대기 · RTO 수 시간', '• [Warm/Cold] 장비/공간만 확보 · 저비용·장시간'] },
                { id: 'for', x: 425, y: 38, w: 365, h: 235, tone: 'violet', pulse: true, title: '디지털 포렌식 5원칙 & 수집 순서', sub: '법정 증거능력 확보 (ISO 27037)', badge: 'FORENSICS', badgeTone: 'violet', lines: ['• 5원칙: 정당성 · 재현성 · 신속성 ·', '  연계보관성(Chain of Custody) · 무결성(SHA)', '• 휘발성 우선(RFC 3227): 레지스터→RAM→', '  네트워크/프로세스→디스크→백업매체', '• 쓰기방지장치(Write Blocker)로 원본 이미징'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'green', title: '현대 클라우드 DR & 사고대응 제언: Multi-Region Active-Active + Pilot Light DR + 불변(Immutable) 오프라인 백업', sub: '랜섬웨어가 백업까지 암호화하는 최신 공격에 맞서 Air-Gapped(물리/논리 격리) 불변 백업과 정기적 실전 DR 모의훈련이 필수!', badge: 'RESILIENCE', badgeTone: 'green', lines: ['• 사이버 복원력(Cyber Resilience): 예방(ISMS-P) + 탐지/대응(SIEM/SOAR) + 복구(DRP) + 원인규명(포렌식)의 완전한 순환'] }
              ],
              wires: [
                { id: 'w1', d: 'M 389 155 L 425 155', style: 'warn', label: '침해 시 병행', labelX: 407, labelY: 140 },
                { id: 'w2', d: 'M 206 273 L 206 298', style: 'ok' },
                { id: 'w3', d: 'M 607 273 L 607 298', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.44 }
              ]
            }
          }
        ]
      }
    ]
  }
];
