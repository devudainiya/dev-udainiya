export interface TranslationSchema {
  langCode: "en" | "hi";
  navAbout: string;
  navWriting: string;
  navHindi: string;
  navNovel: string;
  navContact: string;
  homeTitle: string;
  homeSubtitle: string;
  homeBio: string;
  btnReadWork: string;
  btnAboutMe: string;
  aboutTitle: string;
  aboutS1Title: string;
  aboutS1Body: string;
  aboutS2Title: string;
  aboutS2Body: string;
  aboutS3Title: string;
  aboutS3Body: string;
  enWritingTitle: string;
  enWritingSubtitle: string;
  readOnExternal: string;
  hiWritingTitle: string;
  hiWritingSubtitle: string;
  storiesHeading: string;
  poemsHeading: string;
  readFullText: string;
  closePiece: string;
  novelTitle: string;
  novelSubtitle: string;
  novelDesc: string;
  novelStatusLabel: string;
  novelStatusVal: string;
  novelSignupTitle: string;
  novelEmailPlaceholder: string;
  novelSubscribeBtn: string;
  novelSuccessMsg: string;
  contactTitle: string;
  contactTagline: string;
  contactEmailLabel: string;
  footerRights: string;
  navApp: string;
}

export const translations: Record<'en' | 'hi', TranslationSchema> = {
  en: {
    langCode: "en",
    navApp: "Get App",
    navAbout: "About",
    navWriting: "Writing",
    navHindi: "Hindi (लेखनी)",
    navNovel: "Novel",
    navContact: "Contact",
    homeTitle: "Dev Udainiya",
    homeSubtitle: "Novelist | Governance Student | Developer",
    homeBio: "I write stories. I study power. I build systems.",
    btnReadWork: "Read My Work",
    btnAboutMe: "About Me",
    aboutTitle: "ABOUT ME",
    aboutS1Title: "Who I Am",
    aboutS1Body: "I live in three worlds simultaneously and have stopped apologising for it.I build things — websites, systems, digital products — as a developer. I study things — governance, power, the architecture of states and the people who ran them — as a student. And I write things — a novel, essays, poems in two languages — as an author who cannot stop asking why civilizations rise, what makes them hold, and what finally breaks them.These are not separate identities. They are the same curiosity expressed through different tools. Code is a system. Governance is a system. A novel is a system. I am interested in how systems work — and what happens when they don't.I am currently building Beyond the Line, a literary science fiction novel. Studying governance and power through history. Writing The Ruler's Playbook — weekly essays on the rulers who understood power better than anyone and what it cost them. And developing digital products for clients who need someone who thinks carefully before they build.I write in English and Hindi. I build in JavaScript and React. I think in questions that do not have clean answers.",
    aboutS2Title: "What I Write",
    aboutS2Body: "The Ruler's Playbook is a weekly essay series on power, governance, and the rulers who shaped history. Not the version your textbook gave you. The real version — the cold decisions, the brilliant miscalculations, the moments where ambition met its own limits.Ajatasatru imprisoned his father to take the throne. Then sat down with the Buddha and asked why. Bimbisara built an empire through strategic marriages and patient diplomacy — and none of it protected him from the one person closest to him. These are not just historical stories. They are case studies in how power actually works, written for people who want to understand it honestly.Published weekly on Substack and Medium.लेखनी — Lekhani is where I write in Hindi. Stories and poems that live in a different register entirely — closer to the interior, to longing, to the specific texture of human relationships that analytical writing cannot touch. Hindi is the language I think in when I am not thinking about systems. It is where the other half of the writing lives.Published here, on this page, in the language it was written in.",
    aboutS3Title: "Currently Working On",
    aboutS3Body: "BEYOND THE LINE — The First Step - One thousand years from now, evolved machines have ended human civilization and restored the Earth to its natural state. Approximately seventy thousand surviving humans live on a single island in the Indian Ocean — the last human settlement on Earth. They do not know a colony of humans exists on Mars. They do not know that alien beings called the Aliases are watching.Eight-year-old Aira lives on the island's border. She collects objects that should not exist. She notices things no one else notices. She has not yet decided whether she is afraid of what she is beginning to understand. This is a literary science fiction novel — cinematic, restrained, told through one child's curiosity about a world that has decided curiosity is dangerous. Book one of a planned series. First draft in progress.",
    enWritingTitle: "The Ruler's Playbook",
    enWritingSubtitle: "A weekly series on power, history, and the rulers who shaped civilization",
    readOnExternal: "Read Essay",
    hiWritingTitle: "लेखनी — Lekhani",
    hiWritingSubtitle: "कहानियाँ और कविताएँ — Stories and Poems in Hindi",
    storiesHeading: "Stories / कहानियाँ",
    poemsHeading: "Poems / कविताएँ",
    readFullText: "Read Full Piece",
    closePiece: "Close",
    novelTitle: "BEYOND THE LINE",
    novelSubtitle: "The First Step — Book One",
    novelDesc: "A literary science fiction novel series. Set on the last island on Earth. One thousand years after machines ended human civilization.",
    novelStatusLabel: "Status",
    novelStatusVal: "First Draft — In Progress",
    novelSignupTitle: "Be notified when it's available",
    novelEmailPlaceholder: "Enter your email address",
    novelSubscribeBtn: "Join Waiting List",
    novelSuccessMsg: "Thank you! You have been successfully added to the waiting list.",
    contactTitle: "CONTACT ME",
    contactTagline: "Get in touch for collaborative projects, literary discussions, Web development.",
    contactEmailLabel: "Write to me directly at",
    footerRights: "All rights reserved."
  },
  hi: {
    langCode: "hi",
    navApp: "ऐप पाएं",
    navAbout: "परिचय",
    navWriting: "लेखन",
    navHindi: "हिंदी लेखनी",
    navNovel: "उपन्यास",
    navContact: "संपर्क",
    homeTitle: "देव उदैनिया",
    homeSubtitle: "उपन्यासकार | शासन व्यवस्था के छात्र | डेवलपर ",
    homeBio: "मैं कहानियाँ लिखता हूँ। मैं सत्ता का अध्ययन करता हूँ।  मैं सिस्टम बनाता हूँ।",
    btnReadWork: "मेरी रचनाएँ",
    btnAboutMe: "मेरे बारे में",
    aboutTitle: "मेरे बारे में",
    aboutS1Title: "मैं कौन हूँ",
    aboutS1Body: "मैं एक साथ तीन दुनियाओं में जीता हूँ — और अब मुझे इसकी सफ़ाई देने की ज़रूरत नहीं लगती।मैं चीज़ें बनाता हूँ — वेबसाइट, सिस्टम, डिजिटल उत्पाद — एक डेवलपर की तरह। मैं चीज़ें समझने की कोशिश करता हूँ — शासन, सत्ता, राज्यों की बनावट और उन्हें चलाने वाले लोग — एक राजनीतिक इतिहास के विद्यार्थी की तरह। और मैं चीज़ें लिखता हूँ — एक उपन्यास, निबंध, दो भाषाओं में कविताएँ — एक ऐसे लेखक की तरह जो यह पूछना बंद नहीं कर सकता कि सभ्यताएँ उठती क्यों हैं, टिकती क्यों हैं, और टूटती क्यों हैं।ये अलग-अलग पहचान नहीं हैं। यह एक ही जिज्ञासा है — बस अलग-अलग औज़ारों से व्यक्त होती हुई। कोड एक व्यवस्था है। शासन एक व्यवस्था है। उपन्यास भी एक व्यवस्था है। मुझे इस बात में दिलचस्पी है कि व्यवस्थाएँ कैसे काम करती हैं — और तब क्या होता है जब वे काम करना बंद कर देती हैं।इस वक्त मैं Beyond the Line लिख रहा हूँ — एक साहित्यिक विज्ञान कथा उपन्यास। इतिहास में सत्ता और शासन का अध्ययन कर रहा हूँ। The Ruler's Playbook के लिए हर हफ़्ते लिख रहा हूँ। और उन लोगों के लिए डिजिटल उत्पाद बना रहा हूँ जिन्हें कोई ऐसा चाहिए जो बनाने से पहले सोचे।मैं अंग्रेज़ी और हिंदी में लिखता हूँ। JavaScript और React में बनाता हूँ। और उन सवालों में सोचता हूँ जिनके जवाब साफ़ नहीं होते।",
    aboutS2Title: "मैं क्या लिखता हूँ",
    aboutS2Body: "The Ruler's Playbook सत्ता, शासन और इतिहास के उन शासकों पर हर हफ़्ते लिखा जाने वाला निबंध-संग्रह है जिन्होंने दुनिया को आकार दिया। वो वाला इतिहास नहीं जो किताबों में मिलता है — बल्कि असली वाला। ठंडे फ़ैसले, शानदार ग़लतियाँ, वो पल जब महत्त्वाकांक्षा अपनी ही सीमाओं से टकराई। अजातशत्रु ने सिंहासन के लिए अपने पिता को क़ैद किया। फिर बुद्ध के पास बैठकर पूछा — क्यों? बिम्बिसार ने धैर्य और कूटनीति से साम्राज्य खड़ा किया — और उन्हें सबसे क़रीबी इंसान से बचाने के लिए कोई नीति काम न आई। ये सिर्फ़ इतिहास की कहानियाँ नहीं हैं। ये सत्ता के असली स्वभाव को समझने के लिए हैं — उन लोगों के लिए जो इसे ईमानदारी से जानना चाहते हैं। Substack और Medium पर हर हफ़्ते प्रकाशित। लेखनी वह जगह है जहाँ मैं हिंदी में लिखता हूँ। कहानियाँ और कविताएँ — जो बिल्कुल अलग भाव की हैं। भीतर की तरफ़ झुकी हुई। तड़प, लगाव और उन रिश्तों की बनावट को छूने वाली जिन्हें विश्लेषण की भाषा छू नहीं पाती। हिंदी वो भाषा है जिसमें मैं सोचता हूँ जब किसी व्यवस्था के बारे में नहीं सोच रहा होता। यहाँ लेखन का दूसरा आधा हिस्सा रहता है। यहीं, इसी पन्ने पर, उसी भाषा में जिसमें यह लिखा गया।",
    aboutS3Title: "वर्तमान परियोजना",
    aboutS3Body: "BEYOND THE LINE — The First Step - आज से एक हज़ार साल बाद। विकसित मशीनों ने मानव सभ्यता को समाप्त कर दिया है और पृथ्वी को उसकी प्राकृतिक अवस्था में लौटा दिया है। लगभग सत्तर हज़ार बचे हुए इंसान हिंद महासागर के एक अकेले द्वीप पर रहते हैं — पृथ्वी पर अंतिम मानव बस्ती। उन्हें नहीं पता कि मंगल पर भी इंसान हैं। उन्हें नहीं पता कि Aliases नाम के अजनबी प्राणी उन्हें देख रहे हैं। आठ साल की आइरा द्वीप की सरहद पर रहती है। वो ऐसी चीज़ें इकट्ठा करती है जिनका वहाँ होना मुमकिन नहीं। वो वो चीज़ें देखती है जो और कोई नहीं देखता। उसने अभी तय नहीं किया कि वो उससे डरती है या नहीं — जो वो समझने लगी है। यह एक साहित्यिक विज्ञान कथा उपन्यास है — सिनेमाई, संयमित, एक बच्ची की जिज्ञासा के ज़रिए कही गई कहानी — एक ऐसी दुनिया के बारे में जिसने तय कर लिया है कि जिज्ञासा ख़तरनाक है। एक नियोजित श्रृंखला की पहली किताब। पहला मसौदा लिखा जा रहा है",
    enWritingTitle: "द रूलर्स प्लेबुक (The Ruler's Playbook)",
    enWritingSubtitle: "सत्ता, इतिहास और सभ्यताओं को आकार देने वाले शासकों पर साप्ताहिक श्रृंखला",
    readOnExternal: "निबंध पढ़ें",
    hiWritingTitle: "लेखनी — Lekhani",
    hiWritingSubtitle: "हिंदी में कहानियाँ और कविताएँ",
    storiesHeading: "कहानियाँ / Stories",
    poemsHeading: "कविताएँ / Poems",
    readFullText: "पूरी रचना पढ़ें",
    closePiece: "बंद करें",
    novelTitle: "बियॉन्ड द लाइन (BEYOND THE LINE)",
    novelSubtitle: "पहला कदम — पुस्तक एक (Book One)",
    novelDesc: "एक साहित्यिक विज्ञान-कथा उपन्यास। पृथ्वी के अंतिम द्वीप पर स्थापित। मशीनों द्वारा मानव सभ्यता को समाप्त करने के एक हजार वर्ष बाद की कहानी।",
    novelStatusLabel: "स्थिति",
    novelStatusVal: "प्रथम प्रारूप — प्रगति पर है",
    novelSignupTitle: "उपन्यास उपलब्ध होने पर सूचना प्राप्त करें",
    novelEmailPlaceholder: "अपना ईमेल पता दर्ज करें",
    novelSubscribeBtn: "प्रतीक्षा सूची में शामिल हों",
    novelSuccessMsg: "धन्यवाद! आपको सफलतापूर्वक प्रतीक्षा सूची में जोड़ दिया गया है।",
    contactTitle: "संपर्क करें",
    contactTagline: "साहित्यिक विमर्श, व्याख्यान, शैक्षणिक संवाद या किसी परियोजना के लिए मुझसे संपर्क करें।",
    contactEmailLabel: "मुझे सीधे ईमेल भेजें",
    footerRights: "सर्वाधिकार सुरक्षित।"
  }
};