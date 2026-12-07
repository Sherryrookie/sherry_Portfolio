import Image from 'next/image';
import Link from 'next/link';
import {useRouter} from 'next/router';
import {FC, memo, useEffect, useState} from 'react';

import {caseStudies} from '../../data/caseStudies';
import {portfolioItems, SectionId} from '../../data/data';

const categories = ['Pricing & Analytics', 'Product & Growth Strategy', 'Brand & Digital Marketing'] as const;

const Portfolio: FC = memo(() => {
  const [activeIndex, setActiveIndex] = useState(0);
  const {query} = useRouter();
  const count = portfolioItems.length;
  const project = portfolioItems[activeIndex];

  const move = (direction: -1 | 1) => {
    setActiveIndex(index => (index + direction + count) % count);
  };

  useEffect(() => {
    const index = portfolioItems.findIndex(item => item.url === query.project);
    if (index >= 0) setActiveIndex(index);
  }, [query.project]);

  return (
    <section aria-roledescription="carousel" aria-labelledby="selected-work" className="portfolio-shell portfolio-section" id={SectionId.Portfolio}>
      <div className="portfolio-work-header">
        <h2 className="portfolio-heading" id="selected-work">Selected Work</h2>
        <div
          aria-label="Project navigation"
          className="portfolio-controls"
          role="group"
          onKeyDown={event => {
            if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
            event.preventDefault();
            move(event.key === 'ArrowLeft' ? -1 : 1);
          }}>
          <span aria-hidden="true" className="portfolio-counter">{activeIndex + 1} / {count}</span>
          <button aria-controls="current-project" aria-label="Previous project" className="portfolio-arrow" onClick={() => move(-1)} type="button">
            <span aria-hidden="true">←</span>
          </button>
          <button aria-controls="current-project" aria-label="Next project" className="portfolio-arrow" onClick={() => move(1)} type="button">
            <span aria-hidden="true">→</span>
          </button>
        </div>
      </div>
      <a className="mb-3 inline-block text-sm font-semibold text-[var(--portfolio-accent)] underline underline-offset-4" href="#all-projects">
        View all {count} projects
      </a>

      <article aria-label={`${activeIndex + 1} of ${count}`} aria-roledescription="slide" className="portfolio-slide" id="current-project">
        <Link
          aria-label={`View project artifact for ${project.title}`}
          className="portfolio-project-image"
          href={`/${project.url}`}
          tabIndex={-1}>
          <div className="portfolio-project-artifact">
            <Image
              alt=""
              className="object-contain"
              fill
              placeholder="blur"
              sizes="(min-width: 1120px) 620px, (min-width: 768px) 56vw, 100vw"
              src={project.image}
            />
          </div>
        </Link>
        <div className="portfolio-project-copy">
          <p className="portfolio-project-focus">{project.focus}</p>
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <Link aria-label={`Read case study: ${project.title}`} className="portfolio-case-link" href={`/${project.url}`}>
            Read case study <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>

      <section aria-label="All projects" className="project-directory" id="all-projects">
        {categories.map(category => (
          <section key={category}>
            <h3 className="mb-3 text-lg font-semibold">{category}</h3>
            <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
              {portfolioItems.filter(item => caseStudies[item.url].category === category).map(item => (
                <li className="list-none" key={item.url}>
                  <Link className="project-thumbnail" href={`/${item.url}`}>
                    <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#efe8df]">
                      <Image alt="" className="object-contain p-1" fill sizes="(min-width: 1120px) 275px, (min-width: 640px) 30vw, 45vw" src={item.image} />
                    </div>
                    <span className="px-3 py-2 text-sm font-semibold">{item.title} <span aria-hidden="true">↗</span></span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
      </section>
      <p aria-atomic="true" aria-live="polite" className="sr-only">
        Project {activeIndex + 1} of {count}: {project.title}
      </p>
    </section>
  );
});

Portfolio.displayName = 'Portfolio';

export default Portfolio;
