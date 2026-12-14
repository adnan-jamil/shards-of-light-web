<div align="center">

<img src="assets/img/logo-v2.jpg" alt="Shards Of Light" width="280">

# Shards Of Light: Website

**Collect the shards. Bring back the light!**

The official website, privacy policy, terms and support pages for the Shards Of Light mobile game.

![HTML](https://img.shields.io/badge/HTML-5-E34F26?logo=html5&logoColor=white)
![CSS](https://img.shields.io/badge/CSS-3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-vanilla-F7DF1E?logo=javascript&logoColor=black)
![Hosting](https://img.shields.io/badge/Hosting-Vercel-000000?logo=vercel&logoColor=white)

[**Live site**](https://shards-of-light.vercel.app) · [Privacy Policy](https://shards-of-light.vercel.app/privacy-policy) · [Terms](https://shards-of-light.vercel.app/terms) · [Support](https://shards-of-light.vercel.app/support)

</div>

---

## Pages

| Page | File | Purpose |
|---|---|---|
| Home | `index.html` | Game features, characters and level art |
| Privacy Policy | `privacy-policy.html` | Linked from Google Play and from inside the game |
| Terms & Conditions | `terms.html` | Rules of use, ads, rewards and credits |
| Support | `support.html` | Contact form and frequently asked questions |
| Not found | `404.html` | Shown for unknown addresses |

## Highlights

- Animated hero with aurora, stars and parallax mountains
- Snowfall in three depths that reacts to the pointer
- Cards that tilt, staggered scroll reveals and page transitions
- A playable little scene: tap the coins, make characters hop, watch the hero jump over enemies
- Light and dark themes
- Responsive layout, with support for reduced motion
- No framework, no build step, no analytics and no tracking cookies

## Project structure

```
.
├── index.html
├── privacy-policy.html
├── terms.html
├── support.html
├── 404.html
├── vercel.json          # clean URLs, security and cache headers
└── assets
    ├── css/style.css
    ├── js/main.js
    └── img/             # artwork from the game
```

## Run locally

```bash
git clone https://github.com/adnan-jamil/shards-of-light-web.git
cd shards-of-light-web
python -m http.server 8000
```

Then open <http://localhost:8000>.

## Deploy

The site is static and hosted on Vercel. No build command or output folder is needed.

## Editing notes

- **Assets are cached for one year.** After changing `style.css` or `main.js`, raise the `?v=` number in every HTML file.
- **Keep the privacy policy true to the game.** When ads, sign-in, purchases, saved data or SDKs change, update the policy, its effective date and the Data safety form in Play Console.
- **Keep the address `/privacy-policy` stable.** The game and the store listing link to it.

## Credits

Artwork by Bayat Games ([Platform Game Assets](https://bayat.itch.io/platform-game-assets), CC BY 4.0, modified) and Chequered Ink ([2D Platformer Pack](https://ci.itch.io/2d-platformer-pack)). Fonts: Baloo 2 and Fredoka.

---

<div align="center">
<sub>© 2026 VirtueNetz · Shards Of Light. All rights reserved.</sub>
</div>
