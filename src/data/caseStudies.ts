interface CaseStudyDetails {
  category: 'Pricing & Analytics' | 'Product & Growth Strategy' | 'Brand & Digital Marketing';
  seoTitle: string;
  projectType: string;
  summary: string;
  contribution: string;
  methodology: string;
  tools: string;
  findings: string;
  skills: string[];
  metrics?: {value: string; label: string}[];
}

export const caseStudies: Record<string, CaseStudyDetails> = {
  Netflix: {
    category: 'Pricing & Analytics',
    seoTitle: 'Streaming Pricing & Conjoint Analysis',
    projectType: 'Academic team project',
    summary: 'What matters most when people choose a streaming plan? Price had the highest model-estimated importance, so we recommended testing a $9.99 entry tier.',
    contribution: 'I built the conditional-logit model in Python and the Tableau pricing simulator.',
    methodology: 'Discrete-choice survey and conjoint analysis.',
    tools: 'Python, Tableau, and survey responses.',
    findings: 'Price ranked highest in the model. We recommended testing a $9.99 entry plan.',
    skills: ['Python', 'Conjoint Analysis', 'Tableau', 'Pricing Strategy'],
    metrics: [
      {value: '74', label: 'Survey respondents'},
      {value: '888', label: 'Completed choice tasks'},
      {value: '42%', label: 'Model-estimated price importance'},
    ],
  },
  Apple: {
    category: 'Pricing & Analytics',
    seoTitle: 'Apple iPhone Pricing Strategy',
    projectType: 'Academic team project',
    summary: 'A survey of 37 respondents and a review of Apple’s FY2025 filing informed recommendations on iPhone upgrade pricing and services bundling.',
    contribution: 'I co-authored the iPhone pricing report with three teammates.',
    methodology: 'Surveyed upgrade and switching thresholds, then reviewed financial context.',
    tools: 'Consumer survey and Apple’s FY2025 Form 10-K.',
    findings: 'The survey informed recommendations on upgrade pricing and services bundles. The sample skewed toward iPhone owners.',
    skills: ['Survey Analysis', 'Pricing Strategy'],
    metrics: [
      {value: '37', label: 'Valid survey responses'},
      {value: '37.8%', label: 'Said they would not switch regardless of price'},
      {value: 'Under $300', label: 'Most reported Standard-to-Pro upgrade thresholds'},
    ],
  },
  psyche: {
    category: 'Product & Growth Strategy',
    seoTitle: 'Psyche — AI Product Strategy',
    projectType: 'Entrepreneurship competition',
    summary: 'Psyche explored how a grief-support product might help people revisit memories privately. The team developed an early product and commercialization proposal that placed third at APEC YIE.',
    contribution: 'As co-founder and CMO, I conducted customer research and developed the marketing strategy.',
    methodology: 'Used customer research to guide positioning, feature concepts, and packaging.',
    tools: 'Customer research, concept screens, and a financial plan.',
    findings: 'The concept placed third at APEC YIE. The product and proposed packages were at the concept stage.',
    skills: ['Customer Research', 'Positioning', 'Go-to-Market'],
  },
  amtrak: {
    category: 'Product & Growth Strategy',
    seoTitle: 'Amtrak Creator Campaign Strategy',
    projectType: 'Campaign strategy proposal',
    summary: 'The proposal uses creator content and rider stories to increase consideration of train travel among younger audiences, with a plan to measure engagement and downstream actions.',
    contribution: 'I co-authored the team’s creator campaign proposal.',
    methodology: 'Defined younger traveler segments and planned creator content and measurement.',
    tools: 'Campaign mock-ups and a draft KPI plan.',
    findings: 'The proposal paired rider stories with creator content and defined how to measure engagement and travel actions.',
    skills: ['Audience Strategy', 'Creator Marketing', 'KPI Planning'],
  },
  DelMonte: {
    category: 'Brand & Digital Marketing',
    seoTitle: 'Del Monte Brand Positioning Proposal',
    projectType: 'Brand strategy proposal',
    summary: 'The proposal positions Del Monte as a shelf-stable pantry staple for everyday meals and emergency preparedness.',
    contribution: 'I co-authored the team’s brand repositioning proposal.',
    methodology: 'Reviewed market context and developed messaging for two use cases.',
    tools: 'Company announcement and campaign concept slides.',
    findings: 'Shelf life and convenience informed two proposed use cases: everyday meals and emergency preparedness.',
    skills: ['Brand Positioning', 'Messaging'],
  },
  realworld: {
    category: 'Product & Growth Strategy',
    seoTitle: 'Realworld.co Product Positioning Proposal',
    projectType: 'Product strategy proposal',
    summary: 'The proposal pairs a clearer value proposition with trust-focused onboarding changes that could be tested before expanding creator and campus campaigns.',
    contribution: 'I co-authored the team’s positioning and growth proposal.',
    methodology: 'Reviewed public touchpoints and mapped acquisition and signup friction.',
    tools: 'Website, app-store presence, and signup flow.',
    findings: 'The review identified unclear messaging and potential trust friction at signup. The case proposes testing both.',
    skills: ['Product Positioning', 'Funnel Analysis', 'Test Planning'],
  },
  ABDarchitects: {
    category: 'Brand & Digital Marketing',
    seoTitle: 'ABD Architects Google Ads Audit',
    projectType: 'Individual academic audit',
    summary: 'A paid search audit identified missing conversion tracking and geographic targeting issues. The proposed changes focus on measuring qualified inquiries and improving local relevance.',
    contribution: 'I audited the campaign and recommended changes to targeting, ad copy, and lead tracking.',
    methodology: 'Reviewed the 2022 paid search campaign, targeting, and digital presence.',
    tools: 'Google Ads campaign materials and public web and social pages.',
    findings: 'The audit identified missing conversion tracking and weak local relevance in radius targeting. The class project proposed campaign changes.',
    skills: ['Paid Search Audit', 'Conversion Tracking'],
  },
  smm: {
    category: 'Brand & Digital Marketing',
    seoTitle: 'Social Media & Campaign Management',
    projectType: 'Published campaigns & live events',
    summary: 'Four campus and brand projects show how audience-focused content supported reach, views, follower counts, and event attendance.',
    contribution: 'I produced social content, created promotional materials, and helped coordinate events in campus ambassador and PR roles.',
    methodology: 'Developed content around student interests and supported event promotion.',
    tools: 'Instagram Stories and Reels, Facebook, and event materials.',
    findings: 'Skyline reported roughly 2,000–2,600 accounts reached per Story mission. Two Cake Taiwan talks drew 30+ participants each.',
    skills: ['Content Strategy', 'Social Media', 'Event Promotion'],
  },
};
