# Sentri website

Sentri is an Android prototype for private check-ins, payment and message reviews, and room inspections. The site presents the prototype for the iQOO Builders Cup Open Innovation track.

**Team Ragnarok** · Anshul Nautiyal and Pranav Ajit

| Resource | Link |
| --- | --- |
| Live site | [GitHub Pages](https://anshul-real.github.io/sentri-website/) |
| Android source | [Sentri repository](https://github.com/ANSHUL-REAL/sentri) |
| APK and demo | [Sentri 3.8.0 release](https://github.com/ANSHUL-REAL/sentri/releases/tag/v3.8.0) |
| Idea deck | [Landscape PDF](assets/Sentri-Landscape.pdf) |

## Run locally

```sh
python -m http.server 8000
```

Open [localhost:8000](http://localhost:8000). GitHub Pages publishes the static site from the root of `main`.

## Site structure

- `index.html` contains the page content and video players.
- `site.css` defines the responsive layout and self-hosted font.
- `site.js` handles feature navigation and the scroll-driven 3D opening. The full features remain readable with JavaScript disabled.
- `assets/` contains app screenshots, the pitch deck, captions and video. The website includes an illustrative iQOO 16 device concept paired with real Sentri UI.

The site includes no analytics scripts or third-party video embeds. The interactive 3D opening respects reduced-motion preferences. The product demo includes English captions.

## Project credits

Team Ragnarok is Anshul Nautiyal and Pranav Ajit. Project work spans the Android prototype, personal and digital safety tools, on-device vision and privacy features, multilingual guidance, test coverage, website and launch materials.

- [Main launch film](https://github.com/ANSHUL-REAL/sentri/releases/download/v3.8.0/Sentri-Launch-Final-Master.mp4)
- [Short product demo](https://github.com/ANSHUL-REAL/sentri/releases/download/v3.8.0/Sentri-Demo-Earth-to-Train.mp4)
