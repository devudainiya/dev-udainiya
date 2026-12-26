// ─────────────────────────────────────────────────────────────────────────────
// Facts that appear in the Privacy Policy, Terms, Cookie Policy, Grievance and
// Refund pages. ✏️ Edit here and every page updates.
//
// BEFORE YOU TAKE PAYMENTS, fill in the three ✏️ REQUIRED lines below
// (address, phone, courts city). Payment gateways and the consumer-protection
// rules ask for them, and the pages show them automatically once they are set.
// ─────────────────────────────────────────────────────────────────────────────

export const LEGAL = {
  /** Change this date whenever the Terms or Privacy Policy change in a way that matters.
   *  New sign-ups record the version they agreed to. */
  version: "2026-12-23",
  lastUpdated: "23 December 2026",

  siteName: "Dev Udainiya",
  siteUrl: "https://www.devudainiya.com",

  /** Who runs the site. */
  operator: {
    name: "Dev Udainiya",
    description: "an individual author and developer based in India",
    // ✏️ REQUIRED before payments: your full postal address (payment gateways and the
    //    e-commerce rules ask for it). Leave "" until you are ready; the pages hide it while empty.
    address: "",
    // ✏️ REQUIRED before payments: a phone number customers can reach you on ("" hides it).
    phone: "",
    email: "devudainiya@outlook.com",
  },

  /** The person users can complain to (required for sites that host user comments and,
   *  later, for selling online). */
  grievanceOfficer: {
    name: "Dev Udainiya",
    designation: "Owner and Grievance Officer",
    email: "devudainiya@outlook.com",
  },

  // ✏️ REQUIRED before payments: the city whose courts you want to handle disputes (e.g. "Indore").
  //    While empty, the Terms say "the competent courts in India".
  courtsCity: "",

  /** How long things are kept. */
  retention: {
    contactMessagesMonths: 12,
    historyEntriesMax: 500,
  },

  /** Defaults for the refund page, used once paid features exist. ✏️ Adjust to what you actually offer. */
  refunds: {
    paidFeaturesLive: false,
    windowDays: 7,
    processingDays: "5 to 7 business days",
  },
};

export const hasAddress = () => LEGAL.operator.address.trim().length > 0;
export const hasPhone = () => LEGAL.operator.phone.trim().length > 0;
export const courts = () => (LEGAL.courtsCity.trim() ? `the courts at ${LEGAL.courtsCity.trim()}, India` : "the competent courts in India");
