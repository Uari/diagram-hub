# Diagram Hub

> **Interactive Visual Learning Platform** — 움직이는 SVG 다이어그램, 코스별 실시간 시뮬레이터, 영어 회화 TTS 스튜디오, 그리고 PC ↔ 모바일 학습 동기화(진도·북마크·메모)를 통합한 개인 마스터 학습 플랫폼입니다.

- **Live Demo / Production**: `https://diagram.138-2-122-211.sslip.io/`

---

## 주요 기능

- **카테고리별 멀티 코스 허브**: 금융·퀀트, 네트워크, AI Agent, 클라우드·DevOps, 외국어·회화 등 주제별 코스를 한곳에서 관리하고 코스별 코드 스플리팅(Lazy Load)으로 빠르게 로드합니다.
- **선언형 움직이는 SVG 다이어그램 엔진**: `nodes`, `wires`, `banners`, `packets`, 미니 차트(`equity`, `bars`) 스펙만으로 패킷 흐름 애니메이션, 재생/배속(`0.6x~1.6x`), 자동진행, 모바일 확대/전체화면을 렌더링합니다.
- **영어 회화 전용 스튜디오 (`EnglishStudio`)**: Web Speech API 원어민 발음(미국/영국 · 속도 조절), 영어/해석 가리기, 역할극 롤플레이, 패턴 드릴, 즉시 체크 퀴즈를 지원합니다.
- **PC ↔ 모바일 클라우드 동기화**: 로그인 시 로컬(`localStorage`) 학습 기록이 서버 SQLite DB와 자동 병합되며 완료 유닛, 마지막 학습 위치(이어보기), 북마크, 유닛별 개인 메모가 기기 간 실시간 동기화됩니다.
- **편의 UX**: 라이트/다크 테마(Gemini Light / Cosmic Obsidian Dark), 빠른 검색(`/` 또는 `Ctrl+K`), 키보드(`←`/`→`/`Space`) 및 모바일 스와이프 내비게이션, 반응형 모바일 하단 탭바.

---

## 수록 마스터 코스

| 카테고리 | 코스명 | 현재 구성 | 전용 실험실 (3종) |
|---|---|---|---|
| **금융 · 퀀트** | 퀀트 마스터 코스 | 8모듈 · **34유닛 완결** + 19편 검증 논문 | 변동성 끌림 · 거래비용/슬리피지 · 켈리/리스크패리티 |
| **네트워크** | 네트워크 마스터 코스 | 8모듈 · **32유닛 완결** (77스텝) + 16건 RFC/논문 | CIDR 서브넷 · HTTP/1·2·3 RTT · TCP cwnd/BBR 처리량 |
| **AI · Agent** | AI Agent 마스터 코스 | 8모듈 · **32유닛 완결** (79스텝) + 16편 검증 논문 | 멀티턴 KV 캐시 비용 · RAG 청킹/리랭킹 · 모델 티어 라우팅 |
| **클라우드 · DevOps** | 클라우드 마스터 코스 | 8모듈 · **32유닛 완결** (74스텝) + 12건 검증 문헌 | SLA Error Budget · K8s HPA/ARM64 비용 · 직/병렬 합성 가용성 |
| **외국어 · 회화** | 영어 회화 마스터 코스 | 8모듈 · **32유닛 완결** (64스텝) + 10건 SLA 문헌 | 32표현 TTS 플래시카드 · 섀도잉 속도 트레이너 · 실전 상황 퀴즈 |
| **데이터 · 분석** | 데이터 분석가 마스터 코스 | 10모듈 · **40유닛 심화** (80스텝 · 용어 175개) + 14건 문헌 | A/B 표본수·p-value · 퍼널/LTV · 심슨의 역설 시뮬레이터 |
| **자격증 · 마스터** | 빅데이터분석기사 마스터 코스 | 8모듈 · **32유닛 완결** (64스텝 · 용어 137개) + 10건 문헌 | 혼동행렬/F1 · IQR/스케일링 · 실기 3유형 가설검정 시뮬레이터 |
| **자격증 · 마스터** | SQLP (SQL 전문가) 마스터 코스 | 10모듈 · **40유닛 심화** (80스텝 · 용어 174개) + 10건 문헌 | NL/Merge/Hash 조인 I/O · 결합인덱스/CF · 옵티마이저 손익분기 |
| **자격증 · 마스터** | DAP (데이터아키텍처 전문가) 마스터 코스 | 9모듈 · **36유닛 심화** (72스텝 · 용어 148개) + 10건 문헌 | 정규화 분해(1NF→BCNF) · 식별자 PK전파 · 선분 vs 점이력 |
| **자격증 · 마스터** | ADP (데이터분석 전문가) 마스터 코스 | 10모듈 · **40유닛 심화** (80스텝 · 용어 166개) + 10건 문헌 | Ridge/Lasso 규제 · ACF/PACF ARIMA 판독 · 통계 검정 내비게이터 |
| **자격증 · 마스터** | 정보관리기술사 — 핵심 기본편 | 8모듈 · **32유닛 기본** (64스텝 · 용어 133개) + 10건 표준 | EVM(SPI/CPI/EAC) · SW FP/PERT · 1~4교시 시간·14p 플래너 |
| **자격증 · 마스터** | 정보관리기술사 — 심화·최신토픽·답안/면접편 | 6모듈 · **24유닛 심화** (48스텝 · 용어 102개) + 10건 법규/표준 | 실전 답안 타이머/채점 · N2SF C/S/O 통제 · 6대 영역 자가진단기 |

