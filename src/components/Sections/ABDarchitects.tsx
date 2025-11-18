import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Campaign_Review from '../../images/portfolio/ABDarchitects/Campaign_Review.png';
import Strategic_Revision from '../../images/portfolio/ABDarchitects/Strategic_Revision.png';
import Section from '../Layout/Section';

const About: FC = memo(() => {
  return (
    <Section className="bg-neutral-900 text-white" sectionId={SectionId.None}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero Section */}
        <div className="py-12 sm:py-16 lg:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            ABD Architects: Campaign Diagnosis & Strategic Revisions
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 text-center max-w-2xl mx-auto">
            A digital marketing review and redesign for ABD Architects, connecting Google Ads data,
            AECCC diagnosis, and strategic improvements across search and social channels.
          </p>

          {/* YouTube */}
          <div className="w-full max-w-3xl mx-auto">
            <div className="aspect-video w-full">
              <iframe
                className="w-full h-full rounded-lg shadow-2xl"
                src="https://www.youtube.com/embed/fNvvV8Ce5fc"
                title="ABD Architects Campaign Walkthrough"
                frameBorder="0"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
          </div>
        </div>

        {/* Key Components Section */}
        <div className="space-y-12 sm:space-y-16">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Project Scope & Key Deliverables
              </h2>
              <ul className="space-y-4">
                <li className="text-sm sm:text-base md:text-lg text-gray-300">
                  <span className="font-semibold text-purple-400">1. Campaign & Channel Audit：</span>
                  Review of ABD Architects&apos; 2022 Google Ads campaign and current digital presence
                  across search, website, and social touchpoints.
                </li>
                <li className="text-sm sm:text-base md:text-lg text-gray-300">
                  <span className="font-semibold text-purple-400">2. AECCC Diagnosis：</span>
                  Use the <span className="font-semibold text-purple-400">Access / Engage / Customize / Connect / Complement</span>{' '}
                  framework to identify strengths and gaps.
                </li>
                <li className="text-sm sm:text-base md:text-lg text-gray-300">
                  <span className="font-semibold text-purple-400">3. Strategic Revisions：</span>
                  Translate findings into tracking, landing page, keyword, and branding actions.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Campaign Review Section */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">

              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 sm:mb-8 text-blue-400">
                Campaign Diagnosis (AECCC Review)
              </h2>

              {/* 圖片：跟文字一樣寬 */}
              <div className="w-full mb-6 sm:mb-8">
                <Image
                  alt="ABD Architects AECCC campaign diagnosis slide"
                  src={Campaign_Review}
                  className="rounded-lg shadow-xl"
                  layout="responsive"
                />
              </div>

              {/* ★ 改成上下排，不再左右切 */}
              <div className="space-y-8">
                {/* AECCC bullets */}
                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-3">
                    AECCC Diagnosis
                  </h3>
                  <ul className="space-y-2 text-sm sm:text-base md:text-lg text-gray-300 list-disc list-inside pl-0 ml-0">
                    <li>
                      <span className="font-semibold text-purple-400">Access：</span>
                      Google Ads visibility in <span className="font-semibold">MI &amp; OH</span>, missing verified social pages.
                    </li>
                    <li>
                      <span className="font-semibold text-purple-400">Engage：</span>
                      Strong visuals but weak storytelling.
                    </li>
                    <li>
                      <span className="font-semibold text-purple-400">Customize：</span>
                      Basic segmentation, low local relevance.
                    </li>
                    <li>
                      <span className="font-semibold text-purple-400">Connect：</span>
                      No conversion tracking or remarketing.
                    </li>
                    <li>
                      <span className="font-semibold text-purple-400">Complement：</span>
                      Missing social presence + brand confusion.
                    </li>
                  </ul>
                </div>

                {/* Main weaknesses */}
                <div>
                  <h3 className="text-lg font-semibold text-purple-400 mb-3">
                    Main Weaknesses
                  </h3>
                  <ul className="list-disc list-inside space-y-2 text-sm sm:text-base md:text-lg text-gray-300 pl-0 ml-0">
                    <li>No conversion tracking implemented.</li>
                    <li>Weak storytelling in ads/creatives.</li>
                    <li>Radius targeting wasted impressions in irrelevant regions.</li>
                  </ul>
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Strategic Revision Section */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">

              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-6 sm:mb-8 text-blue-400">
                Strategic Revisions
              </h2>

              <div className="w-full mb-6 sm:mb-8">
                <Image
                  alt="ABD Architects strategic revisions slide"
                  src={Strategic_Revision}
                  className="rounded-lg shadow-xl"
                  layout="responsive"
                />
              </div>

              <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4">
                Based on the AECCC review, the strategy focuses on tracking, targeting,
                and a consistent brand presence.
              </p>

              <ol className="list-decimal list-inside space-y-2 text-sm sm:text-base md:text-lg text-gray-300">
                <li>
                  <span className="font-semibold text-purple-400">Launch verified LinkedIn & Instagram：</span>
                  Build official ABD Architects Michigan pages and link to the website.
                </li>
                <li>
                  <span className="font-semibold text-purple-400">Add conversion tracking：</span>
                  Enable form tracking + retargeting.
                </li>
                <li>
                  <span className="font-semibold text-purple-400">Redesign landing page：</span>
                  Better hierarchy, stronger CTAs, integrate AI chatbot.
                </li>
                <li>
                  <span className="font-semibold text-purple-400">Geo-specific long-tail keywords：</span>
                  e.g., “commercial architect Detroit MI”.
                </li>
                <li>
                  <span className="font-semibold text-purple-400">Strengthen branding consistency：</span>
                  Align creatives, landing pages, and socials.
                </li>
              </ol>

            </div>
          </div>
        </div>

      </div>
    </Section>
  );
});

About.displayName = 'About';
export default About;