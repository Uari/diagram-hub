import type { CourseModule } from '@diagram-hub/shared';

export const networkStage6_7: CourseModule[] = [
  {
    id: 'net-m6',
    code: 'Stage 6',
    title: '대규모 트래픽 인프라 네트워킹',
    color: '#4f46e5',
    lessons: [
      {
        id: 'net-6-1-load-balancer',
        unit: '6-1',
        title: 'L4 vs L7 로드밸런서 · 라운드로빈/최소연결 · 헬스체크 장애 격리',
        subtitle: '수만 명의 동시 접속을 여러 백엔드 서버로 나누고 고장 난 서버를 5초 만에 자동 배제하는 관문',
        tags: [
          { text: '로드밸런서', tone: 'blue' },
          { text: '고가용성', tone: 'mint' }
        ],
        goals: [
          'L4 로드밸런서(IP/Port 초고속 패킷 전달)와 L7 로드밸런서(URL/Host/헤더 지능형 분기) 구분',
          '분산 알고리즘(Round-Robin · Least Connections · Consistent Hashing) 선택 기준 이해',
          'Active/Passive 헬스체크와 Graceful Shutdown으로 무중단 배포를 달성하는 원리 파악'
        ],
        legend: [
          { kind: 'data', label: '클라이언트 트래픽' },
          { kind: 'ok', label: '정상 서버 라우팅' },
          { kind: 'bad', label: '장애 서버 자동 격리' }
        ],
        steps: [
          {
            short: 'L4 vs L7 로드밸런서',
            badge: '트래픽 관문',
            badgeTone: 'blue',
            title: 'L4는 봉투(IP/Port)만 보고 초고속 토스, L7은 편지(URL/쿠키)를 열어 보고 똑똑하게 분기합니다',
            body: '<p><span class="term">L4 로드밸런서(AWS NLB · LVS/IPVS)</span>는 암호화된 TLS 패킷을 복호화하지 않고 IP와 포트 번호만 보고 백엔드로 전달합니다. 지연이 마이크로초 단위로 극소이며 초당 수백만 동시 연결을 버팁니다.</p><p>반면 <span class="term">L7 로드밸런서(AWS ALB · Nginx · Envoy)</span>는 직접 TLS를 종료(Offloading)하고 HTTP 요청을 읽어 `/api/*`는 API 서버군으로, `/*`는 정적 웹 서버로 나누거나, A/B 테스트·헤더 인증·Rate Limiting까지 수행합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '대규모 아키텍처의 정석 조합',
              text: '초대형 서비스는 앞단에 L4 LB(Anycast/NLB)를 두어 거대 트래픽을 받고, 그 뒤에 여러 대의 L7 리버스 프록시(Envoy/Nginx)를 수평 확장하는 2단 구조를 씁니다.'
            },
            changes: [
              { type: 'add', text: 'L4 LB: TLS 미해독 · TCP/UDP 전 프로토콜 지원 · 초고속·초저지연' },
              { type: 'add', text: 'L7 LB: TLS 종료 · Path/Host/Cookie 기반 분기 · X-Forwarded-For 원본 IP 전달' }
            ],
            hud: [
              { label: 'L4 기준', value: 'IP · Port (초고속)', level: 'good' },
              { label: 'L7 기준', value: 'Path · Host · Header', level: 'good' },
              { label: '원본 IP 보존', value: 'X-Forwarded-For / PROXY', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'usr', x: 24, y: 120, w: 175, h: 175, tone: 'blue', title: '사용자 트래픽', sub: 'HTTPS :443 유입', badge: 'HTTPS', badgeTone: 'blue', lines: ['• GET /courses', '• POST /api/sync', '• 단일 진입점 접속'] },
                { id: 'lb', x: 268, y: 85, w: 220, h: 245, tone: 'violet', pulse: true, title: 'L7 로드밸런서 / ALB', sub: 'TLS 종료 + 경로 분기 + 헬스체크', badge: 'L7 ROUTING', badgeTone: 'violet', lines: ['• TLS Offloading 수행', '• /* → Web 서버군', '• /api/* → API 서버군', '• 5초마다 /health 검사', '• 실패 노드 자동 제외!'] },
                { id: 'w1', x: 560, y: 36, w: 230, h: 100, tone: 'green', title: 'Web 서버 (SPA)', sub: '정적 파일 응답', badge: 'HEALTHY', badgeTone: 'green' },
                { id: 'a1', x: 560, y: 158, w: 230, h: 100, tone: 'green', pulse: true, title: 'API 서버 #1', sub: '/api/sync 정상 처리 중', badge: 'HEALTHY', badgeTone: 'green' },
                { id: 'a2', x: 560, y: 280, w: 230, h: 105, tone: 'red', faded: true, pulse: 'bad', title: 'API 서버 #2 (장애)', sub: '/health 3회 실패 → 격리', badge: 'DRAINED', badgeTone: 'red' }
              ],
              wires: [
                { id: 'l0', d: 'M 199 207 L 268 207', style: 'normal' },
                { id: 'l1', d: 'M 488 150 C 524 150 524 86 560 86', style: 'ok', label: '/*', labelX: 524, labelY: 104 },
                { id: 'l2', d: 'M 488 207 L 560 207', style: 'ok', label: '/api/*', labelX: 524, labelY: 194 },
                { id: 'l3', d: 'M 488 265 C 524 265 524 332 560 332', style: 'bad', label: '차단 ×', labelX: 524, labelY: 318 }
              ],
              packets: [
                { wire: 'l0', kind: 'data', count: 3, speed: 0.42 },
                { wire: 'l1', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'l2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: '분산 알고리즘 & 헬스체크',
            badge: '균형 배분',
            badgeTone: 'green',
            title: '요청 처리 시간이 제각각이라면 "라운드로빈"보다 "최소 연결(Least Connections)"이 유리합니다',
            body: '<p>가장 단순한 <span class="term">Round-Robin</span>은 서버 1→2→3 순서로 똑같이 돌립니다. 모든 요청이 가볍다면 완벽하지만, AI 추론이나 대용량 리포트처럼 오래 걸리는 요청이 섞이면 특정 서버만 과부하에 빠집니다. 이럴 땐 현재 활성 요청이 가장 적은 서버에 배정하는 <span class="term">Least Connections</span>(또는 응답시간 가중치)가 훨씬 공평합니다.</p><p>또한 무중단 배포 시 서버를 끄기 전에 헬스체크를 실패로 전환하고 기존 처리 중인 요청이 끝날 때까지 기다려 주는 <b>Connection Draining(Graceful Shutdown)</b>을 반드시 적용해야 502 에러가 0건이 됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '헬스체크 함정: DB까지 넣어야 할까?',
              text: '`/health` 엔드포인트에 외부 DB 쿼리를 넣으면 DB가 1초 느려졌을 때 모든 API 서버가 동시에 Unhealthy 판정을 받아 연쇄 전멸(Cascading Failure)할 수 있습니다. Liveness(프로세스 생존)와 Readiness(트래픽 수신 준비)를 분리하세요.'
            },
            changes: [
              { type: 'add', text: 'Round-Robin(균일 요청) vs Least Connections(처리 시간 편차 큰 API/WebSocket)' },
              { type: 'add', text: 'Connection Draining: 종료 전 신규 유입 차단 + 진행 중 요청 정상 완료 대기' }
            ],
            hud: [
              { label: '균일 정적 트래픽', value: 'Round-Robin', level: 'good' },
              { label: '장기/가변 API', value: 'Least Connections', level: 'good' },
              { label: '무중단 배포', value: 'Drain + Graceful Shutdown', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'alg', x: 24, y: 45, w: 350, h: 330, tone: 'blue', title: '대표 분산 알고리즘 3종 비교', sub: '워크로드 특성에 맞춰 선택', badge: 'ALGORITHMS', badgeTone: 'blue', lines: ['1. Round-Robin / Weighted RR', '   • 순서대로 균등 분배 (사양 다르면 가중치)', '   • 빠르고 단순, 정적·균일 API에 최적', '', '2. Least Connections (최소 연결)', '   • 현재 열린 연결 수가 가장 적은 서버 우선', '   • 무거운 AI/DB API · WebSocket에 최적', '', '3. Consistent Hashing (일관 해싱)', '   • 키/IP 해시로 동일 서버 유지 (캐시 적중↑)'] },
                { id: 'drn', x: 435, y: 45, w: 355, h: 330, tone: 'green', pulse: true, title: '무중단 배포: Connection Draining', sub: '서버 재시작 시 502 에러 0건 공식', badge: 'ZERO 502', badgeTone: 'green', lines: ['① 배포 시작 → SIGTERM 수신', '② /readyz = 503 응답 → LB가 신규 유입 중단', '③ 진행 중인 기존 요청 끝까지 정상 응답(30초)', '④ 연결 0개 확인 후 프로세스 우아한 종료', '⑤ 새 버전 컨테이너 /readyz = 200 → 투입!'] }
              ],
              wires: [
                { id: 'd', d: 'M 374 210 L 435 210', style: 'ok', label: '운영 안정성', labelX: 404, labelY: 194 }
              ],
              packets: [
                { wire: 'd', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-6-2-cdn-anycast',
        unit: '6-2',
        title: 'CDN 엣지 캐싱 · Cache-Control · Anycast 라우팅',
        subtitle: '미국 원본 서버까지 태평양을 건너지 않고 서울 동네 엣지 서버에서 5ms 만에 응답하는 마법',
        tags: [
          { text: 'CDN & 캐싱', tone: 'mint' },
          { text: 'Anycast', tone: 'violet' }
        ],
        goals: [
          'CDN(Content Delivery Network)이 캐시 적중(HIT)으로 지연시간과 원본 부하를 90% 줄이는 구조 이해',
          'HTTP `Cache-Control` 핵심 지시자(`max-age`, `s-maxage`, `immutable`, `no-cache`, `ETag`) 완벽 구분',
          '전 세계 300개 도시가 동일한 IP 1개를 공유하는 BGP Anycast 라우팅 원리 파악'
        ],
        legend: [
          { kind: 'ok', label: 'Edge Cache HIT (5ms)' },
          { kind: 'warn', label: 'Cache MISS → 원본 조회' },
          { kind: 'signal', label: 'Anycast 최단 거점 연결' }
        ],
        steps: [
          {
            short: 'CDN 엣지 캐싱 & Cache-Control',
            badge: '5ms 응답',
            badgeTone: 'green',
            title: '해시 파일명 + `immutable` 캐시 조합은 정적 자산 다운로드 지연을 0에 가깝게 만듭니다',
            body: '<p>서울 사용자가 미국 버지니아 서버에서 이미지와 JS를 매번 받으면 왕복 200ms 이상 걸립니다. <span class="term">CDN(Cloudflare · CloudFront)</span>은 서울·도쿄 등 사용자 코앞의 <b>엣지 서버(PoP)</b>에 콘텐츠를 복사해 두고, 다음 요청부터는 원본을 부르지 않고 즉시 응답(<b>Cache HIT</b>)합니다.</p><p>캐시 수명은 HTTP <span class="term">Cache-Control</span> 헤더로 제어합니다. Vite/Webpack이 만든 해시 파일(`app.8f2a1c.js`)에는 `public, max-age=31536000, immutable`(1년 영구 캐시)을 주고, 진입점인 `index.html`에는 `no-cache`(매번 `ETag`로 변경 여부만 확인, 안 바뀌면 `304 Not Modified`)를 주는 것이 프론트엔드 배포의 황금 공식입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '`no-cache` ≠ 캐시 안 함!',
              text: '`no-cache`는 캐시를 저장하되 쓰기 전에 서버에 `ETag`로 최신인지 재검증(304)하라는 뜻입니다. 개인정보처럼 아예 디스크에 저장조차 금지하려면 `no-store`를 써야 합니다.'
            },
            changes: [
              { type: 'add', text: '해시 정적 파일(JS/CSS/이미지): max-age=31536000, immutable (1년 캐시)' },
              { type: 'add', text: 'index.html: no-cache + ETag (변경 시 즉시 새 JS 로드, 미변경 시 304)' },
              { type: 'add', text: 's-maxage & stale-while-revalidate: CDN 엣지 전용 수명 및 백그라운드 갱신' }
            ],
            paper: '<b>표준 문서:</b> RFC 9111 (2022) — HTTP Caching',
            hud: [
              { label: 'Cache HIT 지연', value: '5 ~ 15 ms (서울 PoP)', level: 'good' },
              { label: '원본 트래픽 절감', value: '85 ~ 98% Offload', level: 'good' },
              { label: '민감 개인 API', value: 'Cache-Control: no-store', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'u', x: 24, y: 112, w: 185, h: 185, tone: 'blue', pulse: true, title: '서울 사용자 브라우저', sub: '1. 로컬 브라우저 캐시 확인', badge: 'CLIENT', badgeTone: 'blue', lines: ['• app.8f2a.js 요청', '• 5ms 만에 엣지 응답!', '• 헤더: cf-cache-status: HIT'] },
                { id: 'pop', x: 280, y: 95, w: 235, h: 220, tone: 'green', pulse: true, title: '서울 CDN 엣지 (PoP)', sub: '캐시 적중 시 즉시 반환', badge: 'CACHE HIT!', badgeTone: 'green', lines: ['• HIT: 5ms 내 직접 응답 ✓', '• MISS: 원본에서 1회 가져와', '  s-maxage 동안 엣지 보관', '• 동시 폭주 시 Request Coalescing', '  (원본에 딱 1번만 요청!)'] },
                { id: 'ori', x: 590, y: 112, w: 200, h: 185, tone: 'amber', title: '미국 원본 서버 (Origin)', sub: 'Cache MISS 때만 호출됨', badge: 'ORIGIN', badgeTone: 'amber', lines: ['• 트래픽 95% 감소', '• Egress 대역폭 비용 절약', '• 장애 시 stale 캐시로 방어'] }
              ],
              wires: [
                { id: 'c1', d: 'M 209 175 L 280 175', style: 'normal', label: 'GET 자산', labelX: 244, labelY: 160 },
                { id: 'c2', d: 'M 280 240 L 209 240', style: 'ok', label: 'HIT (5ms)', labelX: 244, labelY: 258 },
                { id: 'c3', d: 'M 515 207 L 590 207', style: 'warn', label: 'MISS 때만', labelX: 552, labelY: 190 }
              ],
              packets: [
                { wire: 'c1', kind: 'data', count: 2, speed: 0.48 },
                { wire: 'c2', kind: 'ok', count: 3, speed: 0.5 },
                { wire: 'c3', kind: 'warn', count: 1, speed: 0.25 }
              ]
            }
          },
          {
            short: 'BGP Anycast 라우팅',
            badge: '글로벌 1개 IP',
            badgeTone: 'violet',
            title: 'Cloudflare `1.1.1.1`은 IP가 딱 1개인데, 왜 서울에서도 미국에서도 5ms로 잡힐까요?',
            body: '<p>보통 IP 주소 1개는 전 세계에서 서버 1곳(Unicast)만 가리킵니다. 하지만 <span class="term">Anycast(애니캐스트)</span>는 서울, 도쿄, 런던, 뉴욕 등 전 세계 300개 데이터센터가 <b>모두 똑같은 IP 프리픽스를 BGP로 동시 광고</b>하는 기법입니다.</p><p>사용자가 `1.1.1.1`로 패킷을 보내면 인터넷 라우터들이 BGP 최단 AS 경로를 따라 자동으로 <b>물리적으로 가장 가까운 엣지 서버</b>로 배달해 줍니다. 만약 서울 PoP에 정전이 나면 서울 BGP 광고만 끊기므로, DNS TTL을 기다릴 필요 없이 수 초 안에 도쿄/오사카 PoP로 자동 우회됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'Unicast vs Anycast 핵심 차이',
              text: 'Unicast는 1:1(한 곳으로만), Broadcast는 1:전체(LAN 전체), Multicast는 1:그룹, Anycast는 1:가장 가까운 1곳(Nearest)으로 배달합니다.'
            },
            changes: [
              { type: 'add', text: '전 세계 다수 PoP가 동일 IP 프리픽스를 BGP로 동시 광고 (Anycast)' },
              { type: 'add', text: '자동 최단 거리 라우팅 + 장애 거점 수 초 내 무중단 우회 + DDoS 분산 흡수' }
            ],
            hud: [
              { label: '대표 사례', value: '1.1.1.1 · 8.8.8.8 · Root DNS', level: 'good' },
              { label: '라우팅 기준', value: 'BGP 최단 경로 자동 선택', level: 'good' },
              { label: '장애 복구', value: 'BGP 철회 → 인근 PoP 우회', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'kr', x: 24, y: 50, w: 195, h: 125, tone: 'blue', title: '서울 사용자', sub: '목적지: 1.1.1.1', badge: 'KR USER', badgeTone: 'blue', lines: ['• BGP 최단: 서울 PoP', '• RTT 3ms 응답!'] },
                { id: 'us', x: 24, y: 240, w: 195, h: 125, tone: 'violet', title: '뉴욕 사용자', sub: '목적지: 똑같은 1.1.1.1!', badge: 'US USER', badgeTone: 'violet', lines: ['• BGP 최단: 뉴욕 PoP', '• RTT 4ms 응답!'] },
                { id: 'bgp', x: 295, y: 125, w: 195, h: 165, tone: 'amber', pulse: true, title: '글로벌 인터넷 BGP', sub: '가장 가까운 광고처로 라우팅', badge: 'ANYCAST', badgeTone: 'amber', lines: ['• 동일 IP 1.1.1.1/24', '• AS-PATH 최단 선택', '• 장애 시 즉시 우회'] },
                { id: 'p1', x: 565, y: 50, w: 225, h: 125, tone: 'green', pulse: true, title: '서울 엣지 PoP (ICN)', sub: '광고 IP: 1.1.1.1', badge: '3ms HIT', badgeTone: 'green', lines: ['• 한국 트래픽 전담 처리'] },
                { id: 'p2', x: 565, y: 240, w: 225, h: 125, tone: 'green', pulse: true, title: '뉴욕 엣지 PoP (EWR)', sub: '광고 IP: 1.1.1.1', badge: '4ms HIT', badgeTone: 'green', lines: ['• 미 동부 트래픽 전담 처리'] }
              ],
              wires: [
                { id: 'a1', d: 'M 219 112 L 295 175', style: 'normal' },
                { id: 'a2', d: 'M 219 302 L 295 240', style: 'normal' },
                { id: 'a3', d: 'M 490 175 L 565 112', style: 'ok', label: '최단(서울)', labelX: 527, labelY: 125 },
                { id: 'a4', d: 'M 490 240 L 565 302', style: 'ok', label: '최단(뉴욕)', labelX: 527, labelY: 290 }
              ],
              packets: [
                { wire: 'a1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'a2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'a3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'a4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-6-3-proxy-realtime',
        unit: '6-3',
        title: '리버스 프록시(Nginx/Caddy) & 실시간 통신(WebSocket · SSE · gRPC)',
        subtitle: '서버 앞단의 만능 비서 리버스 프록시와 채팅·AI 스트리밍·마이크로서비스 통신 3대장',
        tags: [
          { text: 'Nginx / Caddy', tone: 'blue' },
          { text: 'WS · SSE · gRPC', tone: 'violet' }
        ],
        goals: [
          '포워드 프록시(클라이언트 대리)와 리버스 프록시(서버 대리: TLS·압축·라우팅) 차이 이해',
          'WebSocket(양방향 전이중) vs SSE(서버→클라이언트 단방향 스트리밍, AI 토큰 출력) 선택 기준 파악',
          '마이크로서비스 간 초고속 통신 표준 gRPC(HTTP/2 + Protocol Buffers)의 장점 습득'
        ],
        legend: [
          { kind: 'data', label: '클라이언트 요청/스트림' },
          { kind: 'ok', label: '실시간 Push / 양방향 채널' },
          { kind: 'meta', label: '바이너리 Protobuf (gRPC)' }
        ],
        steps: [
          {
            short: '포워드 vs 리버스 프록시',
            badge: 'Nginx / Caddy',
            badgeTone: 'blue',
            title: '리버스 프록시는 Node/Python 앱 앞에서 TLS·압축·정적파일·보안을 대신 떠맡는 방패입니다',
            body: '<p><span class="term">포워드 프록시</span>는 사내 PC 앞에서 클라이언트를 대신해 외부로 나가며(클라이언트 은닉·접속 통제), <span class="term">리버스 프록시(Nginx · Caddy · HAProxy)</span>는 백엔드 서버 앞에서 서버들을 대신해 요청을 받습니다.</p><p>Node.js나 Python 앱을 443 포트에 직접 노출하지 않고 앞단에 Caddy/Nginx를 두면 <b>① 자동 HTTPS(TLS 1.3 · HTTP/3) ② Gzip/Brotli 압축 ③ 정적 파일 초고속 서빙 ④ 느린 클라이언트 버퍼링(Slowloris 방어) ⑤ 포트 은닉</b>을 한 번에 해결합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '대통령 경호실장 비유',
              text: '리버스 프록시는 백엔드 앱(대통령) 앞에서 방문객 신분증 확인(TLS/WAF), 간단한 안내(정적 파일/캐시), 악성 민원 차단(Rate Limit)을 먼저 처리하고 핵심 용건만 내부로 전달합니다.'
            },
            changes: [
              { type: 'add', text: 'Nginx/Caddy 리버스 프록시 → TLS 종료 · Brotli 압축 · 정적 파일 전담' },
              { type: 'add', text: '내부 앱은 127.0.0.1:4000처럼 로컬/프라이빗 망에만 안전하게 격리' }
            ],
            hud: [
              { label: '외부 노출 포트', value: '프록시 :80 / :443만', level: 'good' },
              { label: '백엔드 보호', value: 'Slowloris 방어 + 버퍼링', level: 'good' },
              { label: 'Caddy 강점', value: '자동 HTTPS + HTTP/3 기본', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 24, y: 120, w: 185, h: 175, tone: 'blue', title: '전 세계 브라우저', sub: 'HTTPS (HTTP/2·3)', badge: 'CLIENT', badgeTone: 'blue', lines: ['• 서버 내부 구조를 모름', '• 오직 프록시 :443과 통신'] },
                { id: 'rp', x: 280, y: 85, w: 235, h: 245, tone: 'violet', pulse: true, title: '리버스 프록시 (Caddy/Nginx)', sub: '앞단 만능 방패 + 라우터', badge: 'REVERSE PROXY', badgeTone: 'violet', lines: ['• Let\'s Encrypt 자동 TLS 1.3', '• Gzip / Brotli 응답 압축', '• 정적 파일(/assets) 직접 응답', '• 느린 모바일 요청 버퍼링', '• /api → 내부 :4000 프록시'] },
                { id: 'app', x: 590, y: 112, w: 200, h: 185, tone: 'green', title: '백엔드 API (Node/Go)', sub: '127.0.0.1:4000 (내부 전용)', badge: 'INTERNAL', badgeTone: 'green', lines: ['• 비즈니스 로직에만 집중', '• 외부 직접 접근 차단됨'] }
              ],
              wires: [
                { id: 'p1', d: 'M 209 207 L 280 207', style: 'normal', label: 'HTTPS :443', labelX: 244, labelY: 190 },
                { id: 'p2', d: 'M 515 207 L 590 207', style: 'ok', label: '내부 HTTP', labelX: 552, labelY: 190 }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'p2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'WebSocket vs SSE (AI 스트리밍)',
            badge: '실시간 웹',
            badgeTone: 'green',
            title: '채팅·시세 호가창은 양방향 WebSocket, ChatGPT 토큰 스트리밍은 가벼운 SSE가 정답입니다',
            body: '<p>HTTP는 클라이언트가 물어봐야만 서버가 답합니다. 서버가 먼저 데이터를 밀어주려면 두 가지 표준을 씁니다.</p><p>• <span class="term">WebSocket (ws/wss)</span>: HTTP `Upgrade: websocket` 핸드셰이크 후 <b>전이중 양방향</b> 소켓으로 전환. 채팅·주식 호가창·협업 에디터처럼 양쪽 모두 수시로 쏠 때 최적입니다.<br/>• <span class="term">SSE (Server-Sent Events)</span>: 일반 HTTP 응답(`text/event-stream`)을 열어 두고 <b>서버 → 클라이언트 단방향</b>으로 텍스트를 흘려보냅니다. 프록시 친화적·자동 재연결 내장·HTTP/2 멀티플렉싱 공유 덕분에 LLM 토큰 스트리밍과 실시간 알림의 사실상 표준입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Nginx에서 SSE 스트리밍이 뭉쳐서 한꺼번에 나올 때!',
              text: 'Nginx가 기본적으로 응답을 버퍼링하기 때문입니다. SSE 경로에는 반드시 `proxy_buffering off;`와 `X-Accel-Buffering: no` 헤더를 설정해야 토큰이 글자 단위로 즉시 출력됩니다.'
            },
            changes: [
              { type: 'add', text: 'WebSocket: 양방향 전이중 · 바이너리 지원 (채팅 · 게임 · 협업툴)' },
              { type: 'add', text: 'SSE: 단방향 HTTP 스트림 · 자동 재접속 · 방화벽 친화 (AI 스트리밍 · 알림)' }
            ],
            hud: [
              { label: 'WebSocket', value: '양방향 전이중 (Upgrade)', level: 'good' },
              { label: 'SSE', value: '단방향 HTTP 스트림 (LLM)', level: 'good' },
              { label: 'SSE 프록시 주의', value: 'proxy_buffering off 필수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'ws', x: 24, y: 45, w: 355, h: 330, tone: 'violet', pulse: true, title: 'WebSocket (RFC 6455)', sub: 'HTTP Upgrade(101) → 양방향 파이프', badge: 'FULL-DUPLEX', badgeTone: 'violet', lines: ['• 클라이언트 ↔ 서버 동시 양방향 송수신', '• 텍스트 + 바이너리 프레임 모두 지원', '• 헤더 오버헤드 극소 (2~14 Bytes)', '• 주의: LB에서 Sticky/Redis PubSub 필요', '• 용도: 채팅 · 실시간 호가창 · 멀티플레이'] },
                { id: 'sse', x: 435, y: 45, w: 355, h: 330, tone: 'green', pulse: true, title: 'SSE (Server-Sent Events)', sub: 'Content-Type: text/event-stream', badge: 'SERVER → CLIENT', badgeTone: 'green', lines: ['• 순수 HTTP 위에서 서버가 이벤트 푸시', '• 브라우저 EventSource 자동 재연결 + Last-ID', '• HTTP/2·방화벽·CDN과 100% 매끄럽게 호환', '• 주의: Nginx proxy_buffering off 필수!', '• 용도: ChatGPT 토큰 스트리밍 · 실시간 피드'] }
              ],
              wires: [
                { id: 'c', d: 'M 379 210 L 435 210', style: 'ok', label: '용도 구분', labelX: 407, labelY: 194 }
              ],
              packets: [
                { wire: 'c', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'gRPC (HTTP/2 + Protobuf)',
            badge: 'MSA 초고속 통신',
            badgeTone: 'violet',
            title: '마이크로서비스 내부 통신은 무거운 JSON 대신 바이너리 Protobuf + HTTP/2 기반 gRPC로 날아갑니다',
            body: '<p>주문 서버가 결제·재고·포인트 서버를 초당 수만 번 호출할 때 JSON 텍스트를 매번 문자열로 파싱하면 CPU와 대역폭이 크게 낭비됩니다. 구글이 만든 <span class="term">gRPC</span>는 <b>HTTP/2 멀티플렉싱</b> 위에서 스키마가 강제된 <b>Protocol Buffers(바이너리 직렬화)</b>를 전송합니다.</p><p>JSON 대비 페이로드 크기가 30~70% 작고 파싱이 5~10배 빠르며, `.proto` 계약 파일 하나로 Go·Python·Java·TypeScript 클라이언트 코드를 자동 생성하고 양방향 스트리밍까지 기본 지원합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'REST vs gRPC 실무 황금 분배',
              text: '외부 브라우저/모바일 공개 API는 디버깅이 쉽고 범용적인 REST(JSON)를 쓰고, 내부 백엔드 마이크로서비스 간 초고속 통신에는 gRPC를 쓰는 조합이 가장 강력합니다.'
            },
            changes: [
              { type: 'add', text: 'Protobuf 바이너리 직렬화 → JSON 대비 크기·CPU 파싱 비용 대폭 절감' },
              { type: 'add', text: 'HTTP/2 기반 4가지 패턴(Unary · 서버/클라/양방향 스트리밍) 기본 지원' }
            ],
            hud: [
              { label: '전송 기반', value: 'HTTP/2 (단일 커넥션 멀티)', level: 'good' },
              { label: '직렬화', value: 'Protobuf 바이너리 (강타입)', level: 'good' },
              { label: '주의점', value: 'L4 LB만 쓰면 1대 쏠림 → L7 LB', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'svc1', x: 24, y: 112, w: 215, h: 185, tone: 'blue', pulse: true, title: '주문 서비스 (Go)', sub: '.proto 자동 생성 Stub 호출', badge: 'gRPC CLIENT', badgeTone: 'blue', lines: ['• 일반 함수처럼 원격 호출', '• PayRequest → 바이너리 압축', '• 필드명 대신 숫자 태그(1,2)'] },
                { id: 'pipe', x: 300, y: 100, w: 215, h: 210, tone: 'violet', pulse: true, title: 'HTTP/2 + Envoy (L7 LB)', sub: '요청(스트림) 단위 분산 필수!', badge: 'H2 BINARY', badgeTone: 'violet', lines: ['• JSON 대비 크기 50%↓', '• 단일 TCP 위 수천 RPC 병렬', '• L4 LB는 연결 고정으로 편중', '• L7 LB로 RPC마다 고르게 분산'] },
                { id: 'svc2', x: 580, y: 112, w: 210, h: 185, tone: 'green', title: '결제 서비스 (Java/Py)', sub: '고속 바이너리 디코딩 처리', badge: 'gRPC SERVER', badgeTone: 'green', lines: ['• 언어 달라도 .proto 100% 호환', '• 초저지연 스트리밍 응답'] }
              ],
              wires: [
                { id: 'g1', d: 'M 239 180 L 300 180', style: 'normal', label: 'Protobuf', labelX: 269, labelY: 165 },
                { id: 'g2', d: 'M 515 180 L 580 180', style: 'normal' },
                { id: 'g3', d: 'M 580 235 L 515 235', style: 'ok' },
                { id: 'g4', d: 'M 300 235 L 239 235', style: 'ok', label: '초고속 응답', labelX: 269, labelY: 254 }
              ],
              packets: [
                { wire: 'g1', kind: 'meta', count: 2, speed: 0.5 },
                { wire: 'g2', kind: 'meta', count: 2, speed: 0.5 },
                { wire: 'g3', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 'g4', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-6-4-pool-timeout',
        unit: '6-4',
        title: '백엔드 커넥션 풀 · TCP Keep-Alive · 타임아웃 튜닝 실전',
        subtitle: '타임아웃 설정 하나 빼먹어 전체 서비스가 도미노처럼 멈추는 장애를 막는 3대 생존 규칙',
        tags: [
          { text: '커넥션 풀', tone: 'blue' },
          { text: '타임아웃 튜닝', tone: 'sand' }
        ],
        goals: [
          'Connect Timeout · Read/Socket Timeout · Idle Keep-Alive Timeout의 정확한 구분과 연쇄 타임아웃 설계',
          '클라이언트와 서버 간 Keep-Alive 타임아웃 경합(Race Condition)이 502 에러를 부르는 원리 파악',
          'TCP Keep-Alive로 중간 방화벽이 몰래 끊은 유령(Half-Open) 연결을 탐지하는 방법 습득'
        ],
        legend: [
          { kind: 'ok', label: '풀 재사용 / 정상 타임아웃' },
          { kind: 'warn', label: 'Keep-Alive 경합 주의' },
          { kind: 'bad', label: '무한 대기 → 스레드 고갈' }
        ],
        steps: [
          {
            short: '3대 타임아웃 & 무한 대기 금지',
            badge: '생존 수칙 #1',
            badgeTone: 'red',
            title: '외부 API 호출에 타임아웃이 없으면, 상대 서버 장애 1건이 내 스레드 전부를 마비시킵니다',
            body: '<p>네트워크 호출에는 반드시 2가지 타임아웃을 분리해 걸어야 합니다.<br/>① <span class="term">Connect Timeout (1~3초)</span>: TCP 3-Way 연결 자체가 안 맺어질 때 빠르게 포기<br/>② <span class="term">Read/Socket Timeout (3~15초)</span>: 연결은 됐는데 응답이 안 올 때 끊고 탈출</p><p>또한 `LB(60s) > API(30s) > DB/외부API(5s)`처럼 <b>바깥쪽 타임아웃이 안쪽보다 반드시 더 길어야</b> 합니다. 안쪽이 더 길면 사용자는 이미 504 에러를 봤는데 뒤에서는 끝난 요청이 DB 자원을 계속 태우는 유령 작업이 쌓입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '커넥션 풀 크기 공식 (HikariCP 권장)',
              text: 'DB 커넥션 풀을 500개로 늘린다고 빨라지지 않고 오히려 DB 컨텍스트 스위칭으로 느려집니다. 실무 기준은 보통 `코어 수 × 2 + 디스크 수` 주변(예: 10~30개)에서 부하 테스트로 최적화합니다.'
            },
            changes: [
              { type: 'add', text: '모든 네트워크 클라이언트에 Connect + Read Timeout 필수 명시 (기본값 무한 금지)' },
              { type: 'add', text: '계층별 타임아웃 예산: 외부 Gateway > 백엔드 API > 하위 DB/외부 호출' }
            ],
            hud: [
              { label: 'Connect Timeout', value: '1 ~ 3초 (빠른 실패)', level: 'good' },
              { label: 'Read Timeout', value: '업무별 3 ~ 15초', level: 'good' },
              { label: '타임아웃 미설정', value: '스레드 풀 고갈 → 전사 다운', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'gw', x: 24, y: 112, w: 195, h: 185, tone: 'blue', title: 'L7 Gateway / ALB', sub: '전체 타임아웃: 30초', badge: '30s BUDGET', badgeTone: 'blue', lines: ['• 가장 넉넉한 상한', '• 하위 완료 후 깔끔 응답'] },
                { id: 'api', x: 292, y: 100, w: 225, h: 210, tone: 'green', pulse: true, title: '백엔드 API + 커넥션 풀', sub: '요청 예산: 10초 · Pool 20개', badge: '10s BUDGET', badgeTone: 'green', lines: ['• Connect Timeout: 2초', '• Read Timeout: 5초', '• 실패 시 지수 백오프 재시도', '  (멱등 API + Jitter 필수)', '• Pool 대기 타임아웃: 3초'] },
                { id: 'db', x: 588, y: 112, w: 204, h: 185, tone: 'violet', title: 'DB / 외부 결제 API', sub: '쿼리 타임아웃: 5초', badge: '5s LIMIT', badgeTone: 'violet', lines: ['• statement_timeout=5000ms', '• 슬로우 쿼리 1건이', '  풀 전체를 잠그지 못하게 차단'] }
              ],
              wires: [
                { id: 't1', d: 'M 219 204 L 292 204', style: 'normal', label: '30s >', labelX: 255, labelY: 188 },
                { id: 't2', d: 'M 517 204 L 588 204', style: 'ok', label: '10s > 5s', labelX: 552, labelY: 188 }
              ],
              packets: [
                { wire: 't1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 't2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'Keep-Alive 경합 & 502 해결',
            badge: '현업 단골 502',
            badgeTone: 'amber',
            title: '간헐적 502 Bad Gateway의 1순위 범인: "앞단 LB보다 백엔드가 먼저 연결을 닫는 경합"',
            body: '<p>AWS ALB의 기본 Idle Timeout은 60초인데, Node.js 기본 `keepAliveTimeout`은 <b>5초</b>입니다. 4.999초에 ALB가 "아직 살아 있네!" 하고 기존 풀 연결로 요청을 쏘는 바로 그 0.001초에 Node.js가 FIN을 보내 연결을 닫아 버리면, ALB는 즉시 <b>502 Bad Gateway</b>를 뿜습니다.</p><p>해결 공식은 단 하나입니다: <b>백엔드 Keep-Alive Timeout을 앞단 LB/프록시보다 항상 더 길게</b> 설정하세요(예: ALB 60s → Node.js 65s). 또한 NAT/방화벽이 조용히 끊은 유령 연결을 감지하려면 <b>TCP Keep-Alive</b> 패킷 주기를 방화벽 만료 시간보다 짧게 둡니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '꼭 기억할 부등호 공식',
              text: '`Backend Keep-Alive (65s) > Reverse Proxy / ALB Idle Timeout (60s)`! 앞단이 먼저 우아하게 연결을 정리하게 만들면 Keep-Alive 경합 502가 완전히 사라집니다.'
            },
            changes: [
              { type: 'del', text: 'ALB(60s) > Node.js(5s): 동시 전송·종료 경합 → 간헐적 502 폭발' },
              { type: 'add', text: 'Node.js keepAliveTimeout(65s) > ALB(60s) + headersTimeout(66s)로 완전 해결' }
            ],
            hud: [
              { label: 'ALB Idle Timeout', value: '60초 (앞단이 먼저 닫음)', level: 'good' },
              { label: '백엔드 Keep-Alive', value: '65초 (항상 더 길게!)', level: 'good' },
              { label: '유령 연결 감지', value: 'TCP Keep-Alive (예: 60s)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 45, w: 355, h: 330, tone: 'red', pulse: 'bad', title: '장애 상황: LB(60s) > 앱(5s)', sub: '5초 경계에서 요청과 FIN이 정면충돌!', badge: '간헐적 502!', badgeTone: 'red', lines: ['• 4.999s: LB가 재사용 연결로 요청 발사', '• 5.000s: Node.js가 유휴 타임아웃으로 FIN!', '• 앱이 RST 응답 → LB가 사용자에게 502 반환', '• 로그는 깨끗한데 502만 뜨는 전형적 미스터리'] },
                { id: 'ok', x: 435, y: 45, w: 355, h: 330, tone: 'green', pulse: true, title: '정석 해결: 앱(65s) > LB(60s)', sub: '앞단 LB가 60초에 먼저 깔끔하게 종료', badge: '502 ZERO!', badgeTone: 'green', lines: ['• Node.js: server.keepAliveTimeout = 65000', '• Node.js: server.headersTimeout = 66000', '• 60초 경과 시 LB가 먼저 안전하게 FIN 전송', '• LB는 닫힌 연결로 절대 요청을 안 보냄', '• 방화벽 유령 연결은 TCP Keep-Alive로 탐지'] }
              ],
              wires: [
                { id: 'r', d: 'M 379 210 L 435 210', style: 'ok', label: '65s > 60s', labelX: 407, labelY: 194 }
              ],
              packets: [
                { wire: 'r', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'net-m7',
    code: 'Stage 7',
    title: '실전 장애 디버깅 & 패킷 분석',
    color: '#dc2626',
    lessons: [
      {
        id: 'net-7-1-cli-toolkit',
        unit: '7-1',
        title: '4대 필수 진단 CLI: `dig` · `curl -v` · `ss` · `mtr` 실전 해석',
        subtitle: '"사이트가 안 열려요!" 장애 신고를 받자마자 60초 안에 계층별 원인을 좁히는 프로의 도구함',
        tags: [
          { text: '진단 CLI', tone: 'blue' },
          { text: '트러블슈팅', tone: 'sand' }
        ],
        goals: [
          'L3(mtr) → DNS(dig) → L4 소켓(ss) → L7 HTTP/TLS(curl -v) 순서의 체계적 장애 격리법 습득',
          '`curl -w` 타이밍 지표로 DNS·TCP·TLS·TTFB 중 어느 구간이 느린지 1초 만에 판독',
          '`ss -tanp`로 LISTEN 포트, ESTABLISHED, CLOSE_WAIT, TIME_WAIT 이상 징후 확인'
        ],
        legend: [
          { kind: 'signal', label: 'DNS / 경로 진단' },
          { kind: 'data', label: '소켓 / HTTP 분석' },
          { kind: 'ok', label: '병목 구간 특정 완료' }
        ],
        steps: [
          {
            short: '계층별 4대 CLI 격리',
            badge: '60초 진단 루틴',
            badgeTone: 'blue',
            title: '추측하지 말고 계층 순서대로 4개 명령어만 치면 범인이 즉시 자백합니다',
            body: '<p>장애가 나면 코드를 열어보기 전에 <b>계층별 4대 CLI</b>로 1분 안에 범위를 좁혀야 합니다.<br/>① <b>`dig +trace domain`</b>: DNS가 올바른 IP와 TTL을 돌려주는가?<br/>② <b>`mtr -rwzbc 20 ip`</b>: ping + traceroute 결합 도구. 어느 홉에서 유실/지연이 시작되는가?<br/>③ <b>`ss -tulpn` / `ss -s`</b>: 서버 포트가 진짜 LISTEN 중인가? `TIME_WAIT`/`CLOSE_WAIT`가 폭증했는가?<br/>④ <b>`curl -vI https://...`</b>: TLS 인증서, SNI, ALPN(h2), HTTP 응답 헤더와 상태코드 전체 출력!</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '`netstat` 대신 `ss`를 쓰세요',
              text: '오래된 `netstat`은 `/proc/net`을 읽어 연결이 수만 개일 때 서버를 느리게 만듭니다. 현대 리눅스의 `ss`(Socket Statistics)는 커널 Netlink로 100배 빠르게 소켓 상태를 뽑아냅니다.'
            },
            changes: [
              { type: 'add', text: 'dig (DNS) → mtr (L3 경로/유실) → ss (L4 소켓) → curl -v (TLS/L7)' },
              { type: 'add', text: 'mtr 판독 주의: 중간 홉 1곳만 유실이고 최종 목적지 0%면 ICMP 제한일 뿐 정상!' }
            ],
            hud: [
              { label: 'DNS 점검', value: 'dig @1.1.1.1 +short', level: 'good' },
              { label: '경로/유실', value: 'mtr -rwzbc 20 host', level: 'good' },
              { label: '소켓 점검', value: 'ss -tanp / ss -s', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c1', x: 24, y: 105, w: 175, h: 195, tone: 'blue', pulse: true, title: '1. dig (DNS)', sub: '도메인 → IP 정상?', badge: 'DNS CHECK', badgeTone: 'blue', lines: ['• A/AAAA 레코드 확인', '• 남은 TTL 초 확인', '• NXDOMAIN / SERVFAIL', '  즉시 판별'] },
                { id: 'c2', x: 222, y: 105, w: 175, h: 195, tone: 'amber', title: '2. mtr (L3 경로)', sub: '어느 홉에서 느리나?', badge: 'HOP LOSS', badgeTone: 'amber', lines: ['• 홉별 Loss% + Avg RTT', '• 특정 홉부터 끝까지', '  유실 지속 시 진짜 장애'] },
                { id: 'c3', x: 420, y: 105, w: 175, h: 195, tone: 'violet', title: '3. ss (L4 소켓)', sub: '포트 & 큐 상태 확인', badge: 'SOCKET', badgeTone: 'violet', lines: ['• LISTEN 0.0.0.0 vs 127.0', '• Recv-Q / Send-Q 적체', '• CLOSE_WAIT 누수 확인'] },
                { id: 'c4', x: 618, y: 105, w: 175, h: 195, tone: 'green', pulse: true, title: '4. curl -v (L7)', sub: 'TLS · 헤더 · 타이밍', badge: 'HTTP / TLS', badgeTone: 'green', lines: ['• TLS 1.3 인증서 만료일', '• HTTP/2 협상 여부', '• 301 루프 / 502 / CORS'] }
              ],
              wires: [
                { id: 'w1', d: 'M 199 202 L 222 202', style: 'normal' },
                { id: 'w2', d: 'M 397 202 L 420 202', style: 'normal' },
                { id: 'w3', d: 'M 595 202 L 618 202', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'signal', count: 1, speed: 0.45 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: 'curl -w 구간별 타이밍 해부',
            badge: 'TTFB 분석',
            badgeTone: 'green',
            title: '"API가 2초나 걸려요!" — DNS · TCP · TLS · 서버처리(TTFB) 중 범인을 밀리초로 가릅니다',
            body: '<p>응답이 2,100ms 걸렸을 때 네트워크 탓인지 DB 쿼리 탓인지 싸울 필요가 없습니다. `curl -o /dev/null -s -w`로 4개 타임스탬프를 찍으면 1초 만에 결판이 납니다.</p><p>• `time_namelookup`이 1,500ms → <b>DNS 리졸버 지연</b><br/>• `time_connect − namelookup`이 300ms → <b>물리 거리(RTT) 또는 TCP 재전송</b><br/>• `time_appconnect − connect`가 400ms → <b>TLS 핸드셰이크/인증서 문제</b><br/>• `time_starttransfer(TTFB) − appconnect`가 1,900ms → <b>네트워크 무죄! 백엔드 앱/DB 슬로우 쿼리가 범인!</b></p>',
            callout: {
              tone: 'insight',
              icon: '#',
              title: '면접·실무 최강 한 줄 명령어',
              text: '`curl -o /dev/null -s -w "dns:%{time_namelookup} tcp:%{time_connect} tls:%{time_appconnect} ttfb:%{time_starttransfer} total:%{time_total}\\n" https://...`'
            },
            changes: [
              { type: 'add', text: 'DNS · TCP · TLS · TTFB · Total 5구간 정밀 계측으로 네트워크 vs 앱 병목 즉시 분리' },
              { type: 'add', text: '브라우저 DevTools Network 탭의 Waterfall 그래프도 동일한 5구간 표시' }
            ],
            hud: [
              { label: 'DNS + TCP + TLS', value: '45 ms (네트워크 정상)', level: 'good' },
              { label: 'Server Wait (TTFB)', value: '1,850 ms (백엔드 병목!)', level: 'bad' },
              { label: 'Content Download', value: '15 ms (정상)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'bar', x: 24, y: 36, w: 766, h: 195, tone: 'neutral', title: 'curl -w 구간별 응답 시간 분해 (예시: 총 1,910ms — DB 슬로우 쿼리 진단)', sub: '네트워크(DNS+TCP+TLS)는 45ms로 완벽하지만 서버 처리(TTFB)가 1,850ms를 차지합니다',
                  chart: {
                    type: 'bars',
                    items: [
                      { label: 'DNS 조회', value: 12, color: '#3b82f6' },
                      { label: 'TCP 연결', value: 15, color: '#06b6d4' },
                      { label: 'TLS 1.3', value: 18, color: '#8b5cf6' },
                      { label: '서버처리(TTFB)', value: 1850, color: '#ef4444' },
                      { label: '본문수신', value: 15, color: '#10b981' }
                    ]
                  }
                },
                { id: 'diag', x: 24, y: 258, w: 766, h: 132, tone: 'green', title: '구간별 즉시 액션 가이드', sub: '병목이 잡힌 구간만 정밀 타격합니다', badge: 'ACTION PLAN', badgeTone: 'green', lines: ['• DNS 높음 → DNS 캐싱/리졸버 점검 | • TCP/TLS 높음 → CDN/Keep-Alive/HTTP3 도입', '• TTFB 높음 → 백엔드 APM · DB 인덱스/EXPLAIN · 외부 API 호출 병목 점검 (네트워크 무죄!)'] }
              ],
              wires: [],
              packets: []
            }
          }
        ]
      },
      {
        id: 'net-7-2-tcpdump-wireshark',
        unit: '7-2',
        title: '`tcpdump` / Wireshark 패킷 캡처로 재전송·RST 원인 찾기',
        subtitle: '로그가 거짓말을 할 때도 결코 거짓말하지 않는 최후의 진실: 와이어 위 생 패킷(pcap) 판독',
        tags: [
          { text: 'tcpdump', tone: 'blue' },
          { text: 'Wireshark', tone: 'violet' }
        ],
        goals: [
          '운영 서버에서 안전하게 필터링해 `.pcap`을 뜨는 `tcpdump` 실전 명령어 패턴 습득',
          'Wireshark에서 가장 치명적인 3대 빨간/검은 줄(`Retransmission` · `RST` · `ZeroWindow`) 해석',
          'RST(강제 끊김)가 서버·방화벽·클라이언트 중 누구 손에서 나왔는지 TTL로 추적하는 기법 이해'
        ],
        legend: [
          { kind: 'data', label: '정상 캡처 패킷' },
          { kind: 'bad', label: 'TCP RST / Retransmission' },
          { kind: 'ok', label: '근본 원인 특정' }
        ],
        steps: [
          {
            short: 'tcpdump 실전 캡처 공식',
            badge: '패킷 블랙박스',
            badgeTone: 'blue',
            title: '운영 서버에서 필터 없이 `tcpdump`를 켜면 디스크가 터집니다 — BPF 필터로 정확히 도려내세요',
            body: '<p>애플리케이션 로그에 "Connection reset by peer"만 찍혀 원인이 오리무중일 때 최후의 블랙박스가 <span class="term">tcpdump</span>와 <span class="term">Wireshark</span>입니다.</p><p>서버에서 `tcpdump -i any -nn -s 0 -w trace.pcap "host 10.0.1.5 and port 443"`로 필요한 호스트·포트만 <b>BPF 커널 필터</b>로 가볍게 떠서 내 PC의 Wireshark로 열어 분석합니다. `-nn`(DNS 역조회 꺼서 부하 방지)과 `-c 5000`(패킷 수 상한)을 습관화하세요.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '현업 필수 tcpdump 3대 스니펫',
              text: '① RST만 감시: `tcpdump -nn "tcp[tcpflags] & tcp-rst != 0"` ② DNS 감시: `tcpdump -nn port 53` ③ 링버퍼 캡처(디스크 보호): `-C 100 -W 5` (100MB 파일 5개 순환)'
            },
            changes: [
              { type: 'add', text: '-nn(이름해석 OFF) + BPF 필터 + -w trace.pcap으로 안전 캡처' },
              { type: 'add', text: 'Wireshark 필터: tcp.analysis.flags / tcp.flags.reset==1 / tls.handshake' }
            ],
            hud: [
              { label: '안전 플래그', value: '-nn -c 5000 (부하 방지)', level: 'good' },
              { label: 'Wireshark 단축', value: 'Follow → TCP Stream', level: 'good' },
              { label: '암호화 복호화', value: 'SSLKEYLOGFILE (로컬 디버깅)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'nic', x: 24, y: 112, w: 195, h: 185, tone: 'blue', title: '서버 NIC (eth0)', sub: '초당 수만 패킷 통과 중', badge: 'LIVE TRAFFIC', badgeTone: 'blue', lines: ['• 정상/장애 패킷 혼재', '• 원본 트래픽 영향 0%'] },
                { id: 'bpf', x: 292, y: 100, w: 225, h: 210, tone: 'amber', pulse: true, title: 'tcpdump + BPF 필터', sub: 'host X and port 443만 추출', badge: 'CAPTURE .PCAP', badgeTone: 'amber', lines: ['• -nn: DNS 조회 비활성', '• -w out.pcap: 원본 저장', '• -C 100 -W 5: 용량 안전장치', '• 커널 레벨 초경량 필터링'] },
                { id: 'ws', x: 588, y: 112, w: 204, h: 185, tone: 'violet', pulse: true, title: 'Wireshark 정밀 분석', sub: 'Expert Info & Flow Graph', badge: 'INSPECT', badgeTone: 'violet', lines: ['• 검은 줄: Retransmission', '• 빨간 줄: TCP RST', '• Flow Graph로 시간순 시각화'] }
              ],
              wires: [
                { id: 'p1', d: 'M 219 204 L 292 204', style: 'normal', label: 'BPF 필터', labelX: 255, labelY: 188 },
                { id: 'p2', d: 'M 517 204 L 588 204', style: 'ok', label: 'trace.pcap', labelX: 552, labelY: 188 }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'p2', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '재전송 · RST · ZeroWindow 판독',
            badge: '3대 위험 신호',
            badgeTone: 'red',
            title: 'Wireshark의 빨간/검은 경고 3개만 읽을 줄 알아도 웬만한 네트워크 미스터리는 끝납니다',
            body: '<p>Wireshark에서 `tcp.analysis.flags || tcp.flags.reset == 1` 필터를 걸면 다음 3대 범인이 바로 드러납니다.<br/>① <b>TCP Retransmission (검은 줄)</b>: 패킷 유실 발생. 간격이 0.2s→0.4s→0.8s→1.6s로 2배씩 늘어나면 <b>RTO 지수 백오프</b>(방화벽 드롭·MTU 블랙홀·회선 단절).<br/>② <b>TCP RST (빨간 줄)</b>: FIN 없이 강제 절단! 닫힌 포트 접속, Keep-Alive 경합, 또는 <b>중간 방화벽의 세션 강제 차단</b>(직전 정상 패킷과 IP TTL이 갑자기 다르면 100% 중간 장비가 보낸 가짜 RST!).<br/>③ <b>TCP ZeroWindow</b>: 수신 앱 CPU/디스크 병목으로 버퍼 포화.</p>',
            callout: {
              tone: 'insight',
              icon: '!',
              title: '프로의 비밀 무기: RST 패킷의 IP TTL 비교',
              text: '방금까지 서버 패킷의 TTL이 `54`였는데 갑자기 날아온 RST 패킷의 TTL이 `61`이라면? 서버가 끊은 게 아니라 중간 방화벽/IPS가 세션을 강제 사살했다는 결정적 스모킹 건입니다!'
            },
            changes: [
              { type: 'add', text: 'Retransmission 지수 증가(0.2→0.4→0.8s) = 회선 유실/드롭' },
              { type: 'add', text: 'RST 패킷 TTL 급변 = 중간 방화벽/DPI 강제 차단 입증' },
              { type: 'add', text: 'ZeroWindow = 네트워크 무죄, 수신 측 앱 처리 지연 확정' }
            ],
            hud: [
              { label: 'Retransmission', value: '패킷 유실 · 드롭 신호', level: 'bad' },
              { label: 'RST + TTL 급변', value: '중간 방화벽 강제 차단!', level: 'bad' },
              { label: 'ZeroWindow', value: '수신 앱 버퍼 고갈', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 45, w: 235, h: 330, tone: 'amber', title: '신호 #1: Retransmission', sub: '검은 배경 + 빨간 글씨', badge: 'PACKET LOSS', badgeTone: 'amber', lines: ['• 3 Dup ACK → Fast Retx', '  (일시적 국소 유실)', '', '• 0.2s→0.4s→0.8s→1.6s', '  (RTO 타임아웃 지수 증가)', '', '→ 원인: 회선 혼잡, 방화벽', '  조용한 Drop, MTU 블랙홀'] },
                { id: 's2', x: 292, y: 45, w: 235, h: 330, tone: 'red', pulse: 'bad', title: '신호 #2: TCP RST (Reset)', sub: '진한 빨간 줄 — 즉시 절단', badge: 'RESET BY PEER', badgeTone: 'red', lines: ['• 우아한 FIN 없이 강제 종료', '', '• TTL 동일 → 서버 앱 크래시,', '  닫힌 포트, Keep-Alive 경합', '', '• TTL 급변! (54 → 61)', '→ 중간 방화벽/NAT가', '  강제로 양쪽에 RST 주입!'] },
                { id: 's3', x: 560, y: 45, w: 230, h: 330, tone: 'violet', title: '신호 #3: ZeroWindow', sub: 'Win=0 → 전송 일시정지', badge: 'APP STALL', badgeTone: 'violet', lines: ['• 수신자 버퍼가 100% 꽉 참', '', '• 송신자가 Keep-Alive Probe로', '  "빈자리 생겼나요?" 반복 질의', '', '→ 원인: 네트워크가 아니라', '  수신 측 서버의 GC 정지,', '  디스크 I/O 또는 DB 락!'] }
              ],
              wires: [],
              packets: []
            }
          }
        ]
      },
      {
        id: 'net-7-3-common-outages',
        unit: '7-3',
        title: '현업 단골 장애 3종: MTU 블랙홀 · DNS 캐시 지연 · 연결 풀 고갈',
        subtitle: '주니어와 시니어를 가르는 가장 악명 높은 프로덕션 네트워크 장애 3가지 패턴과 즉효 해법',
        tags: [
          { text: '장애 패턴 3종', tone: 'sand' },
          { text: '실전 대응', tone: 'blue' }
        ],
        goals: [
          '작은 ping은 되는데 HTTPS/큰 파일만 멈추는 MTU 블랙홀의 원인과 MSS Clamping 해결법 이해',
          '클라우드/K8s 환경의 DNS 캐시 지연·`ndots:5` 폭증·Negative Caching 장애 대응법 파악',
          'DB/HTTP 커넥션 풀 고갈(Pool Exhaustion)이 서비스 전체를 멈추는 메커니즘과 방어책 습득'
        ],
        legend: [
          { kind: 'bad', label: '장애 발생 지점' },
          { kind: 'warn', label: '연쇄 지연/적체' },
          { kind: 'ok', label: '근본 해결 적용' }
        ],
        steps: [
          {
            short: '장애 #1: MTU 블랙홀',
            badge: 'ping은 되는데 웹이 멈춤',
            badgeTone: 'red',
            title: '"ping도 되고 SSH 접속도 되는데, 파일 목록이나 TLS 인증서만 받으면 멈춰요!"',
            body: '<p>VPN이나 클라우드 터널(VXLAN/WireGuard) 구간은 실제 MTU가 1420~1450B로 좁아집니다. 작은 패킷(ping 64B, TCP SYN 60B)은 통과하지만, 1500B짜리 TLS 인증서나 JSON 응답은 통과하지 못합니다.</p><p>이때 중간 방화벽이 보안을 이유로 <b>모든 ICMP를 일괄 차단</b>해 버리면 송신자는 "패킷을 줄여야 한다"는 통보(ICMP Type 3 Code 4)를 못 받고 1500B만 영원히 재전송하다 타임아웃됩니다(<span class="term">MTU 블랙홀</span>). 해결책은 ① ICMP Fragmentation Needed 허용, ② 게이트웨이에서 TCP SYN의 MSS 값을 강제로 낮추는 <b>TCP MSS Clamping</b> 적용입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '10초 만에 MTU 블랙홀 확인하는 명령어',
              text: '`ping -M do -s 1472 목적지IP` (Windows는 `ping -f -l 1472 IP`)로 1500B(1472+28) 비분할 핑을 쏴서 실패하고, `-s 1372`로 줄였을 때 성공하면 100% MTU 블랙홀입니다!'
            },
            changes: [
              { type: 'del', text: '방화벽의 무분별한 ICMP 전면 차단 → PMTUD 동작 불능' },
              { type: 'add', text: 'ICMP Fragmentation Needed 허용 + 라우터 TCP MSS Clamping(예: 1380)' }
            ],
            hud: [
              { label: '특징 증상', value: 'ping/SYN OK, 큰 응답 멈춤', level: 'bad' },
              { label: '진단 명령', value: 'ping -M do -s 1472 host', level: 'good' },
              { label: '즉효 해법', value: 'ICMP 허용 + MSS Clamping', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 's', x: 24, y: 112, w: 195, h: 185, tone: 'blue', title: '웹 서버 (MTU 1500)', sub: 'TLS 인증서 1500B 송출', badge: 'DF=1', badgeTone: 'blue', lines: ['• 60B SYN: 통과 ✓', '• 1500B 응답: 계속 유실!', '• 0.2→0.4→0.8s 무한 재전송'] },
                { id: 'fw', x: 292, y: 95, w: 225, h: 220, tone: 'red', pulse: 'bad', title: '터널(MTU 1420) + 방화벽', sub: 'ICMP 차단으로 PMTUD 마비!', badge: 'BLACK HOLE!', badgeTone: 'red', lines: ['• 1500B 초과 → 패킷 드롭', '• ICMP 3/4 알림 생성했으나', '  방화벽이 ICMP까지 차단 ×', '• 해법: MSS Clamping=1380!'] },
                { id: 'c', x: 588, y: 112, w: 204, h: 185, tone: 'green', title: '클라이언트 (해결 후)', sub: 'MSS 1380 협상 완료', badge: 'FIXED ✓', badgeTone: 'green', lines: ['• 1420B 이하 패킷만 왕래', '• TLS·대용량 응답 쾌속 통과'] }
              ],
              wires: [
                { id: 'b1', d: 'M 219 175 L 292 175', style: 'bad', label: '1500B 드롭', labelX: 255, labelY: 160 },
                { id: 'b2', d: 'M 292 245 L 219 245', style: 'bad', label: 'ICMP 차단 ×', labelX: 255, labelY: 265 },
                { id: 'b3', d: 'M 517 205 L 588 205', style: 'ok', label: 'Clamping 후 OK', labelX: 552, labelY: 188 }
              ],
              packets: [
                { wire: 'b1', kind: 'bad', count: 2, speed: 0.35 },
                { wire: 'b3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '장애 #2: DNS 캐시·JVM·K8s 함정',
            badge: '새 서버 못 찾음',
            badgeTone: 'amber',
            title: 'AWS RDS Failover가 끝났는데 내 백엔드만 1시간째 죽은 구 DB IP를 두드리는 이유',
            body: '<p>클라우드 관리형 DB(RDS/Aurora)는 장애 시 새 IP로 자동 전환하고 DNS 레코드를 5초 TTL로 바꿉니다. 그런데 일부 런타임(구형 JVM, Nginx 정적 `proxy_pass`)은 <b>최초 기동 시 DNS IP를 영구 캐싱</b>해 버려, 장애 조치 후에도 죽은 IP로 계속 요청하다 서비스가 뻗습니다.</p><p>또한 Kubernetes에서는 기본 `ndots:5` 설정 때문에 외부 도메인 1개를 찾을 때 내부 검색 도메인을 4번 헛질의해 CoreDNS 부하와 5초 지연(conntrack 레이스)을 유발하는 사고가 매우 잦습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Nginx 변수 트릭 & NodeLocal DNSCache',
              text: 'Nginx에서 동적 클라우드 업스트림 IP를 갱신하려면 `resolver`를 지정하고 `proxy_pass`에 변수를 쓰거나 리로드해야 합니다. K8s는 `NodeLocal DNSCache` + `single-request-reopen`이 필수입니다.'
            },
            changes: [
              { type: 'del', text: '앱/프록시의 영구 DNS IP 캐싱 → 클라우드 Failover 시 장애 장기화' },
              { type: 'add', text: 'TTL 존중 DNS 재조회 설정(JVM networkaddress.cache.ttl=30) + 로컬 DNS 캐시' }
            ],
            hud: [
              { label: 'RDS Failover', value: 'DNS TTL 5~60s 준수 필수', level: 'warn' },
              { label: 'K8s DNS 폭주', value: 'ndots:5 → NodeLocal 캐시', level: 'good' },
              { label: 'Nginx 주의', value: '기동 시 1회만 DNS 해석 기본', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'app', x: 24, y: 112, w: 205, h: 185, tone: 'amber', pulse: true, title: '백엔드 / Nginx', sub: '구 IP(10.0.1.10) 영구 기억!', badge: 'STALE CACHE', badgeTone: 'amber', lines: ['• DNS 재조회 안 함', '• 죽은 구 DB만 계속 호출', '• 해법: TTL=30s 재조회 활성'] },
                { id: 'dns', x: 298, y: 45, w: 220, h: 120, tone: 'blue', title: '클라우드 DNS (TTL 5s)', sub: 'db.prod → 신규 10.0.2.20', badge: 'UPDATED', badgeTone: 'blue', lines: ['• 이미 새 IP로 갱신 완료!'] },
                { id: 'old', x: 585, y: 45, w: 205, h: 120, tone: 'red', faded: true, pulse: 'bad', title: '구 Primary DB (다운)', sub: '10.0.1.10 (응답 불가)', badge: 'DEAD', badgeTone: 'red' },
                { id: 'new', x: 585, y: 245, w: 205, h: 125, tone: 'green', pulse: true, title: '신규 Primary DB (정상)', sub: '10.0.2.20 (대기 중)', badge: 'ACTIVE', badgeTone: 'green', lines: ['• TTL 재조회 켜면 즉시 복구!'] }
              ],
              wires: [
                { id: 'd1', d: 'M 229 165 L 585 105', style: 'bad', label: '구 IP 고집 ×', labelX: 400, labelY: 190 },
                { id: 'd2', d: 'M 229 245 L 585 307', style: 'ok', label: 'TTL 재조회 후 새 DB 연결 ✓', labelX: 407, labelY: 295 }
              ],
              packets: [
                { wire: 'd1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'd2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '장애 #3: 커넥션 풀 고갈 도미노',
            badge: '연쇄 전멸',
            badgeTone: 'red',
            title: '느린 쿼리 1개가 커넥션 풀 20개를 다 잠그면, 건강한 로그인 API까지 통째로 504로 죽습니다',
            body: '<p><span class="term">커넥션 풀 고갈(Connection Pool Exhaustion)</span>은 현업 최다 대형 장애 패턴입니다. 통계 페이지의 무거운 DB 쿼리 하나가 10초씩 걸리기 시작하면, 동시 요청 20건이 순식간에 풀의 DB 연결 20개를 모두 점유합니다.</p><p>그러면 0.005초 만에 끝나야 할 로그인·결제 API까지 빈 커넥션을 기다리다 타임아웃으로 전멸합니다. 이를 막으려면 <b>① 쿼리/락 타임아웃 강제 ② 무거운 읽기/배치용 Read Replica 풀 분리(Bulkhead 격리) ③ 서킷 브레이커로 장애 엔드포인트 빠른 차단</b>이 필수입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '격벽 패턴(Bulkhead Pattern)',
              text: '타이타닉 호 이후 선박의 배 밑창을 여러 방으로 막아 둔 것처럼, 핵심 결제 풀과 무거운 통계/배치 풀을 분리해야 한쪽 구멍이 서비스 전체를 침몰시키지 않습니다.'
            },
            changes: [
              { type: 'del', text: '단일 풀 공유 + 슬로우 쿼리 방치 → 전체 API 도미노 마비' },
              { type: 'add', text: 'Bulkhead 풀 분리(실시간 vs 배치) + 쿼리 타임아웃 + 서킷 브레이커' }
            ],
            hud: [
              { label: '고갈 증상', value: 'Pool active 20/20 · wait 급증', level: 'bad' },
              { label: '1차 응급처치', value: '슬로우 쿼리 Kill + 타임아웃', level: 'warn' },
              { label: '근본 설계', value: 'Bulkhead 격리 + Read Replica', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'fast', x: 24, y: 50, w: 195, h: 125, tone: 'green', title: '핵심 결제/로그인 API', sub: '평소 5ms 초고속', badge: 'CRITICAL', badgeTone: 'green', lines: ['• 전용 Pool A (20개)', '• 통계 장애에도 무영향!'] },
                { id: 'slow', x: 24, y: 240, w: 195, h: 125, tone: 'red', pulse: 'bad', title: '무거운 통계 리포트 API', sub: '10초 슬로우 쿼리 발생!', badge: 'SLOW QUERY', badgeTone: 'red', lines: ['• 격리된 Pool B (5개)', '• 초과 시 즉시 503 거절'] },
                { id: 'bh', x: 295, y: 80, w: 225, h: 250, tone: 'violet', pulse: true, title: 'Bulkhead 격벽 + 타임아웃', sub: '커넥션 풀 용도별 완전 분리', badge: 'ISOLATION', badgeTone: 'violet', lines: ['• Pool A → Primary DB', '  (statement_timeout 3s)', '• Pool B → Read Replica', '  (장애 전파 원천 차단!)', '• Circuit Breaker 자동 개방'] },
                { id: 'db1', x: 590, y: 50, w: 200, h: 125, tone: 'green', pulse: true, title: 'Primary DB (정상)', sub: '결제/로그인 100% 생존', badge: 'PROTECTED', badgeTone: 'green' },
                { id: 'db2', x: 590, y: 240, w: 200, h: 125, tone: 'amber', title: 'Read Replica (통계용)', sub: '부하 격리 수용', badge: 'ISOLATED', badgeTone: 'amber' }
              ],
              wires: [
                { id: 'p1', d: 'M 219 112 L 295 155', style: 'ok' },
                { id: 'p2', d: 'M 219 302 L 295 260', style: 'bad' },
                { id: 'p3', d: 'M 520 155 L 590 112', style: 'ok', label: '전용 Pool A', labelX: 555, labelY: 120 },
                { id: 'p4', d: 'M 520 260 L 590 302', style: 'warn', label: '격리 Pool B', labelX: 555, labelY: 292 }
              ],
              packets: [
                { wire: 'p1', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'p2', kind: 'bad', count: 1, speed: 0.25 },
                { wire: 'p3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'p4', kind: 'warn', count: 1, speed: 0.3 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-7-4-full-packet-journey',
        unit: '7-4',
        title: '실전 총정리: 내 브라우저 → Cloudflare/DNS → Oracle Cloud Caddy → API 전체 패킷 추적',
        subtitle: '주소창에 URL을 치고 엔터를 누른 0.08초 동안 Stage 0~7의 모든 기술이 협연하는 대서사시',
        tags: [
          { text: '코스 총정리', tone: 'mint' },
          { text: 'End-to-End', tone: 'violet' }
        ],
        goals: [
          'URL 입력부터 화면 렌더링까지 L1→L2→L3→L4→TLS→L7 전 계층 패킷 여정을 한눈에 통합',
          'ARP · NAT · BGP · DNS · TCP/QUIC · TLS 1.3 · 리버스 프록시 · 백엔드 API의 연결 고리 완성',
          '어느 구간에서 장애가 터져도 즉시 계층과 진단 도구를 떠올리는 마스터 멘탈 모델 정립'
        ],
        legend: [
          { kind: 'signal', label: '1단계: ARP · DNS · 핸드셰이크' },
          { kind: 'data', label: '2단계: 암호화 HTTPS 요청' },
          { kind: 'ok', label: '3단계: 프록시 분기 & 응답 렌더링' }
        ],
        steps: [
          {
            short: '1막: 내 집 LAN → DNS 조회',
            badge: '0 ~ 15ms',
            badgeTone: 'blue',
            title: '엔터를 누르자마자 브라우저는 DNS로 IP를 찾고, ARP와 공유기 NAT를 거쳐 인터넷으로 탈출합니다',
            body: '<p>지금 보고 계신 이 웹 앱의 URL을 입력하고 엔터를 누른 순간을 1밀리초 단위로 추적해 봅시다.<br/>① <b>DNS 조회 (Stage 4-1)</b>: 브라우저·OS 캐시 미스 시 `1.1.1.1` 리졸버(Anycast 최단 서울 PoP)에 UDP :53(또는 DoH)로 질의해 목적지 공인 IP `138.2.122.211`을 획득합니다.<br/>② <b>L2 ARP & 캡슐화 (Stage 1-2)</b>: 외부 IP이므로 기본 게이트웨이(집 공유기) MAC을 ARP로 찾아 이더넷 프레임에 씌웁니다.<br/>③ <b>공유기 NAT/PAT (Stage 2-2)</b>: 사설 IP `192.168.0.5:54120`을 집 공인 IP:임시포트로 변환해 ISP 광랜으로 송출합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'Stage 0~2 복습 포인트',
              text: '이 짧은 15ms 안에 패킷 교환, 캡슐화, MAC/ARP, CIDR 서브넷 판별, 공유기 PAT 변환, DNS 계층 조회가 단 하나의 오차도 없이 맞물려 돌아갑니다.'
            },
            changes: [
              { type: 'add', text: 'DNS 리졸버(Anycast 1.1.1.1) → 서버 공인 IP 138.2.122.211 확보' },
              { type: 'add', text: 'ARP로 공유기 MAC 조회 → NAT/PAT로 공인 IP 변환 후 ISP 진출' }
            ],
            hud: [
              { label: '경과 시간', value: '0 ~ 15 ms', level: 'good' },
              { label: '활성 계층', value: 'L7(DNS) · L3(NAT) · L2(ARP)', level: 'good' },
              { label: '목적지 IP', value: '138.2.122.211 확정', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'br', x: 24, y: 105, w: 185, h: 195, tone: 'blue', pulse: true, title: '내 브라우저 (PC)', sub: '192.168.0.5 :54120', badge: 'ENTER!', badgeTone: 'blue', lines: ['1. URL 파싱 (HTTPS :443)', '2. DNS 캐시 확인', '3. ARP → 공유기 MAC', '4. 캡슐화 완료'] },
                { id: 'nat', x: 268, y: 105, w: 195, h: 195, tone: 'amber', pulse: true, title: '집 공유기 (NAT)', sub: '사설→공인 IP/Port 치환', badge: 'NAT + Wi-Fi', badgeTone: 'amber', lines: ['• 802.11 → Ethernet', '• PAT 테이블 기록', '• ISP 코어로 패킷 전달'] },
                { id: 'dns', x: 525, y: 40, w: 265, h: 125, tone: 'violet', title: 'Cloudflare DNS (1.1.1.1)', sub: 'Anycast 서울 PoP (3ms)', badge: 'A RECORD', badgeTone: 'violet', lines: ['• 응답: 138.2.122.211 (TTL 300)'] },
                { id: 'bgp', x: 525, y: 205, w: 265, h: 145, tone: 'green', title: 'ISP → BGP 글로벌 라우팅', sub: 'AS4766 → AS31898 (Oracle Cloud)', badge: 'HOP BY HOP', badgeTone: 'green', lines: ['• 홉마다 MAC 교체, IP 유지', '• TTL 1씩 차감하며 최단 경로 이동'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 202 L 268 202', style: 'normal', label: 'LAN', labelX: 238, labelY: 186 },
                { id: 'w2', d: 'M 463 165 L 525 102', style: 'warn', label: 'DNS', labelX: 492, labelY: 118 },
                { id: 'w3', d: 'M 463 235 L 525 277', style: 'ok', label: 'BGP 진출', labelX: 494, labelY: 278 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '2막: TCP/QUIC + TLS 1.3 보안 터널',
            badge: '15 ~ 45ms',
            badgeTone: 'violet',
            title: 'BGP를 타고 도착한 패킷이 Oracle Cloud 방화벽을 통과해 1~2 RTT 만에 암호 터널을 엽니다',
            body: '<p>패킷이 한국 ISP에서 Oracle Cloud(AS31898) 데이터센터에 도착하면:<br/>① <b>L4 클라우드 방화벽 (Stage 5-4)</b>: Security List가 `:443`(TCP/UDP) 인바운드만 허용하고 나머지 포트는 모두 차단합니다.<br/>② <b>TCP 3-Way + TLS 1.3 (또는 HTTP/3 QUIC 1-RTT, Stage 3-2 · 5-2)</b>: Caddy가 Let\'s Encrypt 인증서 체인과 ECDHE KeyShare로 단 1-RTT 만에 AES-256-GCM 암호화 터널을 열고, ALPN으로 `h2`/`h3`를 협상합니다.<br/>③ <b>혼잡 제어 (Stage 3-4)</b>: 커널이 IW10 + BBR/CUBIC으로 최적 속도를 조절합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '재방문 시 더 빠른 이유',
              text: '한 번 방문한 뒤에는 DNS 캐시 적중 + HTTP/2·3 커넥션 Keep-Alive 재사용(또는 QUIC 0-RTT) 덕분에 이 2막 전체가 0ms로 생략됩니다.'
            },
            changes: [
              { type: 'add', text: '방화벽 :443 통과 → TCP+TLS 1.3(2-RTT) 또는 QUIC(1-RTT) 보안 세션 확립' },
              { type: 'add', text: 'Let\'s Encrypt PKI 체인 검증 완료 → 주소창 자물쇠 점등' }
            ],
            hud: [
              { label: '경과 시간', value: '15 ~ 45 ms', level: 'good' },
              { label: '암호화', value: 'TLS 1.3 + AES-256-GCM', level: 'good' },
              { label: '전송 프로토콜', value: 'HTTP/2 (h2) / HTTP/3 (h3)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cli', x: 24, y: 105, w: 205, h: 195, tone: 'blue', pulse: true, title: '브라우저 (TLS 1.3)', sub: 'ISRG Root X1 체인 검증', badge: 'PFS + H2/H3', badgeTone: 'blue', lines: ['• SNI로 도메인 지정', '• ECDHE 세션키 합의', '• 멀티플렉싱 스트림 개통'] },
                { id: 'sg', x: 298, y: 120, w: 185, h: 165, tone: 'amber', title: 'OCI 방화벽 (L4)', sub: 'TCP/UDP :443 허용', badge: 'ALLOW :443', badgeTone: 'amber', lines: ['• :22 / :5432 외부 차단', '• Stateful 응답 자동 허용'] },
                { id: 'cad', x: 552, y: 95, w: 240, h: 215, tone: 'green', pulse: true, title: 'Oracle Cloud Caddy', sub: '자동 TLS 1.3 + HTTP/3 종료', badge: 'TLS TERMINATE', badgeTone: 'green', lines: ['• Let\'s Encrypt 90일 자동갱신', '• AES-GCM 복호화 수행', '• BBR 혼잡 제어로 고속 송출', '• 다음 3막: 내부 L7 라우팅!'] }
              ],
              wires: [
                { id: 't1', d: 'M 229 175 L 298 175', style: 'normal', label: 'ClientHello', labelX: 263, labelY: 160 },
                { id: 't2', d: 'M 483 175 L 552 175', style: 'normal' },
                { id: 't3', d: 'M 552 238 L 483 238', style: 'ok' },
                { id: 't4', d: 'M 298 238 L 229 238', style: 'ok', label: 'Cert + AES터널', labelX: 263, labelY: 256 }
              ],
              packets: [
                { wire: 't1', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 't2', kind: 'signal', count: 2, speed: 0.42 },
                { wire: 't3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 't4', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          },
          {
            short: '3막: Caddy L7 분기 → API → 렌더링 완료!',
            badge: '45 ~ 80ms 완주',
            badgeTone: 'green',
            title: 'Caddy가 정적 웹과 API를 갈라 보내고, Brotli 압축 JSON이 0.08초 만에 화면을 그립니다',
            body: '<p>마지막 3막! 복호화된 HTTP 요청을 받은 <b>Caddy 리버스 프록시 (Stage 6-3)</b>가 경로를 분기합니다.<br/>① `/*` 정적 파일 요청 → Nginx SPA 컨테이너가 해시 JS/CSS를 `Cache-Control: immutable` + Brotli 압축으로 즉시 반환합니다.<br/>② `/api/sync` 요청 → 백엔드 Node/Express 컨테이너(내부 도커 네트워크)가 쿠키/JWT 인증과 CORS 정책을 검증한 뒤, 커넥션 풀로 DB를 조회해 `200 OK` JSON을 돌려줍니다.</p><p>축하합니다! 이제 여러분은 <b>"URL 엔터 이후 벌어지는 모든 패킷의 여정"</b>을 L1 물리 신호부터 L7 인프라·패킷 디버깅까지 스스로 설계하고 고칠 수 있는 네트워크 마스터가 되었습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실전 마스터 완주 미션',
              text: '지금 바로 상단 "네트워크 실험실"에서 ① CIDR 서브넷 분할 ② HTTP/1.1·2·3 RTT 시뮬레이터 ③ TCP cwnd·패킷 유실률(CUBIC vs BBR) 처리량 계산기를 직접 돌려보며 감각을 완성하세요!'
            },
            changes: [
              { type: 'add', text: 'Caddy L7 라우팅: /* → Web SPA(캐시) / /api/* → 내부 API 컨테이너' },
              { type: 'add', text: 'HTTP/2·3 멀티플렉싱 + Brotli 압축으로 80ms 이내 화면 렌더링 완주!' }
            ],
            hud: [
              { label: '총 소요 시간', value: '~80 ms (초고속 완주)', level: 'good' },
              { label: '보안/성능', value: 'TLS 1.3 · H2/H3 · CORS', level: 'good' },
              { label: '코스 달성', value: '8모듈 · 32유닛 완주!', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'cad', x: 24, y: 105, w: 205, h: 195, tone: 'violet', pulse: true, title: 'Caddy 리버스 프록시', sub: 'L7 경로 분기 + 압축', badge: 'L7 GATEWAY', badgeTone: 'violet', lines: ['• X-Forwarded-For 부착', '• Brotli / Gzip 압축', '• 내부 Docker Bridge 전달'] },
                { id: 'web', x: 300, y: 42, w: 215, h: 125, tone: 'blue', title: 'Web 컨테이너 (Nginx)', sub: '/* → React SPA 정적 서빙', badge: 'CACHE HIT', badgeTone: 'blue', lines: ['• immutable 해시 JS/CSS', '• 304 / 200 초고속 응답'] },
                { id: 'api', x: 300, y: 235, w: 215, h: 135, tone: 'green', pulse: true, title: 'API 컨테이너 (:4000)', sub: '/api/* → 인증 + DB 조회', badge: 'KEEP-ALIVE', badgeTone: 'green', lines: ['• HttpOnly 쿠키/CORS 검증', '• 커넥션 풀로 DB 조회', '• 200 OK JSON 반환'] },
                { id: 'done', x: 585, y: 105, w: 205, h: 195, tone: 'green', pulse: true, title: '브라우저 화면 완성!', sub: 'Stage 0~7 전체 협연 성공', badge: '80ms DONE!', badgeTone: 'green', lines: ['• 멀티플렉싱 병렬 수신', '• React 다이어그램 렌더링', '• 전 계층 마스터 완료 ✓'] }
              ],
              wires: [
                { id: 'f1', d: 'M 229 165 L 300 105', style: 'normal', label: '/*', labelX: 264, labelY: 120 },
                { id: 'f2', d: 'M 229 240 L 300 302', style: 'ok', label: '/api/*', labelX: 264, labelY: 290 },
                { id: 'f3', d: 'M 515 105 L 585 165', style: 'ok' },
                { id: 'f4', d: 'M 515 302 L 585 240', style: 'ok', label: '200 JSON', labelX: 550, labelY: 290 }
              ],
              packets: [
                { wire: 'f1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'f2', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'f3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'f4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  }
];
