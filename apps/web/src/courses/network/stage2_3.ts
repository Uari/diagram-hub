import type { CourseModule } from '@diagram-hub/shared';

export const networkStage2_3: CourseModule[] = [
  {
    id: 'net-m2',
    code: 'Stage 2',
    title: '네트워크 계층(L3) · IP 주소와 인터넷 라우팅',
    color: '#2563eb',
    lessons: [
      {
        id: 'net-2-1-ipv4-cidr',
        unit: '2-1',
        title: 'IPv4 구조 · CIDR 프리픽스 · 서브넷 마스크 완벽 이해',
        subtitle: '32비트 주소 하나에서 "어느 동네(네트워크)"와 "어느 집(호스트)"을 칼같이 가르는 비트 연산',
        tags: [
          { text: 'IPv4', tone: 'blue' },
          { text: 'CIDR 서브넷', tone: 'mint' }
        ],
        goals: [
          'IPv4 32비트(4옥텟) 주소와 과거 클래스(A/B/C) 낭비 문제 이해',
          'CIDR 표기법(/24, /26 등)과 서브넷 마스크 비트 AND 연산 원리 파악',
          '네트워크 주소·브로드캐스트 주소를 제외한 실제 사용 가능 호스트 수 계산'
        ],
        legend: [
          { kind: 'data', label: '네트워크 프리픽스 비트' },
          { kind: 'ok', label: '할당 가능 호스트' },
          { kind: 'warn', label: '예약 주소 (Net/Bcast)' }
        ],
        steps: [
          {
            short: '32비트 구조 & CIDR',
            badge: '주소 체계',
            badgeTone: 'blue',
            title: '`/24`는 앞 24비트가 동네 이름, 나머지 8비트가 집 호수라는 뜻입니다',
            body: '<p><span class="term">IPv4</span>는 8비트 숫자 4개(총 32비트, 약 43억 개)로 이루어진 주소입니다. 과거에는 A/B/C 클래스로 고정 분할해 IP 낭비가 심했으나, 현대 인터넷은 유연하게 비트를 자르는 <span class="term">CIDR(Classless Inter-Domain Routing)</span>을 사용합니다.</p><p>예를 들어 `10.0.16.42/24`에서 슬래시 뒤 숫자 <b>24</b>는 앞 24비트(`10.0.16`)가 네트워크(동네) 주소이고, 남은 8비트(`42`)가 그 안의 호스트(집) 번호임을 뜻합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '우편번호 비유',
              text: '서울 강남구 역삼동(네트워크 프리픽스) + 123호(호스트 ID)로 나누어 두어야 우체국이 "역삼동 우체국" 한 줄만 보고 수백 채의 집으로 한 번에 배달할 수 있습니다.'
            },
            changes: [
              { type: 'del', text: '고정 Class A/B/C 할당 (IP 고갈 가속)' },
              { type: 'add', text: 'CIDR `/n` 프리픽스 도입 → 필요한 크기만큼 2의 거듭제곱으로 분할' }
            ],
            paper: '<b>표준 문서:</b> RFC 4632 (2006) — Classless Inter-domain Routing (CIDR)',
            hud: [
              { label: 'IPv4 총 공간', value: '2³² ≈ 42.9억 개', level: 'warn' },
              { label: '/24 마스크', value: '255.255.255.0', level: 'good' },
              { label: '/24 호스트 수', value: '2⁸ − 2 = 254개', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'net', x: 24, y: 80, w: 390, h: 175, tone: 'blue', pulse: true, title: '네트워크 부 (앞 24 Bits = /24)', sub: '10 . 0 . 16  (마스크: 255.255.255)', badge: '동네 주소', badgeTone: 'blue', lines: ['• 00001010 . 00000000 . 00010000', '• 같은 서브넷 안의 모든 PC가 공유', '• 라우터는 이 24비트만 보고 경로 결정'] },
                { id: 'host', x: 445, y: 80, w: 345, h: 175, tone: 'green', pulse: true, title: '호스트 부 (뒤 8 Bits = 32−24)', sub: '. 42  (마스크: .0)', badge: '집 호수', badgeTone: 'green', lines: ['• 00101010 (0~255 총 256개)', '• .0 = 네트워크 식별 주소 (예약)', '• .255 = 브로드캐스트 주소 (예약)', '• .1 ~ .254 = 실사용 254개'] },
                { id: 'and', x: 24, y: 285, w: 766, h: 105, tone: 'sand', title: '커널의 같은 동네 판별법: IP & Subnet Mask (비트 AND 연산)', sub: '내 IP & 마스크 === 상대 IP & 마스크 → 같은 LAN(ARP 직통) / 다르면 → 게이트웨이(공유기)로 전달', badge: 'BITWISE AND', badgeTone: 'amber' }
              ],
              wires: [
                { id: 'c1', d: 'M 220 255 L 220 285', style: 'normal' },
                { id: 'c2', d: 'M 615 255 L 615 285', style: 'ok' }
              ],
              packets: [
                { wire: 'c1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'c2', kind: 'ok', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: '서브네팅(Subnetting) 실전',
            badge: '대역 쪼개기',
            badgeTone: 'green',
            title: '`/24` 하나를 `/26` 4개로 쪼개면 웹·앱·DB 서브넷을 깔끔히 격리합니다',
            body: '<p>클라우드 VPC 설계의 첫 단추가 <span class="term">서브네팅(Subnetting)</span>입니다. 호스트 비트에서 2비트를 빌려와 `/24`를 `/26`으로 늘리면, 256개짜리 대역이 <b>64개짜리(실사용 62개) 서브넷 4개</b>로 정확히 나뉩니다.</p><p>각 서브넷의 첫 주소(네트워크)와 끝 주소(브로드캐스트) 2개는 호스트에 할당할 수 없으므로, 사용 가능 호스트 수는 항상 <b>2^(32−prefix) − 2</b>가 됩니다(AWS VPC는 여기에 3개를 추가 예약해 −5).</p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '실무 암산 치트키',
              text: '/24 = 256(254), /25 = 128(126), /26 = 64(62), /27 = 32(30), /28 = 16(14), /30 = 4(2, 라우터 1:1 링크용). "프리픽스 +1 할 때마다 크기가 절반!"'
            },
            changes: [
              { type: 'mod', text: '10.0.1.0/24 → /26 4개(.0, .64, .128, .192)로 용도별 분할' },
              { type: 'add', text: '실습 팁: 우측 상단 "네트워크 실험실" 1번 CIDR 계산기로 직접 실험 가능' }
            ],
            hud: [
              { label: '/26 마스크', value: '255.255.255.192', level: 'neutral' },
              { label: '분할 개수', value: '4개 서브넷 (각 64 IP)', level: 'good' },
              { label: '서브넷당 호스트', value: '62개 (0, 63 예약)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'root', x: 24, y: 120, w: 205, h: 175, tone: 'violet', pulse: true, title: '원본 대역 /24', sub: '10.0.1.0/24 (256 IP)', badge: 'VPC CIDR', badgeTone: 'violet', lines: ['• 10.0.1.0 ~ 10.0.1.255', '• 앞 2비트 추가 차용', '• 4개 구역으로 분할'] },
                { id: 's1', x: 300, y: 34, w: 225, h: 82, tone: 'green', title: 'Public Web (.0/26)', sub: '.1 ~ .62 사용 (.0/.63 예약)', badge: '62 hosts', badgeTone: 'green' },
                { id: 's2', x: 300, y: 128, w: 225, h: 82, tone: 'blue', title: 'Private App (.64/26)', sub: '.65 ~ .126 사용 (.64/.127)', badge: '62 hosts', badgeTone: 'blue' },
                { id: 's3', x: 300, y: 222, w: 225, h: 82, tone: 'amber', title: 'Private DB (.128/26)', sub: '.129 ~ .190 사용', badge: '62 hosts', badgeTone: 'amber' },
                { id: 's4', x: 300, y: 316, w: 225, h: 82, tone: 'sand', title: '예비 대역 (.192/26)', sub: '.193 ~ .254 확장 대기', badge: 'RESERVED', badgeTone: 'amber' },
                { id: 'tip', x: 580, y: 110, w: 210, h: 195, tone: 'neutral', title: '왜 쪼갤까?', sub: '보안·라우팅·확장성', badge: 'BEST PRACTICE', badgeTone: 'blue', lines: ['• Public만 인터넷 노출', '• DB 서브넷은 외부 차단', '• 방화벽 규칙을 CIDR 단위로', '  깔끔하게 작성 가능', '• 브로드캐스트 범위 축소'] }
              ],
              wires: [
                { id: 'b1', d: 'M 229 175 L 300 75', style: 'ok' },
                { id: 'b2', d: 'M 229 195 L 300 169', style: 'normal' },
                { id: 'b3', d: 'M 229 218 L 300 263', style: 'warn' },
                { id: 'b4', d: 'M 229 240 L 300 357', style: 'muted' },
                { id: 'b5', d: 'M 525 169 L 580 190', style: 'ok' }
              ],
              packets: [
                { wire: 'b1', kind: 'ok', count: 1, speed: 0.45 },
                { wire: 'b2', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'b3', kind: 'warn', count: 1, speed: 0.45 }
              ]
            }
          },
          {
            short: '최장 일치(LPM) 매칭',
            badge: '라우터 규칙',
            badgeTone: 'violet',
            title: '경로가 여러 개 겹치면 "가장 구체적인(긴 프리픽스)" 규칙이 무조건 이깁니다',
            body: '<p>라우팅 테이블에는 `0.0.0.0/0`(기본 경로), `10.0.0.0/16`, `10.0.1.0/24`처럼 범위가 겹치는 항목이 함께 존재합니다. 목적지 IP `10.0.1.50`이 들어오면 라우터는 모든 규칙과 비교한 뒤 프리픽스가 가장 긴 `/24` 경로를 선택합니다.</p><p>이 원칙을 <span class="term">최장 프리픽스 일치(Longest Prefix Match, LPM)</span>라고 하며, 인터넷 전체 라우팅과 클라우드 VPC 라우팅 테이블의 절대 법칙입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '기본 경로 `0.0.0.0/0`의 비밀',
              text: '프리픽스 길이가 0비트이므로 모든 IP와 일치하지만 길이가 가장 짧아(0), 다른 구체적인 경로가 하나도 없을 때 최후의 보루(인터넷 출구)로 선택됩니다.'
            },
            changes: [
              { type: 'add', text: '중복 매칭 시 프리픽스 길이가 가장 큰 항목 우선 (LPM)' },
              { type: 'add', text: '0.0.0.0/0 = 매칭 실패 시 기본 게이트웨이로 보내는 Default Route' }
            ],
            hud: [
              { label: '대상 IP', value: '10.0.1.50', level: 'neutral' },
              { label: '후보 매칭', value: '/0, /16, /24 모두 일치', level: 'warn' },
              { label: '최종 승자', value: '10.0.1.0/24 (가장 긴 24bit)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pkt', x: 24, y: 140, w: 180, h: 135, tone: 'blue', pulse: true, title: '유입 패킷', sub: 'Dst: 10.0.1.50', badge: 'LOOKUP', badgeTone: 'blue', lines: ['• 3개 규칙 모두 일치', '• 어느 인터페이스로?'] },
                { id: 'r1', x: 280, y: 42, w: 235, h: 95, tone: 'neutral', faded: true, title: '규칙 A: 0.0.0.0/0', sub: '0비트 일치 → 인터넷 IGW', badge: '탈락 (0bit)', badgeTone: 'amber' },
                { id: 'r2', x: 280, y: 162, w: 235, h: 95, tone: 'sand', faded: true, title: '규칙 B: 10.0.0.0/16', sub: '16비트 일치 → 본사 VPN', badge: '탈락 (16bit)', badgeTone: 'amber' },
                { id: 'r3', x: 280, y: 282, w: 235, h: 105, tone: 'green', pulse: true, title: '규칙 C: 10.0.1.0/24', sub: '24비트 일치 → 사내 앱 서브넷', badge: 'LPM 승자!', badgeTone: 'green' },
                { id: 'out', x: 590, y: 282, w: 200, h: 105, tone: 'green', title: 'eth2 인터페이스 출력', sub: '가장 구체적인 경로로 포워딩', badge: 'FORWARDED', badgeTone: 'green' }
              ],
              wires: [
                { id: 'l1', d: 'M 204 185 L 280 90', style: 'muted' },
                { id: 'l2', d: 'M 204 207 L 280 207', style: 'muted' },
                { id: 'l3', d: 'M 204 230 L 280 334', style: 'ok', label: '24bit 최장!', labelX: 242, labelY: 315 },
                { id: 'l4', d: 'M 515 334 L 590 334', style: 'ok' }
              ],
              packets: [
                { wire: 'l3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'l4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-2-2-nat-pat',
        unit: '2-2',
        title: '공인 IP vs 사설 IP · 공유기 NAT/PAT 포트 변환 원리',
        subtitle: '고갈된 IPv4 시대에 전 세계 수십억 기기를 살려 낸 공유기 주소 변환 마법',
        tags: [
          { text: 'NAT / PAT', tone: 'blue' },
          { text: '사설 IP', tone: 'sand' }
        ],
        goals: [
          'RFC 1918 사설 IP 3대 대역(10.0.0.0/8, 172.16.0.0/12, 192.168.0.0/16) 암기',
          '공유기가 여러 사설 기기를 공인 IP 1개로 묶어 내보내는 PAT(NAPT) 테이블 동작 추적',
          'NAT 환경에서 외부→내부 직접 접속이 막히는 이유와 포트 포워딩 이해'
        ],
        legend: [
          { kind: 'data', label: '사설 IP 송출' },
          { kind: 'meta', label: 'NAT/PAT 주소·포트 치환' },
          { kind: 'ok', label: '응답 역변환 복원' }
        ],
        steps: [
          {
            short: '사설 IP와 PAT 변환',
            badge: 'NAPT 동작',
            badgeTone: 'blue',
            title: '집 안 기기 10대가 공유기의 "공인 IP 1개 + 서로 다른 포트"로 변신해 나갑니다',
            body: '<p>IPv4 주소는 43억 개뿐이라 전 세계 스마트폰과 IoT에 하나씩 줄 수 없습니다. 그래서 집·회사 내부에서는 전 세계 어디서나 중복 사용해도 되는 <span class="term">사설 IP(RFC 1918)</span>를 쓰고, 인터넷 경계의 공유기가 <span class="term">NAT/PAT(Port Address Translation)</span>로 출발지 IP와 포트 번호를 자신의 공인 IP로 바꿔치기합니다.</p><p>공유기는 <b>NAT 변환 테이블</b>에 `(사설 IP:포트 ↔ 공인 IP:임시포트)` 짝을 기록해 두었다가, 서버 응답이 돌아오면 원래 기기로 정확히 배달합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '대표전화 내선번호 비유',
              text: '회사 대표번호(공인 IP)는 1개지만, 교환원(공유기)이 직원 A는 내선 40001번, 직원 B는 40002번으로 전화를 걸고 받아 연결해 주는 것과 똑같습니다.'
            },
            changes: [
              { type: 'add', text: '사설 대역: 10.x.x.x/8, 172.16~31.x.x/12, 192.168.x.x/16 (인터넷 라우팅 불가)' },
              { type: 'add', text: 'PAT(NAPT): 공인 IP 1개에 최대 ~6만 개 동시 세션 다중화' }
            ],
            paper: '<b>표준 문서:</b> RFC 1918 (Private Internets) · RFC 3022 (Traditional IP Network Address Translator)',
            hud: [
              { label: '사설 IP', value: '192.168.0.x (LAN 전용)', level: 'neutral' },
              { label: '공유기 변환', value: 'IP + Src Port 재작성', level: 'good' },
              { label: '역방향 복원', value: 'NAT 테이블 포트 매칭', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pc1', x: 24, y: 50, w: 185, h: 120, tone: 'blue', title: '노트북 A', sub: '192.168.0.5 :51000', badge: '사설 IP', badgeTone: 'blue', lines: ['• → 138.2.122.211:443'] },
                { id: 'pc2', x: 24, y: 245, w: 185, h: 120, tone: 'violet', title: '스마트폰 B', sub: '192.168.0.8 :51000', badge: '포트 겹침!', badgeTone: 'violet', lines: ['• → 138.2.122.211:443'] },
                { id: 'nat', x: 280, y: 90, w: 245, h: 235, tone: 'amber', pulse: true, title: '공유기 (NAT / PAT)', sub: '공인 IP: 211.45.10.2', badge: 'NAT TABLE', badgeTone: 'amber', lines: ['[변환 테이블]', '• 0.5:51000 ↔ 211..2:40001', '• 0.8:51000 ↔ 211..2:40002', '• 출발지 IP+Port 치환', '• 응답 도착 시 역치환'] },
                { id: 'srv', x: 598, y: 125, w: 192, h: 165, tone: 'green', title: '외부 웹 서버', sub: '138.2.122.211 :443', badge: 'PUBLIC', badgeTone: 'green', lines: ['• 요청자 = 211.45.10.2', '• :40001 / :40002 응답', '• 내부 사설 IP는 모름'] }
              ],
              wires: [
                { id: 'n1', d: 'M 209 110 L 280 175', style: 'normal', label: '0.5:51000', labelX: 242, labelY: 126 },
                { id: 'n2', d: 'M 209 305 L 280 245', style: 'normal', label: '0.8:51000', labelX: 242, labelY: 294 },
                { id: 'n3', d: 'M 525 185 L 598 185', style: 'warn', label: ':40001/2', labelX: 561, labelY: 170 },
                { id: 'n4', d: 'M 598 235 L 525 235', style: 'ok', label: '응답 복원', labelX: 561, labelY: 255 }
              ],
              packets: [
                { wire: 'n1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'n2', kind: 'signal', count: 1, speed: 0.4 },
                { wire: 'n3', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'n4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'NAT 한계 & 포트 포워딩',
            badge: '인바운드 주의',
            badgeTone: 'amber',
            title: '외부에서 내 집 PC 서버로 먼저 접속하려면 NAT 테이블에 "문패"를 걸어야 합니다',
            body: '<p>NAT 테이블은 내부에서 밖으로 패킷을 보낼 때 동적으로 생성됩니다. 따라서 외부 인터넷 사용자가 먼저 공유기의 공인 IP로 접속을 시도하면 공유기는 집 안 어느 기기로 넘겨야 할지 몰라 패킷을 버립니다(천연 방화벽 효과).</p><p>집 PC나 사설 서브넷 서버를 외부에 공개하려면 공유기에 <b>포트 포워딩(DNAT)</b> 규칙을 수동 등록하거나, 리버스 터널(Cloudflare Tunnel / Tailscale)·STUN/TURN(P2P NAT 홀 펀칭)을 사용해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '클라우드 실무: NAT Gateway vs Port 고갈',
              text: 'AWS/OCI의 Private Subnet 서버가 외부 API로 수만 건을 동시 호출하면 NAT Gateway의 공인 IP 1개 포트(64,512개)가 고갈되는 SNAT Port Exhaustion 장애가 날 수 있습니다.'
            },
            changes: [
              { type: 'add', text: '포트 포워딩(DNAT): 공인 :8080 유입 → 내부 192.168.0.10:3000 고정 전달' },
              { type: 'add', text: 'CGNAT(통신사 이중 NAT) 환경에서는 리버스 터널/IPv6가 해법' }
            ],
            hud: [
              { label: '미등록 외부 유입', value: '공유기 즉시 Drop', level: 'good' },
              { label: '홈서버 공개', value: '포트 포워딩 / Tunnel', level: 'good' },
              { label: '대규모 SNAT 주의', value: '동시 포트 65,535 한계', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ext', x: 24, y: 120, w: 195, h: 175, tone: 'blue', title: '외부 사용자', sub: '211.45.10.2로 접속 시도', badge: 'INBOUND', badgeTone: 'blue', lines: ['• :22 (미등록) 요청', '• :443 (포워딩 등록) 요청'] },
                { id: 'gw', x: 295, y: 100, w: 225, h: 215, tone: 'amber', pulse: true, title: '공유기 (DNAT 규칙)', sub: '수동 포트 포워딩 테이블', badge: 'PORT FORWARD', badgeTone: 'amber', lines: ['• 규칙: :443 → 0.10:443', '• :22 규칙 없음 → 차단!', '• 목적지 IP를 사설 IP로 치환'] },
                { id: 'ok', x: 590, y: 50, w: 200, h: 125, tone: 'green', pulse: true, title: '홈서버 (192.168.0.10)', sub: ':443 웹 서비스 정상 수신', badge: 'ALLOWED', badgeTone: 'green', lines: ['• 외부 서비스 제공 가능'] },
                { id: 'blk', x: 590, y: 240, w: 200, h: 125, tone: 'red', faded: true, title: '차단된 포트 (:22 등)', sub: 'NAT 매핑 없음 → 폐기', badge: 'DROPPED', badgeTone: 'red', lines: ['• 기본 보안 격리 유지'] }
              ],
              wires: [
                { id: 'p1', d: 'M 219 180 L 295 180', style: 'ok', label: ':443', labelX: 257, labelY: 165 },
                { id: 'p2', d: 'M 219 235 L 295 235', style: 'bad', label: ':22', labelX: 257, labelY: 255 },
                { id: 'p3', d: 'M 520 165 L 590 112', style: 'ok', label: 'DNAT 전달', labelX: 555, labelY: 120 },
                { id: 'p4', d: 'M 520 250 L 590 302', style: 'bad', label: 'Drop ×', labelX: 555, labelY: 292 }
              ],
              packets: [
                { wire: 'p1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'p2', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'p3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-2-3-routing-bgp',
        unit: '2-3',
        title: '라우팅 테이블 · 홉-바이-홉 전달 · OSPF와 인터넷 척추 BGP',
        subtitle: '전 세계 수만 개 통신사(AS)가 서로의 지도를 주고받아 패킷을 배달하는 거대한 자율 시스템',
        tags: [
          { text: '라우팅', tone: 'blue' },
          { text: 'OSPF / BGP', tone: 'violet' }
        ],
        goals: [
          '라우터의 컨트롤 플레인(지도 계산)과 데이터 플레인(고속 포워딩) 분리 이해',
          'AS 내부 라우팅(IGP: OSPF 최단 경로)과 AS 간 라우팅(EGP: BGP 정책 기반)의 차이 구분',
          'BGP 경로 하이재킹·설정 실수가 글로벌 대형 장애를 일으키는 원리 파악'
        ],
        legend: [
          { kind: 'data', label: '실제 패킷 전달 (Data)' },
          { kind: 'signal', label: 'BGP/OSPF 경로 광고' },
          { kind: 'ok', label: '최적 AS 경로 선택' }
        ],
        steps: [
          {
            short: '홉-바이-홉 & Control/Data',
            badge: '라우터 내부',
            badgeTone: 'blue',
            title: '라우터는 전 세계 전체 지도를 외우지 않고 "다음 한 칸(Next Hop)"만 안내합니다',
            body: '<p>서울에서 뉴욕 서버로 패킷을 보낼 때 출발지 라우터는 15개 경유지를 모두 지정하지 않습니다. 오직 자기 <span class="term">포워딩 테이블(FIB)</span>을 보고 "이 대역은 옆 동네 라우터 B에게 넘겨!"라고 <b>홉-바이-홉(Hop-by-Hop)</b> 릴레이를 반복합니다.</p><p>내부적으로는 경로를 계산하는 두뇌(<span class="term">Control Plane</span>)와 ASIC 칩으로 초당 수억 패킷을 밀어내는 근육(<span class="term">Data Plane</span>)이 철저히 분리되어 있습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '고속도로 표지판 비유',
              text: '서울 톨게이트 표지판에 "대전→대구→부산 모든 골목길"이 적혀 있지 않고, 매 갈림길마다 "부산 방면 직진" 딱 한 칸 안내만 있는 것과 같습니다.'
            },
            changes: [
              { type: 'add', text: 'Control Plane(RIB): OSPF/BGP 프로토콜로 최적 경로 계산' },
              { type: 'add', text: 'Data Plane(FIB): 하드웨어 ASIC에서 나노초 단위 LPM 고속 포워딩' }
            ],
            hud: [
              { label: '전달 방식', value: 'Hop-by-Hop 릴레이', level: 'good' },
              { label: '루프 방지', value: 'IP TTL (0 되면 폐기)', level: 'good' },
              { label: '분리 구조', value: 'Control(계산) / Data(전달)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'cp', x: 24, y: 36, w: 766, h: 120, tone: 'violet', title: 'Control Plane (두뇌 · 소프트웨어)', sub: 'OSPF / BGP로 주변 라우터와 경로 정보 교환 → 최적 라우팅 테이블(RIB) 계산', badge: '경로 계산', badgeTone: 'violet', lines: ['• 장애 링크 우회 계산 · 정책 반영 → FIB로 동기화'] },
                { id: 'r1', x: 24, y: 210, w: 220, h: 175, tone: 'blue', pulse: true, title: '라우터 #1 (Data Plane)', sub: 'Next Hop → 라우터 #2', badge: 'TTL 64→63', badgeTone: 'blue', lines: ['• 138.2.0.0/16 → R2', '• ASIC 하드웨어 즉시 전달'] },
                { id: 'r2', x: 300, y: 210, w: 220, h: 175, tone: 'amber', pulse: true, title: '라우터 #2 (Data Plane)', sub: 'Next Hop → 라우터 #3', badge: 'TTL 63→62', badgeTone: 'amber', lines: ['• 138.2.0.0/16 → R3', '• 혼잡 시 대체 링크 선택'] },
                { id: 'r3', x: 576, y: 210, w: 214, h: 175, tone: 'green', title: '목적지 네트워크 (AS)', sub: '138.2.122.211 도착!', badge: 'DELIVERED', badgeTone: 'green', lines: ['• 최종 LAN으로 ARP 전달'] }
              ],
              wires: [
                { id: 's1', d: 'M 134 156 L 134 210', style: 'normal', label: 'FIB 주입', labelX: 170, labelY: 185 },
                { id: 's2', d: 'M 410 156 L 410 210', style: 'normal', label: 'FIB 주입', labelX: 446, labelY: 185 },
                { id: 'd1', d: 'M 244 297 L 300 297', style: 'ok', label: 'Hop 1', labelX: 272, labelY: 282 },
                { id: 'd2', d: 'M 520 297 L 576 297', style: 'ok', label: 'Hop 2', labelX: 548, labelY: 282 }
              ],
              packets: [
                { wire: 's1', kind: 'signal', count: 1, speed: 0.35 },
                { wire: 's2', kind: 'signal', count: 1, speed: 0.35 },
                { wire: 'd1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'd2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'IGP(OSPF) vs EGP(BGP)',
            badge: '인터넷의 뼈대',
            badgeTone: 'violet',
            title: '조직 안은 OSPF(최단 거리), 통신사 간 국경은 BGP(비용·정책)가 지배합니다',
            body: '<p>인터넷은 KT, SKB, Google, AWS, Oracle Cloud 같은 거대한 독립 네트워크 묶음인 <span class="term">AS(Autonomous System)</span> 수만 개가 거미줄처럼 연결된 연합체입니다.</p><p><b>AS 내부(IGP)</b>에서는 <span class="term">OSPF</span>가 다익스트라(Dijkstra) 알고리즘으로 대역폭 비용이 가장 짧은 길을 찾습니다. 반면 <b>AS 바깥(EGP)</b>에서는 전 세계 유일의 표준 <span class="term">BGP(Border Gateway Protocol)</span>가 속도뿐 아니라 <b>트래픽 정산 비용·피어링 계약·보안 정책</b>을 기준으로 경로(AS-PATH)를 광고하고 선택합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'AS 번호(ASN) 예시',
              text: 'Google은 AS15169, Cloudflare는 AS13335, KT는 AS4766, Oracle Cloud는 AS31898입니다. BGP는 이 AS 번호들의 나열(AS-PATH)을 따라 패킷을 보냅니다.'
            },
            changes: [
              { type: 'add', text: 'OSPF (IGP): AS 내부 링크 상태 공유 + Dijkstra 최단 경로 계산' },
              { type: 'add', text: 'BGP (EGP): AS 간 IP 프리픽스 광고 + 정책/AS-PATH 기반 경로 결정' }
            ],
            paper: '<b>표준 문서:</b> RFC 4271 (2006) — A Border Gateway Protocol 4 (BGP-4) / RFC 2328 (OSPFv2)',
            hud: [
              { label: 'AS 내부 (IGP)', value: 'OSPF (최단 비용)', level: 'good' },
              { label: 'AS 간 (EGP)', value: 'BGP-4 (정책 · 계약)', level: 'good' },
              { label: '인터넷 풀 테이블', value: '약 95만+ IPv4 경로', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'as1', x: 24, y: 75, w: 215, h: 255, tone: 'blue', title: 'AS4766 (국내 ISP)', sub: '내부: OSPF 최단 경로', badge: 'IGP: OSPF', badgeTone: 'blue', lines: ['• 고객 집 → 지역국 → 코어', '• 링크 대역폭 가중치 계산', '• 국경 라우터에서 BGP 교환'] },
                { id: 'ix', x: 300, y: 120, w: 210, h: 165, tone: 'amber', pulse: true, title: '글로벌 IXP / Transit', sub: 'BGP 피어링 경로 광고', badge: 'eBGP', badgeTone: 'amber', lines: ['• "138.2.0.0/16은', '   AS31898로 가세요!"', '• 비용·정책 우선 선택'] },
                { id: 'as2', x: 575, y: 75, w: 215, h: 255, tone: 'green', pulse: true, title: 'AS31898 (Oracle Cloud)', sub: '내부: 자체 IGP 라우팅', badge: '목적지 AS', badgeTone: 'green', lines: ['• 138.2.122.0/24 보유', '• 전 세계에 BGP 광고', '• 최종 VM으로 배달'] }
              ],
              wires: [
                { id: 'b1', d: 'M 239 180 L 300 180', style: 'ok', label: '데이터', labelX: 269, labelY: 165 },
                { id: 'b2', d: 'M 510 180 L 575 180', style: 'ok', label: '데이터', labelX: 542, labelY: 165 },
                { id: 'b3', d: 'M 575 235 L 510 235', style: 'warn', label: 'BGP 광고', labelX: 542, labelY: 255 },
                { id: 'b4', d: 'M 300 235 L 239 235', style: 'warn', label: 'AS-PATH', labelX: 269, labelY: 255 }
              ],
              packets: [
                { wire: 'b1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'b2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'b3', kind: 'signal', count: 1, speed: 0.35 },
                { wire: 'b4', kind: 'signal', count: 1, speed: 0.35 }
              ]
            }
          },
          {
            short: 'BGP 사고 & RPKI 방어',
            badge: '실전 대형 장애',
            badgeTone: 'red',
            title: 'BGP는 "상호 신뢰" 기반이라 잘못된 경로 광고 한 줄이 거대 플랫폼을 지도에서 지웁니다',
            body: '<p>2021년 Meta(Facebook/Instagram) 6시간 전 세계 접속 불가 사고의 원인은 <b>BGP 경로 철회(Withdrawal)</b>였습니다. 자사 IP 대역 광고가 사라지자 전 세계 라우터가 Meta로 가는 길을 통째로 잊어버린 것입니다.</p><p>반대로 악의적·실수로 남의 IP 대역을 자기 것이라 광고하는 <span class="term">BGP 하이재킹(Route Leak)</span>을 막기 위해, 현대 인터넷은 암호학적으로 IP 소유권을 검증하는 <span class="term">RPKI(Resource Public Key Infrastructure)</span> 서명을 도입하고 있습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'BGP가 무너지면 DNS도 못 찾습니다',
              text: '권한 DNS 서버의 IP 자체도 BGP로 광고되기 때문에, BGP 광고가 끊어지면 도메인 조회부터 접속까지 서비스가 인터넷에서 완전히 증발합니다.'
            },
            changes: [
              { type: 'del', text: '무검증 BGP 광고 신뢰 → 오타 한 번으로 글로벌 블랙홀 유발' },
              { type: 'add', text: 'RPKI(ROA 인증서)로 정당한 AS 소유자만 프리픽스 광고 허용' }
            ],
            hud: [
              { label: 'BGP 철회 사고', value: '인터넷 지도에서 즉시 소멸', level: 'bad' },
              { label: 'BGP 하이재킹', value: '더 긴 프리픽스 거짓 광고', level: 'bad' },
              { label: '현대 방어책', value: 'RPKI 서명 검증 (ROV)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 225, h: 145, tone: 'red', pulse: 'bad', title: '오설정 / 공격자 AS', sub: '가짜 BGP 광고 송출', badge: 'HIJACK!', badgeTone: 'red', lines: ['• "은행 IP는 내가 주인!"', '• /24 더 긴 프리픽스 악용', '• LPM 법칙으로 트래픽 탈취'] },
                { id: 'real', x: 24, y: 235, w: 225, h: 145, tone: 'green', title: '정상 소유자 AS', sub: 'RPKI ROA 암호 서명 보유', badge: 'VALID OWNER', badgeTone: 'green', lines: ['• 정식 등록 ASN + CIDR', '• RIR 공인 인증서 서명'] },
                { id: 'rpki', x: 320, y: 110, w: 215, h: 195, tone: 'violet', pulse: true, title: 'RPKI 검증 라우터 (ROV)', sub: 'ROA 서명 대조 후 Invalid 폐기', badge: 'RPKI FILTER', badgeTone: 'violet', lines: ['• 공격자 ASN 불일치 → Invalid', '• 가짜 경로 즉시 차단!', '• 정상 AS 경로만 RIB 반영'] },
                { id: 'safe', x: 600, y: 135, w: 190, h: 145, tone: 'green', title: '안전한 글로벌 라우팅', sub: '트래픽 정상 목적지 도착', badge: 'PROTECTED', badgeTone: 'green', lines: ['• Route Leak 차단', '• 서비스 무중단 유지'] }
              ],
              wires: [
                { id: 'r1', d: 'M 249 117 L 320 175', style: 'bad', label: 'Invalid 차단', labelX: 284, labelY: 128 },
                { id: 'r2', d: 'M 249 307 L 320 245', style: 'ok', label: 'Valid 서명', labelX: 284, labelY: 295 },
                { id: 'r3', d: 'M 535 207 L 600 207', style: 'ok' }
              ],
              packets: [
                { wire: 'r1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'r2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'r3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-2-4-icmp-ipv6',
        unit: '2-4',
        title: 'ICMP(ping · traceroute) 진단 원리 & IPv6 전환 이유',
        subtitle: 'TTL을 1씩 늘려 경로를 투시하는 traceroute 트릭과 128비트 IPv6의 미래',
        tags: [
          { text: 'ICMP', tone: 'blue' },
          { text: 'IPv6', tone: 'mint' }
        ],
        goals: [
          'ICMP Echo Request/Reply(`ping`)와 TTL 만료(`traceroute`) 동작 원리 이해',
          '방화벽에서 ping이 안 되어도 HTTPS 웹은 잘 열릴 수 있는 이유 구분',
          'IPv6(128비트)의 주소 고갈 해결, 단순화된 고정 헤더, SLAAC 자동 설정 장점 파악'
        ],
        legend: [
          { kind: 'signal', label: 'TTL=1,2,3 탐침 패킷' },
          { kind: 'warn', label: 'ICMP Time Exceeded 응답' },
          { kind: 'ok', label: '최종 목적지 도달' }
        ],
        steps: [
          {
            short: 'ping & traceroute 원리',
            badge: 'L3 진단 도구',
            badgeTone: 'blue',
            title: '`traceroute`는 일부러 수명(TTL)이 짧은 패킷을 쏘아 중간 라우터 이름을 캐냅니다',
            body: '<p><span class="term">ICMP(Internet Control Message Protocol)</span>는 IP 패킷 전달 중 오류나 상태를 알리는 진단 프로토콜입니다. `ping`은 ICMP Echo Request(Type 8)를 보내 Echo Reply(Type 0)가 돌아오는 왕복 시간(RTT)을 잽니다.</p><p>`traceroute`(윈도우 `tracert`)는 천재적인 트릭을 씁니다. 첫 패킷에 <b>TTL=1</b>을 담아 보내면 1번 라우터에서 수명이 0이 되어 폐기하며 "시간 초과(ICMP Time Exceeded)"를 돌려보냅니다. 이어서 <b>TTL=2, 3, 4...</b>로 늘려 쏘면 목적지까지 거치는 모든 라우터의 IP와 구간 지연이 드러납니다.</p>',
            callout: {
              tone: 'tip',
              icon: '!',
              title: '`* * *`가 떠도 장애가 아닐 수 있습니다',
              text: '중간 라우터가 보안·CPU 절약 때문에 ICMP 응답만 꺼 두면 해당 홉만 `* * *`로 보이지만, 다음 홉이 정상 응답한다면 패킷 통과에는 전혀 문제가 없습니다.'
            },
            changes: [
              { type: 'add', text: 'ping: ICMP Echo Request(8) ↔ Reply(0)로 도달성·RTT 측정' },
              { type: 'add', text: 'traceroute: TTL 1→2→3 증가 + ICMP Time Exceeded(11)로 경로 추적' }
            ],
            paper: '<b>표준 문서:</b> RFC 792 (1981) — Internet Control Message Protocol (ICMP)',
            hud: [
              { label: 'ping', value: 'Echo Req(8) ↔ Reply(0)', level: 'good' },
              { label: 'traceroute', value: 'TTL 1, 2, 3... 점진 탐침', level: 'good' },
              { label: '별표(* * *)', value: 'ICMP 필터링 가능성 확인', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'me', x: 24, y: 120, w: 175, h: 175, tone: 'blue', pulse: true, title: '내 PC (traceroute)', sub: 'TTL=1, 2, 3 순차 발사', badge: 'PROBE', badgeTone: 'blue', lines: ['• 1차: TTL=1 (3ms)', '• 2차: TTL=2 (14ms)', '• 3차: TTL=3 (28ms)'] },
                { id: 'h1', x: 265, y: 45, w: 150, h: 115, tone: 'amber', title: 'Hop 1 (공유기)', sub: 'TTL 1→0 만료!', badge: 'ICMP 11', badgeTone: 'amber', lines: ['• 자기 IP 회신'] },
                { id: 'h2', x: 450, y: 155, w: 150, h: 115, tone: 'amber', title: 'Hop 2 (ISP 코어)', sub: 'TTL 2→1→0 만료!', badge: 'ICMP 11', badgeTone: 'amber', lines: ['• 자기 IP 회신'] },
                { id: 'dst', x: 635, y: 265, w: 155, h: 120, tone: 'green', pulse: true, title: 'Hop 3 (최종 서버)', sub: '목적지 도착!', badge: 'REACHED', badgeTone: 'green', lines: ['• Echo Reply / Port Unreach'] }
              ],
              wires: [
                { id: 't1', d: 'M 199 165 L 265 102', style: 'normal', label: 'TTL=1', labelX: 225, labelY: 118 },
                { id: 't2', d: 'M 199 207 L 450 212', style: 'warn', label: 'TTL=2', labelX: 330, labelY: 196 },
                { id: 't3', d: 'M 199 250 L 635 325', style: 'ok', label: 'TTL=3 도착', labelX: 400, labelY: 310 }
              ],
              packets: [
                { wire: 't1', kind: 'signal', count: 1, speed: 0.45 },
                { wire: 't2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 't3', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: 'IPv6 전환 & Dual-Stack',
            badge: '128-bit 차세대',
            badgeTone: 'green',
            title: 'IPv6는 지구 모래알마다 IP를 줄 수 있고, NAT 없이 라우터 처리도 빨라집니다',
            body: '<p><span class="term">IPv6</span>는 주소를 32비트에서 <b>128비트(약 3.4 × 10³⁸개)</b>로 확장해 주소 고갈을 영구히 끝냈습니다. 또한 가변 길이 헤더와 라우터 체크섬·단편화를 제거해 <b>40바이트 고정 헤더</b>로 단순화했으며, DHCP 서버 없이도 기기가 스스로 IP를 만드는 <span class="term">SLAAC</span>과 브로드캐스트 없는 NDP를 도입했습니다.</p><p>IPv4와 직접 호환되지 않으므로 현대 서버와 통신사는 한 인터페이스에 둘을 함께 띄우는 <span class="term">Dual-Stack</span>과 빠른 쪽을 먼저 연결하는 <b>Happy Eyeballs(RFC 8305)</b>로 매끄럽게 전환하고 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '구글 통계 기준 IPv6 보급률',
              text: '모바일 5G/LTE 망과 글로벌 클라우드 중심으로 전 세계 구글 접속 트래픽의 40% 이상이 이미 IPv6로 흐르고 있으며, 클라우드 공인 IPv4는 2024년부터 유료 과금이 본격화되었습니다.'
            },
            changes: [
              { type: 'add', text: '128비트 주소 공간(16진수 8그룹, 예: 2001:db8::1) → NAT 불필요' },
              { type: 'mod', text: '40B 고정 헤더 + 중간 라우터 단편화 금지 → 고속 스위칭' }
            ],
            paper: '<b>표준 문서:</b> RFC 8200 (2017) — Internet Protocol, Version 6 (IPv6) Specification',
            hud: [
              { label: '주소 길이', value: '32-bit → 128-bit', level: 'good' },
              { label: '헤더 구조', value: '고정 40B (체크섬 제거)', level: 'good' },
              { label: '전환 전략', value: 'Dual-Stack + Happy Eyeballs', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'v4', x: 24, y: 50, w: 345, h: 325, tone: 'amber', title: 'IPv4 (1981 · 32-bit)', sub: '예: 138.2.122.211', badge: 'LEGACY + NAT', badgeTone: 'amber', lines: ['• 약 43억 개 → 이미 고갈 (유료화)', '• 가변 헤더 (20~60B) + 체크섬 계산', '• 중간 라우터 단편화 허용 → 부하', '• NAT/PAT 의존 → P2P·추적 복잡', '• ARP 브로드캐스트 소음 발생'] },
                { id: 'v6', x: 445, y: 50, w: 345, h: 325, tone: 'green', pulse: true, title: 'IPv6 (RFC 8200 · 128-bit)', sub: '예: 2606:4700:4700::1111', badge: 'MODERN', badgeTone: 'green', lines: ['• 3.4 × 10³⁸개 → 모든 기기 고유 IP', '• 고정 40B 헤더 → 라우터 고속 처리', '• 송신자만 PMTUD (중간 단편화 X)', '• 브로드캐스트 제거 → 멀티캐스트 NDP', '• Dual-Stack으로 무중단 공존'] }
              ],
              wires: [
                { id: 'up', d: 'M 369 212 L 445 212', style: 'ok', label: 'Dual-Stack', labelX: 407, labelY: 195 }
              ],
              packets: [
                { wire: 'up', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'net-m3',
    code: 'Stage 3',
    title: '전송 계층(L4) · TCP와 UDP 완전 해부',
    color: '#7c3aed',
    lessons: [
      {
        id: 'net-3-1-tcp-vs-udp',
        unit: '3-1',
        title: 'TCP vs UDP: 신뢰성 vs 초저지연 선택 기준',
        subtitle: '1바이트도 빠지면 안 되는 결제 API와 0.01초 지연이 치명적인 화상통화의 선택',
        tags: [
          { text: 'TCP / UDP', tone: 'violet' },
          { text: 'L4 핵심', tone: 'blue' }
        ],
        goals: [
          'TCP(연결 지향 · 순서/신뢰성 보장 · 흐름/혼잡 제어)와 UDP(비연결 · 초경량 8B 헤더) 비교',
          '서비스 특성별 최적 전송 프로토콜 선택 기준 정립',
          '왜 HTTP/3(QUIC)가 TCP 대신 UDP 위에 직접 신뢰성을 새로 올렸는지 직관 파악'
        ],
        legend: [
          { kind: 'ok', label: 'TCP: 확인응답·순서보장' },
          { kind: 'data', label: 'UDP: 즉시 초저지연 송출' },
          { kind: 'bad', label: '유실 시 처리 차이' }
        ],
        steps: [
          {
            short: '등기우편 vs 엽서',
            badge: '구조 비교',
            badgeTone: 'violet',
            title: 'TCP는 서명까지 받는 등기우편, UDP는 던지고 바로 잊는 초고속 엽서입니다',
            body: '<p><span class="term">TCP</span>는 데이터를 보내기 전 연결을 맺고(3-Way Handshake), 패킷마다 번호를 매겨 <b>빠짐없이·순서대로</b> 도착할 때까지 재전송합니다. 헤더도 최소 20바이트이며 흐름 제어·혼잡 제어까지 커널이 책임집니다.</p><p>반면 <span class="term">UDP</span>는 헤더가 딱 <b>8바이트</b>(출발/목적지 포트, 길이, 체크섬)뿐입니다. 연결 수립도, 재전송도 없어 지연이 극단적으로 낮습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '실시간 화상통화 비유',
              text: '화상통화에서 2초 전 목소리 0.05초가 끊겼을 때 TCP처럼 그 조각을 다시 받아오느라 지금 말을 멈추면 대화가 망가집니다. 차라리 버리고 현재 프레임을 재생하는 UDP가 정답입니다.'
            },
            changes: [
              { type: 'add', text: 'TCP (헤더 20B+): 연결형 · 순서 보장 · 재전송 · 혼잡 제어' },
              { type: 'add', text: 'UDP (헤더 8B): 비연결 · 무재전송 · 최소 지연 · 브로드캐스트 가능' }
            ],
            paper: '<b>표준 문서:</b> RFC 9293 (TCP, 2022) · RFC 768 (UDP, 1980)',
            hud: [
              { label: 'TCP 헤더', value: '20~60 Bytes (신뢰성)', level: 'good' },
              { label: 'UDP 헤더', value: '8 Bytes 고정 (초저지연)', level: 'good' },
              { label: '핵심 트레이드오프', value: '정확성 vs 실시간성', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'tcp', x: 24, y: 45, w: 355, h: 330, tone: 'blue', pulse: true, title: 'TCP (등기우편 · 바이트 스트림)', sub: '웹(HTTP/1.1·2) · DB · 파일전송 · SSH', badge: 'RELIABLE', badgeTone: 'blue', lines: ['• 3-Way Handshake 연결 필수', '• Seq/ACK로 순서·무손실 100% 보장', '• 유실 시 재전송 → 뒤 패킷 대기(HOL)', '• 흐름 제어(rwnd) + 혼잡 제어(cwnd)', '• 1:1 유니캐스트 전용'] },
                { id: 'udp', x: 435, y: 45, w: 355, h: 330, tone: 'green', pulse: true, title: 'UDP (초고속 엽서 · 데이터그램)', sub: 'DNS · WebRTC · FPS 게임 · QUIC(HTTP/3)', badge: 'LOW LATENCY', badgeTone: 'green', lines: ['• 핸드셰이크 0 RTT (즉시 송출)', '• 헤더 8B 극소 오버헤드', '• 순서/도착 보장 안 함 (앱이 선택 구현)', '• 패킷 1개 빠져도 다음 프레임 즉시 처리', '• 1:N 멀티캐스트/브로드캐스트 지원'] }
              ],
              wires: [
                { id: 'vs', d: 'M 379 210 L 435 210', style: 'normal', label: 'VS', labelX: 407, labelY: 194 }
              ],
              packets: [
                { wire: 'vs', kind: 'meta', count: 1, speed: 0.35 }
              ]
            }
          },
          {
            short: 'UDP 위의 혁신 (QUIC)',
            badge: '현대 트렌드',
            badgeTone: 'green',
            title: '왜 최신 웹(HTTP/3)은 신뢰성이 필요한데도 UDP를 선택했을까요?',
            body: '<p>TCP는 OS 커널 안에 단단히 굳어 있어 개선을 전 세계 서버·공유기에 배포하는 데 수십 년이 걸립니다(<span class="term">프로토콜 경직화</span>). 게다가 TCP는 단일 바이트 스트림이라 패킷 1개가 유실되면 무관한 다른 파일까지 모두 멈추는 <b>TCP HOL Blocking</b> 한계가 있습니다.</p><p>그래서 Google과 IETF는 아무 간섭이 없는 <b>UDP 위 유저 공간</b>에 암호화(TLS 1.3), 독립 스트림, 빠른 혼잡 제어를 직접 구현한 <b>QUIC</b>을 만들었습니다. 이제 UDP는 "단순히 믿을 수 없는 프로토콜"이 아니라 차세대 전송 계층의 캔버스입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 선택 체크리스트',
              text: '일반 API·DB·결제 = TCP(HTTP/2·TLS), DNS/로그/실시간 화상·게임 = UDP, 모바일 고성능 웹 = UDP 기반 HTTP/3(QUIC)가 현대 표준입니다.'
            },
            changes: [
              { type: 'add', text: '커널 TCP 수정의 한계 → UDP 위 유저 공간(QUIC)에서 빠르게 진화' },
              { type: 'mod', text: '신뢰성/혼잡 제어는 필요에 따라 앱/QUIC 계층에서 맞춤형 구현 가능' }
            ],
            hud: [
              { label: 'DNS / NTP', value: 'UDP (1왕복 초경량)', level: 'good' },
              { label: 'DB / 결제 API', value: 'TCP (무손실 필수)', level: 'good' },
              { label: 'HTTP/3 (QUIC)', value: 'UDP + 자체 신뢰성', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'u1', x: 24, y: 55, w: 215, h: 125, tone: 'blue', title: '결제 API / PostgreSQL', sub: '1비트 오류도 치명적', badge: 'TCP 선택', badgeTone: 'blue', lines: ['• 순서·무결성 절대 우선'] },
                { id: 'u2', x: 24, y: 235, w: 215, h: 125, tone: 'amber', title: 'WebRTC 통화 / FPS 게임', sub: '지연 100ms가 치명적', badge: 'UDP 선택', badgeTone: 'amber', lines: ['• 늦은 패킷은 과감히 폐기'] },
                { id: 'u3', x: 315, y: 110, w: 225, h: 195, tone: 'violet', pulse: true, title: 'HTTP/3 & QUIC (신세대)', sub: 'UDP 위에서 신뢰성·TLS 재구축', badge: 'BEST OF BOTH', badgeTone: 'violet', lines: ['• 커널 대기 없이 빠른 진화', '• 스트림별 독립 재전송', '• TCP HOL Blocking 제거', '• 0/1-RTT 초고속 연결'] },
                { id: 'out', x: 605, y: 130, w: 185, h: 155, tone: 'green', title: '방화벽 통과 주의', sub: 'UDP :443 허용 필요', badge: 'FALLBACK', badgeTone: 'green', lines: ['• UDP 막힌 사내망은', '• 자동으로 HTTP/2(TCP)', '  폴백(Fallback) 작동'] }
              ],
              wires: [
                { id: 'q1', d: 'M 239 117 L 315 175', style: 'normal', label: '신뢰성 영감', labelX: 277, labelY: 130 },
                { id: 'q2', d: 'M 239 297 L 315 245', style: 'ok', label: 'UDP 캔버스', labelX: 277, labelY: 288 },
                { id: 'q3', d: 'M 540 207 L 605 207', style: 'ok' }
              ],
              packets: [
                { wire: 'q1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'q2', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'q3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-3-2-tcp-handshake',
        unit: '3-2',
        title: 'TCP 3-Way / 4-Way Handshake & `TIME_WAIT` 포트 고갈 함정',
        subtitle: '연결을 열고 닫는 상태 머신과 고트래픽 서버가 갑자기 뻗는 TIME_WAIT 소켓 폭증의 진실',
        tags: [
          { text: 'Handshake', tone: 'violet' },
          { text: 'TIME_WAIT', tone: 'sand' }
        ],
        goals: [
          'SYN → SYN-ACK → ACK 3-Way Handshake가 왜 2번이 아니라 3번인지 이해',
          'FIN/ACK 4-Way 종료 과정과 Half-Close 상태 파악',
          '`TIME_WAIT`(2MSL)의 존재 이유와 고트래픽 서버의 포트 고갈 대응법 습득'
        ],
        legend: [
          { kind: 'signal', label: 'SYN / FIN 제어 플래그' },
          { kind: 'ok', label: 'ACK 확인 / 연결 확립' },
          { kind: 'warn', label: 'TIME_WAIT 대기 상태' }
        ],
        steps: [
          {
            short: '3-Way Handshake (연결)',
            badge: '1 RTT',
            badgeTone: 'blue',
            title: '양쪽이 서로의 시퀀스 번호(ISN)와 송수신 능력을 확인하는 3번의 악수',
            body: '<p>TCP 통신을 시작하려면 클라이언트와 서버가 <span class="term">3-Way Handshake</span>를 수행합니다.<br/>① <b>SYN</b>(Seq=x): "연결할래요, 제 시작 번호는 x입니다."<br/>② <b>SYN+ACK</b>(Seq=y, Ack=x+1): "좋아요! x 잘 받았고, 제 시작 번호는 y입니다."<br/>③ <b>ACK</b>(Ack=y+1): "y 잘 받았습니다! 이제 데이터 보냅니다."</p><p>왜 2번이 아닐까요? 2번만 하면 서버는 "내 SYN이 클라이언트에게 무사히 도착했는지" 알 수 없기 때문입니다. 이때 <b>1 RTT</b>가 소모되며, ISN은 보안(세션 하이재킹 방지)을 위해 매번 난수로 생성됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '전화 인사 비유',
              text: '"여보세요, 들리세요?"(SYN) → "네 잘 들려요, 제 목소리도 들리세요?"(SYN+ACK) → "네 들려요, 본론 말할게요!"(ACK) 3단계여야 양방향 확신이 섭니다.'
            },
            changes: [
              { type: 'add', text: 'SYN(x) → SYN+ACK(y, x+1) → ACK(y+1) = 정확히 1 RTT 소요' },
              { type: 'add', text: '동시에 MSS(1460B) · Window Scale · SACK 옵션 협상 완료' }
            ],
            paper: '<b>표준 문서:</b> RFC 9293 (2022) — Section 3.5 Establishing a Connection',
            hud: [
              { label: '연결 지연', value: '1 RTT (데이터 전)', level: 'warn' },
              { label: '협상 옵션', value: 'ISN · MSS · WScale · SACK', level: 'good' },
              { label: '상태 전이', value: 'SYN_SENT → ESTABLISHED', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cli', x: 24, y: 45, w: 220, h: 330, tone: 'blue', pulse: true, title: '클라이언트 (Active Open)', sub: 'CLOSED → SYN_SENT → ESTAB', badge: 'CLIENT', badgeTone: 'blue', lines: ['1. 랜덤 ISN=1000 생성', '   → SYN(1000) 전송', '', '3. SYN+ACK 수신 확인', '   → ACK(5001) 전송', '   → 즉시 ESTABLISHED!', '   (이때 첫 HTTP 요청 동봉 가능)'] },
                { id: 'srv', x: 565, y: 45, w: 225, h: 330, tone: 'green', pulse: true, title: '서버 (Passive Open :443)', sub: 'LISTEN → SYN_RCVD → ESTAB', badge: 'SERVER', badgeTone: 'green', lines: ['• SYN Queue 대기', '', '2. SYN 수신 → ISN=5000 생성', '   → SYN+ACK(5000, Ack=1001)', '', '4. ACK 수신 → Accept Queue', '   → ESTABLISHED 완료!'] }
              ],
              wires: [
                { id: 'h1', d: 'M 244 115 L 565 140', style: 'normal', label: '① SYN (Seq=1000, MSS=1460)', labelX: 404, labelY: 108 },
                { id: 'h2', d: 'M 565 215 L 244 240', style: 'warn', label: '② SYN + ACK (Seq=5000, Ack=1001)', labelX: 404, labelY: 208 },
                { id: 'h3', d: 'M 244 315 L 565 340', style: 'ok', label: '③ ACK (Ack=5001) → 연결 성립!', labelX: 404, labelY: 308 }
              ],
              packets: [
                { wire: 'h1', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 'h2', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'h3', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          },
          {
            short: '4-Way Handshake (종료)',
            badge: '우아한 종료',
            badgeTone: 'violet',
            title: '보낼 데이터가 남아 있을 수 있으므로 양쪽이 각자 FIN을 보내 4단계로 닫습니다',
            body: '<p>연결을 끊을 때는 클라이언트가 먼저 <b>① FIN</b>을 보내더라도 서버가 아직 보낼 응답 데이터를 다 못 보냈을 수 있습니다. 그래서 서버는 먼저 <b>② ACK</b>만 보내고(`CLOSE_WAIT`), 남은 데이터를 마저 전송한 뒤 준비가 끝나면 자신의 <b>③ FIN</b>을 보냅니다.</p><p>클라이언트가 마지막 <b>④ ACK</b>를 보내면 종료되는데, 이때 먼저 종료를 시작한 쪽(Active Closer)은 바로 소켓을 닫지 않고 일정 시간(리눅스 60초) <span class="term">TIME_WAIT</span> 상태에 머뭅니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '`CLOSE_WAIT`가 쌓인다면 내 코드 버그!',
              text: '서버에 `CLOSE_WAIT` 소켓이 수천 개 쌓여 있다면 상대는 FIN을 보냈는데 내 백엔드 앱이 `socket.close()`를 호출하지 않고 리소스를 누수시키고 있다는 강력한 증거입니다.'
            },
            changes: [
              { type: 'add', text: 'FIN → ACK (Half-Close) → 잔여 데이터 → FIN → ACK 4단계 종료' },
              { type: 'add', text: 'Active Closer(먼저 FIN 보낸 쪽)만 TIME_WAIT(2MSL) 진입' }
            ],
            hud: [
              { label: '종료 절차', value: '4-Way (Half-Close 지원)', level: 'neutral' },
              { label: 'CLOSE_WAIT 폭증', value: '앱 close() 누락 버그', level: 'bad' },
              { label: 'TIME_WAIT 주체', value: '먼저 FIN 보낸 쪽', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 24, y: 45, w: 225, h: 335, tone: 'blue', title: '먼저 닫는 쪽 (Active Closer)', sub: 'FIN_WAIT_1 → 2 → TIME_WAIT', badge: 'ACTIVE CLOSE', badgeTone: 'blue', lines: ['1. FIN 전송 ("다 보냈어요")', '2. ACK 수신 (수신은 계속 가능)', '3. 상대 FIN 수신 → ACK 전송', '4. TIME_WAIT (60초 대기)', '   → 2MSL 후 완전 CLOSED'] },
                { id: 's', x: 560, y: 45, w: 230, h: 335, tone: 'amber', title: '닫히는 쪽 (Passive Closer)', sub: 'CLOSE_WAIT → LAST_ACK', badge: 'PASSIVE CLOSE', badgeTone: 'amber', lines: ['1. FIN 수신 → 즉시 ACK 회신', '2. CLOSE_WAIT 진입', '   (남은 응답 데이터 마저 송신)', '3. 앱 close() → FIN 전송', '4. 마지막 ACK 수신 → CLOSED'] }
              ],
              wires: [
                { id: 'f1', d: 'M 249 105 L 560 120', style: 'normal', label: '① FIN', labelX: 404, labelY: 96 },
                { id: 'f2', d: 'M 560 175 L 249 190', style: 'ok', label: '② ACK (CLOSE_WAIT)', labelX: 404, labelY: 168 },
                { id: 'f3', d: 'M 560 255 L 249 270', style: 'warn', label: '③ FIN (잔여 전송 끝)', labelX: 404, labelY: 248 },
                { id: 'f4', d: 'M 249 330 L 560 345', style: 'ok', label: '④ ACK → TIME_WAIT 진입', labelX: 404, labelY: 324 }
              ],
              packets: [
                { wire: 'f1', kind: 'signal', count: 1, speed: 0.36 },
                { wire: 'f2', kind: 'ok', count: 1, speed: 0.36 },
                { wire: 'f3', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'f4', kind: 'ok', count: 1, speed: 0.36 }
              ]
            }
          },
          {
            short: 'TIME_WAIT 함정 & 해결',
            badge: '실무 장애 #1',
            badgeTone: 'red',
            title: '매 요청마다 새 TCP 연결을 맺고 닫으면 60초 안에 임시 포트가 바닥납니다',
            body: '<p><span class="term">TIME_WAIT</span>는 ① 마지막 ACK가 유실돼 상대가 FIN을 재전송할 때 다시 응답해 주기 위해, ② 네트워크를 떠돌던 지연 패킷이 다음 새 연결에 섞이는 것을 막기 위해 꼭 필요한 안전장치입니다.</p><p>하지만 API 서버가 내부 DB나 Redis로 <b>초당 1,000건씩 새 연결을 열었다 닫았다</b> 하면 60초 동안 60,000개의 소켓이 `TIME_WAIT`로 묶여 가용 임시 포트(기본 약 28,000개)가 순식간에 고갈되고 `EADDRNOTAVAIL` 장애가 터집니다. 정답은 <b>Keep-Alive와 커넥션 풀(Connection Pool) 재사용</b>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: `tcp_tw_recycle` 금지!',
              text: '인터넷 옛 블로그의 `net.ipv4.tcp_tw_recycle=1`은 NAT 뒤 사용자 패킷을 대량 드롭시켜 Linux 4.12에서 완전히 삭제되었습니다. 포트 고갈의 정석 해법은 HTTP Keep-Alive·커넥션 풀·`ip_local_port_range` 확장입니다.'
            },
            changes: [
              { type: 'del', text: '요청마다 TCP 연결/종료 반복 → 초당 500+ TPS에서 포트 고갈' },
              { type: 'add', text: 'HTTP Keep-Alive + DB/HTTP 커넥션 풀로 연결 재사용' }
            ],
            hud: [
              { label: 'Linux TIME_WAIT', value: '60초 고정 (2MSL)', level: 'warn' },
              { label: '기본 임시 포트', value: '32768~60999 (28,232개)', level: 'warn' },
              { label: '정석 해결책', value: 'Keep-Alive · Connection Pool', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 50, w: 355, h: 325, tone: 'red', pulse: 'bad', title: '안티패턴: 매번 새 연결 후 종료', sub: '초당 600 요청 × 60초 = 36,000개', badge: '포트 고갈!', badgeTone: 'red', lines: ['• 가용 임시 포트 28,232개 초과!', '• 커널: "Cannot assign requested address"', '• 3-Way + TLS CPU 비용도 매번 낭비', '• 장애 증상: 간헐적 502 / Timeout', '• `ss -tan | grep TIME-WAIT` 급증'] },
                { id: 'good', x: 435, y: 50, w: 355, h: 325, tone: 'green', pulse: true, title: '정석 해법: 커넥션 풀 & Keep-Alive', sub: '연결 50개로 초당 수만 요청 처리', badge: 'REUSE POOL', badgeTone: 'green', lines: ['• Nginx upstream keepalive 64;', '• DB Pool (HikariCP / pg Pool) 유지', '• TIME_WAIT 소켓 거의 0개 유지', '• 3-Way/TLS 핸드셰이크 비용 제거', '• 필요 시 ip_local_port_range 확장'] }
              ],
              wires: [
                { id: 'fix', d: 'M 379 212 L 435 212', style: 'ok', label: '해결 →', labelX: 407, labelY: 196 }
              ],
              packets: [
                { wire: 'fix', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-3-3-tcp-reliability',
        unit: '3-3',
        title: '시퀀스 번호 · ACK · 슬라이딩 윈도우(흐름 제어) · 재전송(ARQ)',
        subtitle: '불안정한 인터넷 도로 위에서 TCP가 100% 무손실·순서 보장을 이뤄내는 4가지 톱니바퀴',
        tags: [
          { text: '흐름 제어', tone: 'blue' },
          { text: '재전송 ARQ', tone: 'mint' }
        ],
        goals: [
          '바이트 단위 시퀀스 번호(Seq)와 누적 확인응답(Cumulative ACK) 원리 이해',
          '수신자 버퍼 넘침을 막는 슬라이딩 윈도우(rwnd) 흐름 제어 메커니즘 파악',
          '타임아웃 재전송(RTO)과 3중 중복 ACK 기반 빠른 재전송(Fast Retransmit) · SACK 구분'
        ],
        legend: [
          { kind: 'data', label: '파이프라인 데이터 송출' },
          { kind: 'ok', label: '정상 ACK / 윈도우 전진' },
          { kind: 'bad', label: '유실 감지 → 빠른 재전송' }
        ],
        steps: [
          {
            short: 'Seq/ACK & 파이프라이닝',
            badge: '신뢰성 기본',
            badgeTone: 'blue',
            title: '하나 보내고 답장 기다리면 너무 느리니, 창문(Window) 크기만큼 연속 발사합니다',
            body: '<p>패킷 1개 보내고 ACK가 돌아올 때까지 기다리는 방식(Stop-and-Wait)은 대역폭의 1%도 못 씁니다. TCP는 <span class="term">슬라이딩 윈도우(Sliding Window)</span>로 ACK를 기다리지 않고 여러 세그먼트를 연속 발사(Pipelining)합니다.</p><p>각 세그먼트에는 첫 바이트 번호인 <b>Seq</b>가 붙고, 수신자는 "여기까지 빠짐없이 받았으니 다음 번호 주세요!"라는 뜻의 <b>누적 ACK(Cumulative ACK)</b>를 돌려보내며 창문을 오른쪽으로 쓱 밀고(Slide) 전진합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '컨베이어 벨트 비유',
              text: '택배 1상자 보내고 도착 문자 올 때까지 쉬는 게 아니라, 벨트 위에 10상자를 연속으로 올려 보내고 "3번까지 잘 도착!" 문자가 오면 즉시 11~13번 상자를 추가하는 방식입니다.'
            },
            changes: [
              { type: 'add', text: 'Seq = 데이터 스트림의 바이트 오프셋 / ACK = 다음에 기대하는 바이트 번호' },
              { type: 'add', text: '파이프라이닝으로 RTT 대기 시간 중에도 링크 대역폭 가득 채움' }
            ],
            hud: [
              { label: 'Seq 번호', value: '바이트 오프셋 기준', level: 'neutral' },
              { label: 'ACK 의미', value: '다음 기대 바이트 번호', level: 'good' },
              { label: '전송 효율', value: '파이프라이닝으로 수십 배↑', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'win', x: 24, y: 40, w: 766, h: 135, tone: 'blue', title: '송신자 슬라이딩 윈도우 (전송 가능 창문)', sub: 'ACK 수신 완료 영역 → [전송 중(In-Flight) + 즉시 전송 가능] → 대기 영역', badge: 'SLIDING WINDOW', badgeTone: 'blue', lines: ['[1~1000: ACK완료✓] | [1001~2000: 비행중] [2001~3000: 비행중] [3001~4000: 송신가능] | [4001~: 윈도우 밖 대기]'] },
                { id: 'snd', x: 24, y: 215, w: 235, h: 170, tone: 'violet', pulse: true, title: '송신자 (Sender)', sub: '연속 파이프라인 송출', badge: 'PIPELINING', badgeTone: 'violet', lines: ['• Seq=1001 (1000B)', '• Seq=2001 (1000B)', '• ACK 3001 받으면', '  창문이 우측으로 슬라이드!'] },
                { id: 'rcv', x: 555, y: 215, w: 235, h: 170, tone: 'green', pulse: true, title: '수신자 (Receiver)', sub: '순서 재조립 + 누적 ACK', badge: 'CUMULATIVE ACK', badgeTone: 'green', lines: ['• 1001~3000 정상 수신', '• "다음은 3001번 주세요"', '• ACK=3001 회신'] }
              ],
              wires: [
                { id: 'p1', d: 'M 259 265 L 555 265', style: 'normal', label: 'Seq=1001, Seq=2001 연속 발사', labelX: 407, labelY: 250 },
                { id: 'p2', d: 'M 555 335 L 259 335', style: 'ok', label: 'ACK=3001 (윈도우 전진!)', labelX: 407, labelY: 356 }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 3, speed: 0.45 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '흐름 제어 (rwnd)',
            badge: '수신자 보호',
            badgeTone: 'green',
            title: '받는 쪽 앱이 느려서 버퍼가 꽉 차면 `rwnd=0`으로 속도를 멈추게 합니다',
            body: '<p>송신 서버는 초당 10Gbps로 쏠 수 있는데, 수신 스마트폰 앱이 디스크 저장이 느려 커널 수신 버퍼가 가득 찰 수 있습니다. 이를 방지하는 장치가 <span class="term">흐름 제어(Flow Control)</span>입니다.</p><p>수신자는 모든 ACK 헤더에 자기 버퍼의 남은 공간인 <span class="term">수신 윈도우(rwnd, Receive Window)</span> 크기를 적어 보냅니다. 송신자는 항상 <b>비행 중 데이터 ≤ rwnd</b>를 지키며, `rwnd=0`(Zero Window)이 오면 전송을 일시 정지하고 주기적으로 1바이트 탐침(Window Probe)을 보내 빈 공간이 생기길 기다립니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Wireshark에 `TCP ZeroWindow`가 뜬다면?',
              text: '네트워크 회선 문제가 아니라 "수신 측 애플리케이션(DB·백엔드)이 커널 버퍼에서 데이터를 못 퍼갈 만큼 CPU/I/O 병목에 걸렸다"는 확실한 신호입니다.'
            },
            changes: [
              { type: 'add', text: 'ACK 헤더의 Window Size(rwnd)로 송신 속도 실시간 제어' },
              { type: 'add', text: 'Window Scale 옵션으로 64KB 한계를 최대 1GB까지 확장 (고속망 필수)' }
            ],
            hud: [
              { label: '흐름 제어 주체', value: '수신자 (End-to-End)', level: 'good' },
              { label: '핵심 필드', value: 'rwnd (남은 버퍼 크기)', level: 'good' },
              { label: 'ZeroWindow', value: '수신 앱 처리 병목 신호', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'tx', x: 24, y: 112, w: 215, h: 185, tone: 'blue', title: '고속 송신 서버', sub: 'rwnd 확인 후 송출량 제한', badge: 'THROTTLED', badgeTone: 'blue', lines: ['• 10Gbps 송출 가능하지만', '• rwnd=4KB 수신 시 감속', '• rwnd=0 수신 시 전송 중단'] },
                { id: 'buf', x: 305, y: 95, w: 215, h: 220, tone: 'amber', pulse: true, title: '수신 커널 버퍼', sub: '전체 64KB 중 60KB 점유!', badge: 'rwnd = 4KB', badgeTone: 'amber', lines: ['[■■■■■■■■■□] 94% 포화', '• 남은 여유 공간 = 4KB', '• 매 ACK에 rwnd 값 통보', '• 버퍼 넘침(Overflow) 방지'] },
                { id: 'app', x: 588, y: 112, w: 204, h: 185, tone: 'red', title: '느린 수신 앱', sub: '디스크 쓰기 지연 중', badge: 'SLOW READ', badgeTone: 'red', lines: ['• recv() 호출 지연', '• 버퍼 비워지면', '  Window Update 전송'] }
              ],
              wires: [
                { id: 'w1', d: 'M 239 175 L 305 175', style: 'normal', label: '≤ 4KB 송신', labelX: 272, labelY: 160 },
                { id: 'w2', d: 'M 305 245 L 239 245', style: 'warn', label: 'ACK (rwnd=4KB)', labelX: 272, labelY: 266 },
                { id: 'w3', d: 'M 520 205 L 588 205', style: 'bad', label: '느린 읽기', labelX: 554, labelY: 190 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.35 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'bad', count: 1, speed: 0.2 }
              ]
            }
          },
          {
            short: '빠른 재전송 & SACK',
            badge: '유실 복구',
            badgeTone: 'red',
            title: '타임아웃까지 멍하니 기다리지 않고, "중복 ACK 3번"이면 즉시 빠진 패킷을 다시 쏩니다',
            body: '<p>패킷 #2가 중간에서 사라지고 #3, #4, #5가 도착하면 수신자는 빈 구멍을 알리기 위해 매번 <b>"아직 2번 못 받았어요(ACK=2)!"</b>를 반복 회신합니다. 송신자가 같은 번호의 <b>3중 중복 ACK(3 Dup ACKs)</b>를 받으면 긴 타임아웃(RTO)을 기다리지 않고 즉시 #2만 다시 보내는 <span class="term">빠른 재전송(Fast Retransmit)</span>을 실행합니다.</p><p>여기에 현대 TCP는 <span class="term">SACK(Selective ACK)</span> 옵션을 켜서 "2번만 빠졌고 3~5번은 이미 잘 받았으니 2번만 보내!"라고 정확히 콕 집어 불필요한 재전송을 막습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'RTO 타임아웃 vs 빠른 재전송',
              text: '타임아웃(RTO, 보통 최소 200ms~1초+)은 치명적 정지(Stall)를 만들지만, 빠른 재전송은 1 RTT 만에 유실을 메워 체감 끊김을 크게 줄입니다.'
            },
            changes: [
              { type: 'add', text: '3중 중복 ACK 감지 → RTO 대기 없이 즉시 유실 세그먼트 재전송' },
              { type: 'add', text: 'SACK(RFC 2018): 이미 도착한 후속 블록 범위를 명시해 중복 재전송 방지' }
            ],
            paper: '<b>표준 문서:</b> RFC 2018 (SACK) · RFC 5681 (TCP Congestion Control & Fast Retransmit)',
            hud: [
              { label: '타임아웃 (RTO)', value: '200ms~1s+ 정지 (최후수단)', level: 'bad' },
              { label: '빠른 재전송', value: '3 Dup ACK 시 즉시 복구', level: 'good' },
              { label: 'SACK 옵션', value: '빠진 조각만 핀포인트 재전송', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's', x: 24, y: 45, w: 225, h: 335, tone: 'blue', title: '송신자', sub: 'Seq #1~#5 연속 전송', badge: 'FAST RETX', badgeTone: 'blue', lines: ['• #1 성공, #2 중간 유실!', '• #3, #4, #5 전송', '• ACK=2를 3번 중복 수신!', '• RTO 안 기다리고', '  즉시 #2만 재전송(SACK)'] },
                { id: 'loss', x: 325, y: 95, w: 165, h: 95, tone: 'red', pulse: 'bad', title: '패킷 #2 유실 ×', sub: '혼잡 라우터에서 드롭', badge: 'DROPPED', badgeTone: 'red' },
                { id: 'r', x: 560, y: 45, w: 230, h: 335, tone: 'green', pulse: true, title: '수신자 (SACK 활성)', sub: '#3~#5 버퍼링 + #2 요청', badge: '3× DUP ACK', badgeTone: 'green', lines: ['• #1 수신 → ACK=2', '• #3 도착 → ACK=2 (SACK 3)', '• #4 도착 → ACK=2 (SACK 3-4)', '• #5 도착 → ACK=2 (SACK 3-5)', '• 재전송 #2 도착 → ACK=6!'] }
              ],
              wires: [
                { id: 'x1', d: 'M 249 142 L 325 142', style: 'bad', label: '#2 유실', labelX: 287, labelY: 126 },
                { id: 'x2', d: 'M 249 215 L 560 215', style: 'normal', label: '#3, #4, #5 정상 도착', labelX: 404, labelY: 200 },
                { id: 'x3', d: 'M 560 278 L 249 278', style: 'warn', label: '3× Dup ACK (ACK=2 + SACK 3~5)', labelX: 404, labelY: 263 },
                { id: 'x4', d: 'M 249 342 L 560 342', style: 'ok', label: '즉시 #2 재전송 → 복구 완료!', labelX: 404, labelY: 327 }
              ],
              packets: [
                { wire: 'x1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'x2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'x3', kind: 'warn', count: 3, speed: 0.42 },
                { wire: 'x4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-3-4-congestion-bbr',
        unit: '3-4',
        title: '혼잡 제어의 진화: Slow Start · CUBIC → Google BBR(2016)',
        subtitle: '인터넷 도로가 막히지 않게 속도를 조절하는 cwnd 톱니바퀴와 패킷 유실 패러다임을 깬 BBR',
        tags: [
          { text: '혼잡 제어', tone: 'violet' },
          { text: 'Google BBR', tone: 'mint' }
        ],
        goals: [
          '흐름 제어(수신자 버퍼 보호)와 혼잡 제어(중간 인터넷 도로 보호)의 차이 명확화',
          'Slow Start(지수 증가) → Congestion Avoidance(선형 증가) → 유실 시 감속(AIMD/CUBIC) 이해',
          '패킷 유실 대신 병목 대역폭(BtlBw)과 최소 RTT를 측정하는 Google BBR(2016)의 혁신 파악'
        ],
        legend: [
          { kind: 'data', label: 'Slow Start / CUBIC 탐색' },
          { kind: 'bad', label: '패킷 유실 → 급감속' },
          { kind: 'ok', label: 'BBR 최적 파이프 유지' }
        ],
        steps: [
          {
            short: 'Slow Start & AIMD',
            badge: '전통 혼잡 제어',
            badgeTone: 'blue',
            title: '처음엔 조심스럽게 2배씩 올리다(Slow Start), 막히면 속도를 확 줄입니다',
            body: '<p>수신자 버퍼(rwnd)가 아무리 넓어도 중간 인터넷 라우터가 막히면 패킷이 쏟아져 버려집니다. 그래서 송신자는 스스로 <span class="term">혼잡 윈도우(cwnd)</span>를 두고 <b>실제 송출량 = min(rwnd, cwnd)</b>로 제한합니다.</p><p>초기엔 <b>Slow Start</b>(매 RTT마다 cwnd 2배 지수 증가, 현대 초기값 IW=10 MSS)로 도로 용량을 빠르게 탐색하다가, 임계치(`ssthresh`)를 넘으면 조심스럽게 1씩 늘리고(Congestion Avoidance), 패킷 유실이 터지면 cwnd를 확 깎는 <b>AIMD</b>(톱니 모양)를 반복합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '안개 낀 고속도로 비유',
              text: '앞차가 안 보이는 도로에서 일단 조금씩 가속해 보다가(Slow Start), 급브레이크(패킷 유실)를 밟으면 속도를 반으로 줄이고 다시 천천히 올리는 운전법입니다.'
            },
            changes: [
              { type: 'add', text: '실제 전송 상한 = min(수신자 rwnd, 네트워크 cwnd)' },
              { type: 'add', text: 'Slow Start(×2) → Congestion Avoidance(+1) → 유실 시 감속' }
            ],
            paper: '<b>표준 문서:</b> RFC 5681 (TCP Congestion Control) · RFC 6928 (Initial Window = 10)',
            hud: [
              { label: '초기 윈도우(IW10)', value: '10 MSS ≈ 14.6 KB', level: 'good' },
              { label: 'Slow Start', value: '매 RTT ×2 지수 증가', level: 'good' },
              { label: '유실 감지 시', value: 'cwnd 대폭 축소 (톱니)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'cwnd', x: 24, y: 36, w: 500, h: 356, tone: 'neutral', title: '혼잡 윈도우(cwnd) 시간별 변화: Loss-Based (Reno/CUBIC) vs BBR', sub: '전통 방식은 유실(톱니)을 일으켜야 한계를 알지만, BBR은 최적 BDP 부근을 안정 유지합니다',
                  chart: {
                    type: 'equity',
                    series: [
                      { label: 'BBR (최적 대역폭 유지)', color: '#10b981', points: [10, 22, 46, 75, 82, 85, 84, 86, 85, 86, 85, 86] },
                      { label: 'CUBIC / Reno (유실 톱니)', color: '#ef4444', dashed: true, points: [10, 20, 40, 62, 74, 88, 44, 58, 70, 82, 41, 56] }
                    ]
                  }
                },
                { id: 'info', x: 548, y: 36, w: 244, h: 356, tone: 'blue', title: '단계별 cwnd 제어 규칙', sub: 'min(rwnd, cwnd) 적용', badge: 'CONGESTION', badgeTone: 'blue', lines: ['1. Slow Start (IW=10)', '   ACK마다 지수 증가(×2/RTT)', '', '2. Congestion Avoidance', '   ssthresh 도달 후 완만 증가', '', '3. 유실 발생 (Loss)', '   • 3 Dup ACK: Reno ×0.5 /', '     CUBIC ×0.7 (빠른 회복)', '   • RTO 타임아웃: cwnd=1 리셋!', '', '※ 실험실 3번에서 유실률별', '   실효 속도 직접 시뮬레이션!'] }
              ],
              wires: [],
              packets: []
            }
          },
          {
            short: 'Loss-Based의 2가지 함정',
            badge: '버퍼블로트 & 무선유실',
            badgeTone: 'red',
            title: '패킷 유실 = 혼잡이라는 공식은 현대 초고속·무선망에서 완전히 깨졌습니다',
            body: '<p>리눅스 기본 알고리즘인 <b>CUBIC</b>을 포함한 전통 방식은 "패킷이 떨어질 때까지" 계속 가속합니다. 여기엔 치명적 결함이 2가지 있습니다.</p><p>① <b>버퍼블로트(Bufferbloat)</b>: 최신 공유기 버퍼가 너무 커서 패킷이 안 떨어지고 수백 ms씩 줄만 서는 바람에 지연이 폭증합니다.<br/>② <b>무선 패킷 유실 오해</b>: LTE/Wi-Fi에서 전파 간섭으로 1%만 유실돼도 혼잡으로 오해해 속도를 1/10로 깎아 버립니다(Mathis 공식: 처리량 ∝ 1/√p).</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Mathis 공식의 충격 (실험실 3번 확인)',
              text: 'RTT 100ms 환경에서 패킷 유실률이 고작 1%만 생겨도 Loss-Based TCP의 최대 처리량은 1.4 Mbps 수준으로 곤두박질칩니다.'
            },
            changes: [
              { type: 'del', text: '거대 버퍼(Bufferbloat): 유실 전까지 버퍼 가득 채워 지연 폭증' },
              { type: 'del', text: '얕은 버퍼/무선 1% 유실: 대역폭 남아도 처리량 급락' }
            ],
            hud: [
              { label: '버퍼블로트', value: '큐 가득 → RTT 수백 ms↑', level: 'bad' },
              { label: '무선 1% 유실', value: '혼잡 오해 → 속도 폭락', level: 'bad' },
              { label: 'Mathis 한계', value: 'Throughput ∝ MSS/(RTT·√p)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'b1', x: 24, y: 50, w: 355, h: 325, tone: 'red', title: '함정 #1: 버퍼블로트 (깊은 버퍼)', sub: '유실이 안 나니 계속 밀어 넣음', badge: 'LATENCY 폭증', badgeTone: 'red', lines: ['• 라우터 버퍼가 100% 꽉 참', '• 대역폭은 100% 쓰지만', '• 큐잉 지연이 20ms → 400ms 폭증!', '• 게임·화상통화·웹 반응 마비', '• Loss-Based는 유실 전까지 감속 X'] },
                { id: 'b2', x: 435, y: 50, w: 355, h: 325, tone: 'amber', title: '함정 #2: 무선 간섭 유실 (얕은 버퍼)', sub: '혼잡 아닌데 브레이크 급제동', badge: 'THROUGHPUT 급락', badgeTone: 'amber', lines: ['• Wi-Fi / 5G 전파 노이즈로 1% 유실', '• 도로는 텅 비어 있는데도', '• CUBIC/Reno가 "대혼잡!" 오판', '• cwnd를 절반 이하로 반복 삭감', '• 100Mbps 회선에서 2Mbps도 못 씀'] }
              ],
              wires: [
                { id: 'er', d: 'M 379 212 L 435 212', style: 'bad', label: '한계', labelX: 407, labelY: 196 }
              ],
              packets: [
                { wire: 'er', kind: 'bad', count: 1, speed: 0.35 }
              ]
            }
          },
          {
            short: 'Google BBR (2016) 혁신',
            badge: '현대 표준',
            badgeTone: 'green',
            title: 'BBR은 패킷이 떨어지길 기다리지 않고, "최대 대역폭 × 최소 RTT" 지점을 직접 조준합니다',
            body: '<p>2016년 구글이 발표한 <span class="term">BBR(Bottleneck Bandwidth and Round-trip propagation time)</span>은 혼잡 제어의 패러다임을 바꿨습니다. BBR은 패킷 유실 신호에 휘둘리지 않고, 주기적으로 전송 속도를 살짝 올려보며 <b>① 병목 대역폭(BtlBw)</b>과 <b>② 최소 왕복 지연(RTprop)</b>을 실시간 추정합니다.</p><p>그리고 정확히 파이프 부피(<b>BDP = BtlBw × RTprop</b>)만큼만 패이싱(Pacing)해 보내므로 버퍼를 채우지 않아 지연은 낮게 유지하면서, 1~2% 무선 유실 환경에서도 CUBIC 대비 수 배~수십 배 높은 처리량을 냅니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '리눅스 서버 1줄 튜닝',
              text: 'YouTube·Google Cloud·Cloudflare가 전면 적용 중이며, 리눅스 서버에서도 `sysctl -w net.ipv4.tcp_congestion_control=bbr` 한 줄로 바로 활성화할 수 있습니다.'
            },
            changes: [
              { type: 'add', text: '모델 기반 제어: BtlBw(병목 대역폭) & RTprop(최소 지연) 직접 측정' },
              { type: 'add', text: 'Kleinrock 최적점(높은 처리량 + 낮은 큐잉 지연) 동시 달성' }
            ],
            paper: '<b>핵심 논문:</b> Neal Cardwell et al. (2016), <i>BBR: Congestion-Based Congestion Control</i>, ACM Queue Vol. 14 No. 5',
            hud: [
              { label: '제어 기준', value: 'BtlBw × RTprop (모델 기반)', level: 'good' },
              { label: '버퍼 점유', value: '최소화 (저지연 유지)', level: 'good' },
              { label: '유실 내성', value: '무선 1~2% 손실에도 고속', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'st', x: 24, y: 112, w: 185, h: 185, tone: 'blue', title: '1. Startup', sub: '지수 가속으로 BtlBw 탐색', badge: '탐색', badgeTone: 'blue', lines: ['• 대역폭 증가가 멈추면', '• 병목 용량 도달 판단', '• Drain으로 큐 비움'] },
                { id: 'pbw', x: 265, y: 95, w: 245, h: 220, tone: 'green', pulse: true, title: '2. ProbeBW (평시 98%)', sub: 'BtlBw 속도로 일정 페이싱(Pacing)', badge: 'OPTIMAL POINT', badgeTone: 'green', lines: ['• 8주기 중 1번만 1.25× 탐색', '• 다음 0.75×로 큐 즉시 배출', '• 6주기는 1.0× 최적 유지', '• 1% 무선 유실에도 급감속 X'] },
                { id: 'prtt', x: 568, y: 112, w: 222, h: 185, tone: 'violet', title: '3. ProbeRTT (10초마다)', sub: '200ms 동안 최소 RTT 재측정', badge: '지연 보정', badgeTone: 'violet', lines: ['• 일시적으로 cwnd=4 축소', '• 버퍼를 완전히 비워', '  진짜 RTprop 갱신'] }
              ],
              wires: [
                { id: 'g1', d: 'M 209 204 L 265 204', style: 'ok', label: 'Drain', labelX: 237, labelY: 188 },
                { id: 'g2', d: 'M 510 175 L 568 175', style: 'normal', label: '10초 주기', labelX: 539, labelY: 160 },
                { id: 'g3', d: 'M 568 238 L 510 238', style: 'ok', label: 'RTprop 갱신', labelX: 539, labelY: 256 }
              ],
              packets: [
                { wire: 'g1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'g2', kind: 'signal', count: 1, speed: 0.35 },
                { wire: 'g3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
