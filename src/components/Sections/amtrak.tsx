import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Creative_Idea from '../../images/portfolio/amtrak/Creative_Idea.png';
import Problem_Framing from '../../images/portfolio/amtrak/Problem_Framing.png';
import Strategy from '../../images/portfolio/amtrak/Strategy.png';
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
        <h2 className="case-study-heading">
          {title}
        </h2>
        <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">{children}</div>
      </div>
    </div>
  );
};

const AmtrakProject: FC = memo(() => {
  return (
    <Section className="bg-[#f7f2e8] text-[#1f1f1f]" sectionId={SectionId.None}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
          <h1 className="case-study-title text-center">
            Amtrak Creator Campaign Proposal
          </h1>

          <p className="mx-auto mt-5 max-w-4xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            A digital campaign proposal to make rail travel more relevant to younger travelers through creator videos,
            rider stories, and a pilot measurement plan.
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
                src="https://www.youtube.com/embed/uzgEKjakpJY"
                title="Amtrak digital campaign overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <CaseOverview project="amtrak" />
          <ContentCard image={Problem_Framing} alt="Amtrak Problem Framing Slide" title="Problem Framing">
            <p>The proposal starts with three hypotheses about why younger travelers may overlook Amtrak.</p>
            <ul className="list-inside list-disc space-y-2">
              <li>
                <span className="font-semibold text-[#766552]">Outdated Brand Image</span> — Younger travelers may associate Amtrak with slow, traditional travel.
              </li>
              <li>
                <span className="font-semibold text-[#766552]">Low Digital Presence &amp; Discovery</span> — Younger travelers may encounter rail options less often in the apps and social channels they use to plan trips.
              </li>
              <li>
                <span className="font-semibold text-[#766552]">Lack of Social Proof or Cultural Relevance</span> — More rider-created stories could make train travel easier to picture and share.
              </li>
            </ul>
            <p>
              These issues reveal a gap between the <span className="font-semibold text-[#766552]">emotional, shareable journeys</span> Gen Z expects and the way
              Amtrak is currently represented online.
            </p>
          </ContentCard>

          <ContentCard image={Strategy} alt="Amtrak Strategy Slide" title="Strategy & Target Audience">
            <p>
              To solve this gap, the strategy proposes a <span className="font-semibold text-[#766552]">multi-layered digital campaign</span> that builds visibility,
              emotion, and participation over time:
            </p>
            <ul className="list-inside list-disc space-y-2">
              <li>
                <span className="font-semibold text-[#766552]">Brand Face</span> — Establish a consistent, human-centered tone
                across social platforms, highlighting relatable stories, rider perspectives, and everyday moments on board to
                strengthen emotional relatability and cultural relevance.
              </li>
              <li>
                <span className="font-semibold text-[#766552]">&quot;AMTRAK AMTRAK&quot; Hero Sound</span> — Launch an
                original track inspired by viral audio trends, designed as a recognizable audio signature that encourages users
                to create short-form videos about their own train stories.
              </li>
              <li>
                <span className="font-semibold text-[#766552]">Co-Create &amp; UGC Activation</span> — Encourage
                user-generated content through hashtags like <span className="font-semibold text-[#2e2822]">#TrainTok</span> and{' '}
                <span className="font-semibold text-[#2e2822]">#MyAmtrakView</span>, focusing on the journey itself rather than
                just the destination and turning riders into co-creators of the brand narrative.
              </li>
            </ul>

            <div className="pt-2">
              <h3 className="mb-3 text-lg font-semibold text-[#766552]">Target Audience (TA)</h3>
              <ul className="list-inside list-disc space-y-2">
                <li>
                  <span className="font-semibold text-[#766552]">Gen Z and Younger Millennials (≈18–30)</span> — Highly active
                  on TikTok, Instagram Reels, and other short-form video platforms, and responsive to trends, sounds, and visual
                  aesthetics.
                </li>
                <li>
                  <span className="font-semibold text-[#766552]">Urban, Car-Light Travelers</span> — Students and young
                  professionals who rely on public transport and are open to trains as a convenient and sustainable alternative
                  to driving or flying short distances.
                </li>
                <li>
                  <span className="font-semibold text-[#766552]">Experience-Driven Leisure Travelers</span> — People who value
                  scenic routes, weekend getaways, and &quot;slow travel,&quot; and who see the journey itself as
                  content-worthy—something to document, curate, and share with their social circles.
                </li>
              </ul>
            </div>
          </ContentCard>

          <ContentCard image={Creative_Idea} alt="Amtrak Creative Idea Slide" title="Creative Idea">
            <p>
              The campaign is unified by a central creative platform:{' '}
              <span className="font-semibold text-[#766552]">&quot;More Than a Ride. It&apos;s Your Storyline.&quot;</span>
            </p>
            <ul className="list-inside list-disc space-y-2">
              <li>
                <span className="font-semibold text-[#766552]">Reframing Train Travel for Gen Z</span> — Position train
                journeys as stages for self-expression and identity-building, where travelers capture aesthetics, moods, and
                memories rather than simply commuting from point A to B.
              </li>
              <li>
                <span className="font-semibold text-[#766552]">From Transport to Trend</span> — Integrate Amtrak into digital
                routines—playlists, vlogs, TikToks, Reels—so taking the train becomes a lifestyle choice that feels modern,
                photogenic, and socially rewarding.
              </li>
              <li>
                <span className="font-semibold text-[#766552]">Emotion-Powered Brand Identity</span> — Highlight the feelings
                associated with rail travel (calm, cinematic views, time to think or create) and frame Amtrak as an experience
                people want to show and talk about, not just a ticket they purchase.
              </li>
            </ul>
            <p>
              This big idea transforms Amtrak into a <span className="font-semibold text-[#766552]">platform for personal stories and creative expression</span>,
              elevating the brand&apos;s relevance among young audiences.
            </p>
          </ContentCard>
          <section className="case-overview">
            <h2 className="case-study-heading">Proposed Measurement Plan</h2>
            <p>Track creator-content engagement and click-through rate, then use tagged links to measure app downloads and first-trip actions where tracking is available. Compare results by creative and channel during a pilot. These are proposed KPIs.</p>
          </section>
        </div>
      </div>
    </Section>
  );
});

AmtrakProject.displayName = 'AmtrakProject';
export default AmtrakProject;
