import {FC, memo, PropsWithChildren, useMemo} from 'react';

import {Skill as SkillType, SkillGroup as SkillGroupType} from '../../../data/dataDef';

export const SkillGroup: FC<PropsWithChildren<{skillGroup: SkillGroupType}>> = memo(({skillGroup}) => {
  const {name, skills} = skillGroup;

  return (
    <div className="flex flex-col gap-y-4 rounded-[1.4rem] border border-[#e6ddd0] bg-[#fcf8f1] p-5 shadow-[0_8px_20px_rgba(98,82,59,0.04)]">
      <span className="text-[1.2rem] font-semibold tracking-tight text-[#201d1a]">{name}</span>

      <div className="flex flex-col gap-y-4">
        {skills.map((skill, index) => (
          <Skill key={`${skill.name}-${index}`} skill={skill} />
        ))}
      </div>
    </div>
  );
});

SkillGroup.displayName = 'SkillGroup';

export const Skill: FC<{skill: SkillType}> = memo(({skill}) => {
  const {name, level, max = 10} = skill;
  const percentage = useMemo(() => Math.round((level / max) * 100), [level, max]);

  return (
    <div className="flex flex-col gap-y-2">
      <div className="flex items-center justify-between gap-x-4">
        <span className="text-[14px] font-medium text-[#332f2b]">{name}</span>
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
});

Skill.displayName = 'Skill';