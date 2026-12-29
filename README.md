# wrc-east-bay
Website for Women's Run Club East Bay: https://wrceastbay.org

## Changing the copy
Edit a file on GitHub (open it and click the pencil) and commit to `main`. The site updates itself within a few minutes.

| To change | Edit |
| --- | --- |
| Home page | [`src/content/home.md`](src/content/home.md) |
| FAQ | [`src/content/faq.md`](src/content/faq.md) |
| Runs, times and places | [`src/content/schedule.yml`](src/content/schedule.yml) |
| Join link and year, social links, menu | [`src/content/site.yml`](src/content/site.yml) |

If a file has a mistake in it, such as a missing quote, the deploy fails and the live site stays as it was. The Actions tab shows what went wrong.

### New year
Update `joinYear`, `joinShortLink` and `joinForm` in `site.yml`. The home page and FAQ pick them up.

## Running locally
Needs [Node](https://nodejs.org) 22.23.4 or newer.

```
npm install
npm run dev
```

Then open http://localhost:4321.

## How it's built
[Astro](https://astro.build) turns the content into plain HTML. The header and footer are in `src/layouts/Layout.astro`, the styles are in `src/styles/main.css`, and `.github/workflows/deploy.yml` publishes to GitHub Pages.
