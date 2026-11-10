# EventDesk — One-Page Website Content Brief
### Terms & Conditions, Privacy Policy & full app info for bwtng.live

> **Purpose:** This document contains everything needed to build a single page on the
> parent website **Bluewaves Technology and Software Development (www.bwtng.live)**
> that will host EventDesk's legal pages. The page URL will be:
>
> 1. Entered as the **Privacy Policy URL** in Google Play Console
> 2. Linked from the **Terms & Conditions checkbox** inside the app's sign-up screen
> 3. Referenced from the Play Store listing
>
> **Recommended URL:** `https://www.bwtng.live/eventdesk` (with in-page anchors
> `#terms`, `#privacy`, `#subscriptions`, `#contact`)
>
> ⚠️ **Draft status** — this is a working draft for review, not legal advice.
> Have it reviewed before publishing. Items in `[BRACKETS]` must be filled in.

---

## 1. App fact sheet (canonical facts — reuse everywhere)

| Field | Value |
|---|---|
| App name | **EventDesk** (displayed as "EventDesk.") |
| Package / applicationId | `com.eventdesk.bwtng` |
| Developer & publisher | **Bluewaves Technology and Software Development** |
| Website | https://www.bwtng.live |
| Support email | `[SUPPORT EMAIL — e.g. hello@bwtng.live]` |
| Physical address | `[POSTAL ADDRESS]` (required by Google Play) |
| Platform | Android (minSdk 26 / Android 8.0+), Google Play distribution |
| Sign-in method | **Google only** (Google Sign-In → Firebase Authentication) |
| Accounts | Event planner (organizer) and Vendor — user chooses at first sign-in; changeable in Settings; both roles can use both sides |
| Backend | Google Firebase — Cloud Firestore + Firebase Authentication (project `eventdesk-e9463`) |
| Image hosting | Cloudinary (photos uploaded from the device, stored as public HTTPS URLs) |
| Ads | **None** — no advertising, no ad networks |
| Analytics/trackers | **None** — no analytics SDK, no crashlytics, no tracking pixels, no third-party trackers |
| Android permissions | `INTERNET` only; camera/gallery access is requested only at the moment the user picks a photo for their profile/shop |
| Data backup | Android auto-backup **disabled** (`allowBackup=false`) — app data stays on the device unless synced by the app's own cloud features |
| Session security | Automatic sign-out after **30 minutes** in the background |
| Age rating | Suitable for general audiences; user must meet the minimum age to consent to data processing (recommend rating 3+ / Everyone, with note "in-app purchases") |
| Pricing | Free to download. Vendor shop subscriptions — see §4 |

### What the app does (feature summary)

EventDesk is an event-management workspace for two kinds of users:

**For event planners**
- Create events with budgets broken into categories (venue, catering, décor…)
- Track estimated vs. actual spend, per-line and per-category budget alerts
- Task checklists with due dates, linked to budget lines and vendors
- Compare vendors side-by-side and save favourites
- Export polished **client PDF reports** (generated on-device)
- Event history and completed-event ratings

**For vendors**
- Create a public shop: name, about, address, WhatsApp contact, photo
- List items/services with **per-category pricing** and photos
- Appear in the public vendor directory so planners can find and contact them
- Contact happens directly via **WhatsApp** (the app opens a `wa.me` chat link — no messages pass through our servers)
- Saved/bookmarked by planners

**Shared**
- Google sign-in, brand profile (brand name, tagline, contact details, social handles)
- Side menu shows the real name/brand, settings, and logout
- Currency-explicit money formatting (amounts stored as integer minor units, e.g. kobo)

---

## 2. Page structure for the one-page site

Build a single long page with these sections (sticky nav with anchor links):

```
1. Hero            — EventDesk logo (Gem mark), tagline, developer credit,
                     "Get it on Google Play" button (link added at launch)
2. About           — what the app is, who it's for (planners + vendors)
3. Features        — 2-column: For Planners / For Vendors (from §1 above)
4. How it works    — Sign in with Google → choose role → start (empty, real data only)
5. Subscriptions   — trial & renewal explanation (§4 copy)
6. Terms & Conditions  — anchor #terms (§3 copy, full text)
7. Privacy Policy     — anchor #privacy (§5 copy, full text)
8. Data Safety summary — anchor #data-safety (§6 copy — mirrors Play Console)
9. Contact         — anchor #contact (support email, address, parent-company credit)
10. Footer         — © [year] Bluewaves Technology and Software Development · www.bwtng.live
```

