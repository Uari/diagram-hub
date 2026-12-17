import type { CourseCategory, CourseManifest } from '@diagram-hub/shared';
import type { CoursePlugin } from './types';

export const COURSE_CATEGORIES: CourseCategory[] = [
  {
    id: 'quant',
    name: '금융 · 퀀트',
    description: '계량 투자, 자산배분, 백테스트, 리스크 관리',
    icon: '📈',
    accent: '#2563eb'
  },
  {
    id: 'network',
    name: '네트워크',
    description: 'TCP/IP, HTTP/TLS, DNS, 로드밸런싱 패킷 흐름',
    icon: '🌐',
    accent: '#0891b2'
  },
  {
    id: 'ai',
    name: 'AI · Agent',
    description: 'LLM 추론, Tool Calling, RAG, MCP, 멀티에이전트',
    icon: '🤖',
    accent: '#7c3aed'
  },
  {
    id: 'cloud',
    name: '클라우드 · DevOps',
    description: 'VPC, Docker, Kubernetes, CI/CD, 고가용성 아키텍처',
    icon: '☁️',
    accent: '#059669'
  },
  {
    id: 'language',
    name: '외국어 · 회화',
    description: '원어민 TTS 발음, 핵심 패턴, 상황별 롤플레이 퀴즈',
    icon: '🗣️',
    accent: '#ea580c'
  },
  {
    id: 'data',
    name: '데이터 · 분석',
    description: '지표 설계, SQL/Python, 통계·A/B 테스트, 인과추론, BI',
    icon: '📊',
    accent: '#0284c7'
  },
  {
    id: 'cert',
    name: '자격증 · 마스터',
    description: '빅데이터분석기사 · SQLP · DAP · ADP · 정보관리기술사',
    icon: '🛡️',
    accent: '#0f766e'
  }
];

