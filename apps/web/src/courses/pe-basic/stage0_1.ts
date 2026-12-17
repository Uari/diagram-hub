import type { CourseModule } from '@diagram-hub/shared';

export const peBasicStage0_1: CourseModule[] = [
  {
    id: 'peb-m0',
    code: 'Stage 0',
    title: '기술사 입문 & 답안 작성 기초',
    color: '#0f766e',
    lessons: [
      {
        id: 'peb-0-1-exam-structure',
        unit: '0-1',
        title: '1~4교시 시험 구조와 채점 기준: 60점 합격의 비밀',
        subtitle: '400분 수기 논술 + 30분 구술 면접의 전체 그림과 채점위원이 60점을 주는 진짜 이유',
        tags: [
          { text: '입문 필수', tone: 'mint' },
          { text: '시험 전략', tone: 'blue' }
        ],
        goals: [
          '정보관리기술사 1차 필기(400분 서술형)와 2차 실기(구술 면접)의 구조 파악',
          '1교시 단답형(13중 10)과 2~4교시 서술형(각 6중 4)의 배점·시간 배분 원칙 이해',
          '절대평가 60점 합격선에서 55~59점 탈락 답안과 60점 이상 합격 답안의 결정적 차이 습득'
        ],
        legend: [
          { kind: 'data', label: '시험 절차 및 문제 선택' },
          { kind: 'meta', label: '채점 기준 · 가독성 검증' },
          { kind: 'ok', label: '60점 이상 합격선 통과' }
        ],
        steps: [
          {
            short: '1~4교시 400분 시험 구조',
            badge: '시험 지도',
            badgeTone: 'blue',
            title: '정보관리기술사는 객관식이 없는 400분 수기 논술 마라톤입니다',
            body: '<p><span class="term">정보관리기술사</span>는 한국산업인력공단(Q-Net)이 주관하는 IT 분야 최고 등급 국가기술자격입니다. 1차 필기시험은 총 4교시(교시당 100분, 합계 <b>400분</b>) 동안 모두 검은색 볼펜으로 <b>14페이지짜리 답안지</b>에 직접 서술하는 논술형 시험입니다.</p><p><b>1교시 단답형</b>은 13문제 중 10문제를 골라 각 10점(문제당 약 10분, 1~1.2페이지)으로 작성합니다. <b>2~4교시 서술형</b>은 매 교시 6문제 중 4문제를 골라 각 25점(문제당 약 25분, 2.5~3페이지)으로 깊이 있게 전개합니다. 총점 400점 중 <b>평균 60점(240점) 이상</b>이면 필기에 합격하고, 2차 구술 면접(약 30분, 60점 이상)을 통과하면 최종 기술사가 됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 핵심: 문제 선택이 절반의 실력입니다',
              text: '1교시는 3문제를, 2~4교시는 2문제를 버릴 수 있습니다. 시작 직후 3~5분간 전체 문제를 훑으며 "내가 도식(그림)과 비교표를 그릴 수 있는 문제"를 고르는 선구안이 합격을 가릅니다.'
            },
            glossary: [
              {
                term: '단답형 (1교시 · 10점)',
                easy: '핵심 IT 용어나 개념의 정의·구성·특징을 10분 안에 1~1.2페이지로 압축해 쓰는 문제 유형입니다.',
                analogy: '임원에게 엘리베이터 안에서 1분 만에 핵심 개념을 한 장짜리 요약 메모로 브리핑하는 것과 같습니다.',
                examTip: '1교시는 10문제를 모두 채우는 것이 최우선입니다. 1문제를 못 쓰면 10점이 통째로 날아가 합격이 매우 어려워집니다.'
              },
              {
                term: '서술형 (2~4교시 · 25점)',
                easy: '현업의 복합 문제에 대해 배경, 아키텍처, 기술 비교, 도입 전략·제언을 25분간 3페이지로 논술하는 유형입니다.',
                analogy: '기업 CIO에게 제출하는 3장짜리 공식 기술 컨설팅 제안서를 손으로 직접 작성하는 작업입니다.',
                examTip: '단순 개념 나열은 14점(56점대)에 머뭅니다. 도식·비교표·적용 사례·한계와 제언이 들어가야 15.5~17점(62~68점대)을 받습니다.'
              },
              {
                term: '구술 면접 (2차 실기)',
                easy: '필기 합격자가 3명의 심사위원 앞에서 경력·전공 지식·기술사 품위를 약 25~30분간 구두로 검증받는 최종 관문입니다.',
                analogy: '실제 프로젝트 심사위원회에서 수석 아키텍트로 임명받기 위해 치르는 최종 기술 구술 심사입니다.',
                examTip: '필기 합격 후 2년간 필기 면제 혜택이 주어지며, 경력카드(이력서) 기반 질문과 최신 IT 트렌드가 집중 출제됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1교시 단답형: 13문항 중 10문항 선택 (100분 · 각 10점 · 총 100점)' },
              { type: 'add', text: '2~4교시 서술형: 각 6문항 중 4문항 선택 (각 100분 · 각 25점 · 총 300점)' },
              { type: 'add', text: '1차 필기 평균 60점 이상 + 2차 구술 면접 60점 이상 시 최종 합격' }
            ],
            paper: '<b>공식 기준:</b> 한국산업인력공단(Q-Net) 국가기술자격 정보관리기술사 검정기준 및 출제기준 (2023~2026)',
            hud: [
              { label: '1차 필기', value: '400분 (4교시 논술)', level: 'neutral' },
              { label: '합격 기준', value: '평균 60점 이상', level: 'good' },
              { label: '2차 실기', value: '구술 면접 (60점↑)', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 90, w: 172, h: 220, tone: 'blue', pulse: true, title: '1교시 단답형', sub: '100분 · 100점', badge: '13중 10', badgeTone: 'blue', lines: ['• 문항당 10점 (10분)', '• 분량: 1.0~1.2페이지', '• 정의 + 도식 + 핵심표', '• 용어 정확도 승부'] },
                { id: 'p2', x: 220, y: 90, w: 172, h: 220, tone: 'violet', pulse: true, title: '2~4교시 서술형', sub: '각 100분 · 총 300점', badge: '6중 4', badgeTone: 'violet', lines: ['• 문항당 25점 (25분)', '• 분량: 2.5~3.0페이지', '• 배경·구조·비교·제언', '• 아키텍트 시각 필수'] },
                { id: 'eval', x: 416, y: 90, w: 172, h: 220, tone: 'amber', title: '1차 채점 (3인 합의)', sub: '가독성 · 논리 · 깊이', badge: '60점↑', badgeTone: 'amber', lines: ['• 3명 채점위원 평균', '• 과락 없음(총합 240점)', '• 키워드 적중 + 구조화', '• 59점 벽 돌파 핵심'] },
                { id: 'intv', x: 612, y: 90, w: 178, h: 220, tone: 'green', title: '2차 구술 면접', sub: '약 30분 · 3인 심사', badge: 'FINAL', badgeTone: 'green', lines: ['• 경력카드 기반 검증', '• 최신 IT 이슈 대응력', '• 트레이드오프 판단력', '• 60점 이상 최종 합격'] }
              ],
              wires: [
                { id: 'w1', d: 'M 196 200 L 220 200', style: 'normal' },
                { id: 'w2', d: 'M 392 200 L 416 200', style: 'warn' },
                { id: 'w3', d: 'M 588 200 L 612 200', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          },
          {
            short: '60점 채점 기준의 비밀',
            badge: '채점 시선',
            badgeTone: 'green',
            title: '채점위원은 1장당 30초 안에 "전문가다운 구조와 핵심 키워드"를 스캔합니다',
            body: '<p>수백 권의 답안지를 채점하는 채점위원(현업 기술사·교수)은 모든 문장을 정독하지 않습니다. 답안지를 펼친 순간 <b>30초 이내</b>에 ① <span class="term">목차 구조(MECE)</span>가 논리적인지, ② 질문의 핵심을 꿰뚫는 <span class="term">도식(Diagram)</span>과 <span class="term">비교표</span>가 있는지, ③ <b>공식 키워드(표준명·알고리즘·법령)</b>가 정확히 들어갔는지를 판별합니다.</p><p>줄글(에세이)로만 빽빽하게 채운 답안은 내용이 맞아도 54~57점에 머뭅니다. 반대로 <b>1줄 핵심 정의 → 직관적 아키텍처 도식 → 관점별 표 → 기술사 제언</b>으로 시각화하면 채점자가 한눈에 점수를 줄 근거를 찾게 되어 60점 벽을 돌파합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '합격 공식: 답안지는 "읽는 글"이 아니라 "보는 보고서"입니다',
              text: '줄글 3줄을 쓰느니, 박스 3개와 화살표로 흐름을 그리고 아래에 핵심 표(구분·내용·기대효과)를 붙이세요. 시각적 구조화(Visual Structuring)만으로 평균 5~7점이 올라갑니다.'
            },
            glossary: [
              {
                term: 'MECE (Mutually Exclusive, Collectively Exhaustive)',
                easy: '항목들이 서로 중복되지 않으면서(상호 배타) 전체를 빠짐없이(전체 포괄) 나누는 논리적 분류 원칙입니다.',
                analogy: '도서관 책을 중복 없이, 빠지는 책 없이 문학·과학·역사·예술 서가로 깔끔하게 분류하는 규칙입니다.',
                examTip: '답안 목차를 "관리적 / 기술적 / 물리적"이나 "계획 / 구축 / 운영 / 평가"로 나누면 자동으로 MECE가 달성됩니다.'
              },
              {
                term: '키워드 적중률 (Keyword Hit Rate)',
                easy: '채점 기준표에 적힌 필수 전문 용어·국제표준·핵심 메커니즘이 답안에 정확히 언급된 비율입니다.',
                analogy: '의사 소견서에 "배가 아픔" 대신 "급성 충수염 의심, 반발압통 양성"처럼 정확한 의학 용어를 쓰는 것과 같습니다.',
                examTip: '모호한 일상어 대신 "ACID, 2PL, ARIES, ISO/IEC 25010, EVM(SPI/CPI)" 같은 정확한 원문 키워드를 굵게 강조하세요.'
              }
            ],
            changes: [
              { type: 'del', text: '줄글 나열식 답안 → 가독성 저하 및 채점 근거 누락으로 55점대 탈락' },
              { type: 'add', text: '도식 + 비교표 + 키워드 볼드체 + 실무 제언 → 60점 이상 고득점 확보' }
            ],
            paper: '<b>핵심 원칙:</b> 기술사 채점 4대 평가 항목 — 문제 이해도(25%) · 기술적 깊이(30%) · 논리/표현력(25%) · 실무 응용/제언(20%)',
            hud: [
              { label: '스캔 시간', value: '페이지당 약 30초', level: 'warn' },
              { label: '고득점 3요소', value: '키워드 · 도식 · 비교표', level: 'good' },
              { label: '치명적 감점', value: '줄글 나열 · 질문 이탈', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'bad', x: 24, y: 38, w: 358, h: 235, tone: 'red', title: '55점 탈락 답안 (줄글형)', sub: '채점위원 피로도 급증', badge: 'FAIL', badgeTone: 'red', lines: ['• 목차 없이 긴 문장만 나열', '• 질문의 핵심 요구사항 일부 누락', '• 그림·표 없이 말로만 설명', '• 교과서 정의만 쓰고 실무 관점 부재', '• 결과: 평균 54~58점 고착'] },
                { id: 'good', x: 432, y: 38, w: 358, h: 235, tone: 'green', pulse: true, title: '62점+ 합격 답안 (보고서형)', sub: '30초 스캔으로 즉시 채점', badge: 'PASS', badgeTone: 'green', lines: ['• 1줄 개념 정의 + 핵심 키워드 강조', '• 아키텍처/흐름 도식으로 구조 시각화', '• 관점별 비교표(구분·특징·장단점)', '• 최신 트렌드·적용 시 고려사항 제언', '• 결과: 60~68점 안정적 합격'] },
                { id: 'bot', x: 24, y: 298, w: 766, h: 98, tone: 'blue', title: '채점위원 4대 평가 렌즈', sub: '기술사 답안이 검증받는 4가지 척도', badge: 'RUBRIC', badgeTone: 'blue', lines: ['1) 질문 부합성(물어본 것에 정확히 답했는가)   2) 기술 정확성(원리·표준·수식 오류 없는가)', '3) 구조/가독성(도식·표·여백이 깔끔한가)      4) 전문가 식견(트레이드오프·도입 제언이 있는가)'] }
              ],
              wires: [
                { id: 'c1', d: 'M 203 273 L 203 298', style: 'bad', label: '기준 미달', labelX: 162, labelY: 288 },
                { id: 'c2', d: 'M 611 273 L 611 298', style: 'ok', label: '기준 충족', labelX: 648, labelY: 288 }
              ],
              packets: [
                { wire: 'c1', kind: 'bad', count: 1, speed: 0.32 },
                { wire: 'c2', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-0-2-answer-3part',
        unit: '0-2',
        title: '기술사 답안 3단 구조: 개요 · 본론(도식/표) · 결론(제언)',
        subtitle: '백지 공포증을 끝내는 만능 답안 설계 템플릿과 1교시·2교시 표준 레이아웃',
        tags: [
          { text: '답안 공식', tone: 'violet' },
          { text: '도식 설계', tone: 'mint' }
        ],
        goals: [
          '1교시 단답형(1.2페이지)의 3단 목차 구성과 시간 분배(10분) 체득',
          '2~4교시 서술형(3페이지)의 문제제기 → 핵심 아키텍처 → 비교/절차 → 제언 흐름 이해',
          '답안지에 바로 그려 넣을 수 있는 3대 핵심 도식(계층형·흐름형·매트릭스형) 습득'
        ],
        legend: [
          { kind: 'data', label: '답안 전개 순서' },
          { kind: 'ok', label: '고득점 시각화 블록' },
          { kind: 'meta', label: '페이지/시간 배분' }
        ],
        steps: [
          {
            short: '1교시 1.2페이지 단답 공식',
            badge: '1교시 템플릿',
            badgeTone: 'blue',
            title: '1교시는 "1. 개요 → 2. 개념도 및 핵심요소 → 3. 비교/제언" 3단으로 10분에 끝냅니다',
            body: '<p>1교시 단답형은 1문제당 정확히 <b>10분(실제 작성 9분 + 검토 1분)</b>만 쓸 수 있습니다. 고민할 시간이 없으므로 몸에 밴 표준 틀이 필수입니다. 가장 검증된 1교시 1.2페이지(약 24~26줄) 공식은 <b>1단 개요(정의·필요성) → 2단 본론(핵심 도식 + 구성요소 표) → 3단 마무리(유사기술 비교 또는 적용 시 고려사항)</b>입니다.</p><p>특히 <span class="term">1단 개요</span>의 첫 문장은 반드시 <b>"~을 위해 ~기술을 활용하여 ~을 달성하는 ~체계"</b>처럼 <b>목적·수단·효과</b>가 담긴 2줄 이내의 완결된 정의로 시작해야 합니다. 그리고 2단에서 6~8줄 크기의 깔끔한 개념도를 그려 넣으면 답안의 품격이 즉시 달라집니다.</p>',
            callout: {
              tone: 'tip',
              icon: '#',
              title: '1교시 황금 비율: 1단(20%) · 2단(60%) · 3단(20%)',
              text: '22줄 기준 답안지에서 1단 개요는 4줄, 2단 도식+표는 14~16줄, 3단 비교/제언은 4~6줄로 배분하면 1.2페이지가 정확히 채워집니다.'
            },
            glossary: [
              {
                term: '가·나·다 리드문 (정의 공식)',
                easy: '개념 정의를 "배경/목적 + 핵심 메커니즘 + 기대효과"의 3요소로 압축해 2줄로 쓰는 기술사 특유의 첫 문장 기법입니다.',
                analogy: '신제품을 소개할 때 "누구를 위해(목적), 어떤 기술로(수단), 무엇을 해결하는(효과) 제품"이라고 한 문장으로 요약하는 것입니다.',
                examTip: '예: "ARIES는 시스템 장애 시 데이터 무결성 보장을 위해(목적) WAL·Steal/No-Force 기반으로(수단) 분석-Redo-Undo 3단계 복구를 수행하는 회복 알고리즘이다."'
              },
              {
                term: '개념도 (Conceptual Diagram)',
                easy: '기술의 동작 흐름이나 계층 구조를 박스·화살표·레이블로 단순화해 답안지 중앙에 그린 그림입니다.',
                analogy: '복잡한 지하철 노선 설명을 글로 쓰는 대신 환승역과 노선도로 한눈에 보여주는 것과 같습니다.',
                examTip: '도식에는 반드시 왼쪽/위쪽에 "입력·주체", 중앙에 "핵심 메커니즘", 오른쪽/아래에 "산출물·효과"를 표기하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '1단 개요: 목적·수단·효과 2줄 정의 + 등장배경 키워드' },
              { type: 'add', text: '2단 본론: 개념도(6~8줄) + 구성요소/절차 설명표(구분·세부내용·핵심역할)' },
              { type: 'add', text: '3단 결론: 유사 개념 비교표 또는 현장 적용 시 고려사항 2~3줄' }
            ],
            paper: '<b>답안 설계 표준:</b> 1교시 10문항 × 1.2페이지 = 총 12페이지 작성 목표 (14페이지 답안지 기준 최적 밀도)',
            hud: [
              { label: '권장 시간', value: '문항당 9~10분', level: 'good' },
              { label: '권장 분량', value: '1.0 ~ 1.2 페이지', level: 'good' },
              { label: '필수 장치', value: '개념도 1개 + 핵심표 1개', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'l1', x: 24, y: 36, w: 510, h: 105, tone: 'blue', title: '1. 개요 (약 4줄 · 20%)', sub: '가. 정의 (목적+수단+효과)   나. 등장배경/특징', badge: '2분', badgeTone: 'blue', lines: ['• 첫 문장에 시험 출제 의도의 핵심 키워드를 모두 배치', '• 배경/특징은 2~3개 단어 중심으로 간결하게 제시'] },
                { id: 'l2', x: 24, y: 162, w: 510, h: 105, tone: 'green', pulse: true, title: '2. 개념도 및 핵심 구성요소 (약 15줄 · 60%)', sub: '가. 아키텍처/흐름 개념도   나. 구성요소·동작원리 표', badge: '5분', badgeTone: 'green', lines: ['• 6~8줄 높이 박스 도식으로 전체 흐름 시각화', '• 표 컬럼: [구분 | 핵심 기술/내용 | 역할·효과]로 정리'] },
                { id: 'l3', x: 24, y: 288, w: 510, h: 105, tone: 'violet', title: '3. 비교 및 적용 시 고려사항 (약 5줄 · 20%)', sub: '유사 기술과의 차이점 또는 실무 도입 제언', badge: '2분', badgeTone: 'violet', lines: ['• 대비 개념이 있다면 3줄 미니 비교표로 차별화', '• 보안·성능·비용·거버넌스 관점의 전문가 한 줄 제언'] },
                { id: 'side', x: 568, y: 36, w: 222, h: 357, tone: 'sand', title: '답안지 가독성 규칙', sub: '14p 답안지 작성 수칙', badge: 'CHECK', badgeTone: 'amber', lines: ['• 왼쪽 목차 여백 통일', '  (1. → 가. → 1) → -)', '• 표의 1열은 좁게(키워드)', '  2~3열은 넓게(설명)', '• 그림은 자(템플릿) 활용', '• 10문항 완주가 최우선', '• 오타는 두 줄 긋기'] }
              ],
              wires: [
                { id: 'w1', d: 'M 279 141 L 279 162', style: 'normal' },
                { id: 'w2', d: 'M 279 267 L 279 288', style: 'ok' },
                { id: 'w3', d: 'M 534 215 L 568 215', style: 'warn', label: '품질검증', labelX: 551, labelY: 200 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.35 }
              ]
            }
          },
          {
            short: '2~4교시 3페이지 서술 공식',
            badge: '2~4교시 템플릿',
            badgeTone: 'violet',
            title: '서술형은 문제의 요구사항(가·나·다)을 1:1 목차로 매핑하고 3페이지로 전개합니다',
            body: '<p>2~4교시 서술형 문제는 보통 <b>"가. ~의 개념과 배경을 설명하시오. 나. ~의 아키텍처와 핵심 기술을 서술하시오. 다. ~도입 시 고려사항을 제시하시오."</b>처럼 2~3개의 소질문으로 구성됩니다. 이때 절대 임의로 목차를 바꾸지 말고, <b>문제의 소질문을 대제목(1, 2, 3장)에 1:1로 그대로 매핑</b>해야 채점 누락이 없습니다.</p><p>여기에 1장 앞부분에 <span class="term">전체 개요(문제 제기)</span>를, 마지막 4장에 <span class="term">실무 적용 사례 및 기술사 제언</span>을 붙이면 완벽한 <b>3페이지(25분) 컨설팅 보고서</b>가 완성됩니다. 페이지당 최소 1개 이상의 시각 장치(도식 또는 표)를 배치해 채점자가 지루하지 않게 설계하세요.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '치명적 실수: 소질문 하나를 빼먹으면 25점 중 8점이 바로 증발합니다',
              text: '문제를 읽자마자 "가/나/다" 요구사항에 동그라미를 치고, 답안지 대제목 1·2·3에 해당 단어를 그대로 복사해 넣는 습관을 들이세요.'
            },
            glossary: [
              {
                term: '물음 1:1 매핑 (Question-to-Heading Mapping)',
                easy: '출제자가 물어본 소질문 키워드를 답안의 대제목(1, 2, 3)에 그대로 옮겨 적는 채점 친화적 목차 설계법입니다.',
                analogy: '고객이 보낸 3가지 질문 메일에 대해 [질문 1 답변], [질문 2 답변], [질문 3 답변]으로 번호를 맞춰 회신하는 것입니다.',
                examTip: '소질문이 2개뿐이라면 "1. 개요 → 2. 물음1 → 3. 물음2 → 4. 도입 전략 및 제언"의 4단 구조로 3페이지를 균형 있게 채웁니다.'
              },
              {
                term: '기술사 제언 (Conclusion & Recommendation)',
                easy: '단순 지식 요약을 넘어 현업 도입 시의 리스크, 트레이드오프, 단계적 로드맵(단기·중기·장기)을 제시하는 마지막 단락입니다.',
                analogy: '진단 결과를 설명한 뒤 환자에게 맞춤 치료 계획과 생활 수칙까지 처방해 주는 주치의의 마무리 소견입니다.',
                examTip: '표에 [단기(기반구축) | 중기(확산·고도화) | 장기(자율·최적화)] 로드맵을 넣으면 기술사다운 시야가 돋보입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1페이지: 개요(현황·문제점) + 물음 1(개념·비교표)' },
              { type: 'add', text: '2페이지: 물음 2(핵심 아키텍처 대형 도식 + 상세 기술요소 표)' },
              { type: 'add', text: '3페이지: 물음 3(위협/한계 대응방안) + 단계별 도입 로드맵 및 기술사 제언' }
            ],
            paper: '<b>답안 분량 표준:</b> 2~4교시 각 4문항 × 3페이지 = 교시당 12페이지 작성 (25분 × 4 = 100분 완주)',
            hud: [
              { label: '권장 시간', value: '문항당 24~25분', level: 'good' },
              { label: '권장 분량', value: '2.8 ~ 3.0 페이지', level: 'good' },
              { label: '시각화 밀도', value: '페이지당 도식/표 1개+', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'p1', x: 24, y: 50, w: 228, h: 205, tone: 'blue', title: '1페이지 (0~7분)', sub: '개요 & 물음 1', badge: 'PAGE 1', badgeTone: 'blue', lines: ['• 1. 개요: 현황·문제제기', '• 핵심 정의 및 3대 특징', '• 2. 물음(가) 핵심 전개', '• 기존 vs 신규 비교표 삽입', '• 채점자 첫인상 결정 구간'] },
                { id: 'p2', x: 292, y: 50, w: 236, h: 205, tone: 'green', pulse: true, title: '2페이지 (7~17분)', sub: '물음 2 · 핵심 아키텍처', badge: 'PAGE 2', badgeTone: 'green', lines: ['• 3. 물음(나) 심화 해부', '• 대형 아키텍처 도식(10줄)', '• 계층별/절차별 메커니즘 표', '• 국제표준·알고리즘·수식', '• 기술적 깊이로 점수 확보'] },
                { id: 'p3', x: 568, y: 50, w: 222, h: 205, tone: 'violet', title: '3페이지 (17~25분)', sub: '물음 3 & 기술사 제언', badge: 'PAGE 3', badgeTone: 'violet', lines: ['• 4. 물음(다) 보안/품질/성능', '• 한계점 및 트레이드오프', '• 5. 단계별 로드맵(단·중·장)', '• 조직/법제도/거버넌스 제언', '• 전문가 품위로 마무리'] },
                { id: 'db', x: 110, y: 286, w: 600, h: 106, tone: 'amber', title: '3페이지 공통 관통 원칙: 소질문 1:1 매핑 & 3대 도식 무기', sub: '계층형(Layer) · 흐름형(Pipeline) · 매트릭스형(2x2)', badge: 'CORE RULE', badgeTone: 'amber', lines: ['• 어떤 문제가 나와도 [계층도 / 프로세스 흐름도 / 2x2 사분면] 중 하나로 시각화 가능', '• 25분 알람이 울리면 미련 없이 결론 3줄을 적고 즉시 다음 문항으로 이동!'] }
              ],
              wires: [
                { id: 'w1', d: 'M 252 152 L 292 152', style: 'normal', label: '7분', labelX: 272, labelY: 138 },
                { id: 'w2', d: 'M 528 152 L 568 152', style: 'ok', label: '17분', labelX: 548, labelY: 138 },
                { id: 'w3', d: 'M 410 286 L 410 255', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'meta', count: 2, speed: 0.35 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-0-3-meta-framework',
        unit: '0-3',
        title: '생초보를 위한 기술사 필수 메타 프레임워크',
        subtitle: '생소한 문제가 나와도 논리적으로 답안을 쪼개고 확장하는 만능 사고 도구(렌즈) 4종',
        tags: [
          { text: '사고 도구', tone: 'blue' },
          { text: '생존 기술', tone: 'sand' }
        ],
        goals: [
          '관리적·기술적·물리적(관·기·물) 3분법으로 모든 IT/보안 대책을 누락 없이 전개',
          'Plan-Do-Check-Act(PDCA)와 4P(People·Process·Platform·Policy) 프레임워크 활용',
          '생초보가 낯선 신기술을 만났을 때 거버넌스·아키텍처·운영 관점으로 구조화하는 법 습득'
        ],
        legend: [
          { kind: 'data', label: '문제 분석 렌즈 적용' },
          { kind: 'meta', label: '거버넌스/통제 피드백' },
          { kind: 'ok', label: 'MECE 목차 자동 생성' }
        ],
        steps: [
          {
            short: '만능 분해 렌즈: 관·기·물 & 4P',
            badge: '사고 프레임',
            badgeTone: 'blue',
            title: '막힐 때마다 "관리적 · 기술적 · 물리적" 또는 "사람 · 프로세스 · 기술"로 쪼개세요',
            body: '<p>정보관리기술사 범위는 IT 전 영역이라 아무리 공부해도 처음 보는 복합 문제가 출제됩니다. 이때 고득점자와 초보자의 차이는 암기량이 아니라 <span class="term">메타 프레임워크(Meta-Framework)</span>를 꺼내 쓰는 능력입니다.</p><p>가장 강력한 도구는 <b>① 관·기·물(관리적·기술적·물리적)</b> 프레임워크입니다. 보안·클라우드·AI 거버넌스 어떤 문제든 관리적(정책·조직·교육), 기술적(암호화·접근통제·모니터링), 물리적(시설·장비·재해복구) 3행 표를 만들면 즉시 MECE한 답안이 완성됩니다. <b>② PPT(People · Process · Technology)</b>와 <b>③ PDCA(계획·실행·점검·개선)</b>를 조합하면 기획·운영 문제도 막힘없이 전개됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '초보자 비유: 만능 스위스 아미 나이프',
              text: '1,000개 토픽마다 목차를 따로 외울 수 없습니다. 관·기·물, PPT, PDCA, 수명주기(기획→구축→운영→폐기)라는 4개의 칼날만 익혀두면 어떤 IT 토픽도 10초 만에 깔끔하게 해부할 수 있습니다.'
            },
            glossary: [
              {
                term: '관·기·물 프레임워크 (관리적 · 기술적 · 물리적)',
                easy: '시스템 구축이나 보안 대책을 정책/조직(관리), SW/네트워크(기술), 시설/하드웨어(물리) 3축으로 나누는 분류법입니다.',
                analogy: '은행 금고를 지킬 때 규정·직원교육(관리), 비밀번호·CCTV(기술), 두꺼운 철문·경비실(물리)로 나누어 방어하는 것과 같습니다.',
                examTip: 'ISMS-P, 클라우드 보안, 개인정보보호, BCP/DRP 문제에서 표의 1열 구분으로 쓰면 절대 실패하지 않습니다.'
              },
              {
                term: 'PPT 프레임워크 (People · Process · Technology)',
                easy: '디지털 전환이나 IT 조직 혁신의 성공 요인을 인력/문화(People), 업무절차(Process), 도구/플랫폼(Technology)으로 나누는 틀입니다.',
                analogy: '최고의 레스토랑을 만들 때 셰프의 역량(사람), 조리 동선(프로세스), 오븐 장비(기술) 세 박자가 맞아야 하는 원리입니다.',
                examTip: 'DX, AX, DevOps, 데이터 거버넌스, ITSM 도입 전략 문제의 핵심 목차로 활용하세요.'
              },
              {
                term: 'PDCA 사이클 (Deming Cycle)',
                easy: '계획(Plan) → 실행(Do) → 점검/평가(Check) → 개선(Act)을 반복하며 품질과 성숙도를 높이는 지속 개선 모델입니다.',
                analogy: '운동 계획을 세우고(P), 매일 달리고(D), 체중을 재고(C), 식단과 코스를 수정하는(A) 무한 발전 루프입니다.',
                examTip: 'ISO 27001, ISMS-P, ITIL 4, CMMI, 데이터 품질관리 모두 PDCA 순환 구조가 핵심입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '관·기·물(관리/기술/물리): 보안·통제·운영 안정성 문제의 표준 분류축' },
              { type: 'add', text: 'PPT(사람/프로세스/기술) + PDCA(계획/실행/점검/개선): 전략·거버넌스 문제의 표준 분류축' }
            ],
            paper: '<b>표준 연계:</b> ISO/IEC 27001 (PDCA 기반 보안경영체계), COBIT 2019 (거버넌스 구성요소 7가지: 프로세스·조직·원칙·정보·문화·인력·인프라)',
            hud: [
              { label: '보안·운영 렌즈', value: '관리 / 기술 / 물리', level: 'good' },
              { label: '전략·혁신 렌즈', value: 'People · Process · Tech', level: 'good' },
              { label: '지속 개선', value: 'PDCA 순환 루프', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'top', x: 160, y: 34, w: 500, h: 112, tone: 'blue', pulse: true, title: '미지의 IT 복합 문제 (예: AI 클라우드 보안 거버넌스)', sub: '어디서부터 쓸지 막막할 때 메타 프레임워크 적용', badge: 'PROBLEM', badgeTone: 'blue', lines: ['• 단일 기술만 쓰면 편협한 개발자 답안 → 55점', '• 다차원 렌즈로 구조화하면 기술사 답안 → 65점+'] },
                { id: 'b1', x: 24, y: 185, w: 236, h: 205, tone: 'green', title: '렌즈 1: 관 · 기 · 물', sub: '보안 · 통제 · 안정성', badge: 'CONTROL', badgeTone: 'green', lines: ['• 관리적: 정책·조직·법규·교육', '• 기술적: 암호·인증·관제·격리', '• 물리적: 시설·전원·재해복구', '• 적용: ISMS-P, 망분리, DR'] },
                { id: 'b2', x: 292, y: 185, w: 236, h: 205, tone: 'violet', title: '렌즈 2: PPT + Policy', sub: '전략 · DX · 거버넌스', badge: 'STRATEGY', badgeTone: 'violet', lines: ['• People: 조직·역량·문화', '• Process: 표준절차·자동화', '• Technology: 아키텍처·플랫폼', '• Policy: 법제도·컴플라이언스'] },
                { id: 'b3', x: 560, y: 185, w: 230, h: 205, tone: 'amber', title: '렌즈 3: PDCA 수명주기', sub: '품질 · 프로젝트 · 운영', badge: 'LIFECYCLE', badgeTone: 'amber', lines: ['• Plan: 현황분석·목표수립', '• Do: 설계·구축·전환이행', '• Check: 감리·모니터링·KPI', '• Act: 피드백·지속 고도화'] }
              ],
              wires: [
                { id: 'w1', d: 'M 280 146 L 142 185', style: 'ok' },
                { id: 'w2', d: 'M 410 146 L 410 185', style: 'normal' },
                { id: 'w3', d: 'M 540 146 L 675 185', style: 'warn' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: '거버넌스 vs 매니지먼트 구분',
            badge: '기술사 시각',
            badgeTone: 'violet',
            title: '개발자는 "구현(How)"을 말하고, 기술사는 "거버넌스(Direction)와 트레이드오프"를 말합니다',
            body: '<p>정보관리기술사 답안에서 가장 자주 등장하면서도 초보자가 혼동하는 개념이 <span class="term">거버넌스(Governance)</span>와 <span class="term">매니지먼트(Management)</span>의 차이입니다. COBIT 2019 기준, 거버넌스는 이사회·경영진 차원에서 <b>"무엇을 해야 하는가(방향 설정 · 평가 · 모니터링, EDM)"</b>를 결정하는 의사결정 체계입니다.</p><p>반면 매니지먼트는 실무 조직이 거버넌스가 정한 방향에 따라 <b>"어떻게 실행할 것인가(계획 · 구축 · 운영 · 모니터링, PBRM)"</b>를 수행하는 관리 활동입니다. 또한 기술사는 모든 기술 선택의 <span class="term">트레이드오프(Trade-off)</span>(예: 보안성↑ vs 편의성↓, 일관성↑ vs 가용성↓)를 비교표로 명시하고 최적 균형점을 제안해야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '기술사 톤앤매너 공식: "A가 무조건 좋다" 대신 "상황별 트레이드오프"를 쓰세요',
              text: '"MSA가 모놀리식보다 무조건 우수하다"는 초보 답안입니다. "도메인 복잡도와 팀 규모가 큰 조직은 MSA가 유리하나, 분산 트랜잭션·운영 오버헤드가 크므로 초기에는 모듈러 모놀리식으로 시작한다"가 기술사 답안입니다.'
            },
            glossary: [
              {
                term: 'IT 거버넌스 (IT Governance)',
                easy: 'IT 투자가 기업의 비즈니스 전략과 일치하도록 방향을 정하고(Direct), 성과를 평가(Evaluate)하며, 통제(Monitor)하는 최상위 의사결정 체계입니다.',
                analogy: '배의 선주와 선장이 "어느 항구로, 어떤 속도와 안전 기준으로 갈지" 항로를 결정하고 감시하는 지휘 체계입니다.',
                examTip: 'COBIT 2019에서 거버넌스는 EDM(Evaluate, Direct, Monitor), 매니지먼트는 PBRM(Plan, Build, Run, Monitor)으로 구분합니다.'
              },
              {
                term: '트레이드오프 (Trade-off)',
                easy: '두 가지 바람직한 속성(예: 성능 vs 보안, 일관성 vs 가용성)을 동시에 최대화할 수 없어 하나를 얻으면 다른 하나를 양보해야 하는 상충 관계입니다.',
                analogy: '자동차에서 초고속 스포츠카 성능과 극강의 연비를 동시에 다 얻을 수 없어 목적에 맞게 균형을 맞추는 것과 같습니다.',
                examTip: 'CAP 정리(C vs A), 정규화 vs 반정규화(무결성 vs 조회성능), 보안 vs 사용성 비교가 기술사 단골 주제입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'Governance(EDM: 평가·지시·모니터링)와 Management(PBRM: 계획·구축·운영·감시) 계층 분리' },
              { type: 'add', text: '단일 정답 강요 대신 비즈니스 제약·비용·리스크 기반의 트레이드오프 의사결정 제시' }
            ],
            paper: '<b>국제 표준:</b> ISACA COBIT 2019 Framework (Governance EDM vs Management APO/BAI/DSS/MEA), ISO/IEC 38500 (IT 거버넌스 표준)',
            hud: [
              { label: '거버넌스', value: 'EDM (방향·평가·통제)', level: 'good' },
              { label: '매니지먼트', value: 'PBRM (계획·구축·운영)', level: 'neutral' },
              { label: '기술사 시야', value: '트레이드오프 최적 균형', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'gov', x: 24, y: 38, w: 766, h: 112, tone: 'violet', pulse: true, title: '상위 계층: IT 거버넌스 (Governance — 이사회 · CIO · 위원회)', sub: 'COBIT EDM: Evaluate(평가) → Direct(방향 지시) → Monitor(모니터링)', badge: 'WHAT & WHY', badgeTone: 'violet', lines: ['• 비즈니스 전략과 IT 정렬(Alignment) · 투자 우선순위 결정 · 법규 준수(Compliance) · 리스크 수용 한도 설정'] },
                { id: 'mgt', x: 24, y: 185, w: 365, h: 205, tone: 'blue', title: '실행 계층: IT 매니지먼트 (Management)', sub: 'PBRM: Plan · Build · Run · Monitor', badge: 'HOW', badgeTone: 'blue', lines: ['• APO: 기획 및 조직 관리', '• BAI: 구축 · 획득 · 구현 (개발/도입)', '• DSS: 서비스 전달 · 운영 · 지원', '• MEA: 성과 모니터링 및 내부 통제'] },
                { id: 'trd', x: 425, y: 185, w: 365, h: 205, tone: 'green', title: '기술사 핵심 역량: 트레이드오프 설계', sub: '상충하는 품질 속성의 최적 균형점 도출', badge: 'BALANCE', badgeTone: 'green', lines: ['• 일관성(ACID) <-> 가용성/확장성(BASE)', '• 정규화(무결성) <-> 반정규화(조회성능)', '• 보안 통제(Zero Trust) <-> 사용자 편의성', '• 초기 투자(CAPEX) <-> 운영 비용(OPEX)'] }
              ],
              wires: [
                { id: 'w1', d: 'M 206 150 L 206 185', style: 'normal', label: '지시(Direct)', labelX: 156, labelY: 170 },
                { id: 'w2', d: 'M 389 288 L 425 288', style: 'ok', label: '최적화', labelX: 407, labelY: 274 },
                { id: 'w3', d: 'M 608 185 L 608 150', style: 'warn', label: '성과 보고(Monitor)', labelX: 670, labelY: 170 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-0-4-six-domains',
        unit: '0-4',
        title: '정보관리기술사 6대 출제 영역 전체 지도',
        subtitle: 'Q-Net 2023~2026 공식 출제기준 6개 대영역과 8개 Stage 학습 로드맵 완벽 연결',
        tags: [
          { text: 'Q-Net 기준', tone: 'mint' },
          { text: '전체 지도', tone: 'blue' }
        ],
        goals: [
          'Q-Net 공식 출제기준(2023~2026)의 6대 주요 항목과 세부 과목 구성 파악',
          '정보관리기술사와 컴퓨터시스템응용기술사의 출제 비중 차이 이해',
          '기본편(Stage 1~7)의 32유닛이 6대 영역을 어떻게 빈틈없이 커버하는지 전체 지도 완성'
        ],
        legend: [
          { kind: 'data', label: '비즈니스/관리 영역' },
          { kind: 'ok', label: '엔지니어링/데이터 영역' },
          { kind: 'warn', label: '인프라/보안/신기술 영역' }
        ],
        steps: [
          {
            short: 'Q-Net 공식 6대 출제 영역',
            badge: '공식 출제기준',
            badgeTone: 'green',
            title: '정보관리기술사는 전략·SW·PM·데이터·인프라·보안의 6대 기둥으로 구성됩니다',
            body: '<p>한국산업인력공단(Q-Net)의 <b>2023~2026 정보관리기술사 출제기준</b>은 방대한 IT 지식을 6개의 대영역으로 체계화했습니다. ① <b>정보전략 및 관리</b>(ISP·EA·거버넌스·PM·감리·법규), ② <b>소프트웨어 공학</b>(SDLC·요구공학·아키텍처·테스트·품질), ③ <b>데이터베이스 및 데이터 처리</b>(모델링·트랜잭션·NoSQL·DW·거버넌스), ④ <b>컴퓨터 시스템 및 알고리즘</b>(CA·OS·자료구조·알고리즘), ⑤ <b>네트워크 및 클라우드</b>(통신·분산시스템·클라우드·IoT), ⑥ <b>정보보안 및 최신 신기술</b>(암호·인증·보안관제·ISMS-P·AI·양자)입니다.</p><p>하드웨어·임베디드 비중이 높은 <span class="term">컴퓨터시스템응용기술사</span>와 달리, <span class="term">정보관리기술사</span>는 <b>정보전략·SW공학·PM·데이터베이스·보안·최신 디지털 정책(AI·망분리)</b>의 융합 출제 비중이 압도적으로 높습니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '학습 순서 전략: 큰 그림(전략/SW/PM) → 핵심 엔진(DB/OS/NW) → 방패(보안)',
              text: '본 기본편은 6대 영역의 뼈대를 Stage 1~7에 걸쳐 완벽히 다지고, 이어지는 [심화·최신토픽·답안실전편]에서 N2SF·생성형 AI·최신 법규·면접까지 완성하는 2단계 전략을 따릅니다.'
            },
            glossary: [
              {
                term: '출제기준 (Q-Net Examination Standards)',
                easy: '국가기술자격 시험에서 어떤 과목과 세부 항목을 출제할지 산업인력공단이 3~4년 주기로 고시하는 공식 범위표입니다.',
                analogy: '수능 시험을 앞두고 평가원이 공개하는 공식 출제 범위 및 과목별 배점 안내서입니다.',
                examTip: '2023~2026 개정 기준에서는 클라우드 네이티브, 데이터 거버넌스/마이데이터, 제로트러스트, AI 신뢰성 비중이 대폭 강화되었습니다.'
              },
              {
                term: '도메인 교차 출제 (Cross-Domain Integration)',
                easy: '단일 영역 지식만 묻지 않고 "클라우드 + DB + 보안" 또는 "AI + SW공학 + 법규"처럼 2~3개 영역을 결합해 출제하는 경향입니다.',
                analogy: '요리 시험에서 칼질만 평가하지 않고 재료 손질·불 조절·플레이팅·위생을 한꺼번에 평가하는 실전 과제입니다.',
                examTip: 'DB를 공부할 때도 보안(암호화·접근통제)과 클라우드(분산 합의·고가용성)를 연결해 생각하는 습관이 중요합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '영역 1~2: 정보전략·EA·거버넌스·PM·감리 + 소프트웨어 공학·아키텍처 (Stage 1~3)' },
              { type: 'add', text: '영역 3~4: 데이터베이스·데이터 거버넌스 + 컴퓨터구조·OS·알고리즘 (Stage 4~5)' },
              { type: 'add', text: '영역 5~6: 네트워크·분산·클라우드 + 정보보안·암호·ISMS-P (Stage 6~7)' }
            ],
            paper: '<b>공식 문헌:</b> 한국산업인력공단(Q-Net), 정보관리기술사 출제기준 (적용기간: 2023.01.01 ~ 2026.12.31)',
            hud: [
              { label: '공식 범위', value: 'Q-Net 6대 영역', level: 'good' },
              { label: '기본편 커버리지', value: '8모듈 · 32유닛 (100%)', level: 'good' },
              { label: '핵심 경향', value: '융합 · 실무 · 거버넌스', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'd1', x: 24, y: 38, w: 238, h: 162, tone: 'blue', title: '1. 정보전략 · PM · 감리', sub: 'Stage 1 & Stage 3', badge: 'MGMT', badgeTone: 'blue', lines: ['• ISP · BPR · EA · COBIT · ITIL', '• ROI/BSC · DX/AX 전략', '• PMBOK 7 · EVM · CMMI · 감리'] },
                { id: 'd2', x: 291, y: 38, w: 238, h: 162, tone: 'violet', title: '2. 소프트웨어 공학', sub: 'Stage 2', badge: 'SE', badgeTone: 'violet', lines: ['• SDLC · Agile · DevSecOps', '• 요구공학 · 기능점수(FP)', '• MSA/EDA · ISO 25010 · 테스트'] },
                { id: 'd3', x: 558, y: 38, w: 232, h: 162, tone: 'green', title: '3. 데이터베이스 · 데이터', sub: 'Stage 4', badge: 'DB', badgeTone: 'green', lines: ['• 정규화 · ACID vs BASE/CAP', '• 2PL/MVCC · ARIES 회복', '• DW/레이크하우스/메시 · 거버넌스'] },
                { id: 'd4', x: 24, y: 228, w: 238, h: 162, tone: 'amber', title: '4. CA · OS · 알고리즘', sub: 'Stage 5', badge: 'CS', badgeTone: 'amber', lines: ['• 파이프라이닝 · MESI · GPU/NPU', '• 스케줄링 · 데드락 · 가상메모리', '• 정렬 · 다익스트라 · DP · Big-O'] },
                { id: 'd5', x: 291, y: 228, w: 238, h: 162, tone: 'blue', title: '5. 네트워크 · 분산 · 클라우드', sub: 'Stage 6', badge: 'INFRA', badgeTone: 'blue', lines: ['• TCP/IP · BGP · HTTP/3 · SDN', '• Paxos/Raft · 2PC/Saga', '• K8s · 서버리스 · 5G/6G · 엣지'] },
                { id: 'd6', x: 558, y: 228, w: 232, h: 162, tone: 'red', pulse: true, title: '6. 정보보안 · 암호 · 관리', sub: 'Stage 7 (+심화 N2SF/AI)', badge: 'SEC', badgeTone: 'red', lines: ['• 대칭/비대칭 · PKI · PQC', '• OAuth2/OIDC · FIDO2 · RBAC', '• OWASP · SIEM/SOAR · ISMS-P'] }
              ],
              wires: [
                { id: 'w1', d: 'M 262 119 L 291 119', style: 'normal' },
                { id: 'w2', d: 'M 529 119 L 558 119', style: 'ok' },
                { id: 'w3', d: 'M 262 309 L 291 309', style: 'warn' },
                { id: 'w4', d: 'M 529 309 L 558 309', style: 'bad' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'bad', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '기본편 → 심화편 2단계 정복',
            badge: '학습 로드맵',
            badgeTone: 'amber',
            title: '기본편에서 흔들리지 않는 원리·도식을 다지고, 심화편에서 최신 토픽과 실전 답안을 완성합니다',
            body: '<p>초보자가 기술사 공부를 시작할 때 가장 흔히 저지르는 실수는 기본 원리(ACID, TCP, 암호화, PMBOK, EA)를 건너뛰고 최신 시사 토픽만 암기하는 것입니다. 기초 뼈대가 없으면 시험장에서 질문 각도가 조금만 바뀌어도 답안이 무너집니다.</p><p>따라서 <span class="term">핵심 기본편(본 코스)</span>에서는 6대 영역의 변하지 않는 <b>고전 원리·국제표준·핵심 도식 32유닛</b>을 초보자 눈높이로 완벽히 체화합니다. 이후 <span class="term">심화·최신토픽·답안실전편</span>에서 N2SF 망분리, 생성형 AI·Agent, 최신 IT 법규, 1~4교시 실전 답안 및 2차 구술 면접을 얹으면 최단 기간에 60점 돌파 실력이 완성됩니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '학습 팁: 매 유닛마다 "핵심 도식 1개 + 용어 3개"만 내 손으로 다시 그려보세요',
              text: '눈으로만 읽은 지식은 400분 수기 시험장에서 절대 손으로 나오지 않습니다. 각 스텝의 다이어그램 구조를 A4 용지에 30초 안에 스케치해 보는 연습이 최고의 합격 지름길입니다.'
            },
            glossary: [
              {
                term: '토픽 서브노트 (Topic Sub-note)',
                easy: '자주 출제되는 핵심 IT 주제들을 1페이지(단답) 또는 2페이지(서술) 분량의 도식·키워드 요약본으로 정리해 둔 개인 암기장입니다.',
                analogy: '요리사가 대회를 앞두고 100가지 대표 메뉴의 핵심 레시피와 플레이팅 스케치를 한 장씩 정리해 둔 비법 노트입니다.',
                examTip: '본 코스의 각 스텝(정의·도식·용어사전·비교포인트) 자체가 곧바로 서브노트로 활용되도록 설계되어 있습니다.'
              },
              {
                term: '모의고사 타임어택 (100분 실전 훈련)',
                easy: '실제 시험과 동일하게 100분 타이머를 맞추고 검은 볼펜으로 답안지 12페이지를 쉬지 않고 써 내려가는 실전 훈련입니다.',
                analogy: '마라톤 선수가 이론 공부만 하지 않고 실제 코스를 42.195km 페이스에 맞춰 완주해 보는 실전 리허설입니다.',
                examTip: '본 코스 전용 실험실(Lab 3)의 1·2교시 시간 배분 플래너로 문항당 목표 시간과 페이지 수를 먼저 설계해 보세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'Phase 1 (핵심 기본편): 6대 영역 고전 원리·표준·도식 32유닛 완전 체화' },
              { type: 'add', text: 'Phase 2 (심화/실전편): 최신 토픽(N2SF·AI·법규) + 1~4교시 답안 & 면접 실전' }
            ],
            paper: '<b>학습 전략:</b> 80:20 법칙 — 기출 6대 영역 기본 토픽(약 65%) + 최신 정책·신기술(약 35%)의 균형 학습',
            hud: [
              { label: '1단계 목표', value: '원리 이해 + 도식 스케치', level: 'good' },
              { label: '2단계 목표', value: '최신 토픽 + 100분 완주', level: 'good' },
              { label: '추천 루틴', value: '유닛당 도식 1회 손그림', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 's1', x: 24, y: 100, w: 220, h: 200, tone: 'blue', pulse: true, title: '1단계: 핵심 기본편', sub: '8모듈 · 32유닛 (현재 코스)', badge: 'SOLID BASE', badgeTone: 'blue', lines: ['• 6대 영역 원리·표준 마스터', '• 초보 번역 용어사전 체화', '• 답안용 핵심 도식 64종 습득', '• EVM/FP/PERT 수식 정복'] },
                { id: 's2', x: 294, y: 100, w: 224, h: 200, tone: 'violet', title: '2단계: 심화 · 최신토픽편', sub: '최신 정책 · AI · 실전답안', badge: 'EDGE', badgeTone: 'violet', lines: ['• N2SF 망분리 · Zero Trust', '• 생성형 AI · Agent · AI기본법', '• SW진흥법 · 개인정보보호법', '• 1~4교시 고득점 답안 테크닉'] },
                { id: 's3', x: 568, y: 100, w: 222, h: 200, tone: 'green', title: '3단계: 타임어택 & 면접', sub: '100분 × 4교시 + 구술', badge: 'PASS 60+', badgeTone: 'green', lines: ['• 교시당 12페이지 완주 체력', '• 서브노트 회독 & 키워드 인출', '• 경력카드 기반 2차 구술 대비', '• 정보관리기술사 최종 취득'] }
              ],
              wires: [
                { id: 'w1', d: 'M 244 200 L 294 200', style: 'normal', label: '뼈대 완성', labelX: 269, labelY: 184 },
                { id: 'w2', d: 'M 518 200 L 568 200', style: 'ok', label: '실전 완성', labelX: 543, labelY: 184 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.44 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'peb-m1',
    code: 'Stage 1',
    title: '정보 전략 · IT 거버넌스 · EA',
    color: '#0284c7',
    lessons: [
      {
        id: 'peb-1-1-isp-bpr-ea',
        unit: '1-1',
        title: 'ISP(정보화전략계획) · BPR · PI · EA(전사아키텍처)',
        subtitle: '기업의 IT 청사진을 그리는 4대 전략 도구의 차이와 현행(As-Is)에서 목표(To-Be)로의 전환',
        tags: [
          { text: '정보전략', tone: 'blue' },
          { text: '단골 출제', tone: 'violet' }
        ],
        goals: [
          'ISP(정보화전략계획)의 4단계 수립 절차(환경분석→현황분석→목표모델→이행계획) 파악',
          'BPR(급진적 혁신)과 PI(점진적 개선)의 차이 및 ISP와의 선후 연계 관계 이해',
          'EA(전사아키텍처)의 4대 영역(BA·AA·DA·TA)과 TOGAF ADM 순환 구조 숙지'
        ],
        legend: [
          { kind: 'data', label: '전략 수립 흐름' },
          { kind: 'meta', label: '아키텍처 참조모델' },
          { kind: 'ok', label: 'To-Be 목표모델 이행' }
        ],
        steps: [
          {
            short: 'ISP · BPR · PI 연계 구조',
            badge: '전략 기획',
            badgeTone: 'blue',
            title: 'BPR로 낡은 업무를 먼저 혁신하고, ISP로 3~5년 IT 투자 로드맵을 설계합니다',
            body: '<p>기업이 수백억 원을 들여 차세대 시스템을 구축하기 전, 가장 먼저 수행하는 마스터플랜이 <span class="term">ISP(Information Strategy Planning, 정보화전략계획)</span>입니다. ISP는 경영 전략을 지원하기 위해 <b>환경 분석 → 현황 분석(As-Is) → 목표 모델 수립(To-Be) → 이행 계획(Roadmap)</b> 4단계로 중장기 정보화 청사진을 그립니다.</p><p>이때 비효율적인 기존 업무 절차를 그대로 전산화하면 "쓰레기를 넣으면 쓰레기가 나오는(GIGO)" 실패가 발생합니다. 그래서 근본적이고 급진적으로 프로세스를 재설계하는 <span class="term">BPR(Business Process Reengineering)</span>이나 지속적·점진적으로 개선하는 <span class="term">PI(Process Innovation)</span>를 ISP와 연계(선 BPR/PI → 후 ISP, 또는 병행 ISP/BPR)하여 추진합니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '초보자 비유: 도시 재개발 계획(ISP)과 도로망 전면 개편(BPR)',
              text: '꼬불꼬불한 골목길(낡은 업무)에 아스팔트만 깔아주는 건 실패합니다. 골목길을 반듯한 대로로 뜯어고치는 것이 BPR이고, 그 위에 5년간 학교·지하철·상하수도를 어떤 순서와 예산으로 지을지 짜는 종합 계획이 ISP입니다.'
            },
            glossary: [
              {
                term: 'ISP (Information Strategy Planning, 정보화전략계획)',
                easy: '조직의 경영 목표를 달성하기 위해 향후 3~5년간 어떤 정보시스템을 어떤 순서와 예산으로 구축할지 수립하는 중장기 IT 종합계획입니다.',
                analogy: '신도시 건설 전 향후 5년간 교통·전기·수도·건물 투자 우선순위를 정하는 도시 마스터플랜입니다.',
                examTip: 'ISP 4단계(환경분석→현황분석→미래모형→이행계획)와 분석 기법(3C, SWOT, 5-Forces, Value Chain, CSF)을 반드시 함께 기억하세요.'
              },
              {
                term: 'BPR (Business Process Reengineering)',
                easy: '비용·품질·서비스·속도의 극적인 개선을 위해 기존 업무 프로세스를 백지 상태에서 근본적·급진적으로 재설계하는 혁신 기법입니다.',
                analogy: '오래된 집을 부분 수리하지 않고 완전히 허문 뒤 새 설계도로 재건축하는 방식입니다.',
                examTip: 'Michael Hammer의 4대 키워드(근본적 Fundamental, 급진적 Radical, 극적 Dramatic, 프로세스 Process)가 단골 키워드입니다.'
              },
              {
                term: 'PI (Process Innovation)',
                easy: 'BPR의 높은 실패 위험과 조직 저항을 줄이기 위해, 현행 프로세스의 병목을 단계적·점진적으로 개선하는 활동입니다.',
                analogy: '건물을 유지하면서 층별로 리모델링해 영업 중단을 최소화하며 효율을 끌어올리는 방식입니다.',
                examTip: '답안 비교표에서 BPR(급진·하향식·고위험·백지설계) vs PI(점진·상향병행·저위험·현행개선)로 대비하면 고득점입니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'ISP 4단계: 환경분석(SWOT/5-Forces) → 현황분석(As-Is) → 목표모델(To-Be) → 이행계획(ROI/우선순위)' },
              { type: 'add', text: 'BPR(급진적 재설계)과 PI(점진적 개선)를 ISP 전단계에 연계해 GIGO 방지' }
            ],
            paper: '<b>핵심 문헌:</b> Michael Hammer & James Champy (1993), Reengineering the Corporation / 행정안전부 정보화전략계획(ISP) 수립 공통가이드',
            hud: [
              { label: 'ISP 핵심', value: 'As-Is → Gap → To-Be', level: 'good' },
              { label: 'BPR 성격', value: '급진적 · 근본적 재설계', level: 'warn' },
              { label: 'PI 성격', value: '점진적 · 지속적 개선', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'n1', x: 24, y: 90, w: 172, h: 220, tone: 'blue', title: '1. 환경 분석', sub: '경영 전략 · 외부 트렌드', badge: 'ENV', badgeTone: 'blue', lines: ['• 거시환경(PEST)', '• 산업구조(5-Forces)', '• 경쟁분석(3C/SWOT)', '• 핵심성공요인(CSF)'] },
                { id: 'n2', x: 220, y: 90, w: 172, h: 220, tone: 'amber', title: '2. 현황 & BPR/PI', sub: 'As-Is 진단 · 업무혁신', badge: 'AS-IS', badgeTone: 'amber', lines: ['• 가치사슬(Value Chain)', '• 현행 업무/IT 병목 식별', '• BPR: 급진적 재설계', '• PI: 점진적 병목 개선'] },
                { id: 'n3', x: 416, y: 90, w: 172, h: 220, tone: 'violet', pulse: true, title: '3. 목표 모델 수립', sub: 'To-Be 아키텍처 정의', badge: 'TO-BE', badgeTone: 'violet', lines: ['• 업무/응용/데이터/기술', '• Gap 분석 (차이 도출)', '• 혁신 과제(Initiative)', '• 차세대 IT 청사진'] },
                { id: 'n4', x: 612, y: 90, w: 178, h: 220, tone: 'green', title: '4. 이행 계획', sub: '3~5년 투자 로드맵', badge: 'ROADMAP', badgeTone: 'green', lines: ['• 과제 우선순위 매트릭스', '• 소요 예산 · 인력 산정', '• ROI/NPV 타당성 검증', '• 연차별 구축 로드맵'] }
              ],
              wires: [
                { id: 'w1', d: 'M 196 200 L 220 200', style: 'normal' },
                { id: 'w2', d: 'M 392 200 L 416 200', style: 'warn' },
                { id: 'w3', d: 'M 588 200 L 612 200', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 2, speed: 0.46 }
              ]
            }
          },
          {
            short: 'EA(전사아키텍처)와 TOGAF',
            badge: 'EA 청사진',
            badgeTone: 'violet',
            title: 'EA는 부서별 사일로(중복 투자)를 없애고 전사 IT를 BA·AA·DA·TA 4층으로 통합 관리합니다',
            body: '<p>부서마다 제각각 시스템을 발주하면 데이터가 단절되고 유지보수 비용이 폭증합니다. 이를 해결하기 위해 조직 전체의 업무·응용·데이터·기술 자원을 하나의 체계적인 설계도로 통합 관리하는 프레임워크가 <span class="term">EA(Enterprise Architecture, 전사아키텍처)</span>입니다.</p><p>EA는 <b>BA(비즈니스) · AA(애플리케이션) · DA(데이터) · TA(기술 인프라)</b> 4개 아키텍처 도메인(+ 보안 SA)으로 구성되며, 정부 공공기관은 이를 법제화한 <span class="term">범정부 EA(GEAF)</span>와 5대 참조모델(PRM·BRM·SRM·DRM·TRM)을 사용합니다. 글로벌 표준 방법론인 <span class="term">TOGAF</span>는 요구사항을 중심으로 A~H 8단계를 순환하는 <b>ADM(Architecture Development Method)</b>을 제시합니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: 'ISP vs EA 핵심 차이: "1회성 프로젝트 계획" vs "상시 진화하는 종합 설계도"',
              text: 'ISP가 3~5년 주기로 세우는 전략 계획서라면, EA는 구축 이후에도 변경되는 모든 IT 자산을 지속적으로 등록·통제·재활용하는 살아있는 전사 아키텍처 관리 체계입니다.'
            },
            glossary: [
              {
                term: 'EA 4대 도메인 (BA · AA · DA · TA)',
                easy: '기업의 IT 전체를 업무(BA), 소프트웨어(AA), 데이터(DA), 하드웨어/네트워크(TA) 4개 층위로 나누어 설계하는 표준 구조입니다.',
                analogy: '복합 빌딩을 지을 때 입주 용도 계획(BA), 내부 공간 배치(AA), 수도/전기 배관도(DA), 철골·기초 공사(TA) 도면을 통합 관리하는 것입니다.',
                examTip: '범정부 EA 5대 참조모델(성과 PRM, 업무 BRM, 서비스 SRM, 데이터 DRM, 기술 TRM)과 짝지어 외우면 DAP/기술사 동시 대비가 됩니다.'
              },
              {
                term: 'TOGAF ADM (Architecture Development Method)',
                easy: 'The Open Group이 만든 글로벌 표준 EA 개발 방법론으로, 비전 수립부터 구축 거버넌스까지 8단계(Phase A~H)를 반복 순환합니다.',
                analogy: '건축 설계부터 시공·감리·리모델링까지 전 과정을 표준 매뉴얼로 묶어 둔 국제 건축 프로세스입니다.',
                examTip: 'TOGAF ADM 다이어그램 중앙에는 항상 "요구사항 관리(Requirements Management)"가 자리 잡고 모든 Phase와 양방향 연결됩니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'EA 4대 계층: BA(업무) → AA(응용) → DA(데이터) → TA(기술) + 횡단 SA(보안)' },
              { type: 'add', text: '범정부 EA 참조모델(PRM/BRM/SRM/DRM/TRM) 및 TOGAF ADM 반복 순환 체계' }
            ],
            paper: '<b>국제 표준:</b> The Open Group, TOGAF Standard (10th Edition) / 전자정부법 제45조(정보기술아키텍처 도입·운영)',
            hud: [
              { label: '4대 도메인', value: 'BA · AA · DA · TA', level: 'good' },
              { label: '국제 표준', value: 'TOGAF ADM / Zachman', level: 'good' },
              { label: '핵심 효과', value: '중복 투자 제거 · 상호운용성', level: 'good' }
            ],
            diagram: {
              nodes: [
                { id: 'ba', x: 24, y: 36, w: 510, h: 78, tone: 'blue', title: 'BA (Business Architecture · 업무 아키텍처)', sub: '참조모델: BRM · PRM (성과)', badge: 'LAYER 1', badgeTone: 'blue', lines: ['• 경영 전략 · 조직 구조 · 핵심 업무 프로세스 및 성과지표(KPI) 정의'] },
                { id: 'aa', x: 24, y: 128, w: 510, h: 78, tone: 'violet', title: 'AA (Application Architecture · 응용 아키텍처)', sub: '참조모델: SRM (서비스)', badge: 'LAYER 2', badgeTone: 'violet', lines: ['• 업무를 지원하는 애플리케이션 목록 · 마이크로서비스 · 인터페이스 연계'] },
                { id: 'da', x: 24, y: 220, w: 510, h: 78, tone: 'green', pulse: true, title: 'DA (Data Architecture · 데이터 아키텍처)', sub: '참조모델: DRM (데이터)', badge: 'LAYER 3', badgeTone: 'green', lines: ['• 전사 데이터 표준 · 논리/물리 모델 · 마스터 데이터 · 데이터 흐름 관리'] },
                { id: 'ta', x: 24, y: 312, w: 510, h: 78, tone: 'amber', title: 'TA (Technology Architecture · 기술 아키텍처)', sub: '참조모델: TRM (기술)', badge: 'LAYER 4', badgeTone: 'amber', lines: ['• 클라우드 · 서버 · 네트워크 · 미들웨어 · 표준 기술스택 및 인프라'] },
                { id: 'gov', x: 568, y: 36, w: 222, h: 354, tone: 'sand', title: 'EA 거버넌스 & SA', sub: 'TOGAF ADM · 보안 · 표준', badge: 'CONTROL', badgeTone: 'amber', lines: ['• 요구사항 관리 (중앙 허브)', '• 보안 아키텍처 (SA) 횡단 적용', '• 현행(As-Is) vs 목표(To-Be)', '• 이행 계획 및 변경 통제', '• EA 성숙도 모델(1~5단계)', '• 중복 시스템 사전 심의'] }
              ],
              wires: [
                { id: 'w1', d: 'M 279 114 L 279 128', style: 'normal' },
                { id: 'w2', d: 'M 279 206 L 279 220', style: 'normal' },
                { id: 'w3', d: 'M 279 298 L 279 312', style: 'ok' },
                { id: 'w4', d: 'M 534 214 L 568 214', style: 'warn', label: '통제', labelX: 551, labelY: 200 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'data', count: 1, speed: 0.38 },
                { wire: 'w3', kind: 'ok', count: 1, speed: 0.38 },
                { wire: 'w4', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-1-2-cobit-itil-itsm',
        unit: '1-2',
        title: 'IT 거버넌스: COBIT 2019 · ITIL 4 · ITSM',
        subtitle: 'IT 통제 프레임워크 COBIT 2019와 서비스 가치 사슬 중심의 ITIL 4 완벽 비교',
        tags: [
          { text: '거버넌스', tone: 'violet' },
          { text: 'ITSM', tone: 'blue' }
        ],
        goals: [
          'COBIT 2019의 핵심 모델(거버넌스 EDM 5개 + 관리 APO/BAI/DSS/MEA 35개 = 40개 목표) 이해',
          'ITIL v3(수명주기 5단계)에서 ITIL 4(SVS · 4차원 모델 · SVC)로의 패러다임 진화 파악',
          'ITSM 핵심 운영 프로세스(인시던트·문제·변경·구성관리 CMDB)와 SLA 관리 숙지'
        ],
        legend: [
          { kind: 'meta', label: '거버넌스 통제(COBIT)' },
          { kind: 'ok', label: '가치 공동창출(ITIL 4)' },
          { kind: 'data', label: '서비스 운영 흐름(ITSM)' }
        ],
        steps: [
          {
            short: 'COBIT 2019 핵심 모델',
            badge: 'IT 거버넌스',
            badgeTone: 'violet',
            title: 'COBIT 2019는 "무엇을 통제할 것인가(40개 목표)"를 정의하는 글로벌 IT 거버넌스 헌법입니다',
            body: '<p>ISACA가 제정한 <span class="term">COBIT 2019</span>(Control Objectives for Information and Related Technologies)는 기업이 IT를 통해 가치를 창출하고 리스크를 통제하기 위한 대표적 거버넌스 프레임워크입니다. 가장 중요한 특징은 <b>거버넌스(Governance)와 관리(Management)를 명확히 분리</b>하여 총 <b>5개 도메인 · 40개 핵심 목표</b>를 제시한다는 점입니다.</p><p>거버넌스 영역은 <b>EDM(Evaluate, Direct, Monitor)</b> 5개 목표로 이사회가 방향을 정합니다. 관리 영역은 <b>APO</b>(정렬·계획·조직 14개), <b>BAI</b>(구축·획득·구현 11개), <b>DSS</b>(전달·서비스·지원 6개), <b>MEA</b>(모니터링·평가·측정 4개)로 구성되며, 기업 규모·전략에 맞게 맞춤 설계하는 <b>11개 설계요소(Design Factors)</b>가 COBIT 2019의 핵심 혁신입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: 'COBIT 2019 vs ITIL 4 한 줄 구분',
              text: 'COBIT이 "무엇을 통제하고 달성해야 하는가(What)"를 다루는 경영·감사 프레임워크라면, ITIL 4는 "어떻게 고품질 IT 서비스를 운영·제공할 것인가(How)"를 다루는 서비스 관리(ITSM) 프레임워크입니다.'
            },
            glossary: [
              {
                term: 'COBIT 2019 5대 도메인 (EDM · APO · BAI · DSS · MEA)',
                easy: 'IT 거버넌스 1개 영역(EDM)과 실무 관리 4개 영역(기획 APO, 구축 BAI, 운영 DSS, 감시 MEA)으로 나눈 40개 통제 목표 체계입니다.',
                analogy: '항공사에서 이사회가 안전 기준을 정하고(EDM), 노선 기획(APO)·기체 도입(BAI)·운항 서비스(DSS)·안전 감사(MEA)를 나누어 책임지는 구조입니다.',
                examTip: '거버넌스 시스템 6대 원칙 + 거버넌스 프레임워크 3대 원칙, 그리고 CMMI 기반의 역량 수준(0~5) 도입이 COBIT 5 대비 COBIT 2019의 핵심 변화입니다.'
              },
              {
                term: '설계 요소 (Design Factors)',
                easy: '기업의 전략·규모·위협 환경·규제 수준 등 11가지 변수에 따라 COBIT 40개 목표의 우선순위를 맞춤형으로 조정하는 도구입니다.',
                analogy: '기성복을 그대로 입지 않고 키·체형·용도에 맞춰 치수를 재단하는 맞춤 정장 치수표입니다.',
                examTip: '획일적(One-size-fits-all) 적용의 한계를 극복한 Tailored Governance가 답안 핵심 키워드입니다.'
              }
            ],
            changes: [
              { type: 'add', text: '거버넌스(EDM 5개) vs 관리(APO 14 · BAI 11 · DSS 6 · MEA 4) 총 40개 목표 체계' },
              { type: 'add', text: '11개 설계요소(Design Factors)로 기업별 맞춤형(Tailored) 거버넌스 설계 지원' }
            ],
            paper: '<b>국제 표준:</b> ISACA (2018), COBIT 2019 Framework: Introduction and Methodology / Governance and Management Objectives',
            hud: [
              { label: '핵심 구조', value: '5 도메인 · 40 목표', level: 'good' },
              { label: '맞춤 설계', value: '11 Design Factors', level: 'good' },
              { label: '역량 평가', value: 'CMMI 기반 0~5 수준', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'edm', x: 24, y: 34, w: 766, h: 98, tone: 'violet', pulse: true, title: '거버넌스 도메인: EDM (Evaluate · Direct · Monitor — 5개 목표)', sub: '이해관계자 요구 평가 → 전략 방향 지시 → 성과·준수 모니터링', badge: 'GOVERNANCE', badgeTone: 'violet', lines: ['• EDM01 거버넌스 체계 확보  • EDM02 혜택 전달  • EDM03 리스크 최적화  • EDM04 자원 최적화  • EDM05 이해관계자 참여'] },
                { id: 'apo', x: 24, y: 162, w: 178, h: 155, tone: 'blue', title: 'APO (14개)', sub: 'Align · Plan · Organize', badge: 'PLAN', badgeTone: 'blue', lines: ['• IT 전략 및 EA', '• 예산·포트폴리오', '• 인력·품질·리스크', '• 보안 정책 관리'] },
                { id: 'bai', x: 220, y: 162, w: 178, h: 155, tone: 'green', title: 'BAI (11개)', sub: 'Build · Acquire · Impl.', badge: 'BUILD', badgeTone: 'green', lines: ['• 요구사항 정의', '• 솔루션 구축/도입', '• 변경·형상·자산', '• 가용성/용량 관리'] },
                { id: 'dss', x: 416, y: 162, w: 178, h: 155, tone: 'amber', title: 'DSS (6개)', sub: 'Deliver · Service · Sup.', badge: 'RUN', badgeTone: 'amber', lines: ['• 운영 및 서비스요청', '• 인시던트/문제 관리', '• 연속성(BCP) 관리', '• 보안 서비스 수행'] },
                { id: 'mea', x: 612, y: 162, w: 178, h: 155, tone: 'red', title: 'MEA (4개)', sub: 'Monitor · Eval · Assess', badge: 'CHECK', badgeTone: 'red', lines: ['• 성과 및 준수 감시', '• 내부 통제 시스템', '• 외부 법규 준수', '• 독립적 보증(감사)'] },
                { id: 'df', x: 24, y: 334, w: 766, h: 64, tone: 'sand', title: '맞춤형 거버넌스 엔진: 11개 Design Factors + 7개 구성요소(프로세스·조직·정보·인력·문화·원칙·인프라)', badge: 'TAILORED', badgeTone: 'amber' }
              ],
              wires: [
                { id: 'w1', d: 'M 407 132 L 113 162', style: 'normal' },
                { id: 'w2', d: 'M 407 132 L 309 162', style: 'ok' },
                { id: 'w3', d: 'M 407 132 L 505 162', style: 'warn' },
                { id: 'w4', d: 'M 701 162 L 701 132', style: 'bad', label: '보증피드백', labelX: 745, labelY: 150 }
              ],
              packets: [
                { wire: 'w1', kind: 'meta', count: 1, speed: 0.4 },
                { wire: 'w2', kind: 'ok', count: 1, speed: 0.4 },
                { wire: 'w3', kind: 'warn', count: 1, speed: 0.4 },
                { wire: 'w4', kind: 'bad', count: 1, speed: 0.36 }
              ]
            }
          },
          {
            short: 'ITIL 4 SVS와 ITSM 핵심 운영',
            badge: 'IT 서비스 관리',
            badgeTone: 'green',
            title: 'ITIL 4는 경직된 프로세스를 넘어 "가치 공동창출(SVS)"과 4차원 모델로 진화했습니다',
            body: '<p><span class="term">ITSM(IT Service Management)</span>은 IT를 단순 장비가 아니라 고객에게 제공하는 "서비스" 관점으로 운영하는 체계이며, 국제 사실표준이 <span class="term">ITIL 4</span>(AXELOS)입니다. 과거 ITIL v3가 선형적인 5단계 수명주기(전략→설계→전환→운영→개선)였다면, ITIL 4는 애자일·DevOps를 포용한 <span class="term">SVS(서비스 가치 시스템)</span>와 6개 활동의 <b>SVC(서비스 가치 사슬)</b>로 유연하게 전환되었습니다.</p><p>현업 ITSM 운영에서 가장 중요한 4대 실무(Practice)는 <b>① 인시던트 관리</b>(신속한 정상 복구), <b>② 문제 관리</b>(근본 원인 RCA 제거 및 KEDB 등록), <b>③ 변경 활성화</b>(CAB 승인으로 장애 예방), <b>④ 서비스 형상 관리(CMDB)</b>입니다. 이 모든 품질은 고객과 합의한 <span class="term">SLA(서비스 수준 협약)</span> 지표로 측정됩니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '단골 함정: 인시던트(Incident) 관리 vs 문제(Problem) 관리 구분',
              text: '인시던트 관리의 목표는 원인 규명이 아니라 "최단 시간 내 서비스 정상 복구(임시 우회 Workaround 포함)"입니다. 반면 문제 관리는 재발 방지를 위해 근본 원인(Root Cause)을 추적·제거하고 기지오류 DB(KEDB)에 기록합니다.'
            },
            glossary: [
              {
                term: 'ITIL 4 SVS (Service Value System) & 4차원 모델',
                easy: '기회·수요를 최종 고객 가치로 바꾸는 통합 체계(SVS)이며, 조직/인력·정보/기술·파트너/공급자·가치흐름/프로세스 4차원을 균형 있게 관리합니다.',
                analogy: '식당에서 손님 주문(수요)이 만족스러운 식사(가치)가 되려면 직원·주방설비·식자재업체·조리동선 4박자가 모두 돌아가야 하는 원리입니다.',
                examTip: 'ITIL 4 SVS 5대 구성요소(지도원칙 7개, 거버넌스, 서비스 가치 사슬 SVC, 34개 프랙티스, 지속적 개선)를 도식으로 그려두면 완벽합니다.'
              },
              {
                term: 'CMDB (Configuration Management Database) & SLA',
                easy: 'CMDB는 서버·SW·네트워크 등 모든 구성항목(CI)과 의존관계를 기록한 지도이며, SLA는 가용률(99.9%)·복구시간 등 서비스 품질 계약서입니다.',
                analogy: 'CMDB는 건물 전체 전기·수도 배선도이고, SLA는 정전 시 10분 내 복구하겠다는 관리사무소의 품질 보증서입니다.',
                examTip: 'SLA(외부 고객 계약) · OLA(내부 부서 간 협약) · UC(외부 벤더 하도급 계약) 3종 세트를 표로 비교해 두세요.'
              }
            ],
            changes: [
              { type: 'mod', text: 'ITIL v3(5단계 선형 수명주기) → ITIL 4(SVS · SVC 6대 활동 · 34 Practices · 애자일/DevOps 융합)' },
              { type: 'add', text: 'ITSM 4대 운영 핵심: Incident(신속 복구) · Problem(RCA/KEDB) · Change(CAB) · CMDB + SLA/OLA/UC' }
            ],
            paper: '<b>국제 표준:</b> AXELOS (2019), ITIL Foundation: ITIL 4 Edition / ISO/IEC 20000 (IT 서비스 관리 국제 표준)',
            hud: [
              { label: 'ITIL 4 핵심', value: 'SVS + SVC + 4차원 모델', level: 'good' },
              { label: '장애 대응', value: 'Incident(복구) / Problem(근본)', level: 'good' },
              { label: '품질 계약', value: 'SLA · OLA · UC', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'in', x: 24, y: 115, w: 162, h: 190, tone: 'blue', title: '기회 · 수요', sub: 'Opportunity & Demand', badge: 'INPUT', badgeTone: 'blue', lines: ['• 고객 비즈니스 니즈', '• 장애 신고 (Incident)', '• 신규 변경 요청 (RFC)', '• SLA 품질 목표'] },
                { id: 'svs', x: 222, y: 38, w: 360, h: 170, tone: 'green', pulse: true, title: 'ITIL 4 서비스 가치 시스템 (SVS)', sub: 'SVC 6대 활동: 계획·개선·참여·설계전환·획득구축·전달지원', badge: 'CORE SVS', badgeTone: 'green', lines: ['• 7대 지도원칙 (가치 집중, 현재에서 시작, 반복 발전 등)', '• 거버넌스 + 34개 프랙티스 + 지속적 개선(CI)', '• 4차원: 조직인력 · 정보기술 · 파트너 · 가치흐름'] },
                { id: 'ops', x: 222, y: 230, w: 360, h: 160, tone: 'amber', title: 'ITSM 핵심 운영 프랙티스 & CMDB', sub: 'ISO/IEC 20000 기반 운영 통제', badge: 'ITSM OPS', badgeTone: 'amber', lines: ['• Incident: 최단 시간 정상 복구 (Workaround)', '• Problem: 근본 원인(RCA) 분석 및 KEDB 등록', '• Change(CAB) & CMDB(CI 의존관계 추적)'] },
                { id: 'out', x: 618, y: 115, w: 172, h: 190, tone: 'violet', title: '가치 공동창출', sub: 'Value Co-creation', badge: 'VALUE', badgeTone: 'violet', lines: ['• SLA 99.95% 달성', '• MTTR(복구시간) 단축', '• 비즈니스 민첩성 확보', '• 고객 만족도 극대화'] }
              ],
              wires: [
                { id: 'w1', d: 'M 186 190 L 222 125', style: 'normal' },
                { id: 'w2', d: 'M 186 230 L 222 300', style: 'warn' },
                { id: 'w3', d: 'M 402 208 L 402 230', style: 'normal' },
                { id: 'w4', d: 'M 582 125 L 618 190', style: 'ok' },
                { id: 'w5', d: 'M 582 300 L 618 230', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.45 },
                { wire: 'w5', kind: 'ok', count: 2, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-1-3-it-roi-bsc-ea',
        unit: '1-3',
        title: 'IT 투자성과 평가: ROI · NPV · IRR · BSC · EA 성과관리',
        subtitle: 'IT 투자의 경제적 타당성(재무 지표)과 균형성과표(BSC) 기반의 다차원 성과 평가',
        tags: [
          { text: '투자 타당성', tone: 'sand' },
          { text: '성과 관리', tone: 'blue' }
        ],
        goals: [
          '화폐의 시간가치를 무시하는 ROI·회수기간법과 반영하는 NPV·IRR·B/C Ratio의 차이 이해',
          'TCO(총소유비용)와 TVO(총소유가치)의 관점 전환 파악',
          'Kaplan & Norton의 BSC(균형성과표) 4대 관점과 IT-BSC · EA 성과참조모델(PRM) 연계 숙지'
        ],
        legend: [
          { kind: 'data', label: '재무 타당성 지표' },
          { kind: 'ok', label: '균형 성과 연계(BSC)' },
          { kind: 'meta', label: '전략 KPI 정렬' }
        ],
        steps: [
          {
            short: '재무적 평가: ROI · NPV · IRR · TCO',
            badge: '경제성 평가',
            badgeTone: 'amber',
            title: '단순 ROI만 보면 미래 가치 착시에 빠집니다 — 할인율을 반영한 NPV·IRR로 검증하세요',
            body: '<p>수십억 원의 IT 프로젝트를 승인할 때 경영진이 가장 먼저 묻는 질문은 "돈이 되는가?"입니다. 가장 직관적인 <span class="term">ROI(투자수익률)</span> = <code>(순이익 / 투자비용) × 100</code>이지만, <b>화폐의 시간가치(오늘의 1억 ≠ 5년 뒤 1억)</b>를 반영하지 못하는 치명적 한계가 있습니다.</p><p>따라서 중장기 IT 투자는 할인율(자본비용)로 미래 현금흐름을 현재가치로 환산하는 <span class="term">NPV(순현재가치)</span>가 <code>0보다 큰지(NPV > 0)</code>, 그리고 NPV를 0으로 만드는 내부수익률 <span class="term">IRR</span>이 목표 할인율보다 높은지(<code>IRR > r</code>)를 검증합니다. 또한 도입비뿐 아니라 운영·교육·폐기까지 포함한 <span class="term">TCO(총소유비용)</span> 관점으로 숨은 비용을 통제해야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '시험장 단골 비교: NPV vs IRR이 충돌할 때 무엇을 선택할까?',
              text: '상호 배타적인 두 프로젝트에서 규모 차이나 현금흐름 시점 차이로 NPV와 IRR 순위가 엇갈리면, 재투자 수익률 가정이 합리적이고 기업 가치 절대 증가액을 보여주는 <b>NPV 기준</b>을 우선 채택합니다.'
            },
            glossary: [
              {
                term: 'NPV (Net Present Value, 순현재가치)',
                easy: '미래에 발생할 모든 현금 유입과 유출을 할인율로 현재가치화하여 합산한 순수익 금액입니다.',
                analogy: '3년 뒤 받을 1억 1천만 원을 지금 은행 이자율로 역산해 오늘 손에 쥘 실제 가치로 환산해 보는 계산입니다.',
                examTip: 'NPV > 0이면 투자 채택, NPV < 0이면 기각. 화폐의 시간가치를 반영하는 가장 이론적으로 우수한 지표입니다.'
              },
              {
                term: 'IRR (Internal Rate of Return, 내부수익률)',
                easy: '투자 프로젝트의 순현재가치(NPV)를 정확히 0으로 만들어 주는 자체 할인율(연평균 수익률)입니다.',
                analogy: '이 IT 프로젝트가 연 몇 %짜리 예금 상품과 동일한 수익률을 내는지 퍼센트로 환산한 숫자입니다.',
                examTip: 'IRR > 요구수익률(WACC)이면 채택합니다. 단, 현금흐름 부호가 여러 번 바뀌면 복수 IRR 문제가 생길 수 있습니다.'
              },
              {
                term: 'TCO (Total Cost of Ownership, 총소유비용)',
                easy: '시스템 초기 구매·개발비(직접비)뿐 아니라 운영·유지보수·전력·교육·장애손실·폐기까지 수명주기 전체의 총비용입니다.',
                analogy: '자동차를 살 때 차량 가격만 보지 않고 5년간 보험료·유류비·정비비·감가상각을 모두 합쳐 계산하는 것입니다.',
                examTip: '클라우드 전환(CAPEX → OPEX)이나 오픈소스 도입 타당성 분석에서 TCO 절감 효과를 반드시 언급하세요.'
              }
            ],
            changes: [
              { type: 'add', text: '시간가치 미반영: ROI(투자수익률), Payback Period(투자회수기간)' },
              { type: 'add', text: '시간가치 반영: NPV(순현재가치 > 0), IRR(내부수익률 > 할인율), B/C Ratio(편익/비용 > 1)' }
            ],
            paper: '<b>핵심 원전:</b> Ross, Westerfield & Jaffe, Corporate Finance (자본예산 NPV/IRR) / 한국개발연구원(KDI) 정보화사업 예비타당성조사 지침',
            hud: [
              { label: '최우선 기준', value: 'NPV > 0 (시간가치 반영)', level: 'good' },
              { label: '수익률 기준', value: 'IRR > 자본비용(WACC)', level: 'good' },
              { label: '비용 시야', value: 'TCO(전 수명주기 비용)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'tl', x: 24, y: 38, w: 365, h: 165, tone: 'amber', title: '화폐 시간가치 미반영 (단순 지표)', sub: '직관적이나 중장기 의사결정에 한계', badge: 'SIMPLE', badgeTone: 'amber', lines: ['• ROI = (총편익 - 총비용) / 총비용 × 100', '• Payback Period (투자회수기간): 원금 회수 연수', '• 한계: 1년 뒤 1억과 5년 뒤 1억을 동일 취급', '• 용도: 단기 소규모 과제 빠른 스크리닝'] },
                { id: 'tr', x: 425, y: 38, w: 365, h: 165, tone: 'green', pulse: true, title: '화폐 시간가치 반영 (할인 현금흐름 DCF)', sub: '중장기 대규모 IT 투자의 표준 평가', badge: 'DCF STANDARD', badgeTone: 'green', lines: ['• NPV = Σ [CF_t / (1+r)^t] - 초기투자 > 0 채택', '• IRR: NPV = 0이 되는 수익률 > 할인율(r) 채택', '• B/C Ratio = 편익현재가치 / 비용현재가치 > 1', '• 상호배타 과제 충돌 시 NPV 우선 선택'] },
                { id: 'bl', x: 24, y: 228, w: 365, h: 165, tone: 'blue', title: '비용 관점 확장: TCO (총소유비용)', sub: '빙산 아래 숨은 운영·장애 비용 포착', badge: 'COST', badgeTone: 'blue', lines: ['• 직접비용(가시): HW/SW 도입, 개발비, 라이선스', '• 간접비용(숨은): 유지보수, 다운타임, 교육, 폐기', '• 클라우드 FinOps로 CAPEX → OPEX 최적화'] },
                { id: 'br', x: 425, y: 228, w: 365, h: 165, tone: 'violet', title: '가치 관점 확장: TVO & 실물옵션(ROV)', sub: '정성적 전략 가치와 불확실성 반영', badge: 'VALUE', badgeTone: 'violet', lines: ['• TVO(총소유가치): 비용 절감 + 비즈니스 민첩성', '• 실물옵션(ROV): 단계별 확장·포기 유연성 가치', '• 재무 한계 보완 → BSC(균형성과표)로 연결'] }
              ],
              wires: [
                { id: 'w1', d: 'M 389 120 L 425 120', style: 'ok', label: '고도화', labelX: 407, labelY: 106 },
                { id: 'w2', d: 'M 389 310 L 425 310', style: 'normal', label: '확장', labelX: 407, labelY: 296 },
                { id: 'w3', d: 'M 607 203 L 607 228', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'meta', count: 1, speed: 0.36 }
              ]
            }
          },
          {
            short: 'BSC(균형성과표) & IT-BSC · PRM',
            badge: '다차원 성과',
            badgeTone: 'blue',
            title: '재무 성과는 과거의 결과(후행지표)일 뿐, BSC는 고객·프로세스·학습 4대 관점으로 미래를 측정합니다',
            body: '<p>보안 시스템이나 데이터 품질 투자는 당장 매출(재무)로 찍히지 않습니다. Kaplan & Norton이 창안한 <span class="term">BSC(Balanced Scorecard, 균형성과표)</span>는 단기 재무 지표 편중을 깨고 <b>① 재무 관점 ② 고객 관점 ③ 내부 프로세스 관점 ④ 학습과 성장 관점</b> 4가지 축의 인과관계(전략지도)로 성과를 균형 있게 관리합니다.</p><p>이를 IT 조직에 특화한 것이 Van Grembergen의 <span class="term">IT-BSC</span>(기업기여 · 사용자지향 · 운영탁월성 · 미래지향)이며, 공공부문 EA에서는 <span class="term">PRM(성과참조모델)</span>을 통해 <b>투입(Input) → 프로세스 → 산출(Output) → 결과(Outcome)</b>의 인과 사슬로 IT 투자 성과를 측정합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '인과관계 스토리로 암기하세요 (아래에서 위로!)',
              text: '직원 역량이 오르면(학습·성장) → 배포 속도와 품질이 좋아지고(내부 프로세스) → 고객 만족도가 올라가며(고객) → 결국 매출과 이익이 증가한다(재무). 이 4단계 화살표가 바로 전략지도(Strategy Map)입니다.'
            },
            glossary: [
              {
                term: 'BSC (Balanced Scorecard, 균형성과표)',
                easy: '기업의 비전과 전략을 재무·고객·내부프로세스·학습성장 4개 관점의 핵심성과지표(KPI)로 번역해 균형 있게 평가하는 성과관리 도구입니다.',
                analogy: '비행기 조종석에서 고도계(재무) 하나만 보지 않고 속도·연료·기상레이더 4개 계기판을 동시에 보고 운항하는 것과 같습니다.',
                examTip: '선행지표(학습·프로세스)와 후행지표(재무)의 균형, 그리고 인과관계를 시각화한 전략지도(Strategy Map)가 필수 키워드입니다.'
              },
              {
                term: 'PRM (Performance Reference Model, 성과참조모델)',
                easy: '범정부 EA 5대 참조모델 중 하나로, IT 투자가 실제 공공/비즈니스 성과로 이어졌는지 측정하는 표준 지표 프레임워크입니다.',
                analogy: '교육 예산(투입)이 강의 개설(산출)을 거쳐 실제 취업률 상승(결과)으로 이어졌는지 추적하는 성과 성적표입니다.',
                examTip: 'PRM 3대 계층(측정영역 → 측정범주 → 측정지표)과 Input→Process→Output→Outcome 성과 사슬을 기억하세요.'
              }
            ],
            changes: [
              { type: 'add', text: 'BSC 4대 관점: 학습과 성장(선행) → 내부 프로세스 → 고객 → 재무(후행)' },
              { type: 'add', text: 'IT-BSC(기업기여·사용자지향·운영탁월성·미래지향) 및 EA PRM 연계' }
            ],
            paper: '<b>핵심 원전:</b> Robert S. Kaplan & David P. Norton (1992), The Balanced Scorecard, Harvard Business Review / Van Grembergen (2000), IT-BSC',
            hud: [
              { label: 'BSC 4관점', value: '재무·고객·프로세스·학습', level: 'good' },
              { label: 'IT 특화', value: 'IT-BSC (4대 축)', level: 'good' },
              { label: '공공 EA 연계', value: 'PRM 성과참조모델', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                { id: 'v', x: 220, y: 32, w: 380, h: 66, tone: 'violet', pulse: true, title: '기업 비전 & IT 전략 (Vision & Strategy)', sub: 'CSF(핵심성공요인) → KPI(핵심성과지표) 정렬', badge: 'NORTH STAR', badgeTone: 'violet' },
                { id: 'c1', x: 24, y: 128, w: 365, h: 118, tone: 'green', title: '1. 재무 관점 (IT-BSC: 기업 기여)', sub: '후행지표 · 주주/경영진 시선', badge: 'FINANCIAL', badgeTone: 'green', lines: ['• IT 투자 ROI · TCO 절감률 · 예산 준수율', '• 디지털 신사업 매출 기여도'] },
                { id: 'c2', x: 425, y: 128, w: 365, h: 118, tone: 'blue', title: '2. 고객 관점 (IT-BSC: 사용자 지향)', sub: '현업/고객 만족도 시선', badge: 'CUSTOMER', badgeTone: 'blue', lines: ['• SLA 달성률 · 사용자 만족도(CSAT)', '• 서비스 적시 제공률 · NPS'] },
                { id: 'c3', x: 24, y: 274, w: 365, h: 118, tone: 'amber', title: '3. 내부 프로세스 (IT-BSC: 운영 탁월성)', sub: '선행지표 · 개발/운영 효율', badge: 'PROCESS', badgeTone: 'amber', lines: ['• 배포 리드타임 · 장애 복구시간(MTTR)', '• 결함 밀도 · 프로세스 자동화율'] },
                { id: 'c4', x: 425, y: 274, w: 365, h: 118, tone: 'sand', title: '4. 학습과 성장 (IT-BSC: 미래 지향)', sub: '근원 선행지표 · 인력/기술 역량', badge: 'LEARNING', badgeTone: 'amber', lines: ['• AI/클라우드 전문인력 비중 · 교육시간', '• 신기술 R&D 비중 · 아키텍처 성숙도'] }
              ],
              wires: [
                { id: 'w1', d: 'M 425 333 L 389 333', style: 'warn', label: '역량→효율', labelX: 407, labelY: 320 },
                { id: 'w2', d: 'M 206 274 L 206 246', style: 'ok' },
                { id: 'w3', d: 'M 389 187 L 425 187', style: 'normal' },
                { id: 'w4', d: 'M 206 128 L 320 98', style: 'ok' },
                { id: 'w5', d: 'M 607 128 L 500 98', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'warn', count: 1, speed: 0.38 },
                { wire: 'w2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'w4', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'w5', kind: 'meta', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'peb-1-4-dx-ax-strategy',
        unit: '1-4',
        title: '디지털 전환(DX) & AX(AI 전환) 추진 전략',
        subtitle: '단순 전산화(Digitization)를 넘어 비즈니스 모델을 혁신하는 DX와 생성형 AI 기반 AX 전략',
        tags: [
          { text: '최신 전략', tone: 'mint' },
          { text: 'DX · AX', tone: 'violet' }
        ],
        goals: [
          'Digitization(전산화) → Digitalization(디지털화) → DX(디지털 전환) → AX(AI 전환) 4단계 진화 이해',
          'DX 성공을 가로막는 레거시 사일로·문화 저항과 극복 전략(양손잡이 조직·클라우드 네이티브) 파악',
          '기업 AX(AI Transformation) 추진 시 데이터 기반·AI 거버넌스·ROI 검증 프레임워크 정립'
        ],
        legend: [
          { kind: 'data', label: '성숙도 진화 단계' },
          { kind: 'ok', label: 'AX 비즈니스 가치 창출' },
          { kind: 'warn', label: '거버넌스/리스크 통제' }
        ],
        steps: [
          {
            short: '전산화 → DX → AX 4단계 진화',
            badge: '패러다임 전환',
            badgeTone: 'blue',
            title: '종이를 PDF로 바꾸는 건 DX가 아닙니다 — 수익 모델과 일하는 방식을 바꾸는 것이 DX·AX입니다',
            body: '<p>초보자가 가장 자주 혼동하는 4단계를 정확히 구분해야 합니다. <b>1단계 Digitization(전산화)</b>은 아날로그 종이 문서를 디지털 파일로 변환하는 수준입니다. <b>2단계 Digitalization(디지털화)</b>은 디지털 기술로 기존 업무 프로세스(ERP, 온라인 결제)를 효율화합니다.</p><p><b>3단계 <span class="term">DX(Digital Transformation, 디지털 전환)</span></b>는 클라우드·데이터·플랫폼을 기반으로 <b>고객 경험과 비즈니스 모델 자체를 근본적으로 혁신</b>하는 단계입니다(예: DVD 대여 → 넷플릭스 스트리밍). 나아가 <b>4단계 <span class="term">AX(AI Transformation, AI 전환)</span></b>는 생성형 AI·AI Agent가 업무 의사결정과 서비스 실행의 핵심 주체로 통합되어 초개인화·자율운영을 실현하는 단계입니다.</p>',
            callout: {
              tone: 'tip',
              icon: 'i',
              title: '답안지 황금 사례: 은행 창구 → 모바일 뱅킹 → AI 자산관리 에이전트',
              text: '종이 통장을 전산 원장으로 옮긴 게 전산화(1단계), 앱으로 송금하게 만든 게 디지털화(2단계), 비대면 인터넷전문은행 모델이 DX(3단계), 초개인화 AI 금융 에이전트가 자율 상담·상품 설계하는 것이 AX(4단계)입니다.'
            },
            glossary: [
              {
                term: 'DX (Digital Transformation, 디지털 전환)',
                easy: '단순 IT 도입을 넘어 데이터·클라우드·플랫폼을 중심에 두고 조직 문화·운영 방식·비즈니스 모델을 전면 재편하는 경영 전략입니다.',
                analogy: '마차에 엔진만 다는 것이 아니라, 도로·교통체계·공유 모빌리티 생태계 자체를 새롭게 만드는 변화입니다.',
                examTip: '기술(Cloud/Data) + 프로세스(Agile/DevOps) + 문화(데이터 기반 의사결정) 3축의 동시 전환을 강조하세요.'
              },
              {
                term: 'AX (AI Transformation, AI 전환)',
                easy: 'DX로 축적된 디지털 데이터와 클라우드 인프라 위에 생성형 AI·LLM·에이전트를 결합해 기업의 의사결정과 핵심 업무를 지능화·자율화하는 전환입니다.',
                analogy: '디지털로 잘 정리된 도서관(DX)에 모든 책을 읽고 질문에 즉시 분석 보고서를 써주는 AI 수석 연구원(AX)을 배치하는 것입니다.',
                examTip: 'AX는 반드시 고품질 데이터 거버넌스(AI-Ready Data)와 AI 신뢰성·보안(환각·유출 통제)이 전제되어야 성공합니다.'
              }
            ],
            changes: [
              { type: 'add', text: '1단계 Digitization(아날로그→디지털) → 2단계 Digitalization(프로세스 자동화)' },
              { type: 'add', text: '3단계 DX(비즈니스 모델·문화 혁신) → 4단계 AX(AI 기반 자율 의사결정·초개인화)' }
            ],
            paper: '<b>핵심 참고:</b> MIT Sloan & Deloitte (2015), Strategy, Not Technology, Drives Digital Transformation / Gartner (2024), Enterprise AI Transformation Roadmap',
            hud: [
              { label: 'DX 본질', value: '비즈니스 모델 · 문화 혁신', level: 'good' },
              { label: 'AX 본질', value: 'AI 기반 지능화 · 자율화', level: 'good' },
              { label: '실패 원인 1위', value: '기술만 도입 · 문화/데이터 부재', level: 'bad' }
            ],
            diagram: {
              nodes: [
                { id: 'n1', x: 24, y: 90, w: 172, h: 220, tone: 'sand', title: '1. Digitization', sub: '단순 전산화', badge: 'STAGE 1', badgeTone: 'amber', lines: ['• 종이 → 디지털 데이터', '• 아날로그 정보의 비트화', '• 예: 스캔, 전산 원장', '• 가치: 보관·검색 편의'] },
                { id: 'n2', x: 220, y: 90, w: 172, h: 220, tone: 'blue', title: '2. Digitalization', sub: '프로세스 디지털화', badge: 'STAGE 2', badgeTone: 'blue', lines: ['• 기존 업무의 자동화', '• ERP·CRM·모바일 채널', '• 예: 온라인 뱅킹/쇼핑', '• 가치: 효율·속도 향상'] },
                { id: 'n3', x: 416, y: 90, w: 172, h: 220, tone: 'violet', pulse: true, title: '3. DX (디지털전환)', sub: '비즈니스 모델 혁신', badge: 'STAGE 3', badgeTone: 'violet', lines: ['• 클라우드·데이터 플랫폼', '• 조직 문화·애자일 전환', '• 예: 구독/플랫폼 생태계', '• 가치: 신규 수익 창출'] },
                { id: 'n4', x: 612, y: 90, w: 178, h: 220, tone: 'green', pulse: true, title: '4. AX (AI 전환)', sub: 'AI 지능화 · 자율운영', badge: 'STAGE 4', badgeTone: 'green', lines: ['• LLM · RAG · AI Agent', '• 의사결정·실행 자율화', '• AI 거버넌스/신뢰성 필수', '• 가치: 초격차 생산성'] }
              ],
              wires: [
                { id: 'w1', d: 'M 196 200 L 220 200', style: 'normal' },
                { id: 'w2', d: 'M 392 200 L 416 200', style: 'normal' },
                { id: 'w3', d: 'M 588 200 L 612 200', style: 'ok' }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'ok', count: 3, speed: 0.48 }
              ]
            }
          },
          {
            short: '엔터프라이즈 AX 추진 4대 전략',
            badge: '실행 로드맵',
            badgeTone: 'green',
            title: 'AX 성공은 "PoC 지옥"을 탈출해 데이터·아키텍처·거버넌스·변화관리를 동시에 설계하는 데 있습니다',
            body: '<p>많은 기업이 생성형 AI 데모(PoC)만 수십 개 만들고 본 운영(Production)으로 가지 못하는 <b>PoC 피로감(Pilot Purgatory)</b>에 빠집니다. 성공적인 전사 AX 전략은 4개 기둥을 동시에 구축해야 합니다.</p><p>① <b>AI-Ready 데이터 기반</b>(정제·표준화·RAG 지식 파이프라인), ② <b>유연한 하이브리드 AI 아키텍처</b>(클라우드 LLM + 온프레미스 sLLM + LLMOps), ③ <b>책임 있는 AI 거버넌스</b>(개인정보 마스킹·환각 검증·AI 기본법 준수), ④ <b>조직 변화관리</b>(CoE 전담조직 · 임직원 AI 리터러시 · Quick-Win 과제 ROI 검증)입니다. 이 4단 구조는 기술사 전략 문제에서 그대로 쓸 수 있는 최고의 답안 아키텍처입니다.</p>',
            callout: {
              tone: 'insight',
              icon: '✓',
              title: '기술사 제언 포인트: Quick-Win(단기 성과) → Scale-Up(전사 확산)',
              text: '처음부터 거대한 자체 초거대 모델을 짓는 것은 고위험입니다. 사내 규정 검색·고객상담 요약처럼 ROI가 명확한 Quick-Win 과제로 3개월 내 성과를 증명한 뒤 전사 AI 플랫폼으로 확장하는 단계적 전략을 제언하세요.'
            },
            glossary: [
              {
                term: 'CoE (Center of Excellence, 전담 혁신 조직)',
                easy: 'DX/AX 추진 시 표준 아키텍처, 베스트 프랙티스, 보안 가이드라인을 수립하고 각 현업 부서의 도입을 지원하는 핵심 전문가 허브 조직입니다.',
                analogy: '본사 중앙 연구소가 표준 레시피와 위생 매뉴얼을 만들어 전국 가맹점에 전파하고 코칭하는 사령탑입니다.',
                examTip: '양손잡이 조직(기존 사업 운영 + 신사업 혁신 분리)과 CoE(전사 표준·역량 확산)는 전략 답안의 단골 조직 키워드입니다.'
              },
              {
                term: 'AI-Ready Data (AI 활용 준비 데이터)',
                easy: 'AI 모델이나 RAG가 즉시 안전하게 학습·참조할 수 있도록 품질 정제, 메타데이터 태깅, 개인정보 비식별화, 접근권한이 완료된 데이터입니다.',
                analogy: '요리사가 바로 불 위에 올릴 수 있게 씻고 다듬어 라벨링까지 끝내놓은 손질 식재료입니다.',
                examTip: '"Garbage In, Hallucination Out" — AX의 성패는 모델 선택보다 내부 비정형 문서의 데이터 거버넌스에 달려 있습니다.'
              }
            ],
            changes: [
              { type: 'add', text: 'AX 4대 성공 기둥: AI-Ready Data · 하이브리드 LLMOps · AI 거버넌스 · CoE 변화관리' },
              { type: 'add', text: 'PoC 함정 극복을 위한 Quick-Win → 전사 플랫폼화(Scale-Up) → 자율운영 3단계 로드맵' }
            ],
            paper: '<b>정책/표준 연계:</b> NIST AI Risk Management Framework (AI RMF 1.0) / ISO/IEC 42001 (AI 경영시스템 국제표준)',
            hud: [
              { label: '선행 조건', value: 'AI-Ready 데이터 거버넌스', level: 'good' },
              { label: '추진 조직', value: 'AI CoE + 양손잡이 조직', level: 'good' },
              { label: '리스크 통제', value: 'ISO 42001 · AI RMF', level: 'warn' }
            ],
            diagram: {
              nodes: [
                { id: 'in1', x: 24, y: 36, w: 210, h: 105, tone: 'blue', title: '1. AI-Ready 데이터', sub: '품질 · 비식별 · RAG', badge: 'DATA', badgeTone: 'blue', lines: ['• 사내 문서 정제·청킹', '• 메타데이터·권한 연계'] },
                { id: 'in2', x: 24, y: 162, w: 210, h: 105, tone: 'violet', title: '2. 하이브리드 AI 플랫폼', sub: 'LLM · sLLM · LLMOps', badge: 'TECH', badgeTone: 'violet', lines: ['• 업무 민감도별 모델 라우팅', '• 프롬프트/평가 자동화'] },
                { id: 'in3', x: 24, y: 288, w: 210, h: 105, tone: 'red', title: '3. AI 거버넌스 · 보안', sub: 'ISO 42001 · 신뢰성', badge: 'RISK', badgeTone: 'red', lines: ['• PII 차단 · 환각(Hallucination)', '• AI 기본법/윤리 컴플라이언스'] },
                { id: 'mid', x: 274, y: 95, w: 240, h: 235, tone: 'green', pulse: true, title: '전사 AX 추진 엔진 (CoE)', sub: 'PoC → Scale-Up 전환 허브', badge: 'AX ENGINE', badgeTone: 'green', lines: ['• 1단계: Quick-Win 과제 검증', '  (검색·요약·코딩 보조)', '• 2단계: 업무 워크플로우 내재화', '  (ERP/CRM + AI Agent)', '• 3단계: 비즈니스 모델 혁신', '• FinOps로 토큰/GPU 비용 통제'] },
                { id: 'out', x: 556, y: 95, w: 234, h: 235, tone: 'amber', title: 'AX 경영 성과 (KPI)', sub: '측정 가능한 비즈니스 임팩트', badge: 'OUTCOME', badgeTone: 'amber', lines: ['• 업무 리드타임 50% 단축', '• 초개인화 고객 전환율 상승', '• 운영 장애 자율 탐지/복구', '• BSC 4대 관점 ROI 검증', '• 지속가능한 경쟁 우위 확보'] }
              ],
              wires: [
                { id: 'w1', d: 'M 234 88 L 274 155', style: 'normal' },
                { id: 'w2', d: 'M 234 214 L 274 214', style: 'normal' },
                { id: 'w3', d: 'M 234 340 L 274 275', style: 'warn' },
                { id: 'w4', d: 'M 514 214 L 556 214', style: 'ok', label: '가치실현', labelX: 535, labelY: 198 }
              ],
              packets: [
                { wire: 'w1', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'w2', kind: 'meta', count: 2, speed: 0.42 },
                { wire: 'w3', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'w4', kind: 'ok', count: 3, speed: 0.48 }
              ]
            }
          }
        ]
      }
    ]
  }
];
