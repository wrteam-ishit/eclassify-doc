# eClassify Docs Redesign: Analysis and Plan

Status: draft for review. Based on reading the docs only (no product code yet).
Scope: `v2` branch of the fork. Nothing here touches upstream until we choose to merge.

---

## 1. What I found

### 1.1 Your six points, confirmed

| # | Your point | What the docs show |
|---|-----------|--------------------|
| 1 | Redundant / scattered setup | Firebase is spread over 10 pages. Google Maps is spread over 4. See 1.2. |
| 2 | Confusing for first-timers | Home page is a hero plus 3 cards. "Get Started" goes to a thin `intro` page. Sidebar order (Admin, Admin config, Mobile, Web) does not match the order a buyer must work in. Navbar has one tab, "Documentation". |
| 3 | Features page is legacy | `features.md` is one long bullet list that mixes a setup checklist, a settings list and a user-flow. It is useful content, wrong format. Rebuild after the code review. |
| 5 | No global prerequisites | Requirements live in 3 places and disagree. See 1.3. |
| 6 | No single version source | Versions are typed by hand in `intro`, `prerequisite`, `installation-steps`, `faqs`, `setup-jdk`, `admin-system-update`, `how-to-setup`, `deploy-to-server`, and a table in `change-log`. |

### 1.2 Redundancy detail

**Firebase** (10 pages mention it):
- App: `integrate-firebase.md` is only a link to an external doc.
- Web: `web-setup/integrate-firebase.md` has its own full walkthrough and re-uses the `app/createFirebase1-4.png` screenshots.
- `firebase-otp`, `google-signin`, `apple-signin`, `email-password-signin`, `notification-fcm` each link out to the same external page for the "add SHA1/SHA256" step.
- Admin Panel FCM settings are explained inside `notification-fcm`, not in the admin section.
- A buyer must create **one** Firebase project and then add Android, iOS and Web apps to it. Nothing says that.

**Google Maps / Places** (4 pages): `mobile-app/google-map`, `admin-panel-config/google-maps-setup`, `web-setup/get-place-api-key`, `web-setup/web-settings`.
They disagree with each other:
- API lists differ. Mobile says "Place API (Legacy)", admin says "Places API", mobile omits "Maps JavaScript API".
- Admin page teaches two restricted keys (recommended). Mobile page never mentions restricting keys at all.
- Different names for the same field: "Place API key", "Google Map Key", "Places API Key".

### 1.3 Contradictions and drift

- **Node.js:** `how-to-setup` says "18 or later". `deploy-to-server` installs `20.*`. Node 18 is end-of-life, so the "or later" floor is wrong.
- **Prerequisites:** the same list exists in `intro.md` and `admin-panel/prerequisite.mdx`, with different detail. `prerequisite.mdx` starts with upload steps and only then lists requirements, so the title is wrong.
- **PHP extension:** one page says `pdo_mysql`, another says `nd_pdo_mysql`, FAQ says the second. Needs one explanation (which one, when).
- **JDK 22** is not an LTS release. Please confirm it is truly what the build needs (Gradle/AGP pinned in the changelog table).
- I cannot verify Flutter 3.47.5, Kotlin 2.3.21, AGP 8.11.1, Gradle 9.5.1. I will treat your changelog table as the source of truth.

### 1.4 Things that look wrong or risky (setup)

