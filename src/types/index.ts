export interface StatItem {
  value: string;
  label: string;
  sublabel: string;
}

export interface InstitutionItem {
  title: string;
  description: string;
  image: string;
  alt: string;
  actionText: string;
  actionHref: string;
}

export interface CommunityPersona {
  title: string;
  tagline: string;
  image: string;
  className: string;
}

export interface FaqItem {
  question: string;
  answer: string;
  defaultOpen?: boolean;
}
