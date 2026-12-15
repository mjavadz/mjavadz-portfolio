# mjavadz.cv — Developer Portfolio

Personal portfolio website for **Javad (`mjavadz`)**, showcasing web applications, DeFi interfaces, browser extensions, Telegram Mini Apps, and static web projects from [`github.com/mjavadz`](https://github.com/mjavadz).

## Stack

- Semantic HTML5 + Native `<dialog>`
- Modern CSS (`light-dark()`, logical properties for seamless LTR/RTL, `clamp()` typography, `@media (prefers-reduced-motion)`)
- Vanilla ES Modules (zero build step, instant GitHub Pages deployment)

## Local Preview

```bash
python3 -m http.server 4173
```

Open `http://localhost:4173`.

## GitHub Pages & Custom Domain (`mjavadz.cv`)

- `CNAME` is configured with `mjavadz.cv`.
- Point your DNS records to GitHub Pages:
  - `A` records for `@`: `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153`
  - `CNAME` record for `www`: `mjavadz.github.io`
