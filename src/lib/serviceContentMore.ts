import type { ServiceContent } from './serviceContent';

type Ph = { src: string; alt: string; pos?: string };
type Def = {
  slug: string; title: string; description: string; lede: string;
  photos: [Ph, Ph, Ph]; offices: { elkton: Ph; cecilton: Ph };
  overview: { title: string; text: [string, string]; points: [string, string, string, string] };
  fit: { text: string; reasons: string[]; care: string[]; titles?: [string, string]; title?: string };
  faqs: { q: string; a: string }[];
  steps?: { title: string; text: string }[];
  benefits?: ServiceContent['benefits'];
};

const BENEFITS: ServiceContent['benefits'] = [
  { icon: 'heart', title: 'Personal, unhurried care', text: 'You get a provider who listens, explains and knows your history.' },
  { icon: 'flask', title: 'On-site lab testing', text: 'LabCorp testing at the office means fewer trips and faster answers.' },
  { icon: 'award', title: 'Experienced physician', text: 'Led by Dr. Paul Katz, DO, board-certified in family medicine with added certifications in addiction medicine and anesthesiology.' },
  { icon: 'pin', title: 'Two local offices', text: 'Convenient locations in Cecilton and Elkton, serving Cecil, Kent and Queen Anne\u2019s Counties.' },
];
const STEPS = [
  { title: 'Book your visit', text: 'Call 410-275-8156 or send us a message. Tell us who the visit is for and what you need.' },
  { title: 'Check in', text: 'Our front desk team helps with scheduling and insurance questions so your visit starts smoothly.' },
  { title: 'See your provider', text: 'Your provider listens, examines you and orders any tests, many of which can be done on site with LabCorp.' },
  { title: 'Follow your plan', text: 'You leave with a clear plan, and we are here for follow-up visits as your needs change.' },
];
const AREAS = ['Elkton', 'Cecilton', 'Chesapeake City', 'North East', 'Earleville', 'Galena', 'Cecil County', 'Kent County', 'Queen Anne\u2019s County'];
const INS = { q: 'Do you accept my insurance?', a: 'We accept most major insurance plans, including Medicare and Medicaid. Call 410-275-8156 and we will help you check your plan.' };
const WHERE = { q: 'Where are your offices?', a: 'We have two offices: 251 S. Bohemia Ave., Cecilton, MD 21913 and 105 East Main Street, Elkton, MD 21921.' };

const mk = (d: Def): ServiceContent => ({
  slug: d.slug,
  title: d.title,
  place: 'Elkton & Cecilton, MD',
  welcome: 'Patients are welcome from across Elkton, Cecilton and the greater Cecil, Kent and Queen Anne\u2019s County area.',
  seoTitle: `${d.title} in Elkton & Cecilton, MD | Chesapeake Wellness Center`,
  description: d.description,
  lede: d.lede,
  photos: d.photos.map((p) => ({ pos: 'object-center', ...p })),
  officePhotos: { elkton: { pos: 'object-center', ...d.offices.elkton }, cecilton: { pos: 'object-center', ...d.offices.cecilton } },
  overview: { title: d.overview.title, text: d.overview.text, points: d.overview.points },
  fit: { title: d.fit.title ?? `When to see us for ${d.title.toLowerCase()}`, text: d.fit.text, reasons: d.fit.reasons, care: d.fit.care, titles: d.fit.titles },
  benefits: d.benefits ?? BENEFITS,
  steps: d.steps ?? STEPS,
  local: {
    title: `${d.title} in Elkton and Cecilton, MD`,
    text: 'Our two offices make care easy to reach for families across Cecil, Kent and Queen Anne\u2019s Counties.',
    areas: AREAS,
  },
  faqs: [...d.faqs, INS, WHERE],
});

export const MORE: Record<string, ServiceContent> = {};
const add = (d: Def) => { MORE[d.slug] = mk(d); };

// ===== Services are added below, one block per service =====

add({
  slug: 'school-physicals', title: 'School Physicals',
  description: 'School physicals for children and teens in Elkton and Cecilton, Maryland. Quick, friendly exams and help with school health forms. Call Chesapeake Wellness Center at 410-275-8156.',
  lede: 'Required school health exams for children and teens, done in a friendly, familiar setting.',
  photos: [
    { src: '/images/school-1.webp', alt: 'A pediatrician explaining a physical exam to a young patient holding a teddy bear' },
    { src: '/images/school-2.webp', alt: 'A pediatrician using a stethoscope to check a young boy' },
    { src: '/images/school-3.webp', alt: 'A smiling family doctor with a child during a checkup' },
  ],
  offices: {
    elkton: { src: '/images/school-elkton.webp', alt: 'A pediatrician listening to a child\u2019s lungs during a school physical' },
    cecilton: { src: '/images/school-cecilton.webp', alt: 'A doctor checking a toddler with a stethoscope during a pediatric checkup' },
  },
  overview: {
    title: 'Back-to-school checkups made easy',
    text: [
      'Many schools ask for a recent physical, and some camps and programs do too. Our providers complete school physicals for children and teens, so you can check it off your list.',
      'A school physical is also a good chance to review your child\u2019s growth and general health and to ask any questions you have.',
    ],
    points: ['Physicals for children and teens', 'A review of growth and general health', 'Help with school health forms', 'The same trusted family doctor'],
  },
  fit: {
    text: 'Not sure if your child needs one? Call us and we will help you work out what your school requires.',
    titles: ['When a school physical is needed', 'What a visit includes'],
    reasons: ['A new school year', 'Starting a new school or grade', 'Camp or program health forms', 'Joining a club or activity', 'A yearly checkup', 'Moving to the area'],
    care: ['Growth and development', 'Heart and lungs', 'General health history', 'Your questions as a parent', 'School health forms', 'Follow-up if anything needs attention'],
  },
  faqs: [
    { q: 'What should I bring to a school physical?', a: 'Bring any school or camp forms, your child\u2019s immunization records if you have them, and your insurance card.' },
    { q: 'Do you also do sport physicals?', a: 'Yes. We offer sport physicals for athletes of all ages. Ask us when you book and we can often take care of both.' },
    { q: 'How do I schedule one?', a: 'Call 410-275-8156 or send us a message and we will find a time at our Cecilton or Elkton office.' },
  ],
});

add({
  slug: 'sport-physicals', title: 'Sport Physicals',
  description: 'Sport physicals for athletes of all ages in Elkton and Cecilton, Maryland. Pre-participation exams and sports forms with Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Pre-participation exams that help athletes of all ages get ready to play safely.',
  photos: [
    { src: '/images/sport-1.webp', alt: 'A young soccer player talking with a doctor at a clinic' },
    { src: '/images/sport-2.webp', alt: 'A doctor checking a young athlete during a sports exam' },
    { src: '/images/sport-3.webp', alt: 'A boy with a football meeting a young doctor' },
  ],
  offices: {
    elkton: { src: '/images/sport-elkton.webp', alt: 'A young tennis player visiting the doctor for a checkup' },
    cecilton: { src: '/images/sport-cecilton.webp', alt: 'A boy in football gear visiting a young doctor' },
  },
  overview: {
    title: 'Get ready for the season with confidence',
    text: [
      'Schools, leagues and teams often ask for a sport physical before the season starts. Our providers examine athletes of all ages and complete the forms you need.',
      'The visit is also a chance to talk about past injuries, general health and any concerns before you train or compete.',
    ],
    points: ['Pre-participation exams for athletes', 'Help with school and league sports forms', 'A review of health history and past injuries', 'Quick, friendly visits'],
  },
  fit: {
    text: 'If you or your child plays a sport, a yearly sport physical is a smart habit. Call us if you are not sure what your team requires.',
    titles: ['When a sport physical is needed', 'What a visit includes'],
    reasons: ['Before a new season', 'Joining a school or club team', 'Starting a new sport', 'A league or camp requirement', 'Returning to sports after a break', 'Your yearly checkup'],
    care: ['Heart and lungs', 'Muscles and joints', 'Health and injury history', 'Your questions about training', 'Sports health forms', 'Follow-up if anything needs attention'],
  },
  faqs: [
    { q: 'What should I bring to a sport physical?', a: 'Bring your team or league form, a list of any medicines, and your insurance card.' },
    { q: 'Do you do school physicals too?', a: 'Yes. We offer school physicals as well and can often take care of both in one visit.' },
    { q: 'Can adults get a sport physical?', a: 'Yes. We see athletes of all ages, including adults who play in leagues or events.' },
  ],
});

