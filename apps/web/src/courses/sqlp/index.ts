import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { SqlpLab } from './SqlpLab';
import { sqlpStage0_1 } from './stage0_1';
import { sqlpStage2_3 } from './stage2_3';
import { sqlpStage4_5 } from './stage4_5';
import { sqlpStage6_7 } from './stage6_7';
import { sqlpStage8_9 } from './stage8_9';

const modules: CourseModule[] = [
  ...sqlpStage0_1,
  ...sqlpStage2_3,
  ...sqlpStage4_5,
  ...sqlpStage6_7,
  ...sqlpStage8_9
];

const references: ReferenceItem[] = [
  {
    cat: '공식 수험서',
    stage: '전 과정',
    year: '2020',
    authors: '한국데이터산업진흥원 (K-DATA)',
    title: '국가공인 SQL 전문가 가이드 (개정판)',
    venue: '한국데이터산업진흥원',
    note: 'SQLP 국가공인 자격시험의 1과목(데이터 모델링)·2과목(SQL 기본/활용)·3과목(SQL 고급 활용 및 튜닝) 공식 출제 원전 교재.'
  },
  {
    cat: '공식 문제집',
    stage: 'Stage 1~9',
    year: '2024',
    authors: '한국데이터산업진흥원 (K-DATA)',
    title: 'SQL 자격검정 실전문제 (개정판 · 일명 노랭이)',
    venue: '한국데이터산업진흥원',
    note: '실제 SQLD·SQLP 필기 객관식과 실기 2문항의 출제 유형·선지 패턴을 완벽히 반영한 K-DATA 공식 실전문제집.'
  },
  {
    cat: '국내 튜닝 바이블',
    stage: 'Stage 0, 3~8',
    year: '2018',
    authors: '조시형',
    title: '친절한 SQL 튜닝',
    venue: '디비안 (DBian)',
    note: 'B-Tree 인덱스, 클러스터링 팩터, NL/Merge/Hash 조인, 소트 튜닝, 대량 DML, Lock/MVCC를 가장 명쾌하게 풀어낸 SQLP 합격 필수 바이블.'
  },
  {
    cat: '공식 매뉴얼',
    stage: 'Stage 0, 3~6',
    year: '2024',
    authors: 'Oracle Corporation',
    title: 'Oracle Database SQL Tuning Guide (19c / 23ai)',
    venue: 'Oracle Official Documentation',
    note: 'SQL 처리 아키텍처, CBO 비용 모델, 히스토그램, 바인드 변수 피킹(ACS), DBMS_XPLAN 및 옵티마이저 힌트 공식 레퍼런스.'
  },
  {
    cat: '공식 매뉴얼',
    stage: 'Stage 7',
    year: '2024',
    authors: 'Oracle Corporation',
    title: 'Oracle Database VLDB and Partitioning Guide',
    venue: 'Oracle Official Documentation',
    note: 'Range·List·Hash·Composite 파티셔닝, 정적/동적 프루닝, Local/Global 인덱스, 병렬 처리(PQ)와 Partition-Wise Join 공식 명세.'
  },
  {
    cat: '공식 매뉴얼',
    stage: 'Stage 0, 8',
    year: '2024',
    authors: 'Oracle Corporation',
    title: 'Oracle Database Concepts — Data Concurrency and Consistency',
    venue: 'Oracle Official Documentation',
    note: 'SGA/PGA 메모리 구조, TX/TM Lock, MVCC(SCN 기반 CR 블록), Undo/Redo(WAL) 및 ANSI 격리 수준 구현 원리 공식 문서.'
  },
  {
    cat: '해외 고전 명저',
    stage: 'Stage 5',
    year: '2005',
    authors: 'Jonathan Lewis',
    title: 'Cost-Based Oracle Fundamentals',
    venue: 'Apress',
    note: 'CBO 옵티마이저의 선택도·카디널리티 계산식, 클러스터링 팩터, 히스토그램, 조인 비용 수식을 깊이 있게 해부한 세계적 고전.'
  },
  {
    cat: '해외 실전서',
    stage: 'Stage 3, 6',
    year: '2012',
    authors: 'Markus Winand',
    title: 'SQL Performance Explained',
    venue: 'Markus Winand Publishing',
    note: 'B-Tree 인덱스 결합 순서, LIKE/함수 함정, 소트 생략, Keyset(No-Offset) 페이징을 전 DBMS 공통 원리로 정리한 실전서.'
  },
  {
    cat: '기초 원전 논문',
    stage: 'Stage 1',
    year: '1970',
    authors: 'Edgar F. Codd',
    title: 'A Relational Model of Data for Large Shared Data Banks',
    venue: 'Communications of the ACM, Vol. 13, No. 6',
    note: '관계형 데이터베이스(RDBMS), 함수적 종속성, 정규화(1NF~BCNF)와 선언적 질의 언어의 수학적 토대를 세운 원전 논문.'
  },
  {
    cat: '국제 표준',
    stage: 'Stage 2, 8',
    year: '1992',
    authors: 'ANSI / ISO',
    title: 'ISO/IEC 9075 (SQL-92 & SQL:2003 Window Functions)',
    venue: 'International Organization for Standardization',
    note: 'ANSI 표준 JOIN, 3치 논리(NULL), 4단계 트랜잭션 격리 수준(Dirty/Non-Repeatable/Phantom) 및 윈도우 함수 표준 명세.'
  }
];

export const sqlpCourse: CoursePlugin = {
  manifest: getCourseManifest('sqlp')!,
  modules,
  references,
  LabComponent: SqlpLab
};
