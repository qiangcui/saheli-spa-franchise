import { NavItem, FAQItem, TeamMember, StatItem } from './types';

export const NAVIGATION: NavItem[] = [
  { label: 'Home', path: '/' },
  { label: 'Brand Story', path: '/brand' },
  { 
    label: 'Franchise Opportunity', 
    path: '/franchise',
    subItems: [
      { label: 'Overview', path: '/franchise' },
      { label: 'Investment', path: '/franchise/investment' },
      { label: 'Support', path: '/franchise/support' },
    ]
  },
  { label: 'Our Team', path: '/team' },
  { label: 'FAQs', path: '/faq' },
  { label: 'Contact', path: '/contact' },
];

export const FAQs: FAQItem[] = [
  {
    question: "Do I need beauty industry experience to own a Saheli Spa?",
    answer: "Not necessarily. While experience in the beauty or wellness sector is a plus, we look for partners with strong business acumen, leadership skills, and a passion for customer service. Our comprehensive training program covers the technical aspects."
  },
  {
    question: "What is the typical size of a Saheli Spa location?",
    answer: "Our studios typically range from 900 to 1,500 square feet. This efficient footprint allows for lower overhead while maximizing revenue per square foot through our optimized service stations."
  },
  {
    question: "How long does it take to open a franchise?",
    answer: "On average, it takes between 6 to 9 months from signing the franchise agreement to your grand opening. This timeline includes site selection, lease negotiation, construction, training, and marketing setup."
  },
  {
    question: "What makes Saheli Spa different from other threading salons?",
    answer: "We elevate the traditional threading experience into a luxury spa ritual. Our proprietary techniques, high-end ambiance, strict hygiene standards, and diversified service menu (including henna, tinting, and facials) set us apart in the market."
  },
  {
    question: "Is financing available?",
    answer: "We do not offer direct financing, but we have established relationships with third-party lenders who are familiar with our business model and can assist qualified candidates with funding."
  }
];

export const TEAM: TeamMember[] = [
  {
    name: "Gita Bhandari",
    role: "Founder & CEO",
    bio: "Saheli Spa began as a passion project for Gita Bhandari, whose artistic talent and ambition as an eyebrow artist inspired her to create a business that allowed her to take control of her career and life. Established in Denver, Colorado.",
    image: "https://picsum.photos/seed/gita/400/500"
  },
  {
    name: "Elena Ross",
    role: "Director of Operations",
    bio: "Elena brings a wealth of franchise experience, ensuring that every Saheli Spa location operates at peak efficiency while maintaining our high standards of guest care.",
    image: "https://picsum.photos/seed/founder2/400/500"
  },
  {
    name: "Marcus Thorne",
    role: "Head of Training",
    bio: "Marcus oversees our rigorous training academy, ensuring every technician and franchise partner is equipped with the skills needed to succeed from day one.",
    image: "https://picsum.photos/seed/founder3/400/500"
  }
];

export const STATS: StatItem[] = [
  { value: "$122.9B", label: "Proj. Market Revenue 2025" },
  { value: "2.7%", label: "Expected Annual Growth" },
  { value: "5+", label: "Thriving Locations" },
  { value: "98%", label: "Customer Satisfaction" },
];