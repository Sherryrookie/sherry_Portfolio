import Link from 'next/link';
import {useRouter} from 'next/router';
import {FC, memo} from 'react';

import {portfolioItems, SectionId} from '../../data/data';
import Socials from '../Socials';

const currentYear = new Date().getFullYear();

const Footer: FC = memo(() => {
  const {pathname} = useRouter();
  const index = portfolioItems.findIndex(item => pathname === `/${item.url}`);
  const project = portfolioItems[index];
  const count = portfolioItems.length;
  const previousProject = project && portfolioItems[(index - 1 + count) % count];
  const nextProject = project && portfolioItems[(index + 1) % count];

  return (
    <footer className="bg-[#fffaf3] px-4 pb-8 pt-6 sm:px-8 sm:pb-10">
      <div className="mx-auto max-w-6xl border-t border-[#e6ddd0]">
        {previousProject && nextProject && (
          <nav aria-label="Case study navigation" className="flex flex-wrap justify-between gap-x-6 gap-y-3 border-b border-[#e6ddd0] py-5">
            <Link className="text-sm font-semibold text-[#3c342c] underline underline-offset-4" href={`/${previousProject.url}`}>
              <span aria-hidden="true">← </span>Previous project · {previousProject.indexTitle}
            </Link>
            <Link className="text-sm font-semibold text-[#3c342c] underline underline-offset-4" href={`/${nextProject.url}`}>
              Next project · {nextProject.indexTitle}<span aria-hidden="true"> →</span>
            </Link>
          </nav>
        )}
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 py-5">
          <Link
            className="text-sm font-semibold text-[#3c342c] underline underline-offset-4"
            href={{pathname: '/', query: project ? {project: project.url} : undefined, hash: SectionId.Portfolio}}>
            ← Back to Selected Work
          </Link>
          {project?.link && (
            <nav aria-label="Project materials" className="flex flex-wrap gap-x-4 gap-y-2">
              {project.link.map(({href, text}) => (
                <a className="text-sm text-[#54483e] underline underline-offset-4" href={href} key={href} rel="noreferrer" target="_blank">
                  {text}
                </a>
              ))}
            </nav>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#e6ddd0] pt-4 text-sm text-[#61564b]">
          <span>© {currentYear} Sherry Hsu</span>
          <Socials />
        </div>
      </div>
    </footer>
  );
});

Footer.displayName = 'Footer';

export default Footer;
