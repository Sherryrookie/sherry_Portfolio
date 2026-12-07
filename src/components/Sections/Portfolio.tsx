import Image from 'next/image';
import Link from 'next/link';
import {useRouter} from 'next/router';
import {FC, memo, useEffect, useRef, useState} from 'react';

import {portfolioItems, SectionId} from '../../data/data';

const Portfolio: FC = memo(() => {
  const [activeIndex, setActiveIndex] = useState(0);
  const {query} = useRouter();
  const indexRef = useRef<HTMLDivElement>(null);
  const count = portfolioItems.length;
  const project = portfolioItems[activeIndex];

  const move = (direction: -1 | 1) => {
    setActiveIndex(index => (index + direction + count) % count);
  };

  useEffect(() => {
    const index = portfolioItems.findIndex(item => item.url === query.project);
    if (index >= 0) setActiveIndex(index);
  }, [query.project]);

  useEffect(() => {
    const rail = indexRef.current;
    const activeButton = rail?.querySelector('[aria-current="true"]');
    if (!rail || !activeButton) return;

    const railBounds = rail.getBoundingClientRect();
    const buttonBounds = activeButton.getBoundingClientRect();
    const delta = buttonBounds.left < railBounds.left
      ? buttonBounds.left - railBounds.left
      : Math.max(0, buttonBounds.right - railBounds.right);

    if (delta) rail.scrollLeft += delta;
  }, [activeIndex]);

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

      <div aria-label="Jump to a case study" className="portfolio-project-index" ref={indexRef} role="group">
        {portfolioItems.map((item, index) => (
          <button
            aria-controls="current-project"
            aria-current={index === activeIndex ? 'true' : undefined}
            aria-label={`Show ${item.title}`}
            key={item.url}
            onClick={() => setActiveIndex(index)}
            type="button">
            {item.indexTitle}
          </button>
        ))}
      </div>
      <p aria-atomic="true" aria-live="polite" className="sr-only">
        Project {activeIndex + 1} of {count}: {project.title}
      </p>
    </section>
  );
});

Portfolio.displayName = 'Portfolio';

export default Portfolio;
