import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import NTNUENG_PR from '../../images/portfolio/smm/NTNUENG_PR.png';
import skyline_CA from '../../images/portfolio/smm/skyline_CA.png';
import Cake_CA from '../../images/portfolio/smm/Cake_CA.png';
import Ad_CA from '../../images/portfolio/smm/Ad_CA.png';
import Section from '../Layout/Section';

const smm: FC = memo(() => {
  return (
    <Section className="bg-neutral-900 text-white" sectionId={SectionId.None}>
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Hero Section */}
        <div className="py-12 sm:py-16 lg:py-20">
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6 text-center bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Social Media & Campus Ambassador Experience
          </h1>
          <p className="text-sm sm:text-base md:text-lg text-gray-300 mb-6 sm:mb-8 text-center max-w-2xl mx-auto">
            From 2022 to 2025, I have worked as a campus ambassador and PR officer for{' '}
            <span className="font-semibold text-purple-400">
              Advantech, Cake, Skyline, and the NTNU English Department
            </span>
            , planning social campaigns, creating Instagram posts, stories, and reels, and hosting
            on-campus activities that connect brands with students.
          </p>
          {/* Hero YT link removed as requested */}
        </div>

        {/* NTNUENG PR Section */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                2022.7 – 2023.6 NTNU English Dept. PR Officer
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  As the PR Officer for the NTNU English Department, I was responsible for the
                  department&apos;s <span className="font-semibold text-purple-400">social media
                  visual identity</span>, from event announcements to sponsor highlights.
                </p>
                <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-gray-300 space-y-1">
                  <li>
                    Designed cohesive post templates for campaigns such as{' '}
                    <span className="font-semibold text-purple-400">SnowENG Wonderland</span> and
                    English Night countdowns.
                  </li>
                  <li>
                    Created sponsor spotlight posts to showcase collaborating brands and
                    supporters.
                  </li>
                  <li>
                    Balanced friendly, student-centered visuals with clear information hierarchy to
                    drive event awareness and sign-ups.
                  </li>
                  <li>
                    <span className="font-semibold text-purple-400">Results:</span> during my term,
                    Facebook followers reached <span className="font-semibold">3,612</span>{' '}
                    (<span className="text-blue-300 font-semibold">+30.5%</span>) and Instagram
                    followers reached <span className="font-semibold">9,578</span>{' '}
                    (<span className="text-blue-300 font-semibold">+6.9%</span>), with page views
                    growing to <span className="font-semibold">1,077</span> on Facebook and around{' '}
                    <span className="font-semibold">13k</span> on Instagram
                    (<span className="text-blue-300 font-semibold">+99.8%</span>).
                  </li>
                </ul>
                <div className="mt-6 flex justify-start">
                  <Image
                    alt="NTNU English Dept. PR social posts"
                    className="block w-full rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                    height={250}
                    src={NTNUENG_PR}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Skyline CA Section */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                2023.10 – 2024.3 Skyline Campus Ambassador
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  At Skyline, I focused on <span className="font-semibold text-purple-400">
                    Instagram Stories
                  </span>{' '}
                  that turned abstract topics—career planning, time management, and self-reflection—
                  into swipeable, easy-to-digest content.
                </p>
                <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-gray-300 space-y-1">
                  <li>
                    Produced interactive story series with quizzes and polls to keep students
                    engaged from the first to the last slide.
                  </li>
                  <li>
                    Structured content around <span className="font-semibold text-purple-400">
                      clear key takeaways
                    </span>{' '}
                    so students could quickly apply the tips to their own lives.
                  </li>
                  <li>
                    Maintained a warm, editorial visual style aligned with Skyline&apos;s brand
                    while keeping information concise.
                  </li>
                  <li>
                    <span className="font-semibold text-purple-400">Results:</span> Skyline&apos;s
                    limited-time story missions each reached roughly{' '}
                    <span className="font-semibold">2,000–2,600</span> accounts with strong
                    completion and interaction, demonstrating that educational content can still
                    perform well on social media.
                  </li>
                </ul>
                <div className="mt-6 flex justify-start">
                  <Image
                    alt="Skyline Instagram stories series"
                    className="block w-full rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                    src={skyline_CA}
                    width={450}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Cake CA Section */}
        <div className="space-y-12 sm:space-y-16 mt-12">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                2024.2 – 2024.12 Cake Taiwan Campus Ambassador
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  For Cake Taiwan, I created <span className="font-semibold text-purple-400">
                    Instagram Stories and event promotional materials
                  </span>{' '}
                  to support online talks and collaborations with study-abroad mentors.
                </p>
                <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-gray-300 space-y-1">
                  <li>
                    Designed story flows that clarified event topics—such as UK Master&apos;s
                    application strategies—step by step.
                  </li>
                  <li>
                    Highlighted key details (speaker intro, time, format, registration link) with
                    bold CTA blocks to encourage sign-ups.
                  </li>
                  <li>
                    Collaborated with other ambassadors to coordinate offline activities and share
                    event recaps on social media.
                  </li>
                  <li>
                    <span className="font-semibold text-purple-400">Results:</span> hosted{' '}
                    <span className="font-semibold">two online talks</span> promoted via Instagram,
                    each attracting <span className="font-semibold">30+ participants</span>, turning
                    social reach into actual event attendance.
                  </li>
                </ul>
                <div className="mt-6 flex justify-start">
                  <Image
                    alt="Cake Taiwan campus ambassador stories and event promo"
                    className="block w-full rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300"
                    src={Cake_CA}
                    width={400}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Advantech CA Section */}
        <div className="space-y-12 sm:space-y-16 mt-12 mb-16">
          <div className="bg-neutral-800 rounded-lg shadow-lg overflow-hidden">
            <div className="p-6 sm:p-8">
              <h2 className="text-xl sm:text-2xl md:text-3xl font-semibold mb-4 sm:mb-6 text-blue-400">
                2024.6 – 2025.4 Advantech Taiwan Campus Ambassador
              </h2>
              <div className="space-y-4">
                <p className="text-sm sm:text-base md:text-lg text-gray-300">
                  As an Advantech Taiwan Campus Ambassador, I create{' '}
                  <span className="font-semibold text-purple-400">
                    Instagram posts, reels, and on-site event content
                  </span>{' '}
                  that showcase company culture and internship opportunities.
                </p>
                <ul className="list-disc list-inside text-sm sm:text-base md:text-lg text-gray-300 space-y-1">
                  <li>
                    Shot and edited short interview-style reels and street interviews to introduce
                    Advantech&apos;s programs in a friendly way.
                  </li>
                  <li>
                    Helped host campus activities and info sessions, aligning on-site experience
                    with online communication.
                  </li>
                  <li>
                    Used carousels and captions to clearly explain program benefits while keeping a
                    light, approachable tone for students.
                  </li>
                  <li>
                    <span className="font-semibold text-purple-400">Results:</span> key recruitment
                    Instagram Reels achieved over{' '}
                    <span className="font-semibold">8,000 views</span>, and I co-hosted
                    on-campus events with <span className="font-semibold">100+ attendees</span>,
                    strengthening Advantech&apos;s presence among students.
                  </li>
                </ul>
                <div className="mt-6 flex justify-start">
                  <Image
                    alt="Advantech Taiwan campus ambassador social content and events"
                    className="block w-full rounded-lg shadow-xl transform hover:scale-105 transition-transform duration-300 object-cover"
                    height={300}
                    src={Ad_CA}
                    width={400}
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

smm.displayName = 'smm';
export default smm;
