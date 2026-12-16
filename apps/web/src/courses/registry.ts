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
    subtitle: '패킷이 내 브라우저에서 지구 반대편 서버까지 왕복하는 모든 과정 시각화',
    description: 'OSI 7계층, DNS 재귀 조회, TCP 3-Way Handshake와 혼잡 제어, TLS 1.3 핸드셰이크, HTTP/2·3, L4/L7 로드밸런서까지 움직이는 패킷으로 체득합니다.',
    badge: 'Core 6유닛',
    accent: '#0891b2',
    mode: 'diagram',
    labLabel: '네트워크 실험실',
    roadmapLabel: '로드맵 & RFC',
    searchPlaceholder: 'TCP, TLS 1.3, DNS, CIDR, 서브넷, 로드밸런서, QUIC…',
    moduleCount: 3,
    unitCount: 6
  },
  {
    id: 'ai-agent',
    categoryId: 'ai',
    title: 'AI Agent 마스터 코스',
    shortTitle: 'AI Agent Master',
    subtitle: 'LLM이 생각하고 도구를 쓰며 스스로 검증하는 에이전트 아키텍처 완전 해부',
    description: 'ReAct 추론 루프, Function/Tool Calling, RAG 파이프라인, MCP(Model Context Protocol), 메모리 계층, 멀티에이전트 오케스트레이션과 가드레일까지 한눈에 이해합니다.',
    badge: 'Core 6유닛',
    accent: '#7c3aed',
    mode: 'diagram',
    labLabel: '에이전트 실험실',
    roadmapLabel: '로드맵 & 논문',
    searchPlaceholder: 'ReAct, Tool Calling, RAG, MCP, 컨텍스트, 멀티에이전트…',
    moduleCount: 3,
    unitCount: 6
  },
  {
    id: 'english',
    categoryId: 'language',
    title: '영어 회화 마스터 코스',
    shortTitle: 'English Studio',
    subtitle: '원어민 TTS 발음·표현 가리기·롤플레이·즉시 퀴즈로 익히는 실전 영어 회화',
    description: '카페·여행 스몰톡부터 글로벌 개발/비즈니스 회의, 장애 대응, 네트워킹까지 바로 입에서 나오는 핵심 패턴을 듣고 따라 말하며 체화합니다.',
    badge: 'TTS 스튜디오',
    accent: '#ea580c',
    mode: 'english',
    labLabel: '발음·표현 연습실',
    roadmapLabel: '커리큘럼 & 표현집',
    searchPlaceholder: '회의, 스몰톡, 일정 조율, 부탁, 의견 제시, 여행…',
    moduleCount: 3,
    unitCount: 6
  },
  {
    id: 'cloud',
    categoryId: 'cloud',
    title: '클라우드 마스터 코스',
    shortTitle: 'Cloud Master',
    subtitle: 'VPC·컨테이너·쿠버네티스·CI/CD·무중단 배포를 움직이는 아키텍처로 정복',
    description: '퍼블릭/프라이빗 서브넷과 NAT, Docker 이미지 레이어, Kubernetes Pod/Service/Ingress 트래픽, Blue-Green/Canary 무중단 배포, 관측성(Observability)을 익힙니다.',
    badge: 'Core 6유닛',
    accent: '#059669',
    mode: 'diagram',
    labLabel: '클라우드 실험실',
    roadmapLabel: '로드맵 & 가이드',
    searchPlaceholder: 'VPC, NAT, Docker, Kubernetes, Ingress, Blue-Green, SLA…',
    moduleCount: 3,
    unitCount: 6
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
