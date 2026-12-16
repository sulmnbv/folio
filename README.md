# Folio Â· full posts as quote cards

Folio turns a post link from X (Twitter) into a beautiful quote image that contains the **complete** text of the post, including long posts. Paste a link, pick a style, then save or share a PNG or JPEG.

It is a static web app (PWA): no server, no accounts, no analytics and no tracking. It installs to the iPhone Home Screen and its app shell works offline (looking up a post needs a network connection).

## Use

1. In the X app, tap **Share** on a post and choose **Copy link**.
2. Open Folio and tap **Paste** (or paste into the field). Folio accepts `x.com`, `twitter.com`, `mobile.x.com`, `/i/status/â€¦` links and links with `?s=â€¦` parameters.
3. Choose a theme (Cotton, Midnight, Folio, Dusk, Garden), a size (Square 1080Ã—1080, Portrait 4:5, Story 1080Ã—1920, Auto height), serif or sans type, and what to show: avatar, date, metrics, attached image, quoted post, link and an optional watermark (off by default).
4. Tap **Share / Save** to open the share sheet (on iPhone: *Save Image*, AirDrop, Messages, â€¦) or **Download**.

If a post cannot be fetched, choose **Write a card by hand** or open **Edit text & details** to change the text, name, handle, date, avatar (URL or photo from your library), verified badge and image.

On Android and desktop Chromium, Folio can also appear in the system share sheet (Web Share Target). iOS does not support this, so copy the link and paste it.

## How posts are fetched

The site is static, so the browser calls public services directly (all of them send CORS headers that allow this):

1. **FxTwitter API**: `https://api.fxtwitter.com/status/<id>`. Full text including long posts, author, avatar, verification, date, counts, media and quoted posts.
2. **VxTwitter API**: `https://api.vxtwitter.com/<user>/status/<id>`. Full text, but no verification badge. It sometimes refuses requests depending on the user agent.
3. **X oEmbed** (JSONP): `https://publish.twitter.com/oembed?url=â€¦&callback=â€¦`. Text, author and date only. Long posts may be shortened, and Folio warns you when that happens.
4. **Manual**: type or edit everything yourself.

Avatars and images load from `pbs.twimg.com` with CORS, so the canvas can be exported. If an avatar fails, Folio draws an initials circle instead.

## Develop

```bash
npm install
npm run dev        # local dev server
npx tsc --noEmit
npm run build      # type-check, build to /workspace/tweetcard-site, write sw.js
```

Built with Vite and TypeScript, with no UI framework. Cards are drawn directly on a `<canvas>`. Fonts are bundled: Fraunces and Lexend for Latin, Amiri and Tajawal for Arabic.

## Deploy to GitHub Pages

Run `npm run build`, then upload the **contents** of the output folder (with `index.html` at the root) to the repository. All paths are relative, so the app works under a subpath such as `https://<user>.github.io/<repo>/`.

## Privacy

Folio stores only your style preferences and a short list of recent links in `localStorage` on your device. When you create a card, the post ID is sent to the public embed service listed above. Images are generated on your device and never uploaded.
