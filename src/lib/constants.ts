import type { OrganizationSchemaData } from './types';

export const SITE_URL = 'https://www.itd.com';
export const SITE_NAME = 'ITD';
export const COMPANY_NAME = 'ITD Limited';
export const COMPANY_FULL_NAME = 'International Training and Development';
export const COMPANY_TAGLINE = 'Virtual & In-Person Soft Skills Training & Coaching Tailored to Your Needs';
export const COMPANY_DESCRIPTION = 'ITD delivers virtual and in-person soft skills training and coaching, tailored to your needs. Over 25 years of experience across 30+ countries.';

export const PHONE_FREEPHONE = '+44 (0)800 804 8086';
export const PHONE_DIRECT = '+44 (0)1608 676705';
export const PHONE_FREEPHONE_TEL = 'tel:+448008048086';
export const PHONE_DIRECT_TEL = 'tel:+441608676705';

export const EMAIL = 'info@itd.com';

export const POSTAL_ADDRESS = {
  line1: 'ITD Limited',
  line2: 'PO Box 282',
  city: 'Chipping Norton',
  region: 'Oxfordshire',
  postalCode: 'OX7 9EE',
  country: 'United Kingdom',
};

export const REGISTERED_ADDRESS = {
  line1: 'ITD Limited',
  line2: '3 Bignell Park Barns',
  city: 'Bicester',
  postalCode: 'OX26 1TD',
  country: 'United Kingdom',
};

export const VIDEO_LEARNING_URL = 'https://video-learning.vhx.tv/';

export const ORGANIZATION_SCHEMA: OrganizationSchemaData = {
  name: COMPANY_NAME,
  url: SITE_URL,
  logo: `${SITE_URL}/images/itd-logo.svg`,
  description: COMPANY_DESCRIPTION,
  phone: '+448008048086',
  address: {
    street: 'PO Box 282',
    city: 'Chipping Norton',
    region: 'Oxfordshire',
    postalCode: 'OX7 9EE',
    country: 'GB',
  },
  foundingDate: '2002',
};

export const CASE_STUDY_CATEGORIES = [
  'Advanced Sales Negotiation Training',
  'Assertiveness Training',
  'Business Development Training',
  'Client Care Training',
  'Coaching Projects',
  'Coaching Training',
  'Communication Skills Training',
  'Conference Training',
  'Consultancy Projects',
  'Consultative Sales Training',
  'Customer Service Training',
  'Delegation Skills Training',
  'Diversity, Equality & Inclusion Training',
  'Executive Coaching',
  'Fee Negotiation Training',
  'Finance For Non Finance Training',
  'Impact & Influence Training',
  'Leadership Training',
  'Management Training',
  'Mentoring Training',
  'Negotiation Training',
  'Networking Training',
  'Nudge Training',
  'People Management Training',
  'Personal Efficiency Training',
  'Personality At Work Training',
  'Presentation Skills Training',
  'Problem Solving & Decision Making Training',
  'Project Planning & Management Training',
  'Sales Management Training',
  'Sales Training',
  'Supervisor Training',
  'Taking Witness Statements Training',
  'Team Leader Training',
  'Teamworking Training',
  'Telephone Sales Training',
  'Time Management Training',
  'Virtual Presentation Skills Training',
  'Written Communication Training',
] as const;
