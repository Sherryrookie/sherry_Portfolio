import { FC, memo, useEffect, useRef, useState } from "react";
import { SectionId } from "../../data/data";
import Section from "../Layout/Section";

const experiences = [
  {
    period: "Jan 2026 — Now",
    title: "Graduate Data Science Researcher",
    organization: "The Data Mine – Purdue University",
    location: "West Lafayette, IN",
    description:
      "Applied K-means clustering to segment Roblox experiences, evaluated engagement and scale indicators, and conducted SEO keyword analysis to support data-backed optimization recommendations.",
  },
  {
    period: "Feb 2025 — Apr 2025",
    title: "Account Intern",
    organization: "The Hoffman Agency",
    location: "Taipei, Taiwan",
    description:
      "Supported Uber & Uber Eats brand analysis with media analytics, sentiment tracking, and engagement monitoring, and helped execute media outreach and press event coordination.",
  },
  {
    period: "Jun 2024 — Apr 2025",
    title: "Campus Ambassador",
    organization: "Advantech",
    location: "Taipei, Taiwan",
    description:
      "Produced student-facing social content and coordinated an on-site employer event to strengthen brand visibility and engagement among university students.",
  },
  {
    period: "Jul 2024 — Aug 2024",
    title: "Communications & Public Affairs Intern",
    organization: "Applied Materials Taiwan",
    location: "Hsinchu, Taiwan",
    description:
      "Created internal branding content, wrote ESG and intern-story articles, and helped simplify complex company messaging for wider employee engagement.",
  },
];

const Experience: FC = memo(() => {
  const sectionRef = useRef<HTMLDivElement | null>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);
  const [lineProgress, setLineProgress] = useState(0);
  const [activeDots, setActiveDots] = useState<boolean[]>(
    new Array(experiences.length).fill(false)
  );

  useEffect(() => {
    const handleScroll = () => {
      if (!sectionRef.current) return;

      const viewportBottom = window.scrollY + window.innerHeight;
      const sectionTop = sectionRef.current.offsetTop;
      const sectionHeight = sectionRef.current.offsetHeight;
      const sectionBottom = sectionTop + sectionHeight;

      // 線的進度：以「頁面下緣」進到 section 的位置決定
      const rawProgress =
        (viewportBottom - sectionTop) / (sectionBottom - sectionTop);
      const nextLineProgress = Math.min(Math.max(rawProgress, 0), 1);
      setLineProgress(nextLineProgress);

      // 點的亮起：頁面下緣超過該節點中心就亮
      const nextDots = itemRefs.current.map((node) => {
        if (!node) return false;
        const nodeTop = node.offsetTop;
        const triggerY = sectionTop + nodeTop + 40; // 40 大約對齊節點中心
        return viewportBottom >= triggerY;
      });

      setActiveDots(nextDots);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  return (
    <Section className="bg-[#fffaf3] scroll-mt-6" sectionId={SectionId.Experience}>
      <div ref={sectionRef} className="pt-6 sm:pt-8">
        <div className="mb-6 sm:mb-7">
          <h2 className="text-3xl font-bold tracking-tight text-[#201d1a] sm:text-4xl">
            Experience
          </h2>
          <p className="mt-3 max-w-3xl text-[15px] leading-7 text-[#5f584f] sm:text-base">
            A timeline of work across analytics, communications, and marketing.
          </p>
        </div>

        <div className="relative">
          {/* timeline line */}
          <div className="absolute left-[36px] top-0 hidden h-full w-[2px] rounded-full bg-[#e6dbcd] md:block" />
          <div
            className="absolute left-[36px] top-0 hidden w-[2px] rounded-full bg-[#bfa98c] transition-[height] duration-200 md:block"
            style={{ height: `${lineProgress * 100}%` }}
          />

          <div className="space-y-6">
            {experiences.map((item, idx) => (
              <div
                key={`${item.title}-${idx}`}
                ref={(el) => {
                  itemRefs.current[idx] = el;
                }}
                className="grid grid-cols-1 gap-4 md:grid-cols-[72px_minmax(0,1fr)] md:gap-8"
              >
                {/* 左側 timeline 欄 */}
                <div className="relative hidden md:block">
                  <div className="absolute left-1/2 top-10 -translate-x-1/2">
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full border transition-all duration-300 ${
                        activeDots[idx]
                          ? "border-[#c8b39a] bg-[#fff8ee] shadow-[0_0_0_4px_rgba(200,179,154,0.18)]"
                          : "border-[#ddd1c2] bg-[#fffaf3]"
                      }`}
                    >
                      <div
                        className={`rounded-full transition-all duration-300 ${
                          activeDots[idx]
                            ? "h-3.5 w-3.5 bg-[#b2906b]"
                            : "h-2.5 w-2.5 bg-[#cdbba5]"
                        }`}
                      />
                    </div>
                  </div>
                </div>

                {/* 右側卡片 */}
                <div className="rounded-[1.5rem] border border-[#e9dfd2] bg-[#fffdf8] p-5 shadow-[0_8px_24px_rgba(98,82,59,0.04)] sm:p-6">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#9a9186]">
                    {item.period}
                  </div>

                  <h3 className="mt-2 text-xl font-semibold text-[#201d1a] sm:text-[1.75rem] sm:leading-tight">
                    {item.title}
                  </h3>

                  <div className="mt-2 text-sm text-[#6d655c] sm:text-[15px]">
                    {item.organization} · {item.location}
                  </div>

                  <p className="mt-4 text-[15px] leading-7 text-[#544d45]">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
});

Experience.displayName = "Experience";

export default Experience;