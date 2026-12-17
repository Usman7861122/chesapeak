export type Provider = {
  slug: string; name: string; short: string; role: string; creds: string; initials: string; photo?: string; alt: string;
  badge?: string; summary: string; bio: string[]; certs: string[];
  facts: { v: string; l: string }[]; focus: string[]; approach: string; testimonial?: { name: string; text: string };
  faqs: { q: string; a: string }[]; description: string;
};

export const PROVIDERS: Provider[] = [
  {
    slug: 'paul-katz-do', name: 'Paul Katz, DO, DFASAM, FACA', short: 'Dr. Paul Katz', role: 'Primary Care Physician & Addiction Medicine Specialist', creds: 'DFASAM \u00b7 FACA', initials: 'PK',
    photo: '/images/dr-katz.webp', alt: 'Dr. Paul Katz, DO, board-certified family and addiction medicine physician', badge: '4\u00d7 Board Certified',
    summary: 'Our main provider. Dr. Katz cares for the whole family and leads our addiction medicine program.',
    description: 'Meet Dr. Paul Katz, DO, DFASAM, FACA, primary care physician and addiction medicine specialist at Chesapeake Wellness Center in Elkton and Cecilton, MD. Call 410-275-8156.',
    bio: [
      'Dr. Katz completed his residency at the Philadelphia College of Osteopathic Medicine in 1993. He went on to serve there as medical director, primary care practitioner and teaching faculty.',
      'He is a Distinguished Fellow of the American Board of Addiction Medicine and a Fellow of the American College of Anesthesiology. He is also a Federal Motor Carrier Safety Administration Certified Medical Examiner for DOT and CDL physicals.',
    ],
    certs: ['Primary Care Medicine', 'Addiction Medicine', 'Osteopathy', 'Anesthesiology'],
    facts: [{ v: '1993', l: 'Residency, Philadelphia College of Osteopathic Medicine' }, { v: '2000', l: 'Cecilton practice founded' }, { v: '2017', l: 'Elkton office opened' }],
    focus: ['family-medicine', 'physicals-wellness', 'addiction-medicine', 'cdl-dot-exams', 'joint-pain'],
    approach: 'Dr. Katz is personable and educational. He gives individualized care to each family member and builds recovery programs around each addiction patient.',
    testimonial: { name: 'doug roloff', text: "I've been a patient here for years. Dr. Katz and Pat are wonderful, kind, compassionate and competent physicians. You are in good hands here!" },
    faqs: [
      { q: 'What does DO mean?', a: 'DO stands for Doctor of Osteopathic Medicine. Osteopathic physicians are fully licensed doctors who also take a whole-person view of your health.' },
      { q: 'Does Dr. Katz treat the whole family?', a: 'Yes. Dr. Katz provides family medicine for patients of the practice. Please call us to ask about care for a specific age.' },
      { q: 'Can Dr. Katz do my CDL or DOT physical?', a: 'Yes. Dr. Katz is a Federal Motor Carrier Safety Administration Certified Medical Examiner. Call 410-275-8156 to book.' },
    ],
  },
  {
    slug: 'patricia-powell-cfnp', name: 'Patricia Powell, CFNP', short: 'Patricia Powell', role: 'Family Nurse Practitioner', creds: 'CFNP \u00b7 ANCC Board Certified', initials: 'PP',
    alt: 'Patricia Powell, CFNP, family nurse practitioner', badge: 'ANCC Board Certified',
    summary: 'Our family nurse practitioner, known to patients as Pat. She brings about 20 years of nursing experience, including cardiac care.',
    description: 'Meet Patricia Powell, CFNP, family nurse practitioner at Chesapeake Wellness Center in Elkton and Cecilton, MD. ANCC board-certified with about 20 years of nursing experience. Call 410-275-8156.',
    bio: [
      'Patricia is ANCC board-certified. She holds a BSN from Delaware State University and a nurse practitioner degree from Wilmington University.',
      'She brings about 20 years of nursing experience, including cardiac care. Patients often say she goes the extra mile.',
    ],
    certs: ['ANCC Board Certified', 'Family Nurse Practitioner', 'BSN, Delaware State University', 'NP, Wilmington University'],
    facts: [{ v: '20', l: 'Years of nursing experience' }, { v: 'ANCC', l: 'Board certified' }, { v: '2', l: 'Offices: Elkton and Cecilton' }],
    focus: ['family-medicine', 'physicals-wellness', 'diabetes-blood-pressure', 'sick-visits', 'flu-shots'],
    approach: 'Patricia listens first. Many patients have seen her for years and say she treats them like family.',
    testimonial: { name: 'Brandy Truitt', text: 'I have been very happy with Chesapeake Wellness Center! The nurse practitioner Pat Powell has gone the extra mile.' },
    faqs: [
      { q: 'What is a family nurse practitioner?', a: 'A family nurse practitioner is an advanced practice nurse who provides primary care to patients of many ages.' },
      { q: 'Can I choose to see Patricia?', a: 'Yes. When you book, ask to see Patricia. Call 410-275-8156.' },
      { q: 'Which office does Patricia see patients at?', a: 'Please call us to check her schedule at our Elkton and Cecilton offices.' },
    ],
  },
];

export const STAFF = [
  { name: 'Linda Katz', role: 'Practice Manager', initials: 'LK', bio: 'Linda runs the business side of the practice with a focus on organization and planning, and she is always ready to lend a hand to the team and to patients.' },
  { name: 'Donna Ditzel', role: 'Office Manager', initials: 'DD', bio: 'Often the first friendly face you meet. Donna handles scheduling, phone calls and insurance communication so every visit goes smoothly.' },
];
