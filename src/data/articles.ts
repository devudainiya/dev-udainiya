export interface Article {
  id: string;
  title: string;
  date: string;
  description: string;
  link: string;
  category: string;
  /** Optional explicit slug override. If omitted, one is generated from the title. */
  slug?: string;
}

export const articles: Article[] = [
  {
    id: "1",
    title: "Why Gen-z is starting revolution in Asian countries",
    date: "July 31, 2026",
    description: "A detailed analysis of Gen-z protests {An unfiltered opinion.}",
    link: "https://open.substack.com/pub/devudainiya/p/why-gen-z-is-starting-revolution?r=8m8sz8&utm_campaign=post-expanded-share&utm_medium=post%20viewer",
    category: "Political Issues"
  },
  {
    id: "2",
    title: "The Diplomat Who Built an Empire Without Fighting for It. ",
    date: "July 02, 2026",
    description: "The Ruler's Playbook — Part 2 of 7. Last week: the son who took a kingdom by force and then couldn't stop asking why. This week: the father who built that kingdom without ever needing to",
    link: "https://open.substack.com/pub/devudainiya/p/bimbisara-the-king-who-built-magadha?utm_campaign=post-expanded-share&utm_medium=web",
    category: "History & Power"
  },
  {
    id: "3",
    title: "He Killed His Father to Become King. Then He Sat Down With the Buddha and Asked Why.",
    date: "June 24, 2026",
    description: "The Ruler's Playbook — Part 1 of 7. A weekly series on the rulers who understood power better than anyone. And what it cost them.",
    link: "https://open.substack.com/pub/devudainiya/p/he-killed-his-father-to-become-king-99e?utm_campaign=post-expanded-share&utm_medium=web",
    category: "History & Power"
  },
  {
    id: "4",
    title: "Nobody Understood Power Like Cersei. That's Why She Lost.",
    date: "June 19, 2026",
    description: "Stop Calling Cersei a Villain",
    link: "https://open.substack.com/pub/devudainiya/p/nobody-understood-power-like-cersei?utm_campaign=post-expanded-share&utm_medium=web",
    category: "Power & Politics"
  },
  {
    id: "5",
    title: "What Happens When a Society Decides That Progress Is the Enemy?",
    date: "June 18 , 2026",
    description: "Why civilizations struggle to balance stability, tradition, and the forces of change",
    link: "https://open.substack.com/pub/devudainiya/p/what-happens-when-a-society-decides?utm_campaign=post-expanded-share&utm_medium=web",
    category: "Governance"
  },
  {
    id: "6",
    title: "The Art of the Deal: How Negotiation Shapes the World",
    date: "June 12, 2026",
    description: "Negotiation is the invisible force that shapes history, politics, and personal relationships. This article explores the art of negotiation and its impact on our world.",
    link: "https://open.substack.com/pub/devudainiya/p/the-art-of-the-deal-how-negotiation?utm_campaign=post-expanded-share&utm_medium=web",
    category: "Negotiation & Strategy"
  }
];
