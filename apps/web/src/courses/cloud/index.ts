import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { CloudLab } from './CloudLab';
import { cloudStage0_1 } from './stage0_1';
import { cloudStage2_3 } from './stage2_3';
import { cloudStage4_5 } from './stage4_5';
import { cloudStage6_7 } from './stage6_7';

const modules: CourseModule[] = [
  ...cloudStage0_1,
  ...cloudStage2_3,
  ...cloudStage4_5,
  ...cloudStage6_7
];

const references: ReferenceItem[] = [
  {
    cat: '핵심 논문',
    stage: 'Stage 4',
    year: '2016',
    authors: 'Brendan Burns, Brian Grant, David Oppenheimer, Eric Brewer & John Wilkes (Google)',
    title: 'Borg, Omega, and Kubernetes',
    venue: 'ACM Queue / Communications of the ACM (Vol. 59, No. 5)',
    note: '구글의 15년 대규모 컨테이너 오케스트레이션 진화사와 Kubernetes 선언형 제어 루프·API 설계 철학을 담은 필독 논문.',
    url: 'https://queue.acm.org/detail.cfm?id=2898444'
  },
  {
    cat: '국제 표준',
    stage: 'Stage 1',
    year: '2020',
    authors: 'Scott Rose, Oliver Borchert, Stu Mitchell & Sean Connelly (NIST)',
    title: 'NIST SP 800-207: Zero Trust Architecture',
    venue: 'National Institute of Standards and Technology (2020.08)',
    note: '경계 기반 보안의 한계를 넘어 매 요청 명시적 검증(PE/PA/PEP)·최소 권한·침해 가정을 정립한 제로 트러스트 국제 표준.',
    url: 'https://csrc.nist.gov/publications/detail/sp/800-207/final'
  },
  {
    cat: '설계 표준',
    stage: 'Stage 0',
    year: '2011',
    authors: 'Adam Wiggins',
    title: 'The Twelve-Factor App',
    venue: '12factor.net',
    note: '코드베이스·환경변수 설정 분리·무상태 프로세스·처분 가능성(Disposability)·stdout 로그 스트림 등 클라우드 네이티브 앱의 교과서 12원칙.',
    url: 'https://12factor.net/'
  },
  {
    cat: 'SRE 필독서',
    stage: 'Stage 5 & 7',
    year: '2016 / 2018',
    authors: 'Betsy Beyer, Chris Jones, Jennifer Petoff & Niall Richard Murphy (Google)',
    title: '사이트 신뢰성 엔지니어링 (Site Reliability Engineering: How Google Runs Production Systems)',
    venue: "O'Reilly Media (2016) / 한국어판 제이펍 (2018)",
    note: 'SLI·SLO·SLA, Error Budget, Four Golden Signals, 장애 대응 지휘 체계, Blameless Postmortem의 글로벌 표준 바이블.',
    url: 'https://sre.google/sre-book/table-of-contents/'
  },
  {
    cat: 'SRE 실전서',
    stage: 'Stage 7',
    year: '2018',
    authors: 'Betsy Beyer, Niall Richard Murphy, David K. Rensin, Kent Kawahara & Stephen Thorne',
    title: 'The Site Reliability Workbook: Practical Ways to Implement SRE',
    venue: "O'Reilly Media (Free Online)",
    note: 'Multi-Window Burn Rate SLO 알람 공식과 Error Budget 정책 운영을 코드·수식으로 풀어낸 SRE 실무 가이드.',
    url: 'https://sre.google/workbook/table-of-contents/'
  },
  {
    cat: '분산 시스템 바이블',
    stage: 'Stage 2 & 5',
    year: '2017',
    authors: 'Martin Kleppmann',
    title: 'Designing Data-Intensive Applications (데이터 중심 애플리케이션 설계)',
    venue: "O'Reilly Media (2017) / 한국어판 위키북스",
    note: '복제(Sync/Async), 샤딩(Partitioning), 트랜잭션, 분산 합의, 이벤트 스트림과 메시지 브로커의 원리를 명쾌하게 해부한 명저.'
  },
  {
    cat: '국내 실전서',
    stage: 'Stage 3 & 4',
    year: '2021',
    authors: '조훈, 심근우, 문성주',
    title: '컨테이너 인프라 환경 구축을 위한 쿠버네티스/도커',
    venue: '길벗 (2021)',
    note: 'Docker 컨테이너 격리·멀티스테이지 빌드부터 Kubernetes 아키텍처·네트워킹·CI/CD·모니터링까지 국내 실무 관점으로 체계화한 입문~실전서.'
  },
  {
    cat: '국내/글로벌 설계서',
    stage: 'Stage 0, 2 & 5',
    year: '2021',
    authors: '알렉스 쉬 (Alex Xu)',
    title: '가상 면접 사례로 배우는 대규모 시스템 설계 기초',
    venue: '인사이트 (2021)',
    note: '단일 서버에서 수평 확장·CDN·Redis 캐시·Read Replica·샤딩·메시지 큐로 진화하는 대규모 클라우드 아키텍처 입문 필독서.'
  },
  {
    cat: '핵심 논문',
    stage: 'Stage 5',
    year: '2011',
    authors: 'Jay Kreps, Neha Narkhede & Jun Rao (LinkedIn)',
    title: 'Kafka: a Distributed Messaging System for Log Processing',
    venue: 'NetDB Workshop (2011)',
    note: '분산 커밋 로그(Append-only Partition), Consumer Group 오프셋, Zero-copy 기반 초고성능 이벤트 스트리밍 아키텍처 원논문.'
  },
  {
    cat: '복원력·신뢰성',
    stage: 'Stage 5',
    year: '2015 / 2018',
    authors: 'Marc Brooker (AWS Builders Library) / Michael T. Nygard',
    title: 'Timeouts, Retries, and Backoff with Jitter & Release It! (2nd ed.)',
    venue: 'AWS Architecture Blog (2015) / Pragmatic Bookshelf (2018)',
    note: 'Retry Storm을 막는 Full Jitter 수학적 증명과 Circuit Breaker · Bulkhead · Graceful Degradation 안정성 패턴 정립.'
  },
  {
    cat: 'IaC & CI/CD',
    stage: 'Stage 6',
    year: '2018 / 2022',
    authors: 'Nicole Forsgren, Jez Humble & Gene Kim / Yevgeniy Brikman',
    title: 'Accelerate (DORA 4 Metrics) & Terraform: Up & Running (3rd ed.)',
    venue: "IT Revolution (2018) / O'Reilly Media (2022)",
    note: '고성과 DevOps 팀의 4대 배포 지표(DORA)와 Remote State Lock · 모듈화 · Drift 방지 IaC 실전 아키텍처.'
  },
  {
    cat: '관측성 & FinOps',
    stage: 'Stage 7',
    year: '2022 / 2024',
    authors: 'Charity Majors et al. / CNCF OpenTelemetry / FinOps Foundation',
    title: 'Observability Engineering & OpenTelemetry / FinOps Framework',
    venue: "O'Reilly Media (2022) / Linux Foundation CNCF",
    note: 'OpenTelemetry(OTLP) 벤더 중립 계측, Trace-Log-Metric 상관 분석, 그리고 Inform-Optimize-Operate 클라우드 비용 거버넌스 표준.'
  }
];

export const cloudCourse: CoursePlugin = {
  manifest: getCourseManifest('cloud')!,
  modules,
  references,
  LabComponent: CloudLab
};