---

## 기술 스택 & 프로젝트 구조

```text
study/
├── package.json                  # npm workspaces 모노레포 루트
├── docker-compose.yml            # 로컬 Docker Compose 실행용
├── docker-compose.prod.yml       # Oracle Cloud + Caddy 외부 proxy 네트워크 운영용
├── packages/
│   └── shared/                   # 프론트·백엔드 공용 TypeScript 타입
└── apps/
    ├── api/                      # Node 24 + Fastify + 내장 node:sqlite 동기화 API
    │   ├── Dockerfile
    │   └── src/
    │       ├── db.ts             # SQLite WAL 스키마 (users, progress, bookmarks, notes, last_visited)
    │       ├── auth.ts           # scrypt 비밀번호 해싱 + HMAC-SHA256 HttpOnly 쿠키 세션
    │       └── server.ts         # /api/auth/*, /api/sync/*, /api/progress/*, /api/bookmarks, /api/notes
    └── web/                      # Vite + React 19 + TypeScript SPA
        ├── Dockerfile            # 멀티스테이지 빌드 (node:24-slim → nginx:1.27-alpine)
        ├── nginx.conf            # SPA 라우팅 + /api/* 내부 프록시
        └── src/
            ├── context/          # StudyContext (인증 · 로컬 폴백 · 서버 실시간 동기화)
            ├── components/       # DiagramStage, EnglishStudio, StudyPanel, RoadmapView, SearchModal, AuthModal
            ├── pages/            # HubPage, CoursePage
            └── courses/          # ★ 플러그인식 코스 저장소
                ├── registry.ts
                ├── quant/
                ├── network/
                ├── ai-agent/
                ├── english/
                └── cloud/
```

---

## 로컬 개발 실행

사전 요구사항: **Node.js 22.5+ (권장 Node 24+)** (`node:sqlite` 내장 모듈 사용)

```bash
# 의존성 설치
npm install

# 터미널 1: 동기화 API 서버 실행 (http://localhost:4000)
npm run dev:api

# 터미널 2: React 프론트엔드 개발 서버 실행 (http://localhost:5173)
npm run dev:web
```

### 타입 체크 & 프로덕션 빌드

```bash
npm run typecheck
npm run build
```

---

## 운영 서버(Oracle Cloud + Docker + Caddy) 배포

```bash
# 1. 환경 변수 설정 (/opt/diagram/.env)
cat <<EOF > .env
AUTH_SECRET=$(openssl rand -hex 32)
ALLOW_REGISTER=true   # 본인 계정 생성 후 false로 변경해 신규 가입 차단 가능
EOF

# 2. 프로덕션 컨테이너 빌드 및 기동 (외부 proxy 네트워크 연결)
docker compose -f docker-compose.prod.yml up -d --build
```

Caddy 리버스 프록시(`/opt/proxy/Caddyfile`) 예시:

```caddy
diagram.138-2-122-211.sslip.io {
	encode zstd gzip
	reverse_proxy diagram:80
}
```

---

## 새 코스 추가 방법 (플러그인 규격)

각 코스는 `apps/web/src/courses/<course-id>/` 폴더로 완전히 분리되어 있어, 과목별 커리큘럼을 별도로 설계하고 그대로 확장할 수 있습니다.

1. `apps/web/src/courses/<new-course>/index.ts`에 `CoursePlugin` (`manifest`, `modules`, `references`, 선택 `LabComponent`)을 작성합니다.
2. `apps/web/src/courses/registry.ts`의 `COURSE_MANIFESTS`와 `courseLoaders`에 항목을 추가합니다.
3. 카테고리 필터, 진도율, 북마크, 개인 메모, 검색, 로드맵, 서버 동기화가 자동으로 연동됩니다.