add({
  slug: 'sick-visits', title: 'Sick Visits',
  description: 'Sick visits for colds, fevers, infections and everyday illness in Elkton and Cecilton, Maryland. See a provider who knows your family. Call Chesapeake Wellness Center at 410-275-8156.',
  lede: 'Care for everyday illnesses such as colds, fevers and infections, from a provider who knows you.',
  photos: [
    { src: '/images/sick-1.webp', alt: 'A doctor checking a patient\u2019s temperature with a digital thermometer' },
    { src: '/images/sick-2.webp', alt: 'A woman with a cough talking with her doctor at the clinic' },
    { src: '/images/sick-3.webp', alt: 'A mature woman visiting her doctor because she feels unwell' },
  ],
  offices: {
    elkton: { src: '/images/sick-elkton.webp', alt: 'A woman with cold and flu symptoms consulting her doctor' },
    cecilton: { src: '/images/sick-cecilton.webp', alt: 'A mature man visiting the doctor with a cough' },
  },
  overview: {
    title: 'See someone who knows you when you feel unwell',
    text: [
      'When you or your child are sick, it helps to see a provider who already knows your health history. Our team cares for everyday illnesses and will tell you what is going on and what to do next.',
      'If something needs more attention, we can order tests, often with on-site LabCorp, or guide you to the right specialist.',
    ],
    points: ['Care for colds, fevers and infections', 'A provider who knows your history', 'On-site LabCorp testing when needed', 'Clear advice on what to do next'],
  },
  fit: {
    text: 'Call us when you are not feeling well and are not sure what to do. If you think it is an emergency, call 911 or go to the nearest emergency room.',
    titles: ['Common reasons for a sick visit', 'How we can help'],
    reasons: ['Cough, cold or sore throat', 'Fever', 'Ear, sinus or throat pain', 'Stomach upset', 'Skin rashes or irritation', 'Symptoms that will not go away'],
    care: ['A careful exam', 'Testing when it is needed', 'Treatment and a plan for home', 'Medicine questions', 'Follow-up visits', 'Referrals when you need a specialist'],
  },
  faqs: [
    { q: 'Do I need an appointment for a sick visit?', a: 'Please call 410-275-8156 before you come in so our team can help you find the right time at our Cecilton or Elkton office.' },
    { q: 'Do you see children who are sick?', a: 'Yes. We provide individual care for every member of your family.' },
    { q: 'What if I think I have an emergency?', a: 'Call 911 or go to the nearest emergency room. Sick visits are for everyday illnesses, not emergencies.' },
  ],
});

add({
  slug: 'flu-shots', title: 'Flu Shots',
  description: 'Flu shots for children and adults in Elkton and Cecilton, Maryland. Seasonal flu vaccines at Chesapeake Wellness Center. Call 410-275-8156 to ask about availability.',
  lede: 'Seasonal flu vaccines to help protect you and your family.',
  photos: [
    { src: '/images/flu-1.webp', alt: 'A smiling older woman receiving a flu vaccine' },
    { src: '/images/flu-2.webp', alt: 'A woman getting a flu shot from a healthcare provider' },
    { src: '/images/flu-3.webp', alt: 'A doctor giving a vaccination in a patient\u2019s shoulder' },
  ],
  offices: {
    elkton: { src: '/images/flu-elkton.webp', alt: 'A young patient after a successful flu vaccination' },
    cecilton: { src: '/images/flu-cecilton.webp', alt: 'A nurse in gloves giving a flu shot to a smiling patient' },
  },
  overview: {
    title: 'A simple step to stay well this season',
    text: [
      'A yearly flu shot is one of the easiest ways to help protect yourself and the people around you. Our team offers flu shots for patients of our practice.',
      'It is also a good time to check in about your overall health, so many patients pair their shot with a wellness visit.',
    ],
    points: ['Seasonal flu vaccines', 'Quick, friendly visits', 'A provider who knows your history', 'Easy to pair with a checkup'],
  },
  fit: {
    text: 'Most people can benefit from a yearly flu shot. If you are unsure whether a flu shot is right for you or your child, ask us and we will talk it through.',
    titles: ['Who can ask about a flu shot', 'Good to know'],
    reasons: ['Children and teens', 'Adults', 'Older adults', 'People with long-term conditions', 'Anyone caring for others', 'Anyone who wants extra protection'],
    care: ['Ask us about timing for the season', 'Tell us about any allergies', 'Let us know if you feel unwell', 'Bring your insurance card', 'Ask about other vaccines you may need', 'Questions are always welcome'],
  },
  faqs: [
    { q: 'When should I get a flu shot?', a: 'Flu shots are given each season. Call 410-275-8156 and our team can tell you what is available and when.' },
    { q: 'Can children get a flu shot?', a: 'Please call us to ask about flu shots for your child, and we will tell you what your provider recommends.' },
    { q: 'Should I tell you about allergies?', a: 'Yes. Always tell your provider about any allergies or reactions to vaccines before you get a shot.' },
  ],
});

add({
  slug: 'gyn-and-paps', title: 'Gyn & Paps',
  description: 'Women\u2019s wellness exams and Pap tests in Elkton and Cecilton, Maryland. Private, respectful preventive care at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Women\u2019s wellness exams and Pap tests as part of routine preventive care.',
  photos: [
    { src: '/images/gyn-1.webp', alt: 'A doctor and a young patient sharing a moment of trust' },
    { src: '/images/gyn-2.webp', alt: 'A woman explaining her symptoms to her doctor' },
    { src: '/images/gyn-3.webp', alt: 'A smiling woman listening to health advice from her doctor' },
  ],
  offices: {
    elkton: { src: '/images/gyn-elkton.webp', alt: 'A woman discussing her health concerns with her doctor' },
    cecilton: { src: '/images/gyn-cecilton.webp', alt: 'A female physician explaining medical information to a patient' },
  },
  overview: {
    title: 'Respectful women\u2019s health care, close to home',
    text: [
      'Regular women\u2019s wellness exams and Pap tests are an important part of preventive care. Our team offers gynecologic care in a private, respectful setting where you can ask anything.',
      'Because we are your family practice, we can look at your whole health in one place and coordinate with specialists if you need them.',
    ],
    points: ['Women\u2019s wellness exams', 'Pap tests as part of preventive care', 'A private, respectful visit', 'Care that looks at your whole health'],
  },
  fit: {
    text: 'Routine screening helps find problems early. Ask your provider how often you should be screened based on your age and health history.',
    titles: ['When to schedule a visit', 'What we can help with'],
    reasons: ['A routine wellness exam', 'Pap test screening', 'Questions about your health', 'A change you want checked', 'Time for your yearly checkup', 'You are new to the practice'],
    care: ['Women\u2019s wellness exams', 'Pap tests', 'Preventive health advice', 'On-site LabCorp testing when needed', 'Follow-up of results', 'Referrals when you need a specialist'],
  },
  faqs: [
    { q: 'How often should I have a Pap test?', a: 'It depends on your age and health history. Your provider will tell you how often is right for you.' },
    { q: 'Will my visit be private?', a: 'Yes. We take your privacy seriously, and you are welcome to ask questions about anything at your visit.' },
    { q: 'Can I get lab work done at the same visit?', a: 'Yes. On-site LabCorp testing is available at our offices.' },
  ],
});

