import {NextPage} from 'next';
import Head from 'next/head';
import {useRouter} from 'next/router';
import {memo, PropsWithChildren} from 'react';

import {HomepageMeta} from '../../data/dataDef';

// 這裡改成你的網域
const siteUrl = 'https://sherryhsu-portfolio.com';

// 這裡用的是 public/portfolio_cover.png
const ogImageUrl = `${siteUrl}/portfolio_cover.png`;

const Page: NextPage<PropsWithChildren<HomepageMeta>> = memo(
  ({children, title, description}) => {
    const {asPath: pathname} = useRouter();
    const pageUrl = `${siteUrl}${pathname}`;

    return (
      <>
        <Head>
          <title>{title}</title>
          <meta name="description" content={description} />

          {/* canonical */}
          <link rel="canonical" href={pageUrl} key="canonical" />

          <link href="/favicon.ico" rel="icon" sizes="any" />
          <link href="/icon.svg" rel="icon" type="image/svg+xml" />
          <link href="/apple-touch-icon.png" rel="apple-touch-icon" />
          <link href="/site.webmanifest" rel="manifest" />

          {/* Open Graph / LinkedIn 會看這裡 */}
          <meta property="og:type" content="website" />
          <meta property="og:title" content={title} />
          <meta property="og:description" content={description} />
          <meta property="og:url" content={pageUrl} />
          <meta property="og:image" content={ogImageUrl} />

          {/* Twitter 卡片 */}
          <meta name="twitter:card" content="summary_large_image" />
          <meta name="twitter:title" content={title} />
          <meta name="twitter:description" content={description} />
          <meta name="twitter:image" content={ogImageUrl} />
        </Head>
        {children}
      </>
    );
  },
);

Page.displayName = 'Page';
export default Page;
