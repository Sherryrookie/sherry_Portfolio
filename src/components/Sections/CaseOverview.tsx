import {FC, memo} from 'react';

import {caseStudies} from '../../data/caseStudies';

const CaseOverview: FC<{project: string}> = memo(({project}) => {
  const details = caseStudies[project];

  return (
    <section aria-label="Case study at a glance" className="case-overview">
      <p className="case-overview-context">{details.context}</p>
      <h2 className="case-study-heading">Executive Summary</h2>
      <p>{details.summary}</p>
      {details.role && (
        <div className="mt-4">
          <h3 className="font-semibold">My Role</h3>
          <p>{details.role}</p>
        </div>
      )}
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
