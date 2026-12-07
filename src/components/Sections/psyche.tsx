import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import App_Feature from '../../images/portfolio/psyche/App_Feature.png';
import Fin_Plan from '../../images/portfolio/psyche/Fin_Plan.png';
import Marketing_Strategy from '../../images/portfolio/psyche/Marketing_Strategy.jpg';
import Technical_Concept from '../../images/portfolio/psyche/Technical_Concept.png';
import Section from '../Layout/Section';
import CaseOverview from './CaseOverview';

const AppleFrame = ({children}: {children: React.ReactNode}) => {
  return (
    <div className="mb-6 overflow-hidden rounded-[1.6rem] border border-[#e6ddd0] bg-[linear-gradient(180deg,#fffdf9_0%,#f6efe5_100%)] shadow-[0_18px_40px_rgba(81,61,38,0.08)]">
      <div className="flex items-center gap-2 border-b border-[#ece2d6] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-4">{children}</div>
    </div>
  );
};

const SingleImageFrame = ({image, alt}: {image: any; alt: string}) => (
  <AppleFrame>
    <div className="overflow-hidden rounded-[1.15rem] border border-[#ebe2d7] bg-white">
      <Image alt={alt} className="w-full" src={image} width={1200} />
    </div>
  </AppleFrame>
);

const ContentCard = ({
  title,
  children,
  image,
  alt,
}: {
  title: string;
  children: React.ReactNode;
  image?: any;
  alt?: string;
}) => {
  return (
    <div className="overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
      <div className="p-5 sm:p-6 md:p-7">
        {image && alt && <SingleImageFrame image={image} alt={alt} />}
        <h2 className="case-study-heading">{title}</h2>
        <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">{children}</div>
      </div>
    </div>
  );
};

const PsycheProject: FC = memo(() => {
  return (
    <Section className="bg-[#f7f2e8] text-[#1f1f1f]" sectionId={SectionId.None}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
          <h1 className="case-study-title text-center">
            Psyche | Customer Research &amp; Product Strategy
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            Customer discovery, positioning, packaging, and partnership strategy for an early-stage product concept.
          </p>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <CaseOverview project="psyche" />
          <ContentCard image={Marketing_Strategy} alt="Psyche marketing strategy slide" title="Positioning &amp; Go-to-Market Proposal">
            <p>We positioned Psyche as a way for bereaved users to revisit memories privately through a diary, a memory box, and a familiar voice. The go-to-market plan explored social channels and partnerships with funeral service providers.</p>
            <ul className="space-y-2">
              <li><span className="font-semibold text-[#8f7d69]">Product Marketing:</span> Monthly updates to the question list to keep conversations fresh, fully customizable accounts to protect privacy, and added features like Diary and Memory Box to deepen engagement.</li>
              <li><span className="font-semibold text-[#8f7d69]">Social Media Marketing:</span> Official Facebook, Instagram, and Line@ accounts plus targeted ads to reach potential users online.</li>
              <li><span className="font-semibold text-[#8f7d69]">Cooperation Partners:</span> funeral service providers (as channel partners), psychotherapists (to refine customized replies), and influencers / KOLs who can share Psyche&apos;s story.</li>
            </ul>
          </ContentCard>

          <ContentCard title="Proposed Pricing &amp; Packaging">
            <p>We proposed an individual package with a customized voice and a family package that could share the voice model across separate private accounts. Both packages were concept-stage proposals.</p>
          </ContentCard>

          <ContentCard image={App_Feature} alt="Psyche concept screens showing a Diary and Memory Box" title="From Customer Needs to Product Concepts">
            <p>The team explored how to give people a private way to revisit memories. The Diary and Memory Box concepts translated that need into personal reflections and a place for family media. The familiar-voice feature was a proposed extension.</p>
          </ContentCard>

          <ContentCard title="Consent, Privacy &amp; Launch Considerations">
            <p>Before piloting the familiar-voice concept, the team would need to establish how permission to use voice recordings is obtained and revoked, who can share a model, and how users can delete recordings and generated material. User testing and expert review would inform whether the concept should advance.</p>
            <details>
              <summary className="cursor-pointer font-semibold">View technical concept</summary>
              <SingleImageFrame image={Technical_Concept} alt="Proposed Psyche dialogue and sound model workflow" />
            </details>
          </ContentCard>

          <ContentCard image={Fin_Plan} alt="Psyche financial plan pie charts" title="Financial Plan">
            <p>The initial funding plan focuses on building a minimum viable product and supporting early promotion. If the team secures venture capital, development can start immediately.</p>
            <ul className="space-y-2">
              <li><span className="font-semibold text-[#8f7d69]">Personnel Costs:</span> The largest portion of the budget is reserved for core team members working on product design, AI models, and engineering.</li>
              <li><span className="font-semibold text-[#8f7d69]">Application Development & MVP:</span> Funds are allocated for building the first edition of the app, including backend infrastructure and model deployment.</li>
              <li><span className="font-semibold text-[#8f7d69]">Marketing & Advertising:</span> A dedicated share of the budget supports early-stage promotion and user acquisition.</li>
              <li><span className="font-semibold text-[#8f7d69]">Others:</span> Remaining costs cover operations and contingencies during the startup phase.</li>
            </ul>
          </ContentCard>
        </div>
      </div>
    </Section>
  );
});

PsycheProject.displayName = 'PsycheProject';
export default PsycheProject;
