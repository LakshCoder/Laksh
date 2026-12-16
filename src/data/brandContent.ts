export interface NavItem {
  id: string;
  label: string;
  href: string;
}

export interface PhilosophyPillar {
  index: string;
  title: string;
  description: string;
}

export interface ProductElement {
  id: string;
  label: string;
  title: string;
  summary: string;
  materials: string[];
  conceptNote: string;
}

export interface CraftValue {
  index: string;
  title: string;
  detail: string;
}

export interface PaletteSwatch {
  name: string;
  hex: string;
  role: string;
  usage: string;
  textDark?: boolean;
}

export interface LegalDocument {
  id: 'privacy' | 'terms' | 'legal';
  title: string;
  subtitle: string;
  sections: {
    heading: string;
    body: string;
  }[];
}

export const BRAND_IMAGES = {
  hero: '/src/assets/images/hero_velor_bottle_filled_1797390819348.jpg',
  collection: '/src/assets/images/velor_collection_box_filled_1797390821178.jpg',
  craftsmanship: '/src/assets/images/velor_craftsmanship_filled_1797390822702.jpg',
  lounge: '/src/assets/images/velor_lounge_bar_filled_1797390822180.jpg',
} as const;

export const NAV_LINKS: NavItem[] = [
  { id: 'our-story', label: 'Our Story', href: '/#our-story' },
  { id: 'our-vodka', label: 'Our Vodka', href: '/#our-vodka' },
  { id: 'craftsmanship', label: 'Craftsmanship', href: '/#craftsmanship' },
  { id: 'our-identity', label: 'Our Identity', href: '/#our-identity' },
  { id: 'blog', label: 'Blog', href: '/blog' },
];

export const PHILOSOPHY_PILLARS: PhilosophyPillar[] = [
  {
    index: '01.',
    title: 'Architectural Restraint',
    description:
      'Every surface is pared back to essential form. Generous negative space, quiet proportions, and fine gold hairlines allow the glass silhouette to command attention without visual noise.',
  },
  {
    index: '02.',
    title: 'Material Contrast',
    description:
      'The visual language pairs heavy clear crystal glass with matte obsidian board and brushed champagne-gold hardware—balancing cool clarity against warm metallic precision.',
  },
  {
    index: '03.',
    title: 'Conceptual Integrity',
    description:
      'Developed strictly as an academic branding and packaging study, VÉLOR demonstrates cohesive luxury visual direction without fabricating heritage claims or commercial availability.',
  },
];

export const PRODUCT_ELEMENTS: ProductElement[] = [
  {
    id: 'bottle',
    label: 'Crystal Vessel',
    title: 'Faceted Crystal-Glass Silhouette',
    summary:
      'Conceived with unmistakable full-size spirits-bottle proportions: a broad, weighted base, straight architectural facets, defined shoulders, and a clear neck leading to the closure.',
    materials: [
      'Heavy clear crystal-glass vessel study',
      'Vertical structural facets for light refraction',
      'Full-scale spirits silhouette (illustrative format only)',
    ],
    conceptNote:
      'Illustrative packaging concept. Volume, ABV, origin, and liquid specifications are intentionally omitted.',
  },
  {
    id: 'closure',
    label: 'Gold Closure',
    title: 'Brushed Champagne-Gold Spirits Stopper',
    summary:
      'A conventional bar-top spirits stopper finished in brushed champagne gold, anchored by a matte-black tamper-evident neck band with a fine metallic hairline.',
    materials: [
      'Brushed #C5A46D champagne-gold cap finish',
      'Matte-black tamper-evident neck collar',
      'Purpose-built beverage closure proportions',
    ],
    conceptNote:
      'Visual hardware direction for academic presentation; no physical manufacturing claim is implied.',
  },
  {
    id: 'label',
    label: 'Front Label',
    title: 'Minimal Black & Gold Spirits Label',
    summary:
      'Positioned with classic spirits-label geometry across the upper-mid torso, combining tactile matte-black stock with the V monogram, VÉLOR serif wordmark, and PREMIUM VODKA descriptor.',
    materials: [
      'Uncoated matte-black label stock concept',
      'Champagne-gold serif typography & V monogram',
      'Fine perimeter gold rule framing',
    ],
    conceptNote:
      'Placeholder label layout; regulatory markings would replace illustrative text prior to any real-world use.',
  },
  {
    id: 'box',
    label: 'Presentation Box',
    title: 'Matte-Black Rigid Presentation Box',
    summary:
      'An upright architectural presentation case engineered visually to frame the faceted bottle within a dark velvet-toned interior, finished outside with an embossed champagne-gold V monogram.',
    materials: [
      'Matte-black rigid outer board concept',
      'Recessed structural cradle interior',
      'Champagne-gold foil V monogram mark',
    ],
    conceptNote:
      'Conceptual gift and display packaging study created solely for portfolio and academic evaluation.',
  },
];