1. `deploy-to-server`: `nvm install node 20.*` is not valid nvm syntax (use `nvm install 20`). The install script is piped from the old `creationix/nvm` repo, unpinned. Should be `nvm-sh/nvm` at a fixed tag.
2. Web requires "SSH root access" and the guide implies running everything as root. Should teach a normal sudo user.
3. `mobile-app/run-app` "Update iOS Pods" starts with `pod init`. That creates a new Podfile and is wrong for an existing project. Also `sudo rm -rf` of DerivedData.
4. `web-setup/get-place-api-key`: the Cloud Console link has a hard-coded project id (`home-sale-fdfb7`, looks like another product's project). The "check here" link points to `#web-settings`, which is not an anchor on that page.
5. Mobile Google Maps keys are never restricted (package name + SHA-1 for Android, bundle id for iOS). Unrestricted keys with billing on can be abused.
6. `support/index.md` publishes a personal Microsoft Teams invite link for a named person. Replace with a team mailbox or a ticket link.
7. Announcement bar hard-codes `/eclassify-doc/docs/...` in raw HTML. It breaks if `baseUrl` changes (it does on any other host).
8. `onBrokenLinks` and `onBrokenMarkdownLinks` are `warn`, so broken links ship silently.
9. 12 links point to `marketplace.wrteam.in/docs/flutter-common-doc/...`, a doc we do not control from this repo. If it moves, ours break. Buyers also leave the flow to read it.
10. Image alt text is mostly empty or "Map API 9". Screenshot-only steps are unreadable for screen readers and unclear when an image fails to load.
11. Small things: stray `\` in `firebase-otp`, "FileZila", raw `<b>` tags, "Download JDK for your 32 bit or 64 bit", mixed H1 styles ("How to…" vs noun), leftover Docusaurus template files (`blog/` sample posts, `markdown-page.md`).
12. Hosting message is buried: "VPS only needed for web" sits at the bottom of `intro`. It decides a purchase and should be first thing on the requirements page.

### 1.5 Code practices (your point 4)

I cannot judge code I have not seen. I will do this after you share code, using this checklist:
- **Flutter app:** state-management consistency, folder layout, secrets/keys in source, `analysis_options` lint level, pinned dependencies, `AppConfig` driven by build flavors instead of editing source, null-safety, error handling on API calls.
- **Laravel admin:** `.env` handling, `APP_DEBUG=false` in production, folder permissions (755/644, never 777), install wizard locks itself, validation and authorization, queue/cron dependence, storage link.
- **Next.js web:** which values are exposed via `NEXT_PUBLIC_`, credentials inside `public/firebase-messaging-sw.js`, SSR vs static, process manager config.
- Output: a short "what is good / what to tell buyers / what to fix in product" list, and the feature docs written from the real code.

---

## 2. Proposed information architecture

### 2.1 Navigation

Top navbar tabs, each with its own focused sidebar:

**Start Here | Admin Panel | Mobile App | Web App | Integrations | Reference | Support**

Home page (`/`), replacing the current hero and 3 cards:
1. Hero: one sentence on what eClassify is, plus a version badge. Home is a full buyer hub, see Section 9.
2. **"What do you want to do?"** four cards: *Install for the first time*, *Customize my app*, *Update to a new version*, *Something is not working*.
3. **Install roadmap** as a numbered strip: Check requirements, Install admin, Connect services, Build the app, Launch the web, Go live. Each step links to its page.
4. Three product cards (Admin, Mobile, Web) with "who needs this".
5. Footer strip: Changelog, FAQ, Support.

### 2.2 Folder structure

```
docs/
  start-here/
    overview            what eClassify is, the 3 parts, how they connect (diagram)
    install-roadmap     the order of work, time estimate, what is optional
    requirements        GLOBAL prerequisites (Section 3)
    accounts-checklist  every account/key the buyer will need (Firebase, Google Cloud, Apple, ...)
    glossary            VPS, SSL, SSH, API key, subdomain, cron, ...
  admin-panel/
    install/            upload, wizard, first login
    first-time-setup/   post-install checklist (from today's features.md "What Admin Needs to Do First")
    settings/           general, web settings, notifications, maps provider, ...
    operations/         cron, webhook, system update, add-ons
  mobile-app/
    prepare/            install Flutter + JDK, open project, run
    configure/          app_config, package name, version, name
    branding/           logo, splash, theme, fonts, languages
    release/            build, sign, publish, update
  web-app/
    prepare/            domain, SSL, Node, env
    configure/          api url, branding, sitemap, adsense
    deploy/             deploy, update
  integrations/         ONE page set per service, used by all three products
    firebase/           create-project, add-android, add-ios, add-web, sha-keys, phone-otp, google, apple, email, fcm
    google-maps/        enable-apis, create-keys, restrict-keys, admin-panel, app, web
    twilio, gemini, admob, adsense, in-app-purchase, deep-links
  reference/
    versions            human view of the version file
    changelog
    features            rebuilt later
    faq                 grouped by product
    troubleshooting     symptom-first ("images not loading", "unknown host")
  support/
```

Rules:
- **One topic, one page.** Platform differences go in tabs (Android / iOS / Web) inside that page.
- Shared snippets (for example "create a Firebase project") live once as an MDX partial and are imported where needed.
- Every old URL gets a redirect (Section 6) because CodeCanyon and the product itself link to them.

---

## 3. Global Prerequisites page (`start-here/requirements`)

Single page, four blocks, each with a one-line "why" in plain language:

1. **Before you start:** accounts (CodeCanyon purchase code, Google, Apple developer if shipping iOS), the one-line hosting rule up front (VPS needed for Web only; shared hosting is fine for Admin and App).
2. **System / server:** OS, RAM, disk, SSL, domain and subdomain plan (admin on `admin.`, web on main domain).
3. **Per product (tabs):**
   - Admin: PHP, required extensions (with a copy-paste check command), database, cron
   - Mobile: Flutter, Dart, JDK, Android Studio, Xcode and macOS (iOS only), CocoaPods
   - Web: Node, npm, PM2, VPS size
4. **Self-check:** a short command block per product that prints versions so the buyer can compare against the table.

Every version number in this page is rendered from the version file, never typed.

---

## 4. Single version file (your point 6)

- **File:** `src/data/versions.json`, one place to edit.
  ```json
  {
    "product": "3.2.0",
    "updated": "2026-10-28",
    "php": "8.3",
    "flutter": "3.47.5",
    "jdk": "22",
    "node": "20",
    "kotlin": "2.3.21",
    "agp": "8.11.1",
    "gradle": "9.5.1"
  }
  ```
- **In prose:** register a global MDX component (via `src/theme/MDXComponents.js`) so `<Ver k="php" />` works in every `.md`/`.mdx` with no import.
- **Inside code blocks:** components do not render inside fenced code, so use a small remark plugin that replaces tokens in code fences at build time. Token syntax chosen at implementation.
- **Changelog table and requirements table** are generated from the same file, plus a `history` array for older rows.
- **Safety net:** the build fails if a page uses a key that does not exist; a CI grep fails if a raw version like `PHP 8.3` is typed in prose.
- **Per-release workflow:** edit one JSON file, add the changelog entry, deploy.

---

## 5. Writing standard for non-technical readers (your point 7)

Every task page follows the same template:

```
Title            starts with a verb: "Connect Firebase to your app"
Time & skill     "About 15 minutes. No coding."
You need         links to what must exist first
Steps            one action per step, numbered, imperative
  - after each step: what you should see
Check it worked  one visible success test
If it did not    top 2-3 errors with exact text and fix
Next             one clear next page
```

Style rules: plain words, define a term on first use (hover tooltip from the glossary), say *where* to click ("left menu, Settings, Map Settings"), no "simply/just", no assumed knowledge of terminal. Copy-paste blocks for every command, with "run this on: your computer / your server" labelled. Warnings only for things that actually break.

### Screenshot placeholders

A `<Shot>` component so you can supply images later without touching text:

```mdx
<Shot id="firebase-create-project-01"
      alt="Firebase console with the Add project button highlighted"
      desc="Firebase console home. Highlight 'Add project'. Crop to the main panel."
      size="1200x700" />
```

- Dev and preview builds render a clearly visible dashed box with the description.
- A script (`npm run shots`) scans the docs and writes `image-requests.csv`: id, page, description, size, status. You hand me the images by id; I wire the file.
- Production build hides unfinished placeholders (or fails the build, our choice at go-live).
- Reuse rule: one screenshot per concept, shared across pages.

---

## 6. Technical groundwork (do first, small)

1. Env-driven `url`/`baseUrl` (done, `0a98377`). Fix the announcement bar to use the same value.
2. Set `onBrokenLinks: 'throw'` for `v2` builds.
3. `@docusaurus/plugin-client-redirects` with a full old-to-new URL map.
4. Version file + `<Ver>` + remark plugin + `<Shot>` + glossary tooltip components.
5. Multiple sidebars (one per navbar tab) in `sidebars.js`.
6. Remove template leftovers (`blog/` samples, `markdown-page.md`) after confirming the blog is unused.
7. Separate small PR later: pick one package manager and lockfile (see earlier discussion). Not part of the redesign.

---

## 7. Phases

| Phase | Work | Output | Needs from you |
|-------|------|--------|----------------|
| 0 | Groundwork (Section 6). **Done on `v2`, uncommitted:** `versions.json`, `<Ver>`, `@@token@@` plugin, `links.json` + `<ExtLink>`, `<Shot>` + `npm run shots`, announcement-bar fix. Redirects plugin deferred. `onBrokenLinks`, `onBrokenMarkdownLinks` and `onBrokenAnchors` are now `throw` (turned on in stage 4 once the last broken anchor was fixed). | Components, version file, redirects scaffold, CI checks | Confirm version values |
| 1 | IA + home page + navbar/sidebars | New skeleton site with empty pages and placeholders | Approve IA |
| 2 | Start Here: overview, roadmap, requirements, accounts, glossary | Section 3 page live on the fork | Confirm requirements; answers to Section 8 |
| 3 | Integrations first (Firebase, Google Maps, others) | One canonical page set; old duplicates become redirects | Screenshots by id; decide external docs (Section 8) |
| 4 | Admin Panel | install, first-time setup, settings, operations | Admin code access for accuracy |
| 5 | Mobile App | prepare, configure, branding, release | App code |
| 6 | Web App | prepare, configure, deploy | Web code |
| 7 | Reference: troubleshooting, FAQ regroup, changelog restyle | Symptom-first help | |
| 8 | Features rebuild from code | Replaces `features.md`; also the code-practice report (1.5) | All three codebases |
| 9 | Test with 2 non-technical people on a clean server | Time-to-install, every point they got stuck | Two volunteers |
| 10 | Go-live: rebase on `upstream/main`, redirects check, PR to upstream | Merge | Approval |

Why integrations before products: Firebase and Maps are the main duplicates; fixing them first removes repeated work from every later phase.

Success test for Phase 9: a person with no developer background installs the admin panel and builds the Android app using only the docs, with zero support messages.

---

## 8. Decisions log

| # | Topic | Decision |
|---|-------|----------|
| 1 | Shared Flutter common doc | It is product-agnostic and owned by us, so **keep linking to it**; do not copy it. Keep only eClassify-specific steps here. All its URLs live in one file (`src/data/links.json`), each link gets a "what you will do there / come back here when" note, and CI checks they still resolve. |
| 2 | Versioned docs | **Latest only.** Older versions are covered by the changelog and the compatibility table. |
| 3 | Languages | English only. |
| 4 | JDK 22, Node 20, web RAM | Keep as is. Marked `verify` in `versions.json` (a `_verify` list). The build prints a warning listing them until cleared. Not shown to readers. |
| 5 | Support | **Keep as is for now.** Revisit later; the proposal in Section 9 is parked, not scheduled. |
| 6 | Home page | **Original home restored** (hero, update notice, cards). Cards: Admin Panel, Mobile App, Web App, FAQs, Support, Rate Us. Features card to come after the features rebuild. "Get Started" opens the linear guide. |
| 7 | Navigation | **Superseded Section 2.1.** No header tabs. One linear sidebar (`guide`), numbered stages 1 to 9 plus Help, read top to bottom with Next/Previous. Page content is rewritten to be hand-held in later phases. |

## 9. Home page as buyer hub, and support flow

Home sections, top to bottom:
1. **Hero** and version badge.
2. **Thinking of buying?** What is included (Admin, App, Web), requirements summary with the hosting rule (VPS only for Web), licence summary (links to FAQ), what support covers and what it does not, add-ons list, link to demo.
3. **Just bought it?** Install roadmap strip with time estimate.
4. **What do you want to do?** Customize, Update, Fix a problem, Add a service (Firebase, Maps, Twilio, Gemini, AdMob).
5. **By product:** Admin, Mobile, Web cards.
6. **Reference:** Changelog, Version compatibility, Features, FAQ, Troubleshooting, Glossary.
7. **Need a person?** Support flow below.

Support flow (replaces the Teams link):
1. "Before you write to us" checklist: Troubleshooting, FAQ, Changelog (is your version current?).
2. **Support request form** (Google Form, Tally or helpdesk of choice): name, email, product and version, platform (Admin / Android / iOS / Web), what you tried, error text, screenshots. Purchase code is entered in the form only, never posted publicly.
3. Form lands in a shared mailbox (`support@wrteam.in`) so it is not tied to one person. Auto-reply sets the 24-48 business hour expectation.
4. Anything needing live help: the Teams group is created from the request, as you do today.
Benefit: you receive complete requests instead of "it does not work", and the docs name no individual.

## 10. Content to verify (written from docs, not from the product)

Written in Phase 2 without seeing the product. Confirm before publishing:
- Database is **MySQL** (inferred from the `pdo_mysql` extension).
- **Android Studio** "latest stable" and **Xcode** requirement (no version in the old docs).
- Installer **Screen 1** wording ("welcome, click to continue") and **Screen 5** (whether it asks for a database host).
- Admin settings **grouping** on "Your first settings" ("do now" vs "when ready") is my suggestion; the items come from the old `features.md` checklist.
- Cron: the `curl` / `wget` / `php artisan schedule:run` commands and the `/run-scheduler` URL are unchanged from the old page. The old page contained an internal hosting path and dev domain; both are removed.
- Screenshots: stage 1 has 1 placeholder; stage 2 has 11. Existing installer screenshots (`/images/admin/1-9.png`) are reused.
- Official marketplace purchase code: wording says it is "with your order on marketplace.wrteam.in". Confirm where buyers actually find it.
- Google billing is now described as needed **only** for the optional Places API. Stage 4 pages (still old text) say billing is mandatory and must be rewritten to match.
- Phone OTP: Firebase, Twilio and 2Factor.in. There is **no 2Factor.in page** yet; needs product details. Existing Twilio and Firebase OTP pages must be framed as "pick one".
- Install-service banner: original `DocBanner` UI is kept (strategic placement, drives installs). It now sits at the end of the page, just before "Next", on the upload and installer pages (where readers get stuck), not at the top. Its link is a personal WhatsApp number and lives in `links.json` (`install-service`).
- Firebase phone OTP needs the paid **Blaze** plan; Firebase project itself is required for notifications and Google/Apple/email sign-in. Stage 3 pages must say this.

### Stage 3 (Firebase) open points
- **Admin Panel auth toggles:** features list "Enable/Disable Authentication Settings" and "Select OTP Services Provider" in the Admin Panel. Stage 3 pages only cover the Firebase side. Need the Admin Panel steps (where to switch each sign-in method on, where to pick the OTP provider).
- **Config file locations:** the new project page defers to the shared Flutter guide for where `google-services.json` and the iOS plist go. Confirm the app uses the standard locations or FlutterFire, then state them.
- **Package name timing:** Firebase needs the package name before stage 5 sets it in the app. Page tells buyers to choose it first. Consider moving "change package name" earlier.
- **Firebase console wording** (Upgrade to Blaze at bottom-left, Authentication > Sign-in method, SMS region policy under Settings, Generate new private key) is from memory of the console; confirm against the live console.
- Order changed: project, notifications (required), then sign-in methods (optional), phone OTP last.
- 2Factor.in page does not exist yet ("Page coming soon" on the OTP page).

### Web Firebase (added to stage 3)
- Existing web page had: add web app, copy config, authorized domain, paste into `.env` and `public/firebase-messaging-sw.js`, web push (VAPID) key. Split into two pages: `web-setup/integrate-firebase` (stage 3, Firebase side) and new `web-setup/firebase-keys` (stage 7, paste into files). Project creation (old steps 1) is covered by the shared guide.
- **SECURITY: `static/images/web/copyVapidkey.png` shows a Firebase Cloud Messaging legacy server key and sender id** in a public screenshot. No longer used in the docs, but the file is still published on prod and in git history. Recommend: delete/disable that key in the Firebase project it came from, and remove the image. `firebase-integration.png` and `firebase-configuration.png` still show other products' project names (Elite Quiz, erestro). `firebaseCopyCreds.png` shows the dev API URL. Retake these.
- "Generate key pair" button wording and the exact Web Push certificates path are from memory; confirm in console.
- `.env` variable names and `public/firebase-messaging-sw.js` taken from the old screenshots (web v2.0.0). Confirm against the current web code.

### Stage 4 (Google Maps) open points
- **Billing claim to verify:** pages say billing is needed **only** for the Places API and not for plain map display (per product owner). Google's own rules for the Maps SDKs should be double-checked.
- **Key plan** is the old Option A (server key by IP, web key by referrer) plus per-platform mobile keys. Android (package + SHA1) and iOS (bundle ID) restrictions are **my recommendation**, not in the old docs. Confirm the app works with restricted keys.
- **Admin Panel UI:** old screenshots show "Map Provider" and "Place API Key" on System Settings; old text mentions a "Map settings" section with "Google Map Key" and "Places API Key". New page uses the newer wording with a placeholder screenshot. Confirm exact labels and that "Free API" / "Place API (Google)" are the option names.
- **Whether the app reads the Map Provider from the Admin Panel** is stated on the new page; confirm.
- Merged duplicates: old admin, mobile and web Maps pages are now: keys (admin-panel-config/google-maps-setup), Admin Panel (map-settings), app (mobile-app/google-map), website (web-setup/get-place-api-key, short).
- Old screenshots `mapAPI2-6/9.png` and `set_place_api_key.png` are no longer used (outdated UI). `mapAPI7/8.png` reused.

### Maps are optional (correction from product owner)
- Default is **OpenStreetMap** for display and eClassify's **built-in location database** for places. Google is an optional Map Provider. Stage 4 is now "Choose your map (Google optional)": decision page first (`map-settings`), keys page only for Google (`google-maps-setup`, now also contains the paste-into-Admin step). App and website Maps pages are marked optional.
- **Verify:** the exact Map Provider option names ("Google" vs "OpenStreetMap"/default); which location source is used when Google is chosen **without** the Places API (assumed: built-in DB); whether OpenStreetMap needs any tile or usage settings.
- **Features rebuild must cover:** OSM display, built-in location database (countries/states/cities), adding missing locations in the Admin Panel, switching providers without reinstalling. The old `features.md` lists "Google Place Maps API Key / Free Map Key" and needs replacing.
- Old "Free API" / "Paid Map API" wording is gone from stage 4; the FAQ and any other page that uses it should be updated when reached.
- **Correction (supersedes billing notes above):** Default and Google are mutually exclusive. Google provides maps **and** locations, so with Google the **Places API and a Google billing account are required**. Stage 4 pages, accounts checklist and website Maps page updated. Verify the old "Free API / Paid" wording is gone elsewhere (FAQ, features).
- **Geocoding/Geolocation (resolved from the product owner's description of the app flow):** the app loads the map (Maps SDK), handles taps, gets the phone position with the `geolocator` package (device GPS, no Google API) and sends coordinates to the server; the **server** calls the Places API. So the mobile keys need only the Maps SDK. Geocoding and Geolocation stay on the **server key**, as in the original admin docs. Earlier edit that added them to the app keys was reverted.
- **Still to confirm in the admin code:** (1) does the server actually call the **Geocoding** API (reverse geocode coordinates to an address)? Google Places alone does not turn coordinates into an address. If it does, a missing Geocoding API on the server key explains the past customer error, surfacing in the app. (2) Is the **Geolocation** API used anywhere (the app uses the device GPS, the browser uses its own)? If not, drop it from the list. (3) ~~Legacy or New~~ **Confirmed: Places API (Legacy)**; docs now say so. Confirm how the Cloud Console labels it today. (4) The Maps JavaScript API (Admin Panel and website) may also call Geocoding from the browser.

- **Verified in admin code (product owner):** the server calls `place/autocomplete` and `maps/api/geocode/json?place_id=...`. The app sends the chosen place id to the server, which geocodes it. No Geolocation endpoint was found, so **Geolocation API is removed** from the docs. Needed on the server/places key: **Places API (Legacy)** and **Geocoding API**; Maps SDK for Android/iOS on the app keys; Maps JavaScript API on the web key.
- **Open question:** who calls `place/autocomplete`: the server (proxy) or the app/browser directly with the Places API Key? If the app or browser call it directly, that key **cannot** be restricted by server IP, and the docs' "restrict by server IP" advice would break search. Check, then adjust the key table.
- Geocoding by `place_id` is a Geocoding API feature; the docs now list Geocoding explicitly as required (it was already).
- **Resolved:** the server calls `place/autocomplete` (proxy), so the Places/Geocoding key can be restricted by server IP as documented.

### Stage 5 (Mobile App) rewritten
New order: install Flutter and Java, set package name, connect to Admin Panel (`app_config.dart`), add Firebase files (**new page, Draft**), run the app, then "Make it yours" (name, version, logo, splash, images, colours, font, languages) and "Optional features" (Google Maps keys, deep links, AdMob, iPhone in-app purchase). Release moved to stage 6.
- **Fixed from old docs:** invalid JSON in the Universal Links example (components must be `{ "/": "/ad-details/*" }` objects); `pod init` removed from the run-page commands (it creates a new Podfile) and `sudo` removed from the DerivedData delete; `podfile.lock` corrected to `Podfile.lock`; real dev domain `eclassify.wrteam.me` replaced by placeholders in app config.
- **Verify against the app code / product:**
  1. Where `google-services.json` and `GoogleService-Info.plist` go, and whether the app uses FlutterFire (`firebase_options.dart`). Page `add-firebase-files` is a Draft until confirmed.
  2. Whether the app runs at all without the Firebase files (run page assumes you add them first).
  3. `shareDomain`: what to enter if the buyer has **no website**.
  4. Android Studio and Xcode requirements (still unverified), and "flutter doctor" instructions.
  5. In-app purchase: old docs say create the product as **Consumable** for subscription plans; confirm.
  6. AdMob: the old text had `{{...}}` placeholders in the code samples; replaced with plain placeholders.
  7. Where exactly the Android app label lives in the manifest and the iOS "Display Name" field, per the old screenshots.
  8. App-icon steps rely on the shared Flutter guide (`links.json: app-icon`).
- 14 old screenshots reused. The two old `DocBanner` instances for installation help now sit above the heading on `setup-jdk` too.

### Stage 5 follow-ups
- App file locations now live in `src/data/paths.json`; docs use `@@paths.xxx@@`. Confirmed: `app_config` (`lib/app/config/app_config.dart`), Firebase files. Others are the old locations, listed in `_verify` (build prints a warning) and "will change".
- All stage 5 screenshots replaced by `<Shot>` placeholders (new ones coming). Stage 3 Firebase pages and stage 6 still carry old app screenshots.
- `asset-image`: the removed `menu` folder row is gone; image to be refreshed.
- `change-app-theme`: Draft. Needs `theme_colors.dart` (or the colour names and what each changes) to fill the colour table.
- Language pages moved from the app stage to stage 8 (Optional extras) because they are Admin Panel settings used by app and website. Files still live under `mobile-app/`; move to `admin-panel-config/` with redirects at the end.
- **Android manifest values now come from `strings.xml`** (product owner). Steps for app name, Google Maps key, AdMob App ID and deep link scheme/host now edit `android/app/src/main/res/values/strings.xml` (path to verify). The **entry names** are placeholders in `paths.json` (`str_app_name`, `str_maps_key`, `str_admob_app_id`, `str_deeplink_scheme`, `str_deeplink_host`) until you give the real names. iPhone steps unchanged. Also check whether package name, versions and the Android intent filter for Method B (App Links) still need the manifest.
- **Resolved:** `strings.xml` entries are `app_name`, `google_maps_key`, `admob_app_id`, `deep_link_host`, `deep_link_scheme` (and `default_notification_channel_id`, not for buyers). Docs now state: app name in three places (strings.xml, app_config, iOS Display Name); AdMob ships with **Google's test App ID**, replace before release; scheme rules (lowercase, digits, + - . only); a "must match" table for scheme and website address across Admin Panel, strings.xml, app_config, Info.plist and Runner.entitlements.
- **Verify:** Method B Android App Links: does the manifest intent filter also use `deep_link_host`? The page currently only says to set it for custom scheme.
- Deep links: page now says a **website is required** and warns never to use the Admin Panel address or generate links from it (security). `shareDomain` row says the same. Open earlier question ("shareDomain with no website") is answered: shared links need the website.
- Colour page filled from `theme_colors.dart` (8 light, 8 dark colours, with swatches via new `<Swatch>` component). The "what it does" text is inferred from the names; **check against the annotated screenshot** once it exists (which colour drives which widget). Theme file path still marked to verify.

### Stage 6 (Publish) rewritten
Split into Android build, iPhone build (new `build-ios`), and publish. Added: pre-build checklists, Play **app bundle** (`flutter build appbundle`) as the primary Android output (old page only built an APK), release **SHA1/SHA256 to Firebase** (and Play App Signing SHA), keystore backup warning, iPhone Organizer upload steps.
- **Verify:** (1) `flutter build appbundle` is the right Play Store output for this project; (2) ~~`build.gradle` vs `.kts`~~ **confirmed `build.gradle.kts`** (Kotlin syntax now used); still confirm `release` already uses the release signing config; (3) `android/key.properties` exists in the shipped project; (4) `flutter build ios --release` before opening Xcode is needed; (5) "privacy policy can be written in Admin Panel static pages" and how to get a public link; (6) old `releaseAPK.png` removed (placeholder used).
- Old Android section had a truncated `buildTypes` code block (missing braces) and two copy-paste warnings; replaced.

### Stage 7 (Website) rewritten
Order: video, prepare server (rules, Node, upload), configure (.env addresses, Firebase keys, title/description, font, Admin web settings, sitemap), optional (Maps, AdSense), go live (test locally, deploy). Web file names are tokens (`paths.web_*`). New facts used from old screenshots (web v2.5.0): `NEXT_PUBLIC_WEB_VERSION` and `NEXT_PUBLIC_END_POINT` must not change; `NEXT_PUBLIC_WEB_URL` (sitemap); `NEXT_PUBLIC_DEFAULT_COUNTRY` (lowercase code, previously undocumented); port goes in `package.json` `NODE_PORT` and three `.htaccess` lines.
- **Fixed from old docs:** `nvm install node 20.*` (invalid) now `nvm install @@node@@`; nvm installer now from `nvm-sh/nvm` pinned to v0.40.1 (old: unpinned `creationix/nvm`; **confirm the tag**); PM2 install moved next to where PM2 is used; font steps no longer rely on line numbers.
- **Verify:** (1) `app/layout.js` path (screenshots show a `src/` folder, so it may be `src/app/layout.js`), (2) SEO title/description/keywords: both `.env` **and** Admin Panel Web Settings list them; which one wins? (3) `./install.sh` behaviour and whether it needs `chmod +x`, (4) the Web Settings list (from the old features page), (5) `.htaccess` proxy needs Apache with mod_rewrite/mod_proxy: state it, (6) Node 20 vs the package's real requirement for Next.js, (7) old web screenshots show dev domains (`eclassify.thewrteam.in`, `e-classify-app-router.vercel.app`) and an old version number; retake. `update-site` (stage 9) not yet rewritten.

### Stages 8 and 9 rewritten
- Stage 8 (Optional extras): languages, Twilio (rewritten), **2Factor.in (new Draft stub, needs product details)**, payment gateways (old webhook page, already plain language; added header and "optional" framing), Gemini (header, optional), add-ons.
- Stage 9 (Updating): Admin Panel (backup first, one version at a time, v3.0.0 steps kept, gentle note where the scary notice used to be), Mobile App (header and order), website (settings carried across, not overwritten).
- **Verify:** (1) "update the Admin Panel first, then app and website" order, (2) where the OTP provider is **chosen** in the Admin Panel (Twilio and 2Factor pages say OTP Provider Settings), (3) Gemini steps unchanged from old doc, (4) website update: a new version's `.env` may add variables, so settings are copied across not overwritten, (5) payment-gateway field names unchanged from the old page (verify vs current admin), (6) the announcement bar on Admin pages still links to the 3.0.0 pre-update instructions; consider replacing it with the note now on the update page.
- Remaining: **final cleanup** (old `intro` page and redirects, FAQ regroup and Troubleshooting, glossary, features rebuild, changelog restyle, Help and reference ordering, remove unused components/images, set up redirects plugin).
- **Notifications page rewritten against the shared guide** (`links.json: notifications`): Admin Panel steps stay here with screenshots; Android needs no code; iPhone (Xcode capabilities, APNs key, upload to Firebase) is summarised and linked. The old "add SHA keys or Android notifications will not work" step was removed: the shared guide does not ask for it and FCM does not need SHA keys (sign-in pages and the release build page still cover them).

### Firebase flow reordered (config files created once)
- Reason: FlutterFire creates the Firebase files, then notifications and sign-in each asked to replace them. The shared guide also connects the app from inside the project (needs stage 5) and enables sign-in before creating the app.
- Stage 3 is now console only: create project, notifications (Admin Panel), sign-in methods, website. Package-name step removed from the project page.
- Stage 5 page `add-firebase-files` is now **Connect your app to Firebase**: follow shared guide (CLI, Flutter app, login, init), check files, debug SHA keys, refresh files once, iPhone URL schemes and Apple capability. SHA / URL scheme / Xcode boxes removed from the sign-in pages. Release page now says to refresh `google-services.json` after adding release SHA keys.
- **Verify:** the shared guide's FlutterFire commands are images; confirm re-running them refreshes both files in this project, and whether the app also needs `lib/firebase_options.dart`. The shared guide has no anchor for individual sections other than SHA keys and iOS auth.
- **Superseded:** project creation (stage 3) and app connection (stage 5) are now our **own full steps**, no longer "follow part of the shared guide". Commands checked against firebase.google.com/docs/flutter/setup (updated 2026-12-03): Firebase CLI, `dart pub global activate flutterfire_cli`, `firebase login`, `flutterfire configure`, re-run after enabling Google sign-in. SHA and iOS URL scheme steps taken from the shared guide. This duplicates shared content: update both if the process changes.
- **Verify:** `flutterfire configure` also writes `lib/firebase_options.dart`; confirm the app code expects it and that no step is needed there. Confirm Firebase console button labels.
- **iPhone notifications:** Push Notifications and Background Modes ship enabled in the iOS project (product owner), so no Xcode step. Our own APNs key steps now sit on the stage 5 connect page (they need the Firebase iOS app, which FlutterFire creates there). The shared notifications guide is no longer linked from our pages: it asks readers to enable capabilities and replace `GoogleService-Info.plist`. Consider fixing that guide at source. **Verify:** does Sign In With Apple capability also ship enabled? The connect page still says to add it.
- **Shipped `Runner.entitlements` (pasted by product owner):** `aps-environment`, Sign In with Apple, Associated Domains (`applinks:` demo domain), App Attest (`devicecheck.appattest-environment` = development), iCloud CloudKit container `iCloud.com.eclassify.wrteam`. Docs updated: no "add capability" for Apple sign-in; Associated Domains must be replaced with the buyer's domain.
- **OPEN, likely buyer blocker:** the iCloud container belongs to WRTeam's Apple team, so a buyer's signing would probably fail on it. Is iCloud used? If not, remove it from the shipped project; if so, document creating their own container. Also: is App Attest used (Firebase App Check?), and does it need steps or `production` for release?
- **iCloud confirmed unused** (product owner). Fix at source: remove `com.apple.developer.icloud-container-identifiers` and `com.apple.developer.icloud-services` from the shipped `Runner.entitlements`. Until then the iPhone build page has a troubleshooting line. Delete that line once a release without iCloud ships. App Attest question still open.
- **App logo page rewritten around icon.kitchen** (product owner): no automated method in eClassify yet, so the shared app-icon guide is no longer linked (`links.json: app-icon` now unused). **Verify:** copy `mipmap-*` folders into `android/app/src/main/res` and replace `ios/Runner/Assets.xcassets/AppIcon.appiconset`; adaptive-icon files (`mipmap-anydpi-v26`) and icon.kitchen UI labels.
- **Add language page** (product owner): the language is created once in the Admin Panel with an uploaded translated JSON for each of Admin, Web and App. Form fields now taken from the real screen (name, English name, code, country ISO, image, Download Current Language Files, three uploads, RTL). **Verify:** whether the three uploads are required, and whether the downloaded files are the format to translate. Placeholder `app-lang-02-translate` removed.
- **Web Settings page:** the settings table was removed (it was mostly wrong). Page now only points to the Web Settings screen. **Verify:** write the real field list later.
- **FAQ edits:** sales-team contact link for customization quotes still to be added (owner will supply); refund and license links now point to marketplace.wrteam.in. Image-loading FAQ removed (stale).
- **Troubleshooting and Glossary written** from problems already documented across the guide; entries not re-verified. Shared hosting vs Admin Panel claim in the glossary ('can run on it') is from the old prerequisite text: verify.
- **Support, Contact Us and Rating merged into one 'Support and feedback' page** (docs/support). Old /docs/contact and /docs/rating URLs now 404: add redirects to /docs/support in the redirects step. Reply time: old pages disagreed (24 h vs 24-48 business h); page says 24-48 business hours. Rate Us home card removed (Support card covers it). Sales-team link for quotes still to come.
- **Places API by version** (product owner): eClassify 3.3.1 onwards uses Places API (New); older versions use the legacy one. Google Maps keys page has version tabs; cut-off stored as `places_new_from` in versions.json. New is the default tab. **Verify:** 3.3.1 release date (docs still show 3.2.0 as latest); whether Geocoding API is still needed with the new API.
