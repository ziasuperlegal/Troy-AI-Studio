export const SITE_INFO = {
  brandName: "Troy's What Up Dog",
  ownerName: 'Troy Alwood',
  ownerRole: 'Owner & Lead Groomer',
  serviceArea: 'Scottsdale & Phoenix, AZ',
  serviceAreaBadge: 'Scottsdale & Phoenix Metro',
  phoneDisplay: '(928) 232-3034',
  phoneIntlDisplay: '+1 (928) 232-3034',
  phoneHref: 'tel:+19282323034',
  email: 'troy@troyswhatupdog.com',
  websiteUrl: 'https://www.troyswhatupdog.com',
  instagramUrl: 'https://www.instagram.com/troyswhatupdog',
  facebookUrl: 'https://www.facebook.com/troyswhatupdog/',
  logoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrAP_-BHBxGrTnR03YjvTSBHIZCn7URrYu33FQGRUDDLL6MqJeVkNcZehUgzIHDKo6YjVz_WDID28eSLPE6Qw6PY8C7FuvrWhxy9bJzJgjzVop7wqAnRRHLcQCaVJS_OdN-p_IllEZOiLNnPaNz7_bmX12frr-Y0WQ_mg6q4Olj2lyJCMKMJnmQi2wAqeVpLkSjIdDlrWXI1JrPXJzNzlhHfw5d_N-8n_BUlhazrh2SgThUJvBt0GW23i5dV',
  heroPhotoUrl:
    'https://lh3.googleusercontent.com/aida/ALJJyrA1fIWZjbwQ1fnBWFNZZ2z0xxk30nGo01c1lWHBJQwXkIvUkmdVv3Oz1XyfrJteDimgC7FeCwYYzf0wU_oVtzeJXp4c6JEX5n5YMBs74qYQgZLKm8TVNn2lahShBXBWwOgup8deuBDDt1_7xBFkjdLsRlMHSba3xV-JeLrIgeoOkuOW83zy9UOaOcR4Wjwy1Knu_RhTdTBhOvZ0EWb0yI_58jvRiLo6g_f4Ckin9F1Qu04iHOgrodgWitE',
} as const;

export const NAV_ITEMS = [
  { href: '/', label: 'Home', mobileLabel: 'Home' },
  { href: '/about', label: 'About Troy', mobileLabel: 'About Troy' },
  { href: '/services', label: 'Services', mobileLabel: 'Services & Pricing' },
  { href: '/my-work', label: 'My Work', mobileLabel: 'My Work' },
] as const;

export type ServiceCategory = 'grooming' | 'training';

export interface ServiceItem {
  slug: string;
  category: ServiceCategory;
  badgeLabel: string;
  badgeTone: 'aqua' | 'sunshine' | 'coral';
  borderClass: string;
  title: string;
  whoItsFor: string;
  ctaLabel: string;
  selectLabel: string;
}

export const SERVICES: ServiceItem[] = [
  {
    slug: 'baths',
    category: 'grooming',
    badgeLabel: 'Grooming',
    badgeTone: 'aqua',
    borderClass: 'border-playful-aqua',
    title: 'Warm Baths',
    whoItsFor:
      'Dogs needing a thorough wash, gentle blow-dry, brush-out, and ear cleaning without salon noise.',
    ctaLabel: 'Request a Bath',
    selectLabel: 'Mobile Grooming — Warm Bath & Brush',
  },
  {
    slug: 'nail-trims',
    category: 'grooming',
    badgeLabel: 'Grooming',
    badgeTone: 'aqua',
    borderClass: 'border-playful-aqua',
    title: 'Nail Trims',
    whoItsFor:
      'Dogs who get nervous at clinics or need quick, patient paw and nail upkeep right at your curb.',
    ctaLabel: 'Request Nail Trim',
    selectLabel: 'Mobile Grooming — Nail Trim',
  },
  {
    slug: 'haircuts',
    category: 'grooming',
    badgeLabel: 'Grooming',
    badgeTone: 'aqua',
    borderClass: 'border-playful-aqua',
    title: 'Haircuts & Styling',
    whoItsFor:
      'Breeds needing full-body trims, tidy-ups, or desert-friendly comfort cuts tailored to coat type.',
    ctaLabel: 'Request a Haircut',
    selectLabel: 'Mobile Grooming — Haircut & Styling',
  },
  {
    slug: 'obedience-training',
    category: 'training',
    badgeLabel: 'Training',
    badgeTone: 'sunshine',
    borderClass: 'border-sunshine-yellow',
    title: 'Obedience Training',
    whoItsFor:
      'Puppies and adult dogs building everyday reliability with sit, stay, recall, and calm leash walking.',
    ctaLabel: 'Request Obedience Training',
    selectLabel: 'Dog Training — Obedience Training',
  },
  {
    slug: 'behavior-modification',
    category: 'training',
    badgeLabel: 'Inquiry First',
    badgeTone: 'coral',
    borderClass: 'border-bubblegum-coral',
    title: 'Behavior Modification',
    whoItsFor:
      'Dogs working through reactivity, fear, or specific habits. Starts with an inquiry so Troy can assess fit.',
    ctaLabel: 'Inquire About Behavior Fit',
    selectLabel: 'Dog Training — Behavior Modification Inquiry',
  },
  {
    slug: 'trick-training',
    category: 'training',
    badgeLabel: 'Training',
    badgeTone: 'sunshine',
    borderClass: 'border-sunshine-yellow',
    title: 'Trick Training',
    whoItsFor:
      'Curious dogs and owners who want fun mental enrichment, sharper focus, and playful new skills.',
    ctaLabel: 'Request Trick Training',
    selectLabel: 'Dog Training — Trick Training',
  },
  {
    slug: 'advanced-training',
    category: 'training',
    badgeLabel: 'Training',
    badgeTone: 'sunshine',
    borderClass: 'border-sunshine-yellow',
    title: 'Advanced Training',
    whoItsFor:
      'Dogs with solid basics who are ready for higher-distraction proofing and off-leash reliability.',
    ctaLabel: 'Request Advanced Training',
    selectLabel: 'Dog Training — Advanced Training',
  },
];

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'Which areas do you cover?',
    answer:
      'Troy serves Scottsdale and the Phoenix, Arizona metro area. Share your ZIP code when you call or send a request so he can confirm route availability in your neighborhood.',
    defaultOpen: true,
  },
  {
    question: 'Is submitting a request a confirmed booking?',
    answer:
      'No—sending a request starts the conversation. Troy will follow up directly by phone or email to confirm fit, share an estimate, and lock in an appointment time.',
  },
  {
    question: 'What information should I share about my dog?',
    answer:
      'Let Troy know your dog’s name, breed or approximate size, which grooming or training service you need, and any coat, handling, or behavior notes that help him plan a calm visit.',
  },
];

