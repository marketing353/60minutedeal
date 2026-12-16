# Authorized phishing simulation — scope & authorization pack

A template for planning a **sanctioned, authorized** internal phishing test (a
"simulation" or "assessment") that measures staff readiness and feeds training.

> **Read first.** A phishing simulation sends deliberately deceptive messages to
> your own staff. That is only legitimate when it is authorized in writing by
> someone with the authority to approve it, scoped carefully, run on separate
> infrastructure, and followed by training rather than punishment. This document is
> a planning template, **not legal advice** — have your management and an
> employment/privacy attorney review the plan and the staff-notice question before
> you run anything. Laws on employee monitoring, consent, and data handling vary by
> state and by country.

---

## 1. Why you're doing it (write one or two sentences)

The goal is to **measure and improve** how staff respond to phishing, and to
prioritize training — not to catch people out or build a case against anyone.

> Purpose: `___________________________________________________________`

---

## 2. Who's involved

| Role | Who | Responsibility |
|---|---|---|
| **Authorizing sponsor** | `__________` | Owns the risk, signs the authorization. Must have authority over the staff and systems in scope (e.g. owner, GM, or designated officer). |
| **Simulation lead** | `__________` | Plans and runs the test; only this person/team operates the tooling. |
| **IT / systems contact** | `__________` | Allowlists the sending infrastructure, handles any real incidents during the window. |
| **HR contact** | `__________` | Advises on employment-law and communication; owns the no-blame framing. |
| **Legal / compliance reviewer** | `__________` | Reviews scope, data handling, and staff-notice approach before launch. |
| **Point of contact for "is this real?"** | `__________` | Staff who suspect a real attack during the window must have someone to call. |

---

## 3. Rules of engagement (scope)

Define exactly what is and isn't allowed. Anything not listed as in-scope is
out-of-scope by default.

- **In-scope recipients:** `__________` (which groups/departments; how many).
  - *Exclusions:* anyone on leave, in a protected/sensitive situation, or whom HR
    flags. Consider excluding or handling executives separately.
- **Campaign window:** start `________` to end `________` (date and time).
- **Themes allowed:** e.g. generic IT password-reset, internal portal notice,
  benefits/HR notice. Keep them realistic but workplace-appropriate.
- **Themes NOT allowed (recommended):** real bonuses/raises, layoffs, COVID/health
  scares, death/emergency, real third-party brands you don't own, or anything
  targeting a protected characteristic. These cause real distress and legal risk.
- **Landing behavior:** when someone clicks or submits, they land on an
  **immediate, friendly teaching page** ("This was a safe training exercise — here's
  what to look for"). No shaming.
- **What is measured:** delivered, opened, clicked, submitted-the-form, reported.
- **Explicitly out of scope:** installing software on staff devices, capturing real
  passwords (see §5), accessing real accounts, bypassing MFA, testing customers or
  any third party, physical access, and any payload beyond the landing page.

---

## 4. Infrastructure (keep it isolated)

- **Separate, dedicated domain** for the simulation — **never** the dealership's
  production domain or a look-alike of a real third party. Use something clearly
  yours and retire it afterward.
- **Separate, isolated server** for the tooling (e.g. a self-hosted phishing-sim
  framework), access-controlled to the simulation lead only, patched, and taken down
  or wiped after the engagement.
- **Not indexed / not public-facing beyond the test** — landing pages carry a
  `noindex` tag and are reachable only via the campaign links; they still must not
  impersonate a real login or collect credentials (see §5).
- **Allowlisting:** IT allowlists the sender so mail delivers, and logs the window
  so the simulation isn't confused with a real attack.
- **Access log:** record who touched the infrastructure and when.

---

## 5. Data handling & privacy (the part people get wrong)

- **Do not capture real passwords.** The landing form should either collect nothing,
  or accept keystrokes without storing them. If your tool has a "capture submitted
  data / capture passwords" option, leave **password capture OFF**. You only need to
  know *that* someone would have submitted, not their actual secret.
- **Minimize what you record.** Click/submit events tied to training need, not a
  permanent "wall of shame."
- **Aggregate for reporting.** Report rates and trends to leadership; keep
  individual results restricted to those running the program and HR, used only to
  target follow-up training.
- **Retention:** delete raw per-person data after `____` days / after the debrief.
- **Access:** list exactly who can see individual-level results: `__________`.

---

## 6. To tell staff beforehand, or not?

Both are defensible; decide deliberately and document it.

- **Announced** (staff know a test will happen sometime this quarter): lower
  distress and legal risk, still measures behavior, sets a "we test because we care"
  tone. Often the better choice for a first run.
- **Unannounced:** more realistic, but higher morale/legal sensitivity — get HR and
  legal sign-off, and have the "is this real?" contact ready.

Either way, a general security-awareness briefing (the companion guide) should go
out **before** the first simulation so people have a fair chance to succeed.

> Decision: `________________`  ·  Approved by HR/legal: `____` (initials/date)

---

## 7. After the test: debrief & remediation

- Send a **positive, blame-free** recap to all staff: what the test was, how the
  store did overall, and the top three tells to remember.
- Offer **short follow-up training** to anyone who clicked/submitted — training, not
  discipline.
- Track trend over repeated tests (quarterly is common). Improvement is the goal.
- Fix the **systemic** gaps the test reveals: MFA coverage, reporting button,
  payment-verification procedure, DMS/portal access via bookmarks.

---

## 8. Pre-launch checklist

- [ ] Written authorization signed by the sponsor (§9 below)
- [ ] Legal/HR review of scope, themes, data handling, and the notice decision
- [ ] Recipient list finalized, with exclusions applied
- [ ] Separate domain + isolated infrastructure stood up; production domain untouched
- [ ] Password capture disabled; data retention and access defined
- [ ] Friendly teaching landing page ready; `noindex` set
- [ ] IT allowlisting done; "is this real?" contact briefed and reachable
- [ ] Awareness briefing already delivered to staff
- [ ] Debrief + remediation plan ready before launch
- [ ] Teardown plan: infrastructure wiped/retired, raw data deleted on schedule

---

## 9. Authorization form (sign before any message is sent)

> I authorize the phishing simulation described in this document. I confirm I have
> authority over the staff and systems in scope, that the scope and data-handling
> rules above have been reviewed, and that the simulation will be run only as
> described here. No real passwords or customer data will be collected, and results
> will be used to improve training, not for discipline.

- **Organization / store:** `________________________________`
- **Scope summary (groups, window, themes):** `________________________________`
- **Infrastructure (domain + host):** `________________________________`
- **Authorizing sponsor — name & title:** `________________________________`
- **Signature:** `____________________`  **Date:** `____________`
- **Simulation lead — name:** `____________________`  **Date:** `____________`
- **HR/Legal reviewer — name:** `____________________`  **Date:** `____________`

---

*Companion guide for staff: `docs/security/phishing-awareness-training.md`.
Annotated example of a fake login page: `docs/security/spot-the-fake-example.html`.*
