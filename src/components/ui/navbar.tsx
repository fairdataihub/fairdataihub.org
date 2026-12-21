'use client';

import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';

import {
  MobileNav,
  MobileNavHeader,
  MobileNavMenu,
  MobileNavToggle,
  Navbar,
  NavbarLogo,
  NavBody,
  NavItems,
} from '@/components/ui/resizable-navbar';

export default function NavMenu() {
  const [isOpen, setIsOpen] = useState(false);

  const toggleRef = useRef<HTMLButtonElement>(null);

  // Escape closes the mobile menu and hands focus back to its button.
  useEffect(() => {
    if (!isOpen) return;

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== `Escape`) return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    document.addEventListener(`keydown`, onKeyDown);
    return () => document.removeEventListener(`keydown`, onKeyDown);
  }, [isOpen]);

  const toggleMobileMenu = () => {
    setIsOpen(!isOpen);
  };

  const navItems = [
    { name: `Projects`, link: `/projects` },
    { name: `Team`, link: `/team` },
    { name: `Impact`, link: `/impact` },
    { name: `Gallery`, link: `/gallery` },
    { name: `Blog`, link: `/blog` },
    { name: `Events`, link: `/events` },
    { name: `Contact Us`, link: `/contact-us` },
  ];

  return (
    <header className="relative top-0 z-90 w-full print:hidden">
      <Navbar className="px-3">
        <NavBody className="hidden lg:flex">
          <NavbarLogo />

          <NavItems items={navItems} />
        </NavBody>

        <MobileNav>
          <MobileNavHeader>
            <NavbarLogo />

            <MobileNavToggle
              ref={toggleRef}
              isOpen={isOpen}
              onClick={toggleMobileMenu}
            />
          </MobileNavHeader>

          <MobileNavMenu isOpen={isOpen} onClose={toggleMobileMenu}>
            {navItems.map((item, idx) => (
              <Link
                key={`mobile-link-${idx}`}
                href={item.link}
                onClick={toggleMobileMenu}
                className="block w-full px-4 py-2 text-left text-neutral-600 hover:text-neutral-900 dark:text-neutral-300 dark:hover:text-neutral-100"
              >
                {item.name}
              </Link>
            ))}
          </MobileNavMenu>
        </MobileNav>
      </Navbar>
    </header>
  );
}
