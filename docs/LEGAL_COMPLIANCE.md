# Legal compliance: where the site stands (23 December 2026)

> I am not a lawyer and this is not legal advice. It is a careful working checklist built from
> the laws as they stand today. **Have a lawyer or a Chartered Accountant review it before you
> take payments.** Laws change; re-check each year.

## The laws that apply to this site
| Law | Why it applies | Status |
|---|---|---|
| **Digital Personal Data Protection Act 2023 + Rules 2025** | You collect personal data (emails, names, comments, history) from people in India | Rules notified Nov 2025. The main duties (notice, consent, rights, security, breach reporting, children) **start 13 May 2027**. Built in now, ahead of time. |
| **IT Act 2000 + IT (Intermediary Guidelines) Rules 2021** | Your comment section makes you an "intermediary" | Rules and user agreement published (/terms), privacy policy (/privacy), Grievance Officer (/grievance), report button, takedown by admin. |
| **Consumer Protection (E-Commerce) Rules 2020** (amended 2026, parts from 1 Jan 2027) | Applies once you sell anything (including digital) online | Grievance page and refund page ready. Seller address and phone still needed (see below). |
| **Payment gateway rules** (Razorpay etc.) | Needed to switch on payments | They want: About, Contact, pricing, Terms, Privacy, Refund/Cancellation pages, business name and address. All exist except pricing (no products yet) and your address/phone. |
| **Copyright Act 1957** | Your writing; others' images and fonts | Your content is yours. Fonts (Cinzel, Inter) are open licence. Do not upload images you do not own. |
| **GDPR / UK GDPR** | Only if you target readers in the EU/UK. Visitors from there still see the cookie banner | Analytics now loads only after consent. Google Fonts still loads from Google (see "Next improvements"). |

## What was missing, and is now fixed
1. No privacy policy, terms, cookie policy, grievance or refund page -> **all five added**, linked in the footer.
2. Google Analytics ran for everyone with no consent -> **now loads only after "Accept analytics"**; choice can be changed from the footer; both buttons equally prominent.
3. No consent record at sign-up and no age check -> **checkbox "I am 18 or older and agree to Terms and Privacy"**; the server records the terms version, the time and the 18+ confirmation (not editable by the user).
4. No way to get your data -> **"Download my data"** on the account page (right of access). Correction and erasure already existed (edit name, delete account).
5. Forms collected data with no notice -> **notice under the newsletter and contact forms**.
6. Comments had no rules -> **community rules in Terms, reminder above the comment box, Report button, admin removal**.
7. Newsletter and contact tables accepted unlimited input -> **size limits added** (done earlier).

## What only YOU can do (cannot be done in code)
- [ ] **Fill in `src/data/legal.ts`**: your full postal address, a phone number, and your courts' city. Needed before payments; the pages show them automatically.
- [ ] **Decide how you operate when you earn money**: as yourself (sole proprietor) is simplest. Get a business bank account in the same name.
- [ ] **GST**: services are generally exempt from registration below a yearly turnover threshold (currently Rs 20 lakh in most states, Rs 10 lakh in some). Ask a CA. Digital subscriptions are services.
- [ ] **Income tax**: keep records of every payment; a CA can advise on presumptive taxation for professionals.
- [ ] **Payment gateway**: apply to Razorpay/Cashfree with the live site. They will check the policy pages and ask for PAN, bank proof and ID.
- [ ] **Lawyer review** of /terms, /privacy, /refunds (about 1 hour of a lawyer's time).
- [ ] **Be able to act on a complaint within 24 hours**: watch devudainiya@outlook.com and the Report notifications. Consider a second person for when you are in exams.
- [ ] **Breach plan**: if you ever suspect a data leak, write to affected users and the Data Protection Board promptly (the 2025 rules want a prompt report and a detailed one within 72 hours). Steps: rotate Supabase keys, check Supabase logs, tell me.
- [ ] **Keep sign-up records** 180 days after account deletion (IT Rules); do not purge the Supabase auth logs earlier.
- [ ] **Re-confirm yearly**: update `LEGAL.version` and `lastUpdated` when the documents change. Account holders must be told about the current terms once a year.

## Before you launch payments (extra)
1. Set `LEGAL.refunds.paidFeaturesLive = true` and adjust days/wording.
2. Show the **full price including tax** and what the buyer gets next to every buy button.
3. No pre-ticked boxes, no hidden charges, no fake urgency (dark patterns are banned under the 2026 amendments).
4. For subscriptions: one-click cancel, and a reminder before renewal.
5. Never store card or UPI details yourself; use the gateway's hosted checkout.
6. Send an email receipt for each payment.
7. Add the gateway (e.g. Razorpay) to the Privacy Policy provider table.
8. Hindi versions of the legal pages are optional but friendly; DPDP lets users ask for the notice in an Indian language.

## Next improvements (not legal blockers)
- Self-host the fonts so Google does not see visitors' IP addresses (also faster).
- Turn the Content-Security-Policy from report-only to enforced.
- Add CAPTCHA to sign-up.
