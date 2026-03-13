import {FC, memo} from 'react';

import {SectionId, skills} from '../../../data/data';
import Section from '../../Layout/Section';
import ResumeSection from './ResumeSection';
import {SkillGroup} from './Skills';

const Resume: FC = memo(() => {
  return (
    <Section className="bg-[#fffaf3]" sectionId={SectionId.Resume}>
      <div className="flex flex-col divide-y divide-[#e6ddd0] rounded-[1.8rem] border border-[#e6ddd0] bg-[#fcf8f1] shadow-[0_10px_24px_rgba(98,82,59,0.04)]">
        <ResumeSection title="Skills">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {skills.map((skillgroup, index) => (
              <SkillGroup
                key={`${skillgroup.name}-${index}`}
                skillGroup={skillgroup}
              />
            ))}
          </div>
        </ResumeSection>
      </div>
    </Section>
  );
});

Resume.displayName = 'Resume';

export default Resume;