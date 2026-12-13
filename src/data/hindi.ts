export interface HindiPiece {
  id: string;
  title: string;
  transliteration?: string;
  category: 'story' | 'poem';
  description: string;
  fullText: string;
  slug?: string;
  /** Only "published" pieces appear in the RSS feed (and should be the only
      ones your listing pages render, too, once that gets addressed). */
  status: 'draft' | 'published';
  /** ISO date, e.g. "2026-06-01" — required for anything marked published. */
  datePublished?: string;
}
export const hindiPieces: HindiPiece[] = [
  {
    id: "h1",
    title: "अपरिभाषित ",
    transliteration: "Aparibhasit",
    category: "story",
        status: "draft",
    datePublished: "2026-06-01", // ← replace with the actual date you wrote/posted this
    description: "Coming Soon",
    fullText: "Coming Soon",
    slug: "Aparibhasit"
  },
  {
    id: "h2",
    title: "....",
    transliteration: "...",
    category: "story",
    status: "draft",
    datePublished: "2026-06-01",
    description: ".......",
    fullText: "......",
    slug: "...."
  },
  {
    id: "h3",
    title: "रचनाओं का संगम (भाग 1)",
    transliteration: "Rachnao Ka Sangam (Part 1)",
    category: "poem",
    status: "published",
    datePublished: "2026-06-01", // ← replace with the actual date you wrote/posted this,
    description: "एक ऐसी कविता जो कविता की परिभाषा से शुरू होकर हिंदी साहित्य की महानता तक की यात्रा करती है — गीता, रामचरितमानस, वेद और रामायण के ज़रिए भारतीय संस्कृति और ज्ञान-परंपरा को श्रद्धांजलि। शब्दों से परे, भावों की गहराई और अपनी माटी के प्रति गर्व की भावना को समर्पित एक रचना।",
    fullText: `कविता शब्द नहीं, भावों की बाहक है।
शब्दों के रूप में खुशी, क्रोध, दुख, शांति के संग्राहक है।

जब ताल से ताल मिलती है एक लय में,
जब बात हो थोड़ी कट्टी, थोड़ी अतिशय में,
जब वीरगाथा सुनकर मुक्ति मिल जाए भविष्य के भय में,
तब पूर्ण संग्रह होता है, एक कविता का हृदय में।

अब बात करें ज़रा साहित्य की.........

हिंदी साहित्य कवियों की सदियों की मेहनत से खड़ा हुआ है,
यह प्रश्नों से नहीं, केवल उत्तरों से भरा हुआ है।

इसमें समय की उलझनों को बहुत सरलता से समझाया है,
जहां गीता जैसे आदर्श में श्री कृष्ण ने स्वयं काल के रहस्य को बताया है।

कलयुग के समाज में कैसे अपने सिद्धांतों को बचाते हैं,
इस विषय पर तुलसीदास जी श्री रामचरितमानस को रचाते हैं।

वेदों को जब पढ़ा गया, वह स्वयं इतिहास बतलाते हैं,
कि सिंधु के तट पर कैसे सनातनी
साक्षात वेदों को बतलाते हैं।

वाल्मीकि रामायण में श्री राम ने हमको सिखा दिया,
धर्म, अधर्म में श्रेष्ठ कौन, यह लंकेश को हरा कर दिखा दिया।

सभ्यता के इस वर्णन में मां सरस्वती के शब्द कम पड़ जाएंगे,
पुस्तकों के समंदर भर जाएंगे जब हम अपना साहित्य उठाएंगे।

इस संस्कृति का मान करो, जिसने जीना हमें बताया है,
उस साहित्य का सम्मान करो जिसने वक्त-वक्त पर हमें समझाया है।
ज्ञान-विज्ञान को पढ़ा करो, अंधविश्वास नहीं सिखाया है,
गर्व करो इस भारतवर्ष पर, जिसने विश्व गुरु हमें बनाया है।`,

    slug: "Rachnao Ka Sangam (Part 1)"
  },
  {
    id: "h4",
    title: "रचनाओं का संगम (भाग 2)",
    transliteration: "Rachnao Ka Sangam (Part 2)",
    category: "poem",
    description: "Coming Soon ",
    fullText: " Coming Soon",
        status: "draft",
    datePublished: "2026-06-01", // ← replace with the actual date you wrote/posted this
    slug: "Rachnao Ka Sangam (Part 2)"
  }
];