export const COURSE_MANIFESTS: CourseManifest[] = [
  {
    id: 'quant',
    categoryId: 'quant',
    title: '퀀트 마스터 코스',
    shortTitle: 'Quant Master',
    subtitle: '미국·한국·암호화폐 3대 시장 34유닛 움직이는 다이어그램 완주 코스',
    description: '생존자 편향·슬리피지 기초부터 팩터·자산배분·모멘텀·페어트레이딩·리스크 관리·실전 자동매매까지 34유닛 전체와 3종 실시간 실험실, 19편 검증 논문을 담았습니다.',
    badge: '34유닛 완결',
    accent: '#2563eb',
    mode: 'diagram',
    labLabel: '퀀트 실험실',
    roadmapLabel: '마스터플랜 & 논문',
    searchPlaceholder: '생존자 편향, 슬리피지, 켈리, 리스크 패리티, Fama, 펀딩비…',
    moduleCount: 8,
    unitCount: 34
  },
  {
    id: 'network',
    categoryId: 'network',
    title: '네트워크 마스터 코스',
    shortTitle: 'Network Master',
    subtitle: '물리·링크 계층부터 TCP BBR·TLS 1.3·HTTP/3·패킷 디버깅까지 32유닛 완결 코스',
    description: '패킷 교환, OSI/TCP-IP, ARP·VLAN, CIDR·NAT·BGP, TCP 3-Way/혼잡제어(BBR), DNS·HTTP/3(QUIC), TLS 1.3·보안, 로드밸런서·Wireshark 실전 디버깅까지 32유닛 전체와 3종 실험실, 16건 RFC·논문을 담았습니다.',
    badge: '32유닛 완결',
    accent: '#0891b2',
    mode: 'diagram',
    labLabel: '네트워크 실험실',
    roadmapLabel: '로드맵 & RFC',
    searchPlaceholder: 'TCP, BBR, TLS 1.3, DNS, CIDR, NAT, BGP, QUIC, Wireshark…',
    moduleCount: 8,
    unitCount: 32
  },
  {
    id: 'ai-agent',
    categoryId: 'ai',
    title: 'AI Agent 마스터 코스',
    shortTitle: 'AI Agent Master',
    subtitle: 'LLM 기초부터 ReAct·Self/Graph RAG·MCP·멀티에이전트·Eval까지 32유닛 완결 코스',
    description: '토큰·CoT·ToT·Structured Output, ReAct·Tool Calling·Reflexion·ACI, Hybrid/Self/Graph RAG, 메모리·KV 캐싱, MCP·A2A, 멀티에이전트 오케스트레이션, 프롬프트 인젝션 방어·Eval까지 32유닛 전체와 3종 실험실, 16편 논문을 담았습니다.',
    badge: '32유닛 완결',
    accent: '#7c3aed',
    mode: 'diagram',
    labLabel: '에이전트 실험실',
    roadmapLabel: '로드맵 & 논문',
    searchPlaceholder: 'ReAct, Reflexion, Tool Calling, Self-RAG, GraphRAG, MCP, Eval…',
    moduleCount: 8,
    unitCount: 32
  },
  {
    id: 'english',
    categoryId: 'language',
    title: '영어 회화 마스터 코스',
    shortTitle: 'English Studio',
    subtitle: '왕초보(A1)에서 글로벌 회의·면접·토론(C1)까지 32유닛 TTS·롤플레이 완결 코스',
    description: 'SLA 4-Strands 이론 기반으로 발음·연음·만능동사, 일상·여행 생존, 스몰톡, 데일리 스탠드업·일정조율·장애보고, 코드리뷰·설득, 구동사·STAR 면접·컨퍼런스 네트워킹까지 32유닛(64스텝)과 3종 TTS 연습실을 담았습니다.',
    badge: '32유닛 완결',
    accent: '#ea580c',
    mode: 'english',
    labLabel: '발음·표현 연습실',
    roadmapLabel: '커리큘럼 & 문헌',
    searchPlaceholder: '스탠드업, 일정 조율, 코드리뷰, 여행, 구동사, STAR 면접, 스몰톡…',
    moduleCount: 8,
    unitCount: 32
  },
  {
    id: 'cloud',
    categoryId: 'cloud',
    title: '클라우드 마스터 코스',
    shortTitle: 'Cloud Master',
    subtitle: 'VPC·Zero Trust·Docker·Kubernetes·GitOps·SRE·FinOps까지 32유닛 완결 코스',
    description: '12-Factor, VPC·NAT·IAM·Zero Trust, 스토리지·Multi-AZ·Redis, Docker 멀티스테이지·보안, Kubernetes 제어루프·Ingress, HPA·Kafka·Circuit Breaker, Terraform·Canary·GitOps, SRE Error Budget·Observability·FinOps까지 32유닛과 3종 실험실을 담았습니다.',
    badge: '32유닛 완결',
    accent: '#059669',
    mode: 'diagram',
    labLabel: '클라우드 실험실',
    roadmapLabel: '로드맵 & 문헌',
    searchPlaceholder: 'VPC, Zero Trust, Docker, Kubernetes, HPA, Terraform, Canary, SRE…',
    moduleCount: 8,
    unitCount: 32
  },
  {
    id: 'data-analyst',
    categoryId: 'data',
    title: '데이터 분석가 마스터 코스',
    shortTitle: 'Data Analyst',
    subtitle: '지표 설계·SQL/Python·A/B 테스트부터 인과추론·DW/BI 심화까지 40유닛 완결 코스',
    description: 'AARRR·퍼널·코호트·LTV/CAC, 분석 SQL 윈도우, Pandas EDA, 실무 통계, 온라인 A/B 테스트(SRM·CUPED), 인과추론(PSM·DiD·RDD), 예측 모델링, Kimball DW·스토리텔링, 도메인 케이스까지 40유닛(용어 사전 175개)과 3종 실험실을 담았습니다.',
    badge: '40유닛 심화',
    accent: '#0284c7',
    mode: 'diagram',
    labLabel: '데이터 분석 실험실',
    roadmapLabel: '로드맵 & 문헌',
    searchPlaceholder: 'AARRR, 코호트, 윈도우함수, p-value, SRM, CUPED, 이중차분법, 심슨의 역설…',
    moduleCount: 10,
    unitCount: 40
  },
  {
    id: 'bigdata-engineer',
    categoryId: 'cert',
    title: '빅데이터분석기사 마스터 코스',
    shortTitle: '빅데이터분석기사',
    subtitle: '필기 4과목 + 실기 작업형 1·2·3유형(Pandas·Scikit-learn·SciPy) 32유닛 완결',
    description: 'K-DATA 공식 출제기준에 맞춰 필기 4과목(기획·탐색·모델링·결과해석)과 실기 CBT 1유형(전처리 30점)·2유형(ML 예측 40점)·3유형(통계검정 30점) 실전 파이썬 코드와 용어 사전 137개, 3종 실험실을 담았습니다.',
    badge: '32유닛 완결',
    accent: '#0f766e',
    mode: 'diagram',
    labLabel: '빅분기 실험실',
    roadmapLabel: '출제범위 & 가이드',
    searchPlaceholder: 'CRISP-DM, IQR, SMOTE, 혼동행렬, ROC-AUC, 작업형 1유형, t-검정, 오즈비…',
    moduleCount: 8,
    unitCount: 32
  },
  {
    id: 'sqlp',
    categoryId: 'cert',
    title: 'SQLP (SQL 전문가) 마스터 코스',
    shortTitle: 'SQLP Master',
    subtitle: 'DB 엔진·인덱스·NL/Merge/Hash 조인·옵티마이저·Lock·실기 서술형 40유닛 심화',
    description: '필기 70문항 + 실기 서술형 2문항(75점 합격)을 위해 DB 내부 구조, 성능 모델링, 고급 SQL, B-Tree 인덱스, 조인 3대장, 실행계획·힌트, 소트/페이징, 파티셔닝/병렬, Lock/MVCC, 실기 튜닝까지 40유닛(용어 사전 174개)과 3종 실험실을 담았습니다.',
    badge: '40유닛 심화',
    accent: '#4f46e5',
    mode: 'diagram',
    labLabel: 'SQLP 튜닝 실험실',
    roadmapLabel: '출제범위 & 수험서',
    searchPlaceholder: '하드파싱, B-Tree, 클러스터링 팩터, NL조인, Hash조인, 실행계획, 부분범위처리, MVCC…',
    moduleCount: 10,
    unitCount: 40
  },
  {
    id: 'dap',
    categoryId: 'cert',
    title: 'DAP (데이터아키텍처 전문가) 마스터 코스',
    shortTitle: 'DAP Master',
    subtitle: '전사아키텍처(EA)·데이터 표준화·정규화·물리설계·실기 ERD 30점까지 36유닛 심화',
    description: 'K-DATA 공식 출제기준(필기 100문항 70점 + 실기 30점, 75점 합격)에 맞춰 EA, 요건분석, 데이터 표준화, 논리모델링·정규화·선분이력, 물리설계, 데이터 품질관리, 실기 시나리오 ERD 작성까지 36유닛(용어 사전 148개)과 3종 실험실을 담았습니다.',
    badge: '36유닛 심화',
    accent: '#0d9488',
    mode: 'diagram',
    labLabel: 'DAP 모델링 실험실',
    roadmapLabel: '출제범위 & 가이드',
    searchPlaceholder: 'EA, CRUD 매트릭스, 표준용어, 식별자, 비식별자, BCNF, 선분이력, DQM, ERD…',
    moduleCount: 9,
    unitCount: 36
  },
  {
    id: 'adp',
    categoryId: 'cert',
    title: 'ADP (데이터분석 전문가) 마스터 코스',
    shortTitle: 'ADP Master',
    subtitle: '필기 5과목·고급 수리통계·시계열(ARIMA)·앙상블·CBT 실기 75점 돌파 40유닛 심화',
    description: '필기 5과목(데이터이해·처리·기획·통계/마이닝·시각화)부터 ADP 실기 킬러인 비모수 검정, 다중공선성/Ridge·Lasso, 시계열 ARIMA·SARIMA, 누수차단 Pipeline, SHAP 해석, 240분 CBT 답안 전략까지 40유닛(용어 사전 166개)과 3종 실험실을 담았습니다.',
    badge: '40유닛 심화',
    accent: '#7c3aed',
    mode: 'diagram',
    labLabel: 'ADP 통계·시계열 실험실',
    roadmapLabel: '출제범위 & 가이드',
    searchPlaceholder: 'MLE, ANOVA, 비모수, VIF, Ridge, Lasso, ADF, ACF, ARIMA, SARIMA, SHAP…',
    moduleCount: 10,
    unitCount: 40
  },
  {
    id: 'pe-basic',
    categoryId: 'cert',
    title: '정보관리기술사 — 핵심 기본편',
    shortTitle: '정보관리기술사 기본',
    subtitle: 'Q-Net 6대 영역(전략·SW공학·PM·DB·OS·네트워크·보안) 기초부터 도식까지 32유닛',
    description: '국가기술자격 최고봉 정보관리기술사의 방대한 6대 출제영역을 생초보 눈높이 용어 정리와 답안지 도식 구조로 정리했습니다. ISP/EA, ISO 25010, PMBOK·EVM, ACID/CAP/ARIES, OS/알고리즘, Raft/클라우드, 암호학/ISMS-P까지 32유닛(용어 사전 133개)과 3종 실험실을 담았습니다.',
    badge: '32유닛 기본편',
    accent: '#1e3a8a',
    mode: 'diagram',
    labLabel: '기술사 계산·플래너',
    roadmapLabel: '출제기준 & 표준',
    searchPlaceholder: 'ISP, EA, COBIT, ISO 25010, EVM, SPI, CPI, ARIES, CAP, Raft, ISMS-P…',
    moduleCount: 8,
    unitCount: 32
  },
  {
    id: 'pe-advanced',
    categoryId: 'cert',
    title: '정보관리기술사 — 심화 · 최신토픽 · 답안/면접편',
    shortTitle: '정보관리기술사 심화',
    subtitle: 'N2SF·제로트러스트·AI 기본법·최신 법규·PQC·1~4교시 답안·2차 면접 24유닛 실전',
    description: '최신 고득점 출제 1순위인 N2SF(C·S·O/CDS/RBI), Zero Trust 오버레이, LLM/Agent/MCP·AI 기본법, 개보법·SW진흥법·CSAP, 양자내성암호(PQC)·ZKP·그린IT, 그리고 1~4교시 60점 돌파 답안 공식과 2차 구술 면접까지 24유닛(용어 사전 102개)과 3종 실전 실험실을 담았습니다.',
    badge: '24유닛 심화·실전',
    accent: '#9f1239',
    mode: 'diagram',
    labLabel: '답안 타이머 · N2SF Lab',
    roadmapLabel: '최신토픽 & 법규',
    searchPlaceholder: 'N2SF, 망분리, CDS, RBI, 제로트러스트, AI 기본법, 고영향 AI, PQC, ZKP, 1교시, 면접…',
    moduleCount: 6,
    unitCount: 24
  }
];

