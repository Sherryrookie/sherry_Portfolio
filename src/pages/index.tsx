import Head from 'next/head';
import {FC, memo} from 'react';

import Page from '../components/Layout/Page';
import About from '../components/Sections/About';
import Experience from '../components/Sections/Experience';
import Hero from '../components/Sections/Hero';
import Portfolio from '../components/Sections/Portfolio';
import Skills from '../components/Sections/Skills';
import {aboutData, homePageMeta, SectionId, socialLinks} from '../data/data';

const linkedIn = socialLinks.find(link => link.label === 'LinkedIn');
const email = aboutData.aboutItems.find(item => item.label === 'Email')?.text;
const affiliations = ['Applied Materials', 'Purdue University', 'The Hoffman Agency', 'Advantech'];

const Home: FC = memo(() => (
  <Page {...homePageMeta}>
    <Head>
      <link as="font" crossOrigin="anonymous" href="/fonts/fraunces-latin-semibold.woff2" rel="preload" type="font/woff2" />
    </Head>
    <div className="portfolio-home">
      <header className="portfolio-header">
        <div className="portfolio-shell flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-4">
          <a className="text-base font-semibold tracking-tight" href={`#${SectionId.Hero}`}>Sherry Hsu</a>
          <nav aria-label="Homepage" className="flex flex-wrap gap-x-3 text-xs font-medium text-[var(--portfolio-muted)] sm:gap-x-6 sm:text-sm">
            <a className="py-1 hover:underline" href={`#${SectionId.Portfolio}`}>Work</a>
            <a className="py-1 hover:underline" href={`#${SectionId.Experience}`}>Experience</a>
            <a className="py-1 hover:underline" href={`#${SectionId.About}`}>About</a>
            <a className="py-1 hover:underline" href={`#${SectionId.Contact}`}>Contact</a>
          </nav>
        </div>
      </header>
      <main id="main-content" tabIndex={-1}>
        <Hero />
        <section aria-labelledby="affiliations-heading" className="portfolio-shell portfolio-affiliations">
          <h2 id="affiliations-heading">Education &amp; professional experience</h2>
          <ul role="list">
            {affiliations.map(name => <li key={name}>{name}</li>)}
          </ul>
        </section>
        <Portfolio />
        <Experience />
        <About />
        <Skills />
      </main>
      <footer className="portfolio-shell portfolio-section" id={SectionId.Contact}>
        <div className="portfolio-contact">
          <h2 className="portfolio-heading">Let&apos;s connect.</h2>
          <p>Open to full-time opportunities in marketing analytics, product marketing, and product strategy.</p>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm font-semibold">
            {email && <a className="portfolio-primary-link" href={`mailto:${email}`}>Email me</a>}
            {linkedIn && <a className="portfolio-text-link" href={linkedIn.href} rel="noreferrer" target="_blank">LinkedIn ↗</a>}
            <a className="portfolio-text-link" href="/Resume.pdf">Résumé ↗</a>
          </div>
        </div>
        <p className="py-5 text-sm text-[var(--portfolio-muted)]">© {new Date().getFullYear()} Sherry Hsu</p>
      </footer>
    </div>
  </Page>
));

Home.displayName = 'Home';

export default Home;
