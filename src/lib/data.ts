export const SITE = {
  name: 'Chesapeake Wellness Center',
  phone: '410-275-8156',
  phoneHref: 'tel:+14102758156',
  bookHref: '/appointment',
  areas: ['Cecil County', 'Kent County', "Queen Anne's County"],
  locations: [
    { id: 'cecilton', name: 'Cecilton Office', street: '251 S. Bohemia Ave.', city: 'Cecilton, MD 21913', note: 'Our original practice, established in 2000.' },
    { id: 'elkton', name: 'Elkton Office', street: '105 East Main Street', city: 'Elkton, MD 21921', note: 'Opened in January 2017.' },
  ],
};

export const NAV = [
  { href: '/about', label: 'About' },
  { href: '/#services', label: 'Services' },
  { href: '/providers', label: 'Providers' },
  { href: '/#insurance', label: 'Insurance' },
  { href: '/#locations', label: 'Locations' },
  { href: '/#blog', label: 'Blog' },
];

export const HERO_PHRASES = ['Your Whole Family', 'Addiction Recovery', 'CDL & DOT Exams', 'Annual Wellness Visits', 'Lasting Health'];

export const SERVICES = [
  { slug: 'family-medicine', title: 'Family Medicine', img: '/images/service-family.webp', alt: 'Family with a baby meeting a friendly pediatric doctor', desc: 'Whole-family primary care for every stage of life, from routine checkups to ongoing conditions, in a personal, unhurried setting.' },
  { slug: 'addiction-medicine', title: 'Addiction Medicine', img: '/images/service-addiction.webp', alt: 'Two people holding hands in support', desc: 'Board-certified addiction care with recovery programs tailored to each patient, delivered with dignity and respect.' },
  { slug: 'cdl-dot-exams', title: 'CDL & DOT Exams', img: '/images/service-cdl.webp', alt: 'White semi truck driving on a highway at sunrise', desc: 'An FMCSA Certified Medical Examiner for DOT and CDL physicals, so you can get back on the road with confidence.' },
  { slug: 'physicals-wellness', title: 'Physicals & Wellness', img: '/images/service-physicals.webp', alt: 'Doctor using a stethoscope during a physical exam', desc: 'Annual wellness visits, school and sports physicals, and preventive care that keeps you at your best.' },
  { slug: 'diabetes-blood-pressure', title: 'Diabetes & Blood Pressure', img: '/images/service-bp-diabetes.webp', alt: 'Doctor measuring a patient\'s blood pressure', desc: 'Treatment and ongoing management of diabetes and high blood pressure, with on-site LabCorp testing.' },
  { slug: 'joint-muscle-injections', title: 'Joint & Muscle Injections', img: '/images/service-injections.webp', alt: 'Clinician giving an injection in a patient\'s shoulder', desc: 'Targeted injections and osteopathic manipulative treatment to ease joint and muscle pain and restore movement.' },
];

export const MORE_SERVICES = [
  'Testosterone Shots', 'Flu Shots', 'School Physicals', 'Sport Physicals', 'Gyn & Paps', 'Mental Health', 'Kidney Stone Treatment',
  'Digestive Disorders', 'Joint Pain', 'Hemorrhoids', 'Thyroid Conditions', 'Endocrine Conditions', 'High Cholesterol',
  'Headaches & Migraines', 'Weight Management', 'COPD Care', 'Allergy Care', 'Sick Visits', 'On-Site LabCorp Testing',
];

const slugify = (t: string) => t.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const svc = (label: string, slug = slugify(label)) => ({ label, href: `/services/${slug}` });

export const SERVICE_MENU = [
  { title: 'Family Care', slug: 'family-care', icon: 'heart', items: [
    svc('Family Medicine', 'family-medicine'), svc('Physicals & Wellness', 'physicals-wellness'), svc('School Physicals'), svc('Sport Physicals'),
    svc('Sick Visits'), svc('Flu Shots'), svc('Gyn & Paps'), svc('Weight Management'),
  ] },
  { title: 'Chronic Care', slug: 'chronic-care', icon: 'shield', items: [
    svc('Diabetes & Blood Pressure', 'diabetes-blood-pressure'), svc('High Cholesterol'), svc('Thyroid Conditions'), svc('Endocrine Conditions'),
    svc('COPD Care'), svc('Allergy Care'), svc('Digestive Disorders'),
  ] },
  { title: 'Recovery & Wellness', slug: 'recovery-wellness', icon: 'award', items: [
    svc('Addiction Medicine', 'addiction-medicine'), svc('Mental Health'), svc('Headaches & Migraines', 'headaches-migraines'), svc('Testosterone Shots'),
    svc('Kidney Stone Treatment'), svc('Hemorrhoids'),
  ] },
  { title: 'Pain & Exams', slug: 'pain-exams', icon: 'flask', items: [
    svc('Joint & Muscle Injections', 'joint-muscle-injections'), svc('Joint Pain'), svc('CDL & DOT Exams', 'cdl-dot-exams'), svc('On-Site LabCorp Testing'),
  ] },
];

