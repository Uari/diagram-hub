import type { CourseModule } from '@diagram-hub/shared';

export const cloudStage2_3: CourseModule[] = [
  {
    id: 'cld-m2',
    code: 'Stage 2',
    title: '컴퓨팅 · 스토리지 · 데이터베이스 인프라',
    color: '#0284c7',
    lessons: [
      {
        id: 'cld-2-1-vm-arm',
        unit: '2-1',
        title: '클라우드 VM(EC2 / OCI Compute) · ARM64 vs x86 · 스냅샷 백업',
        subtitle: '같은 예산으로 성능을 40% 더 뽑는 ARM64 선택법과 증분 스냅샷으로 1분 만에 서버를 살리는 법',
        tags: [
          { text: '컴퓨팅', tone: 'blue' },
          { text: 'ARM64', tone: 'mint' }
        ],
        goals: [
          '인스턴스 패밀리(범용·컴퓨팅·메모리·GPU)와 과금 모델(On-Demand · Reserved · Spot) 구분',
          'x86_64 대비 ARM64(Graviton / Ampere)의 가격 대비 성능 우위와 멀티아키텍처 빌드 주의점 파악',
          '증분 스냅샷(Incremental Snapshot)이 스토리지 비용을 줄이면서 빠른 복구를 제공하는 원리 이해'
        ],
        legend: [
          { kind: 'data', label: '인스턴스 워크로드 / 원본 블록' },
          { kind: 'ok', label: 'ARM64 고효율 · 증분 스냅샷' },
          { kind: 'warn', label: '아키텍처 불일치 / Spot 중단' }
        ],
        steps: [
          {
            short: 'ARM64 vs x86 & 과금 3형제',
            badge: 'COMPUTE',
            badgeTone: 'blue',
            title: '웹 API·컨테이너 서버라면 ARM64(Graviton/Ampere)로 바꾸기만 해도 비용이 20~40% 줄어듭니다',
            body: '<p>클라우드 가상머신(EC2 · OCI Compute · GCE)을 고를 때는 <b>워크로드 성격</b>(범용 t/m, CPU 집중 c, 메모리 집중 r)과 <b>CPU 아키텍처</b>를 함께 결정합니다. 최근 AWS Graviton, Oracle Ampere Altra 같은 <span class="term">ARM64</span> 프로세서는 전력 효율이 뛰어나 동일 가격 대비 성능이 x86_64보다 20~40% 높습니다.</p><p>과금 방식도 상시 가동 베이스라인은 <b>Reserved/Savings Plan(최대 60% 할인)</b>, 중단돼도 재시도할 수 있는 배치는 <b>Spot(최대 90% 할인)</b>, 예측 불가 급증분만 <b>On-Demand</b>로 섞어 쓰는 것이 정석입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '흔한 실수: Mac(ARM64)이나 x86에서 빌드한 이미지를 다른 CPU 서버에 배포',
              text: 'x86_64용 Docker 이미지를 ARM64 VM에 올리면 exec format error가 나며 실행되지 않습니다. Docker Buildx로 --platform linux/amd64,linux/arm64 멀티아키텍처 이미지를 빌드하세요.'
            },
            changes: [
              { type: 'mod', text: '웹/API 워크로드를 x86_64에서 ARM64로 전환해 가성비 최대 40% 향상' },
              { type: 'add', text: 'Reserved(기본 용량) + On-Demand(급증) + Spot(배치) 혼합 과금 적용' }
            ],
            paper: '<b>참고 기술문서:</b> AWS Graviton Technical Guide &amp; OCI Ampere A1 Compute Architecture',
            hud: [
              { label: 'ARM64 가성비', value: '+20 ~ 40% 향상', level: 'good' },
              { label: 'Spot 할인율', value: '최대 70~90% 절감', level: 'good' },
              { label: '주의사항', value: 'CPU 아키텍처 일치 필수', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'x86',
                  x: 26,
                  y: 65,
                  w: 235,
                  h: 290,
                  tone: 'sand',
                  title: 'x86_64 (Intel / AMD)',
                  sub: '레거시 바이너리 호환 100%',
                  badge: 'STANDARD',
                  badgeTone: 'amber',
                  lines: [
                    '• 오래된 C/C++ 라이브러리 강점',
                    '• 윈도우 서버 · 특정 상용 SW',
                    '• vCPU 단가가 ARM 대비 높음'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '호환성', value: 98, color: '#3b82f6' },
                      { label: '가성비', value: 65, color: '#f59e0b' }
                    ]
                  }
                },
                {
                  id: 'arm',
                  x: 294,
                  y: 65,
                  w: 235,
                  h: 290,
                  tone: 'green',
                  pulse: true,
                  title: 'ARM64 (Graviton / Ampere)',
                  sub: 'Node · Go · Python · Java 최적',
                  badge: 'BEST VALUE',
                  badgeTone: 'green',
                  lines: [
                    '• 동일 비용 대비 성능 +20~40%',
                    '• OCI Always Free 4 OCPU/24GB',
                    '• Docker 멀티아키텍처 빌드 권장'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '호환성', value: 88, color: '#3b82f6' },
                      { label: '가성비', value: 96, color: '#10b981' }
                    ]
                  }
                },
                {
                  id: 'bill',
                  x: 562,
                  y: 65,
                  w: 232,
                  h: 290,
                  tone: 'blue',
                  title: '과금 믹스 전략',
                  sub: '워크로드별 최적 요금제',
                  badge: 'FINOPS MIX',
                  badgeTone: 'blue',
                  lines: [
                    '• Base(상시): Reserved (-50%)',
                    '• Burst(급증): On-Demand (100%)',
                    '• Batch/AI학습: Spot (-80%)',
                    '• Spot은 2분 전 회수 통지 대응'
                  ]
                }
              ],
              wires: [
                { id: 'vm1', d: 'M 261 210 L 294 210', style: 'ok' },
                { id: 'vm2', d: 'M 529 210 L 562 210', style: 'normal' }
              ],
              packets: [
                { wire: 'vm1', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'vm2', kind: 'data', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '증분 스냅샷(Incremental Snapshot)',
            badge: 'BACKUP & AMI',
            badgeTone: 'green',
            title: '스냅샷은 매번 디스크 전체를 복사하지 않고, 바뀐 블록(Delta)만 저장해 빠르고 저렴합니다',
            body: '<p>서버 디스크(EBS / Block Volume)의 <span class="term">스냅샷(Snapshot)</span>은 특정 시점의 디스크 상태를 S3 같은 내구성 높은 객체 스토리지에 백업하는 기능입니다.</p><p>첫 번째 스냅샷만 사용 중인 전체 블록을 저장하고, 2회차부터는 <b>직전 스냅샷 이후 변경된 블록만 저장하는 증분(Incremental) 방식</b>으로 동작합니다. 중간 스냅샷을 삭제해도 필요한 블록은 다음 스냅샷으로 자동 인계되어 복원이 안전합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '초보자 비유: 게임 세이브 파일과 변경 기록',
              text: '1일차 세이브에 전체 맵(10GB)을 저장했다면, 2일차에는 퀘스트로 바뀐 아이템 정보(0.4GB)만 기록합니다. 저장 공간은 아끼면서 어느 시점으로든 즉시 타임머신 복구가 가능합니다.'
            },
            changes: [
              { type: 'add', text: '변경 블록(Delta)만 S3에 증분 백업해 저장 비용 및 백업 시간 절감' },
              { type: 'add', text: '스냅샷으로 AMI/커스텀 이미지를 생성해 타 AZ·타 리전으로 즉시 복제' }
            ],
            paper: '<b>참고 문서:</b> AWS EBS Snapshots Architecture — Incremental Block Storage Backup',
            hud: [
              { label: '1차 스냅샷', value: '사용 블록 전체 (10 GB)', level: 'neutral' },
              { label: '2~3차 스냅샷', value: '변경분만 (+0.5 GB)', level: 'good' },
              { label: '복구 속도', value: '새 볼륨 즉시 생성', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'vol',
                  x: 24,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'blue',
                  pulse: true,
                  title: '운영 VM 디스크',
                  sub: 'Block Volume (100GB 할당)',
                  badge: 'LIVE DISK',
                  badgeTone: 'blue',
                  lines: ['• 실제 데이터 10GB 사용', '• 매일 0.5GB씩 데이터 변경', '• 자동 수명주기 정책(DLM)']
                },
                {
                  id: 's1',
                  x: 280,
                  y: 44,
                  w: 225,
                  h: 98,
                  tone: 'sand',
                  title: 'Day 1 Snapshot (최초)',
                  sub: '블록 A · B · C 저장 (10 GB)',
                  badge: 'FULL BASE',
                  badgeTone: 'amber'
                },
                {
                  id: 's2',
                  x: 280,
                  y: 166,
                  w: 225,
                  h: 98,
                  tone: 'green',
                  pulse: true,
                  title: 'Day 2 Snapshot (증분)',
                  sub: '변경된 블록 B2만 저장 (+0.4 GB)',
                  badge: 'DELTA ONLY',
                  badgeTone: 'green'
                },
                {
                  id: 's3',
                  x: 280,
                  y: 288,
                  w: 225,
                  h: 98,
                  tone: 'green',
                  pulse: true,
                  title: 'Day 3 Snapshot (증분)',
                  sub: '신규 블록 D만 저장 (+0.5 GB)',
                  badge: 'DELTA ONLY',
                  badgeTone: 'green'
                },
                {
                  id: 'rec',
                  x: 575,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'violet',
                  title: '타 AZ / 리전 즉시 복원',
                  sub: 'A + B2 + C + D 자동 조립',
                  badge: 'FAST RESTORE',
                  badgeTone: 'violet',
                  lines: ['• 어떤 시점으로도 독립 복구', '• 골든 AMI 생성 후 오토스케일', '• 랜섬웨어 대비 불변 백업']
                }
              ],
              wires: [
                { id: 'sn1', d: 'M 219 165 C 250 165 250 93 280 93', style: 'normal' },
                { id: 'sn2', d: 'M 219 210 L 280 210', style: 'ok' },
                { id: 'sn3', d: 'M 219 255 C 250 255 250 337 280 337', style: 'ok' },
                { id: 'sn4', d: 'M 505 215 L 575 215', style: 'ok', label: '조립 복원', labelX: 540, labelY: 198 }
              ],
              packets: [
                { wire: 'sn1', kind: 'data', count: 2, speed: 0.36 },
                { wire: 'sn2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sn3', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'sn4', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-2-2-storage',
        unit: '2-2',
        title: '스토리지 3총사: 블록(EBS) · 파일(NFS/EFS) · 객체 스토리지(S3)',
        subtitle: 'DB 디스크, 공유 폴더, 무제한 이미지 저장소에 각각 어떤 스토리지를 골라야 하는가',
        tags: [
          { text: 'EBS/EFS/S3', tone: 'blue' },
          { text: '스토리지', tone: 'mint' }
        ],
        goals: [
          '블록 스토리지(저지연 1:1 장착), 파일 스토리지(다중 서버 POSIX 공유), 객체 스토리지(HTTP API 무제한)의 구조 차이 이해',
          'S3의 11 nines(99.999999999%) 내구성과 스토리지 티어(Standard · IA · Glacier) 비용 최적화 파악',
          '클라이언트가 앱 서버를 거치지 않고 S3에 직접 업로드하는 Presigned URL 패턴 이해'
        ],
        legend: [
          { kind: 'data', label: '직접 I/O / POSIX 마운트' },
          { kind: 'ok', label: 'S3 HTTP 직결 (Presigned URL)' },
          { kind: 'signal', label: '서명 URL 발급 제어' }
        ],
        steps: [
          {
            short: '블록 vs 파일 vs 객체 3종 비교',
            badge: 'STORAGE TRIO',
            badgeTone: 'blue',
            title: 'DB에는 블록(EBS), 여러 서버 공유 폴더엔 파일(EFS), 이미지·백업엔 객체(S3)가 정답입니다',
            body: '<p>클라우드 스토리지는 데이터를 다루는 방식에 따라 3가지로 나뉩니다. <span class="term">블록 스토리지(EBS)</span>는 서버에 꽂는 초고속 SSD로, OS 부팅 디스크와 DB처럼 <b>1ms 미만의 랜덤 읽기/쓰기(IOPS)</b>가 필요한 곳에 씁니다.</p><p><span class="term">파일 스토리지(EFS/NFS)</span>는 여러 서버가 동시에 마운트하는 공유 폴더입니다. <span class="term">객체 스토리지(S3/R2)</span>는 파일 시스템 대신 HTTP API로 Key-Value 객체와 메타데이터를 저장하며, 용량 무제한·11 nines 내구성·압도적 저비용으로 정적 파일·백업·데이터 레이크의 표준입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 내 노트북 SSD vs 사내 공용 NAS vs 발렛 파킹 창고',
              text: '블록(EBS)은 내 PC에 직접 꽂은 외장 SSD(제일 빠르지만 한 번에 한 컴퓨터만), 파일(EFS)은 팀원 모두가 동시에 여는 사내 공용 드라이브, 객체(S3)는 번호표(URL/Key)만 주면 무한대 짐을 맡아주는 대형 물류창고입니다.'
            },
            changes: [
              { type: 'add', text: '워크로드 특성(IOPS · 동시 공유 · 대용량 비용)에 따른 스토리지 분리 배치' },
              { type: 'mod', text: 'S3 수명주기 정책으로 30일 지난 로그를 IA/Glacier로 자동 이관(비용 -80%)' }
            ],
            paper: '<b>참고 문서:</b> AWS S3 Architecture (11 Nines Durability) &amp; Kleppmann DDIA Storage Engines',
            hud: [
              { label: 'Block (EBS)', value: '최저 지연 · DB/OS 전용', level: 'good' },
              { label: 'File (EFS)', value: '다중 서버 동시 마운트', level: 'neutral' },
              { label: 'Object (S3)', value: '무제한 · 내구성 99.999999999%', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'blk',
                  x: 24,
                  y: 62,
                  w: 240,
                  h: 300,
                  tone: 'blue',
                  title: 'Block Storage (EBS)',
                  sub: '고정 크기 블록 · 1:1 VM 부착',
                  badge: '< 1 ms IOPS',
                  badgeTone: 'blue',
                  lines: [
                    '• 용도: OS 루트 디스크, RDBMS',
                    '• 특징: 파일 일부 바이트 수정 가능',
                    '• 제약: 같은 AZ 내 1대 VM 연결 기본',
                    '• 성능: GP3/IO2로 IOPS 독립 지정'
                  ]
                },
                {
                  id: 'file',
                  x: 290,
                  y: 62,
                  w: 240,
                  h: 300,
                  tone: 'amber',
                  title: 'File Storage (EFS / NFS)',
                  sub: '계층형 디렉터리 · N:1 동시 마운트',
                  badge: 'SHARED POSIX',
                  badgeTone: 'amber',
                  lines: [
                    '• 용도: CMS 공유 미디어, 레거시 앱',
                    '• 특징: 여러 AZ 서버가 동시 읽기/쓰기',
                    '• 단점: 블록보다 지연 높고 단가 비쌈',
                    '• 파일 잠금(File Lock) 지원'
                  ]
                },
                {
                  id: 'obj',
                  x: 556,
                  y: 62,
                  w: 240,
                  h: 300,
                  tone: 'green',
                  pulse: true,
                  title: 'Object Storage (S3 / R2)',
                  sub: 'HTTP REST API · Flat Key-Value',
                  badge: '11 NINES',
                  badgeTone: 'green',
                  lines: [
                    '• 용도: 이미지/동영상, 백업, 로그',
                    '• 특징: 용량 무제한 · 3-AZ 자동 복제',
                    '• 제약: 파일 일부 수정 불가(전체 덮어쓰기)',
                    '• 티어: Standard → IA → Glacier'
                  ]
                }
              ],
              wires: [
                { id: 'st1', d: 'M 264 212 L 290 212', style: 'muted' },
                { id: 'st2', d: 'M 530 212 L 556 212', style: 'ok' }
              ],
              packets: [{ wire: 'st2', kind: 'ok', count: 2, speed: 0.36 }]
            }
          },
          {
            short: 'Presigned URL 직결 업로드 패턴',
            badge: 'PRO PATTERN',
            badgeTone: 'green',
            title: '대용량 동영상·이미지는 API 서버를 거치지 말고 S3 Presigned URL로 직접 올리게 하세요',
            body: '<p>초보 백엔드 개발자가 자주 저지르는 병목은 500MB 동영상 파일을 <b>클라이언트 → API 서버 메모리 → S3</b>로 중계하는 것입니다. 동시 업로더가 20명만 몰려도 API 서버의 메모리와 네트워크 대역폭이 고갈되어 서비스 전체가 뻗습니다.</p><p>실무 표준은 <span class="term">Presigned URL(사전 서명 URL)</span>입니다. API 서버는 권한만 확인한 뒤 "5분 동안 이 S3 경로에 PUT을 허용한다"는 서명 URL만 발급하고, 실제 대용량 파일 전송은 <b>브라우저 → S3</b>로 직접 수행합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '보안 체크리스트: Presigned URL 설정 3가지',
              text: '1) 만료 시간(TTL)을 60~300초로 짧게 제한, 2) Content-Type 및 최대 파일 크기(Content-Length-Range) 조건을 서명에 포함, 3) S3 버킷 자체는 Block Public Access를 유지하고 다운로드도 CDN(OAC) 경유.'
            },
            changes: [
              { type: 'del', text: 'API 서버가 대용량 파일 바이트를 중계하던 메모리/대역폭 병목 제거' },
              { type: 'add', text: '브라우저 ↔ S3 직접 업로드 + CloudFront CDN 다운로드 구조 완성' }
            ],
            paper: '<b>참고 가이드:</b> AWS S3 Presigned URLs &amp; Serverless Direct-to-S3 Upload Pattern',
            hud: [
              { label: 'API 서버 부하', value: '거의 0% (URL 서명만)', level: 'good' },
              { label: '업로드 확장성', value: 'S3 무제한 대역폭 활용', level: 'good' },
              { label: '버킷 보안', value: 'Private 유지 (임시 서명)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'cli',
                  x: 24,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'sand',
                  pulse: true,
                  title: '사용자 브라우저 / 앱',
                  sub: '500MB 영상 업로드 요청',
                  badge: 'CLIENT',
                  badgeTone: 'amber',
                  lines: ['• ① API에 업로드 허가 요청', '• ② Presigned URL 수신', '• ③ S3로 파일 직접 PUT']
                },
                {
                  id: 'api',
                  x: 295,
                  y: 48,
                  w: 215,
                  h: 145,
                  tone: 'blue',
                  title: 'Backend API 서버',
                  sub: '인증 · 용량 제한 검사만 수행',
                  badge: 'LIGHTWEIGHT',
                  badgeTone: 'blue',
                  lines: ['• 파일 바이트 미경유 (메모리 절약)', '• 3분짜리 임시 서명 URL 발급']
                },
                {
                  id: 's3',
                  x: 575,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: 'Private S3 Bucket',
                  sub: '서명 검증 후 대용량 직수신',
                  badge: 'DIRECT PUT',
                  badgeTone: 'green',
                  lines: ['• Block Public Access 유지', '• 업로드 완료 이벤트 → Lambda', '• CDN(OAC)으로 전 세계 배포']
                }
              ],
              wires: [
                { id: 'ps1', d: 'M 219 165 C 258 165 258 120 295 120', style: 'normal', label: '① 서명 요청/발급', labelX: 256, labelY: 118 },
                { id: 'ps2', d: 'M 219 250 C 395 295 450 295 575 245', style: 'ok', label: '③ 500MB 파일 S3 직결 PUT', labelX: 400, labelY: 310 },
                { id: 'ps3', d: 'M 510 120 C 542 120 542 165 575 165', style: 'muted', label: '메타 저장', labelX: 545, labelY: 126 }
              ],
              packets: [
                { wire: 'ps1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'ps2', kind: 'ok', count: 4, speed: 0.45 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-2-3-managed-db',
        unit: '2-3',
        title: '관리형 DB 고가용성: Multi-AZ Failover · Read Replica · 샤딩 개념',
        subtitle: 'DB가 죽어도 60초 안에 살아나고, 읽기 폭주와 쓰기 한계를 단계별로 돌파하는 데이터베이스 확장 지도',
        tags: [
          { text: 'Managed DB', tone: 'violet' },
          { text: '고가용성', tone: 'mint' }
        ],
        goals: [
          'Multi-AZ(동기 복제 · 고가용성 목적)와 Read Replica(비동기 복제 · 읽기 성능 확장 목적)의 명확한 구분',
          '자동 페일오버(DNS 엔드포인트 전환) 과정과 비동기 복제 지연(Replication Lag) 주의점 파악',
          '단일 Primary 쓰기 한계 도달 시 수평 분할(Sharding)의 원리와 트레이드오프(크로스 샤드 조인 불가) 이해'
        ],
        legend: [
          { kind: 'data', label: '쓰기(Write) 트랜잭션' },
          { kind: 'ok', label: '동기 복제 / 읽기 분산' },
          { kind: 'warn', label: '비동기 복제 지연(Lag)' }
        ],
        steps: [
          {
            short: 'Multi-AZ vs Read Replica',
            badge: 'HIGH AVAILABILITY',
            badgeTone: 'green',
            title: 'Multi-AZ는 "안 죽기 위해(동기 복제)", Read Replica는 "읽기를 빠르게(비동기 복제)" 씁니다',
            body: '<p>면접과 실무에서 가장 자주 혼동되는 두 기능입니다. <span class="term">Multi-AZ(Standby)</span>는 다른 AZ에 대기 DB를 두고 <b>동기(Synchronous) 복제</b>를 합니다. 평소에는 Standby로 읽기 요청을 보낼 수 없지만, Primary가 죽으면 <b>데이터 유실 0건(RPO≈0)</b>으로 60초 내 DNS가 자동 전환(Failover)됩니다.</p><p>반면 <span class="term">Read Replica</span>는 <b>비동기(Asynchronous) 복제</b>로 읽기 전용 복사본을 여러 대 늘려 조회(SELECT) 트래픽을 분산합니다. 웹 서비스 트래픽의 80~90%는 읽기이므로 Read Replica만으로 DB 부하를 크게 낮출 수 있습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '함정: 비동기 Read Replica의 "내가 방금 쓴 글이 안 보여요" 현상',
              text: '복제 지연(Replication Lag, 수십~수백 ms) 때문에 글을 작성(Primary)한 직후 조회(Replica)하면 방금 쓴 글이 잠시 안 보일 수 있습니다. 글 작성 직후 본인 조회(Read-your-own-writes)만 Primary로 라우팅해야 합니다.'
            },
            changes: [
              { type: 'add', text: 'Multi-AZ Standby(동기 복제)로 AZ 장애 시 자동 페일오버 확보' },
              { type: 'add', text: 'Read Replica(비동기 복제)로 SELECT 트래픽 수평 분산' }
            ],
            paper: '<b>참고 도서:</b> Martin Kleppmann (2017), <i>Designing Data-Intensive Applications</i> — Ch.5 Replication (Sync vs Async)',
            hud: [
              { label: 'Multi-AZ', value: '동기 복제 · HA/Failover', level: 'good' },
              { label: 'Read Replica', value: '비동기 · SELECT 분산', level: 'good' },
              { label: '주의점', value: 'Replication Lag 관리', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'app',
                  x: 24,
                  y: 120,
                  w: 180,
                  h: 185,
                  tone: 'blue',
                  pulse: true,
                  title: 'Backend API 서버',
                  sub: '쓰기 / 읽기 엔드포인트 분리',
                  badge: 'RW SPLIT',
                  badgeTone: 'blue',
                  lines: ['• INSERT/UPDATE → Primary', '• SELECT → Read Replica']
                },
                {
                  id: 'pri',
                  x: 270,
                  y: 48,
                  w: 225,
                  h: 145,
                  tone: 'green',
                  pulse: true,
                  title: 'Primary DB (AZ-a)',
                  sub: '쓰기(Write) 전담 원본',
                  badge: 'MASTER',
                  badgeTone: 'green',
                  lines: ['• 모든 쓰기 트랜잭션 처리', '• Standby로 실시간 동기 복제']
                },
                {
                  id: 'std',
                  x: 270,
                  y: 232,
                  w: 225,
                  h: 145,
                  tone: 'violet',
                  title: 'Standby DB (AZ-b)',
                  sub: '평소 읽기 불가 · 장애 대기',
                  badge: 'SYNC HA',
                  badgeTone: 'violet',
                  lines: ['• RPO ≈ 0 (유실 없음)', '• Primary 장애 시 자동 승격']
                },
                {
                  id: 'rep1',
                  x: 570,
                  y: 55,
                  w: 220,
                  h: 135,
                  tone: 'sand',
                  pulse: true,
                  title: 'Read Replica #1',
                  sub: '조회 전용 (비동기 복제)',
                  badge: 'SELECT',
                  badgeTone: 'amber',
                  lines: ['• 검색·피드·목록 조회 처리', '• 복제 지연: ~20 ms']
                },
                {
                  id: 'rep2',
                  x: 570,
                  y: 232,
                  w: 220,
                  h: 135,
                  tone: 'sand',
                  title: 'Read Replica #2',
                  sub: 'BI 분석 · 대시보드 전용',
                  badge: 'ANALYTICS',
                  badgeTone: 'amber',
                  lines: ['• 무거운 통계 쿼리 격리', '• 운영 트래픽 간섭 방지']
                }
              ],
              wires: [
                { id: 'db1', d: 'M 204 165 C 238 165 238 120 270 120', style: 'normal', label: 'Write', labelX: 236, labelY: 122 },
                { id: 'db2', d: 'M 382 193 L 382 232', style: 'ok', label: '동기 복제', labelX: 432, labelY: 213 },
                { id: 'db3', d: 'M 495 110 L 570 110', style: 'warn', label: '비동기', labelX: 532, labelY: 96 },
                { id: 'db4', d: 'M 495 150 C 535 150 535 298 570 298', style: 'warn' }
              ],
              packets: [
                { wire: 'db1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'db2', kind: 'ok', count: 3, speed: 0.44 },
                { wire: 'db3', kind: 'warn', count: 2, speed: 0.36 },
                { wire: 'db4', kind: 'warn', count: 2, speed: 0.34 }
              ]
            }
          },
          {
            short: '쓰기 한계 돌파: 샤딩(Sharding)',
            badge: 'HORIZONTAL DB',
            badgeTone: 'violet',
            title: '읽기는 Replica로 늘리지만, 쓰기까지 한계에 다다르면 데이터를 쪼개는 샤딩이 필요합니다',
            body: '<p>Read Replica를 10대 붙여도 <b>모든 쓰기(Write)는 여전히 Primary 1대</b>로 모입니다. 수억 건의 쓰기와 테라바이트급 테이블이 단일 DB 한계를 넘으면, <code>user_id % N</code> 같은 <span class="term">샤드 키(Shard Key)</span>로 데이터를 여러 독립 DB에 수평 분할하는 <span class="term">샤딩(Sharding)</span>을 도입합니다.</p><p>하지만 샤딩은 <b>크로스 샤드 JOIN 불가, 분산 트랜잭션 복잡도, 특정 샤드에 트래픽이 몰리는 핫스팟(Celebrity Problem)</b> 등 운영 난이도가 폭증하므로, 인덱스 튜닝·캐싱·수직 확장·읽기 분리를 끝까지 다 쓴 뒤 최후의 수단으로 도입합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '샤딩 전 반드시 거쳐야 할 4단계 확장 순서',
              text: '1) 쿼리/인덱스 최적화 → 2) Redis 캐시 도입 → 3) DB Scale-up + Read Replica → 4) 테이블 파티셔닝/아카이빙 → 그래도 쓰기 병목일 때 비로소 5) 샤딩(또는 분산 SQL)을 고려하세요.'
            },
            changes: [
              { type: 'add', text: 'Shard Key 기반 라우터로 쓰기 부하를 여러 DB 노드로 수평 분산' },
              { type: 'mod', text: '일관 해싱(Consistent Hashing)으로 샤드 증설 시 데이터 이동 최소화' }
            ],
            paper: '<b>참고 도서:</b> Martin Kleppmann (2017), <i>DDIA</i> — Ch.6 Partitioning (Key-Range vs Hash Partitioning)',
            hud: [
              { label: '확장 대상', value: 'Write 처리량 + 저장 용량', level: 'good' },
              { label: '핵심 설계', value: '균등 분산 Shard Key', level: 'warn' },
              { label: '운영 난이도', value: '높음 (JOIN/재분배 주의)', level: 'bad' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'rtr',
                  x: 24,
                  y: 115,
                  w: 225,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: 'Shard Router / Proxy',
                  sub: 'hash(user_id) 기반 라우팅',
                  badge: 'SHARD KEY',
                  badgeTone: 'violet',
                  lines: ['• 균등 해시로 핫스팟 방지', '• 샤드 키 없는 쿼리는 전체 스캔!', '• 예: Vitess · Citus · DynamoDB']
                },
                {
                  id: 'sh1',
                  x: 325,
                  y: 44,
                  w: 215,
                  h: 100,
                  tone: 'green',
                  pulse: true,
                  title: 'Shard #1 (0 ~ 33%)',
                  sub: '독립 Primary + Standby',
                  badge: 'WRITE #1',
                  badgeTone: 'green'
                },
                {
                  id: 'sh2',
                  x: 325,
                  y: 166,
                  w: 215,
                  h: 100,
                  tone: 'blue',
                  pulse: true,
                  title: 'Shard #2 (34 ~ 66%)',
                  sub: '독립 Primary + Standby',
                  badge: 'WRITE #2',
                  badgeTone: 'blue'
                },
                {
                  id: 'sh3',
                  x: 325,
                  y: 288,
                  w: 215,
                  h: 100,
                  tone: 'sand',
                  pulse: true,
                  title: 'Shard #3 (67 ~ 100%)',
                  sub: '독립 Primary + Standby',
                  badge: 'WRITE #3',
                  badgeTone: 'amber'
                },
                {
                  id: 'warn',
                  x: 590,
                  y: 105,
                  w: 205,
                  h: 210,
                  tone: 'amber',
                  title: '샤딩의 트레이드오프',
                  sub: '도입 전 반드시 고려',
                  badge: 'COMPLEXITY',
                  badgeTone: 'amber',
                  lines: ['• 크로스 샤드 JOIN 어려움', '• 분산 트랜잭션(2PC) 느림', '• 인기 유저 핫스팟 주의', '• 리샤딩(재분배) 운영 부담']
                }
              ],
              wires: [
                { id: 'shw1', d: 'M 249 165 C 288 165 288 94 325 94', style: 'ok' },
                { id: 'shw2', d: 'M 249 210 L 325 210', style: 'normal' },
                { id: 'shw3', d: 'M 249 255 C 288 255 288 338 325 338', style: 'ok' },
                { id: 'shw4', d: 'M 540 216 L 590 216', style: 'warn' }
              ],
              packets: [
                { wire: 'shw1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'shw2', kind: 'data', count: 2, speed: 0.42 },
                { wire: 'shw3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'DB 커넥션 풀 고갈 & RDS Proxy / PgBouncer',
            badge: 'CONNECTION POOL',
            badgeTone: 'amber',
            title: 'Pod가 50개로 오토스케일되면 DB 커넥션이 순식간에 바닥납니다 — 중간에 PgBouncer/RDS Proxy를 둡니다',
            body: '<p>PostgreSQL 같은 RDBMS는 연결(Connection) 1개마다 수 MB의 RAM을 쓰므로 동시 연결 상한(<code>max_connections</code>)이 보통 수백 개에 불과합니다. API Pod가 트래픽 폭주로 <code>5 → 50개</code>로 늘고 각 Pod가 20개씩 풀을 열면 <b>1,000개 연결이 몰려 DB가 "too many clients"로 즉사</b>합니다.</p><p>해결책은 앱과 DB 사이에 <span class="term">PgBouncer / AWS RDS Proxy</span> 같은 커넥션 풀러를 두어, 수천 개의 앱 연결을 <b>수십 개의 실제 DB 커넥션으로 멀티플렉싱</b>하는 것입니다. 페일오버 시에도 프록시가 연결을 버텨 앱 에러를 60% 이상 줄입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'Serverless(Lambda) + RDBMS 조합에서 가장 흔한 장애 1위',
              text: 'Lambda 함수는 동시 요청 500개가 들어오면 컨테이너 500개가 순식간에 떠서 DB에 500개 연결을 꽂습니다. 서버리스 환경에서 RDBMS를 쓸 때는 RDS Proxy나 PgBouncer가 사실상 필수입니다.'
            },
            changes: [
              { type: 'add', text: '앱과 DB 사이 RDS Proxy / PgBouncer 배치로 수천 앱 연결을 소수 DB 연결로 다중화' },
              { type: 'add', text: 'Multi-AZ Failover 중 새 Primary 연결을 프록시가 흡수해 앱 타임아웃 최소화' }
            ],
            paper: '<b>참고 가이드:</b> PostgreSQL Connection Pooling (PgBouncer) &amp; AWS RDS Proxy Architecture',
            hud: [
              { label: '앱 Pod 연결', value: '1,000개 (50 Pods × 20)', level: 'warn' },
              { label: '실제 DB 연결', value: '60개 (Proxy 다중화)', level: 'good' },
              { label: 'Failover 시간', value: '앱 체감 지연 최대 66%↓', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'pods',
                  x: 24,
                  y: 110,
                  w: 215,
                  h: 200,
                  tone: 'amber',
                  pulse: true,
                  title: '50 Pods / Lambda 폭증',
                  sub: '1,000개 동시 DB 연결 요청',
                  badge: '1,000 CONNS',
                  badgeTone: 'amber',
                  lines: ['• 오토스케일링으로 급증', '• DB 직접 연결 시 즉시 고갈!']
                },
                {
                  id: 'pxy',
                  x: 300,
                  y: 95,
                  w: 225,
                  h: 230,
                  tone: 'violet',
                  pulse: true,
                  title: 'RDS Proxy / PgBouncer',
                  sub: '트랜잭션 단위 커넥션 다중화',
                  badge: 'MULTIPLEX',
                  badgeTone: 'violet',
                  lines: [
                    '• 1,000개 유휴 연결 흡수',
                    '• 실제 활성 쿼리만 60개 풀로 전달',
                    '• Failover 시 요청 잠시 큐잉 후',
                    '  새 Primary에 자동 재연결'
                  ]
                },
                {
                  id: 'db',
                  x: 585,
                  y: 110,
                  w: 205,
                  h: 200,
                  tone: 'green',
                  pulse: true,
                  title: 'Managed PostgreSQL',
                  sub: '안정적 60개 커넥션 유지',
                  badge: 'PROTECTED',
                  badgeTone: 'green',
                  lines: ['• 메모리·컨텍스트 스위칭 안정', '• "too many clients" 0건', '• 높은 트랜잭션 처리량 유지']
                }
              ],
              wires: [
                { id: 'cp1', d: 'M 239 210 L 300 210', style: 'warn', label: '1,000연결', labelX: 270, labelY: 194 },
                { id: 'cp2', d: 'M 525 210 L 585 210', style: 'ok', label: '60연결', labelX: 555, labelY: 194 }
              ],
              packets: [
                { wire: 'cp1', kind: 'warn', count: 4, speed: 0.44 },
                { wire: 'cp2', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-2-4-redis-cache',
        unit: '2-4',
        title: '인메모리 캐시(Redis) · Cache-Aside · 스탬피드(Thundering Herd) 방지',
        subtitle: '디스크 DB 부하를 95% 줄이는 Redis 캐시 패턴과 인기 키 만료 순간 DB가 뻗는 캐시 스탬피드 해결법',
        tags: [
          { text: 'Redis', tone: 'mint' },
          { text: '캐시 전략', tone: 'blue' }
        ],
        goals: [
          'Cache-Aside(Look-Aside) 패턴의 Cache Hit(1ms) vs Cache Miss(DB 조회 후 적재) 흐름 이해',
          'TTL 설정, Write-Through/Invalidate 정합성 전략 및 Eviction(LRU/LFU) 정책 파악',
          '캐시 스탬피드(Thundering Herd) 장애 원인과 분산 락 · TTL 지터 · 조기 갱신 방어법 습득'
        ],
        legend: [
          { kind: 'ok', label: 'Cache Hit (1ms 초고속)' },
          { kind: 'data', label: 'Cache Miss → DB 적재' },
          { kind: 'bad', label: '스탬피드 동시 DB 폭격' }
        ],
        steps: [
          {
            short: 'Cache-Aside (Look-Aside) 패턴',
            badge: 'IN-MEMORY CACHE',
            badgeTone: 'green',
            title: '먼저 RAM(Redis)에 물어보고(1ms), 없을 때만 디스크 DB를 조회해 캐시에 채워 넣습니다',
            body: '<p>RAM은 SSD보다 수십~수백 배 빠릅니다. 가장 널리 쓰이는 <span class="term">Cache-Aside(Look-Aside)</span> 패턴에서 앱 서버는 먼저 <b>Redis</b>를 조회합니다. 데이터가 있으면(<span class="term">Cache Hit</span>) DB를 건드리지 않고 1ms 만에 응답합니다.</p><p>데이터가 없으면(<span class="term">Cache Miss</span>) DB에서 읽어온 뒤 <b>TTL(만료 시간)</b>과 함께 Redis에 저장합니다. 이 구조는 Redis가 일시 장애를 겪더라도 DB로 우회(Fallback)할 수 있어 실무 안정성이 높습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 책상 위 포스트잇(Redis) vs 지하 서고(DB)',
              text: '자주 찾는 전화번호는 책상 위 포스트잇(RAM)에 적어두고 1초 만에 확인합니다. 포스트잇에 없을 때만 지하 서고(DB)에 내려갔다 와서 새로 적어 붙입니다.'
            },
            changes: [
              { type: 'add', text: '읽기 집중 데이터(상품 상세 · 랭킹 · 세션)를 Redis에 적재해 DB QPS 90%+ 절감' },
              { type: 'add', text: 'TTL(만료) + 데이터 수정 시 Cache Invalidate로 오래된 데이터 방지' }
            ],
            paper: '<b>참고 도서:</b> 알렉스 쉬 (2021), 《가상 면접 사례로 배우는 대규모 시스템 설계 기초》 — 캐시 계층 설계',
            hud: [
              { label: 'Cache Hit 지연', value: '~1 ms (RAM)', level: 'good' },
              { label: 'DB 부하 절감', value: 'Hit Rate 95% → DB 1/20', level: 'good' },
              { label: '메모리 정책', value: 'TTL + allkeys-lru', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'app',
                  x: 24,
                  y: 120,
                  w: 200,
                  h: 180,
                  tone: 'blue',
                  pulse: true,
                  title: 'API 서버',
                  sub: 'Cache-Aside 로직 실행',
                  badge: 'LOOK-ASIDE',
                  badgeTone: 'blue',
                  lines: ['• ① Redis GET key 먼저 확인', '• ② Hit → 1ms 즉시 응답', '• ③ Miss → DB 조회 후 SET']
                },
                {
                  id: 'redis',
                  x: 295,
                  y: 48,
                  w: 230,
                  h: 145,
                  tone: 'green',
                  pulse: true,
                  title: 'Redis (In-Memory RAM)',
                  sub: '초당 수십만 ops · TTL 관리',
                  badge: 'HIT: 1 ms',
                  badgeTone: 'green',
                  lines: ['• 핫 데이터 95% 여기서 종료', '• LRU/LFU로 오래된 키 퇴출']
                },
                {
                  id: 'db',
                  x: 295,
                  y: 235,
                  w: 230,
                  h: 140,
                  tone: 'violet',
                  title: 'Primary / Read DB',
                  sub: '디스크 기반 영속 원본 (Source)',
                  badge: 'MISS ONLY',
                  badgeTone: 'violet',
                  lines: ['• Cache Miss 5% 요청만 유입', '• 수정 시 Redis 키 삭제(Del)']
                },
                {
                  id: 'stat',
                  x: 585,
                  y: 100,
                  w: 205,
                  h: 220,
                  tone: 'sand',
                  title: '캐시 효과 비교',
                  sub: 'Hit Rate 95% 기준',
                  badge: 'DB 보호',
                  badgeTone: 'green',
                  chart: {
                    type: 'bars',
                    items: [
                      { label: 'Redis 처리', value: 95, color: '#10b981' },
                      { label: 'DB 유입', value: 5, color: '#6366f1' }
                    ]
                  }
                }
              ],
              wires: [
                { id: 'rc1', d: 'M 224 170 C 260 170 260 120 295 120', style: 'ok', label: '① Hit 95%', labelX: 258, labelY: 122 },
                { id: 'rc2', d: 'M 224 250 C 260 250 260 305 295 305', style: 'normal', label: '② Miss 5%', labelX: 258, labelY: 295 },
                { id: 'rc3', d: 'M 410 235 L 410 193', style: 'ok', label: '③ SET + TTL', labelX: 462, labelY: 215 },
                { id: 'rc4', d: 'M 525 120 C 555 120 555 170 585 170', style: 'ok' }
              ],
              packets: [
                { wire: 'rc1', kind: 'ok', count: 4, speed: 0.46 },
                { wire: 'rc2', kind: 'data', count: 1, speed: 0.32 },
                { wire: 'rc3', kind: 'signal', count: 1, speed: 0.34 }
              ]
            }
          },
          {
            short: '캐시 스탬피드(Thundering Herd) 방어',
            badge: 'STAMPEDE DEFENSE',
            badgeTone: 'red',
            title: '메인 배너 캐시 TTL이 만료되는 0.1초 사이, 5,000개 요청이 동시에 DB를 때리면 DB가 즉사합니다',
            body: '<p>초당 5,000건 조회되는 인기 상품의 캐시 키가 만료(TTL=0)되는 찰나, 아직 아무도 캐시를 다시 채우지 않았으므로 <b>5,000개 요청이 모두 Cache Miss를 맞고 동시에 DB로 돌진</b>합니다. 이를 <span class="term">캐시 스탬피드(Cache Stampede / Thundering Herd)</span>라고 합니다.</p><p>해결책은 3가지입니다. ① <b>Singleflight / 분산 락(Mutex)</b>으로 단 1개 요청만 DB를 조회하게 하고 나머지는 대기, ② <b>TTL Jitter(랜덤 ±10%)</b>로 수많은 키의 동시 만료 방지, ③ <b>확률적 조기 갱신(PER)</b>으로 만료 전 백그라운드 갱신입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '캐시 관통(Cache Penetration)도 함께 막으세요',
              text: '존재하지 않는 ID(-1, 9999999)를 악의적으로 계속 조회하면 매번 Cache Miss가 나 DB가 과부하됩니다. "없음(Null)" 결과도 짧은 TTL(30초)로 캐싱하거나 Bloom Filter로 앞단에서 걸러야 합니다.'
            },
            changes: [
              { type: 'add', text: 'Singleflight / Redis Mutex로 DB 재조회 요청을 N건 → 1건으로 직렬화' },
              { type: 'add', text: 'TTL + Random Jitter 적용으로 대량 키 동시 만료 사고 예방' }
            ],
            paper: '<b>참고 논문:</b> A. Vattani et al. (2015), <i>Optimal Probabilistic Cache Stampede Prevention</i>, VLDB 2015',
            hud: [
              { label: '방어 전 DB 유입', value: '5,000 동시 쿼리 (장애)', level: 'bad' },
              { label: 'Singleflight 적용', value: '단 1건만 DB 조회', level: 'good' },
              { label: 'TTL 설계', value: 'Base TTL + Random Jitter', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'burst',
                  x: 24,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'red',
                  pulse: 'bad',
                  title: '인기 키 TTL 만료 순간',
                  sub: '동시 요청 5,000 req/s 쇄도',
                  badge: 'TTL = 0!',
                  badgeTone: 'red',
                  lines: ['• 모든 요청이 동시 Miss', '• 방어 없으면 DB CPU 100%']
                },
                {
                  id: 'lock',
                  x: 280,
                  y: 80,
                  w: 235,
                  h: 260,
                  tone: 'violet',
                  pulse: true,
                  title: '스탬피드 방어 게이트',
                  sub: 'Singleflight / 분산 락 + Jitter',
                  badge: '1 REQ ONLY',
                  badgeTone: 'violet',
                  lines: [
                    '• 요청 #1만 락 획득 → DB 조회',
                    '• 요청 #2~#5000은 잠시 대기 후',
                    '  채워진 캐시 결과 공유',
                    '• TTL = 300s + rand(0~60s)',
                    '• Null 결과도 30초 단기 캐싱'
                  ]
                },
                {
                  id: 'db_safe',
                  x: 580,
                  y: 115,
                  w: 210,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: '보호된 DB & Redis',
                  sub: '단 1번의 쿼리로 캐시 복구',
                  badge: 'SAFE',
                  badgeTone: 'green',
                  lines: ['• DB 쿼리: 5,000건 → 1건!', '• 10ms 만에 캐시 정상화', '• 연쇄 장애(Cascading) 차단']
                }
              ],
              wires: [
                { id: 'sp1', d: 'M 219 210 L 280 210', style: 'bad', label: '5,000 req', labelX: 250, labelY: 194 },
                { id: 'sp2', d: 'M 515 210 L 580 210', style: 'ok', label: '1 req만 통과', labelX: 548, labelY: 194 }
              ],
              packets: [
                { wire: 'sp1', kind: 'bad', count: 5, speed: 0.48 },
                { wire: 'sp2', kind: 'ok', count: 1, speed: 0.34 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'cld-m3',
    code: 'Stage 3',
    title: '컨테이너 & Docker 완전 정복',
    color: '#2563eb',
    lessons: [
      {
        id: 'cld-3-1-vm-vs-container',
        unit: '3-1',
        title: 'VM vs 컨테이너: Linux Namespaces · cgroups 커널 격리 원리',
        subtitle: '컨테이너는 가벼운 미니 VM이 아닙니다 — 호스트 리눅스 커널을 공유하며 프로세스를 격리하는 진짜 원리',
        tags: [
          { text: 'Linux 커널', tone: 'blue' },
          { text: '컨테이너 원리', tone: 'mint' }
        ],
        goals: [
          '하이퍼바이저 위 Guest OS를 매번 부팅하는 VM과 호스트 커널을 공유하는 컨테이너의 구조적 차이 이해',
          'Linux Namespaces(시야 격리: PID·NET·MNT)와 cgroups(자원 상한: CPU·RAM)의 역할 구분',
          '컨테이너가 수 밀리초 만에 기동되는 이유와 커널 공유에 따른 보안 격리 주의점 파악'
        ],
        legend: [
          { kind: 'warn', label: 'VM: Guest OS 중복 오버헤드' },
          { kind: 'ok', label: '컨테이너: 커널 공유 초고속 격리' }
        ],
        steps: [
          {
            short: 'VM vs 컨테이너 아키텍처',
            badge: 'KERNEL ISOLATION',
            badgeTone: 'blue',
            title: 'VM은 집마다 배관·보일러(Guest OS)를 따로 짓고, 컨테이너는 아파트 중앙 배관(Host Kernel)을 공유합니다',
            body: '<p><span class="term">가상머신(VM)</span>은 하이퍼바이저 위에 앱마다 완전한 <b>Guest OS</b>(수 GB, 부팅 30~60초)를 따로 띄웁니다. 격리가 강력하지만 메모리·CPU 낭비가 큽니다.</p><p>반면 <span class="term">컨테이너(Docker)</span>는 호스트 리눅스 커널을 공유하는 <b>격리된 일반 프로세스</b>입니다. Guest OS가 없으므로 이미지 크기가 수십 MB에 불과하고 <b>0.5초 이내에 수십 개를 띄울 수 있어</b> 오토스케일링과 CI/CD에 최적화되어 있습니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 단독주택 단지(VM) vs 모듈러 아파트(컨테이너)',
              text: '단독주택(VM)은 각자 독립된 수도·전기 설비(OS)를 가져 방음(보안 격리)은 최강이지만 짓는 데 오래 걸리고 비쌉니다. 아파트(컨테이너)는 건물 공용 배관(Host Kernel)을 공유하고 세대 벽(Namespaces/cgroups)으로 분리해 훨씬 밀도 높고 빠릅니다.'
            },
            changes: [
              { type: 'del', text: '앱마다 중복 실행되던 Guest OS 커널·부팅 오버헤드 제거' },
              { type: 'add', text: '호스트 커널 공유로 초당 수십 개 컨테이너 기동 및 서버 집적도 3~5배 향상' }
            ],
            paper: '<b>참고 도서:</b> 조훈 외 (2021, 길벗), 《컨테이너 인프라 환경 구축을 위한 쿠버네티스/도커》 — Ch.1 컨테이너 아키텍처',
            hud: [
              { label: 'VM 부팅', value: '30 ~ 60초 (GB 단위)', level: 'warn' },
              { label: '컨테이너 기동', value: '< 1초 (MB 단위)', level: 'good' },
              { label: '핵심 기술', value: 'Namespaces + cgroups', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'vm',
                  x: 26,
                  y: 55,
                  w: 350,
                  h: 315,
                  tone: 'amber',
                  title: '가상머신 (VM · Hypervisor)',
                  sub: '강력한 하드웨어 격리 · 무거운 오버헤드',
                  badge: 'HEAVY',
                  badgeTone: 'amber',
                  lines: [
                    '• [VM 1] App A + Bins + Guest OS (2GB)',
                    '• [VM 2] App B + Bins + Guest OS (2GB)',
                    '• ── Hypervisor (KVM / Nitro) ──',
                    '• Host OS & 물리 하드웨어',
                    '• 부팅 30~60초 · 멀티테넌트 강격리 적합'
                  ]
                },
                {
                  id: 'ctr',
                  x: 444,
                  y: 55,
                  w: 350,
                  h: 315,
                  tone: 'green',
                  pulse: true,
                  title: '컨테이너 (Docker / containerd)',
                  sub: 'Host Linux Kernel 직접 공유',
                  badge: 'LIGHTWEIGHT',
                  badgeTone: 'green',
                  lines: [
                    '• [Container A] App + 경량 라이브러리만',
                    '• [Container B] App + 경량 라이브러리만',
                    '• ── Container Runtime (runc) ──',
                    '• Host Linux Kernel (Namespaces/cgroups)',
                    '• 부팅 < 1초 · 어디서나 동일 환경 보장'
                  ]
                }
              ],
              wires: [
                { id: 'vc1', d: 'M 376 212 L 444 212', style: 'ok', label: '패러다임 전환', labelX: 410, labelY: 194 }
              ],
              packets: [{ wire: 'vc1', kind: 'ok', count: 3, speed: 0.4 }]
            }
          },
          {
            short: 'Namespaces(시야) & cgroups(자원 상한)',
            badge: 'LINUX PRIMITIVES',
            badgeTone: 'violet',
            title: 'Namespaces는 "자기만 있는 것처럼 착각하게 만들고", cgroups는 "CPU·RAM을 못 훔쳐 쓰게 막습니다"',
            body: '<p>컨테이너를 가능하게 하는 리눅스 커널의 양대 기둥은 <span class="term">Namespaces</span>와 <span class="term">cgroups(Control Groups)</span>입니다. <b>Namespaces</b>는 프로세스 ID(PID), 파일시스템(MNT), 네트워크(NET)를 격리해 컨테이너 안에서 <code>ps</code>를 쳐도 자기 프로세스(PID 1)만 보이게 만듭니다.</p><p><b>cgroups</b>는 이 컨테이너가 호스트의 CPU를 최대 1코어, RAM을 최대 512MB만 쓰도록 <b>하드웨어 자원 상한</b>을 걸어, 한 컨테이너의 메모리 누수가 옆 컨테이너까지 죽이는 <b>Noisy Neighbor(시끄러운 이웃)</b> 사고를 차단합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: 'OOMKilled(Exit Code 137)가 뜨는 진짜 이유',
              text: '컨테이너가 cgroups에 설정된 메모리 Limit(예: 512MB)을 초과하면 리눅스 커널의 OOM Killer가 즉시 SIGKILL(128+9=137)로 그 컨테이너만 사살해 호스트 전체를 살립니다.'
            },
            changes: [
              { type: 'add', text: 'Namespaces(PID · NET · MNT · UTS · USER)로 완벽한 독립 실행 환경 착시 제공' },
              { type: 'add', text: 'cgroups v2로 CPU/Memory 상한을 강제해 이웃 컨테이너 보호' }
            ],
            paper: '<b>참고 기술:</b> Linux Kernel Documentation — Namespaces(7) &amp; Control Groups v2 (cgroups)',
            hud: [
              { label: 'Namespaces', value: '무엇을 볼 수 있는가 (격리)', level: 'good' },
              { label: 'cgroups v2', value: '얼마나 쓸 수 있는가 (제한)', level: 'good' },
              { label: '메모리 초과 시', value: 'OOMKilled (Exit 137)', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'ns',
                  x: 24,
                  y: 62,
                  w: 245,
                  h: 295,
                  tone: 'blue',
                  pulse: true,
                  title: 'Linux Namespaces',
                  sub: '프로세스 시야 격리 (가상 벽)',
                  badge: 'ISOLATION',
                  badgeTone: 'blue',
                  lines: [
                    '• PID: 컨테이너 내부가 PID 1',
                    '• NET: 독립 IP · 포트 · 라우팅',
                    '• MNT: 독립 루트 파일시스템(/)',
                    '• USER: 내부 root ≠ 호스트 root',
                    '• 옆 컨테이너가 아예 안 보임'
                  ]
                },
                {
                  id: 'cg',
                  x: 298,
                  y: 62,
                  w: 245,
                  h: 295,
                  tone: 'violet',
                  pulse: true,
                  title: 'Linux cgroups v2',
                  sub: '자원 사용량 계량 & 강제 제한',
                  badge: 'RESOURCE CAP',
                  badgeTone: 'violet',
                  lines: [
                    '• CPU Quota: 최대 0.5 ~ 2 Core',
                    '• Memory Limit: 512 MiB 상한',
                    '• 초과 시 OOM Killer가 해당',
                    '  컨테이너만 종료(Exit 137)',
                    '• Disk I/O 대역폭 제한'
                  ]
                },
                {
                  id: 'ufs',
                  x: 572,
                  y: 62,
                  w: 222,
                  h: 295,
                  tone: 'green',
                  title: 'OverlayFS (UnionFS)',
                  sub: '읽기 전용 레이어 + 쓰기 레이어',
                  badge: 'COPY-ON-WRITE',
                  badgeTone: 'green',
                  lines: [
                    '• 이미지 레이어는 Read-Only 공유',
                    '• 컨테이너마다 얇은 RW 레이어',
                    '• 10개 띄워도 디스크 1배만 사용',
                    '• 삭제 시 RW 레이어도 증발'
                  ]
                }
              ],
              wires: [
                { id: 'lk1', d: 'M 269 210 L 298 210', style: 'normal' },
                { id: 'lk2', d: 'M 543 210 L 572 210', style: 'ok' }
              ],
              packets: [
                { wire: 'lk1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'lk2', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-3-2-docker-multistage',
        unit: '3-2',
        title: '불변 이미지 레이어 캐싱 & 멀티스테이지 빌드 경량화',
        subtitle: '"내 PC에선 됐는데"를 끝내고 빌드 속도는 10배 빠르게, 이미지 용량은 1/10로 줄이는 실전 Dockerfile',
        tags: [
          { text: 'Dockerfile', tone: 'blue' },
          { text: '최적화', tone: 'mint' }
        ],
        goals: [
          'Dockerfile 각 줄이 읽기 전용 레이어로 쌓이며, 위 줄이 바뀌면 아래 캐시가 전부 무효화되는 원리 이해',
          'package.json 먼저 복사 → npm ci → src 복사 순서로 빌드 시간을 10배 단축하는 캐시 전략 습득',
          'Builder 단계와 초경량 Runtime 단계를 분리하는 멀티스테이지 빌드 구현 원리 파악'
        ],
        legend: [
          { kind: 'warn', label: '캐시 무효화 / 무거운 빌드 도구' },
          { kind: 'ok', label: '레이어 캐시 적중 · 초경량 런타임' }
        ],
        steps: [
          {
            short: '레이어 캐싱 순서의 마법',
            badge: 'LAYER CACHE',
            badgeTone: 'blue',
            title: '자주 안 바뀌는 의존성 설치를 위쪽에, 매번 바뀌는 소스 복사를 맨 아래에 두세요',
            body: '<p>Docker 이미지는 <code>FROM</code>, <code>COPY</code>, <code>RUN</code> 명령 한 줄마다 <span class="term">불변 레이어(Layer)</span>를 차곡차곡 쌓아 만듭니다. 이전 빌드와 명령·파일 해시가 같으면 캐시를 0.1초 만에 재사용하지만, <b>특정 레이어가 바뀌면 그 아래 모든 레이어 캐시가 깨집니다.</b></p><p>초보자가 <code>COPY . .</code>를 먼저 쓰고 <code>npm ci</code>를 뒤에 쓰면, 주석 한 줄만 고쳐도 매번 수백 MB 패키지를 새로 내려받습니다. 반드시 <b><code>package*.json</code>만 먼저 복사 → <code>npm ci</code> → 마지막에 <code>COPY src .</code></b> 순서로 작성해야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '.dockerignore 파일도 반드시 함께 두세요',
              text: '.dockerignore에 node_modules, .git, .env, dist를 넣지 않으면 도커 데몬으로 수 GB 빌드 컨텍스트를 매번 복사하느라 빌드가 느려지고 비밀 파일이 이미지에 들어갈 수 있습니다.'
            },
            changes: [
              { type: 'mod', text: 'COPY package*.json → npm ci를 COPY . . 보다 앞 레이어로 이동' },
              { type: 'add', text: '코드 수정 시 의존성 레이어 100% 캐시 적중(빌드 120초 → 8초)' }
            ],
            paper: '<b>참고 문서:</b> Docker Official Docs — Building Best Practices &amp; Layer Caching',
            hud: [
              { label: '잘못된 순서', value: '매 빌드 120초 (캐시 깨짐)', level: 'bad' },
              { label: '최적 순서', value: '코드 변경 시 8초 (캐시 히트)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'bad',
                  x: 26,
                  y: 62,
                  w: 350,
                  h: 300,
                  tone: 'red',
                  faded: true,
                  title: '나쁜 Dockerfile (캐시 매번 붕괴)',
                  sub: '코드 1줄 고치면 npm ci 처음부터 재실행',
                  badge: '120초 소요',
                  badgeTone: 'red',
                  lines: [
                    '• Layer 1: FROM node:24-slim (캐시 O)',
                    '• Layer 2: COPY . .  ← 코드 1줄 변경!',
                    '• Layer 3: RUN npm ci ← 캐시 무효화!',
                    '• Layer 4: RUN npm run build ← 재실행',
                    '• CI 파이프라인 비용·대기시간 폭증'
                  ]
                },
                {
                  id: 'good',
                  x: 444,
                  y: 62,
                  w: 350,
                  h: 300,
                  tone: 'green',
                  pulse: true,
                  title: '최적 Dockerfile (변동 빈도순 배치)',
                  sub: '의존성 레이어 100% 재사용',
                  badge: '8초 완료',
                  badgeTone: 'green',
                  lines: [
                    '• Layer 1: FROM node:24-slim (캐시 HIT)',
                    '• Layer 2: COPY package*.json . (HIT)',
                    '• Layer 3: RUN npm ci (캐시 HIT! 0초)',
                    '• Layer 4: COPY src/ ./src/ (변경분만)',
                    '• Layer 5: RUN npm run build (8초 끝)'
                  ]
                }
              ],
              wires: [
                { id: 'lc1', d: 'M 376 212 L 444 212', style: 'ok', label: '15배 가속', labelX: 410, labelY: 194 }
              ],
              packets: [{ wire: 'lc1', kind: 'ok', count: 3, speed: 0.44 }]
            }
          },
          {
            short: '멀티스테이지 빌드(Multi-stage)',
            badge: 'SLIM IMAGE',
            badgeTone: 'green',
            title: '빌드용 컴파일러·SDK는 버리고, 완성된 실행 결과물만 초경량 런타임 이미지에 담습니다',
            body: '<p>TypeScript나 Go·Java 앱을 빌드하려면 거대한 컴파일러·devDependencies·소스가 필요하지만, <b>운영 서버에서 앱을 실행할 때는 컴파일된 결과물(<code>dist/</code> 또는 바이너리)만 있으면 충분</b>합니다.</p><p><span class="term">멀티스테이지 빌드(Multi-stage Build)</span>는 1단계 <code>AS builder</code>에서 빌드한 뒤, 2단계 <code>nginx:alpine</code> 또는 <code>distroless</code>로 <code>COPY --from=builder</code>만 옮겨 담아 이미지 크기를 <b>650MB → 45MB</b>로 줄입니다. 배포 속도가 빨라지고 공격 표면(Attack Surface)도 급감합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 가구 공장과 완성품 배송',
              text: '책상을 배달할 때 톱·대패·톱밥이 가득한 목공소(Builder)를 통째로 트럭에 싣지 않고, 조립 완료된 책상(dist)만 깔끔하게 포장해(Runtime) 배송하는 것과 같습니다.'
            },
            changes: [
              { type: 'del', text: '최종 운영 이미지에서 gcc · npm · devDependencies · 소스코드 완전 제거' },
              { type: 'add', text: '이미지 용량 90% 감축으로 K8s Pod 오토스케일 Pull 시간 단축' }
            ],
            paper: '<b>참고 도서:</b> 조훈 외 (2021), 《쿠버네티스/도커》 — 멀티스테이지 빌드와 이미지 경량화',
            hud: [
              { label: '단일 스테이지', value: '~650 MB (무거움)', level: 'bad' },
              { label: '멀티스테이지', value: '~45 MB (93% 감량)', level: 'good' },
              { label: '보안 이점', value: '빌드 도구·쉘 제거', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'b1',
                  x: 26,
                  y: 68,
                  w: 345,
                  h: 285,
                  tone: 'amber',
                  title: 'Stage 1: Builder (node:24-slim)',
                  sub: '컴파일 · 의존성 설치 전용 (최종 폐기)',
                  badge: '650 MB',
                  badgeTone: 'amber',
                  lines: [
                    '• package.json 복사 → npm ci',
                    '• tsc / Vite 번들링 실행',
                    '• 결과물 /app/dist 생성 후 폐기'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: 'Node+DevDeps', value: 92, color: '#f59e0b' },
                      { label: 'dist 결과물', value: 12, color: '#10b981' }
                    ]
                  }
                },
                {
                  id: 'b2',
                  x: 448,
                  y: 68,
                  w: 345,
                  h: 285,
                  tone: 'green',
                  pulse: true,
                  title: 'Stage 2: Runtime (nginx:alpine)',
                  sub: '실제 운영 배포 최종 이미지',
                  badge: '45 MB',
                  badgeTone: 'green',
                  lines: [
                    '• COPY --from=builder /app/dist',
                    '• 빌드 도구·소스·비밀키 0%',
                    '• Pull 속도 빠름 · CVE 취약점 최소화'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: 'Alpine OS', value: 14, color: '#3b82f6' },
                      { label: 'dist 결과물', value: 12, color: '#10b981' }
                    ]
                  }
                }
              ],
              wires: [
                { id: 'ms1', d: 'M 371 210 L 448 210', style: 'ok', label: 'dist만 복사', labelX: 409, labelY: 194 }
              ],
              packets: [{ wire: 'ms1', kind: 'ok', count: 3, speed: 0.42 }]
            }
          },
          {
            short: 'BuildKit 캐시 마운트 & 멀티아키텍처',
            badge: 'BUILDX PRO',
            badgeTone: 'violet',
            title: 'BuildKit 캐시 마운트로 패키지 다운로드를 가속하고, 단일 태그로 amd64·arm64를 동시 배포합니다',
            body: '<p>의존성 파일이 바뀌어 <code>npm ci</code> 레이어 캐시가 깨지더라도, <span class="term">BuildKit 캐시 마운트(<code>--mount=type=cache</code>)</span>를 걸어두면 이전 빌드의 npm/pip/go 캐시 폴더를 재사용해 다운로드 시간을 80% 줄일 수 있습니다.</p><p>또한 Apple Silicon(ARM64) 노트북과 x86/ARM 클라우드 서버가 섞인 팀에서는 <b>Docker Buildx</b>로 <b>Manifest List(Multi-arch Image)</b>를 푸시하면, 각 서버가 자기 CPU에 맞는 이미지를 자동으로 내려받습니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'CI 빌드 속도 2배 팁: 레지스트리 원격 캐시(type=gha / type=registry)',
              text: 'GitHub Actions 러너는 매번 새 VM으로 초기화되므로 로컬 도커 캐시가 사라집니다. build-push-action에 cache-from/cache-to: type=gha 옵션을 켜면 이전 CI 빌드의 레이어 캐시를 그대로 이어받습니다.'
            },
            changes: [
              { type: 'add', text: 'BuildKit --mount=type=cache로 의존성 변경 시에도 패키지 다운로드 최소화' },
              { type: 'add', text: 'Multi-arch Manifest(linux/amd64 + linux/arm64)로 Mac/클라우드 완벽 호환' }
            ],
            paper: '<b>참고 문서:</b> Docker BuildKit &amp; Multi-platform Images (OCI Image Index Specification)',
            hud: [
              { label: '캐시 마운트', value: '의존성 재설치 -80% 시간', level: 'good' },
              { label: '멀티아키텍처', value: 'amd64 + arm64 단일 태그', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'bx',
                  x: 24,
                  y: 110,
                  w: 225,
                  h: 200,
                  tone: 'violet',
                  pulse: true,
                  title: 'Docker Buildx (BuildKit)',
                  sub: '캐시 마운트 + 병렬 멀티빌드',
                  badge: 'BUILDKIT',
                  badgeTone: 'violet',
                  lines: ['• --mount=type=cache,target=/root/.npm', '• --platform linux/amd64,linux/arm64', '• CI 원격 캐시(GHA/Registry) 연동']
                },
                {
                  id: 'idx',
                  x: 310,
                  y: 110,
                  w: 205,
                  h: 200,
                  tone: 'blue',
                  pulse: true,
                  title: 'OCI Image Index',
                  sub: 'app:v2.1 (단일 태그)',
                  badge: 'MANIFEST LIST',
                  badgeTone: 'blue',
                  lines: ['• amd64 digest 포인터', '• arm64 digest 포인터', '• 클라이언트가 자동 선택']
                },
                {
                  id: 'x86',
                  x: 575,
                  y: 55,
                  w: 215,
                  h: 130,
                  tone: 'sand',
                  title: 'x86_64 클라우드 노드',
                  sub: 'amd64 이미지 자동 Pull',
                  badge: 'AMD64',
                  badgeTone: 'amber',
                  lines: ['• exec format error 0%']
                },
                {
                  id: 'arm',
                  x: 575,
                  y: 232,
                  w: 215,
                  h: 130,
                  tone: 'green',
                  pulse: true,
                  title: 'ARM64 (Graviton/OCI)',
                  sub: 'arm64 이미지 자동 Pull',
                  badge: 'ARM64',
                  badgeTone: 'green',
                  lines: ['• 네이티브 성능 100% 발휘']
                }
              ],
              wires: [
                { id: 'bx1', d: 'M 249 210 L 310 210', style: 'normal', label: 'Push', labelX: 280, labelY: 194 },
                { id: 'bx2', d: 'M 515 165 C 545 165 545 120 575 120', style: 'ok' },
                { id: 'bx3', d: 'M 515 255 C 545 255 545 297 575 297', style: 'ok' }
              ],
              packets: [
                { wire: 'bx1', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'bx2', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'bx3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-3-3-docker-net-compose',
        unit: '3-3',
        title: 'Docker 네트워킹(Bridge/Overlay) · 볼륨 영속성 · Docker Compose 실전',
        subtitle: '컨테이너를 재시작해도 DB 데이터가 날아가지 않게 볼륨을 붙이고, 서비스 이름으로 통신하는 원리',
        tags: [
          { text: 'Docker Compose', tone: 'blue' },
          { text: '볼륨/네트워크', tone: 'mint' }
        ],
        goals: [
          '컨테이너 내부 쓰기 레이어의 휘발성과 Named Volume / Bind Mount의 영속성 차이 이해',
          '사용자 정의 Bridge 네트워크의 내장 DNS(http://api:4000, postgres:5432) 자동 해석 원리 파악',
          'Docker Compose의 depends_on + healthcheck 조합으로 멀티 컨테이너 스택을 안정적으로 기동하는 법 습득'
        ],
        legend: [
          { kind: 'data', label: '외부 포트 매핑 (80/443)' },
          { kind: 'ok', label: '내부 Bridge DNS 통신' },
          { kind: 'signal', label: 'Named Volume 영속 저장' }
        ],
        steps: [
          {
            short: '사용자 정의 Bridge DNS & Compose',
            badge: 'DOCKER COMPOSE',
            badgeTone: 'blue',
            title: 'Compose 네트워크 안에서는 IP 대신 서비스 이름("api", "db")으로 바로 통신합니다',
            body: '<p>컨테이너는 재시작할 때마다 사설 IP(<code>172.18.0.x</code>)가 바뀝니다. 그래서 Docker Compose로 <b>사용자 정의 Bridge 네트워크</b>를 만들면 Docker 내장 DNS가 서비스 이름(<code>api</code>, <code>redis</code>, <code>db</code>)을 최신 컨테이너 IP로 자동 해석해 줍니다.</p><p>외부에는 프록시(Caddy/Nginx)의 <code>80/443</code> 포트만 <code>ports</code>로 열고, 백엔드 API와 DB는 <b>외부 포트를 전혀 바인딩하지 않고 내부 Bridge 네트워크에서만 통신</b>하게 두는 것이 안전한 실전 구성입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '흔한 실수: depends_on만 믿고 DB 준비 전에 API를 띄우는 것',
              text: 'depends_on: [db]는 DB 컨테이너가 "시작됨"만 기다릴 뿐, PostgreSQL이 쿼리를 받을 준비가 끝났는지 확인하지 않습니다. 반드시 healthcheck와 condition: service_healthy를 함께 써야 기동 실패를 막습니다.'
            },
            changes: [
              { type: 'add', text: 'Docker 내장 DNS로 IP 하드코딩 없이 서비스명(api:4000, db:5432) 통신' },
              { type: 'add', text: 'healthcheck 기반 순서 보장으로 API 기동 시 DB 연결 오류 차단' }
            ],
            paper: '<b>참고 문서:</b> Docker Compose Specification &amp; Docker Bridge/Overlay Networking Docs',
            hud: [
              { label: '외부 공개 포트', value: 'Proxy 80/443만 개방', level: 'good' },
              { label: '내부 통신', value: 'Bridge 내장 DNS 자동해석', level: 'good' },
              { label: '기동 순서', value: 'service_healthy 검증', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'px',
                  x: 24,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: 'Proxy (Nginx / Caddy)',
                  sub: 'ports: "443:443" 유일 공개',
                  badge: 'PUBLIC ENTRY',
                  badgeTone: 'violet',
                  lines: ['• 외부 HTTPS 트래픽 수신', '• http://api:4000 프록시']
                },
                {
                  id: 'api',
                  x: 290,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'blue',
                  pulse: true,
                  title: 'API Container ("api")',
                  sub: 'ports 미개방 · 내부망 전용',
                  badge: 'BRIDGE NET',
                  badgeTone: 'blue',
                  lines: ['• Docker DNS: "db" → 172.18.0.4', '• healthcheck: /health 통과', '• depends_on: service_healthy']
                },
                {
                  id: 'db',
                  x: 575,
                  y: 55,
                  w: 215,
                  h: 135,
                  tone: 'green',
                  title: 'DB Container ("db")',
                  sub: 'Postgres / SQLite (내부 전용)',
                  badge: 'HEALTHY',
                  badgeTone: 'green',
                  lines: ['• 외부 포트 5432 미노출', '• /var/lib/postgresql/data 마운트']
                },
                {
                  id: 'vol',
                  x: 575,
                  y: 232,
                  w: 215,
                  h: 135,
                  tone: 'sand',
                  pulse: true,
                  title: 'Named Volume (pg_data)',
                  sub: '호스트 디스크 영속 보관',
                  badge: 'PERSISTENT',
                  badgeTone: 'amber',
                  lines: ['• 컨테이너 rm해도 데이터 유지', '• 업그레이드/재시작 시 그대로 연결']
                }
              ],
              wires: [
                { id: 'dc1', d: 'M 219 210 L 290 210', style: 'normal', label: 'api:4000', labelX: 254, labelY: 194 },
                { id: 'dc2', d: 'M 505 170 C 540 170 540 122 575 122', style: 'ok', label: 'db:5432', labelX: 540, labelY: 122 },
                { id: 'dc3', d: 'M 682 190 L 682 232', style: 'ok', label: 'Volume Mount', labelX: 736, labelY: 212 }
              ],
              packets: [
                { wire: 'dc1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'dc2', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'dc3', kind: 'signal', count: 2, speed: 0.36 }
              ]
            }
          },
          {
            short: '볼륨 영속성: Named Volume vs Bind Mount',
            badge: 'DATA PERSISTENCE',
            badgeTone: 'green',
            title: '컨테이너 내부 파일은 삭제 시 증발합니다 — 운영 데이터는 반드시 Named Volume에 빼두세요',
            body: '<p>컨테이너가 실행 중 만드는 파일은 얇은 쓰기 레이어(Container Layer)에 저장되므로 <code>docker compose down</code>이나 이미지 업데이트로 컨테이너를 교체하는 순간 <b>모두 증발</b>합니다.</p><p>개발 중 핫 리로드에는 호스트 폴더를 직접 연결하는 <span class="term">Bind Mount</span>(<code>./src:/app/src</code>)를 쓰지만, 운영 환경의 DB·업로드 파일은 Docker가 권한과 성능을 안전하게 관리하는 <span class="term">Named Volume</span>(<code>db_data:/data</code>)을 쓰는 것이 표준입니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '절대 주의: docker compose down -v 명령어',
              text: '평소 배포할 때 습관적으로 -v(--volumes) 플래그를 붙이면 Named Volume까지 통째로 삭제되어 운영 DB 데이터가 영구 증발합니다! 볼륨 삭제는 백업 확인 후 명시적으로만 실행하세요.'
            },
            changes: [
              { type: 'add', text: '운영 DB/파일 데이터를 Named Volume으로 분리해 컨테이너 교체 시 무손실 유지' },
              { type: 'mod', text: '로컬 개발(Bind Mount)과 운영 영속성(Named Volume) 용도 분리' }
            ],
            paper: '<b>참고 문서:</b> Docker Storage Overview — Volumes vs Bind Mounts vs tmpfs',
            hud: [
              { label: '컨테이너 내부', value: '휘발성 (교체 시 삭제)', level: 'bad' },
              { label: 'Bind Mount', value: '로컬 개발 핫리로드용', level: 'neutral' },
              { label: 'Named Volume', value: '운영 DB 영속 보관 표준', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'old_c',
                  x: 24,
                  y: 62,
                  w: 225,
                  h: 135,
                  tone: 'amber',
                  faded: true,
                  title: '구버전 컨테이너 (v1.0)',
                  sub: '이미지 교체로 삭제됨',
                  badge: 'REPLACED',
                  badgeTone: 'amber',
                  lines: ['• 내부 RW 레이어는 함께 삭제', '• 데이터는 외부 볼륨에 안전']
                },
                {
                  id: 'new_c',
                  x: 24,
                  y: 235,
                  w: 225,
                  h: 135,
                  tone: 'green',
                  pulse: true,
                  title: '신버전 컨테이너 (v2.0)',
                  sub: '동일 Named Volume 재연결',
                  badge: 'NEW VERSION',
                  badgeTone: 'green',
                  lines: ['• 코드만 업그레이드 완료', '• 기존 DB 데이터 즉시 이어쓰기']
                },
                {
                  id: 'nv',
                  x: 320,
                  y: 110,
                  w: 225,
                  h: 205,
                  tone: 'blue',
                  pulse: true,
                  title: 'Named Volume',
                  sub: '/var/lib/docker/volumes/pg_data',
                  badge: 'SURVIVES RM',
                  badgeTone: 'blue',
                  lines: ['• 컨테이너 수명과 완전 분리', '• 호스트 권한 충돌 최소화', '• 정기 S3 스냅샷 백업 연동']
                },
                {
                  id: 'bm',
                  x: 590,
                  y: 110,
                  w: 205,
                  h: 205,
                  tone: 'sand',
                  title: '비교: Bind Mount / tmpfs',
                  sub: '상황별 보조 저장 방식',
                  badge: 'DEV / MEM',
                  badgeTone: 'amber',
                  lines: ['• Bind Mount: ./src 마운트', '  (개발 시 즉시 코드 반영)', '• tmpfs: RAM 전용 임시공간', '  (비밀 토큰·캐시 디스크 미기록)']
                }
              ],
              wires: [
                { id: 'vl1', d: 'M 249 130 C 285 130 285 180 320 180', style: 'muted', label: '해제', labelX: 284, labelY: 135 },
                { id: 'vl2', d: 'M 249 302 C 285 302 285 245 320 245', style: 'ok', label: '재마운트', labelX: 284, labelY: 294 },
                { id: 'vl3', d: 'M 545 212 L 590 212', style: 'muted' }
              ],
              packets: [{ wire: 'vl2', kind: 'ok', count: 3, speed: 0.42 }]
            }
          }
        ]
      },
      {
        id: 'cld-3-4-container-security',
        unit: '3-4',
        title: '컨테이너 보안: Non-root · Distroless · SBOM · 이미지 취약점 스캔',
        subtitle: '컨테이너가 뚫려도 호스트를 장악하지 못하게 막는 공급망 보안 4중 잠금장치',
        tags: [
          { text: '컨테이너 보안', tone: 'violet' },
          { text: 'DevSecOps', tone: 'sand' }
        ],
        goals: [
          '기본 root(UID 0) 컨테이너 실행의 위험성과 USER non-root · Read-only rootfs 방어 원리 이해',
          '쉘(/bin/sh)과 패키지 매니저(apt/curl)를 아예 없앤 Distroless 이미지의 공격 표면 축소 효과 파악',
          'CI 파이프라인에서 Trivy 취약점 스캔, SBOM 생성, 이미지 서명(Cosign)으로 공급망을 검증하는 흐름 이해'
        ],
        legend: [
          { kind: 'bad', label: 'root 탈취 · 악성 도구 실행 차단' },
          { kind: 'ok', label: 'Non-root · Distroless · 스캔 통과' },
          { kind: 'signal', label: 'SBOM & 서명 검증' }
        ],
        steps: [
          {
            short: 'Non-root & Distroless 경화',
            badge: 'HARDENING',
            badgeTone: 'violet',
            title: '쉘(/bin/sh)과 root 권한을 빼앗으면 해커가 앱을 뚫어도 아무것도 실행할 수 없습니다',
            body: '<p>Dockerfile에 <code>USER</code>를 적지 않으면 컨테이너 내부 프로세스는 기본으로 <b>root(UID 0)</b>로 돕니다. 만약 커널 취약점이나 마운트 실수가 겹치면 공격자가 호스트까지 장악(Container Escape)할 수 있습니다.</p><p>실전 보안 표준은 ① <code>USER 10001</code> <b>Non-root 실행</b>, ② 파일시스템 <b>Read-only</b> 설정, ③ 불필요한 Linux Capabilities 제거(<code>drop: ALL</code>), ④ 아예 <code>bash</code>·<code>curl</code>·<code>apt</code>가 없는 Google <span class="term">Distroless</span> 베이스 이미지 사용입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 도구가 없는 빈 방에 가두기',
              text: '일반 ubuntu 이미지로 운영하면 도둑이 들어왔을 때 방 안에 망치(curl), 드라이버(bash), 열쇠(root)가 다 놓여 있는 셈입니다. Distroless + Non-root는 방 안에 앱 바이너리 딱 하나만 남겨 공격자가 2차 침투를 못 하게 막습니다.'
            },
            changes: [
              { type: 'add', text: 'USER non-root + readOnlyRootFilesystem + drop ALL Capabilities 적용' },
              { type: 'del', text: 'Distroless 채택으로 쉘(/bin/sh)·패키지 매니저·불필요 바이너리 전면 제거' }
            ],
            paper: '<b>참고 표준:</b> CIS Docker Benchmark &amp; NIST SP 800-190 (Application Container Security Guide)',
            hud: [
              { label: '실행 권한', value: 'UID 10001 (Non-root)', level: 'good' },
              { label: '베이스 이미지', value: 'Distroless (쉘 없음)', level: 'good' },
              { label: '루트 파일시스템', value: 'Read-Only 잠금', level: 'good' }
            ],
            diagram: {
              banners: [
                {
                  type: 'wall',
                  x: 410,
                  y1: 30,
                  y2: 400,
                  label: '컨테이너 보안 경화 경계 (Hardening)',
                  tone: 'green'
                }
              ],
              nodes: [
                {
                  id: 'vuln',
                  x: 24,
                  y: 72,
                  w: 345,
                  h: 280,
                  tone: 'red',
                  faded: true,
                  pulse: 'bad',
                  title: '취약한 기본 컨테이너',
                  sub: 'FROM ubuntu:latest (기본 root)',
                  badge: 'HIGH RISK',
                  badgeTone: 'red',
                  lines: [
                    '• UID 0 (root)로 앱 실행',
                    '• /bin/sh · curl · wget · apt 포함',
                    '• 파일시스템 쓰기 가능 → 악성코드 설치',
                    '• CVE 취약점 100+건 잠복'
                  ]
                },
                {
                  id: 'hard',
                  x: 448,
                  y: 72,
                  w: 345,
                  h: 280,
                  tone: 'green',
                  pulse: true,
                  title: '경화된 프로덕션 컨테이너',
                  sub: 'Distroless + Non-root + Read-Only',
                  badge: 'HARDENED',
                  badgeTone: 'green',
                  lines: [
                    '• USER 10001:10001 (비특권 계정)',
                    '• 쉘·패키지 매니저 0개 (RCE 무력화)',
                    '• readOnlyRootFilesystem: true',
                    '• Capabilities: DROP ALL 적용'
                  ]
                }
              ],
              wires: [
                { id: 'cs1', d: 'M 369 212 L 448 212', style: 'ok', label: '보안 경화', labelX: 409, labelY: 194 }
              ],
              packets: [{ wire: 'cs1', kind: 'ok', count: 3, speed: 0.4 }]
            }
          },
          {
            short: 'SBOM · 취약점 스캔 · 이미지 서명',
            badge: 'SUPPLY CHAIN',
            badgeTone: 'blue',
            title: '빌드 직후 Trivy로 Critical CVE를 차단하고, SBOM과 Cosign 서명을 붙여 배포합니다',
            body: '<p>내 코드가 완벽해도 오픈소스 라이브러리(예: Log4j, OpenSSL)에 치명적 취약점이 숨어 있을 수 있습니다. 그래서 현대 CI/CD는 컨테이너 이미지를 빌드하자마자 <span class="term">Trivy / Grype</span>로 취약점을 자동 스캔해 <b>Critical/High CVE가 나오면 배포를 즉시 차단(Fail-fast)</b>합니다.</p><p>또한 이미지 안에 어떤 패키지가 들어있는지 식품 성분표처럼 기록한 <span class="term">SBOM(Software Bill of Materials)</span>을 생성하고, <span class="term">Cosign(Sigstore)</span>으로 암호화 서명을 붙여 위변조되지 않은 이미지만 쿠버네티스 클러스터에 들어가게 검증합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '실무 필수 습관: :latest 태그 금지, 불변 SHA256 Digest 고정',
              text: 'image: nginx:latest는 어제와 오늘 이미지가 달라질 수 있고 공격자가 태그를 덮어쓸 수도 있습니다. 운영 매니페스트에는 항상 버전 태그 또는 sha256 다이제스트를 고정하세요.'
            },
            changes: [
              { type: 'add', text: 'CI 단계에서 Trivy CVE 스캔 게이트로 취약 이미지 레지스트리 유입 차단' },
              { type: 'add', text: 'SBOM(SPDX/CycloneDX) 부착 + Cosign 서명으로 공급망 무결성 보장' }
            ],
            paper: '<b>참고 프레임워크:</b> SLSA (Supply-chain Levels for Software Artifacts) &amp; CNCF Sigstore/Cosign',
            hud: [
              { label: 'CVE 게이트', value: 'Critical 0건만 배포', level: 'good' },
              { label: 'SBOM', value: '모든 패키지 성분표 기록', level: 'good' },
              { label: 'Admission 검증', value: 'Cosign 서명 확인 후 실행', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'bld',
                  x: 24,
                  y: 115,
                  w: 170,
                  h: 190,
                  tone: 'blue',
                  title: '① CI 이미지 빌드',
                  sub: 'app@sha256:9f2a...',
                  badge: 'DIGEST PIN',
                  badgeTone: 'blue',
                  lines: ['• :latest 태그 금지', '• SBOM(SPDX) 자동 생성']
                },
                {
                  id: 'scan',
                  x: 235,
                  y: 115,
                  w: 175,
                  h: 190,
                  tone: 'amber',
                  pulse: true,
                  title: '② Trivy CVE 스캔',
                  sub: 'OS · 언어 패키지 검사',
                  badge: 'SEC GATE',
                  badgeTone: 'amber',
                  lines: ['• Critical 발견 → 빌드 실패', '• 패치 버전 업그레이드 유도']
                },
                {
                  id: 'sign',
                  x: 452,
                  y: 115,
                  w: 165,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: '③ Cosign 서명',
                  sub: 'OIDC 키리스 서명',
                  badge: 'SIGNED',
                  badgeTone: 'violet',
                  lines: ['• 레지스트리에 서명 첨부', '• 위변조 여부 증명']
                },
                {
                  id: 'k8s',
                  x: 655,
                  y: 115,
                  w: 140,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: '④ 운영 클러스터',
                  sub: 'Kyverno 검증',
                  badge: 'VERIFIED',
                  badgeTone: 'green',
                  lines: ['• 미서명 이미지 차단', '• 안전 실행']
                }
              ],
              wires: [
                { id: 'scn1', d: 'M 194 210 L 235 210', style: 'normal' },
                { id: 'scn2', d: 'M 410 210 L 452 210', style: 'ok', label: '0 CVE', labelX: 431, labelY: 194 },
                { id: 'scn3', d: 'M 617 210 L 655 210', style: 'ok', label: '서명OK', labelX: 636, labelY: 194 }
              ],
              packets: [
                { wire: 'scn1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'scn2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'scn3', kind: 'signal', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
