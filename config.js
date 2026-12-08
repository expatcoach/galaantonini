/* =====================================================================
   CONFIG.JS  —  YOUR CONTROL PANEL
   ---------------------------------------------------------------------
   This is the ONLY file you need to open for everyday changes:
     1. Turn Italian / Russian ON or OFF
     2. Change your PRICES
     3. Set your BOOKING link (Cal.com), Instagram, email
   Rules: only change the text/numbers AFTER the colon (:).
   Keep the quotes "..." and the commas , exactly where they are.
   After saving, the whole website updates automatically.
   ===================================================================== */

window.SITE_CONFIG = {

  /* ===================================================================
     1) LANGUAGE SWITCH  — true = visible, false = hidden
     -------------------------------------------------------------------
     English is always on (it is the main language for Google).
     To HIDE Italian, change  italian: true  to  italian: false
     To HIDE Russian, change  russian: true  to  russian: false
     =================================================================== */
  languages: {
    italian: true,   // <-- ITALIAN ON/OFF
    russian: true    // <-- RUSSIAN ON/OFF
  },

  /* ===================================================================
     2) PRICES  — change the numbers only (no $ sign here)
     -------------------------------------------------------------------
     Every price on the website is filled in from here, in every
     language. "fromLabel: true" shows "from $150" instead of "$150".
     =================================================================== */
  prices: {
    currencySymbol: "$",    // e.g. "$", "£", "€"
    currencyCode:   "USD",  // e.g. "USD", "GBP", "EUR"
    fromLabel: true,        // true = show "from", false = exact price

    single:     150,   // One-to-one session (60 min)
    couples:    190,   // Couples session (75 min)
    programme:  810,   // Transformation programme (6 sessions)
    programmeSessions: 6
  },

  /* ===================================================================
     3) BOOKING LINKS  (Cal.com — free plan)
     -------------------------------------------------------------------
     After you create your free Cal.com account (see GUIDE.md, step 5),
     replace "galaantonini" with your Cal.com username and make sure the
     event names below match the ones you create in Cal.com.
     =================================================================== */
  booking: {
    discovery: "https://cal.com/galaantonini/discovery-call",
    single:    "https://cal.com/galaantonini/coaching-session",
    couples:   "https://cal.com/galaantonini/couples-session",
    programme: "https://cal.com/galaantonini/discovery-call"
  },

  /* ===================================================================
     4) CONTACT & SOCIAL
     =================================================================== */
  email:     "hello@galaantonini.com",
  instagram: "",   // e.g. "https://www.instagram.com/yourname"  (leave "" to hide)
  linkedin:  ""    // e.g. "https://www.linkedin.com/in/yourname" (leave "" to hide)
};
