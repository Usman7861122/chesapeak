export type ServiceContent = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  lede: string;
  photos: { src: string; alt: string; pos: string }[];
  overview: { title: string; text: string[]; points: string[] };
  fit: { title: string; text: string; care: string[]; reasons: string[]; titles?: [string, string] };
  officePhotos?: Record<string, { src: string; alt: string; pos: string }>;
  benefits: { icon: string; title: string; text: string }[];
  steps: { title: string; text: string }[];
  local: { title: string; text: string; areas: string[] };
  faqs: { q: string; a: string }[];
  place: string;
  welcome: string;
  crumb?: { label: string; parent: string };
  officeLinks?: { label: string; href: string }[];
};

const BASE: Record<string, ServiceContent> = {
  'family-medicine': {
    slug: 'family-medicine',
    place: 'Elkton & Cecilton, MD',
    welcome: 'Patients are welcome from across Elkton, Cecilton and the greater Cecil, Kent and Queen Anne\u2019s County area.',
    title: 'Family Medicine',
    seoTitle: 'Family Medicine in Elkton & Cecilton, MD | Chesapeake Wellness Center',
    description: 'Family medicine for every age in Elkton and Cecilton, Maryland. Checkups, sick visits, chronic condition care and on-site LabCorp testing with Dr. Paul Katz, DO. Call 410-275-8156.',
    lede: 'Whole-family primary care for every stage of life, from routine checkups to ongoing conditions, in a personal, unhurried setting.',
    photos: [
      { src: '/images/svc-fm-1.webp', alt: 'A family doctor gently checking a young child\u2019s ear while a parent holds the child', pos: 'object-[60%_center]' },
      { src: '/images/svc-fm-2.webp', alt: 'A senior patient laughing with his friendly family doctor', pos: 'object-center' },
      { src: '/images/svc-fm-3.webp', alt: 'A doctor talking with a teenager and his mother during a visit', pos: 'object-center' },
    ],
    overview: {
      title: 'One trusted doctor for your whole family',
      text: [
        'Family medicine means one practice that knows you, your children and your parents. At Chesapeake Wellness Center, Dr. Paul Katz, DO, who is board-certified in family medicine, and our care team look after patients of every age.',
        'We handle everyday health needs, help manage long-term conditions and focus on preventive care, so small concerns are caught early and your family stays well.',
      ],
      points: ['Care for children, adults and seniors', 'Preventive care and annual wellness visits', 'Help with long-term conditions', 'On-site LabCorp testing for faster answers'],
    },
    fit: {
      title: 'When to see your family doctor',
      text: 'You do not need a big reason. A family practice is the best first stop for most health questions, and we will guide you to a specialist if you need one.',
      care: ['Diabetes', 'High blood pressure', 'Kidney disease', 'Thyroid conditions', 'High cholesterol', 'COPD and allergy care'],
      reasons: ['Annual checkups and wellness visits', 'School and sport physicals', 'Flu shots', 'Sick visits', 'Weight management', 'Questions about your overall health'],
    },
    benefits: [
      { icon: 'heart', title: 'Care for every age', text: 'One practice for children, adults and grandparents, so your family\u2019s health history stays in one place.' },
      { icon: 'flask', title: 'On-site lab testing', text: 'LabCorp testing at the office means fewer trips and faster answers.' },
      { icon: 'award', title: 'Experienced physician', text: 'Led by Dr. Paul Katz, DO, board-certified in family medicine with added certifications in addiction medicine and anesthesiology.' },
      { icon: 'pin', title: 'Two local offices', text: 'Convenient locations in Cecilton and Elkton, serving Cecil, Kent and Queen Anne\u2019s Counties.' },
    ],
    steps: [
      { title: 'Book your visit', text: 'Call 410-275-8156 or send us a message. Tell us who the visit is for and what you need.' },
      { title: 'Check in', text: 'Our front desk team helps with scheduling and insurance questions so your visit starts smoothly.' },
      { title: 'See your provider', text: 'Your provider listens, examines you and orders any tests, many of which can be done on site with LabCorp.' },
      { title: 'Follow your plan', text: 'You leave with a clear plan, and we are here for follow-up visits as your needs change.' },
    ],
    local: {
      title: 'Family medicine in Elkton and Cecilton, MD',
      text: 'Our two offices make quality primary care easy to reach for families across Cecil, Kent and Queen Anne\u2019s Counties.',
      areas: ['Elkton', 'Cecilton', 'Chesapeake City', 'North East', 'Earleville', 'Galena', 'Cecil County', 'Kent County', 'Queen Anne\u2019s County'],
    },
    faqs: [
      { q: 'Do you see both children and adults?', a: 'Yes. We provide individual care for every member of your family.' },
      { q: 'Can I get lab tests at the office?', a: 'Yes. On-site LabCorp testing is available, which helps you get answers faster.' },
      { q: 'Do you accept my insurance?', a: 'We accept most major insurance plans, including Medicare and Medicaid. Call 410-275-8156 and we will help you check your plan.' },
      { q: 'Can you help with long-term conditions?', a: 'Yes. We care for conditions such as diabetes, high blood pressure and kidney disease, and we coordinate with specialists when needed.' },
      { q: 'Where are your offices?', a: 'We have two offices: 251 S. Bohemia Ave., Cecilton, MD 21913 and 105 East Main Street, Elkton, MD 21921.' },
    ],
  },
};

