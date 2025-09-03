# 🚀 올라 핀테크 프론트엔드 과제

## 📌 프로젝트 개요

올라 핀테크 프론트엔드 채용 과제로, **JWT 기반 인증 시스템**과 **단계별 회원가입 폼**을 포함한 블로그 플랫폼을 구현했습니다.

## ✨ 주요 기능

### 🔑 **인증 시스템**

- JWT 기반 로그인/로그아웃
- Access Token (30초) + Refresh Token 자동 갱신
- 사업자등록번호 기반 사용자 인증
- 안전한 토큰 관리

### 📝 **회원가입 시스템**

- 단계별 회원가입 폼 (약관 동의 → 사업자 정보)
- 사업자등록번호 실시간 API 인증
- 회사명/대표자명 자동 입력
- 실시간 유효성 검사 + 진행률 표시

### 📚 **블로그 플랫폼**

- 블로그 목록 조회 및 검색
- 카테고리별 필터링
- 페이지네이션
- 반응형 UI

## 🏗 **기술 스택**

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Authentication**: JWT + Custom Hooks
- **UI Components**: Custom Component System
- **Form Validation**: Custom Validation System
- **Performance**: SVG 스프라이트, 이미지 최적화

## 🚀 **시작하기**

### 환경 설정

```bash
npm install          # 의존성 설치
npm run dev         # 개발 서버 실행
npm run build       # 빌드
npm start           # 프로덕션 실행
```

### 환경 변수

```env
NEXT_PUBLIC_API_PREFIX=http://localhost:3001/api
```

## 📂 **프로젝트 구조**

```
src/
├── app/            # Next.js App Router
├── components/     # 재사용 가능한 컴포넌트
├── hooks/          # 커스텀 훅
├── types/          # TypeScript 타입 정의
├── utils/          # 유틸리티 함수
└── lib/            # API 및 검증 로직
```

## 🔧 **핵심 구현 사항**

### JWT 인증 시스템

```typescript
// 자동 토큰 갱신 (만료 10초 전)
useEffect(() => {
  const interval = setInterval(async () => {
    const tokens = loadTokens();
    if (tokens && isTokenExpired(tokens.accessTokenExpiresIn)) {
      await refreshTokens();
    }
  }, 20000); // 20초마다 체크
}, []);
```

### 단계별 회원가입

```typescript
// 진행률 계산 (15% ~ 100%)
const progress = Math.round(base + completedSteps * perStep);
```

### 실시간 입력 검증

```typescript
// 입력과 동시에 유효성 검사
const onChange = (e: ChangeEvent<HTMLInputElement>) => {
  const val = e.target.value;
  setValue(val);
  if (validate) setError(val ? validate(val) : '');
};
```

### SVG 스프라이트 최적화

```typescript
// 여러 SVG 아이콘을 하나의 파일로 묶어 HTTP 요청 최소화
// public/sprites.svg 파일에 모든 아이콘 통합
<svg-sprite id='icon-name' />
```

## 🏗 **설계 관점 & 기술적 결정사항**

| 구분              | 주요 내용                                                            |
| ----------------- | -------------------------------------------------------------------- |
| **아키텍처 설계** | 단일 책임 원칙, 관심사 분리, 재사용성 강화                           |
| **상태 관리**     | React Query + Custom Hooks, Context 최소화                           |
| **성능 최적화**   | Suspense, 메모이제이션, 코드 스플리팅, 이미지 최적화, SVG 스프라이트 |
| **보안**          | Access Token 30초 만료, Refresh Token 갱신, 입력 검증                |
| **UX & 접근성**   | ARIA 속성, 키보드 네비게이션, 반응형 UI                              |
| **SEO**           | 시맨틱 태그, Metadata API, 구조화된 데이터                           |

## 🤖 **AI 활용 내역**

- **Cursor AI**를 활용한 코드 분석/리팩토링
- 타입 분리 (`types/blog.ts`, `types/auth.ts`)
- 커스텀 훅 설계 (`usePagination`, `useSearch`)
- 구조적 개선 방향 가이드 제공

## 📊 **개발 과정 고민 & 해결**

- **JWT 토큰 갱신 문제** → 자동 리프레시 시스템으로 UX 개선
- **CORS 문제** → 클라이언트 프록시 활용, 백엔드 크리덴셜 옵션 제한으로 HTTP-Only 쿠키 사용 불가 → JWT 직접 관리
- **복잡한 폼 상태** → 커스텀 훅 분리로 단순화
- **컴포넌트 책임 과부하** → SRP 원칙에 따라 모듈 분리
- **데이터 페칭 최적화** → 서버 컴포넌트 vs React Query 전략 분리

## 🔮 **향후 개선 방향**

- **테스트 코드 강화**: Jest, RTL, Cypress/Playwright
- **성능 최적화**: Lazy loading, WebP/AVIF, Lighthouse CI
- **SVG 최적화**: 스프라이트 시스템 고도화, 아이콘 라이브러리 구축
- **접근성 강화**: WCAG 2.1 AA, 스크린리더 최적화

---
