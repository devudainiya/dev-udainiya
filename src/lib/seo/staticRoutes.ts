/**
 * One entry per real, navigable page that ISN'T an individual poem/story/
 * article (those are handled separately via shareRegistry, since their
 * meta comes from the work's own data). Used for:
 *  - server-side <title>/<meta description>/OG tags on first load
 *  - sitemap.xml entries
 *
 * Add a new static page later (e.g. a future /novels/chapter-1)? Add one
 * line here and it gets SEO tags + a sitemap entry automatically.
 */
export interface StaticRouteMeta {
  path: string;
  title: string;
  description: string;
  priority: number; // 0.0 - 1.0, sitemap priority hint
  changefreq: "daily" | "weekly" | "monthly" | "yearly";
  /** Primary content language of the page (independent of the UI language toggle). */
  language: "en" | "hi";
  keywords: string[];
  /**
   * "website" — the homepage itself (gets WebSite + Person schema).
   * "collection" — a page whose job is to list multiple works (gets
   * CollectionPage schema, with an accurate item count pulled live from
   * the share registry).
   * "page" — everything else (gets plain WebPage schema).
   */
  pageType: "website" | "collection" | "page";
  /** For "collection" pages: which shareRegistry collectionPath(s) it lists, for an accurate item count. */
  collectionPaths?: string[];
}

