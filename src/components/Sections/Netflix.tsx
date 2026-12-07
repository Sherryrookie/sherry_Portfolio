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
        <h2 className="case-study-heading">
          {title}
        </h2>
        <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">{children}</div>
      </div>
    </div>
  );
};

const simulatorUrl =
  'https://public.tableau.com/views/ConjointAnalysisforStreamingSerivce/Dashboard2?:showVizHome=no';

const DashboardEmbed = () => {
  const vizRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!vizRef.current) return;

    vizRef.current.innerHTML = `
      <tableau-viz
        id="tableau-viz"
        src="${simulatorUrl}"
        width="100%"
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
          <h1 className="case-study-title text-center">
            Streaming Pricing &amp; Packaging
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            In our 74-person conjoint study, price accounted for 42% of model-estimated attribute
            importance. We recommended testing a $9.99 entry tier before adding premium features.
          </p>
          <div className="mt-6 flex justify-center">
            <a
              className="rounded-full bg-[#201d1a] px-5 py-3 text-sm font-semibold text-white hover:bg-[#4f4942]"
              href={simulatorUrl}
              rel="noreferrer"
              target="_blank">
              Open Tableau Simulator
            </a>
          </div>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <ContentCard title="My Role &amp; Method">
            <p>
              In this academic team project, I built a conditional-logit conjoint model in Python and
              created a Tableau simulator for comparing subscription plans. We analyzed 888 choice tasks
              from 74 respondents to estimate how price, brand, ads, simultaneous screens, and content
              features influenced plan choice.
            </p>
          </ContentCard>

          <div className="w-full overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
            <div className="p-5 sm:p-6 md:p-7">
              <AppleFrame>
                <div className="w-full rounded-[1.15rem] border border-[#ebe2d7] bg-white p-2 sm:p-3">
                  <DashboardEmbed />
                </div>
              </AppleFrame>

              <h2 className="case-study-heading">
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
                  users can explore how different plan designs change simulated choice share and
                  better understand the competitive trade-offs between streaming services. In the
                  baseline simulation, <span className="font-semibold">Amazon Prime Video led at 37.23%</span>,
                  followed by <span className="font-semibold">Netflix at 33.72%</span> and
                  <span className="font-semibold"> Disney+ at 29.05%</span>.
                </p>

                <p className="text-sm text-[#5f564d]">
                  Interactive conjoint dashboard showing attribute importance, utility impact, and
                  simulated choice share across streaming plan configurations.
                </p>
              </div>
            </div>
          </div>

          <ContentCard title="Pricing Recommendation">
            <p>
              Test an entry plan around $9.99 and use simultaneous screens to differentiate tiers. In our
              model, the $9.99 to $17.99 price increase reduced preference more than four screens and an
              ad-free experience could recover.
            </p>
            <p>
              The estimates describe choices among the plans shown to the survey sample. A live test
              would help validate how different plans affect actual sign-ups.
            </p>
          </ContentCard>
        </div>
      </div>
    </Section>
  );
});

Netflix.displayName = 'Netflix';
export default Netflix;