**Design notes**
- Match the app's visual identity: primary green `#0C4F33`, cream `#FBF8F1`,
  background `#f8fbf9`, Manrope font, the lucide **Gem** logo mark
- Terms and Privacy sections should be readable in-page (plain HTML), NOT a
  PDF/external link — Google Play requires the privacy policy to be a
  accessible URL with the actual text
- Mobile-first — most reviewers and users will open it on a phone
- Add `<title>` and meta description for SEO/social sharing, e.g.
  `EventDesk — Event planning & vendor marketplace | Bluewaves Technology`

---

## 3. Terms & Conditions (full draft → section `#terms`)

> **EVENTDESK — TERMS AND CONDITIONS**
> Effective date: `[EFFECTIVE DATE]` · Last updated: `[EFFECTIVE DATE]`
> Operator: Bluewaves Technology and Software Development ("Bluewaves", "we", "us")

### 1. Acceptance of Terms

These Terms and Conditions ("Terms") govern your use of the EventDesk mobile
application (the "App"), operated by Bluewaves Technology and Software
Development. By creating an account through the App (including by checking the
"I agree to the Terms & Conditions" box during sign-up) or by using the App,
you agree to be bound by these Terms and our Privacy Policy.

If you do not agree to these Terms, do not use the App.

### 2. Eligibility

You must be at least 13 years old, or the minimum age required in your country
to consent to the collection of personal data, to use the App. By using the
App you represent that you meet this requirement. If you use the App on behalf
of an organisation, you represent that you are authorised to bind that
organisation to these Terms.

### 3. Accounts and Sign-In

3.1. EventDesk uses **Google Sign-In exclusively**. Your account is created
automatically the first time you sign in with Google, and your name, email
address and profile photo are obtained from your Google account.

3.2. You are responsible for maintaining the security of your device and your
Google account. Because sign-in relies on your device's Google session, do not
leave your device unlocked with your Google account signed in if others may
access it.

3.3. You may sign out at any time from the side menu. For your protection, the
App **automatically signs you out after 30 minutes** of being in the
background.

3.4. On first sign-in you will be asked whether you are using EventDesk as an
**event planner** or a **vendor**. This choice is stored with your account and
can be changed later in Settings. The role is a category, not a restriction —
both roles can use all features of the App.

### 4. Subscriptions (Vendor Shops)

4.1. Creating a vendor shop is free and starts with a **30-day trial**. During
the trial, your shop is publicly visible in the vendor directory.

4.2. Each vendor shop has a subscription expiry date. **When the subscription
expires, the shop and its listings become invisible to all users** until it is
renewed. Renewing extends the subscription by **30 days** from the later of the
current expiry date or the renewal date.

4.3. While the App is in its pre-launch/trial phase, renewal may be offered at
no charge. Paid subscriptions, when introduced, will be sold and processed
through **Google Play Billing**. The price, in-app purchase details and any
automatic-renewal terms will be displayed at the point of purchase before you
confirm.

