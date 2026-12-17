export const projectsSection = {
  eyebrow: 'Projects',
  backdropWord: 'PROJECTS',
  title: 'Featured Projects',
  subtitle:
    'Full-stack and backend web applications built with Python, Django, FastAPI, and React.',
  labels: {
    keyFeatures: 'Key Features',
    techStack: 'Technologies',
    github: 'GitHub',
    liveDemo: 'Live Demo',
    viewDetails: 'View Details',
    closeModal: 'Close project details',
    linkPending: 'Link placeholder — update in src/data/projects.js',
  },
};

export const projects = [
  {
    id: 'hospital-management-system',
    title: 'Hospital Management System',
    titleLead: 'Hospital',
    titleAccent: 'Management System',
    theme: 'sky',
    stack: ['Python', 'Django REST Framework', 'React.js', 'MySQL'],
    description:
      'A web-based hospital management application designed to manage administrative operations, doctors, patients and appointments.',
    features: [
      'Role-based access for administrators, doctors and patients',
      'Doctor profile and availability management',
      'Appointment booking and approval',
      'Patient and doctor dashboards',
      'API-based frontend and backend integration',
    ],
    githubUrl: '[ADD_LINK]',
    liveUrl: '[ADD_LINK]',
  },
  {
    id: 'freelancer-invoice-tracker',
    title: 'Freelancer Invoice and Payment Tracker',
    titleLead: 'Freelancer',
    titleAccent: 'Invoice & Payment Tracker',
    theme: 'lavender',
    stack: ['Python', 'FastAPI', 'SQLAlchemy', 'MySQL'],
    description:
      'A backend application designed to help freelancers manage clients, invoices and payments.',
    features: [
      'Client management',
      'Invoice creation and management',
      'Payment tracking',
      'Reminder management',
      'Database integration and API development',
    ],
    githubUrl: '[ADD_LINK]',
    liveUrl: '[ADD_LINK]',
  },
  {
    id: 'safebite-allergy-checker',
    title: 'SafeBite – Food Allergy Safety Checker',
    titleLead: 'SafeBite',
    titleAccent: 'Allergy Safety Checker',
    theme: 'peach',
    stack: ['Python', 'Django REST Framework', 'JavaScript'],
    description:
      'A web application designed to help users identify potential allergy-related risks by checking food and medicine ingredients.',
    features: [
      'Ingredient information checking',
      'Allergy-related safety information',
      'Backend API integration',
      'Interactive frontend functionality',
    ],
    githubUrl: '[ADD_LINK]',
    liveUrl: '[ADD_LINK]',
  },
  {
    id: 'shopsphere-ecommerce',
    title: 'ShopSphere – E-commerce Application',
    titleLead: 'ShopSphere',
    titleAccent: 'E-commerce Application',
    theme: 'slate',
    stack: ['Python', 'Django', 'HTML', 'CSS', 'JavaScript'],
    description:
      'An e-commerce web application developed to understand the fundamentals of online shopping systems.',
    features: [
      'Product listing and management',
      'User authentication',
      'Shopping cart functionality',
      'Database-driven product management',
    ],
    githubUrl: '[ADD_LINK]',
    liveUrl: '[ADD_LINK]',
  },
];
