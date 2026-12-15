/**
 * Privacy policy and terms: the client's own text (Privacy Policy and Terms & Conditions docx, Dec 2026).
 * `**Label.**` at the start of a paragraph renders as a bold lead-in. Open items: docs/CONTENT-TO-CONFIRM.md.
 */
export type LegalBlock = { h: string; id: string; body: (string | string[])[] };
export type LegalDoc = { eyebrow: string; title: string; intro: string; updated: string; sections: LegalBlock[] };

const ENTITY = 'AffinityCore Consulting LLC, doing business as AffinityCore Billers';
const EMAIL = 'info@affinitycorebillers.com';
const ADDRESS = '5830 Granite Pkwy, STE 100 - 219, Plano, TX 75024';

export const PRIVACY: LegalDoc = {
  eyebrow: '/ Privacy policy',
  title: 'How we handle your information.',
  intro: 'What personal information we collect through this website, how we use and share it, and the choices you have. Patient information we handle for clients is covered by our client agreements and Business Associate Agreements, not by this policy.',
  updated: 'December 15, 2026',
  sections: [
    { h: 'Who we are', id: 'who-we-are', body: [
      `This website, https://affinitycorebillers.com/ (the “Site”), is operated by ${ENTITY} (“we”, “us”, “our”). This Privacy Policy explains what personal information we collect through the Site, how we use and share it, and the choices you have. By using the Site, you acknowledge this Policy. Our Terms of Service also apply.`,
    ] },
    { h: 'Scope and health information', id: 'scope', body: [
      'This Policy covers information collected through the Site and our related marketing communications. It does not cover information we handle on behalf of healthcare clients while performing services for them. That information is governed by our written agreements with those clients, including Business Associate Agreements (BAAs) where required by HIPAA.',
      'Please do not submit protected health information (PHI), patient names, medical record details, insurance IDs, or Social Security numbers through the Site’s forms, chat, or email. The Site is a business-to-business website and is not designed to receive PHI. If you need to share PHI with us, contact us first so we can arrange a compliant, secure channel.',
    ] },
    { h: 'Information we collect', id: 'information-we-collect', body: [
      '**Information you provide.** When you fill out a form, request a demo or quote, subscribe to updates, or contact us, we may collect your name, business email address, phone number, company name, job title, and the content of your message.',
      '**Information collected automatically.** When you visit the Site, we and our service providers may collect your IP address, browser type and version, device type, operating system, pages viewed, referring page, date and time of visit, time spent on pages, and similar diagnostic data.',
      '**Cookies and similar technologies.** We use cookies, pixels, tags, and scripts as described in Section 5.',
      '**Location.** We may infer your approximate location (city or region) from your IP address. We do not collect precise device location.',
      'We do not knowingly collect sensitive personal information such as government ID numbers, financial account numbers, or health information through the Site.',
    ] },
    { h: 'How we use information', id: 'how-we-use-it', body: [
      'We use personal information to:',
      ['operate, maintain, and secure the Site;', 'respond to inquiries and provide requested information, demos, or proposals;', 'provide customer support and communicate about our services;', 'send newsletters, marketing, and promotional messages (you can opt out at any time);', 'analyze Site usage and improve our content, services, and user experience;', 'detect, prevent, and address fraud, abuse, and technical issues;', 'comply with legal obligations, resolve disputes, and enforce our agreements; and', 'for any other purpose described when you provide the information or with your consent.'],
    ] },
    { h: 'Cookies, analytics, and advertising', id: 'cookies', body: [
      'We use the following categories of cookies and similar technologies:',
      ['Strictly necessary: needed for the Site to function and stay secure.', 'Preference: remember your settings.', 'Analytics: help us understand how visitors use the Site. We may use analytics providers such as Google Analytics.', 'Advertising and remarketing: we may use advertising or remarketing tools such as Google Ads, the LinkedIn Insight Tag, or the Meta Pixel to measure campaigns and show relevant ads on other sites.'],
      '**Your choices.** You can block or delete cookies in your browser settings, though some parts of the Site may not work properly. You can opt out of Google Analytics using the Google Analytics Opt-out Browser Add-on. Where required by law, we honor browser opt-out signals such as Global Privacy Control (GPC) as a request to opt out of the sale or sharing of personal information for targeted advertising.',
    ] },
    { h: 'How we share information', id: 'sharing', body: [
      'We do not sell personal information for money. We may share personal information as follows:',
      ['Service providers that help us run the Site and our business, such as hosting, analytics, email and CRM, scheduling, and IT support providers. They may use the information only to perform services for us.', 'Advertising and analytics partners, where we use the tools described in Section 5. Under some state laws, this may be considered “sharing” for cross-context behavioral advertising, and you can opt out as described in Section 9.', 'Affiliates under common ownership with us.', 'Legal and safety: to comply with law, respond to lawful requests from public authorities, or protect the rights, property, or safety of us, our clients, or others.', 'Business transfers: in connection with a merger, acquisition, financing, or sale of assets, in which case your information may be transferred to the successor.', 'With your consent or at your direction, including displaying a client’s name or logo on the Site with that client’s permission.'],
    ] },
    { h: 'Data retention', id: 'retention', body: [
      'We keep personal information only as long as needed for the purposes in this Policy, including to meet legal, accounting, or reporting requirements, resolve disputes, and enforce our agreements. Inquiry and contact records are generally retained for 24 months after our last interaction unless a longer period is required. Usage data is generally retained for a shorter period, or in aggregated form.',
    ] },
    { h: 'Security', id: 'security', body: [
      'We use reasonable administrative, technical, and physical safeguards to protect personal information. No method of transmission or storage is completely secure, so we cannot guarantee absolute security. Please do not send sensitive information through the Site’s general forms or email.',
    ] },
    { h: 'Your privacy rights', id: 'your-rights', body: [
      '**U.S. state residents.** Depending on where you live (for example, California, Colorado, Connecticut, Virginia, Texas, and other states with comprehensive privacy laws), you may have the right to:',
      ['know and access the personal information we hold about you;', 'correct inaccurate personal information;', 'delete your personal information, subject to legal exceptions;', 'obtain a portable copy of your information;', 'opt out of the sale or sharing of personal information, and of targeted advertising or profiling; and', 'not be discriminated against for exercising your rights.'],
      'We do not use or disclose sensitive personal information for purposes that would require a right to limit under California law.',
      '**EEA, UK, and similar jurisdictions.** If you are in the European Economic Area or United Kingdom, you may also have the right to object to or restrict processing, withdraw consent, and lodge a complaint with your local data protection authority. Where required, our legal bases for processing are your consent, our legitimate interests in operating and promoting our business, performance of a contract, and compliance with legal obligations.',
      `**How to exercise your rights.** Email us at ${EMAIL} with the subject line “Privacy Request.” We may need to verify your identity before acting on your request. You may use an authorized agent to submit a request on your behalf, and if we deny a request you may appeal by replying to our response with the subject line “Appeal.” We aim to respond within 45 days, or sooner where the law requires.`,
    ] },
    { h: 'Marketing communications', id: 'marketing', body: [
      `We send marketing emails only in accordance with applicable law, including CAN-SPAM. Every marketing email includes an unsubscribe link, and you can also opt out by emailing ${EMAIL}. Opting out of marketing will not stop transactional or service-related messages.`,
    ] },
    { h: 'International transfers', id: 'international', body: [
      'We are based in the United States, and information we collect may be processed and stored in the United States and other countries where we or our service providers operate, which may have different data protection laws than your country. Where required, we use appropriate safeguards for these transfers.',
    ] },
    { h: 'Third-party links', id: 'links', body: [
      'The Site may link to websites we do not control. We are not responsible for their content or privacy practices, and we encourage you to read their privacy policies.',
    ] },
    { h: 'Children’s privacy', id: 'children', body: [
      'The Site is intended for business users and is not directed to anyone under 18. We do not knowingly collect personal information from children. If you believe a child has provided us with personal information, contact us and we will delete it.',
    ] },
    { h: 'Changes to this policy', id: 'changes', body: [
      'We may update this Policy from time to time. We will post the updated version on this page with a new effective date. If changes are material, we will provide additional notice, such as a notice on the Site or an email where appropriate. Continued use of the Site after changes take effect means you accept the updated Policy.',
    ] },
    { h: 'Contact us', id: 'contact', body: [
      ENTITY,
      [`Email: ${EMAIL}`, `Address: ${ADDRESS}`],
    ] },
  ],
};

