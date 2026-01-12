export interface NavItem {
  label: string;
  path: string;
  subItems?: NavItem[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface TeamMember {
  name: string;
  role: string;
  bio: string;
  image: string;
}

export interface StatItem {
  value: string;
  label: string;
}
