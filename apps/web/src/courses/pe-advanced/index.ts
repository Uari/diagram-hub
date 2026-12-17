import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { PeAdvancedLab } from './PeAdvancedLab';
import { peAdvStage0_1 } from './stage0_1';
import { peAdvStage2_3 } from './stage2_3';
import { peAdvStage4_5 } from './stage4_5';

const modules: CourseModule[] = [
  ...peAdvStage0_1,
  ...peAdvStage2_3,
  ...peAdvStage4_5
];

const references: ReferenceItem[] = [
  {
    cat: '국가 보안 가이드',
    stage: 'Stage 0',
    year: '2025',
    authors: '국가정보원 (NIS)',
    title: '국가 망 보안체계(N2SF) 보안 가이드라인 v1.0',
    venue: '국가정보원 국가사이버안보센터',
    note: '기존 물리적 망분리 한계를 극복하고 업무정보 C(기밀)·S(민감)·O(공개) 3등급 분류와 6대 보안통제(CDS·RBI·MFA·ZT)를 제시한 최신 보안 1순위 표준.'
  },
  {
    cat: '국제 보안 표준',
    stage: 'Stage 0',
    year: '2020',
    authors: 'Scott Rose, Oliver Borchert, Stu Mitchell, Sean Connelly',
    title: 'NIST SP 800-207: Zero Trust Architecture',
    venue: 'National Institute of Standards and Technology (NIST)',
    note: '암묵적 신뢰 제거, Control Plane(PE/PA)과 Data Plane(PEP) 분리, ABAC/JIT 기반 동적 검증 및 KISA 제로트러스트 가이드라인 2.0의 원전 표준.'
  },
  {
    cat: '국내 AI 기본법',
    stage: 'Stage 1',
    year: '2025',
    authors: '대한민국 국회 · 과학기술정보통신부',
    title: '인공지능 발전과 신뢰 기반 조성 등에 관한 기본법 (AI 기본법)',
    venue: '법률 제20676호 (2025.01 공포 · 2026.01 시행)',
    note: '우선허용·사후규제 기조 아래 국가AI위원회·AI안전연구소, 고영향 AI 사업자 책무(위험관리·설명·인간감독), 생성형 AI 투명성 표시의무를 규정한 핵심 법령.'
  },
  {
    cat: 'AI 프로토콜 표준',
    stage: 'Stage 1',
    year: '2024',
    authors: 'Anthropic',
    title: 'Model Context Protocol (MCP) Specification',
    venue: 'Anthropic Open Standard Documentation',
    note: 'Host-Client-Server 구조와 JSON-RPC 2.0으로 AI Agent와 외부 도구·데이터 연동 복잡도를 M×N에서 M+N으로 표준화한 엔터프라이즈 Agent 핵심 규격.'
  },
  {
    cat: 'AI 보안 표준',
    stage: 'Stage 1',
    year: '2025',
    authors: 'OWASP Foundation & NIST',
    title: 'OWASP Top 10 for Large Language Model Applications v2.0 & NIST AI RMF 1.0',
    venue: 'OWASP / NIST',
    note: '직·간접 프롬프트 인젝션, 데이터 포이즈닝, 민감정보 유출, 과도한 위임(Excessive Agency) 등 LLM 위협과 AI 가드레일·AI Red Teaming 방어 기준.'
  },
  {
    cat: '핵심 개인정보 법령',
    stage: 'Stage 2',
    year: '2024',
    authors: '개인정보보호위원회 (PIPC)',
    title: '개인정보보호법 전면 개정 및 가명정보 처리 · 전송요구권 가이드라인',
    venue: '대한민국 법령 · 개인정보보호위원회',
    note: '가명정보 결합전문기관, 전 분야 마이데이터(전송요구권 제35조의2), AI 자동화된 결정 거부·설명요구권(제37조의2), 전체매출 3% 과징금 핵심 해설.'
  },
  {
    cat: '공공 SW 법령',
    stage: 'Stage 2',
    year: '2024',
    authors: '과학기술정보통신부 · 한국소프트웨어산업협회 (KOSA)',
    title: '소프트웨어진흥법 & SW사업 대가산정 가이드',
    venue: '대한민국 법령 · KOSA',
    note: '기능점수(FP) 적정대가, 상용SW 분리발주(직접구매), 과업심의위원회, SW영향평가, 원격지 개발 및 하도급 50% 제한 등 공공 SW 공정 생태계 법제.'
  },
  {
    cat: '공공 클라우드·전자정부',
    stage: 'Stage 2',
    year: '2024',
    authors: '행정안전부 · 과학기술정보통신부 · KISA',
    title: '전자정부법 · 디지털플랫폼정부(DPG) 실현계획 & CSAP 상·중·하 등급제 고시',
    venue: '대한민국 법령 · 한국인터넷진흥원',
    note: '행정정보 공동이용·정보시스템 감리, DPG 허브 아키텍처, 개인정보 미포함 공개데이터 논리적 망분리를 허용한 CSAP 상·중·하 등급제 기준.'
  },
  {
    cat: '양자내성암호 표준',
    stage: 'Stage 3',
    year: '2024',
    authors: 'National Institute of Standards and Technology (NIST)',
    title: 'FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA)',
    venue: 'NIST Post-Quantum Cryptography Standardization',
    note: 'Shor/Grover 양자 위협과 HNDL 공격에 대응하는 세계 최초 PQC 최종 표준 3종 및 CBOM · Hybrid PQC · Crypto-Agility 전환 전략의 공식 원전.'
  },
  {
    cat: 'SRE · 카오스 · 그린IT',
    stage: 'Stage 3~5',
    year: '2024',
    authors: 'Netflix / FinOps Foundation / ISO-IEC',
    title: 'Principles of Chaos Engineering, FinOps Framework & ISO/IEC 21031 (SCI)',
    venue: 'Netflix Engineering / FinOps Foundation / ISO',
    note: '대규모 분산시스템 회복탄력성(Chaos Engineering · Active-Active DR), 클라우드/AI 비용 거버넌스(FinOps), PUE/액침냉각 및 그린 SW 지표(SCI) 핵심 표준.'
  }
];

export const peAdvancedCourse: CoursePlugin = {
  manifest: getCourseManifest('pe-advanced')!,
  modules,
  references,
  LabComponent: PeAdvancedLab
};