add({
  slug: 'weight-management', title: 'Weight Management',
  description: 'Weight management support in Elkton and Cecilton, Maryland. Medical guidance for a healthier weight with Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Medical guidance and support to help you reach and keep a healthier weight.',
  photos: [
    { src: '/images/weight-1.webp', alt: 'A doctor giving nutrition advice to a patient during a consultation' },
    { src: '/images/weight-2.webp', alt: 'A doctor talking with a patient about nutrition and healthy habits' },
    { src: '/images/weight-3.webp', alt: 'A provider advising a female patient about healthy eating' },
  ],
  offices: {
    elkton: { src: '/images/weight-elkton.webp', alt: 'A provider discussing a healthy meal plan with a patient' },
    cecilton: { src: '/images/weight-cecilton.webp', alt: 'A healthcare professional giving a weight and nutrition consultation' },
  },
  overview: {
    title: 'Support that fits your life',
    text: [
      'Reaching a healthier weight is about more than a number. Our providers listen to your goals, look at your overall health and help you build a plan you can stick with.',
      'Weight can affect conditions such as diabetes and high blood pressure, so we look at the whole picture and use on-site LabCorp testing when it helps.',
    ],
    points: ['A plan built around your goals', 'Respectful, judgment-free support', 'On-site LabCorp testing when needed', 'Follow-up visits to keep you on track'],
  },
  fit: {
    text: 'You do not need to have everything figured out. Come in, tell us what you want to change, and we will help you take the next step.',
    titles: ['Why people come to see us', 'How we can help'],
    reasons: ['You want to lose or manage weight', 'Weight is affecting other health concerns', 'Past efforts have not worked', 'You want medical guidance', 'You want a plan and accountability', 'You are not sure where to start'],
    care: ['A review of your health history', 'Goal setting that fits your life', 'Healthy eating guidance', 'Lab testing when it is useful', 'Regular follow-up visits', 'Coordination with other care you receive'],
  },
  faqs: [
    { q: 'Is weight management only for people who need to lose a lot of weight?', a: 'No. We can help anyone who wants support with a healthier weight, whatever their starting point.' },
    { q: 'Will I get lab tests?', a: 'Your provider may order lab tests if they will help guide your plan. On-site LabCorp testing is available at our offices.' },
    { q: 'How often will I need to come in?', a: 'Your provider will tell you how often to follow up, based on your goals and your health.' },
  ],
});

add({
  slug: 'physicals-wellness', title: 'Physicals & Wellness',
  description: 'Annual physicals and wellness exams in Elkton and Cecilton, Maryland. Preventive care with Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Yearly checkups that help you stay well and catch problems early.',
  photos: [
    { src: '/images/phys-1.webp', alt: 'A female physician listening to a patient’s lungs and heart with a stethoscope' },
    { src: '/images/phys-2.webp', alt: 'A doctor using a stethoscope during a checkup with a senior patient' },
    { src: '/images/phys-3.webp', alt: 'A doctor performing a medical examination on a patient' },
  ],
  offices: {
    elkton: { src: '/images/phys-elkton.webp', alt: 'A doctor using a stethoscope during a physical exam' },
    cecilton: { src: '/images/phys-cecilton.webp', alt: 'A doctor checking a patient’s heart with a stethoscope' },
  },
  overview: {
    title: 'A checkup that looks at the whole you',
    text: [
      'A yearly physical is one of the best ways to stay on top of your health. Your provider reviews your history, checks your vitals and talks with you about any concerns.',
      'Many problems are easier to treat when they are found early. We also help you keep vaccines and screenings up to date.',
    ],
    points: ['Complete head-to-toe exam', 'Review of your health history and medicines', 'Screening and vaccine guidance', 'On-site LabCorp testing when needed'],
  },
  fit: {
    text: 'A wellness exam is a good idea even when you feel fine. It gives you and your provider a clear picture of your health today.',
    titles: ['Who should come in', 'What your visit can include'],
    reasons: ['You have not had a checkup this year', 'You are new to the area or to our practice', 'You have a family history of health problems', 'You want to start a healthier routine', 'You need forms completed for work or activities', 'You simply want peace of mind'],
    care: ['Blood pressure, heart and lung checks', 'Height, weight and vital signs', 'Review of medicines and vaccines', 'Lab work when your provider advises it', 'Advice on food, activity and sleep', 'A plan for the year ahead'],
  },
  faqs: [
    { q: 'How often should I have a physical?', a: 'Many adults benefit from a checkup once a year. Your provider can tell you what schedule fits your age and health.' },
    { q: 'Do I need to do anything before my visit?', a: 'Bring a list of your medicines and any questions. If lab work is planned, we will tell you if you need to fast.' },
    { q: 'Can I get lab tests at the same visit?', a: 'Yes. On-site LabCorp testing is available at our offices, which can save you an extra trip.' },
  ],
});

add({
  slug: 'high-cholesterol', title: 'High Cholesterol',
  description: 'High cholesterol care in Elkton and Cecilton, Maryland. Testing, guidance and follow-up at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Testing, guidance and ongoing care to help you manage your cholesterol and protect your heart.',
  photos: [
    { src: '/images/chol-1.webp', alt: 'A doctor giving a patient a consultation about healthy habits' },
    { src: '/images/chol-2.webp', alt: 'A doctor calmly explaining results to a patient' },
    { src: '/images/chol-3.webp', alt: 'A doctor discussing heart health with a patient' },
  ],
  offices: {
    elkton: { src: '/images/chol-elkton.webp', alt: 'A provider explaining how to take care of your health to an older patient' },
    cecilton: { src: '/images/chol-cecilton.webp', alt: 'A young doctor explaining a diagnosis to a patient' },
  },
  overview: {
    title: 'Know your numbers, protect your heart',
    text: [
      'High cholesterol often causes no symptoms, so a simple blood test is the best way to know where you stand. Over time, high levels can raise the risk of heart and blood vessel problems.',
      'Our providers review your results with you in plain words and build a plan that fits your life.',
    ],
    points: ['Simple blood testing with on-site LabCorp', 'Clear explanation of your results', 'A plan that may include food, activity and medicine', 'Follow-up to see how you are doing'],
  },
  fit: {
    text: 'Cholesterol checks matter for many adults. If any of these sound like you, it is a good time to talk with a provider.',
    titles: ['Who may need a check', 'How we can help'],
    reasons: ['You have never had your cholesterol checked', 'You have a family history of heart problems', 'You have high blood pressure or diabetes', 'Your last results were high', 'You are changing your diet or routine', 'You were told to follow up'],
    care: ['Blood tests to check your levels', 'Review of your health history', 'Guidance on food and activity', 'Medicine when your provider advises it', 'Regular follow-up checks', 'Care for related conditions in one place'],
  },
  faqs: [
    { q: 'Do I need to fast before a cholesterol test?', a: 'Sometimes. We will tell you at the time you book if fasting is needed for your test.' },
    { q: 'Can high cholesterol be treated?', a: 'Yes. Many people improve with healthy habits, and some also need medicine. Your provider will talk through the best choices for you.' },
    { q: 'How often should I be checked?', a: 'It depends on your age, health and past results. Your provider will suggest a schedule.' },
  ],
});

