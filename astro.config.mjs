// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Old WordPress addresses keep working after launch (good for search rankings)
  redirects: {
    '/about-practice': '/about',
    '/contact-us': '/contact',
    '/terms-condition': '/terms',
    '/privacy-policy': '/privacy',
    '/services/diabetes': '/services/diabetes-blood-pressure',
    '/services/high-blood-pressure': '/services/diabetes-blood-pressure',
    '/services/family-practice-medicine': '/services/family-medicine',
    '/services/kidney-stones': '/services/kidney-stone-treatment',
    '/services/labcorp': '/services/on-site-labcorp-testing',
    '/services/physicals': '/services/physicals-wellness',
    '/services/addiction-recovery-program': '/services/addiction-medicine',
    '/services/ed': '/services/testosterone-shots',
    '/services/osteopathic-manipulative-treatment-omt': '/services/joint-pain',
    '/providers/paul-katz-do-dfasam-faca': '/providers/paul-katz-do',
    '/finding-a-chronic-lower-back-stiffness-alignment-doctor-near-me-how-osteopathic-care-restores-mobility': '/blog/finding-a-chronic-lower-back-stiffness-alignment-doctor-near-me-how-osteopathic-care-restores-mobility',
    '/uncontrolled-blood-sugar-symptoms-who-to-see-in-elkton-md': '/blog/uncontrolled-blood-sugar-symptoms-who-to-see-in-elkton-md',
    '/suboxone-doctor-accepting-maryland-medicaid': '/blog/suboxone-doctor-accepting-maryland-medicaid',
    '/high-blood-pressure-spike-headaches-cecilton-elkton-md': '/blog/high-blood-pressure-spike-headaches-cecilton-elkton-md',
    '/primary-care-doctor-taking-maryland-physicians-care-medicaid': '/blog/primary-care-doctor-taking-maryland-physicians-care-medicaid',
    '/severe-flank-pain-treatment-cecilton-md': '/blog/severe-flank-pain-treatment-cecilton-md',
    '/suboxone-addiction-clinic-accepting-medicaid-in-elkton-md': '/blog/suboxone-addiction-clinic-accepting-medicaid-in-elkton-md',
    '/severe-body-aches-and-joint-stiffness-find-a-hands-on-doctor-near-you': '/blog/severe-body-aches-and-joint-stiffness-find-a-hands-on-doctor-near-you',
    '/fast-blood-test-lab-near-main-street-elkton-quick-on-site-diagnostic-testing-at-chesapeake-wellness-center': '/blog/fast-blood-test-lab-near-main-street-elkton-quick-on-site-diagnostic-testing-at-chesapeake-wellness-center',
    '/sharp-lower-back-pain-passing-kidney-stones-in-cecilton-md-what-to-expect-and-when-to-seek-care': '/blog/sharp-lower-back-pain-passing-kidney-stones-in-cecilton-md-what-to-expect-and-when-to-seek-care',
    '/understanding-how-suboxone-helps-patients-kick-opioid-addiction': '/blog/understanding-how-suboxone-helps-patients-kick-opioid-addiction',
    '/5-ways-to-prevent-common-diabetes-complications': '/blog/5-ways-to-prevent-common-diabetes-complications',
    '/5-things-you-can-do-to-help-prevent-kidney-stones': '/blog/5-things-you-can-do-to-help-prevent-kidney-stones',
    '/how-often-should-i-have-pap-smear-and-hpv-testing': '/blog/how-often-should-i-have-pap-smear-and-hpv-testing'
  },
  integrations: [react()],
  vite: {
    plugins: [tailwindcss()],
  },
});
