interface CaseStudyDetails {
  category: 'Pricing & Analytics' | 'Product & Growth Strategy' | 'Brand & Digital Marketing';
  seoTitle: string;
  context: string;
  summary: string;
  role?: string;
  metrics?: {value: string; label: string}[];
}

export const caseStudies: Record<string, CaseStudyDetails> = {
  Netflix: {
    category: 'Pricing & Analytics',
    seoTitle: 'Streaming Pricing & Conjoint Analysis',
    context: 'Academic team project · Python & Tableau',
    summary: 'What matters most when people choose a streaming plan? Price had the highest model-estimated importance, so we recommended testing a $9.99 entry tier.',
    role: 'I built the conditional-logit choice model in Python and created the Tableau simulator used to compare plans.',
    metrics: [
      {value: '74', label: 'Survey respondents'},
      {value: '888', label: 'Completed choice tasks'},
      {value: '42%', label: 'Model-estimated price importance'},
    ],
  },
  Apple: {
    category: 'Pricing & Analytics',
    seoTitle: 'iPhone Pricing Strategy',
    context: 'Consumer survey & financial analysis · FY2025 financial context',
    summary: 'A survey of 37 respondents and a review of Apple’s FY2025 filing informed recommendations on iPhone upgrade pricing and services bundling.',
    metrics: [
      {value: '37', label: 'Valid survey responses'},
      {value: '37.8%', label: 'Said they would not switch regardless of price'},
      {value: 'Under $300', label: 'Most reported Standard-to-Pro upgrade thresholds'},
    ],
  },
  psyche: {
    category: 'Product & Growth Strategy',
    seoTitle: 'Psyche | AI Product Strategy & GTM',
    context: 'Early-stage product concept · Customer research, positioning & go-to-market',
    summary: 'Psyche explored how a grief-support product might help people revisit memories privately. The team developed an early product and commercialization proposal that placed third at APEC YIE.',
    role: 'As co-founder and CMO, I conducted customer research and developed the marketing strategy.',
  },
  amtrak: {
    category: 'Product & Growth Strategy',
    seoTitle: 'Amtrak Creator Campaign Strategy',
    context: 'Campaign proposal · Audience strategy & measurement',
    summary: 'The proposal uses creator content and rider stories to increase consideration of train travel among younger audiences, with a plan to measure engagement and downstream actions.',
  },
  DelMonte: {
    category: 'Brand & Digital Marketing',
    seoTitle: 'Del Monte Brand Positioning Proposal',
    context: 'Brand proposal · Market context & messaging',
    summary: 'The proposal positions Del Monte as a shelf-stable pantry staple for everyday meals and emergency preparedness.',
  },
  realworld: {
    category: 'Product & Growth Strategy',
    seoTitle: 'Realworld.co Product Positioning Proposal',
    context: 'Product positioning proposal · Acquisition & onboarding',
    summary: 'The proposal pairs a clearer value proposition with trust-focused onboarding changes that could be tested before expanding creator and campus campaigns.',
  },
  ABDarchitects: {
    category: 'Brand & Digital Marketing',
    seoTitle: 'ABD Architects Google Ads Audit',
    context: 'Paid search audit · Google Ads & lead measurement',
    summary: 'A paid search audit identified missing conversion tracking and geographic targeting issues. The proposed changes focus on measuring qualified inquiries and improving local relevance.',
  },
  smm: {
    category: 'Brand & Digital Marketing',
    seoTitle: 'Social Media & Campus Campaigns',
    context: 'Published campaigns and events · 2022–2025',
    summary: 'Four campus and brand projects show how audience-focused content supported reach, views, follower counts, and event attendance.',
    role: 'I produced social content, created promotional materials, and helped coordinate events in campus ambassador and PR roles.',
  },
};
