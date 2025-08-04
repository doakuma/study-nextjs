아래는 [Next.js 학습 페이지 - Chapter 2: CSS Styling](https://nextjs.org/learn/dashboard-app/css-styling) 내용을 한국어로 번역하고, 보기 좋게 꾸민 **Markdown 문서**입니다. 스터디나 개인 노트로 활용하기에 적합합니다.

---

````markdown
# 🎨 Chapter 2: CSS Styling

> 현재 홈 페이지에는 스타일이 적용되어 있지 않습니다.  
> 이 챕터에서는 Next.js 애플리케이션을 스타일링하는 다양한 방법을 배웁니다.

---

## 📌 학습 목표

- 글로벌 CSS 파일 추가 방법
- Tailwind CSS와 CSS Modules 비교
- `clsx` 유틸리티로 조건부 클래스 적용

---

## 🌍 글로벌 스타일 적용

`/app/ui/global.css` 파일을 확인해보세요.  
이곳에 CSS 초기화, 링크 스타일 등 사이트 전반에 적용할 규칙을 작성할 수 있습니다.

### 📥 적용 방법

`/app/layout.tsx`에서 `global.css`를 import 합니다:

```tsx
import "@/app/ui/global.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
```
````

> 저장 후 브라우저에서 확인하면 스타일이 적용된 것을 볼 수 있습니다.

---

## 💨 Tailwind CSS

Tailwind는 유틸리티 클래스 기반 CSS 프레임워크입니다.  
React 코드 내에서 직접 클래스명을 통해 스타일을 지정할 수 있습니다.

예시:

```tsx
<h1 className="text-blue-500">I'm blue!</h1>
```

### 📦 자동 설정

`create-next-app`으로 프로젝트를 생성할 때 Tailwind를 선택하면  
필요한 패키지와 설정이 자동으로 적용됩니다.

예시 코드 (`/app/page.tsx`):

```tsx
<main className="flex min-h-screen flex-col p-6">
  <div className="flex h-20 shrink-0 items-end rounded-lg bg-blue-500 p-4 md:h-52">
    {/* ... */}
  </div>
</main>
```

### 🧪 실습: 삼각형 만들기

아래 코드를 `<p>` 위에 추가하세요:

```tsx
<div className="relative w-0 h-0 border-l-[15px] border-r-[15px] border-b-[26px] border-l-transparent border-r-transparent border-b-black" />
```

> 검은색 삼각형이 나타납니다.

---

## 🧾 CSS Modules

CSS Modules는 컴포넌트 단위로 CSS를 스코프화하여 스타일 충돌을 방지합니다.

### 📁 파일 생성

`/app/ui/home.module.css`:

```css
.shape {
  height: 0;
  width: 0;
  border-bottom: 30px solid black;
  border-left: 20px solid transparent;
  border-right: 20px solid transparent;
}
```

### 📥 적용 방법

`/app/page.tsx`:

```tsx
import styles from "@/app/ui/home.module.css";

<div className={styles.shape} />;
```

> Tailwind와 동일한 결과를 얻을 수 있습니다.

---

## 🔀 조건부 클래스: clsx

`clsx`는 조건에 따라 클래스를 동적으로 적용할 수 있는 유틸리티입니다.

예시: `InvoiceStatus` 컴포넌트

```tsx
import clsx from "clsx";

export default function InvoiceStatus({ status }: { status: string }) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2 py-1 text-sm",
        {
          "bg-gray-100 text-gray-500": status === "pending",
          "bg-green-500 text-white": status === "paid",
        }
      )}
    >
      {status}
    </span>
  );
}
```

---

## 🧰 기타 스타일링 방법

Next.js에서는 다음과 같은 방식도 지원합니다:

- **Sass**: `.scss` 파일 사용 가능
- **CSS-in-JS**: `styled-jsx`, `styled-components`, `emotion` 등

> 자세한 내용은 [Next.js CSS 문서](https://nextjs.org/docs/app/building-your-application/styling) 참고

---

## ✅ 챕터 완료

축하합니다! 다양한 스타일링 방법을 학습했습니다.  
다음 챕터에서는 **폰트와 이미지 최적화**를 배웁니다.

👉 [Chapter 3 시작하기](https://nextjs.org/learn/dashboard-app/optimizing-fonts-and-images)

---

> 📌 출처: [Next.js 공식 학습 페이지](https://nextjs.org/learn/dashboard-app/css-styling)

```

---

다음 챕터도 Markdown으로 정리해드릴까요? 아니면 이 문서를 발표 자료나 PDF 형식으로 구성하고 싶으신가요?
```
