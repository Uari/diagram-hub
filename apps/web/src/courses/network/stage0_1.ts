import type { CourseModule } from '@diagram-hub/shared';

export const networkStage0_1: CourseModule[] = [
  {
    id: 'net-m0',
    code: 'Stage 0',
    title: '워밍업 · 인터넷과 패킷의 큰 그림',
    color: '#0284c7',
    lessons: [
      {
        id: 'net-0-1-packet-switching',
        unit: '0-1',
        title: '인터넷은 거대한 우체국망: 회선 교환 vs 패킷 교환',
        subtitle: '전화선처럼 길을 독점하지 않고 데이터를 잘게 쪼개 나눠 보내야 인터넷이 버티는 이유',
        tags: [
          { text: '핵심 기초', tone: 'blue' },
          { text: '패킷 교환', tone: 'mint' }
        ],
        goals: [
          '회선 교환(Circuit Switching)과 패킷 교환(Packet Switching)의 근본적 차이 이해',
          '데이터를 잘게 쪼개는 패킷화가 회선 효율과 장애 내성을 높이는 원리 파악',
          '큐잉 지연(Queueing Delay)과 패킷 유실이 발생하는 물리적 이유 확인'
        ],
        legend: [
          { kind: 'data', label: '데이터 패킷' },
          { kind: 'ok', label: '우회/정상 전달' },
          { kind: 'warn', label: '대기열/혼잡' }
        ],
        steps: [
          {
            short: '회선 교환의 한계',
            badge: '과거 전화망',
            badgeTone: 'amber',
            title: '길을 한 사람에게 통째로 예약하면, 말을 안 해도 남이 못 씁니다',
            body: '<p>옛날 유선 전화망이 사용한 <span class="term">회선 교환(Circuit Switching)</span>은 통화를 시작할 때 서울에서 부산까지 전용 선로를 미리 예약해 독점합니다. 통화 품질은 일정하지만, 두 사람이 숨을 고르며 침묵하는 동안에도 예약된 대역폭이 <b>그대로 낭비</b>됩니다.</p><p>웹 서핑은 페이지를 읽는 95%의 시간 동안 데이터를 보내지 않기 때문에, 수십억 사용자가 회선 교환으로 인터넷을 쓰면 전 세계 광케이블이 순식간에 동납니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유',
              text: '회선 교환은 VIP 한 명을 위해 서울~부산 고속도로 1차선을 통째로 비워 두는 것과 같습니다. 차가 안 지나가도 다른 사람은 진입할 수 없습니다.'
            },
            changes: [
              { type: 'add', text: '통신 전 끝-대-끝 전용 회선 예약(고정 대역폭 확보)' },
              { type: 'del', text: '유휴 시간 대역폭 공유 불가 → 버스트 트래픽에 극도로 비효율' }
            ],
            paper: '<b>참고 도서:</b> James F. Kurose & Keith W. Ross (2025), <i>Computer Networking: A Top-Down Approach</i> (9th ed.), Ch. 1.3',
            hud: [
              { label: '전송 방식', value: '전용 회선 독점', level: 'warn' },
              { label: '대역폭 활용률', value: '매우 낮음 (유휴 낭비)', level: 'bad' },
              { label: '동시 접속자', value: '회선 수에 엄격 제한', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'u1', x: 24, y: 50, w: 185, h: 125, tone: 'blue', pulse: true, title: '사용자 A (통화 중)', sub: '전용 선로 #1 독점', badge: 'RESERVED', badgeTone: 'blue', lines: ['• 1차선 단독 점유', '• 침묵 구간도 점유 유지', '• 지연 시간은 일정'] },
                { id: 'u2', x: 24, y: 240, w: 185, h: 125, tone: 'red', faded: true, pulse: 'bad', title: '사용자 B (대기)', sub: '빈 선로 없음 → 연결 거부', badge: 'BLOCKED', badgeTone: 'red', lines: ['• 1차선이 비어 보여도', '• 예약 종료 전까지 진입 불가', '• "통화량 폭주" 안내'] },
                { id: 'sw', x: 295, y: 110, w: 225, h: 190, tone: 'amber', title: '교환국 (Circuit Switch)', sub: '물리 회선을 1:1 고정 매핑', badge: '1:1 고정', badgeTone: 'amber', lines: ['• 회선 #1 → A 전용 할당', '• 통계적 다중화 불가능', '• 회선 단절 시 통화 즉시 종료', '• 웹 트래픽에는 부적합'] },
                { id: 'dst', x: 605, y: 50, w: 185, h: 125, tone: 'green', title: '수신자 A\'', sub: '전용 선로 #1 수신', badge: 'CONNECTED', badgeTone: 'green', lines: ['• 순서 뒤바뀜 없음', '• 대역폭 100% 보장'] },
                { id: 'dst2', x: 605, y: 240, w: 185, h: 125, tone: 'neutral', faded: true, title: '수신자 B\'', sub: '연결 수립 실패', badge: 'IDLE', badgeTone: 'amber', lines: ['• 선로 확보 실패', '• 재시도 대기'] }
              ],
              wires: [
                { id: 'c1', d: 'M 209 112 L 295 165', style: 'normal', label: '독점 선로', labelX: 252, labelY: 122 },
                { id: 'c2', d: 'M 520 165 L 605 112', style: 'ok' },
                { id: 'c3', d: 'M 209 302 L 295 250', style: 'bad', label: '차단됨 ×', labelX: 252, labelY: 298 }
              ],
              packets: [
                { wire: 'c1', kind: 'data', count: 2, speed: 0.35 },
                { wire: 'c2', kind: 'ok', count: 2, speed: 0.35 }
              ]
            }
          },
          {
            short: '패킷 교환 & 통계적 다중화',
            badge: '현대 인터넷',
            badgeTone: 'green',
            title: '데이터를 작은 택배 상자(패킷)로 쪼개 하나의 도로를 모두가 공유합니다',
            body: '<p>현대 인터넷은 <span class="term">패킷 교환(Packet Switching)</span>을 씁니다. 큰 사진이나 API 응답을 보통 <b>1,500바이트 이하의 패킷</b>으로 쪼개고, 각 조각마다 목적지 주소를 적어 공용 도로에 올립니다.</p><p>여러 사용자의 패킷이 필요할 때만 회선을 나눠 쓰는 <span class="term">통계적 다중화(Statistical Multiplexing)</span> 덕분에 같은 광케이블로 수십 배 더 많은 사용자를 수용하고, 중간 경로가 끊겨도 다른 우회로로 살아남습니다. 다만 동시 폭주 시 라우터 버퍼(큐)에서 <span class="term">큐잉 지연</span>이나 유실이 생길 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '택배 물류 비유',
              text: '이삿짐을 1톤 트럭 10대에 통째로 묶어 보내지 않고, 송장이 붙은 우체국 소포 여러 개로 나눠 보내면 남는 트럭 칸을 여러 사람이 함께 채워 운송 효율이 폭발합니다.'
            },
            changes: [
              { type: 'add', text: '데이터를 작은 패킷으로 분할 + 헤더에 목적지 주소 기록' },
              { type: 'add', text: 'Store-and-Forward 라우터가 동적으로 최적 경로 선택' },
              { type: 'mod', text: '회선 공유 효율 극대화 ↔ 혼잡 시 큐잉 지연/유실 트레이드오프' }
            ],
            paper: '<b>핵심 역사:</b> Leonard Kleinrock (1961) · Paul Baran (1964) — Packet Switching & ARPANET 기초 이론',
            hud: [
              { label: '회선 공유', value: '통계적 다중화', level: 'good' },
              { label: '장애 복원력', value: '자동 우회 라우팅', level: 'good' },
              { label: '혼잡 리스크', value: '큐잉 지연 · 패킷 드롭', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'pa', x: 24, y: 45, w: 175, h: 135, tone: 'blue', title: '사용자 A (웹 요청)', sub: '패킷 A1 · A2 생성', badge: 'FLOW A', badgeTone: 'blue', lines: ['• 1,500B 단위 분할', '• 헤더: 목적지 IP', '• 필요할 때만 송출'] },
                { id: 'pb', x: 24, y: 235, w: 175, h: 135, tone: 'violet', title: '사용자 B (영상 스트림)', sub: '패킷 B1 · B2 생성', badge: 'FLOW B', badgeTone: 'violet', lines: ['• 같은 공용 링크 공유', '• 예약 없이 즉시 진입', '• 버스트 트래픽 흡수'] },
                { id: 'r1', x: 280, y: 110, w: 235, h: 195, tone: 'green', pulse: true, title: '패킷 라우터 (버퍼 큐)', sub: 'Store-and-Forward & 경로 분산', badge: 'SHARED LINK', badgeTone: 'green', lines: ['• 큐: [A1][B1][A2][B2] 순차 처리', '• 대역폭 100% 빈틈없이 공유', '• 장애 회선 감지 시 우회', '• 버퍼 가득 차면 후속 패킷 드롭'] },
                { id: 's1', x: 598, y: 45, w: 192, h: 135, tone: 'green', title: '서버 A (재조립)', sub: 'A1 + A2 원본 복원', badge: 'REASSEMBLE', badgeTone: 'green', lines: ['• 순서 번호로 재정렬', '• 누락 시 재전송 요청'] },
                { id: 's2', x: 598, y: 235, w: 192, h: 135, tone: 'amber', title: '서버 B (재조립)', sub: 'B1 + B2 원본 복원', badge: 'REASSEMBLE', badgeTone: 'amber', lines: ['• 다른 경로로 와도 결합', '• 높은 회선 효율 달성'] }
              ],
              wires: [
                { id: 'p1', d: 'M 199 112 L 280 175', style: 'normal', label: 'A1, A2', labelX: 240, labelY: 126 },
                { id: 'p2', d: 'M 199 302 L 280 240', style: 'warn', label: 'B1, B2', labelX: 240, labelY: 286 },
                { id: 'p3', d: 'M 515 175 L 598 112', style: 'ok', label: '혼합 전송 후 분기', labelX: 556, labelY: 125 },
                { id: 'p4', d: 'M 515 240 L 598 302', style: 'ok' }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'p2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'p3', kind: 'ok', count: 3, speed: 0.45 },
                { wire: 'p4', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-0-2-osi-tcpip',
        unit: '0-2',
        title: 'OSI 7계층 & TCP/IP 4계층 캡슐화·역캡슐화',
        subtitle: '브라우저에서 만든 데이터가 4겹의 헤더 봉투를 쓰고 전 세계를 건너는 계층 설계',
        tags: [
          { text: '필수 기초', tone: 'blue' },
          { text: '캡슐화', tone: 'mint' }
        ],
        goals: [
          '계층화(Layering)가 복잡한 네트워크를 독립적으로 발전시키는 이유 이해',
          'OSI 7계층과 실무 TCP/IP 4계층의 매핑 및 PDU 명칭(세그먼트·패킷·프레임) 구분',
          '송신 측 캡슐화와 중간 라우터·수신 측 역캡슐화 흐름 파악'
        ],
        legend: [
          { kind: 'data', label: '원본 페이로드' },
          { kind: 'meta', label: '헤더 캡슐화' },
          { kind: 'ok', label: '정상 전달/복원' }
        ],
        steps: [
          {
            short: 'OSI 7 vs TCP/IP 4',
            badge: '계층 지도',
            badgeTone: 'blue',
            title: '역할을 층별로 쪼개 놓아야 Wi-Fi를 바꿔도 웹 코드가 깨지지 않습니다',
            body: '<p>네트워크 통신을 하나의 거대한 프로그램으로 짜면 랜선 규격이 바뀔 때마다 모든 웹 앱을 고쳐야 합니다. 이를 막기 위해 통신을 독립적인 계층으로 나눈 기준이 <span class="term">OSI 7계층</span>(이론·장애 소통 표준)과 <span class="term">TCP/IP 4계층</span>(인터넷 실무 구현)입니다.</p><p>현업에서는 보통 <b>L2(스위치/MAC)</b>, <b>L3(라우터/IP)</b>, <b>L4(TCP·UDP/포트)</b>, <b>L7(HTTP·DNS)</b>라는 OSI 계층 번호로 대화합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유',
              text: '국제 택배 회사에서 포장팀(L7) → 검수·분실보험팀(L4) → 항공 경로팀(L3) → 트럭 배송팀(L2)이 각자 맡은 송장만 보고 일하는 분업 구조입니다.'
            },
            changes: [
              { type: 'add', text: 'OSI L5~L7 → TCP/IP 애플리케이션 계층으로 통합' },
              { type: 'add', text: 'L4(전송) · L3(네트워크) · L1~L2(링크/물리) 실무 4계층 정착' }
            ],
            paper: '<b>표준 문서:</b> RFC 1122 (1989) — Requirements for Internet Hosts / 강민철 (2024), 《혼자 공부하는 네트워크》 Ch. 1',
            hud: [
              { label: 'L7 (App)', value: 'HTTP · DNS · TLS', level: 'good' },
              { label: 'L4 (Trans)', value: 'TCP · UDP (Port)', level: 'good' },
              { label: 'L3 / L2', value: 'IP / Ethernet(MAC)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'osi', x: 28, y: 36, w: 230, h: 356, tone: 'violet', title: 'OSI 7계층 (참조 모델)', sub: '장애 구간 대화 시 번호 사용', badge: '7 LAYERS', badgeTone: 'violet', lines: ['L7 응용 (HTTP, DNS)', 'L6 표현 (암호화, 인코딩)', 'L5 세션 (연결 세션 유지)', 'L4 전송 (TCP, UDP, Port)', 'L3 네트워크 (IP, 라우팅)', 'L2 데이터링크 (Ethernet, MAC)', 'L1 물리 (광케이블, 전파, 비트)'] },
                { id: 'tcpip', x: 315, y: 36, w: 230, h: 356, tone: 'blue', pulse: true, title: 'TCP/IP 4계층 (인터넷 실무)', sub: '실제 OS 커널·앱 구현 기준', badge: '4 LAYERS', badgeTone: 'blue', lines: ['• 애플리케이션 (L5~L7 통합)', '   → 브라우저 · API · DNS', '• 전송 계층 (L4)', '   → 프로세스 식별 & 신뢰성', '• 인터넷 계층 (L3)', '   → 전 세계 경로 탐색 (IP)', '• 네트워크 액세스 (L1~L2)', '   → LAN 전송 & 전기/광 신호'] },
                { id: 'pdu', x: 598, y: 36, w: 194, h: 356, tone: 'green', title: '계층별 데이터 호칭 (PDU)', sub: '면접·디버깅 필수 용어', badge: 'PDU', badgeTone: 'green', lines: ['• L7: 메시지 (Message)', '• L4 TCP: 세그먼트', '• L4 UDP: 데이터그램', '• L3 IP: 패킷 (Packet)', '• L2: 프레임 (Frame)', '• L1: 비트 (Bit, 0/1)'] }
              ],
              wires: [
                { id: 'm1', d: 'M 258 100 L 315 100', style: 'normal' },
                { id: 'm2', d: 'M 258 214 L 315 214', style: 'normal' },
                { id: 'm3', d: 'M 258 320 L 315 320', style: 'normal' },
                { id: 'm4', d: 'M 545 214 L 598 214', style: 'ok', label: '매핑', labelX: 571, labelY: 200 }
              ],
              packets: [
                { wire: 'm1', kind: 'meta', count: 1, speed: 0.35 },
                { wire: 'm2', kind: 'data', count: 1, speed: 0.35 },
                { wire: 'm4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '송신 측 캡슐화',
            badge: '봉투 씌우기',
            badgeTone: 'blue',
            title: '데이터가 아래 계층으로 내려갈 때마다 주소 라벨(헤더)이 1겹씩 붙습니다',
            body: '<p>브라우저가 만든 <span class="term">HTTP 요청</span>은 커널을 내려가며 차례로 <b>TCP 헤더(포트 번호)</b> → <b>IP 헤더(최종 목적지 IP)</b> → <b>이더넷 헤더·트레일러(다음 공유기 MAC + 오류검사 FCS)</b>로 감싸집니다. 이 과정을 <span class="term">캡슐화(Encapsulation)</span>라고 합니다.</p><p>하위 계층은 상위 계층의 헤더와 본문을 구분하지 않고 통째로 자신의 페이로드(짐)로 취급합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '주소 3총사 한눈에 구분',
              text: 'Port는 건물 안의 방 번호(앱), IP는 전 세계 최종 도로명 주소, MAC은 지금 바로 짐을 건넬 옆집 물류센터 차량 번호입니다.'
            },
            changes: [
              { type: 'add', text: 'L4: 출발지/목적지 Port · 시퀀스 번호 부착 (세그먼트)' },
              { type: 'add', text: 'L3: 출발지/목적지 IP · TTL 부착 (패킷)' },
              { type: 'add', text: 'L2: 다음 홉 MAC · FCS 트레일러 부착 (프레임)' }
            ],
            hud: [
              { label: 'L7 데이터', value: 'GET /api/health', level: 'good' },
              { label: 'L4 포트', value: '54120 → 443', level: 'neutral' },
              { label: 'L3 → L2', value: 'IP + MAC 캡슐화', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'app', x: 24, y: 112, w: 170, h: 185, tone: 'blue', pulse: true, title: 'L7 애플리케이션', sub: 'HTTP 메시지 생성', badge: 'DATA', badgeTone: 'blue', lines: ['• GET /courses', '• Host: diagram...', '• 원본 페이로드'] },
                { id: 'tcp', x: 224, y: 112, w: 170, h: 185, tone: 'violet', title: 'L4 전송 (TCP)', sub: '세그먼트 (+20B)', badge: '+TCP', badgeTone: 'violet', lines: ['• Src Port: 54120', '• Dst Port: 443', '• Seq / ACK 번호'] },
                { id: 'ip', x: 424, y: 112, w: 170, h: 185, tone: 'sand', title: 'L3 네트워크 (IP)', sub: '패킷 (+20B)', badge: '+IP', badgeTone: 'amber', lines: ['• Src: 192.168.0.5', '• Dst: 138.2.122.211', '• TTL: 64'] },
                { id: 'eth', x: 624, y: 112, w: 170, h: 185, tone: 'green', pulse: true, title: 'L2 링크 (Ethernet)', sub: '프레임 (+18B)', badge: '+MAC', badgeTone: 'green', lines: ['• Dst: 공유기 MAC', '• 끝부분 FCS 검증', '• 물리 신호로 송출'] }
              ],
              wires: [
                { id: 'e1', d: 'M 194 204 L 224 204', style: 'normal' },
                { id: 'e2', d: 'M 394 204 L 424 204', style: 'normal' },
                { id: 'e3', d: 'M 594 204 L 624 204', style: 'ok' }
              ],
              packets: [
                { wire: 'e1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'e2', kind: 'meta', count: 2, speed: 0.45 },
                { wire: 'e3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '홉 이동 & 역캡슐화',
            badge: '봉투 벗기기',
            badgeTone: 'green',
            title: '라우터를 지날 때마다 MAC은 바뀌지만, IP는 끝까지 유지됩니다',
            body: '<p>중간 <span class="term">L3 라우터</span>는 이더넷(L2) 봉투만 뜯어내고 IP 주소를 확인해 다음 라우터를 고른 뒤, <b>새 MAC 주소 봉투로 갈아 끼워</b> 보냅니다(이때 TTL이 1 줄어듭니다).</p><p>최종 서버에 도착하면 커널이 L2 → L3 → L4 헤더를 역순으로 벗기는 <span class="term">역캡슐화(Decapsulation)</span>를 거쳐, 443번 포트에서 대기 중인 웹 서버(Caddy/Nginx)에게 원본 HTTP 요청을 전달합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '절대 헷갈리지 말아야 할 핵심',
              text: 'IP 주소는 출발지~최종 목적지(End-to-End) 식별자이고, MAC 주소는 바로 앞 링크 한 칸(Hop-by-Hop) 이동용입니다.'
            },
            changes: [
              { type: 'mod', text: '중간 라우터: L2 MAC 헤더 교체 + IP TTL 1 차감' },
              { type: 'add', text: '최종 서버: L2→L3→L4 역순 제거 후 L7 프로세스(:443) 전달' }
            ],
            hud: [
              { label: 'IP 주소', value: '끝까지 불변 (NAT 제외)', level: 'good' },
              { label: 'MAC 주소', value: '라우터마다 교체', level: 'warn' },
              { label: '최종 전달', value: 'Socket :443', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 26, y: 112, w: 204, h: 185, tone: 'blue', title: '내 PC (송신)', sub: 'IP: 192.168.0.5', badge: 'CLIENT', badgeTone: 'blue', lines: ['• Dst IP: 138.2.122.211', '• Dst MAC: 집 공유기', '• 프레임으로 송출'] },
                { id: 'rtr', x: 306, y: 95, w: 208, h: 220, tone: 'amber', pulse: true, title: '인터넷 라우터 (L3)', sub: 'L2 벗기고 L3만 확인', badge: 'HOP BY HOP', badgeTone: 'amber', lines: ['• 기존 MAC 제거', '• 라우팅 테이블 조회', '• TTL: 64 → 63 차감', '• 다음 홉 MAC 새로 부착'] },
                { id: 'srv', x: 588, y: 112, w: 204, h: 185, tone: 'green', pulse: true, title: '목적지 서버 (수신)', sub: 'IP: 138.2.122.211', badge: 'DECAPSULATE', badgeTone: 'green', lines: ['• L2→L3→L4 헤더 제거', '• Dst Port 443 확인', '• Caddy/API로 전달'] }
              ],
              wires: [
                { id: 'r1', d: 'M 230 204 L 306 204', style: 'normal', label: 'MAC #1', labelX: 268, labelY: 188 },
                { id: 'r2', d: 'M 514 204 L 588 204', style: 'ok', label: 'MAC #2 교체', labelX: 551, labelY: 188 }
              ],
              packets: [
                { wire: 'r1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'r2', kind: 'ok', count: 3, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-0-3-latency-bandwidth',
        unit: '0-3',
        title: '체감 속도의 진실: 지연(Latency) · 대역폭(Bandwidth) · 처리량(Throughput)',
        subtitle: '1Gbps 기가인터넷을 써도 미국 서버 웹페이지가 느린 물리적 이유',
        tags: [
          { text: '성능 기초', tone: 'sand' },
          { text: '지연 vs 대역폭', tone: 'blue' }
        ],
        goals: [
          '대역폭(도로 폭), 처리량(실제 통과량), 지연시간(도착까지 걸리는 시간)을 정확히 구분',
          '지연시간을 구성하는 4가지 요소(전파·전송·처리·큐잉 지연) 이해',
          'BDP(대역폭-지연 곱)가 대용량 전송 속도를 결정하는 원리 파악'
        ],
        legend: [
          { kind: 'data', label: '정상 흐름' },
          { kind: 'warn', label: '병목/지연 증가' },
          { kind: 'ok', label: '고속 저지연' }
        ],
        steps: [
          {
            short: '지연 vs 대역폭',
            badge: '핵심 구분',
            badgeTone: 'blue',
            title: '10차선 고속도로(대역폭)를 뚫어도 서울→뉴욕 이동 시간(지연)은 줄지 않습니다',
            body: '<p><span class="term">대역폭(Bandwidth)</span>은 1초에 회선이 실어 나를 수 있는 이론상 최대 비트 수(bps)이고, <span class="term">처리량(Throughput)</span>은 혼잡과 병목 구간을 거쳐 실제로 도착한 초당 전송량입니다. 반면 <span class="term">지연시간(Latency / RTT)</span>은 패킷 하나가 출발해 도착(또는 왕복)하는 데 걸리는 시간(ms)입니다.</p><p>웹 페이지 로딩은 작은 요청을 여러 번 주고받기 때문에, 100Mbps를 1Gbps로 올리는 것보다 <b>RTT를 150ms에서 20ms로 줄이는 것</b>이 체감 속도에 훨씬 큰 영향을 줍니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '고속도로 비유',
              text: '대역폭은 도로의 차선 수, 처리량은 톨게이트(병목) 때문에 실제 통과하는 시간당 차량 수, 지연시간은 자동차 1대가 출발지에서 목적지까지 달리는 시간입니다.'
            },
            changes: [
              { type: 'add', text: '대역폭(이론 최대폭) ≠ 처리량(가장 좁은 병목 구간의 실측값)' },
              { type: 'mod', text: '작은 웹 요청·게임·API는 대역폭보다 RTT(지연)가 체감 속도를 지배' }
            ],
            paper: '<b>참고 도서:</b> Kurose & Ross (2025), <i>Computer Networking</i> (9th ed.), Ch. 1.4 — Delay, Loss, and Throughput',
            hud: [
              { label: '대역폭 (이론)', value: '1,000 Mbps', level: 'good' },
              { label: '병목 처리량', value: 'Min(링크들) = 80 Mbps', level: 'warn' },
              { label: '서울↔미국 RTT', value: '~150 ms (빛의 속도 한계)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 24, y: 120, w: 175, h: 175, tone: 'blue', title: '내 기가인터넷 PC', sub: '액세스 링크 1 Gbps', badge: '1 Gbps', badgeTone: 'blue', lines: ['• 10차선 넓은 진입로', '• 작은 HTTP 요청 전송', '• 전송 자체는 0.01ms'] },
                { id: 'mid', x: 280, y: 105, w: 235, h: 205, tone: 'amber', pulse: true, title: '태평양 해저 광케이블', sub: '물리 거리 ~10,000km + 병목', badge: 'BOTTLENECK', badgeTone: 'amber', lines: ['• 광섬유 빛 속도 ≈ 20만 km/s', '• 왕복 전파 지연만 ~100ms+', '• 중간 혼잡 구간 80 Mbps', '• 전체 처리량 = 최소 링크 속도'] },
                { id: 'dst', x: 595, y: 120, w: 195, h: 175, tone: 'green', title: '미국 동부 API 서버', sub: '실효 처리량 80 Mbps', badge: 'RTT 150ms', badgeTone: 'green', lines: ['• 대역폭 늘려도 거리 불변', '• 4번 왕복 시 600ms 지연', '• CDN(가까운 서버)이 해법'] }
              ],
              wires: [
                { id: 'w1', d: 'M 199 207 L 280 207', style: 'normal', label: '1 Gbps', labelX: 239, labelY: 192 },
                { id: 'w2', d: 'M 515 207 L 595 207', style: 'warn', label: '실효 80 Mbps', labelX: 555, labelY: 192 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 3, speed: 0.5 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.25 }
              ]
            }
          },
          {
            short: '지연 4요소 & BDP',
            badge: '지연 해부',
            badgeTone: 'violet',
            title: '총 지연(d_nodal)은 처리·큐잉·전송·전파 4가지의 합입니다',
            body: '<p>패킷이 라우터 한 곳을 통과해 다음 홉에 도착하는 시간은 <b>① 처리 지연</b>(헤더 검사) + <b>② 큐잉 지연</b>(버퍼 줄서기, 혼잡 시 폭증) + <b>③ 전송 지연</b>(패킷 크기 L ÷ 대역폭 R) + <b>④ 전파 지연</b>(거리 d ÷ 빛의 속도 s)의 합입니다.</p><p>또한 <b>대역폭 × RTT</b>로 계산되는 <span class="term">BDP(Bandwidth-Delay Product)</span>는 "지금 회선(파이프) 안에 공중에 떠 있을 수 있는 최대 데이터량"입니다. TCP 윈도우가 BDP보다 작으면 1Gbps 회선도 절반밖에 못 씁니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '흔한 착각',
              text: '트래픽이 90% 이상 몰리면 큐잉 지연은 선형이 아니라 지수적으로 폭증합니다. 회선 사용률을 70% 이하로 관리하는 이유입니다.'
            },
            changes: [
              { type: 'add', text: 'd_nodal = d_proc + d_queue + d_trans(L/R) + d_prop(d/s)' },
              { type: 'add', text: 'BDP = Bandwidth × RTT → 파이프를 꽉 채우기 위한 필요 버퍼 크기' }
            ],
            hud: [
              { label: '핵심 변동 요인', value: '큐잉 지연 (혼잡 시 폭증)', level: 'bad' },
              { label: 'BDP 예시', value: '100Mbps × 100ms = 1.25MB', level: 'good' },
              { label: '물리적 하한', value: '전파 지연 (광속 한계)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'd1', x: 24, y: 40, w: 175, h: 155, tone: 'blue', title: '1. 처리 + 큐잉 지연', sub: '라우터 내부 대기 시간', badge: '가변 폭증', badgeTone: 'amber', lines: ['• 헤더 검사: 수 μs', '• 버퍼 줄서기: 0~수백ms', '• 혼잡 시 가장 큰 주범'] },
                { id: 'd2', x: 224, y: 40, w: 175, h: 155, tone: 'violet', title: '2. 전송 지연 (L / R)', sub: '패킷을 선에 밀어 넣기', badge: '대역폭 의존', badgeTone: 'violet', lines: ['• L: 패킷 크기(bit)', '• R: 링크 대역폭(bps)', '• 1500B @ 1Gbps ≈ 12μs'] },
                { id: 'd3', x: 424, y: 40, w: 175, h: 155, tone: 'green', title: '3. 전파 지연 (d / s)', sub: '신호가 선을 달리는 시간', badge: '거리 의존', badgeTone: 'green', lines: ['• d: 물리 거리(m)', '• s: ≈ 2×10⁸ m/s', '• 대역폭 키워도 불변'] },
                { id: 'bdp', x: 624, y: 40, w: 170, h: 155, tone: 'sand', pulse: true, title: 'BDP (파이프 부피)', sub: 'Bandwidth × RTT', badge: '튜닝 기준', badgeTone: 'blue', lines: ['• 공중 체류 최대량', '• 윈도우 < BDP면', '• 기가 회선도 저속!'] },
                {
                  id: 'bar', x: 24, y: 222, w: 770, h: 175, tone: 'neutral', title: '트래픽 부하별 지연 비중 비교 (장거리 혼잡 구간 예시, 단위 ms)', sub: '혼잡이 생기면 큐잉 지연이 전체 응답 시간을 압도합니다',
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '처리(Proc)', value: 2, color: '#3b82f6' },
                      { label: '전송(Trans)', value: 5, color: '#8b5cf6' },
                      { label: '전파(Prop)', value: 65, color: '#10b981' },
                      { label: '큐잉(혼잡)', value: 120, color: '#ef4444' }
                    ]
                  }
                }
              ],
              wires: [
                { id: 'f1', d: 'M 199 117 L 224 117', style: 'normal' },
                { id: 'f2', d: 'M 399 117 L 424 117', style: 'normal' },
                { id: 'f3', d: 'M 599 117 L 624 117', style: 'ok' }
              ],
              packets: [
                { wire: 'f1', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'f2', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'f3', kind: 'ok', count: 1, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-0-4-socket-port',
        unit: '0-4',
        title: '클라이언트-서버, P2P, 소켓과 포트 개념 잡기',
        subtitle: '하나의 IP를 쓰는 컴퓨터에서 크롬·슬랙·DB가 패킷을 섞지 않고 나눠 받는 비밀',
        tags: [
          { text: '소켓', tone: 'blue' },
          { text: '포트 번호', tone: 'mint' }
        ],
        goals: [
          '클라이언트-서버 아키텍처와 P2P(Peer-to-Peer) 구조의 확장성 차이 이해',
          '포트(Port) 번호의 3대 대역(Well-known · Registered · Ephemeral) 구분',
          '4-Tuple(출발지 IP/Port, 목적지 IP/Port)로 소켓 연결을 식별하는 원리 파악'
        ],
        legend: [
          { kind: 'data', label: '클라이언트 요청' },
          { kind: 'ok', label: '포트별 프로세스 분배' },
          { kind: 'signal', label: 'P2P 피어 교환' }
        ],
        steps: [
          {
            short: 'C/S vs P2P',
            badge: '앱 구조',
            badgeTone: 'blue',
            title: '항상 켜진 중앙 서버에 몰릴 것인가, 사용자끼리 직접 나눌 것인가',
            body: '<p><span class="term">클라이언트-서버(Client-Server)</span> 구조는 고정 IP를 가진 서버가 24시간 대기하며 요청을 처리합니다. 보안·데이터 일관성 관리가 쉬워 웹·뱅킹·API의 표준이지만, 접속자가 폭증하면 서버 대역폭 비용이 커집니다.</p><p>반면 <span class="term">P2P(Peer-to-Peer)</span>(BitTorrent, WebRTC 화상통화 등)는 참여자가 동시에 클라이언트이자 서버 역할을 하여 사용자가 늘수록 전체 배포 용량도 함께 커지는 <b>자가 확장성(Self-Scalability)</b>을 가집니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실무 하이브리드 패턴',
              text: '실제 화상회의(Zoom/WebRTC)나 게임은 로그인·매칭만 중앙 서버가 맡고, 대용량 음성/영상 스트림은 P2P 또는 가까운 릴레이 서버로 처리하는 하이브리드 구조를 자주 씁니다.'
            },
            changes: [
              { type: 'add', text: 'C/S: 중앙 제어·보안·데이터 정합성 강점 (웹 서비스 표준)' },
              { type: 'add', text: 'P2P: 대역폭 분산·자가 확장성 강점 (파일 배포·실시간 통화)' }
            ],
            hud: [
              { label: 'C/S 장점', value: '보안 · 상태 관리 용이', level: 'good' },
              { label: 'P2P 장점', value: '자가 확장성 (대역폭 분산)', level: 'good' },
              { label: 'P2P 과제', value: 'NAT 통과 · 피어 이탈', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 42, w: 155, h: 95, tone: 'blue', title: '클라이언트 #1', sub: '요청 전송', badge: 'CLIENT', badgeTone: 'blue' },
                { id: 'c2', x: 24, y: 162, w: 155, h: 95, tone: 'blue', title: '클라이언트 #2', sub: '요청 전송', badge: 'CLIENT', badgeTone: 'blue' },
                { id: 'c3', x: 24, y: 282, w: 155, h: 95, tone: 'blue', title: '클라이언트 #3', sub: '요청 전송', badge: 'CLIENT', badgeTone: 'blue' },
                { id: 'srv', x: 235, y: 120, w: 170, h: 180, tone: 'green', pulse: true, title: '항상 켜진 중앙 서버', sub: '고정 IP · 데이터 허브', badge: 'C/S 모델', badgeTone: 'green', lines: ['• 24시간 Listen 대기', '• 인증/DB 일관성 보장', '• 트래픽 집중 → 증설 필요'] },
                { id: 'p1', x: 475, y: 48, w: 145, h: 105, tone: 'violet', title: 'Peer A', sub: '다운로드 + 업로드', badge: 'P2P', badgeTone: 'violet', lines: ['• 조각 공유'] },
                { id: 'p2', x: 650, y: 155, w: 145, h: 105, tone: 'violet', pulse: true, title: 'Peer B', sub: '다운로드 + 업로드', badge: 'P2P', badgeTone: 'violet', lines: ['• 자가 확장'] },
                { id: 'p3', x: 475, y: 270, w: 145, h: 105, tone: 'violet', title: 'Peer C', sub: '다운로드 + 업로드', badge: 'P2P', badgeTone: 'violet', lines: ['• 중앙 부하 ↓'] }
              ],
              wires: [
                { id: 'cs1', d: 'M 179 90 L 235 165', style: 'normal' },
                { id: 'cs2', d: 'M 179 210 L 235 210', style: 'normal' },
                { id: 'cs3', d: 'M 179 330 L 235 255', style: 'normal' },
                { id: 'pp1', d: 'M 620 100 L 650 185', style: 'ok' },
                { id: 'pp2', d: 'M 650 230 L 620 322', style: 'ok' },
                { id: 'pp3', d: 'M 547 153 L 547 270', style: 'ok', label: '상호 교환', labelX: 547, labelY: 212 }
              ],
              packets: [
                { wire: 'cs1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'cs2', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'cs3', kind: 'data', count: 1, speed: 0.35 },
                { wire: 'pp1', kind: 'signal', count: 1, speed: 0.4 },
                { wire: 'pp2', kind: 'signal', count: 1, speed: 0.4 },
                { wire: 'pp3', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: '소켓 & 4-Tuple 포트 분배',
            badge: 'OS 커널 출입문',
            badgeTone: 'green',
            title: 'IP가 아파트 동 주소라면, 포트(Port)는 정확한 호수(프로세스)입니다',
            body: '<p>서버 1대에 Nginx(443), SSH(22), PostgreSQL(5432)이 동시에 떠 있어도 패킷이 헷갈리지 않는 이유는 16비트 정수(0~65535)인 <span class="term">포트 번호(Port)</span> 때문입니다. 앱과 네트워크 스택을 잇는 프로그래밍 창구를 <span class="term">소켓(Socket)</span>이라고 합니다.</p><p>OS 커널은 TCP 연결을 <b>(출발지 IP, 출발지 Port, 목적지 IP, 목적지 Port)</b> 4개 조합(<span class="term">4-Tuple</span>)으로 구분하므로, 같은 서버의 443번 포트 하나에 수만 명의 사용자가 동시에 접속할 수 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '포트 3대 대역 암기',
              text: '0~1023은 잘 알려진 포트(HTTP 80, HTTPS 443, SSH 22), 1024~49151은 등록 포트(Postgres 5432, Redis 6379), 49152~65535는 클라이언트가 임시로 뽑아 쓰는 동적(Ephemeral) 포트입니다.'
            },
            changes: [
              { type: 'add', text: '소켓 = IP + Port로 열린 프로세스 통신 출입문' },
              { type: 'add', text: '4-Tuple 조합이 다르면 동일 서버 :443에 수만 동시 연결 가능' }
            ],
            paper: '<b>표준 문서:</b> IANA Service Name and Transport Protocol Port Number Registry (RFC 6335)',
            hud: [
              { label: '포트 범위', value: '0 ~ 65,535 (16-bit)', level: 'neutral' },
              { label: 'HTTPS / SSH', value: ':443 / :22', level: 'good' },
              { label: '연결 식별자', value: '4-Tuple (Src/Dst IP·Port)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 55, w: 195, h: 120, tone: 'blue', title: '브라우저 탭 #1', sub: '임시 포트 :54120 할당', badge: 'SRC :54120', badgeTone: 'blue', lines: ['• 192.168.0.5:54120', '• → 서버 :443 요청'] },
                { id: 'c2', x: 24, y: 235, w: 195, h: 120, tone: 'violet', title: '터미널 SSH 클라이언트', sub: '임시 포트 :54121 할당', badge: 'SRC :54121', badgeTone: 'violet', lines: ['• 192.168.0.5:54121', '• → 서버 :22 요청'] },
                { id: 'kern', x: 292, y: 105, w: 215, h: 205, tone: 'amber', pulse: true, title: '서버 OS 커널 (TCP/IP)', sub: 'IP: 138.2.122.211 역다중화', badge: '4-TUPLE 분배', badgeTone: 'amber', lines: ['• Dst Port 보고 소켓 매칭', '• 443 → 웹 서버 소켓', '• 22 → SSH 데몬 소켓', '• 5432 → DB(내부 전용)'] },
                { id: 'p443', x: 580, y: 40, w: 210, h: 102, tone: 'green', pulse: true, title: 'Caddy / Nginx (:443)', sub: 'HTTPS 웹 서비스 소켓', badge: 'LISTEN :443', badgeTone: 'green' },
                { id: 'p22', x: 580, y: 162, w: 210, h: 102, tone: 'violet', title: 'OpenSSH (:22)', sub: '원격 관리 터미널 소켓', badge: 'LISTEN :22', badgeTone: 'violet' },
                { id: 'p5432', x: 580, y: 284, w: 210, h: 102, tone: 'sand', title: 'PostgreSQL (:5432)', sub: '로컬 바인딩(127.0.0.1)', badge: 'LOCAL ONLY', badgeTone: 'amber' }
              ],
              wires: [
                { id: 'k1', d: 'M 219 115 L 292 175', style: 'normal', label: '→ :443', labelX: 255, labelY: 130 },
                { id: 'k2', d: 'M 219 295 L 292 235', style: 'normal', label: '→ :22', labelX: 255, labelY: 280 },
                { id: 'k3', d: 'M 507 165 L 580 91', style: 'ok' },
                { id: 'k4', d: 'M 507 212 L 580 212', style: 'ok' },
                { id: 'k5', d: 'M 507 265 L 580 335', style: 'muted', label: '외부 차단', labelX: 543, labelY: 315 }
              ],
              packets: [
                { wire: 'k1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'k2', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 'k3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'k4', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'net-m1',
    code: 'Stage 1',
    title: '물리·링크 계층(L1~L2)과 LAN 내부 통신',
    color: '#0891b2',
    lessons: [
      {
        id: 'net-1-1-ethernet-mtu',
        unit: '1-1',
        title: '이더넷 프레임 · MAC 주소 · MTU(1500B)와 단편화',
        subtitle: '랜선 위를 실제로 달리는 L2 프레임 구조와 패킷 크기 상한선 1500바이트의 비밀',
        tags: [
          { text: 'L2 이더넷', tone: 'blue' },
          { text: 'MTU 1500B', tone: 'sand' }
        ],
        goals: [
          '이더넷 프레임(목적지 MAC · 출발지 MAC · EtherType · 페이로드 · FCS) 구조 이해',
          '48비트 MAC 주소(OUI 제조사 코드 + 고유 ID)의 특징 파악',
          'MTU(1500B), MSS(1460B), 그리고 IP 단편화 회피(PMTUD) 원리 습득'
        ],
        legend: [
          { kind: 'data', label: '정상 프레임 (≤1500B)' },
          { kind: 'warn', label: 'MTU 초과 / 단편화' },
          { kind: 'ok', label: 'MSS 최적화 전송' }
        ],
        steps: [
          {
            short: '이더넷 프레임 & MAC',
            badge: 'L2 포맷',
            badgeTone: 'blue',
            title: '랜카드에 구워진 48비트 주민번호(MAC)로 같은 LAN 안의 상대를 찾습니다',
            body: '<p>유선 LAN의 표준인 <span class="term">이더넷(IEEE 802.3)</span>은 데이터를 프레임 단위로 포장합니다. 맨 앞에 <b>목적지 MAC(6B)</b>과 <b>출발지 MAC(6B)</b>, 상위 프로토콜을 알리는 <b>EtherType(2B, 0x0800=IPv4)</b>을 붙이고, 맨 뒤에 비트 손상을 검출하는 <b>FCS(CRC-32, 4B)</b>를 답니다.</p><p><span class="term">MAC 주소</span>는 `A4:83:E7:12:34:56`처럼 16진수 12자리로 쓰며, 앞 3바이트는 제조사 코드(OUI), 뒤 3바이트는 기기 일련번호입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '왜 목적지 MAC이 맨 앞일까?',
              text: '스위치가 프레임의 첫 6바이트(목적지 MAC)만 읽자마자 어느 포트로 내보낼지 즉시 결정해 지연을 최소화하기 위해서입니다.'
            },
            changes: [
              { type: 'add', text: '이더넷 헤더(14B) + 페이로드(46~1500B) + FCS(4B) 구조' },
              { type: 'add', text: '브로드캐스트 MAC `FF:FF:FF:FF:FF:FF`는 LAN 전체에 전달' }
            ],
            paper: '<b>표준 문서:</b> IEEE 802.3 Ethernet Standard / 강민철 (2024), 《혼자 공부하는 네트워크》 Ch. 2',
            hud: [
              { label: 'MAC 길이', value: '48-bit (6 Bytes)', level: 'neutral' },
              { label: 'L2 오버헤드', value: '헤더 14B + FCS 4B = 18B', level: 'good' },
              { label: '최대 페이로드', value: '1,500 Bytes (MTU)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'dmac', x: 24, y: 110, w: 135, h: 175, tone: 'green', pulse: true, title: 'Dst MAC', sub: '6 Bytes', badge: '1순위 판독', badgeTone: 'green', lines: ['• 받는 NIC MAC', '• FF:FF.. 브로드캐스트'] },
                { id: 'smac', x: 174, y: 110, w: 130, h: 175, tone: 'blue', title: 'Src MAC', sub: '6 Bytes', badge: '출발지', badgeTone: 'blue', lines: ['• 보낸 NIC MAC', '• 스위치 학습용'] },
                { id: 'etype', x: 319, y: 110, w: 120, h: 175, tone: 'violet', title: 'EtherType', sub: '2 Bytes', badge: '상위 식별', badgeTone: 'violet', lines: ['• 0x0800 IPv4', '• 0x0806 ARP', '• 0x86DD IPv6'] },
                { id: 'pay', x: 454, y: 110, w: 200, h: 175, tone: 'sand', title: 'Payload (IP 패킷)', sub: '46 ~ 1,500 Bytes', badge: 'MTU ≤ 1500B', badgeTone: 'amber', lines: ['• IP 헤더 (20B)', '• TCP 헤더 (20B)', '• 앱 데이터 (최대 1460B)'] },
                { id: 'fcs', x: 669, y: 110, w: 124, h: 175, tone: 'red', title: 'FCS (CRC)', sub: '4 Bytes', badge: '오류 검출', badgeTone: 'red', lines: ['• 비트 깨짐 검사', '• 불일치 시 폐기'] }
              ],
              wires: [
                { id: 'w1', d: 'M 159 197 L 174 197', style: 'normal' },
                { id: 'w2', d: 'M 304 197 L 319 197', style: 'normal' },
                { id: 'w3', d: 'M 439 197 L 454 197', style: 'normal' },
                { id: 'w4', d: 'M 654 197 L 669 197', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.5 },
                { wire: 'w3', kind: 'data', count: 1, speed: 0.5 },
                { wire: 'w4', kind: 'ok', count: 1, speed: 0.5 }
              ]
            }
          },
          {
            short: 'MTU 1500B & MSS & 단편화',
            badge: '실무 장애 단골',
            badgeTone: 'amber',
            title: '터널링(VPN/PPPoE)으로 MTU가 줄어든 구간을 만나면 패킷이 쪼개지거나 버려집니다',
            body: '<p>이더넷 링크 한 번에 실을 수 있는 IP 패킷 최대 크기를 <span class="term">MTU(Maximum Transmission Unit, 기본 1500B)</span>라고 합니다. 여기서 IP 헤더(20B)와 TCP 헤더(20B)를 뺀 순수 TCP 데이터 최대치가 <span class="term">MSS(1460B)</span>입니다.</p><p>중간에 VPN·PPPoE 같은 터널 헤더가 추가되어 링크 MTU가 1420B로 좁아졌는데 큰 패킷에 <b>DF(Don\'t Fragment)</b> 비트가 켜져 있으면 라우터가 패킷을 폐기하고 ICMP 오류로 크기를 낮추라고 알립니다(<span class="term">PMTUD</span>).</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실무 함정: MTU 블랙홀',
              text: '방화벽이 ICMP "Fragmentation Needed" 메시지를 막아 버리면 작은 ping은 통하는데 큰 웹페이지나 TLS 핸드셰이크만 멈추는 "MTU 블랙홀" 장애가 발생합니다.'
            },
            changes: [
              { type: 'add', text: 'MTU 1500B − IP(20B) − TCP(20B) = MSS 1460B' },
              { type: 'mod', text: 'IPv4 단편화는 성능 저하 유발 → TCP는 핸드셰이크 시 MSS 협상 + PMTUD 사용' }
            ],
            paper: '<b>표준 문서:</b> RFC 1191 (Path MTU Discovery) / RFC 8899 (PLPMTUD)',
            hud: [
              { label: '표준 이더넷 MTU', value: '1,500 Bytes', level: 'good' },
              { label: '표준 TCP MSS', value: '1,460 Bytes', level: 'good' },
              { label: 'VPN/터널 주의', value: 'MTU 1420~1460 축소', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'lan', x: 24, y: 115, w: 205, h: 180, tone: 'blue', title: '내부 LAN 송신 (MTU 1500)', sub: '1500B 패킷 + DF=1 송출', badge: '1500B', badgeTone: 'blue', lines: ['• IP(20) + TCP(20)', '• Data 1460B (꽉 채움)', '• DF(분할금지) 비트 ON'] },
                { id: 'vpn', x: 298, y: 95, w: 220, h: 220, tone: 'amber', pulse: true, title: 'VPN 게이트웨이 (MTU 1420)', sub: '암호화 헤더 80B 추가 필요', badge: '좁은 터널!', badgeTone: 'amber', lines: ['• 1500B > 1420B 통과 불가', '• DF=1 이므로 패킷 드롭', '• ICMP "Frag Needed(1420)"', '  송신자에게 역통보 (PMTUD)'] },
                { id: 'ok', x: 588, y: 115, w: 204, h: 180, tone: 'green', pulse: true, title: 'MSS 축소 후 정상 통과', sub: 'Data 1380B로 재조정', badge: 'PMTUD OK', badgeTone: 'green', lines: ['• 패킷 1420B 이하로 맞춤', '• 단편화 없이 고속 통과', '• VPN 구간 정상 통신'] }
              ],
              wires: [
                { id: 'm1', d: 'M 229 175 L 298 175', style: 'warn', label: '1500B (초과)', labelX: 263, labelY: 158 },
                { id: 'm2', d: 'M 298 245 L 229 245', style: 'bad', label: 'ICMP 1420 통보', labelX: 263, labelY: 265 },
                { id: 'm3', d: 'M 518 205 L 588 205', style: 'ok', label: '1420B 통과', labelX: 553, labelY: 188 }
              ],
              packets: [
                { wire: 'm1', kind: 'warn', count: 2, speed: 0.35 },
                { wire: 'm2', kind: 'bad', count: 1, speed: 0.4 },
                { wire: 'm3', kind: 'ok', count: 3, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-1-2-arp',
        unit: '1-2',
        title: 'ARP(Address Resolution Protocol): IP로 옆집 MAC 주소 찾기',
        subtitle: '같은 LAN에서 목적지 IP는 아는데 이더넷 봉투에 적을 MAC 주소를 모를 때 일어나는 일',
        tags: [
          { text: 'ARP', tone: 'blue' },
          { text: '브로드캐스트', tone: 'sand' }
        ],
        goals: [
          'IP(L3)와 MAC(L2)을 연결해 주는 ARP 요청(브로드캐스트)과 응답(유니캐스트) 흐름 이해',
          '목적지가 외부 인터넷일 때 ARP가 서버가 아닌 "기본 게이트웨이"의 MAC을 찾는 원리 파악',
          'ARP 캐시 테이블과 ARP 스푸핑 보안 위험 인지'
        ],
        legend: [
          { kind: 'warn', label: 'ARP 브로드캐스트 (전체)' },
          { kind: 'ok', label: 'ARP 유니캐스트 응답' },
          { kind: 'data', label: '정상 데이터 전송' }
        ],
        steps: [
          {
            short: 'ARP 요청과 응답',
            badge: 'LAN 방송',
            badgeTone: 'amber',
            title: '"192.168.0.1 쓰시는 분, MAC 주소 좀 알려주세요!" (전체 방송 → 1:1 응답)',
            body: '<p>내 PC가 공유기(`192.168.0.1`)로 패킷을 보내려면 이더넷 프레임의 <b>Dst MAC</b> 칸을 채워야 합니다. 먼저 내 PC의 <span class="term">ARP 캐시</span>를 뒤져보고 없으면, LAN 전체(`FF:FF:FF:FF:FF:FF`)에 <b>ARP Request</b>를 브로드캐스트합니다.</p><p>같은 네트워크의 모든 기기가 이를 받지만, 자기 IP가 일치하는 공유기만 자신의 MAC 주소를 담아 <b>1:1 유니캐스트(ARP Reply)</b>로 회신합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '교실 비유',
              text: '교실 전체에 "김철수 씨 손 들어 주세요!"라고 크게 외치는 게 ARP Request(브로드캐스트)이고, 철수가 다가와 자기 자리 번호를 알려주는 게 ARP Reply(유니캐스트)입니다.'
            },
            changes: [
              { type: 'add', text: 'ARP Request: LAN 전체 브로드캐스트 (Dst MAC = FF:FF:FF:FF:FF:FF)' },
              { type: 'add', text: 'ARP Reply: 해당 IP 소유자만 유니캐스트 응답 → ARP 테이블 캐싱' }
            ],
            paper: '<b>표준 문서:</b> RFC 826 (1982) — An Ethernet Address Resolution Protocol (ARP)',
            hud: [
              { label: 'ARP 요청', value: 'Broadcast (전체)', level: 'warn' },
              { label: 'ARP 응답', value: 'Unicast (1:1)', level: 'good' },
              { label: '캐시 유지', value: '보통 1~20분 (arp -a)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'pc', x: 24, y: 120, w: 205, h: 185, tone: 'blue', pulse: true, title: '내 PC (192.168.0.5)', sub: 'MAC: AA:AA:AA:00:00:05', badge: '질문자', badgeTone: 'blue', lines: ['• ARP 캐시 미스!', '• 질문: "0.1의 MAC은?"', '• 응답 수신 후 캐시 저장'] },
                { id: 'sw', x: 302, y: 145, w: 185, h: 135, tone: 'amber', title: 'L2 스위치', sub: '브로드캐스트 모든 포트 복제', badge: 'FLOOD', badgeTone: 'amber', lines: ['• FF:FF:FF:FF:FF:FF', '• 연결된 모든 기기로 방송'] },
                { id: 'gw', x: 565, y: 45, w: 225, h: 145, tone: 'green', pulse: true, title: '공유기 (192.168.0.1)', sub: 'MAC: BB:BB:BB:00:00:01', badge: 'IP 일치! 응답', badgeTone: 'green', lines: ['• "내가 0.1이야!"', '• 유니캐스트 ARP Reply 전송'] },
                { id: 'other', x: 565, y: 235, w: 225, h: 135, tone: 'neutral', faded: true, title: '옆자리 PC (192.168.0.9)', sub: 'MAC: CC:CC:CC:00:00:09', badge: '무시(Drop)', badgeTone: 'amber', lines: ['• 내 IP(0.9) ≠ 0.1', '• 요청 패킷 조용히 폐기'] }
              ],
              wires: [
                { id: 'a1', d: 'M 229 192 L 302 192', style: 'warn', label: 'ARP Req', labelX: 265, labelY: 176 },
                { id: 'a2', d: 'M 487 185 L 565 117', style: 'warn' },
                { id: 'a3', d: 'M 487 235 L 565 302', style: 'muted' },
                { id: 'a4', d: 'M 565 148 C 460 148 330 245 229 245', style: 'ok', label: 'ARP Reply (BB:..:01)', labelX: 395, labelY: 325 }
              ],
              packets: [
                { wire: 'a1', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'a2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'a3', kind: 'warn', count: 1, speed: 0.35 },
                { wire: 'a4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '외부 통신과 게이트웨이 ARP',
            badge: '핵심 원리',
            badgeTone: 'green',
            title: '구글(8.8.8.8)로 보낼 때 ARP는 구글이 아니라 "집 공유기"의 MAC을 찾습니다',
            body: '<p>ARP 브로드캐스트는 라우터를 넘어가지 못하고 <b>내 LAN 안에서만</b> 유효합니다. 내 PC는 서브넷 마스크로 `8.8.8.8`이 외부 네트워크임을 판단하면, 패킷의 목적지 IP는 `8.8.8.8`로 유지하되 이더넷 프레임의 목적지 MAC은 <span class="term">기본 게이트웨이(공유기)</span>의 MAC으로 채웁니다.</p><p>참고로 ARP는 인증 절차가 없어 공격자가 가짜 ARP 응답을 보내 트래픽을 가로채는 <span class="term">ARP 스푸핑(MITM)</span>에 취약하므로, 공용 Wi-Fi에서는 반드시 HTTPS(TLS)를 써야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '보안 주의: ARP 스푸핑',
              text: '카페 공용 Wi-Fi에서 해커가 "내가 공유기야!"라고 거짓 ARP 응답을 뿌리면 내 패킷이 해커 노트북을 거쳐 갈 수 있습니다. HTTPS 암호화가 최후의 방패입니다.'
            },
            changes: [
              { type: 'add', text: '외부 IP 목적지 → ARP 대상은 기본 게이트웨이(Default Gateway)' },
              { type: 'mod', text: 'ARP는 무상태·무인증 → DAI(스위치 방어) & HTTPS 필수' }
            ],
            hud: [
              { label: '패킷 Dst IP', value: '8.8.8.8 (구글)', level: 'good' },
              { label: '프레임 Dst MAC', value: '집 공유기 MAC', level: 'good' },
              { label: '보안 취약점', value: 'ARP 스푸핑 (HTTPS 필수)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'pc', x: 24, y: 112, w: 210, h: 185, tone: 'blue', title: '내 PC (192.168.0.5)', sub: '8.8.8.8은 외부 대역 판단', badge: 'SUBNET CHECK', badgeTone: 'blue', lines: ['• Dst IP: 8.8.8.8', '• Next Hop: 192.168.0.1', '• Dst MAC: 공유기 MAC!'] },
                { id: 'gw', x: 306, y: 102, w: 208, h: 205, tone: 'green', pulse: true, title: '기본 게이트웨이 (공유기)', sub: 'LAN과 인터넷의 경계', badge: 'GATEWAY', badgeTone: 'green', lines: ['• ARP 경계선 (L3)', '• 브로드캐스트 차단', '• ISP 라우터로 패킷 전달'] },
                { id: 'goog', x: 588, y: 112, w: 204, h: 185, tone: 'violet', title: '구글 서버 (8.8.8.8)', sub: '수많은 라우터 너머 목적지', badge: 'REMOTE', badgeTone: 'violet', lines: ['• 내 PC는 구글의 MAC을', '  평생 알 필요도, 알 수도 없음', '• 홉마다 MAC 새로 탐색'] }
              ],
              wires: [
                { id: 'g1', d: 'M 234 204 L 306 204', style: 'ok', label: 'MAC=공유기', labelX: 270, labelY: 188 },
                { id: 'g2', d: 'M 514 204 L 588 204', style: 'normal', label: '인터넷 라우팅', labelX: 551, labelY: 188 }
              ],
              packets: [
                { wire: 'g1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'g2', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-1-3-l2-switch',
        unit: '1-3',
        title: 'L2 스위치의 MAC 학습·포워딩·플러딩과 브로드캐스트 도메인',
        subtitle: '더미 허브의 충돌 지옥을 끝낸 L2 스위치의 자동 학습 테이블 원리',
        tags: [
          { text: 'L2 스위치', tone: 'blue' },
          { text: 'MAC 테이블', tone: 'mint' }
        ],
        goals: [
          '허브(L1, 충돌 도메인 공유)와 L2 스위치(포트별 충돌 분리)의 차이 이해',
          '스위치의 3대 동작: 학습(Learning) · 플러딩(Flooding) · 포워딩(Forwarding) 추적',
          '브로드캐스트 도메인과 스위치 루프 방지(STP) 개념 파악'
        ],
        legend: [
          { kind: 'warn', label: '초기 플러딩 (전체 복제)' },
          { kind: 'ok', label: '학습 후 1:1 포워딩' },
          { kind: 'meta', label: 'MAC 테이블 기록' }
        ],
        steps: [
          {
            short: '허브 vs 스위치',
            badge: 'L1 vs L2',
            badgeTone: 'amber',
            title: '허브는 모든 포트에 소리쳐 충돌을 내지만, 스위치는 포트별 전용 차선을 줍니다',
            body: '<p>초창기 장비인 <span class="term">허브(Hub, L1)</span>는 들어온 전기 신호를 해석하지 않고 연결된 모든 포트로 그대로 복사했습니다. 두 PC가 동시에 말하면 신호가 부딪혀(Collision) 반이중(Half-Duplex)으로 속도가 반 토막 났습니다.</p><p>현대 <span class="term">L2 스위치</span>는 프레임의 MAC 주소를 읽고 포트별로 <span class="term">충돌 도메인(Collision Domain)</span>을 완전히 분리하여 전이중(Full-Duplex) 동시 송수신을 가능하게 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '회의실 비유',
              text: '허브는 10명이 확성기 하나로 말해서 동시에 입을 열면 아무도 못 알아듣는 방이고, 스위치는 각자 1:1 직통 전화선을 깔아 준 사무실입니다.'
            },
            changes: [
              { type: 'del', text: '허브(L1): 모든 포트가 대역폭·충돌 도메인 공유' },
              { type: 'add', text: '스위치(L2): 포트별 충돌 도메인 분리 + Full-Duplex 고속 통신' }
            ],
            hud: [
              { label: '허브 (L1)', value: '단일 충돌 도메인 · 반이중', level: 'bad' },
              { label: '스위치 (L2)', value: '포트별 충돌 분리 · 전이중', level: 'good' },
              { label: '플러그 앤 플레이', value: '설정 없이 자동 학습', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'hub', x: 24, y: 45, w: 345, h: 330, tone: 'red', title: '과거 L1 허브 (Collision Domain = 1)', sub: '동시 전송 시 신호 충돌(Collision)', badge: 'HALF-DUPLEX', badgeTone: 'red', lines: ['• 포트 1에서 온 신호를 2, 3, 4 전부 복사', '• 100Mbps를 모든 PC가 나눠 씀', '• A→B 통신 중 C→D 동시 전송 불가', '• 스니핑(도청)에 무방비', '• 현재 실무에서 사실상 퇴출'] },
                { id: 'sw', x: 445, y: 45, w: 345, h: 330, tone: 'green', pulse: true, title: '현대 L2 스위치 (포트별 충돌 분리)', sub: 'MAC 주소 기반 독립 스위칭', badge: 'FULL-DUPLEX', badgeTone: 'green', lines: ['• 포트 1↔2와 포트 3↔4 동시 전송 가능', '• 각 포트가 1Gbps 전속력 독립 사용', '• ASIC 하드웨어 칩으로 나노초 처리', '• 자동 MAC 학습으로 관리 부담 제로', '• 단, 브로드캐스트는 여전히 전체 전파'] }
              ],
              wires: [
                { id: 'cmp', d: 'M 369 210 L 445 210', style: 'ok', label: '진화 →', labelX: 407, labelY: 194 }
              ],
              packets: [
                { wire: 'cmp', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '학습 & 플러딩',
            badge: 'Step 1',
            badgeTone: 'amber',
            title: '모르는 목적지는 전체로 플러딩하면서, 보낸 사람의 포트를 몰래 외웁니다',
            body: '<p>방금 전원을 켠 스위치의 <span class="term">MAC 주소 테이블</span>은 비어 있습니다. 포트 1에 꽂힌 PC A(`MAC-A`)가 PC C(`MAC-C`)로 프레임을 보내면 스위치는 두 가지를 동시에 수행합니다.</p><p>① <b>학습(Learning)</b>: "아, `MAC-A`는 포트 1에 있구나!"를 테이블에 기록합니다.<br/>② <b>플러딩(Flooding)</b>: `MAC-C` 위치를 아직 모르므로 포트 1을 제외한 모든 포트로 복사해 뿌립니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '학습의 방향에 주목!',
              text: '스위치는 프레임의 "목적지 MAC"이 아니라, 들어온 프레임의 "출발지 MAC(Src MAC)"과 수신 포트 번호를 매칭해 스스로 지도를 그립니다.'
            },
            changes: [
              { type: 'add', text: 'Src MAC + 유입 포트 번호 → MAC 테이블 자동 기록 (Learning)' },
              { type: 'mod', text: '미등록 Dst MAC → 유입 포트 제외 전체 복제 전송 (Flooding)' }
            ],
            hud: [
              { label: 'MAC 테이블', value: '[MAC-A → Port 1] 기록', level: 'good' },
              { label: 'MAC-C 위치', value: '미상 → 전체 플러딩', level: 'warn' },
              { label: '에이징 타임', value: '보통 300초 (5분)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'pca', x: 24, y: 135, w: 175, h: 145, tone: 'blue', pulse: true, title: 'PC A (Port 1)', sub: 'MAC-A → MAC-C 전송', badge: 'SENDER', badgeTone: 'blue', lines: ['• Src: MAC-A', '• Dst: MAC-C'] },
                { id: 'sw', x: 280, y: 95, w: 235, h: 225, tone: 'amber', pulse: true, title: 'L2 스위치 (MAC 테이블)', sub: '학습 완료 + 미상 목적지 플러딩', badge: 'LEARN + FLOOD', badgeTone: 'amber', lines: ['[MAC Table]', '• MAC-A → Port 1 (신규 학습!)', '• MAC-C → ??? (없음)', '→ Port 2, 3 모두로 복제'] },
                { id: 'pcb', x: 600, y: 48, w: 190, h: 125, tone: 'neutral', faded: true, title: 'PC B (Port 2)', sub: 'MAC-B (불일치 → 폐기)', badge: 'DROP', badgeTone: 'amber', lines: ['• 내 주소 아님'] },
                { id: 'pcc', x: 600, y: 242, w: 190, h: 125, tone: 'green', title: 'PC C (Port 3)', sub: 'MAC-C (일치 → 수신)', badge: 'RECEIVE', badgeTone: 'green', lines: ['• 프레임 정상 수신', '• 곧 응답 예정'] }
              ],
              wires: [
                { id: 'l1', d: 'M 199 207 L 280 207', style: 'normal', label: 'Port 1 유입', labelX: 239, labelY: 192 },
                { id: 'l2', d: 'M 515 165 L 600 110', style: 'warn', label: 'Flood', labelX: 556, labelY: 120 },
                { id: 'l3', d: 'M 515 245 L 600 304', style: 'warn', label: 'Flood', labelX: 556, labelY: 292 }
              ],
              packets: [
                { wire: 'l1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'l2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'l3', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '포워딩 & 브로드캐스트 한계',
            badge: 'Step 2',
            badgeTone: 'green',
            title: '응답 한 번이면 양쪽 포트를 외워 1:1 포워딩하지만, 브로드캐스트 폭풍은 못 막습니다',
            body: '<p>PC C가 답장을 보내는 순간 스위치는 `MAC-C → Port 3`도 학습합니다. 이후 A↔C 통신은 다른 포트(PC B)에 전혀 방해를 주지 않고 직통으로 전달(<span class="term">Forwarding / Filtering</span>)됩니다.</p><p>하지만 ARP 같은 브로드캐스트 프레임은 스위치가 무조건 모든 포트로 뿌립니다. 한 LAN에 수천 대를 스위치로만 묶으면 브로드캐스트 소음이 네트워크를 마비시키고, 실수로 스위치끼리 둥글게 연결하면 패킷이 무한 회전하는 <span class="term">L2 루프(Broadcast Storm)</span>가 발생해 <b>STP(Spanning Tree Protocol)</b>로 예비 선을 논리 차단해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '브로드캐스트 도메인 절단기 = 라우터/VLAN',
              text: '스위치는 충돌 도메인은 쪼개지만 브로드캐스트 도메인은 쪼개지 못합니다. 브로드캐스트를 격리하려면 다음 유닛의 VLAN이나 L3 라우터가 필요합니다.'
            },
            changes: [
              { type: 'add', text: 'MAC-A(P1) & MAC-C(P3) 학습 완료 → 1:1 고속 포워딩' },
              { type: 'add', text: 'STP(IEEE 802.1D/w)로 이중화 스위치 간 L2 루프 자동 차단' }
            ],
            hud: [
              { label: 'PC B 포트', value: '필터링 (트래픽 0)', level: 'good' },
              { label: 'A ↔ C 통신', value: '1:1 전용 포워딩', level: 'good' },
              { label: 'L2 루프 방어', value: 'STP (Spanning Tree)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'pca', x: 24, y: 135, w: 175, h: 145, tone: 'blue', title: 'PC A (Port 1)', sub: 'MAC-A', badge: 'DIRECT', badgeTone: 'blue', lines: ['• 1Gbps 전이중 통신'] },
                { id: 'sw', x: 280, y: 95, w: 235, h: 225, tone: 'green', pulse: true, title: 'L2 스위치 (학습 완료)', sub: 'Port 1 ↔ Port 3 직결 스위칭', badge: 'FORWARDING', badgeTone: 'green', lines: ['[MAC Table]', '• MAC-A → Port 1', '• MAC-C → Port 3', '• Port 2로 불필요 전송 차단', '• (STP로 루프 경로 차단)'] },
                { id: 'pcb', x: 600, y: 48, w: 190, h: 125, tone: 'neutral', faded: true, title: 'PC B (Port 2)', sub: '트래픽 유입 없음 (격리)', badge: 'FILTERED', badgeTone: 'amber', lines: ['• 쾌적한 대역폭 유지'] },
                { id: 'pcc', x: 600, y: 242, w: 190, h: 125, tone: 'green', pulse: true, title: 'PC C (Port 3)', sub: 'MAC-C', badge: 'DIRECT', badgeTone: 'green', lines: ['• 1Gbps 전이중 통신'] }
              ],
              wires: [
                { id: 'f1', d: 'M 199 207 L 280 207', style: 'ok', label: 'Port 1', labelX: 239, labelY: 192 },
                { id: 'f2', d: 'M 515 165 L 600 110', style: 'muted', label: '차단됨', labelX: 556, labelY: 120 },
                { id: 'f3', d: 'M 515 245 L 600 304', style: 'ok', label: 'Port 3 직결', labelX: 556, labelY: 292 }
              ],
              packets: [
                { wire: 'f1', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'f3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-1-4-vlan-wifi',
        unit: '1-4',
        title: 'VLAN 논리 분할 & 무선 Wi-Fi(CSMA/CA) 간섭 원리',
        subtitle: '스위치 1대를 여러 층처럼 쪼개는 802.1Q VLAN과 카페 Wi-Fi가 사람 많으면 느려지는 이유',
        tags: [
          { text: 'VLAN', tone: 'violet' },
          { text: 'Wi-Fi 802.11', tone: 'sand' }
        ],
        goals: [
          'VLAN(802.1Q 태그)으로 물리 스위치 1대의 브로드캐스트 도메인을 논리 분할하는 원리 이해',
          'Access 포트와 Trunk 포트의 역할 구분',
          '무선 Wi-Fi가 충돌 감지를 못해 CSMA/CA(회피)와 숨겨진 터미널 문제를 겪는 이유 파악'
        ],
        legend: [
          { kind: 'data', label: 'VLAN 10 (개발팀)' },
          { kind: 'signal', label: 'VLAN 20 (게스트)' },
          { kind: 'warn', label: '무선 채널 경합/대기' }
        ],
        steps: [
          {
            short: 'VLAN 802.1Q 논리 분할',
            badge: '기업 LAN 표준',
            badgeTone: 'violet',
            title: '물리 스위치를 부서마다 사지 않고, 4바이트 꼬리표(VLAN ID)로 망을 쪼갭니다',
            body: '<p>회사에 개발팀, 재무팀, 방문자 Wi-Fi가 있을 때 스위치와 케이블을 3벌씩 깔면 비용이 폭발합니다. <span class="term">VLAN(Virtual LAN, IEEE 802.1Q)</span>은 스위치 1대의 포트들을 논리적으로 묶어 서로 다른 LAN처럼 완전히 격리합니다.</p><p>스위치 간 연결선(<span class="term">Trunk 포트</span>)을 지날 때는 프레임 헤더에 <b>4바이트 802.1Q 태그(VLAN ID)</b>를 붙여 여러 VLAN 트래픽을 선 1개로 섞어 보내고, 다른 VLAN끼리 통신하려면 반드시 L3 라우터를 거치게 해 보안과 브로드캐스트 격리를 동시에 얻습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '사원증 비유',
              text: '같은 건물 엘리베이터(스위치)를 타지만 파란 사원증(VLAN 10)은 개발층만, 노란 방문증(VLAN 20)은 로비만 갈 수 있고 서로 만날 수 없는 구조입니다.'
            },
            changes: [
              { type: 'add', text: 'Access 포트: 단말 연결용 (단일 VLAN 소속, 태그 제거)' },
              { type: 'add', text: 'Trunk 포트: 스위치/라우터 간 연결 (802.1Q VLAN 태그 부착 전송)' }
            ],
            paper: '<b>표준 문서:</b> IEEE 802.1Q — Bridges and Bridged Networks (VLAN Tagging)',
            hud: [
              { label: 'VLAN 격리', value: 'L2 브로드캐스트 완전 분리', level: 'good' },
              { label: '802.1Q 태그', value: '4 Bytes (최대 4,094 VLAN)', level: 'neutral' },
              { label: 'VLAN 간 통신', value: 'L3 라우터/L3 스위치 필요', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'v10a', x: 24, y: 45, w: 175, h: 120, tone: 'blue', title: '개발팀 PC (VLAN 10)', sub: 'Access Port #1', badge: 'VLAN 10', badgeTone: 'blue', lines: ['• 사내 서버 접근 허용'] },
                { id: 'v20a', x: 24, y: 245, w: 175, h: 120, tone: 'amber', title: '방문자 노트북 (VLAN 20)', sub: 'Access Port #2', badge: 'VLAN 20', badgeTone: 'amber', lines: ['• 인터넷만 허용', '• 사내망 L2 격리'] },
                { id: 'sw1', x: 268, y: 110, w: 185, h: 195, tone: 'violet', pulse: true, title: '1층 L2 스위치', sub: '802.1Q 태그 부착', badge: 'TAGGING', badgeTone: 'violet', lines: ['• P1 → +Tag 10', '• P2 → +Tag 20', '• 브로드캐스트 격리'] },
                { id: 'sw2', x: 525, y: 110, w: 265, h: 195, tone: 'green', title: '2층 스위치 / 코어 라우터', sub: '태그 확인 후 동일 VLAN만 전달', badge: 'TRUNK → ACCESS', badgeTone: 'green', lines: ['• Tag 10 → 개발팀 서버(VLAN 10)', '• Tag 20 → 게스트 게이트웨이(20)', '• 10↔20 직접 L2 전달 불가', '• 방화벽 정책(L3) 통과 시만 허용'] }
              ],
              wires: [
                { id: 'v1', d: 'M 199 105 L 268 170', style: 'normal', label: 'Untagged', labelX: 230, labelY: 120 },
                { id: 'v2', d: 'M 199 305 L 268 245', style: 'warn', label: 'Untagged', labelX: 230, labelY: 295 },
                { id: 'v3', d: 'M 453 207 L 525 207', style: 'ok', label: 'Trunk (10+20)', labelX: 489, labelY: 190 }
              ],
              packets: [
                { wire: 'v1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'v2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'v3', kind: 'ok', count: 3, speed: 0.45 }
              ]
            }
          },
          {
            short: 'Wi-Fi CSMA/CA & 간섭',
            badge: '무선 802.11',
            badgeTone: 'amber',
            title: '공기(전파)는 반이중 공유 매체! 눈치 보고 차례로 말해야 합니다',
            body: '<p>유선 이더넷 스위치와 달리 <span class="term">Wi-Fi(IEEE 802.11)</span>는 모든 기기가 같은 주파수 채널(공기)을 공유합니다. 게다가 무선 안테나는 송신 신호가 너무 세서 보내는 동시에 충돌을 감지할 수 없으므로, 충돌을 미리 피하는 <span class="term">CSMA/CA(Collision Avoidance)</span>를 씁니다.</p><p>전송 전 채널이 비었는지 듣고(DIFS), 랜덤 백오프 시간만큼 기다린 뒤 쏘며, 수신 측(AP)이 반드시 <b>ACK</b>를 돌려줘야 성공으로 칩니다. 그래서 카페에 기기가 몰리거나 인접 공유기가 같은 2.4GHz 채널을 쓰면 대기 시간이 급증해 핑이 튀고 속도가 급락합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '2.4GHz vs 5GHz / 6GHz 실전 팁',
              text: '2.4GHz는 벽 투과력은 좋지만 겹치지 않는 채널이 3개(1·6·11)뿐이라 간섭이 극심합니다. 영상회의나 게임은 채널이 넉넉한 5GHz/6GHz(Wi-Fi 6E/7)나 유선 랜을 쓰세요.'
            },
            changes: [
              { type: 'add', text: 'CSMA/CA: 채널 감지 → 랜덤 백오프 대기 → 전송 → L2 ACK 확인' },
              { type: 'mod', text: '숨겨진 터미널 문제(양쪽 단말이 서로 못 들음) → RTS/CTS 예약으로 완화' }
            ],
            paper: '<b>표준 문서:</b> IEEE 802.11ax (Wi-Fi 6) · Kurose & Ross (2025), Ch. 7 Wireless and Mobile Networks',
            hud: [
              { label: '무선 접근 제어', value: 'CSMA/CA (충돌 회피)', level: 'warn' },
              { label: '전송 방식', value: '반이중(Half-Duplex) 공유', level: 'warn' },
              { label: 'Wi-Fi 6 혁신', value: 'OFDMA 동시 다중 전송', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'd1', x: 24, y: 55, w: 195, h: 130, tone: 'blue', pulse: true, title: '노트북 A (송신 중)', sub: '백오프 0 도달 → 채널 점유', badge: 'TX 중', badgeTone: 'blue', lines: ['• 5GHz 채널 36 점유', '• 데이터 프레임 송출'] },
                { id: 'd2', x: 24, y: 235, w: 195, h: 130, tone: 'amber', title: '스마트폰 B (대기 중)', sub: '채널 사용 중 감지 → 백오프', badge: 'BACKOFF', badgeTone: 'amber', lines: ['• 반송파 감지(Busy)', '• 랜덤 슬롯 카운트 대기', '• 충돌 회피(CA)'] },
                { id: 'ap', x: 300, y: 112, w: 215, h: 190, tone: 'green', pulse: true, title: 'Wi-Fi 공유기 (AP)', sub: '단일 채널 시분할 중재', badge: '802.11 AP', badgeTone: 'green', lines: ['• A 프레임 정상 수신', '• 즉시 L2 ACK 회신', '• 충돌 시 ACK 미도착 → 재전송', '• 기기↑ → 에어타임 경합↑'] },
                { id: 'net', x: 590, y: 135, w: 200, h: 145, tone: 'violet', title: '유선 업링크 (Ethernet)', sub: '공유기 → 인터넷 라우터', badge: 'FULL-DUPLEX', badgeTone: 'violet', lines: ['• 무선→유선 프레임 변환', '• 802.11 → 802.3 브리지'] }
              ],
              wires: [
                { id: 'w1', d: 'M 219 120 L 300 175', style: 'normal', label: 'DATA →', labelX: 258, labelY: 130 },
                { id: 'w2', d: 'M 300 205 L 219 150', style: 'ok', label: '← ACK', labelX: 258, labelY: 195 },
                { id: 'w3', d: 'M 219 300 L 300 250', style: 'warn', label: '대기 중...', labelX: 258, labelY: 295 },
                { id: 'w4', d: 'M 515 207 L 590 207', style: 'ok', label: '유선 전환', labelX: 552, labelY: 192 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 1, speed: 0.42 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  }
];