export interface GalleryItem {
  id: string;
  title: string;
  category: ServiceCategory;
  categoryLabel: string;
  location: string;
  serviceSlug: string;
  imageSrc: string;
  alt: string;
  caption: string;
  objectPosition?: string;
}

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'curbside-crew',
    title: 'Curbside Van & Pack',
    category: 'grooming',
    categoryLabel: 'Grooming',
    location: 'Scottsdale, AZ',
    serviceSlug: 'haircuts',
    imageSrc: SITE_INFO.heroPhotoUrl,
    alt: 'Troy kneeling beside his mobile grooming van with five happy dogs in Scottsdale',
    caption:
      'One-on-one mobile grooming parked right outside family homes across Scottsdale and Phoenix—calm, familiar surroundings from drop-off to towel-off.',
    objectPosition: 'object-top',
  },
  {
    id: 'golden-bath',
    title: 'Golden Retriever Warm Bath',
    category: 'grooming',
    categoryLabel: 'Grooming',
    location: 'Scottsdale, AZ',
    serviceSlug: 'baths',
    imageSrc: '/images/work-golden-bath.jpg',
    alt: 'Freshly bathed golden retriever wrapped in a clean teal towel on a sunlit Scottsdale patio',
    caption:
      'Full warm bath, gentle conditioning rinse, thorough brush-out, and a fresh towel finish without stressful salon dryers or crate waits.',
    objectPosition: 'object-center',
  },
  {
    id: 'aussie-trim',
    title: 'Australian Shepherd Comfort Trim',
    category: 'grooming',
    categoryLabel: 'Grooming',
    location: 'Phoenix, AZ',
    serviceSlug: 'haircuts',
    imageSrc: '/images/work-aussie-trim.jpg',
    alt: 'Freshly groomed Australian Shepherd sitting calmly on a sunlit paver driveway in Phoenix',
    caption:
      'De-shedding, sanitary tidy, feathering trim, and paw pad cleanup designed to keep double coats breezy in the Arizona sun.',
    objectPosition: 'object-center',
  },
  {
    id: 'poodle-style',
    title: 'Miniature Poodle Teddy Cut',
    category: 'grooming',
    categoryLabel: 'Grooming',
    location: 'Paradise Valley, AZ',
    serviceSlug: 'haircuts',
    imageSrc: '/images/work-poodle-style.jpg',
    alt: 'Freshly styled apricot miniature poodle with a neat rounded haircut sitting calmly indoors',
    caption:
      'Scissored rounded teddy-bear styling, clean eyes and ears, and patient table pacing for a relaxed, even finish.',
    objectPosition: 'object-center',
  },
  {
    id: 'leash-training',
    title: 'Loose-Leash & Sit Focus',
    category: 'training',
    categoryLabel: 'Training',
    location: 'Scottsdale, AZ',
    serviceSlug: 'obedience-training',
    imageSrc: '/images/work-leash-training.jpg',
    alt: 'Calm brown mixed-breed dog sitting obediently on a slack leather leash on a sunny Scottsdale sidewalk',
    caption:
      'Neighborhood obedience practice focused on slack-leash walking, automatic sits at curbs, and steady attention around everyday distractions.',
    objectPosition: 'object-center',
  },
];

export interface AppointmentRequest {
  id: string;
  referenceCode: string;
  name: string;
  contact: string;
  zip: string;
  service: string;
  serviceLabel: string;
  dog: string;
  notes: string;
  createdAt: string;
}

export function getServiceLabelBySlug(slug: string): string {
  return SERVICES.find((s) => s.slug === slug)?.selectLabel ?? slug;
}

export function validateAppointmentInput(data: {
  name?: string;
  contact?: string;
  zip?: string;
  service?: string;
  dog?: string;
}) {
  const errors: Record<string, string> = {};
  if (!data.name || data.name.trim().length === 0) {
    errors.name = 'Please enter your name so Troy knows who to ask for.';
  }
  if (!data.contact || data.contact.trim().length <= 4) {
    errors.contact = 'Please enter a phone number or email address.';
  }
  if (!data.zip || !/^\d{5}$/.test(data.zip.trim())) {
    errors.zip = 'Enter a 5-digit Scottsdale or Phoenix ZIP code.';
  }
  if (!data.service || data.service.trim().length === 0) {
    errors.service = 'Please pick a grooming or training service.';
  }
  if (!data.dog || data.dog.trim().length === 0) {
    errors.dog = 'Please share your dog’s name and breed or approximate size.';
  }
  return errors;
}