export const TERMS: LegalDoc = {
  eyebrow: '/ Terms and conditions',
  title: 'The terms for using this website.',
  intro: 'These Terms of Service govern your access to and use of affinitycorebillers.com. Together with our Privacy Policy, they form your agreement with us. Our services themselves are provided under a separate written agreement.',
  updated: 'December 15, 2026',
  sections: [
    { h: 'Introduction and acceptance', id: 'acceptance', body: [
      `Welcome to AffinityCore Billers. These Terms of Service (“Terms”) govern your access to and use of https://affinitycorebillers.com/ (the “Site”), operated by ${ENTITY} (“Company”, “we”, “us”, “our”). Together with our Privacy Policy, these Terms form your agreement with us. By accessing or using the Site, you confirm that you have read and agree to be bound by them. If you do not agree, please do not use the Site, and contact us at ${EMAIL} if you would like to discuss a solution.`,
    ] },
    { h: 'The Site and our services', id: 'services', body: [
      'The Site provides information about our healthcare revenue cycle management and related consulting services. Content on the Site is for general information only and is not legal, medical, coding, billing, tax, or compliance advice. Our actual services are provided only under a separate written agreement, such as a services agreement or statement of work, signed by both parties. If anything in these Terms conflicts with such a written agreement, the written agreement controls for those services.',
    ] },
    { h: 'Eligibility', id: 'eligibility', body: [
      'The Site is intended for business use by individuals who are at least eighteen (18) years old. By using the Site, you represent that you meet this requirement and have the authority to enter into these Terms, including on behalf of any organization you represent.',
    ] },
    { h: 'No protected health information', id: 'no-phi', body: [
      'The Site is not designed to receive protected health information (PHI) or other sensitive personal data. Do not submit PHI, patient information, medical records, insurance IDs, Social Security numbers, or payment card data through the Site’s forms, chat, or email. Any PHI shared in connection with our services must be exchanged only after a Business Associate Agreement (BAA) is in place and through a secure channel we designate. We are not responsible for information you submit in violation of this section.',
    ] },
    { h: 'Communications', id: 'communications', body: [
      `If you submit your contact details, you agree that we may contact you about your inquiry. We will send you marketing or promotional messages only where permitted by law, and you can opt out of them at any time by using the unsubscribe link in any message or by emailing ${EMAIL}. Opting out of marketing does not affect messages about an active inquiry or services.`,
    ] },
    { h: 'Fees and refunds', id: 'fees', body: [
      'The Site does not currently offer online purchases. Fees for our services, billing terms, and any refund or cancellation rights are set out in the applicable written services agreement.',
    ] },
    { h: 'Submissions and feedback', id: 'submissions', body: [
      'If you send us information through the Site, such as inquiry details, suggestions, ideas, or feedback (“Submissions”), you confirm that you have the right to share it. You grant us a non-exclusive, worldwide, royalty-free, perpetual license to use Submissions to respond to you, operate and improve our business, and develop our services, without any obligation to you. Submissions that you intend to be confidential should not be sent through the Site; confidential information should be shared only under a signed non-disclosure or services agreement. Personal information in Submissions is handled according to our Privacy Policy.',
    ] },
    { h: 'Intellectual property', id: 'intellectual-property', body: [
      'The Site and its content, including text, graphics, logos, designs, layout, and software, are owned by Company or its licensors and are protected by copyright, trademark, and other laws. The names “AffinityCore Billers” and “AffinityCore Billers” and related logos are our trademarks. You may view and print Site content for your own internal, non-commercial business use. You may not copy, modify, distribute, republish, reverse engineer, or create derivative works from the Site or its content, or use our trademarks, without our prior written permission.',
    ] },
    { h: 'Prohibited uses', id: 'prohibited-uses', body: [
      'You may use the Site only for lawful purposes and in accordance with these Terms. You agree not to:',
      ['violate any applicable law or regulation;', 'impersonate us, our personnel, or any other person or entity;', 'submit false, misleading, fraudulent, or harmful information;', 'send spam, chain letters, or unsolicited promotional material through the Site;', 'use any robot, spider, scraper, or other automated means to access or copy the Site, except standard search engine indexing;', 'attempt to gain unauthorized access to the Site, our servers, or any connected system, or interfere with or disrupt them;', 'introduce viruses or other malicious or harmful code;', 'launch denial-of-service or similar attacks, or otherwise overburden or impair the Site; or', 'use the Site to harm, or attempt to harm, minors in any way.'],
    ] },
    { h: 'Third-party links and services', id: 'links', body: [
      'The Site may link to or integrate third-party websites and services (such as scheduling or analytics tools) that we do not own or control. We are not responsible for their content, policies, or practices, and your use of them is at your own risk and subject to their terms.',
    ] },
    { h: 'Copyright policy and DMCA notices', id: 'dmca', body: [
      `We respect the intellectual property rights of others. If you believe that content on the Site infringes your copyright, send a written notice to our designated agent at ${EMAIL} with the subject line “Copyright Infringement” that includes, as required by 17 U.S.C. § 512(c)(3):`,
      ['your physical or electronic signature, or that of a person authorized to act for the copyright owner;', 'a description of the copyrighted work you claim was infringed;', 'the specific URL or location on the Site of the allegedly infringing material;', 'your address, telephone number, and email address;', 'a statement that you have a good-faith belief that the use is not authorized by the copyright owner, its agent, or the law; and', 'a statement, under penalty of perjury, that the information in your notice is accurate and that you are the copyright owner or authorized to act on the owner’s behalf.'],
      'Knowingly misrepresenting that material is infringing may make you liable for damages, including costs and attorneys’ fees.',
    ] },
    { h: 'Disclaimer of warranties', id: 'disclaimers', body: [
      'THE SITE AND ALL CONTENT ARE PROVIDED “AS IS” AND “AS AVAILABLE,” WITHOUT WARRANTIES OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING IMPLIED WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, AND NON-INFRINGEMENT. WE DO NOT WARRANT THAT THE SITE WILL BE ACCURATE, COMPLETE, UNINTERRUPTED, SECURE, OR ERROR-FREE, OR THAT IT WILL BE FREE OF VIRUSES OR OTHER HARMFUL COMPONENTS. YOUR USE OF THE SITE IS AT YOUR SOLE RISK. THIS SECTION DOES NOT AFFECT ANY WARRANTIES THAT CANNOT BE EXCLUDED UNDER APPLICABLE LAW.',
    ] },
    { h: 'Limitation of liability', id: 'liability', body: [
      'TO THE FULLEST EXTENT PERMITTED BY LAW, COMPANY AND ITS OFFICERS, DIRECTORS, MEMBERS, EMPLOYEES, AND AGENTS WILL NOT BE LIABLE FOR ANY INDIRECT, INCIDENTAL, SPECIAL, CONSEQUENTIAL, OR PUNITIVE DAMAGES, OR FOR ANY LOSS OF PROFITS, REVENUE, DATA, OR GOODWILL, ARISING OUT OF OR RELATED TO YOUR USE OF, OR INABILITY TO USE, THE SITE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGES. OUR TOTAL LIABILITY FOR ANY CLAIM RELATING TO THE SITE WILL NOT EXCEED ONE HUNDRED U.S. DOLLARS (US$100). LIABILITY FOR SERVICES IS GOVERNED BY THE APPLICABLE WRITTEN SERVICES AGREEMENT. SOME JURISDICTIONS DO NOT ALLOW CERTAIN LIMITATIONS, SO SOME OF THE ABOVE MAY NOT APPLY TO YOU.',
    ] },
    { h: 'Indemnification', id: 'indemnity', body: [
      'You agree to defend, indemnify, and hold harmless Company and its officers, members, employees, and agents from any claims, damages, liabilities, and expenses (including reasonable attorneys’ fees) arising from your misuse of the Site, your violation of these Terms, or your violation of any law or third-party right.',
    ] },
    { h: 'Termination', id: 'termination', body: [
      'We may suspend or restrict your access to the Site at any time, without notice, for any reason, including breach of these Terms. You may stop using the Site at any time. Provisions that by their nature should survive termination, including intellectual property, disclaimers, limitation of liability, indemnification, and governing law, will survive.',
    ] },
    { h: 'Governing law and disputes', id: 'governing-law', body: [
      'These Terms are governed by the laws of the State of Texas, United States, without regard to its conflict-of-law rules. You and Company agree that any dispute arising out of or relating to these Terms or the Site will be brought exclusively in the state or federal courts located in Collin County, Texas, and you consent to the personal jurisdiction of those courts.',
    ] },
    { h: 'Changes to the Site and to these Terms', id: 'changes', body: [
      'We may modify, suspend, or discontinue any part of the Site at any time without notice or liability. We may update these Terms by posting the revised version on this page with a new effective date. Your continued use of the Site after changes take effect means you accept the revised Terms.',
    ] },
    { h: 'General', id: 'general', body: [
      'These Terms, together with the Privacy Policy and any applicable written services agreement, are the entire agreement between you and us regarding the Site. If any provision is held invalid or unenforceable, the rest will remain in effect. Our failure to enforce a provision is not a waiver of it. You may not assign these Terms without our consent; we may assign them in connection with a merger, acquisition, or sale of assets.',
    ] },
    { h: 'Contact us', id: 'contact', body: [
      ENTITY,
      [`Email: ${EMAIL}`, `Address: ${ADDRESS}`],
    ] },
  ],
};

