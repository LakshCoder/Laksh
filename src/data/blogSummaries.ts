export interface ArticleImage {
  src: string;
  alt: string;
  caption: string;
}

export interface BlogArticleSummary {
  slug: string;
  urlPath: string;
  title: string;
  seoTitle: string;
  metaDescription: string;
  category: string;
  readingTime: string;
  publishedLabel: string;
  excerpt: string;
  heroImage: ArticleImage;
}

export const BLOG_IMAGES = {
  vodkaProduction: '/src/assets/images/blog_vodka_production_1797388942992.jpg',
  vodkaVsGin: '/src/assets/images/blog_vodka_vs_gin_1797388942468.jpg',
  vodkaCocktails: '/src/assets/images/blog_vodka_cocktails_1797388944336.jpg',
} as const;

export const BLOG_SUMMARIES: BlogArticleSummary[] = [
  {
    slug: 'what-is-vodka',
    urlPath: '/blog/what-is-vodka',
    title: 'What Is Vodka Made From? Ingredients and Production Process.',
    seoTitle:
      'What Is Vodka Made From? Ingredients & Production | VÉLOR Premium Vodka',
    metaDescription:
      'Discover what is vodka made from, exploring winter grains, pure water, fermentation, column distillation, and charcoal filtration behind premium vodka craft.',
    category: 'Distillation & Craft',
    readingTime: '7 min read',
    publishedLabel: 'Editorial Guide',
    excerpt:
      'From winter grains and spring water to multi-stage rectification and charcoal polishing, discover what vodka is made from and how raw agricultural starch becomes a refined spirit.',
    heroImage: {
      src: BLOG_IMAGES.vodkaProduction,
      alt: 'Golden winter wheat stalks and grain kernels resting on dark slate beside a hammered copper pot still neck and a cut crystal glass of clear premium vodka spirit',
      caption:
        'Raw agricultural grain, copper distillation surfaces, and crystal-clear spirit illustrate the three foundational pillars of classic vodka production.',
    },
  },
  {
    slug: 'vodka-vs-gin',
    urlPath: '/blog/vodka-vs-gin',
    title: 'Difference Between Vodka and Gin: Key Facts Explained.',
    seoTitle:
      'Difference Between Vodka and Gin Explained | VÉLOR Premium Vodka',
    metaDescription:
      'Learn the key difference between vodka and gin, comparing neutral distillation, juniper botanicals, flavour profiles, glassware, and cocktails in India.',
    category: 'Spirits Comparison',
    readingTime: '7 min read',
    publishedLabel: 'Editorial Guide',
    excerpt:
      'Both spirits begin with a neutral agricultural base, yet the difference between vodka and gin lies in botanical infusion, distillation craft, and glass-side versatility.',
    heroImage: {
      src: BLOG_IMAGES.vodkaVsGin,
      alt: 'Cut crystal vodka tasting glass alongside a crystal coupe bowl holding blue-black juniper berries, citrus peel curls, star anise, cardamom pods, and coriander seeds on dark stone',
      caption:
        'A visual contrast between vodka’s uncluttered crystal purity and gin’s aromatic spectrum of juniper berries, citrus peels, and warm spices.',
    },
  },
  {
    slug: 'vodka-cocktails',
    urlPath: '/blog/vodka-cocktails',
    title: 'Popular Vodka Cocktails: Classic Drinks and Responsible Serving.',
    seoTitle:
      'Popular Vodka Cocktails & Responsible Serving | VÉLOR Premium Vodka',
    metaDescription:
      'Explore popular vodka cocktails from the Vodka Martini and Moscow Mule to the Espresso Martini, plus clear ice craft, glassware, and responsible serving.',
    category: 'Mixology & Hospitality',
    readingTime: '8 min read',
    publishedLabel: 'Editorial Guide',
    excerpt:
      'Because premium vodka offers crisp structure without overpowering delicate mixers, it anchors popular vodka cocktails built on balance, ice discipline, and thoughtful hospitality.',
    heroImage: {
      src: BLOG_IMAGES.vodkaCocktails,
      alt: 'Tall faceted clear crystal vodka bottle with champagne-gold spirits bar-top cap beside a chilled stemmed coupe cocktail with lemon twist and a cut crystal highball glass over clear ice on a dark bar',
      caption:
        'Proper glassware, dense clear ice, and restrained citrus garnishes define modern vodka cocktail presentation.',
    },
  },
];
