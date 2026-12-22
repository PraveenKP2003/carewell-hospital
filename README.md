# CareWell Multispeciality Hospital — PrivyZen workflow demo

A React + TypeScript + Vite demonstration site prepared for testing:
- PrivyZen **Privacy Notices & Consent → Privacy Notices**
- PrivyZen **Cookie & Tracker Consent → Websites & Apps**

## Run locally

```bash
npm install
npm run dev
```

Open the local URL printed by Vite (normally `http://localhost:5173`).

## Build check

```bash
npm run build
```

## What works in this demo

- Responsive hospital-style homepage, departments, about, appointment enquiry and contact sections.
- Appointment form validates required fields and displays an on-page confirmation with a reference number.
- Contact form validates required fields and displays an on-page confirmation.
- Privacy notice modal with a required acknowledgement checkbox. Acknowledgement is stored locally in this browser for demonstration.
- Cookie banner with **Accept All**, **Reject All**, and **Manage preferences**.
- Preference settings for Strictly Necessary (always on), Analytics and Marketing.
- First-party demo cookies: `cw_essential`, `cw_analytics`, `cw_marketing`.
- Cookie preference record stored in `localStorage` as `carewell_cookie_preferences`.

## Important PrivyZen integration notes

This project is a working front-end demonstration, **not an actual PrivyZen SDK integration**. The official embed/SDK code must be generated inside your PrivyZen workspace and inserted where the comments marked `PRIVYZEN INTEGRATION POINT` appear in `src/App.tsx`, following the exact instructions supplied by PrivyZen.

For **Privacy Notices**:
1. Create/publish the appropriate notice in PrivyZen.
2. Use the generated official website embed/SDK (if the workflow provides one).
3. Replace or augment the demo notice acknowledgement with the generated integration.
4. Test that the record appears in the relevant PrivyZen consent/notice records.

For **Cookie & Tracker Consent → Websites & Apps**:
1. Deploy this site to a Vercel project you control.
2. Add the deployed HTTPS domain as a property in PrivyZen.
3. Complete the ownership verification method PrivyZen provides, then run a scan.
4. The demo has first-party cookies and preference categories, but **does not load Google Analytics, Meta Pixel, Google Tag Manager, or any third-party advertising tracker by default**. Do not expect those third-party technologies to appear in a scan unless you deliberately add an authorised real integration.
5. Use the PrivyZen-provided banner/SDK or script only if PrivyZen instructs you to install it. Avoid running two competing cookie banners.

## Demo and privacy limitations

- CareWell is fictional. Contact details and content are placeholders.
- Do not enter real patient, medical, or sensitive personal information.
- Form submissions are handled in browser memory only. No backend, database, email delivery, or real appointment booking is connected.
- Notice acknowledgement and cookie choices are browser-local demo records, not legally valid consent records.
- The privacy notice is sample copy, not legal advice or an approved organisational notice.
- External images and Google Fonts are loaded from Unsplash and Google Fonts. These may appear as external network requests; they are not configured as analytics or advertising trackers.

## Deployment

Push the project folder to a GitHub repository, then import that repository in Vercel. Vercel normally detects Vite automatically. Use the deployed HTTPS URL when registering the property in PrivyZen.
