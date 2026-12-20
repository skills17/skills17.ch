import Image from 'next/image';
import Link from 'next/link';
import { Fragment } from 'react';
import type { Card } from '../lib/content';
import { Icon } from './icon';

export function LinkCards({ cards, separatorAfter }: { cards: Card[]; separatorAfter?: number }) {
  return (
    <div className="card-grid">
      {cards.map((card, index) => {
        const external = !card.href.startsWith('/');
        const opensNewTab = /^(https?:)?\/\//i.test(card.href);
        const content = (
          <>
            {card.avatar ? (
              <Image className="card-avatar" src={card.avatar} alt="" width={56} height={56} loading="eager" />
            ) : (
              <Icon name={card.icon ?? 'arrow'} className="card-icon" />
            )}
            <span className="card-copy">
              <strong>{card.title}</strong>
              {card.description && <span>{card.description}</span>}
              {card.roles?.map((role) => (
                <span className="card-role" key={role}>
                  {role}
                </span>
              ))}
            </span>
            <Icon name={external ? 'external' : 'arrow'} className="card-arrow" />
          </>
        );
        return (
          <Fragment key={card.href}>
            {external ? (
              <a
                className="link-card"
                href={card.href}
                target={opensNewTab ? '_blank' : undefined}
                rel={opensNewTab ? 'noopener noreferrer' : undefined}
              >
                {content}
              </a>
            ) : (
              <Link className="link-card" href={card.href}>
                {content}
              </Link>
            )}
            {index + 1 === separatorAfter && index < cards.length - 1 && <hr className="card-separator" />}
          </Fragment>
        );
      })}
    </div>
  );
}
