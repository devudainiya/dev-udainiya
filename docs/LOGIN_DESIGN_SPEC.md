# Sign-in box: design breakdown, build prompt and theme mapping

Source: the reel "The Softest Login UI You'll See Today" (16 s, 720x1280, 30 fps).
Studied by pulling frames every 0.5 s and measuring colors and shapes at full size.

## 1. What the reel contains (every style and motion I could measure)

### Look
- **Style:** soft UI ("neumorphism"). Everything is the same color as the background and is
  shaped only by two shadows: a light one from the top-left and a dark one to the bottom-right.
- **Light palette:** background and card #e7e5e1 (warm off-white), text #2a2827, secondary text
  mid-gray, one accent coral #f65a3f (brightest #ff4d32).
- **Dark palette:** background and card #1b1c21, recessed areas #18191e, text white, same coral accent.
- **Card:** one tall rounded card, about 57% of the screen width, very large corner radius
  (about 17% of the card width), a big soft raised shadow with a faint white rim light at the top-left.
- **Type:** one clean grotesque sans (Inter / SF look). Headline about 700 weight with tight
  letter-spacing, near-black. Subtitle regular weight, light gray. Small gray field labels.
- **Raised shapes** (look pushed out): the active tab pill, the fingerprint ring, the round arrow button.
- **Recessed shapes** (look pressed in): the tab track, the email/password field, the inner disc of the ring.

### Parts, top to bottom
1. **Tab switch:** pill track with two options, "Sign in" and "Join". The active option is a raised pill.
2. **Fingerprint ring:** a raised donut with a recessed circle inside and a thin line-style fingerprint
   icon in dark gray. A short coral arc (about 70 degrees, round ends) travels clockwise around the ring.
3. **Title + subtitle:** "Welcome back" / "Sign in to your space".
4. **One field at a time:** a recessed pill field with a gray outline icon on the left (envelope, lock
   or person), a tiny gray label on top ("Email") and the typed value underneath.
5. **Step dots:** three small dots. The active one stretches into a coral pill.
6. **Round arrow button:** raised circle with a thin arrow.

### Motion (timings estimated from the frame sequence)
- **Typing moves the arc:** the coral arc around the ring glides clockwise as the person types and
  moves between steps, about 0.5 s per move, smooth ease. It is a progress indicator.
- **Step change (email to password):** the field empties, the icon swaps (envelope to lock),
  the label swaps ("Email" to "Password"), the active dot slides to the next position. About 0.25 s fade.
- **Button press:** the round button sinks (the shadow turns inward) and shrinks slightly (about 0.96)
  for about 0.12 s, then springs back.
- **Submitting:** a coral arc spins around the button while it loads. The ring arc keeps travelling.
- **Success:** the fingerprint icon cross-fades into a coral check mark, the ring arc grows into a full
  circle (about 0.7 s ease-out), the title cross-fades "Welcome back" to "You're in", the subtitle to
  "Signed in securely".
- **Tab switch:** the raised pill slides to the other option. The whole card re-labels as
  "Create account" / "It takes ten seconds" and the first field becomes "Full name" with a person icon.
- **Light/dark switch:** a small sun/moon toggle outside the card. Colors cross-fade for about 0.5 s
  and the shadows re-tune (dark mode uses deep black shadows and a very faint highlight).
- **Intro:** the marketing line above the card fades out as soon as interaction starts.
- The grey circle that taps things in the reel is a demo cursor, not part of the interface.

## 2. The build prompt (generic, for any developer or AI)

> Build a sign-in / join dialog in a soft-UI (neumorphic) style. Surface color equals the page
> color; depth comes only from paired shadows (light from top-left, dark to bottom-right).
> One tall card (max width 380px, radius about 44px). Top: a recessed two-option switch
> "Sign in | Join" with a raised sliding pill. Below: a 112px raised ring with a recessed 76px inner
> disc and a thin line fingerprint icon; around the ring a 3.5px accent arc (about 70 degrees, round
> caps) that rotates clockwise with form progress, spins while submitting, and grows into a full
> circle with the icon turning into a check on success. Then a 28px/700 headline with a gray subtitle.
> The form shows ONE recessed pill field at a time (icon, tiny label, value). Three step dots, the
> active one an accent pill. A 64px raised round arrow button that sinks when pressed and shows a
> spinning accent arc while loading. Cross-fade text and icons in 250 ms, move the arc in 500 ms,
> press in 120 ms, success fill in 700 ms. Support light and dark. Respect reduced motion. Keep it
> keyboard accessible (Enter advances, Escape closes, focus trapped, labels, error messages announced).

## 3. Mapping onto your site

| Reel | Your site |
|---|---|
| Coral accent #f65a3f | Your gold: `--theme-gold` (changes with each theme) |
| Background #e7e5e1 / #1b1c21 | `--theme-bg` of the active theme (parchment, black, sepia) |
| Light/dark toggle in the card | Not needed: your navbar already has the 4-way theme switch; the box follows it |
| Inter headline | Your serif (Cinzel / site serif) for headlines, Inter for fields; Hindi uses the Devanagari serif |
| Coral errors | Kept as a separate soft red, so errors never look like progress |
| Light shadows | Re-tuned per theme (parchment, black, sepia). In the high-contrast theme the soft shadows are replaced by crisp 2px outlines, because low-contrast soft UI is hard to read |
| "Welcome back / Sign in to your space" | Same, with Hindi versions |
| 3 steps | Sign in: email, password. Join: name, email, password. Reset: email only |

## 4. Choices made on purpose
- The box still works with password managers: each step is a real field with the right `autocomplete` value.
- A visible Back button and a Show/Hide password button were added (the reel has neither, real users need both).
- The scrim behind the box is tinted with the theme color (not black) so the soft shadows stay visible.
- Reduced motion: no spinning, sliding or shaking, only quick fades.
