import classNames from "classnames";
import Image from "next/image";
import { FC, memo } from "react";

import { aboutData, SectionId } from "../../data/data";
import Section from "../Layout/Section";

const windowDots = [
  "bg-[#ff5f57]",
  "bg-[#febc2e]",
  "bg-[#28c840]",
];

const WindowHeader: FC<{ label?: string }> = ({ label = "ABOUT" }) => (
  <div className="flex items-center justify-between border-b border-[#e8dfd2] px-4 py-3 sm:px-5">
    <div className="flex items-center gap-2">
      {windowDots.map((dot) => (
        <span key={dot} className={`h-3 w-3 rounded-full ${dot}`} />
      ))}
    </div>
    <div className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9a9389] sm:text-xs">
      {label}
    </div>
  </div>
);

const About: FC = memo(() => {
  const { profileImageSrc, description, aboutItems } = aboutData;

  return (
    <Section className="bg-[#fffaf3] scroll-mt-6" sectionId={SectionId.About}>
      <div className="pt-6 sm:pt-8">
        <div className="mb-5">
          <h2 className="text-3xl font-semibold tracking-tight text-[#201d1a] sm:text-4xl">
            About Me
          </h2>
        </div>

        <div
          className={classNames("grid grid-cols-1 gap-4", {
            "md:grid-cols-[140px_minmax(0,1fr)]": !!profileImageSrc,
          })}
        >
          {!!profileImageSrc && (
            <div className="flex justify-center md:justify-start">
              <div className="relative h-24 w-24 overflow-hidden rounded-[1.4rem] border border-[#e8dfd2] bg-[#f8f3eb] shadow-[0_6px_18px_rgba(98,82,59,0.04)] md:h-32 md:w-32">
                <Image
                  alt="about-me-image"
                  className="h-full w-full object-cover"
                  src={profileImageSrc}
                />
              </div>
            </div>
          )}

          <div className="flex flex-col gap-y-3">
            <div className="overflow-hidden rounded-[1.6rem] border border-[#e8dfd2] bg-[#fffdf8] shadow-[0_8px_24px_rgba(98,82,59,0.04)]">
              <WindowHeader label="ABOUT" />
              <div className="p-4 sm:p-5">
                <p className="text-[14px] leading-7 text-[#5f584f] sm:text-[15px]">
                  {description}
                </p>
              </div>
            </div>

            <ul
              className="m-0 grid list-none grid-cols-1 gap-3 p-0 sm:grid-cols-2"
              style={{ listStyle: "none", margin: 0, padding: 0 }}
            >
              {aboutItems.map(({ label, text }, idx) => (
                <li
                  key={idx}
                  className="list-none rounded-[1.1rem] border border-[#ebe2d6] bg-[#fcf8f1] p-3 shadow-[0_4px_12px_rgba(98,82,59,0.03)]"
                  style={{ listStyle: "none", listStyleType: "none" }}
                >
                  <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8f877d]">
                    {label}
                  </div>
                  <div className="mt-1.5 text-[14px] leading-6 text-[#332f2b]">
                    {text}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
});

About.displayName = "About";

export default About;