add({
  slug: 'diabetes-blood-pressure', title: 'Diabetes & Blood Pressure',
  description: 'Diabetes and high blood pressure care in Elkton and Cecilton, Maryland. Testing, medicine and follow-up at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Steady, caring management of diabetes and blood pressure, with testing and follow-up close to home.',
  photos: [
    { src: '/images/dbp-1.webp', alt: 'A man having his blood sugar checked with a finger test' },
    { src: '/images/dbp-2.webp', alt: 'A smiling doctor checking a patient’s blood sugar' },
    { src: '/images/dbp-3.webp', alt: 'A doctor performing a glucose test on a patient' },
  ],
  offices: {
    elkton: { src: '/images/dbp-elkton.webp', alt: 'A doctor checking a patient’s sugar level with a glucose meter' },
    cecilton: { src: '/images/dbp-cecilton.webp', alt: 'A doctor doing a finger-prick blood sugar check' },
  },
  overview: {
    title: 'Care that keeps you on track',
    text: [
      'Diabetes and high blood pressure are long-term conditions, and regular care makes a real difference. Our providers help you understand your numbers and what they mean for you.',
      'We check your levels, review your medicines and adjust your plan over time. On-site LabCorp testing makes it easy to keep up with lab work.',
    ],
    points: ['Regular blood sugar and blood pressure checks', 'Medicine review and adjustments', 'On-site LabCorp testing', 'Guidance on food, activity and daily habits'],
  },
  fit: {
    text: 'If you have been told your blood sugar or blood pressure is high, or you want help managing them, we are here to support you.',
    titles: ['Who we care for', 'What your care can include'],
    reasons: ['You have diabetes or pre-diabetes', 'You have high blood pressure', 'Your readings have been high recently', 'You have a family history', 'You need a new provider for ongoing care', 'You want help staying on track'],
    care: ['Blood sugar and A1C testing', 'Blood pressure checks', 'Medicine prescribing and review', 'Lab work with on-site LabCorp', 'Help with healthy daily habits', 'Regular follow-up visits'],
  },
  faqs: [
    { q: 'How often will I need visits?', a: 'Your provider will set a schedule based on your health and how well your levels are controlled.' },
    { q: 'Can you manage both conditions together?', a: 'Yes. Diabetes and blood pressure often go hand in hand, and we care for both at the same visit.' },
    { q: 'Do I need to fast for lab work?', a: 'Sometimes. We will let you know ahead of time if your test needs fasting.' },
  ],
});

add({
  slug: 'thyroid-conditions', title: 'Thyroid Conditions',
  description: 'Thyroid care in Elkton and Cecilton, Maryland. Exams, lab testing and treatment at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Exams, lab testing and ongoing care for thyroid concerns, close to home.',
  photos: [
    { src: '/images/thy-1.webp', alt: 'A doctor gently checking a patient’s thyroid during an exam' },
    { src: '/images/thy-2.webp', alt: 'A doctor examining a patient’s thyroid gland' },
    { src: '/images/thy-3.webp', alt: 'A doctor carefully examining a patient’s neck' },
  ],
  offices: {
    elkton: { src: '/images/thy-elkton.webp', alt: 'A doctor examining the throat of a senior patient in a clinic' },
    cecilton: { src: '/images/thy-cecilton.webp', alt: 'A young doctor examining an older patient’s neck' },
  },
  overview: {
    title: 'Care for your thyroid',
    text: [
      'The thyroid is a small gland in your neck that helps control energy, weight and mood. When it is not working as it should, you may feel tired, cold, hot or just not like yourself.',
      'Our providers examine your thyroid, order lab tests and talk with you about treatment. On-site LabCorp testing helps keep things simple.',
    ],
    points: ['A careful neck and thyroid exam', 'Blood tests to check thyroid levels', 'Medicine prescribing and adjustments', 'Regular follow-up to keep levels steady'],
  },
  fit: {
    text: 'Thyroid problems are common and can be treated. If you have noticed changes, it is worth having them checked.',
    titles: ['When to get checked', 'How we can help'],
    reasons: ['You feel unusually tired or low on energy', 'You have changes in weight you cannot explain', 'You feel too cold or too hot', 'You notice swelling or fullness in your neck', 'You have a family history of thyroid problems', 'You already take thyroid medicine and need follow-up'],
    care: ['A thyroid exam', 'Blood tests for thyroid function', 'Review of your symptoms and history', 'Medicine when needed', 'Dose checks over time', 'Referral if extra care is needed'],
  },
  faqs: [
    { q: 'How do you check my thyroid?', a: 'Your provider will examine your neck and usually order a blood test to see how your thyroid is working.' },
    { q: 'Will I need to take medicine for life?', a: 'It depends on your condition. Your provider will explain what to expect and check your levels regularly.' },
    { q: 'Can I get my lab work done at the office?', a: 'Yes. On-site LabCorp testing is available at our offices.' },
  ],
});

add({
  slug: 'endocrine-conditions', title: 'Endocrine Conditions',
  description: 'Endocrine and hormone care in Elkton and Cecilton, Maryland. Lab testing and treatment at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Testing and care for hormone-related conditions, explained in plain words.',
  photos: [
    { src: '/images/endo-1.webp', alt: 'A physician explaining lab results to a patient' },
    { src: '/images/endo-2.webp', alt: 'A physician going over laboratory results with a patient' },
    { src: '/images/endo-3.webp', alt: 'A physician discussing test results with a patient in the office' },
  ],
  offices: {
    elkton: { src: '/images/endo-elkton.webp', alt: 'A female doctor examining a mature patient' },
    cecilton: { src: '/images/endo-cecilton.webp', alt: 'A doctor talking with a patient during a visit' },
  },
  overview: {
    title: 'Understanding your hormones',
    text: [
      'Hormones act like messengers in your body. When they are out of balance, you may notice changes in energy, weight, mood or sleep.',
      'Our providers listen to your symptoms, order the right lab tests and explain your results clearly. We then work with you on a plan for ongoing care.',
    ],
    points: ['A careful review of your symptoms', 'Lab tests with on-site LabCorp', 'Clear explanation of results', 'Treatment and follow-up'],
  },
  fit: {
    text: 'Hormone-related conditions can be hard to spot on your own. A visit and a few tests can give you answers.',
    titles: ['When to come in', 'What your care can include'],
    reasons: ['You feel tired or run down for no clear reason', 'Your weight or appetite has changed', 'You notice changes in mood or sleep', 'You were told a lab result was out of range', 'You have a known endocrine condition', 'You want a second look at your symptoms'],
    care: ['A full history and exam', 'Hormone and blood tests', 'Review of past lab results', 'Medicine when it is needed', 'Regular follow-up visits', 'Referral to a specialist if more care is needed'],
  },
  faqs: [
    { q: 'What is an endocrine condition?', a: 'It is a condition that involves your hormones and the glands that make them, such as the thyroid or pancreas.' },
    { q: 'Do I need blood work?', a: 'Often yes. Lab tests help show how your body is working. On-site LabCorp testing is available.' },
    { q: 'Will I be referred elsewhere?', a: 'Only if you need care beyond what we offer. Your provider will explain why and help with the next step.' },
  ],
});

