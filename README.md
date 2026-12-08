# Solid Rock Horse & Hope: concept site

Concept draft for Solid Rock Horse & Hope Foundation (London, KY), prepared by Stoic Peak Tech. Built with [Astro](https://astro.build), with an FAQ, a blog and a `/admin` editor.

```sh
npm install
npm run dev      # local preview
npm run check    # type check
npm run build    # output in dist/
```

- Photos, the PayPal link, the map and the "Hope programs" copy are placeholders.
- Edit the FAQ and blog at `/admin` (GitHub login through the shared Worker), or edit the files in `src/content/`.
- Contact details and switches live in `src/site.config.ts`. Colors and fonts are in `src/styles/site.css`.
- Pushes to `main` deploy through GitHub Actions. In Settings, Pages, the source must be **GitHub Actions**.
