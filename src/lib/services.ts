import { SERVICES } from './data';

export type Category = { slug: string; title: string; icon: string; lede: string; intro: string[]; img: string; alt: string };

export const CATEGORIES: Category[] = [
  {
    slug: 'family-care', title: 'Family & Preventive Care', icon: 'heart',
    lede: 'Everyday and preventive care for every member of your family, from checkups and physicals to vaccines and sick visits.',
    intro: ['Good health starts with regular, personal care. Our family and preventive services help you catch small problems early and stay well at every age.', 'Dr. Paul Katz, DO, and our care team see children, adults and seniors in our Cecilton and Elkton offices.'],
    img: '/images/service-family.webp', alt: 'Family with a baby meeting a friendly doctor',
  },
  {
    slug: 'chronic-care', title: 'Chronic Care', icon: 'shield',
    lede: 'Ongoing care for long-term conditions, with testing and follow-up that help you feel your best day to day.',
    intro: ['Long-term conditions need a doctor who knows your history. We help you manage them with clear plans, regular follow-up and on-site LabCorp testing.', 'We also work with specialists when you need extra support.'],
    img: '/images/service-bp-diabetes.webp', alt: 'Doctor measuring a patient\u2019s blood pressure',
  },
  {
    slug: 'recovery-wellness', title: 'Recovery & Wellness', icon: 'award',
    lede: 'Whole-person care for recovery, mental wellbeing and the health concerns that are hard to talk about.',
    intro: ['Our recovery and wellness services meet you where you are, with respect and without judgment.', 'Dr. Katz is board-certified in addiction medicine, and our team supports the whole person, not just a diagnosis.'],
    img: '/images/service-addiction.webp', alt: 'Two people holding hands in support',
  },
  {
    slug: 'pain-exams', title: 'Pain, Exams & Testing', icon: 'flask',
    lede: 'Relief for joint and muscle pain, required exams for work and the road, and convenient on-site lab testing.',
    intro: ['From injections that ease pain to DOT and CDL physicals and on-site lab work, these services keep you moving and on the job.', 'Many of them can be handled in one visit at our Cecilton or Elkton office.'],
    img: '/images/service-injections.webp', alt: 'Clinician giving an injection in a patient\u2019s shoulder',
  },
];

export type ServiceItem = { slug: string; title: string; cat: string; desc: string; img?: string };

