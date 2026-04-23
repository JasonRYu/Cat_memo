# PRD (Product Requirements Document)

## 개요
- **프로젝트 성격**: v0로 생성된 **메모 웹 UI** → Next.js(App Router) + PostgreSQL + Prisma 기반으로 확장
- **위치**: `Front/`
- **주요 특징**
  - 단일 페이지 메모 앱 UI (`app/page.tsx`)
  - **고정(핀) 메모**, 검색, 추가/수정(다이얼로그 재사용), 삭제
  - Tailwind CSS + shadcn/ui(Radix UI 기반) 컴포넌트 구성
  - **인증**: 회원가입/로그인/로그아웃 API + httpOnly 세션 쿠키(JWT)
  - **DB**: 로컬 PostgreSQL + Prisma ORM

## 현재 코드 구조 (폴더/파일 역할)

### 루트
- `b_gKtJeeJedXF.zip`: 원본 압축 파일
- `Front/`: 프론트엔드 프로젝트(Next.js)
- `DB/`: 데이터베이스/ORM(Prisma) 관련 리소스

### `DB/`
- `prisma/schema.prisma`: DB 모델 정의(User 등)
- `prisma/prisma.config.ts`: Prisma 7 설정(환경변수 기반 DB URL)

### `Front/` 최상위
- `.gitignore`: 프론트 프로젝트 기준 ignore
- `package.json`: Next.js 실행 스크립트(`dev/build/start/lint`)와 의존성
- `pnpm-lock.yaml`: 패키지 매니저는 **pnpm** 전제
- `next.config.mjs`: Next.js 설정
- `tsconfig.json`, `next-env.d.ts`: TypeScript 설정/타입 선언
- `postcss.config.mjs`: PostCSS 설정(Tailwind 포함)
- `public/`: 정적 리소스(아이콘 등)
- `styles/`: 스타일 관련(프로젝트에 따라 추가 리소스가 있을 수 있음)
- `.env.example`: DB/인증 환경변수 예시
- `prisma/`: Prisma 스키마/설정(Front 실행 관점에서 사용)

### `Front/app/` (Next.js App Router)
- `globals.css`
  - 전역 Tailwind/디자인 토큰/테마 관련 스타일(프로젝트 공통)
- `layout.tsx`
  - 루트 레이아웃/메타데이터(타이틀/설명/아이콘)
  - 프로덕션 환경에서 Vercel Analytics를 조건부로 렌더링
- `page.tsx`
  - 메모 앱 메인 화면(클라이언트 컴포넌트)
  - `Note` 타입 및 `initialNotes` 더미 데이터
  - 상태/핸들러:
    - 검색(`searchQuery`) → 필터링(`filteredNotes`)
    - 핀 고정(`isPinned`) → `pinnedNotes`/`unpinnedNotes` 분리
    - 추가/수정/삭제/핀 토글 로직
  - 주요 UI 조립: `Header`, `NoteCard`, `AddNoteDialog`, `EmptyState`, `CatMascot`

### `Front/components/` (도메인/UI 조립 컴포넌트)
- `header.tsx`: 상단 헤더(검색 입력, 추가 버튼 등)
- `note-card.tsx`: 메모 카드(편집/삭제/핀 토글 액션)
- `add-note-dialog.tsx`: 메모 추가/수정 다이얼로그(편집 시 재사용)
- `empty-state.tsx`: 메모가 없을 때 상태 화면
- `cat-mascot.tsx`: 고양이 마스코트 표시(상태/무드에 따라 표현)
- `theme-provider.tsx`: 테마/다크모드 등 Theme Provider(프로젝트 설정에 따라)
- `ui/`: shadcn/ui 스타일의 **공용 UI 프리미티브** 모음(버튼, 다이얼로그, 폼 등)

