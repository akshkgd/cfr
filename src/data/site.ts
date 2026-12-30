// Landing page का content
// Apply के हर बटन का अपना UTM: campaign = page, term = बटन, content = mentorship
export const applyUrl = (page: string, button: string, program = '') =>
  `/apply-now?${new URLSearchParams({ utm_source: 'codekaro', utm_medium: 'website', utm_campaign: page, utm_term: button, ...(program && { utm_content: program }) })}`;
export const CALLBACK_URL = '#'; // TODO: call back माँगने का असली लिंक (form या WhatsApp)
// discovery call का checkout; ashishshukla.dev/apply का form भी यही मान भेजता है
export const CALL_PRICE = '₹99'; // checkout पर रकम बदले तो यहाँ भी बदलें
export const CHECKOUT = {
  url: 'https://learn.ashishshukla.dev/checkout',
  fields: { batchId: '8e35d304-02e5-406d-a3fc-0d7a167ed1c5', successUrl: 'https://ashishshukla.dev/success', site: 'ashishshukla.dev' },
};
export const PRICE = 70000; // mentorship की पूरी फ़ीस, सारे tax मिलाकर; आधी शुरू में, आधी placement के बाद
export const EMAIL = 'info@codekaro.in';
export const PHONE = '+91 94529 59744';
export const WHATSAPP_URL = `https://wa.me/${PHONE.replace(/\D/g, '')}`;
export const REFUND_URL = '#'; // TODO: Refund Policy पेज का लिंक
export const TERMS_URL = '#'; // TODO: Terms & Conditions पेज का लिंक
export const PRIVACY_URL = '#'; // TODO: Privacy Policy पेज का लिंक
export const ABOUT_URL = '#'; // TODO: About us पेज का लिंक
export const LOGIN_URL = '#'; // TODO: असली login लिंक

// TODO: हर track के "Know more" के लिए डिटेल पेज का लिंक (more)
export const programs = [
  { id: 'frontend', name: 'Frontend Mentorship', more: '#' },
  { id: 'backend', name: 'Backend Mentorship', more: '/backend' },
  { id: 'genai', name: 'GenAI Mentorship', more: '#' },
];

// sum: home के कार्ड पर एक लाइन; who: course page की पूरी list
export const details: Record<string, { title: string; sum: string; who: string[] }> = {
  frontend: {
    title: 'Build interfaces you can defend in any interview',
    sum: 'For developers who want a stronger frontend or full stack role.',
    who: [
      'Frontend engineers aiming for a stronger role',
      'Backend engineers who want to move to frontend or full stack',
      'Developers working on an old tech stack',
    ],
  },
  backend: {
    title: 'Design APIs and services that hold up in production',
    sum: 'For developers and test engineers moving to backend or full stack.',
    who: [
      'Frontend engineers who want to move to backend or full stack',
      'Developers working on an old tech stack',
      'Test engineers who want to move into development',
    ],
  },
  genai: {
    title: 'Build AI features that work inside real products',
    sum: 'For developers who want to build AI products or move to GenAI roles.',
    who: [
      'Backend engineers who want to work with AI',
      'Frontend engineers who want to build AI products',
      'Full stack developers aiming for GenAI roles',
    ],
  },
};

export type Story = { name: string; role: string; photo: string; video?: string; thumb?: string; alt?: string; from?: string; to?: string; headline?: string; text?: string; companies?: { name: string }[] };

export const feedback = [
  {"name": "Prateek Jangid", "role": "Marketing Strategist & Content Writer", "id": "prateekcareer", "quote": "I was impressed by his ability to break down complex concepts in web development and make them easily understandable."},
  {"name": "Manjiri Pund", "role": "Frontend Developer", "id": "manjiripund", "quote": "Initially I didn't had any clue about CSS , i started with a complete blank mind but after attending all the 5 days live session I am able to do lots of stuff like creating a clone of website like instagram , LinkedIn"},
  {"name": "Darsh Parikh", "role": "Full Stack Developer", "id": "darshparikh11", "quote": "Ashish sir's teaching style made each 1-hour session impactful and never felt monotonous."},
  {"name": "Bhagvendra Singh Parihar", "role": "Backend Engineer at Funngro", "id": "bhagvendra-singh", "quote": "I have achieved this certificate after the completion of one month Web development course and also achieved much more knowledge and now feeling much confident. Thanks to Ashish Shukla Sir for guiding and supporting me throughout the course."},
  {"name": "Somenath Pal", "role": "UI Developer at Legalkart", "id": "somenath-pal-64b18566", "quote": "These programs strengthened my foundation in CSS/UI development and enhanced my understanding of Generative AI tools, helping me code smarter, debug efficiently, and improve overall productivity."},
  {"name": "Kshitij Nimje", "role": "System Engineer at Tata Consultancy Services", "id": "kshitijsde57", "quote": "I'm beyond grateful to shout out a HUGE thank you to Ashish Shukla for making my web development learning experience an absolute breeze! your guidance and unwavering support have been instrumental in my progress."},
  {"name": "Lochan", "role": "iOS Developer at Practice Buzz", "id": "lochanchugh", "quote": "I attended a web development bootcamp in the hope of brushing up the basics, but I feel lucky to have gotten to know Ashish Shukla sir and really liked his way of teaching."},
  {"name": "Dharshini Balasundaram", "role": "Test Engineer at CGI", "id": "dharshinibalasundaram", "quote": "He made complex topics feel accessible and engaging. … Your mentorship made this learning experience exceptional."},
  {"name": "SAI KUSHAL R", "role": "Student at UVCE", "id": "saikushal594", "quote": "It's been an insightful experience that added both structure and creativity to my frontend development skills. Big thanks to Codekaro and Ashish Shukla for this well-structured learning opportunity."},
  {"name": "Dipankar Paul", "role": "Frontend Developer", "id": "iamdipankarpaul", "quote": "Huge thanks to mentor Ashish Shukla for his simple yet impactful teaching style. … If you're looking to level up your web development skills, I highly recommend Codekaro's bootcamps."},
  {"name": "K Sai Deepak", "role": "B.Tech CSE Student", "id": "k-sai-deepak-6126a0338", "quote": "The sessions helped me understand CSS in a much easier and shorter way."},
];

