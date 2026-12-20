import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { SiteChrome } from '../components/site-chrome';
import { ThemeSwitcher } from '../components/theme-switcher';
import './globals.css';

export const metadata: Metadata = {
  title: { default: 'Skills17 — Web Technologies in Switzerland', template: '%s — Skills17' },
  description:
    'Discover Web Technologies competitions in Switzerland, from regional championships to SwissSkills and WorldSkills. Find learning resources and hands-on practice tasks.',
};

const themeScript = `(function(){var t='system';try{var s=localStorage.getItem('skills17-theme');if(s==='light'||s==='dark'||s==='system')t=s;}catch(e){}document.documentElement.dataset.theme=t;})();`;

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a href="#content" className="skip-link">
          Skip to content
        </a>
        <SiteChrome />
        <div className="site-content">{children}</div>
        <footer className="site-footer">
          <div className="footer-theme">
            <div className="footer-inner">
              <ThemeSwitcher />
            </div>
          </div>
          <div className="footer-inner footer-bottom">
            <p>
              © {new Date().getFullYear()} Skills17 <span aria-hidden="true">·</span>{' '}
              <Link href="/privacy">Privacy</Link>
            </p>
            <span>Web Technologies · Skill 17</span>
          </div>
        </footer>
      </body>
    </html>
  );
}