### `Front/components/ui/` (shadcn/ui 기반 공용 컴포넌트)
- Radix UI 컴포넌트와 Tailwind 스타일을 결합한 재사용 UI 레이어
- 예: `button.tsx`, `dialog.tsx`, `form.tsx`, `toast.tsx`, `tabs.tsx` 등
- 도메인 컴포넌트(`components/*.tsx`)에서 조립하여 사용

### `Front/hooks/`
- `use-mobile.ts`: 반응형(모바일) 판별 유틸 훅
- `use-toast.ts`: 토스트 알림 상태/헬퍼

### `Front/lib/`
- `utils.ts`: `cn()` 유틸( `clsx` + `tailwind-merge` )로 className 결합/충돌 해결
- `prisma.ts`: Prisma Client 싱글톤
- `auth.ts`: 세션 토큰(JWT) 생성/검증 및 쿠키 이름

### `Front/app/api/` (백엔드 API: Next.js Route Handlers)
- `api/auth/register` (POST): 회원가입(이메일/비밀번호) → `User` 생성
- `api/auth/login` (POST): 로그인 → 세션 쿠키 발급(httpOnly)
- `api/auth/logout` (POST): 로그아웃 → 세션 쿠키 만료
- `api/auth/me` (GET): 현재 로그인 사용자 조회(세션 쿠키 기반)

### `Front/components.json`
- shadcn/ui 설정 파일
- **alias 매핑**
  - `@/components` → `Front/components`
  - `@/components/ui` → `Front/components/ui`
  - `@/lib` → `Front/lib`
  - `@/hooks` → `Front/hooks`

## 실행(로컬 확인) 기준
- 개발 서버: `Front/`에서 `pnpm dev` → 기본 `http://localhost:3000`
- 빌드/운영: `pnpm build` / `pnpm start`

## 전체 시스템 구성

### 아키텍처 개요
- **Frontend/UI**: Next.js(App Router) + Tailwind + shadcn/ui
- **Backend(API)**: Next.js Route Handlers (`Front/app/api/**`)
- **DB**: 로컬 PostgreSQL
- **ORM**: Prisma
- **Auth**: 이메일/비밀번호 + bcrypt 해시 + JWT 세션 토큰을 **httpOnly 쿠키**로 저장
- **Notes**: 로그인 유저별 메모를 DB에 저장(핀/색상/생성일 기준 정렬)

### 환경 변수
- `DATABASE_URL`: PostgreSQL 연결 문자열
- `AUTH_SECRET`: JWT 서명용 비밀키(최소 32바이트 권장)

### Prisma/DB 셋업(로컬)
- `Front/.env.example`를 참고해 `Front/.env.local`에 `DATABASE_URL`, `AUTH_SECRET` 설정
- Prisma Client 생성:
  - `pnpm prisma:generate`
- 마이그레이션(로컬 DB에 테이블 생성):
  - `pnpm prisma:migrate`

### 인증 API 사용 예시
- 회원가입: `POST /api/auth/register` `{ email, password }`
- 로그인: `POST /api/auth/login` `{ email, password }` → 세션 쿠키 설정
- 내 정보: `GET /api/auth/me`
- 로그아웃: `POST /api/auth/logout`

### 메모(Notes) API
- **GET** ` /api/notes`
  - 로그인 사용자 메모 목록 반환
  - 정렬: `isPinned desc`, `createdAt desc`
- **POST** ` /api/notes`
  - body: `{ title, content, color, isPinned }`
- **PUT** ` /api/notes/:id`
  - body: `{ title?, content?, color?, isPinned? }`
- **DELETE** ` /api/notes/:id`

### 데이터 모델(Prisma)
- `User`
  - `id`, `email`, `passwordHash`, `createdAt`, `updatedAt`
- `Note`
  - `id`, `userId`(FK), `title`, `content`, `color`, `isPinned`, `createdAt`, `updatedAt`

### 화면(페이지)
- `/` 메모 홈
  - 비로그인: 로그인/회원가입 안내
  - 로그인: 메모 목록/검색/핀/CRUD (API 연동)
- `/login` 로그인
- `/register` 회원가입

