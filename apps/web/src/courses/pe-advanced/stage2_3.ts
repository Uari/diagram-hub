import type { CourseModule } from '@diagram-hub/shared';

export const peAdvStage2_3: CourseModule[] = [
  {
    id: 'pe-adv-m2',
    code: 'Stage 2',
    title: '[법규·제도·공공정책] 최신 IT 법령 완전 정복',
    color: '#0284c7',
    lessons: [
      {
        id: 'pe-adv-2-1-pipa-law',
        unit: '2-1',
        title: '개인정보보호법 핵심 개정: 가명정보 · 전송요구권 · 자동화 결정 거부권',
        subtitle: '데이터 활용과 정보주체 권리 강화를 동시에 담은 2023~2025 전면 개정 개인정보보호법 4대 출제 포인트',
        tags: [
          { text: '법규 필수', tone: 'blue' },
          { text: '개보법 개정', tone: 'violet' }
        ],
        goals: [
          '개인정보 · 가명정보 · 익명정보 3단계 비교표와 가명정보 결합전문기관 처리 절차 완벽 숙지',
          '전 분야 마이데이터의 법적 근거인 개인정보 전송요구권(본인·제3자 전송)과 자동화된 결정에 대한 거부권·설명요구권 구분',
          '글로벌 스탠다드 과징금 산정(전체 매출액 3% 이하, 위반 무관 매출 제외) 및 국외 이전 요건 확대 내용 정리'
        ],
        legend: [
          { kind: 'data', label: '원본 개인정보 / 전송 데이터' },
          { kind: 'warn', label: '가명처리 · 안전조치 검증' },
          { kind: 'ok', label: '정보주체 권리 보장 · 안전 활용' }
        ],
        steps: [
          {
            short: '가명정보 처리 & 결합 아키텍처',
            badge: '데이터 활용 축',
            badgeTone: 'blue',
            title: '동의 없이 통계·연구·공익에 쓰는 데이터: 가명정보의 생성·결합·안전조치',
            body: '<p>개인정보보호법의 핵심은 <b>보호와 활용의 균형</b>입니다. <span class="term">가명정보(Pseudonymized Information)</span>는 개인정보 일부를 삭제·대체(가명처리)하여 <b>추가 정보 없이는 특정 개인을 알아볼 수 없도록 만든 정보</b>입니다. 정보주체 동의 없이도 <b>① 통계 작성, ② 과학적 연구(산업적 연구 포함), ③ 공익적 기록보존</b> 목적으로 처리할 수 있지만, 법적으로는 여전히 개인정보에 해당하므로 추가 정보 분리보관·재식별 금지 등 엄격한 안전조치가 의무화됩니다.</p><p>서로 다른 기업(예: 통신사 + 카드사)이 보유한 가명정보를 합칠 때는 기업끼리 직접 합칠 수 없으며, 반드시 정부 지정 <span class="term">결합전문기관</span>과 한국인터넷진흥원(KISA)의 <b>결합키 관리기관</b>이 역할을 분리해 안전하게 결합·반출 심사를 수행합니다. 답안에는 <b>[개인정보 vs 가명정보 vs 익명정보] 3열 비교표</b>가 필수입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '개인정보 · 가명정보 · 익명정보 3열 비교표 핵심 축',
              text: '① 식별 가능성(직접식별 / 추가정보 결합 시 식별 / 영구 식별 불가), ② 법 적용 여부(개보법 전면 적용 / 특례·안전조치 적용 / 법 적용 제외), ③ 활용 범위(동의 목적 내 / 통계·연구·공익 동의면제 / 제한 없음), ④ 유출 시 처벌(형사·과징금 / 재식별 시 전체매출 3% 과징금·5년 징역 / 해당없음).'
            },
            glossary: [
              {
                term: '가명정보 (Pseudonymized Information)',
                easy: '이름·주민번호 등을 암호화·범주화해 혼자서는 누구인지 모르지만, 별도 보관된 추가 정보(매핑표)와 합치면 다시 식별 가능한 상태의 데이터입니다.',
                analogy: '환자 이름을 "P-1042"로 바꿔 연구소에 보내되, "P-1042 = 홍길동" 명부는 병원 금고에 따로 잠가두는 방식입니다.',
                examTip: '가명정보는 "통계·과학적 연구·공익적 기록보존" 3대 목적 외 사용 금지이며, 특정 개인 식별 목적으로 처리하면 강력 처벌됩니다.'
              },
              {
                term: '결합전문기관 & 결합키 관리기관 (분리 구조)',
                easy: '두 기업의 가명정보를 합칠 때 한 기관이 원본 식별키와 결합 데이터를 모두 알지 못하도록, 키 생성(결합키 관리기관)과 데이터 결합(결합전문기관)을 분리해 처리하는 제도입니다.',
                analogy: '금고 열쇠 제작자와 금고 운반자를 서로 다른 회사로 분리해 누구도 혼자서 금고 속 비밀을 훔쳐보지 못하게 하는 구조입니다.',
                examTip: '결합 절차 5단계(사전준비 → 결합신청 → 결합키생성·전송 → 결합수행 → 반출심사·반출)를 흐름도로 그리면 완벽합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '개인정보 · 가명정보 · 익명정보 법적 지위 및 활용 조건 3단 비교 정리' },
              { type: 'add', text: '결합키 관리기관 ↔ 결합전문기관 분리 기반 가명정보 결합 5단계 아키텍처 도식화' }
            ],
            paper: '<b>핵심 참고:</b> 개인정보보호법 제28조의2~7 (가명정보의 처리에 관한 특례) & 개인정보보호위원회 《가명정보 처리 가이드라인》',
            hud: [
              { label: '동의 면제 3목적', value: '통계 · 과학적 연구 · 공익기록', level: 'good' },
              { label: '결합 원칙', value: '결합키관리기관 ↔ 결합전문기관 분리', level: 'good' },
              { label: '재식별 제재', value: '전체 매출 3% 과징금 · 5년 징역', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'org-a', x: 24, y: 40, w: 175, h: 156, tone: 'blue', title: '결합신청기관 A', sub: '예: 카드·금융사', badge: 'ORG A', badgeTone: 'blue', lines: ['• 일련번호 + 속성 가명처리', '• 결합키생성정보 → KISA', '• 가명정보 → 결합기관'] },
                { id: 'org-b', x: 24, y: 228, w: 175, h: 158, tone: 'blue', title: '결합신청기관 B', sub: '예: 통신·유통사', badge: 'ORG B', badgeTone: 'blue', lines: ['• 동일 해시 솔트 합의', '• 결합키생성정보 → KISA', '• 가명정보 → 결합기관'] },
                { id: 'kisa', x: 244, y: 40, w: 230, h: 145, tone: 'amber', pulse: true, title: '결합키 관리기관 (KISA)', sub: '결합키 생성 · 연계정보', badge: 'KEY MGMT', badgeTone: 'amber', lines: ['• A·B 결합키 매핑 테이블 생성', '• 원본 속성 데이터는 전혀 미보유', '• 결합전문기관에 매핑키만 전송'] },
                { id: 'comb', x: 244, y: 220, w: 230, h: 166, tone: 'violet', pulse: true, title: '결합전문기관 (지정기관)', sub: '안전 결합 · 반출심사위원회', badge: 'COMBINER', badgeTone: 'violet', lines: ['• 매핑키로 A·B 가명정보 결합', '• 결합키 즉시 파기 & 추가 가명처리', '• 반출심사위 재식별 위험(k-익명성) 검증'] },
                { id: 'out', x: 522, y: 112, w: 268, h: 185, tone: 'green', title: '결합 가명정보 안전 반출', sub: '통계 · 과학적 연구 · AI 학습', badge: 'APPROVED', badgeTone: 'green', lines: ['• 재식별 불가능 수준 검증 완료', '• 반출 후 추가정보 분리보관 의무', '• 재식별 시도 발견 시 즉시 처리 중단', '• 산업 데이터 융합 가치 창출'] }
              ],
              wires: [
                { id: 'k1', d: 'M 199 102 L 244 102', style: 'warn', label: '키정보', labelX: 221, labelY: 88 },
                { id: 'k2', d: 'M 199 285 L 244 285', style: 'normal', label: '가명데이터', labelX: 221, labelY: 270 },
                { id: 'k3', d: 'M 359 185 L 359 220', style: 'warn', label: '연계키', labelX: 392, labelY: 206 },
                { id: 'k4', d: 'M 474 300 L 522 215', style: 'ok', label: '심사반출', labelX: 500, labelY: 274 }
              ],
              packets: [
                { wire: 'k1', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'k2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'k3', kind: 'meta', count: 1, speed: 0.38 },
                { wire: 'k4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '전송요구권 · 자동화 결정 거부권 · 과징금',
            badge: '권리 강화 축',
            badgeTone: 'violet',
            title: '2025 전 분야 마이데이터와 AI 자동결정 거부권: 정보주체 통제권의 완성',
            body: '<p>2023년 전면 개정되어 2024~2025년 순차 시행된 개인정보보호법의 3대 핵심 신설 조항은 기술사 1·2교시 최빈출 테마입니다. 첫째, <span class="term">개인정보 전송요구권(제35조의2)</span>은 금융·공공에 국한되었던 마이데이터를 <b>의료·통신·유통 등 전 분야</b>로 확대하여, 정보주체가 보유 기관에 자신의 정보를 본인 또는 지정된 전문관리기관(제3자)에게 표준 API로 전송하도록 요구할 수 있는 권리입니다.</p><p>둘째, <span class="term">자동화된 결정에 대한 대응권(제37조의2)</span>은 AI 등 완전히 자동화된 시스템이 채용·복지·신용평가 등 <b>권리·의무에 중대한 영향</b>을 미치는 결정을 내릴 때, 정보주체가 <b>거부·설명요구·사람에 의한 재처리(검토)</b>를 요구할 수 있게 보장합니다. 셋째, 제재 체계가 형벌 중심에서 <b>경제적 제재(전체 매출액의 3% 이하 과징금, 단 위반행위 무관 매출 제외)</b>로 전환되고, CPO(개인정보 보호책임자) 독립성·자격요건과 국외 이전 요건(적정성 인정 등)이 강화되었습니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '기술적 구현 연계: 자동화 결정 대응권 × XAI & MLOps',
              text: '법 조문만 나열하면 58점, 기술 구현을 붙이면 65점입니다. 전송요구권에는 "OAuth 2.0 / FAPI 기반 표준 API · 본인인증 · 트래픽 제어"를, 자동화 결정 설명요구권에는 "SHAP/LIME 기반 결정기준 요약 출력 · 모델 버전 감사로그 · HITL 이의제기 워크플로우"를 연계해 서술하세요.'
            },
            glossary: [
              {
                term: '개인정보 전송요구권 (마이데이터 · 제35조의2)',
                easy: '기업이나 병원이 쥐고 있는 내 개인정보를 내가 원할 때 나에게 또는 내가 지정한 다른 플랫폼(제3자)으로 안전하게 옮겨달라고 요구할 수 있는 법적 권리입니다.',
                analogy: '통신사 번호이동처럼, 은행·병원·쇼핑몰에 흩어진 내 데이터를 클릭 한 번으로 원하는 서비스에 안전하게 이동시키는 "데이터 이동권"입니다.',
                examTip: '영업비밀 침해·제3자 권리 침해·기업이 자체 분석·가공해 생성한 추론 정보는 전송 대상에서 제외된다는 예외 조항을 꼭 챙기세요.'
              },
              {
                term: '자동화된 결정에 대한 거부·설명요구권 (제37조의2)',
                easy: '사람의 개입 없이 AI 알고리즘만으로 대출 거절·채용 탈락 같은 중대 결정을 받았을 때, 그 결정을 거부하거나 이유 설명 및 인간 재검토를 요구할 수 있는 권리입니다.',
                analogy: 'AI 면접에서 이유도 모른 채 탈락했을 때, "왜 탈락했는지 기준을 알려주고 사람 면접관이 다시 검토해 달라"고 요구할 수 있는 방패입니다.',
                examTip: '거부권은 "권리·의무에 중대한 영향"이 있을 때(단, 법률규정·계약체결 이행 필수 등은 제외하고 설명·검토요구 가능) 행사됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '전 분야 마이데이터(전송요구권) 법적 요건 및 표준 API·인증 아키텍처 연계' },
              { type: 'add', text: '자동화 결정 거부/설명권(제37조의2) · 전체매출 3% 과징금 · CPO 자격요건 정리' }
            ],
            paper: '<b>핵심 참고:</b> 개인정보보호법 제35조의2(전송요구권), 제37조의2(자동화된 결정에 대한 정보주체의 권리), 제64조의2(과징금)',
            hud: [
              { label: '마이데이터 근거', value: '전송요구권 (전 분야 확대)', level: 'good' },
              { label: 'AI 시대 권리', value: '자동화 결정 거부 · 설명 · 재검토', level: 'good' },
              { label: '과징금 상한', value: '전체 매출액 3% (무관매출 제외)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'sub', x: 24, y: 112, w: 170, h: 186, tone: 'blue', pulse: true, title: '정보주체 (국민)', sub: '데이터 주권 강화', badge: 'CITIZEN', badgeTone: 'blue', lines: ['• 자기정보 결정권 행사', '• 전송요구 (본인/제3자)', '• AI 자동결정 거부·설명', '• 인간에 의한 재검토 요구'] },
                { id: 'my', x: 236, y: 38, w: 278, h: 158, tone: 'green', pulse: true, title: '1. 개인정보 전송요구권 (제35조의2)', sub: '전 분야 마이데이터 (의료·통신·유통)', badge: 'PORTABILITY', badgeTone: 'green', lines: ['• 표준 API (OAuth2/FAPI) 자동전송', '• 개인정보관리 전문기관 연계', '• 제외: 기업 자체 가공·추론 정보', '• 암호화·스크래핑 금지 보안원칙'] },
                { id: 'auto', x: 236, y: 226, w: 278, h: 162, tone: 'violet', pulse: true, title: '2. 자동화 결정 대응권 (제37조의2)', sub: '완전 자동화 AI 의사결정 통제', badge: 'AI RIGHT', badgeTone: 'violet', lines: ['• 대상: 권리·의무 중대 영향(채용·신용)', '• 거부권 + 기준·절차 설명요구권', '• 기술구현: XAI(SHAP) + HITL 재심사', '• 결정 기준 사전 공개 의무'] },
                { id: 'comp', x: 554, y: 112, w: 236, h: 186, tone: 'amber', title: '기업 거버넌스 & 제재', sub: '책임성 · 글로벌 정합성', badge: 'COMPLIANCE', badgeTone: 'amber', lines: ['• 과징금: 전체 매출액 3% 이하', '  (위반행위 무관 매출 입증 시 제외)', '• 대기업 CPO 자격요건·독립성 강화', '• 국외이전: 적정성 인정·인증 다양화'] }
              ],
              wires: [
                { id: 'r1', d: 'M 194 166 L 236 117', style: 'ok', label: '전송요구', labelX: 212, labelY: 126 },
                { id: 'r2', d: 'M 194 244 L 236 307', style: 'normal', label: '거부/설명', labelX: 210, labelY: 292 },
                { id: 'r3', d: 'M 514 117 L 554 166', style: 'warn' },
                { id: 'r4', d: 'M 514 307 L 554 244', style: 'warn', label: '이행책임', labelX: 536, labelY: 292 }
              ],
              packets: [
                { wire: 'r1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'r2', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'r3', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'r4', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-2-2-sw-promotion-act',
        unit: '2-2',
        title: '소프트웨어진흥법: 적정대가 · 분리발주 · 과업심의위원회',
        subtitle: '공공 SW 생태계 정상화와 발주자-수주자 불공정 관행 타파를 위한 핵심 제도 완전 정리',
        tags: [
          { text: '공공 SW 필수', tone: 'blue' },
          { text: 'SW진흥법', tone: 'sand' }
        ],
        goals: [
          '소프트웨어진흥법 5대 핵심 제도(적정대가 FP · 상용SW 분리발주 · 과업심의위원회 · 적정 사업기간 · 원격지 개발) 완벽 이해',
          '기능점수(FP) 기반 대가산정 방식과 투입공수(Man-Month) 방식의 비교 및 과업변경 통제 프로세스 도식화',
          '상용SW 직접구매(분리발주)와 중소기업 참여지원(대기업 참여제한 예외 포함) 정책의 실무 이슈와 기술사 제언 정리'
        ],
        legend: [
          { kind: 'meta', label: '과업심의 · 적정기간 통제' },
          { kind: 'data', label: 'FP 적정대가 · 분리발주' },
          { kind: 'ok', label: '공정 SW 생태계 · 품질 향상' }
        ],
        steps: [
          {
            short: '적정대가(FP) & 상용SW 분리발주',
            badge: '발주 혁신',
            badgeTone: 'blue',
            title: '머리수(MM) 후려치기와 SI 일괄 끼워팔기를 깨는 두 기둥: FP와 분리발주',
            body: '<p><span class="term">소프트웨어진흥법</span>(구 SW산업진흥법 전면 개정)은 공공 SW 사업의 고질적 병폐인 저가 발주, 잦은 무상 과업변경, 하도급 착취를 개선해 건강한 SW 생태계를 조성하기 위한 법률입니다. 첫째 기둥은 <b>적정대가 산정</b>입니다. 개발자 인원수×기간으로 계산하는 투입공수(Man-Month) 방식은 생산성이 높은 고급 개발자가 빨리 끝낼수록 돈을 적게 받는 모순이 있습니다. 이에 법은 사용자 관점의 소프트웨어 기능 규모로 산정하는 <span class="term">기능점수(FP, Function Point)</span> 방식을 원칙으로 삼습니다.</p><p>둘째 기둥은 <span class="term">상용SW 분리발주(직접구매)</span>입니다. 대형 SI 주사업자가 DBMS·미들웨어·보안솔루션 등 상용SW를 통째로 묶어 턴키(일괄)로 수주한 뒤 상용SW 기업에 헐값으로 하도급하는 관행을 막기 위해, 일정 금액 이상(총사업비 5억↑, 상용SW 5천만↑) 공공사업은 발주기관이 상용SW를 직접 분리 구매하도록 의무화합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: 'SW진흥법 답안 핵심 비교표: 투입공수(MM) vs 기능점수(FP)',
              text: '① 산정 기준(개발자 투입 인력·기간 vs 사용자 관점 5대 기능 ILF·EIF·EI·EO·EQ 규모), ② 생산성 보상(빨리 끝내면 손해 vs 재사용·자동화할수록 이익), ③ 발주 투명성(인력 부풀리기 유발 vs 객관적 규모·단가 검증), ④ 적용 원칙(유지관리·컨설팅 등 예외 vs SW 개발사업 원칙).'
            },
            glossary: [
              {
                term: '기능점수 (FP · Function Point)',
                easy: '소프트웨어를 개발자 작업시간이 아니라 사용자가 체감하는 데이터 기능(ILF·EIF)과 트랜잭션 기능(EI·EO·EQ)의 개수로 측정해 정당한 개발 대가를 산정하는 국제 표준 방식입니다.',
                analogy: '집 건축비를 인부 일당으로 부르는 대신, 방 개수·평수·화장실 수처럼 완성된 주택의 기능 규모로 정찰 가격을 매기는 방식입니다.',
                examTip: 'SW사업 대가산정 가이드(KOSA)에서 최근 AI·클라우드·SaaS 특성을 반영한 FP 보정계수 및 단가 현실화 흐름을 제언에 적으세요.'
              },
              {
                term: '상용SW 분리발주 (직접구매 제도)',
                easy: '공공 정보화 사업에서 이미 검증된 패키지 상용SW를 SI 사업에 끼워 넣지 않고 발주기관이 SW 제조사로부터 직접 구매하는 제도입니다.',
                analogy: '인테리어 업체에 가전제품까지 턴키로 맡겨 중간 마진을 떼이는 대신, TV와 냉장고는 제조사에서 제값을 주고 직접 구매하는 방식입니다.',
                examTip: '기대효과(상용SW 제값받기·품질 향상)와 함께 실무 한계(통합 책임 소재 모호·연동 지연) 및 PMO 통합관리 대책을 병기하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'FP(기능점수) 기반 적정대가 산정 원칙과 투입공수(MM) 대비 장단점 비교표 정리' },
              { type: 'add', text: '상용SW 분리발주(직접구매) 요건 및 통합관리(PMO) 보완 방안 구조화' }
            ],
            paper: '<b>핵심 참고:</b> 소프트웨어진흥법 제46조(적정대가), 제54조(상용SW 직접구매) & KOSA 《SW사업 대가산정 가이드》',
            hud: [
              { label: '대가산정 원칙', value: '기능점수(FP) 기반 정량 산정', level: 'good' },
              { label: '분리발주 기준', value: '총 5억↑ & 상용SW 5천만↑', level: 'good' },
              { label: '실무 보완점', value: '통합 책임(PMO) · AI/SaaS 대가 현실화', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'order', x: 24, y: 112, w: 170, h: 186, tone: 'blue', pulse: true, title: '공공 발주기관', sub: '정보화 사업 발주', badge: 'CLIENT', badgeTone: 'blue', lines: ['• RFP 상세 요구사항 작성', '• 적정 사업기간 사전 산정', '• SW 영향평가 선행 실시', '• 분리발주 대상 사전 식별'] },
                { id: 'fp', x: 234, y: 38, w: 280, h: 158, tone: 'violet', pulse: true, title: '1. SI 개발 사업 (FP 적정대가)', sub: '기능점수(ILF·EIF·EI·EO·EQ) 산정', badge: 'FP PRICING', badgeTone: 'violet', lines: ['• 개발 규모 × FP 단가 × 보정계수', '• 정액제 + 과업변경 시 대가 재산정', '• 원격지 개발 활성화 & 하도급 50% 제한', '• SW 산출물 공동소유(상업적 활용 보장)'] },
                { id: 'sep', x: 234, y: 226, w: 280, h: 162, tone: 'green', pulse: true, title: '2. 상용SW 분리발주 (직접구매)', sub: 'DBMS · 미들웨어 · 보안 · AI 솔루션', badge: 'DIRECT BUY', badgeTone: 'green', lines: ['• 총사업비 5억↑ · 상용SW 5천만↑ 의무', '• 발주처 ↔ 상용SW사 직접 계약', '• 다단계 하도급·저가 후려치기 차단', '• BMT(성능비교시험) 기반 기술력 경쟁'] },
                { id: 'eco', x: 554, y: 112, w: 236, h: 186, tone: 'amber', title: '건전한 SW 생태계 성과', sub: '품질 확보 · PMO 통합관리', badge: 'OUTCOME', badgeTone: 'amber', lines: ['• 상용SW 전문기업 제값 받기', '• 개발 생산성·코드 재사용 촉진', '• PMO로 분리발주 통합 리스크 해소', '• 대기업 참여제한 합리화(신기술 예외)'] }
              ],
              wires: [
                { id: 's1', d: 'M 194 166 L 234 117', style: 'normal', label: 'SI 발주', labelX: 210, labelY: 126 },
                { id: 's2', d: 'M 194 244 L 234 307', style: 'ok', label: '분리구매', labelX: 210, labelY: 292 },
                { id: 's3', d: 'M 514 117 L 554 166', style: 'ok' },
                { id: 's4', d: 'M 514 307 L 554 244', style: 'ok' }
              ],
              packets: [
                { wire: 's1', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 's2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 's3', kind: 'data', count: 2, speed: 0.46 },
                { wire: 's4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '과업심의위원회 & SW영향평가 · 원격지 개발',
            badge: '공정 통제',
            badgeTone: 'green',
            title: '"일단 이것도 그냥 넣어주세요"를 법으로 막는 장치: 과업심의위원회',
            body: '<p>공공 프로젝트 실패와 야근의 제1 원인은 계약 이후 발주자가 구두로 요구사항을 무한 추가하는 <b>범위 크립(Scope Creep)</b>입니다. 소프트웨어진흥법 제50조는 국가기관 등이 일정 규모 이상(또는 과업변경 발생 시) 반드시 외부 전문가(과반수 이상)가 참여하는 <span class="term">과업심의위원회</span>를 설치·운영하도록 의무화했습니다. 과업심의위는 ① 최초 과업내용 확정, ② 과업변경 여부 및 적정 계약금액·기간 조정, ③ 적정 사업기간 산정을 심의·의결하며 발주기관은 특별한 사유가 없는 한 결과를 반영해야 합니다.</p><p>이와 함께 민간 시장을 침해하는 공공 SW 자체 개발을 사전 차단하는 <span class="term">SW영향평가</span>, 발주처 사무실 상주 강요를 없애는 <b>원격지 개발 활성화</b>, <b>하도급 50% 초과 제한 및 재하도급 원칙 금지</b>, 그리고 최근 <b>공공 SW 대기업 참여제한 개편(대형·난이도 높은 사업 및 AI/클라우드 신기술 사업 예외 확대)</b>까지 묶어 정리하면 출제 범위를 100% 커버합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '2차 면접 & 2교시 제언 단골: 과업심의위원회 실효성 강화 방안',
              text: '현실에서는 발주처 눈치를 보느라 수주사가 과업심의위 소집을 요청하지 못하는 한계가 존재합니다. 답안 제언에 ① 수주자 소집 요청권 실질 보장 및 불이익 금지, ② 요구사항 변경 이력 관리(ALM/형상관리) 의무화, ③ 예산 예비비(Contingency Reserve) 사전 편성을 제시하면 최고 점수를 받습니다.'
            },
            glossary: [
              {
                term: '과업심의위원회 (소프트웨어진흥법 제50조)',
                easy: '공공 SW 사업의 과업 범위 확정, 적정 기간 산정, 그리고 개발 도중 과업 변경에 따른 추가 비용·기간 조정을 공정하게 심의하는 법정 위원회입니다.',
                analogy: '건축 공사 중 집주인이 갑자기 베란다 확장을 요구할 때, 공정한 외부 감리위원단이 추가 공사비와 기간 연장을 객관적으로 판정해 주는 기구입니다.',
                examTip: '위원 구성 시 외부 전문가 과반수 포함, 수주자의 과업변경 심의 요청권 보장, 심의결과 반영 의무가 핵심 3요소입니다.'
              },
              {
                term: 'SW영향평가 (제43조)',
                easy: '공공기관이 새로운 SW를 자체 예산으로 개발하기 전에 이미 민간 시장에 유사한 상용SW가 있는지 사전에 평가해 민간 시장 침해를 막는 제도입니다.',
                analogy: '지자체가 공짜 배달 앱을 세금으로 만들기 전에, 이미 잘 운영 중인 민간 앱 시장을 망가뜨리지 않는지 사전 심사하는 절차입니다.',
                examTip: '클라우드 SaaS 우선 이용 원칙(Cloud First)과 연계해 "자체 구축(Build)보다 민간 SaaS 구독(Buy) 우선" 기조로 서술하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '과업심의위원회 3대 심의기능(과업확정 · 적정기간 · 과업변경 대가/기간 조정) 정리' },
              { type: 'add', text: 'SW영향평가 · 원격지 개발 · 하도급 50% 제한 · 대기업 참여제한 합리화 종합 정리' }
            ],
            paper: '<b>핵심 참고:</b> 소프트웨어진흥법 제43조(SW영향평가), 제45조(적정사업기간), 제49조(원격지 개발), 제50조(과업심의위원회)',
            hud: [
              { label: '범위 크립 방어', value: '과업심의위원회 (외부 과반)', level: 'good' },
              { label: '민간 시장 보호', value: 'SW영향평가 (사전 실시)', level: 'good' },
              { label: '하도급 규제', value: '50% 초과 제한 · 재하도급 금지', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'pre', x: 24, y: 108, w: 172, h: 196, tone: 'blue', title: '1. 발주 사전 단계', sub: '기획 · 영향평가', badge: 'PRE-BID', badgeTone: 'blue', lines: ['• SW영향평가 실시', '  (민간 상용SW 침해 검증)', '• 적정 사업기간 산정', '• 상세 요구사항(RFP) 작성'] },
                { id: 'rev', x: 228, y: 40, w: 238, h: 148, tone: 'violet', pulse: true, title: '2. 과업심의위원회 심의', sub: '외부 전문가 과반 참여', badge: 'COMMITTEE', badgeTone: 'violet', lines: ['• 최초 과업내용 및 적정기간 확정', '• 수주자 과업변경 심의 요청 접수', '• FP 재산정 → 계약금액·기간 조정'] },
                { id: 'exec', x: 228, y: 224, w: 238, h: 164, tone: 'green', title: '3. 공정 수행 & 작업환경', sub: '원격지 개발 · 하도급 통제', badge: 'EXECUTION', badgeTone: 'green', lines: ['• 원격지 개발 활성화 (상주 강요 금지)', '• 하도급 50% 제한 & 재하도급 원칙 금지', '• 대기업 참여제한: 대형·AI신기술 예외'] },
                { id: 'gap', x: 500, y: 108, w: 290, h: 196, tone: 'amber', pulse: true, title: '4. 실무 한계 & 기술사 제언', sub: '제도 실효성 확보 전략', badge: 'IMPROVE', badgeTone: 'amber', lines: ['• [한계] 발주처 눈치로 심의 요청 기피', '• [제언1] 예비비(Contingency) 사전 편성', '• [제언2] 요구사항 변경 이력(ALM) 투명화', '• [제언3] 애자일/SaaS 구독형 발주 확대'] }
              ],
              wires: [
                { id: 'w1', d: 'M 196 165 L 228 114', style: 'normal' },
                { id: 'w2', d: 'M 196 245 L 228 306', style: 'ok' },
                { id: 'w3', d: 'M 347 188 L 347 224', style: 'ok', label: '조정반영', labelX: 386, labelY: 208 },
                { id: 'w4', d: 'M 466 114 L 500 165', style: 'warn' },
                { id: 'w5', d: 'M 466 306 L 500 245', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w4', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w5', kind: 'warn', count: 2, speed: 0.4 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-2-3-egov-dpg-csap',
        unit: '2-3',
        title: '전자정부법 · 디지털플랫폼정부(DPG) · 클라우드 보안인증(CSAP 등급제)',
        subtitle: '공공 클라우드 네이티브 전환과 CSAP 상·중·하 등급제(논리적 망분리 개방) 완전 정복',
        tags: [
          { text: '공공 정책', tone: 'mint' },
          { text: 'CSAP 등급제', tone: 'blue' }
        ],
        goals: [
          '클라우드 보안인증제(CSAP)의 기존 단일 인증에서 상·중·하 3등급제로 개편된 배경과 등급별 기준(특히 하등급 논리적 분리) 암기',
          '전자정부법 기반 행정정보 공동이용·공공마이데이터·범정부 EA와 디지털플랫폼정부(DPG) 허브 아키텍처 이해',
          'CSAP 등급제와 N2SF(C·S·O) 등급체계의 연계 정합성 확보 방안을 기술사 수준으로 제언'
        ],
        legend: [
          { kind: 'bad', label: '상등급 (물리적 분리 · 최고보안)' },
          { kind: 'warn', label: '중등급 (비공개 업무 · 물리분리)' },
          { kind: 'ok', label: '하등급 (개인정보 없음 · 논리분리)' }
        ],
        steps: [
          {
            short: 'CSAP 상·중·하 등급제 완전 해부',
            badge: '클라우드 인증',
            badgeTone: 'blue',
            title: '공공 클라우드 시장 개방의 열쇠: CSAP 상·중·하 3등급 분류 체계',
            body: '<p><span class="term">CSAP(Cloud Security Assurance Program, 클라우드 보안인증제)</span>는 민간 클라우드 사업자(CSP)가 국가·공공기관에 안전하고 신뢰성 있는 클라우드 서비스를 제공할 수 있는지 KISA가 평가·인증하는 제도입니다. 과거 단일 인증 체계는 모든 공공 시스템에 <b>물리적 망분리(공공 전용 리전)</b>를 일괄 강제하여 글로벌 CSP 진입 장벽과 공공 클라우드 혁신 지연 논란을 낳았습니다.</p><p>이를 개선해 2023년 도입된 <b>CSAP 상·중·하 3등급제</b>는 시스템 중요도에 따라 요구사항을 차등화합니다. <b>하등급</b>은 <b>개인정보를 포함하지 않고 공개된 공공 데이터를 운영</b>하는 시스템으로 <b>논리적 망분리(가상화·암호화 격리)</b>를 허용해 글로벌 CSP 진입이 가능해졌습니다. <b>중등급</b>은 비공개 업무자료 포함 시스템(물리적 분리 유지), <b>상등급</b>은 국가안보·외교·민감정보 핵심 시스템으로 최고 수준의 보안 평가가 적용됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '출제 포인트: CSAP(상·중·하) ↔ N2SF(C·S·O) 정합성 비교',
              text: '답안에 CSAP(상·중·하)와 N2SF(C·S·O)의 매핑 관계를 그려주면 시야가 확 트입니다! CSAP 상등급 ≈ N2SF C(기밀), CSAP 중등급 ≈ N2SF S(민감), CSAP 하등급 ≈ N2SF O(공개)로 대응되며, 두 제도의 중복 보안성 검토를 일원화하는 거버넌스 정비가 핵심 제언입니다.'
            },
            glossary: [
              {
                term: 'CSAP (클라우드 보안인증제 · 상/중/하 등급제)',
                easy: '공공기관이 민간 클라우드를 안심하고 쓸 수 있도록 클라우드 사업자의 보안 수준을 중요도에 따라 상·중·하 3등급으로 심사·인증하는 한국 제도입니다.',
                analogy: '식당 위생등급제처럼, 단순 공개 안내 시스템(하등급)부터 국가 핵심 기밀 시스템(상등급)까지 등급별 보안 기준을 달리 인증하는 체계입니다.',
                examTip: '하등급(개인정보 미포함 공개데이터 → 논리적 분리 허용, 글로벌 CSP 진입)과 중·상등급(물리적 분리·국내 데이터 위치) 차이를 정확히 쓰세요.'
              },
              {
                term: '클라우드 네이티브 (Cloud Native)',
                easy: '단순히 기존 서버를 클라우드 VM으로 옮기는 것(Lift & Shift)이 아니라, MSA · 컨테이너(K8s) · DevOps · CI/CD로 설계해 클라우드의 탄력성과 회복력을 극대화하는 방식입니다.',
                analogy: '마차의 말만 엔진으로 갈아 끼우는 대신, 처음부터 고속도로를 달릴 수 있게 전기차 전용 플랫폼으로 새로 설계하는 것과 같습니다.',
                examTip: '공공 시스템의 단순 IaaS 이관 실패(비용 폭증·장애)를 극복하는 해법으로 Cloud Native 전환 + SaaS 우선 이용을 제시하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'CSAP 상·중·하 3등급 분류 기준(데이터 성격·망분리 방식·평가 항목) 비교표 정립' },
              { type: 'add', text: 'CSAP 등급제 ↔ N2SF(C·S·O) 매핑 및 글로벌 CSP 진입에 따른 소버린 클라우드 이슈 정리' }
            ],
            paper: '<b>핵심 참고:</b> 클라우드컴퓨팅 발전 및 이용자 보호에 관한 법률 & 과기정통부 《클라우드컴퓨팅서비스 보안인증에 관한 고시》',
            hud: [
              { label: '하등급 (Low)', value: '공개데이터(PII X) · 논리분리 허용', level: 'good' },
              { label: '중등급 (Med)', value: '비공개 업무 · 물리적 분리 유지', level: 'warn' },
              { label: '상등급 (High)', value: '국가안보·민감핵심 · 최고평가', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'hi', x: 24, y: 38, w: 238, h: 240, tone: 'red', title: 'CSAP 상등급 (High)', sub: '≈ N2SF C (기밀) 대응', badge: 'HIGH', badgeTone: 'red', lines: ['• 대상: 국가안보·외교·민감핵심', '• 격리: 물리적 완전 분리 필수', '• 데이터: 국내 물리 위치 강제', '• 암호: 국정원 검증암호모듈(KCMVP)', '• 심사: 국정원 보안성 검토 연계'] },
                { id: 'mid', x: 288, y: 38, w: 238, h: 240, tone: 'amber', pulse: true, title: 'CSAP 중등급 (Medium)', sub: '≈ N2SF S (민감) 대응', badge: 'MEDIUM', badgeTone: 'amber', lines: ['• 대상: 비공개 행정·개인정보', '• 격리: 공공 전용 물리적 망분리', '• 기존 CSAP 기준 계승·고도화', '• 국내 CSP 중심 공공 클라우드', '• SaaS·PaaS 보안 통제 심층평가'] },
                { id: 'low', x: 552, y: 38, w: 238, h: 240, tone: 'green', pulse: true, title: 'CSAP 하등급 (Low)', sub: '≈ N2SF O (공개) 대응', badge: 'LOW', badgeTone: 'green', lines: ['• 대상: 개인정보 없는 공개 데이터', '• 격리: 논리적 망분리 허용 (핵심)', '• 글로벌 CSP(AWS/Azure/GCP) 진입', '• 대국민 포털·홍보·공공AI 활용', '• 기존 대비 평가항목 대폭 간소화'] },
                { id: 'sov', x: 24, y: 306, w: 766, h: 88, tone: 'blue', title: '기술사 정책 제언: 소버린 클라우드(Sovereign Cloud) & 인증 일원화', sub: '데이터 주권 보호 + 중복 규제 해소', badge: 'POLICY', badgeTone: 'blue', lines: ['• [주권] 글로벌 CSP 개방 시 데이터 국외 반출 차단·암호키 자체 관리(BYOK/HYOK) 등 데이터 주권 확보', '• [정합성] N2SF(C·S·O)와 CSAP(상·중·하) 등급 기준 및 보안성 평가를 단일 창구로 통합해 행정 중복 제거'] }
              ],
              wires: [
                { id: 'c1', d: 'M 262 158 L 288 158', style: 'warn' },
                { id: 'c2', d: 'M 526 158 L 552 158', style: 'ok' },
                { id: 'c3', d: 'M 407 278 L 407 306', style: 'normal', label: '거버넌스', labelX: 446, labelY: 294 }
              ],
              packets: [
                { wire: 'c1', kind: 'warn', count: 1, speed: 0.36 },
                { wire: 'c2', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'c3', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          },
          {
            short: '전자정부법 & 디지털플랫폼정부(DPG)',
            badge: '공공 아키텍처',
            badgeTone: 'green',
            title: '부처 간 데이터 칸막이를 부수는 구조: 전자정부법과 DPG 허브',
            body: '<p><b>전자정부법</b>은 행정업무의 전자화, <b>행정정보 공동이용(구비서류 제로화)</b>, <b>범정부 정보기술아키텍처(EA)</b>, <b>정보시스템 감리</b>, <b>공공 마이데이터</b>의 법적 토대입니다. 그러나 부처별로 개별 구축된 수만 개의 레거시 시스템이 데이터 칸막이(Silo)를 형성해, 국민이 한 번 낸 서류를 다른 기관에 또 제출해야 하는 불편이 지속되었습니다.</p><p>이를 근본적으로 혁신하는 국가 전략이 <span class="term">디지털플랫폼정부(DPG, Digital Platform Government)</span>입니다. 핵심 아키텍처인 <b>DPG 허브(Hub)</b>는 모든 공공·민간 데이터와 초거대 AI·민간 SaaS 기능을 <b>표준 API와 데이터 레이어</b>로 연결하여, 국민이 신청하기 전에 혜택을 먼저 챙겨주는 <b>선제적·맞춤형 원스톱 서비스</b>를 구현합니다. 기술사 답안에서는 <b>"기존 전자정부(부처별 공급자 중심·신청주의) vs DPG(민관협력 플랫폼·선제적 맞춤)"</b> 비교표를 반드시 제시하세요.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '실무 핵심 포인트: 행정전산망 장애 교훈과 클라우드 네이티브 DR',
              text: '2023년 행정전산망(새올/정부24) 마비 사태 이후 전자정부법·공공 정보화 시험에서는 "단일장애점(SPOF) 제거, Active-Active 다중화(DR), MSA 기반 장애 격리, 표준 API 게이트웨이 관측성"이 필수 제언으로 자리 잡았습니다.'
            },
            glossary: [
              {
                term: 'DPG 허브 (디지털플랫폼정부 통합 허브)',
                easy: '여러 정부 부처의 데이터와 민간의 혁신 서비스(AI·결제·인증)를 표준 API로 한곳에 연결해 민관이 함께 새로운 공공서비스를 만들 수 있게 해주는 국가 통합 플랫폼입니다.',
                analogy: '각 동네마다 따로 있던 관공서 창구를 하나로 연결하는 초고속 고속도로 인터체인지 겸 앱스토어입니다.',
                examTip: '4대 핵심 기능: ① 데이터 레이어(부처 간 연계) ② 초거대 AI 활용 인프라 ③ 테스트베드 ④ 민간 SaaS/API 개방.'
              },
              {
                term: '정보시스템 감리 (전자정부법 제57조)',
                easy: '일정 규모 이상(대국민 서비스, 총사업비 5억 이상 등)의 공공 정보화 사업에서 제3자 전문 감리법인이 사업 추진·품질·보안 적정성을 독립적으로 점검하는 법정 제도입니다.',
                analogy: '대형 교량이나 아파트를 지을 때 시공사 말고 독립된 건축 감리사가 설계대로 안전하게 시공되는지 중간·최종 검사하는 제도입니다.',
                examTip: '감리 3단계(요구정의·설계·종료) 또는 2단계(설계·종료) 기준과 감리원의 독립성·객관성 원칙은 1·2교시 및 면접 단골입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '전자정부(공급자·부처 칸막이) → DPG(민관협력·데이터·AI 플랫폼) 패러다임 비교' },
              { type: 'add', text: 'DPG 허브 4계층 아키텍처 + 행정망 무중단(Active-Active DR · MSA) 제언 정리' }
            ],
            paper: '<b>핵심 참고:</b> 전자정부법 제36조(행정정보 공동이용), 제57조(정보시스템 감리) & 디지털플랫폼정부위원회 실현계획',
            hud: [
              { label: '법적 토대', value: '전자정부법 (EA · 공동이용 · 감리)', level: 'good' },
              { label: '핵심 플랫폼', value: 'DPG 허브 (API · 데이터 · 공공AI)', level: 'good' },
              { label: '필수 아키텍처', value: 'Cloud Native · Active-Active DR', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'cit', x: 24, y: 112, w: 162, h: 186, tone: 'blue', pulse: true, title: '국민 · 기업', sub: 'One-Stop 혜택알리미', badge: 'USER', badgeTone: 'blue', lines: ['• 구비서류 제로화', '• 한 번 입력(Once-Only)', '• 민간 앱(카톡·은행)서', '  공공서비스 바로 이용'] },
                { id: 'hub', x: 222, y: 38, w: 326, h: 242, tone: 'violet', pulse: true, title: 'DPG 허브 (디지털플랫폼정부 코어)', sub: '민관협력 데이터 · API · AI 통합 계층', badge: 'DPG HUB', badgeTone: 'violet', lines: ['• [API 게이트웨이] 부처별 사일로 표준 API 연계', '• [데이터 레이어] 행정정보 공동이용 · 공공마이데이터', '• [공공 초거대 AI] 민원·복지·행정 맞춤형 AI 지원', '• [클라우드 네이티브] MSA · 컨테이너 · Active-Active DR', '• [보안 오버레이] N2SF + Zero Trust + CSAP 등급제'] },
                { id: 'priv', x: 584, y: 38, w: 206, h: 114, tone: 'green', title: '민간 혁신 생태계', sub: '민간 SaaS · 초거대 AI', badge: 'PRIVATE', badgeTone: 'green', lines: ['• 민간 앱 공공서비스 결합', '• 상용 SaaS 우선 도입'] },
                { id: 'gov', x: 584, y: 170, w: 206, h: 114, tone: 'amber', title: '중앙·지자체 부처망', sub: '레거시 탈피 · 범정부 EA', badge: 'PUBLIC', badgeTone: 'amber', lines: ['• 국세·복지·의료·금융 연계', '• 전자정부 감리 품질보증'] },
                { id: 'law', x: 24, y: 312, w: 766, h: 80, tone: 'sand', title: '법·제도 기반: 전자정부법 (행정정보 공동이용 · 감리 · EA) + 개인정보보호법 (전송요구권) + N2SF', sub: 'Legal & Governance Foundation', badge: 'FOUNDATION', badgeTone: 'amber' }
              ],
              wires: [
                { id: 'd1', d: 'M 186 190 L 222 160', style: 'ok', label: '맞춤요청', labelX: 202, labelY: 162 },
                { id: 'd2', d: 'M 548 110 L 584 95', style: 'ok', label: '개방API', labelX: 566, labelY: 88 },
                { id: 'd3', d: 'M 548 215 L 584 225', style: 'warn', label: '데이터연계', labelX: 566, labelY: 242 },
                { id: 'd4', d: 'M 385 280 L 385 312', style: 'normal' }
              ],
              packets: [
                { wire: 'd1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'd2', kind: 'data', count: 2, speed: 0.46 },
                { wire: 'd3', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'd4', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-2-4-data-network-fintech-laws',
        unit: '2-4',
        title: '데이터산업법 · 정보통신망법 · 전자금융거래법 핵심 비교',
        subtitle: '헷갈리기 쉬운 3대 핵심 IT 특별법의 입법 목적·주요 제도·최신 개정 포인트를 한 장의 비교표로 압축',
        tags: [
          { text: '법령 비교표', tone: 'sand' },
          { text: '3대 특별법', tone: 'blue' }
        ],
        goals: [
          '데이터산업법의 3대 핵심(데이터 자산 부정취득 금지 · 데이터 가치평가 · 데이터 거래사) 이해',
          '정보통신망법의 침해사고 대응(24시간 이내 신고 의무), CISO 지정, ISMS-P 인증 체계 숙지',
          '전자금융거래법의 금융권 망분리 합리화 로드맵, 선불업 규제 강화(티메프 후속), FDS/이상거래 탐지 의무 파악'
        ],
        legend: [
          { kind: 'data', label: '데이터산업법 (유통·가치)' },
          { kind: 'warn', label: '정보통신망법 (침해·ISMS)' },
          { kind: 'ok', label: '전자금융거래법 (금융보안)' }
        ],
        steps: [
          {
            short: '데이터산업법 & 정보통신망법 핵심',
            badge: '데이터·망 법령',
            badgeTone: 'blue',
            title: '데이터를 경제 자산으로(데이터산업법) + 사이버 침해를 막는 방패(정보통신망법)',
            body: '<p><span class="term">데이터 산업진흥 및 이용촉진에 관한 기본법(데이터산업법)</span>은 세계 최초로 데이터 산업 전반을 규율하는 기본법입니다. 핵심은 데이터를 권리·거래 가능한 경제 자산으로 인정한 것입니다. ① <b>데이터 자산 보호</b>(정당한 권한 없이 타인의 데이터 자산을 부정 취득·사용 금지, 부정경쟁방지법 연계), ② <b>데이터 가치평가 기관 지정</b>(데이터의 경제적 가치를 공식 감정해 담보·투자 활용), ③ <b>데이터 거래사</b> 자격 제도 및 <b>데이터 안심구역</b>(미개방 민감데이터를 안전하게 분석하는 격리 공간) 운영이 4대 출제 포인트입니다.</p><p>반면 <span class="term">정보통신망 이용촉진 및 정보보호 등에 관한 법률(정보통신망법)</span>은 과거 개인정보 규정을 개보법으로 이관한 뒤, 현재는 <b>정보통신망의 안전성·사이버 침해사고 대응</b>에 집중합니다. 핵심 조항은 <b>① 침해사고 발생 인지 후 24시간 이내 과기정통부/KISA 신고 의무</b>, <b>② CISO(정보보호 최고책임자) 지정·겸직 제한</b>, <b>③ ISMS/ISMS-P 인증 의무</b>, <b>④ 정보보호 공시 의무</b>입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '시험장 실수 방지: 개보법 vs 정보통신망법 관할 구분',
              text: '"개인정보 유출"은 개인정보보호법(개인정보보호위원회 · 72시간 내 신고)이고, "랜섬웨어·해킹·DDoS 등 사이버 침해사고"는 정보통신망법(과기정통부/KISA · 24시간 내 신고)입니다. 대규모 해킹으로 개인정보까지 유출되면 두 법의 신고 의무를 모두 이행해야 합니다!'
            },
            glossary: [
              {
                term: '데이터 안심구역 (Data Safe Zone)',
                easy: '외부 반출이 어려운 공공·민간 미개방 데이터를 누구나 물리적·기술적으로 통제된 안전 공간 안에서 AI 모델 학습·분석에 활용하고, 결과물만 반출 심사 받아 가져가는 제도입니다.',
                analogy: '희귀 고문서를 집으로 대출해 주지는 않지만, 보안 열람실 안에서 읽고 요약 노트만 검사받아 가져가게 해주는 도서관 특별실입니다.',
                examTip: '데이터산업법 핵심 인프라로, 데이터 활용(AI 학습)과 보안(원본 비반출)의 딜레마를 푸는 대표 제도로 서술하세요.'
              },
              {
                term: '정보보호 공시제도 (정보보호산업법 / 망법 연계)',
                easy: '일정 규모(매출 3천억↑, 일평균 이용자 100만↑ 등) 이상 기업이 정보보호 투자액·전담인력·인증 현황을 매년 의무 공개해 기업의 자발적 보안 투자를 유도하는 제도입니다.',
                analogy: '상장사가 재무제표를 공시하듯, 대기업이 해킹 방어를 위해 돈과 인력을 얼마나 쓰는지 투명하게 공개하는 보안 성적표입니다.',
                examTip: 'CISO 지정 의무 및 ISMS-P 인증과 묶어 "기업 정보보호 거버넌스 3대 의무"로 답안을 구성하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '데이터산업법 4대 축(자산보호 · 가치평가 · 거래사 · 데이터 안심구역) 정리' },
              { type: 'add', text: '정보통신망법 핵심(침해사고 24시간 신고 · CISO 겸직제한 · ISMS-P · 정보보호공시) 대비 개보법(72시간) 구분' }
            ],
            paper: '<b>핵심 참고:</b> 데이터산업법(2022 시행) & 정보통신망법 제45조의3(CISO), 제47조(ISMS), 제48조의3(침해사고 24시간 신고)',
            hud: [
              { label: '데이터산업법', value: '자산보호 · 가치평가 · 안심구역', level: 'good' },
              { label: '망법 침해신고', value: '인지 후 24시간 이내 (KISA)', level: 'warn' },
              { label: '개보법 유출신고', value: '인지 후 72시간 이내 (개보위)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'data-law', x: 24, y: 38, w: 365, h: 256, tone: 'blue', pulse: true, title: '데이터산업법 (활용 · 거래 · 보호)', sub: '과기정통부 · 국가데이터정책위원회', badge: 'DATA ACT', badgeTone: 'blue', lines: ['• 데이터 자산 부정취득·사용 금지', '• 데이터 가치평가 기관 지정 (담보·투자)', '• 데이터 거래사 (유통 중개 전문가)', '• 데이터 안심구역 (미개방 데이터 안전분석)', '• 데이터 품질인증 (내용·관리체계 DQ)', '• 목표: 데이터 경제 활성화 & AI 학습 촉진'] },
                { id: 'net-law', x: 425, y: 38, w: 365, h: 256, tone: 'amber', pulse: true, title: '정보통신망법 (침해대응 · 망안전)', sub: '과기정통부 · KISA', badge: 'NETWORK ACT', badgeTone: 'amber', lines: ['• 사이버 침해사고 24시간 내 신고 의무', '• CISO(정보보호 최고책임자) 지정·겸직제한', '• ISMS / ISMS-P 인증 의무 (매출·이용자 기준)', '• 정보보호 공시 (투자액·인력·인증 공개)', '• 불법스팸·악성프로그램 유포 금지', '• 목표: 국가 통신망 신뢰성·회복탄력성 확보'] },
                { id: 'sync', x: 24, y: 316, w: 766, h: 78, tone: 'green', title: '실무 사고 대응 연계: 해킹으로 개인정보 유출 시 이중 법령 동시 적용', sub: 'Dual Compliance Checklist', badge: 'CHECK', badgeTone: 'green', lines: ['• [24시간 내] 정보통신망법 → KISA 침해사고 신고 및 원인분석   +   [72시간 내] 개보법 → 개보위 유출신고 및 정보주체 통지'] }
              ],
              wires: [
                { id: 'n1', d: 'M 206 294 L 206 316', style: 'normal' },
                { id: 'n2', d: 'M 607 294 L 607 316', style: 'warn' }
              ],
              packets: [
                { wire: 'n1', kind: 'data', count: 1, speed: 0.4 },
                { wire: 'n2', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '전자금융거래법 & 금융 망분리 로드맵',
            badge: '금융 IT 핵심',
            badgeTone: 'violet',
            title: '금융권 망분리 개선 로드맵 + 선불업 규제 + 3대 법령 통합 비교',
            body: '<p><span class="term">전자금융거래법(전금법)</span>과 하위 <b>전자금융감독규정</b>은 은행·증권·카드·핀테크·전자금융업자의 IT 인프라 안전성과 거래 책임을 규율합니다. 최근 핵심 출제 이슈는 2가지입니다. 첫째, 2024년 8월 금융위원회가 발표한 <b>「금융분야 망분리 개선 로드맵」</b>입니다. 1단계로 규제 샌드박스를 통해 금융권 내부망에서도 <b>생성형 AI 활용, SaaS(보안·개발·협업 등) 이용, 연구개발(R&D) 망분리 완화</b>를 허용하고, 2~3단계로 별도 <b>「디지털금융보안법」</b>을 제정해 규칙 중심(Rule-based)에서 <b>자율보안·결과책임(Principle-based)</b> 체계로 전환합니다.</p><p>둘째, 2024년 9월 시행된 개정 전금법은 티메프(티몬·위메프) 정산 지연 사태 재발 방지를 위해 <b>선불충전금 100% 이상 별도관리(신탁·지급보증)</b>, <b>선불업 등록 면제 기준 축소</b>, PG사 정산자금 외부관리 의무를 대폭 강화했습니다. 또한 금융회사의 <b>FDS(이상금융거래탐지시스템)</b> 고도화와 무과실 책임 분담(비대면 금융사고 자율배상)이 핵심 출제 키워드입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '최고득점 융합 시각: 공공 N2SF vs 금융 망분리 개선 로드맵',
              text: '공공은 국정원 N2SF(C·S·O 등급제)로, 금융은 금융위 망분리 개선 로드맵(샌드박스 AI/SaaS 허용 → 디지털금융보안법 자율보안·결과책임)으로 나란히 패러다임을 전환하고 있습니다. 두 정책 모두 "경직된 규제 탈피 + Zero Trust/데이터 보호 강화 + 결과 책임 엄격화"라는 공통 지향점을 제시하면 완벽합니다.'
            },
            glossary: [
              {
                term: '자율보안 · 결과책임 (Principle-based Financial Security)',
                easy: '금융당국이 세세한 보안 장비 설치 규칙을 일일이 강제하는 대신, 금융사가 스스로 위험을 평가해 최적의 보안을 설계하되 사고 발생 시 엄중한 사후 책임을 지는 감독 패러다임입니다.',
                analogy: '운전 중 핸들 각도까지 일일이 지시하지 않고 안전 운전 원칙을 맡기되, 사고를 내면 강력한 벌칙과 배상 책임을 묻는 방식입니다.',
                examTip: '금융권 망분리 개선 로드맵의 최종 목적지인 "디지털금융보안법"의 핵심 철학으로 암기하세요.'
              },
              {
                term: 'FDS (Fraud Detection System · 이상금융거래탐지시스템)',
                easy: '이용자의 단말 정보·접속 IP·거래 패턴을 실시간 분석해 보이스피싱·계정탈취·이상 송금을 즉시 탐지하고 차단하는 AI 기반 금융 보안 시스템입니다.',
                analogy: '평소 서울에서 커피만 사던 카드가 갑자기 새벽 3시에 해외에서 500만 원 결제되려 할 때 1초 만에 결제 정지를 거는 AI 경비원입니다.',
                examTip: '단순 규칙(Rule) 기반에서 머신러닝/그래프 신경망(GNN) 기반 대포통장·연계계좌 탐지로 진화 중임을 서술하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '금융 망분리 개선 로드맵(1단계 AI·SaaS·R&D 완화 → 2·3단계 디지털금융보안법) 정리' },
              { type: 'add', text: '전금법 개정(선불충전금 100% 별도관리 · FDS 고도화) 및 3대 IT 특별법 총정리 비교' }
            ],
            paper: '<b>핵심 참고:</b> 금융위원회 (2024.08), 《금융분야 망분리 개선 로드맵》 & 전자금융거래법(2024.09 개정 시행)',
            hud: [
              { label: '금융 망분리', value: 'AI·SaaS·R&D 샌드박스 → 자율보안', level: 'good' },
              { label: '선불업 보호', value: '충전금 100% 별도관리 의무화', level: 'good' },
              { label: '금융보안 핵심', value: 'FDS 고도화 · 결과책임 강화', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'f1', x: 24, y: 38, w: 238, h: 242, tone: 'blue', title: '1단계: 단기 샌드박스', sub: '규제 특례 즉시 개방', badge: 'PHASE 1', badgeTone: 'blue', lines: ['• 생성형 AI 내부망 활용 허용', '• 클라우드 SaaS 범위 대폭 확대', '  (보안·개발·문서·협업 등)', '• 연구·개발(R&D)망 규제 완화', '• 가명처리·보안대책 조건부 승인'] },
                { id: 'f2', x: 288, y: 38, w: 238, h: 242, tone: 'violet', pulse: true, title: '2단계: 중기 제도화', sub: '개인신용정보까지 확대', badge: 'PHASE 2', badgeTone: 'violet', lines: ['• 규제 특례 성과 검증 후 정규화', '• 가명정보→개인신용정보 AI 연계', '• Zero Trust · DLP · RBI 내재화', '• AI 기반 FDS 이상거래 실시간 차단', '• 제3자(CSP/SaaS) 공급망 리스크관리'] },
                { id: 'f3', x: 552, y: 38, w: 238, h: 242, tone: 'green', pulse: true, title: '3단계: 디지털금융보안법', sub: '자율보안 · 결과책임 체계', badge: 'PHASE 3', badgeTone: 'green', lines: ['• Rule-based → Principle-based', '• 금융사 자체 리스크평가 & CISO 권한', '• 중대 보안사고 시 징벌적 과징금', '• 선불충전금 100% 별도관리 정착', '• 공공 N2SF와 금융 보안 체계 조화'] },
                { id: 'cmp', x: 24, y: 306, w: 766, h: 88, tone: 'sand', title: '3대 특별법 1줄 구분 요약 (시험 직전 필수 암기)', sub: 'Law Mapping Summary', badge: 'SUMMARY', badgeTone: 'amber', lines: ['• [데이터산업법] 데이터 자산 보호·가치평가·안심구역   |   [정보통신망법] 침해사고 24h 신고·CISO·ISMS   |   [전자금융거래법] 금융보안·망분리개선·선불금 100%·FDS'] }
              ],
              wires: [
                { id: 'e1', d: 'M 262 158 L 288 158', style: 'normal', label: '확대', labelX: 275, labelY: 144 },
                { id: 'e2', d: 'M 526 158 L 552 158', style: 'ok', label: '입법', labelX: 539, labelY: 144 },
                { id: 'e3', d: 'M 407 280 L 407 306', style: 'normal' }
              ],
              packets: [
                { wire: 'e1', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'e2', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'e3', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'pe-adv-m3',
    code: 'Stage 3',
    title: '[신기술 심화] 양자내성암호(PQC) · ZKP · Chaos · 그린IT',
    color: '#059669',
    lessons: [
      {
        id: 'pe-adv-3-1-quantum-pqc',
        unit: '3-1',
        title: '양자컴퓨팅(큐비트 · 쇼어/그로버) & PQC(NIST ML-KEM/ML-DSA) 전환',
        subtitle: 'RSA·ECC를 무력화하는 양자 위협(HNDL)과 2024 NIST PQC 최종 표준(FIPS 203/204/205) 및 암호 민첩성 전략',
        tags: [
          { text: '보안 신기술', tone: 'violet' },
          { text: 'NIST PQC', tone: 'mint' }
        ],
        goals: [
          '양자컴퓨터의 중첩(Superposition)·얽힘(Entanglement) 원리와 Shor(공개키 붕괴) vs Grover(대칭키 키길이 2배 대응) 알고리즘 위협 구분',
          '2024년 8월 확정된 NIST PQC 3대 표준(FIPS 203 ML-KEM · FIPS 204 ML-DSA · FIPS 205 SLH-DSA) 및 한국 KpqC 공모전 정리',
          'HNDL(선수집 후복호화) 공격에 대응하는 암호 민첩성(Crypto-Agility) · 하이브리드 PQC 전환 로드맵 설계'
        ],
        legend: [
          { kind: 'bad', label: 'Shor/Grover 양자 공격 · HNDL' },
          { kind: 'warn', label: '하이브리드 전환 · 암호 민첩성' },
          { kind: 'ok', label: 'NIST PQC 격자·해시 기반 안전' }
        ],
        steps: [
          {
            short: '쇼어 · 그로버 알고리즘 & HNDL 위협',
            badge: '양자 위협',
            badgeTone: 'red',
            title: '왜 양자컴퓨터가 완성되기도 전인 "지금" 당장 암호를 바꿔야 하는가?',
            body: '<p>고전 컴퓨터의 비트(0 또는 1)와 달리 양자컴퓨터의 <span class="term">큐비트(Qubit)</span>는 0과 1이 동시에 존재하는 <b>중첩(Superposition)</b>과 다중 큐비트가 상태를 공유하는 <b>얽힘(Entanglement)</b>으로 지수적 병렬 연산을 수행합니다. 암호학에 미치는 충격은 두 알고리즘으로 요약됩니다. ① <span class="term">쇼어(Shor) 알고리즘</span>은 소인수분해(RSA)와 이산대수(ECC/DH) 문제를 다항시간에 풀어 <b>현재 인터넷의 모든 공개키 암호(TLS·인증서·블록체인 서명)를 완전히 무력화</b>합니다. ② <span class="term">그로버(Grover) 알고리즘</span>은 비정렬 탐색 속도를 제곱근(√N)으로 단축하므로 대칭키(AES-128→256)와 해시(SHA-256→384/512)는 <b>키 길이를 2배로 늘리면 방어 가능</b>합니다.</p><p>더 시급한 이유는 <span class="term">HNDL(Harvest Now, Decrypt Later · 선수집 후복호화)</span> 공격입니다. 공격자가 지금 암호화된 외교·금융·의료 통신 트래픽을 대량 저장해 두었다가, 5~10년 뒤 결함허용 양자컴퓨터(CRQC)가 등장하면 한꺼번에 복호화할 수 있으므로 장기 기밀 데이터는 지금 즉시 양자내성암호(PQC) 전환을 시작해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '1교시 필수 비교표: 양자암호통신(QKD) vs 양자내성암호(PQC)',
              text: 'QKD(양자키분배)는 광자 물리법칙(BB84)으로 도청을 탐지하는 "하드웨어·전용 광섬유 기반(고비용·거리제한·인증불가)"이고, PQC는 양자컴퓨터도 풀기 어려운 수학 문제(격자·코드·해시)로 만든 "소프트웨어 알고리즘 기반(기존 인터넷 즉시 배포·전자서명 가능)"입니다. 국가·글로벌 주류 전환 축은 PQC이며, 초중요 국방 백본에 QKD를 보완 적용합니다.'
            },
            glossary: [
              {
                term: '쇼어(Shor) vs 그로버(Grover) 알고리즘',
                easy: '쇼어는 RSA·ECC 같은 공개키 암호를 완전히 깨뜨리는 양자 알고리즘이고, 그로버는 AES 대칭키와 해시의 안전 강도를 절반(제곱근)으로 줄이는 양자 탐색 알고리즘입니다.',
                analogy: '쇼어는 자물쇠 설계도 자체를 무력화하는 만능 마스터키이고, 그로버는 열쇠 뭉치를 남들보다 훨씬 빨리 뒤져보는 초고속 탐색기(열쇠 길이를 2배로 늘리면 방어)입니다.',
                examTip: '대응책 요약: 공개키(RSA/ECC) → PQC로 전면 교체 / 대칭키(AES) → AES-256으로 키 길이 2배 증대!'
              },
              {
                term: 'HNDL (Harvest Now, Decrypt Later · 선수집 후복호화)',
                easy: '해커나 적대국이 현재는 풀지 못하는 암호화 데이터를 미리 훔쳐 쌓아두었다가, 미래에 강력한 양자컴퓨터가 나오면 해독하는 시한폭탄형 위협입니다.',
                analogy: '열 수 없는 보물상자를 지금 미리 창고에 가득 쌓아두고, 10년 뒤 레이저 절단기가 개발되면 한꺼번에 열어보는 전략입니다.',
                examTip: '수명(기밀 유지기간)이 10년 이상인 국방·의료·금융 데이터부터 최우선 PQC 전환 대상임을 논증하는 근거(Mosca 부등식: X+Y>Z)로 쓰세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'Shor(공개키 붕괴 → PQC 교체) vs Grover(대칭키 반감 → AES-256 상향) 영향 비교' },
              { type: 'add', text: 'HNDL 위협(Mosca 부등식) 및 QKD(물리 광통신) vs PQC(수학 SW) 비교표 정립' }
            ],
            paper: '<b>핵심 참고:</b> Shor (1994) / Grover (1996) / Mosca (2018) Cybersecurity in an Era with Quantum Computers (X + Y > Z)',
            hud: [
              { label: '공개키 위협', value: 'Shor → RSA/ECC 완전 붕괴', level: 'bad' },
              { label: '대칭키 대응', value: 'Grover → AES-256 키 2배 대응', level: 'warn' },
              { label: '시급성 근거', value: 'HNDL 선수집 후복호화 위협', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'qc', x: 24, y: 112, w: 174, h: 186, tone: 'red', pulse: 'bad', title: '결함허용 양자컴퓨터', sub: '큐비트 중첩 · 얽힘', badge: 'CRQC THREAT', badgeTone: 'red', lines: ['• 수천 논리 큐비트 확보 시', '• 지수적 병렬 연산 수행', '• HNDL: 이미 트래픽 수집 중', '• Mosca: 보존(X)+전환(Y) > 도래(Z)'] },
                { id: 'shor', x: 238, y: 38, w: 266, h: 158, tone: 'red', title: '1. Shor 알고리즘 (치명적)', sub: '소인수분해 · 이산대수 붕괴', badge: 'ASYMMETRIC', badgeTone: 'red', lines: ['• RSA-2048/4096 완전 해독', '• ECC / ECDSA / DH 무력화', '• TLS 인증서·전자서명 붕괴', '• 대책: PQC 알고리즘 전면 교체'] },
                { id: 'grov', x: 238, y: 226, w: 266, h: 162, tone: 'amber', title: '2. Grover 알고리즘 (완화 가능)', sub: '비정렬 탐색 O(N) → O(√N)', badge: 'SYMMETRIC', badgeTone: 'amber', lines: ['• AES-128 → 64-bit 수준 약화', '• SHA-256 충돌/원상 강도 저하', '• 대책: AES-256 · SHA-384/512', '  키 길이 2배 증대로 안전 확보'] },
                { id: 'def', x: 542, y: 112, w: 248, h: 186, tone: 'green', pulse: true, title: '양자 내성 방어 전략', sub: 'PQC 중심 + QKD 보완', badge: 'DEFENSE', badgeTone: 'green', lines: ['• [주류] PQC: 기존 SW/인터넷 배포', '  키캡슐화 + 전자서명 모두 지원', '• [보완] QKD: 국방·기간망 광선로', '• 하이브리드(기존+PQC) 병행 시작'] }
              ],
              wires: [
                { id: 'q1', d: 'M 198 166 L 238 117', style: 'bad', label: '공개키', labelX: 215, labelY: 126 },
                { id: 'q2', d: 'M 198 244 L 238 307', style: 'warn', label: '대칭키', labelX: 215, labelY: 292 },
                { id: 'q3', d: 'M 504 117 L 542 166', style: 'ok', label: 'PQC 교체', labelX: 525, labelY: 126 },
                { id: 'q4', d: 'M 504 307 L 542 244', style: 'ok', label: '키 2배', labelX: 525, labelY: 292 }
              ],
              packets: [
                { wire: 'q1', kind: 'bad', count: 2, speed: 0.46 },
                { wire: 'q2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'q3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'q4', kind: 'ok', count: 2, speed: 0.44 }
              ]
            }
          },
          {
            short: 'NIST FIPS 203·204·205 & 암호 민첩성',
            badge: '2024 국제표준',
            badgeTone: 'green',
            title: 'NIST PQC 최종 표준 3종(ML-KEM · ML-DSA · SLH-DSA)과 Crypto-Agility 전환 전략',
            body: '<p>2024년 8월 미국 NIST는 8년간의 글로벌 검증을 거쳐 세계 최초의 <span class="term">양자내성암호(PQC) 최종 표준 3종</span>을 공식 발표했습니다. ① <b>FIPS 203 — ML-KEM</b>(구 CRYSTALS-Kyber, 격자 기반 키 캡슐화/일반 암호화용), ② <b>FIPS 204 — ML-DSA</b>(구 CRYSTALS-Dilithium, 격자 기반 주력 전자서명용), ③ <b>FIPS 205 — SLH-DSA</b>(구 SPHINCS+, 무상태 해시 기반 백업 전자서명용)이며, 격자 기반 <b>FN-DSA(구 FALCON)</b>와 코드 기반 <b>HQC</b>가 후속 표준화 중입니다. 한국 역시 국가 암호체계 전환을 위해 <b>KpqC</b>(HAETAE, AIMer, SMAUG-T, NTRU+) 독자 표준화 및 2035년 국가 PQC 전환 마스터플랜을 추진 중입니다.</p><p>PQC는 기존 RSA/ECC 대비 <b>공개키·서명 크기가 수 배~수십 배 커져</b> TLS 핸드셰이크 패킷 단편화·IoT 메모리 부족 문제가 발생합니다. 따라서 기술사 답안에는 <b>① CBOM(암호 자재명세서) 전수 식별 → ② 하이브리드 PQC(X25519 + ML-KEM 병행) → ③ <span class="term">암호 민첩성(Crypto-Agility)</span> 아키텍처 구축</b> 3단계 이행 전략을 반드시 제시하세요.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '최신 기출 만점 키워드: CBOM + Hybrid PQC + Crypto-Agility',
              text: '단순히 "RSA를 ML-KEM으로 바꾼다"는 하수 답안입니다. "SW 공급망의 SBOM처럼 시스템 내 모든 암호 알고리즘·인증서·키를 목록화하는 CBOM을 먼저 구축하고, 신규 PQC의 미발견 수학 취약점에 대비해 기존 ECC와 PQC를 결합하는 Hybrid 모드(예: TLS 1.3 X25519MLKEM768)로 무중단 이행한다"고 적으면 채점자가 감탄합니다.'
            },
            glossary: [
              {
                term: 'ML-KEM (FIPS 203) & ML-DSA (FIPS 204)',
                easy: '2024년 NIST가 확정한 주력 양자내성암호 표준으로, 고차원 격자(Module-Lattice)의 최단벡터 문제(MLWE)를 이용해 키 교환(ML-KEM)과 전자서명(ML-DSA)을 안전하게 수행합니다.',
                analogy: '수천 차원의 거대한 바둑판 격자 위에서 아주 살짝 흔들린 점의 원래 위치를 양자컴퓨터로도 찾을 수 없게 만든 차세대 수학 자물쇠입니다.',
                examTip: '구 명칭(Kyber→ML-KEM, Dilithium→ML-DSA, SPHINCS+→SLH-DSA)을 괄호로 병기하면 최신 표준 팔로업 능력이 돋보입니다.'
              },
              {
                term: '암호 민첩성 (Crypto-Agility) & CBOM',
                easy: '특정 암호 알고리즘이 깨졌을 때 앱 소스코드 전체를 뜯어고치지 않고 설정·추상화 계층 교체만으로 신속히 새 암호로 바꿀 수 있는 설계 능력(Crypto-Agility)과 암호 자산 목록(CBOM)입니다.',
                analogy: '자동차 타이어가 펑크 났을 때 차체 전체를 버리지 않고 볼트 몇 개만 풀어 5분 만에 새 타이어로 갈아 끼울 수 있는 모듈형 구조입니다.',
                examTip: 'PQC 전환의 본질은 특정 알고리즘 1회 교체가 아니라, 미래 암호 위협에도 즉시 대응 가능한 Crypto-Agility 아키텍처 내재화입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'NIST PQC 최종 표준 FIPS 203(ML-KEM) · 204(ML-DSA) · 205(SLH-DSA) & 한국 KpqC 정리' },
              { type: 'add', text: 'CBOM 식별 → Hybrid PQC 적용 → Crypto-Agility 아키텍처 3단계 전환 로드맵 완성' }
            ],
            paper: '<b>핵심 참고:</b> NIST (2024.08), FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA) & 국정원·과기정통부 범국가 PQC 전환 마스터플랜',
            hud: [
              { label: '키교환 표준', value: 'FIPS 203 ML-KEM (격자)', level: 'good' },
              { label: '전자서명 표준', value: 'FIPS 204 ML-DSA · 205 SLH-DSA', level: 'good' },
              { label: '전환 핵심 역량', value: 'CBOM + Hybrid + Crypto-Agility', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'std', x: 24, y: 38, w: 238, h: 240, tone: 'violet', pulse: true, title: 'NIST PQC 2024 최종 표준', sub: '수학적 난제 기반 SW 암호', badge: 'FIPS 2024', badgeTone: 'violet', lines: ['• [FIPS 203] ML-KEM (Kyber)', '  → 격자 기반 키 캡슐화(암호화)', '• [FIPS 204] ML-DSA (Dilithium)', '  → 격자 기반 주력 전자서명', '• [FIPS 205] SLH-DSA (SPHINCS+)', '  → 해시 기반 백업 전자서명', '• [한국 KpqC] HAETAE · SMAUG-T'] },
                { id: 'mig1', x: 294, y: 38, w: 226, h: 112, tone: 'blue', title: '1단계: CBOM 자산 식별', sub: 'Cryptographic BOM', badge: 'DISCOVER', badgeTone: 'blue', lines: ['• 전사 TLS·DB·API 암호 전수조사', '• 장기 기밀 데이터 우선순위 산정'] },
                { id: 'mig2', x: 294, y: 168, w: 226, h: 110, tone: 'amber', pulse: true, title: '2단계: Hybrid PQC 적용', sub: '기존 ECC + ML-KEM 병행', badge: 'HYBRID', badgeTone: 'amber', lines: ['• TLS 1.3 X25519+MLKEM768', '• 키 크기 증가 따른 MTU·성능 검증'] },
                { id: 'agi', x: 552, y: 38, w: 238, h: 240, tone: 'green', pulse: true, title: '3단계: Crypto-Agility 완성', sub: '암호 추상화 · 무중단 교체', badge: 'AGILITY', badgeTone: 'green', lines: ['• 앱 로직 ↔ 암호 라이브러리 분리', '• 중앙 KMS/HSM 정책 동적 배포', '• 인증서 자동화(ACME) 수명 단축', '• 국가 PQC 전환(2035) 완벽 대응', '• 미래 신규 양자위협 즉각 교체'] },
                { id: 'note', x: 24, y: 306, w: 766, h: 88, tone: 'sand', title: '실무 전환 주의점: PQC 키·서명 사이즈 비대화 & IoT 경량화', sub: 'Engineering Constraints', badge: 'CAUTION', badgeTone: 'amber', lines: ['• ML-DSA 서명(~2.4KB)은 ECDSA(64B) 대비 약 38배 → 네트워크 지연·인증서 체인 비대화 및 저사양 IoT/임베디드 하드웨어 가속기(HSM) 검토 필수'] }
              ],
              wires: [
                { id: 'p1', d: 'M 262 94 L 294 94', style: 'normal' },
                { id: 'p2', d: 'M 407 150 L 407 168', style: 'warn' },
                { id: 'p3', d: 'M 520 223 L 552 158', style: 'ok', label: '내재화', labelX: 534, labelY: 204 },
                { id: 'p4', d: 'M 407 278 L 407 306', style: 'warn' }
              ],
              packets: [
                { wire: 'p1', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'p2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'p3', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'p4', kind: 'warn', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-3-2-zkp-did-cbdc-sto',
        unit: '3-2',
        title: '블록체인 · 영지식증명(ZKP) · DID · CBDC/토큰증권(STO)',
        subtitle: '프라이버시 보호 암호학(zk-SNARK/STARK)과 탈중앙 신원(DID), 제도권 디지털 금융(CBDC·STO) 아키텍처',
        tags: [
          { text: '프라이버시 암호', tone: 'violet' },
          { text: 'ZKP · DID · STO', tone: 'blue' }
        ],
        goals: [
          '영지식증명(ZKP)의 3대 수학적 성질(완전성·건전성·영지식성)과 zk-SNARK vs zk-STARK 비교표 암기',
          'W3C DID(분산신원증명)의 3자 신뢰 삼각형(Issuer·Holder·Verifier)과 모바일 신분증(선택적 정보제출) 원리 도식화',
          '도매/소매 CBDC(중앙은행 디지털화폐)와 토큰증권(STO)의 발행·유통 분리 거버넌스 구조 정리'
        ],
        legend: [
          { kind: 'meta', label: '영지식 수학 증명 · VC 발급' },
          { kind: 'data', label: '선택적 신원 제출 (VP)' },
          { kind: 'ok', label: '신뢰 검증 · 제도권 결제/정산' }
        ],
        steps: [
          {
            short: '영지식증명(ZKP) & zk-SNARK vs STARK',
            badge: '프라이버시 기술',
            badgeTone: 'violet',
            title: '주민번호를 보여주지 않고도 "성인임"을 수학적으로 100% 증명하는 마법: ZKP',
            body: '<p><span class="term">영지식증명(ZKP, Zero-Knowledge Proof)</span>은 증명자(Prover)가 비밀 정보(Witness, 예: 생년월일·잔고·비밀키) 자체를 단 한 글자도 공개하지 않으면서, 자신이 그 명제가 참임을 알고 있다는 사실만 검증자(Verifier)에게 수학적으로 납득시키는 암호 프로토콜입니다. ZKP가 성립하려면 반드시 3대 성질을 만족해야 합니다: ① <b>완전성(Completeness)</b>(참이면 검증자가 반드시 수긍), ② <b>건전성(Soundness)</b>(거짓이면 사기 통과 확률이 무시할 수준), ③ <b>영지식성(Zero-Knowledge)</b>(참/거짓 외에 비밀 정보는 전혀 유출되지 않음).</p><p>현대 실전 ZKP는 상호작용 없이 1회 증명으로 끝나는 비대화형 <b>zk-SNARK</b>와 <b>zk-STARK</b>로 양분됩니다. <b>zk-SNARK</b>는 증명 크기가 수백 바이트로 매우 작고 검증이 빠르지만 초기 <b>신뢰 설정(Trusted Setup)</b>이 필요하고 양자컴퓨터(Shor)에 취약합니다. 반면 <b>zk-STARK</b>는 해시 함수 기반으로 신뢰 설정이 불필요(Transparent)하고 <b>양자내성(Post-Quantum)</b>을 갖추지만 증명 크기가 크다는 트레이드오프가 있습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: 'ZKP 활용처 3대장 (답안 실무 적용 사례)',
              text: '① DID 선택적 정보제출(생년월일 비공개 성인인증), ② 블록체인 Layer-2 확장성(zk-Rollup: 수천 건 거래를 1개 영지식 증명으로 압축해 L1에 검증), ③ 기업 간 기밀 데이터 검증(잔고·신용등급 공개 없이 대출 적격성 증명).'
            },
            glossary: [
              {
                term: '영지식증명 (ZKP · Zero-Knowledge Proof)',
                easy: '비밀 내용(비밀번호, 나이, 계좌잔고)은 전혀 보여주지 않으면서 "내가 조건을 만족한다"는 사실만 수학적 증명으로 입증하는 프라이버시 암호 기술입니다.',
                analogy: '색맹인 친구에게 빨간 공과 파란 공이 서로 다른 색임을, 어느 쪽이 무슨 색인지 알려주지 않고도 반복 시험으로 100% 납득시키는 마술과 같습니다.',
                examTip: '3대 성질(완전성·건전성·영지식성)과 zk-SNARK(신뢰설정 필요·증명 소형) vs zk-STARK(신뢰설정 불필요·양자내성) 비교표가 출제 핵심입니다.'
              },
              {
                term: 'zk-Rollup (영지식 롤업)',
                easy: '블록체인 메인넷(L1) 바깥(L2)에서 수천 건의 거래를 빠르게 처리한 뒤, 모든 계산이 정당하다는 짧은 영지식 증명 1개만 메인넷에 올려 확장성과 보안을 동시에 잡는 기술입니다.',
                analogy: '1만 장의 회계 영수증을 본사에 다 보내지 않고, 완벽한 감사 증명서 1장만 첨부해 즉시 승인받는 압축 정산 방식입니다.',
                examTip: 'Optimistic Rollup(7일 이의제기 기간) 대비 즉시 최종성(Instant Finality)을 갖는 차세대 L2 아키텍처로 비교 서술하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'ZKP 3대 수학적 성질(완전성 · 건전성 · 영지식성) 정의 및 프로토콜 도식화' },
              { type: 'add', text: 'zk-SNARK vs zk-STARK 비교표(신뢰설정 · 증명크기 · 양자내성 · 검증속도) 정리' }
            ],
            paper: '<b>핵심 참고:</b> Goldwasser, Micali & Rackoff (1985) Interactive Proof Systems / Ben-Sasson et al. (2018) Scalable Zero Knowledge (zk-STARK)',
            hud: [
              { label: 'ZKP 3대 성질', value: '완전성 · 건전성 · 영지식성', level: 'good' },
              { label: 'zk-SNARK', value: '소형 증명 · Trusted Setup 필요', level: 'warn' },
              { label: 'zk-STARK', value: '투명 설정 · 양자내성 · 대형 증명', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'prv', x: 24, y: 108, w: 186, h: 196, tone: 'blue', pulse: true, title: '증명자 (Prover)', sub: '비밀 정보(Witness) 보유', badge: 'PROVER', badgeTone: 'blue', lines: ['• 비밀: 생년월일 1995-03-01', '• 공개 명제: "만 19세 이상"', '• 비밀은 절대 외부 전송 X', '• 수학 회로로 증명(π) 생성'] },
                { id: 'snark', x: 248, y: 38, w: 266, h: 158, tone: 'violet', title: 'zk-SNARK (간결 · 비대화형)', sub: '타원곡선 쌍선형 페어링 기반', badge: 'SNARK', badgeTone: 'violet', lines: ['• 증명 크기: ~200B (매우 작음)', '• 검증 속도: 수 ms (온체인 최적)', '• 단점: Trusted Setup(신뢰설정) 필요', '• 양자컴퓨터(Shor)에 취약'] },
                { id: 'stark', x: 248, y: 226, w: 266, h: 162, tone: 'green', pulse: true, title: 'zk-STARK (투명 · 양자내성)', sub: '충돌저항 해시 함수(FRI) 기반', badge: 'STARK', badgeTone: 'green', lines: ['• Trusted Setup 완전 불필요 (투명)', '• 양자내성(Post-Quantum) 보장', '• 증명 생성 속도 매우 빠름', '• 단점: 증명 크기 수십 KB로 큼'] },
                { id: 'ver', x: 552, y: 108, w: 238, h: 196, tone: 'amber', title: '검증자 (Verifier)', sub: '3대 성질 수학 검증', badge: 'VERIFIER', badgeTone: 'amber', lines: ['• 증명(π)만으로 TRUE/FALSE 판정', '• [완전성] 참이면 100% 통과', '• [건전성] 위조 통과 확률 ≈ 0', '• [영지식성] 생년월일 0bit 노출'] }
              ],
              wires: [
                { id: 'z1', d: 'M 210 164 L 248 117', style: 'normal', label: '증명생성', labelX: 226, labelY: 126 },
                { id: 'z2', d: 'M 210 246 L 248 307', style: 'ok', label: '해시증명', labelX: 226, labelY: 292 },
                { id: 'z3', d: 'M 514 117 L 552 164', style: 'normal' },
                { id: 'z4', d: 'M 514 307 L 552 246', style: 'ok', label: '검증통과', labelX: 534, labelY: 292 }
              ],
              packets: [
                { wire: 'z1', kind: 'meta', count: 2, speed: 0.44 },
                { wire: 'z2', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'z3', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'z4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'DID 신원증명 & CBDC · 토큰증권(STO)',
            badge: '제도권 Web3',
            badgeTone: 'blue',
            title: '모바일 신분증(DID)부터 중앙은행 화폐(CBDC)·토큰증권(STO)까지 제도권 블록체인',
            body: '<p><span class="term">DID(Decentralized Identifier, 분산신원증명)</span>는 중앙 신원기관에 종속되지 않고 개인이 자신의 디지털 지갑에 신원증명서(<span class="term">VC, Verifiable Credential</span>)를 보관하고 필요한 항목만 선택 제출(<span class="term">VP, Verifiable Presentation</span>)하는 자기주권신원(SSI) 표준입니다. 신뢰 삼각형(<b>발급자 Issuer → 보유자 Holder → 검증자 Verifier</b>) 구조에서 블록체인(VDR)에는 개인정보 원본이 절대 올라가지 않고 <b>공개키·폐기목록(DID Document)</b>만 기록되므로 개인정보보호법 파기 의무와 충돌하지 않습니다.</p><p>금융권 블록체인의 양대 축은 <b>CBDC</b>와 <b>STO</b>입니다. <b>CBDC(중앙은행 디지털화폐)</b>는 중앙은행이 직접 발행하는 법정 디지털화폐로 은행 간 결제용 <b>도매(Wholesale) CBDC</b>와 일반 국민용 <b>소매(Retail) CBDC / 예금토큰</b>으로 구분됩니다(한국은행 아고라/한강 프로젝트). <b>토큰증권(STO, Security Token Offering)</b>은 부동산·미술품·음원 등 실물자산(RWA)의 권리를 분산원장 기반 증권으로 발행하는 제도로, 투자자 보호를 위해 <b>발행(발행인 계좌관리기관)과 유통(장외거래중개업자)의 분리 원칙</b>이 핵심입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '기술사 단골 질문: 블록체인 "불변성" vs 개보법 "파기 의무(잊힐 권리)" 충돌 해법',
              text: 'DID·STO 아키텍처 답안에 반드시 넣어야 할 킬러 패턴입니다! 개인정보 원본은 오프체인(Off-chain: 사용자 지갑 또는 암호화 DB)에만 저장하고, 온체인(On-chain)에는 공개키·해시값(Hash)만 기록한 뒤 파기 요청 시 오프체인 원본과 암호키를 삭제(Crypto-Shredding)하여 법규와 기술의 충돌을 해결합니다.'
            },
            glossary: [
              {
                term: 'DID / VC / VP (W3C 분산신원증명)',
                easy: '발급기관(행안부 등)이 발급한 전자 신분증(VC)을 내 스마트폰 지갑(Holder)에 보관하고, 편의점·은행(Verifier)에 필요한 정보만 뽑아 제출(VP)하면 블록체인 공개키로 진위를 확인하는 체계입니다.',
                analogy: '구청에서 받은 실물 주민등록증(VC)을 내 지갑에 넣고 다니다가, 술집에 이름·주소는 가리고 성인 여부만(VP) 보여주면 구청 직인(블록체인 공개키)으로 진짜임을 확인하는 구조입니다.',
                examTip: '대한민국 모바일 운전면허증·주민등록증이 W3C DID + ZKP 선택적 공개의 대표적 국가 적용 사례입니다.'
              },
              {
                term: '토큰증권 (STO · Security Token Offering)',
                easy: '부동산·선박·저작권 같은 실물·금융 자산을 블록체인 분산원장 기술로 잘게 쪼개어 자본시장법상 정식 증권으로 발행·유통하는 제도입니다.',
                analogy: '100억 원짜리 빌딩을 1만 원짜리 디지털 주식(토큰) 100만 개로 안전하게 쪼개어 법적 보호 아래 거래할 수 있게 만든 조각투자 증권입니다.',
                examTip: '가상자산(ICO)과의 차이(자본시장법 규율·실물/수익권 연계)와 "발행-유통 분리 원칙(이해상충 방지)"을 반드시 명시하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'W3C DID 3자 신뢰 삼각형(Issuer · Holder · Verifier) + VDR(블록체인) 오프체인 프라이버시 구조' },
              { type: 'add', text: '도매/소매 CBDC · 예금토큰 및 토큰증권(STO) 발행·유통 분리 거버넌스 정리' }
            ],
            paper: '<b>핵심 참고:</b> W3C DID Core 1.0 Recommendation (2022) / 금융위원회 《토큰증권(ST) 발행·유통 규율체계 정비방안》 / 한국은행 CBDC 연구',
            hud: [
              { label: 'DID 핵심', value: 'SSI · VC/VP · 오프체인 보관', level: 'good' },
              { label: 'CBDC 트렌드', value: '도매 CBDC + 민간 예금토큰 연계', level: 'good' },
              { label: 'STO 핵심 원칙', value: '자본시장법 규율 · 발행/유통 분리', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'did', x: 24, y: 38, w: 365, h: 244, tone: 'blue', pulse: true, title: 'W3C DID 신뢰 삼각형 (모바일 신분증)', sub: '자기주권신원(SSI) + 선택적 제출(ZKP)', badge: 'DID / SSI', badgeTone: 'blue', lines: ['• [Issuer 발급자] 행안부·대학 → VC 서명 발급', '• [Holder 보유자] 개인 지갑에 VC 오프체인 보관', '• [Verifier 검증자] VP 수신 후 VDR 공개키 검증', '• [VDR 블록체인] 개인정보 X, DID Doc·공개키만 기록', '• 개보법 파기 의무 충족 (원본 오프체인 삭제)'] },
                { id: 'cbdc', x: 425, y: 38, w: 365, h: 112, tone: 'green', title: 'CBDC (중앙은행 디지털화폐)', sub: '도매 CBDC + 예금토큰(프로그래머블 화폐)', badge: 'CBDC', badgeTone: 'green', lines: ['• 중앙은행(기관용 도매) ↔ 시중은행(예금토큰 발행)', '• 스마트컨트랙트 조건부 결제(DvP) · 오프라인 결제'] },
                { id: 'sto', x: 425, y: 170, w: 365, h: 112, tone: 'violet', pulse: true, title: 'STO (토큰증권 · 전자증권법/자본시장법)', sub: '발행(계좌관리기관) ↔ 유통(장외거래중개) 분리', badge: 'STO', badgeTone: 'violet', lines: ['• 분산원장을 공식 증권계좌부로 법적 인정', '• 이해상충 방지를 위한 발행·유통 분리 원칙'] },
                { id: 'reg', x: 24, y: 306, w: 766, h: 88, tone: 'amber', title: '제도권 블록체인 공통 아키텍처 과제 (기술사 제언)', sub: 'Compliance + Interoperability', badge: 'GOVERNANCE', badgeTone: 'amber', lines: ['• [법규 정합] 오프체인 개인정보 분리(Crypto-Shredding) + 자금세탁방지(AML/Travel Rule) 내재화', '• [상호운용] 서로 다른 분산원장 간 크로스체인 표준화 및 양자내성(PQC) 전자서명 마이그레이션 대비'] }
              ],
              wires: [
                { id: 'b1', d: 'M 389 100 L 425 94', style: 'ok', label: 'KYC/DID', labelX: 407, labelY: 82 },
                { id: 'b2', d: 'M 389 220 L 425 226', style: 'normal', label: '신원검증', labelX: 407, labelY: 242 },
                { id: 'b3', d: 'M 407 282 L 407 306', style: 'warn' }
              ],
              packets: [
                { wire: 'b1', kind: 'ok', count: 2, speed: 0.44 },
                { wire: 'b2', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'b3', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-3-3-ha-chaos-finops',
        unit: '3-3',
        title: '대규모 시스템 고가용성 · Chaos Engineering · FinOps',
        subtitle: '장애를 가정하고 선제 훈련하는 카오스 엔지니어링(SRE)과 클라우드·AI GPU 비용을 통제하는 FinOps 실전',
        tags: [
          { text: '클라우드/SRE', tone: 'mint' },
          { text: 'Chaos · FinOps', tone: 'blue' }
        ],
        goals: [
          'DR 4단계 전략(Backup/Restore · Pilot Light · Warm Standby · Multi-Site Active-Active)의 RPO/RTO 및 비용 트레이드오프 비교',
          'Netflix Chaos Engineering 4단계 원리(정상상태 정의 → 가설 → 실전 장애 주입 → 폭발반경 통제·자동화) 도식화',
          'FinOps 프레임워크 3단계(Inform · Optimize · Operate)와 AI/GPU 시대 클라우드 비용 거버넌스 제언 작성'
        ],
        legend: [
          { kind: 'bad', label: '의도적 장애 주입 (Blast Radius 통제)' },
          { kind: 'ok', label: '자동 페일오버 · 정상상태 회복' },
          { kind: 'warn', label: 'FinOps 비용 가시화 · 최적화' }
        ],
        steps: [
          {
            short: '고가용성(DR) & Chaos Engineering',
            badge: '회복탄력성',
            badgeTone: 'green',
            title: '장애가 나지 않길 기도하지 마라: 운영 환경에 백신을 주사하는 Chaos Engineering',
            body: '<p>대규모 클라우드·MSA 환경에서는 아무리 철저히 테스트해도 네트워크 지연, 가용영역(AZ) 마비, 데이터센터 화재 같은 예기치 못한 장애가 반드시 발생합니다. 이에 핵심 시스템은 <b>RPO(복구시점목표: 허용 데이터 손실)</b>와 <b>RTO(복구시간목표: 허용 중단 시간)</b>에 따라 <b>Backup/Restore → Pilot Light → Warm Standby → Active-Active Multi-Region</b> 4단계 재해복구(DR)를 설계하고, <b>Circuit Breaker·Bulkhead·Retry(Jitter)</b> 패턴으로 장애 전파를 차단합니다.</p><p>더 나아가 <span class="term">카오스 엔지니어링(Chaos Engineering)</span>은 "우리 시스템이 장애를 견딜 수 있을까?"를 추측하지 않고, 운영(또는 준운영) 환경에 의도적·통제된 장애(서버 종료·패킷 지연·DB 장애)를 주입해 약점을 선제적으로 찾아 고치는 <b>예방접종(백신) 공학</b>입니다. 4대 핵심 절차는 <b>① 정상상태(Steady State) 지표 정의 → ② 대조군/실험군 가설 수립 → ③ 실전 장애 주입(폭발 반경 Blast Radius 최소화) → ④ 가설 검증 및 자동화(GameDay)</b>입니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '답안 핵심 비교표: 전통적 테스트 vs Chaos Engineering',
              text: '전통적 테스트가 "이미 알고 있는 입력/기능이 명세대로 동작하는지(Known-Known)"를 개발계에서 검증한다면, 카오스 엔지니어링은 "예측 불가능한 분산 시스템 장애 상황(Unknown-Unknown)에서 시스템 전체의 회복탄력성(Resilience)이 유지되는지"를 운영에 가까운 환경에서 실험합니다.'
            },
            glossary: [
              {
                term: '카오스 엔지니어링 (Chaos Engineering)',
                easy: '대규모 분산 시스템이 예기치 않은 운영 장애를 견딜 수 있는지 확인하기 위해, 의도적으로 통제된 장애를 일으켜 약점을 미리 찾아 보완하는 신뢰성 검증 기법입니다.',
                analogy: '실제 지진이 오기 전에 내진 설계 건물을 흔들어 보거나, 독감에 걸리기 전에 약한 바이러스 백신을 맞아 면역력을 키우는 것과 같습니다.',
                examTip: '폭발 반경(Blast Radius) 통제와 비상 중단 스위치(Kill Switch)를 반드시 함께 언급해야 무모한 운영 실험이 아닌 공학적 접근으로 인정받습니다.'
              },
              {
                term: 'RPO & RTO (재해복구 핵심 지표)',
                easy: 'RPO는 장애 시 잃어버려도 허용되는 최대 데이터 시간(예: 0초 무손실)이고, RTO는 중단된 서비스를 다시 정상화해야 하는 최대 목표 시간(예: 5분 이내)입니다.',
                analogy: '문서 작성 중 자동저장이 5분마다 되면 RPO는 5분이고, PC가 꺼진 뒤 재부팅해 작업을 재개하는 데 3분 걸리면 RTO는 3분입니다.',
                examTip: '금융·행정 핵심망은 RPO≈0, RTO 수분 이내를 위해 Multi-Region Active-Active(또는 Warm Standby + 동기복제) 설계를 제시하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'DR 4단계(Backup · Pilot Light · Warm Standby · Active-Active) RPO/RTO 트레이드오프 정리' },
              { type: 'add', text: 'Chaos Engineering 4단계 실험 루프(Steady State · 가설 · Blast Radius 통제 · GameDay) 도식화' }
            ],
            paper: '<b>핵심 참고:</b> Netflix (2015), Principles of Chaos Engineering / Google SRE Book — Error Budget & Resilience Patterns',
            hud: [
              { label: 'DR 최고등급', value: 'Active-Active (RPO≈0, RTO≈0)', level: 'good' },
              { label: '카오스 핵심', value: 'Steady State + Blast Radius 통제', level: 'good' },
              { label: '장애 격리 패턴', value: 'Circuit Breaker · Bulkhead', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ss', x: 24, y: 108, w: 170, h: 196, tone: 'blue', pulse: true, title: '1. 정상상태 정의', sub: 'Steady State (SLI/SLO)', badge: 'STEP 1', badgeTone: 'blue', lines: ['• 비즈니스 지표 기준 설정', '• 예: 주문성공률 ≥ 99.9%', '• P99 응답시간 ≤ 300ms', '• Error Budget 잔여 확인'] },
                { id: 'hyp', x: 226, y: 108, w: 170, h: 196, tone: 'violet', title: '2. 장애 가설 수립', sub: '대조군 vs 실험군', badge: 'STEP 2', badgeTone: 'violet', lines: ['• "AZ-1 DB 노드 중단 시', '  30초 내 자동 페일오버로', '  정상상태가 유지된다"', '• Blast Radius 1% 제한'] },
                { id: 'inj', x: 428, y: 38, w: 172, h: 158, tone: 'red', pulse: 'bad', title: '3. 통제 장애 주입', sub: 'Chaos Monkey / FIS', badge: 'INJECT', badgeTone: 'red', lines: ['• Pod 강제종료 / CPU 부하', '• 네트워크 지연 · 패킷 드롭', '• Kill Switch 즉시 중단'] },
                { id: 'obs', x: 428, y: 226, w: 172, h: 162, tone: 'amber', title: '4. 관측 · 약점 식별', sub: 'Traces · Metrics · Logs', badge: 'OBSERVE', badgeTone: 'amber', lines: ['• Circuit Breaker 작동 확인', '• 타임아웃·재시도 폭풍 탐지', '• 숨은 SPOF(단일장애점) 발굴'] },
                { id: 'fix', x: 632, y: 108, w: 158, h: 196, tone: 'green', pulse: true, title: '5. 개선 & 자동화', sub: 'Resilience 내재화', badge: 'HARDEN', badgeTone: 'green', lines: ['• 아키텍처 약점 즉시 수정', '• CI/CD 카오스 회귀 자동화', '• 정기 GameDay 훈련', '• 무중단 DR 신뢰 확보'] }
              ],
              wires: [
                { id: 'h1', d: 'M 194 206 L 226 206', style: 'normal' },
                { id: 'h2', d: 'M 396 165 L 428 117', style: 'bad', label: '주입', labelX: 410, labelY: 126 },
                { id: 'h3', d: 'M 514 196 L 514 226', style: 'warn', label: '계측', labelX: 544, labelY: 214 },
                { id: 'h4', d: 'M 600 290 L 632 230', style: 'ok', label: '보완', labelX: 618, labelY: 274 }
              ],
              packets: [
                { wire: 'h1', kind: 'meta', count: 1, speed: 0.42 },
                { wire: 'h2', kind: 'bad', count: 2, speed: 0.44 },
                { wire: 'h3', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'h4', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: 'FinOps 클라우드 · AI GPU 비용 거버넌스',
            badge: '비용 최적화',
            badgeTone: 'amber',
            title: '클라우드 청구서 쇼크와 AI GPU 폭증을 다스리는 문화: FinOps 3단계 순환',
            body: '<p>클라우드와 생성형 AI 도입 이후 기업들은 "예상보다 3배 넘게 나온 클라우드·GPU 청구서"라는 새로운 경영 위기에 직면했습니다. <span class="term">FinOps(Cloud Financial Operations)</span>는 재무(Finance)·개발(Dev)·운영(Ops) 부서가 협업해 클라우드 가변 비용을 실시간 가시화하고, <b>단순 비용 절감이 아니라 "클라우드 1원당 최대 비즈니스 가치(Unit Economics)"를 극대화</b>하는 운영 프레임워크입니다.</p><p>FinOps Foundation 표준 수명주기는 <b>① Inform(정보화·가시화: 태깅 표준화, 부서별 Showback/Chargeback, 이상비용 탐지) → ② Optimize(최적화: 유휴자원 회수, Rightsizing, RI/Savings Plan 약정, Spot 인스턴스, LLM 토큰/GPU 스케줄링) → ③ Operate(지속 운영: 예산 가드레일 자동화, 유닛 코스트 KPI 경영 연계)</b>의 3단계 무한 순환입니다. 2025년 이후에는 <b>FinOps for AI(토큰 단가·GPU 가동률·sLM 라우팅 최적화)</b>가 핵심 가산점 포인트입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'FinOps 고득점 핵심 공식: Rate 최적화 × Usage 최적화',
              text: '답안 본론의 최적화 기법을 ① Usage Optimization(사용량 절감: 미사용 EBS/스냅샷 삭제, 오토스케일링, 개발서버 야간종료, Rightsizing)과 ② Rate Optimization(단가 절감: RI/Savings Plans, Spot 인스턴스, 멀티클라우드 약정) 두 축으로 분류하면 구조가 완벽해집니다.'
            },
            glossary: [
              {
                term: 'FinOps (Cloud Financial Operations)',
                easy: '재무·개발·운영팀이 함께 클라우드와 AI 사용 비용을 실시간으로 추적하고, 낭비를 줄여 단위 비용당 비즈니스 이익을 극대화하는 협업 문화이자 관리 체계입니다.',
                analogy: '전기요금을 월말에 보고 놀라는 대신, 방마다 실시간 스마트 계량기를 달아 빈 방 불을 자동 소등하고 심야 할인 요금제를 적용하는 에너지 경영과 같습니다.',
                examTip: 'Inform(가시화) → Optimize(사용량·단가 최적화) → Operate(자동화·유닛이코노믹스) 3단계 순환과 Showback/Chargeback을 꼭 서술하세요.'
              },
              {
                term: '유닛 이코노믹스 (Cloud Unit Economics)',
                easy: '클라우드 총지출이 늘었는지 여부만 보지 않고, "고객 1명당·주문 1건당·AI 질의 1천 건당 인프라 원가"를 측정해 매출 성장과 비용 효율을 함께 평가하는 지표입니다.',
                analogy: '빵집 밀가루 총구매액이 2배 늘었더라도 빵 판매량이 4배 늘었다면 빵 1개당 원가는 절반으로 줄어든 훌륭한 성장임을 판별하는 지표입니다.',
                examTip: 'FinOps의 목표는 "무조건 비용 삭감"이 아니라 "단위 가치 대비 비용 최적화(Unit Cost 절감)"임을 강조해야 경영자 시선이 돋보입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'FinOps 3단계(Inform · Optimize · Operate) 및 Usage vs Rate 최적화 2축 구조화' },
              { type: 'add', text: 'FinOps for AI(GPU 유휴율 개선 · Prompt Caching · sLM 라우팅) 최신 실무 제언 추가' }
            ],
            paper: '<b>핵심 참고:</b> FinOps Foundation (2024), FinOps Framework (Inform · Optimize · Operate) & FOCUS (FinOps Open Cost & Usage Specification)',
            hud: [
              { label: '3단계 순환', value: 'Inform → Optimize → Operate', level: 'good' },
              { label: '최적화 2축', value: 'Usage(사용량) × Rate(단가)', level: 'good' },
              { label: '최신 확장', value: 'FinOps for AI (GPU · 토큰 원가)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'inf', x: 24, y: 38, w: 238, h: 242, tone: 'blue', pulse: true, title: '1. Inform (가시화·배부)', sub: '누가 얼마를 쓰는지 투명화', badge: 'INFORM', badgeTone: 'blue', lines: ['• 전 자원 필수 태깅(Tagging)', '• FOCUS 표준 멀티클라우드 통합', '• 부서별 Showback / Chargeback', '• 이상 비용 급증 실시간 알람', '• 유닛 코스트(건당 원가) 측정'] },
                { id: 'opt', x: 288, y: 38, w: 238, h: 242, tone: 'amber', pulse: true, title: '2. Optimize (사용량·단가)', sub: 'Usage × Rate 2축 절감', badge: 'OPTIMIZE', badgeTone: 'amber', lines: ['• [Usage] 유휴자원·좀비볼륨 삭제', '• [Usage] Rightsizing · 야간 중지', '• [Rate] RI · Savings Plan · Spot', '• [AI] GPU MIG 분할 · Prompt 캐싱', '• [AI] 단순질의 sLM 라우팅'] },
                { id: 'ope', x: 552, y: 38, w: 238, h: 242, tone: 'green', title: '3. Operate (지속·자동화)', sub: '거버넌스 · 조직 문화 내재화', badge: 'OPERATE', badgeTone: 'green', lines: ['• FinOps 전담 CoE(재무·개발·운영)', '• IaC 배포 전 비용 예측(Infracost)', '• 예산 초과 시 자동 정책 가드레일', '• 개발자 KPI에 클라우드 효율 반영', '• 지속적 Inform 재순환 고도화'] },
                { id: 'kpi', x: 24, y: 306, w: 766, h: 88, tone: 'violet', title: 'FinOps 성숙도 진화: Crawl(기초 가시화) → Walk(자동화·부서배부) → Run(실시간 유닛 이코노믹스 경영)', sub: 'FinOps Maturity Model', badge: 'MATURITY', badgeTone: 'violet', lines: ['• 목표: "무조건적 IT 예산 삭감"이 아니라 매출·트래픽 성장에 비례한 최적의 ROI와 AI 인프라 지속가능성 확보'] }
              ],
              wires: [
                { id: 'f1', d: 'M 262 158 L 288 158', style: 'normal', label: '절감', labelX: 275, labelY: 144 },
                { id: 'f2', d: 'M 526 158 L 552 158', style: 'ok', label: '내재화', labelX: 539, labelY: 144 },
                { id: 'f3', d: 'M 407 280 L 407 306', style: 'normal' }
              ],
              packets: [
                { wire: 'f1', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'f2', kind: 'ok', count: 2, speed: 0.48 },
                { wire: 'f3', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          }
        ]
      },
      {
        id: 'pe-adv-3-4-green-it-pue-cooling',
        unit: '3-4',
        title: '그린 IT · 탄소중립 데이터센터(PUE) · 액침냉각',
        subtitle: 'AI GPU 전력 폭증 시대의 필수 인프라 지표(PUE/WUE/CUE), 액침냉각(Immersion Cooling), 그린 SW 엔지니어링',
        tags: [
          { text: 'ESG · 그린IT', tone: 'mint' },
          { text: 'PUE · 액침냉각', tone: 'sand' }
        ],
        goals: [
          '데이터센터 3대 친환경 효율 지표(PUE · CUE · WUE)의 정확한 수식과 이상적 목표치 암기',
          '고발열 AI GPU 랙(100kW+)을 냉각하는 공랭식 vs 직접수냉(DLC) vs 액침냉각(1상·2상 Immersion Cooling) 비교표 작성',
          '하드웨어 냉각을 넘어 코드·알고리즘·아키텍처 단위의 그린 소프트웨어 엔지니어링(SCI 지표)까지 통합 제언'
        ],
        legend: [
          { kind: 'bad', label: '고발열 AI GPU · 공랭 냉각 한계' },
          { kind: 'ok', label: '액침냉각 · PUE 1.05 초고효율' },
          { kind: 'meta', label: 'SCI 그린 SW · RE100 탄소중립' }
        ],
        steps: [
          {
            short: 'PUE · CUE · WUE & 액침냉각 아키텍처',
            badge: 'AI 데이터센터',
            badgeTone: 'green',
            title: 'AI GPU 1랙 100kW 시대: 공기로는 못 식힌다 — PUE 1.05와 액침냉각',
            body: '<p>초거대 AI 모델 학습·추론에 쓰이는 최신 GPU 서버는 랙당 소비전력이 기존 5~10kW에서 <b>40~120kW 이상</b>으로 10배 폭증했습니다. 데이터센터 전력 효율의 절대 지표는 <span class="term">PUE(Power Usage Effectiveness, 전력사용효율)</span>로, <code>PUE = 데이터센터 총 전력 ÷ IT 장비 전력</code>으로 계산합니다. <b>1.0에 가까울수록</b> 냉각·조명·UPS 손실이 적은 최상급 효율을 뜻하며(기존 공랭 1.5~1.8 → 최신 친환경 1.1~1.2), 이와 함께 탄소배출 효율 <b>CUE</b>와 물 사용 효율 <b>WUE</b>를 3대 지표로 관리합니다.</p><p>공기(열전도율 낮음)를 불어넣는 공랭식은 랙당 30kW를 넘기면 냉각 한계에 도달합니다. 차세대 해법은 칩 위에 냉각수 파이프를 직접 대는 <b>직접 액체냉각(DLC, Direct-to-Chip)</b>과 서버 전체를 전기가 통하지 않는 특수 비전도성 유전체 액체(냉각유) 수조에 통째로 담그는 <span class="term">액침냉각(Immersion Cooling)</span>입니다. 액침냉각은 팬(Fan) 전력을 없애 <b>PUE 1.03~1.08</b> 수준을 달성하며, <b>단상(1-Phase: 액체 순환)</b>과 <b>이상(2-Phase: 기화·응축 잠열 활용)</b>으로 구분됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '고득점 비교표: 공랭식 vs 직접수냉(DLC) vs 액침냉각(1상/2상)',
              text: '① 냉각 매체(공기 / 칩 직결 냉각수 / 비전도성 유전체 냉각유), ② 랙당 발열 수용(≤30kW / 30~80kW / 100kW 이상), ③ 예상 PUE(1.5~1.8 / 1.15~1.25 / 1.03~1.08), ④ 장점(유지보수 용이 / 기존 랙 호환 / 최고 냉각·소음·공간 절감), ⑤ 한계(고발열 불가 / 누수 위험 / 초기 투자비·냉각유 환경규제 PFAS 이슈·유지보수 난이도).'
            },
            glossary: [
              {
                term: 'PUE (Power Usage Effectiveness · 전력사용효율)',
                easy: '데이터센터 전체가 쓴 전기를 실제 서버(IT 장비)가 쓴 전기로 나눈 값으로, 1.0에 가까울수록 냉각·부대시설 전력 낭비가 적은 고효율 센터입니다.',
                analogy: '자동차 기름 10L를 넣었을 때 실제 바퀴 굴리는 데 9L를 쓰면 고효율(PUE 1.11), 에어컨과 손실로 5L를 날리면 저효율(PUE 2.0)인 것과 같습니다.',
                examTip: '공식(Total Facility Power / IT Equipment Power)과 함께 CUE(탄소효율)·WUE(물효율)를 세트로 적으면 완벽합니다.'
              },
              {
                term: '액침냉각 (Immersion Cooling · 1상/2상)',
                easy: '고발열 AI 서버를 전기가 통하지 않는 특수 절연 액체 수조에 완전히 담가 열을 직접 빼앗는 초고효율 냉각 기술입니다.',
                analogy: '뜨거운 쇠붙이를 선풍기 바람(공랭)으로 식히지 않고, 특수 냉각유 수조에 통째로 담가 순식간에 열을 식히는 원리입니다.',
                examTip: '1상(Single-Phase: 액체 상태 유지·순환, 상용화 유리) vs 2상(Two-Phase: 끓는점 낮은 액체 기화·응축, 효율 최고이나 PFAS 환경규제 이슈)을 구분하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '데이터센터 3대 효율 지표(PUE · CUE · WUE) 수식 및 목표 기준 정리' },
              { type: 'add', text: '공랭식 vs DLC(직접수냉) vs 액침냉각(1상·2상) 5대 항목 비교표 및 PFAS 환경 이슈 반영' }
            ],
            paper: '<b>핵심 참고:</b> The Green Grid — PUE/CUE/WUE Metrics / ASHRAE Thermal Guidelines for Liquid Cooled Data Processing Environments',
            hud: [
              { label: 'PUE 공식', value: '총전력 ÷ IT전력 (1.0 이상적)', level: 'good' },
              { label: '액침냉각 효율', value: 'PUE 1.03~1.08 · 100kW+ 대응', level: 'good' },
              { label: '실무 고려사항', value: '초기비용 · PFAS 규제 · 유지보수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'chart', x: 24, y: 38, w: 392, h: 354, tone: 'blue', title: '냉각 방식별 데이터센터 PUE 효율 비교 (낮을수록 우수)', sub: 'PUE = 총전력 ÷ IT장비전력 (×100 스케일 표시)', badge: 'PUE METRIC', badgeTone: 'blue', chart: { type: 'bars', items: [{ label: '전통 공랭식 (PUE 1.75)', value: 92, color: '#ef4444' }, { label: '열복도/냉복도 차폐 공랭 (1.42)', value: 74, color: '#f59e0b' }, { label: '직접 액체냉각 DLC (1.18)', value: 62, color: '#3b82f6' }, { label: '단상 액침냉각 1-Phase (1.07)', value: 56, color: '#10b981' }, { label: '이상 액침냉각 2-Phase (1.03)', value: 54, color: '#059669' }] } },
                { id: 'imm', x: 446, y: 38, w: 344, h: 168, tone: 'green', pulse: true, title: '액침냉각(Immersion Cooling) 원리', sub: '1-Phase(액체순환) vs 2-Phase(기화·응축)', badge: 'COOLING', badgeTone: 'green', lines: ['• 서버를 비전도성 유전체 냉각유에 완전 침지', '• 냉각 팬 제거 → 냉각전력 50%↓ · 소음/먼지 0', '• 랙당 100kW+ 초고밀도 AI GPU 클러스터 수용', '• 주의: 2상 불소계 냉매(PFAS) 환경규제 대응'] },
                { id: 'idx', x: 446, y: 226, w: 344, h: 166, tone: 'amber', title: '친환경 데이터센터 3대 KPI & RE100', sub: 'PUE · CUE · WUE 통합 관리', badge: 'ESG KPI', badgeTone: 'amber', lines: ['• PUE = 총 전력 / IT 전력 (전력 효율)', '• CUE = 총 CO2 배출량 / IT 전력 (탄소 효율)', '• WUE = 연간 물 사용량 / IT 전력 (수자원 효율)', '• 재생에너지 PPA · 폐열 지역난방 재활용 연계'] }
              ],
              wires: [
                { id: 'g1', d: 'M 416 122 L 446 122', style: 'ok', label: '초고효율', labelX: 431, labelY: 108 },
                { id: 'g2', d: 'M 416 308 L 446 308', style: 'normal', label: 'KPI관리', labelX: 431, labelY: 294 }
              ],
              packets: [
                { wire: 'g1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 'g2', kind: 'meta', count: 1, speed: 0.38 }
              ]
            }
          },
          {
            short: '그린 SW 엔지니어링(SCI) & ESG 거버넌스',
            badge: 'SW 차원 확장',
            badgeTone: 'violet',
            title: '하드웨어만 식히면 반쪽: 코드와 AI 모델의 탄소를 줄이는 그린 SW 엔지니어링',
            body: '<p>단순히 데이터센터 냉각만 적으면 인프라 관점에 머뭅니다. 기술사 고득점 답안은 <b>그린 IT를 "Green of IT(인프라·SW 자체의 탄소 감축)"와 "Green by IT(IT 기술로 타 산업의 탄소 감축)"</b> 2축으로 확장합니다. 특히 최근 주목받는 <span class="term">그린 소프트웨어 엔지니어링(Green Software Engineering)</span>은 에너지 효율적인 코드·아키텍처·AI 모델 설계를 통해 연산량과 탄소 배출을 근본적으로 줄이는 학문입니다.</p><p>Green Software Foundation의 국제 표준(ISO/IEC 21031) 지표인 <span class="term">SCI(Software Carbon Intensity, 소프트웨어 탄소 집약도)</span>는 <code>SCI = ((E × I) + M) / R</code>로 정의됩니다(E: 소비 에너지, I: 지역 전력 탄소집약도, M: 하드웨어 제조 내재탄소, R: 기능 단위 예: API 1천 호출). 실무 적용 기법으로는 <b>① 탄소 인식 컴퓨팅(Carbon-Aware: 재생에너지 풍부한 시간/리전으로 배치·AI 학습 이동)</b>, <b>② 모델 경량화(양자화·지식증류·sLM)</b>, <b>③ 그린 코딩·FinOps 연계(GreenOps)</b>를 제언하세요.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '최신 융합 키워드: GreenOps = FinOps + ESG 탄소 거버넌스',
              text: '유휴 서버를 끄고 비효율 SQL·과대 LLM을 최적화하는 FinOps 활동은 곧바로 전력과 탄소 배출을 줄이는 Green IT로 직결됩니다. "비용(FinOps)과 탄소(Green IT)를 단일 대시보드에서 동시 최적화하는 GreenOps"를 결론 제언에 넣으면 압도적 차별화가 됩니다.'
            },
            glossary: [
              {
                term: 'SCI (Software Carbon Intensity · ISO/IEC 21031)',
                easy: '소프트웨어 기능 1단위(예: 사용자 1명, API 1천 건)를 처리할 때 운영 전력 탄소(E×I)와 서버 제조 내재탄소(M)를 합쳐 얼마나 탄소를 배출하는지 계산하는 국제 표준 지표입니다.',
                analogy: '자동차의 "1km당 이산화탄소 배출량(g/km)"처럼, 앱이나 AI 모델의 친환경 연비를 측정하는 소프트웨어 탄소 성적표입니다.',
                examTip: '공식 SCI = ((E × I) + M) / R 의 4개 변수(E 에너지, I 탄소집약도, M 내재탄소, R 기능단위)를 정확히 표기하면 만점 포인트입니다.'
              },
              {
                term: '탄소 인식 컴퓨팅 (Carbon-Aware Computing)',
                easy: '태양광·풍력 등 재생에너지 발전 비중이 높은 시간대(Time Shifting)나 친환경 데이터센터 지역(Location Shifting)으로 대규모 배치·AI 학습 작업을 자동 스케줄링하는 기법입니다.',
                analogy: '심야에 전기가 싸고 친환경 풍력이 많이 돌 때 세탁기와 전기차 충전을 예약 실행하는 스마트 스케줄링과 같습니다.',
                examTip: '실시간 서비스는 저탄소 리전 라우팅, 비실시간 AI 학습·백업은 재생에너지 피크 시간대 이동으로 구분해 서술하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'Green of IT(인프라+그린SW) vs Green by IT(스마트그리드·디지털트윈) 2축 프레임워크 정리' },
              { type: 'add', text: 'ISO/IEC 21031 SCI 공식 및 Carbon-Aware · AI 경량화 · GreenOps 통합 제언 완성' }
            ],
            paper: '<b>핵심 참고:</b> ISO/IEC 21031:2024 (Software Carbon Intensity — SCI Specification) & Green Software Foundation Principles',
            hud: [
              { label: '국제 표준 지표', value: 'SCI = ((E×I) + M) / R', level: 'good' },
              { label: '핵심 기법', value: 'Carbon-Aware · AI 양자화/sLM', level: 'good' },
              { label: '융합 제언', value: 'GreenOps (FinOps × ESG 통합)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'infra', x: 24, y: 38, w: 238, h: 242, tone: 'green', title: '1. Green Infrastructure', sub: '데이터센터 · 하드웨어 계층', badge: 'GREEN OF IT', badgeTone: 'green', lines: ['• 액침냉각 / DLC (PUE 1.05)', '• 저전력 ARM · 전용 NPU 도입', '• RE100 재생에너지 PPA 조달', '• 서버 수명 연장 (내재탄소 M↓)', '• 데이터센터 폐열 회수 재활용'] },
                { id: 'sw', x: 288, y: 38, w: 238, h: 242, tone: 'violet', pulse: true, title: '2. Green Software (SCI)', sub: 'ISO/IEC 21031 · 코드/AI 최적화', badge: 'GREEN SW', badgeTone: 'violet', lines: ['• SCI = ((E × I) + M) / R 계측', '• Carbon-Aware 시공간 스케줄링', '• AI 모델 양자화(4-bit) · sLM 전환', '• 비효율 SQL·메모리 누수 튜닝', '• 서버리스·오토스케일링(유휴 0)'] },
                { id: 'byit', x: 552, y: 38, w: 238, h: 242, tone: 'blue', title: '3. Green by IT (산업 전환)', sub: '디지털 기술로 타 산업 탈탄소', badge: 'GREEN BY IT', badgeTone: 'blue', lines: ['• 스마트 그리드 · AI 전력수요예측', '• 디지털 트윈 기반 공정 에너지 절감', '• 지능형 물류 경로 최적화', '• Scope 1·2·3 자동 탄소회계 플랫폼', '• 원격근무·페이퍼리스 행정 확산'] },
                { id: 'gops', x: 24, y: 306, w: 766, h: 88, tone: 'amber', pulse: true, title: '전사 통합 전략: GreenOps (FinOps 비용 최적화 + ESG 탄소중립 거버넌스 통합)', sub: 'Cost & Carbon Dual Optimization', badge: 'GREENOPS', badgeTone: 'amber', lines: ['• 클라우드 자원 최적화 = 비용 절감(FinOps) + 전력·탄소 감축(Green IT)의 완벽한 교집합 → ESG 공시(ISSB/CSRD) 자동 대응'] }
              ],
              wires: [
                { id: 's1', d: 'M 262 158 L 288 158', style: 'ok' },
                { id: 's2', d: 'M 526 158 L 552 158', style: 'normal' },
                { id: 's3', d: 'M 407 280 L 407 306', style: 'warn', label: 'GreenOps', labelX: 446, labelY: 294 }
              ],
              packets: [
                { wire: 's1', kind: 'ok', count: 2, speed: 0.46 },
                { wire: 's2', kind: 'data', count: 2, speed: 0.44 },
                { wire: 's3', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
