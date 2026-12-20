import { teamMembers } from './team';

export type Card = {
  title: string;
  description?: string;
  href: string;
  icon?: string;
  avatar?: string;
  roles?: string[];
};

export type Section = {
  id: string;
  title: string;
  notice?: string;
  paragraphs?: string[];
  closingNote?: string;
  bullets?: string[];
  ordered?: boolean;
  cards?: Card[];
  cardSeparatorAfter?: number;
  code?: string;
  video?: { id: string; title: string };
};

export type ContentPage = {
  href: string;
  title: string;
  description: string;
  intro?: string[];
  notice?: string;
  sections: Section[];
};

export const official = {
  organisation: 'https://www.ict-berufsbildung.ch/grundbildung/berufsmeisterschaft/',
  regionals: 'https://www.ict-berufsbildung.ch/ict-regiomeisterschaften-2027',
  nationals: 'https://www.ict-berufsbildung.ch/ictskills2027',
  worldskills: 'https://worldskills.org/skills/id/127/',
  swissskills: 'https://swiss-skills.ch/',
};

export const contactEmail = 'hello@skills17.ch';

const training = '/regionals/training';
const competitionCards: Card[] = [
  {
    title: 'Regionals 2027',
    description: 'The next regional championships',
    href: '/regionals/competitions/2027',
    icon: 'trophy',
  },
];

const pastNationals: { year: number; summary: string; source: string }[] = [
  {
    year: 2025,
    summary: 'William Wigginton won Web Technologies, ahead of Kimi Löffel and Lukas Meier.',
    source: 'https://www.ict-berufsbildung.ch/grundbildung/berufsmeisterschaft/hall-of-fame',
  },
  {
    year: 2023,
    summary:
      'ICTskills2023 took place at SIX ConventionPoint in Zurich on 21–22 September. William Wigginton won Web Technologies.',
    source:
      'https://www.liip.ch/media/pages/press/die-besten-ict-nachwuchstalente-der-schweiz-gekurt/dfafc4545d-1706530959/die-besten-ict-nachwuchstalente-der-schweiz-gekurt.pdf',
  },
  {
    year: 2022,
    summary: 'Lars Peder won Web Technologies at SwissSkills in Bern.',
    source: 'https://www.ict-berufsbildung.ch/grundbildung/berufsmeisterschaft/hall-of-fame',
  },
  {
    year: 2020,
    summary:
      'Held at gibb in Bern. Tom Diggelmann won Web Technologies, ahead of Pascal Luginbühl and Marcel Luchsinger.',
    source: 'https://www.it-markt.ch/news/2020-09-14/das-sind-die-sieger-der-ict-skills-2020',
  },
  {
    year: 2018,
    summary: 'Nicolas Ettlin won the national title at SwissSkills in Bern.',
    source: 'https://www.ge.ch/actualite/aux-swissskills-2018-apprentis-genevois-gagnent-17-09-2018',
  },
  {
    year: 2017,
    summary: 'Held during the Informatiktage in Zurich on 16–17 June. Michael Teuscher earned bronze in Web Design.',
    source: 'https://seftigen.ch/wp-content/uploads/2023/02/dorfzytig2017-2-web.pdf#page=28',
  },
  {
    year: 2016,
    summary: 'Held at Zurich main station. Kim Jeker won Web Design, ahead of Emil von Wattenwyl and Clark Winkelmann.',
    source:
      'https://www.itmagazine.ch/artikel/63046/Gewinner_der_Berufsmeisterschaften_ICTskills_2016_ausgezeichnet.html',
  },
  {
    year: 2015,
    summary:
      'ICTskills took place at Zurich main station on 8–10 September, with Web Design listed among the competitions.',
    source: 'https://de.gudel.com/unternehmen/news-presse/Lernende%20bauen%20Roboter_n27',
  },
  {
    year: 2014,
    summary: 'Cyril Wanner won Web Design at SwissSkills Bern, ahead of Clark Winkelmann and Stefan Lehmann.',
    source: 'https://ictk.ch/inhalt/swiss-skills-bern-die-besten-informatikerinnen-und-mediamatikerinnen-der-schweiz',
  },
  {
    year: 2013,
    summary: 'Julian Wachholz won Webdesign, ahead of Lea Fritschi and Adrian Liechti.',
    source: 'https://www.itmagazine.ch/artikel/54817/Seien_Sie_stolz.html',
  },
  {
    year: 2012,
    summary: 'Held at IBM Zurich on 4–7 September. Daniel Puglisi won Webdesign.',
    source: 'https://swiss-skills.ch/documents/Results/SwissSkills/SwissSkillsChampionships_2012.pdf',
  },
  {
    year: 2011,
    summary: 'Daniel Puglisi won Web Design, ahead of Johan Chavaillaz and Stephan Langenegger.',
    source: 'https://doczz.net/doc/5948242/schweizermeisterschaften-der-informatikberufe-2011',
  },
  {
    year: 2010,
    summary: 'Held at the Basel careers fair on 13–16 October. Sebastian Häni won Webdesign.',
    source: 'https://swiss-skills.ch/documents/Results/SwissSkills/SwissSkillsChampionships_2010.pdf',
  },
  {
    year: 2008,
    summary: 'Held in Biel. Patrick Zahnd won Web Design, ahead of Andreas Butti and Fabian Vogler.',
    source: 'https://www.itreseller.ch/Artikel/59107/Schweizer_IT-Champions_gekuert.html',
  },
  {
    year: 2006,
    summary: 'Webdesign was part of the national championships at the Zurich careers fair on 21–25 November.',
    source: 'https://www.itreseller.ch/Artikel/54002/Meisterhafte_Informatiker_in_Zuerich.html',
  },
];

