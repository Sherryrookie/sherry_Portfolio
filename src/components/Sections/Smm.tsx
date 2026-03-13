import Image from 'next/image';
import React, {FC, memo} from 'react';

import {SectionId} from '../../data/data';
import NTNUENG_PR from '../../images/portfolio/smm/NTNUENG_PR.png';
import skyline_CA from '../../images/portfolio/smm/skyline_CA.png';
import Cake_CA from '../../images/portfolio/smm/Cake_CA.png';
import Ad_CA from '../../images/portfolio/smm/Ad_CA.png';
import Section from '../Layout/Section';

const AppleFrame = ({image, alt, width, height}: {image: any; alt: string; width?: number; height?: number}) => {
  return (
    <div className="mb-6 overflow-hidden rounded-[1.6rem] border border-[#e6ddd0] bg-[linear-gradient(180deg,#fffdf9_0%,#f6efe5_100%)] shadow-[0_18px_40px_rgba(81,61,38,0.08)]">
      <div className="flex items-center gap-2 border-b border-[#ece2d6] px-4 py-3">
        <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
        <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
        <span className="h-3 w-3 rounded-full bg-[#28c840]" />
      </div>
      <div className="p-4">
        <div className="overflow-hidden rounded-[1.15rem] border border-[#ebe2d7] bg-white">
          <Image alt={alt} className="w-full" src={image} width={width} height={height} />
        </div>
      </div>
    </div>
  );
};

const ContentCard = ({
  title,
  image,
  alt,
  width,
  height,
  children,
}: {
  title: string;
  image: any;
  alt: string;
  width?: number;
  height?: number;
  children: React.ReactNode;
}) => (
  <div className="overflow-hidden rounded-[1.8rem] border border-[#e7ddd0] bg-[#fcf8f1] shadow-[0_12px_30px_rgba(81,61,38,0.05)]">
    <div className="p-5 sm:p-6 md:p-7">
      <AppleFrame image={image} alt={alt} width={width} height={height} />
      <h2 className="mb-4 text-2xl font-semibold tracking-[-0.03em] text-[#26211c] sm:text-3xl">{title}</h2>
      <div className="space-y-4 text-[15px] leading-8 text-[#5f564d] sm:text-base">{children}</div>
    </div>
  </div>
);

