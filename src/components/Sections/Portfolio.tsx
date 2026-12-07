import Image from 'next/image';
import Link from 'next/link';
import {useRouter} from 'next/router';
import {FC, memo, useEffect, useState} from 'react';

import {caseStudies} from '../../data/caseStudies';
import {portfolioItems, SectionId} from '../../data/data';

const categories = ['Pricing & Analytics', 'Product & Growth Strategy', 'Brand & Digital Marketing'] as const;

const ProjectSkills = ({skills}: {skills: string[]}) => (
  <ul aria-label="Project skills" className="project-skills">
    {skills.map(skill => <li key={skill}>{skill}</li>)}
  </ul>
);

const Portfolio: FC = memo(() => {
  const [activeIndex, setActiveIndex] = useState(0);
  const {query} = useRouter();
  const count = portfolioItems.length;
  const project = portfolioItems[activeIndex];
  const details = caseStudies[project.url];
  const featuredMetrics = project.url === 'Netflix' ? details.metrics : undefined;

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
      <article aria-label={`${activeIndex + 1} of ${count}`} aria-roledescription="slide" className="portfolio-slide" id="current-project">
        <Link
          aria-label={`Read case study for ${project.title}`}
          className="portfolio-project-image"
          href={`/${project.url}`}
          tabIndex={-1}>
          <div className="portfolio-project-artifact">
            <Image
              alt=""
              className="object-contain"
              fill
              placeholder="blur"
              sizes="(min-width: 1160px) 655px, (min-width: 768px) 56vw, 100vw"
              src={project.image}
            />
          </div>
        </Link>
        <div className="portfolio-project-copy">
          <p className="portfolio-project-focus">{details.projectType}</p>
          <h3>{project.title}</h3>
          {featuredMetrics && (
            <dl aria-label="Streaming study results" className="portfolio-featured-metrics">
              {featuredMetrics.map(({value, label}) => (
                <div key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          )}
          <p>{featuredMetrics ? details.contribution : project.description}</p>
          <ProjectSkills skills={details.skills} />
          <Link aria-label={`Read case study: ${project.title}`} className="portfolio-case-link" href={`/${project.url}`}>
            Read case study <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </article>

      <details className="project-disclosure">
        <summary aria-controls="all-projects">
          <span className="project-disclosure-more">View all {count} projects <span aria-hidden="true">↓</span></span>
          <span className="project-disclosure-less">Show fewer projects <span aria-hidden="true">↑</span></span>
        </summary>
        <section aria-label="All projects" className="project-directory" id="all-projects">
          {categories.map(category => (
            <section key={category}>
              <h3 className="mb-3 text-lg font-semibold">{category}</h3>
              <ul className="project-directory-grid">
                {portfolioItems.filter(item => caseStudies[item.url].category === category).map(item => {
                  const study = caseStudies[item.url];
                  const titleId = `project-title-${item.url}`;
                  const descriptionId = `project-description-${item.url}`;

                  return (
                    <li className="list-none" key={item.url}>
                      <Link aria-describedby={descriptionId} aria-labelledby={titleId} className="project-thumbnail" href={`/${item.url}`}>
                        <div className="relative aspect-[16/9] w-full overflow-hidden bg-[#efe8df]">
                          <Image alt="" className="object-contain p-1" fill sizes="(min-width: 1160px) 366px, (min-width: 640px) 32vw, (min-width: 440px) 45vw, 90vw" src={item.image} />
                        </div>
                        <div className="project-thumbnail-copy">
                          <p className="project-thumbnail-type">{study.projectType}</p>
                          <h4 className="text-sm font-semibold" id={titleId}>{item.title} <span aria-hidden="true">↗</span></h4>
                          <p className="project-thumbnail-description" id={descriptionId}>{item.description}</p>
                          <ProjectSkills skills={study.skills.slice(0, 3)} />
                        </div>
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </section>
          ))}
        </section>
      </details>
      <p aria-atomic="true" aria-live="polite" className="sr-only">
        Project {activeIndex + 1} of {count}: {project.title}
      </p>
    </section>
  );
});

Portfolio.displayName = 'Portfolio';

export default Portfolio;
