# Next.js Starter Kit

Next.js 15, TypeScript, TailwindCSS v4, shadcn/ui 기반의 현대적인 웹 개발 스타터 키트입니다.

## ✨ 주요 기능

- **Next.js 15** - 최신 App Router 및 Server Components
- **TypeScript** - 타입 안전성과 뛰어난 개발자 경험
- **TailwindCSS v4** - 설정 파일 없이 사용하는 최신 CSS 프레임워크
- **shadcn/ui** - 재사용 가능한 고품질 UI 컴포넌트
- **lucide-react** - 아름다운 아이콘 라이브러리
- **Prettier** - 일관된 코드 포맷팅
- **Husky + lint-staged** - Git hooks를 통한 코드 품질 관리

## 🚀 빠른 시작

### 설치

```bash
npm install
```

### 개발 서버 실행

```bash
npm run dev
```

브라우저에서 [http://localhost:3000](http://localhost:3000)을 열어 결과를 확인하세요.

### 빌드

```bash
npm run build
```

### 프로덕션 실행

```bash
npm run start
```

## 📁 프로젝트 구조

```
starter-kit/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx          # 루트 레이아웃
│   │   ├── page.tsx            # 홈 페이지
│   │   ├── globals.css         # 전역 스타일 (TailwindCSS v4)
│   │   └── showcase/           # UI 컴포넌트 쇼케이스
│   │       └── page.tsx
│   ├── components/
│   │   ├── ui/                 # shadcn/ui 컴포넌트
│   │   ├── layout/             # 레이아웃 컴포넌트
│   │   │   ├── header.tsx      # 헤더 (모바일 메뉴 포함)
│   │   │   └── footer.tsx      # 푸터
│   │   └── landing/            # 랜딩 페이지 섹션
│   │       ├── hero-section.tsx
│   │       ├── features-section.tsx
│   │       ├── testimonials-section.tsx
│   │       └── cta-section.tsx
│   ├── lib/
│   │   └── utils.ts            # 유틸리티 함수
│   └── types/
│       └── index.ts            # TypeScript 타입 정의
├── public/                     # 정적 파일
├── .husky/                     # Git hooks
├── components.json             # shadcn/ui 설정
├── postcss.config.mjs          # PostCSS 설정 (TailwindCSS v4)
├── tsconfig.json               # TypeScript 설정
└── package.json
```

## 🎨 포함된 페이지

### 홈 페이지 (`/`)

- **Hero Section** - 그라디언트 배경과 CTA 버튼
- **Features Section** - 6개의 주요 기능 카드
- **Testimonials Section** - 사용자 후기
- **CTA Section** - 이메일 수집 폼

### 쇼케이스 페이지 (`/showcase`)

shadcn/ui 컴포넌트 예제:

- Buttons (다양한 variant 및 size)
- Badges
- Input, Textarea, Select
- Cards
- Avatar
- Separator
- Accordion
- Dialog
- Sheet
- Tabs

## 🛠️ 사용 가능한 스크립트

| 명령어                 | 설명                   |
| ---------------------- | ---------------------- |
| `npm run dev`          | 개발 서버 실행         |
| `npm run build`        | 프로덕션 빌드          |
| `npm run start`        | 프로덕션 서버 실행     |
| `npm run lint`         | ESLint 실행            |
| `npm run format`       | Prettier로 코드 포맷팅 |
| `npm run format:check` | 포맷팅 확인            |

## 🎯 주요 기술 스택

### 프레임워크 & 라이브러리

- [Next.js 15](https://nextjs.org/) - React 프레임워크
- [React 19](https://react.dev/) - UI 라이브러리
- [TypeScript](https://www.typescriptlang.org/) - 타입 안전성

### 스타일링

- [TailwindCSS v4](https://tailwindcss.com/) - 유틸리티 우선 CSS 프레임워크
- [shadcn/ui](https://ui.shadcn.com/) - Re-usable 컴포넌트
- [lucide-react](https://lucide.dev/) - 아이콘 라이브러리

### 개발 도구

- [ESLint](https://eslint.org/) - 코드 린팅
- [Prettier](https://prettier.io/) - 코드 포맷터
- [Husky](https://typicode.github.io/husky/) - Git hooks
- [lint-staged](https://github.com/okonet/lint-staged) - 스테이징된 파일만 린팅

## 💡 TailwindCSS v4 특징

이 프로젝트는 TailwindCSS v4를 사용하며, 다음과 같은 특징이 있습니다:

- **설정 파일 없음** - `tailwind.config.js` 불필요
- **CSS 기반 설정** - `@theme` 지시어로 CSS에서 직접 테마 설정
- **더 빠른 빌드** - PostCSS 플러그인 방식으로 성능 향상

```css
/* src/app/globals.css */
@import 'tailwindcss';

@theme inline {
  --color-primary: #3b82f6;
  --color-secondary: #8b5cf6;
  /* ... */
}
```

## 🎨 shadcn/ui 컴포넌트 추가하기

새로운 shadcn/ui 컴포넌트를 추가하려면:

```bash
npx shadcn@latest add [component-name]
```

예시:

```bash
npx shadcn@latest add dropdown-menu
npx shadcn@latest add tooltip
```

## 🔧 커스터마이징

### 색상 테마 변경

`src/app/globals.css`에서 CSS 변수를 수정하세요:

```css
@theme inline {
  --color-primary: #your-color;
  --color-secondary: #your-color;
}
```

### 컴포넌트 추가

1. `src/components/` 디렉토리에 새 컴포넌트 파일 생성
2. 필요한 shadcn/ui 컴포넌트 import
3. 페이지에서 사용

## 📝 Git Hooks

Husky가 설정되어 있어 커밋 전 자동으로:

- ESLint로 코드 검사
- Prettier로 코드 포맷팅

## 📄 라이선스

MIT

## 🤝 기여

이슈와 풀 리퀘스트를 환영합니다!

---

**Happy Coding! 🚀**