add({
  slug: 'copd-care', title: 'COPD Care',
  description: 'COPD and lung care in Elkton and Cecilton, Maryland. Breathing tests, medicine and follow-up at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Ongoing care to help you breathe easier and manage COPD day to day.',
  photos: [
    { src: '/images/copd-1.webp', alt: 'A doctor using a stethoscope to check a patient’s lungs' },
    { src: '/images/copd-2.webp', alt: 'A doctor listening to a patient’s breathing with a stethoscope' },
    { src: '/images/copd-3.webp', alt: 'A man taking a breathing test' },
  ],
  offices: {
    elkton: { src: '/images/copd-elkton.webp', alt: 'A doctor examining an older patient’s breathing' },
    cecilton: { src: '/images/copd-cecilton.webp', alt: 'A doctor talking with a patient during a lung health consultation' },
  },
  overview: {
    title: 'Breathing support you can count on',
    text: [
      'COPD is a long-term lung condition that can make breathing harder over time. With regular care, many people keep symptoms under control and stay active.',
      'Our providers check your lungs, review your medicines and inhalers, and help you plan for flare-ups.',
    ],
    points: ['Lung exams and breathing checks', 'Medicine and inhaler review', 'A plan for flare-ups', 'Regular follow-up visits'],
  },
  fit: {
    text: 'If you have trouble breathing, a long-lasting cough or a COPD diagnosis, we can help you with steady, ongoing care.',
    titles: ['Who we care for', 'What your care can include'],
    reasons: ['You have been diagnosed with COPD', 'You cough or wheeze often', 'You get short of breath with daily tasks', 'You use inhalers and need follow-up', 'You currently smoke or used to', 'You want help managing flare-ups'],
    care: ['A lung exam at each visit', 'Review of your breathing and symptoms', 'Medicine and inhaler prescribing', 'Guidance on quitting smoking', 'Vaccine guidance', 'A written plan for flare-ups'],
  },
  faqs: [
    { q: 'What if my breathing suddenly gets worse?', a: 'Call us right away. If you have severe trouble breathing, call 911 or go to the nearest emergency room.' },
    { q: 'Can you help me quit smoking?', a: 'Yes. Your provider can talk with you about ways to quit and support that may help.' },
    { q: 'How often will I be seen?', a: 'Your provider will set a schedule based on how you are doing.' },
  ],
});

add({
  slug: 'allergy-care', title: 'Allergy Care',
  description: 'Allergy care in Elkton and Cecilton, Maryland. Exams, testing guidance and treatment at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Relief from seasonal, food and skin allergies, with care that fits your symptoms.',
  photos: [
    { src: '/images/allergy-1.webp', alt: 'A doctor doing a skin allergy test on a patient’s arm' },
    { src: '/images/allergy-2.webp', alt: 'A doctor checking a patient’s skin for an allergy reaction' },
    { src: '/images/allergy-3.webp', alt: 'A patient’s arm during a skin allergy test' },
  ],
  offices: {
    elkton: { src: '/images/allergy-elkton.webp', alt: 'A doctor performing an allergy test on a patient' },
    cecilton: { src: '/images/allergy-cecilton.webp', alt: 'A doctor examining a patient’s throat during an allergy visit' },
  },
  overview: {
    title: 'Find relief from your allergies',
    text: [
      'Allergies can cause sneezing, itchy eyes, rashes, a stuffy nose and more. They can be mild or can seriously affect daily life.',
      'Our providers listen to your symptoms, look for likely triggers and talk with you about ways to feel better.',
    ],
    points: ['A careful review of your symptoms', 'Help finding likely triggers', 'Medicine to ease symptoms', 'Guidance on avoiding triggers'],
  },
  fit: {
    text: 'If allergies keep getting in the way of sleep, work or fun, a visit can help you get back on track.',
    titles: ['When to come in', 'What your care can include'],
    reasons: ['You sneeze or have itchy eyes often', 'You get rashes or hives', 'Seasons change and symptoms flare up', 'You suspect a food or pet allergy', 'Over-the-counter medicine is not enough', 'You want a clear plan'],
    care: ['A full history and exam', 'Review of symptoms and triggers', 'Treatment to ease symptoms', 'Medicine prescribing when needed', 'Advice on reducing exposure', 'Referral for specialty testing if needed'],
  },
  faqs: [
    { q: 'What if I have trouble breathing or my face swells?', a: 'Call 911 or go to the nearest emergency room right away. This can be a serious allergic reaction.' },
    { q: 'Can you find what I am allergic to?', a: 'Your provider will review your symptoms and may suggest next steps, including referral for special testing when needed.' },
    { q: 'Do you treat children?', a: 'Please call us at 410-275-8156 to ask about care for your child.' },
  ],
});

add({
  slug: 'digestive-disorders', title: 'Digestive Disorders',
  description: 'Digestive care in Elkton and Cecilton, Maryland. Exams, testing and treatment for stomach and bowel concerns at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Caring evaluation and treatment for stomach, bowel and other digestive concerns.',
  photos: [
    { src: '/images/dig-1.webp', alt: 'A doctor gently examining a patient’s stomach in a clinic' },
    { src: '/images/dig-2.webp', alt: 'A doctor checking a patient who is lying on an exam table' },
    { src: '/images/dig-3.webp', alt: 'A doctor talking with a patient about stomach pain' },
  ],
  offices: {
    elkton: { src: '/images/dig-elkton.webp', alt: 'A doctor examining a patient’s abdomen during a visit' },
    cecilton: { src: '/images/dig-cecilton.webp', alt: 'A doctor caring for a patient with stomach discomfort' },
  },
  overview: {
    title: 'Comfort for your digestive health',
    text: [
      'Stomach pain, heartburn, bloating, constipation or loose stools can make daily life hard. These problems are common, and many can be treated.',
      'Our providers listen to your symptoms, examine you and order tests when they will help. We then talk with you about treatment options.',
    ],
    points: ['A careful history and abdominal exam', 'Lab testing with on-site LabCorp', 'Medicine and diet guidance', 'Referral when extra care is needed'],
  },
  fit: {
    text: 'You do not have to put up with ongoing stomach or bowel trouble. A visit can help find the cause and a way to feel better.',
    titles: ['When to come in', 'What your care can include'],
    reasons: ['You have frequent heartburn or reflux', 'You have stomach pain that keeps coming back', 'You notice changes in your bowel habits', 'You feel bloated or full often', 'You have been told to follow up on a result', 'Over-the-counter medicine is not helping'],
    care: ['A full history and physical exam', 'Review of food and symptoms', 'Lab tests when helpful', 'Medicine to ease symptoms', 'Advice on diet and habits', 'Referral to a specialist when needed'],
  },
  faqs: [
    { q: 'When is stomach pain an emergency?', a: 'Sudden severe pain, vomiting blood or black stools need urgent care. Call 911 or go to the nearest emergency room.' },
    { q: 'Do I need tests?', a: 'Not always. Your provider will decide after talking with you and examining you.' },
    { q: 'Can you help with long-term problems?', a: 'Yes. We offer ongoing care and follow-up for long-lasting digestive concerns.' },
  ],
});

