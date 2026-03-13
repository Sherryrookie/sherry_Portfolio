import {FC, memo} from 'react';

import {skills, SectionId} from '../../data/data';
import Section from '../Layout/Section';

const Skills: FC = memo(() => {
  return (
    <Section className="bg-[#fffaf3] scroll-mt-6" sectionId={SectionId.Skills}>
      <div className="pt-6 sm:pt-8 flex flex-col gap-y-8">
        <div className="flex flex-col gap-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-[#201d1a] sm:text-4xl">
            Skills
          </h2>
          <p className="max-w-2xl text-[15px] leading-7 text-[#6a6258] sm:text-base">
            Tools and strengths across analytics, strategy, and marketing execution.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {skills.map((skillGroup, index) => (
            <div
              key={`${skillGroup.name}-${index}`}
              className="rounded-[1.7rem] border border-[#e6ddd0] bg-[#fcf8f1] p-6 shadow-[0_10px_24px_rgba(98,82,59,0.04)] sm:p-7"
            >
              <h3 className="text-[1.7rem] font-semibold tracking-tight text-[#201d1a]">
                {skillGroup.name}
              </h3>

              <div className="mt-7 flex flex-col gap-y-6">
                {skillGroup.skills.map((skill, skillIndex) => {
                  const percentage = Math.round((skill.level / (skill.max || 10)) * 100);

                  return (
                    <div key={`${skill.name}-${skillIndex}`} className="flex flex-col gap-y-2">
                      <div className="flex items-center justify-between gap-x-4">
                        <span className="text-[14px] font-medium text-[#332f2b]">
                          {skill.name}
                        </span>
                        <span className="text-[12px] text-[#8f877d]">{percentage}%</span>
                      </div>

                      <div className="relative h-6">
                        <div className="absolute left-0 top-1/2 h-[2px] w-full -translate-y-1/2 rounded-full bg-[#ddd1c2]" />
                        <div
                          className="absolute left-0 top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#bfa98c]"
                          style={{width: `${percentage}%`}}
                        />
                        <div
                          className="absolute top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[#c8b39a] bg-[#fff8ee] shadow-[0_0_0_4px_rgba(200,179,154,0.16)]"
                          style={{left: `${percentage}%`}}
                        >
                          <div className="absolute left-1/2 top-1/2 h-2 w-2 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#b2906b]" />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
});

Skills.displayName = 'Skills';

export default Skills;