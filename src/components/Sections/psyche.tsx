import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import App_Feature from '../../images/portfolio/psyche/App_Feature.png';
import Fin_Plan from '../../images/portfolio/psyche/Fin_Plan.png';
import Marketing_Strategy from '../../images/portfolio/psyche/Marketing_Strategy.jpg';
import Product_Pricing from '../../images/portfolio/psyche/Product_Pricing.png';
import Technical_Concept from '../../images/portfolio/psyche/Technical_Concept.png';
import Technical_Concept_2 from '../../images/portfolio/psyche/Technical_Concept_2.png';
import Section from '../Layout/Section';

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
            As co-founder and Chief Marketing Officer, I conducted user research and developed the
            marketing strategy for an early-stage grief-support product concept. Our team placed third at APEC YIE.
          </p>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <ContentCard image={Marketing_Strategy} alt="Psyche marketing strategy slide" title="Positioning &amp; Go-to-Market Proposal">
            <p>We positioned Psyche as a way for bereaved users to revisit memories privately through a diary, a memory box, and a familiar voice. The go-to-market plan explored social channels and partnerships with funeral service providers.</p>
            <ul className="space-y-2">
              <li><span className="font-semibold text-[#8f7d69]">Product Marketing:</span> Monthly updates to the question list to keep conversations fresh, fully customizable accounts to protect privacy, and added features like Diary and Memory Box to deepen engagement.</li>
              <li><span className="font-semibold text-[#8f7d69]">Social Media Marketing:</span> Official Facebook, Instagram, and Line@ accounts plus targeted ads to reach potential users online.</li>
              <li><span className="font-semibold text-[#8f7d69]">Cooperation Partners:</span> funeral service providers (as channel partners), psychotherapists (to refine customized replies), and influencers / KOLs who can share Psyche&apos;s story.</li>
            </ul>
          </ContentCard>

          <ContentCard image={Product_Pricing} alt="Psyche product categories and price table" title="Proposed Pricing &amp; Packaging">
            <p>We proposed an individual package for people who wanted a customized voice and a family package for relatives who wanted to share a model through separate accounts.</p>
            <ul className="space-y-2">
              <li><span className="font-semibold text-[#8f7d69]">Customized Package – $1,399 per person</span> (or <span className="font-semibold text-[#8f7d69]">$1,799</span> without any existing voice materials): includes a customized dialogue model, customized vocals, and full access to the <span className="font-semibold text-[#8f7d69]">Diary</span> and <span className="font-semibold text-[#8f7d69]">Memory Box</span> features in Psyche.</li>
              <li><span className="font-semibold text-[#8f7d69]">Family Package – $600 per person:</span> gives family members access to the same customized voice and conversation model, with their own private accounts.</li>
            </ul>
          </ContentCard>

          <ContentCard image={App_Feature} alt="Psyche app main flows" title="Project Motivation & App Features">
            <p>
              During the pandemic, millions of people around the world experienced bereavement at the same time.
              Prolonged grief has been formally recognized as a mental health condition, yet{' '}
              <span className="font-semibold text-[#8f7d69]">professional counseling is expensive</span> and
              limited by time and place. Friends and relatives cannot accompany users 24/7, and people may hide
              their emotions due to self-esteem or privacy concerns.
            </p>
            <p>
              <span className="font-semibold text-[#8f7d69]">Psyche</span> aims to provide an always-available
              companion by combining voice technology, conversation databases, and machine learning, so users can
              keep talking with a familiar voice whenever they need support.
            </p>
            <ul className="space-y-2">
              <li><span className="font-semibold text-[#8f7d69]">Diary:</span> A safe space to say everything you want, record your thoughts, and comfort your mind.</li>
              <li><span className="font-semibold text-[#8f7d69]">Memory Box:</span> Store precious photos, videos, and memories of family and friends so they can be revisited together with the AI companion.</li>
              <li><span className="font-semibold text-[#8f7d69]">Personal Account & Settings:</span> Each user has a private account and customizable settings to protect emotional and data privacy.</li>
            </ul>
          </ContentCard>

          <div className="overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
            <div className="p-5 sm:p-6 md:p-7">
              <AppleFrame>
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="overflow-hidden rounded-[1.15rem] border border-[#ebe2d7] bg-white">
                    <Image
                      alt="Psyche technical diagram showing conversation model training, sound model training, and application operation."
                      className="h-full w-full object-cover"
                      height={450}
                      src={Technical_Concept}
                      width={800}
                    />
                  </div>
                  <div className="overflow-hidden rounded-[1.15rem] border border-[#ebe2d7] bg-white">
                    <Image
                      alt="Psyche sound reproduction diagram comparing two speakers in the frequency domain using Mel spectrograms."
                      className="h-full w-full object-cover"
                      height={450}
                      src={Technical_Concept_2}
                      width={800}
                    />
                  </div>
                </div>
              </AppleFrame>

              <h2 className="case-study-heading">
                Technical Know-why
              </h2>

              <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">
                <p>
                  Psyche combines a <span className="font-semibold text-[#8f7d69]">conversation model</span> and a{' '}
                  <span className="font-semibold text-[#8f7d69]">sound model</span> to generate responses that feel
                  emotionally supportive and sound like a familiar person.
                </p>
                <ul className="space-y-2">
                  <li><span className="font-semibold text-[#8f7d69]">Conversation Model Training:</span> Dialogue data from surveys and online sources are stored in a conversation database. Personal conversation records are then used to fine-tune a model that reflects each user&apos;s desired style and tone.</li>
                  <li><span className="font-semibold text-[#8f7d69]">Application Operation:</span> The user&apos;s voice is recognized and converted to text, processed by the conversation model, and then transformed into a reply that is converted back into speech.</li>
                  <li><span className="font-semibold text-[#8f7d69]">Sound Model Training:</span> Voice samples are used to train a sound model that reproduces or approximates the target speaker&apos;s vocal characteristics.</li>
                </ul>
              </div>
            </div>
          </div>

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
