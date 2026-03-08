import type { NavSection, NavItem } from './types';

export const mainNavigation: NavSection[] = [
  {
    label: 'Training',
    columns: [
      {
        heading: 'Training Categories',
        items: [
          { label: 'Soft Skills Training', href: '/soft-skills-training' },
          { label: 'Communication Skills', href: '/communication-skills-training' },
          { label: 'Leadership Training', href: '/leadership-training' },
          { label: 'Management Training', href: '/management-training' },
          { label: 'Presentation Skills', href: '/presentation-skills-training' },
          { label: 'Personal Development', href: '/personal-development-training' },
          { label: 'Project Management', href: '/project-management-training' },
          { label: 'Team Training', href: '/team-training' },
        ],
      },
      {
        heading: 'Specialist Training',
        items: [
          { label: 'Sales Training', href: '/sales-training' },
          { label: 'Sales Management', href: '/sales-management-training' },
          { label: 'Nudge Training', href: '/nudge-training' },
          { label: 'Executive Coaching', href: '/executive-coaching' },
          { label: 'Keynote Speaker', href: '/keynote-speaker' },
          { label: 'Consultancy Projects', href: '/consultancy-projects' },
          { label: 'Virtual Training', href: '/virtual-training' },
          { label: 'Open Training', href: '/open-training' },
        ],
      },
      {
        heading: 'Training Info',
        items: [
          { label: 'Bespoke Training', href: '/bespoke-training' },
          { label: 'Tailored Training', href: '/tailored-training' },
          { label: 'Training Fees', href: '/training-fees' },
          { label: 'Training Reviews', href: '/training-reviews' },
          { label: 'Video Learning', href: '/video-learning' },
          { label: 'Bite Size Learning', href: '/bite-size-learning' },
          { label: 'Asynchronous Training', href: '/asynchronous-training' },
          { label: 'Training Consultants', href: '/training-consultants' },
        ],
      },
    ],
  },
  {
    label: 'Sectors',
    columns: [
      {
        items: [
          { label: 'Market Sectors', href: '/market-sector-training' },
          { label: 'Care Sector', href: '/care-sector-training' },
          { label: 'Charities', href: '/charity' },
          { label: 'Financial Services', href: '/financial-services' },
          { label: 'General Business', href: '/general-business' },
          { label: 'Law Firms', href: '/law-firm-training' },
          { label: 'Local Government', href: '/local-government' },
          { label: 'Manufacturing', href: '/manufacturing' },
        ],
      },
      {
        items: [
          { label: 'Maritime', href: '/maritime' },
          { label: 'Media', href: '/media' },
          { label: 'Pharma / Biotech', href: '/pharma-biotech' },
          { label: 'Schools', href: '/schools' },
          { label: 'Technology', href: '/technology' },
          { label: 'Travel', href: '/travel' },
          { label: 'Universities', href: '/universities' },
          { label: 'Utilities', href: '/utilities' },
        ],
      },
    ],
  },
  {
    label: 'Case Studies',
    href: '/case-studies',
  },
  {
    label: 'About',
    columns: [
      {
        items: [
          { label: 'About ITD', href: '/about-itd' },
          { label: 'Blog', href: '/blog' },
          { label: 'FAQs', href: '/faqs' },
          { label: 'Training Reviews', href: '/training-reviews' },
          { label: 'Where We Train', href: '/where-have-itd-trained-in-the-world' },
          { label: 'Born Free', href: '/born-free' },
        ],
      },
    ],
  },
  {
    label: 'Contact',
    href: '/contact',
  },
];

export const footerNavigation = {
  company: {
    heading: 'ITD Limited',
    items: [
      { label: 'www.itd.com', href: '/' },
      { label: 'ITD Video Learning', href: 'https://video-learning.vhx.tv/' },
    ] as NavItem[],
  },
  training: {
    heading: 'Soft Skills Training',
    items: [
      { label: 'Communication Skills', href: '/communication-skills-training' },
      { label: 'Leadership Training', href: '/leadership-training' },
      { label: 'Management Training', href: '/management-training' },
      { label: 'Presentation Skills', href: '/presentation-skills-training' },
      { label: 'Sales Training', href: '/sales-training' },
      { label: 'Nudge Training', href: '/nudge-training' },
      { label: 'Project Management', href: '/project-management-training' },
      { label: 'Executive Coaching', href: '/executive-coaching' },
      { label: 'Virtual Training', href: '/virtual-training' },
      { label: 'Market Sectors', href: '/market-sector-training' },
    ] as NavItem[],
  },
  about: {
    heading: 'About ITD',
    items: [
      { label: 'About ITD', href: '/about-itd' },
      { label: 'Contact', href: '/contact' },
      { label: 'Blog', href: '/blog' },
      { label: 'FAQs', href: '/faqs' },
      { label: 'Training Fees', href: '/training-fees' },
      { label: 'Training Reviews', href: '/training-reviews' },
      { label: 'Case Studies', href: '/case-studies' },
      { label: 'Free Downloads', href: '/free-downloads' },
    ] as NavItem[],
  },
  legal: {
    heading: 'Policies',
    items: [
      { label: 'Equality & Diversity', href: '/equality-and-diversity-policy' },
      { label: 'Modern Slavery', href: '/modern-slavery-policy' },
      { label: 'Supplier Code of Conduct', href: '/supplier-code-of-conduct-compliance-policy' },
    ] as NavItem[],
  },
};
