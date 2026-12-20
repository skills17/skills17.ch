import Link from 'next/link';
import { getBreadcrumbs, type ContentPage as PageContent } from '../lib/content';
import { Icon } from './icon';
import { LinkCards } from './link-cards';

export function ContentPage({ page }: { page: PageContent }) {
  const breadcrumbs = getBreadcrumbs(page.href);
  const isCompetitionPage = page.href.startsWith('/nationals') || page.href.startsWith('/regionals');
  // Static generation captures this date during the production build.
  const buildDate = new Date();
  const formattedBuildDate = new Intl.DateTimeFormat('en-GB', {
    day: '2-digit',
    month: 'long',
    year: 'numeric',
    timeZone: 'Europe/Zurich',
  }).format(buildDate);
  return (
    <div className={`page-frame ${isCompetitionPage ? 'with-sidebar' : ''}`}>
      <main id="content" className="document" tabIndex={-1}>
        <nav className="breadcrumbs" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          {breadcrumbs.map((item, index) => (
            <span key={item.href}>
              <Icon name="chevron" />
              {index === breadcrumbs.length - 1 ? (
                <span aria-current="page">{item.title}</span>
              ) : (
                <Link href={item.href}>{item.title}</Link>
              )}
            </span>
          ))}
        </nav>
        <h1>{page.title}</h1>
        {page.notice && (
          <div className="notice" role="note">
            <Icon name="info" />
            <p>{page.notice}</p>
          </div>
        )}
        {page.intro?.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        {page.sections.map((section) => (
          <section key={section.id} aria-labelledby={section.id}>
            <h2 id={section.id}>
              <a href={`#${section.id}`}>
                {section.title}
                <span aria-hidden="true" className="heading-anchor">
                  #
                </span>
              </a>
            </h2>
            {section.paragraphs?.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.notice && (
              <div className="notice" role="note">
                <Icon name="info" />
                <p>{section.notice}</p>
              </div>
            )}
            {section.bullets &&
              (section.ordered ? (
                <ol>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ol>
              ) : (
                <ul>
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ))}
            {section.code && (
              <pre>
                <code>{section.code}</code>
              </pre>
            )}
            {section.video && (
              <iframe
                className="video-embed"
                src={`https://www.youtube-nocookie.com/embed/${section.video.id}`}
                title={section.video.title}
                width={1280}
                height={720}
                loading="lazy"
                allow="encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            )}
            {section.cards && <LinkCards cards={section.cards} separatorAfter={section.cardSeparatorAfter} />}
            {section.closingNote && <p role="note">{section.closingNote}</p>}
          </section>
        ))}
        {isCompetitionPage && (
          <p className="last-updated">
            Last updated on <time dateTime={buildDate.toISOString()}>{formattedBuildDate}</time>
          </p>
        )}
      </main>
      <aside className="table-of-contents" aria-label="On this page">
        <p>On this page</p>
        <nav>
          {page.sections.map((section) => (
            <a key={section.id} href={`#${section.id}`}>
              {section.title}
            </a>
          ))}
        </nav>
      </aside>
    </div>
  );
}