export const pages: ContentPage[] = [
  {
    href: '/nationals',
    title: 'National Championships',
    description: 'Explore the Swiss national Web Technologies championships.',
    intro: [
      'At the national championships, web development talent from across Switzerland comes together to compete in Skill 17 — Web Technologies.',
    ],
    sections: [
      {
        id: 'competitions',
        title: 'Competitions',
        cards: [
          {
            title: 'Nationals 2027',
            description: 'SwissSkills 2027 in Bern and regional qualification',
            href: '/nationals/2027',
            icon: 'trophy',
          },
          {
            title: 'Past Nationals',
            description: 'Past championships, results, and the 2020 Speed Challenge livestream',
            href: '/nationals/past',
            icon: 'trophy',
          },
        ],
      },
    ],
  },
  {
    href: '/nationals/2027',
    title: 'National Championships 2027',
    description:
      'SwissSkills 2027 takes place in Bern from 14 to 18 September 2027. Qualify for Web Technologies through Regionals 2026 or 2027.',
    intro: [
      'The national Web Technologies championship is part of SwissSkills 2027, taking place in Bern from 14 to 18 September 2027.',
    ],
    sections: [
      {
        id: 'official-information',
        title: 'Official Information',
        paragraphs: ['For event details and visitor information, visit the official SwissSkills 2027 website.'],
        cards: [
          {
            title: 'SwissSkills 2027',
            description: '14–18 September 2027 · Bern',
            href: 'https://swiss-skills2027.ch/de',
            icon: 'external',
          },
        ],
      },
      {
        id: 'qualification',
        title: 'Qualification',
        paragraphs: [
          'The regional championships in 2026 and 2027 are the qualifiers for Nationals 2027 in Web Technologies.',
        ],
        cards: [
          {
            title: 'Regionals 2027',
            description: 'Competition information and preparation',
            href: '/regionals/competitions/2027',
            icon: 'trophy',
          },
          {
            title: 'Regionals 2026',
            description: 'Official information and results from ICT-Berufsbildung Schweiz',
            href: 'https://www.ict-berufsbildung.ch/ict-regiomeisterschaften-2026',
            icon: 'external',
          },
        ],
      },
    ],
  },
  {
    href: '/nationals/past',
    title: 'Past Nationals',
    description:
      'Explore past Swiss national championships in Web Technologies, Web Design and Development, and Web Design.',
    intro: [
      'Explore the history of the Swiss national Web Technologies championships. Earlier editions used the names Web Design or Web Design and Development.',
      'This archive lists the editions we have verified so far. Research into earlier editions and missing years is ongoing; a missing year does not mean no competition took place.',
    ],
    sections: pastNationals.map(({ year, summary, source }) => ({
      id: `nationals-${year}`,
      title: `Nationals ${year}`,
      paragraphs: [
        summary,
        ...(year === 2020
          ? [
              'The Swiss Web Technologies championship took place on 12 September 2020. A field of 23 competitors tackled web development assignments across seven hours of competition.',
              'One part of the championship was a one-hour race through short tasks covering different areas of web development. Each completed task earned points; competitors aimed to finish every task or collect the highest score before time ran out.',
              'The Speed Challenge was streamed with German and French commentary. The broadcast began at 13:45 with an introduction to the tasks, ahead of the challenge at 14:00.',
              'Watch the original ICTskills2020 Speed Challenge broadcast below.',
            ]
          : []),
      ],
      video:
        year === 2020
          ? { id: '_vjdncngPis', title: 'ICTskills2020 — Web Technologies — Speed Challenge livestream' }
          : undefined,
      cards: [
        ...(year === 2020
          ? [
              {
                title: 'Watch on YouTube',
                description: 'Open the original livestream recording',
                href: 'https://www.youtube.com/watch?v=_vjdncngPis',
                icon: 'external',
              },
            ]
          : []),
        {
          title: `Source: Nationals ${year}`,
          description: 'Results or contemporary coverage',
          href: source,
          icon: 'external',
        },
      ],
    })),
  },
  {
    href: '/about',
    title: 'About',
    description:
      'Get to know Skill 17, the Web Technologies competition, and the journey from regional events to WorldSkills.',
    sections: [
      {
        id: 'what-is-skills17',
        title: 'What is Skills17?',
        paragraphs: [
          'Web Technologies is Skill number 17 at WorldSkills, EuroSkills and SwissSkills. It brings together the design, development, and testing skills needed to build websites and web applications that people enjoy using.',
          'skills17.ch is a place to explore the skill and prepare for competitions in Switzerland.',
        ],
      },
      {
        id: 'why-skills17',
        title: 'Why Skills17?',
        paragraphs: [
          "Skills17 stands for more than a single competition - it's a stepping stone to a successful career in IT. The program aims to:",
        ],
        bullets: [
          'Inspire Growth: By tackling real-world challenges, participants gain valuable experience in web development.',
          'Offer Recognition: Outstanding talent is celebrated at regional, national, and international levels.',
          'Develop Skills: Competitors enhance their expertise, creativity, and problem-solving abilities, preparing them for future success.',
        ],
      },
      {
        id: 'competition-journey',
        title: 'The Competition Journey',
        paragraphs: [
          'Participants progress through structured stages, each designed to identify and nurture top talent:',
        ],
        ordered: true,
        bullets: [
          'Regional Championships: Apprentices compete in regional events across Switzerland, focusing on web development challenges.',
          'National Championships: Top performers from the regional level advance to showcase their skills at a national level.',
          'International Qualification: The best competitors from the national final are assessed, and one person is selected to represent Switzerland at WorldSkills.',
          'WorldSkills International: The selected competitor joins the SwissSkills National Team, the joint team of all professions, and competes with top talent worldwide.',
        ],
      },
      {
        id: 'broader-framework',
        title: 'The Broader Framework',
        paragraphs: [
          'Skills17 is connected to a larger ecosystem of competitions aimed at promoting vocational excellence:',
        ],
        bullets: [
          'ICT-Berufsbildung Schweiz: The national association for IT vocational education, organizing the regional championships under ICTskills.',
          'ICTskills: The umbrella for the IT vocational championships in Switzerland. Web Technologies is one discipline next to others such as cybersecurity, cloud computing and software solutions for business.',
          'SwissSkills: The large central event for many professions, which also runs the National Team for WorldSkills.',
          'WorldSkills: A global competition bringing together young professionals from over 80 countries to compete in their chosen fields.',
        ],
      },
      {
        id: 'how-competitions-work',
        title: 'How Competitions Work',
        paragraphs: ['Competitors work independently on practical assignments.'],
        bullets: [
          'Read the assignment and identify the features with the greatest value.',
          'Implement functional, accessible, and maintainable solutions.',
          'Check your work against the requirements and run the supplied tests.',
        ],
      },
    ],
  },
  {
    href: '/contact',
    title: 'Contact',
    description: 'Contact the Skills17 team at hello@skills17.ch and connect with us on GitHub.',
    sections: [
      {
        id: 'competition-team',
        title: 'Your Competition Contacts',
        paragraphs: [
          'Your regional organiser is the best contact for local arrangements, arrival times, and equipment questions. The national ICTskills team publishes the official rules and qualification information.',
        ],
        cards: [
          {
            title: 'Regional organisers',
            description: 'Find locations and registration details',
            href: official.regionals,
            icon: 'globe',
          },
          {
            title: 'ICT-Berufsbildung Schweiz',
            description: 'National competition information',
            href: official.organisation,
            icon: 'graduation',
          },
        ],
      },
      {
        id: 'get-in-touch',
        title: 'Get In Touch With Skills17',
        paragraphs: [
          'Contact the Skills17 team with questions about Web Technologies or getting involved in the competition.',
        ],
        cards: [
          {
            title: 'Email Skills17',
            description: contactEmail,
            href: `mailto:${contactEmail}`,
            icon: 'mail',
          },
          {
            title: 'Skills17 on GitHub',
            description: 'Explore our projects and repositories',
            href: 'https://github.com/skills17',
            icon: 'code',
          },
        ],
      },
      {
        id: 'meet-the-team',
        title: 'Meet the Team',
        paragraphs: ['Meet the Skills17 team on GitHub.'],
        cardSeparatorAfter: 2,
        cards: teamMembers.map((member) => ({
          title: member.name,
          description: `@${member.username}`,
          href: `https://github.com/${member.username}`,
          avatar: member.avatar,
          roles: member.roles ?? ['Expert'],
        })),
      },
    ],
  },
  {
    href: '/regionals',
    title: 'Regional Championships',
    description: 'Your first step into Web Technologies competitions in Switzerland.',
    intro: [
      'The regional championships are a chance to put your web development skills to the test. Work through practical assignments, meet other ICT apprentices, and discover how much you can build under competition conditions.',
      'You will draw on the foundations of the web: HTML, CSS, JavaScript, and problem solving. Preparation is an opportunity to connect what you learn at school and at work with a concrete challenge.',
      'Regional results can lead to the national ICTskills championships and, through the selection process, to WorldSkills.',
    ],
    sections: [
      {
        id: 'get-started',
        title: 'Find Your Next Step',
        cards: [
          {
            title: 'Regionals 2027',
            description: 'Dates, registration, and official information',
            href: '/regionals/competitions/2027',
            icon: 'calendar',
          },
          {
            title: 'Competitions',
            description: 'Explore regional championships',
            href: '/regionals/competitions',
            icon: 'trophy',
          },
          { title: 'Training Resources', description: 'Learn, practice, and prepare', href: training, icon: 'book' },
          { title: 'Get In Touch', description: 'Find your competition contact', href: '/contact', icon: 'mail' },
        ],
      },
    ],
  },
  {
    href: '/regionals/competitions',
    title: 'Competitions',
    description: 'Find information about regional Web Technologies championships.',
    intro: [
      'Explore the regional championships. Before taking part, read the official information for your event and confirm the location, equipment, rules, and registration deadline with your organiser.',
    ],
    sections: [{ id: 'championships', title: 'Regional Championships', cards: competitionCards }],
  },
  {
    href: training,
    title: 'Training for Regional Championships',
    description: 'A practical starting point for your Web Technologies preparation.',
    notice:
      'These resources are for independent practice. Event dates, permitted technologies, and competition rules are published by the organiser for each championship.',
    intro: [
      'Good preparation comes from building things. Start with the fundamentals, take on a focused challenge, and then bring your skills together in a timed practice session.',
      'The resources here are useful for competitors, teachers, and anyone who wants to become a more confident web developer. Work at your own pace and use the requirements to review your progress.',
    ],
    sections: [
      {
        id: 'training-resources',
        title: 'Two Ways to Prepare',
        cards: [
          {
            title: 'Web Academy',
            description: 'Free learning resources and a local development setup',
            href: `${training}/web-academy`,
            icon: 'graduation',
          },
          {
            title: 'Practice Competition',
            description: 'Put it all together in a timed project',
            href: `${training}/practice-competition`,
            icon: 'trophy',
          },
        ],
      },
    ],
  },
  {
    href: `${training}/web-academy`,
    title: 'Web Academy',
    description: 'Build your foundations with free web development resources.',
    intro: [
      'A browser, an editor, and a local development environment are enough to prepare and take part. These independent learning resources can help you fill gaps as you go.',
    ],
    sections: [
      {
        id: 'learning-resources',
        title: 'Learning Resources',
        cards: [
          {
            title: 'MDN Learn Web Development',
            description: 'HTML, CSS, JavaScript, and the browser',
            href: 'https://developer.mozilla.org/en-US/docs/Learn_web_development',
            icon: 'book',
          },
          {
            title: 'web.dev Learn',
            description: 'Responsive design, accessibility, and performance',
            href: 'https://web.dev/learn',
            icon: 'globe',
          },
          {
            title: 'The Odin Project',
            description: 'A project-based path through full-stack development',
            href: 'https://www.theodinproject.com/paths',
            icon: 'code',
          },
        ],
      },
      {
        id: 'local-environment',
        title: 'Set Up Your Environment',
        bullets: [
          'Install an editor with HTML, CSS, and JavaScript support.',
          'Use a modern browser and become familiar with its developer tools.',
          'Install the Node.js version required by the project you are working on.',
          'Use Git to record small, meaningful changes.',
          'For backend exercises, set up PHP or Node.js with a local MariaDB database, using Docker to run MariaDB.',
        ],
      },
      {
        id: 'what-to-learn',
        title: 'What to Focus On',
        notice:
          'Frontend frameworks such as React, Angular, and Vue are not used in regional or national competitions. Focus on plain HTML, CSS, and JavaScript. PHP backends are frameworkless; Node.js backends use Express.js. We provide a basic framework covering the essentials for the competition tasks.',
        bullets: [
          'Semantic HTML, accessible forms, and document structure.',
          'CSS layout, responsive design, and useful interaction states.',
          'JavaScript fundamentals, browser APIs, and asynchronous requests.',
          'HTTP, server-side validation, JSON APIs, and relational data.',
          'Debugging, browser testing, and reading a marking scheme.',
        ],
        cards: [{ title: 'Try a Practice Competition', href: `${training}/practice-competition`, icon: 'trophy' }],
      },
    ],
  },
  {
    href: `${training}/practice-competition`,
    title: 'Practice Competition',
    description: 'Prepare for the regional championships with practice challenges on the competition platform.',
    notice:
      'This is a self-guided practice format. It does not reproduce an official championship or determine competition eligibility.',
    intro: [
      'To help you prepare for the regional championships, we offer a practice competition that simulates the experience of the actual event. This practice event runs on the actual competition platform and includes a set of challenges used in earlier regional championships.',
    ],
    sections: [
      {
        id: 'coming-soon',
        title: 'Coming Soon',
        paragraphs: [
          'The practice competition is available in late December 2026 / January 2027. Onboarding instructions will be published here at that time.',
        ],
      },
    ],
  },
  {
    href: '/regionals/competitions/2027',
    title: 'Regional Championships 2027',
    description:
      'Rules, AI policy, web technologies, training, and participation requirements for the 2027 regional championships.',
    notice:
      'An AI-generated summary simply appearing in your Google search results is not grounds for disqualification. Deliberately using AI to solve competition tasks is prohibited.',
    intro: [
      'Compete in Web Technologies — Skill 17 — at the ICT regional championships from 13 to 20 March 2027. Your regional organiser confirms the venue and exact date; ICT-Berufsbildung Schweiz publishes registration details.',
    ],
    sections: [
      {
        id: 'structure-and-rules',
        title: 'Structure and Rules',
        bullets: [
          'Three hours, with independent tasks and some connected requirements.',
          'Individual competition in English, covering frontend, backend, and database work.',
          'Documentation, tutorials, and ordinary web searches are allowed, including Google results that display AI-generated summaries. Deliberately using AI to solve competition tasks is prohibited.',
          'No messaging, collaboration, or outside assistance.',
          'Competition materials remain confidential, including after the event.',
          'Run solutions locally and submit results through the competition platform.',
        ],
      },
      {
        id: 'ai-policy',
        title: 'AI Policy',
        paragraphs: [
          'AI assistance was allowed at Regionals 2026. For Regionals 2027, the rules have changed: the competition assesses your own web development and problem-solving skills, so you must develop solutions without AI assistance.',
          'Deliberately using AI assistance to solve competition tasks is prohibited and results in disqualification.',
          'You will not be disqualified just because an AI-generated summary appears in your Google search results. You do not need to prevent these summaries from appearing. Actively engaging with AI features to solve competition tasks, such as prompting or using follow-up questions to generate solution code, does lead to disqualification.',
          'Supervisors monitor use and may run technical checks. Disable AI integrations in your development tools before competing. Prohibited uses include:',
        ],
        bullets: [
          'Chatbots: ChatGPT, Claude, Gemini, Copilot, and similar services.',
          'AI completion or generation inside editors, browsers, and development tools.',
          'Agents operating your terminal, repository, browser, or competition account, including through MCP.',
          'Actively using AI features in search engines or documentation to solve competition tasks, including generating solution code.',
        ],
        closingNote: 'We use undisclosed mechanisms to assess whether submitted work is AI-generated.',
      },
      {
        id: 'how-it-works',
        title: 'How it Works',
        paragraphs: ['Event-day instructions explain platform access and submission.'],
        ordered: true,
        bullets: [
          'Open the supplied tasks and choose your starting point.',
          'Read the requirements and marking criteria.',
          'Implement and test locally with the specified web technologies.',
          'Submit your work and review available scoring feedback.',
        ],
      },
      {
        id: 'web-technologies',
        title: 'Web Technologies',
        paragraphs: [
          'The Skill 17 regional format uses the following stack. Frontend frameworks are not used. PHP backends are frameworkless; Node.js backends use Express.js.',
          'We provide a basic framework covering the essentials for the competition tasks.',
        ],
        bullets: [
          'Frontend: HTML, CSS, and JavaScript.',
          'Backend: Node.js with Express.js, or frameworkless PHP.',
          'Database: MariaDB.',
        ],
        cards: [
          {
            title: 'Official Skill 17 Format',
            description: 'Technologies and competition requirements',
            href: official.organisation,
            icon: 'code',
          },
        ],
      },
      {
        id: 'training-materials',
        title: 'Training Materials',
        paragraphs: [
          'Use the Web Academy resources to strengthen your foundations, then try the timed practice project. Practise writing plain HTML, CSS, and JavaScript, connecting a backend to MariaDB, debugging, and testing without AI assistance.',
          "These learning resources are available directly on this site. Check your organiser's instructions for any additional competition-specific materials or access requirements.",
        ],
        cards: [
          { title: 'Training Resources', href: training, icon: 'book' },
          { title: 'Web Academy', href: `${training}/web-academy`, icon: 'graduation' },
          { title: 'Practice Competition', href: `${training}/practice-competition`, icon: 'trophy' },
        ],
      },
      {
        id: 'participation-requirements',
        title: 'Participation Requirements',
        paragraphs: ['Bring your own laptop. Web Technologies runs locally, so a browser alone is not enough.'],
        bullets: [
          'A modern browser and an editor with AI features disabled.',
          'A working local setup for Node.js or PHP and MariaDB.',
          'An email address for competition access and communication.',
          'Eligibility through an ICT apprenticeship; confirm any questions with your regional organiser.',
          "Follow the event's technical setup instructions and verify your environment before competition day.",
        ],
        cards: [
          {
            title: 'Dates & Registration',
            description: 'Venues, dates, and signup from ICT-Berufsbildung Schweiz',
            href: official.regionals,
            icon: 'calendar',
          },
          {
            title: 'Questions About Participation?',
            description: 'Contact the competition organisers',
            href: '/contact',
            icon: 'mail',
          },
        ],
      },
    ],
  },
  {
    href: '/privacy',
    title: 'Privacy',
    description: 'How this website uses browser storage and links to external services.',
    sections: [
      {
        id: 'browser-storage',
        title: 'Your Theme Preference',
        paragraphs: [
          "When you choose a theme, this website saves that preference in your browser's local storage under skills17-theme. The value is used to restore light, dark, or system mode on your next visit. You can remove it by clearing this site's browser data.",
          "System is the default. In system mode, the appearance follows your device's color scheme.",
        ],
      },
      {
        id: 'analytics',
        title: 'Analytics',
        paragraphs: [
          'The application does not include third-party analytics, advertising scripts, or tracking cookies.',
        ],
      },
      {
        id: 'embedded-videos',
        title: 'Embedded Videos',
        paragraphs: [
          "This website may embed YouTube videos using youtube-nocookie.com. Loading or playing an embedded video connects your browser to YouTube. The player and any data it processes are provided by YouTube under Google's privacy policy.",
        ],
        cards: [{ title: 'Google Privacy Policy', href: 'https://policies.google.com/privacy', icon: 'external' }],
      },
      {
        id: 'external-services',
        title: 'External Websites',
        paragraphs: [
          'Links to learning resources and competition organisers lead to independent websites with their own privacy information. Following an email link opens your email application; this website does not collect or submit the message.',
          'The hosting provider may process connection data when delivering the site. Its handling of access logs depends on the hosting configuration.',
        ],
      },
    ],
  },
];

export function getPage(href: string) {
  return pages.find((page) => page.href === href);
}

export function getBreadcrumbs(href: string) {
  const segments = href.split('/').filter(Boolean);
  return segments.map((segment, index) => {
    const path = `/${segments.slice(0, index + 1).join('/')}`;
    return { href: path, title: path === '/regionals' ? 'Regionals' : (getPage(path)?.title ?? segment) };
  });
}
