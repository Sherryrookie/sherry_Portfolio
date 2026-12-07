import {FC, memo} from 'react';

import {SectionId} from '../../data/data';

const capabilities = [
  {name: 'Tools', description: 'Python, SQL, Tableau, Power BI, Databricks, Excel'},
  {name: 'Analytics', description: 'Market intelligence, conjoint analysis, customer segmentation, dashboarding'},
  {name: 'Product Marketing', description: 'Customer research, pricing and packaging, positioning, go-to-market planning'},
];

const Skills: FC = memo(() => (
  <section className="portfolio-shell portfolio-section" id={SectionId.Skills}>
    <h2 className="portfolio-heading">Skills</h2>
    <dl className="grid gap-5 sm:grid-cols-3">
      {capabilities.map(({name, description}) => (
        <div className="border-t border-[#dce1da] pt-4" key={name}>
          <dt className="font-semibold text-[#201d1a]">{name}</dt>
          <dd className="mt-2 text-sm leading-relaxed text-[#4d5550]">{description}</dd>
        </div>
      ))}
    </dl>
  </section>
));

Skills.displayName = 'Skills';

export default Skills;
