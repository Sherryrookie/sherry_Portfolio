import Image from 'next/image';
import {FC, memo} from 'react';

import {aboutData, SectionId} from '../../data/data';

const About: FC = memo(() => (
  <section className="portfolio-shell portfolio-section" id={SectionId.About}>
    <div className="portfolio-about-layout">
      <h2 className="portfolio-heading portfolio-about-heading">About</h2>
      {aboutData.profileImageSrc && (
        <Image
          alt="Sherry Hsu"
          className="portfolio-about-portrait"
          sizes="(min-width: 1120px) 224px, (min-width: 880px) 20vw, (min-width: 768px) 176px, 104px"
          src={aboutData.profileImageSrc}
        />
      )}
      <div className="portfolio-about-content">
        <div className="space-y-4 text-[0.95rem] leading-relaxed text-[#4d5550] sm:text-base">
          {aboutData.paragraphs.map(paragraph => <p key={paragraph}>{paragraph}</p>)}
        </div>
        <dl className="mt-5 flex flex-wrap gap-x-6 gap-y-3 border-t border-[var(--portfolio-line)] pt-4">
          {aboutData.aboutItems.map(({label, text}) => (
            <div className="min-w-0 text-sm" key={label}>
              <dt className="font-semibold">{label}</dt>
              <dd className="break-words text-[#4d5550]">
                {label === 'Email' ? <a className="underline underline-offset-4" href={`mailto:${text}`}>{text}</a> : text}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  </section>
));

About.displayName = 'About';

export default About;