const main = (slug: string) => SERVICES.find((s) => s.slug === slug)!;
export const ALL_SERVICES: ServiceItem[] = [
  // Family & Preventive Care
  { slug: 'family-medicine', title: 'Family Medicine', cat: 'family-care', desc: main('family-medicine').desc, img: '/images/svc-fm-1.webp' },
  { slug: 'physicals-wellness', title: 'Physicals & Wellness', cat: 'family-care', desc: main('physicals-wellness').desc, img: '/images/phys-1.webp' },
  { slug: 'school-physicals', title: 'School Physicals', cat: 'family-care', desc: 'Required school health exams for children and teens, done in a friendly, familiar setting.', img: '/images/school-1.webp' },
  { slug: 'sport-physicals', title: 'Sport Physicals', cat: 'family-care', desc: 'Pre-participation exams that help athletes of all ages get ready to play safely.', img: '/images/sport-1.webp' },
  { slug: 'sick-visits', title: 'Sick Visits', cat: 'family-care', desc: 'Care for everyday illnesses such as colds, fevers and infections.', img: '/images/sick-1.webp' },
  { slug: 'flu-shots', title: 'Flu Shots', cat: 'family-care', desc: 'Seasonal flu vaccines to help protect you and your family.', img: '/images/flu-1.webp' },
  { slug: 'gyn-and-paps', title: 'Gyn & Paps', cat: 'family-care', desc: 'Women\u2019s wellness exams and Pap tests as part of routine preventive care.', img: '/images/gyn-1.webp' },
  { slug: 'weight-management', title: 'Weight Management', cat: 'family-care', desc: 'Medical guidance and support to help you reach and keep a healthier weight.', img: '/images/weight-1.webp' },
  // Chronic Care
  { slug: 'diabetes-blood-pressure', title: 'Diabetes & Blood Pressure', cat: 'chronic-care', desc: main('diabetes-blood-pressure').desc, img: '/images/dbp-1.webp' },
  { slug: 'high-cholesterol', title: 'High Cholesterol', cat: 'chronic-care', desc: 'Testing and treatment to help manage cholesterol and protect your heart health.', img: '/images/chol-1.webp' },
  { slug: 'thyroid-conditions', title: 'Thyroid Conditions', cat: 'chronic-care', desc: 'Testing and treatment for underactive, overactive and other thyroid problems.', img: '/images/thy-1.webp' },
  { slug: 'endocrine-conditions', title: 'Endocrine Conditions', cat: 'chronic-care', desc: 'Care for hormone-related conditions, with on-site lab testing to guide treatment.', img: '/images/endo-1.webp' },
  { slug: 'copd-care', title: 'COPD Care', cat: 'chronic-care', desc: 'Ongoing care to help manage COPD and make breathing easier.', img: '/images/copd-1.webp' },
  { slug: 'allergy-care', title: 'Allergy Care', cat: 'chronic-care', desc: 'Evaluation and treatment for seasonal and everyday allergies.', img: '/images/allergy-1.webp' },
  { slug: 'digestive-disorders', title: 'Digestive Disorders', cat: 'chronic-care', desc: 'Care for stomach and digestive problems such as reflux and irregular bowel habits.', img: '/images/dig-1.webp' },
  // Recovery & Wellness
  { slug: 'addiction-medicine', title: 'Addiction Medicine', cat: 'recovery-wellness', desc: main('addiction-medicine').desc, img: '/images/add-1.webp' },
  { slug: 'mental-health', title: 'Mental Health', cat: 'recovery-wellness', desc: 'Support for common concerns such as anxiety and low mood, as part of whole-person care.', img: '/images/mh-1.webp' },
  { slug: 'headaches-migraines', title: 'Headaches & Migraines', cat: 'recovery-wellness', desc: 'Evaluation and treatment to help reduce frequent headaches and migraines.', img: '/images/head-1.webp' },
  { slug: 'testosterone-shots', title: 'Testosterone Shots', cat: 'recovery-wellness', desc: 'Testosterone injections for men with low testosterone, guided by lab testing.', img: '/images/testo-1.webp' },
  { slug: 'kidney-stone-treatment', title: 'Kidney Stone Treatment', cat: 'recovery-wellness', desc: 'Evaluation and treatment for kidney stones and the pain they cause.', img: '/images/kid-1.webp' },
  { slug: 'hemorrhoids', title: 'Hemorrhoids', cat: 'recovery-wellness', desc: 'Evaluation and treatment of hemorrhoids to relieve pain and discomfort.', img: '/images/hem-1.webp' },
  // Pain, Exams & Testing
  { slug: 'joint-muscle-injections', title: 'Joint & Muscle Injections', cat: 'pain-exams', desc: main('joint-muscle-injections').desc, img: '/images/jmi-1.webp' },
  { slug: 'joint-pain', title: 'Joint Pain', cat: 'pain-exams', desc: 'Evaluation and treatment of joint pain, including osteopathic manipulative treatment.', img: '/images/jp-1.webp' },
  { slug: 'cdl-dot-exams', title: 'CDL & DOT Exams', cat: 'pain-exams', desc: main('cdl-dot-exams').desc, img: '/images/cdl-1.webp' },
  { slug: 'on-site-labcorp-testing', title: 'On-Site LabCorp Testing', cat: 'pain-exams', desc: 'Convenient LabCorp blood and lab testing at our offices for faster answers.', img: '/images/lab-1.webp' },
];

export const catOf = (slug: string) => CATEGORIES.find((c) => c.slug === slug)!;
export const serviceImg = (s: ServiceItem) => s.img ?? catOf(s.cat).img;
