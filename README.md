# Istream

Istream is a responsive movie and TV discovery app with a dedicated Android application wrapper.

## Website
https://istream-ckl.pages.dev/

## Catalogue
Connect a TMDB API Read Access Token in Settings to load live movie and TV metadata, posters, backdrops, ratings, search results and trailers. IMDb title links are shown when TMDB supplies an IMDb ID. The token is stored locally on the device; it is not committed to this repository.

TMDB attribution is displayed in the app footer. This product uses the TMDB API but is not endorsed or certified by TMDB.

## Android
The Android source is in android/. GitHub Actions builds a debug APK when Android files are changed on the istream-build branch. Download the Istream-Android-debug artifact from the workflow run.

The Android app is a native launcher wrapping the responsive Istream web experience. A Play Store release requires a separately managed release signing key and Play Console setup.

## Playback
Istream includes official trailer previews via YouTube embeds. Full-length playback is not bundled. Only connect public-domain films, media you own, or streams you have permission to distribute.

## Current limitations
Watchlist data is currently stored on the device. Cloud account sign-in and synchronised playback progress are not yet enabled.
