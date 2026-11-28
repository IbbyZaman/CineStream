# Istream
Responsive streaming-app prototype inspired by the supplied Android TV reference APK.

## Prototype features
- Home, Movies, TV Series, Search, My List and History
- Featured hero, title rails, catalogue grid and detail dialog
- Player interface shell
- Local watchlist and recently opened history
- Installable PWA shell for Android Chrome
- Cloudflare Pages Function health endpoint backed by D1

## Cloudflare resources
- Pages project: istream
- D1 database: istream-db (EU jurisdiction)
- Pages D1 binding: DB
- Health endpoint: /api/health

Apply migrations/0001_init.sql to istream-db before enabling account features.

## Media rights
The player is currently a UI shell. Connect only public-domain media, content you own, or streams for which you have distribution permission. The demo catalogue is illustrative, not a live licensed catalogue.

## Android
The PWA can be installed from Chrome on Android. A signed native APK wrapper is a later packaging step and is not included in this web prototype yet.
