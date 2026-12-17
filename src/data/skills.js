export const skillsSection = {
  eyebrow: 'Skills',
  title: 'Technical Stack',
  subtitle: 'Core languages, frameworks, databases, and tools.',
};

export const skillCategories = [
  {
    id: 'languages',
    category: 'Programming Languages',
    iconKey: 'code',
    items: [
      { name: 'Python', iconKey: 'python' },
      { name: 'JavaScript', iconKey: 'javascript' },
      { name: 'HTML5', iconKey: 'html5' },
      { name: 'CSS3', iconKey: 'css3' },
    ],
  },
  {
    id: 'backend',
    category: 'Backend Development',
    iconKey: 'server',
    items: [
      { name: 'Django', iconKey: 'django' },
      { name: 'Django REST Framework', iconKey: 'drf' },
      { name: 'FastAPI', iconKey: 'fastapi' },
      { name: 'REST API Development', iconKey: 'api' },
    ],
  },
  {
    id: 'frontend',
    category: 'Frontend Development',
    iconKey: 'layout',
    items: [
      { name: 'React.js', iconKey: 'react' },
      { name: 'Tailwind CSS', iconKey: 'tailwind' },
      { name: 'Bootstrap', iconKey: 'bootstrap' },
    ],
  },
  {
    id: 'database',
    category: 'Database Management',
    iconKey: 'database',
    items: [
      { name: 'MySQL', iconKey: 'mysql' },
      { name: 'PostgreSQL', iconKey: 'postgresql' },
      { name: 'SQLite', iconKey: 'sqlite' },
    ],
  },
  {
    id: 'tools',
    category: 'Development Tools',
    iconKey: 'wrench',
    items: [
      { name: 'Git', iconKey: 'git' },
      { name: 'GitHub', iconKey: 'github' },
      { name: 'Visual Studio Code', iconKey: 'vscode' },
      { name: 'Postman', iconKey: 'postman' },
    ],
  },
];