import { MORE } from './serviceContentMore';
export const SERVICE_CONTENT: Record<string, ServiceContent> = { ...BASE, ...MORE };

/* ---------- Office-specific versions ---------- */
type Office = {
  id: 'elkton' | 'cecilton';
  name: string;
  address: string;
  intro: string;
  welcome: string;
  areas: string[];
  photo: { src: string; alt: string; pos: string };
};
export const OFFICES: Office[] = [
  {
    id: 'elkton',
    name: 'Elkton',
    address: '105 East Main Street, Elkton, MD 21921',
    intro: 'Our Elkton office opened in January 2017 and is easy to reach on East Main Street.',
    welcome: 'Patients are welcome from across Elkton, North East, Chesapeake City and the greater Cecil County area.',
    areas: ['Elkton', 'North East', 'Chesapeake City', 'Rising Sun', 'Cecil County'],
    photo: { src: '/images/svc-fm-elkton.webp', alt: 'A family doctor smiling beside a patient holding a clipboard in a bright Elkton clinic office', pos: 'object-[60%_center]' },
  },
  {
    id: 'cecilton',
    name: 'Cecilton',
    address: '251 S. Bohemia Ave., Cecilton, MD 21913',
    intro: 'Our Cecilton office is where it all started. It is our original practice, established in 2000.',
    welcome: 'Patients are welcome from across Cecilton, Earleville, Galena, Chesapeake City and the greater Cecil and Kent County area.',
    areas: ['Cecilton', 'Earleville', 'Galena', 'Chesapeake City', 'Cecil County', 'Kent County'],
    photo: { src: '/images/svc-fm-cecilton.webp', alt: 'A doctor warmly greeting a smiling patient with a handshake at the Cecilton office', pos: 'object-[45%_center]' },
  },
];

export function localize(c: ServiceContent, o: Office): ServiceContent {
  const t = c.title;
  return {
    ...c,
    place: `${o.name}, MD`,
    welcome: o.welcome,
    seoTitle: `${t} in ${o.name}, MD | Chesapeake Wellness Center`,
    description: `${t} at our ${o.name}, Maryland office, ${o.address}. Whole-family primary care with Dr. Paul Katz, DO and on-site LabCorp testing. Call 410-275-8156.`,
    lede: `${c.lede} Visit us at ${o.address}.`,
    crumb: { label: `${o.name} Office`, parent: t },
    photos: [c.officePhotos?.[o.id] ?? o.photo, ...c.photos.slice(1)],
    overview: { ...c.overview, title: `${t} at our ${o.name} office`, text: [o.intro, ...c.overview.text] },
    local: {
      title: `${t} in ${o.name}, MD`,
      text: `Our ${o.name} office at ${o.address} serves families across the area. Call 410-275-8156 to book.`,
      areas: o.areas,
    },
    faqs: c.faqs.map((f) => (f.q === 'Where are your offices?' ? { q: `Where is your ${o.name} office?`, a: `Our ${o.name} office is at ${o.address}. You can call 410-275-8156 to book or ask any questions.` } : f)),
  };
}

export const officeLinks = (slug: string, title: string) => OFFICES.map((o) => ({ label: `${title} in ${o.name}`, href: `/services/${slug}/${o.id}` }));