// ashishshukla.dev/portfolio/courses/backend से। video में वीडियो का लिंक डालते ही कार्ड चलने लगेगा
export const stories: Story[] = [
  { name: 'Arpit Khare', role: 'Fullstack Engineer', photo: 'arpit-khare-avatar', thumb: 'arpit-khare', alt: 'Video story of Arpit Khare', video: '' },
  { name: 'Pruthiviraj Asula', role: 'Senior Consultant at Accenture', photo: 'pruthiviraj-asula-avatar', from: 'Angular Developer', to: 'Senior Consultant', headline: '91% hike', companies: [{ name: 'LTIMindtree' }, { name: 'Accenture' }], text: 'Four and a half years at one company, then a move up to Senior Consultant.' },
  { name: 'Esha Gunjekar', role: 'Intern at Barclays', photo: 'esha-gunjekar-avatar', thumb: 'esha-gunjekar', alt: 'How Esha Gunjekar cracked her Barclays internship', video: '' },
  { name: 'Laxmi Priya', role: 'Product Specialist at Freshworks', photo: 'laxmi-priya-avatar', from: 'System Support Engineer', to: 'Product Specialist', headline: '80% hike', text: 'From a support desk to a product role.', companies: [{ name: 'Infosys' }, { name: 'Freshworks' }] },
];

// जवाब में HTML लिंक चल सकता है
export const faqs = [
  { q: 'Who are these programs for?', a: 'Working professionals moving from service companies to product companies, college students aiming for high-paying software roles, and career switchers who want hands-on coding mastery with structured 1:1 guidance.' },
  { q: 'Can I join while working full time?', a: 'Yes. Many of our learners work full time. Mentorship and code reviews are planned around your schedule, and your counsellor will walk you through the exact time commitment for your track on the strategy call.' },
  { q: 'How does the 1:1 mentorship work?', a: 'You are paired with an experienced engineer who reviews your code and projects, answers your doubts and keeps your roadmap on track. It is personal feedback on your own work, not a recorded lecture.' },
  { q: 'Which track should I pick: Frontend, Backend or GenAI?', a: 'Pick the one that matches the role you want. Frontend is for building production interfaces, Backend for APIs, databases and system design, and GenAI for shipping AI-powered products. If you are unsure, the strategy call helps you decide.' },
  { q: 'Will I build real projects?', a: 'Yes. Every track includes production-style capstone projects that you can put in your portfolio and talk through in interviews.' },
  { q: 'What career support do I get?', a: 'Portfolio reviews, mock DSA and system design interviews, and referral opportunities through our alumni network across product companies and high-growth startups.' },
  { q: 'Do you guarantee a job?', a: 'No. We give placement assistance; the outcome depends on your work and the openings available. Referrals are also subject to availability.' },
  { q: 'How do I apply?', a: 'Click Apply for mentorship and fill in the mentorship application. You then get a 30-minute strategy call where we look at your background, suggest the right track and answer your questions about the program, schedule and payment.' },
  { q: 'What is your refund policy?', a: `Program, mentorship and seat-reservation fees are non-refundable once your enrollment is confirmed, so please make sure the track and schedule suit you before paying. Read the full terms on our <a href="${REFUND_URL}">Refund Policy</a> page.` },
  { q: 'Can I transfer my enrollment to someone else?', a: 'If you cannot continue, you can request to transfer your enrollment to another person you know, subject to our approval. A transfer is not a refund, and your access moves to the new learner.' },
  { q: 'I was charged twice, or my payment went through but I have no access. What should I do?', a: 'Contact us with your transaction details. We verify duplicate charges and payment-gateway errors with our payment partners and take corrective action where they are confirmed.' },
  { q: 'Where can I read the full terms?', a: `Our <a href="${TERMS_URL}">Terms &amp; Conditions</a> and <a href="${PRIVACY_URL}">Privacy Policy</a> cover enrollment, payments, conduct and data use.` },
];