export const ACCESSIBILITY: LegalDoc = {
  eyebrow: '/ Accessibility',
  title: 'Accessibility statement.',
  intro: 'AffinityCore Billers wants everyone, including people with disabilities, to be able to use this website. We work to meet the Web Content Accessibility Guidelines (WCAG) 2.1 at Level AA, the standard referenced for websites under the Americans with Disabilities Act (ADA).',
  updated: 'November 18, 2026',
  sections: [
    { h: 'Our standard', id: 'standard', body: [
      'We design, build and test this site against WCAG 2.1 Level AA, and we follow the newer WCAG 2.2 Level AA criteria where they apply.',
      'Accessibility is part of how we publish, not a one-time project. We review new pages and features before they go live.',
    ] },
    { h: 'What we have done', id: 'measures', body: [
      ['A “Skip to main content” link at the top of every page', 'Every link, button, menu and form works with a keyboard, with a visible focus outline', 'Text and controls meet AA colour-contrast ratios', 'Form fields have labels, required fields are marked, and errors are announced', 'Images have text alternatives; decorative images are hidden from screen readers', 'Pages use headings, landmarks and lists so screen readers can navigate them', 'A “Pause animations” control in the footer and at the top of the page; the site also follows your device’s reduce-motion setting', 'Layouts reflow on phones, tablets and at up to 400% zoom without sideways scrolling'],
    ] },
    { h: 'Known limitations', id: 'limitations', body: [
      'Some illustrated widgets show sample claim forms and charts with small decorative text. The information they illustrate is also given in the surrounding text.',
      'Links to payer, government and other third-party websites lead to content we don’t control and may not meet the same standard.',
    ] },
    { h: 'Tell us about a problem', id: 'feedback', body: [
      'If anything on this site is hard to use, or you need information in another format, please tell us and we’ll help.',
      ['Email: info@affinitycorebillers.com', 'Phone: 214-851-2698', 'Mail: AffinityCore Billers, 5830 Granite Pkwy, STE 100 - 219, Plano, TX 75024'],
      'Please include the page address and a short description of the problem. We aim to reply within five business days.',
    ] },
    { h: 'Assessment', id: 'assessment', body: [
      'This site was last reviewed on November 18, 2026 using automated testing (axe-core) across every page at desktop and phone sizes, plus manual keyboard, zoom and reduced-motion checks.',
    ] },
  ],
};
