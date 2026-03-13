import {Dialog, Transition} from '@headlessui/react';
import {Bars3BottomRightIcon} from '@heroicons/react/24/outline';
import classNames from 'classnames';
import Link from 'next/link';
import {FC, Fragment, memo, useCallback, useMemo, useState} from 'react';

import {SectionId} from '../../data/data';
import {useNavObserver} from '../../hooks/useNavObserver';

export const headerID = 'headerNav';

interface NavItemConfig {
  section: SectionId;
  type: 'scroll' | 'page';
  href?: string;
}

const Header: FC = memo(() => {
  const [currentSection, setCurrentSection] = useState<SectionId | null>(null);

  const navItems = useMemo(
    () =>
      [
        {section: SectionId.About, type: 'scroll'},
        {section: SectionId.Experience, type: 'scroll'},
        {section: SectionId.Portfolio, type: 'scroll'},
        {section: SectionId.Resume, type: 'page', href: '/Resume.pdf'},
        {section: SectionId.Skills, type: 'scroll'},
      ] as NavItemConfig[],
    [],
  );

  const scrollSections = navItems.filter(item => item.type === 'scroll').map(item => item.section);

  const intersectionHandler = useCallback((section: SectionId | null) => {
    section && setCurrentSection(section);
  }, []);

  useNavObserver(scrollSections.map(section => `#${section}`).join(','), intersectionHandler);

  return (
    <>
      <MobileNav currentSection={currentSection} navItems={navItems} />
      <DesktopNav currentSection={currentSection} navItems={navItems} />
    </>
  );
});

const DesktopNav: FC<{navItems: NavItemConfig[]; currentSection: SectionId | null}> = memo(
  ({navItems, currentSection}) => {
    const baseClass =
      '-m-1.5 rounded-full px-4 py-2 text-sm font-semibold transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d7cab8]';
    const activeClass = classNames(
      baseClass,
      'bg-[#f5ede1] text-[#201d1a] shadow-[0_4px_12px_rgba(98,82,59,0.08)]',
    );
    const inactiveClass = classNames(
  baseClass,
  'text-[#f5ede1] hover:bg-white/10 hover:text-[#f5ede1]'
);

    return (
      <header
        className="fixed top-4 z-50 hidden w-full px-4 sm:block"
        id={headerID}>
        <div className="mx-auto flex max-w-fit items-center justify-center rounded-full border border-[#e6ddd0] bg-[#fffaf3]/88 px-4 py-2 shadow-[0_8px_24px_rgba(98,82,59,0.06)] backdrop-blur-md">
          <nav className="flex justify-center gap-x-2">
            {navItems.map(item => (
              <NavItem
                activeClass={activeClass}
                current={item.section === currentSection}
                href={item.href}
                inactiveClass={inactiveClass}
                key={item.section}
                section={item.section}
                type={item.type}
              />
            ))}
          </nav>
        </div>
      </header>
    );
  },
);

const MobileNav: FC<{navItems: NavItemConfig[]; currentSection: SectionId | null}> = memo(
  ({navItems, currentSection}) => {
    const [isOpen, setIsOpen] = useState<boolean>(false);

    const toggleOpen = useCallback(() => {
      setIsOpen(!isOpen);
    }, [isOpen]);

    const baseClass =
      'rounded-full px-4 py-2 text-sm font-semibold transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d7cab8]';
    const activeClass = classNames(
      baseClass,
      'bg-[#f5ede1] text-[#201d1a] shadow-[0_4px_12px_rgba(98,82,59,0.08)]',
    );
    const inactiveClass = classNames(baseClass, 'text-[#5f584f] hover:bg-white/60');

    return (
      <>
        <button
          aria-label="Menu Button"
          className="fixed right-3 top-3 z-40 rounded-full border border-[#e6ddd0] bg-[#fffaf3]/95 p-3 shadow-[0_8px_20px_rgba(98,82,59,0.08)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#d7cab8] sm:hidden"
          onClick={toggleOpen}>
          <Bars3BottomRightIcon className="h-6 w-6 text-[#201d1a]" />
          <span className="sr-only">Open sidebar</span>
        </button>

        <Transition.Root as={Fragment} show={isOpen}>
          <Dialog as="div" className="fixed inset-0 z-40 flex sm:hidden" onClose={toggleOpen}>
            <Transition.Child
              as={Fragment}
              enter="transition-opacity ease-linear duration-300"
              enterFrom="opacity-0"
              enterTo="opacity-100"
              leave="transition-opacity ease-linear duration-300"
              leaveFrom="opacity-100"
              leaveTo="opacity-0">
              <Dialog.Overlay className="fixed inset-0 bg-[#201d1a]/25 backdrop-blur-sm" />
            </Transition.Child>

            <Transition.Child
              as={Fragment}
              enter="transition ease-in-out duration-300 transform"
              enterFrom="-translate-y-3 opacity-0"
              enterTo="translate-y-0 opacity-100"
              leave="transition ease-in-out duration-250 transform"
              leaveFrom="translate-y-0 opacity-100"
              leaveTo="-translate-y-3 opacity-0">
              <div className="relative m-4 mt-16 w-full rounded-[1.5rem] border border-[#e6ddd0] bg-[#fffaf3] p-4 shadow-[0_18px_40px_rgba(98,82,59,0.12)]">
                <nav className="flex flex-col gap-y-2">
                  {navItems.map(item => (
                    <NavItem
                      activeClass={activeClass}
                      current={item.section === currentSection}
                      href={item.href}
                      inactiveClass={inactiveClass}
                      key={item.section}
                      onClick={toggleOpen}
                      section={item.section}
                      type={item.type}
                    />
                  ))}
                </nav>
              </div>
            </Transition.Child>
          </Dialog>
        </Transition.Root>
      </>
    );
  },
);

const NavItem: FC<{
  section: string;
  current: boolean;
  activeClass: string;
  inactiveClass: string;
  onClick?: () => void;
  type: 'scroll' | 'page';
  href?: string;
}> = memo(({section, current, inactiveClass, activeClass, onClick, type, href}) => {
  if (type === 'scroll') {
    return (
      <Link
        className={classNames(current ? activeClass : inactiveClass)}
        href={`/#${section}`}
        onClick={onClick}>
        {section}
      </Link>
    );
  }

  return (
    <Link className={inactiveClass} href={href || '/'} onClick={onClick}>
      {section}
    </Link>
  );
});

Header.displayName = 'Header';
export default Header;