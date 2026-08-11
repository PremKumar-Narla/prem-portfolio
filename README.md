# Premkumar Narla — Portfolio

A multi-page portfolio for **Premkumar Narla** — AI/ML engineer building LLM
systems, retrieval-augmented architectures, and the data pipelines that feed
them across healthcare, finance, and telecom.

Design uses a **lime-on-paper** palette — cool ivory paper, near-black ink, and
a vibrant lime accent. Headlines set in **Fraunces**, body in **Inter**, the
wordmark in **Dancing Script**. (Theme ported from the
[Venny-Portfolio](https://github.com/Narla-Venkata-Anand-Sai-Kumar/Venny-Portfolio)
design system, with Premkumar's content.)

## Stack

- **Next.js 16** (App Router) + **React 19**
- **TypeScript**
- **Tailwind CSS v3** with a custom `paper` / `ink` / `iris` token scale
- **Framer Motion** for restrained fade-up reveals
- **next/font** loading Fraunces, Inter, and Dancing Script
- **Lucide** for icons

## Routes

| Path | Purpose |
|---|---|
| `/` | Hero · Stat strip · Selected experience arc · Currently shipping · Tech stack · CTA |
| `/about` | Long-form bio · skills orbit · tools of the trade · education |
| `/work` | Career rail + full experience timeline (Tempus AI, HCL Tech, TCS) |
| `/projects` | Filterable project grid with live GitHub repo OG cards |
| `/contact` | Email · socials · GitHub card |
| `/dark`, `/light` | Theme-forced variants of the home page (handy for screenshots) |

## Run locally

```bash
npm install
npm run dev
# open http://localhost:3000
```

## Editing content

All content lives in **`src/data/info.ts`** — `profile`, `experiences`,
`projects`, `techStack`, `education`, `heroStats`, `nav`, and `socials`. Edit
there; components read from it.

A few things worth updating before going live:

- **Email** — `profile.emailPersonal` currently uses the address from the
  résumé (`premkumar@gmail.com`). Replace with the real contact email.
- **Headshot** — the portrait card renders a `PN` monogram by default. Drop a
  square photo into `public/` (e.g. `public/headshot.jpg`) and set
  `profile.avatar = "/headshot.jpg"` to use a real photo.
- **Résumé** — to add a downloadable résumé, place the PDF in `public/` and
  link it where you like.

## Deploy

- **Netlify** — connect the repo; `netlify.toml` + `@netlify/plugin-nextjs`
  handle the build. (Add the plugin if Netlify doesn't auto-install it.)
- **Vercel** — import the repo; zero config.

Every route is statically prerendered, so it deploys cheaply anywhere that runs
Next.js.
