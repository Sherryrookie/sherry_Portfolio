import {FC, memo} from 'react';

import {caseStudies} from '../../data/caseStudies';

const CaseOverview: FC<{project: string}> = memo(({project}) => {
  const details = caseStudies[project];
  const facts = [
    {label: 'Project type', value: details.projectType},
    {label: 'Individual contribution', value: details.contribution},
    {label: 'Methodology', value: details.methodology},
    {label: 'Tools & sources', value: details.tools},
  ];

  return (
    <section aria-labelledby="project-at-a-glance" className="case-overview">
      <h2 className="case-study-heading" id="project-at-a-glance">Project at a Glance</h2>
      <dl className="case-facts">
        {facts.map(({label, value}) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>

      <div className="case-findings">
        <h3 className="font-semibold">Key findings</h3>
        <p>{details.findings}</p>
      </div>
      {details.metrics && (
        <dl className="case-metrics">
          {details.metrics.map(({value, label}) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      )}
    </section>
  );
});

CaseOverview.displayName = 'CaseOverview';

export default CaseOverview;
