'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Icon } from './icon';
import { ThemeSwitcher } from './theme-switcher';

type NavItem = { href: string; title: string; children?: NavItem[] };

const navigation: NavItem[] = [
  { href: '/about', title: 'About' },
  {
    href: '/regionals',
    title: 'Regionals',
    children: [
      {
        href: '/regionals/competitions',
        title: 'Competitions',
        children: [{ href: '/regionals/competitions/2027', title: 'Regionals 2027' }],
      },
      {
        href: '/regionals/training',
        title: 'Training',
        children: [
          { href: '/regionals/training/web-academy', title: 'Web Academy' },
          { href: '/regionals/training/practice-competition', title: 'Practice Competition' },
        ],
      },
    ],
  },
  {
    href: '/nationals',
    title: 'Nationals',
    children: [
      { href: '/nationals/2027', title: 'Nationals 2027' },
      {
        href: '/nationals/past',
        title: 'Past Nationals',
      },
    ],
  },
  { href: '/contact', title: 'Contact' },
];

function Brand() {
  return (
    <Link href="/" className="brand" aria-label="Skills17 home">
      <svg width="25" height="31" viewBox="0 0 25 31" fill="none" aria-hidden="true">
        <path d="m7 1 3 8h5l3-8h-4l-1.5 5L11 1H7Z" fill="currentColor" />
        <circle cx="12.5" cy="19" r="10" stroke="currentColor" strokeWidth="3" />
        <path
          d="m10 15-4 4 4 4m5-8 4 4-4 4"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span>
        skills<span className="brand-number">17</span>
      </span>
    </Link>
  );
}

function NavTree({ items, pathname, onNavigate }: { items: NavItem[]; pathname: string; onNavigate: () => void }) {
  return (
    <ul className="nav-tree">
      {items.map((item) => (
        <li key={item.href}>
          <Link
            href={item.href}
            onClick={onNavigate}
            className={pathname === item.href ? 'current' : ''}
            aria-current={pathname === item.href ? 'page' : undefined}
          >
            {item.title}
          </Link>
          {item.children && <NavTree items={item.children} pathname={pathname} onNavigate={onNavigate} />}
        </li>
      ))}
    </ul>
  );
}

export function SiteChrome() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const sidebar = useRef<HTMLElement>(null);
  const hasSidebar = pathname.startsWith('/regionals') || pathname.startsWith('/nationals');

  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    sidebar.current?.querySelector<HTMLButtonElement>('button')?.focus();
    const desktop = window.matchMedia('(min-width: 768px)');
    function onDesktopChange(event: MediaQueryListEvent) {
      if (event.matches) setMenuOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButton.current?.focus();
      }
      if (event.key === 'Tab') {
        const controls = Array.from(sidebar.current?.querySelectorAll<HTMLElement>('a, button') ?? []);
        const first = controls[0];
        const last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last?.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first?.focus();
        }
      }
    }
    window.addEventListener('keydown', onKeyDown);
    desktop.addEventListener('change', onDesktopChange);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      desktop.removeEventListener('change', onDesktopChange);
    };
  }, [menuOpen]);

  return (
    <>
      <header className="site-header">
        <div className="header-inner">
          <Brand />
          <nav className="top-nav" aria-label="Main navigation">
            {[{ href: '/', title: 'Home' }, ...navigation].map(({ href, title }) => (
              <Link
                key={href}
                href={href}
                aria-current={
                  pathname === href || (href !== '/' && pathname.startsWith(`${href}/`)) ? 'page' : undefined
                }
              >
                {title}
              </Link>
            ))}
          </nav>
          <button
            ref={menuButton}
            className="menu-toggle"
            type="button"
            aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
            aria-expanded={menuOpen}
            aria-controls="site-sidebar"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <Icon name={menuOpen ? 'close' : 'menu'} />
          </button>
        </div>
      </header>
      {menuOpen && (
        <button
          className="menu-backdrop"
          type="button"
          aria-label="Close navigation"
          tabIndex={-1}
          onClick={() => setMenuOpen(false)}
        />
      )}
      <aside
        ref={sidebar}
        id="site-sidebar"
        className={`sidebar ${hasSidebar ? 'sidebar-desktop' : ''} ${menuOpen ? 'sidebar-open' : ''}`}
        aria-label="Page navigation"
        role={menuOpen ? 'dialog' : undefined}
        aria-modal={menuOpen ? true : undefined}
      >
        <div className="sidebar-mobile-heading">
          <span>Navigation</span>
          <button
            type="button"
            className="icon-button"
            aria-label="Close menu"
            onClick={() => {
              setMenuOpen(false);
              menuButton.current?.focus();
            }}
          >
            <Icon name="close" />
          </button>
        </div>
        <div className="sidebar-scroll">
          <Link
            href="/"
            className={`sidebar-home ${pathname === '/' ? 'current' : ''}`}
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <NavTree items={navigation} pathname={pathname} onNavigate={() => setMenuOpen(false)} />
        </div>
        <div className="sidebar-bottom">
          <ThemeSwitcher />
        </div>
      </aside>
    </>
  );
}
