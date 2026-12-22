# KujiraEcho website

Play audio through a Windows Bluetooth speaker or send and receive audio in an Android and Windows group with KujiraEcho.

Open `preview.html` for a standalone offline review. The site includes Home, Downloads, Get Started and Privacy. The release build also includes a custom error page, sitemap, robots file and advertising seller file.

## Local workflow

Use Node.js 22 or later. The website uses the built-in Node.js modules and needs no dependency installation.

| Command | Result |
| --- | --- |
| `npm run dev` | Serve the source at `http://127.0.0.1:5173` |
| `npm run check` | Check rendering, configuration, controls and navigation |
| `npm run preview:file` | Recreate the offline review |
| `npm run build` | Build for local testing without advertising |
| `npm run build:release` | Recreate the production directory |
| `npm run preview` | Serve the current production directory locally |

## Source

Edit the page templates in the project root. `content/connectivity.json` supplies the tabbed options. `styles.css` and `app.js` are shared across pages. `scripts/render.mjs` applies site settings and metadata. The Pages workflow publishes the generated `dist/` directory.

## Configuration

`site.config.json` sets the proposed address, store links, repository and publisher. Set `playPublished` when `androidPackage` points to the public listing. Enter the Windows listing ID in `microsoftProductId`. Set `repositoryPublic` once `repositoryUrl` is public. Until then the site links to the studio profile and store searches. Check the availability copy again if only one store is ready.

`siteUrl` takes priority over the build environment. Its current value is `https://kujiraecho.aditusan.dev`. The release build inserts the configured AdSense script into the home, setup and download pages. Keep `ads.txt` in sync with `publisherId`. Offline previews, the privacy page and the error page omit ads.

## Content

The PC speaker and app group examples show different ways of receiving audio. The Windows speaker mode relies on the sender for supported controls. The receiver choices on the site are a local demonstration.

The screenshots show version 0.1.9. See `ASSETS.md` for details.

Choose one or two receivers and select **Preview cast prompt**. The Cast prompt tab shows an example of Android permission, with Cancel, Start now and Stop sharing audio. The phone views use the 0.1.9 app widgets and example connections. The permission overlay is an illustration. No screen or audio access is requested.
