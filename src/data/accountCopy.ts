// All wording for sign-in, accounts, likes, saves and comments, in both
// languages. ✏️ Edit any line here.

export type Bilingual = { en: string; hi: string };
const b = (en: string, hi: string): Bilingual => ({ en, hi });

export const accountCopy = {
  // account button / modal
  signIn: b("Sign in", "साइन इन"),
  signUp: b("Create account", "खाता बनाएँ"),
  account: b("Account", "खाता"),
  signOut: b("Sign out", "साइन आउट"),
  email: b("Email", "ईमेल"),
  password: b("Password", "पासवर्ड"),
  newPassword: b("New password", "नया पासवर्ड"),
  displayName: b("Your name", "आपका नाम"),
  displayNameHint: b("Shown next to your comments", "आपकी टिप्पणियों के साथ दिखेगा"),
  passwordHint: b("At least 10 characters, with a letter and a number or symbol", "कम से कम 10 अक्षर, एक अक्षर और एक अंक या चिह्न के साथ"),
  forgot: b("Forgot password?", "पासवर्ड भूल गए?"),
  sendReset: b("Send reset link", "रीसेट लिंक भेजें"),
  backToSignIn: b("Back to sign in", "साइन इन पर लौटें"),
  haveAccount: b("Already have an account?", "पहले से खाता है?"),
  noAccount: b("New here?", "नए हैं?"),
  show: b("Show", "दिखाएँ"),
  hide: b("Hide", "छिपाएँ"),
  close: b("Close", "बंद करें"),
  working: b("One moment…", "ज़रा रुकिए…"),
  checkEmailTitle: b("Check your email", "अपना ईमेल देखें"),
  checkEmailBody: b(
    "We sent a confirmation link. Open it to finish creating your account, then sign in.",
    "हमने एक पुष्टि लिंक भेजा है। उसे खोलकर खाता पूरा करें, फिर साइन इन करें."
  ),
  resetSentTitle: b("If that email has an account…", "अगर इस ईमेल पर खाता है…"),
  resetSentBody: b(
    "…a reset link is on its way. It can take a minute to arrive.",
    "…तो रीसेट लिंक भेजा जा रहा है। पहुँचने में एक मिनट लग सकता है।"
  ),
  signInToContinue: b("Sign in to like, save and comment.", "पसंद करने, सहेजने और टिप्पणी करने के लिए साइन इन करें।"),

  // validation / errors
  errEmail: b("Enter a valid email address.", "सही ईमेल पता लिखें।"),
  errName: b("Enter a name (up to 40 characters).", "नाम लिखें (अधिकतम 40 अक्षर)।"),
  errPassword: b(
    "Use at least 10 characters, with a letter and a number or symbol.",
    "कम से कम 10 अक्षर, एक अक्षर और एक अंक या चिह्न रखें।"
  ),
  errCredentials: b("Email or password is not right.", "ईमेल या पासवर्ड सही नहीं है।"),
  errGeneric: b("Something went wrong. Please try again.", "कुछ गड़बड़ हुई। कृपया फिर कोशिश करें।"),
  errUnavailable: b("Accounts are not available right now.", "अभी खाते उपलब्ध नहीं हैं।"),
  errRate: b("Too many attempts. Please wait a minute.", "बहुत ज़्यादा कोशिशें। कृपया एक मिनट रुकें।"),
  errNotConfirmed: b("Please confirm your email first (check your inbox).", "पहले अपना ईमेल पुष्ट करें (इनबॉक्स देखें)।"),

  // engagement
  like: b("Like", "पसंद"),
  liked: b("Liked", "पसंद किया"),
  save: b("Save", "सहेजें"),
  saved: b("Saved", "सहेजा गया"),
  comments: b("Comments", "टिप्पणियाँ"),
  writeComment: b("Write a comment…", "टिप्पणी लिखें…"),
  post: b("Post", "भेजें"),
  reply: b("Reply", "जवाब"),
  edit: b("Edit", "बदलें"),
  del: b("Delete", "हटाएँ"),
  cancel: b("Cancel", "रद्द करें"),
  save2: b("Save changes", "बदलाव सहेजें"),
  report: b("Report", "रिपोर्ट"),
  reported: b("Reported. Thank you.", "रिपोर्ट की गई। धन्यवाद।"),
  hideComment: b("Hide", "छिपाएँ"),
  unhideComment: b("Unhide", "दिखाएँ"),
  hiddenNote: b("Hidden by a moderator", "मॉडरेटर द्वारा छिपाई गई"),
  edited: b("edited", "संपादित"),
  noComments: b("No comments yet. Be the first.", "अभी कोई टिप्पणी नहीं। पहले आप लिखें।"),
  signInToComment: b("Sign in to join the conversation.", "बातचीत में शामिल होने के लिए साइन इन करें।"),
  confirmDelete: b("Delete this comment?", "यह टिप्पणी हटाएँ?"),
  slowDown: b("You are commenting too fast. Please wait a moment.", "आप बहुत तेज़ टिप्पणी कर रहे हैं। थोड़ा रुकिए।"),

  // account page
  yourAccount: b("Your account", "आपका खाता"),
  tabSaved: b("Saved", "सहेजे गए"),
  tabHistory: b("Reading history", "पढ़ने का इतिहास"),
  tabProfile: b("Profile", "प्रोफ़ाइल"),
  nothingSaved: b("Nothing saved yet. Tap Save on anything you want to come back to.", "अभी कुछ सहेजा नहीं गया। जो बाद में पढ़ना हो उस पर \"सहेजें\" दबाएँ।"),
  nothingRead: b("Your reading history will appear here.", "आपका पढ़ने का इतिहास यहाँ दिखेगा।"),
  clearHistory: b("Clear history", "इतिहास मिटाएँ"),
  remove: b("Remove", "हटाएँ"),
  readTimes: b("read", "बार पढ़ा"),
  noLongerAvailable: b("No longer available", "अब उपलब्ध नहीं"),
  saveName: b("Save name", "नाम सहेजें"),
  nameSaved: b("Saved.", "सहेज लिया।"),
  changePassword: b("Change password", "पासवर्ड बदलें"),
  passwordChanged: b("Password updated.", "पासवर्ड बदल गया।"),
  shareApp: b("Share this site", "यह साइट साझा करें"),
  linkCopied: b("Link copied", "लिंक कॉपी हुआ"),
  dangerTitle: b("Delete account", "खाता हटाएँ"),
  dangerBody: b(
    "This permanently deletes your account, likes, saved posts, reading history and comments. It cannot be undone.",
    "इससे आपका खाता, पसंद, सहेजे गए पोस्ट, पढ़ने का इतिहास और टिप्पणियाँ हमेशा के लिए मिट जाएँगे। इसे वापस नहीं किया जा सकता।"
  ),
  typeDelete: b("Type DELETE to confirm", "पुष्टि के लिए DELETE लिखें"),
  deleteForever: b("Delete my account", "मेरा खाता हटाएँ"),
  recoveryTitle: b("Choose a new password", "नया पासवर्ड चुनें"),
  signedInAs: b("Signed in as", "इस रूप में साइन इन:"),
  loadMore: b("Show more", "और दिखाएँ"),

  // email-link confirmation page
  confirming: b("Confirming…", "पुष्टि हो रही है…"),
  confirmedTitle: b("You're all set", "आपका काम हो गया"),
  confirmedBody: b("Your email is confirmed. Taking you to your account…", "आपका ईमेल पुष्ट हो गया। आपको आपके खाते पर ले जा रहे हैं…"),
  linkInvalidTitle: b("This link didn't work", "यह लिंक काम नहीं किया"),
  linkInvalidBody: b(
    "It may have expired or already been used. Request a new one and try again.",
    "शायद इसकी समय-सीमा खत्म हो गई या यह पहले इस्तेमाल हो चुका है। नया लिंक मँगाकर फिर कोशिश करें।"
  ),
  requestNewLink: b("Request a new link", "नया लिंक मँगाएँ"),

  // devices
  signOutEverywhere: b("Sign out of all devices", "सभी डिवाइस से साइन आउट"),
  signOutEverywhereHint: b(
    "Use this if you signed in on a shared or lost device.",
    "अगर आपने किसी साझा या खोए हुए डिवाइस पर साइन इन किया हो तो इसे इस्तेमाल करें।"
  ),

  // sign-in box (soft UI)
  join: b("Join", "जुड़ें"),
  welcomeBack: b("Welcome back", "वापसी पर स्वागत"),
  signInSub: b("Sign in to your space", "अपनी जगह में साइन इन करें"),
  createTitle: b("Create account", "खाता बनाएँ"),
  createSub: b("It only takes a moment", "बस एक पल लगेगा"),
  youreIn: b("You're in", "आप अंदर हैं"),
  signedInSecurely: b("Signed in securely", "सुरक्षित रूप से साइन इन हुआ"),
  resetTitle: b("Reset password", "पासवर्ड रीसेट"),
  resetSub: b("We'll email you a link", "हम आपको एक लिंक ईमेल करेंगे"),
  back: b("Back", "वापस"),
  continueLabel: b("Continue", "आगे बढ़ें"),
  stepOf: b("Step", "चरण"),

  // consent at sign-up, data download, notices
  agreePre: b("I am 18 or older and I agree to the", "मैं 18 वर्ष या उससे अधिक का हूँ और मैं सहमत हूँ:"),
  agreeTerms: b("Terms", "उपयोग की शर्तें"),
  agreeAnd: b("and", "और"),
  agreePrivacy: b("Privacy Policy", "गोपनीयता नीति"),
  errAgree: b("Please confirm you are 18+ and accept the Terms and Privacy Policy.", "कृपया पुष्टि करें कि आप 18+ हैं और शर्तों व गोपनीयता नीति को स्वीकार करते हैं।"),
  downloadData: b("Download my data", "मेरा डेटा डाउनलोड करें"),
  downloadDataHint: b("Everything linked to your account, as a file you can keep.", "आपके खाते से जुड़ा सारा डेटा, एक फ़ाइल के रूप में।"),
  communityNote: b("Be respectful. Comments are public and follow our", "सम्मानजनक रहें। टिप्पणियाँ सार्वजनिक हैं और हमारे इन नियमों का पालन करती हैं:"),
};