export const STATIC_ROUTES: StaticRouteMeta[] = [
  {
    path: "/privacy",
    title: "Privacy Policy — Dev Udainiya",
    description: "How Dev Udainiya's website collects, uses and protects personal data, and your rights.",
    priority: 0.2,
    changefreq: "yearly",
    language: "en",
    pageType: "page",
    keywords: [],
  },
  {
    path: "/terms",
    title: "Terms of Use — Dev Udainiya",
    description: "The rules for using devudainiya.com, including accounts, comments and content.",
    priority: 0.2,
    changefreq: "yearly",
    language: "en",
    pageType: "page",
    keywords: [],
  },
  {
    path: "/cookies",
    title: "Cookie Policy — Dev Udainiya",
    description: "The cookies and browser storage used on devudainiya.com, and how to change your choice.",
    priority: 0.2,
    changefreq: "yearly",
    language: "en",
    pageType: "page",
    keywords: [],
  },
  {
    path: "/grievance",
    title: "Grievance Redressal — Dev Udainiya",
    description: "How to contact the Grievance Officer and how quickly complaints are handled.",
    priority: 0.2,
    changefreq: "yearly",
    language: "en",
    pageType: "page",
    keywords: [],
  },
  {
    path: "/refunds",
    title: "Refunds and Cancellation — Dev Udainiya",
    description: "Refund and cancellation rules for paid features on devudainiya.com.",
    priority: 0.2,
    changefreq: "yearly",
    language: "en",
    pageType: "page",
    keywords: [],
  },
  {
    path: "/",
    title: "Dev Udainiya — Novelist, Governance Student, Developer",
    description:
      "Dev Udainiya writes fiction and essays on power and governance, in English and Hindi, and builds digital products as a developer.",
    priority: 1.0,
    changefreq: "weekly",
    language: "en",
    keywords: ["Dev Udainiya", "novelist", "Hindi poetry", "governance essays", "author website"],
    pageType: "website",
  },
  {
    path: "/about",
    title: "About — Dev Udainiya",
    description:
      "Novelist, governance student, and developer. Read about Dev Udainiya's writing, research, and current projects.",
    priority: 0.6,
    changefreq: "monthly",
    language: "en",
    keywords: ["Dev Udainiya", "about the author", "writer biography"],
    pageType: "page",
  },
  {
    path: "/articles",
    title: "The Ruler's Playbook — Essays on Power & History | Dev Udainiya",
    description:
      "A weekly essay series on the rulers who shaped history and the power struggles behind their decisions.",
    priority: 0.8,
    changefreq: "weekly",
    language: "en",
    keywords: ["The Ruler's Playbook", "history essays", "power and governance", "Dev Udainiya"],
    pageType: "collection",
    collectionPaths: ["/articles"],
  },
  {
    path: "/hindi",
    title: "लेखनी (Lekhani) — Hindi Poems & Stories | Dev Udainiya",
    description:
      "A collection of Hindi poems and short stories by Dev Udainiya — Lekhani, literary works written in Hindi.",
    priority: 0.8,
    changefreq: "monthly",
    language: "hi",
    keywords: ["लेखनी", "हिंदी कविता", "हिंदी कहानियाँ", "Hindi poems", "Hindi stories"],
    pageType: "collection",
    collectionPaths: ["/hindi/poetry", "/hindi/stories"],
  },
  {
    path: "/hindi/poetry",
    title: "Hindi Poetry — कविताएँ | Lekhani",
    description: "A collection of Hindi poems by Dev Udainiya, exploring memory, power, and the passage of time.",
    priority: 0.7,
    changefreq: "monthly",
    language: "hi",
    keywords: ["हिंदी कविता", "Hindi poetry", "Lekhani"],
    pageType: "collection",
    collectionPaths: ["/hindi/poetry"],
  },
  {
    path: "/hindi/stories",
    title: "Hindi Short Stories — कहानियाँ | Lekhani",
    description: "A collection of Hindi short stories by Dev Udainiya on society, power, and human values.",
    priority: 0.7,
    changefreq: "monthly",
    language: "hi",
    keywords: ["हिंदी कहानियाँ", "Hindi short stories", "Lekhani"],
    pageType: "collection",
    collectionPaths: ["/hindi/stories"],
  },
  {
    path: "/hindi/vimal",
    title: "Vimal Collection — Baijnath Prasad Udainiya 'Vimal'",
    description:
      "A literary archive preserving the poems and stories of Baijnath Prasad Udainiya 'Vimal' (1939–2020).",
    priority: 0.6,
    changefreq: "monthly",
    language: "hi",
    keywords: ["Baijnath Prasad Udainiya", "Vimal", "Hindi literature archive"],
    pageType: "page",
  },
  {
    path: "/hindi/vimal/profile",
    title: "Biography — Baijnath Prasad Udainiya 'Vimal'",
    description: "The life and literary journey of poet and story writer Baijnath Prasad Udainiya 'Vimal'.",
    priority: 0.5,
    changefreq: "yearly",
    language: "hi",
    keywords: ["Baijnath Prasad Udainiya biography", "Vimal poet"],
    pageType: "page",
  },
  {
    path: "/hindi/vimal/collection",
    title: "Selected Works — Vimal Collection",
    description: "Selected poems and stories from the archived works of Baijnath Prasad Udainiya 'Vimal'.",
    priority: 0.7,
    changefreq: "monthly",
    language: "hi",
    keywords: ["Vimal poems", "Vimal stories", "Hindi literary archive"],
    pageType: "collection",
    collectionPaths: ["/hindi/vimal/collection"],
  },
  {
    path: "/novels",
    title: "Novels by Dev Udainiya — Beyond the Line and अपरिभाषित (Aparibhashit)",
    description:
      "Beyond the Line: The First Step — a literary science fiction novel — and अपरिभाषित (Aparibhashit), a Hindi novel seeking a publisher, both by Dev Udainiya. Read demo chapters and join the waiting list.",
    priority: 0.6,
    changefreq: "monthly",
    language: "en",
    keywords: ["Beyond the Line", "अपरिभाषित", "Aparibhashit", "Hindi novel", "science fiction novel", "Dev Udainiya novel"],
    pageType: "page",
  },
  {
    path: "/contact",
    title: "Contact — Dev Udainiya",
    description: "Get in touch with Dev Udainiya for collaborations, literary discussions, or web development work.",
    priority: 0.4,
    changefreq: "yearly",
    language: "en",
    keywords: ["contact Dev Udainiya", "hire a developer", "writer contact"],
    pageType: "page",
  },
];