export const CRAFT_VALUES: CraftValue[] = [
  {
    index: '01.',
    title: 'Form Before Ornament',
    detail:
      'Every contour on the VÉLOR bottle serves structural balance—from the weighted base to the bevelled shoulders—ensuring the object reads immediately as a classic spirits vessel.',
  },
  {
    index: '02.',
    title: 'Tactile Surface Hierarchy',
    detail:
      'Rather than relying on complex graphics, the design builds depth through finish contrast: high-clarity glass planes, soft matte paper stock, and satin-brushed metallic accents.',
  },
  {
    index: '03.',
    title: 'Cohesive Touchpoints',
    detail:
      'From the neck collar hairline to the presentation box interior and digital editorial grid, each touchpoint applies the same disciplined 60–30–10 balance of obsidian, charcoal, and gold.',
  },
  {
    index: '04.',
    title: 'Transparent Academic Scope',
    detail:
      'As a student branding project, VÉLOR focuses exclusively on visual design, packaging architecture, and digital storytelling—making zero unverified claims about distillation, sourcing, or production.',
  },
];

export const PALETTE_SWATCHES: PaletteSwatch[] = [
  {
    name: 'Obsidian Black',
    hex: '#090909',
    role: 'Primary Canvas',
    usage: 'Dominant dark-luxury backdrop establishing depth, calm, and high contrast for photography and serif typography.',
  },
  {
    name: 'Champagne Gold',
    hex: '#C5A46D',
    role: 'Signature Accent',
    usage: 'Reserved with restraint for the VÉLOR wordmark, V monogram, fine hairline dividers, and primary actions.',
    textDark: true,
  },
  {
    name: 'Warm Ivory',
    hex: '#E8E4DC',
    role: 'Primary Ink',
    usage: 'High-legibility neutral tone for editorial headlines, body copy, and accessible dark-mode reading.',
    textDark: true,
  },
  {
    name: 'Charcoal',
    hex: '#383838',
    role: 'Structural Border',
    usage: 'Subtle architectural grid rules, input borders, and low-glare surface separation.',
  },
];

export const LEGAL_DOCUMENTS: Record<'privacy' | 'terms' | 'legal', LegalDocument> = {
  privacy: {
    id: 'privacy',
    title: 'Privacy Policy',
    subtitle: 'Placeholder Notice · Fictional Student Concept',
    sections: [
      {
        heading: '1. Scope of This Demonstration Website',
        body: 'This website presents VÉLOR, a fictional, non-commercial student branding and digital business concept. No commercial operations, online retail, user accounts, or analytics tracking cookies are active on this demonstration site.',
      },
      {
        heading: '2. Enquiry Form Behaviour',
        body: 'The enquiry form provided in the Contact section operates solely as a client-side front-end demonstration. Entries typed into the Name, Email, Subject, and Message fields are validated in your browser to demonstrate form interaction and are not transmitted to a server, stored in a database, or delivered by email.',
      },
      {
        heading: '3. Future Production Review',
        body: 'If this concept were ever adapted into a live public or commercial service, a jurisdiction-compliant privacy policy detailing data controllers, lawful bases, retention schedules, and user rights would need to be drafted and reviewed by qualified legal counsel.',
      },
    ],
  },
  terms: {
    id: 'terms',
    title: 'Terms and Conditions',
    subtitle: 'Placeholder Notice · Informational Concept Only',
    sections: [
      {
        heading: '1. Non-Commercial Academic Purpose',
        body: 'All visual assets, brand guidelines, bottle concepts, and editorial copy on this site belong to a fictional student design project named VÉLOR. Nothing on this website constitutes an offer to sell, supply, distribute, or advertise any real alcoholic beverage.',
      },
      {
        heading: '2. Absence of E-Commerce & Product Claims',
        body: 'This site contains no purchasing, checkout, payment processing, delivery, or retailer referral functionality. No claims regarding alcohol by volume (ABV), ingredients, geographic origin, manufacturing methods, health effects, or awards are made or implied.',
      },
      {
        heading: '3. Target Audience & Content Standards',
        body: 'The conceptual brand identity is designed hypothetically for legal-age adult design and hospitality audiences (25–40) and avoids imagery or messaging directed toward minors.',
      },
    ],
  },
  legal: {
    id: 'legal',
    title: 'Legal Notice',
    subtitle: 'Regulatory & Compliance Disclaimer Placeholder',
    sections: [
      {
        heading: '1. Fictional Brand Status',
        body: 'VÉLOR is an entirely fictional vodka brand concept created for educational and portfolio demonstration. No physical beverage exists under this name, and this website does not establish that alcohol-related publication or promotion is legally permitted in any jurisdiction.',
      },
      {
        heading: '2. Jurisdiction & India-Specific Compliance Note',
        body: 'Alcohol advertising, surrogate marketing restrictions, and state excise regulations vary strictly across jurisdictions, including individual Indian states where direct or indirect promotion of spirits may be prohibited. Any real-world publication, promotional campaign, or commercial deployment must undergo formal review by qualified legal and regulatory compliance advisers for the applicable jurisdiction.',
      },
      {
        heading: '3. Placeholder Specifications',
        body: 'All bottle dimensions, packaging finishes, and presentation formats described on this website are illustrative design placeholders only and must not be interpreted as verified commercial or technical specifications.',
      },
    ],
  },
};
