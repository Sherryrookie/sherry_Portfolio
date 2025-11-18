import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
// import apriltag_localize from '../../images/portfolio/amtrak/apriltag_localize.png';
import Creative_Idea from '../../images/portfolio/amtrak/Creative_Idea.png';
// import portfolio_amtrak from '../../images/portfolio/amtrak/portfolio_amtrak.jpg';
import Problem_Framing from '../../images/portfolio/amtrak/Problem_Framing.png';
import Strategy from '../../images/portfolio/amtrak/Strategy.png';
import Section from '../Layout/Section';

const AmtrakProject: FC = memo(() => {
  return (
    <Section className="bg-neutral-900 text-white" sectionId={SectionId.None}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-12 sm:py-16 lg:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Discovery Learning: Amtrak
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 text-center max-w-2xl mx-auto">
            This project present a{' '}
            <span className="text-purple-400 font-semibold">refreshed digital marketing strategy for Amtrak</span> that
            repositions the brand as an{' '}
            <span className="text-purple-400 font-semibold">emotionally engaging, culturally relevant choice</span> for young,
            mobile-first travelers. It explores how Amtrak can move beyond being seen as{' '}
            <span className="text-blue-300 font-semibold">&quot;just transportation&quot;</span> and instead become part of Gen Z
            and Millennials&apos; lifestyle, digital routines, and self-expression on social media.
          </p>

          {/* Hero 內嵌 YouTube 影片（你的連結） */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-2xl aspect-video">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
                src="https://www.youtube.com/embed/uzgEKjakpJY?mute=1"
                title="Amtrak digital campaign overview"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Problem Framing Section*/}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Problem Framing
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-300">
                The strategy begins by identifying why Amtrak is underperforming in the travel consideration set for younger
                users:
              </p>
              <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300 mt-2">
                <li>
                  <span className="text-purple-400 font-semibold">Outdated Brand Image</span> — Amtrak is perceived as slow,
                  traditional, and out of sync with Gen Z lifestyles, which limits excitement and emotional connection to the
                  brand.
                </li>
                <li>
                  <span className="text-purple-400 font-semibold">Low Digital Presence &amp; Discovery</span> — Train options are
                  rarely highlighted or recommended in travel apps and mapping tools, and Amtrak&apos;s social content footprint
                  remains relatively quiet and unremarkable.
                </li>
                <li>
                  <span className="text-purple-400 font-semibold">Lack of Social Proof or Cultural Relevance</span> — There is
                  little organic conversation or user-generated content around Amtrak, so the brand feels absent from the
                  cultural spaces where young people share trips and experiences.
                </li>
              </ul>
              <p className="text-sm sm:text-base md:text-lg text-gray-300 mt-4">
                These issues reveal a gap between the{' '}
                <span className="text-purple-400 font-semibold">emotional, shareable journeys</span> Gen Z expects and the way
                Amtrak is currently represented online.
              </p>
              <div className="flex justify-center mt-6">
                <Image
                  alt="Amtrak Problem Framing Slide"
                  className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                  src={Problem_Framing}
                  width={900}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Marketing Strategy Section*/}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Strategy &amp; Target Audience
              </h2>

              {/* Strategy */}
              <p className="text-sm sm:text-base md:text-lg text-gray-300">
                To solve this gap, the strategy proposes a{' '}
                <span className="text-purple-400 font-semibold">multi-layered digital campaign</span> that builds visibility,
                emotion, and participation over time:
              </p>
              <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300 mt-2">
                <li>
                  <span className="text-purple-400 font-semibold">Brand Face</span> — Establish a consistent, human-centered tone
                  across social platforms, highlighting relatable stories, rider perspectives, and everyday moments on board to
                  strengthen emotional relatability and cultural relevance.
                </li>
                <li>
                  <span className="text-purple-400 font-semibold">&quot;AMTRAK AMTRAK&quot; Hero Sound</span> — Launch an
                  original track inspired by viral audio trends, designed as a recognizable audio signature that encourages users
                  to create short-form videos about their own train stories.
                </li>
                <li>
                  <span className="text-purple-400 font-semibold">Co-Create &amp; UGC Activation</span> — Encourage
                  user-generated content through hashtags like{' '}
                  <span className="text-blue-300 font-semibold">#TrainTok</span> and{' '}
                  <span className="text-blue-300 font-semibold">#MyAmtrakView</span>, focusing on the journey itself rather than
                  just the destination and turning riders into co-creators of the brand narrative.
                </li>
              </ul>

              {/* Target Audience */}
              <h3 className="text-lg sm:text-xl font-semibold text-blue-300 mt-8 mb-2">Target Audience (TA)</h3>
              <p className="text-sm sm:text-base md:text-lg text-gray-300">
                The strategy is designed for{' '}
                <span className="text-purple-400 font-semibold">digital-first young travelers in the U.S.</span> who discover,
                plan, and share trips primarily through their phones:
              </p>
              <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300 mt-2">
                <li>
                  <span className="text-purple-400 font-semibold">Gen Z and Younger Millennials (≈18–30)</span> — Highly active
                  on TikTok, Instagram Reels, and other short-form video platforms, and responsive to trends, sounds, and visual
                  aesthetics.
                </li>
                <li>
                  <span className="text-purple-400 font-semibold">Urban, Car-Light Travelers</span> — Students and young
                  professionals who rely on public transport and are open to trains as a convenient and sustainable alternative
                  to driving or flying short distances.
                </li>
                <li>
                  <span className="text-purple-400 font-semibold">Experience-Driven Leisure Travelers</span> — People who value
                  scenic routes, weekend getaways, and &quot;slow travel,&quot; and who see the journey itself as
                  content-worthy—something to document, curate, and share with their social circles.
                </li>
              </ul>

              <div className="flex justify-center mt-6">
                <Image
                  alt="Amtrak Strategy Slide"
                  className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                  src={Strategy}
                  width={900}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Creative Idea Section*/}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Creative Idea
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-300">
                The campaign is unified by a central creative platform:{' '}
                <span className="text-purple-400 font-semibold">
                  &quot;More Than a Ride. It&apos;s Your Storyline.&quot;
                </span>
              </p>
              <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300 mt-2">
                <li>
                  <span className="text-purple-400 font-semibold">Reframing Train Travel for Gen Z</span> — Position train
                  journeys as stages for self-expression and identity-building, where travelers capture aesthetics, moods, and
                  memories rather than simply commuting from point A to B.
                </li>
                <li>
                  <span className="text-purple-400 font-semibold">From Transport to Trend</span> — Integrate Amtrak into digital
                  routines—playlists, vlogs, TikToks, Reels—so taking the train becomes a lifestyle choice that feels modern,
                  photogenic, and socially rewarding.
                </li>
                <li>
                  <span className="text-purple-400 font-semibold">Emotion-Powered Brand Identity</span> — Highlight the feelings
                  associated with rail travel (calm, cinematic views, time to think or create) and frame Amtrak as an experience
                  people want to show and talk about, not just a ticket they purchase.
                </li>
              </ul>
              <p className="text-sm sm:text-base md:text-lg text-gray-300 mt-4">
                This big idea transforms Amtrak into a{' '}
                <span className="text-purple-400 font-semibold">platform for personal stories and creative expression</span>,
                elevating the brand&apos;s relevance among young audiences.
              </p>
              <div className="flex justify-center mt-6">
                <Image
                  alt="Amtrak Creative Idea Slide"
                  className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                  src={Creative_Idea}
                  width={900}
                />
              </div>
            </div>
          </div>
        </div>
        {/* 如果之後要再開 Map Switching / LiDAR / Digital Twin，可以在這裡接著塞那些區塊 */}
      </div>
    </Section>
  );
});

AmtrakProject.displayName = 'AmtrakProject';
export default AmtrakProject;
