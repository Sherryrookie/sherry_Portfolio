import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import Problem_Framing from '../../images/portfolio/realworld/Problem_Framing.png';
import Marketing_Tactics from '../../images/portfolio/realworld/Marketing_Tactics.png';
import Creative_Concept from '../../images/portfolio/realworld/Creative_Concept.png';
import Creative_Campaign from '../../images/portfolio/realworld/Creative_Campaign.png';
import Section from '../Layout/Section';

const Realworld: FC = memo(() => {
  return (
    <Section className="bg-neutral-900 text-white" sectionId={SectionId.None}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-12 sm:py-16 lg:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Discovery Learning: Realworld.co
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 text-center max-w-3xl mx-auto">
            This project repositions{' '}
            <span className="font-semibold text-purple-400">Realworld</span> as a friendly, tech-driven guide that
            helps Gen Z and young Millennials handle the confusing, anxious transition into adulthood—from money and
            paperwork to everyday{' '}
            <span className="font-semibold text-purple-400">“life admin.”</span> Instead of being just another
            productivity or finance app, Realworld becomes an emotional anchor that makes grown-up life feel more
            approachable, supported, and even a little fun.
          </p>
          <div className="flex justify-center">
            <div className="relative w-full max-w-2xl aspect-video">
              <iframe
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                className="absolute top-0 left-0 w-full h-full rounded-lg shadow-2xl transform hover:scale-105 transition-transform duration-300"
                src="https://www.youtube.com/embed/1I0A5jK1h4g"
              />
            </div>
          </div>
        </div>

        {/* Problem Framing Section */}
        <div className="space-y-12 sm:space-y-16">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Problem Framing
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  Young adults are highly connected and app-savvy, yet still feel overwhelmed by “adulting.” They juggle
                  financial pressure, important deadlines, and confusing systems (taxes, insurance, credit cards) while
                  wanting to stay independent and not rely on parents for every decision.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  Despite this obvious need,{' '}
                  <span className="font-semibold text-purple-400">Realworld</span> currently struggles with three key
                  issues:
                </p>
                <ul className="list-disc list-inside space-y-2 text-sm sm:text-base md:text-lg text-gray-300">
                  <li>
                    <span className="font-semibold text-purple-400">Low Recognition –</span> Few app-store reviews and
                    limited social media presence make the brand easy to overlook.
                  </li>
                  <li>
                    <span className="font-semibold text-purple-400">Low Trust &amp; Privacy Concerns –</span> The app
                    collects extensive personal data at signup, raising questions about transparency and data usage.
                  </li>
                  <li>
                    <span className="font-semibold text-purple-400">Unclear Positioning –</span> The website and key
                    touchpoints do not clearly explain what Realworld does or how it differs from other tools.
                  </li>
                </ul>
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  These gaps create a mismatch between a strong product idea and how it is perceived, making it harder
                  for Realworld to stand out as a modern, trusted companion for adult life.
                </p>
                <div className="flex justify-center my-6">
                  <Image
                    alt="Problem Framing"
                    className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                    src={Problem_Framing}
                    width={600}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Creative Concept Section */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Creative Concept – “Your Personal Babysitter”
              </h2>
              <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-4">
                Our core idea is to position{' '}
                <span className="font-semibold text-purple-400">Realworld</span> as{' '}
                <span className="font-semibold text-purple-400">“Your Personal Babysitter”</span> for adult life.
                Instead of a cold, transactional finance app, Realworld becomes a warm, human presence that shows up
                right before everything crashes—tax season, visa paperwork, job contracts, health insurance, and more.
              </p>
              <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6">
                The babysitter character is calm, funny, and non-judgmental, breaking big, scary tasks into small,
                achievable steps. Visually, the simple figure holding a heart reflects emotional safety and care, while
                the clean design keeps the brand modern and digital-native. Realworld promises:{' '}
                <span className="font-semibold text-purple-400">
                  “Grown-up life, with your own babysitter.”
                </span>
              </p>
              <div className="flex justify-center">
                <Image
                  alt="Creative Concept"
                  className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                  src={Creative_Concept}
                  width={600}
                />
              </div>
            </div>
          </div>
        </div>

        {/* Creative Campaign Section */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Creative Campaign
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  The campaign brings{' '}
                  <span className="font-semibold text-purple-400">“Your Personal Babysitter”</span> to life through
                  short-form videos designed for TikTok, Instagram Reels, and YouTube Shorts. The film follows a
                  simple arc: a young adult spirals into anxiety over a specific adulting moment, the Realworld
                  babysitter appears and pauses the chaos, then calmly walks them through the app to solve the problem
                  step by step.
                </p>
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  The tone is light, empathetic, and slightly humorous—showing that it’s okay not to have everything
                  figured out, as long as you have{' '}
                  <span className="font-semibold text-purple-400">Realworld</span>. 
                </p>  
                <p>
                  The campus activation visuals echo
                  this story in the real world, with on-site experiences like an{' '}
                  <span className="font-semibold text-purple-400">“Adulting Reality Room,”</span> live Q&amp;A sessions,
                  and campus ambassadors inviting students to try the app on the spot.
                </p>
                <div className="flex justify-center my-6">
                  <Image
                    alt="Creative Campaign"
                    className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                    src={Creative_Campaign}
                    width={600}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Marketing Tactics Section */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                Marketing Tactics
              </h2>
              <div className="space-y-6">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  To translate the concept into measurable growth, the campaign focuses on four tactical pillars:{' '}
                  <span className="font-semibold text-purple-400">Key Channels</span>,{' '}
                  <span className="font-semibold text-purple-400">Influencers</span>,{' '}
                  <span className="font-semibold text-purple-400">Campus Activations</span>, and{' '}
                  <span className="font-semibold text-purple-400">Community</span>.
                </p>

                <div className="space-y-3 text-sm sm:text-base md:text-lg text-gray-300">
                  <h3 className="font-semibold text-purple-400">Key Channels</h3>
                    Focus on Gen Z’s favorite platforms—TikTok, Instagram Reels, YouTube Shorts, Reddit, and X—with
                    native, story-driven content that feels like organic posts instead of traditional ads.
                </div>

                <div className="space-y-3 text-sm sm:text-base md:text-lg text-gray-300">
                  <h3 className="font-semibold text-purple-400">Influencers</h3>
                    Collaborate with trusted finfluencers, career coaches, and Gen Z creators to produce native content
                    integrating <span className="font-semibold text-purple-400">Realworld</span>’s tools and features.
                    Example formats include “How I set up my first credit card” or “3 things I wish I knew before tax
                    season,” with Realworld as the practical helper in each story.
                </div>

                <div className="space-y-3 text-sm sm:text-base md:text-lg text-gray-300">
                  <h3 className="font-semibold text-purple-400">Campus Activations</h3>
                    Run on-campus pop-ups like the{' '}
                    <span className="font-semibold text-purple-400">Adulting Room</span>, partner with professors and
                    career centers to introduce <span className="font-semibold text-purple-400">Realworld</span> in
                    classrooms, and recruit campus ambassadors to lead peer-based promotion and referrals.
                </div>

                <div className="space-y-3 text-sm sm:text-base md:text-lg text-gray-300">
                  <h3 className="font-semibold text-purple-400">Community</h3>
                    Host workshops and Q&amp;A sessions on key topics such as salary negotiation, budgeting, and credit
                    building. By responding to real questions and feedback,{' '}
                    <span className="font-semibold text-purple-400">Realworld</span> becomes a long-term support system
                    rather than a one-time download.
                </div>

                <div className="flex justify-center my-6">
                  <Image
                    alt="Marketing Tactics"
                    className="rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                    src={Marketing_Tactics}
                    width={600}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
});

Realworld.displayName = 'Realworld';
export default Realworld;
