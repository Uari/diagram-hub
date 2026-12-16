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
  }
];

const courseLoaders: Record<string, () => Promise<CoursePlugin>> = {
  quant: () => import('./quant').then((m) => m.quantCourse),
  network: () => import('./network').then((m) => m.networkCourse),
  'ai-agent': () => import('./ai-agent').then((m) => m.aiAgentCourse),
  english: () => import('./english').then((m) => m.englishCourse),
  cloud: () => import('./cloud').then((m) => m.cloudCourse)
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
