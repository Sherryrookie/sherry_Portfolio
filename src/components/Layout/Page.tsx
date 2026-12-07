import {NextPage} from 'next';
import Head from 'next/head';
import {useRouter} from 'next/router';
import {memo, PropsWithChildren} from 'react';

import {caseStudies} from '../../data/caseStudies';
import {portfolioItems} from '../../data/data';
import {HomepageMeta} from '../../data/dataDef';

const siteUrl = 'https://sherryhsu-portfolio.com';

const ogImageUrl = `${siteUrl}/portfolio_cover.png`;

const Page: NextPage<PropsWithChildren<HomepageMeta>> = memo(
  ({children, title, description, ogImageUrl: suppliedImage}) => {
    const {pathname} = useRouter();
    const project = portfolioItems.find(item => pathname === `/${item.url}`);
    const details = project && caseStudies[project.url];
    const pageUrl = new URL(pathname, siteUrl).href;
    const pageTitle = details ? `${details.seoTitle} — Sherry Hsu` : title;
    const pageDescription = details?.summary ?? description;
    const projectImage = typeof project?.image === 'string' ? project.image : project?.image.src;
    const socialImage = new URL(suppliedImage ?? projectImage ?? ogImageUrl, siteUrl).href;

    return (
      <>
        <Head>
          <title>{pageTitle}</title>
          <meta name="description" content={pageDescription} />

          {/* canonical */}
          <link rel="canonical" href={pageUrl} key="canonical" />

          <link href="/favicon.ico" rel="icon" sizes="any" />
          <link href="/site.webmanifest" rel="manifest" />

          {/* Open Graph / LinkedIn 會看這裡 */}
          <meta property="og:type" content="website" />
          <meta property="og:title" content={pageTitle} />
          <meta property="og:description" content={pageDescription} />
          <meta property="og:url" content={pageUrl} />
          <meta property="og:image" content={socialImage} />

          {/* Twitter 卡片 */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={pageTitle} />
          <meta name="twitter:description" content={pageDescription} />
          <meta name="twitter:image" content={socialImage} />
        </Head>
        <a className="skip-link" href="#main-content">Skip to main content</a>
        {children}
      </>
    );
  },
);

Page.displayName = 'Page';
export default Page;
