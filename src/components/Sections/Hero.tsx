import {FC, memo} from 'react';

import {heroData, SectionId, socialLinks} from '../../data/data';

const linkedIn = socialLinks.find(link => link.label === 'LinkedIn');

const Hero: FC = memo(() => (
  <section aria-labelledby="portfolio-intro" className="portfolio-shell portfolio-intro" id={SectionId.Hero}>
    <div>
<h1 id="portfolio-intro">{heroData.name}</h1>
      <p className="portfolio-intro-role">Marketing Analytics &amp; Product Marketing</p>
    </div>
    <div className="portfolio-intro-copy">
      {heroData.description}
      <p className="mt-2 text-sm font-semibold">Purdue M.S. in Marketing · Semiconductor &amp; Technology Experience</p>
      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
        {heroData.actions.map(({href, text, primary}) => (
          <a className={primary ? 'portfolio-primary-link' : 'portfolio-text-link'} href={href} key={href}>
            {text}
          </a>
        ))}
        {linkedIn && <a className="portfolio-text-link" href={linkedIn.href} rel="noreferrer" target="_blank">LinkedIn ↗</a>}
      </div>
    </div>
  </section>
));

Hero.displayName = 'Hero';

export default Hero;
