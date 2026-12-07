import {FC, memo} from 'react';

import {aboutData, SectionId} from '../../data/data';

const About: FC = memo(() => (
  <section className="portfolio-shell portfolio-section" id={SectionId.About}>
    <h2 className="portfolio-heading">About</h2>
    <p className="max-w-xl text-[0.95rem] leading-relaxed text-[#4d5550]">{aboutData.description}</p>
    <dl className="mt-4 flex flex-wrap gap-x-6 gap-y-3">
      {aboutData.aboutItems.map(({label, text}) => (
        <div className="min-w-0 text-sm" key={label}>
          <dt className="font-semibold">{label}</dt>
          <dd className="break-words text-[#4d5550]">
            {label === 'Email' ? <a className="underline underline-offset-4" href={`mailto:${text}`}>{text}</a> : text}
          </dd>
        </div>
      ))}
    </dl>
  </section>
));

About.displayName = 'About';

export default About;
