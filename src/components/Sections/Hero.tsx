import classNames from "classnames";
import Image from "next/image";
import { FC, memo } from "react";

import { heroData, SectionId } from "../../data/data";
import Section from "../Layout/Section";
import Socials from "../Socials";
import TypeWriter from "../TypeWriter";

const Hero: FC = memo(() => {
  const { imageSrc, name, description, actions } = heroData;

  return (
    <Section
      className="bg-[#fffdf8]"
      noPadding
      sectionId={SectionId.Hero}
    >
      <div className="relative flex min-h-screen w-full items-center justify-center overflow-hidden">
        <Image
          alt={`${name}-image`}
          className="absolute inset-0 z-0 h-full w-full object-cover"
          placeholder="blur"
          priority
          src={imageSrc}
        />

        <div className="absolute inset-0 z-[1] bg-[#fffaf3]/78 backdrop-blur-sm" />
        <div className="absolute inset-0 z-[2] bg-gradient-to-b from-[#fffdf8]/30 via-[#fbf7f0]/55 to-[#fffdf8]" />

        <div className="relative z-10 mx-auto flex w-full max-w-screen-lg px-4 sm:px-6 lg:px-8">
          <div className="w-full rounded-[2rem] border border-[#e8dfd2] bg-[#fffaf3]/88 p-6 text-center shadow-[0_18px_50px_rgba(98,82,59,0.10)] backdrop-blur-md sm:p-8 lg:p-10">
            <h1 className="py-2 text-3xl font-semibold uppercase tracking-[0.08em] text-[#866652] sm:py-4 sm:text-5xl lg:text-7xl">
              <TypeWriter />
            </h1>

            <div className="mx-auto max-w-4xl text-[#6a6258]">
              {description}
            </div>

            <div className="mt-6 flex justify-center gap-x-4 text-[#6a6258]">
              <Socials />
            </div>

            <div className="mt-8 flex w-full justify-center gap-x-3 sm:gap-x-4">
              {actions.map(({ href, text, primary, Icon }) => (
                <a
                  className={classNames(
                    "flex items-center gap-x-2 rounded-full border px-5 py-2.5 text-sm font-medium outline-none transition focus:outline-none focus:ring-2 focus:ring-[#d8cdbf] focus:ring-offset-2 sm:text-base",
                    primary
                      ? "border-[#d9cfbf] bg-[#f7efe3] text-[#201d1a] hover:bg-[#f2e8d8]"
                      : "border-[#ddd3c6] bg-white/70 text-[#4f4942] hover:bg-[#f8f3ec]"
                  )}
                  href={href}
                  key={text}
                >
                  {text}
                  {Icon && <Icon className="h-5 w-5 sm:h-6 sm:w-6" />}
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
});

Hero.displayName = "Hero";

export default Hero;