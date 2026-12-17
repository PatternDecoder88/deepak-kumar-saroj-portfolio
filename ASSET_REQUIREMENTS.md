# Authentic Project Assets & Evidence Requirements

Last updated: Phase 2 (`feature/portfolio-world-class-foundation`)

This document tracks **verified existing assets** and **missing authentic project evidence** (screenshots, recordings, diagrams, and redaction checks) for all six featured projects. No product screenshot or operational metric is fabricated anywhere in this repository.

---

## 1. Existing Verified Assets

| Asset Path | Type | Size | Status | Usage |
| --- | --- | --- | --- | --- |
| `public/images/deepak-portrait.jpg` | Portrait photo (JPEG) | ~70 KB | `VERIFIED` | Source portrait from resume |
| `public/images/deepak-portrait-cutout.png` | Transparent portrait cutout (PNG) | Cutout extracted from verified portrait | `VERIFIED` | Hero studio showcase |
| `public/Deepak_Kumar_Saroj_Resume.pdf` | Official resume PDF | 248,907 B | `VERIFIED` | Direct download across Navbar, Hero, Contact |

---

## 2. Missing Authentic Evidence by Project

### 01 · SIWI Enterprise GPS Tracking Platform (`IMPLEMENTED` / `VERIFIED` in work context)
- [ ] Sanitized Android live map screenshot (tracking markers, route polyline, geofence polygon)
- [ ] Sanitized route replay timeline & playback control screenshot
- [ ] Sanitized PDF / Excel report export preview (with mock/blurred vehicle IDs)
- [ ] Short screen recording (10–20s, MP4/WebM) showing live map marker update & geofence alert
- **Redaction required before publishing:** Remove real customer names, phone numbers, IMEIs, license plates, API base URLs, MQTT broker credentials, JWT tokens, and production vehicle coordinates.

### 02 · SIWI AI Fleet Intelligence Assistant (`IMPLEMENTED` / `TESTED` via portfolio lab routes)
- [ ] Sanitized chat UI screenshot showing a structured tool call response and latency/status badge
- [ ] Screenshot of tool refusal / out-of-scope handling (no hallucinated vehicle data)
- [ ] Optional: short screen recording of a natural-language fleet query routed to read-only FastAPI endpoint
- **Redaction required before publishing:** Replace real fleet IDs, MongoDB ObjectIds, prompt templates containing internal hostnames, and API keys.

### 03 · MEDIX (`IMPLEMENTED` / public repo: `PatternDecoder88/Medix_Expo`)
- [ ] Authentic Expo / React Native mobile screenshots (Dashboard, Orders/Clients list, Offline/Sync state)
- [ ] Short navigation walkthrough recording (10–15s)
- [ ] Optional: ER diagram export of CRM data model if public
- **Redaction required before publishing:** Use synthetic doctor/clinic/order records only; ensure no test credentials or private `.env` values appear.

### 04 · School Management Suite & Bus Tracking (`IMPLEMENTED` in work context)
- [ ] Sanitized Parent app screenshot (live bus ETA / route view, notification feed)
- [ ] Sanitized Teacher / Admin attendance view screenshot
- [ ] High-level role-permission matrix image or table export
- **Redaction required before publishing:** Blur/replace real student names, photos, school names, parent phone numbers, and exact school/home pickup coordinates.

### 05 · BLE Sensor Configurator & Student ID Card System (`IMPLEMENTED` in work context)
- [ ] Sanitized Android BLE scan & device configurator UI screenshot (RSSI, UUID/characteristic view)
- [ ] Photo of generic test hardware / development board (with no client logo or serial number)
- [ ] Sanitized attendance event log screenshot (card scan → backend sync state)
- **Redaction required before publishing:** Remove client device MAC addresses, proprietary service/characteristic UUIDs if under NDA, and firmware keys.

### 06 · GPS Geofencing, Route Monitoring & AttendancePro (`IMPLEMENTED` / public repo: `PatternDecoder88/AttendancePro`)
- [ ] Authentic AttendancePro mobile/app screenshots (check-in state, geofence radius indicator, log history)
- [ ] Geofence boundary enter/exit test screenshot using mock/sandbox coordinates
- [ ] Optional: README banner / demo GIF from `AttendancePro` repo
- **Redaction required before publishing:** Replace real employee/student identifiers and personal home/office GPS coordinates with synthetic test locations.

---

## 3. Recommended Capture & Optimization Specs

- **Screenshots:** `16:9` (desktop/web) or `9:19.5` (mobile), crisp `2x` DPR, exported as `WebP` or compressed `PNG` (`< 250 KB` each).
- **Videos:** Short muted loops (`8–20s`, `MP4` H.264 / `WebM`), `< 3 MB` each, paired with a static poster frame.
- **Directory convention:** Store approved sanitized assets under `public/images/projects/<slug>/` and reference them via Next.js `<Image>` with descriptive `alt` text.
- **Approval rule:** Never commit real customer telemetry, credentials, student PII, or NDA-protected schematics to the public GitHub repository.
