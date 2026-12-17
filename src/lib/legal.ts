export type LegalSection = { h: string; p?: string[]; list?: string[] };
export type LegalDoc = { slug: string; title: string; short: string; eyebrow: string; lede: string; description: string; updated: string; sections: LegalSection[] };

const UPDATED = 'December 17, 2026';
const CONTACT: LegalSection = { h: 'Contact us', p: ['Chesapeake Wellness Center, 251 S. Bohemia Ave., Cecilton, MD 21913, or 105 East Main Street, Elkton, MD 21921. Phone: 410-275-8156.'] };

export const LEGAL: LegalDoc[] = [
  {
    slug: 'privacy', title: 'Privacy Policy', short: 'Privacy Policy', eyebrow: 'Legal', updated: UPDATED,
    lede: 'How we collect, use and protect information when you use our website.',
    description: 'Privacy Policy for Chesapeake Wellness Center in Elkton and Cecilton, Maryland: what we collect on this website, how we use it and your choices.',
    sections: [
      { h: 'Our commitment', p: ['Chesapeake Wellness Center is committed to protecting your privacy. This policy explains how this website handles information. By using the site you agree to the practices described here. This policy covers our website only. How we handle your health records is explained in our Notice of Privacy Practices.'] },
      { h: 'Information we collect', p: ['We collect information you choose to give us, such as your name, email address, phone number and the message you send through our forms. Our systems may also log technical details such as your IP address, browser type and the pages you visit.', 'Please do not put sensitive medical details in website forms. If you post information in a public area, other people may be able to see it.'] },
      { h: 'How we use information', list: ['To run and improve this website', 'To answer your questions and schedule appointments', 'To tell you about our services, where you have agreed to hear from us', 'To meet legal and insurance requirements'], p: ['We do not sell or rent our patient or contact lists. We may share information with trusted partners who help us run the site and who must keep it confidential. We may share information without notice when the law requires it.'] },
      { h: 'Cookies', p: ['We use cookies to remember your choices and to make the site work well. You can change your cookie choices at any time using the Cookie settings link in the footer. See our Cookie Policy for details.'] },
      { h: 'Security', p: ['We use controlled servers and encryption such as SSL when information travels between you and our site. No method of sending data over the internet is completely secure, so we cannot promise absolute security.'] },
      { h: 'Your choices', list: ['Ask us to correct or delete information you sent through our forms', 'Opt out of messages about our services at any time', 'Refuse or delete cookies in your browser or in our Cookie settings'] },
      { h: 'Children', p: ['This website is for adults. We do not knowingly collect information from children through the site.'] },
      { h: 'Changes to this policy', p: ['We may update this policy from time to time. The date at the top shows when it last changed. Please check back now and then.'] },
      CONTACT,
    ],
  },
  {
    slug: 'terms', title: 'Terms & Conditions', short: 'Terms & Conditions', eyebrow: 'Legal', updated: UPDATED,
    lede: 'The rules for using our website and online resources.',
    description: 'Terms and Conditions for using the Chesapeake Wellness Center website in Elkton and Cecilton, Maryland.',
    sections: [
      { h: 'Acceptance of these terms', p: ['By using this website you agree to these terms. They cover the site, our services information and our online resources. We aim to give you a safe, respectful and clear experience.'] },
      { h: 'Changes to these terms', p: ['We may change these terms, and any notices on the site, from time to time. The date at the top shows the latest version.'] },
      { h: 'Links to other sites', p: ['Our site may link to other websites. We do not control them and are not responsible for their content or changes. A link is a convenience and does not mean we endorse the site.'] },
      { h: 'Acceptable use', list: ['Do not use the site for anything unlawful', 'Do not damage, overload or disrupt the site', 'Do not try to get information that we did not mean to give you'] },
      { h: 'Content you send us', p: ['If you submit a review, message or other content, keep it relevant and respectful. Please do not include any of the following:'], list: ['Personal health or contact details', 'Offensive, threatening or discriminatory material', 'Advertising or spam', 'Anything illegal, or references to legal disputes'], },
      { h: 'Not medical advice', p: ['Information on this site is general and may contain errors. It is not a substitute for advice from a qualified professional. See our Medical Disclaimer. In an emergency, call 911.'] },
      { h: 'Disclaimer of liability', p: ['The site is provided \u201cas is.\u201d To the fullest extent the law allows, we are not responsible for damages that come from using it. If you are not satisfied with the site, the remedy is to stop using it.'] },
      { h: 'Trademarks and rights', p: ['Company and product names on the site belong to their owners. All rights not expressly given are reserved.'] },
      CONTACT,
    ],
  },
  {
    slug: 'cookie-policy', title: 'Cookie Policy', short: 'Cookie Policy', eyebrow: 'Legal', updated: UPDATED,
    lede: 'What cookies are, how we use them and how you can change your choices.',
    description: 'Cookie Policy for the Chesapeake Wellness Center website, with details on the cookie categories and how to manage your choices.',
    sections: [
      { h: 'What are cookies?', p: ['Cookies are small text files that a website stores on your device. They cannot run programs or carry viruses, and only the site that created a cookie can read it.'] },
      { h: 'Categories we use', list: ['Necessary: keep the site working and remember your cookie choices. These are always on', 'Preferences: remember settings that make the site easier to use', 'Analytics: help us understand how the site is used so we can improve it', 'Marketing: help us measure and show relevant information about our services'], p: ['Only necessary cookies are set until you choose otherwise. We do not set analytics or marketing cookies without your consent.'] },
      { h: 'Your choices', p: ['When you first visit, a banner lets you accept all, reject non-essential cookies or pick categories. You can change your mind at any time with the Cookie settings link in the footer. You can also block or delete cookies in your browser settings, though parts of the site may not work as expected.'] },
      { h: 'How long choices last', p: ['We remember your cookie choice for about 12 months, then we ask again.'] },
      CONTACT,
    ],
  },
  {
    slug: 'notice-of-privacy-practices', title: 'Notice of Privacy Practices', short: 'Notice of Privacy Practices', eyebrow: 'Patient Privacy', updated: UPDATED,
    lede: 'How medical information about you may be used and shared, and how you can get access to it.',
    description: 'HIPAA Notice of Privacy Practices for Chesapeake Wellness Center patients in Elkton and Cecilton, Maryland.',
    sections: [
      { h: 'Our duty to you', p: ['We are required by law to keep your health information private, to give you this notice and to follow its terms. This is a summary notice. Our practice may give you a full copy at your visit, and you may ask for one at any time.'] },
      { h: 'How we may use and share your information', list: ['Treatment: sharing information among the providers and staff who care for you, and with other providers involved in your care', 'Payment: billing you or your insurer, including Medicare and Medicaid', 'Health care operations: running the practice, quality review and training', 'As required by law, for public health, or to prevent a serious threat to health or safety'], p: ['For other uses, such as marketing, we will ask for your written permission first, and you may take it back at any time.'] },
      { h: 'Your rights', list: ['See and get a copy of your health records', 'Ask us to correct information you think is wrong', 'Ask for private ways to contact you', 'Ask us to limit certain uses and sharing', 'Get a list of certain times we have shared your information', 'Get a paper copy of this notice', 'Make a complaint if you feel your privacy rights were not respected. You will not be treated differently for complaining'] },
      { h: 'Substance use disorder records', p: ['Records about substance use disorder treatment may have extra protections under federal law. We will explain these when we ask you to sign forms for our addiction medicine program.'] },
      { h: 'Complaints', p: ['You may complain to our practice using the contact details below, or to the U.S. Department of Health and Human Services Office for Civil Rights.'] },
      CONTACT,
    ],
  },
  {
    slug: 'medical-disclaimer', title: 'Medical Disclaimer', short: 'Medical Disclaimer', eyebrow: 'Legal', updated: UPDATED,
    lede: 'Important information about the health content on this website.',
    description: 'Medical Disclaimer for the Chesapeake Wellness Center website. Website content is general information and not medical advice.',
    sections: [
      { h: 'General information only', p: ['The articles, service pages and other health content on this site are for general information. They do not give medical advice and are not a diagnosis or a treatment plan.'] },
      { h: 'See a provider', p: ['Always talk with a qualified health professional about your own health. Do not delay or ignore care because of something you read here.'] },
      { h: 'Emergencies', p: ['If you think you are having a medical emergency, call 911 or go to the nearest emergency room. Do not use this website or a contact form to get emergency help.'] },
      { h: 'No provider relationship', p: ['Using this website or sending us a message does not create a provider and patient relationship. That begins only when you are seen as a patient of the practice.'] },
      { h: 'Accuracy', p: ['We work to keep information correct and current, but medicine changes and errors can occur. Information about insurance and services may change, so please call us to confirm.'] },
      CONTACT,
    ],
  },
  {
    slug: 'accessibility', title: 'Accessibility Statement', short: 'Accessibility', eyebrow: 'Legal', updated: UPDATED,
    lede: 'Our goal is a website that everyone can use.',
    description: 'Accessibility Statement for the Chesapeake Wellness Center website. Tell us if you have trouble using any part of it.',
    sections: [
      { h: 'Our goal', p: ['We want everyone to be able to use this website, including people who use assistive technology. We work toward the Web Content Accessibility Guidelines (WCAG) 2.1, level AA.'] },
      { h: 'What we do', list: ['Use clear headings and a logical page order', 'Make pages usable with a keyboard', 'Give images text descriptions', 'Use text and colors with strong contrast', 'Respect your device setting for reduced motion'] },
      { h: 'Tell us about a problem', p: ['If something on this site is hard for you to use, please call us at 410-275-8156 and we will help you another way, or tell us what to fix.'] },
      CONTACT,
    ],
  },
];

export const legalDoc = (slug: string) => LEGAL.find((d) => d.slug === slug)!;
