import { Github, Linkedin, Mail } from 'lucide-react';
import { ExperienceItem, ProjectItem, SocialLink, EssayItem } from '../types';

export const personalInfo = {
  name: 'Adam Ababon',
  bio: 'Technologist with a love for detail.',
  email: 'adamababon@gmail.com'
};

export const socialLinks: SocialLink[] = [
  {
    href: 'https://github.com/cosmochi',
    icon: Github,
    label: 'GitHub'
  },
  {
    href: 'https://www.linkedin.com/in/adam-ababon/',
    icon: Linkedin,
    label: 'LinkedIn'
  },
  {
    href: 'mailto:adamababon@gmail.com',
    icon: Mail,
    label: 'Email'
  }
];

export const essays: EssayItem[] = [
  {
    title: 'Spring Drive',
    date: 'January 2025',
    link: '#',
    slug: 'why',
    content: 'Fittingly, few mechanical creations have stood the test of time as well as those in the horological sphere. Despite being completely obsolete in the current world, mechanical watches have retained some novelty and serve as a wearer\'s form of expression. The various parts of a watch movement, from their individual creation, to assembly, represent the pinnacle of human artisanship in the modern world. Most people today do not wear a watch for function, but rather fashion, and rightfully so. If I were to choose one watch to wear for the rest of my life, aesthetics would probably be the most prioritized factor in my choice. However, Grand Seiko\'s family of Spring Drive movements completely defy this decision making. I had never been so enthralled by the sweep of a clock\'s hands until seeing one in person. It was the first time I cared more about a movement than the case. The movement uses a quartz crystal to regulate a mechanical movement, creating continuous sweeping hands as opposed to the discrete hands of regular movements. Quartz, which was originally thought to be the killer of mechanical movements, has joined such mechanics in a relationship that stands out among a world plagued by smart watches. The amount of history and craftsmanship behind the creation of such a seemingly small difference is what pushed me over the edge into lusting for a wearable piece of art. If you have the time, I recommend seeing one for yourself.',
    description: 'My love for horological craftsmanship.'
  }
];

export const experiences: ExperienceItem[] = [
  {
    company: 'Prevalon Energy - Mitsubishi Power',
    position: 'Software Engineering Intern',
    duration: 'May 2026 - August 2026',
    description: [
      'Built databases with warm and cold retention for battery energy storage systems.'
    ],
    logo: '?'
  },
  {
    company: 'LCKR',
    position: 'Software Engineering Intern',
    duration: 'Oct 2023 - Dec 2023',
    description: [
      'Designed and launched an e-commerce platform for sports equipment rental lockers.'
    ],
    logo: 'C1'
  },
];

export const projects: ProjectItem[] = [
  {
    title: 'Familiar',
    description: 'AI journaling application with real-time WebSocket chat and streaming LLM responses.',
    tech: ['Go', 'TypeScript', 'MongoDB', 'Redis', 'Pinecone', 'OpenAI Embeddings', 'WebSockets'],
    link: 'https://familiar.cc'
  },
  {
    title: 'Nomster',
    description: 'AI-driven mobile game that blends AR with a gamified food discovery experience.',
    tech: ['Swift', 'Flutter', 'Supabase'],
    link: 'https://nomster.me'
  },
  {
    title: 'P.E.A.R.L.',
    description: 'Autonomous navigation robot using the iRobot Create 3 platform with ROS 2.',
    tech: ['Python', 'C++'],
    link: '#'
  },
];

export const education = {
  school: 'University of Florida',
  degree: 'B.S. Computer Science & Digital Arts'
};

 