# Istream

Istream is a responsive movie and TV discovery app with a dedicated Android application wrapper.

## Website
https://istream-ckl.pages.dev/

## Live catalogue
Istream uses The Movie Database (TMDB) for movie and TV metadata, artwork, ratings, search and official trailer listings. IMDb title pages are linked when an IMDb ID is available.

For the shared public catalogue, add a Pages secret named TMDB_READ_TOKEN:
1. Open Cloudflare Dashboard → Workers & Pages → istream.
2. Open Settings → Variables and Secrets.
3. Add TMDB_READ_TOKEN as an encrypted secret in the Production environment.
4. Paste the TMDB API Read Access Token as its value and redeploy.

The Pages Function at /api/tmdb/* proxies catalogue requests so the shared token is not exposed in the browser. A personal token can also be entered in Istream Settings for local testing; it stays in that browser's local storage.

TMDB attribution is displayed in the app footer. This product uses the TMDB API but is not endorsed or certified by TMDB.

## Android
The Android source is in android/. GitHub Actions builds a debug APK when Android project files are changed on the istream-build branch. Download the Istream-Android-debug artifact from the workflow run.

The Android app is a native launcher wrapping the responsive Istream web experience. A Play Store release requires a separately managed release signing key and Play Console setup.

## Playback
Istream includes official trailer previews via YouTube embeds. Full-length playback is not bundled. Only connect public-domain films, media you own, or streams you have permission to distribute.

## Current limitations
Watchlist data is currently stored on the device. Cloud account sign-in and synchronised playback progress are not yet enabled.
