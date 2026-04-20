# PRD (Product Requirements Document)

## 개요
- **프로젝트 성격**: v0로 생성된 **메모 웹 UI** (Next.js App Router 기반)
- **위치**: `Front/`
- **주요 특징**
  - 단일 페이지 메모 앱 UI (`app/page.tsx`)
  - **고정(핀) 메모**, 검색, 추가/수정(다이얼로그 재사용), 삭제
  - Tailwind CSS + shadcn/ui(Radix UI 기반) 컴포넌트 구성

## 현재 코드 구조 (폴더/파일 역할)

### 루트
- `b_gKtJeeJedXF.zip`: 원본 압축 파일
- `Front/`: 프론트엔드 프로젝트(Next.js)

### `Front/` 최상위
- `.gitignore`: 프론트 프로젝트 기준 ignore
- `package.json`: Next.js 실행 스크립트(`dev/build/start/lint`)와 의존성
- `pnpm-lock.yaml`: 패키지 매니저는 **pnpm** 전제
- `next.config.mjs`: Next.js 설정
- `tsconfig.json`, `next-env.d.ts`: TypeScript 설정/타입 선언
- `postcss.config.mjs`: PostCSS 설정(Tailwind 포함)
- `public/`: 정적 리소스(아이콘 등)
- `styles/`: 스타일 관련(프로젝트에 따라 추가 리소스가 있을 수 있음)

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

