# Phishing awareness for dealership staff

A plain-language guide for everyone at the store — sales, finance (F&I), service,
reception, parts, BDC and management. No technical background needed.

> This is training material. It describes attacks so you can recognize them. It
> contains no real attack, and nothing here collects any information.

---

## Why a dealership is a target

Criminals go where the money and the data are, and a car store has both:

- **Customer personal and financial data** — credit applications, SSNs, driver's
  licenses, bank and lender details. A single F&I inbox is a goldmine.
- **Payments and payoffs** — wire transfers for vehicle purchases, lease payoffs,
  vendor invoices. "Business email compromise" (BEC) redirects these.
- **Logins** — to the DMS (dealer management system), CRM, lender/credit portals,
  DMV/registration tools, payroll and email. One stolen password can open all of it.
- **Trust and urgency** — a busy sales floor reacts fast to "the manager needs this
  now," which is exactly what an attacker counts on.

Most breaches don't start with clever hacking. They start with one person clicking
one link or typing a password into the wrong page.

---

## The five questions that catch almost everything

Before you click a link, open an attachment, type a password, move money, or send
personal data, ask:

1. **Was I expecting this?** An unexpected invoice, password reset, or "urgent"
   request is the single biggest red flag.
2. **Who really sent it?** Hover over the sender's name to see the actual address.
   `service@micros0ft-support.com` is not Microsoft. Look for look-alike spellings.
3. **Where does the link really go?** Hover over (don't click) a link and read the
   address that pops up. On a phone, press and hold. If the text says one thing and
   the address says another, stop.
4. **Is it rushing or scaring me?** "Your account will be closed in 24 hours,"
   "wire this before 3pm," "the GM needs gift cards now." Urgency is a tactic.
5. **Does it want a password, a payment, or personal data?** Real IT and real banks
   do not email you a link and ask you to "confirm your password." Ever.

If any answer is off, **don't act — verify first** (see below).

---

## What the tells look like

| Red flag | What you'll notice |
|---|---|
| Look-alike sender | `@dealership-payroll.com` instead of your real domain; `rn` posing as `m`; extra words like `-secure`, `-verify`, `-support` |
| Mismatched link | The visible text says `dmsportal.com` but the hover address is a random or misspelled domain |
| Urgency / threat | Deadlines, account suspension, "final notice," "the owner is waiting" |
| Unexpected attachment | An invoice, "receipt," résumé, or shipping doc you weren't expecting; `.htm`, `.zip`, `.iso`, or a document that demands you "enable macros" |
| Request for secrets | Asks you to log in via a link, "re-verify" credentials, or share an MFA/2FA code |
| Payment changes | A vendor or exec asks to change bank/wire details, buy gift cards, or rush a payoff |
| Off tone | Odd grammar, generic "Dear user," or a familiar name writing in an unfamiliar way |
| Fake login page | After a link, a login screen appears "logged you out" and asks you to sign in again |

---

## Scenarios aimed straight at a car store

- **Fake DMS / CRM login.** Email: "Your DMS session expired, sign in to restore
  access." The link opens a pixel-perfect copy of the login page. You type your
  password; the attacker now has it. → Never reach the DMS through an email link.
  Use your saved bookmark.
- **Lender / credit-portal "security alert."** "Suspicious activity on your dealer
  account — verify now." Same trick, aimed at your lender logins.
- **The GM gift-card text.** A text or email "from" the GM or owner: "In a meeting,
  need you to grab five $200 gift cards for a client, send me the codes, I'll repay
  you." The real GM will never ask this. → Call them.
- **Vendor invoice / banking change (BEC).** A known vendor "updates" their bank
  details, or a fake invoice lands in accounting. → Verify the new details by
  phone using a number you already have, not one in the email.
- **Payoff / wire redirect.** A request to send a lease payoff or purchase wire to
  a "corrected" account. → Confirm account changes out-of-band, every time.
- **Fake job applicant / résumé.** Service or HR gets a résumé attachment that's
  actually malware. → Don't open unexpected attachments; confirm the applicant.

---

## What to do

**If something looks off:**
- Don't click, don't reply, don't forward to coworkers.
- Verify through a channel you already trust: call the person or vendor on a known
  number, or open the site from your own bookmark.
- Report it (see your store's reporting step below), then delete.

**If you already clicked or entered a password:**
- Don't panic, and don't hide it — speed matters more than blame.
- Tell your manager / IT immediately.
- Change that password right away, and anywhere you reused it.
- If it was the DMS, CRM, a lender portal, or email, say so — those get locked and
  reset first.

**If money or data may have moved:**
- Report it to management immediately. For wires, the bank may be able to recall
  funds **only if contacted fast** (often within hours).

---

## Habits that prevent most of this

- Reach important sites through **bookmarks**, never email links.
- Turn on **multi-factor authentication (MFA)** everywhere it's offered — it blocks
  most stolen-password attacks. Never share an MFA code with anyone.
- Use **unique passwords** per site (a password manager makes this painless).
- Treat any **bank/payment change** as guilty until verified by phone.
- When unsure, **ask.** A thirty-second check beats a breach.

---

## Reporting — fill in for your store

- **Report a suspicious message to:** `____________________`
  (e.g. an IT/security email alias, or forward-as-attachment to a shared inbox)
- **Report a possible click / lost password to:** `____________________`
- **Report possible wire/payment fraud to:** `____________________`
  (management + your bank's fraud line: `____________________`)
- **After-hours contact:** `____________________`

> Reporting is never punished here. Reporting a mistake early is exactly what we
> want — it's how we stop a small slip from becoming a real loss.

---

## One-page refresh (print and post)

**STOP before you click, pay, or type a password.**
1. Were you expecting it?
2. Is the sender's real address right?
3. Does the link's real address match?
4. Is it rushing or scaring you?
5. Does it want a password, payment, or personal data?

**Anything off → verify by phone/bookmark → report → delete.**
**Clicked already? → tell your manager now, change the password now.**

---

*See `docs/security/spot-the-fake-example.html` for an annotated example of a fake
login page with the warning signs marked. For running a sanctioned, authorized test
of staff readiness, see `docs/security/phishing-simulation-authorization.md`.*
