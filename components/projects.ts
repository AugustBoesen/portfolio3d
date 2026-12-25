export type Project = {
  id: string;
  title: string;
  imageUrl: string;
  learnMoreUrl: string;
  description: string[];
  highlights: string[];
  details: {
    label: string;
    value: string;
  }[];
};

export const projects: Project[] = [
  {
    id: 'event-production',
    title: 'Large-scale event production',
    imageUrl: '/sotahuuto.jpg',
    learnMoreUrl: 'https://sotahuuto.fi/',
    description: [
      'I planned, recruited and executed internal and external communications of a large-scale sports event production.',
      'My work included web maintenance, team management, marketing planning, graphic design and on-site coordination.',
    ],
    highlights: ['Marketing', 'Communications', 'Team leadership'],
    details: [
      { label: 'Role', value: 'Lead organizer & communications coordinator' },
      { label: 'Scale', value: 'Approximately 700 participants' },
      { label: 'Team', value: '50 volunteers total, 5 in communications' },
      { label: 'Duration', value: '11 months from start to wrap-up (2024-2026)' },
    ],
  },
  {
    id: 'project-management',
    title: 'UAS tutoring lead',
    imageUrl: '/projectmanagement.jpg',
    learnMoreUrl: 'https://www.jamko.fi/en/tutoring/',
    description: [
      'I planned and led the implementation of the tutoring process at university level as student union staff.',
      'This included university-wide recruitment, training and active guidance including granting ECTS credits for completing the process.',
    ],
    highlights: ['Education', 'Team leadership', 'Training'],
    details: [
      { label: 'Role', value: 'Guidance & wellbeing advisor' },
      { label: 'Scope', value: 'Approximately 150 tutors' },
      { label: 'Team', value: 'Advisor + 2 student responsibles' },
      { label: 'Duration', value: '1 academic term (2026 spring)' },
    ],
  },
  {
    id: 'technical-production',
    title: 'Technical production',
    imageUrl: '/technicalproduction.jpg',
    learnMoreUrl: 'https://blush2024.netlify.app/',
    description: [
      'I translated production needs of a recreational LARP event into a scalable execution as a paid organizer.',
      'This included managing the project, planning and implementing stage acts and overall technical requirements of the whole event from web design to audio and lighting.',
    ],
    highlights: ['Project planning', 'Event building', 'Stage management'],
    details: [
      { label: 'Role', value: 'Technical producer & project manager' },
      { label: 'Scope', value: '50 participants' },
      { label: 'Team', value: '10 member team' },
      { label: 'Duration', value: '6 months (2023 and 2024)' },
    ],
  },
  {
    id: 'music-video-production',
    title: 'Music video production',
    imageUrl: '/jupinarap.jpg',
    learnMoreUrl: 'https://www.youtube.com/watch?v=0dBdMj2J9pY',
    description: [
      'I led the production of a music video production, including the music itself and the video as commissioned work.',
      'This included planning the project, track production, audio recording, planning and executing the filming process and editing the final video product.',
    ],
    highlights: ['Multimedia production', 'Creative lead', 'Commissional'],
    details: [
      { label: 'Role', value: 'Lead producer' },
      { label: 'Scope', value: 'Around 20 volunteers' },
      { label: 'Team', value: '2 student responsibles' },
      { label: 'Duration', value: '2 months' },
    ],
  },
  {
    id: 'software-production',
    title: 'App development',
    imageUrl: '/packy.png',
    learnMoreUrl: 'https://jamk-packy.netlify.app/',
    description: [
      'I was a part of developing an app for tech stack planning and building as a team school project.',
      'I planned the application architecture on how the app worked and developed the UI/UX of the app.',
    ],
    highlights: ['Web development', 'UI/UX design', 'Team development'],
    details: [
      { label: 'Role', value: 'Application architect, UI/UX developer' },
      { label: 'End product', value: 'A scalable stack builder application' },
      { label: 'Team', value: '5 developer students' },
      { label: 'Duration', value: '4 months' },
    ],
  },
];