add({
  slug: 'addiction-medicine', title: 'Addiction Medicine',
  description: 'Addiction medicine in Elkton and Cecilton, Maryland, with a board-certified physician. Private, respectful care at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Private, respectful medical care for people working to overcome addiction.',
  photos: [
    { src: '/images/add-1.webp', alt: 'A caring doctor supporting a patient during a conversation' },
    { src: '/images/add-2.webp', alt: 'A doctor giving a patient support and medical advice' },
    { src: '/images/add-3.webp', alt: 'A doctor advising a patient about their treatment plan' },
  ],
  offices: {
    elkton: { src: '/images/add-elkton.webp', alt: 'A counselor talking with a patient in a calm room' },
    cecilton: { src: '/images/add-cecilton.webp', alt: 'A counselor speaking with a patient during a support session' },
  },
  overview: {
    title: 'Care without judgment',
    text: [
      'Addiction is a medical condition, and recovery is possible. Dr. Katz is board-certified in family medicine, with added certification in addiction medicine.',
      'We treat every patient with respect and keep your care private. Your provider listens first, then builds a plan with you.',
    ],
    points: ['Respectful, judgment-free care', 'Care led by a physician certified in addiction medicine', 'Medical treatment tailored to you', 'Regular visits and support'],
  },
  fit: {
    text: 'Asking for help takes courage. If you or someone you love is struggling, we are here to listen and to help.',
    titles: ['Who we help', 'What your care can include'],
    reasons: ['You want to cut back or stop using', 'You are ready to begin treatment', 'You are looking for a new provider', 'You want support to stay in recovery', 'A family member has asked you to talk to someone', 'You are not sure where to begin'],
    care: ['A private, caring first visit', 'Review of your health and history', 'Medical treatment when it is appropriate', 'Regular check-ins', 'Care for other health needs in the same place', 'Referral to added support when helpful'],
  },
  faqs: [
    { q: 'Is my care kept private?', a: 'We follow the privacy rules that protect your health information. Please ask us if you have specific questions.' },
    { q: 'Do I need to be ready to stop completely?', a: 'No. Come as you are. Your provider will talk with you about your goals and the best next step.' },
    { q: 'What should I do in an emergency?', a: 'If you or someone else is in danger or has overdosed, call 911 right away. You can also call or text 988 for crisis support.' },
  ],
});

add({
  slug: 'mental-health', title: 'Mental Health',
  description: 'Mental health care in Elkton and Cecilton, Maryland. Caring evaluation and treatment for anxiety, low mood and stress at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Caring, private support for anxiety, low mood, stress and other mental health concerns.',
  photos: [
    { src: '/images/mh-1.webp', alt: 'A doctor listening closely to a patient during a consultation' },
    { src: '/images/mh-2.webp', alt: 'A doctor in a white coat taking notes while a patient talks' },
    { src: '/images/mh-3.webp', alt: 'A doctor listening to a patient in a quiet office' },
  ],
  offices: {
    elkton: { src: '/images/mh-elkton.webp', alt: 'A doctor listening to a patient during a healthcare visit' },
    cecilton: { src: '/images/mh-cecilton.webp', alt: 'A woman talking with a counselor on a sofa' },
  },
  overview: {
    title: 'A safe place to talk',
    text: [
      'Feeling worried, down or overwhelmed is more common than many people think, and help is available. Our providers listen without judgment and take your concerns seriously.',
      'Your first visit is a conversation. We learn how you have been feeling, review your health and talk about options that may help.',
    ],
    points: ['A private, respectful conversation', 'Review of your symptoms and health', 'Treatment options explained clearly', 'Follow-up to see how you are doing'],
  },
  fit: {
    text: 'You do not need to wait until things feel unbearable. If something feels off, it is okay to ask for help.',
    titles: ['When to reach out', 'What your care can include'],
    reasons: ['You feel anxious or on edge often', 'Your mood has been low for a while', 'Stress is affecting your sleep or work', 'You have lost interest in things you enjoy', 'You want to talk to someone about how you feel', 'A loved one suggested you get support'],
    care: ['An unhurried first conversation', 'Review of symptoms and history', 'Medicine when it is appropriate', 'Ideas for coping and daily habits', 'Regular follow-up visits', 'Referral to added support when helpful'],
  },
  faqs: [
    { q: 'What if I am in crisis?', a: 'If you are thinking about harming yourself or someone else, call or text 988 or call 911 right away.' },
    { q: 'Is my visit private?', a: 'Yes. We follow the privacy rules that protect your health information.' },
    { q: 'Will I need medicine?', a: 'Not always. Your provider will talk with you about the options that fit you best.' },
  ],
});

add({
  slug: 'headaches-migraines', title: 'Headaches & Migraines',
  description: 'Headache and migraine care in Elkton and Cecilton, Maryland. Evaluation and treatment at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Evaluation and treatment to help you get relief from headaches and migraines.',
  photos: [
    { src: '/images/head-1.webp', alt: 'A doctor examining a patient’s forehead during a headache visit' },
    { src: '/images/head-2.webp', alt: 'A senior woman with a headache talking with her doctor' },
    { src: '/images/head-3.webp', alt: 'A man with a bad headache at a medical appointment' },
  ],
  offices: {
    elkton: { src: '/images/head-elkton.webp', alt: 'A doctor examining a female patient with a headache' },
    cecilton: { src: '/images/head-cecilton.webp', alt: 'A woman with migraine symptoms talking with her doctor' },
  },
  overview: {
    title: 'Relief that starts with listening',
    text: [
      'Headaches and migraines can affect work, sleep and time with the people you love. Finding the cause is the first step to feeling better.',
      'Our providers ask about your pain, check your health and talk with you about treatment. We also help you spot patterns that may trigger your headaches.',
    ],
    points: ['A careful review of your symptoms', 'A physical and neurological check', 'Treatment to ease and prevent pain', 'Follow-up to see what works'],
  },
  fit: {
    text: 'If headaches keep coming back or get in the way of your day, it is worth a visit.',
    titles: ['When to come in', 'What your care can include'],
    reasons: ['Headaches happen often or are getting worse', 'You have migraines with nausea or light sensitivity', 'Pain medicine from the store is not enough', 'Your headaches affect work or sleep', 'You want to understand your triggers', 'You have a new type of headache'],
    care: ['A full history and exam', 'Review of triggers and habits', 'Medicine for relief and prevention', 'Guidance on sleep, food and stress', 'Follow-up visits', 'Referral for added testing if needed'],
  },
  faqs: [
    { q: 'When is a headache an emergency?', a: 'A sudden, severe headache, or one with weakness, confusion, trouble speaking or vision changes, needs urgent care. Call 911.' },
    { q: 'Can migraines be treated?', a: 'Yes. Many people find relief with the right plan. Your provider will talk with you about options.' },
    { q: 'Should I keep a headache diary?', a: 'It can help. Writing down when headaches happen and what came before can show patterns your provider can use.' },
  ],
});

