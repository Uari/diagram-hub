import type { CourseModule, ReferenceItem } from '@diagram-hub/shared';
import type { CoursePlugin } from '../types';
import { getCourseManifest } from '../registry';
import { NetworkLab } from './NetworkLab';
import { networkStage0_1 } from './stage0_1';
import { networkStage2_3 } from './stage2_3';
import { networkStage4_5 } from './stage4_5';
import { networkStage6_7 } from './stage6_7';

const modules: CourseModule[] = [
  ...networkStage0_1,
  ...networkStage2_3,
  ...networkStage4_5,
  ...networkStage6_7
];

const references: ReferenceItem[] = [
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 4',
    year: '1987',
    authors: 'P. Mockapetris (IETF)',
    title: 'RFC 1035: Domain Names — Implementation and Specification',
    venue: 'IETF Internet Standard',
    note: '전 세계 계층형 DNS(Root → TLD → 권한 서버), 리소스 레코드(A/CNAME/MX/TXT), TTL 캐싱의 근간 표준.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 2',
    year: '2006',
    authors: 'Y. Rekhter, T. Li, S. Hares (IETF)',
    title: 'RFC 4271: A Border Gateway Protocol 4 (BGP-4)',
    venue: 'IETF Draft Standard',
    note: '전 세계 자율 시스템(AS) 간 IP 프리픽스 경로 광고와 정책 라우팅을 지배하는 인터넷 척추 프로토콜.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 2',
    year: '2006',
    authors: 'V. Fuller, T. Li (IETF)',
    title: 'RFC 4632: Classless Inter-domain Routing (CIDR)',
    venue: 'IETF Best Current Practice',
    note: '고정 A/B/C 클래스를 대체해 가변 프리픽스(`/n`)와 최장 프리픽스 일치(LPM) 라우팅을 정립한 표준.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 2',
    year: '2017',
    authors: 'S. Deering, R. Hinden (IETF)',
    title: 'RFC 8200: Internet Protocol, Version 6 (IPv6) Specification',
    venue: 'IETF Internet Standard',
    note: '128비트 주소 공간, 40B 고정 헤더, 송신자 PMTUD로 IPv4 고갈과 라우터 부하를 해결한 차세대 IP.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 5',
    year: '2018',
    authors: 'E. Rescorla (IETF)',
    title: 'RFC 8446: The Transport Layer Security (TLS) Protocol Version 1.3',
    venue: 'IETF Standards Track',
    note: '1-RTT 핸드셰이크, 취약 암호 퇴출, 완전 순방향 비밀성(PFS) 강제를 표준화한 현대 HTTPS 핵심 명세.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 5',
    year: '2019',
    authors: 'R. Barnes, J. Hoffman-Andrews et al. (IETF)',
    title: 'RFC 8555: Automatic Certificate Management Environment (ACME)',
    venue: 'IETF Standards Track',
    note: 'Let\'s Encrypt와 Caddy/Certbot이 도메인 소유권을 자동 검증해 90일 무료 SSL 인증서를 무중단 갱신하는 프로토콜.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 4',
    year: '2021',
    authors: 'J. Iyengar, M. Thomson (IETF)',
    title: 'RFC 9000: QUIC — A UDP-Based Multiplexed and Secure Transport',
    venue: 'IETF Standards Track',
    note: 'UDP 위에서 1-RTT/0-RTT 통합 암호화, 독립 스트림, Connection ID 모바일 마이그레이션을 구현한 전송 표준.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 4',
    year: '2022',
    authors: 'R. Fielding, M. Nottingham, J. Reschke (IETF)',
    title: 'RFC 9110: HTTP Semantics & RFC 9111: HTTP Caching',
    venue: 'IETF Internet Standard',
    note: 'HTTP 메서드(안전성·멱등성), 상태코드, Cache-Control과 ETag 재검증 규칙을 통합 정리한 최신 표준.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 4',
    year: '2022',
    authors: 'M. Bishop (IETF)',
    title: 'RFC 9114: HTTP/3 (및 RFC 9113: HTTP/2)',
    venue: 'IETF Standards Track',
    note: '단일 TCP 멀티플렉싱(HTTP/2)에서 QUIC 독립 스트림 기반 HTTP/3로 이어지는 현대 웹 프로토콜 진화.'
  },
  {
    cat: '국제 표준 (RFC)',
    stage: 'Stage 3',
    year: '2022',
    authors: 'W. Eddy (IETF)',
    title: 'RFC 9293: Transmission Control Protocol (TCP)',
    venue: 'IETF Standards Track',
    note: '3-Way/4-Way Handshake, TIME_WAIT 상태 머신, 슬라이딩 윈도우 흐름 제어의 최신 통합 TCP 표준.'
  },
  {
    cat: '핵심 논문',
    stage: 'Stage 3',
    year: '2016',
    authors: 'Neal Cardwell, Yuchung Cheng, C. Stephen Gunn, Soheil Hassas Yeganeh, Van Jacobson',
    title: 'BBR: Congestion-Based Congestion Control',
    venue: 'ACM Queue Vol. 14 No. 5',
    note: '패킷 유실 대신 병목 대역폭(BtlBw)과 최소 RTT(RTprop)를 직접 추정해 버퍼블로트와 무선 유실 급락을 깬 구글 BBR 원전 논문.'
  },
  {
    cat: '핵심 논문',
    stage: 'Stage 5',
    year: '2017',
    authors: 'Jason A. Donenfeld',
    title: 'WireGuard: Next Generation Kernel Network Tunnel',
    venue: 'NDSS Symposium 2017',
    note: '4,000줄 초경량 코드와 Noise 암호 프로토콜로 리눅스 커널에 편입된 차세대 UDP VPN 아키텍처 논문.'
  },
  {
    cat: '해외 교과서',
    stage: '전 과정',
    year: '2025',
    authors: 'James F. Kurose & Keith W. Ross',
    title: 'Computer Networking: A Top-Down Approach (9th ed.)',
    venue: 'Pearson',
    note: '애플리케이션(L7)에서 물리(L1)로 내려가며 인터넷 원리를 가장 명쾌하게 설명하는 전 세계 1위 네트워크 바이블.'
  },
  {
    cat: '국내 필독서',
    stage: 'Stage 0~4',
    year: '2024',
    authors: '강민철',
    title: '혼자 공부하는 네트워크',
    venue: '한빛미디어',
    note: '초보자 눈높이 그림과 비유로 이더넷·IP·TCP·HTTP·네트워크 장비 동작을 친절하게 풀어낸 최신 국내 입문서.'
  },
  {
    cat: '국내 필독서',
    stage: 'Stage 4~5',
    year: '2015',
    authors: '우에노 센 (역: 이병억)',
    title: '그림으로 배우는 HTTP & Network Basic',
    venue: '영진닷컴',
    note: 'HTTP 메시지·상태코드·쿠키·HTTPS·웹 보안(XSS/CSRF)을 풍부한 도해로 정리한 웹 개발자 필독서.'
  },
  {
    cat: '국내 필독서',
    stage: 'Stage 0~7',
    year: '2015',
    authors: '츠토무 도네 (역: 이도희)',
    title: '성공과 실패를 결정하는 1%의 네트워크 원리 (개정판)',
    venue: '성안당',
    note: '브라우저에 URL을 입력한 순간부터 OS 소켓·랜카드·라우터·방화벽·웹서버까지 패킷 여정을 따라가는 명저.'
  }
];

export const networkCourse: CoursePlugin = {
  manifest: getCourseManifest('network')!,
  modules,
  references,
  LabComponent: NetworkLab
};
