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
  paragraphs?: string[];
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
  email: 'mailto:ictskills@ict-berufsbildung.ch',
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

export const pages: ContentPage[] = [
  {
    href: '/nationals',
    title: 'National Championships',
    description: 'Explore the Swiss national Web Technologies championships.',
    intro: [
      'At the national championships, web development talent from across Switzerland comes together to compete in Skill 17 — Web Technologies. Explore past events and watch the competition in action.',
    ],
    sections: [
      {
        id: 'competitions',
        title: 'Competitions',
        cards: [
          {
            title: 'Nationals 2020',
            description: 'ICTskills2020 and the Speed Challenge livestream',
            href: '/nationals/2020',
            icon: 'trophy',
          },
        ],
      },
    ],
  },
  {
    href: '/nationals/2020',
    title: 'National Championships 2020',
    description: 'Revisit ICTskills2020 in Web Technologies and watch the original Speed Challenge livestream.',
    intro: [
      'The Swiss Web Technologies championship took place on 12 September 2020. A field of 23 competitors tackled web development assignments across seven hours of competition.',
    ],
    sections: [
      {
        id: 'speed-challenge',
        title: 'The Speed Challenge',
        paragraphs: [
          'One part of the championship was a one-hour race through short tasks covering different areas of web development. Each completed task earned points; competitors aimed to finish every task or collect the highest score before time ran out.',
          'The Speed Challenge was streamed with German and French commentary. The broadcast began at 13:45 with an introduction to the tasks, ahead of the challenge at 14:00.',
        ],
      },
      {
        id: 'livestream',
        title: 'Watch the Livestream',
        paragraphs: ['Watch the original ICTskills2020 Speed Challenge broadcast below.'],
        video: { id: '_vjdncngPis', title: 'ICTskills2020 — Web Technologies — Speed Challenge livestream' },
        cards: [
          {
            title: 'Watch on YouTube',
            description: 'Open the original livestream recording',
            href: 'https://www.youtube.com/watch?v=_vjdncngPis',
            icon: 'external',
          },
        ],
      },
    ],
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
          'Web Technologies is Skill 17 at WorldSkills. It brings together the design, development, and testing skills needed to build websites and web applications that people enjoy using.',
          'Skills17 is a place to explore the discipline, prepare for competitions in Switzerland, and develop your craft through practical challenges. From the first HTML element to a complete application, there is always something new to build.',
        ],
      },
      {
        id: 'why-skills17',
        title: 'Why Skills17?',
        paragraphs: [
          'A competition gives your learning a purpose: take a brief, work through unfamiliar problems, and turn an idea into a working product.',
        ],
        bullets: [
          'Build confidence by solving realistic web development problems.',
          'Practice design, frontend, backend, and database skills together.',
          'Learn to manage your time, test your work, and explain your decisions.',
          'Meet other apprentices who share your interest in building for the web.',
        ],
      },
      {
        id: 'competition-journey',
        title: 'The Competition Journey',
        ordered: true,
        bullets: [
          'Regional championships: put your skills into practice alongside apprentices from your region.',
          "National championships: qualifying competitors progress to ICTskills, Switzerland's national ICT competition.",
          'International selection: the national process identifies and prepares a competitor for the international stage.',
          'WorldSkills: represent Switzerland alongside talented young professionals from around the world.',
        ],
      },
      {
        id: 'broader-framework',
        title: 'The Broader Framework',
        paragraphs: [
          'Web Technologies sits within a wider community supporting vocational education and professional excellence.',
        ],
        cards: [
          {
            title: 'ICT-Berufsbildung Schweiz',
            description: 'Swiss ICT vocational championships',
            href: official.organisation,
            icon: 'graduation',
          },
          {
            title: 'SwissSkills',
            description: 'Swiss vocational talent and the National Team',
            href: official.swissskills,
            icon: 'trophy',
          },
          {
            title: 'WorldSkills',
            description: 'The international Web Technologies discipline',
            href: official.worldskills,
            icon: 'globe',
          },
        ],
      },
      {
        id: 'how-competitions-work',
        title: 'How Competitions Work',
        paragraphs: [
          'Competitors work independently on practical assignments. A brief describes the expected behavior, design, and technical requirements; a marking scheme explains how the work is assessed.',
        ],
        bullets: [
          'Read the assignment and identify the features with the greatest value.',
          'Implement functional, accessible, and maintainable solutions.',
          'Check your work against the requirements and run the supplied tests.',
          'Use the official information for your event to confirm eligibility, permitted tools, and submission rules.',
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
        id: 'get-in-touch',
        title: 'Get In Touch',
        paragraphs: [
          'Interested in taking part, helping an apprentice prepare, or learning more about Web Technologies? Get in touch with the Skills17 team.',
          'For competition and registration enquiries, contact ictskills@ict-berufsbildung.ch.',
        ],
        cards: [
          {
            title: 'Email Skills17',
            description: contactEmail,
            href: `mailto:${contactEmail}`,
            icon: 'mail',
          },
          {
            title: 'Email ICTskills',
            description: 'ictskills@ict-berufsbildung.ch',
            href: official.email,
            icon: 'mail',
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
    ],
  },
  {
    href: '/regionals',
    title: 'Regional Championships',
    description: 'Your first step into Web Technologies competitions in Switzerland.',
    intro: [
      'The regional championships are a chance to put your web development skills to the test. Work through practical assignments, meet other ICT apprentices, and discover how much you can build under competition conditions.',
      'You will draw on the foundations of the web: HTML, CSS, JavaScript, and problem solving. Preparation is an opportunity to connect what you learn at school and at work with a concrete challenge.',
      "Regional results can lead to the national ICTskills championships and, through the selection process, to WorldSkills. Check the organiser's information for the eligibility and qualification rules for your event.",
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
    sections: [
      { id: 'championships', title: 'Regional Championships', cards: competitionCards },
      {
        id: 'preparation',
        title: 'Preparing to Compete',
        paragraphs: [
          'The training section covers web development foundations and practical exercises you can use independently of a specific competition year.',
        ],
        cards: [{ title: 'Explore Training', href: training, icon: 'book' }],
      },
    ],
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
      {
        id: 'make-a-plan',
        title: 'Make a Training Plan',
        bullets: [
          'Start with HTML, CSS, and JavaScript before adding a framework.',
          'Choose a task, set a time limit, and work from its written requirements.',
          'Keep notes on the problems you encounter and revisit them later.',
          'Leave time for accessibility checks, testing, and reading unfamiliar code.',
        ],
      },
    ],
  },
  {
    href: `${training}/web-academy`,
    title: 'Web Academy',
    description: 'Build your foundations with free web development resources.',
    intro: [
      'You do not need a paid account to start preparing. A browser, an editor, and a local development environment are enough for the exercises on this site. These independent learning resources can help you fill gaps as you go.',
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
          'For backend exercises, set up PHP or Node.js and a local SQL database.',
        ],
      },
      {
        id: 'what-to-learn',
        title: 'What to Focus On',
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
    description: 'A timed practice project to bring your Web Technologies skills together.',
    notice:
      'This is a self-guided practice format. It does not reproduce an official championship or determine competition eligibility.',
    intro: [
      'Give yourself three uninterrupted hours to build a small workshop booking application. Treat the brief as a client request: prioritise a working core, test what you deliver, and keep track of your time.',
    ],
    sections: [
      {
        id: 'the-brief',
        title: 'The Brief',
        paragraphs: [
          'A community learning centre needs a website where visitors can browse workshops and book a place. Build a responsive catalogue, a workshop detail page, and a registration form backed by a small API and database.',
        ],
        bullets: [
          'Display a title, topic, date, and available places for each workshop.',
          "Let visitors search the catalogue and open a workshop's details.",
          'Validate a name and email address before creating a booking.',
          'Show helpful loading, error, empty, and success states.',
        ],
      },
      {
        id: 'suggested-timing',
        title: 'Suggested Timing',
        ordered: true,
        bullets: [
          'First 15 minutes: read the brief, plan the data, and set up the project.',
          'Next 45 minutes: implement the catalogue and responsive layout.',
          'Next 60 minutes: connect the API, database, and booking flow.',
          'Next 40 minutes: add validation, accessibility, and error handling.',
          'Final 20 minutes: test the main journeys and document the result.',
        ],
      },
      {
        id: 'self-assessment',
        title: 'Self-Assessment',
        bullets: [
          'Functionality — 40 points: browsing, searching, and booking work correctly.',
          'Interface — 20 points: the layout is consistent and works at different widths.',
          'Data and validation — 20 points: the API validates input and stores valid bookings.',
          'Accessibility and testing — 20 points: keyboard access, clear feedback, and meaningful tests.',
        ],
        paragraphs: [
          'Review the result honestly. A smaller, complete solution is a useful foundation for the next attempt. Pick your weakest area and practise it separately before repeating the project.',
        ],
        cards: [{ title: 'Review Learning Resources', href: `${training}/web-academy`, icon: 'book' }],
      },
    ],
  },
  {
    href: '/regionals/competitions/2027',
    title: 'Regional Championships 2027',
    description:
      'Rules, AI policy, web technologies, training, and participation requirements for the 2027 regional championships.',
    notice: 'AI assistance is forbidden throughout the competition. Any use results in disqualification.',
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
          'Documentation, tutorials, and ordinary web searches are allowed; AI output is not.',
          'No messaging, collaboration, or outside assistance.',
          'Competition materials remain confidential, including after the event.',
          'Run solutions locally and submit results through the competition platform.',
        ],
      },
      {
        id: 'ai-policy',
        title: 'AI Policy',
        paragraphs: [
          'AI assistance of any kind is prohibited, however briefly used. Violations cause disqualification.',
          'Supervisors monitor use and may run technical checks. Disable AI integrations before competing. Prohibited tools include:',
        ],
        bullets: [
          'Chatbots: ChatGPT, Claude, Gemini, Copilot, and similar services.',
          'AI completion or generation inside editors, browsers, and development tools.',
          'Agents operating your terminal, repository, browser, or competition account, including through MCP.',
          'AI-generated search summaries or answers embedded in documentation.',
        ],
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
        paragraphs: ['The published Skill 17 regional format uses the following stack. Frameworks are not permitted.'],
        bullets: ['Frontend: HTML, CSS, and JavaScript.', 'Backend: Node.js or PHP.', 'Database: MySQL.'],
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
          'Use the Web Academy resources to strengthen your foundations, then try the timed practice project. Practise writing plain HTML, CSS, and JavaScript, connecting a backend to MySQL, debugging, and testing without AI assistance.',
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
          'A working local setup for Node.js or PHP and MySQL.',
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
