# Nikita Baranov

Senior AI Engineer · [English](https://gh0stwheel-labs.github.io/cv/) · [Русский](https://gh0stwheel-labs.github.io/cv/ru.html)

GitHub Pages serves the static files in `docs/` from `main`. Both languages work without client-side JavaScript.

## Update the site

Edit `content.mjs` for the profile, projects and employment history. The shared markup is in `build.mjs`. The screen and print styles live in `docs/`, and `preview.css` styles the social previews.

```sh
npm ci
npx playwright install chromium
npm run build
```

The build writes both HTML pages, their sharing images and one English A4 CV to `docs/`. Projects appear on the website only. Review the output and commit it alongside the source changes.

Manrope is distributed under the [SIL Open Font License](docs/assets/Manrope-OFL.txt).
