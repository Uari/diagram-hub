import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { PeBasicLab } from './PeBasicLab';
import { peBasicStage0_1 } from './stage0_1';
import { peBasicStage2_3 } from './stage2_3';
import { peBasicStage4_5 } from './stage4_5';
import { peBasicStage6_7 } from './stage6_7';

const modules: CourseModule[] = [
  ...peBasicStage0_1,
  ...peBasicStage2_3,
  ...peBasicStage4_5,
  ...peBasicStage6_7
];

const references: ReferenceItem[] = [
  {
    cat: '공식 출제기준',
    stage: '전 과정 (Stage 0~7)',
    year: '2023',
    authors: '한국산업인력공단 (Q-Net)',
    title: '국가기술자격 정보관리기술사 출제기준 (2023.01.01 ~ 2026.12.31)',
    venue: '한국산업인력공단 국가기술자격 검정기준',
    note: '정보전략·SW공학·PM/감리·데이터베이스·컴퓨터시스템/알고리즘·네트워크/클라우드·정보보안 6대 공식 출제영역과 1~4교시 논술·2차 구술면접 검정 기준.'
  },
  {
    cat: '국제 EA 표준',
    stage: 'Stage 1-1',
    year: '2022',
    authors: 'The Open Group',
    title: 'The TOGAF Standard, 10th Edition (Architecture Development Method)',
    venue: 'The Open Group Publications',
    note: 'BA·AA·DA·TA 4대 아키텍처 도메인과 요구사항 관리 중심의 ADM 순환 방법론을 정의한 글로벌 전사아키텍처(EA) 표준.'
  },
  {
    cat: 'IT 거버넌스 표준',
    stage: 'Stage 0-3, 1-2',
    year: '2018',
    authors: 'ISACA',
    title: 'COBIT 2019 Framework: Governance and Management Objectives',
    venue: 'ISACA Official Standard',
    note: '거버넌스(EDM 5개)와 매니지먼트(APO·BAI·DSS·MEA 35개) 총 40개 목표 및 11개 설계요소(Design Factors)를 제시하는 글로벌 IT 거버넌스 프레임워크.'
  },
  {
    cat: 'ITSM 국제표준',
    stage: 'Stage 1-2',
    year: '2019',
    authors: 'AXELOS',
    title: 'ITIL Foundation: ITIL 4 Edition (Service Value System)',
    venue: 'TSO (The Stationery Office)',
    note: '서비스 가치 시스템(SVS), 서비스 가치 사슬(SVC), 4차원 모델, 34개 프랙티스(인시던트·문제·변경·CMDB)와 SLA 관리의 국제 사실표준.'
  },
  {
    cat: 'SW 품질 국제표준',
    stage: 'Stage 2-3',
    year: '2023',
    authors: 'ISO / IEC',
    title: 'ISO/IEC 25010:2023 (SQuaRE — Systems and software product quality models)',
    venue: 'International Organization for Standardization',
    note: '기능적합성·성능효율성·호환성·상호작용능력(사용성)·신뢰성·보안성·유지보수성·유연성(이식성) 및 2023년 신설된 안전성(Safety) 9대 품질 특성 표준.'
  },
  {
    cat: '프로젝트 관리 표준',
    stage: 'Stage 3-1, 3-2',
    year: '2021',
    authors: 'Project Management Institute (PMI)',
    title: 'A Guide to the Project Management Body of Knowledge (PMBOK Guide, 7th Edition)',
    venue: 'Project Management Institute',
    note: '가치 전달 시스템(Value Delivery System), 12대 관리 원리, 8대 성과영역, 테일러링(Tailoring) 및 일정(CPM/PERT/CCM)·원가(EVM) 관리 표준.'
  },
  {
    cat: 'DB 회복 원전논문',
    stage: 'Stage 4-2',
    year: '1992',
    authors: 'C. Mohan, D. Haderle, B. Lindsay, H. Pirahesh, P. Schwarz',
    title: 'ARIES: A Transaction Recovery Method Supporting Fine-Granularity Locking and Partial Rollbacks Using Write-Ahead Logging',
    venue: 'ACM Transactions on Database Systems (TODS), Vol. 17, No. 1',
    note: 'Steal/No-Force 버퍼 정책, WAL 선행로그, Repeating History(역사 재연), CLR 보상로그 기반 Analysis→Redo→Undo 3단계 회복의 불멸의 원전 논문.'
  },
  {
    cat: '분산 DB 원전논문',
    stage: 'Stage 4-1',
    year: '2012',
    authors: 'Eric Brewer / Daniel Abadi',
    title: 'CAP Twelve Years Later & Consistency Tradeoffs in Modern Distributed Database System Design (PACELC)',
    venue: 'IEEE Computer, Vol. 45, No. 2',
    note: '네트워크 분할 시 일관성(C) vs 가용성(A)의 CAP 정리와, 정상 상태(Else)의 지연시간(L) vs 일관성(C)까지 확장한 PACELC 분류 기준.'
  },
  {
    cat: '분산 합의 원전논문',
    stage: 'Stage 6-2, 6-3',
    year: '2014',
    authors: 'Diego Ongaro, John Ousterhout',
    title: 'In Search of an Understandable Consensus Algorithm (Raft)',
    venue: 'USENIX Annual Technical Conference (USENIX ATC \'14)',
    note: '리더 선출(Term), 과반수(2f+1) 쿼럼 로그 복제, 안전성 분리를 통해 Paxos의 난해함을 극복하고 Kubernetes(etcd) 등 현대 분산 시스템 표준이 된 합의 알고리즘.'
  },
  {
    cat: '국내 보안 인증기준',
    stage: 'Stage 7-4',
    year: '2023',
    authors: '과학기술정보통신부 · 개인정보보호위원회 · KISA',
    title: '정보보호 및 개인정보보호 관리체계(ISMS-P) 인증기준 안내서',
    venue: '한국인터넷진흥원 (KISA)',
    note: '관리체계 수립·운영(16개), 보호대책 요구사항(64개), 개인정보 처리단계별 요구사항(21개) 총 101개 기준과 위험관리·PDCA·침해/재해복구 통제 원전.'
  }
];

export const peBasicCourse: CoursePlugin = {
  manifest: getCourseManifest('pe-basic')!,
  modules,
  references,
  LabComponent: PeBasicLab
};
