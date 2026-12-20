import Image from 'next/image';
import { Icon } from '../components/icon';
import { LinkCards } from '../components/link-cards';
import { official } from '../lib/content';

export default function HomePage() {
  return (
    <main id="content" className="home-page" tabIndex={-1}>
      <h1>Skills17 — Where Swiss Web Talent Grows</h1>
      <p className="home-welcome">
        <span aria-hidden="true">👋</span> Welcome to a home for Switzerland&apos;s next generation of web talent!
      </p>
      <p>
        Great ideas deserve great websites. Skills17 is your starting point for Web Technologies competitions in
        Switzerland, from regional championships to SwissSkills and representing Switzerland at WorldSkills. Discover
        the craft of building for the web, from thoughtful interfaces to the code that makes them work.
      </p>
      <p>
        Whether you&apos;re an apprentice ready to compete, a teacher supporting your students, or simply curious about
        web development, there&apos;s a place for you here. Explore the journey from regional championships to the world
        stage, and build your skills one challenge at a time.
      </p>
      <section aria-labelledby="learn-more">
        <h2 id="learn-more">Learn More</h2>
        <LinkCards
          cards={[
            { title: 'Regional Championships', href: '/regionals', icon: 'trophy' },
            { title: 'About Skills17', href: '/about', icon: 'info' },
            { title: 'Training & Practice', href: '/regionals/training', icon: 'code' },
            { title: 'Get In Touch', href: '/contact', icon: 'mail' },
          ]}
        />
      </section>
      <section aria-labelledby="competition-network">
        <h2 id="competition-network">The Competition Network</h2>
        <div className="organisation-grid">
          <a className="organisation-card" href={official.organisation} target="_blank" rel="noopener noreferrer">
            <div className="organisation-art">
              <Image
                src="/images/ict-berufsbildung.webp"
                alt="ICT-Berufsbildung Schweiz"
                width={800}
                height={800}
                loading="eager"
              />
            </div>
            <div className="organisation-copy">
              <strong>ICT-Berufsbildung Schweiz</strong>
              <span>Swiss ICT vocational championships</span>
            </div>
            <Icon name="external" />
          </a>
          <a className="organisation-card" href={official.worldskills} target="_blank" rel="noopener noreferrer">
            <div className="organisation-art worldskills-art">
              <Image src="/images/worldskills.png" alt="WorldSkills" width={3018} height={1994} />
            </div>
            <div className="organisation-copy">
              <strong>WorldSkills</strong>
              <span>Vocational excellence on the world stage</span>
            </div>
            <Icon name="external" />
          </a>
          <a className="organisation-card" href={official.swissskills} target="_blank" rel="noopener noreferrer">
            <div className="organisation-art">
              <Image src="/images/swissskills.webp" alt="SwissSkills" width={800} height={800} />
            </div>
            <div className="organisation-copy">
              <strong>SwissSkills</strong>
              <span>Swiss talent and the National Team</span>
            </div>
            <Icon name="external" />
          </a>
        </div>
      </section>
    </main>
  );
}
