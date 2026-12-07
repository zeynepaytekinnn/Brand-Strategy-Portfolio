export type ProjectCategory = 'all' | 'editorial' | 'ventures' | 'strategy';

export interface ProjectItem {
  id: string;
  category: Exclude<ProjectCategory, 'all'>;
  categoryLabel: string;
  organization: string;
  title: string;
  subtitle: string;
  year: string;
  discipline: string;
  accentVariant: 'primary' | 'secondary' | 'tertiary';
  imageUrl: string;
  imageAlt: string;
  fallbackTag: string;
  summary: string;
  highlights: string[];
  deliverables: { label: string; value: string }[];
}

export interface ExperienceItem {
  role: string;
  period: string;
  description: string;
}

export interface EducationItem {
  institution: string;
  period?: string;
  program: string;
}

export interface LanguageItem {
  language: string;
  proficiency: string;
}

export const PORTFOLIO_PROFILE = {
  name: 'ZEYNEP AYTEKIN',
  displayName: 'Zeynep Aytekin',
  locationLine: 'Paris · Istanbul · 2026',
  kicker: 'Paris · Istanbul · Strategic Marketing & Editorial',
  headline: 'The Art of Luxury Storytelling & Strategy',
  bio: 'MSc Strategic Marketing & Communication candidate at EFAP Paris and Advertising graduate from Istanbul Bilgi University. Bridging fashion journalism at Marie Claire Türkiye with consumer-insight planning at MullenLowe Istanbul and circular fashion venture ROTATE.',
  heroImage: '/assets/hero-editorial.png',
  heroImageAlt: 'Editorial crimson velvet beauty campaign visual',
  heroCaptionLeft: 'Curated Archive',
  heroCaptionRight: '2025 — 2026',
  email: 'cestzaytek@gmail.com',
  phone: '+33 7 44 81 48 43',
} as const;

export const DISCIPLINE_RIBBON = [
  'Fashion Journalism',
  'Luxury Brand Strategy',
  'Circular Fashion Ventures',
  'Consumer Insight Planning',
  'Editorial Curation',
] as const;

