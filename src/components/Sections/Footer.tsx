import {FC, memo} from 'react';

import Socials from '../Socials';

const currentYear = new Date().getFullYear();

const Footer: FC = memo(() => (
  <footer className="bg-[#fffaf3] px-4 pb-8 pt-6 sm:px-8 sm:pb-10">
    <div className="mx-auto max-w-6xl overflow-hidden rounded-[1.8rem] border border-[#e6ddd0] bg-[#fcf8f1] px-6 py-8 shadow-[0_10px_24px_rgba(98,82,59,0.04)] sm:px-8 sm:py-10">
      <div className="flex flex-col items-center gap-y-5 text-center">
        <div className="flex gap-x-4 text-[#6a6258]">
          <Socials />
        </div>

        <span className="text-sm text-[#7b746b]">© Copyright {currentYear} Sherry Hsu</span>
      </div>
    </div>
  </footer>
));

Footer.displayName = 'Footer';
export default Footer;