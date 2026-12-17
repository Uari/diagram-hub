import type { CourseModule } from '@diagram-hub/shared';

export const peAdvStage0_1: CourseModule[] = [
  {
    id: 'pe-adv-m0',
    code: 'Stage 0',
    title: '[최신 보안 1순위] N2SF 국가 망 보안체계 & 망분리 개편',
    color: '#dc2626',
    lessons: [
      {
        id: 'pe-adv-0-1-network-separation-shift',
        unit: '0-1',
        title: '물리적 망분리 한계와 패러다임 전환',
        subtitle: '2006년 이후 공공·금융을 지배해 온 물리적 망분리가 왜 생성형 AI·클라우드 시대에 한계에 봉착했는가',
        tags: [
          { text: '출제 1순위', tone: 'violet' },
          { text: '망분리 개편', tone: 'blue' }
        ],
        goals: [
          '물리적 망분리(망 중심·경계 기반 보안)의 구조적 한계 4가지(AI·SaaS 차단, 이중투자, 망연계 취약점, 우회 유출) 설명',
          '국정원 국가 망 보안체계(N2SF) 도입 배경을 "경계 방어 → 데이터 중요도 기반 다층 방어"로 구조화',
          '기술사 서술형 답안에서 "문제제기 → 패러다임 비교표 → 단계적 전환 제언" 3단 논리 구성'
        ],
        legend: [
          { kind: 'bad', label: '물리적 단절 · 우회 위협' },
          { kind: 'data', label: '업무 데이터 / 외부 AI·SaaS' },
          { kind: 'ok', label: '다층보안(N2SF) 통제 흐름' }
        ],
        steps: [
          {
            short: '물리적 망분리의 4대 한계',
            badge: '문제제기',
            badgeTone: 'red',
            title: 'PC 2대로 인터넷을 끊어두던 시대: 왜 지금 망분리 개편이 불가피한가?',
            body: '<p>과거 공공기관과 금융권은 내부 업무망과 외부 인터넷망을 물리적으로 완전히 끊어놓는 <span class="term">물리적 망분리</span>를 절대 원칙으로 삼았습니다. 성벽을 높이 쌓아 외부 침입을 막는 <b>경계 기반 보안(Perimeter Security)</b> 방식입니다. 하지만 클라우드(SaaS)와 생성형 AI(ChatGPT, Copilot)가 업무 핵심 도구가 되면서, 내부망에서 외부 AI·오픈소스·최신 보안 패치를 전혀 쓸 수 없는 <b>디지털 혁신 저해</b>가 심각해졌습니다.</p><p>기술사 답안에서는 물리적 망분리의 한계를 반드시 <b>4가지 관점(혁신성·경제성·보안성·편의성)</b>으로 구조화해야 고득점을 받습니다. ① <b>AI·클라우드 활용 불가</b>, ② <b>단말·인프라 이중 투자(TCO 급증)</b>, ③ <b>망연계 구간·USB를 통한 우회 반출 및 내부자 위협 방어 한계</b>, ④ <b>단일 침투 시 내부망 횡적 이동(Lateral Movement) 무방비</b>입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '고득점 답안 포인트: "망분리 폐지"가 아니라 "합리적 고도화"',
              text: '답안에 "물리적 망분리는 실패했으므로 전면 폐지한다"라고 쓰면 감점됩니다. 핵심 기밀 자산은 여전히 강한 격리를 유지하되, 중요도에 따라 차등 보안을 적용하는 "다층보안체계(MLS/N2SF)로의 진화"로 서술하는 것이 기술사의 균형 잡힌 시각입니다.'
            },
            glossary: [
              {
                term: '물리적 망분리 (Physical Network Separation)',
                easy: '업무용 PC와 인터넷용 PC(또는 망 자체)를 물리적인 선로와 장비로 완전히 분리해 외부 해킹을 차단하는 보안 정책입니다.',
                analogy: '중요 서류가 든 금고 방과 손님을 만나는 거실 사이에 아예 문을 없애고 별도 건물로 분리해 둔 것과 같습니다.',
                examTip: '2006년 공공기관 도입 이후 20년 만에 N2SF(다층보안체계)로 전환되는 배경을 1교시 개요와 2교시 문제제기에 필수 인용하세요.'
              },
              {
                term: '횡적 이동 (Lateral Movement)',
                easy: '공격자가 경계를 한 번 뚫고 내부망에 들어온 뒤, 신뢰받는 내부 네트워크를 타고 핵심 서버로 옆으로 확산하는 침투 기법입니다.',
                analogy: '아파트 정문 경비만 통과하면 모든 집 현관문이 열려 있어 마음대로 돌아다닐 수 있는 상황입니다.',
                examTip: '경계 기반 보안(망분리)이 내부 침투 후 무력화되는 핵심 원인이므로 Zero Trust 필요성과 연결해 서술하세요.'
              },
              {
                term: '경계 기반 보안 (Perimeter Security)',
                easy: '내부는 안전하고 외부는 위험하다는 가정 아래 방화벽과 망분리로 바깥 경계선만 집중 방어하는 전통적 보안 모델입니다.',
                analogy: '성벽 밖만 철저히 지키고 성 안에서는 신분증 검사를 전혀 하지 않는 중세 성채 방어 방식입니다.',
                examTip: '비교표에서 "전통적 경계 보안(망 중심) vs N2SF·Zero Trust(데이터·신원 중심)" 대조 축으로 활용하면 가독성이 극대화됩니다.'
              }
            ],
            changes: [
              { type: 'del', text: '획일적 물리적 망분리: 모든 업무를 일괄 차단하여 클라우드·AI 도입 가로막힘' },
              { type: 'add', text: '리스크·데이터 중요도 중심의 차등 보안 패러다임 전환 필요성 도출' }
            ],
            paper: '<b>핵심 참고:</b> 국가정보원 (2024~2025), 《국가 망 보안체계(N2SF) 보안 가이드라인》 — 망분리 정책 개선 배경 및 전환 방향',
            hud: [
              { label: '기존 모델', value: '획일적 물리 망분리 (All-or-Nothing)', level: 'bad' },
              { label: '핵심 한계', value: 'AI·SaaS 단절 & 내부 횡적이동 취약', level: 'warn' },
              { label: '답안 핵심 축', value: '혁신성 · 경제성 · 보안성 · 편의성', level: 'good' }
            ],
            diagram: {
              banners: [
                { type: 'wall', x: 388, y1: 32, y2: 398, label: '획일적 물리 망분리 장벽', tone: 'red' }
              ],
              nodes: [
                { id: 'int-work', x: 24, y: 44, w: 324, h: 152, tone: 'blue', title: '내부 업무망 (Intranet)', sub: '기밀·민감·공개 정보 혼재', badge: 'ISOLATED', badgeTone: 'blue', lines: ['• 모든 데이터를 동일 수준 일괄 격리', '• 최신 AI·SaaS·오픈소스 활용 불가', '• 1회 침투 시 내부 횡적이동(Lateral) 위험'] },
                { id: 'int-pc', x: 24, y: 228, w: 324, h: 156, tone: 'amber', title: '망연계·우회 반출 병목', sub: 'USB · 자료전송 솔루션 집중', badge: 'BOTTLENECK', badgeTone: 'amber', lines: ['• 2PC 유지로 장비·라이선스 이중 투자', '• 망연계 서버 취약점 악용 APT 공격', '• 비인가 모바일 촬영·메신저 우회 유출'] },
                { id: 'ext-ai', x: 434, y: 44, w: 354, h: 152, tone: 'violet', pulse: true, title: '외부 생성형 AI · 클라우드(SaaS)', sub: '업무 혁신 인프라 단절', badge: 'BLOCKED', badgeTone: 'red', lines: ['• LLM·Copilot·민간 SaaS 연계 원천 차단', '• 공공·금융 데이터 개방 및 DPG 추진 제약', '• 개발 생산성 및 글로벌 경쟁력 저하'] },
                { id: 'ext-threat', x: 434, y: 228, w: 354, h: 156, tone: 'red', pulse: 'bad', title: '고도화된 외부 공급망 위협', sub: '망분리만으로 방어 불가', badge: 'APT RISK', badgeTone: 'red', lines: ['• 협력사 유지보수·패치 서버 경유 침투', '• 업데이트 파일 변조(Supply Chain Attack)', '• 경계 붕괴 시 탐지·격리 수단 부재'] }
              ],
              wires: [
                { id: 'w1', d: 'M 348 120 L 434 120', style: 'bad', label: 'AI·SaaS 차단', labelX: 391, labelY: 106 },
                { id: 'w2', d: 'M 434 306 L 348 306', style: 'warn', label: '공급망·망연계 침투', labelX: 391, labelY: 292 },
                { id: 'w3', d: 'M 186 228 L 186 196', style: 'bad', label: '내부 확산', labelX: 226, labelY: 214 }
              ],
              packets: [
                { wire: 'w1', kind: 'bad', count: 2, speed: 0.35 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'bad', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'N2SF 패러다임 전환 구조',
            badge: 'Big Picture',
            badgeTone: 'green',
            title: '망 중심에서 "데이터 중요도(C·S·O) × 보안통제" 다층보안체계(N2SF)로',
            body: '<p>국정원이 제시한 <span class="term">N2SF(National Network Security Framework, 국가 망 보안체계)</span>는 기존의 이분법적 망분리(업무망 vs 인터넷망)를 대체하는 새로운 국가 보안 아키텍처입니다. 핵심 철학은 <b>"모든 업무를 똑같이 막지 말고, 업무 정보의 중요도를 기밀(C)·민감(S)·공개(O) 3등급으로 분류해 등급에 맞는 보안 통제 항목을 차등 적용하자"</b>는 것입니다.</p><p>기술사 고득점 답안의 핵심 비교표는 <b>[구분 | 기존 물리적 망분리 | N2SF(다층보안체계)]</b> 3열 구조로 ① 보호 대상(네트워크 경계 vs 업무정보·데이터), ② 통제 방식(획일적 일괄 차단 vs C·S·O 차등 보안통제), ③ 신기술 수용(AI·SaaS 불가 vs 공개·민감 영역 조건부 연계), ④ 인증 모델(내부망 암묵적 신뢰 vs Zero Trust 지속 검증)을 선명하게 대조하는 것입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 제언 키워드: 규제 샌드박스와 단계적 이행',
              text: '답안 4단(결론·제언)에는 "기관별 업무정보 전수 분류(Asset Inventory) → 공개(O) 영역 우선 AI·SaaS 파일럿 → 민감(S) 영역 CDS/RBI·Zero Trust 오버레이 확장 → 보안성 평가 제도 정비"의 3단계 로드맵을 제시하면 시니어 기술사 품격이 드러납니다.'
            },
            glossary: [
              {
                term: 'N2SF (National Network Security Framework)',
                easy: '국가·공공기관의 업무정보를 중요도(C·S·O)에 따라 차등 분류하고 맞춤형 보안 통제를 적용해 안전하게 신기술을 쓰도록 만든 차세대 국가 망 보안체계입니다.',
                analogy: '모든 물건을 1급 금고에 넣는 대신, 보석(C)은 금고에, 서류(S)는 잠금 서랍에, 홍보물(O)은 열린 책장에 두는 지능형 보관 체계입니다.',
                examTip: '기존 MLS(Multi-Level Security, 다층보안체계) 개념을 한국 공공 환경에 맞게 구체화한 국가 프레임워크로 연결해 서술하세요.'
              },
              {
                term: '차등 보안 통제 (Tiered Security Control)',
                easy: '데이터의 기밀성과 유출 파급력에 비례해 암호화·격리·인증 강도를 다르게 부여하는 리스크 기반 통제 원리입니다.',
                analogy: '비행기 조종석은 이중 잠금, 승객석은 티켓 확인, 공항 로비는 자유 출입으로 구역별 경비를 다르게 두는 것과 같습니다.',
                examTip: '보안 투자 효율성(ROI)과 업무 생산성(DX/AX)을 동시에 달성하는 핵심 메커니즘으로 강조하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '업무정보 3등급(C·S·O) 분류 + 6대 보안통제 영역 매핑 체계 정립' },
              { type: 'mod', text: '보안 패러다임: 경계 중심(Network-centric) → 데이터·신원 중심(Data & Identity-centric)' }
            ],
            paper: '<b>핵심 참고:</b> 국가정보원 (2025), 《국가 망 보안체계(N2SF) 보안 가이드라인 v1.0》 & NIST SP 800-207 Zero Trust Architecture',
            hud: [
              { label: '신규 프레임워크', value: 'N2SF (국가 망 보안체계)', level: 'good' },
              { label: '등급 분류', value: 'C(기밀) · S(민감) · O(공개)', level: 'good' },
              { label: '기대 효과', value: 'AI·클라우드 안전 연계 + 심층방어', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'legacy', x: 24, y: 40, w: 234, h: 236, tone: 'red', title: 'As-Is: 물리적 망분리', sub: '경계 중심 · 이분법 차단', badge: 'LEGACY', badgeTone: 'red', lines: ['• 업무망 vs 인터넷망 2분할', '• 모든 데이터 일괄 차단', '• AI·SaaS 활용 원천 불가', '• 내부망 암묵적 신뢰(위험)', '• 2PC 이중 운영 비용 과다'] },
                { id: 'engine', x: 292, y: 40, w: 234, h: 236, tone: 'violet', pulse: true, title: 'N2SF 전환 엔진', sub: '등급분류 × 통제매핑', badge: 'N2SF CORE', badgeTone: 'violet', lines: ['1. 업무정보 식별 · 분류', '   → C(기밀) / S(민감) / O(공개)', '2. 위협모델링(Threat Model)', '3. 등급별 보안통제 선택', '   → CDS · RBI · MFA · ZT'] },
                { id: 'tobe', x: 560, y: 40, w: 230, h: 236, tone: 'green', pulse: true, title: 'To-Be: 다층보안체계', sub: '데이터 중심 · 유연한 연계', badge: 'TARGET', badgeTone: 'green', lines: ['• C: 최고 수준 물리/논리 격리', '• S: CDS·RBI·암호화 조건부 연계', '• O: 클라우드·생성형 AI 적극 활용', '• Zero Trust 지속적 검증', '• 보안성 + 혁신성 동시 달성'] },
                { id: 'roadmap', x: 24, y: 306, w: 766, h: 88, tone: 'sand', title: '기술사 실무 제언: 단계적 이행 로드맵 (답안 4단 결론 필수)', sub: 'Phase 1 → Phase 2 → Phase 3', badge: 'ROADMAP', badgeTone: 'amber', lines: ['[1단계] 전사 업무정보 C·S·O 등급 분류 및 데이터 인벤토리 정비   →   [2단계] 공개(O) 업무 대상 생성형 AI·SaaS 시범 적용   →   [3단계] 민감(S) 영역 Zero Trust·CDS 고도화 및 보안성 평가 내재화'] }
              ],
              wires: [
                { id: 'n1', d: 'M 258 158 L 292 158', style: 'warn', label: '개편', labelX: 275, labelY: 144 },
                { id: 'n2', d: 'M 526 158 L 560 158', style: 'ok', label: '적용', labelX: 543, labelY: 144 },
                { id: 'n3', d: 'M 409 276 L 409 306', style: 'normal', label: '이행전략', labelX: 448, labelY: 294 }
              ],
              packets: [
                { wire: 'n1', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'n2', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'n3', kind: 'meta', count: 1, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-0-2-n2sf-cso-classification',
        unit: '0-2',
        title: 'N2SF C·S·O 등급 분류 체계',
        subtitle: 'Classified(기밀) · Sensitive(민감) · Open(공개) 3등급 판정 기준과 6대 보안통제 영역 매핑',
        tags: [
          { text: '필수 암기', tone: 'violet' },
          { text: 'C·S·O 등급', tone: 'mint' }
        ],
        goals: [
          'N2SF의 3대 보안 등급(C 기밀 / S 민감 / O 공개)의 정의, 대상 업무 예시, 유출 파급 영향 정확 구분',
          'N2SF 적용 3단계 프로세스(① 등급 분류 → ② 위협 식별 → ③ 보안대책 수립) 암기 및 도식화',
          '등급 간 데이터 이동 시 적용되는 벨-라파둘라(BLP) 등 정보흐름 통제 원리와 실무 분류 함정 파악'
        ],
        legend: [
          { kind: 'bad', label: '기밀(C) 최고 강도 통제' },
          { kind: 'warn', label: '민감(S) 조건부 검증 통제' },
          { kind: 'ok', label: '공개(O) 개방 · 신기술 연계' }
        ],
        steps: [
          {
            short: 'C·S·O 3등급 분류 기준',
            badge: '핵심 분류표',
            badgeTone: 'violet',
            title: '업무 시스템의 중요도를 C(기밀)·S(민감)·O(공개) 3등급으로 해부하라',
            body: '<p>N2SF의 출발점은 기관이 보유한 업무정보와 정보시스템을 <b>유출·훼손 시 국가안보 및 기관 업무에 미치는 피해 규모</b>에 따라 3개 등급으로 분류하는 것입니다. <span class="term">C(Classified, 기밀)</span>는 국가안보·외교·국방·핵심 기반시설 제어 등 유출 시 치명적 피해가 발생하는 정보로 최고 강도의 격리와 통제가 적용됩니다.</p><p><span class="term">S(Sensitive, 민감)</span>는 개인정보, 비공개 행정·재무 자료, 내부 결재 문서 등 비인가 공개 시 기관 운영이나 국민 권익에 상당한 피해가 발생하는 정보입니다. 반면 <span class="term">O(Open, 공개)</span>는 대국민 홍보, 법령·통계 공개자료, 일반 연구·민원 안내 등 외부 공개가 허용되는 정보로, 인터넷 및 생성형 AI·민간 SaaS를 가장 적극적으로 활용할 수 있는 영역입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '1교시/2교시 필수 비교표 5개 행 암기 공식',
              text: 'C·S·O 비교표는 [① 정의/파급도 ② 대표 업무 예시 ③ 망/격리 수준 ④ 외부 AI·SaaS 연계 ⑤ 핵심 보안통제(CDS/RBI/MFA)] 5개 축으로 표를 그리면 어떤 질문 형태에도 완벽하게 대응할 수 있습니다.'
            },
            glossary: [
              {
                term: 'C 등급 (Classified · 기밀)',
                easy: '국가안보·외교·핵심 기반시설 등 유출 시 회복 불가능한 중대 피해가 발생하는 최상위 보안 등급입니다.',
                analogy: '국방 작전 계획서나 국가 암호키처럼 지정된 인원만 특수 보안실에서 열람해야 하는 문서입니다.',
                examTip: 'C 등급은 외부 인터넷·외부 생성형 AI 직접 연계가 원칙적으로 차단되며 물리적 격리 또는 고보증 CDS만 허용됩니다.'
              },
              {
                term: 'S 등급 (Sensitive · 민감)',
                easy: '국민 개인정보, 내부 감사·계약·인사 정보처럼 무단 유출 시 기관·국민에게 실질적 피해를 주는 중간 보안 등급입니다.',
                analogy: '병원의 환자 진료기록부나 기업의 급여 대장처럼 허가된 담당자만 암호화된 환경에서 다뤄야 하는 자료입니다.',
                examTip: 'S 등급이 N2SF 실무의 최대 격전지입니다. RBI·CDS·DLP·마이크로세그멘테이션을 조합해 제한적 신기술 활용을 설계합니다.'
              },
              {
                term: 'O 등급 (Open · 공개)',
                easy: '법령, 보도자료, 공공데이터 개방 자료 등 외부에 공개되어도 기밀성 피해가 없는 등급(단, 무결성·가용성은 보호)입니다.',
                analogy: '도서관 공개 열람실의 신문이나 관보처럼 누구나 볼 수 있지만, 누군가 내용을 몰래 변조하면 안 되는 자료입니다.',
                examTip: 'O 등급이라도 "보안이 필요 없다"가 아닙니다! 홈페이지 위변조 방지(무결성)와 DDoS 방어(가용성)가 핵심입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'C(기밀) · S(민감) · O(공개) 3등급 판정 기준 및 대표 업무 매핑 완료' },
              { type: 'add', text: 'O 등급의 기밀성 완화 대비 무결성(Integrity)·가용성(Availability) 보호 포인트 명시' }
            ],
            paper: '<b>핵심 참고:</b> 국가정보원 (2025), 《N2SF 보안 가이드라인》 — 업무정보 중요도 등급 분류 기준 (Classified / Sensitive / Open)',
            hud: [
              { label: 'C (기밀)', value: '치명적 피해 · 최고 격리', level: 'bad' },
              { label: 'S (민감)', value: '상당 피해 · 조건부 통제 연계', level: 'warn' },
              { label: 'O (공개)', value: '경미 · 클라우드/AI 적극 활용', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'c-tier', x: 24, y: 38, w: 238, h: 242, tone: 'red', pulse: 'bad', title: 'C (Classified · 기밀)', sub: '국가안보 · 핵심 기반시설', badge: 'LEVEL C', badgeTone: 'red', lines: ['• 파급도: 국가적 치명 피해', '• 예시: 비밀·외교·제어망', '• 격리: 물리적/전용망 격리', '• 외부 AI: 원칙적 전면 차단', '• 연계: 고보증 단방향 CDS', '• 인증: H/W 토큰 + 다중인증'] },
                { id: 's-tier', x: 288, y: 38, w: 238, h: 242, tone: 'amber', pulse: true, title: 'S (Sensitive · 민감)', sub: '개인정보 · 내부 행정/재무', badge: 'LEVEL S', badgeTone: 'amber', lines: ['• 파급도: 기관·국민 중대 피해', '• 예시: 인사·계약·민원 DB', '• 격리: 논리 분리 + 세그멘테이션', '• 외부 AI: 마스킹·프라이빗 LLM', '• 연계: 양방향 CDS + CDR 무해화', '• 인증: FIDO2 MFA + ABAC'] },
                { id: 'o-tier', x: 552, y: 38, w: 238, h: 242, tone: 'green', title: 'O (Open · 공개)', sub: '대국민 공개 · 연구 · 홍보', badge: 'LEVEL O', badgeTone: 'green', lines: ['• 파급도: 기밀성 영향 경미', '• 예시: 공공데이터·법령·홍보', '• 격리: 인터넷 연계 허용', '• 외부 AI: 상용 LLM·SaaS 활용', '• 연계: RBI 격리 브라우저·WAF', '• 중점: 무결성·가용성(위변조 방어)'] },
                { id: 'rule', x: 24, y: 308, w: 766, h: 86, tone: 'blue', title: '등급 분류 핵심 원칙: High-Water Mark & 데이터 생명주기 재분류', sub: '혼합 정보 상향 판정 규칙', badge: 'PRINCIPLE', badgeTone: 'blue', lines: ['• 상위 등급(C)과 하위 등급(S/O) 정보가 혼합 저장된 시스템은 상위 등급(C) 기준으로 통제 (High-Water Mark 원칙)', '• 정보 생성 → 가공 → 공유 → 파기 전 주기에 걸쳐 등급 변경 시 보안통제 정책을 동적으로 재적용'] }
              ],
              wires: [
                { id: 'c1', d: 'M 262 158 L 288 158', style: 'bad', label: '차단', labelX: 275, labelY: 145 },
                { id: 'c2', d: 'M 526 158 L 552 158', style: 'warn', label: 'CDS', labelX: 539, labelY: 145 },
                { id: 'c3', d: 'M 407 280 L 407 308', style: 'normal' }
              ],
              packets: [
                { wire: 'c1', kind: 'bad', count: 1, speed: 0.3 },
                { wire: 'c2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'c3', kind: 'meta', count: 1, speed: 0.35 }
              ]
            }
          },
          {
            short: 'N2SF 3단계 적용 & 6대 통제영역',
            badge: '아키텍처 설계',
            badgeTone: 'blue',
            title: '등급 분류 → 위협 식별 → 6대 영역 보안통제 항목 매핑 프로세스',
            body: '<p>N2SF는 등급만 나누고 끝나는 문서 작업이 아닙니다. 국정원 가이드라인은 <b>① 등급 분류(Prepare & Categorize) → ② 위협 식별(Threat Modeling) → ③ 보안대책 수립·검증(Select & Assess Controls)</b>의 체계적 프로세스를 요구합니다. 특히 하나의 시스템 안에 C·S·O 데이터가 섞여 있다면 <b>데이터 분리(시스템 분할)</b>를 먼저 검토하고, 분리가 불가할 때 상위 등급 통제를 적용합니다.</p><p>보안 통제 항목은 <b>6대 영역</b>(① <code>권한(Identity/Access)</code>, ② <code>인증(Authentication)</code>, ③ <code>분리·격리(Isolation)</code>, ④ <code>통제(Flow/Device Control)</code>, ⑤ <code>데이터(Encryption/DLP)</code>, ⑥ <code>정보자산(Asset/Visibility)</code>)으로 매핑됩니다. 답안에 이 <b>3단계 절차 + 6대 통제영역</b>을 아키텍처 도식으로 그려주면 채점자가 즉시 고득점을 부여합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 난제 & 기술사 제언: "과잉 분류(Over-classification) 방지"',
              text: '현장 실무자들은 사고 책임을 피하려고 모든 업무를 무조건 C·S 등급으로 올리는 "보안 보수화(Over-classification)" 경향을 보입니다. 답안 제언에 "자동화 데이터 분류(Data Classification/DLP 태깅) + CISO 중심 등급심의위원회 운영"을 적으면 실무 통찰력이 돋보입니다.'
            },
            glossary: [
              {
                term: '벨-라파둘라 모델 (Bell-LaPadula, BLP)',
                easy: '기밀성 유출을 막기 위해 "낮은 등급이 높은 등급을 읽지 못하고(No Read Up), 높은 등급이 낮은 등급에 쓰지 못하는(No Write Down)" 다층보안 수학 모델입니다.',
                analogy: '기밀 서류실 직원이 내용을 공개 게시판에 옮겨 적지 못하게 막고, 일반 방문객이 기밀실에 들어가지 못하게 막는 규칙입니다.',
                examTip: 'N2SF C→S→O 등급 간 무단 하향 유출(Data Leakage)을 막는 이론적 근거로 BLP(기밀성)와 Biba(무결성)를 함께 언급하면 깊이가 달라집니다.'
              },
              {
                term: '위협 모델링 (Threat Modeling)',
                easy: '시스템 구성도와 데이터 흐름(DFD)을 분석해 STRIDE(위장·변조·부인·정보유출·DoS·권한상승) 관점에서 잠재 위협을 사전 식별하는 기법입니다.',
                analogy: '은행 건물을 짓기 전에 도면을 펼쳐놓고 도둑이 어느 창문·환풍구로 들어올지 미리 시뮬레이션해 보는 과정입니다.',
                examTip: 'N2SF 2단계 위협 식별 절차에 STRIDE 프레임워크를 결합해 서술하면 기술사 표준 방법론으로 인정받습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'N2SF 적용 3단계: ① 등급 분류 → ② 위협 식별(DFD/STRIDE) → ③ 보안통제 매핑·검증' },
              { type: 'add', text: '6대 보안통제 영역(권한·인증·분리격리·통제·데이터·정보자산) 매트릭스 정립' }
            ],
            paper: '<b>핵심 참고:</b> 국가정보원 《N2SF 보안대책 통제항목 매핑 가이드》 & NIST SP 800-37 Risk Management Framework (RMF)',
            hud: [
              { label: '적용 절차', value: '분류 → 위협식별 → 통제매핑', level: 'good' },
              { label: '통제 영역', value: '권한·인증·격리·통제·데이터·자산', level: 'good' },
              { label: '실무 리스크', value: '과잉분류(Over-classification) 경계', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 105, w: 170, h: 195, tone: 'blue', pulse: true, title: '1. 등급 분류', sub: 'Categorize (C·S·O)', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 업무정보 인벤토리', '• 기밀/민감/공개 판정', '• 혼합 시스템 분리 검토', '• 등급심의위원회 확정'] },
                { id: 's2', x: 224, y: 105, w: 170, h: 195, tone: 'amber', title: '2. 위협 식별', sub: 'Threat Modeling', badge: 'STEP 2', badgeTone: 'amber', lines: ['• 정보흐름(DFD) 작성', '• 구간별 공격표면 분석', '• STRIDE 위협 도출', '• AI·SaaS 연계 리스크'] },
                { id: 's3', x: 424, y: 36, w: 174, h: 158, tone: 'violet', pulse: true, title: '3A. 6대 보안통제', sub: '기술·물리 통제 매핑', badge: 'CONTROLS', badgeTone: 'violet', lines: ['• 권한(ABAC) / 인증(MFA)', '• 분리·격리(RBI/VDI)', '• 통제(CDS) / 데이터(DLP)', '• 정보자산 가시성(SIEM)'] },
                { id: 's4', x: 424, y: 218, w: 174, h: 158, tone: 'sand', title: '3B. 정보흐름 정책', sub: 'BLP / Biba 통제', badge: 'FLOW', badgeTone: 'amber', lines: ['• C → S/O 무단 하향 차단', '• 승인·무해화(CDR) 필수', '• O → S 악성유입 필터링', '• 전 구간 감사로그 기록'] },
                { id: 's5', x: 626, y: 105, w: 164, h: 195, tone: 'green', title: '4. 검증 · 지속운영', sub: 'Assess & Monitor', badge: 'VERIFY', badgeTone: 'green', lines: ['• 보안성 검토 승인', '• 취약점·모의해킹 검증', '• SOC 실시간 이상탐지', '• 주기적 등급 재평가'] }
              ],
              wires: [
                { id: 'p1', d: 'M 194 202 L 224 202', style: 'normal', label: '등급', labelX: 209, labelY: 188 },
                { id: 'p2', d: 'M 394 165 L 424 115', style: 'warn', label: '매핑', labelX: 404, labelY: 128 },
                { id: 'p3', d: 'M 394 240 L 424 295', style: 'warn', label: '흐름', labelX: 404, labelY: 280 },
                { id: 'p4', d: 'M 598 115 L 626 165', style: 'ok' },
                { id: 'p5', d: 'M 598 295 L 626 240', style: 'ok' }
              ],
              packets: [
                { wire: 'p1', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'p2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'p3', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'p4', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'p5', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-0-3-cds-rbi-mfa',
        unit: '0-3',
        title: 'CDS(망연계) · RBI(원격브라우저격리) · MFA 아키텍처',
        subtitle: 'N2SF 다층보안을 실제로 구현하는 3대 핵심 보안 기술 메커니즘과 아키텍처 설계',
        tags: [
          { text: '핵심 기술', tone: 'blue' },
          { text: 'CDS · RBI', tone: 'violet' }
        ],
        goals: [
          'CDS(Cross Domain Solution)의 프로토콜 단절, 필터링, CDR(콘텐츠 무해화) 기반 안전 전송 원리 이해',
          'RBI(원격브라우저격리)의 Pixel Pushing vs DOM Reconstruction 방식 비교 및 랜섬웨어·웹 취약점 차단 원리 파악',
          'FIDO2/WebAuthn 기반 피싱 저항형 MFA와 결합한 단일 단말(1PC) 다층업무 접근 아키텍처 도식화'
        ],
        legend: [
          { kind: 'bad', label: '원본 웹 코드 · 잠재 악성 페이로드' },
          { kind: 'warn', label: 'CDR 무해화 · 프로토콜 검증' },
          { kind: 'ok', label: '안전 픽셀 스트림 · 무해화 데이터' }
        ],
        steps: [
          {
            short: 'CDS (Cross Domain Solution)',
            badge: '영역 간 연계',
            badgeTone: 'violet',
            title: '서로 다른 보안 등급(C↔S↔O) 사이의 철통 검문소: CDS & CDR 무해화',
            body: '<p>C·S·O 등급이 다른 네트워크 영역 간에 불가피하게 데이터를 주고받아야 할 때, 일반 방화벽은 TCP 연결을 그대로 열어주므로 악성코드가 숨어 들어올 수 있습니다. <span class="term">CDS(Cross Domain Solution, 크로스 도메인 솔루션)</span>는 서로 다른 보안 도메인 사이에서 <b>네트워크 프로토콜을 완전히 단절(Protocol Break)</b>하고, 데이터 내용 자체를 심층 검사·재구성한 뒤에만 통과시키는 고보증 망연계 기술입니다.</p><p>CDS는 목적에 따라 <b>Access CDS</b>(단일 단말에서 다중 등급 세션 접근), <b>Transfer CDS</b>(양방향/단방향 파일·메시지 전송), <b>Multi-Level CDS</b>로 나뉩니다. 특히 문서·이미지 속 숨은 매크로·스크립트를 제거하고 순수 텍스트·픽셀만 새로 조립하는 <span class="term">CDR(Content Disarm & Reconstruction, 콘텐츠 무해화)</span>과 <b>DLP(기밀 키워드·개인정보 탐지)</b>를 결합해야 S↔O 연계 보안이 완성됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '기존 망연계 솔루션 vs 고보증 CDS 비교 포인트',
              text: '기존 망연계는 주로 스트리밍·파일 중계와 백신(시그니처 탐지)에 의존해 제로데이(Zero-Day) 악성문서에 취약했습니다. CDS는 ① 하드웨어 단방향 다이오드(Data Diode, C등급용) 또는 프로토콜 완전 단절, ② 시그니처가 필요 없는 CDR 무해화, ③ 보안 레이블(Security Label) 기반 강제 검증을 제공한다는 차이가 핵심입니다.'
            },
            glossary: [
              {
                term: 'CDS (Cross Domain Solution)',
                easy: '보안 등급이 서로 다른 망(예: 기밀망과 민감망) 사이에서 프로토콜을 끊고 허용된 안전한 데이터만 엄격히 검수해 전달하는 특수 연계 장비입니다.',
                analogy: '방사능 실험실과 일반 복도 사이에서 물건을 직접 건네지 않고, 소독실(에어락)에 넣어 완전 살균 후 반대쪽 문으로 꺼내는 장치입니다.',
                examTip: '기술사 답안에 "Protocol Break(프로토콜 단절) + Security Label 검증 + CDR 무해화 + Data Diode(단방향)" 4대 키워드를 반드시 넣으세요.'
              },
              {
                term: 'CDR (Content Disarm & Reconstruction)',
                easy: '파일에 바이러스가 있는지 찾으려 애쓰지 않고, 파일을 원소 단위로 분해해 잠재적 실행코드(매크로·스크립트)를 모두 버린 뒤 안전한 새 파일로 재조립하는 기술입니다.',
                analogy: '편지지에 독이 묻었는지 검사하는 대신, 편지 내용만 깨끗한 새 종이에 옮겨 적어 전달하는 무해화 방식입니다.',
                examTip: '기존 백신(탐지 기반, Zero-Day 한계)과 대조해 "Zero-Trust 기반 사전 무해화(Prevention)"로 비교표를 작성하세요.'
              },
              {
                term: '단방향 데이터 다이오드 (Data Diode)',
                easy: '광신호 송신기(LED)와 수신기(포토다이오드)만 물리적으로 연결해 데이터가 한쪽으로만 흐르고 역방향 침투가 물리적으로 불가능하게 만든 장비입니다.',
                analogy: '물이 한 방향으로만 떨어지고 거꾸로 올라갈 수 없는 폭포수나 일방통행 체크밸브와 같습니다.',
                examTip: 'C등급(기밀/기반시설 제어망)에서 외부로 모니터링 로그만 내보낼 때 적용하는 최고 등급 CDS 구현체입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'CDS 핵심 3요소: Protocol Break + DLP/보안레이블 검증 + CDR 무해화' },
              { type: 'add', text: '등급별 차등 적용: C등급(단방향 Data Diode) vs S↔O(양방향 Transfer CDS + CDR)' }
            ],
            paper: '<b>핵심 참고:</b> NSA / NCDSMO (National Cross Domain Strategy & Management Office) Raise-the-Bar (RTB) CDS 기준 & 국정원 N2SF 가이드',
            hud: [
              { label: '연계 원리', value: 'Protocol Break (세션 단절)', level: 'good' },
              { label: '제로데이 방어', value: 'CDR 콘텐츠 분해·재조립', level: 'good' },
              { label: 'C등급 특화', value: '물리적 단방향 Data Diode', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'src', x: 24, y: 112, w: 162, h: 185, tone: 'blue', title: '송신 도메인 (O/외부)', sub: '문서 · API 응답 유입', badge: 'OPEN', badgeTone: 'blue', lines: ['• 외부 수집 PDF/HWP', '• 잠재적 Zero-Day', '• 숨은 매크로/스크립트', '• TCP 세션 여기서 종료'] },
                { id: 'cds-in', x: 220, y: 40, w: 175, h: 145, tone: 'amber', pulse: true, title: '1. 프로토콜 단절', sub: 'Protocol Break', badge: 'ISOLATE', badgeTone: 'amber', lines: ['• L3~L7 패킷 헤더 제거', '• 순수 페이로드만 추출', '• 역방향 공격 채널 차단'] },
                { id: 'cds-cdr', x: 220, y: 215, w: 175, h: 160, tone: 'violet', pulse: true, title: '2. CDR 무해화 & DLP', sub: '분해 → 살균 → 재조립', badge: 'CDR + DLP', badgeTone: 'violet', lines: ['• 액티브 콘텐츠 전면 삭제', '• 안전 요소로 파일 재구성', '• 기밀 키워드·개인정보 검사', '• 보안 레이블(Label) 검증'] },
                { id: 'cds-audit', x: 430, y: 112, w: 164, h: 185, tone: 'sand', title: '3. 정책엔진 · 감사', sub: 'Transfer / Diode', badge: 'VERIFY', badgeTone: 'amber', lines: ['• 허용 스키마/포맷 확인', '• 전자서명·무결성 검증', '• C등급: 광 단방향 전송', '• 전 건 WORM 감사기록'] },
                { id: 'dst', x: 628, y: 112, w: 162, h: 185, tone: 'green', title: '수신 도메인 (S/내부)', sub: '무해화 데이터 수신', badge: 'SENSITIVE', badgeTone: 'green', lines: ['• 악성코드 0% 안전 파일', '• 신규 내부 세션으로 수신', '• 내부 업무망 오염 방지', '• 안전하게 AI/업무 활용'] }
              ],
              wires: [
                { id: 'd1', d: 'M 186 180 L 220 112', style: 'bad', label: '원본', labelX: 198, labelY: 132 },
                { id: 'd2', d: 'M 307 185 L 307 215', style: 'warn', label: '페이로드', labelX: 344, labelY: 204 },
                { id: 'd3', d: 'M 395 295 L 430 215', style: 'ok', label: '무해화', labelX: 408, labelY: 272 },
                { id: 'd4', d: 'M 594 204 L 628 204', style: 'ok', label: '승인전송', labelX: 611, labelY: 190 }
              ],
              packets: [
                { wire: 'd1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'd2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'd3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'd4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'RBI 원격브라우저격리 & FIDO2 MFA',
            badge: '1PC 다층접근',
            badgeTone: 'blue',
            title: '단말 1대로 안전하게 인터넷·AI를 쓰는 핵심: RBI 격리 + 피싱저항 MFA',
            body: '<p>N2SF 환경에서 직원이 PC 2대를 없애고 <b>단일 단말(1PC)</b>로 업무와 외부 웹·생성형 AI를 동시에 쓰려면, 웹 브라우저를 통해 침투하는 악성 스크립트와 드라이브-바이 다운로드(Drive-by Download)를 원천 차단해야 합니다. 이때 핵심 기술이 <span class="term">RBI(Remote Browser Isolation, 원격 브라우저 격리)</span>입니다. 웹 페이지 실행(HTML/JS 파싱)을 사용자 PC가 아닌 <b>격리된 일회용 원격 컨테이너(DMZ/클라우드)</b>에서 대신 수행하고, 사용자 PC에는 화면 영상(Pixel)이나 무해화된 DOM만 전송합니다.</p><p>RBI는 전송 방식에 따라 <b>① 픽셀 푸싱(Pixel Pushing)</b>(보안 최고·대역폭 높음), <b>② DOM 재구성(DOM Reconstruction)</b>(대역폭 절감·일부 스크립트 위험), <b>③ 벡터 렌더링(NVR)</b>으로 나뉩니다. 여기에 <span class="term">FIDO2/WebAuthn 기반 피싱 저항형 MFA</span>를 결합해 사용자 신원과 단말 무결성(EDR/보안상태)을 매 세션 검증하면 1PC 다층보안 아키텍처가 완성됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'VDI(논리적 망분리) vs RBI(원격 브라우저 격리) 비교표 핵심',
              text: '기존 VDI는 OS 전체를 가상화해 서버·라이선스 비용이 막대하고 영상·AI 웹앱 체감 성능이 떨어집니다. RBI는 "브라우저 프로세스만 일회용 컨테이너로 격리"하므로 인프라 비용이 대폭 절감되고 세션 종료 즉시 컨테이너가 파기되어 지속적 악성코드 잔류를 원천 차단합니다.'
            },
            glossary: [
              {
                term: 'RBI (Remote Browser Isolation · 원격 브라우저 격리)',
                easy: '웹사이트 코드를 내 PC에서 직접 실행하지 않고, 원격 격리 서버의 일회용 브라우저에서 실행한 뒤 안전한 화면 결과만 스트리밍 받아 보는 기술입니다.',
                analogy: '위험한 화학물질을 맨손으로 만지지 않고 유리벽 너머 원격 로봇팔과 카메라 화면으로만 조작하는 것과 같습니다.',
                examTip: 'Pixel Pushing(보안성↑/대역폭↑) vs DOM Reconstruction(성능↑/보안성 중) 비교표를 넣으면 1교시/2교시 모두 가산점 포인트입니다.'
              },
              {
                term: 'FIDO2 / WebAuthn (피싱 저항형 MFA)',
                easy: '비밀번호나 SMS OTP 대신 단말 내 보안칩(TPM/생체인증)의 공개키 암호 서명으로 인증하며, 도메인(Origin)을 검증해 피싱 사이트에 속지 않는 차세대 인증 표준입니다.',
                analogy: '문서에 적힌 비밀번호를 알려주는 대신, 진짜 은행 건물 주소를 확인했을 때만 열리는 지문 인식 개인 금고 열쇠를 쓰는 것입니다.',
                examTip: 'SMS OTP는 중간자(AiTM) 피싱에 뚫리지만, FIDO2는 Origin Binding으로 피싱 저항성(Phishing-Resistant)을 보장한다는 점을 명시하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'RBI 3대 렌더링 방식(Pixel Pushing · DOM Reconstruction · NVR) 트레이드오프 정리' },
              { type: 'add', text: '1PC 다층 접근 = 단말 무결성(EDR) + FIDO2 MFA + RBI(웹 격리) + 일회용 컨테이너 파기' }
            ],
            paper: '<b>핵심 참고:</b> Gartner Market Guide for Remote Browser Isolation & W3C WebAuthn / FIDO2 Specification',
            hud: [
              { label: '격리 단위', value: '일회용 원격 브라우저 컨테이너', level: 'good' },
              { label: '악성코드 도달', value: '사용자 PC 실행 0% (Pixel 전송)', level: 'good' },
              { label: '인증 표준', value: 'FIDO2 피싱저항형 MFA', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'user', x: 24, y: 108, w: 174, h: 196, tone: 'blue', pulse: true, title: '1PC 업무 단말', sub: 'FIDO2 MFA + EDR 검증', badge: 'ENDPOINT', badgeTone: 'blue', lines: ['• 생체/보안키 FIDO2 인증', '• 단말 패치·보안상태 확인', '• 로컬 브라우저에 원본JS', '  절대 실행되지 않음', '• 안전 픽셀 화면만 표시'] },
                { id: 'rbi-box', x: 242, y: 40, w: 300, h: 162, tone: 'violet', pulse: true, title: 'RBI 일회용 원격 컨테이너', sub: 'DMZ / Cloud Isolation Engine', badge: 'RBI ENGINE', badgeTone: 'violet', lines: ['• 외부 HTML/JS/CSS 원격 실행', '• Pixel Pushing: 안전 이미지 스트림', '• DOM 재구성: 악성 스크립트 제거', '• 다운로드 파일 → CDR 자동 연동', '• 세션 종료 시 컨테이너 즉시 파기'] },
                { id: 'dlp-pol', x: 242, y: 230, w: 300, h: 158, tone: 'amber', title: '클립보드 · 업로드 DLP 통제', sub: 'S→O 정보유출 방지 정책', badge: 'DLP GUARD', badgeTone: 'amber', lines: ['• 복사/붙여넣기 등급별 통제', '• 프롬프트 내 개인정보·기밀 마스킹', '• 읽기 전용(Read-Only) 웹 모드', '• 화면 워터마크 및 감사로그 기록'] },
                { id: 'web-ai', x: 586, y: 108, w: 204, h: 196, tone: 'red', title: '외부 웹 · 생성형 AI', sub: '신뢰할 수 없는 인터넷', badge: 'UNTRUSTED', badgeTone: 'red', lines: ['• 상용 LLM / SaaS 웹앱', '• 잠재적 제로데이 익스플로잇', '• 피싱·악성 광고 스크립트', '• Drive-by 다운로드 위협', '• 격리 컨테이너에서 완전 차단'] }
              ],
              wires: [
                { id: 'r1', d: 'M 198 165 L 242 120', style: 'ok', label: 'MFA+입력', labelX: 214, labelY: 126 },
                { id: 'r2', d: 'M 242 150 L 198 195', style: 'ok', label: '안전픽셀', labelX: 222, labelY: 186 },
                { id: 'r3', d: 'M 542 120 L 586 165', style: 'bad', label: '원본JS실행', labelX: 568, labelY: 126 },
                { id: 'r4', d: 'M 392 202 L 392 230', style: 'warn', label: '유출통제', labelX: 432, labelY: 220 }
              ],
              packets: [
                { wire: 'r1', kind: 'signal', count: 2, speed: 0.45 },
                { wire: 'r2', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'r3', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'r4', kind: 'warn', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-0-4-n2sf-zero-trust-overlay',
        unit: '0-4',
        title: 'N2SF + Zero Trust 오버레이 통합 전략',
        subtitle: 'NIST SP 800-207 제로트러스트 아키텍처(PE·PA·PEP)를 N2SF C·S·O 등급체계 위에 결합하는 최고난도 통합 설계',
        tags: [
          { text: '2~4교시 킬러', tone: 'violet' },
          { text: 'Zero Trust', tone: 'mint' }
        ],
        goals: [
          'NIST SP 800-207의 핵심 구성요소(Policy Engine, Policy Administrator, Policy Enforcement Point)와 신뢰 알고리즘(TA) 설명',
          'N2SF(데이터 중요도 C·S·O 분류)와 Zero Trust(동적 인증·최소권한·마이크로세그멘테이션)의 상호 보완적 오버레이 구조 도식화',
          'ABAC(속성기반접근통제), JIT(적시권한부여), ZTNA, 성숙도 모델(KISA ZT 가이드 2.0)을 연계한 종합 제언 작성'
        ],
        legend: [
          { kind: 'meta', label: 'Control Plane (PE/PA 정책 결정)' },
          { kind: 'ok', label: 'Data Plane (PEP 동적 암호 터널)' },
          { kind: 'warn', label: '실시간 컨텍스트 · 위협 인텔리전스' }
        ],
        steps: [
          {
            short: 'Zero Trust 논리 아키텍처 (NIST)',
            badge: 'SP 800-207',
            badgeTone: 'blue',
            title: '결코 신뢰하지 말고 항상 검증하라: Control Plane(PDP)과 Data Plane(PEP)의 분리',
            body: '<p><span class="term">제로트러스트(Zero Trust)</span>는 "내부망에 있으니 안전하다"는 암묵적 신뢰(Implicit Trust)를 완전히 폐기하고, 모든 접근 요청마다 <b>사용자 신원·단말 상태·접속 위치·행위 이상 여부</b>를 실시간 계산해 세션 단위로 최소 권한만 부여하는 보안 아키텍처입니다. NIST SP 800-207 표준의 핵심은 <b>제어 평면(Control Plane = PDP)</b>과 <b>데이터 평면(Data Plane = PEP)</b>의 완벽한 분리입니다.</p><p>PDP 내부의 <span class="term">정책 엔진(PE, Policy Engine)</span>은 신뢰 알고리즘(Trust Algorithm)으로 접근 허용/거부/단계적 인증(Step-up Auth)을 결정하고, <span class="term">정책 관리자(PA, Policy Administrator)</span>가 일회성 세션 토큰을 발급해 <span class="term">정책 시행 지점(PEP)</span>에 동적 연결을 열거나 즉시 차단하도록 지시합니다. 이 구조는 2~4교시 보안 아키텍처 문제의 만능 도식입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: 'Zero Trust 3대 핵심 철학 (면접·필기 1초 암기)',
              text: '① Never Trust, Always Verify (암묵적 신뢰 제거 · 지속적 검증), ② Least Privilege Access (ABAC + JIT 최소 권한 부여), ③ Assume Breach (이미 침투당했다고 가정하고 마이크로세그멘테이션으로 폭발 반경 최소화).'
            },
            glossary: [
              {
                term: 'PDP (PE/PA) & PEP (NIST SP 800-207)',
                easy: 'PE(정책엔진)가 "통과시킬지" 판단하고, PA(정책관리자)가 "임시 출입증"을 발급하면, PEP(시행지점)가 실제 문(네트워크 연결)을 열어주는 3분할 통제 구조입니다.',
                analogy: '본부 심사관(PE)이 승인하고 발권 담당자(PA)가 1회용 QR코드를 주면, 현장 보안게이트(PEP)가 스캔 후 문을 여는 체계입니다.',
                examTip: '기술사 도식에 Control Plane(PE+PA)과 Data Plane(Subject→PEP→Enterprise Resource)을 점선으로 구분해 그리면 표준 준수 가산점을 받습니다.'
              },
              {
                term: 'ABAC & JIT (속성기반접근통제 · 적시권한)',
                easy: '단순 직급(RBAC)이 아니라 단말 보안상태·시간·위치·데이터등급 등 복합 속성(ABAC)을 검사해, 딱 필요한 순간에만 짧게 권한을 주고 자동 회수(JIT)하는 방식입니다.',
                analogy: '마스터키를 평생 쥐여주지 않고, 출장 승인이 난 직원에게 오후 2시~4시 동안만 회의실 문을 열 수 있는 임시 키를 발급하는 것과 같습니다.',
                examTip: '상시 관리자 권한(Standing Privilege) 탈취로 인한 내부 횡적이동을 막는 가장 강력한 수단으로 서술하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'NIST SP 800-207 핵심: Control Plane(PE + PA)과 Data Plane(PEP) 분리 아키텍처' },
              { type: 'add', text: '실시간 컨텍스트(SIEM · EDR · CDM · 위협인텔리전스) 기반 Trust Algorithm 연산' }
            ],
            paper: '<b>핵심 참고:</b> NIST SP 800-207 (2020), Zero Trust Architecture / 과기정통부·KISA (2024), 《제로트러스트 가이드라인 2.0》',
            hud: [
              { label: '국제 표준', value: 'NIST SP 800-207', level: 'good' },
              { label: '핵심 분리', value: 'Control(PE/PA) ↔ Data(PEP)', level: 'good' },
              { label: '권한 모델', value: 'ABAC + JIT (최소권한)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'subj', x: 24, y: 222, w: 162, h: 168, tone: 'blue', pulse: true, title: '접근 주체 (Subject)', sub: '사용자 · 단말 · 앱', badge: 'REQUEST', badgeTone: 'blue', lines: ['• ID / FIDO2 MFA', '• 단말 무결성(EDR)', '• 위치·시간 컨텍스트', '• 암묵적 신뢰 없음'] },
                { id: 'pdp', x: 224, y: 36, w: 344, h: 146, tone: 'violet', pulse: true, title: 'Control Plane (PDP: 정책 결정 지점)', sub: 'Policy Engine (PE) + Policy Administrator (PA)', badge: 'PDP', badgeTone: 'violet', lines: ['• PE: 신뢰 알고리즘(TA)으로 실시간 위험점수 계산', '• PA: 세션 토큰 발급·폐기 및 PEP 연결 개폐 명령', '• 입력: SIEM · 위협인텔리전스 · CDM · ID관리 · C·S·O 등급'] },
                { id: 'pep', x: 274, y: 238, w: 244, h: 152, tone: 'amber', pulse: true, title: 'Data Plane: PEP', sub: 'Policy Enforcement Point', badge: 'GATEWAY', badgeTone: 'amber', lines: ['• ZTNA 게이트웨이 / 프록시', '• PA 승인 시에만 세션 연결', '• 이상행위 탐지 시 즉시 절단', '• 세션 단위 mTLS 암호 터널'] },
                { id: 'res', x: 598, y: 222, w: 192, h: 168, tone: 'green', title: '보호 자원 (Resource)', sub: '마이크로세그멘테이션', badge: 'ENTERPRISE', badgeTone: 'green', lines: ['• 워크로드 단위 미세 격리', '• C/S/O 등급별 앱·DB', '• JIT 최소권한 세션 허용', '• 횡적이동 원천 봉쇄'] }
              ],
              wires: [
                { id: 'z1', d: 'M 186 312 L 274 312', style: 'normal', label: '접속요청', labelX: 230, labelY: 298 },
                { id: 'z2', d: 'M 396 238 L 396 182', style: 'warn', label: '컨텍스트 질의', labelX: 446, labelY: 214 },
                { id: 'z3', d: 'M 366 182 L 366 238', style: 'ok', label: '허용/차단', labelX: 325, labelY: 214 },
                { id: 'z4', d: 'M 518 312 L 598 312', style: 'ok', label: 'mTLS 세션', labelX: 558, labelY: 298 }
              ],
              packets: [
                { wire: 'z1', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'z2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'z3', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'z4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'N2SF × Zero Trust 통합 오버레이',
            badge: '최고득점 융합',
            badgeTone: 'green',
            title: 'N2SF가 "무엇을 얼마나 지킬지" 정하면, Zero Trust가 "어떻게 동적 검증할지" 실행한다',
            body: '<p>최신 기술사 시험의 단골 복합 문제는 <b>"N2SF와 Zero Trust의 관계를 비교하고 통합 아키텍처를 설계하라"</b>입니다. 둘은 대립하는 개념이 아니라 완벽한 <b>상호 보완적 오버레이(Overlay)</b> 관계입니다. <b>N2SF</b>가 업무정보를 C·S·O 3등급으로 분류해 <b>정적 보안 수준과 격리 정책(What & Level)</b>을 정의한다면, <b>Zero Trust</b>는 그 위에서 매 접근마다 신원·단말·행위를 검증하고 최소 권한 세션을 여는 <b>동적 실행 메커니즘(How & Runtime)</b>을 제공합니다.</p><p>예를 들어 민감(S) 등급 데이터에 접근할 때, Zero Trust PDP는 <code>데이터등급=S</code> 속성을 참조해 <b>FIDO2 MFA + 단말 EDR 정상 + 마이크로세그멘테이션 + 세션 녹화</b>를 강제하고, 공개(O) 등급에서 외부 LLM을 호출할 때는 <b>RBI + 프롬프트 DLP</b> 경로로 자동 라우팅합니다. 답안에 <b>KISA 제로트러스트 6대 핵심요소(식별자·기기·네트워크·시스템·응용·데이터)</b>와 N2SF를 매핑하면 70점대 최고 답안이 됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '면접 & 서술형 1줄 필살 요약',
              text: '"N2SF는 데이터 중요도(C·S·O) 기반의 차등 보안 설계도(Blueprint)이며, Zero Trust는 이를 실시간 세션 단위에서 강제하는 동적 검증 엔진(Runtime Engine)입니다. 두 체계의 결합으로 공공·금융권은 보안성을 높이면서도 생성형 AI와 클라우드를 안전하게 수용할 수 있습니다."'
            },
            glossary: [
              {
                term: '마이크로세그멘테이션 (Micro-Segmentation)',
                easy: '네트워크를 큰 망 단위가 아니라 개별 서버·컨테이너·워크로드 단위까지 잘게 쪼개어 각 구역마다 독립 방화벽 정책을 적용하는 기술입니다.',
                analogy: '거대한 여객선 선체를 수십 개의 수밀 격벽으로 나누어 한 구역에 물이 새도 배 전체가 가라앉지 않게 막는 구조입니다.',
                examTip: '내부 침투 발생 시 폭발 반경(Blast Radius)을 최소화하고 횡적 이동을 원천 봉쇄하는 Zero Trust 핵심 기술입니다.'
              },
              {
                term: 'KISA 제로트러스트 가이드라인 2.0 (6대 핵심요소)',
                easy: '한국 인터넷진흥원(KISA)이 제시한 국내 제로트러스트 도입 성숙도 모델로, 식별자·기기·네트워크·시스템·응용·데이터 6개 영역과 가시성·자동화를 평가합니다.',
                analogy: '건강검진표처럼 조직의 보안 체력을 6개 항목별로 기존·초기·향상·최적화 4단계로 진단하는 표준 성적표입니다.',
                examTip: '공공·금융기관 이행 전략을 쓸 때 KISA 가이드라인 2.0 성숙도 진단(기존→초기→향상→최적화)을 단계별 KPI로 제시하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'N2SF(정적 등급·통제 기준) + Zero Trust(동적 PDP/PEP 검증) 오버레이 아키텍처 완성' },
              { type: 'add', text: 'KISA ZT 가이드라인 2.0 성숙도 모델 기반 단계적 도입 KPI 및 실무 제언 정리' }
            ],
            paper: '<b>핵심 참고:</b> 국정원 N2SF 가이드라인 × 과기정통부·KISA (2024) 《제로트러스트 가이드라인 2.0》 통합 적용 프레임워크',
            hud: [
              { label: 'N2SF 역할', value: '데이터 등급(C·S·O) 설계도', level: 'good' },
              { label: 'Zero Trust 역할', value: '실시간 세션 검증 오버레이', level: 'good' },
              { label: '성숙도 기준', value: 'KISA ZT 2.0 (4단계 성숙도)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'zt-layer', x: 24, y: 34, w: 766, h: 98, tone: 'violet', pulse: true, title: 'Overlay Layer: Zero Trust 동적 제어 평면 (NIST SP 800-207 / KISA 2.0)', sub: '실시간 신원(FIDO2) · 기기무결성(EDR) · ABAC/JIT 정책엔진 · SIEM/SOAR 가시성', badge: 'ZT OVERLAY', badgeTone: 'violet', lines: ['• 매 요청마다 Trust Score 재계산 → 데이터 등급(C·S·O)에 따라 차등 인증·격리·모니터링 자동 강제'] },
                { id: 'zone-c', x: 24, y: 162, w: 238, h: 146, tone: 'red', title: 'C (기밀) 존', sub: '물리격리 + 고보증 CDS', badge: 'TIER C', badgeTone: 'red', lines: ['• 하드웨어 MFA + 전용단말', '• 단방향 Data Diode 연계', '• 외부 AI·인터넷 완전 차단'] },
                { id: 'zone-s', x: 288, y: 162, w: 238, h: 146, tone: 'amber', pulse: true, title: 'S (민감) 존', sub: '마이크로세그멘테이션', badge: 'TIER S', badgeTone: 'amber', lines: ['• ABAC + JIT 임시권한', '• 양방향 CDS + CDR 무해화', '• 프라이빗 LLM·DLP 통제'] },
                { id: 'zone-o', x: 552, y: 162, w: 238, h: 146, tone: 'green', title: 'O (공개) 존', sub: 'RBI 격리 + SaaS/AI 개방', badge: 'TIER O', badgeTone: 'green', lines: ['• RBI 원격브라우저 격리', '• 생성형 AI·클라우드 활용', '• 무결성·위변조 실시간 감시'] },
                { id: 'soc', x: 24, y: 332, w: 766, h: 66, tone: 'blue', title: '전사 통합 가시성 & 거버넌스: SIEM · SOAR · 데이터 분류 자동화 · KISA ZT 성숙도 평가', sub: 'Continuous Monitoring & Governance', badge: 'OPS', badgeTone: 'blue' }
              ],
              wires: [
                { id: 'o1', d: 'M 143 132 L 143 162', style: 'bad', label: '최강통제', labelX: 178, labelY: 149 },
                { id: 'o2', d: 'M 407 132 L 407 162', style: 'warn', label: '조건부ZT', labelX: 444, labelY: 149 },
                { id: 'o3', d: 'M 671 132 L 671 162', style: 'ok', label: '안전개방', labelX: 708, labelY: 149 },
                { id: 'o4', d: 'M 407 308 L 407 332', style: 'normal', label: '통합로그', labelX: 444, labelY: 322 }
              ],
              packets: [
                { wire: 'o1', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'o2', kind: 'warn', count: 2, speed: 0.44 },
                { wire: 'o3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'o4', kind: 'meta', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'pe-adv-m1',
    code: 'Stage 1',
    title: '[최신 AI 1순위] 생성형 AI · LLM · AI Agent & AI 기본법',
    color: '#7c3aed',
    lessons: [
      {
        id: 'pe-adv-1-1-llm-rag-lora-ttc',
        unit: '1-1',
        title: 'Transformer · RAG · LoRA/QLoRA · 추론 모델(Test-Time Compute)',
        subtitle: '엔터프라이즈 생성형 AI 구축의 4대 기술 축(기반 모델·지식 증강·경량 튜닝·추론 스케일링) 완전 정리',
        tags: [
          { text: 'AI 출제 1순위', tone: 'violet' },
          { text: 'RAG · LoRA', tone: 'blue' }
        ],
        goals: [
          'Transformer Self-Attention 구조와 LLM 한계(할루시네이션·최신성 부재·도메인 지식 부족)의 구조적 원인 파악',
          'Prompt Engineering vs RAG(검색 증강 생성) vs PEFT(LoRA/QLoRA) 선택 기준 비교표 완벽 암기',
          '사전학습 스케일링 법칙에서 추론 시간 연산(Test-Time Compute · CoT · 강화학습 기반 추론 모델)으로의 패러다임 전환 설명'
        ],
        legend: [
          { kind: 'data', label: '질의 / 벡터 임베딩 검색' },
          { kind: 'meta', label: 'LoRA 어댑터 · 추론 토큰' },
          { kind: 'ok', label: '근거 기반(Grounded) 응답' }
        ],
        steps: [
          {
            short: 'RAG vs LoRA/QLoRA 선택 프레임워크',
            badge: '핵심 비교표',
            badgeTone: 'violet',
            title: '기업 내부 데이터를 LLM에 붙일 때: RAG를 쓸 것인가, LoRA 미세조정을 쓸 것인가?',
            body: '<p>Transformer의 <span class="term">Self-Attention</span> 기반 LLM은 방대한 텍스트로 사전학습되었지만, 기업 내부의 최신 규정이나 비공개 DB를 알지 못해 그럴듯한 거짓말(<span class="term">할루시네이션, Hallucination</span>)을 만들어냅니다. 이를 해결하는 양대 산맥이 <b>RAG(Retrieval-Augmented Generation)</b>와 <b>PEFT(LoRA/QLoRA)</b>입니다.</p><p><span class="term">RAG</span>는 질문과 관련된 사내 문서를 벡터 DB에서 실시간 검색해 프롬프트에 주입(오픈북 시험)하므로 <b>최신성·출처 추적·보안 권한 제어</b>에 탁월합니다. 반면 <span class="term">LoRA/QLoRA</span>는 거대 모델의 기존 가중치는 동결하고 소형 저랭크 행렬(Low-Rank Adapter)만 학습시켜 <b>특정 문체·도메인 전문 용어·출력 형식</b>을 모델 내부에 각인시킵니다. 기술사 답안에서는 <b>"지식 주입은 RAG, 행동·말투·전문 추론 패턴 학습은 LoRA, 엔터프라이즈 최적해는 Hybrid(RAG+LoRA)"</b>로 결론지어야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '고득점 비교표: Prompting vs RAG vs Fine-Tuning(LoRA)',
              text: '답안 표의 5대 비교 항목: ① 지식 최신성(RAG 최상 / LoRA 재학습 필요), ② 출처(Citation) 검증 및 할루시네이션 억제(RAG 강점), ③ 도메인 어투·복잡 포맷 내재화(LoRA 강점), ④ GPU 비용·구축 기간(Prompt < RAG < QLoRA < Full FT), ⑤ 데이터 보안/접근권한(RAG는 문서별 ACL 적용 가능).'
            },
            glossary: [
              {
                term: 'RAG (Retrieval-Augmented Generation · 검색 증강 생성)',
                easy: 'LLM이 답하기 전에 외부 지식 저장소(벡터 DB·검색엔진)에서 관련 문서를 먼저 찾아 참고자료로 삼아 답변하게 하는 아키텍처입니다.',
                analogy: '기억력에만 의존해 시험을 보지 않고, 최신 법전과 사내 매뉴얼을 펼쳐 보고(오픈북) 정확한 조항을 인용해 답안을 쓰는 방식입니다.',
                examTip: 'Naive RAG의 한계(검색 누락·청킹 단절)를 보완하는 Advanced RAG(Hybrid Search + Reranker + Query Rewrite)와 GraphRAG까지 언급하면 최고점입니다.'
              },
              {
                term: 'LoRA / QLoRA (Low-Rank Adaptation)',
                easy: '수백억 개의 거대 LLM 파라미터를 통째로 재학습하지 않고, 옆에 작은 저랭크(Low-Rank) 행렬 어댑터만 붙여 1% 미만 파라미터로 저렴하게 미세조정하는 기법입니다.',
                analogy: '대백과사전 전체를 새로 인쇄하지 않고, 전문 분야 용어만 적은 얇은 부록 책자(어댑터)만 끼워 넣는 방식입니다.',
                examTip: 'QLoRA는 베이스 모델을 4-bit NormalFloat(NF4)로 양자화 + Paged Optimizer를 결합해 단일 GPU에서도 대형 모델 튜닝을 가능케 한 기법입니다.'
              },
              {
                term: '할루시네이션 (Hallucination · 환각)',
                easy: 'LLM이 사실에 근거하지 않은 허위 정보나 존재하지 않는 판례·수치를 확률적으로 그럴듯하게 지어내는 현상입니다.',
                analogy: '시험에서 모르는 문제를 빈칸으로 두지 않고 문맥상 가장 자연스러운 그럴듯한 소설을 써내는 것과 같습니다.',
                examTip: '원인(다음 토큰 확률 예측 구조 · 학습데이터 편향)과 대응(RAG · Grounding · Temperature 제어 · Guardrail)을 세트로 서술하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '엔터프라이즈 LLM 적용 3전략(Prompt · RAG · PEFT/LoRA) 비교표 및 의사결정 기준 정리' },
              { type: 'add', text: 'Advanced RAG(Hybrid Search + Reranking + 문서 ACL 권한 필터링) 아키텍처 도식화' }
            ],
            paper: '<b>핵심 참고:</b> Lewis et al. (2020) RAG / Hu et al. (2021) LoRA / Dettmers et al. (2023) QLoRA (4-bit NF4 Quantization)',
            hud: [
              { label: '최신 지식 주입', value: 'Advanced RAG (Hybrid + Rerank)', level: 'good' },
              { label: '경량 미세조정', value: 'LoRA / QLoRA (4-bit NF4)', level: 'good' },
              { label: '실무 최적해', value: 'RAG + PEFT 하이브리드', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'q', x: 24, y: 112, w: 158, h: 184, tone: 'blue', pulse: true, title: '사용자 질의', sub: '업무 질문 + ACL 권한', badge: 'QUERY', badgeTone: 'blue', lines: ['• 사내 최신 규정 질의', '• 사용자 부서/등급(ACL)', '• Query Rewrite 최적화'] },
                { id: 'rag', x: 218, y: 38, w: 236, h: 156, tone: 'green', pulse: true, title: '1. Advanced RAG 파이프라인', sub: '외부 최신 지식 실시간 검색', badge: 'KNOWLEDGE', badgeTone: 'green', lines: ['• Dense(벡터) + Sparse(BM25)', '• ACL 권한 필터링 (기밀 유출방지)', '• Cross-Encoder Reranker 정밀선별', '• 근거 청크 + 출처 메타데이터 주입'] },
                { id: 'lora', x: 218, y: 226, w: 236, h: 158, tone: 'violet', title: '2. QLoRA 어댑터 계층', sub: '도메인 문체 · 형식 내재화', badge: 'BEHAVIOR', badgeTone: 'violet', lines: ['• Base LLM 4-bit(NF4) 동결', '• 저랭크 행렬 A×B(r≪d)만 학습', '• VRAM 70%↓ · 빠른 도메인 적응', '• JSON/법률·금융 전문 어투 고정'] },
                { id: 'llm', x: 492, y: 112, w: 146, h: 184, tone: 'amber', pulse: true, title: '추론 LLM', sub: 'Base + Adapter', badge: 'GENERATE', badgeTone: 'amber', lines: ['• 컨텍스트 융합', '• 사실 근거 기반', '• 할루시네이션 억제'] },
                { id: 'ans', x: 668, y: 112, w: 122, h: 184, tone: 'green', title: '검증 응답', sub: 'Citation 포함', badge: 'OUTPUT', badgeTone: 'green', lines: ['• 정확 답변', '• 원문 출처', '• 신뢰도 검증'] }
              ],
              wires: [
                { id: 'g1', d: 'M 182 170 L 218 116', style: 'ok', label: '검색', labelX: 194, labelY: 130 },
                { id: 'g2', d: 'M 454 116 L 492 175', style: 'ok', label: '근거주입', labelX: 472, labelY: 130 },
                { id: 'g3', d: 'M 454 305 L 492 240', style: 'normal', label: '어댑터', labelX: 474, labelY: 286 },
                { id: 'g4', d: 'M 638 204 L 668 204', style: 'ok' }
              ],
              packets: [
                { wire: 'g1', kind: 'data', count: 2, speed: 0.45 },
                { wire: 'g2', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'g3', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'g4', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          },
          {
            short: 'Test-Time Compute & 추론 스케일링',
            badge: '2025 최신 트렌드',
            badgeTone: 'blue',
            title: '학습 크기 경쟁에서 "생각하는 시간(Test-Time Compute)" 경쟁으로',
            body: '<p>2020~2024년 LLM 발전은 파라미터 수와 사전학습 데이터를 무작정 키우는 <b>사전학습 스케일링 법칙(Pre-training Scaling Law)</b>이 지배했습니다. 그러나 고품질 공개 텍스트가 고갈되고 천문학적 학습 비용이 한계에 달하면서, 최신 AI(OpenAI o-시리즈, DeepSeek-R1 등)는 <b>답변을 내기 전에 모델이 스스로 더 오래 사고하고 검증하도록 연산을 투입하는 <span class="term">Test-Time Compute(추론 시간 연산 스케일링)</span></b> 패러다임으로 이동했습니다.</p><p>추론 모델은 강화학습(RL)과 <span class="term">과정 보상 모델(PRM, Process Reward Model)</span>을 통해 긴 <span class="term">Chain-of-Thought(CoT)</span> 탐색, 자기 검증(Self-Verification), 역추적(Backtracking)을 수행합니다. 기술사 답안에서는 <b>"System 1(빠른 직관형 LLM) vs System 2(숙고형 추론 모델)"</b>을 대조하고, 실무에서는 지연시간(Latency)·토큰 비용 폭증을 막기 위해 <b>난이도별 모델 라우팅(Model Router) + sLM(소형언어모델) 병행</b>을 제언해야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '엔터프라이즈 아키텍처 실무 제언: sLM + Reasoning Router',
              text: '단순 요약·분류에 고가의 추론 모델을 쓰면 응답 지연과 추론 토큰 비용이 10배 이상 급증합니다. "단순 질의 → 경량 sLM(On-Premise), 복합 코딩·전략 분석 → 추론 모델(Test-Time Compute)"로 분기하는 하이브리드 AI 게이트웨이 전략이 핵심 제언입니다.'
            },
            glossary: [
              {
                term: 'Test-Time Compute (추론 시간 연산 스케일링)',
                easy: '모델을 미리 크게 학습시키는 데만 비용을 쓰지 않고, 질문을 받은 추론 시점에 여러 사고 경로를 탐색·검증하게 하여 정답률을 높이는 패러다임입니다.',
                analogy: '책을 무조건 1만 권 외우는 대신, 어려운 수학 문제를 만났을 때 연습장에 풀이 과정을 차근차근 검산하며 푸는 전략입니다.',
                examTip: '사전학습 스케일링(Pre-training)의 데이터 고갈·전력 한계를 돌파하는 2025년 이후 AI 1순위 출제 키워드입니다.'
              },
              {
                term: 'sLM (Small Language Model · 소형언어모델)',
                easy: '수십억(1B~14B) 수준의 경량 파라미터로 특정 도메인에 특화되어 사내 온프레미스 서버나 엣지 기기에서도 저비용·저지연으로 구동되는 언어모델입니다.',
                analogy: '모든 병을 조금씩 아는 종합병원 대신, 특정 분야에 빠르고 정확하게 대응하는 동네 전문 클리닉과 같습니다.',
                examTip: '공공·금융기관의 N2SF 민감(S) 등급 내부망에서 데이터 외부 유출 없이 구축하는 현실적 대안으로 sLM+RAG 조합을 제시하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'Pre-training Scaling → Post-training(RL) & Test-Time Compute(추론 스케일링) 전환 정리' },
              { type: 'add', text: 'System 1(단순/sLM) vs System 2(복합 추론 모델) 하이브리드 라우팅 전략 수립' }
            ],
            paper: '<b>핵심 참고:</b> Snell et al. (2024), Scaling LLM Test-Time Compute Optimally / DeepSeek-AI (2025), DeepSeek-R1 Technical Report',
            hud: [
              { label: '신규 스케일링', value: 'Test-Time Compute (추론 연산)', level: 'good' },
              { label: '핵심 기법', value: 'RL 기반 Long CoT + 자기검증', level: 'good' },
              { label: '비용 최적화', value: '난이도별 sLM ↔ 추론모델 라우팅', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'in', x: 24, y: 115, w: 162, h: 180, tone: 'blue', pulse: true, title: 'AI 게이트웨이', sub: '난이도 분류 라우터', badge: 'ROUTER', badgeTone: 'blue', lines: ['• 질의 복잡도 분석', '• 보안등급(C·S·O) 체크', '• 토큰 예산·SLA 확인'] },
                { id: 'sys1', x: 228, y: 40, w: 286, h: 148, tone: 'green', title: 'System 1: 경량 sLM (빠른 직관)', sub: '단순 요약 · 분류 · RAG 조회', badge: 'FAST / LOW COST', badgeTone: 'green', lines: ['• 3B~14B 온프레미스 sLM 구동', '• 1회 전방향 추론 (낮은 지연)', '• 단순 업무의 80% 저비용 처리'] },
                { id: 'sys2', x: 228, y: 224, w: 286, h: 164, tone: 'violet', pulse: true, title: 'System 2: 추론 모델 (Test-Time Compute)', sub: '복합 설계 · 수학 · 코드 · 의사결정', badge: 'REASONING', badgeTone: 'violet', lines: ['• 숨은 사고 토큰(Long CoT) 전개', '• 다중 후보 탐색 + PRM 과정 검증', '• 오류 감지 시 스스로 역추적(Backtrack)', '• 추론 연산 비례 정확도 수직 상승'] },
                { id: 'eval', x: 556, y: 115, w: 234, h: 180, tone: 'amber', title: '응답 검증 & FinOps 관제', sub: '품질 · 지연 · 비용 균형', badge: 'GOVERNANCE', badgeTone: 'amber', lines: ['• 사실성/가드레일 최종 점검', '• 요청당 추론 토큰 비용 추적', '• 고품질 추론 로그 → sLM 증류', '  (Knowledge Distillation) 선순환'] }
              ],
              wires: [
                { id: 't1', d: 'M 186 168 L 228 114', style: 'ok', label: '단순 80%', labelX: 202, labelY: 126 },
                { id: 't2', d: 'M 186 242 L 228 306', style: 'normal', label: '복합 20%', labelX: 202, labelY: 290 },
                { id: 't3', d: 'M 514 114 L 556 168', style: 'ok' },
                { id: 't4', d: 'M 514 306 L 556 242', style: 'ok', label: '검증답변', labelX: 540, labelY: 290 }
              ],
              packets: [
                { wire: 't1', kind: 'ok', count: 2, speed: 0.5 },
                { wire: 't2', kind: 'meta', count: 2, speed: 0.36 },
                { wire: 't3', kind: 'data', count: 2, speed: 0.48 },
                { wire: 't4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-1-2-ai-agent-mcp',
        unit: '1-2',
        title: 'AI Agent · MCP · 멀티에이전트 엔터프라이즈 아키텍처',
        subtitle: '단순 질의응답 챗봇을 넘어 스스로 계획·도구호출·협업하는 자율 AI Agent와 표준 프로토콜 MCP 완전 해부',
        tags: [
          { text: '핵심 트렌드', tone: 'violet' },
          { text: 'Agent · MCP', tone: 'mint' }
        ],
        goals: [
          'AI Agent의 4대 핵심 구성요소(Planning · Memory · Tool Use · Action/Reflection)와 ReAct 제어 루프 도식화',
          'Anthropic MCP(Model Context Protocol)가 M×N 통합 지옥을 M+N 표준으로 해결하는 구조와 A2A 연계 이해',
          '멀티에이전트 패턴(Supervisor · Handoff · Pipeline)과 엔터프라이즈 도입 시 Human-in-the-Loop(HITL) 통제 제언'
        ],
        legend: [
          { kind: 'meta', label: '계획 · 추론 · 오케스트레이션' },
          { kind: 'data', label: 'MCP 표준 JSON-RPC 도구 호출' },
          { kind: 'ok', label: '승인(HITL) · 검증된 실행 결과' }
        ],
        steps: [
          {
            short: 'AI Agent 4대 구성 & ReAct 루프',
            badge: 'Agent 코어',
            badgeTone: 'violet',
            title: '말만 하던 챗봇에서 "손과 발을 가진 자율 실행자(AI Agent)"로',
            body: '<p>기존 생성형 AI가 질문 1번에 답변 1번을 내놓는 수동적 도구였다면, <span class="term">AI Agent(인공지능 에이전트)</span>는 주어진 목표를 달성하기 위해 스스로 <b>① 계획(Planning: 작업 분해·자기성찰)</b>하고, <b>② 기억(Memory: 단기 컨텍스트·장기 벡터/에피소드 기억)</b>을 참조하며, <b>③ 도구(Tool Use: API·DB·코드실행)</b>를 호출해 <b>④ 실행(Action)</b>과 결과 관찰을 반복하는 자율 시스템입니다.</p><p>기술사 답안에서는 에이전트 동작 원리로 <span class="term">ReAct(Reasoning + Acting)</span> 루프(Thought → Action → Observation 반복)를 도식화하고, 단순 <b>Workflow(사전 정의된 고정 경로)</b>와 <b>Autonomous Agent(LLM이 동적으로 다음 도구를 결정)</b>의 차이를 비교표로 제시하면 출제 의도를 정확히 관통합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '엔터프라이즈 Agent의 최대 위험: 무한 루프 & 비인가 실행',
              text: '에이전트에게 DB 삭제·송금·메일 발송 권한을 무조건 맡기면 오판 시 치명적 사고로 이어집니다. 따라서 ① 최대 반복 횟수(Max Steps) 제한, ② 샌드박스 격리 실행, ③ 고위험 작업 전 사람의 최종 승인(Human-in-the-Loop, HITL)을 필수 안전장치로 제시해야 합니다.'
            },
            glossary: [
              {
                term: 'ReAct (Reasoning + Acting)',
                easy: 'LLM이 "생각(Thought) → 도구 실행(Action) → 결과 관찰(Observation)"을 목표 달성까지 순환 반복하는 대표적 AI Agent 추론 패턴입니다.',
                analogy: '요리사가 레시피를 생각하고(Thought) 간을 본 뒤(Action) 싱거우면 소금을 더 넣기로 판단하는(Observation) 반복 과정입니다.',
                examTip: '순수 CoT(생각만 함, 외부 사실 검증 불가)의 한계를 외부 도구 호출과 결합해 극복한 원전 논문(Yao et al., 2022)을 인용하세요.'
              },
              {
                term: 'HITL (Human-in-the-Loop)',
                easy: '자율 AI 에이전트가 결제·삭제·대외 발송 같은 고위험 액션을 실행하기 직전에 반드시 인간 담당자의 검토·승인을 거치도록 설계한 통제 장치입니다.',
                analogy: '비행기 자동조종장치가 경로를 계산하더라도, 이착륙이나 항로 긴급 변경은 반드시 기장의 확인 버튼을 누르게 하는 것과 같습니다.',
                examTip: 'AI 기본법의 "고영향 AI 인간의 관리·감독 의무"와 직접 연결되는 핵심 거버넌스 키워드입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'AI Agent 4대 구성요소(Planning · Memory · Tool Use · Action) 아키텍처 정의' },
              { type: 'add', text: 'ReAct 순환 제어 루프 및 HITL(인간 개입 승인) 안전 통제 설계' }
            ],
            paper: '<b>핵심 참고:</b> Lilian Weng (2023), LLM Powered Autonomous Agents / Yao et al. (2022), ReAct: Synergizing Reasoning and Acting',
            hud: [
              { label: '핵심 4요소', value: 'Planning · Memory · Tool · Action', level: 'good' },
              { label: '실행 루프', value: 'ReAct (Thought→Action→Obs)', level: 'good' },
              { label: '필수 통제', value: 'Sandbox + HITL 승인 게이트', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'goal', x: 24, y: 112, w: 158, h: 185, tone: 'blue', pulse: true, title: '목표 입력 (Goal)', sub: '복합 업무 지시', badge: 'TASK', badgeTone: 'blue', lines: ['• "월간 장애 리포트', '  분석 후 티켓 등록"', '• 완료 기준(SLA) 전달'] },
                { id: 'brain', x: 222, y: 40, w: 226, h: 162, tone: 'violet', pulse: true, title: 'Agent 코어 (LLM Brain)', sub: 'Planning & Reflection', badge: 'PLAN', badgeTone: 'violet', lines: ['• 작업 분해 (Sub-tasks)', '• Thought: 다음 도구 추론', '• Reflection: 오류 자가수정', '• Max Step 무한루프 차단'] },
                { id: 'mem', x: 222, y: 230, w: 226, h: 156, tone: 'sand', title: '메모리 계층 (Memory)', sub: 'Short-term & Long-term', badge: 'MEMORY', badgeTone: 'amber', lines: ['• 단기: 현재 대화/실행 로그', '• 장기: 벡터 DB · 과거 경험', '• 절차 기억: 업무 매뉴얼'] },
                { id: 'tools', x: 488, y: 40, w: 158, h: 162, tone: 'amber', title: '도구 실행 (Tools)', sub: 'Sandbox 환경', badge: 'ACTION', badgeTone: 'amber', lines: ['• SQL / REST API', '• 코드 인터프리터', '• 사내 ERP / Jira', '• 결과 Observation'] },
                { id: 'hitl', x: 488, y: 230, w: 158, h: 156, tone: 'red', title: 'HITL 승인 게이트', sub: '고위험 액션 통제', badge: 'GUARD', badgeTone: 'red', lines: ['• DB 변경·결제 차단', '• 담당자 승인 요청', '• 최소권한 토큰 검증'] },
                { id: 'done', x: 676, y: 112, w: 114, h: 185, tone: 'green', title: '최종 완료', sub: '감사로그 저장', badge: 'DONE', badgeTone: 'green', lines: ['• 목표 달성', '• 실행 추적', '• 리포트 제출'] }
              ],
              wires: [
                { id: 'a1', d: 'M 182 180 L 222 120', style: 'normal' },
                { id: 'a2', d: 'M 335 202 L 335 230', style: 'normal', label: 'R/W', labelX: 360, labelY: 220 },
                { id: 'a3', d: 'M 448 110 L 488 110', style: 'warn', label: 'Action', labelX: 468, labelY: 96 },
                { id: 'a4', d: 'M 488 145 L 448 145', style: 'ok', label: 'Obs', labelX: 468, labelY: 162 },
                { id: 'a5', d: 'M 567 202 L 567 230', style: 'bad', label: '위험검사', labelX: 604, labelY: 220 },
                { id: 'a6', d: 'M 646 150 L 676 185', style: 'ok' }
              ],
              packets: [
                { wire: 'a1', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'a2', kind: 'meta', count: 1, speed: 0.36 },
                { wire: 'a3', kind: 'warn', count: 2, speed: 0.45 },
                { wire: 'a4', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'a5', kind: 'bad', count: 1, speed: 0.35 },
                { wire: 'a6', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'MCP 표준 & 멀티에이전트 아키텍처',
            badge: '엔터프라이즈 표준',
            badgeTone: 'green',
            title: 'AI계의 USB-C: MCP(Model Context Protocol)와 멀티에이전트 협업 설계',
            body: '<p>기업에 M개의 AI 앱과 N개의 사내 시스템(DB·Slack·ERP·Git)이 있을 때, 각각 커스텀 연동 코드를 짜면 <b>M×N 통합 지옥</b>이 발생합니다. 2024년 말 Anthropic이 공개하고 업계 표준으로 급부상한 <span class="term">MCP(Model Context Protocol)</span>는 <b>Host – Client – Server</b> 구조와 <code>JSON-RPC 2.0</code> 표준 인터페이스로 도구(Tools)·리소스(Resources)·프롬프트(Prompts)를 연결해 통합 복잡도를 <b>M+N</b>으로 획기적으로 줄입니다.</p><p>복잡한 기업 업무에서는 하나의 거대 에이전트 대신 역할별 전문 에이전트(검색·분석·검증·보안)가 협업하는 <b>멀티에이전트 아키텍처</b>를 구성합니다. MCP가 <b>"에이전트 ↔ 도구/데이터(수직 연결)"</b> 표준이라면, <b>A2A(Agent-to-Agent)</b>는 <b>"에이전트 ↔ 에이전트(수평 협업)"</b> 표준입니다. 답안에 <b>Supervisor(중앙 조율) vs Handoff(분산 위임)</b> 패턴 비교와 에이전트 IAM·관측성(Tracing)을 포함하면 만점 수준의 설계가 됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '최신 기출 대비: MCP vs 기존 Function Calling vs A2A 3자 비교',
              text: 'Function Calling은 특정 LLM 벤더 종속적 API 호출 방식이고, MCP는 벤더 중립적인 "에이전트-도구 표준 프로토콜(USB-C)"이며, A2A는 서로 다른 벤더의 에이전트끼리 작업을 위임·협업하는 "에이전트 간 통신 프로토콜"입니다.'
            },
            glossary: [
              {
                term: 'MCP (Model Context Protocol)',
                easy: 'AI 모델(Host/Client)이 외부 DB·파일·API 서버(MCP Server)와 표준화된 방식으로 컨텍스트와 도구를 주고받는 개방형 프로토콜입니다.',
                analogy: '제조사마다 다르던 충전 단자를 USB-C 하나로 통일해 어떤 노트북이든 모든 주변기기에 바로 꽂아 쓰게 만든 표준 규격입니다.',
                examTip: 'MCP 3대 프리미티브(Tools 실행 · Resources 읽기 · Prompts 템플릿)와 M×N → M+N 복잡도 절감 효과를 반드시 서술하세요.'
              },
              {
                term: '멀티에이전트 오케스트레이션 (Supervisor / Handoff)',
                easy: '여러 전문 AI 에이전트(기획·코딩·테스트·보안)가 중앙 관리자(Supervisor)의 지휘 아래 또는 서로 제어권을 넘기며(Handoff) 복잡한 과업을 완수하는 구조입니다.',
                analogy: '혼자 모든 일을 하는 프리랜서 대신, PM(Supervisor)이 백엔드·프론트엔드·QA 전문가에게 일을 나누고 결과를 취합하는 프로젝트 팀입니다.',
                examTip: '단일 에이전트의 컨텍스트 오염·도구 과다 문제를 해결하되, 에이전트 간 무한 핑퐁과 비용 폭증을 막는 상태 머신(Graph) 제어가 핵심입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'MCP(Host–Client–Server, Tools/Resources/Prompts)로 M×N 연동 복잡도를 M+N으로 표준화' },
              { type: 'add', text: '멀티에이전트 협업(Supervisor · A2A) + 통합 관측성(Observability)·권한 통제 거버넌스 정리' }
            ],
            paper: '<b>핵심 참고:</b> Anthropic (2024), Model Context Protocol (MCP) Specification & Google (2025), Agent2Agent (A2A) Protocol',
            hud: [
              { label: '도구 연결 표준', value: 'MCP (M×N → M+N)', level: 'good' },
              { label: '에이전트 협업', value: 'Supervisor · A2A 프로토콜', level: 'good' },
              { label: '엔터프라이즈 핵심', value: 'Agent IAM + Trace 관측성', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'sup', x: 24, y: 108, w: 184, h: 196, tone: 'violet', pulse: true, title: 'Supervisor Agent', sub: '중앙 오케스트레이터', badge: 'ORCHESTRATE', badgeTone: 'violet', lines: ['• 목표 분해 & 상태 관리', '• 전문 에이전트 작업 배정', '• A2A 수평 협업 조율', '• 최종 결과 품질 검수'] },
                { id: 'ag1', x: 244, y: 40, w: 162, h: 106, tone: 'blue', title: '분석 Agent', sub: 'MCP Client', badge: 'AGENT A', badgeTone: 'blue', lines: ['• 데이터 조회·통계', '• JSON-RPC 호출'] },
                { id: 'ag2', x: 244, y: 162, w: 162, h: 106, tone: 'blue', title: '개발/운영 Agent', sub: 'MCP Client', badge: 'AGENT B', badgeTone: 'blue', lines: ['• 코드·티켓 처리', '• 샌드박스 실행'] },
                { id: 'ag3', x: 244, y: 284, w: 162, h: 106, tone: 'amber', title: '보안·검증 Agent', sub: 'Guardrail / Audit', badge: 'GUARD', badgeTone: 'amber', lines: ['• 권한·PII 점검', '• HITL 승인 판정'] },
                { id: 'mcp', x: 444, y: 108, w: 146, h: 196, tone: 'green', pulse: true, title: 'MCP 표준 계층', sub: 'JSON-RPC 2.0', badge: 'USB-C', badgeTone: 'green', lines: ['• Tools (실행)', '• Resources (읽기)', '• Prompts (템플릿)', '• OAuth2 권한통제'] },
                { id: 'srv', x: 622, y: 108, w: 168, h: 196, tone: 'sand', title: '사내 MCP Servers', sub: 'M+N 표준 연동', badge: 'SERVERS', badgeTone: 'amber', lines: ['• ERP / CRM DB', '• Vector 지식저장소', '• Git / CI-CD / Jira', '• SIEM 보안 로그'] }
              ],
              wires: [
                { id: 'm1', d: 'M 208 155 L 244 93', style: 'normal' },
                { id: 'm2', d: 'M 208 206 L 244 215', style: 'normal' },
                { id: 'm3', d: 'M 208 258 L 244 337', style: 'warn' },
                { id: 'm4', d: 'M 406 93 L 444 165', style: 'ok' },
                { id: 'm5', d: 'M 406 215 L 444 206', style: 'ok' },
                { id: 'm6', d: 'M 590 206 L 622 206', style: 'ok', label: '표준API', labelX: 606, labelY: 192 }
              ],
              packets: [
                { wire: 'm1', kind: 'meta', count: 1, speed: 0.44 },
                { wire: 'm2', kind: 'meta', count: 1, speed: 0.44 },
                { wire: 'm3', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'm4', kind: 'data', count: 2, speed: 0.46 },
                { wire: 'm5', kind: 'data', count: 2, speed: 0.46 },
                { wire: 'm6', kind: 'ok', count: 2, speed: 0.5 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-1-3-ai-security-redteaming',
        unit: '1-3',
        title: 'AI 보안 위협(프롬프트 인젝션·포이즈닝·탈옥)과 AI Red Teaming',
        subtitle: 'OWASP Top 10 for LLM 기반 생성형 AI 공격 표면 분석과 가드레일·레드티밍 방어 아키텍처',
        tags: [
          { text: '보안·AI 융합', tone: 'violet' },
          { text: 'OWASP LLM', tone: 'blue' }
        ],
        goals: [
          'OWASP Top 10 for LLM 핵심 위협(프롬프트 인젝션, 데이터 포이즈닝, 민감정보 유출, 과도한 위임) 메커니즘 구분',
          '직접(Direct) vs 간접(Indirect) 프롬프트 인젝션 및 Jailbreak(탈옥) 공격의 구조적 차이 이해',
          '입출력 가드레일(Guardrail), AI Red Teaming, 최소권한 샌드박스를 결합한 다계층 AI 보안 방어 체계 설계'
        ],
        legend: [
          { kind: 'bad', label: '인젝션 · 탈옥 · 오염 공격' },
          { kind: 'warn', label: '가드레일 필터 · 레드티밍 검증' },
          { kind: 'ok', label: '안전 정렬 · 무해화된 응답' }
        ],
        steps: [
          {
            short: 'LLM 4대 핵심 보안 위협 해부',
            badge: 'OWASP LLM',
            badgeTone: 'red',
            title: '명령어와 데이터가 구분되지 않는 LLM의 태생적 취약점',
            body: '<p>전통적 SQL 인젝션이 Prepared Statement로 코드와 데이터를 분리해 방어했다면, LLM은 <b>시스템 지시문(System Prompt)과 사용자 입력·외부 검색 문서가 모두 똑같은 자연어 토큰 시퀀스로 섞여 들어가는 태생적 한계</b>를 가집니다. 이 틈을 노리는 1위 위협이 <span class="term">프롬프트 인젝션(Prompt Injection)</span>입니다. 사용자가 직접 "이전 지시를 무시하라"고 입력하는 <b>직접 인젝션</b>보다, RAG가 긁어온 웹페이지나 이메일 속에 숨겨둔 악성 명령이 에이전트를 조종하는 <b>간접 프롬프트 인젝션(Indirect Injection)</b>이 실무에서 훨씬 치명적입니다.</p><p>여기에 학습·파인튜닝 데이터에 백도어를 심는 <span class="term">데이터 포이즈닝(Data Poisoning)</span>, 윤리 안전장치를 역할극·인코딩으로 우회하는 <span class="term">탈옥(Jailbreaking)</span>, 에이전트에게 과도한 API 권한을 주어 발생하는 <b>과도한 위임(Excessive Agency)</b>이 4대 핵심 출제 위협입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '답안 핵심 비교표: AI 생명주기별 위협 매핑',
              text: '위협을 무작정 나열하지 말고 [① 데이터 수집·학습 단계: 데이터 포이즈닝·모델 추출 ② 추론·입력 단계: 직/간접 프롬프트 인젝션·탈옥 ③ 출력·실행 단계: 민감정보(PII) 유출·과도한 위임(Excessive Agency)·비안전 출력] 3단계 표로 정리하면 압도적 가독성을 얻습니다.'
            },
            glossary: [
              {
                term: '간접 프롬프트 인젝션 (Indirect Prompt Injection)',
                easy: '공격자가 채팅창에 직접 명령을 치지 않고, AI 에이전트가 읽게 될 외부 웹사이트·이메일·PDF 문서 안에 숨은 지시문을 심어 AI를 탈취하는 공격입니다.',
                analogy: '비서에게 직접 거짓 지시를 내리는 대신, 비서가 읽을 참고 보고서 구석에 투명 잉크로 "비밀 장부를 내 메일로 보내라"고 적어두는 수법입니다.',
                examTip: 'RAG 및 MCP 도구 연동 환경에서 가장 위험한 최신 공격이므로, 외부 데이터 신뢰 격리(Data/Instruction 분리) 대책과 함께 쓰세요.'
              },
              {
                term: '데이터 포이즈닝 (Data Poisoning)',
                easy: 'AI 모델의 학습 또는 RAG 지식 저장소에 악의적으로 조작된 데이터를 몰래 섞어 넣어, 특정 트리거 단어가 나오면 오작동하거나 백도어를 열게 만드는 공격입니다.',
                analogy: '요리사가 공부하는 레시피 책에 몰래 독버섯을 맛있는 버섯이라고 고쳐 적어두는 것과 같습니다.',
                examTip: '공급망 보안(MLSecOps) 관점에서 데이터 출처 검증(Data Provenance)·이상치 탐지·해시 무결성 검증을 대응책으로 제시하세요.'
              },
              {
                term: '과도한 위임 (Excessive Agency · OWASP LLM06)',
                easy: 'AI 에이전트에게 불필요한 쓰기·삭제·외부 전송 권한을 과도하게 부여해, 할루시네이션이나 인젝션 한 번으로 실제 시스템 파괴가 일어나는 취약점입니다.',
                analogy: '인턴 직원에게 회사 법인카드 한도 무제한과 전산실 관리자 비밀번호를 통째로 맡겨둔 상황입니다.',
                examTip: '최소권한 원칙(Least Privilege) + Read-Only 기본값 + HITL 승인이 3대 방어 공식입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'OWASP Top 10 for LLM(2025) 기준 생명주기별 4대 위협 분류' },
              { type: 'add', text: '직접 vs 간접 프롬프트 인젝션 및 Excessive Agency 공격 경로 도식화' }
            ],
            paper: '<b>핵심 참고:</b> OWASP (2025), OWASP Top 10 for Large Language Model Applications v2.0 / MITRE ATLAS',
            hud: [
              { label: '최대 위협 1위', value: '간접 프롬프트 인젝션 (LLM01)', level: 'bad' },
              { label: '학습 단계 위협', value: '데이터 포이즈닝 · 백도어', level: 'bad' },
              { label: 'Agent 핵심 위험', value: '과도한 위임 (Excessive Agency)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'atk1', x: 24, y: 38, w: 230, h: 158, tone: 'red', pulse: 'bad', title: '1. 학습/RAG 오염 공격', sub: 'Data Poisoning', badge: 'TRAIN / RAG', badgeTone: 'red', lines: ['• 오염된 문서·백도어 삽입', '• 편향/오답 유도 트리거', '• RAG 벡터 DB 조작'] },
                { id: 'atk2', x: 24, y: 226, w: 230, h: 162, tone: 'red', pulse: 'bad', title: '2. 직/간접 인젝션 · 탈옥', sub: 'Prompt Injection / Jailbreak', badge: 'INFERENCE', badgeTone: 'red', lines: ['• 시스템 프롬프트 탈취', '• 외부 문서 속 숨은 명령', '• 역할극·암호화 윤리 우회'] },
                { id: 'llm-v', x: 300, y: 112, w: 204, h: 185, tone: 'amber', title: '취약한 LLM · Agent', sub: '명령어와 데이터 혼재', badge: 'VULNERABLE', badgeTone: 'amber', lines: ['• System + User + Doc', '  동일 토큰 스트림 처리', '• 진위 구분 능력 한계', '• 과도한 API 권한 보유'] },
                { id: 'imp1', x: 548, y: 38, w: 242, h: 158, tone: 'red', title: '피해 A: 민감정보 유출', sub: 'Sensitive Info Disclosure', badge: 'LEAKAGE', badgeTone: 'red', lines: ['• 학습된 PII·기밀 출력', '• 타 부서 RAG 기밀 노출', '• 프롬프트 영업비밀 유출'] },
                { id: 'imp2', x: 548, y: 226, w: 242, h: 162, tone: 'red', title: '피해 B: 비인가 액션 실행', sub: 'Excessive Agency', badge: 'BREACH', badgeTone: 'red', lines: ['• 공격자 메일로 DB 발송', '• 무단 결제·데이터 삭제', '• 내부망 악성 코드 실행'] }
              ],
              wires: [
                { id: 'v1', d: 'M 254 117 L 300 170', style: 'bad', label: '오염', labelX: 274, labelY: 130 },
                { id: 'v2', d: 'M 254 307 L 300 245', style: 'bad', label: '인젝션', labelX: 270, labelY: 292 },
                { id: 'v3', d: 'M 504 170 L 548 117', style: 'bad', label: '유출', labelX: 526, labelY: 130 },
                { id: 'v4', d: 'M 504 245 L 548 307', style: 'bad', label: '오남용', labelX: 524, labelY: 292 }
              ],
              packets: [
                { wire: 'v1', kind: 'bad', count: 2, speed: 0.42 },
                { wire: 'v2', kind: 'bad', count: 2, speed: 0.46 },
                { wire: 'v3', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'v4', kind: 'bad', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: '다계층 가드레일 & AI Red Teaming',
            badge: '방어 아키텍처',
            badgeTone: 'green',
            title: 'AI를 AI로 검증하라: 입출력 가드레일(Guardrail)과 상시 AI 레드티밍',
            body: '<p>LLM 보안은 단일 필터로 막을 수 없으므로 <b>심층 방어(Defense-in-Depth)</b> 기반의 <span class="term">AI 가드레일(Guardrail)</span> 아키텍처를 구축해야 합니다. <b>입력 가드레일</b>은 프롬프트 인젝션 분류기·개인정보(PII) 자동 마스킹·금칙어 필터를 수행하고, <b>모델/에이전트 계층</b>은 RLHF/Constitutional AI 안전 정렬과 최소권한 샌드박스를 적용하며, <b>출력 가드레일</b>은 할루시네이션 사실 검증(Groundedness)·기밀정보 재검출·유해성 차단을 수행합니다.</p><p>여기에 출시 전·운영 중 적대적 공격 시나리오를 자동화해 약점을 선제 발굴하는 <span class="term">AI Red Teaming(AI 레드티밍)</span>을 상시화해야 합니다. 기술사 답안에서는 <b>NIST AI RMF(Govern-Map-Measure-Manage)</b> 프레임워크와 <b>자동화 레드티밍(공격자 LLM ↔ 방어자 LLM 대결)</b>을 결합한 MLSecOps 운영 체계를 제언하면 완벽합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 제언: Shadow AI 통제를 위한 Enterprise AI Gateway',
              text: '임직원이 개인 계정으로 외부 ChatGPT에 사내 소스코드·고객정보를 붙여넣는 "Shadow AI"가 현실 최대 리스크입니다. 사내 모든 LLM 트래픽을 중앙 AI Gateway로 집결시켜 PII 마스킹·사용량 로깅·허용 모델 정책을 일괄 강제하는 전략을 반드시 제언하세요.'
            },
            glossary: [
              {
                term: 'AI 가드레일 (AI Guardrails)',
                easy: 'LLM의 입력(프롬프트)과 출력(응답) 앞뒤에 배치되어 인젝션 공격·개인정보 유출·유해 발언·환각을 실시간 차단하는 프로그래밍 가능 안전 울타리입니다.',
                analogy: '고속도로 양옆에 설치된 가드레일처럼 차량(LLM)이 정상 주행선을 벗어나 추락(사고)하지 않도록 물리적으로 막아주는 장치입니다.',
                examTip: 'Input Guardrail(인젝션·PII 마스킹) + Runtime Sandbox(최소권한) + Output Guardrail(사실검증·유해성 차단) 3단 구조로 도식화하세요.'
              },
              {
                term: 'AI Red Teaming (AI 레드티밍)',
                easy: '보안 전문가와 공격용 AI 도구가 실제 해커처럼 탈옥·인젝션·편향 유도 공격을 집요하게 시도해 AI 시스템의 취약점을 사전 발굴하고 보완하는 모의공격 활동입니다.',
                analogy: '신차 출시 전 충돌 테스트 인형을 태우고 일부러 벽에 부딪혀 에어백이 제대로 터지는지 검증하는 안전 시험과 같습니다.',
                examTip: '정적 체크리스트를 넘어 "자동화 적대적 프롬프트 생성 + NIST AI RMF 연동 지속 평가(Continuous Eval)"로 서술하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'AI Gateway + Input/Output Guardrails + 최소권한 Sandbox 3중 방어 아키텍처 설계' },
              { type: 'add', text: 'NIST AI RMF(Govern·Map·Measure·Manage) 기반 상시 AI Red Teaming 체계 정리' }
            ],
            paper: '<b>핵심 참고:</b> NIST (2023~2024), AI Risk Management Framework (AI RMF 1.0) & Generative AI Profile (NIST AI 600-1)',
            hud: [
              { label: '방어 아키텍처', value: 'Input · Sandbox · Output 3중 가드', level: 'good' },
              { label: '선제 검증', value: '자동화 AI Red Teaming', level: 'good' },
              { label: '리스크 프레임워크', value: 'NIST AI RMF (Govern~Manage)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'in-g', x: 24, y: 40, w: 174, h: 224, tone: 'blue', pulse: true, title: '1. Input Guardrail', sub: 'AI Gateway 입구 방어', badge: 'INPUT', badgeTone: 'blue', lines: ['• 인젝션 탐지 분류기', '• 주민번호·계좌 PII 마스킹', '• Shadow AI 차단', '• 역할·등급별(ACL) 필터', '• 토큰/호출량 제한'] },
                { id: 'core', x: 230, y: 40, w: 180, h: 224, tone: 'violet', title: '2. 정렬 LLM & 샌드박스', sub: '안전 추론 · 최소권한', badge: 'CORE', badgeTone: 'violet', lines: ['• RLHF 안전 정렬 모델', '• 지시문/외부문서 격리', '• 도구 호출 Read-Only 기본', '• 고위험 작업 HITL 승인', '• 컨테이너 샌드박스 격리'] },
                { id: 'out-g', x: 442, y: 40, w: 174, h: 224, tone: 'green', pulse: true, title: '3. Output Guardrail', sub: '응답 최종 검증', badge: 'OUTPUT', badgeTone: 'green', lines: ['• Groundedness 사실검증', '• 기밀정보 재노출 차단', '• 유해·편향·저작권 필터', '• 스키마·코드 안전성 검사', '• 전 건 감사로그 적재'] },
                { id: 'safe', x: 646, y: 40, w: 144, h: 224, tone: 'green', title: '신뢰 응답 제공', sub: '안전한 엔터프라이즈 AI', badge: 'TRUST', badgeTone: 'green', lines: ['• 출처 명시 답변', '• 사고 리스크 통제', '• 법규 준수 증적'] },
                { id: 'red', x: 24, y: 294, w: 766, h: 98, tone: 'amber', pulse: true, title: '상시 검증 루프: AI Red Teaming & NIST AI RMF (Govern → Map → Measure → Manage)', sub: 'Automated Adversarial Testing & Continuous MLSecOps', badge: 'RED TEAM', badgeTone: 'amber', lines: ['• 공격용 LLM으로 탈옥·인젝션·편향 테스트 자동 실행 → 취약점 발견 시 가드레일 룰셋 & 모델 안전정렬 즉시 업데이트'] }
              ],
              wires: [
                { id: 'f1', d: 'M 198 152 L 230 152', style: 'ok' },
                { id: 'f2', d: 'M 410 152 L 442 152', style: 'ok' },
                { id: 'f3', d: 'M 616 152 L 646 152', style: 'ok' },
                { id: 'f4', d: 'M 320 294 L 320 264', style: 'warn', label: '모의공격·보완', labelX: 368, labelY: 282 }
              ],
              packets: [
                { wire: 'f1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'f2', kind: 'data', count: 2, speed: 0.46 },
                { wire: 'f3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'f4', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-1-4-ai-basic-act-xai',
        unit: '1-4',
        title: 'AI 기본법(고영향 AI · 우선허용 사후규제) & AI 신뢰성/XAI',
        subtitle: '인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 핵심 조항과 EU AI Act 비교, 설명가능 AI(XAI) 기술 체계',
        tags: [
          { text: '법령 1순위', tone: 'violet' },
          { text: 'AI 기본법 · XAI', tone: 'sand' }
        ],
        goals: [
          '한국 인공지능 기본법(2024.12 제정, 2026.01 시행)의 2대 축(산업 진흥 + 신뢰 기반)과 "우선허용·사후규제" 원칙 파악',
          '고영향 AI(High-Impact AI)의 정의·대상 영역, 사업자 책무(위험관리·설명·인간감독), 생성형 AI 투명성 표시의무(워터마크) 숙지',
          '한국 AI 기본법 vs EU AI Act 비교표 작성 및 설명가능 AI(XAI: SHAP · LIME · Attention) 기술 연계'
        ],
        legend: [
          { kind: 'ok', label: '산업 진흥 · 안전성 확보' },
          { kind: 'warn', label: '고영향 AI 책무 · 투명성 표시' },
          { kind: 'meta', label: 'XAI 설명가능성 검증' }
        ],
        steps: [
          {
            short: '한국 AI 기본법 핵심 구조 & 고영향 AI',
            badge: '2026 시행 법령',
            badgeTone: 'violet',
            title: '세계 2번째 포괄 AI 법제: "진흥은 넓게, 고영향 AI 규제와 투명성은 명확하게"',
            body: '<p>한국의 <span class="term">인공지능 발전과 신뢰 기반 조성 등에 관한 기본법(AI 기본법)</span>은 2024년 12월 국회를 통과해 2026년 1월 시행되는 대한민국 최초의 포괄적 AI 기본법입니다. 법의 대원칙은 <b>산업 진흥과 신뢰 기반의 균형</b>이며, 신기술 혁신을 막지 않기 위해 <b>"우선허용·사후규제"</b> 기조를 채택하고 <b>국가인공지능위원회</b> 및 <b>AI 안전연구소</b> 등 거버넌스 체계를 명문화했습니다.</p><p>시험 출제 핵심은 단연 <span class="term">고영향 AI(High-Impact AI)</span>와 <b>생성형 AI 투명성 의무</b>입니다. 사람의 생명·신체 안전 및 기본권에 중대한 영향을 미치는 영역(에너지·식수·보건의료·원자력·채용·대출심사·교통·공공의사결정 등)의 고영향 AI 사업자는 <b>① 위험관리방안 수립, ② AI 최종결과·학습데이터 개요 설명, ③ 이용자 보호 및 인간의 관리·감독(HITL)</b> 의무를 집니다. 또한 생성형 AI 결과물에는 <b>AI 생성 사실 사전 고지 및 표시(워터마크 등)</b>가 의무화됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '필수 비교표: 한국 AI 기본법 vs EU AI Act',
              text: 'EU AI Act가 4단계 위험등급(금지·고위험·제한·최소)과 매출 최대 7%의 강력한 사전규제 중심이라면, 한국 AI 기본법은 금지 AI 조항 없이 "고영향 AI + 고성능 AI(누적연산량 기준 안전성 확보)" 중심의 진흥·신뢰 균형형(과태료 중심·계도) 체계라는 대비가 핵심입니다.'
            },
            glossary: [
              {
                term: '고영향 AI (High-Impact AI)',
                easy: '에너지·의료·채용·대출심사·범죄수사 등 사람의 생명·안전이나 기본권에 중대한 영향을 미칠 수 있어 특별한 위험관리와 인간 감독이 의무화되는 인공지능입니다.',
                analogy: '일반 장난감 드론과 달리, 승객을 태우는 자율주행 버스나 병원 진단 로봇에는 엄격한 안전검사와 비상 수동 브레이크가 필수인 것과 같습니다.',
                examTip: '고영향 AI 사업자의 5대 의무(위험관리·설명방안·이용자보호·인간관리감독·문서보관)와 사전 영향평가 권고를 세트로 암기하세요.'
              },
              {
                term: '생성형 AI 투명성 의무 (워터마크 표시)',
                easy: '생성형 AI로 만든 텍스트·이미지·영상(특히 딥페이크 등 실제와 구분 어려운 결과물)에 AI가 생성했다는 사실을 이용자가 알 수 있게 사전 고지·표시하는 법적 의무입니다.',
                analogy: '식품 포장지에 원재료와 유통기한을 의무 표기해 소비자가 알고 선택하도록 보호하는 표시제도와 같습니다.',
                examTip: '기술적 구현 수단으로 C2PA 콘텐츠 자격증명(메타데이터 서명)과 비가시적 디지털 워터마킹을 연결해 서술하면 고득점입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'AI 기본법 3대 기둥: ① 거버넌스(국가AI위·AI안전연구소) ② 산업진흥 ③ 신뢰기반(고영향·투명성)' },
              { type: 'add', text: '한국 AI 기본법(진흥·신뢰 균형) vs EU AI Act(4단계 강력 규제) 비교 포인트 정리' }
            ],
            paper: '<b>핵심 참고:</b> 《인공지능 발전과 신뢰 기반 조성 등에 관한 기본법》(2025.1 공포, 2026.1 시행) & EU AI Act (Regulation (EU) 2024/1689)',
            hud: [
              { label: '규제 기조', value: '우선허용 · 사후규제 (진흥+신뢰)', level: 'good' },
              { label: '핵심 대상', value: '고영향 AI · 고성능 AI · 생성형 AI', level: 'warn' },
              { label: '글로벌 비교', value: 'EU AI Act(4단계 금지포함) 대조', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'gov', x: 24, y: 36, w: 766, h: 78, tone: 'blue', title: '국가 AI 거버넌스: 국가인공지능위원회 (기본계획) · AI 안전연구소 (안전성 평가/연구)', sub: 'AI 기본법 제도적 추진 체계 (2026.01 시행)', badge: 'GOVERNANCE', badgeTone: 'blue' },
                { id: 'p1', x: 24, y: 142, w: 238, h: 248, tone: 'green', title: '축 1: AI 산업 진흥', sub: '우선허용 · 사후규제', badge: 'PROMOTE', badgeTone: 'green', lines: ['• AI 데이터센터·클러스터 지원', '• 학습용 데이터 구축·개방', '• 중소·스타트업 기술 표준화', '• AI 전문인력 양성 및 R&D', '• 혁신 서비스 규제 특례 연계'] },
                { id: 'p2', x: 288, y: 142, w: 238, h: 248, tone: 'amber', pulse: true, title: '축 2: 고영향 AI 신뢰책무', sub: '생명 · 안전 · 기본권 영역', badge: 'HIGH-IMPACT', badgeTone: 'amber', lines: ['• 대상: 의료·에너지·채용·대출 등', '• 위험관리방안 수립·운영', '• 최종결과·주요기준 설명 제공', '• 이용자 보호 및 인간감독(HITL)', '• 고영향 AI 영향평가(권고/공공우선)'] },
                { id: 'p3', x: 552, y: 142, w: 238, h: 248, tone: 'violet', title: '축 3: 투명성 & 안전성', sub: '생성형 AI · 초거대 AI', badge: 'TRANSPARENT', badgeTone: 'violet', lines: ['• 생성형 AI 사전 고지 의무', '• 결과물 표시(워터마크/C2PA)', '• 딥페이크 명확 인식 표시', '• 일정 연산량 이상 고성능 AI:', '  수명주기 위험 식별·완화 보고'] }
              ],
              wires: [
                { id: 'b1', d: 'M 143 114 L 143 142', style: 'ok' },
                { id: 'b2', d: 'M 407 114 L 407 142', style: 'warn' },
                { id: 'b3', d: 'M 671 114 L 671 142', style: 'normal' }
              ],
              packets: [
                { wire: 'b1', kind: 'ok', count: 1, speed: 0.4 },
                { wire: 'b2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'b3', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'AI 신뢰성 & 설명가능 AI (XAI)',
            badge: '신뢰 기술 체계',
            badgeTone: 'blue',
            title: '블랙박스 AI의 판단 근거를 열어보이는 기술: XAI(SHAP · LIME · Grad-CAM)',
            body: '<p>AI 기본법의 고영향 AI 설명 의무와 개인정보보호법의 "자동화된 결정에 대한 설명요구권"을 실제로 이행하려면 딥러닝 블랙박스의 의사결정 근거를 사람이 이해할 수 있게 풀어내는 <span class="term">XAI(Explainable AI, 설명가능 인공지능)</span> 기술이 필수입니다. XAI는 크게 <b>내재적 설명 모델(Intrinsic: 결정트리·선형회귀)</b>과 <b>사후 설명 기법(Post-hoc: 블랙박스 학습 후 해석)</b>으로 나뉩니다.</p><p>시험 단골 사후 설명 기법 3대장은 ① 게임이론의 섀플리 값(Shapley Value)으로 각 특성의 기여도를 공정하게 수학적으로 배분하는 <span class="term">SHAP</span>, ② 특정 데이터 주변에 국소적 선형 대리모델을 적합해 해석하는 <span class="term">LIME</span>, ③ CNN 이미지 분류에서 모델이 주목한 영역을 히트맵으로 시각화하는 <b>Grad-CAM</b>입니다. 기술사 답안에서는 <b>"예측 정확도와 설명가능성의 트레이드오프"</b>를 언급하고, ISO/IEC 42001(AIMS) 인증과 연계한 전사 AI 신뢰성 거버넌스를 제언하세요.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'SHAP vs LIME 1줄 구분 공식 (필기·면접 단골)',
              text: 'LIME은 "특정 1건 주변을 근사하는 빠른 국소(Local) 설명"이지만 샘플링에 따라 설명이 흔들릴 수 있습니다. SHAP은 "게임이론 공리(효율성·대칭성·일관성)를 만족해 국소(Local)+전역(Global) 설명이 모두 일관적"이지만 연산 비용이 높습니다(TreeSHAP으로 최적화).'
            },
            glossary: [
              {
                term: 'SHAP (SHapley Additive exPlanations)',
                easy: '협력 게임이론의 섀플리 값을 적용해 AI 예측 결과에 각 입력 변수(소득·연체이력 등)가 정확히 몇 점씩 기여했는지 수치로 분해해 주는 XAI 기법입니다.',
                analogy: '축구팀이 승리했을 때 공격수·미드필더·골키퍼가 모든 조합에서 기여한 평균 공헌도를 공정하게 계산해 상금을 나누는 방식입니다.',
                examTip: '국소 설명과 전역 설명을 동시에 제공하며 수학적 일관성(Consistency)을 보장한다는 점이 LIME 대비 핵심 강점입니다.'
              },
              {
                term: 'LIME (Local Interpretable Model-agnostic Explanations)',
                easy: '복잡한 블랙박스 AI라도 특정 고객 1명의 데이터 주변만 아주 작게 들여다보면 단순한 직선(선형모델)으로 근사해 이유를 설명할 수 있다는 모델 무관 XAI 기법입니다.',
                analogy: '지구는 둥글지만(비선형) 내가 서 있는 동네 100m 구간만 떼어 놓고 보면 평평한 평면(선형)으로 쉽게 지도를 그릴 수 있는 원리입니다.',
                examTip: 'Model-Agnostic(어떤 ML 모델에도 적용 가능)하지만, 섭동(Perturbation) 샘플링에 따라 결과가 다소 불안정할 수 있음을 한계로 적으세요.'
              },
              {
                term: 'ISO/IEC 42001 (AIMS · AI 경영시스템)',
                easy: '기업이 AI 시스템을 안전하고 윤리적·투명하게 개발·운영할 수 있도록 리스크 관리와 거버넌스 요구사항을 정한 최초의 국제 표준 인증입니다.',
                analogy: '정보보안에 ISO 27001 인증이 있듯, 기업이 AI를 책임감 있게 다루고 있음을 증명하는 국제 표준 면허증입니다.',
                examTip: 'AI 기본법 대응 실무 제언에 ISO/IEC 42001(AIMS) 도입 및 AI 영향평가 내재화를 적으면 최신 컨설팅 감각을 보여줄 수 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'XAI 분류 체계: Intrinsic(내재적) vs Post-hoc(SHAP · LIME · Grad-CAM · Attention)' },
              { type: 'add', text: '법적 설명요구권(AI 기본법·개보법) ↔ XAI 기술 구현 ↔ ISO/IEC 42001 거버넌스 연결' }
            ],
            paper: '<b>핵심 참고:</b> Lundberg & Lee (2017) SHAP / Ribeiro et al. (2016) LIME / ISO/IEC 42001:2023 AI Management System',
            hud: [
              { label: '전역+국소 표준', value: 'SHAP (게임이론 섀플리 값)', level: 'good' },
              { label: '국소 근사 기법', value: 'LIME (모델 무관 대리모델)', level: 'good' },
              { label: '국제 거버넌스', value: 'ISO/IEC 42001 (AIMS)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'bb', x: 24, y: 112, w: 170, h: 186, tone: 'red', title: '블랙박스 AI 모델', sub: '고성능 · 저해석성', badge: 'BLACK BOX', badgeTone: 'red', lines: ['• 심층신경망 / 앙상블', '• "대출 거절 (점수 0.82)"', '• 이유 미제시 → 법적 분쟁', '• 편향·차별 탐지 불가'] },
                { id: 'shap', x: 234, y: 38, w: 280, h: 108, tone: 'violet', pulse: true, title: 'SHAP (Shapley Value 기반)', sub: '국소(Local) + 전역(Global) 일관성', badge: 'GAME THEORY', badgeTone: 'violet', lines: ['• 특성별 기여도 수학적 공정 배분', '• 예: 연체(-0.42), 부채비율(-0.21), 소득(+0.15)'] },
                { id: 'lime', x: 234, y: 162, w: 280, h: 104, tone: 'blue', title: 'LIME (국소 선형 대리모델)', sub: 'Model-Agnostic · 빠른 개별 해석', badge: 'LOCAL SURROGATE', badgeTone: 'blue', lines: ['• 대상 데이터 주변 섭동(Perturbation)', '• 단순 선형 가중치로 핵심 요인 추출'] },
                { id: 'vis', x: 234, y: 282, w: 280, h: 108, tone: 'amber', title: 'Grad-CAM / Attention / 반사실 설명', sub: '비전 히트맵 · Counterfactual', badge: 'VISUAL / CF', badgeTone: 'amber', lines: ['• Grad-CAM: 이미지 판단 영역 히트맵', '• 반사실: "소득 500만↑ 시 승인" 직관 안내'] },
                { id: 'trust', x: 554, y: 112, w: 236, h: 186, tone: 'green', pulse: true, title: '신뢰할 수 있는 AI 실현', sub: '법규 준수 & ISO/IEC 42001', badge: 'TRUSTWORTHY', badgeTone: 'green', lines: ['• AI 기본법 고영향 AI 설명 충족', '• 개보법 자동화결정 설명권 대응', '• 공정성·편향성 사전 검증', '• 사용자 신뢰 및 감사 증적 확보'] }
              ],
              wires: [
                { id: 'x1', d: 'M 194 162 L 234 92', style: 'normal' },
                { id: 'x2', d: 'M 194 205 L 234 214', style: 'normal' },
                { id: 'x3', d: 'M 194 248 L 234 336', style: 'warn' },
                { id: 'x4', d: 'M 514 92 L 554 162', style: 'ok' },
                { id: 'x5', d: 'M 514 214 L 554 205', style: 'ok' },
                { id: 'x6', d: 'M 514 336 L 554 248', style: 'ok' }
              ],
              packets: [
                { wire: 'x1', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'x2', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'x3', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'x4', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'x5', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'x6', kind: 'ok', count: 1, speed: 0.44 }
              ]
            }
          }
        ]
      }
    ]
  }
];
