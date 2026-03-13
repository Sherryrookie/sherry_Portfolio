import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Problem_Indentification from '../../images/portfolio/DelMonte/Problem_Indentification.jpg';
import Marketing_Mix from '../../images/portfolio/DelMonte/Marketing_Mix.png';
import Creative_Strategy from '../../images/portfolio/DelMonte/Creative_Strategy.png';
import Section from '../Layout/Section';

const AppleFrame = ({
  image,
  alt,
}: {
  image: any;
  alt: string;
}) => {
  return (
    <div className="mb-6 overflow-hidden rounded-[1.6rem] border border-[#e6ddd0] bg-[linear-gradient(180deg,#fffdf9_0%,#f6efe5_100%)] shadow-[0_18px_40px_rgba(81,61,38,0.08)]">
      <div className="flex items-center gap-2 border-b border-[#ece2d6] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-4">
        <div className="overflow-hidden rounded-[1.15rem] border border-[#ebe2d7] bg-white">
          <Image
            alt={alt}
            className="w-full"
            src={image}
            width={1200}
          />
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
  image: any;
  alt: string;
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
      <div className="p-5 sm:p-6 md:p-7">
        <AppleFrame image={image} alt={alt} />
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.03em] text-[#26211c] sm:text-3xl">
          {title}
        </h2>
        <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">
          {children}
        </div>
      </div>
    </div>
  );
};

