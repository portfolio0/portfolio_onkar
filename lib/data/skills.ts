export interface CleanSkillCategory {
  title: string;
  skills: string[];
}

export const SKILLS_DATA: CleanSkillCategory[] = [
  {
    title: 'Frontend',
    skills: ['React.js', 'React Native', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap'],
  },
  {
    title: 'Backend',
    skills: ['Node.js', 'Express.js', 'PHP', 'REST APIs'],
  },
  {
    title: 'Database',
    skills: ['MySQL', 'MongoDB'],
  },
  {
    title: 'Tools',
    skills: ['Git', 'GitHub', 'Postman', 'VS Code', 'Vite'],
  },
];

export interface MarqueeSkillItem {
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'Mobile' | 'Tools' | 'Full Stack';
  color: string;
}

export const TECH_MARQUEE_ITEMS: MarqueeSkillItem[] = [
  { name: 'React.js', category: 'Frontend', color: '#61DAFB' },
  { name: 'React Native', category: 'Mobile', color: '#38BDF8' },
  { name: 'Node.js', category: 'Backend', color: '#339933' },
  { name: 'Express.js', category: 'Backend', color: '#F6F3EC' },
  { name: 'MongoDB', category: 'Database', color: '#47A248' },
  { name: 'PHP', category: 'Backend', color: '#777BB4' },
  { name: 'MySQL', category: 'Database', color: '#00758F' },
  { name: 'JavaScript', category: 'Frontend', color: '#F7DF1E' },
  { name: 'Tailwind CSS', category: 'Frontend', color: '#38BDF8' },
  { name: 'HTML5', category: 'Frontend', color: '#E34F26' },
  { name: 'CSS3', category: 'Frontend', color: '#1572B6' },
  { name: 'REST APIs', category: 'Backend', color: '#E05A38' },
  { name: 'Git', category: 'Tools', color: '#F05032' },
  { name: 'GitHub', category: 'Tools', color: '#F6F3EC' },
  { name: 'Postman', category: 'Tools', color: '#FF6C37' },
  { name: 'Vite', category: 'Tools', color: '#BD34FE' },
];

export const MARQUEE_SKILLS = TECH_MARQUEE_ITEMS.map((item) => item.name);