export const PROJECT_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'All Work' },
  { id: 'editorial', label: 'Editorial' },
  { id: 'ventures', label: 'ROTATE' },
  { id: 'strategy', label: 'Strategy' },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: 'marie-claire-turkiye',
    category: 'editorial',
    categoryLabel: 'Editorial',
    organization: 'Marie Claire Türkiye',
    title: 'Published Beauty & Fashion Features',
    subtitle: 'June 2025 · 7 Published Spreads',
    year: '2025',
    discipline: 'Editorial Print',
    accentVariant: 'primary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrBInikzwLGpFjMbqJ0_Pk19Glc--Tx1GB3f83IHXQcTqfLcVifrdo71Uq1InxK__4BgFdB3CEDtqIyF0BNjMGmyRxbzjiRpLbOsaSmbTeplYbJZtt5gVkGnSTDR4XmIO3SHtOWrqFI7fJtEgffnmKntBqD7QQCUAJmocmtwLYOFw7PhJgWL6ujBmYJdIHjy7SFDLxEb2qioqxY1FWgdN66QJhCt8kZtihwwmKflV1MoeLQVYszUq19BNpGf',
    imageAlt: 'Crimson luxury lipstick editorial aesthetic for Marie Claire Türkiye',
    fallbackTag: 'Marie Claire Türkiye · Print Edition',
    summary:
      'Authored advertorial articles for monthly product bulletin pages and curated visual content for luxury beauty spreads.',
    highlights: [
      'Authored advertorial articles tailored for monthly product bulletin pages across beauty and fashion.',
      'Organized and curated visual assets to align product storytelling with Marie Claire Türkiye print layouts.',
      'Delivered seven published print spreads balancing brand voice with editorial aesthetics.',
    ],
    deliverables: [
      { label: 'Publication', value: 'Marie Claire Türkiye' },
      { label: 'Volume', value: '7 Published Spreads' },
      { label: 'Format', value: 'Editorial Print & Advertorials' },
      { label: 'Date', value: 'June 2025' },
    ],
  },
  {
    id: 'rotate-venture',
    category: 'ventures',
    categoryLabel: 'ROTATE',
    organization: 'Venture Concept · ROTATE',
    title: 'Access Over Ownership: Fashion Subscription',
    subtitle: '2026 · 19-Slide Business Deck',
    year: '2026',
    discipline: 'Circular Fashion',
    accentVariant: 'secondary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrCQas2UMNfWi5HGK8jYCs92JxNCcDI_FdI19l6PaOIysxunWjlO5r2K7GWVd_1aD832dzID7pH45WERYftr-yhYPEapdKKkw47-kfQXt7D9D2T7oTj6GwMEnbFiPUmvQazPd0TZToIvBXkb57L60IXLJPqBqNjGCFGvP-QfXQvT3emxw_3pZXmvujIrglvJcRlEBOGjwiwoBphrEdmhOV40MAHj-oAPTnjR5qhx34xhIKBzFTJ-Crq3v87z',
    imageAlt: 'Pearl silk drapery representing ROTATE luxury wardrobe rotation',
    fallbackTag: 'ROTATE · Venture Concept',
    summary:
      'Monthly curated outfit subscription combining AI and human stylists across White, Silver, and Gold tiers as a sustainable alternative to fast fashion.',
    highlights: [
      'Designed an access-over-ownership wardrobe rotation model positioned as a refined alternative to fast fashion.',
      'Structured three distinct membership tiers—White, Silver, and Gold—scaling curation depth and wardrobe access.',
      'Paired algorithmic personalization with human stylist direction in a comprehensive 19-slide venture deck.',
    ],
    deliverables: [
      { label: 'Venture Name', value: 'ROTATE' },
      { label: 'Architecture', value: 'White · Silver · Gold Tiers' },
      { label: 'Artifact', value: '19-Slide Business Deck' },
      { label: 'Year', value: '2026' },
    ],
  },
  {
    id: 'mullenlowe-istanbul',
    category: 'strategy',
    categoryLabel: 'Strategy',
    organization: 'MullenLowe Istanbul',
    title: 'Strategic Planning & Trend Bulletins',
    subtitle: 'July – September 2025 · Agency Internship',
    year: '2025',
    discipline: 'Brand Strategy',
    accentVariant: 'tertiary',
    imageUrl:
      'https://lh3.googleusercontent.com/aida/ALJJyrDoDqld8ziaSSkMzVfg4Rsgmrt2BWHHXuNN0xH2i3xx0y0yCOiUlWYdQXq6_vjXq3QztAjJZIsZ_svUX_u1fuWnKM0FwOnqmzgDmYQbj75UlHOtM6f8fouAxrweEx27uYrw4bqYaq8fPDQEu3MnuKU59T-WjY0HsYTm64QBBX3jhk2XggOK-9IdfaabNiIvYKPV1GUgfS9PVYLI0OD1dtOtmdeS_FVGQACPazwOI7Ylpk4wtONoAM3JEA',
    imageAlt: 'Soft peony botanicals representing MullenLowe strategic planning',
    fallbackTag: 'MullenLowe Istanbul · Brand Strategy',
    summary:
      'Developed consumer insights, competitive analyses, campaign briefs, and weekly industry trend bulletins for active agency accounts.',
    highlights: [
      'Synthesized consumer insights and competitive landscape analyses to inform creative campaign briefs.',
      'Authored structured research reports supporting active client accounts at MullenLowe Istanbul.',
      'Produced weekly industry trend bulletins tracking shifting cultural and luxury-market signals.',
    ],
    deliverables: [
      { label: 'Agency', value: 'MullenLowe Istanbul' },
      { label: 'Role', value: 'Strategic Planning Intern' },
      { label: 'Outputs', value: 'Briefs, Research & Bulletins' },
      { label: 'Period', value: 'Jul – Sep 2025' },
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    role: 'Strategic Planning Intern — MullenLowe Istanbul',
    period: 'Jul – Sep 2025',
    description:
      'Consumer insights, competitive analyses, campaign briefs, research reports, and weekly industry trend bulletins.',
  },
  {
    role: 'Editorial Contributor — Marie Claire Türkiye',
    period: 'Jun 2025',
    description:
      'Authored advertorial articles for monthly product bulletin pages and organized visual content for print spreads.',
  },
  {
    role: 'Online English Tutor',
    period: 'Jul – Sep 2025',
    description:
      'Private and group virtual English instruction tailored to individual beginner-level learning goals.',
  },
  {
    role: 'Front Office Agent — Çırağan Palace Kempinski Istanbul',
    period: 'Jun – Sep 2021',
    description:
      'Luxury hospitality guest relations, check-in/check-out operations, and Business Center administrative support.',
  },
];

export const EDUCATION: EducationItem[] = [
  {
    institution: 'EFAP Paris',
    program: 'MSc in Strategic Marketing & Communication',
  },
  {
    institution: 'Istanbul Bilgi University',
    period: '2022–2026',
    program: 'Bachelor in Advertising · Faculty of Communication',
  },
  {
    institution: 'Lycée Français Saint Joseph',
    period: '2017–2022',
    program: 'Istanbul, Türkiye',
  },
];

export const LANGUAGES: LanguageItem[] = [
  { language: 'English', proficiency: 'Native' },
  { language: 'Turkish', proficiency: 'Native' },
  { language: 'French', proficiency: 'Advanced' },
];
