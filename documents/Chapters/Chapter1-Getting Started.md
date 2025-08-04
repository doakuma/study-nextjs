아래는 현재 보고 계신 [Next.js 학습 페이지 - Chapter 1: Getting Started](https://nextjs.org/learn/dashboard-app/getting-started) 내용을 한국어로 번역하고, 보기 좋게 꾸민 **Markdown 문서**입니다. 스터디나 개인 노트로 활용하기에 적합합니다.

---

````markdown
# 📘 Chapter 1: Getting Started

> Next.js 대시보드 앱을 만들기 위한 첫 단계입니다.  
> 이 챕터에서는 프로젝트 생성, 폴더 구조 이해, 개발 서버 실행까지 진행합니다.

---

## 🛠️ 프로젝트 생성

### ✅ 추천 패키지 매니저: pnpm

`pnpm`은 `npm`이나 `yarn`보다 빠르고 효율적입니다. 설치하려면:

```bash
npm install -g pnpm
```
````

### 🧱 Next.js 앱 생성

원하는 폴더에서 아래 명령어를 실행하세요:

```bash
npx create-next-app@latest nextjs-dashboard \
  --example "https://github.com/vercel/next-learn/tree/main/dashboard/starter-example" \
  --use-pnpm
```

> 이 명령어는 `create-next-app` CLI를 사용하여 Next.js 앱을 생성하며, 학습용 예제 템플릿을 포함합니다.

---

## 🗂️ 프로젝트 탐색

설치 후, 프로젝트 폴더로 이동:

```bash
cd nextjs-dashboard
```

### 📁 폴더 구조

| 폴더             | 설명                                                 |
| ---------------- | ---------------------------------------------------- |
| `/app`           | 라우트, 컴포넌트, 로직이 포함된 주요 작업 공간       |
| `/app/lib`       | 유틸 함수 및 데이터 페칭 함수                        |
| `/app/ui`        | 카드, 테이블, 폼 등 UI 컴포넌트 (스타일 미리 적용됨) |
| `/public`        | 이미지 등 정적 자산                                  |
| `next.config.ts` | 프로젝트 설정 파일 (수정 불필요)                     |

> 실무처럼 기존 코드베이스를 기반으로 학습합니다.

---

## 📊 플레이스홀더 데이터

데이터베이스가 준비되지 않은 경우, 임시 데이터를 사용할 수 있습니다.

예시: `/app/lib/placeholder-data.ts`

```ts
const invoices = [
  {
    customer_id: customers[0].id,
    amount: 15795,
    status: "pending",
    date: "2022-12-06",
  },
  {
    customer_id: customers[1].id,
    amount: 20348,
    status: "pending",
    date: "2022-11-14",
  },
];
```

> 이후 챕터에서 이 데이터를 사용해 데이터베이스를 초기화합니다.

---

## 🧑‍💻 TypeScript 사용

대부분의 파일은 `.ts` 또는 `.tsx` 확장자를 사용합니다.  
TypeScript를 몰라도 괜찮으며, 필요한 부분은 설명이 제공됩니다.

예시 타입 정의: `/app/lib/definitions.ts`

```ts
export type Invoice = {
  id: string;
  customer_id: string;
  amount: number;
  date: string;
  status: "pending" | "paid";
};
```

> 타입 안정성을 위해 Prisma 또는 Drizzle 사용을 권장합니다.

---

## ▶️ 개발 서버 실행

### 📦 패키지 설치

```bash
pnpm i
```

### 🚀 서버 실행

```bash
pnpm dev
```

> 기본 포트는 `http://localhost:3000`이며, 초기 홈 페이지는 스타일이 적용되지 않은 상태입니다.

---

## 🎉 챕터 완료

축하합니다!  
Next.js 앱을 생성하고 개발 서버를 실행했습니다.

👉 다음 챕터: **CSS Styling**  
홈 페이지를 스타일링하는 다양한 방법을 배워봅니다.

[Chapter 2 시작하기](https://nextjs.org/learn/dashboard-app/css-styling)

---

> 📌 출처: [Next.js 공식 학습 페이지](https://nextjs.org/learn/dashboard-app/getting-started)

```

---

이 문서를 기반으로 스터디 자료를 만들거나 GitHub에 정리하면 아주 유용할 거예요.
다음 챕터도 계속 번역해드릴까요? 아니면 이 내용을 발표 자료나 PDF 형식으로 구성하고 싶으신가요?
```