const DelMonteProject: FC = memo(() => {
  return (
    <Section className="bg-[#f7f2e8] text-[#1f1f1f] pt-0" sectionId={SectionId.None}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        {/* Hero */}
        <div className="pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
          <h1 className="text-center text-[34px] font-medium leading-[1.05] tracking-[0.04em] text-[#7f6d5d] sm:text-[44px] md:text-[56px]">
            Discovery Learning: Del Monte Food
          </h1>




          <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            <span className="font-semibold text-[#8f7d69]">This project</span> repositions{' '}
            <span className="font-semibold text-[#8f7d69]">Del Monte</span> from a traditional canned food brand to a{' '}
            <span className="font-semibold text-[#2e2822]">smart, modern pantry essential</span>. By linking{' '}
            <span className="font-semibold">everyday cooking</span> with{' '}
            <span className="font-semibold">emergency preparedness</span>, the campaign reframes canned fruits and
            vegetables as a <span className="font-semibold">reliable, nutritious, and future-ready choice</span> for
            young consumers and families.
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
      src="https://www.youtube.com/embed/P20-XT1gUD0"
      title="Del Monte campaign demo"
      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
      allowFullScreen
    />
  </div>
</div>

        </div>

        {/* Sections */}
        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <ContentCard
            image={Problem_Indentification}
            alt="Del Monte problem framing and market challenges"
            title="Problem Framing"
          >
            <p>
              <span className="font-semibold text-[#8f7d69]">Del Monte</span> faces both{' '}
              <span className="font-semibold">perception</span> and{' '}
              <span className="font-semibold">structural challenges</span> in the U.S. canned food market.
            </p>

            <ul className="list-inside list-disc space-y-2">
              <li>
                Consumers on social platforms increasingly complain that products are{' '}
                <span className="font-semibold text-[#8f7d69]">“too expensive”</span>, now selling for around{' '}
                <span className="font-semibold">$1–2 per can</span> compared to roughly{' '}
                <span className="font-semibold">$0.50</span> just a few years ago.
              </li>
              <li>
                Competing brands such as <span className="font-semibold">Kroger</span> offer more convenient{' '}
                <span className="font-semibold text-[#8f7d69]">easy-open lids</span>, making Del Monte appear less
                user-friendly and less modern at the shelf.
              </li>
              <li>
                Weak sales performance has led to{' '}
                <span className="font-semibold text-[#8f7d69]">excess inventory and higher storage costs</span>,
                signaling product stagnation and inefficient marketing investment.
              </li>
            </ul>

            <p>
              These issues are amplified by broader <span className="font-semibold">financial pressure</span>—rising
              costs, shrinking margins, and <span className="font-semibold text-[#8f7d69]">negative net income</span>{' '}
              that contributed to a <span className="font-semibold">Chapter 11 bankruptcy filing</span>, ultimately
              weakening <span className="font-semibold text-[#8f7d69]">Del Monte</span>&apos;s ability to compete as a{' '}
              <span className="font-semibold">modern, relevant canned foods brand</span>.
            </p>
          </ContentCard>

          <ContentCard
            image={Creative_Strategy}
            alt="Del Monte creative strategy key visual"
            title="Creative Strategy & Target Audience"
          >
            <div className="space-y-3">
              <h3 className="text-lg font-semibold text-[#8f7d69]">Target Audience (TA)</h3>
              <ul className="list-inside list-disc space-y-2">
                <li>
                  <span className="font-semibold text-[#8f7d69]">Primary:</span>{' '}
                  <span className="font-semibold text-[#8f7d69]">Millennial and Gen Z consumers (ages 18–40)</span>
                  —health-conscious, convenience-seeking young professionals and families who care about{' '}
                  <span className="font-semibold">nutrition, sustainability, and time-saving solutions</span>.
                </li>
                <li>
                  <span className="font-semibold text-[#8f7d69]">Secondary:</span>{' '}
                  <span className="font-semibold">
                    Households in disaster-prone regions (e.g., Gulf Coast, Southeast U.S., California)
                  </span>
                  , who tend to spend more on canned goods and see them as part of{' '}
                  <span className="font-semibold text-[#2e2822]">security and preparedness</span>.
                </li>
                <li>
                  Emotional hook:{' '}
                  <span className="font-semibold text-[#8f7d69]">
                    “Garden Quality, Guaranteed – even when the lights go out.”
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-2">
              <h3 className="mb-3 text-lg font-semibold text-[#8f7d69]">Creative Strategy & Big Idea</h3>
              <ul className="list-inside list-disc space-y-2">
                <li>
                  Core tension:{' '}
                  <span className="italic">
                    “I want healthy, natural food for my family – but I also need something I can rely on if life gets
                    disrupted.”
                  </span>{' '}
                  Many people assume <span className="font-semibold">“fresh is best”</span> and view canned food as
                  less healthy or overly processed.
                </li>
                <li>
                  Reframe <span className="font-semibold text-[#8f7d69]">Del Monte</span> as an{' '}
                  <span className="font-semibold text-[#8f7d69]">“Intelligent Kitchen Partner”</span> that combines{' '}
                  <span className="font-semibold">wholesome quality</span> with{' '}
                  <span className="font-semibold text-[#2e2822]">reliable preparedness</span>, suitable for both{' '}
                  <span className="font-semibold">everyday meals</span> and{' '}
                  <span className="font-semibold">unexpected events</span>.
                </li>
                <li>
                  Use a <span className="font-semibold text-[#8f7d69]">“D-Day / disaster-preparedness”</span> themed
                  campaign where a giant Del Monte can becomes a{' '}
                  <span className="font-semibold text-[#2e2822]">symbol of protection</span> in crisis moments—mixing
                  humor with urgency and ending with the message that{' '}
                  <span className="font-semibold text-[#8f7d69]">
                    “Del Monte is something every household should have on standby.”
                  </span>
                </li>
                <li>
                  Support the idea with placements in cooking reality shows and digital content that showcase simple,
                  delicious recipes using Del Monte, bridging both <span className="font-semibold">everyday cooking</span>{' '}
                  and <span className="font-semibold">emergency readiness</span>.
                </li>
              </ul>
            </div>
          </ContentCard>

          <ContentCard
            image={Marketing_Mix}
            alt="Del Monte marketing mix overview"
            title="Marketing Mix (4P)"
          >
            <p>
              <span className="font-semibold text-[#8f7d69]">Product:</span> Del Monte is positioned as a{' '}
              <span className="font-semibold">versatile pantry staple</span> that works for both{' '}
              <span className="font-semibold">everyday meals</span> and{' '}
              <span className="font-semibold text-[#2e2822]">emergency situations</span>—nutritious, shelf-stable,
              and ready-to-use in quick, modern recipes.
            </p>

            <p>
              <span className="font-semibold text-[#8f7d69]">Price:</span> Rather than competing as the cheapest option,
              the brand emphasizes <span className="font-semibold">value over time</span>: long shelf life, reduced food
              waste, and reliable quality that justify a slightly higher price point.
            </p>

            <p>
              <span className="font-semibold text-[#8f7d69]">Promotion:</span> The campaign combines{' '}
              <span className="font-semibold">emotional storytelling</span> and{' '}
              <span className="font-semibold">practical education</span>—from preparedness-themed films and YouTube
              content to recipe demos and creator partnerships that normalize canned goods in modern cooking.
            </p>

            <p>
              <span className="font-semibold text-[#8f7d69]">Place:</span> Focus on strong visibility in{' '}
              <span className="font-semibold">major supermarkets</span> and{' '}
              <span className="font-semibold">online grocery platforms</span>, with seasonal or{' '}
              <span className="font-semibold text-[#2e2822]">“emergency prep” displays</span> reinforcing Del
              Monte’s role in household readiness.
            </p>
          </ContentCard>
        </div>
      </div>
    </Section>
  );
});

DelMonteProject.displayName = 'DelMonteProject';
export default DelMonteProject;