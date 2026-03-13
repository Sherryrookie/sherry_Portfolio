import React, {FC, memo, useEffect, useRef} from 'react';
import Script from 'next/script';

import {SectionId} from '../../data/data';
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

const ContentCard = ({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) => {
  return (
    <div className="w-full overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
      <div className="p-5 sm:p-6 md:p-7">
        <h2 className="mb-4 text-2xl font-semibold tracking-[-0.03em] text-[#26211c] sm:text-3xl">
          {title}
        </h2>
        <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">{children}</div>
      </div>
    </div>
  );
};

const DashboardEmbed = () => {
  const vizRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!vizRef.current) return;

    vizRef.current.innerHTML = `
      <tableau-viz
        id="tableau-viz"
        src="https://public.tableau.com/views/ConjointAnalysisforStreamingSerivce/Dashboard2?:showVizHome=no"
        width="${window.innerWidth < 640 ? '100%' : '1250'}"
        height="${window.innerWidth < 640 ? '1350' : '1050'}"
        hide-tabs
        toolbar="bottom">
      </tableau-viz>
    `;
  }, []);

  return (
    <>
      <Script
        type="module"
        src="https://public.tableau.com/javascripts/api/tableau.embedding.3.latest.min.js"
        strategy="afterInteractive"
      />
      <div ref={vizRef} className="w-full" />
    </>
  );
};

const Netflix: FC = memo(() => {
  return (
    <Section className="bg-[#f7f2e8] text-[#1f1f1f]" sectionId={SectionId.None} noPadding>
      <div className="mx-auto w-full max-w-[1350px] px-4 sm:px-6 lg:px-8">
        <div className="pt-32 pb-10 sm:pt-36 sm:pb-12 lg:pt-40 lg:pb-14">
          <h1 className="text-center text-[34px] font-medium leading-[1.05] tracking-[0.04em] text-[#7f6d5d] sm:text-[44px] md:text-[56px]">
            Conjoint Analysis: Streaming Service Strategy
          </h1>

          <p className="mx-auto mt-5 max-w-6.5xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            A conjoint-analysis project that explores how consumers evaluate streaming plans by
            trading off
            <span className="font-semibold text-[#8f7d69]"> price, brand, ads, screens, and unique features</span>.
            I translated the results into an interactive dashboard so the analysis could work as
            both a research summary and a practical strategy tool.
          </p>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <ContentCard title="Project Overview">
            <p>
              This project uses <span className="font-semibold text-[#8f7d69]">choice-based conjoint analysis</span> to
              understand how people choose among streaming service plans. Instead of asking which
              platform they “like,” the study measures how users actually trade off plan attributes
              when choosing between alternatives.
            </p>
          </ContentCard>

          <ContentCard title="Research Goal">
            <p>
              The project focused on three questions: which attributes matter most, which plan
              configuration is most attractive, and how sensitive users are to price relative to
              feature changes. The study included
              <span className="font-semibold text-[#8f7d69]"> 74 respondents</span>,
              <span className="font-semibold text-[#8f7d69]"> 12 choice tasks per person</span>, and
              <span className="font-semibold text-[#8f7d69]"> 888 completed tasks</span>.
            </p>
          </ContentCard>

          <div className="w-full overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
            <div className="p-5 sm:p-6 md:p-7">
              <AppleFrame>
                <div className="w-full rounded-[1.15rem] border border-[#ebe2d7] bg-white p-2 sm:p-3">
                  <DashboardEmbed />
                </div>
              </AppleFrame>

              <h2 className="mb-4 text-2xl font-semibold tracking-[-0.03em] text-[#26211c] sm:text-3xl">
                Dashboard & Key Findings
              </h2>

              <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">
                <p>
                  The analysis showed that <span className="font-semibold text-[#8f7d69]">price is the strongest driver</span>{' '}
                  of plan choice, contributing about <span className="font-semibold text-[#8f7d69]">42%</span> of total
                  importance, followed by <span className="font-semibold">brand (27%)</span> and
                  <span className="font-semibold"> simultaneous screens (21%)</span>. Compared with those
                  factors, ads and unique offerings had a much smaller effect on consumer choice.
                </p>

                <p>
                  To make the results easier to use, I turned the model into an interactive dashboard.
                  By adjusting parameters like
                  <span className="font-semibold text-[#8f7d69]"> price, screens, ads, and feature combinations</span>,
                  users can explore how different plan designs change predicted market share and
                  better understand the competitive trade-offs between streaming services. In the
                  baseline simulation, <span className="font-semibold">Amazon Prime Video led at 37.23%</span>,
                  followed by <span className="font-semibold">Netflix at 33.72%</span> and
                  <span className="font-semibold"> Disney+ at 29.05%</span>.
                </p>

                <p className="text-sm italic text-[#8b7c6c]">
                  Interactive conjoint dashboard showing attribute importance, utility impact, and
                  simulated market share across streaming plan configurations.
                </p>
              </div>
            </div>
          </div>

          <ContentCard title="Managerial Implications">
            <p>
              The clearest implication is a <span className="font-semibold text-[#8f7d69]">price-first strategy</span>:
              keeping an entry price near <span className="font-semibold">$9.99</span> matters more
              than stacking premium features onto a high-priced tier. The jump from
              <span className="font-semibold"> $9.99 to $17.99</span> creates a large utility loss that
              even strong upgrades like <span className="font-semibold">4 screens</span> and
              <span className="font-semibold"> no ads</span> cannot fully overcome.
            </p>

            <p>
              The best non-price lever is <span className="font-semibold text-[#8f7d69]">screens</span>,
              while ads and unique features work better as supporting enhancements than as primary
              selling points. In practice, this suggests that streaming managers should optimize
              <span className="font-semibold"> pricing first, screens second, and premium extras last</span>
              when designing bundles, onboarding offers, or referral incentives.
            </p>
          </ContentCard>
        </div>
      </div>
    </Section>
  );
});

Netflix.displayName = 'Netflix';
export default Netflix;
