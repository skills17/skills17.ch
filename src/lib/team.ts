type TeamMember = {
  name: string;
  username: string;
  avatar: string;
  roles?: string[];
};

export const teamMembers: TeamMember[] = [
  {
    name: 'Cyril Wanner',
    username: 'cyrilwanner',
    avatar: '/images/team/cyrilwanner.png',
    roles: ['Chief Expert — Nationals', 'Expert — WorldSkills'],
  },
  {
    name: 'Sebastian Häni',
    username: 'sebastianhaeni',
    avatar: '/images/team/sebastianhaeni.jpg',
    roles: ['Chief Expert — Regionals', 'Deputy Chief Expert — Nationals'],
  },
  {
    name: 'Ben Wolf',
    username: 'imbenwolf',
    avatar: '/images/team/imbenwolf.jpg',
  },
  {
    name: 'Buchs Enrico',
    username: 'buche2',
    avatar: '/images/team/buche2.jpg',
  },
  {
    name: 'Cedric Gasser',
    username: 'CediGasser',
    avatar: '/images/team/cedigasser.jpg',
  },
  {
    name: 'k3ach',
    username: 'k3ach',
    avatar: '/images/team/k3ach.jpg',
  },
  {
    name: 'Lars P.',
    username: 'k4gt',
    avatar: '/images/team/k4gt.png',
  },
  {
    name: 'maenujem',
    username: 'maenujem',
    avatar: '/images/team/maenujem.png',
  },
  {
    name: 'Markus Chiarot',
    username: 'zampage',
    avatar: '/images/team/zampage.png',
  },
  {
    name: 'Nicolas Ettlin',
    username: 'Nicolapps',
    avatar: '/images/team/nicolapps.jpg',
  },
  {
    name: 'paza',
    username: 'paza',
    avatar: '/images/team/paza.jpg',
  },
  {
    name: 'Tom Diggelmann',
    username: 'buffalom',
    avatar: '/images/team/buffalom.jpg',
  },
  {
    name: 'William Wigginton',
    username: 'wwigginton',
    avatar: '/images/team/wwigginton.jpg',
  },
];
