import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Problem_Framing from '../../images/portfolio/realworld/Problem_Framing.png';
import Marketing_Tactics from '../../images/portfolio/realworld/Marketing_Tactics.png';
import Creative_Concept from '../../images/portfolio/realworld/Creative_Concept.png';
import Creative_Campaign from '../../images/portfolio/realworld/Creative_Campaign.png';
import Section from '../Layout/Section';
import CaseOverview from './CaseOverview';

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
          <Image alt={alt} className="w-full" src={image} width={1200} />
        </div>
      </div>
    </div>
  );
};

const ContentCard = ({
  title,
  image,
  alt,
  children,
}: {
  title: string;
  image: any;
  alt: string;
  children: React.ReactNode;
}) => (
  <div className="overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
    <div className="p-5 sm:p-6 md:p-7">
      <AppleFrame image={image} alt={alt} />
      <h2 className="case-study-heading">{title}</h2>
      <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">{children}</div>
    </div>
  </div>
);

const Realworld: FC = memo(() => {
  return (
    <Section className="bg-[#f7f2e8] text-[#1f1f1f]" sectionId={SectionId.None}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
          <h1 className="case-study-title text-center">
            Discovery Learning: Realworld.co
          </h1>

          <p className="mx-auto mt-5 max-w-3xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            This project repositions <span className="font-semibold text-[#8f7d69]">Realworld</span> as a friendly, tech-driven guide that
            helps Gen Z and young Millennials handle the confusing, anxious transition into adulthood—from money and
            paperwork to everyday <span className="font-semibold text-[#8f7d69]">“life admin.”</span> Instead of being just another
            productivity or finance app, Realworld becomes an emotional anchor that makes grown-up life feel more
            approachable, supported, and even a little fun.
          </p>

          <div className="mx-auto mt-8 max-w-2xl rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] p-3 shadow-[0_18px_40px_rgba(81,61,38,0.06)]">
            <div className="flex items-center gap-2 border-b border-[#ece2d6] px-3 py-3">
              <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
              <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
              <span className="h-3 w-3 rounded-full bg-[#28c840]" />
            </div>
            <div className="relative mt-3 aspect-video w-full overflow-hidden rounded-[1.25rem] border border-[#ebe2d7] bg-white">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute left-0 top-0 h-full w-full rounded-[1.25rem]"
                src="https://www.youtube.com/embed/1I0A5jK1h4g"
              />
            </div>
          </div>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <CaseOverview project="realworld" />
          <ContentCard image={Problem_Framing} alt="Problem Framing" title="Problem Framing">
            <p>
              Young adults are highly connected and app-savvy, yet still feel overwhelmed by “adulting.” They juggle
              financial pressure, important deadlines, and confusing systems (taxes, insurance, credit cards) while
              wanting to stay independent and not rely on parents for every decision.
            </p>
            <p>
              Despite this obvious need, <span className="font-semibold text-[#8f7d69]">Realworld</span> currently struggles with three key
              issues:
            </p>
            <ul className="list-inside list-disc space-y-2">
              <li><span className="font-semibold text-[#8f7d69]">Low Recognition –</span> Few app-store reviews and limited social media presence make the brand easy to overlook.</li>
              <li><span className="font-semibold text-[#8f7d69]">Low Trust &amp; Privacy Concerns –</span> The app collects extensive personal data at signup, raising questions about transparency and data usage.</li>
              <li><span className="font-semibold text-[#8f7d69]">Unclear Positioning –</span> The website and key touchpoints do not clearly explain what Realworld does or how it differs from other tools.</li>
            </ul>
            <p>
              These gaps create a mismatch between a strong product idea and how it is perceived, making it harder
              for Realworld to stand out as a modern, trusted companion for adult life.
            </p>
          </ContentCard>

          <ContentCard image={Creative_Concept} alt="Creative Concept" title="Creative Concept – “Your Personal Babysitter”">
            <p>
              Our core idea is to position <span className="font-semibold text-[#8f7d69]">Realworld</span> as{' '}
              <span className="font-semibold text-[#8f7d69]">“Your Personal Babysitter”</span> for adult life.
              Instead of a cold, transactional finance app, Realworld becomes a warm, human presence that shows up
              right before everything crashes—tax season, visa paperwork, job contracts, health insurance, and more.
            </p>
            <p>
              The babysitter character is calm, funny, and non-judgmental, breaking big, scary tasks into small,
              achievable steps. Visually, the simple figure holding a heart reflects emotional safety and care, while
              the clean design keeps the brand modern and digital-native. Realworld promises:{' '}
              <span className="font-semibold text-[#8f7d69]">“Grown-up life, with your own babysitter.”</span>
            </p>
          </ContentCard>

          <ContentCard image={Creative_Campaign} alt="Creative Campaign" title="Creative Campaign">
            <p>
              The campaign brings <span className="font-semibold text-[#8f7d69]">“Your Personal Babysitter”</span> to life through
              short-form videos designed for TikTok, Instagram Reels, and YouTube Shorts. The film follows a
              simple arc: a young adult spirals into anxiety over a specific adulting moment, the Realworld
              babysitter appears and pauses the chaos, then calmly walks them through the app to solve the problem
              step by step.
            </p>
            <p>
              The tone is light, empathetic, and slightly humorous—showing that it’s okay not to have everything
              figured out, as long as you have <span className="font-semibold text-[#8f7d69]">Realworld</span>.
            </p>
            <p>
              The campus activation visuals echo this story in the real world, with on-site experiences like an{' '}
              <span className="font-semibold text-[#8f7d69]">“Adulting Reality Room,”</span> live Q&amp;A sessions,
              and campus ambassadors inviting students to try the app on the spot.
            </p>
          </ContentCard>

          <ContentCard image={Marketing_Tactics} alt="Marketing Tactics" title="Marketing Tactics">
            <p>
              To translate the concept into measurable growth, the campaign focuses on four tactical pillars:{' '}
              <span className="font-semibold text-[#8f7d69]">Key Channels</span>,{' '}
              <span className="font-semibold text-[#8f7d69]">Influencers</span>,{' '}
              <span className="font-semibold text-[#8f7d69]">Campus Activations</span>, and{' '}
              <span className="font-semibold text-[#8f7d69]">Community</span>.
            </p>

            <div className="space-y-3">
              <h3 className="font-semibold text-[#8f7d69]">Key Channels</h3>
              <p>Focus on Gen Z’s favorite platforms—TikTok, Instagram Reels, YouTube Shorts, Reddit, and X—with native, story-driven content that feels like organic posts instead of traditional ads.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-[#8f7d69]">Influencers</h3>
              <p>Collaborate with trusted finfluencers, career coaches, and Gen Z creators to produce native content integrating <span className="font-semibold text-[#8f7d69]">Realworld</span>’s tools and features. Example formats include “How I set up my first credit card” or “3 things I wish I knew before tax season,” with Realworld as the practical helper in each story.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-[#8f7d69]">Campus Activations</h3>
              <p>Run on-campus pop-ups like the <span className="font-semibold text-[#8f7d69]">Adulting Room</span>, partner with professors and career centers to introduce <span className="font-semibold text-[#8f7d69]">Realworld</span> in classrooms, and recruit campus ambassadors to lead peer-based promotion and referrals.</p>
            </div>

            <div className="space-y-3">
              <h3 className="font-semibold text-[#8f7d69]">Community</h3>
              <p>Host workshops and Q&amp;A sessions on key topics such as salary negotiation, budgeting, and credit building. By responding to real questions and feedback, <span className="font-semibold text-[#8f7d69]">Realworld</span> becomes a long-term support system rather than a one-time download.</p>
            </div>
          </ContentCard>
          <section className="case-overview">
            <h2 className="case-study-heading">Trust &amp; Conversion Test</h2>
            <p>Test whether a clearer value proposition improves acquisition and whether a plain-language explanation of data collection improves onboarding. Compare click-through, onboarding completion, and first-task activation against the current flow, and track trust feedback alongside conversion.</p>
          </section>
        </div>
      </div>
    </Section>
  );
});

Realworld.displayName = 'Realworld';
export default Realworld;