add({
  slug: 'testosterone-shots', title: 'Testosterone Shots',
  description: 'Testosterone injection care in Elkton and Cecilton, Maryland. Lab-guided evaluation and follow-up at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Lab-guided evaluation and careful follow-up for men who may have low testosterone.',
  photos: [
    { src: '/images/testo-1.webp', alt: 'A doctor consulting with a man in a clinic' },
    { src: '/images/testo-2.webp', alt: 'A doctor discussing health with a male patient' },
    { src: '/images/testo-3.webp', alt: 'A doctor showing a diagnosis to a male patient' },
  ],
  offices: {
    elkton: { src: '/images/testo-elkton.webp', alt: 'A male doctor in a white coat talking with a patient' },
    cecilton: { src: '/images/testo-cecilton.webp', alt: 'A male patient receiving medical advice from his provider' },
  },
  overview: {
    title: 'Careful, lab-guided care',
    text: [
      'Low testosterone can cause tiredness, low drive and changes in mood. Because these signs can have other causes, we start with a conversation and lab testing.',
      'If treatment is right for you, your provider will explain your options, including injections, and will check your progress with regular follow-up.',
    ],
    points: ['A private, respectful visit', 'Lab testing with on-site LabCorp', 'Treatment only when it is appropriate', 'Regular monitoring and follow-up'],
  },
  fit: {
    text: 'Only a visit and lab tests can show whether low testosterone is the cause of how you feel. Your provider will help you decide on next steps.',
    titles: ['When to get checked', 'What your care can include'],
    reasons: ['You feel tired most of the time', 'You have noticed lower drive or energy', 'Your mood has changed', 'You were told your levels may be low', 'You already take testosterone and need follow-up', 'You want answers about how you feel'],
    care: ['A full history and exam', 'Blood tests to check hormone levels', 'Review of other health factors', 'Treatment when it is appropriate', 'Scheduled injection visits', 'Follow-up lab checks'],
  },
  faqs: [
    { q: 'How do I know if I need treatment?', a: 'Your provider will review your symptoms and lab results before recommending anything.' },
    { q: 'How often are injections given?', a: 'Your provider will set the schedule that fits your plan and explain it at your visit.' },
    { q: 'Will I need follow-up tests?', a: 'Yes. Regular lab checks help your provider make sure treatment is safe and working.' },
  ],
});

add({
  slug: 'kidney-stone-treatment', title: 'Kidney Stone Treatment',
  description: 'Kidney stone evaluation and care in Elkton and Cecilton, Maryland. Exams, testing and pain relief at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Prompt evaluation, testing and pain relief for kidney stones, with follow-up care close to home.',
  photos: [
    { src: '/images/kid-1.webp', alt: 'A medical professional holding a tablet during a kidney ultrasound visit' },
    { src: '/images/kid-2.webp', alt: 'A doctor examining a patient during a visit' },
    { src: '/images/kid-3.webp', alt: 'A doctor talking with a patient about their results' },
  ],
  offices: {
    elkton: { src: '/images/kid-elkton.webp', alt: 'A doctor talking with a patient during a visit' },
    cecilton: { src: '/images/kid-cecilton.webp', alt: 'A doctor reviewing test results with a patient' },
  },
  overview: {
    title: 'Help for sudden, severe pain',
    text: [
      'Kidney stones can cause strong pain in your side or back, and sometimes blood in your urine. Many small stones pass on their own, but pain relief and a proper check are important.',
      'Our providers review your symptoms, order lab and urine tests and talk with you about the right next step, including a specialist when needed.',
    ],
    points: ['A careful exam and history', 'Urine and blood tests with on-site LabCorp', 'Help with pain and fluids', 'Referral for imaging or a specialist if needed'],
  },
  fit: {
    text: 'If you think you may have a kidney stone, do not wait. Early care can ease pain and help prevent problems.',
    titles: ['When to come in', 'What your care can include'],
    reasons: ['You have sharp pain in your side or back', 'You see blood in your urine', 'Urinating is painful or you feel a strong urge', 'You have had kidney stones before', 'You want to prevent more stones', 'You were told you may have a stone'],
    care: ['A full history and exam', 'Urine and blood tests', 'Pain relief and medicine', 'Advice on drinking water and food', 'Follow-up after a stone passes', 'Referral to a urologist when needed'],
  },
  faqs: [
    { q: 'When should I go to the emergency room?', a: 'Go right away if you have severe pain, fever or chills, vomiting that will not stop, or cannot urinate.' },
    { q: 'Can I prevent kidney stones?', a: 'Often, yes. Drinking enough water and making diet changes can help. Your provider will talk through what fits you.' },
    { q: 'Will I need a specialist?', a: 'Sometimes. If a stone is large or will not pass, your provider will refer you and help with the next step.' },
  ],
});

add({
  slug: 'hemorrhoids', title: 'Hemorrhoids',
  description: 'Hemorrhoid evaluation and treatment in Elkton and Cecilton, Maryland. Private, respectful care at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Private, respectful evaluation and treatment to relieve hemorrhoid pain and discomfort.',
  photos: [
    { src: '/images/hem-1.webp', alt: 'A doctor talking with a patient during a visit' },
    { src: '/images/hem-2.webp', alt: 'A doctor listening to a patient in a quiet office' },
    { src: '/images/hem-3.webp', alt: 'A doctor going over a care plan with a patient' },
  ],
  offices: {
    elkton: { src: '/images/hem-elkton.webp', alt: 'A doctor caring for a patient in the office' },
    cecilton: { src: '/images/hem-cecilton.webp', alt: 'A doctor listening to a patient’s concerns' },
  },
  overview: {
    title: 'Comfort without embarrassment',
    text: [
      'Hemorrhoids are very common, and many people feel shy about asking for help. Our providers treat every patient with respect and keep the visit private and calm.',
      'We review your symptoms, examine you when needed and talk with you about ways to ease pain, itching and bleeding.',
    ],
    points: ['A private, respectful visit', 'A careful exam and history', 'Treatment to ease discomfort', 'Tips to help prevent flare-ups'],
  },
  fit: {
    text: 'You do not need to suffer in silence. A short visit can bring relief and help rule out other causes.',
    titles: ['When to come in', 'What your care can include'],
    reasons: ['You have pain or itching that will not go away', 'You notice bleeding after a bowel movement', 'You feel a lump or swelling', 'Store-bought creams are not helping', 'You often have constipation or strain', 'You want to be sure it is nothing more serious'],
    care: ['A private exam and history', 'Medicine and creams when needed', 'Advice on fiber, water and habits', 'Review of other possible causes', 'Follow-up visits', 'Referral to a specialist when needed'],
  },
  faqs: [
    { q: 'Is bleeding normal?', a: 'Some bleeding can come from hemorrhoids, but it can have other causes. Please have it checked. If bleeding is heavy, go to the emergency room.' },
    { q: 'Will the visit be uncomfortable?', a: 'We work to keep you comfortable and will explain each step before we begin.' },
    { q: 'Can I prevent hemorrhoids?', a: 'Often, yes. Fiber, enough water and not straining can help. Your provider will talk through what fits you.' },
  ],
});

add({
  slug: 'joint-muscle-injections', title: 'Joint & Muscle Injections',
  description: 'Joint and muscle injections in Elkton and Cecilton, Maryland. Care for pain and stiffness at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Targeted injections that may ease joint and muscle pain and help you move more comfortably.',
  photos: [
    { src: '/images/jmi-1.webp', alt: 'A provider preparing an injection for a patient' },
    { src: '/images/jmi-2.webp', alt: 'A provider giving a patient an injection' },
    { src: '/images/jmi-3.webp', alt: 'A provider caring for a patient during an injection visit' },
  ],
  offices: {
    elkton: { src: '/images/jmi-elkton.webp', alt: 'A provider giving an injection in the office' },
    cecilton: { src: '/images/jmi-cecilton.webp', alt: 'A provider preparing a patient for an injection' },
  },
  overview: {
    title: 'Relief aimed at the source of pain',
    text: [
      'When pain in a joint or muscle will not settle with rest or pills, an injection may help. Your provider will first find out what is causing the pain.',
      'If an injection is right for you, we explain what to expect, including benefits and possible side effects.',
    ],
    points: ['A careful exam to find the cause', 'Clear explanation of the procedure', 'Injections given in the office', 'Follow-up to check your progress'],
  },
  fit: {
    text: 'Injections are one option among many. Your provider will help you decide if they fit your condition and your goals.',
    titles: ['Who it may help', 'What your visit can include'],
    reasons: ['You have long-lasting joint pain', 'A muscle or joint feels stiff or sore', 'Rest and medicine have not been enough', 'Pain limits your work or activity', 'You want to avoid or delay stronger treatment', 'You want to talk through your options'],
    care: ['A physical exam', 'Review of your history and past treatment', 'Discussion of benefits and risks', 'The injection when appropriate', 'Aftercare advice', 'A follow-up visit'],
  },
  faqs: [
    { q: 'Does an injection hurt?', a: 'You may feel a short pinch or pressure. Your provider will explain what to expect first.' },
    { q: 'How soon will I feel relief?', a: 'It varies from person to person. Your provider will tell you what is typical for your treatment.' },
    { q: 'Are there risks?', a: 'Every treatment has some. Your provider will go over them with you before you decide.' },
  ],
});

