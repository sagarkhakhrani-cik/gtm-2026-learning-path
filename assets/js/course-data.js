// Course metadata shared by the landing page and the module pages.
// Exams are a separate website (see the exam-site folder) and are not linked from here.
// "lessons" must match the number of <section class="lesson"> blocks in each module file.
// "time" values are rough planning estimates, not measured durations.
window.COURSE = {
  title: 'Google Tag Manager 2026 Learning Path',
  modules: [
    { n: 1, file: '01-foundations.html', title: 'Tag Management Foundations', lessons: 3, time: '45 to 60 min', level: 'Beginner',
      summary: 'Why tag management exists, how tags, triggers, and variables fit together, and how accounts, containers, and workspaces are organised.' },
    { n: 2, file: '02-lab-setup.html', title: 'Your Local Lab and Installing GTM', lessons: 3, time: '60 to 90 min', level: 'Beginner',
      summary: 'Run the Kettle & Leaf practice website on localhost, install your container, and learn Preview mode with Tag Assistant.' },
    { n: 3, file: '03-data-layer.html', title: 'The Data Layer', lessons: 3, time: '60 to 90 min', level: 'Intermediate',
      summary: 'Design and implement a data layer, push events from the practice site, and read values with Data Layer Variables.' },
    { n: 4, file: '04-triggers-variables.html', title: 'Triggers and Variables in Depth', lessons: 3, time: '75 to 100 min', level: 'Intermediate',
      summary: 'Page lifecycle, click, form, scroll, visibility, timer, and history triggers, plus the variable types that make tags reusable.' },
    { n: 5, file: '05-ga4.html', title: 'Google Analytics 4 with GTM', lessons: 3, time: '90 to 120 min', level: 'Intermediate',
      summary: 'Deploy the Google tag, send GA4 events with parameters, and implement the ecommerce funnel end to end.' },
    { n: 6, file: '06-pixels.html', title: 'Advertising Pixels and Third-Party Tags', lessons: 4, time: '90 to 120 min', level: 'Intermediate',
      summary: 'The tag categories most industries deploy: ad conversions, remarketing pixels, customer engagement SDKs, and UX tools.' },
    { n: 7, file: '07-custom-html-dom.html', title: 'Custom HTML, JavaScript, and the DOM', lessons: 4, time: '90 to 120 min', level: 'Advanced',
      summary: 'Use HTML DOM concepts inside GTM: Custom HTML tags, Custom JavaScript variables, DOM scraping, and sandboxed templates.' },
    { n: 8, file: '08-consent.html', title: 'Consent and Privacy', lessons: 3, time: '60 to 90 min', level: 'Advanced',
      summary: 'Consent Mode signals, the Consent Initialization trigger, tag consent settings, and testing a consent banner locally.' },
    { n: 9, file: '09-qa-governance.html', title: 'QA, Debugging, and Governance', lessons: 3, time: '60 to 90 min', level: 'Advanced',
      summary: 'A repeatable debugging workflow, workspaces, versions, environments, naming conventions, permissions, and audits.' },
    { n: 10, file: '10-server-side-capstone.html', title: 'Server-Side Tagging and Capstone', lessons: 3, time: '120 to 180 min', level: 'Advanced',
      summary: 'Server-side concepts, single-page app and cross-domain patterns, and a capstone build on the practice site.' }
  ]
};
