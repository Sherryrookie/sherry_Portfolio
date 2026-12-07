import Head from 'next/head';
import {FC, memo} from 'react';

import Page from '../components/Layout/Page';
import About from '../components/Sections/About';
import Experience from '../components/Sections/Experience';
import Hero from '../components/Sections/Hero';
import Portfolio from '../components/Sections/Portfolio';
import Skills from '../components/Sections/Skills';
import Socials from '../components/Socials';
import {homePageMeta, SectionId} from '../data/data';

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
          </nav>
        </div>
      </header>
      <main>
        <Hero />
        <Portfolio />
        <Experience />
        <About />
        <Skills />
      </main>
      <footer className="portfolio-shell pt-10 sm:pt-14">
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--portfolio-line)] py-5 text-sm text-[var(--portfolio-muted)]">
          <span>© {new Date().getFullYear()} Sherry Hsu</span>
          <Socials />
        </div>
      </footer>
    </div>
  </Page>
));

Home.displayName = 'Home';

export default Home;