4.4. Except where required by law, subscriptions already purchased are
non-refundable for the unused portion of the period. Statutory refund rights
(e.g. under EU consumer law or Google Play's refund policy) are unaffected.

### 5. Vendor and Planner Conduct

5.1. **Vendors** are responsible for the content of their shop, item listings,
prices, photos, WhatsApp number and address. You must have the right to post
all content you upload. Listings must be truthful and must not misrepresent
services, prices or availability.

5.2. **Planners** are responsible for the event data, budgets and client
information they enter into the App.

5.3. You agree NOT to:
   - post content that is unlawful, misleading, fraudulent, defamatory or
     infringing;
   - upload malware or attempt to interfere with the App's operation;
   - use the App to harvest contact information for unsolicited marketing;
   - impersonate another person or entity;
   - circumvent security or access controls.

### 6. Third-Party Services

The App relies on third-party services, each governed by its own terms:
**Google** (sign-in, Firebase backend, Google Play), **WhatsApp** (vendor
contact — clicking the WhatsApp button opens the WhatsApp app via a `wa.me`
link; messages are exchanged directly between you and the vendor and are NOT
transmitted through EventDesk), and **Cloudinary** (hosting of photos you
upload). We are not responsible for the availability or conduct of these
third-party services.

### 7. User Content and Licence

You retain ownership of everything you create in the App (event plans, budgets,
tasks, shop listings, photos, profile information). You grant us a limited,
non-exclusive, royalty-free licence to host, store, process and display this
content solely for the purpose of operating the App (for example: making your
shop photo visible to other users, or generating your PDF report). This licence
ends when you delete the content or your account, except for copies already
shared with others (e.g. a PDF report you exported and sent to a client) and
routine backups.

### 8. Intellectual Property

The App, including its name, logo (the Gem mark), design, and software, is the
property of Bluewaves Technology and Software Development and is protected by
applicable intellectual-property laws. You may not copy, modify, distribute or
reverse-engineer the App except as permitted by law.

### 9. Disclaimers

9.1. THE APP IS PROVIDED "AS IS" AND "AS AVAILABLE" WITHOUT WARRANTIES OF ANY
KIND, EXPRESS OR IMPLIED, INCLUDING MERCHANTABILITY, FITNESS FOR A PARTICULAR
PURPOSE AND NON-INFRINGEMENT.

9.2. We do not endorse, guarantee or assume responsibility for any vendor,
listing, service or interaction that begins through the App. Any agreement
made directly between a planner and a vendor is between those parties alone.

### 10. Limitation of Liability

TO THE MAXIMUM EXTENT PERMITTED BY LAW, BLUEWAVES SHALL NOT BE LIABLE FOR ANY
INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL OR PUNITIVE DAMAGES, OR ANY LOSS
OF PROFITS, DATA OR GOODWILL, ARISING FROM OR RELATING TO YOUR USE OF THE APP.
OUR TOTAL LIABILITY SHALL NOT EXCEED THE GREATER OF THE AMOUNTS YOU PAID US IN
THE 12 MONTHS PRECEDING THE CLAIM (OR ZERO IF UNPAID).

### 11. Termination

You may stop using the App and delete your account at any time by signing out
and contacting us. We may suspend or terminate accounts that violate these
Terms, or where we are required to do so by law. We may also discontinue the
App with reasonable notice where reasonably practicable.

### 12. Changes to These Terms

We may update these Terms from time to time. We will update the "Last updated"
date on this page and may notify you in the App. Continued use after changes
constitutes acceptance of the revised Terms.

### 13. Governing Law

These Terms are governed by the laws of **[Nigeria]**, without regard to
conflict-of-law principles. `[Confirm governing-law jurisdiction]`

### 14. Contact

Questions about these Terms:
**Bluewaves Technology and Software Development**
Email: `[SUPPORT EMAIL]` · Address: `[POSTAL ADDRESS]` · Web: https://www.bwtng.live

---

## 4. Subscriptions summary (short copy → section `#subscriptions`)

> **Vendor shop subscriptions — plain language**
>
> - **Creating a shop is free.** Every new vendor shop starts with a
>   **30-day trial**, during which it appears in the public vendor directory.
> - After the trial, a shop needs an active subscription to stay visible.
>   **An expired shop is hidden from everyone — planners and other vendors —
>   until it's renewed.**
> - **Renew** extends the subscription by another **30 days**.
> - Planned: paid renewals through **Google Play Billing** — pricing will be
>   shown in-app before any purchase. (While in pre-launch, renewals are free.)
> - Event-planner features are free. There are **no ads** anywhere in the app.

---

## 5. Privacy Policy (full draft → section `#privacy`)

> **EVENTDESK — PRIVACY POLICY**
> Effective date: `[EFFECTIVE DATE]` · Last updated: `[EFFECTIVE DATE]`
> Operator: Bluewaves Technology and Software Development

### 1. Who we are

EventDesk is operated by Bluewaves Technology and Software Development
("we", "us"). Contact for privacy questions: `[SUPPORT EMAIL]`.

### 2. What we collect and why

| Data | Where it's stored | Why |
|---|---|---|
| Google account name, email, profile photo | Google / Firebase Authentication | To create and identify your account (sign-in is Google-only) |
| Internal user ID (UID) | Firebase Firestore `users/{uid}` | To link your data to your account |
| Account timestamps (created, last sign-in) | Firestore `users/{uid}` | Account administration |
| Role (planner or vendor) | Firestore `users/{uid}.role` + a local copy on your device | To show the right onboarding; changeable in Settings |
| Brand profile: brand name, tagline, contact name, phone, email, Instagram, address, terms text, contingency %, currency preference | Firestore `users/{uid}.profile` (+ local copy) | To display your profile and generate your PDF reports |
| Saved/favourite vendor IDs | Firestore `users/{uid}.savedVendorIds` | To show your saved vendors |
| Vendor shop: shop name, WhatsApp number, address, about/bio, photo URL, item listings with prices and photos, subscription expiry | Firestore `vendorShops/{uid}` and its `items` subcollection | To publish your shop in the vendor directory (subject to an active subscription) |
| Photos you upload (profile, shop, items) | **Cloudinary** (public HTTPS URL) | To display images in the app |
| Your event plans, budgets, tasks, local vendor list | **Your device only** (local app storage) | To keep your plans working offline on your device |
| Session timestamp | Your device only | To auto sign you out after 30 minutes in the background |
| Onboarding "already answered/skipped" flags | Your device only | So we don't re-ask you questions every launch |

**We do NOT collect:** precise location, contacts, call logs, SMS, device
advertising ID, analytics/usage-tracking data, or payment card details.
**There are no ads and no third-party trackers in EventDesk.**

### 3. How your data is shared

- **Other users:** your vendor shop (name, about, address, WhatsApp number,
  photos, listings, prices) is public to all EventDesk users while your
  subscription is active. Planners you are not connected to can see it in the
  directory.
- **Service providers (processors):** Google (authentication, Firebase
  hosting/database), Cloudinary (image storage). They process data only to
  provide the service to us.
- **WhatsApp:** tapping "WhatsApp" opens the WhatsApp app on your device with
  the vendor's number. The chat happens directly between the two parties —
  EventDesk does not see, store or transmit those messages.
- **We do not sell your personal data.** We do not share it with advertisers
  or data brokers.

### 4. Where data is processed

Data is stored in Google Firebase (Cloud Firestore) and Cloudinary. Depending
on your region, data may be processed in other countries where Google and
Cloudinary operate, under their safeguards (e.g. Standard Contractual Clauses).

### 5. Data retention and deletion

- Account data is kept until you delete your account or ask us to delete it.
- Photos remain hosted until deleted with their listing/shop.
- Local device data (plans, tasks) stays on your device until you clear it in
  Settings ("Clear local data") or uninstall the App. Uninstalling removes
  local data; cloud data remains until you request deletion.
- We may retain limited records where required by law.

**To delete your account/data:** email `[SUPPORT EMAIL]` from the address
associated with your account. We will confirm once deletion is complete.

### 6. Security

- Per-user access rules in Cloud Firestore — users can only read/write their
  own documents (except published shop data).
- Automatic sign-out after 30 minutes in the background.
- Android auto-backup of app data is disabled.
- Transport encryption (HTTPS/TLS) for all network communication.
- No password exists — access depends on your device's Google session.

### 7. Children's privacy

EventDesk is not directed at children under 13. We do not knowingly collect
personal data from children under 13. If you believe a child has provided us
data, contact `[SUPPORT EMAIL]` and we will delete it.

### 8. Your rights

Depending on your location (e.g. GDPR for the EEA/UK, CCPA for California),
you may have the right to access, correct, delete, export your personal data,
and to object to or restrict certain processing. To exercise any of these
rights, email `[SUPPORT EMAIL]`. You may also lodge a complaint with your
local data-protection authority.

### 9. Third-party links

The App may open third-party apps (WhatsApp, Instagram, email, phone dialler)
via links. Their privacy policies apply to them, not to us.

### 10. Changes to this policy

We will update the "Last updated" date when this policy changes and may
announce changes in the App.

### 11. Contact

**Bluewaves Technology and Software Development**
Email: `[SUPPORT EMAIL]` · Address: `[POSTAL ADDRESS]` · Web: https://www.bwtng.live

---

## 6. Data Safety summary (→ section `#data-safety`, mirrors Play Console)

Use this to fill the **Google Play Data safety form** and show it on the page:

**Data shared — none.** We do not sell or share user data with third parties for
advertising or analytics purposes.

**Data collected:**

| Data type | Collected? | Shared? | Required or optional | Purpose | Deletion possible |
|---|---|---|---|---|---|
| Name | Yes | No | Required | Account sign-in/display | Yes — via account deletion request |
| Email address | Yes | No | Required | Account sign-in | Yes — via account deletion request |
| Photos and videos | Yes | No | Optional | Profile/shop/listing images | Yes — delete listing/account |
| App activity (user-created content: events, budgets, tasks, listings) | Yes | No | Optional | Core app functionality | Yes — clear locally / delete account |
| Device or other IDs (Firebase internal UID) | Yes | No | Required | Account linking | Yes — via account deletion request |

**Security practices**
- Data is encrypted in transit (TLS)
- Users can request deletion of their data
- Independent security review: `[NOT APPLICABLE / fill if you have one]`

**No data is collected for:** advertising or marketing, analytics, app
functionality beyond what's listed, fraud prevention, or legal compliance.

---

## 7. Contact section (→ section `#contact`)

> **Get in touch**
> **Bluewaves Technology and Software Development**
> 📧 `[SUPPORT EMAIL]`
> 🌐 https://www.bwtng.live
> 📍 `[POSTAL ADDRESS]`
>
> For account or data-deletion requests, use the email above and include the
> Google address you sign in with.
>
> *EventDesk is a product from Bluewaves Technology and Software Development.*

---

## 8. Google Play Console checklist (where the URL goes)

- [ ] **Settings → Policy → Privacy policy** → paste `https://www.bwtng.live/eventdesk#privacy`
- [ ] **Data safety** section → fill using §6 of this document
- [ ] **Store listing** → short & full description (§9 below), screenshots, feature graphic
- [ ] **App content** → Advertising ID declaration: **"Does not use advertising ID"**
- [ ] **App content** → Content rating questionnaire (no ads, user-generated content = vendor listings)
- [ ] **App content** → News app declaration: **No**
- [ ] **App content** → Account deletion URL (can point to support email instructions) — *Google requires an in-app or web account-deletion path*
- [ ] **Testing → Closed testing** → add tester emails / opt-in link
- [ ] When billing is added: **Monetize → Products** + subscription terms disclosure (§4)

---

## 9. Store listing copy (bonus — for the Play Console)

**Short description (80 chars):**
`Plan events, manage budgets and discover vendors — all in one place.`

**Full description:**

> **EventDesk — every event starts here.**
>
> EventDesk gives event planners and vendors one shared workspace to plan,
> budget and deliver beautiful events.
>
> **For event planners**
> • Build events with category budgets and live spend alerts
> • Track estimates vs. actuals down to every line item
> • Task checklists with due dates, tied to your budget and vendors
> • Compare vendors side by side and save your favourites
> • Export professional client PDF reports in seconds
>
> **For vendors**
> • Create your shop with photos, pricing and a WhatsApp contact
> • Get discovered by planners in the vendor directory
> • Get contacted directly on WhatsApp — no middleman
>
> **Built for trust**
> • Sign in with Google — no passwords to remember
> • Automatic sign-out after 30 minutes for your security
> • No ads. No trackers. Your data is never sold.
> • Free to start — vendors get a 30-day trial
>
> A product from Bluewaves Technology and Software Development — www.bwtng.live

**Graphic/branding notes:** green `#0C4F33`, cream `#FBF8F1`, Manrope font,
Gem logo (same as the app icon).

---

## 10. In-app link wiring (for the developer)

- `AuthScreen.tsx` — "Terms & Conditions" text inside the checkbox row:
  wrap in `Linking.openURL('https://www.bwtng.live/eventdesk#terms')`
- Optionally also link the footnote "Terms of Service and Privacy Policy"
  on the same screen → `#terms` and `#privacy`
- Open links with `Linking.openURL()` (external browser)

---

## 11. TODO before publishing

- [ ] Fill `[SUPPORT EMAIL]`, `[POSTAL ADDRESS]`, `[EFFECTIVE DATE]`, governing law
- [ ] Publish the page at `https://www.bwtng.live/eventdesk`
- [ ] Legal review of §3 and §5
- [ ] Paste URL into Google Play Console (§8)
- [ ] Wire the in-app checkbox link (§10) and rebuild
- [ ] Verify the page renders on mobile and anchors scroll correctly