export type Plan = { name: string; logo?: string };
const L = (f: string) => `/images/insurance/${f}.png`;
export const INSURANCE_ROWS: Plan[][] = [
  [
    { name: 'All Medicare Products', logo: L('medicare') },
    { name: 'Aetna' },
    { name: 'Cigna', logo: L('cigna') },
    { name: 'UnitedHealthcare MCO' },
    { name: 'Geisinger Health Plan', logo: L('geisinger') },
    { name: 'Blue Cross Blue Shield National' },
    { name: 'Priority Health', logo: L('priority-health') },
    { name: 'CareFirst BlueChoice' },
    { name: 'Tricare', logo: L('tricare') },
  ],
  [
    { name: 'All Maryland Medicaid Plans', logo: L('medicaid') },
    { name: 'Coventry Health Care of Delaware', logo: L('coventry') },
    { name: 'CareFirst Administrators' },
    { name: 'Highmark BCBS of Delaware', logo: L('highmark') },
    { name: 'ONE NET PPO' },
    { name: 'Maryland Physicians Care', logo: L('maryland-physicians-care') },
    { name: 'Priority Partners' },
    { name: 'Blue Cross Federal' },
    { name: 'CareFirst BCBS' },
  ],
];
export const INSURANCE = INSURANCE_ROWS.flat();

export const TEAM = [
  { name: 'Patricia Powell, CFNP', role: 'Family Nurse Practitioner', initials: 'PP', photo: '', cta: { label: 'Book with Patricia', href: '#contact' }, bio: 'ANCC board-certified, with a BSN from Delaware State University and a nurse practitioner degree from Wilmington University. Patricia brings about 20 years of nursing experience, including cardiac care.' },
  { name: 'Linda Katz', role: 'Practice Manager', initials: 'LK', photo: '', cta: { label: 'Contact the Practice', href: '#contact' }, bio: 'Linda runs the business side of the practice with a focus on organization and planning, and she is always ready to lend a hand to the team and to patients.' },
  { name: 'Donna Ditzel', role: 'Office Manager', initials: 'DD', photo: '', cta: { label: 'Call the Front Desk', href: 'tel:+14102758156' }, bio: 'Often the first friendly face you meet. Donna handles scheduling, phone calls and insurance communication so every visit goes smoothly.' },
];

export const TESTIMONIALS = [
  { name: 'Sharon Boothroyd', text: "I've been seeing Dr Katz and Miss Pat for years. They listen to my concerns. The whole staff is very pleasant and accommodating." },
  { name: 'Manly Matthews', text: 'I love everyone in the practice. I have been a patient here for years. Everyone takes care of me and my family like we are their family.' },
  { name: 'doug roloff', text: "I've been a patient here for years. Dr. Katz and Pat are wonderful, kind, compassionate and competent physicians. You are in good hands here!" },
  { name: 'Susan Newman', text: 'I have been going to Dr. Katz and Mrs. Pat for about 20 years, the front desk Mrs. Donna and Mrs. Linda are top notch and I look at them just like Family.' },
  { name: 'Craig Libby', text: "I have been a patient at Chesapeake Wellness for over 15 years and couldn't be more pleased with their services. I see both Dr. Katz and Pat Powell and both of them are excellent at what they do." },
  { name: 'Brandy Truitt', text: 'I have been very happy with Chesapeake Wellness Center! The nurse practitioner Pat Powell has gone the extra mile.' },
  { name: 'John Carroll', text: 'Dr. Katz is very easy to talk to and Donna and Jen are very efficient and helpful. Thank you for all that you do!' },
];

export { POSTS } from './blog';