add({
  slug: 'joint-pain', title: 'Joint Pain',
  description: 'Joint pain evaluation and treatment in Elkton and Cecilton, Maryland, including osteopathic manipulative treatment. Call 410-275-8156.',
  lede: 'Evaluation and treatment of joint pain, including osteopathic manipulative treatment.',
  photos: [
    { src: '/images/jp-1.webp', alt: 'A provider examining a patient for joint pain' },
    { src: '/images/jp-2.webp', alt: 'A provider checking a patient’s movement' },
    { src: '/images/jp-3.webp', alt: 'A provider and patient discussing a care plan' },
  ],
  offices: {
    elkton: { src: '/images/jp-elkton.webp', alt: 'A provider examining a patient in the office' },
    cecilton: { src: '/images/jp-cecilton.webp', alt: 'A provider checking a patient’s joints during a visit' },
  },
  overview: {
    title: 'Move with less pain',
    text: [
      'Joint pain can come from injury, overuse, arthritis or other causes. Finding the reason is the first step toward relief.',
      'Our providers examine you, review your history and talk about treatment. This can include osteopathic manipulative treatment, a hands-on approach used with other care.',
    ],
    points: ['A careful exam of the painful joint', 'Osteopathic manipulative treatment when suitable', 'Medicine and activity advice', 'Referral for imaging or a specialist if needed'],
  },
  fit: {
    text: 'If joint pain is slowing you down, there are ways to help. A visit can give you a clear plan.',
    titles: ['When to come in', 'What your care can include'],
    reasons: ['You have pain in a knee, hip, shoulder or other joint', 'Your joints feel stiff in the morning', 'You had an injury that has not healed', 'Pain keeps you from work or exercise', 'You want a hands-on approach as part of care', 'You want help finding the cause'],
    care: ['A full history and exam', 'Osteopathic manipulative treatment', 'Medicine for pain and swelling', 'Advice on activity and rest', 'Injections when appropriate', 'Referral for added testing or care'],
  },
  faqs: [
    { q: 'What is osteopathic manipulative treatment?', a: 'It is a hands-on method in which the provider uses gentle movement and pressure to help ease pain and improve motion.' },
    { q: 'Will I need an X-ray?', a: 'Not always. Your provider will decide after your exam and may refer you if imaging is needed.' },
    { q: 'When should I seek urgent care?', a: 'Go right away for a joint that is very swollen, hot, deformed after an injury, or if you also have a fever.' },
  ],
});

add({
  slug: 'cdl-dot-exams', title: 'CDL & DOT Exams',
  description: 'CDL and DOT physical exams in Elkton and Cecilton, Maryland. Fast, friendly exams for drivers at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Convenient exams for commercial drivers, so you can get back on the road.',
  photos: [
    { src: '/images/cdl-1.webp', alt: 'A provider giving a driver a physical exam' },
    { src: '/images/cdl-2.webp', alt: 'A doctor checking a patient during a physical' },
    { src: '/images/cdl-3.webp', alt: 'A doctor performing an exam on a patient' },
  ],
  offices: {
    elkton: { src: '/images/cdl-elkton.webp', alt: 'A doctor using a stethoscope during an exam' },
    cecilton: { src: '/images/cdl-cecilton.webp', alt: 'A doctor checking a patient’s heart and lungs' },
  },
  overview: {
    title: 'Get your exam done close to home',
    text: [
      'Commercial drivers need a medical exam to meet Department of Transportation rules. We make the visit simple and keep you moving.',
      'Please bring the items listed below so your visit goes smoothly. Call us if you have questions about what applies to you.',
    ],
    points: ['Exams for CDL and DOT requirements', 'Friendly, efficient visits', 'Help with related health concerns', 'Two convenient offices'],
  },
  fit: {
    text: 'If you drive for work, an up-to-date exam is part of keeping your license. Plan ahead so there are no surprises.',
    titles: ['Who needs this exam', 'What to bring'],
    reasons: ['You hold or are applying for a CDL', 'Your DOT medical card is about to expire', 'Your employer requires an exam', 'You are changing jobs', 'You want to check in on your health first', 'You are not sure which exam you need'],
    care: ['Your driver’s license', 'Your current medical card, if you have one', 'A list of your medicines', 'Your glasses or contact lenses', 'Records for any health conditions', 'Any forms your employer gave you'],
  },
  faqs: [
    { q: 'How long does the exam take?', a: 'Please call us at 410-275-8156 to ask about timing and to book a visit.' },
    { q: 'Do I need an appointment?', a: 'Calling ahead is the best way to make sure we can see you. Call 410-275-8156.' },
    { q: 'What if a health issue comes up?', a: 'Your provider will talk with you about next steps and help you get the care you need.' },
  ],
});

add({
  slug: 'on-site-labcorp-testing', title: 'On-Site LabCorp Testing',
  description: 'On-site LabCorp blood and lab testing in Elkton and Cecilton, Maryland. Convenient testing at Chesapeake Wellness Center. Call 410-275-8156.',
  lede: 'Convenient LabCorp blood and lab testing at our offices, for faster answers.',
  photos: [
    { src: '/images/lab-1.webp', alt: 'A doctor performing a quick lab test on a patient' },
    { src: '/images/lab-2.webp', alt: 'A doctor doing a finger-prick test' },
    { src: '/images/lab-3.webp', alt: 'A doctor explaining test results to a patient' },
  ],
  offices: {
    elkton: { src: '/images/lab-elkton.webp', alt: 'A doctor checking a patient’s blood sugar with a meter' },
    cecilton: { src: '/images/lab-cecilton.webp', alt: 'A physician going over lab results with a patient' },
  },
  overview: {
    title: 'Lab work in the same place as your care',
    text: [
      'With LabCorp testing on site, you can often have your blood drawn at the same visit instead of making another trip.',
      'Results go to your provider, who explains what they mean and what to do next.',
    ],
    points: ['Testing at our offices', 'Fewer trips and less waiting', 'Results reviewed by your provider', 'Available at both locations'],
  },
  fit: {
    text: 'Lab tests help your provider spot problems early and track conditions you already have.',
    titles: ['When you may need it', 'Good to know'],
    reasons: ['Your provider ordered lab work', 'You are having a yearly physical', 'You are managing diabetes or cholesterol', 'You need follow-up testing', 'You want a simpler way to get labs done', 'You were asked to fast before your test'],
    care: ['Bring your photo ID and insurance card', 'Bring your lab order if you have one', 'Ask whether you need to fast', 'Drink water unless told otherwise', 'Wear a top with sleeves that roll up', 'Call us with any questions'],
  },
  faqs: [
    { q: 'Do I need an appointment?', a: 'Please call us at 410-275-8156 to ask about booking and hours for lab work.' },
    { q: 'Do I need to fast?', a: 'It depends on your test. Ask your provider or call us before you come in.' },
    { q: 'How do I get my results?', a: 'Your provider will go over your results with you.' },
  ],
});
