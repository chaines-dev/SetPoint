# Modworks - Cyber Precision Marketing Site

Built with Next.js 14, Tailwind CSS, and Framer Motion.
Designed for high-end modular execution ("Aerospace meets Construction").

## 🚀 Quick Start

1.  **Install Dependencies**
    ```bash
    npm install
    ```

2.  **Run Development Server**
    ```bash
    npm run dev
    ```
    Open [http://localhost:3000](http://localhost:3000) with your browser.

## 🛠 Project Structure

-   `app/` - App Router pages and layouts.
    -   `layout.tsx` - Global font, noise overlay, and navbar/footer.
    -   `globals.css` - Global styles, Tailwind directives, noise SVG.
    -   `(routes)` - `what-we-do`, `who-we-serve`, `how-it-works`, `contact`.
-   `components/`
    -   `ui/` - Primitives (Button, PrecisionBadge).
    -   `layout/` - Header, Footer, Section.
    -   `features/` - Complex components (AssemblyHUD, BuildSequence, SystemsCards).
-   `lib/` - Utility functions (`cn`).

## 🎨 Design System

**Theme:**
-   **Background:** Cyber Black (`#0a0a0a`)
-   **Accent:** Neon Blue (`#00f0ff`)
-   **Typography:** Inter (Headings/Body) + JetBrains Mono (Data/Labels)

**Hidden Styleguide:**
Visit `/styleguide` to view the component system, colors, and typography in isolation.

## 🚢 Deployment

### Cloudflare Pages (Recommended)
1.  Connect your GitHub repository to Cloudflare Pages.
2.  **Build Command:** `npm run build`
3.  **Build Output:** `.next` (or select "Next.js" framework preset).

### Netlify
1.  Import project from Git.
2.  Netlify will auto-detect Next.js.
3.  Deploy.

## 📝 Editing Content

-   **Copy:** Most text is located directly in the page files (`app/page.tsx`, `app/what-we-do/page.tsx`, etc.) for easy editing within the JSX.
-   **Navigation:** Edit links in `components/layout/Header.tsx` and `components/layout/Footer.tsx`.
-   **Global Styles:** Edit `tailwind.config.ts` for colors/fonts or `app/globals.css` for base styles.

## ⚡ Performance & Accessibility

-   **Fonts:** Optimized with `next/font`.
-   **Motion:** `framer-motion` handles animations. GPU-accelerated transforms used where possible.
-   **Accessibility:** Semantic HTML tags used. Contrast ratios checked for primary text.
