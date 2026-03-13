import Image from 'next/image';
import React, { FC, memo } from 'react';

import { SectionId } from '../../data/data';
import Results1 from '../../images/portfolio/Apple/Results1.png';
import Results2 from '../../images/portfolio/Apple/Results2.png';
import Section from '../Layout/Section';

const AppleFrame = ({ image, alt }: { image: any; alt: string }) => {
  return (
    <div className="mb-6 overflow-hidden rounded-[1.6rem] border border-[#e6ddd0] bg-[linear-gradient(180deg,#fffdf9_0%,#f6efe5_100%)] shadow-[0_18px_40px_rgba(81,61,38,0.08)]">
      <div className="flex items-center gap-2 border-b border-[#ece2d6] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-4">
        <div className="overflow-hidden rounded-[1.15rem] border border-[#ebe2d7] bg-white">
          <Image alt={alt} className="w-full" src={image} width={1400} />
        </div>
      </div>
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
        <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">
          {children}
        </div>
      </div>
    </div>
  );
};

const Apple: FC = memo(() => {
  return (
    <Section className="bg-[#f7f2e8] text-[#1f1f1f]" sectionId={SectionId.None}>
      <div className="mx-auto w-full max-w-[1500px] px-4 sm:px-6 lg:px-8">
        <div className="pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
          <h1 className="text-center text-[34px] font-medium leading-[1.05] tracking-[0.04em] text-[#7f6d5d] sm:text-[44px] md:text-[56px]">
            Apple iPhone Pricing Strategy
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            A pricing strategy project that examines how Apple sustains
            <span className="font-semibold text-[#8f7d69]"> premium iPhone pricing</span>
            in a mature and highly competitive smartphone market. The analysis combines
            <span className="font-semibold text-[#8f7d69]"> original survey evidence</span>
            with
            <span className="font-semibold text-[#8f7d69]"> financial-statement validation</span>
            to understand how brand, versioning, and ecosystem economics reinforce Apple&apos;s
            pricing power.
          </p>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <ContentCard title="Project Overview">
            <p>
              This project explores a central pricing question for Apple: how to maintain premium
              iPhone pricing without weakening margins or long-term customer value in a market
              where hardware features are increasingly similar across brands. The core issue was
              whether Apple should raise prices, maintain its current premium logic, or use broader
              discounts to defend share.
            </p>
          </ContentCard>

          <ContentCard title="Research Goal">
            <p>
              The goal was to evaluate whether Apple&apos;s premium pricing is still economically
              sustainable. Using survey data and secondary financial evidence, the project tested
              whether Apple&apos;s pricing power comes from brand equity, structured product
              versioning, and ecosystem lock-in rather than from short-term discounting.
            </p>
          </ContentCard>

          <div className="w-full overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
            <div className="p-5 sm:p-6 md:p-7">
              <AppleFrame
                image={Results1}
                alt="Apple pricing survey results showing purchase drivers and switching threshold"
              />

              <h2 className="mb-4 text-2xl font-semibold tracking-[-0.03em] text-[#26211c] sm:text-3xl">
                Survey Design and Results
              </h2>

              <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">
                <p>
                  The survey measured willingness to pay, upgrade thresholds, switching behavior,
                  and ecosystem attachment. A total of
                  <span className="font-semibold text-[#8f7d69]"> 37 valid responses</span>
                  were analyzed, with the sample largely skewed toward iPhone users, making the
                  findings especially useful for understanding the installed Apple user base.
                </p>

                <p>
                  The first result image highlights two major findings. On the left,
                  <span className="font-semibold"> brand reputation and status</span>
                  was selected more often than price as a key purchase driver, with a selection
                  rate of about <span className="font-semibold">0.622</span> versus
                  <span className="font-semibold"> 0.541</span> for price. On the right,
                  <span className="font-semibold"> 37.8%</span> of respondents said they would not
                  switch regardless of price, suggesting meaningful brand-driven switching
                  resistance.
                </p>
              </div>
            </div>
          </div>

          <div className="w-full overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
            <div className="p-5 sm:p-6 md:p-7">
              <AppleFrame
                image={Results2}
                alt="Apple pricing survey results showing storage upgrade and standard-to-pro upgrade thresholds"
              />

              <h2 className="mb-4 text-2xl font-semibold tracking-[-0.03em] text-[#26211c] sm:text-3xl">
                Upgrade Thresholds and Pricing Architecture
              </h2>

              <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">
                <p>
                  The second result image shows that consumers do not respond to upgrades in a
                  smooth, linear way. Instead, they cluster around clear price thresholds, which
                  makes Apple&apos;s versioning strategy especially effective.
                </p>

                <p>
                  For storage upgrades, most respondents accepted a
                  <span className="font-semibold text-[#8f7d69]"> $0-$200</span>
                  price gap; for a
                  <span className="font-semibold text-[#8f7d69]"> Standard to Pro</span>
                  upgrade, most responses clustered below
                  <span className="font-semibold"> $300</span>. These step-like thresholds imply
                  that Apple&apos;s lineup works as a pricing architecture, not just a product
                  lineup.
                </p>
              </div>
            </div>
          </div>

          <ContentCard title="Financial Validation and Insights">
            <p>
              The survey findings were reinforced with Apple&apos;s broader financial structure.
              According to the report, Apple&apos;s 2025 total net sales were
              <span className="font-semibold"> $416.161B</span>, iPhone revenue was
              <span className="font-semibold"> $209.586B</span>, and Services revenue reached
              <span className="font-semibold"> $109.158B</span>. Total gross margin was
              <span className="font-semibold"> 46.9%</span>, while Services gross margin reached
              <span className="font-semibold"> 75.4%</span>, showing why hardware pricing should
              be evaluated through a lifetime-value lens rather than device margin alone.
            </p>

            <p>
              Taken together, the evidence suggests that Apple&apos;s pricing power is sustained by
              three reinforcing mechanisms:
              <span className="font-semibold text-[#8f7d69]"> premium signaling</span>,
              <span className="font-semibold text-[#8f7d69]"> ecosystem lock-in</span>, and
              <span className="font-semibold text-[#8f7d69]"> nonlinear versioning</span>. This
              combination allows Apple to maintain high reference prices while using storage tiers,
              Pro models, and high-margin Services to grow profitability without falling into
              price-war dynamics.
            </p>
          </ContentCard>

          <ContentCard title="Managerial Implications">
            <p>
              The strongest implication is that Apple should continue a
              <span className="font-semibold text-[#8f7d69]"> disciplined premium-pricing strategy</span>
              rather than broad-based discounting. The report recommends maintaining flagship
              pricing while strengthening segmentation, expanding Services bundling, and avoiding
              promotions that could lower consumers&apos; internal reference prices over time.
            </p>

            <p>
              More broadly, this case shows that firms cannot simply decide to charge premium
              prices unless pricing power is structurally supported by differentiation, switching
              costs, and complementary value creation. In Apple&apos;s case, pricing works because
              the product, ecosystem, and revenue model reinforce one another as a coherent system.
            </p>
          </ContentCard>
        </div>
      </div>
    </Section>
  );
});

Apple.displayName = 'Apple';
export default Apple;
