# Istream Android

This is the native Android launcher for the Istream web app. It packages the responsive Istream interface in a dedicated Android application window.

## Build
GitHub Actions builds a debug APK whenever Android project files change on the istream-build branch, or when the workflow is manually dispatched. Download the Istream-Android-debug artifact from the workflow run.

## Install
Download the APK to an Android device, open it, and approve installation if Android asks. For a public Play Store release, create a separate release signing key and complete the Play Console requirements.

The app loads the production Istream site at https://istream-ckl.pages.dev/.
