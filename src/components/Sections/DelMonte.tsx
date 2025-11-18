import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Problem_Indentification from '../../images/portfolio/DelMonte/Problem_Indentification.jpg';
import Marketing_Mix from '../../images/portfolio/DelMonte/Marketing_Mix.png';
import Creative_Strategy from '../../images/portfolio/DelMonte/Creative_Strategy.png';
// import portfolio_delmonte from '../../images/portfolio/DelMonte/portfolio_delmonte.jpg';
import Section from '../Layout/Section';
// 如果有 pcb 圖片，記得自己補上 import，像這樣：
// import pcb from '../../images/portfolio/DelMonte/pcb.jpg';

const DelMonteProject: FC = memo(() => {
  return (
    <Section className="bg-neutral-900 text-white" sectionId={SectionId.None}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-12 sm:py-16 lg:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Discovery Learning: Del Monte Food
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4 sm:mb-5 text-center max-w-2xl mx-auto">
            <span className="font-semibold text-purple-400">This project</span> repositions{' '}
            <span className="font-semibold text-purple-400">Del Monte</span> from a traditional canned food brand to a{' '}
            <span className="font-semibold text-blue-300">smart, modern pantry essential</span>. By linking{' '}
            <span className="font-semibold">everyday cooking</span> with{' '}
            <span className="font-semibold">emergency preparedness</span>, the campaign reframes canned fruits and
            vegetables as a <span className="font-semibold">reliable, nutritious, and future-ready choice</span> for young
            consumers and families.
          </p>
          {/* Hero 內嵌 YouTube 影片 */}
          <div className="flex justify-center">
            <div className="relative w-full max-w-2xl aspect-video">
              <iframe
                className="absolute top-0 left-0 w-full h-full rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
                src="https://www.youtube.com/embed/P20-XT1gUD0?mute=1"
                title="Del Monte campaign demo"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Problem Framing Section */}
        <div className="space-y-12 sm:space-y-16 mt-8">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Problem Framing
              </h2>

              <div className="space-y-4 text-sm sm:text-base md:text-lg text-gray-300">
                <p>
                  <span className="font-semibold text-purple-400">Del Monte</span> faces both{' '}
                  <span className="font-semibold">perception</span> and{' '}
                  <span className="font-semibold">structural challenges</span> in the U.S. canned food market.
                </p>

                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Consumers on social platforms increasingly complain that products are{' '}
                    <span className="font-semibold text-purple-400">“too expensive”</span>, now selling for around{' '}
                    <span className="font-semibold">$1–2 per can</span> compared to roughly{' '}
                    <span className="font-semibold">$0.50</span> just a few years ago.
                  </li>
                  <li>
                    Competing brands such as <span className="font-semibold">Kroger</span> offer more convenient{' '}
                    <span className="font-semibold text-purple-400">easy-open lids</span>, making Del Monte appear less
                    user-friendly and less modern at the shelf.
                  </li>
                  <li>
                    Weak sales performance has led to{' '}
                    <span className="font-semibold text-purple-400">excess inventory and higher storage costs</span>, signaling
                    product stagnation and inefficient marketing investment.
                  </li>
                </ul>

                <p>
                  These issues are amplified by broader <span className="font-semibold">financial pressure</span>—rising costs,
                  shrinking margins, and <span className="font-semibold text-purple-400">negative net income</span> that
                  contributed to a <span className="font-semibold">Chapter 11 bankruptcy filing</span>, ultimately weakening{' '}
                  <span className="font-semibold text-purple-400">Del Monte</span>&apos;s ability to compete as a{' '}
                  <span className="font-semibold">modern, relevant canned foods brand</span>.
                </p>
              </div>

              <div className="flex justify-center mt-6">
                <Image
                  alt="Del Monte problem framing and market challenges"
                  className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                  src={Problem_Indentification}
                  width={1000}
                />
              </div>
            </div>
          </div>
        </div>


        {/* Creative Strategy Section （含 TA） */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8 space-y-6">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-blue-400">
                Creative Strategy & Target Audience
              </h2>

              {/* TA 放在同一區塊最上面 */}
              <div className="space-y-3 text-sm sm:text-base md:text-lg text-gray-300">
                <h3 className="text-lg sm:text-xl font-semibold text-purple-400">Target Audience (TA)</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    <span className="font-semibold text-purple-400">Primary:</span>{' '}
                    <span className="font-semibold text-purple-400">Millennial and Gen Z consumers (ages 18–40)</span>—health-
                    conscious, convenience-seeking young professionals and families who care about{' '}
                    <span className="font-semibold">nutrition, sustainability, and time-saving solutions</span>.
                  </li>
                  <li>
                    <span className="font-semibold text-purple-400">Secondary:</span>{' '}
                    <span className="font-semibold">
                      Households in disaster-prone regions (e.g., Gulf Coast, Southeast U.S., California)
                    </span>
                    , who tend to spend more on canned goods and see them as part of{' '}
                    <span className="font-semibold text-blue-300">security and preparedness</span>.
                  </li>
                   <p>
                    Emotional hook:{' '}
                    <span className="font-semibold text-purple-400">
                      “Garden Quality, Guaranteed – even when the lights go out.”
                    </span>
                   </p>  
                </ul>
              </div>

              <div className="border-t border-neutral-700 pt-6 space-y-4 text-sm sm:text-base md:text-lg text-gray-300">
                <h3 className="text-lg sm:text-xl font-semibold text-purple-400">Creative Strategy & Big Idea</h3>
                <ul className="list-disc list-inside space-y-2">
                  <li>
                    Core tension:{' '}
                    <span className="italic">
                      “I want healthy, natural food for my family – but I also need something I can rely on if life gets
                      disrupted.”
                    </span>{' '}
                    Many people assume <span className="font-semibold">“fresh is best”</span> and view canned food as less
                    healthy or overly processed.
                  </li>
                  <li>
                    Reframe <span className="font-semibold text-purple-400">Del Monte</span> as an{' '}
                    <span className="font-semibold text-purple-400">“Intelligent Kitchen Partner”</span> that combines{' '}
                    <span className="font-semibold">wholesome quality</span> with{' '}
                    <span className="font-semibold text-blue-300">reliable preparedness</span>, suitable for both{' '}
                    <span className="font-semibold">everyday meals</span> and{' '}
                    <span className="font-semibold">unexpected events</span>.
                  </li>
                  <li>
                    Use a <span className="font-semibold text-purple-400">“D-Day / disaster-preparedness”</span> themed campaign
                    where a giant Del Monte can becomes a <span className="font-semibold text-blue-300">symbol of protection</span>{' '}
                    in crisis moments—mixing humor with urgency and ending with the message that{' '}
                    <span className="font-semibold text-purple-400">
                      “Del Monte is something every household should have on standby.”
                    </span>
                  </li>
                  <li>
                    Support the idea with placements in cooking reality shows and digital content that showcase simple, delicious
                    recipes using Del Monte, bridging both <span className="font-semibold">everyday cooking</span> and{' '}
                    <span className="font-semibold">emergency readiness</span>.
                  </li>
                </ul>
              </div>

              <div className="flex justify-center pt-2">
                <Image
                  alt="Del Monte creative strategy key visual"
                  className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                  src={Creative_Strategy}
                  width={1000}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Marketing Mix Section */}
        <div className="space-y-12 sm:space-y-16 mt-12 mb-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8 space-y-6">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold text-blue-400 mb-2">
                Marketing Mix (4P)
              </h2>

              <div className="space-y-4 text-sm sm:text-base md:text-lg text-gray-300">
                <p>
                  <span className="font-semibold text-purple-400">Product:</span>{' '}
                  Del Monte is positioned as a <span className="font-semibold">versatile pantry staple</span> that works for both{' '}
                  <span className="font-semibold">everyday meals</span> and{' '}
                  <span className="font-semibold text-blue-300">emergency situations</span>—nutritious, shelf-stable, and
                  ready-to-use in quick, modern recipes.
                </p>
                <p>
                  <span className="font-semibold text-purple-400">Price:</span>{' '}
                  Rather than competing as the cheapest option, the brand emphasizes{' '}
                  <span className="font-semibold">value over time</span>: long shelf life, reduced food waste, and reliable
                  quality that justify a slightly higher price point.
                </p>
                <p>
                  <span className="font-semibold text-purple-400">Promotion:</span>{' '}
                  The campaign combines <span className="font-semibold">emotional storytelling</span> and{' '}
                  <span className="font-semibold">practical education</span>—from preparedness-themed films and YouTube content
                  to recipe demos and creator partnerships that normalize canned goods in modern cooking.
                </p>
                <p>
                  <span className="font-semibold text-purple-400">Place:</span>{' '}
                  Focus on strong visibility in <span className="font-semibold">major supermarkets</span> and{' '}
                  <span className="font-semibold">online grocery platforms</span>, with seasonal or{' '}
                  <span className="font-semibold text-blue-300">“emergency prep” displays</span> reinforcing Del Monte’s role in
                  household readiness.
                </p>
              </div>

              <div className="flex justify-center pt-2">
                <Image
                  alt="Del Monte marketing mix overview"
                  className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                  src={Marketing_Mix}
                  width={1000}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
});

DelMonteProject.displayName = 'DelMonteProject';
export default DelMonteProject;
