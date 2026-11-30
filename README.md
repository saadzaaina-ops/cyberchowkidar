# Cyber Chowkidar

A rule-based, Roman Urdu-aware scam checker for Pakistani message scams. It runs fully in the browser or app, works offline and stores nothing.

**Not AI. Not legal advice. No flags does not mean safe.** PECA section references are approximate: verify against the current Act.

## Files
- `index.html` – page structure
- `style.css` – theme (deep blue / black / purple)
- `rules.js` – the scam rules and combination weights (edit this to tune detection)
- `app.js` – normalisation, scoring, highlighting, complaint draft, test box
- `manifest.json`, `sw.js`, `icons/` – make it installable and offline
- `logo.png`

## Test on your computer
Service workers need `http://`, not double-clicking the file.
1. Install VS Code and the **Live Server** extension, right-click `index.html`, **Open with Live Server**. Or run `npx serve .` in this folder.

## Option A: installable app (easiest, free)
1. Push this folder to a GitHub repo.
2. Repo **Settings → Pages → Deploy from branch → main / root**.
3. Open the Pages link on your phone.
   - Android Chrome: menu → **Install app** / **Add to Home screen**.
   - iPhone Safari: Share → **Add to Home Screen**.
It then opens full-screen with your logo, like a normal app, and works offline.

## Option B: real Android app (APK / Play Store)
Needs Node.js and Android Studio.
```
npm init -y
npm install @capacitor/core @capacitor/cli @capacitor/android
npx cap init "Cyber Chowkidar" com.yourname.cyberchowkidar --web-dir .
npx cap add android
npx cap sync
npx cap open android
```
In Android Studio press **Run** to test on a phone or emulator, and **Build → Generate Signed Bundle / APK** to publish. Set the app icon via **Image Asset** using `icons/icon-512.png`.
Note: with `--web-dir .` Capacitor copies everything in the folder. For a cleaner build, move the web files into a `www/` folder and use `--web-dir www`.

iOS needs a Mac with Xcode and an Apple developer account (about US$99/year). The installable web app (Option A) works on iPhone without it.

## Tuning and testing
- Add or edit rules in `rules.js` (fields: `id`, `label`, `w` weight, `re` pattern, `why`, `off`).
- Use the "Test on your own labelled messages" box with `[{"text":"...","label":"scam"|"genuine"}]`.
- Build rules on half of your collected messages; test once on the locked half; report failures.
- Redact all names, numbers and account details before saving any real message.

## Credits and AI assistance
Add your own note here, e.g. "Initial page code drafted with Claude (Anthropic). Concept, dataset, rules, testing and legal mapping by <your name>." Credit your logo source as required.
