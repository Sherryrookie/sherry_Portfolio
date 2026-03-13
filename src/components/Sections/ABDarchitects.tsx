import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Campaign_Review from '../../images/portfolio/ABDarchitects/Campaign_Review.png';
import Strategic_Revision from '../../images/portfolio/ABDarchitects/Strategic_Revision.png';
import Section from '../Layout/Section';

const AppleFrame = ({image, alt}: {image: any; alt: string}) => {
  return (
    <div className="mb-6 overflow-hidden rounded-[1.6rem] border border-[#e6ddd0] bg-[linear-gradient(180deg,#fffdf9_0%,#f6efe5_100%)] shadow-[0_18px_40px_rgba(81,61,38,0.08)]">
      <div className="flex items-center gap-2 border-b border-[#ece2d6] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-4">
        <div className="overflow-hidden rounded-[1.15rem] border border-[#ebe2d7] bg-white">
          <Image alt={alt} className="w-full" src={image} layout="responsive" />
        </div>
      </div>
    </div>
  );
};

const ContentCard = ({
  image,
  alt,
  title,
  children,
}: {
  image?: any;
  alt?: string;
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
      <div className="p-5 sm:p-6 md:p-7">
        {image && alt && <AppleFrame image={image} alt={alt} />}
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.03em] text-[#26211c] sm:text-3xl">
          {title}
        </h2>
        <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">{children}</div>
      </div>
    </div>
  );
};

const About: FC = memo(() => {
  return (
    <Section className="bg-[#f7f2e8] text-[#1f1f1f]" sectionId={SectionId.None}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
          <h1 className="text-center text-[34px] font-medium leading-[1.05] tracking-[0.04em] text-[#7f6d5d] sm:text-[44px] md:text-[56px]">
            Case Study: ABD Architects
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            A digital marketing review and redesign for ABD Architects, connecting Google Ads data,
            AECCC diagnosis, and strategic improvements across search and social channels.
          </p>

          <div className="mx-auto mt-8 max-w-2xl rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] p-3 shadow-[0_18px_40px_rgba(81,61,38,0.06)]">
            <div className="flex items-center gap-2 border-b border-[#ece2d6] px-3 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="relative mt-3 aspect-video w-full overflow-hidden rounded-[1.25rem] border border-[#ebe2d7] bg-white">
              <iframe
                className="absolute left-0 top-0 h-full w-full rounded-[1.25rem]"
                src="https://www.youtube.com/embed/fNvvV8Ce5fc"
                title="ABD Architects Campaign Walkthrough"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <ContentCard title="Project Scope & Key Deliverables">
            <ul className="space-y-4">
              <li>
                <span className="font-semibold text-[#8f7d69]">Campaign & Channel Audit:</span> Review of ABD
                Architects&apos; 2022 Google Ads campaign and current digital presence across search, website, and
                social touchpoints.
              </li>
              <li>
                <span className="font-semibold text-[#8f7d69]">AECCC Diagnosis:</span> Use the{' '}
                <span className="font-semibold text-[#8f7d69]">Access / Engage / Customize / Connect / Complement</span>{' '}
                framework to identify strengths and gaps.
              </li>
              <li>
                <span className="font-semibold text-[#8f7d69]">Strategic Revisions:</span> Translate findings
                into tracking, landing page, keyword, and branding actions.
              </li>
            </ul>
          </ContentCard>

          <ContentCard
            image={Campaign_Review}
            alt="ABD Architects AECCC campaign diagnosis slide"
            title="Campaign Diagnosis (AECCC Review)"
          >
            <div>
              <h3 className="mb-3 text-lg font-semibold text-[#8f7d69]">AECCC Diagnosis</h3>
              <ul className="list-inside list-disc space-y-2">
                <li><span className="font-semibold text-[#8f7d69]">Access:</span> Google Ads visibility in <span className="font-semibold">MI &amp; OH</span>, missing verified social pages.</li>
                <li><span className="font-semibold text-[#8f7d69]">Engage:</span> Strong visuals but weak storytelling.</li>
                <li><span className="font-semibold text-[#8f7d69]">Customize:</span> Basic segmentation, low local relevance.</li>
                <li><span className="font-semibold text-[#8f7d69]">Connect:</span> No conversion tracking or remarketing.</li>
                <li><span className="font-semibold text-[#8f7d69]">Complement:</span> Missing social presence + brand confusion.</li>
              </ul>
            </div>

            <div className="pt-2">
              <h3 className="mb-3 text-lg font-semibold text-[#8f7d69]">Main Weaknesses</h3>
              <ul className="list-inside list-disc space-y-2">
                <li>No conversion tracking implemented.</li>
                <li>Weak storytelling in ads/creatives.</li>
                <li>Radius targeting wasted impressions in irrelevant regions.</li>
              </ul>
            </div>
          </ContentCard>

          <ContentCard
            image={Strategic_Revision}
            alt="ABD Architects strategic revisions slide"
            title="Strategic Revisions"
          >
            <p>Based on the AECCC review, the strategy focuses on tracking, targeting, and a consistent brand presence.</p>
            <ol className="list-inside list-decimal space-y-2">
              <li><span className="font-semibold text-[#8f7d69]">Launch verified LinkedIn & Instagram:</span> Build official ABD Architects Michigan pages and link to the website.</li>
              <li><span className="font-semibold text-[#8f7d69]">Add conversion tracking:</span> Enable form tracking + retargeting.</li>
              <li><span className="font-semibold text-[#8f7d69]">Redesign landing page:</span> Better hierarchy, stronger CTAs, integrate AI chatbot.</li>
              <li><span className="font-semibold text-[#8f7d69]">Geo-specific long-tail keywords:</span> e.g., “commercial architect Detroit MI”.</li>
              <li><span className="font-semibold text-[#8f7d69]">Strengthen branding consistency:</span> Align creatives, landing pages, and socials.</li>
            </ol>
          </ContentCard>
        </div>
      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;
