import type { CourseModule } from '@diagram-hub/shared';

export const cloudStage6_7: CourseModule[] = [
  {
    id: 'cld-m6',
    code: 'Stage 6',
    title: 'IaC · CI/CD & 무중단 배포 자동화',
    color: '#0891b2',
    lessons: [
      {
        id: 'cld-6-1-terraform-iac',
        unit: '6-1',
        title: 'Infrastructure as Code: Terraform State · Plan · Apply & Drift 방지',
        subtitle: 'AWS 콘솔 마우스 클릭(ClickOps)을 버리고 코드 한 줄로 똑같은 인프라를 재현하는 IaC 실전 원리',
        tags: [
          { text: 'Terraform', tone: 'violet' },
          { text: 'IaC', tone: 'mint' }
        ],
        goals: [
          'ClickOps의 재현 불가·감사 누락 문제와 선언형 IaC(Terraform / OpenTofu)의 결정적 장점 이해',
          'Write → Plan(변경 미리보기) → Apply(실제 반영) 워크플로와 Remote State Lock의 필요성 파악',
          '콘솔 수동 수정으로 생기는 Infrastructure Drift의 위험성과 CI 자동 탐지·차단 방법 습득'
        ],
        legend: [
          { kind: 'data', label: 'HCL 코드 / Plan Diff' },
          { kind: 'ok', label: 'Remote State 잠금 & 반영' },
          { kind: 'bad', label: '수동 콘솔 변경(Drift) 충돌' }
        ],
        steps: [
          {
            short: 'Terraform Plan · Apply & Remote State',
            badge: 'IAC WORKFLOW',
            badgeTone: 'violet',
            title: 'Plan으로 무엇이 생성·삭제될지 PR에서 리뷰하고, 원격 State 잠금으로 팀 충돌을 막습니다',
            body: '<p>웹 콘솔을 클릭해 VPC·방화벽·DB를 만드는 방식(ClickOps)은 담당자가 퇴사하면 아무도 똑같이 재현할 수 없고, 실수로 설정을 바꿔도 기록이 남지 않습니다. <span class="term">IaC(Infrastructure as Code)</span>는 인프라를 Git 코드로 선언해 리뷰·버전관리·복제를 자동화합니다.</p><p>Terraform은 현재 클라우드 상태를 기록한 <span class="term">State 파일(terraform.tfstate)</span>과 내 코드를 비교해 <code>terraform plan</code>으로 변경점(<code>+생성 / ~수정 / -삭제</code>)을 먼저 보여줍니다. 팀 협업 시 State는 반드시 <b>S3 원격 저장소 + State Lock</b>으로 관리해 두 명이 동시에 Apply하다 인프라가 꼬이는 사고를 막습니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '치명적 실수: terraform.tfstate를 Git에 커밋하거나 로컬 노트북에만 보관하기',
              text: 'State 파일에는 DB 초기 비밀번호나 리소스 민감 정보가 평문으로 들어 있을 수 있어 Git에 올리면 보안 사고가 납니다. 암호화된 원격 백엔드(S3 + Lockfile/DynamoDB)에 보관하세요.'
            },
            changes: [
              { type: 'add', text: 'Git PR에서 terraform plan 결과(생성·수정·삭제)를 코드 리뷰 후 Apply' },
              { type: 'add', text: '원격 State 암호화 저장 + 동시 실행 잠금(State Lock) 적용' }
            ],
            paper: '<b>참고 도서:</b> Yevgeniy Brikman (2022), <i>Terraform: Up &amp; Running</i> (3rd ed., O\'Reilly)',
            hud: [
              { label: 'Plan 검증', value: '+생성 / ~수정 / -삭제 미리보기', level: 'good' },
              { label: 'State 관리', value: 'S3 암호화 + Lock 필수', level: 'good' },
              { label: '재현성', value: 'Dev/Prod 동일 모듈 복제', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'git',
                  x: 24,
                  y: 115,
                  w: 185,
                  h: 190,
                  tone: 'blue',
                  title: '① Git (HCL 코드)',
                  sub: 'vpc.tf · rds.tf · eks.tf',
                  badge: 'PR REVIEW',
                  badgeTone: 'blue',
                  lines: ['• 인프라 변경도 코드 리뷰', '• 모듈화로 dev/prod 재사용']
                },
                {
                  id: 'plan',
                  x: 265,
                  y: 62,
                  w: 225,
                  h: 135,
                  tone: 'violet',
                  pulse: true,
                  title: '② CI: terraform plan',
                  sub: '코드 vs State 차이(Diff) 계산',
                  badge: 'DRY-RUN',
                  badgeTone: 'violet',
                  lines: ['• +1 생성, ~1 수정, -0 삭제', '• 의도치 않은 DB 삭제 사전 발견!']
                },
                {
                  id: 'state',
                  x: 265,
                  y: 235,
                  w: 225,
                  h: 135,
                  tone: 'sand',
                  pulse: true,
                  title: 'Remote State + Lock',
                  sub: 'S3 암호화 저장 + 동시성 잠금',
                  badge: 'STATE LOCK',
                  badgeTone: 'amber',
                  lines: ['• 팀원 동시 Apply 충돌 방지', '• 버전닝으로 State 손상 복구']
                },
                {
                  id: 'cld',
                  x: 560,
                  y: 115,
                  w: 230,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: '③ Merge → Apply',
                  sub: 'AWS / GCP / OCI 실제 반영',
                  badge: 'APPLIED',
                  badgeTone: 'green',
                  lines: ['• VPC · Subnet · RDS 자동 구축', '• DR 리전도 명령 1줄로 복제']
                }
              ],
              wires: [
                { id: 'ia1', d: 'M 209 175 C 238 175 238 130 265 130', style: 'normal', label: 'PR', labelX: 236, labelY: 134 },
                { id: 'ia2', d: 'M 377 197 L 377 235', style: 'ok', label: 'Lock/조회', labelX: 424, labelY: 216 },
                { id: 'ia3', d: 'M 490 130 C 525 130 525 185 560 185', style: 'ok', label: 'Apply', labelX: 525, labelY: 135 }
              ],
              packets: [
                { wire: 'ia1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'ia2', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 'ia3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Drift(설정 표류) 탐지와 방지',
            badge: 'DRIFT CONTROL',
            badgeTone: 'amber',
            title: '급하다고 콘솔에서 손으로 포트를 열면(Drift), 다음 배포 때 코드가 덮어쓰며 장애가 터집니다',
            body: '<p>장애가 급하다고 누군가 AWS 콘솔에 들어가 방화벽 규칙이나 인스턴스 타입을 수동으로 바꾸면, <b>Git 코드와 실제 클라우드 인프라가 어긋나는 <span class="term">Drift(표류)</span></b>가 발생합니다.</p><p>며칠 뒤 다른 팀원이 모르고 <code>terraform apply</code>를 실행하면 수동으로 고친 긴급 설정이 흔적도 없이 되돌아가며 대형 장애가 재발합니다. 운영 계정은 콘솔 쓰기 권한을 ReadOnly로 제한하고, 매일 밤 CI 스케줄로 <b>Drift Detection(<code>plan -detailed-exitcode</code>)</b>을 돌려 불일치를 즉시 알림 받아야 합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '초보자 비유: 설계도 없이 건물 벽을 뚫고 리모델링하기',
              text: '설계도(Git 코드)를 고치지 않고 현장(콘솔)에서 마음대로 배선을 옮기면, 다음 시공팀(CI/CD)이 원래 설계도대로 공사하다가 배선을 끊어먹게 됩니다.'
            },
            changes: [
              { type: 'del', text: '운영 환경 콘솔 수동 변경(ClickOps) 권한 제거 → ReadOnly 전환' },
              { type: 'add', text: '일일 자동 Drift 감지 잡으로 코드와 실제 인프라의 100% 일치 유지' }
            ],
            paper: '<b>참고 가이드:</b> HashiCorp Terraform Drift Detection &amp; Immutable Infrastructure Practices',
            hud: [
              { label: 'Drift 원인', value: '콘솔 수동 수정(ClickOps)', level: 'bad' },
              { label: '예방책', value: '운영 콘솔 ReadOnly + CI Apply', level: 'good' },
              { label: '자동 탐지', value: '야간 Scheduled Plan 알람', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'man',
                  x: 24,
                  y: 55,
                  w: 225,
                  h: 135,
                  tone: 'red',
                  pulse: 'bad',
                  title: '콘솔 수동 변경 발생!',
                  sub: '누군가 SG 포트 수동 추가',
                  badge: 'DRIFT!',
                  badgeTone: 'red',
                  lines: ['• Git 코드에는 기록 없음', '• 다음 Apply 시 덮어쓰기 위험']
                },
                {
                  id: 'cron',
                  x: 24,
                  y: 230,
                  w: 225,
                  h: 140,
                  tone: 'blue',
                  pulse: true,
                  title: '야간 Drift 탐지 워크플로',
                  sub: 'terraform plan -refresh-only',
                  badge: 'AUTO CHECK',
                  badgeTone: 'blue',
                  lines: ['• 매일 새벽 코드 vs 실인프라 대조', '• 변경 감지 시 Exit Code 2 반환']
                },
                {
                  id: 'det',
                  x: 315,
                  y: 115,
                  w: 215,
                  h: 190,
                  tone: 'amber',
                  title: '불일치(Diff) 즉시 경보',
                  sub: 'Slack 알림 + PR 생성 유도',
                  badge: 'DETECTED',
                  badgeTone: 'amber',
                  lines: ['• 실제 상태가 정당하면 코드 반영', '• 실수 변경이면 즉시 코드로 복원']
                },
                {
                  id: 'sync',
                  x: 590,
                  y: 115,
                  w: 200,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: '단일 진실 공급원 회복',
                  sub: 'Git Code == Cloud Infra',
                  badge: '100% SYNC',
                  badgeTone: 'green',
                  lines: ['• 운영 계정 콘솔 쓰기 차단', '• 오직 CI 파이프라인만 변경']
                }
              ],
              wires: [
                { id: 'df1', d: 'M 249 122 C 282 122 282 175 315 175', style: 'bad' },
                { id: 'df2', d: 'M 249 300 C 282 300 282 245 315 245', style: 'normal' },
                { id: 'df3', d: 'M 530 210 L 590 210', style: 'ok', label: '일치 복구', labelX: 560, labelY: 194 }
              ],
              packets: [
                { wire: 'df1', kind: 'bad', count: 2, speed: 0.36 },
                { wire: 'df2', kind: 'signal', count: 2, speed: 0.38 },
                { wire: 'df3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-6-2-cicd-pipeline',
        unit: '6-2',
        title: 'GitHub Actions CI/CD 파이프라인 · 테스트 자동화 · 컨테이너 레지스트리',
        subtitle: 'git push 한 번으로 린트·테스트·보안 스캔·이미지 빌드·운영 배포까지 사람 손 없이 완주하는 공장 라인',
        tags: [
          { text: 'CI/CD', tone: 'blue' },
          { text: 'GitHub Actions', tone: 'mint' }
        ],
        goals: [
          'CI(지속적 통합: PR마다 자동 빌드·테스트·보안 검증)와 CD(지속적 배포: 아티팩트 자동 승격)의 역할 구분',
          'Build Once, Deploy Many(단일 SHA 태그 이미지를 Staging → Prod 승격) 원칙 이해',
          'GitHub OIDC 인증, 빌드 캐싱, 승인 게이트(Environment Protection)로 빠르고 안전한 파이프라인 구축'
        ],
        legend: [
          { kind: 'data', label: 'CI 품질·보안 검증 통과' },
          { kind: 'ok', label: '불변 이미지 승격·배포' },
          { kind: 'bad', label: '테스트/스캔 실패 시 즉시 중단' }
        ],
        steps: [
          {
            short: 'CI 자동 검증 파이프라인 (PR 게이트)',
            badge: 'CONTINUOUS INT',
            badgeTone: 'blue',
            title: 'PR을 열자마자 린트·타입체크·단위테스트·CVE 스캔이 병렬로 돌아 불량 코드를 main 앞에서 막습니다',
            body: '<p><span class="term">CI(Continuous Integration)</span>는 개발자가 Pull Request를 올릴 때마다 자동화된 품질 문지기가 작동해 <b>깨진 코드가 main 브랜치에 합쳐지는 것을 원천 차단</b>하는 체계입니다.</p><p>GitHub Actions에서 Lint · TypeScript 검사 · Unit/Integration Test · 보안 스캔을 <b>병렬 Job</b>으로 실행하고 <code>actions/cache</code>와 Docker Buildx 캐시를 켜면, 15분 걸리던 검증을 2~3분 내로 줄여 개발자 피드백 속도를 극대화합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 자동차 공장의 자동 불량 검사 라인',
              text: '작업자가 조립한 부품(PR)을 수작업으로 눈대중 검사하는 대신, 컨베이어 벨트(CI)를 통과시키며 브레이크·엔진·안전벨트(테스트·보안 스캔)가 하나라도 불합격이면 출고(Merge)를 자동 거부합니다.'
            },
            changes: [
              { type: 'add', text: 'PR 생성 시 Lint · Test · Build · Trivy 보안 스캔 자동 병렬 실행' },
              { type: 'add', text: 'Branch Protection Rule로 모든 CI 체크 통과 + 1인 리뷰 없이 Merge 불가' }
            ],
            paper: '<b>참고 도서:</b> Jez Humble &amp; David Farley (2010), <i>Continuous Delivery</i>, Addison-Wesley',
            hud: [
              { label: 'PR 품질 게이트', value: 'Lint · Test · CVE 자동화', level: 'good' },
              { label: '병렬 실행', value: '피드백 2~3분 이내', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'pr',
                  x: 24,
                  y: 120,
                  w: 170,
                  h: 180,
                  tone: 'sand',
                  pulse: true,
                  title: 'Pull Request',
                  sub: 'feature → main 병합 요청',
                  badge: 'TRIGGER',
                  badgeTone: 'amber',
                  lines: ['• git push 자동 트리거', '• 직접 main 푸시 금지']
                },
                {
                  id: 'j1',
                  x: 255,
                  y: 44,
                  w: 220,
                  h: 98,
                  tone: 'blue',
                  pulse: true,
                  title: 'Job 1: Lint & Typecheck',
                  sub: 'ESLint · tsc --noEmit',
                  badge: '30s',
                  badgeTone: 'blue'
                },
                {
                  id: 'j2',
                  x: 255,
                  y: 166,
                  w: 220,
                  h: 98,
                  tone: 'green',
                  pulse: true,
                  title: 'Job 2: Unit & API Tests',
                  sub: 'Vitest · Testcontainers DB',
                  badge: '90s',
                  badgeTone: 'green'
                },
                {
                  id: 'j3',
                  x: 255,
                  y: 288,
                  w: 220,
                  h: 98,
                  tone: 'violet',
                  pulse: true,
                  title: 'Job 3: Secret & CVE Scan',
                  sub: 'Gitleaks · Trivy 취약점 검사',
                  badge: '40s',
                  badgeTone: 'violet'
                },
                {
                  id: 'mrg',
                  x: 545,
                  y: 115,
                  w: 245,
                  h: 190,
                  tone: 'green',
                  title: 'Branch Protection 게이트',
                  sub: '전체 통과 + 리뷰 승인 → Merge',
                  badge: 'SAFE MERGE',
                  badgeTone: 'green',
                  lines: ['• 하나라도 실패 → Merge 버튼 잠금', '• 통과 시 main 반영 & CD 시작', '• 항상 배포 가능한 main 유지']
                }
              ],
              wires: [
                { id: 'ci1', d: 'M 194 170 C 225 170 225 93 255 93', style: 'normal' },
                { id: 'ci2', d: 'M 194 210 L 255 210', style: 'ok' },
                { id: 'ci3', d: 'M 194 250 C 225 250 225 337 255 337', style: 'normal' },
                { id: 'ci4', d: 'M 475 93 C 510 93 510 170 545 170', style: 'ok' },
                { id: 'ci5', d: 'M 475 215 L 545 215', style: 'ok' },
                { id: 'ci6', d: 'M 475 337 C 510 337 510 250 545 250', style: 'ok' }
              ],
              packets: [
                { wire: 'ci1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'ci2', kind: 'ok', count: 2, speed: 0.4 },
                { wire: 'ci3', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'ci5', kind: 'ok', count: 3, speed: 0.44 }
              ]
            }
          },
          {
            short: 'Build Once, Deploy Many (레지스트리 승격)',
            badge: 'CONTINUOUS DELIV',
            badgeTone: 'green',
            title: 'Staging에서 검증한 바로 그 이미지(git-sha)를 다시 빌드하지 않고 Production으로 승격합니다',
            body: '<p><span class="term">CD(Continuous Delivery/Deployment)</span>의 철칙은 <b>Build Once, Deploy Many</b>입니다. main에 머지될 때 Docker 이미지를 <b>딱 한 번 빌드</b>해 <code>app:sha-8f3c12a</code> 태그로 레지스트리(GHCR/ECR)에 푸시합니다.</p><p>그 이미지를 먼저 <b>Staging</b>에 자동 배포해 E2E 테스트를 통과하면, Production으로 승격할 때 코드를 다시 빌드하지 않고 <b>완벽히 동일한 이미지 Digest</b>를 OIDC 임시 권한으로 배포합니다. 그래서 스테이징과 운영의 바이너리 차이가 0%가 됩니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'DORA 4대 성과 지표로 팀의 배포 역량을 측정하세요',
              text: 'Google DORA 연구에 따르면 최상위(Elite) 팀은 ① 배포 빈도(하루 수회), ② 변경 리드타임(< 1시간), ③ 변경 실패율(< 5%), ④ 장애 복구 시간(< 1시간)이 모두 탁월하며, 비결은 작은 단위의 잦은 자동 배포입니다.'
            },
            changes: [
              { type: 'add', text: 'Git Commit SHA 불변 태그로 ECR/GHCR 저장 후 Staging → Prod 동일 이미지 승격' },
              { type: 'add', text: 'Production 환경 승인 게이트 + 배포 직후 자동 Smoke Test & 롤백 연동' }
            ],
            paper: '<b>참고 연구:</b> Nicole Forsgren, Jez Humble &amp; Gene Kim (2018), <i>Accelerate</i> (DORA 4 Metrics)',
            hud: [
              { label: '아티팩트 원칙', value: 'Build Once, Deploy Many', level: 'good' },
              { label: '이미지 태그', value: '불변 Git SHA / Digest', level: 'good' },
              { label: '클라우드 인증', value: 'GitHub OIDC (키 0개)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'reg',
                  x: 24,
                  y: 115,
                  w: 205,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: 'Container Registry',
                  sub: 'GHCR / AWS ECR (불변 저장)',
                  badge: 'SHA-8F3C12',
                  badgeTone: 'violet',
                  lines: ['• main 머지 시 1회만 빌드', '• OIDC 인증으로 안전 푸시', '• Cosign 서명 부착 완료']
                },
                {
                  id: 'stg',
                  x: 295,
                  y: 115,
                  w: 205,
                  h: 190,
                  tone: 'blue',
                  pulse: true,
                  title: 'Staging 자동 배포',
                  sub: '동일 SHA 이미지 실행',
                  badge: 'E2E TEST',
                  badgeTone: 'blue',
                  lines: ['• Smoke / Playwright E2E 검증', '• 실제 운영과 동일한 스펙 축소판']
                },
                {
                  id: 'prd',
                  x: 565,
                  y: 115,
                  w: 225,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: 'Production 승격 배포',
                  sub: '재빌드 0회 · 무중단 전환',
                  badge: 'PROMOTED',
                  badgeTone: 'green',
                  lines: ['• Environment 승인/자동 게이트', '• Canary/Rolling 무중단 전환', '• 이상 지표 시 자동 롤백']
                }
              ],
              wires: [
                { id: 'cd1', d: 'M 229 210 L 295 210', style: 'normal', label: '동일 이미지', labelX: 262, labelY: 194 },
                { id: 'cd2', d: 'M 500 210 L 565 210', style: 'ok', label: 'E2E 통과', labelX: 532, labelY: 194 }
              ],
              packets: [
                { wire: 'cd1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'cd2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-6-3-zero-downtime',
        unit: '6-3',
        title: '무중단 배포 3대 전략: Rolling Update · Blue-Green · Canary 점진 배포',
        subtitle: '"새벽 2시 점검 중입니다" 화면을 없애고, 버그가 나도 5초 만에 롤백하는 3가지 배포 전략 비교',
        tags: [
          { text: '무중단 배포', tone: 'mint' },
          { text: 'Blue-Green/Canary', tone: 'blue' }
        ],
        goals: [
          'Rolling Update(순차 교체 · 저비용)의 동작과 구/신버전 공존 시 하위 호환성 주의점 이해',
          'Blue-Green(완전 분리 환경 즉시 스위치 · 1초 롤백 · 인프라 2배 비용)의 장단점 파악',
          'Canary(5% → 25% → 100% 점진 검증 · 피해 반경 극소화 · 자동 메트릭 판정) 원리 습득'
        ],
        legend: [
          { kind: 'ok', label: '안정 버전(v1) 정상 처리' },
          { kind: 'signal', label: '신규 버전(v2) 점진 검증' },
          { kind: 'bad', label: '이상 감지 시 즉시 롤백' }
        ],
        steps: [
          {
            short: 'Rolling Update (순차 교체)',
            badge: 'ROLLING',
            badgeTone: 'blue',
            title: 'Rolling Update는 새 Pod 1개가 Readiness를 통과한 뒤 구 Pod 1개를 끄는 식으로 추가 비용 없이 교체합니다',
            body: '<p>쿠버네티스 Deployment의 기본 전략인 <span class="term">Rolling Update</span>는 <code>maxSurge: 1, maxUnavailable: 0</code> 설정으로 새 버전(v2) Pod를 하나씩 띄워 Readiness Probe가 통과할 때마다 구버전(v1)을 하나씩 Graceful Shutdown 합니다.</p><p>인프라를 2배로 늘릴 필요가 없어 경제적이지만, <b>교체 도중 v1과 v2가 동시에 서비스</b>되므로 API 응답 형식이나 DB 스키마가 반드시 하위 호환(Backward Compatible)되어야 합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '주의: 롤링 중 진행 중인 요청이 502로 끊기는 현상 방지',
              text: 'kube-proxy 규칙이 전파되기 전에 컨테이너가 즉시 꺼지면 502 에러가 튈 수 있습니다. preStop 훅으로 5초 sleep 후 SIGTERM을 받아 기존 연결을 마무리(Graceful Drain)하게 하세요.'
            },
            changes: [
              { type: 'add', text: 'maxSurge=1, maxUnavailable=0 + Readiness Probe로 무중단 순차 교체' },
              { type: 'add', text: 'preStop sleep 5초로 로드밸런서 전파 지연 중 502 에러 방지' }
            ],
            paper: '<b>참고 문서:</b> Kubernetes Deployments — Rolling Update Strategy &amp; Graceful Termination',
            hud: [
              { label: '추가 비용', value: '최소 (+1 Pod)', level: 'good' },
              { label: '롤백 속도', value: '보통 (재롤링 소요)', level: 'warn' },
              { label: '전제조건', value: 'v1·v2 동시 공존 호환', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'lb',
                  x: 24,
                  y: 120,
                  w: 185,
                  h: 180,
                  tone: 'blue',
                  pulse: true,
                  title: 'Service / LB',
                  sub: 'Ready Pod에만 트래픽 전달',
                  badge: 'ZERO 502',
                  badgeTone: 'blue',
                  lines: ['• v2 Ready 확인 후 편입', '• v1 Drain 후 안전 종료']
                },
                {
                  id: 'p1',
                  x: 280,
                  y: 44,
                  w: 225,
                  h: 98,
                  tone: 'green',
                  pulse: true,
                  title: 'Pod #1 (v2.0 신규)',
                  sub: 'Readiness OK · 교체 완료',
                  badge: 'v2 LIVE',
                  badgeTone: 'green'
                },
                {
                  id: 'p2',
                  x: 280,
                  y: 166,
                  w: 225,
                  h: 98,
                  tone: 'green',
                  pulse: true,
                  title: 'Pod #2 (v2.0 신규)',
                  sub: 'Readiness OK · 교체 완료',
                  badge: 'v2 LIVE',
                  badgeTone: 'green'
                },
                {
                  id: 'p3',
                  x: 280,
                  y: 288,
                  w: 225,
                  h: 98,
                  tone: 'amber',
                  faded: true,
                  title: 'Pod #3 (v1.0 종료 중)',
                  sub: 'preStop Drain → SIGTERM',
                  badge: 'DRAINING',
                  badgeTone: 'amber'
                },
                {
                  id: 'note',
                  x: 565,
                  y: 100,
                  w: 225,
                  h: 220,
                  tone: 'sand',
                  title: 'Rolling 핵심 체크',
                  sub: '안전한 순차 교체 공식',
                  badge: 'CHECKLIST',
                  badgeTone: 'amber',
                  lines: [
                    '• maxUnavailable: 0',
                    '• Readiness Probe 필수',
                    '• preStop 5초 대기 훅',
                    '• v1/v2 API 하위 호환 유지'
                  ]
                }
              ],
              wires: [
                { id: 'ru1', d: 'M 209 165 C 245 165 245 93 280 93', style: 'ok' },
                { id: 'ru2', d: 'M 209 210 L 280 210', style: 'ok' },
                { id: 'ru3', d: 'M 209 255 C 245 255 245 337 280 337', style: 'muted', label: '제외됨', labelX: 245, labelY: 326 },
                { id: 'ru4', d: 'M 505 210 L 565 210', style: 'muted' }
              ],
              packets: [
                { wire: 'ru1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'ru2', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Blue-Green (즉시 전환 · 즉시 롤백)',
            badge: 'BLUE-GREEN',
            badgeTone: 'green',
            title: 'Blue-Green은 새 환경(Green)을 통째로 띄워 검증한 뒤 로드밸런서 스위치를 1초 만에 넘깁니다',
            body: '<p><span class="term">Blue-Green 배포</span>는 현재 운영 중인 <b>Blue(v1)</b> 환경을 그대로 둔 채, 옆에 똑같은 규모의 <b>Green(v2)</b> 환경을 완전히 새로 구축합니다. 내부 테스트로 Green을 끝까지 검증한 뒤, 로드밸런서 라우터를 <code>Blue → Green</code>으로 한 번에 전환합니다.</p><p>문제가 발견되면 스위치를 다시 Blue로 돌리면 <b>1초 만에 완벽한 롤백</b>이 끝납니다. 단, 전환 시점에 컴퓨팅 자원이 일시적으로 2배 필요하며, <b>두 환경이 같은 DB를 공유할 때 스키마 호환성</b>을 반드시 지켜야 합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 공연장 회전 무대',
              text: '관객 앞에서 A 무대(Blue)를 철거하고 B 무대(Green)를 짓지 않습니다. 커튼 뒤에서 B 무대를 완벽히 세팅해 둔 뒤 스위치를 눌러 1초 만에 무대를 회전시킵니다.'
            },
            changes: [
              { type: 'add', text: 'Green 환경 사전 검증 완료 후 LB 타깃 그룹 일괄 스위치(다운타임 0초)' },
              { type: 'add', text: '치명적 오류 발생 시 대기 중인 Blue 환경으로 1초 즉시 롤백' }
            ],
            paper: '<b>참고 아티클:</b> Martin Fowler (2010), <i>BlueGreenDeployment</i> (martinfowler.com)',
            hud: [
              { label: '전환/롤백 시간', value: '< 1초 (즉시 스위치)', level: 'good' },
              { label: '일시 인프라 비용', value: '2배 (전환 후 구환경 회수)', level: 'warn' },
              { label: '버전 공존', value: '없음 (깔끔한 일괄 전환)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'sw',
                  x: 24,
                  y: 115,
                  w: 220,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: 'ALB / Router 스위치',
                  sub: 'Blue → Green 즉시 전환',
                  badge: 'INSTANT SWITCH',
                  badgeTone: 'violet',
                  lines: ['• 검증 완료 시 100% Green 전환', '• 이상 시 1초 만에 Blue 복귀']
                },
                {
                  id: 'blue',
                  x: 325,
                  y: 48,
                  w: 245,
                  h: 140,
                  tone: 'blue',
                  faded: true,
                  title: 'Blue 환경 (v1.0 · 대기)',
                  sub: '롤백 대비 30분간 대기 유지',
                  badge: '0% STANDBY',
                  badgeTone: 'blue',
                  lines: ['• 문제 생기면 즉시 100% 복원', '• 안정화 확인 후 종료해 비용 절감']
                },
                {
                  id: 'green',
                  x: 325,
                  y: 230,
                  w: 245,
                  h: 145,
                  tone: 'green',
                  pulse: true,
                  title: 'Green 환경 (v2.0 · 활성)',
                  sub: '사전 테스트 통과 · 100% 서비스',
                  badge: '100% LIVE',
                  badgeTone: 'green',
                  lines: ['• 구버전과 혼재 없이 깔끔 전환', '• 공유 DB와 하위 호환 필수']
                },
                {
                  id: 'db',
                  x: 630,
                  y: 115,
                  w: 162,
                  h: 190,
                  tone: 'sand',
                  title: '공유 Database',
                  sub: 'Blue & Green 공통',
                  badge: 'COMPATIBLE',
                  badgeTone: 'amber',
                  lines: ['• 파괴적 컬럼 삭제 금지', '• Expand-Contract 필수']
                }
              ],
              wires: [
                { id: 'bg1', d: 'M 244 170 C 285 170 285 118 325 118', style: 'muted', label: '롤백 경로', labelX: 284, labelY: 120 },
                { id: 'bg2', d: 'M 244 250 C 285 250 285 302 325 302', style: 'ok', label: '100% 전환', labelX: 284, labelY: 295 },
                { id: 'bg3', d: 'M 570 302 C 600 302 600 225 630 225', style: 'ok' }
              ],
              packets: [
                { wire: 'bg2', kind: 'ok', count: 4, speed: 0.44 },
                { wire: 'bg3', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'Canary 점진 배포 (피해 반경 5% 봉쇄)',
            badge: 'CANARY',
            badgeTone: 'violet',
            title: 'Canary는 먼저 5~10% 트래픽만 v2에 흘려 지표를 실전 검증한 뒤 25% → 100%로 자동 승격합니다',
            body: '<p>Blue-Green도 전환 직후 100% 사용자에게 한꺼번에 버그가 노출될 위험은 있습니다. <span class="term">Canary(카나리아) 배포</span>는 탄광에 카나리아를 먼저 넣어 유독가스를 확인하듯, <b>실제 트래픽의 5~10%만 새 버전(v2)</b>에 보냅니다.</p><p>Argo Rollouts 같은 도구가 Prometheus의 <b>5xx 에러율·P99 응답시간</b>을 자동 비교해 정상이면 <code>10% → 25% → 50% → 100%</code>로 점진 승격하고, 에러가 튀면 사람 개입 없이 <b>자동으로 0% 롤백</b>해 피해 반경(Blast Radius)을 극소화합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'Feature Flag(기능 플래그)와 결합하면 궁극의 안전 배포가 됩니다',
              text: '코드 배포(Deployment)와 기능 공개(Release)를 분리하세요. 내부 직원 헤더(X-Beta: true)에만 새 기능을 먼저 열어 검증한 뒤 점진적으로 전체 사용자에게 켤 수 있습니다.'
            },
            changes: [
              { type: 'add', text: '가중치 라우팅(90:10 → 75:25 → 0:100)으로 실전 트래픽 기반 점진 검증' },
              { type: 'add', text: 'Prometheus 지표 자동 판정 게이트로 이상 시 5초 내 자동 롤백' }
            ],
            paper: '<b>참고 도구 &amp; 가이드:</b> CNCF Argo Rollouts &amp; Google SRE Progressive Rollouts',
            hud: [
              { label: 'v1 (안정)', value: '90% 트래픽', level: 'good' },
              { label: 'v2 (카나리)', value: '10% 실전 검증', level: 'warn' },
              { label: '피해 반경', value: '최대 10% 봉쇄 · 자동 롤백', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'rt',
                  x: 24,
                  y: 115,
                  w: 220,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: '가중치 트래픽 라우터',
                  sub: 'Ingress / Envoy / ALB (90:10)',
                  badge: 'CANARY GATE',
                  badgeTone: 'violet',
                  lines: ['• 1단계: 10% (5분 관찰)', '• 2단계: 50% → 100% 승격', '• 이상 시 즉시 0% 롤백']
                },
                {
                  id: 'v1',
                  x: 335,
                  y: 52,
                  w: 230,
                  h: 135,
                  tone: 'green',
                  title: 'v1.0 (기존 안정 버전)',
                  sub: '90% 트래픽 안정 처리',
                  badge: '90% LIVE',
                  badgeTone: 'green',
                  lines: ['• 검증 완료된 프로덕션 버전']
                },
                {
                  id: 'v2',
                  x: 335,
                  y: 235,
                  w: 230,
                  h: 135,
                  tone: 'blue',
                  pulse: true,
                  title: 'v2.0 (신규 카나리 버전)',
                  sub: '10% 트래픽 실전 검증 중',
                  badge: '10% TEST',
                  badgeTone: 'blue',
                  lines: ['• 에러율 · P99 지연 실시간 비교']
                },
                {
                  id: 'gate',
                  x: 625,
                  y: 115,
                  w: 168,
                  h: 190,
                  tone: 'sand',
                  pulse: true,
                  title: '자동 메트릭 판정',
                  sub: 'Argo Rollouts',
                  badge: 'AUTO JUDGE',
                  badgeTone: 'amber',
                  lines: ['• 5xx < 0.1% → 승격', '• 급증 → 자동 롤백']
                }
              ],
              wires: [
                { id: 'cn1', d: 'M 244 170 C 290 170 290 120 335 120', style: 'ok', label: '90%', labelX: 290, labelY: 124 },
                { id: 'cn2', d: 'M 244 250 C 290 250 290 302 335 302', style: 'normal', label: '10%', labelX: 290, labelY: 294 },
                { id: 'cn3', d: 'M 565 120 C 595 120 595 180 625 180', style: 'ok' },
                { id: 'cn4', d: 'M 565 302 C 595 302 595 240 625 240', style: 'normal' }
              ],
              packets: [
                { wire: 'cn1', kind: 'ok', count: 4, speed: 0.42 },
                { wire: 'cn2', kind: 'signal', count: 1, speed: 0.36 },
                { wire: 'cn3', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'cn4', kind: 'meta', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-6-4-gitops-migration',
        unit: '6-4',
        title: 'GitOps(ArgoCD) 선언형 동기화 & DB 스키마 무중단 마이그레이션(Expand-Contract)',
        subtitle: 'CI가 클러스터 키를 쥐지 않는 Pull 기반 GitOps와, 서비스 중단 없이 DB 컬럼 이름을 바꾸는 3단계 기술',
        tags: [
          { text: 'GitOps/ArgoCD', tone: 'violet' },
          { text: 'DB 마이그레이션', tone: 'mint' }
        ],
        goals: [
          'Push 기반 CI 배포의 보안 한계와 Pull 기반 GitOps(ArgoCD/Flux)의 지속적 동기화·자가복구 원리 이해',
          '운영 중 컬럼 이름 변경/삭제 시 구버전 앱이 즉시 크래시 나는 이유 파악',
          'Expand(새 컬럼 추가·이중 쓰기) → Migrate(백필·읽기 전환) → Contract(구 컬럼 제거) 무중단 DB 변경 3단계 습득'
        ],
        legend: [
          { kind: 'signal', label: 'Git 감시 (Pull 동기화)' },
          { kind: 'ok', label: '이중 쓰기 · 무중단 전환' },
          { kind: 'warn', label: 'Drift 자동 자가복구' }
        ],
        steps: [
          {
            short: 'Pull 기반 GitOps (ArgoCD)',
            badge: 'GITOPS',
            badgeTone: 'violet',
            title: '외부 CI에 운영 클러스터 관리자 키를 주지 않고, 클러스터 안의 ArgoCD가 Git을 감시해 당겨옵니다',
            body: '<p>기존 <b>Push 방식</b>은 외부 CI(GitHub Actions)가 운영 쿠버네티스의 강력한 관리자 권한(kubeconfig)을 들고 <code>kubectl apply</code>를 쏘는 구조라 보안 위험이 크고, 배포 후 누가 수동으로 바꾼 Drift도 모릅니다.</p><p><span class="term">GitOps(ArgoCD / Flux)</span>는 클러스터 내부에 상주하는 에이전트가 <b>Git 매니페스트 저장소를 지속 감시(Pull)</b>합니다. Git의 이미지 태그가 바뀌면 즉시 동기화하고, 누군가 실수로 리소스를 삭제해도 Git 상태대로 자동 복구(Self-Heal)합니다. 롤백도 <code>git revert</code> 한 번이면 끝납니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'GitOps 4대 원칙 (OpenGitOps)',
              text: '1) 선언적(Declarative) · 2) 버전 관리와 불변성(Git) · 3) 자동 풀(Pulled Automatically) · 4) 지속적 조정(Continuously Reconciled). Git 커밋 이력 자체가 완벽한 운영 배포 감사 로그가 됩니다.'
            },
            changes: [
              { type: 'del', text: '외부 CI 러너에 저장하던 운영 K8s 클러스터 관리자 자격증명 제거' },
              { type: 'add', text: 'ArgoCD Pull 동기화 + 자동 Drift 복구 + git revert 즉시 롤백 체계 구축' }
            ],
            paper: '<b>참고 표준:</b> CNCF OpenGitOps Principles v1.0 &amp; ArgoCD Architecture',
            hud: [
              { label: '배포 방식', value: 'Pull 기반 (클러스터 내부)', level: 'good' },
              { label: '진실 공급원', value: 'Git Manifest Repo', level: 'good' },
              { label: '롤백 방법', value: 'git revert 1회 완료', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'ci',
                  x: 24,
                  y: 115,
                  w: 190,
                  h: 190,
                  tone: 'blue',
                  title: 'CI (빌드 전담)',
                  sub: '클러스터 접근 권한 0%',
                  badge: 'NO K8S KEY',
                  badgeTone: 'blue',
                  lines: ['• 이미지 빌드 → Registry 푸시', '• GitOps Repo에 태그 PR만 생성']
                },
                {
                  id: 'git',
                  x: 275,
                  y: 115,
                  w: 205,
                  h: 190,
                  tone: 'violet',
                  pulse: true,
                  title: 'GitOps Manifest Repo',
                  sub: 'Desired State (Kustomize/Helm)',
                  badge: 'SSOT',
                  badgeTone: 'violet',
                  lines: ['• image: api:sha-9b21e', '• replicas: 4', '• 모든 운영 변경 이력 기록']
                },
                {
                  id: 'argo',
                  x: 545,
                  y: 62,
                  w: 245,
                  h: 135,
                  tone: 'green',
                  pulse: true,
                  title: 'ArgoCD (클러스터 내부)',
                  sub: 'Git 감시 → Pull 자동 동기화',
                  badge: 'PULL SYNC',
                  badgeTone: 'green',
                  lines: ['• OutOfSync 감지 즉시 반영', '• 수동 변경(Drift) 자동 자가복구']
                },
                {
                  id: 'k8s',
                  x: 545,
                  y: 232,
                  w: 245,
                  h: 135,
                  tone: 'sand',
                  title: 'Kubernetes 운영 워크로드',
                  sub: 'Git과 100% 일치 상태 유지',
                  badge: 'SYNCED',
                  badgeTone: 'green',
                  lines: ['• Healthy & Synced', '• git revert 시 즉각 롤백']
                }
              ],
              wires: [
                { id: 'go1', d: 'M 214 210 L 275 210', style: 'normal', label: '태그 갱신', labelX: 244, labelY: 194 },
                { id: 'go2', d: 'M 480 170 C 512 170 512 130 545 130', style: 'ok', label: 'Pull 감시', labelX: 512, labelY: 126 },
                { id: 'go3', d: 'M 667 197 L 667 232', style: 'ok', label: 'Reconcile', labelX: 716, labelY: 215 }
              ],
              packets: [
                { wire: 'go1', kind: 'data', count: 2, speed: 0.38 },
                { wire: 'go2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'go3', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: '무중단 DB 마이그레이션: Expand-Contract 패턴',
            badge: 'ZERO-DOWNTIME DB',
            badgeTone: 'green',
            title: '컬럼 이름을 바로 RENAME하면 구버전 Pod가 즉시 터집니다 — 확장 → 이관 → 축소 3단계로 나눕니다',
            body: '<p>앱 배포를 아무리 무중단(Rolling/Canary)으로 만들어도, DB 마이그레이션에서 <code>ALTER TABLE RENAME COLUMN name TO full_name</code>을 실행하는 순간 아직 살아 있는 v1 Pod들이 <b>"Column name does not exist"</b> 에러를 뿜으며 장애가 납니다.</p><p>정답은 <span class="term">Expand-Contract(확장-축소) 패턴</span>입니다. ① <b>Expand</b>: 기존 <code>name</code>을 놔둔 채 새 <code>full_name</code> 컬럼 추가 &amp; 앱에서 양쪽 동시 쓰기(Dual Write) 배포, ② <b>Migrate</b>: 과거 데이터 백필 후 읽기를 <code>full_name</code>으로 전환, ③ <b>Contract</b>: 구버전 Pod가 완전히 사라진 뒤 안전하게 <code>name</code> 컬럼을 삭제합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '대용량 테이블 락(Table Lock) 주의',
              text: '수천만 행 테이블에 NOT NULL + 기본값 변경이나 일반 CREATE INDEX를 걸면 테이블 전체가 잠겨(Lock) 서비스가 멈춥니다. PostgreSQL의 CREATE INDEX CONCURRENTLY나 온라인 스키마 변경 도구를 사용하세요.'
            },
            changes: [
              { type: 'add', text: 'Phase 1 Expand: 새 컬럼 추가 + 이중 쓰기(Dual Write)로 v1/v2 공존 보장' },
              { type: 'add', text: 'Phase 2~3 Migrate & Contract: 백필 완료·구버전 완전 종료 후 구 컬럼 제거' }
            ],
            paper: '<b>참고 도서:</b> Pramod J. Sadalage &amp; Scott W. Ambler (2006), <i>Refactoring Databases</i> — Expand &amp; Contract Pattern',
            hud: [
              { label: '1. Expand', value: '새 컬럼 추가 · Dual Write', level: 'good' },
              { label: '2. Migrate', value: '과거 데이터 백필 · 읽기 전환', level: 'good' },
              { label: '3. Contract', value: 'v1 소멸 후 구 컬럼 삭제', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'e1',
                  x: 24,
                  y: 72,
                  w: 238,
                  h: 280,
                  tone: 'blue',
                  pulse: true,
                  title: '① Expand (확장)',
                  sub: '구 컬럼 유지 + 신 컬럼 추가',
                  badge: 'STEP 1',
                  badgeTone: 'blue',
                  lines: [
                    '• ADD COLUMN full_name (NULL 허용)',
                    '• v1 Pod: name 계속 정상 사용',
                    '• v2 Pod: name + full_name 둘 다 쓰기',
                    '• 롤백해도 데이터 100% 호환!'
                  ]
                },
                {
                  id: 'e2',
                  x: 291,
                  y: 72,
                  w: 238,
                  h: 280,
                  tone: 'violet',
                  pulse: true,
                  title: '② Migrate (이관 · 전환)',
                  sub: '배치 백필 & 읽기 경로 전환',
                  badge: 'STEP 2',
                  badgeTone: 'violet',
                  lines: [
                    '• 과거 행을 소량 배치로 백필',
                    '  (DB Lock 방지: 1,000행씩)',
                    '• v3 Pod: full_name에서 읽기 시작',
                    '• 데이터 정합성 100% 검증'
                  ]
                },
                {
                  id: 'e3',
                  x: 558,
                  y: 72,
                  w: 238,
                  h: 280,
                  tone: 'green',
                  pulse: true,
                  title: '③ Contract (축소)',
                  sub: '구 코드 소멸 후 안전 정리',
                  badge: 'STEP 3',
                  badgeTone: 'green',
                  lines: [
                    '• v1/v2 Pod가 0개인지 확인',
                    '• Dual Write 코드 제거',
                    '• DROP COLUMN name 안전 실행',
                    '• 다운타임 0초 스키마 변경 완료!'
                  ]
                }
              ],
              wires: [
                { id: 'ec1', d: 'M 262 212 L 291 212', style: 'ok' },
                { id: 'ec2', d: 'M 529 212 L 558 212', style: 'ok' }
              ],
              packets: [
                { wire: 'ec1', kind: 'ok', count: 2, speed: 0.38 },
                { wire: 'ec2', kind: 'ok', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      }
    ]
  },
  {
    id: 'cld-m7',
    code: 'Stage 7',
    title: 'SRE · Observability & FinOps 운영 마스터',
    color: '#10b981',
    lessons: [
      {
        id: 'cld-7-1-sre-slo',
        unit: '7-1',
        title: '구글 SRE 핵심: SLI · SLO · SLA와 Error Budget 기반 배포 의사결정',
        subtitle: '100% 가용성은 잘못된 목표다 — 개발팀(속도)과 운영팀(안정)의 갈등을 숫자로 해결하는 Error Budget 철학',
        tags: [
          { text: 'Google SRE', tone: 'mint' },
          { text: 'SLO/Error Budget', tone: 'violet' }
        ],
        goals: [
          'SLI(실측 지표), SLO(내부 목표), SLA(고객과의 배상 계약)의 명확한 계층 구분',
          '100% 가용성을 추구하면 혁신이 멈추고 비용이 폭발하는 이유와 적정 9s(99.9% vs 99.99%) 선택 기준 이해',
          'Error Budget(100% - SLO) 잔여량에 따라 신규 기능 출시 vs 안정화 작업으로 전환하는 데이터 기반 거버넌스 습득'
        ],
        legend: [
          { kind: 'ok', label: '에러 예산 충분 → 빠른 배포' },
          { kind: 'warn', label: '에러 예산 소진 → 배포 동결/안정화' },
          { kind: 'data', label: 'SLI 실시간 측정' }
        ],
        steps: [
          {
            short: 'SLI · SLO · SLA 3단계 구분',
            badge: 'SRE CORE',
            badgeTone: 'green',
            title: 'SLI는 "실제 체온", SLO는 "건강 목표치", SLA는 "고객과의 법적 배상 약속"입니다',
            body: '<p>구글 SRE(Site Reliability Engineering)는 모호한 "서버가 안정적이다"라는 표현 대신 3가지 숫자를 씁니다. <span class="term">SLI(Indicator)</span>는 <b>성공 응답 비율(HTTP 2xx)</b>이나 <b>P99 지연시간(&lt;300ms)</b> 같은 정량 실측치입니다.</p><p><span class="term">SLO(Objective)</span>는 팀 내부 목표(예: 30일간 성공률 99.95% 이상)이며, <span class="term">SLA(Agreement)</span>는 고객과 맺는 법적 계약(예: 99.9% 미달 시 요금 환불)입니다. 항상 <b>내부 목표(SLO)를 계약(SLA)보다 더 엄격하게</b> 잡아 배상 사고가 나기 전에 미리 대응합니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '왜 "100% 가용성"은 나쁜 목표인가? (Ben Treynor, Google SRE 창시자)',
              text: '99.9%에서 99.999%로 올라가면 인프라·인력 비용이 10배 이상 폭증하지만, 일반 사용자는 스마트폰 통신망 자체가 99.9% 수준이라 차이를 체감하지 못합니다. 남는 에너지는 제품 혁신에 쓰는 것이 옳습니다.'
            },
            changes: [
              { type: 'add', text: '사용자 체감 기준의 SLI(성공률 · P99 지연) 정의 → 내부 SLO > 외부 SLA 계층화' },
              { type: 'del', text: 'CPU 70%처럼 사용자 고통과 무관한 지표 중심의 낡은 운영 목표 탈피' }
            ],
            paper: '<b>필독서:</b> Betsy Beyer et al. (2016 / 한국어판 2018), 《사이트 신뢰성 엔지니어링 (Google SRE)》 — Ch.4 Service Level Objectives',
            hud: [
              { label: 'SLI', value: '실측치 (예: 99.96%)', level: 'good' },
              { label: 'SLO (내부목표)', value: '99.95% (월 21.6분)', level: 'good' },
              { label: 'SLA (법적계약)', value: '99.90% (월 43.2분)', level: 'neutral' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'sli',
                  x: 24,
                  y: 78,
                  w: 235,
                  h: 265,
                  tone: 'blue',
                  pulse: true,
                  title: '① SLI (실측 지표)',
                  sub: 'Service Level Indicator',
                  badge: 'MEASURE',
                  badgeTone: 'blue',
                  lines: [
                    '• 좋은 요청 / 전체 요청 비율',
                    '• 예: HTTP 200 비율 = 99.96%',
                    '• 예: P99 응답시간 = 185ms',
                    '• 사용자 관점의 사실 데이터'
                  ]
                },
                {
                  id: 'slo',
                  x: 292,
                  y: 78,
                  w: 235,
                  h: 265,
                  tone: 'green',
                  pulse: true,
                  title: '② SLO (내부 목표)',
                  sub: 'Service Level Objective',
                  badge: 'TARGET > SLA',
                  badgeTone: 'green',
                  lines: [
                    '• 30일 롤링 목표: 99.95%',
                    '• 허용 실패(Error Budget): 0.05%',
                    '• 월 21.6분 이내 장애 허용',
                    '• 개발·운영 의사결정 기준선'
                  ]
                },
                {
                  id: 'sla',
                  x: 560,
                  y: 78,
                  w: 235,
                  h: 265,
                  tone: 'amber',
                  title: '③ SLA (고객 계약)',
                  sub: 'Service Level Agreement',
                  badge: 'CONTRACT',
                  badgeTone: 'amber',
                  lines: [
                    '• 대외 보장선: 99.90%',
                    '• 위반 시 크레딧 환불·위약금',
                    '• SLO와 SLA 사이 완충 버퍼 확보',
                    '• 법무·비즈니스 합의 영역'
                  ]
                }
              ],
              wires: [
                { id: 'sl1', d: 'M 259 210 L 292 210', style: 'ok' },
                { id: 'sl2', d: 'M 527 210 L 560 210', style: 'normal' }
              ],
              packets: [
                { wire: 'sl1', kind: 'data', count: 2, speed: 0.4 },
                { wire: 'sl2', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: 'Error Budget 기반 배포 거버넌스',
            badge: 'ERROR BUDGET',
            badgeTone: 'violet',
            title: '에러 예산이 남아 있으면 마음껏 배포하고, 바닥나면 신규 배포를 멈추고 안정화에 올인합니다',
            body: '<p>개발팀은 "빨리 새 기능을 배포하자"고 하고, 운영팀은 "장애 나니 배포하지 말자"고 싸웁니다. <span class="term">Error Budget(에러 예산 = 100% - SLO)</span>은 이 갈등을 감정 없이 해결하는 객관적 규칙입니다.</p><p>SLO가 99.9%라면 한 달에 <b>43.2분(또는 요청의 0.1%)</b>의 실패 예산이 주어집니다. 예산이 넉넉하면 하루 10번도 과감히 출시하지만, 대형 장애로 예산이 0%에 도달하면 <b>자동으로 기능 배포를 동결(Freeze)</b>하고 팀 전체가 테스트·복원력 개선에 집중합니다.</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: 'Multi-Window Burn Rate Alert (소진 속도 알람)',
              text: '"에러율이 0.1%를 넘었다"로 울리면 잡음이 너무 많습니다. "지금 속도로 에러가 나면 한 달 치 Error Budget이 2시간 만에 다 탈 것이다(Burn Rate 14.4x)"일 때만 긴급 호출하는 것이 구글 SRE의 현대적 알람 공식입니다.'
            },
            changes: [
              { type: 'add', text: 'Error Budget 잔여량 > 20%: 고속 기능 배포 및 실험 허용' },
              { type: 'add', text: 'Error Budget 소진(0%): 기능 릴리즈 일시 중단 → 안정화/자동화 스프린트 전환' }
            ],
            paper: '<b>필독서:</b> Betsy Beyer et al. (2018), <i>The Site Reliability Workbook</i> — Ch.5 Alerting on SLOs (Burn Rate)',
            hud: [
              { label: '예산 잔여 72%', value: '정상 고속 배포 모드', level: 'good' },
              { label: '예산 0% 소진', value: '배포 동결 · 안정화 집중', level: 'bad' },
              { label: '알람 기준', value: 'Burn Rate (소진 속도)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'eb',
                  x: 24,
                  y: 110,
                  w: 235,
                  h: 200,
                  tone: 'violet',
                  pulse: true,
                  title: '월간 Error Budget (0.1%)',
                  sub: 'SLO 99.9% → 월 43.2분 예산',
                  badge: 'GOVERNANCE',
                  badgeTone: 'violet',
                  lines: ['• 배포 실패 · 장애 시 예산 차감', '• 30일 슬라이딩 윈도우 계산'],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '잔여 예산', value: 68, color: '#10b981' },
                      { label: '소진(장애)', value: 32, color: '#ef4444' }
                    ]
                  }
                },
                {
                  id: 'go',
                  x: 335,
                  y: 52,
                  w: 225,
                  h: 138,
                  tone: 'green',
                  pulse: true,
                  title: '예산 충분 (잔여 > 0%)',
                  sub: '신규 기능 고속 출시 허용',
                  badge: 'SHIP FAST',
                  badgeTone: 'green',
                  lines: ['• 하루 수회 Canary 배포', '• A/B 실험 · 신기능 혁신']
                },
                {
                  id: 'stop',
                  x: 335,
                  y: 230,
                  w: 225,
                  h: 142,
                  tone: 'red',
                  pulse: 'bad',
                  title: '예산 고갈 (잔여 = 0%)',
                  sub: '기능 배포 동결 (Release Freeze)',
                  badge: 'STABILIZE',
                  badgeTone: 'red',
                  lines: ['• 보안/P0 버그 패치만 허용', '• 부하테스트·자동복구 집중']
                },
                {
                  id: 'res',
                  x: 620,
                  y: 110,
                  w: 172,
                  h: 200,
                  tone: 'blue',
                  title: '조직 문화 변화',
                  sub: '개발 vs 운영 갈등 종식',
                  badge: 'SHARED GOAL',
                  badgeTone: 'blue',
                  lines: ['• 감정이 아닌 숫자로 합의', '• 배포 속도와 안정성의', '  지속 가능한 균형 달성']
                }
              ],
              wires: [
                { id: 'eb1', d: 'M 259 170 C 296 170 296 121 335 121', style: 'ok', label: '잔여 > 0', labelX: 296, labelY: 124 },
                { id: 'eb2', d: 'M 259 250 C 296 250 296 301 335 301', style: 'bad', label: '고갈 = 0', labelX: 296, labelY: 294 },
                { id: 'eb3', d: 'M 560 121 C 590 121 590 180 620 180', style: 'ok' },
                { id: 'eb4', d: 'M 560 301 C 590 301 590 240 620 240', style: 'warn' }
              ],
              packets: [
                { wire: 'eb1', kind: 'ok', count: 3, speed: 0.42 },
                { wire: 'eb2', kind: 'bad', count: 1, speed: 0.34 },
                { wire: 'eb3', kind: 'ok', count: 2, speed: 0.4 }
              ]
            }
          },
          {
            short: '합성 가용성: 직렬 곱셈 vs 병렬 이중화',
            badge: 'COMPOSITE SLA',
            badgeTone: 'blue',
            title: '99.9%짜리 서비스 5개를 직렬로 이으면 99.5%로 떨어지고, 2개를 병렬 이중화하면 99.9999%로 뜁니다',
            body: '<p>마이크로서비스를 무턱대고 쪼개면 가용성이 급락합니다. <b>직렬(Serial) 의존성</b>은 전체 가용성이 곱셈(<code>A1 × A2 × ... × An</code>)으로 줄어들기 때문입니다. 각각 99.9%인 5개 서비스가 모두 살아야 응답이 성공한다면 전체 가용성은 <b>99.5%(월 3.6시간 장애)</b>로 추락합니다.</p><p>반대로 <b>병렬(Parallel) 이중화</b>는 둘 다 동시에 죽어야 장애가 나므로 <code>1 - (1 - A)^2</code>가 되어, 99.9% 노드 2대만 병렬로 묶어도 이론상 <b>99.9999%(Six 9s)</b>로 급상승합니다. 아래 <b>클라우드 실험실 3번</b>에서 직접 숫자를 바꿔 체감해 보세요!</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '아키텍트의 직관: 직렬 사슬은 짧게, 핵심 부품은 병렬 이중화로',
              text: '외부 동기 의존성(직렬 홉)을 줄여 비동기 큐·캐시·Fallback으로 끊어내고, 단일 장애점(LB · App · DB)은 Multi-AZ 병렬 이중화로 감싸는 것이 고가용성 아키텍처의 수학적 본질입니다.'
            },
            changes: [
              { type: 'del', text: '깊은 동기 직렬 호출 사슬(A→B→C→D→E)이 만드는 합성 가용성 하락 해소' },
              { type: 'add', text: '핵심 계층 Multi-AZ 병렬 이중화(1 - (1-A)^k)로 Four 9s 이상 달성' }
            ],
            paper: '<b>참고 도서:</b> Betsy Beyer et al. (2016), <i>Google SRE</i> — Availability Math &amp; Dependencies',
            hud: [
              { label: '직렬 5개 (99.9%)', value: '99.50% (월 3.6시간↓)', level: 'bad' },
              { label: '병렬 2개 (99.9%)', value: '99.9999% (이중화)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'ser',
                  x: 24,
                  y: 62,
                  w: 355,
                  h: 295,
                  tone: 'red',
                  title: '직렬 의존성 (Serial Chain)',
                  sub: 'A_total = A1 × A2 × A3 × A4 × A5',
                  badge: '99.50% 하락',
                  badgeTone: 'red',
                  lines: [
                    '• LB → API → Auth → Order → DB',
                    '• 5개 중 단 1개만 죽어도 전체 실패!',
                    '• 0.999^5 = 99.50% (월 216분 장애)',
                    '• 해법: 비동기 분리 · Fallback 캐시'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '단일 99.9%', value: 85, color: '#3b82f6' },
                      { label: '직렬 5개', value: 45, color: '#ef4444' }
                    ]
                  }
                },
                {
                  id: 'par',
                  x: 440,
                  y: 62,
                  w: 355,
                  h: 295,
                  tone: 'green',
                  pulse: true,
                  title: '병렬 이중화 (Multi-AZ Parallel)',
                  sub: 'A_total = 1 - (1 - A)^2',
                  badge: '99.9999% 상승',
                  badgeTone: 'green',
                  lines: [
                    '• AZ-a(99.9%) || AZ-b(99.9%) 병렬',
                    '• 양쪽 모두 동시에 죽어야만 장애!',
                    '• 1 - (0.001)^2 = 99.9999% (이론치)',
                    '• 주의: 공통 원인(버그 배포)은 Canary로 격리'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '단일 99.9%', value: 65, color: '#3b82f6' },
                      { label: '병렬 2중화', value: 99, color: '#10b981' }
                    ]
                  }
                }
              ],
              wires: [
                { id: 'cm1', d: 'M 379 210 L 440 210', style: 'ok', label: '이중화', labelX: 409, labelY: 194 }
              ],
              packets: [{ wire: 'cm1', kind: 'ok', count: 3, speed: 0.42 }]
            }
          }
        ]
      },
      {
        id: 'cld-7-2-observability',
        unit: '7-2',
        title: 'Observability 3대 축: Metrics(Prometheus) · Logs · Traces(OpenTelemetry)',
        subtitle: '새벽 3시 장애가 터졌을 때 5분 만에 범인을 짚어내는 지표·추적·로그 삼각편대와 OpenTelemetry 표준',
        tags: [
          { text: 'Observability', tone: 'blue' },
          { text: 'OpenTelemetry', tone: 'mint' }
        ],
        goals: [
          '단순 모니터링(알려진 장애 감시)과 관측성(Observability: 처음 보는 장애의 원인 추론)의 차이 이해',
          'Metrics(이상 감지) → Traces(느린 구간 지목) → Structured Logs(에러 코드 확인) 3단계 디버깅 흐름 체득',
          'Four Golden Signals(지연·트래픽·에러·포화도)와 벤더 중립 OpenTelemetry(OTel) 수집 파이프라인 이해'
        ],
        legend: [
          { kind: 'warn', label: 'Metrics 이상 감지 알람' },
          { kind: 'data', label: 'Distributed Trace 병목 추적' },
          { kind: 'ok', label: 'trace_id 기반 Log 근본 원인 확인' }
        ],
        steps: [
          {
            short: '3대 축 연결 디버깅 (Metrics → Traces → Logs)',
            badge: 'THREE PILLARS',
            badgeTone: 'blue',
            title: 'Metrics로 알람을 받고, Trace로 느린 구간을 짚고, trace_id가 찍힌 JSON Log로 원인을 5분 만에 찾습니다',
            body: '<p>로그만 수 TB 쌓아두면 장애가 난 줄도 모르고, 지표만 보면 "느려졌다"는 사실만 알 뿐 이유를 모릅니다. <span class="term">Observability(관측성)</span>의 핵심은 3대 축을 <b>공통 <code>trace_id</code>로 하나로 엮는 것</b>입니다.</p><p>① <b>Metrics(Prometheus/Grafana)</b>가 "결제 P99 지연 3초 돌파!" 알람을 띄우면, ② <b>Distributed Trace(Tempo/Jaeger)</b>에서 폭포수(Waterfall) 스팬을 열어 <code>DB 쿼리 3,200ms</code> 병목을 짚고, ③ 해당 <code>trace_id</code>로 <b>구조화 JSON 로그(Loki)</b>를 필터링해 SQL Lock 에러 줄을 즉시 찾아냅니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '초보자 비유: 병원의 건강검진 3단계',
              text: 'Metrics는 "열이 39도입니다(이상 감지 체온계)", Traces는 "오른쪽 폐에 염증이 보입니다(CT 촬영 위치 특정)", Logs는 "정확히 어떤 세균인지 현미경으로 확인한 조직검사 결과"입니다.'
            },
            changes: [
              { type: 'add', text: '모든 서비스 로그에 trace_id/span_id 자동 주입해 지표→트레이스→로그 원클릭 점프' },
              { type: 'add', text: '평문 문자열 대신 검색 가능한 구조화 JSON 로그 출력 표준화' }
            ],
            paper: '<b>참고 도서:</b> Charity Majors et al. (2022), <i>Observability Engineering</i>, O\'Reilly Media',
            hud: [
              { label: 'Metrics', value: '무엇이 아픈가? (Detect)', level: 'warn' },
              { label: 'Traces', value: '어디가 느린가? (Locate)', level: 'good' },
              { label: 'Logs', value: '왜 실패했는가? (Root Cause)', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'm',
                  x: 24,
                  y: 105,
                  w: 225,
                  h: 210,
                  tone: 'amber',
                  pulse: true,
                  title: '① Metrics (Prometheus)',
                  sub: 'Four Golden Signals 시계열',
                  badge: 'DETECT',
                  badgeTone: 'amber',
                  lines: [
                    '• Latency(P99) · Traffic(RPS)',
                    '• Errors(5xx) · Saturation(CPU)',
                    '• "결제 P99 3.2초 돌파!" 알람'
                  ]
                },
                {
                  id: 't',
                  x: 298,
                  y: 105,
                  w: 225,
                  h: 210,
                  tone: 'blue',
                  pulse: true,
                  title: '② Traces (OTel / Tempo)',
                  sub: '요청 1건의 서비스별 폭포수',
                  badge: 'LOCATE',
                  badgeTone: 'blue',
                  lines: [
                    '• Gateway (2ms) → Order (8ms)',
                    '• Payment (12ms) → DB (3,200ms!)',
                    '• 병목 위치 10초 만에 특정'
                  ]
                },
                {
                  id: 'l',
                  x: 572,
                  y: 105,
                  w: 225,
                  h: 210,
                  tone: 'green',
                  pulse: true,
                  title: '③ Structured Logs (Loki)',
                  sub: 'trace_id="9f2a" 필터 조회',
                  badge: 'ROOT CAUSE',
                  badgeTone: 'green',
                  lines: [
                    '• {"level":"error","trace":"9f2a",',
                    '   "msg":"deadlock timeout"}',
                    '• 인덱스 추가로 5분 만에 복구!'
                  ]
                }
              ],
              wires: [
                { id: 'ob1', d: 'M 249 210 L 298 210', style: 'warn', label: 'Exemplar', labelX: 273, labelY: 194 },
                { id: 'ob2', d: 'M 523 210 L 572 210', style: 'ok', label: 'trace_id', labelX: 547, labelY: 194 }
              ],
              packets: [
                { wire: 'ob1', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'ob2', kind: 'ok', count: 3, speed: 0.42 }
              ]
            }
          },
          {
            short: 'OpenTelemetry(OTel) 벤더 중립 파이프라인',
            badge: 'OTEL STANDARD',
            badgeTone: 'violet',
            title: 'OpenTelemetry SDK를 한 번 심어두면 Datadog에서 Grafana로 백엔드를 바꿔도 코드를 안 고칩니다',
            body: '<p>과거에는 Datadog, New Relic, Prometheus마다 전용 에이전트와 SDK를 따로 설치해야 해서 벤더 종속(Lock-in)과 리소스 낭비가 심했습니다. 이제 CNCF 표준인 <span class="term">OpenTelemetry(OTel)</span>가 업계 유일의 표준이 되었습니다.</p><p>앱은 OTel SDK로 Metrics·Logs·Traces를 표준 OTLP 프로토콜로 <b>OTel Collector</b>에 보내고, Collector가 개인정보 마스킹·샘플링(Tail-based Sampling: 에러/느린 요청 100% 보존, 정상 요청 5% 샘플링)을 거친 뒤 원하는 저장소로 라우팅합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '함정: 고카디널리티(High Cardinality) 라벨 폭발로 Prometheus OOM',
              text: 'Prometheus 메트릭 라벨에 user_id나 request_id처럼 값이 수백만 개인 필드를 넣으면 시계열이 기하급수적으로 폭증해 모니터링 서버가 먼저 죽습니다. user_id는 Logs/Traces에, Metrics 라벨에는 status_code·route처럼 값 개수가 한정된 항목만 넣으세요.'
            },
            changes: [
              { type: 'add', text: 'OpenTelemetry Collector 단일 파이프라인으로 벤더 종속 제거 및 비용 샘플링' },
              { type: 'del', text: 'Prometheus 메트릭 내 고카디널리티 라벨(user_id/IP) 사용 금지' }
            ],
            paper: '<b>참고 표준:</b> CNCF OpenTelemetry Specification (OTLP) &amp; W3C Trace Context Standard',
            hud: [
              { label: '수집 표준', value: 'OpenTelemetry (OTLP)', level: 'good' },
              { label: '샘플링 전략', value: '에러 100% · 정상 5%', level: 'good' },
              { label: '주의 함정', value: 'High Cardinality 라벨 금지', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'svc',
                  x: 24,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'blue',
                  title: '마이크로서비스 + OTel',
                  sub: 'W3C traceparent 헤더 전파',
                  badge: 'OTLP',
                  badgeTone: 'blue',
                  lines: ['• 벤더 종속 없는 단일 SDK', '• Metrics · Logs · Traces 통합']
                },
                {
                  id: 'col',
                  x: 280,
                  y: 90,
                  w: 230,
                  h: 240,
                  tone: 'violet',
                  pulse: true,
                  title: 'OTel Collector',
                  sub: '수집 · 정제 · 샘플링 허브',
                  badge: 'PROCESSOR',
                  badgeTone: 'violet',
                  lines: [
                    '• PII 개인정보(카드번호) 마스킹',
                    '• Tail Sampling: 5xx/느린 요청은',
                    '  100% 저장, 정상은 5%만 샘플링',
                    '• 관측성 스토리지 비용 70% 절감'
                  ]
                },
                {
                  id: 'g1',
                  x: 575,
                  y: 48,
                  w: 215,
                  h: 95,
                  tone: 'amber',
                  title: 'Prometheus / Mimir',
                  sub: '시계열 Metrics & 알람',
                  badge: 'METRICS',
                  badgeTone: 'amber'
                },
                {
                  id: 'g2',
                  x: 575,
                  y: 166,
                  w: 215,
                  h: 95,
                  tone: 'green',
                  title: 'Tempo / Jaeger',
                  sub: '분산 Tracing 폭포수 분석',
                  badge: 'TRACES',
                  badgeTone: 'green'
                },
                {
                  id: 'g3',
                  x: 575,
                  y: 284,
                  w: 215,
                  h: 95,
                  tone: 'sand',
                  title: 'Loki / Datadog',
                  sub: '중앙 JSON 로그 검색',
                  badge: 'LOGS',
                  badgeTone: 'blue'
                }
              ],
              wires: [
                { id: 'ot1', d: 'M 219 210 L 280 210', style: 'normal', label: 'OTLP', labelX: 250, labelY: 194 },
                { id: 'ot2', d: 'M 510 155 C 542 155 542 95 575 95', style: 'warn' },
                { id: 'ot3', d: 'M 510 210 L 575 210', style: 'ok' },
                { id: 'ot4', d: 'M 510 265 C 542 265 542 331 575 331', style: 'normal' }
              ],
              packets: [
                { wire: 'ot1', kind: 'signal', count: 3, speed: 0.4 },
                { wire: 'ot2', kind: 'warn', count: 2, speed: 0.38 },
                { wire: 'ot3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'ot4', kind: 'data', count: 2, speed: 0.38 }
              ]
            }
          }
        ]
      },
      {
        id: 'cld-7-3-incident-response',
        unit: '7-3',
        title: '실전 장애 대응(Incident Response) · 알림 피로 줄이기 · Blameless Postmortem',
        subtitle: '장애 발생 시 "누가 잘못했나"를 따지지 않고, 10분 만에 복구해 재발 방지 시스템으로 승화시키는 SRE 문화',
        tags: [
          { text: '장애 대응', tone: 'sand' },
          { text: 'Postmortem', tone: 'mint' }
        ],
        goals: [
          'MTTR(평균 복구 시간) 단축을 위한 역할 분담(IC 지휘관 · Ops 복구 · Comms 고객 공지)과 Mitigate First 원칙 이해',
          '알림 피로(Alert Fatigue)를 없애기 위해 "사람이 지금 당장 행동해야 하는 증상(Symptom)"에만 페이지(Page)를 거는 기준 습득',
          'Blameless Postmortem(비난 없는 회고)으로 개인의 실수를 시스템 가드레일(재발 방지 액션)로 바꾸는 문화 체득'
        ],
        legend: [
          { kind: 'bad', label: 'SEV-1 장애 감지 & 호출' },
          { kind: 'warn', label: '1순위: 즉시 완화(롤백/우회)' },
          { kind: 'ok', label: 'Blameless 회고 → 자동 가드레일' }
        ],
        steps: [
          {
            short: '장애 대응 지휘 체계 & Mitigate First',
            badge: 'INCIDENT OPS',
            badgeTone: 'red',
            title: '장애가 터지면 근본 원인 분석보다 "롤백·우회로 고객 피를 먼저 멈추는 것(Mitigate First)"이 1순위입니다',
            body: '<p>SEV-1 대형 장애가 터졌을 때 모두가 각자 서버에 들어가 원인을 파고들면 지휘가 꼬여 복구가 1시간씩 늦어집니다. 구글 SRE는 소방 지휘 체계(ICS)를 본떠 <b>① 지휘관(IC: 전체 조율)</b>, <b>② 운영 담당(Ops: 롤백/복구 실행)</b>, <b>③ 커뮤니케이션(Comms: 상태페이지·경영진 공지)</b>으로 역할을 즉각 나눕니다.</p><p>가장 중요한 원칙은 <span class="term">Mitigate First, Debug Later</span>입니다. 방금 배포 후 장애가 났다면 코드 버그를 30분 동안 디버깅하지 말고, <b>일단 1분 만에 이전 버전으로 롤백하거나 서킷을 열어 서비스를 정상화</b>한 뒤 차분히 원인을 분석합니다.</p>',
            callout: {
              tone: 'warn',
              icon: '!',
              title: '알림 피로(Alert Fatigue)는 양치기 소년입니다',
              text: '하루에 50번씩 "CPU 80%" 같은 사소한 알람이 울리면 엔지니어는 알람을 음소거해 버립니다. 새벽에 잠을 깨우는 Page 알람은 오직 ① 사용자 피해(SLO 위협), ② 즉각 사람이 조치할 일(Runbook 존재)일 때만 울려야 합니다.'
            },
            changes: [
              { type: 'add', text: 'IC · Ops · Comms 역할 분리 + Mitigate First(롤백 우선)로 MTTR 대폭 단축' },
              { type: 'del', text: '행동 불필요한 원인형(CPU/메모리 단발 스파이크) 잡음 알람 제거 → Ticket 하향' }
            ],
            paper: '<b>필독서:</b> Betsy Beyer et al. (2016/2018), 《Google SRE》 — Ch.14 Managing Incidents &amp; Ch.15 Postmortem Culture',
            hud: [
              { label: '최우선 원칙', value: 'Mitigate First (선복구 후분석)', level: 'good' },
              { label: '핵심 지표', value: 'MTTR (평균 복구 시간) 단축', level: 'good' },
              { label: 'Page 알람 기준', value: '증상 기반 · Runbook 연결', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'det',
                  x: 24,
                  y: 115,
                  w: 175,
                  h: 190,
                  tone: 'red',
                  pulse: 'bad',
                  title: '① 감지 & SEV 선포',
                  sub: 'SLO Burn Rate 알람',
                  badge: 'SEV-1',
                  badgeTone: 'red',
                  lines: ['• 전용 장애 채널 오픈', '• IC / Ops / Comms 지정']
                },
                {
                  id: 'mit',
                  x: 245,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'amber',
                  pulse: true,
                  title: '② Mitigate First',
                  sub: '원인 규명 전 피부터 멈추기',
                  badge: 'ROLLBACK',
                  badgeTone: 'amber',
                  lines: ['• 직전 버전 즉시 롤백', '• Feature Flag OFF / 우회', '• 고객 상태페이지 15분 공지']
                },
                {
                  id: 'rec',
                  x: 485,
                  y: 115,
                  w: 145,
                  h: 190,
                  tone: 'green',
                  pulse: true,
                  title: '③ 서비스 복구',
                  sub: '지표 정상화 확인',
                  badge: 'MTTR',
                  badgeTone: 'green',
                  lines: ['• 5xx 0% 회복', '• 타임라인 기록']
                },
                {
                  id: 'pm',
                  x: 665,
                  y: 115,
                  w: 132,
                  h: 190,
                  tone: 'violet',
                  title: '④ 회고 & 예방',
                  sub: 'Blameless PM',
                  badge: 'GUARDRAIL',
                  badgeTone: 'violet',
                  lines: ['• 시스템 결함 보완', '• 재발 원천 차단']
                }
              ],
              wires: [
                { id: 'ir1', d: 'M 199 210 L 245 210', style: 'bad' },
                { id: 'ir2', d: 'M 440 210 L 485 210', style: 'warn' },
                { id: 'ir3', d: 'M 630 210 L 665 210', style: 'ok' }
              ],
              packets: [
                { wire: 'ir1', kind: 'bad', count: 2, speed: 0.4 },
                { wire: 'ir2', kind: 'warn', count: 2, speed: 0.4 },
                { wire: 'ir3', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          },
          {
            short: 'Blameless Postmortem (비난 없는 회고)',
            badge: 'SRE CULTURE',
            badgeTone: 'green',
            title: '"김 대리가 명령어를 잘못 쳤다"로 끝내지 말고, "잘못 쳐도 DB가 안 날아가게 막는 시스템"을 만듭니다',
            body: '<p>장애 뒤 "누가 실수했는가"를 문책하면 엔지니어들은 실수를 숨기게 되고, 똑같은 장애가 다른 사람의 손에서 반드시 재발합니다. <span class="term">Blameless Postmortem(비난 없는 장애 회고)</span>은 <b>"선의를 가진 엔지니어가 실수하도록 방치한 시스템의 결함"</b>에 집중합니다.</p><p>회고서에는 ① 타임라인, ② 근본 원인(5 Whys), ③ 고객 영향도, ④ <b>담당자와 기한이 적힌 구체적 재발 방지 액션 아이템(예: 삭제 보호 플래그 추가, CI 테스트 보강)</b>을 남깁니다. "앞으로 조심하겠다"는 금지된 액션입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '좋은 액션 vs 나쁜 액션 구별법',
              text: '나쁜 액션: "배포 전 팀원이 눈으로 꼼꼼히 확인한다." (사람 주의력 의존) → 좋은 액션: "CI 파이프라인에 파괴적 마이그레이션 차단 린터를 추가하고 운영 DB에 Deletion Protection을 켠다." (시스템 가드레일)'
            },
            changes: [
              { type: 'del', text: '개인 문책과 "앞으로 조심하자" 식의 실효성 없는 다짐 제거' },
              { type: 'add', text: '실수가 장애로 이어지지 않도록 CI 테스트·권한 가드레일·Runbook 자동화 추가' }
            ],
            paper: '<b>참고 도서:</b> John Allspaw (2012), <i>Blameless PostMortems and a Just Culture</i> &amp; Google SRE Book Ch.15',
            hud: [
              { label: '회고 초점', value: '사람(Who) X → 시스템(Why) O', level: 'good' },
              { label: '금지 결론', value: '"다음엔 주의하겠습니다"', level: 'bad' },
              { label: '핵심 산출물', value: '기한·담당자 있는 자동 가드레일', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'blame',
                  x: 24,
                  y: 68,
                  w: 345,
                  h: 285,
                  tone: 'red',
                  faded: true,
                  title: '실패하는 조직: 비난 중심 회고',
                  sub: '"김 대리가 실수로 prod DB를 날렸다"',
                  badge: 'BLAME',
                  badgeTone: 'red',
                  lines: [
                    '• 원인 결론: "담당자 부주의"',
                    '• 대책: "앞으로 두 번 확인하자"',
                    '• 결과: 실수 은폐 · 배포 공포 확산',
                    '• 3개월 뒤 신입이 똑같은 사고 재발!'
                  ]
                },
                {
                  id: 'sys',
                  x: 448,
                  y: 68,
                  w: 345,
                  h: 285,
                  tone: 'green',
                  pulse: true,
                  title: '성장하는 조직: Blameless Postmortem',
                  sub: '"어떻게 명령 한 줄로 prod DB가 삭제됐는가?"',
                  badge: 'SYSTEM FIX',
                  badgeTone: 'green',
                  lines: [
                    '• Action 1: RDS Deletion Protection ON',
                    '• Action 2: 운영 콘솔 쓰기 권한 제거',
                    '• Action 3: CI Plan에서 destroy 감지 차단',
                    '• 결과: 조직 전체의 복원력 레벨업!'
                  ]
                }
              ],
              wires: [
                { id: 'pm1', d: 'M 369 210 L 448 210', style: 'ok', label: '문화 전환', labelX: 409, labelY: 194 }
              ],
              packets: [{ wire: 'pm1', kind: 'ok', count: 3, speed: 0.4 }]
            }
          }
        ]
      },
      {
        id: 'cld-7-4-finops',
        unit: '7-4',
        title: 'FinOps 비용 최적화: 유휴 자원 정리 · ARM64/Spot · 트래픽(Egress) 절감 전략',
        subtitle: '성능은 그대로 유지하면서 매달 새는 클라우드 청구서를 40~60% 줄이는 실전 FinOps 마스터 플레이북',
        tags: [
          { text: 'FinOps', tone: 'mint' },
          { text: '비용 최적화', tone: 'sand' }
        ],
        goals: [
          'FinOps 3단계 순환(Inform 가시화 → Optimize 최적화 → Operate 자동 거버넌스)과 태깅(Tagging)의 중요성 이해',
          '유휴 자원(고아 EBS · 미사용 EIP · 야간 Dev 서버) 정리와 Right-Sizing · ARM64/Spot/Savings Plan 절감 레버 파악',
          '클라우드 청구서의 숨은 복병인 데이터 전송비(NAT · Cross-AZ · 인터넷 Egress)를 CDN/Endpoint로 80% 줄이는 아키텍처 습득'
        ],
        legend: [
          { kind: 'bad', label: '누수 비용 (유휴 자원 · Egress)' },
          { kind: 'ok', label: 'FinOps 최적화 · 비용 50% 절감' }
        ],
        steps: [
          {
            short: 'FinOps 4대 절감 레버 (좀비자원 · Right-Sizing · 요금제)',
            badge: 'FINOPS LEVERS',
            badgeTone: 'green',
            title: '코드 최적화보다 "안 쓰는 자원 삭제 · 과스펙 축소 · ARM64/약정 전환"만 해도 월 요금이 절반으로 줍니다',
            body: '<p>클라우드는 수도꼭지와 같아서 안 끄면 밤새 요금이 샙니다. <span class="term">FinOps</span>의 첫걸음은 모든 리소스에 <code>team / env / service</code> 태그를 붙여 <b>"어디서 돈이 새는지 가시화(Inform)"</b>하는 것입니다.</p><p>그다음 4대 레버를 순서대로 당깁니다. ① <b>좀비 자원 청소</b>(VM 지우고 남은 미연결 EBS, 오래된 스냅샷, 야간/주말 꺼두는 Dev 환경), ② <b>Right-Sizing</b>(CPU 평균 8% 쓰는 대형 VM 축소), ③ <b>ARM64 전환</b>(-20~40%), ④ <b>Savings Plan / Spot 믹스</b>(-50~80%).</p>',
            callout: {
              tone: 'tip',
              icon: '✓',
              title: '월 10분 투자로 30% 아끼는 야간 자동 종료(Dev/Staging)',
              text: '개발·스테이징 서버는 평일 9시~19시(주 50시간)만 씁니다. 야간과 주말(118시간)에 Lambda/EventBridge로 자동 중지하면 개발 환경 인프라 비용이 즉각 70% 절감됩니다.'
            },
            changes: [
              { type: 'del', text: '미연결 EBS 볼륨 · 고아 IP · 야간 방치 Dev 서버 등 유휴 낭비 제거' },
              { type: 'add', text: '리소스 태깅 + 예산 경보(Budget Alert 80%) + ARM64/Savings Plan 적용' }
            ],
            paper: '<b>참고 프레임워크:</b> FinOps Foundation (Linux Foundation), <i>FinOps Framework: Inform · Optimize · Operate</i>',
            hud: [
              { label: '좀비/야간종료', value: '개발비 -60~70%', level: 'good' },
              { label: 'ARM64 + 약정', value: '운영 컴퓨트 -40~55%', level: 'good' },
              { label: '필수 안전장치', value: 'Billing Alert · Anomaly 탐지', level: 'warn' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'before',
                  x: 24,
                  y: 62,
                  w: 350,
                  h: 295,
                  tone: 'amber',
                  title: '최적화 전: 방치된 클라우드 청구서',
                  sub: '월 $10,000 기준 주요 낭비 비중',
                  badge: 'WASTE 48%',
                  badgeTone: 'amber',
                  lines: [
                    '• CPU 10% 미만 과스펙(Over-provisioned)',
                    '• 24시간 켜둔 Dev/Staging 서버',
                    '• 100% On-Demand x86 요금제',
                    '• 미연결 EBS & 무제한 로그 보관'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '실사용 가치', value: 52, color: '#3b82f6' },
                      { label: '유휴·과스펙', value: 48, color: '#ef4444' }
                    ]
                  }
                },
                {
                  id: 'after',
                  x: 444,
                  y: 62,
                  w: 350,
                  h: 295,
                  tone: 'green',
                  pulse: true,
                  title: 'FinOps 적용 후: 월 $5,100 (-49%)',
                  sub: '동일 성능 · 자동 거버넌스 가동',
                  badge: '-49% SAVED',
                  badgeTone: 'green',
                  lines: [
                    '• Right-Sizing + 야간 Dev 자동 정지',
                    '• ARM64(Graviton/Ampere) + Spot 믹스',
                    '• S3 Lifecycle(IA/Glacier) 자동 이관',
                    '• 예산 초과 시 Slack 이상비용 경보'
                  ],
                  chart: {
                    type: 'bars',
                    items: [
                      { label: '최적 운영비', value: 51, color: '#10b981' },
                      { label: '절감액', value: 49, color: '#6366f1' }
                    ]
                  }
                }
              ],
              wires: [
                { id: 'fn1', d: 'M 374 210 L 444 210', style: 'ok', label: 'FinOps', labelX: 409, labelY: 194 }
              ],
              packets: [{ wire: 'fn1', kind: 'ok', count: 3, speed: 0.42 }]
            }
          },
          {
            short: '숨은 복병: 네트워크 전송비(Egress · NAT · Cross-AZ) 절감',
            badge: 'EGRESS OPTIMIZE',
            badgeTone: 'blue',
            title: '클라우드는 들어오는 트래픽(Ingress)은 무료지만, 나가는 트래픽(Egress)이 청구서 폭탄의 주범입니다',
            body: '<p>서버 사양을 아무리 아껴도 예상치 못한 요금 폭탄이 터지는 곳은 <b>네트워크 데이터 전송비</b>입니다. 대표적으로 ① <b>인터넷 Egress</b>(S3/EC2에서 외부로 직접 전송 시 약 $0.09/GB), ② <b>NAT Gateway 데이터 처리비</b>($0.045/GB), ③ <b>Cross-AZ 전송비</b>($0.02/GB 왕복) 3가지가 있습니다.</p><p>해법은 명확합니다. ① 정적 파일·이미지는 반드시 <b>CDN(Cloudflare/CloudFront)</b> 앞단 캐시(또는 Egress 무료인 <b>Cloudflare R2 / OCI 무료 10TB Egress</b>) 활용, ② 내부 S3 통신은 무료 <b>VPC Gateway Endpoint</b> 직결, ③ K8s <b>Topology Aware Routing</b>으로 같은 AZ 내부 통신 우선 처리입니다.</p>',
            callout: {
              tone: 'insight',
              icon: 'i',
              title: '마스터 코스 완주 핵심 요약: 좋은 아키텍처가 곧 저렴하고 안전한 아키텍처입니다',
              text: 'VPC 격리(보안) + Stateless/HPA(탄력성) + Multi-AZ/Circuit Breaker(복원력) + GitOps/SLO(운영성) + CDN/ARM64/Endpoint(비용) 5개 기둥을 균형 있게 설계하는 것이 클라우드 마스터의 본질입니다.'
            },
            changes: [
              { type: 'add', text: 'CDN 엣지 캐싱 + R2/CloudFront로 인터넷 Egress 요금 최대 85% 절감' },
              { type: 'add', text: 'S3 VPC Endpoint + 동일 AZ 우선 라우팅으로 NAT · Cross-AZ 과금 최소화' }
            ],
            paper: '<b>참고 가이드:</b> AWS Well-Architected Framework — Cost Optimization Pillar (Data Transfer Architecture)',
            hud: [
              { label: 'S3 → 인터넷', value: 'CDN / R2 경유로 85% 절감', level: 'good' },
              { label: 'Private → S3', value: 'Gateway Endpoint (무료)', level: 'good' },
              { label: 'Cross-AZ', value: 'Topology Aware 동일 AZ 우선', level: 'good' }
            ],
            diagram: {
              nodes: [
                {
                  id: 'app',
                  x: 24,
                  y: 115,
                  w: 195,
                  h: 190,
                  tone: 'blue',
                  pulse: true,
                  title: 'Private App (AZ-a)',
                  sub: '동일 AZ 캐시/서비스 우선 호출',
                  badge: 'LOCAL FIRST',
                  badgeTone: 'blue',
                  lines: ['• Topology Aware Routing', '• Cross-AZ 불필요 홉 제거', '• gzip/brotli 응답 압축']
                },
                {
                  id: 'ep',
                  x: 285,
                  y: 52,
                  w: 220,
                  h: 135,
                  tone: 'green',
                  pulse: true,
                  title: 'S3 Gateway Endpoint',
                  sub: 'NAT 우회 · 사설 백본 직결',
                  badge: '$0 / GB',
                  badgeTone: 'green',
                  lines: ['• NAT 데이터 처리비 0원', '• 대용량 백업/로그 무료 전송']
                },
                {
                  id: 'cdn',
                  x: 285,
                  y: 232,
                  w: 220,
                  h: 138,
                  tone: 'violet',
                  pulse: true,
                  title: 'CDN Edge / R2 Storage',
                  sub: 'Cache Hit 95% 엣지 흡수',
                  badge: 'LOW EGRESS',
                  badgeTone: 'violet',
                  lines: ['• 오리진 직접 Egress 차단', '• 이미지 WebP/AVIF 용량 60%↓']
                },
                {
                  id: 'bill',
                  x: 570,
                  y: 115,
                  w: 220,
                  h: 190,
                  tone: 'green',
                  title: '네트워크 청구서 최적화',
                  sub: '성능↑ · 보안↑ · 비용↓',
                  badge: 'MASTERED',
                  badgeTone: 'green',
                  lines: ['• NAT 전송비 -90%', '• 인터넷 Egress -85%', '• 사용자 응답속도 동시 향상!']
                }
              ],
              wires: [
                { id: 'eg1', d: 'M 219 165 C 252 165 252 120 285 120', style: 'ok', label: '무료 직결', labelX: 252, labelY: 122 },
                { id: 'eg2', d: 'M 219 255 C 252 255 252 300 285 300', style: 'normal', label: '엣지 캐시', labelX: 252, labelY: 294 },
                { id: 'eg3', d: 'M 505 120 C 538 120 538 180 570 180', style: 'ok' },
                { id: 'eg4', d: 'M 505 300 C 538 300 538 240 570 240', style: 'ok' }
              ],
              packets: [
                { wire: 'eg1', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'eg2', kind: 'signal', count: 2, speed: 0.4 },
                { wire: 'eg3', kind: 'ok', count: 2, speed: 0.42 },
                { wire: 'eg4', kind: 'ok', count: 2, speed: 0.42 }
              ]
            }
          }
        ]
      }
    ]
  }
];
