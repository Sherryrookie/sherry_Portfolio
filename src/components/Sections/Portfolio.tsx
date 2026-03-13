import Image from "next/image";
import Link from "next/link";
import { FC, memo } from "react";

import { portfolioItems, SectionId } from "../../data/data";
import { PortfolioItem } from "../../data/dataDef";
import Section from "../Layout/Section";

const windowDots = [
  "bg-[#ff5f57]",
  "bg-[#febc2e]",
  "bg-[#28c840]",
];

const WindowHeader: FC<{ label?: string }> = ({ label = "PORTFOLIO" }) => (
  <div className="flex items-center justify-between border-b border-[#e8dfd2] px-4 py-3 sm:px-5">
    <div className="flex items-center gap-2">
      {windowDots.map((dot) => (
        <span key={dot} className={`h-3.5 w-3.5 rounded-full ${dot}`} />
      ))}
    </div>
    <div className="text-[11px] font-medium uppercase tracking-[0.28em] text-[#9a9389] sm:text-xs">
      {label}
    </div>
  </div>
);

const PortfolioCard: FC<{
  item: PortfolioItem;
  large?: boolean;
}> = ({ item, large = false }) => {
  const { title, image, description, url, link } = item;

  return (
    <article className="h-full overflow-hidden rounded-[1.7rem] border border-[#e6ddd0] bg-[#fcf8f1] shadow-[0_10px_24px_rgba(98,82,59,0.04)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_14px_28px_rgba(98,82,59,0.06)]">
      <WindowHeader />

      <div className={large ? "p-4 sm:p-5" : "p-4"}>
        <Link href={`/${url}`} className="block">
          <div className="relative mb-4 aspect-[16/10] overflow-hidden rounded-[1.2rem] border border-[#ede4d8] bg-[#f3eee6]">
            <Image
              alt={title}
              className="object-cover"
              fill
              placeholder="blur"
              src={image}
            />
          </div>

          <div className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8f877d]">
            {large ? "Featured Project" : "Case Study"}
          </div>

          <h3
            className={`mt-3 font-semibold tracking-tight text-[#201d1a] ${
              large
                ? "text-[1.55rem] leading-tight sm:text-[1.75rem]"
                : "text-[1.25rem] leading-tight"
            }`}
          >
            {title}
          </h3>

          <p
            className={`mt-3 text-[#5c554c] ${
              large ? "text-[14px] leading-7" : "text-[13.5px] leading-6"
            }`}
          >
            {description}
          </p>
        </Link>

        {Array.isArray(link) && link.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-3">
            {link.map((itemLink, index) => (
              <a
                key={`${itemLink.text}-${index}`}
                href={itemLink.href}
                target="_blank"
                rel="noreferrer"
                className="text-sm font-medium text-[#201d1a] underline decoration-[#cdbfae] underline-offset-4 hover:no-underline"
              >
                {itemLink.text}
              </a>
            ))}
          </div>
        )}
      </div>
    </article>
  );
};

const Portfolio: FC = memo(() => {
  const featuredItems = portfolioItems.slice(0, 2);
  const standardItems = portfolioItems.slice(2, 8);

  return (
    <Section className="bg-[#fffaf3] scroll-mt-6" sectionId={SectionId.Portfolio}>
      <div className="pt-6 sm:pt-8 flex flex-col gap-y-8">
        <div className="flex flex-col gap-y-3">
          <h2 className="text-3xl font-bold tracking-tight text-[#201d1a] sm:text-4xl">
            Portfolio
          </h2>
          <p className="max-w-2xl text-[15px] leading-7 text-[#6a6258] sm:text-base">
            Selected work in pricing, brand strategy, growth marketing, and research.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {featuredItems.map((item, index) => (
            <PortfolioCard item={item} key={`${item.title}-${index}`} large />
          ))}
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {standardItems.map((item, index) => (
            <PortfolioCard item={item} key={`${item.title}-${index}`} />
          ))}
        </div>
      </div>
    </Section>
  );
});

Portfolio.displayName = "Portfolio";

export default Portfolio;