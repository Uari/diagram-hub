import type { CourseModule } from '@diagram-hub/shared';

export const networkStage4_5: CourseModule[] = [
  {
    id: 'net-m4',
    code: 'Stage 4',
    title: 'DNS와 웹 프로토콜 진화(L7)',
    color: '#059669',
    lessons: [
      {
        id: 'net-4-1-dns',
        unit: '4-1',
        title: 'DNS 재귀 조회(Root → TLD → 권한) · 레코드(A/CNAME/TXT) · TTL 캐싱',
        subtitle: '도메인 이름을 치면 전 세계 계층형 전화번호부가 0.02초 만에 IP 주소를 찾아내는 여정',
        tags: [
          { text: 'DNS', tone: 'blue' },
          { text: '캐싱 & TTL', tone: 'mint' }
        ],
        goals: [
          '로컬 캐시 → 재귀 리졸버 → Root → TLD → 권한(Authoritative) 네임서버 조회 흐름 완벽 이해',
          '핵심 레코드(A · AAAA · CNAME · MX · TXT · NS)의 실무 용도 구분',
          'TTL(Time To Live)과 서버 이전 시 발생하는 DNS 캐시 전파 지연 관리법 습득'
        ],
        legend: [
          { kind: 'signal', label: 'DNS 질의 (UDP :53)' },
          { kind: 'ok', label: 'IP 응답 / 캐시 적중' },
          { kind: 'meta', label: '위임(Referral) 안내' }
        ],
        steps: [
          {
            short: '재귀 vs 반복 조회',
            badge: '계층형 검색',
            badgeTone: 'blue',
            title: '리졸버(1.1.1.1 / 8.8.8.8)가 나를 대신해 Root → TLD → 권한 서버를 뛰어다닙니다',
            body: '<p>브라우저에 `api.example.com`을 입력하면 OS는 먼저 브라우저 캐시, OS 캐시, `/etc/hosts`를 확인합니다. 없으면 통신사나 Cloudflare(`1.1.1.1`) 같은 <span class="term">재귀 리졸버(Recursive Resolver)</span>에게 질의를 보냅니다.</p><p>리졸버는 캐시에 없을 때 <b>① Root(.) 서버</b>("`.com`은 저기 TLD에 물어봐") → <b>② TLD(`.com`) 서버</b>("`example.com`은 Cloudflare 권한 서버에 물어봐") → <b>③ 권한 네임서버</b>("IP는 `138.2.122.211`이야!") 순으로 <b>반복 조회(Iterative Query)</b>를 끝내고 최종 답만 내 PC에 전해 줍니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '도서관 사서 비유',
              text: '나(클라이언트)는 사서(리졸버)에게 책 제목만 던지고 기다립니다(재귀). 사서가 층별 안내판(Root) → 문학 코너(TLD) → 담당 서가(권한 서버)를 뛰어다니며 찾아다 주는 구조입니다(반복).'
            },
            changes: [
              { type: 'add', text: '클라이언트 ↔ 리졸버 = 재귀 질의 / 리졸버 ↔ Root·TLD·권한 = 반복 질의' },
              { type: 'add', text: '전 세계 Root 서버는 논리 13개(A~M), 물리적으로는 Anycast로 수천 대 분산' }
            ],
            paper: '<b>표준 문서:</b> RFC 1035 (1987) — Domain Names: Implementation and Specification',
            hud: [
              { label: '기본 전송', value: 'UDP :53 (대용량 TCP :53)', level: 'neutral' },
              { label: '암호화 DNS', value: 'DoH (HTTPS) / DoT (TLS)', level: 'good' },
              { label: '캐시 적중 시', value: '0~5ms 즉시 응답', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pc', x: 24, y: 125, w: 175, h: 170, tone: 'blue', pulse: true, title: '내 브라우저 / OS', sub: '1. 로컬 캐시 확인', badge: 'STUB', badgeTone: 'blue', lines: ['• api.example.com?', '• 미스 시 리졸버 호출', '• 최종 IP 수신 후 접속'] },
                { id: 'res', x: 268, y: 115, w: 205, h: 190, tone: 'violet', pulse: true, title: '재귀 리졸버', sub: '1.1.1.1 / 8.8.8.8 / ISP', badge: 'RECURSIVE', badgeTone: 'violet', lines: ['• 대신 끝까지 조회 수행', '• ① Root → ② TLD → ③ Auth', '• 결과를 TTL 동안 캐싱', '• 다음 사용자는 1ms 적중'] },
                { id: 'root', x: 550, y: 34, w: 240, h: 98, tone: 'sand', title: '① Root 네임서버 (.)', sub: '".com은 TLD 서버로 가세요"', badge: 'A~M ROOT', badgeTone: 'amber' },
                { id: 'tld', x: 550, y: 158, w: 240, h: 98, tone: 'amber', title: '② TLD 네임서버 (.com)', sub: '"example.com 권한 NS 주소"', badge: '.COM TLD', badgeTone: 'amber' },
                { id: 'auth', x: 550, y: 282, w: 240, h: 108, tone: 'green', pulse: true, title: '③ 권한 네임서버 (Auth)', sub: 'A: 138.2.122.211 (TTL 300)', badge: '정답 보유!', badgeTone: 'green' }
              ],
              wires: [
                { id: 'q0', d: 'M 199 185 L 268 185', style: 'normal', label: '질의', labelX: 233, labelY: 170 },
                { id: 'q1', d: 'M 268 240 L 199 240', style: 'ok', label: 'IP 응답', labelX: 233, labelY: 258 },
                { id: 'r1', d: 'M 473 155 L 550 83', style: 'normal', label: '1. .com?', labelX: 508, labelY: 100 },
                { id: 'r2', d: 'M 473 207 L 550 207', style: 'warn', label: '2. NS?', labelX: 511, labelY: 194 },
                { id: 'r3', d: 'M 473 260 L 550 335', style: 'ok', label: '3. IP!', labelX: 508, labelY: 315 }
              ],
              packets: [
                { wire: 'q0', kind: 'signal', count: 1, speed: 0.42 },
                { wire: 'r1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'r2', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'r3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'q1', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '핵심 DNS 레코드 5종',
            badge: '실무 설정',
            badgeTone: 'green',
            title: 'A · AAAA · CNAME · MX · TXT 레코드만 알면 도메인 설정 99%가 끝납니다',
            body: '<p>권한 네임서버(Cloudflare, Route 53 등)에는 도메인별 <span class="term">리소스 레코드(RR)</span>가 저장됩니다. 실무에서 매일 다루는 핵심 5종은 다음과 같습니다.</p><p>• <b>A / AAAA</b>: 도메인 → IPv4 / IPv6 주소 직접 매핑<br/>• <b>CNAME</b>: 별칭(Alias) — `www.site.com` → `site.pages.dev`처럼 다른 도메인으로 연결 (단, 루트 도메인 `@`에는 표준상 불가 → ALIAS/CNAME Flattening 사용)<br/>• <b>MX</b>: 이메일 수신 서버 지정 / <b>TXT</b>: 도메인 소유권 인증 · SPF/DKIM 메일 보안 · Let\'s Encrypt 인증</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'CNAME 체인이 길어지면 첫 연결이 느려집니다',
              text: 'CNAME은 리졸버가 한 번 더 DNS 조회를 하게 만듭니다. A → B → C처럼 3단 CNAME을 걸면 첫 접속 RTT가 계속 누적되므로 최소한으로 유지하세요.'
            },
            changes: [
              { type: 'add', text: 'A(IPv4) · AAAA(IPv6) · CNAME(도메인 별칭) · NS(권한 위임)' },
              { type: 'add', text: 'MX(메일 서버) · TXT(SPF/DKIM/DMARC 및 도메인 소유권 검증)' }
            ],
            hud: [
              { label: 'IPv4 / IPv6', value: 'A / AAAA 레코드', level: 'good' },
              { label: '별칭 연결', value: 'CNAME (루트는 ALIAS)', level: 'neutral' },
              { label: '보안/인증', value: 'TXT (SPF · ACME)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'rec1', x: 24, y: 40, w: 235, h: 155, tone: 'blue', title: 'A & AAAA 레코드', sub: '가장 기본적인 IP 직결 매핑', badge: 'IP MAPPING', badgeTone: 'blue', lines: ['• A: api.hub.io → 138.2.122.211', '• AAAA: → 2606:4700::1', '• 여러 IP 등록 시 Round-Robin'] },
                { id: 'rec2', x: 290, y: 40, w: 235, h: 155, tone: 'violet', title: 'CNAME (별칭)', sub: '다른 도메인 이름을 가리킴', badge: 'ALIAS', badgeTone: 'violet', lines: ['• www.hub.io → hub.cdn.net', '• CDN IP가 바뀌어도 자동 추종', '• 루트(@)엔 Cloudflare Flattening'] },
                { id: 'rec3', x: 556, y: 40, w: 235, h: 155, tone: 'green', title: 'NS (Name Server)', sub: '도메인 관리 권한 위임', badge: 'AUTHORITY', badgeTone: 'green', lines: ['• hub.io → ns1.cloudflare.com', '• TLD가 이 NS를 보고 위임'] },
                { id: 'rec4', x: 145, y: 235, w: 245, h: 150, tone: 'amber', title: 'MX (Mail Exchange)', sub: '이메일 배달 서버와 우선순위', badge: 'EMAIL', badgeTone: 'amber', lines: ['• Priority 10: mx1.google.com', '• 숫자가 낮을수록 높은 우선순위'] },
                { id: 'rec5', x: 430, y: 235, w: 265, h: 150, tone: 'sand', pulse: true, title: 'TXT (임의 텍스트)', sub: '소유권 검증 · 스팸 방지 서명', badge: 'VERIFY / SEC', badgeTone: 'blue', lines: ['• v=spf1 include:_spf.google.com', '• _acme-challenge (SSL 와일드카드)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 259 117 L 290 117', style: 'normal' },
                { id: 'w2', d: 'M 525 117 L 556 117', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 1, speed: 0.4 }
              ]
            }
          },
          {
            short: 'TTL 캐싱과 무중단 이전',
            badge: '실무 운영 팁',
            badgeTone: 'amber',
            title: '서버 IP를 바꿨는데 어떤 사람은 옛날 서버로 간다면 100% TTL 캐시 때문입니다',
            body: '<p>모든 DNS 응답에는 "이 주소를 몇 초 동안 기억해도 되는지" 적힌 <span class="term">TTL(Time To Live)</span>이 붙습니다. TTL이 `86400`(24시간)이라면, 내가 서버 IP를 새 클라우드로 바꿔도 어제 접속한 사용자의 리졸버는 <b>최대 24시간 동안 옛날 IP</b>를 계속 돌려줍니다.</p><p>따라서 무중단 서버 이전의 정석 공식은 <b>① 이전 48시간 전에 TTL을 60초로 미리 낮춤 → ② 기존 캐시가 만료된 뒤 IP 전환 → ③ 안정화 확인 후 TTL을 다시 300~3600초로 복구</b>하는 것입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'TTL을 무조건 1초로 두면 안 되나요?',
              text: 'TTL이 너무 짧으면 매 접속마다 권한 DNS 조회 비용과 첫 로딩 지연(20~80ms)이 늘고, 권한 DNS 서버 장애 시 캐시 버티기(생존 시간)가 사라집니다. 보통 60~300초가 균형점입니다.'
            },
            changes: [
              { type: 'mod', text: '평시 TTL 300~3600초(캐시 효율) ↔ 이전 전 60초 단축(빠른 전환)' },
              { type: 'add', text: 'Negative Caching(SOA): 없는 도메인(NXDOMAIN) 결과도 일정 시간 캐싱' }
            ],
            hud: [
              { label: '평시 권장 TTL', value: '300s (5분) ~ 3600s', level: 'good' },
              { label: '서버 이전 준비', value: '사전에 TTL 60s로 단축', level: 'good' },
              { label: '과도한 TTL (24h)', value: '장애 롤백 지연 치명적', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 't1', x: 24, y: 112, w: 215, h: 185, tone: 'amber', title: 'Step 1: 이전 2일 전', sub: 'TTL 86400s → 60s 하향', badge: '사전 준비', badgeTone: 'amber', lines: ['• 기존 24시간 캐시들이', '  자연 만료되길 대기', '• IP는 아직 그대로 유지'] },
                { id: 't2', x: 300, y: 95, w: 220, h: 220, tone: 'blue', pulse: true, title: 'Step 2: IP 스위칭 (Cutover)', sub: 'A 레코드를 신규 서버 IP로 변경', badge: '60초 내 전파', badgeTone: 'blue', lines: ['• 전 세계 리졸버가', '  최대 60초 안에 새 IP 로드', '• 구 서버는 5분간 동시 유지', '• 장애 시 60초 내 즉시 롤백'] },
                { id: 't3', x: 584, y: 112, w: 208, h: 185, tone: 'green', pulse: true, title: 'Step 3: 안정화 완료', sub: 'TTL 300s 복구 · 구 서버 종료', badge: 'ZERO DOWNTIME', badgeTone: 'green', lines: ['• 트래픽 100% 신규 전환 확인', '• DNS 조회 지연·비용 최적화'] }
              ],
              wires: [
                { id: 's1', d: 'M 239 204 L 300 204', style: 'warn', label: '만료 대기', labelX: 269, labelY: 188 },
                { id: 's2', d: 'M 520 204 L 584 204', style: 'ok', label: '정상 확인', labelX: 552, labelY: 188 }
              ],
              packets: [
                { wire: 's1', kind: 'warn', count: 2, speed: 0.35 },
                { wire: 's2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-4-2-http-basics',
        unit: '4-2',
        title: 'HTTP 메시지 구조 · 메서드(멱등성) · 상태코드 · 쿠키/세션',
        subtitle: '무상태(Stateless) 웹 위에서 REST API의 신뢰성과 로그인 상태를 유지하는 표준 규약',
        tags: [
          { text: 'HTTP / REST', tone: 'blue' },
          { text: '멱등성 & 상태', tone: 'mint' }
        ],
        goals: [
          'HTTP 요청/응답 메시지 구조(시작줄 · 헤더 · 빈 줄 · 본문) 이해',
          '안전성(Safe)과 멱등성(Idempotent) 기준으로 GET·POST·PUT·PATCH·DELETE 구분',
          '상태코드(2xx/3xx/4xx/5xx)와 무상태 HTTP에서 쿠키·세션·JWT로 로그인을 유지하는 원리 파악'
        ],
        legend: [
          { kind: 'data', label: 'HTTP 요청 (메서드 + 헤더)' },
          { kind: 'ok', label: '2xx 성공 / Set-Cookie' },
          { kind: 'warn', label: '4xx 클라이언트 / 5xx 서버 오류' }
        ],
        steps: [
          {
            short: '메시지 & 메서드 멱등성',
            badge: 'RFC 9110',
            badgeTone: 'blue',
            title: '"네트워크가 끊겨 한 번 더 보내도 안전한가?" — 멱등성(Idempotency)이 API를 살립니다',
            body: '<p><span class="term">HTTP</span> 메시지는 시작줄(`POST /orders HTTP/1.1`), 헤더(`Host`, `Content-Type`, `Authorization`), 빈 줄, 본문(JSON 등)으로 구성됩니다.</p><p>백엔드 설계에서 가장 중요한 개념은 <span class="term">멱등성(Idempotent)</span>입니다. <b>GET·PUT·DELETE</b>는 네트워크 타임아웃 때문에 같은 요청을 2번 보내도 서버 상태가 1번 보낸 것과 같아 안전하게 재시도할 수 있습니다. 반면 <b>POST</b>(결제·주문 생성)는 2번 보내면 중복 결제가 터지므로 반드시 `Idempotency-Key` 헤더로 방어해야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '엘리베이터 버튼 비유',
              text: '엘리베이터 5층 버튼(PUT)은 10번 눌러도 5층에 한 번만 서므로 멱등합니다. 반면 자판기 결제 버튼(POST)을 두 번 누르면 음료수가 두 개 나오고 돈도 두 번 빠지므로 비멱등입니다.'
            },
            changes: [
              { type: 'add', text: 'Safe & Idempotent: GET · HEAD · OPTIONS (조회 전용, 캐시 가능)' },
              { type: 'add', text: 'Idempotent(비안전): PUT(전체 교체) · DELETE(삭제)' },
              { type: 'mod', text: '비멱등: POST(생성) · PATCH(증감 연산) → 재시도 시 Idempotency-Key 필수' }
            ],
            paper: '<b>표준 문서:</b> RFC 9110 (2022) — HTTP Semantics (Section 9: Methods & Section 15: Status Codes)',
            hud: [
              { label: '멱등 메서드', value: 'GET · PUT · DELETE', level: 'good' },
              { label: '비멱등 주의', value: 'POST (중복 결제 방지 키)', level: 'warn' },
              { label: '상태코드 구분', value: '4xx(요청 오류) vs 5xx(서버)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'req', x: 24, y: 45, w: 255, h: 330, tone: 'blue', pulse: true, title: 'HTTP Request 구조', sub: 'Start-Line + Headers + Body', badge: 'REQUEST', badgeTone: 'blue', lines: ['POST /api/payments HTTP/1.1', 'Host: api.shop.io', 'Content-Type: application/json', 'Idempotency-Key: req-9f81a', '', '{ "amount": 15000 }', '', '• 4xx면 클라이언트 수정 필요', '• 5xx(502/503/504)면 재시도 검토'] },
                { id: 'mid', x: 325, y: 85, w: 175, h: 250, tone: 'violet', title: '핵심 메서드 5총사', sub: 'CRUD & 멱등성', badge: 'SEMANTICS', badgeTone: 'violet', lines: ['• GET: 조회 (멱등 ✓)', '• POST: 생성 (비멱등 !)', '• PUT: 교체 (멱등 ✓)', '• PATCH: 부분수정', '• DELETE: 삭제 (멱등 ✓)'] },
                { id: 'res', x: 545, y: 45, w: 245, h: 330, tone: 'green', title: 'HTTP Response 상태코드', sub: '숫자 첫 자리로 즉시 원인 분류', badge: 'STATUS CODE', badgeTone: 'green', lines: ['• 200 OK / 201 Created', '• 204 No Content', '• 301 영구이동 / 304 캐시유효', '• 400 잘못된요청 / 401 미인증', '• 403 권한없음 / 404 없음', '• 429 요청폭주 (Rate Limit)', '• 500 서버버그 / 502 Bad GW', '• 503 과부하 / 504 GW Timeout'] }
              ],
              wires: [
                { id: 'w1', d: 'M 279 210 L 325 210', style: 'normal' },
                { id: 'w2', d: 'M 500 210 L 545 210', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '무상태(Stateless) & 쿠키/세션',
            badge: '로그인 유지 원리',
            badgeTone: 'green',
            title: 'HTTP 서버는 방금 온 손님도 까먹기 때문에, 브라우저가 매번 출입증(쿠키)을 꺼내 보입니다',
            body: '<p>HTTP는 본질적으로 <span class="term">무상태(Stateless)</span>입니다. 서버가 직전 요청을 기억하지 않기에 서버를 100대로 늘려도(Scale-out) 어느 서버가 요청을 받아도 똑같이 처리할 수 있습니다.</p><p>대신 로그인을 유지하려면 서버가 로그인 성공 시 `Set-Cookie: sid=abc; HttpOnly; Secure; SameSite=Lax`를 내려주고, 브라우저는 이후 모든 요청마다 `Cookie: sid=abc`를 자동 첨부합니다. 서버는 이 ID로 Redis <span class="term">세션</span>을 조회하거나, 서명된 <span class="term">JWT</span> 토큰을 검증해 사용자를 식별합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '보안 쿠키 3대 속성 필수!',
              text: '`HttpOnly`(JS 탈취/XSS 방어), `Secure`(HTTPS에서만 전송), `SameSite=Lax/Strict`(CSRF 방어) 세 가지를 빼먹으면 인증 쿠키가 쉽게 탈취됩니다.'
            },
            changes: [
              { type: 'add', text: 'Stateless HTTP → 서버 수평 확장(Scale-out) 극대화' },
              { type: 'add', text: '상태 유지: HttpOnly Cookie + Redis 세션(즉시 강제 로그아웃 가능) 또는 JWT' }
            ],
            hud: [
              { label: 'HTTP 특성', value: 'Stateless (수평 확장 유리)', level: 'good' },
              { label: '세션 방식', value: 'Cookie ID + Redis 저장소', level: 'good' },
              { label: '필수 플래그', value: 'HttpOnly · Secure · SameSite', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'br', x: 24, y: 105, w: 220, h: 200, tone: 'blue', pulse: true, title: '브라우저 (Cookie Jar)', sub: '도메인별 쿠키 자동 보관·첨부', badge: 'CLIENT', badgeTone: 'blue', lines: ['1. POST /login (ID/PW)', '2. Set-Cookie 자동 저장', '   (HttpOnly → JS 접근불가)', '3. 이후 모든 API 요청에', '   Cookie 헤더 자동 동봉'] },
                { id: 'api', x: 305, y: 105, w: 215, h: 200, tone: 'green', pulse: true, title: '무상태 API 서버 (N대)', sub: '어느 서버로 가도 동일 동작', badge: 'STATELESS', badgeTone: 'green', lines: ['• 메모리에 로그인 상태 X', '• Cookie의 sid 추출', '• Redis 세션 검증 후 응답', '• 서버 재시작해도 로그인 유지'] },
                { id: 'red', x: 580, y: 115, w: 210, h: 180, tone: 'violet', title: '공유 세션 저장소 (Redis)', sub: 'sid → { userId, role }', badge: 'SESSION STORE', badgeTone: 'violet', lines: ['• 1ms 미만 초고속 조회', '• TTL 만료 자동 삭제', '• 탈취 시 즉시 강제 무효화!'] }
              ],
              wires: [
                { id: 'c1', d: 'M 244 172 L 305 172', style: 'normal', label: 'Cookie: sid', labelX: 274, labelY: 156 },
                { id: 'c2', d: 'M 305 238 L 244 238', style: 'ok', label: 'Set-Cookie', labelX: 274, labelY: 256 },
                { id: 'c3', d: 'M 520 205 L 580 205', style: 'ok', label: 'GET sid', labelX: 550, labelY: 190 }
              ],
              packets: [
                { wire: 'c1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'c2', kind: 'ok', count: 1, speed: 0.4 },
                { wire: 'c3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-4-3-http1-to-http2',
        unit: '4-3',
        title: 'HTTP/1.1 Keep-Alive 한계 → HTTP/2 바이너리 멀티플렉싱 & HPACK',
        subtitle: '6개 연결 제한과 줄서기 병목(HOL)을 깨고 TCP 연결 1개로 수백 파일을 동시 전송하는 기술',
        tags: [
          { text: 'HTTP/1.1 → 2', tone: 'blue' },
          { text: '멀티플렉싱', tone: 'violet' }
        ],
        goals: [
          'HTTP/1.1 Keep-Alive의 발전과 애플리케이션 계층 HOL(Head-of-Line) Blocking 한계 이해',
          'HTTP/2의 바이너리 프레이밍, 단일 TCP 멀티플렉싱(Stream ID), HPACK 헤더 압축 원리 파악',
          'HTTP/2에도 여전히 남아 있는 "TCP 계층 HOL Blocking" 한계 확인'
        ],
        legend: [
          { kind: 'bad', label: 'HTTP/1.1 줄서기 병목' },
          { kind: 'data', label: 'Stream #1 (HTML/JS)' },
          { kind: 'ok', label: 'Stream #3/#5 동시 인터리빙' }
        ],
        steps: [
          {
            short: 'HTTP/1.1 & HOL 병목',
            badge: '한계점',
            badgeTone: 'amber',
            title: '앞 손님 주문이 밀리면 뒷손님도 전부 멈추는 HTTP/1.1 줄서기 병목',
            body: '<p><span class="term">HTTP/1.1</span>은 매 요청마다 TCP 연결을 새로 맺던 1.0을 개선해 `Connection: keep-alive`로 연결을 재사용했습니다. 하지만 텍스트 기반 프로토콜이라 한 연결에서는 <b>요청 #1의 응답이 완전히 끝나야만 요청 #2의 응답을 받을 수 있습니다</b>(<span class="term">HTTP HOL Blocking</span>).</p><p>이 병목을 우회하려고 브라우저는 도메인당 <b>최대 6개의 TCP 연결</b>을 억지로 열어 병렬 다운로드했지만, 리소스가 30개인 웹페이지에서는 여전히 5라운드(5 RTT)를 줄 서야 했습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '마트 계산대 비유',
              text: 'HTTP/1.1은 계산대 1곳에 앞사람이 카트 3개(무거운 JS 파일)를 계산하면 뒤의 생수 1병 손님(작은 JSON)도 끝날 때까지 기다려야 하니, 어쩔 수 없이 계산대를 6개까지만 열어 둔 상태입니다.'
            },
            changes: [
              { type: 'add', text: 'Keep-Alive: TCP 연결 재사용으로 매 요청 3-Way 비용 제거' },
              { type: 'del', text: '단일 연결 순차 응답 강제(HOL) + 매 요청마다 거대한 텍스트 헤더 중복 전송' }
            ],
            hud: [
              { label: '브라우저 동시연결', value: '도메인당 최대 6 TCP', level: 'warn' },
              { label: '헤더 형식', value: '평문 텍스트 (매번 중복)', level: 'warn' },
              { label: '핵심 병목', value: 'HTTP HOL Blocking', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 24, y: 112, w: 195, h: 185, tone: 'blue', title: '브라우저 (HTTP/1.1)', sub: '리소스 18개 요청 필요', badge: 'MAX 6 CONN', badgeTone: 'amber', lines: ['• 6개 TCP 연결 각각 열기', '• 각 연결마다 TLS 비용', '• 18개 ÷ 6 = 3 RTT 대기!'] },
                { id: 'q', x: 290, y: 95, w: 235, h: 220, tone: 'red', pulse: 'bad', title: '단일 TCP 내부 줄서기', sub: '앞 응답 완료 전까지 뒤 차단!', badge: 'HTTP HOL!', badgeTone: 'red', lines: ['[느린 응답 #1 처리 중 ⏳]', '  ← 작은 응답 #2 강제 대기', '  ← 작은 응답 #3 강제 대기', '• 쿠키/User-Agent 평문 매번 반복'] },
                { id: 's', x: 590, y: 112, w: 200, h: 185, tone: 'sand', title: '웹 서버 (HTTP/1.1)', sub: '순서대로만 응답 송출 가능', badge: 'SEQUENTIAL', badgeTone: 'amber', lines: ['• 파이프라이닝은 실전 실패', '• 도메인 샤딩 등 꼼수 동원'] }
              ],
              wires: [
                { id: 'h1', d: 'M 219 204 L 290 204', style: 'warn', label: '6 TCP', labelX: 254, labelY: 188 },
                { id: 'h2', d: 'M 525 204 L 590 204', style: 'bad', label: '순차 병목', labelX: 557, labelY: 188 }
              ],
              packets: [
                { wire: 'h1', kind: 'warn', count: 2, speed: 0.3 },
                { wire: 'h2', kind: 'bad', count: 1, speed: 0.2 }
              ]
            }
          },
          {
            short: 'HTTP/2 멀티플렉싱 & HPACK',
            badge: 'RFC 9113',
            badgeTone: 'green',
            title: 'TCP 연결 딱 1개 위에서 수백 개 스트림 프레임이 서로 추월하며 동시에 흐릅니다',
            body: '<p><span class="term">HTTP/2</span>는 텍스트 대신 <b>바이너리 프레임(Binary Frame)</b>으로 메시지를 잘게 쪼개고, 모든 프레임에 <b>Stream ID</b>(예: #1 HTML, #3 CSS, #5 API)를 붙입니다.</p><p>덕분에 <b>단 하나의 TCP 연결</b> 안에서 여러 파일의 프레임 조각을 섞어서 동시에 주고받고(<b>멀티플렉싱</b>), 먼저 끝난 API 응답이 큰 이미지보다 먼저 도착합니다. 또한 반복되는 헤더(`Cookie`, `:authority`)를 동적 사전 인덱스로 압축하는 <span class="term">HPACK</span>으로 헤더 크기를 최대 85% 줄였습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '프론트엔드 최적화 규칙의 변화',
              text: 'HTTP/1.1 시절의 도메인 샤딩(img1/img2 분산)이나 거대한 단일 번들 합치기는 HTTP/2에서는 오히려 단일 TCP 재사용과 캐시 효율을 해치는 안티패턴이 되었습니다.'
            },
            changes: [
              { type: 'add', text: '바이너리 프레임 + Stream ID → 단일 TCP에서 무제한 동시 요청/응답' },
              { type: 'add', text: 'HPACK 헤더 압축(정적/동적 테이블 + 허프만 인코딩)으로 대역폭 절감' }
            ],
            paper: '<b>표준 문서:</b> RFC 9113 (2022, 구 RFC 7540) — HTTP/2 · RFC 7541 (HPACK)',
            hud: [
              { label: 'TCP 연결 수', value: '도메인당 단 1개', level: 'good' },
              { label: 'HTTP HOL', value: '완전 해결 (멀티플렉싱)', level: 'good' },
              { label: 'HPACK 압축', value: '헤더 크기 최대 85%↓', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 24, y: 95, w: 195, h: 220, tone: 'blue', pulse: true, title: '브라우저 (HTTP/2)', sub: '단일 TCP + TLS 1.3', badge: '1 TCP CONN', badgeTone: 'blue', lines: ['• Stream #1: index.js', '• Stream #3: style.css', '• Stream #5: /api/user', '• HPACK 압축 헤더 전송'] },
                { id: 'mux', x: 284, y: 80, w: 252, h: 250, tone: 'green', pulse: true, title: '바이너리 프레이밍 파이프', sub: 'Stream ID 프레임 인터리빙 전송', badge: 'MULTIPLEXING', badgeTone: 'green', lines: ['→ [#1-a][#3-a][#5-a][#1-b]', '← [#5 완료!][#3 완료!][#1-b]', '• 느린 #1이 빠른 #5를 안 막음', '• 우선순위(Priority) 가중치 제어', '• 실험실 2번에서 RTT 비교!'] },
                { id: 's', x: 600, y: 95, w: 190, h: 220, tone: 'violet', title: '서버 (Nginx / Caddy)', sub: 'ALPN "h2" 자동 협상', badge: 'H2 READY', badgeTone: 'violet', lines: ['• 프레임 동시 병렬 응답', '• HPACK 동적 테이블 공유', '• 커넥션 1개로 메모리 절약'] }
              ],
              wires: [
                { id: 'm1', d: 'M 219 175 L 284 175', style: 'normal', label: 'Streams', labelX: 251, labelY: 160 },
                { id: 'm2', d: 'M 536 175 L 600 175', style: 'normal' },
                { id: 'm3', d: 'M 600 245 L 536 245', style: 'ok' },
                { id: 'm4', d: 'M 284 245 L 219 245', style: 'ok', label: '병렬 응답', labelX: 251, labelY: 263 }
              ],
              packets: [
                { wire: 'm1', kind: 'data', count: 2, speed: 0.48 },
                { wire: 'm2', kind: 'data', count: 2, speed: 0.48 },
                { wire: 'm3', kind: 'ok', count: 3, speed: 0.48 },
                { wire: 'm4', kind: 'ok', count: 3, speed: 0.48 }
              ]
            }
          },
          {
            short: 'HTTP/2의 마지막 벽: TCP HOL',
            badge: '숨은 한계',
            badgeTone: 'red',
            title: 'HTTP/2도 밑바닥이 TCP 1개라서, 패킷 1개만 유실되면 모든 스트림이 같이 얼어붙습니다',
            body: '<p>HTTP/2는 L7(HTTP)의 줄서기를 완벽히 없앴지만, 모든 스트림을 <b>단일 TCP 연결</b> 안에 합쳐 놓았습니다. TCP 커널은 "스트림 #1과 #3이 다른 파일"이라는 사실을 모르고 오직 하나의 연속된 바이트 순서만 강제합니다.</p><p>따라서 지하철 Wi-Fi나 LTE에서 <b>Stream #1의 TCP 패킷 1개</b>가 유실되면, 이미 도착한 <b>Stream #3과 #5의 데이터까지</b> 재전송이 완료될 때까지 OS 커널 버퍼에 갇혀 브라우저로 올라가지 못합니다(<span class="term">TCP HOL Blocking</span>). 패킷 유실률 2% 이상에서는 오히려 HTTP/1.1보다 느려질 수 있는 이유입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'HTTP/3가 탄생한 결정적 이유',
              text: '유선 광랜(유실률 0%)에서는 HTTP/2가 완벽하지만, 모바일 환경의 간헐적 패킷 유실을 이겨내려면 TCP 자체를 교체(UDP + QUIC)해야만 했습니다.'
            },
            changes: [
              { type: 'del', text: '단일 TCP 세그먼트 1개 유실 → 모든 HTTP/2 스트림 동시 정지' },
              { type: 'add', text: '해결책: 다음 유닛의 HTTP/3 & QUIC (스트림별 독립 손실 복구)' }
            ],
            hud: [
              { label: '유선망 (유실 0%)', value: 'HTTP/2 매우 빠름', level: 'good' },
              { label: '모바일 (유실 2%+)', value: 'TCP HOL로 전체 정지', level: 'bad' },
              { label: '근본 원인', value: 'TCP의 단일 바이트 순서 강제', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 60, w: 200, h: 295, tone: 'blue', title: '서버 송출 (HTTP/2)', sub: '3개 스트림을 1 TCP에 직렬화', badge: 'SINGLE TCP', badgeTone: 'blue', lines: ['• Pkt 1 (Stream #1) → 유실!', '• Pkt 2 (Stream #3) → 도착', '• Pkt 3 (Stream #5) → 도착'] },
                { id: 'kern', x: 295, y: 95, w: 230, h: 225, tone: 'red', pulse: 'bad', title: '클라이언트 TCP 커널', sub: 'Pkt 1 재전송 올 때까지 전체 봉쇄!', badge: 'TCP HOL BLOCK!', badgeTone: 'red', lines: ['• Pkt 2(#3) 도착했지만 대기!', '• Pkt 3(#5) 도착했지만 대기!', '• TCP는 스트림 개념을 모름', '• 1 RTT+ 동안 앱 전달 0B'] },
                { id: 'app', x: 590, y: 120, w: 200, h: 175, tone: 'amber', faded: true, title: '브라우저 렌더링 멈춤', sub: '무관한 API·CSS까지 동시 지연', badge: 'STALLED', badgeTone: 'amber', lines: ['• #3, #5는 완벽히 왔는데', '  커널이 안 넘겨줌!'] }
              ],
              wires: [
                { id: 'b1', d: 'M 224 165 L 295 165', style: 'bad', label: 'Pkt1 유실 ×', labelX: 259, labelY: 148 },
                { id: 'b2', d: 'M 224 240 L 295 240', style: 'normal', label: 'Pkt2,3 도착', labelX: 259, labelY: 260 },
                { id: 'b3', d: 'M 525 207 L 590 207', style: 'bad', label: '전체 정지', labelX: 557, labelY: 190 }
              ],
              packets: [
                { wire: 'b1', kind: 'bad', count: 1, speed: 0.3 },
                { wire: 'b2', kind: 'data', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-4-4-http3-quic',
        unit: '4-4',
        title: 'HTTP/3 & QUIC(UDP 기반 독립 스트림 · 0-RTT · 모바일 전환 유지)',
        subtitle: 'TCP + TLS 핸드셰이크를 1-RTT로 압축하고 Wi-Fi→5G 전환에도 끊기지 않는 차세대 웹',
        tags: [
          { text: 'HTTP/3', tone: 'mint' },
          { text: 'QUIC (RFC 9000)', tone: 'violet' }
        ],
        goals: [
          'QUIC이 TCP(1-RTT) + TLS 1.3(1-RTT)를 통합해 1-RTT(재접속 0-RTT) 연결을 만드는 원리 이해',
          '스트림별 독립 손실 복구로 TCP HOL Blocking을 완전 제거하는 구조 파악',
          'Connection ID 덕분에 Wi-Fi ↔ 5G IP가 바뀌어도 연결이 유지되는 Connection Migration 이해'
        ],
        legend: [
          { kind: 'ok', label: 'QUIC 독립 스트림 (무중단)' },
          { kind: 'bad', label: '특정 스트림만 국소 재전송' },
          { kind: 'signal', label: 'Connection ID 마이그레이션' }
        ],
        steps: [
          {
            short: 'QUIC 1-RTT & 독립 스트림',
            badge: 'RFC 9000 / 9114',
            badgeTone: 'green',
            title: 'UDP 위에 전송+암호화를 하나로 합쳐 1-RTT로 열고, 유실도 스트림별로 격리합니다',
            body: '<p><span class="term">HTTP/3</span>는 TCP를 버리고 UDP 위에서 동작하는 <span class="term">QUIC</span> 전송 프로토콜을 사용합니다. QUIC은 전송 계층 핸드셰이크와 <b>TLS 1.3 암호화 핸드셰이크를 한 번에 통합</b>해 첫 연결을 <b>1-RTT</b>로 단축했고, 이전에 접속한 서버는 세션 티켓으로 첫 패킷부터 요청을 실어 보내는 <b>0-RTT</b>도 지원합니다.</p><p>더 중요한 혁신은 <b>독립 스트림(Independent Streams)</b>입니다. Stream #1 패킷이 유실돼도 오직 Stream #1만 재전송하고, Stream #3과 #5는 지연 없이 즉시 브라우저로 전달됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '고속도로 독립 차선 비유',
              text: 'HTTP/2는 1차선 터널에 여러 차를 섞어 넣어 1대만 고장 나도 전체가 멈추는 구조였지만, HTTP/3(QUIC)는 스트림마다 독립 차선을 뚫어 1차선 사고가 2·3차선에 전혀 영향을 주지 않습니다.'
            },
            changes: [
              { type: 'add', text: 'TCP(1-RTT) + TLS 1.3(1-RTT) → QUIC 통합 1-RTT (재방문 0-RTT)' },
              { type: 'add', text: '스트림별 독립 순서·재전송 → TCP HOL Blocking 완전 해결' },
              { type: 'add', text: '헤더 압축은 비순차 수신에 안전한 QPACK으로 진화' }
            ],
            paper: '<b>표준 문서:</b> RFC 9000 (QUIC, 2021) · RFC 9114 (HTTP/3, 2022)',
            hud: [
              { label: '첫 연결 지연', value: '1-RTT (재접속 0-RTT)', level: 'good' },
              { label: '패킷 유실 영향', value: '해당 스트림만 국소 지연', level: 'good' },
              { label: '암호화 기본', value: 'TLS 1.3 필수 내장', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 24, y: 80, w: 195, h: 250, tone: 'blue', pulse: true, title: '브라우저 (HTTP/3)', sub: 'UDP :443 + QUIC 엔진', badge: '1-RTT / 0-RTT', badgeTone: 'blue', lines: ['• Alt-Svc 헤더로 H3 발견', '• TLS 1.3 통합 핸드셰이크', '• QPACK 헤더 압축'] },
                { id: 'st1', x: 295, y: 45, w: 225, h: 95, tone: 'red', title: 'Stream #1 (이미지)', sub: '패킷 유실 → #1만 재전송', badge: '국소 복구', badgeTone: 'red' },
                { id: 'st3', x: 295, y: 162, w: 225, h: 95, tone: 'green', pulse: true, title: 'Stream #3 (CSS)', sub: '유실 영향 0% → 즉시 통과!', badge: 'NO BLOCK', badgeTone: 'green' },
                { id: 'st5', x: 295, y: 279, w: 225, h: 95, tone: 'green', pulse: true, title: 'Stream #5 (JSON API)', sub: '유실 영향 0% → 즉시 통과!', badge: 'NO BLOCK', badgeTone: 'green' },
                { id: 'srv', x: 590, y: 80, w: 200, h: 250, tone: 'violet', title: '엣지 / 서버 (H3)', sub: 'Cloudflare · Caddy 기본 지원', badge: 'QUIC SERVER', badgeTone: 'violet', lines: ['• UDP :443 수신', '• 전송 헤더까지 암호화', '  (중간 장비 간섭 차단)', '• 유실망에서 압도적 체감'] }
              ],
              wires: [
                { id: 'q1', d: 'M 219 145 L 295 92', style: 'bad' },
                { id: 'q2', d: 'M 219 205 L 295 209', style: 'ok' },
                { id: 'q3', d: 'M 219 265 L 295 326', style: 'ok' },
                { id: 'q4', d: 'M 520 92 L 590 145', style: 'bad', label: '#1만 재전송', labelX: 555, labelY: 102 },
                { id: 'q5', d: 'M 520 209 L 590 205', style: 'ok' },
                { id: 'q6', d: 'M 520 326 L 590 265', style: 'ok' }
              ],
              packets: [
                { wire: 'q1', kind: 'bad', count: 1, speed: 0.3 },
                { wire: 'q2', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'q3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'q5', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'q6', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'Connection Migration (모바일)',
            badge: '끊김 없는 이동',
            badgeTone: 'violet',
            title: '집 Wi-Fi에서 현관 밖 5G로 바뀌어도, QUIC은 Connection ID로 연결을 안 끊습니다',
            body: '<p>전통 TCP는 연결을 `(출발지 IP, 포트, 목적지 IP, 포트)` 4-Tuple로 식별합니다. 그래서 스마트폰을 보며 집 현관을 나서 Wi-Fi에서 5G로 바뀌면 내 IP가 달라지는 순간 <b>기존 TCP 연결이 통째로 죽고</b> 새로 3-Way + TLS를 맺어야 합니다.</p><p>QUIC은 IP 주소 대신 64비트 무작위 <span class="term">Connection ID(CID)</span>로 연결을 식별합니다. IP와 포트가 바뀌어도 같은 CID를 달고 패킷이 도착하면 서버가 경로 검증만 거쳐 기존 스트림과 다운로드를 <b>끊김 없이 그대로 이어갑니다</b>.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '유튜브·인스타가 엘리베이터 밖에서 덜 끊기는 이유',
              text: 'Google·Meta·Cloudflare 모바일 트래픽의 대다수가 QUIC(HTTP/3)를 쓰기 때문에 Wi-Fi ↔ 5G 전환 시 재연결 버퍼링이 극적으로 줄었습니다.'
            },
            changes: [
              { type: 'del', text: 'TCP 4-Tuple 종속: 클라이언트 IP 변경 시 기존 연결 즉시 파기' },
              { type: 'add', text: 'QUIC Connection ID: IP/포트가 바뀌어도 동일 세션 무중단 유지' }
            ],
            hud: [
              { label: 'TCP 식별자', value: 'IP + Port (변경 시 단절)', level: 'bad' },
              { label: 'QUIC 식별자', value: 'Connection ID (독립)', level: 'good' },
              { label: '모바일 전환', value: 'Wi-Fi ↔ 5G 무중단 유지', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'w', x: 24, y: 45, w: 225, h: 145, tone: 'blue', title: '집 안 (Wi-Fi)', sub: 'IP: 211.10.0.5 :50001', badge: 'CID: 0x8F2A', badgeTone: 'blue', lines: ['• 영상 스트리밍 진행 중', '• 현관 밖 이동 → Wi-Fi 단절'] },
                { id: 'm', x: 24, y: 235, w: 225, h: 145, tone: 'green', pulse: true, title: '현관 밖 (5G LTE)', sub: 'IP: 175.20.9.8 :61234 (변경!)', badge: 'CID: 0x8F2A 유지', badgeTone: 'green', lines: ['• IP·포트 완전히 바뀜', '• 하지만 같은 CID 헤더 송출'] },
                { id: 'srv', x: 330, y: 95, w: 225, h: 220, tone: 'violet', pulse: true, title: 'QUIC 서버', sub: 'CID 0x8F2A 세션 조회', badge: 'MIGRATION OK', badgeTone: 'violet', lines: ['• "IP는 바뀌었지만 같은 손님!"', '• 3-Way/TLS 재협상 생략', '• Path Challenge 간단 검증', '• 기존 영상 버퍼 그대로 전송'] },
                { id: 'res', x: 615, y: 125, w: 175, h: 160, tone: 'green', title: '사용자 체감', sub: '로딩 스피너 0초', badge: 'SEAMLESS', badgeTone: 'green', lines: ['• 통화·영상 유지', '• 다운로드 이어받기'] }
              ],
              wires: [
                { id: 'c1', d: 'M 249 117 L 330 175', style: 'muted', label: '이전 Wi-Fi', labelX: 289, labelY: 128 },
                { id: 'c2', d: 'M 249 307 L 330 245', style: 'ok', label: '동일 CID 전환!', labelX: 289, labelY: 295 },
                { id: 'c3', d: 'M 555 205 L 615 205', style: 'ok' }
              ],
              packets: [
                { wire: 'c2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'c3', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'net-m5',
    code: 'Stage 5',
    title: '네트워크 보안 & 암호화 통신',
    color: '#d97706',
    lessons: [
      {
        id: 'net-5-1-crypto-basics',
        unit: '5-1',
        title: '대칭키(AES) · 비대칭키(ECDHE) · 해시 · 디지털 서명 직관',
        subtitle: '도청자가 득실거리는 공용 인터넷에서 비밀번호와 결제 데이터를 지키는 4대 암호 도구',
        tags: [
          { text: '암호학 기초', tone: 'violet' },
          { text: 'AES · ECDHE', tone: 'blue' }
        ],
        goals: [
          '대칭키 암호(초고속 데이터 암호화)와 비대칭키/키 교환(안전한 열쇠 전달)의 역할 분담 이해',
          '단방향 해시(SHA-256)와 메시지 인증(AEAD/GCM)으로 변조를 탐지하는 원리 파악',
          '디지털 서명이 어떻게 "진짜 서버의 신원"을 수학적으로 증명하는지 직관 습득'
        ],
        legend: [
          { kind: 'signal', label: '공개키 / 키 교환 파라미터' },
          { kind: 'ok', label: 'AES-GCM 암호화 데이터' },
          { kind: 'meta', label: '디지털 서명 검증' }
        ],
        steps: [
          {
            short: '대칭키 vs 비대칭키 협업',
            badge: '하이브리드 암호',
            badgeTone: 'blue',
            title: '열쇠 주고받을 때만 비대칭키(ECDHE)를 쓰고, 본문 전송은 초고속 대칭키(AES)로 합니다',
            body: '<p><span class="term">대칭키 암호(AES-256-GCM · ChaCha20)</span>는 암호화와 복호화에 같은 열쇠를 씁니다. CPU 하드웨어 가속으로 초당 수 GB를 처리할 만큼 빠르지만, 처음에 인터넷 너머 상대에게 <b>"그 비밀 열쇠를 도청 안 당하고 어떻게 전달할까?"</b>라는 딜레마가 있습니다.</p><p>반면 <span class="term">비대칭키/키 교환(RSA · ECDHE)</span>은 공개키와 개인키 쌍을 써서 도청자 앞에서도 안전하게 비밀을 합의하지만 연산이 수백 배 느립니다. 그래서 현대 HTTPS(TLS)는 <b>① 처음에만 ECDHE로 1회용 대칭키를 합의</b>하고, <b>② 본문 데이터는 AES-GCM으로 고속 암호화</b>하는 하이브리드 방식을 씁니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '자물쇠와 금고 비유',
              text: '열린 자물쇠(공개키)를 택배로 보내면 상대가 비밀 금고 열쇠(대칭키)를 상자에 넣어 자물쇠를 잠가 돌려보냅니다. 내 열쇠(개인키)로 연 뒤부터는 빠른 대칭키로 대화를 나눕니다.'
            },
            changes: [
              { type: 'add', text: 'ECDHE(타원곡선 디피-헬만): 도청자 앞에서 1회용 세션키 안전 합의 + PFS 보장' },
              { type: 'add', text: 'AES-GCM / ChaCha20-Poly1305 (AEAD): 기밀성(암호화) + 무결성(변조탐지) 동시 제공' }
            ],
            hud: [
              { label: '키 교환', value: 'ECDHE (완전 순방향 비밀성)', level: 'good' },
              { label: '본문 암호화', value: 'AES-256-GCM (초고속)', level: 'good' },
              { label: 'AEAD 장점', value: '암호화 + 변조 방지 일체형', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'step1', x: 24, y: 50, w: 350, h: 325, tone: 'violet', pulse: true, title: '1단계: 키 합의 (비대칭 / ECDHE)', sub: '도청자 앞에서도 같은 비밀키 도출', badge: 'KEY EXCHANGE', badgeTone: 'violet', lines: ['• 클라이언트 임시 비밀값 a → g^a 공개', '• 서버 임시 비밀값 b → g^b 공개', '• 양쪽 모두 동일 비밀키 g^(ab) 계산!', '• 도청자는 g^a, g^b로 g^(ab) 역산 불가', '• 연결 종료 시 a, b 즉시 폐기(PFS)'] },
                { id: 'step2', x: 440, y: 50, w: 350, h: 325, tone: 'green', pulse: true, title: '2단계: 본문 통신 (대칭 / AES-GCM)', sub: '합의된 세션키로 초고속 암호화', badge: 'BULK ENCRYPT', badgeTone: 'green', lines: ['• HTTP 헤더·JSON·파일 전체 암호화', '• CPU AES-NI 명령어로 수 Gbps 속도', '• Auth Tag(GCM)로 1비트 변조도 즉시 거부', '• 매 연결마다 새 대칭키 사용 → 안전'] }
              ],
              wires: [
                { id: 'k', d: 'M 374 212 L 440 212', style: 'ok', label: '세션키 →', labelX: 407, labelY: 196 }
              ],
              packets: [
                { wire: 'k', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '해시(SHA-256) & 디지털 서명',
            badge: '위변조·신원 검증',
            badgeTone: 'violet',
            title: '해시는 데이터의 지문이고, 디지털 서명은 "개인키 주인이 직접 찍은 도장"입니다',
            body: '<p><span class="term">암호화 해시(SHA-256)</span>는 어떤 크기의 파일이든 256비트 고정 길이 지문으로 바꾸는 단방향 함수입니다. 원본에서 쉼표 하나만 바뀌어도 해시값이 완전히 뒤집히므로 변조 검증에 쓰입니다(복호화 불가).</p><p><span class="term">디지털 서명</span>은 서버가 문서의 해시값을 자기 <b>개인키</b>로 서명해 보내면, 클라이언트가 서버의 <b>공개키</b>로 검증하는 기술입니다. "정말 그 서버가 보냈으며(인증), 도중에 1바이트도 안 바뀌었다(무결성)"는 것을 수학적으로 증명합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '암호화 vs 서명 방향 헷갈리지 마세요!',
              text: '암호화는 "상대 공개키로 잠그고 → 상대 개인키로 열기(비밀 유지)". 디지털 서명은 반대! "내 개인키로 도장 찍고 → 누구나 내 공개키로 진위 확인(신원 증명)".'
            },
            changes: [
              { type: 'add', text: 'SHA-256: 단방향 지문 (비밀번호 저장은 느린 Argon2/bcrypt + Salt 사용)' },
              { type: 'add', text: '디지털 서명(ECDSA/Ed25519): 개인키 서명 → 공개키 검증으로 위조 원천 차단' }
            ],
            hud: [
              { label: '해시 특성', value: '단방향 · 눈사태 효과', level: 'good' },
              { label: '서명 생성', value: '송신자 개인키(Private Key)', level: 'neutral' },
              { label: '서명 검증', value: '송신자 공개키(Public Key)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'doc', x: 24, y: 112, w: 195, h: 185, tone: 'blue', title: '원본 메시지 + 서명', sub: '서버가 개인키로 해시 서명', badge: 'SIGN (PRIV)', badgeTone: 'blue', lines: ['• H1 = SHA256(메시지)', '• Sig = Sign(H1, 개인키)', '• 메시지 + Sig 함께 전송'] },
                { id: 'v', x: 292, y: 95, w: 230, h: 220, tone: 'violet', pulse: true, title: '클라이언트 서명 검증', sub: '서버 공개키로 진위 대조', badge: 'VERIFY (PUB)', badgeTone: 'violet', lines: ['1. 받은 메시지로 H1\' 직접 계산', '2. 공개키로 Sig 검증해 H1 추출', '3. H1 === H1\' 일치 여부 대조!', '• 1비트라도 위조 시 불일치'] },
                { id: 'ok', x: 590, y: 50, w: 200, h: 125, tone: 'green', pulse: true, title: '일치 ✓ (검증 통과)', sub: '진짜 서버 + 변조 없음 확인', badge: 'TRUSTED', badgeTone: 'green', lines: ['• 안전하게 연결 진행'] },
                { id: 'ng', x: 590, y: 240, w: 200, h: 125, tone: 'red', faded: true, title: '불일치 × (즉시 차단)', sub: '중간자 공격 / 파일 변조 감지', badge: 'REJECTED', badgeTone: 'red', lines: ['• 브라우저 빨간 경고 출력'] }
              ],
              wires: [
                { id: 's1', d: 'M 219 204 L 292 204', style: 'normal', label: 'Msg+Sig', labelX: 255, labelY: 188 },
                { id: 's2', d: 'M 522 165 L 590 112', style: 'ok', label: '일치', labelX: 556, labelY: 120 },
                { id: 's3', d: 'M 522 245 L 590 302', style: 'bad', label: '변조!', labelX: 556, labelY: 292 }
              ],
              packets: [
                { wire: 's1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 's2', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-5-2-tls13-pki',
        unit: '5-2',
        title: 'TLS 1.3 1-RTT 핸드셰이크 · PKI/CA 인증서 체인 & Let\'s Encrypt',
        subtitle: '주소창 자물쇠가 0.03초 만에 "진짜 서버"를 검증하고 암호 터널을 여는 완벽한 절차',
        tags: [
          { text: 'TLS 1.3', tone: 'mint' },
          { text: 'PKI / 인증서', tone: 'blue' }
        ],
        goals: [
          'TLS 1.2(2-RTT)에서 TLS 1.3(1-RTT)으로 핸드셰이크가 절반으로 줄어든 구조 이해',
          'Root CA → 중간 CA → 서버 인증서로 이어지는 PKI 신뢰 체인 검증 원리 파악',
          'Let\'s Encrypt(ACME 프로토콜)가 무료 자동 HTTPS를 가능하게 한 원리 습득'
        ],
        legend: [
          { kind: 'signal', label: 'ClientHello + KeyShare' },
          { kind: 'meta', label: 'ServerHello + 인증서 서명' },
          { kind: 'ok', label: '암호화 HTTP 데이터' }
        ],
        steps: [
          {
            short: 'TLS 1.3 1-RTT 핸드셰이크',
            badge: 'RFC 8446',
            badgeTone: 'green',
            title: '첫 인사(ClientHello)에 내 키 조각까지 미리 실어 보내 왕복을 딱 1번(1-RTT)으로 줄였습니다',
            body: '<p>옛 TLS 1.2는 암호 방식을 고르는 데 1 RTT, 키 교환에 1 RTT로 총 <b>2 RTT</b>가 필요했습니다. <span class="term">TLS 1.3(RFC 8446)</span>은 취약한 옛 암호(RC4, SHA-1, 정적 RSA)를 모두 퇴출하고, 클라이언트가 첫 메시지(`ClientHello`)에 가장 많이 쓰는 키 교환 재료(`KeyShare`, X25519 등)를 미리 담아 보냅니다.</p><p>서버는 단 한 번의 응답으로 `ServerHello + 자기 KeyShare + 인증서 + 서명 + Finished`를 암호화해 돌려주고, 클라이언트는 즉시 암호화된 HTTP 요청을 보냅니다(<b>1-RTT 완성</b>).</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'PFS(완전 순방향 비밀성) 기본 강제',
              text: 'TLS 1.3은 매 연결마다 1회용 ECDHE 키를 쓰기 때문에, 훗날 서버의 인증서 개인키가 해킹당하더라도 과거에 도청해 둔 암호화 패킷을 절대 복호화할 수 없습니다.'
            },
            changes: [
              { type: 'del', text: 'TLS 1.2의 2-RTT 지연 및 취약한 정적 RSA 키 교환 영구 삭제' },
              { type: 'add', text: 'TLS 1.3: ClientHello에 KeyShare 선탑재 → 1-RTT 만에 암호화 통신 개시' }
            ],
            paper: '<b>표준 문서:</b> RFC 8446 (2018) — The Transport Layer Security (TLS) Protocol Version 1.3',
            hud: [
              { label: 'TLS 1.3 지연', value: '1-RTT (TLS 1.2 대비 절반)', level: 'good' },
              { label: 'SNI 확장', value: '1 IP에 다수 도메인 호스팅', level: 'good' },
              { label: '완전 순방향 비밀성', value: 'PFS 100% 강제', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c', x: 24, y: 45, w: 230, h: 335, tone: 'blue', pulse: true, title: '클라이언트 (브라우저)', sub: 'TCP 3-Way 직후 TLS 1.3 시작', badge: 'CLIENT', badgeTone: 'blue', lines: ['1. ClientHello 전송', '   • SNI: diagram.sslip.io', '   • ALPN: h2', '   • KeyShare (X25519 공개값)', '', '3. 서버 인증서·서명 검증 ✓', '   → 세션키 도출 완료', '   → Finished + 암호화 HTTP!'] },
                { id: 's', x: 555, y: 45, w: 235, h: 335, tone: 'green', pulse: true, title: '서버 (Caddy / Nginx :443)', sub: '단 1회 응답으로 암호화 수립', badge: 'TLS 1.3 SERVER', badgeTone: 'green', lines: ['2. 서버 키 도출 + 즉시 암호화!', '   • ServerHello + KeyShare', '   • {Certificate 체인}', '   • {CertificateVerify 서명}', '   • {Finished}', '', '4. 암호화 HTTP 요청 복호화', '   → 암호화 응답 송출!'] }
              ],
              wires: [
                { id: 't1', d: 'M 254 115 L 555 135', style: 'normal', label: '① ClientHello + SNI + KeyShare', labelX: 404, labelY: 108 },
                { id: 't2', d: 'M 555 215 L 254 235', style: 'warn', label: '② ServerHello + KeyShare + {Cert, Verify, Fin}', labelX: 404, labelY: 208 },
                { id: 't3', d: 'M 254 315 L 555 335', style: 'ok', label: '③ {Finished} + 암호화된 HTTP 요청 (1-RTT!)', labelX: 404, labelY: 308 }
              ],
              packets: [
                { wire: 't1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 't2', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 't3', kind: 'ok', count: 3, speed: 0.45 }
              ]
            }
          },
          {
            short: 'PKI 신뢰 체인 (CA)',
            badge: '신원 보증',
            badgeTone: 'violet',
            title: '해커가 가짜 공개키를 내밀어도, 브라우저 내장 "Root CA 명부"가 즉시 잡아냅니다',
            body: '<p>암호화만으로는 부족합니다. 중간 공격자(MITM)가 자기 공개키를 은행 것처럼 속이면 소용없기 때문입니다. 그래서 OS와 브라우저에는 전 세계가 신뢰하는 최상위 인증기관(<span class="term">Root CA</span>, 예: ISRG Root X1, DigiCert)의 공개키가 미리 내장되어 있습니다.</p><p>서버는 `서버 인증서 ← 중간 CA 서명 ← Root CA 서명`으로 이어지는 <span class="term">인증서 체인</span>을 제시합니다. 브라우저는 ① 도메인 이름(SAN) 일치, ② 유효기간, ③ Root CA까지의 서명 체인을 검증해 하나라도 틀리면 즉시 빨간 경고를 띄웁니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '여권과 외교부 비유',
              text: '입국 심사관(브라우저)은 여행자(서버)를 처음 보지만, 신뢰하는 정부(Root CA)가 발급해 서명한 여권(인증서)과 얼굴(개인키 서명)을 대조해 진짜임을 확신합니다.'
            },
            changes: [
              { type: 'add', text: 'Root CA(OS 내장) → Intermediate CA(실무 발급) → Leaf(서버 도메인 인증서)' },
              { type: 'add', text: 'Certificate Transparency(CT) 공개 로그로 무단 오발급 인증서 실시간 감시' }
            ],
            hud: [
              { label: '신뢰의 뿌리', value: 'OS/브라우저 내장 Root CA', level: 'good' },
              { label: '검증 3요소', value: '도메인 · 만료일 · 서명 체인', level: 'good' },
              { label: '위조 시도 시', value: 'ERR_CERT_AUTHORITY_INVALID', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'root', x: 24, y: 112, w: 205, h: 185, tone: 'violet', title: 'Root CA (OS 내장)', sub: '예: ISRG Root X1', badge: 'TRUST ANCHOR', badgeTone: 'violet', lines: ['• 오프라인 금고 보관', '• 브라우저에 미리 탑재', '• 중간 CA 인증서에 서명'] },
                { id: 'int', x: 298, y: 112, w: 215, h: 185, tone: 'blue', pulse: true, title: 'Intermediate CA (중간)', sub: '예: Let\'s Encrypt R10', badge: 'ISSUER', badgeTone: 'blue', lines: ['• Root CA가 서명해 신뢰 위임', '• 실제 웹사이트 인증서 발급', '• 유출 시 Root는 안전 유지'] },
                { id: 'leaf', x: 582, y: 112, w: 208, h: 185, tone: 'green', pulse: true, title: '서버 인증서 (Leaf)', sub: 'SAN: diagram...sslip.io', badge: '90일 유효', badgeTone: 'green', lines: ['• 서버의 공개키 포함', '• 중간 CA 서명 포함', '• 서버 개인키로 소유 증명'] }
              ],
              wires: [
                { id: 'c1', d: 'M 229 204 L 298 204', style: 'ok', label: '서명 위임', labelX: 263, labelY: 188 },
                { id: 'c2', d: 'M 513 204 L 582 204', style: 'ok', label: '도메인 발급', labelX: 547, labelY: 188 }
              ],
              packets: [
                { wire: 'c1', kind: 'meta', count: 2, speed: 0.38 },
                { wire: 'c2', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Let\'s Encrypt & 자동 갱신',
            badge: '무료 자동 HTTPS',
            badgeTone: 'blue',
            title: 'Caddy와 ACME 프로토콜은 도메인 소유권을 자동 증명해 90일 인증서를 영구 무중단 갱신합니다',
            body: '<p>과거엔 유료 SSL 인증서를 매년 수동 갱신하다 만료 장애가 속출했습니다. 비영리 CA인 <span class="term">Let\'s Encrypt</span>는 <span class="term">ACME 프로토콜(RFC 8555)</span>을 도입해 서버가 스스로 도메인 소유권을 증명하면 무료 인증서를 10초 만에 자동 발급해 줍니다.</p><p><b>HTTP-01 챌린지</b>(80번 포트로 임시 토큰 파일 응답) 또는 <b>DNS-01 챌린지</b>(TXT 레코드 등록, 와일드카드 `*.domain.com` 발급용)를 통과하면 인증서가 발급되며, Caddy/Certbot이 만료 30일 전 알아서 갱신합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '왜 유효기간이 90일(향후 47일 추세)로 짧을까?',
              text: '유효기간이 짧아야 키 유출 피해가 제한되고, 사람이 수동 클릭하는 대신 100% 자동화 파이프라인을 강제해 오히려 만료 사고가 줄어듭니다.'
            },
            changes: [
              { type: 'add', text: 'ACME HTTP-01 (:80 토큰 검증) / DNS-01 (TXT 검증 → 와일드카드 가능)' },
              { type: 'add', text: 'Caddy 웹 서버는 설정 3줄만으로 발급·OCSP·자동 갱신 완전 내장' }
            ],
            paper: '<b>표준 문서:</b> RFC 8555 (2019) — Automatic Certificate Management Environment (ACME)',
            hud: [
              { label: '발급 비용', value: '완전 무료 (Let\'s Encrypt)', level: 'good' },
              { label: '유효 기간', value: '90일 (60일 시점 자동갱신)', level: 'good' },
              { label: '필수 포트', value: 'HTTP-01 시 :80 개방 필요', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'cad', x: 24, y: 112, w: 220, h: 185, tone: 'blue', pulse: true, title: '내 서버 (Caddy / Certbot)', sub: '도메인 인증서 발급 요청', badge: 'ACME CLIENT', badgeTone: 'blue', lines: ['1. "내 도메인 인증서 주세요"', '2. 챌린지 토큰을 /.well-known/', '   경로에 임시 배치', '4. 인증서 저장 & 무중단 리로드'] },
                { id: 'le', x: 315, y: 100, w: 220, h: 210, tone: 'green', pulse: true, title: 'Let\'s Encrypt CA', sub: '다중 리전에서 소유권 검증', badge: 'ACME SERVER', badgeTone: 'green', lines: ['• 무작위 토큰 발급', '• HTTP :80 (또는 DNS TXT)로', '  실제 도메인 주인인지 확인', '• 통과 시 90일 인증서 서명 발급'] },
                { id: 'usr', x: 600, y: 112, w: 190, h: 185, tone: 'violet', title: '전 세계 브라우저', sub: 'HTTPS 자물쇠 즉시 활성화', badge: 'HTTPS LOCK', badgeTone: 'violet', lines: ['• ISRG Root X1 신뢰', '• 60일마다 자동 갱신', '• 만료 장애 ZERO'] }
              ],
              wires: [
                { id: 'a1', d: 'M 244 175 L 315 175', style: 'normal', label: '1. 요청', labelX: 279, labelY: 160 },
                { id: 'a2', d: 'M 315 235 L 244 235', style: 'ok', label: '2. 검증+발급', labelX: 279, labelY: 254 },
                { id: 'a3', d: 'M 535 205 L 600 205', style: 'ok', label: '신뢰 적용', labelX: 567, labelY: 188 }
              ],
              packets: [
                { wire: 'a1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'a2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'a3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-5-3-web-security',
        unit: '5-3',
        title: '웹 보안 필수 방어: CORS · SameSite 쿠키 · CSRF · XSS',
        subtitle: '개발자가 매일 만나는 빨간 CORS 에러의 진짜 존재 이유와 2대 웹 공격 방어법',
        tags: [
          { text: 'CORS', tone: 'blue' },
          { text: 'XSS / CSRF', tone: 'sand' }
        ],
        goals: [
          '동일 출처 정책(SOP)과 CORS(Preflight OPTIONS 포함)가 브라우저를 지키는 원리 이해',
          'XSS(악성 스크립트 삽입)와 CSRF(로그인 쿠키 도용 위조 요청)의 공격 메커니즘 구분',
          'CSP · 이스케이핑 · HttpOnly · SameSite=Lax로 실무 웹 보안 완성'
        ],
        legend: [
          { kind: 'signal', label: 'OPTIONS Preflight 사전검사' },
          { kind: 'ok', label: '허용 출처(Origin) 통과' },
          { kind: 'bad', label: '악성 사이트/스크립트 차단' }
        ],
        steps: [
          {
            short: 'SOP & CORS 완전 정복',
            badge: '브라우저 방패',
            badgeTone: 'blue',
            title: 'CORS는 서버가 막는 게 아니라, "내 브라우저"가 사용자를 지키려고 응답을 가리는 정책입니다',
            body: '<p>브라우저는 악성 사이트(`evil.com`)의 JS가 내 로그인 쿠키로 은행 API(`bank.com`) 응답을 몰래 훔쳐 읽지 못하도록 <span class="term">동일 출처 정책(SOP: 프로토콜+도메인+포트 일치)</span>을 강제합니다.</p><p>정당한 프론트엔드(`app.hub.io`)가 다른 출처의 API(`api.hub.io`)를 부르려면, 서버가 응답 헤더에 `Access-Control-Allow-Origin: https://app.hub.io`를 명시해 허락해야 합니다(<span class="term">CORS</span>). `PUT`/`DELETE`나 JSON 커스텀 헤더가 붙은 요청은 브라우저가 먼저 `OPTIONS` <span class="term">Preflight</span>로 허락을 구한 뒤 본 요청을 보냅니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '실무 실수: `Allow-Origin: *` + `Allow-Credentials: true` 불가!',
              text: '쿠키/인증을 포함하는 요청(`credentials: include`)에서는 와일드카드 `*`를 쓸 수 없습니다. 반드시 신뢰하는 정확한 프론트엔드 출처(Origin)를 지정해야 합니다.'
            },
            changes: [
              { type: 'add', text: 'Origin = Scheme(https) + Host + Port — 하나라도 다르면 Cross-Origin' },
              { type: 'add', text: 'CORS 검사는 브라우저가 수행 (curl/Postman에서는 CORS 에러가 안 남!)' }
            ],
            paper: '<b>표준 문서:</b> WHATWG Fetch Living Standard — CORS Protocol',
            hud: [
              { label: '집행 주체', value: '웹 브라우저 (SOP 보호)', level: 'good' },
              { label: '사전 검사', value: 'OPTIONS Preflight 요청', level: 'neutral' },
              { label: '핵심 응답 헤더', value: 'Access-Control-Allow-Origin', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'app', x: 24, y: 50, w: 205, h: 135, tone: 'blue', pulse: true, title: '정상 앱 (app.hub.io)', sub: 'Cross-Origin API 호출', badge: 'ALLOWED', badgeTone: 'blue', lines: ['• 1. OPTIONS Preflight', '• 2. 허가 확인 후 POST 실행'] },
                { id: 'evil', x: 24, y: 235, w: 205, h: 135, tone: 'red', pulse: 'bad', title: '악성 사이트 (evil.com)', sub: '은행 API 응답 훔치기 시도', badge: 'BLOCKED', badgeTone: 'red', lines: ['• Allow-Origin 불일치!', '• 브라우저가 응답 차단'] },
                { id: 'br', x: 300, y: 105, w: 215, h: 205, tone: 'amber', pulse: true, title: '브라우저 CORS 엔진', sub: 'Origin 헤더와 응답 헤더 대조', badge: 'SOP GUARD', badgeTone: 'amber', lines: ['• 요청에 Origin 자동 부착', '• 서버의 Allow-Origin 검사', '• app.hub.io → JS 전달 ✓', '• evil.com → TypeError 차단 ×'] },
                { id: 'api', x: 584, y: 112, w: 208, h: 185, tone: 'green', title: 'API 서버 (api.hub.io)', sub: '허용 Origin 화이트리스트 응답', badge: 'CORS HEADER', badgeTone: 'green', lines: ['Access-Control-Allow-Origin:', '  https://app.hub.io', 'Access-Control-Allow-Methods:', '  GET, POST, PUT'] }
              ],
              wires: [
                { id: 'w1', d: 'M 229 117 L 300 175', style: 'ok', label: '허용 앱', labelX: 264, labelY: 130 },
                { id: 'w2', d: 'M 229 302 L 300 245', style: 'bad', label: '차단 ×', labelX: 264, labelY: 292 },
                { id: 'w3', d: 'M 515 180 L 584 180', style: 'normal', label: 'OPTIONS/POST', labelX: 549, labelY: 165 },
                { id: 'w4', d: 'M 584 235 L 515 235', style: 'ok', label: 'Allow-Origin', labelX: 549, labelY: 254 }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'w3', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'XSS vs CSRF & 방어 체크리스트',
            badge: 'OWASP Top 10',
            badgeTone: 'red',
            title: 'XSS는 "내 사이트에 악성 JS 심기", CSRF는 "남의 사이트에서 내 쿠키로 요청 쏘기"입니다',
            body: '<p><span class="term">XSS(Cross-Site Scripting)</span>는 게시판 댓글 등에 `&lt;script&gt;`를 심어 피해자 브라우저에서 악성 JS를 실행해 토큰을 훔치는 공격입니다. 출력 자동 이스케이핑(React 기본), `HttpOnly` 쿠키, <b>CSP(Content-Security-Policy)</b> 헤더로 막습니다.</p><p><span class="term">CSRF(Cross-Site Request Forgery)</span>는 피해자가 악성 페이지의 버튼을 누르게 유도해 로그인된 은행 사이트로 "송금 요청"을 몰래 보내는 공격입니다. 쿠키에 <b>`SameSite=Lax`</b>(또는 `Strict`)를 설정하고 상태 변경 API에 CSRF 토큰을 검증하면 원천 차단됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '인증 토큰은 localStorage vs HttpOnly 쿠키?',
              text: '`localStorage`에 JWT를 저장하면 XSS 1방에 토큰이 즉시 탈취됩니다. 보안이 중요한 서비스는 `HttpOnly + Secure + SameSite=Lax` 쿠키 조합이 훨씬 안전합니다.'
            },
            changes: [
              { type: 'add', text: 'XSS 방어: 출력 이스케이핑 + CSP 헤더 + HttpOnly 쿠키 (JS 접근 차단)' },
              { type: 'add', text: 'CSRF 방어: SameSite=Lax/Strict 쿠키 + CSRF Token + Origin 헤더 검증' }
            ],
            paper: '<b>보안 가이드:</b> OWASP Top 10 & MDN Web Security (CSP · SameSite Cookies)',
            hud: [
              { label: 'XSS 핵심 방어', value: 'Escape · CSP · HttpOnly', level: 'good' },
              { label: 'CSRF 핵심 방어', value: 'SameSite=Lax + Token', level: 'good' },
              { label: 'localStorage 주의', value: 'XSS 발생 시 토큰 노출', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'xss', x: 24, y: 45, w: 355, h: 330, tone: 'red', title: '공격 #1: XSS (스크립트 삽입)', sub: '피해자 브라우저 안에서 악성 JS 실행', badge: 'INJECTION', badgeTone: 'red', lines: ['• 경로: 댓글/검색어에 <script> 삽입', '• 피해: document.cookie / localStorage 탈취', '', '[필수 방어 3종]', '✓ 1. HTML 자동 이스케이핑 (innerHTML 금지)', '✓ 2. HttpOnly 쿠키 (JS 읽기 원천 차단)', '✓ 3. CSP 헤더로 신뢰 스크립트만 실행'] },
                { id: 'csrf', x: 435, y: 45, w: 355, h: 330, tone: 'amber', title: '공격 #2: CSRF (위조 요청 전송)', sub: '외부 사이트가 자동 첨부 쿠키 악용', badge: 'FORGERY', badgeTone: 'amber', lines: ['• 경로: evil.com 숨겨진 <form>이 bank로 POST', '• 피해: 브라우저는 bank 쿠키를 자동 첨부!', '', '[필수 방어 3종]', '✓ 1. 쿠키 SameSite=Lax / Strict 설정', '✓ 2. 요청 헤더에 예측 불가 CSRF Token 검증', '✓ 3. GET 요청으로 상태 변경(삭제/송금) 금지'] }
              ],
              wires: [
                { id: 'sec', d: 'M 379 210 L 435 210', style: 'ok', label: '쌍방 방어', labelX: 407, labelY: 194 }
              ],
              packets: [
                { wire: 'sec', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'net-5-4-firewall-vpn-ddos',
        unit: '5-4',
        title: '방화벽(L4/L7) · WireGuard VPN 터널링 · DDoS 방어 구조',
        subtitle: '인프라 경계를 지키는 상태기반 방화벽, 초경량 암호 터널 WireGuard, 대규모 공격 흡수 원리',
        tags: [
          { text: '방화벽 & WAF', tone: 'blue' },
          { text: 'VPN / DDoS', tone: 'violet' }
        ],
        goals: [
          'L4 방화벽(IP/Port, Stateful Inspection)과 L7 WAF(SQLi/봇 패턴 차단)의 역할 구분',
          'WireGuard VPN이 UDP 암호화 터널로 사내망을 안전하게 연결하는 원리 이해',
          'L3/L4 볼류메트릭 DDoS(SYN Flood 등)와 L7 HTTP Flood의 방어 계층 파악'
        ],
        legend: [
          { kind: 'bad', label: 'DDoS / 악성 트래픽 차단' },
          { kind: 'ok', label: '정상 트래픽 통과' },
          { kind: 'signal', label: 'WireGuard 암호화 터널' }
        ],
        steps: [
          {
            short: 'L4 방화벽 · L7 WAF · VPN',
            badge: '다층 방어',
            badgeTone: 'blue',
            title: 'L4 방화벽은 포트 문지기, L7 WAF는 내용물 X-ray, WireGuard는 전용 암호 지하터널입니다',
            body: '<p><span class="term">L4 방화벽(iptables / nftables / Security Group)</span>은 IP·포트·프로토콜만 보고 80/443만 열고 나머지(DB 5432, SSH 22)를 차단합니다. 반면 <span class="term">L7 WAF(Web Application Firewall)</span>는 HTTPS를 복호화해 HTTP 본문 속 SQL 인젝션, 경로 탐색(`../`), 악성 봇을 걸러냅니다.</p><p>관리자나 원격 근무자가 사내망에 안전하게 붙을 때는 기존 무거운 IPsec/OpenVPN 대신 코드 4,000줄의 리눅스 커널 내장 초고속 VPN인 <span class="term">WireGuard</span>(UDP 기반, Noise 프로토콜, 로밍 즉시 복구)가 현대 표준입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '최소 노출 원칙 (Zero Trust 시작점)',
              text: '운영 서버의 DB(5432), Redis(6379), SSH(22) 포트는 절대 인터넷(`0.0.0.0/0`)에 열지 말고, WireGuard/Tailscale VPN 내부 IP에서만 접근하도록 잠그세요.'
            },
            changes: [
              { type: 'add', text: 'L4 Stateful 방화벽: 허용된 포트 + 성립된 연결의 응답 트래픽만 통과' },
              { type: 'add', text: 'WireGuard VPN: 공개키 기반 UDP 암호 캡슐화로 공용망을 사설 LAN처럼 연결' }
            ],
            paper: '<b>핵심 논문:</b> Jason A. Donenfeld (2017), <i>WireGuard: Next Generation Kernel Network Tunnel</i>, NDSS 2017',
            hud: [
              { label: 'L4 방화벽', value: 'IP · Port · 상태 기반 차단', level: 'good' },
              { label: 'L7 WAF', value: 'SQLi · XSS · 봇 패턴 탐지', level: 'good' },
              { label: 'WireGuard', value: '커널 내장 초고속 UDP VPN', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'pub', x: 24, y: 50, w: 185, h: 130, tone: 'blue', title: '일반 인터넷 사용자', sub: 'HTTPS :443 요청', badge: 'PUBLIC', badgeTone: 'blue', lines: ['• 웹 서비스 접근', '• 악성 SQLi 공격 혼재'] },
                { id: 'adm', x: 24, y: 235, w: 185, h: 130, tone: 'violet', pulse: true, title: '원격 관리자 노트북', sub: 'WireGuard UDP :51820', badge: 'VPN PEER', badgeTone: 'violet', lines: ['• ChaCha20 암호 터널', '• 가상 IP 10.8.0.2 획득'] },
                { id: 'fw', x: 280, y: 75, w: 235, h: 265, tone: 'amber', pulse: true, title: '방화벽(L4) + WAF(L7)', sub: '다층 경계 보안 게이트', badge: 'DEFENSE IN DEPTH', badgeTone: 'amber', lines: ['• L4: :443 & :51820만 개방', '• L4: :22 / :5432 외부 차단!', '• L7 WAF: SQLi/봇 즉시 403', '• VPN 터널 → 사설망 직결'] },
                { id: 'srv', x: 585, y: 105, w: 205, h: 205, tone: 'green', title: '내부 운영 서버군', sub: '웹(:443) + 사내 DB(:5432)', badge: 'PROTECTED', badgeTone: 'green', lines: ['• 일반 사용자 → 웹 앱만', '• 관리자 VPN → SSH/DB 허용', '• 공격 표면(Attack Surface) ↓'] }
              ],
              wires: [
                { id: 'w1', d: 'M 209 115 L 280 155', style: 'normal', label: 'HTTPS', labelX: 244, labelY: 120 },
                { id: 'w2', d: 'M 209 300 L 280 265', style: 'ok', label: 'WG 암호터널', labelX: 244, labelY: 298 },
                { id: 'w3', d: 'M 515 207 L 585 207', style: 'ok', label: '검증 통과', labelX: 550, labelY: 190 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'DDoS 공격 계층 & 방어',
            badge: '대규모 트래픽 방어',
            badgeTone: 'red',
            title: '100Gbps DDoS는 내 서버 1대로 절대 못 막습니다 — 앞단 Anycast 엣지에서 걸러야 합니다',
            body: '<p><span class="term">DDoS(분산 서비스 거부)</span>는 크게 3층으로 공격합니다.<br/>• <b>L3/L4 볼류메트릭</b>: UDP 증폭(DNS/NTP)으로 내 회선 대역폭 자체를 꽉 채움<br/>• <b>L4 프로토콜(SYN Flood)</b>: SYN만 쏟아붓고 마지막 ACK를 안 보내 서버 SYN Queue를 마비 → <b>SYN Cookies</b>로 방어<br/>• <b>L7 HTTP Flood</b>: 정상 브라우저처럼 무거운 검색 API를 초당 수만 번 호출 → <b>Rate Limiting · 봇 챌린지</b>로 방어</p><p>단일 VM 회선(1Gbps)이 포화되면 방화벽 규칙을 걸어도 이미 늦으므로, Cloudflare 같은 거대 <b>Anycast 스크러빙 엣지</b>가 앞단에서 공격을 흡수하고 깨끗한 트래픽만 원본 서버로 넘겨야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '원본 서버 IP(Origin IP) 유출 주의!',
              text: 'Cloudflare를 앞단에 둬도 원본 서버의 공인 IP가 노출되고 방화벽이 `0.0.0.0/0`에 열려 있으면 공격자가 엣지를 우회해 원본을 직격합니다. 원본은 Cloudflare IP 대역만 허용하세요.'
            },
            changes: [
              { type: 'add', text: 'SYN Flood 방어: 커널 SYN Cookies 활성화(메모리 할당 없이 핸드셰이크)' },
              { type: 'add', text: '볼류메트릭/L7 방어: Anycast 글로벌 엣지 분산 + Rate Limit + 원본 IP 은닉' }
            ],
            hud: [
              { label: 'L4 SYN Flood', value: 'SYN Cookies 커널 방어', level: 'good' },
              { label: '대역폭 포화', value: 'Anycast 엣지 스크러빙', level: 'good' },
              { label: 'L7 HTTP Flood', value: 'Rate Limit · WAF 챌린지', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bot', x: 24, y: 45, w: 195, h: 135, tone: 'red', pulse: 'bad', title: '봇넷 DDoS (100Gbps)', sub: 'SYN Flood + HTTP Flood', badge: 'ATTACK!', badgeTone: 'red', lines: ['• 좀비 PC 10만 대 동원', '• 단일 VM 회선 즉시 마비'] },
                { id: 'usr', x: 24, y: 235, w: 195, h: 135, tone: 'blue', title: '정상 사용자 트래픽', sub: '실제 서비스 요청', badge: 'LEGIT', badgeTone: 'blue', lines: ['• 정상 브라우저/API'] },
                { id: 'edge', x: 295, y: 80, w: 235, h: 250, tone: 'amber', pulse: true, title: 'Anycast DDoS 스크러빙 엣지', sub: '전 세계 300+ 거점 분산 흡수', badge: 'MITIGATION', badgeTone: 'amber', lines: ['• L3/L4: 비정상 UDP/SYN 드롭', '• L7: IP/세션별 Rate Limit', '• 의심 봇 → JS/Turnstile 검증', '• 공격 99%를 엣지에서 소멸'] },
                { id: 'ori', x: 600, y: 120, w: 190, h: 175, tone: 'green', pulse: true, title: '원본 서버 (Origin)', sub: '엣지 IP만 방화벽 허용', badge: 'CLEAN ONLY', badgeTone: 'green', lines: ['• 정상 트래픽만 유입', '• 평온한 CPU 15% 유지'] }
              ],
              wires: [
                { id: 'd1', d: 'M 219 112 L 295 165', style: 'bad', label: '100Gbps 공격', labelX: 257, labelY: 120 },
                { id: 'd2', d: 'M 219 302 L 295 245', style: 'normal', label: '정상 요청', labelX: 257, labelY: 292 },
                { id: 'd3', d: 'M 530 205 L 600 205', style: 'ok', label: '정화 트래픽', labelX: 565, labelY: 188 }
              ],
              packets: [
                { wire: 'd1', kind: 'bad', count: 4, speed: 0.55 },
                { wire: 'd2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'd3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
