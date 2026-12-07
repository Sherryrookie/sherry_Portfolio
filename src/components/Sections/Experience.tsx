import {FC, memo, useEffect, useRef} from 'react';

import {SectionId} from '../../data/data';

const experiences = [
  {
    period: 'Jun–Aug 2026',
    title: 'Marketing Analytics Intern',
    organization: 'Applied Materials',
    location: 'Santa Clara, CA',
    description:
      'Automated market intelligence reporting and partnered with BI to launch Tableau dashboards for pricing, inventory, and long-term forecasts.',
  },
  {
    period: 'Jan–May 2026',
    title: 'Graduate Data Science Researcher',
    organization: 'The Data Mine, Purdue University',
    location: 'West Lafayette, IN',
    description:
      'Built a Python clustering model for 6,000–7,000 Roblox experience records per month. Used engagement, growth, retention, and volatility data to recommend advertiser segments and propose dashboard filters.',
  },
  {
    period: 'Feb–Apr 2025',
    title: 'Account Intern',
    organization: 'The Hoffman Agency',
    location: 'Taipei, Taiwan',
    description:
      'Reviewed approximately 500 media records per month for Uber and Uber Eats. Tracked sentiment and competitor share of voice and drafted findings for three client-facing reports.',
  },
  {
    period: 'Jun 2024–Apr 2025',
    title: 'Campus Ambassador',
    organization: 'Advantech',
    location: 'Taipei, Taiwan',
    description:
      'Produced student-facing social content and coordinated an on-site employer event for prospective student talent.',
  },
  {
    period: 'Jul–Aug 2024',
    title: 'Communications & Public Affairs Intern',
    organization: 'Applied Materials Taiwan',
    location: 'Hsinchu, Taiwan',
    description:
      'Produced an internal branding video and wrote employee stories and ESG articles, translating company initiatives into accessible content.',
  },
];

const Experience: FC = memo(() => {
  const timelineRef = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    const markers = Array.from(timeline.querySelectorAll<HTMLElement>('.portfolio-timeline-marker'));
    let frame = 0;

    const update = () => {
      frame = 0;
      const markerPositions = markers.map(marker => {
        const {top, height} = marker.getBoundingClientRect();
        return top + height / 2;
      });
      const start = markerPositions[0];
      const length = markerPositions[markerPositions.length - 1] - start;
      const readingLine = window.innerHeight * 0.68;
      const progress = length > 0 ? Math.min(1, Math.max(0, (readingLine - start) / length)) : 0;

      timeline.style.setProperty('--timeline-start', `${start - timeline.getBoundingClientRect().top}px`);
      timeline.style.setProperty('--timeline-length', `${length}px`);
      timeline.style.setProperty('--timeline-progress', String(progress));
      markers.forEach((marker, index) => marker.toggleAttribute('data-reached', markerPositions[index] <= readingLine));
    };

    const scheduleUpdate = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    const resizeObserver = new ResizeObserver(scheduleUpdate);
    resizeObserver.observe(timeline);
    window.addEventListener('scroll', scheduleUpdate, {passive: true});
    window.addEventListener('resize', scheduleUpdate);
    scheduleUpdate();

    return () => {
      window.removeEventListener('scroll', scheduleUpdate);
      window.removeEventListener('resize', scheduleUpdate);
      resizeObserver.disconnect();
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section aria-labelledby="experience-heading" className="portfolio-shell portfolio-section" id={SectionId.Experience}>
      <h2 className="portfolio-heading" id="experience-heading">Experience</h2>
      <ol className="portfolio-timeline" ref={timelineRef}>
        {experiences.map(({period, title, organization, location, description}) => (
          <li key={organization}>
            <span aria-hidden="true" className="portfolio-timeline-marker" />
            <p className="portfolio-timeline-date">{period}</p>
            <article className="portfolio-timeline-entry">
              <h3>{title}</h3>
              <p className="portfolio-timeline-company">{organization} · {location}</p>
              <p className="portfolio-timeline-description">{description}</p>
            </article>
          </li>
        ))}
      </ol>
    </section>
  );
});

Experience.displayName = 'Experience';

export default Experience;