const smm: FC = memo(() => {
  return (
    <Section className="bg-[#f7f2e8] text-[#1f1f1f]" sectionId={SectionId.None}>
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="pt-20 pb-10 sm:pt-24 sm:pb-12 lg:pt-28 lg:pb-14">
          <h1 className="text-center text-[34px] font-medium leading-[0.98] tracking-[0.04em] text-[#7f6d5d] sm:text-[44px] md:text-[56px]">
            <span className="block">Social Media Marketing &amp;</span>
            <span className="block">Campus Ambassador Experience</span>
          </h1>


          <p className="mx-auto mt-5 max-w-2xl text-center text-base leading-8 text-[#5f564d] sm:text-lg">
            From 2022 to 2025, I have worked as a campus ambassador and PR officer for{' '}
            <span className="font-semibold text-[#8f7d69]">Advantech, Cake, Skyline, and the NTNU English Department</span>,
            planning social campaigns, creating Instagram posts, stories, and reels, and hosting
            on-campus activities that connect brands with students.
          </p>
        </div>

        <div className="space-y-8 pb-12 sm:space-y-10 sm:pb-16 lg:pb-20">
          <ContentCard
            title="2022.7 – 2023.6 NTNU English Dept. PR Officer"
            image={NTNUENG_PR}
            alt="NTNU English Dept. PR social posts"
            height={250}
          >
            <p>
              As the PR Officer for the NTNU English Department, I was responsible for the department&apos;s{' '}
              <span className="font-semibold text-[#8f7d69]">social media visual identity</span>, from event
              announcements to sponsor highlights.
            </p>
            <ul className="list-inside list-disc space-y-1">
              <li>Designed cohesive post templates for campaigns such as <span className="font-semibold text-[#8f7d69]">SnowENG Wonderland</span> and English Night countdowns.</li>
              <li>Created sponsor spotlight posts to showcase collaborating brands and supporters.</li>
              <li>Balanced friendly, student-centered visuals with clear information hierarchy to drive event awareness and sign-ups.</li>
              <li><span className="font-semibold text-[#8f7d69]">Results:</span> during my term, Facebook followers reached <span className="font-semibold">3,612</span> and Instagram followers reached <span className="font-semibold">9,578</span>, with page views growing to <span className="font-semibold">1,077</span> on Facebook and around <span className="font-semibold">13k</span> on Instagram.</li>
            </ul>
          </ContentCard>

          <ContentCard
            title="2023.10 – 2024.3 Skyline Campus Ambassador"
            image={skyline_CA}
            alt="Skyline Instagram stories series"
            width={450}
          >
            <p>
              At Skyline, I focused on <span className="font-semibold text-[#8f7d69]">Instagram Stories</span> that turned abstract topics—career planning, time management, and self-reflection—into swipeable, easy-to-digest content.
            </p>
            <ul className="list-inside list-disc space-y-1">
              <li>Produced interactive story series with quizzes and polls to keep students engaged from the first to the last slide.</li>
              <li>Structured content around <span className="font-semibold text-[#8f7d69]">clear key takeaways</span> so students could quickly apply the tips to their own lives.</li>
              <li>Maintained a warm, editorial visual style aligned with Skyline&apos;s brand while keeping information concise.</li>
              <li><span className="font-semibold text-[#8f7d69]">Results:</span> Skyline&apos;s limited-time story missions each reached roughly <span className="font-semibold">2,000–2,600</span> accounts with strong completion and interaction.</li>
            </ul>
          </ContentCard>

          <ContentCard
            title="2024.2 – 2024.12 Cake Taiwan Campus Ambassador"
            image={Cake_CA}
            alt="Cake Taiwan campus ambassador stories and event promo"
            width={400}
          >
            <p>
              For Cake Taiwan, I created <span className="font-semibold text-[#8f7d69]">Instagram Stories and event promotional materials</span> to support online talks and collaborations with study-abroad mentors.
            </p>
            <ul className="list-inside list-disc space-y-1">
              <li>Designed story flows that clarified event topics—such as UK Master&apos;s application strategies—step by step.</li>
              <li>Highlighted key details (speaker intro, time, format, registration link) with bold CTA blocks to encourage sign-ups.</li>
              <li>Collaborated with other ambassadors to coordinate offline activities and share event recaps on social media.</li>
              <li><span className="font-semibold text-[#8f7d69]">Results:</span> hosted <span className="font-semibold">two online talks</span> promoted via Instagram, each attracting <span className="font-semibold">30+ participants</span>, turning social reach into actual event attendance.</li>
            </ul>
          </ContentCard>

          <ContentCard
            title="2024.6 – 2025.4 Advantech Taiwan Campus Ambassador"
            image={Ad_CA}
            alt="Advantech Taiwan campus ambassador social content and events"
            width={400}
            height={300}
          >
            <p>
              As an Advantech Taiwan Campus Ambassador, I create <span className="font-semibold text-[#8f7d69]">Instagram posts, reels, and on-site event content</span> that showcase company culture and internship opportunities.
            </p>
            <ul className="list-inside list-disc space-y-1">
              <li>Shot and edited short interview-style reels and street interviews to introduce Advantech&apos;s programs in a friendly way.</li>
              <li>Helped host campus activities and info sessions, aligning on-site experience with online communication.</li>
              <li>Used carousels and captions to clearly explain program benefits while keeping a light, approachable tone for students.</li>
              <li><span className="font-semibold text-[#8f7d69]">Results:</span> key recruitment Instagram Reels achieved over <span className="font-semibold">8,000 views</span>, and I co-hosted on-campus events with <span className="font-semibold">100+ attendees</span>.</li>
            </ul>
          </ContentCard>
        </div>
      </div>
    </Section>
  );
});

smm.displayName = 'smm';
export default smm;
