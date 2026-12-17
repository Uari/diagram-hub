import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { DapLab } from './DapLab';
import { dapStage0_1 } from './stage0_1';
import { dapStage2_3 } from './stage2_3';
import { dapStage4_5 } from './stage4_5';
import { dapStage6_7 } from './stage6_7';
import { dapStage8 } from './stage8';

const modules: CourseModule[] = [
  ...dapStage0_1,
  ...dapStage2_3,
  ...dapStage4_5,
  ...dapStage6_7,
  ...dapStage8
];

const references: ReferenceItem[] = [
  {
    cat: '공식 수험서',
    stage: '전 과정',
    year: '2020',
    authors: '한국데이터산업진흥원 (K-DATA)',
    title: '데이터아키텍처 전문가 가이드 (개정판)',
    venue: '한국데이터산업진흥원',
    note: '국가공인 DAP 필기 6과목(전사아키텍처·요건분석·표준화·모델링·DB설계·품질관리)과 실기 모델링/표준화 출제의 공식 원전 바이블.'
  },
  {
    cat: '국제 표준 바이블',
    stage: 'Stage 0, 3, 7',
    year: '2017',
    authors: 'DAMA International',
    title: 'DAMA-DMBOK: Data Management Body of Knowledge (2nd Edition)',
    venue: 'Technics Publications',
    note: '데이터 거버넌스를 중심으로 한 11개 데이터 관리 지식영역, 메타데이터·데이터 리니지·MDM·데이터 품질관리의 글로벌 표준 문헌.'
  },
  {
    cat: 'EA 원전 논문',
    stage: 'Stage 1',
    year: '1987',
    authors: 'John A. Zachman',
    title: 'A Framework for Information Systems Architecture',
    venue: 'IBM Systems Journal, Vol. 26, No. 3',
    note: '6하원칙(What·How·Where·Who·When·Why)과 6개 이해관계자 시각의 6×6 분류 매트릭스로 전사아키텍처(EA)의 시초를 연 원전.'
  },
  {
    cat: 'EA 표준 방법론',
    stage: 'Stage 1',
    year: '2022',
    authors: 'The Open Group',
    title: 'The TOGAF Standard (10th Edition)',
    venue: 'The Open Group Official Standard',
    note: '요구사항 관리를 중심에 두고 Phase A(비전)~H(변경관리)를 반복 순환하는 ADM 아키텍처 개발 방법론과 Gap 분석 공식 표준.'
  },
  {
    cat: '공공 표준 지침',
    stage: 'Stage 1, 3',
    year: '2023',
    authors: '행정안전부',
    title: '범정부 엔터프라이즈 아키텍처(EA) 추진 지침 및 공공기관 DB 표준화 지침',
    venue: '대한민국 행정안전부',
    note: '전자정부법 기반 5대 참조모델(PRM·BRM·SRM·DRM·TRM), EA 성숙도 모델 5단계 및 표준단어·도메인·용어·코드 명명 기준.'
  },
  {
    cat: '데이터 모델링 원전',
    stage: 'Stage 2, 4, 8',
    year: '1990',
    authors: 'Richard Barker',
    title: 'CASE*Method: Entity Relationship Modelling',
    venue: 'Addison-Wesley',
    note: 'Barker 표기법(Softbox, #/* /o, 실선/점선 선택성, UID Bar, 배타적 Arc, 슈퍼/서브타입 내포 표기)을 정립한 데이터 모델링 고전.'
  },
  {
    cat: '관계형 DB 원전 논문',
    stage: 'Stage 4, 5',
    year: '1970',
    authors: 'Edgar F. Codd',
    title: 'A Relational Model of Data for Large Shared Data Banks',
    venue: 'Communications of the ACM, Vol. 13, No. 6',
    note: '관계형 데이터 모델, 함수적 종속성(FD), 이상현상 제거 및 제1·2·3·BCNF 정규화의 수학적 이론을 창시한 원전 논문.'
  },
  {
    cat: '모델링 패턴 명저',
    stage: 'Stage 5, 8',
    year: '2001',
    authors: 'Len Silverston',
    title: 'The Data Model Resource Book, Vol. 1: A Library of Universal Data Models',
    venue: 'Wiley',
    note: 'Party(당사자 역할), 다차원 조직 계층 이력, 주문·배송·계약·청구 등 엔터프라이즈 공통 데이터 모델 패턴의 결정판.'
  },
  {
    cat: '모델링 패턴 고전',
    stage: 'Stage 5, 8',
    year: '1996',
    authors: 'David C. Hay',
    title: 'Data Model Patterns: Conventions of Thought',
    venue: 'Dorset House Publishing',
    note: '제조업 BOM(Bill of Materials) M:N 재귀 해소, 역할명(Role Name), 설비·정비 작업 지시 등 고급 추상화 모델링 패턴 수록.'
  },
  {
    cat: 'DW·이력 설계 바이블',
    stage: 'Stage 5, 6, 7',
    year: '2013',
    authors: 'Ralph Kimball & Margy Ross',
    title: 'The Data Warehouse Toolkit (3rd Edition)',
    venue: 'Wiley',
    note: 'SCD Type 2(선분이력 유효기간 패턴), 스타 스키마, Granularity(세분도) 정의 및 엔터프라이즈 데이터 통합·품질 아키텍처 지침서.'
  }
];

export const dapCourse: CoursePlugin = {
  manifest: getCourseManifest('dap')!,
  modules,
  references,
  LabComponent: DapLab
};
