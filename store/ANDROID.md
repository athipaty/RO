# Putting Sigilheart on Google Play

Sigilheart stays a web game. The Play Store app is a thin **Trusted Web Activity (TWA)**: an Android app that opens
https://ro-six-bay.vercel.app full screen in Chrome's engine, with no browser bar. Every push to the game branch updates
the app straight away; a new app version is only needed to change the icon, name or Android settings.

## What is already done (v2.2.0)

- Web app manifest with separate normal and maskable icons, an app id, categories and screenshots (`manifest.webmanifest`)
- Play icon, feature graphic, 6 captioned phone screenshots in English and Thai (`store/`, remade by `tests/store_assets.js`)
- Store text in English and Thai, and the Data safety / content rating answers (`store/LISTING.md`)
- Privacy policy with account deletion on the web: https://ro-six-bay.vercel.app/privacy.html
- Delete account inside the game (Settings → Account), which Google Play requires for games with sign-up
  (needs the server change `POST /api/embervale/account/delete` deployed)

## Steps only you can do

1. **Google Play developer account** at https://play.google.com/console (one-time US$25, ID check).
   A *personal* account made after November 2023 must run a **closed test with at least 12 testers for 14 days in a row**
   before it can publish to everyone. Friends who already play are ideal testers: they only need a Gmail address.
2. **Choose the package name** (cannot change later), e.g. `com.embervale.game`.
3. **Build the Android package with PWABuilder** (no Android Studio needed):
   - open https://www.pwabuilder.com, enter `https://ro-six-bay.vercel.app/index.html`, then **Package for stores → Android → Generate**
   - Options: package id = your package name, app name `Sigilheart`, launcher name `Sigilheart`, display mode **Fullscreen**,
     orientation **Default (any)**, status bar and nav colour `#0b0e13`, splash colour `#0b0e13`,
     signing key **Create new**
   - download the zip. Keep the **signing key file and its passwords** safe (a password manager or a private drive):
     losing them means you can never update the app
   - the zip holds `app-release-bundle.aab` (upload this to Play) and `assetlinks.json`
4. **Prove the app owns the website** (otherwise a browser bar shows at the top):
   - in Play Console, after the first upload: **Test and release → Setup → App signing**, copy the **SHA-256** of the
     *app signing key*
   - put it, plus the SHA-256 from PWABuilder's upload key, into `store/assetlinks.template.json`, rename the package if needed,
     and save it in the game repo as `.well-known/assetlinks.json` (ask Claude to do this: paste the two fingerprints)
   - check: https://ro-six-bay.vercel.app/.well-known/assetlinks.json should show it
5. **Fill in the store listing** from `store/LISTING.md` and upload the pictures from `store/`.
6. **Closed testing** (step 1) → after 14 days, **apply for production access** → publish.

## Good to know

- The app is tied to `ro-six-bay.vercel.app`. If the game ever moves to its own domain (e.g. `embervale.games`),
  do it **before** launch, or ship an app update that points to the new address.
- Players who already play in the browser keep their account: they log in inside the app the same way.
  Guest heroes live in the browser's storage, so a guest hero made in Chrome does not appear in the app. Making an
  account first moves it.
- Google requires the app to target a recent Android version every year (around August). Rebuilding in PWABuilder
  with the same signing key and uploading the new `.aab` is enough.