const courseLoaders: Record<string, () => Promise<CoursePlugin>> = {
  quant: () => import('./quant').then((m) => m.quantCourse),
  network: () => import('./network').then((m) => m.networkCourse),
  'ai-agent': () => import('./ai-agent').then((m) => m.aiAgentCourse),
  english: () => import('./english').then((m) => m.englishCourse),
  cloud: () => import('./cloud').then((m) => m.cloudCourse),
  'data-analyst': () => import('./data-analyst').then((m) => m.dataAnalystCourse),
  'bigdata-engineer': () => import('./bigdata-engineer').then((m) => m.bigdataCourse),
  sqlp: () => import('./sqlp').then((m) => m.sqlpCourse),
  dap: () => import('./dap').then((m) => m.dapCourse),
  adp: () => import('./adp').then((m) => m.adpCourse),
  'pe-basic': () => import('./pe-basic').then((m) => m.peBasicCourse),
  'pe-advanced': () => import('./pe-advanced').then((m) => m.peAdvancedCourse)
};

export function getCourseManifest(courseId: string): CourseManifest | undefined {
  return COURSE_MANIFESTS.find((c) => c.id === courseId);
}

export function getCategoryById(categoryId: string): CourseCategory | undefined {
  return COURSE_CATEGORIES.find((c) => c.id === categoryId);
}

export async function loadCoursePlugin(courseId: string): Promise<CoursePlugin | null> {
  const loader = courseLoaders[courseId];
  if (!loader) return null;
  return loader();
}
