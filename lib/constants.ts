export const PORTFOLIO_DATA = {
  name: 'Suraj Sukhadev Mane',
  title: 'Full Stack Developer',
  location: 'Vashi, Sangli, Maharashtra',
  email: 'surajmane3699@gmail.com',
  phone: '+91 9404246619',
  github: 'https://github.com/SM3699',
  linkedin: 'https://linkedin.com/in/surajmanesm',
  resume: '/resume/Suraj_Mane_Resume.pdf',
  bio: 'Full Stack Developer with expertise in building scalable web applications. Currently interning at Codeest Software Technology, working on innovative projects that impact user experiences.',

  shortBio: 'Experienced Full Stack Developer with expertise in React, Angular, Node.js, and ASP.NET. Passionate about building scalable, performant web applications.',

}

export const EXPERIENCE = [
  {
    company: 'Codeest Software Technology Pvt Ltd',
    position: 'Full Stack Developer Intern',
    duration: 'July 2025 – Present',
    location: 'Hybrid',
    project: 'ARS AUTOWORKS',
    description: 'Contributed to the development and maintenance of ARS AutoWorks (Live Enterprise Application).',
    responsibilities: [
      "Worked on a live enterprise Project ARS AUTOWORKS using Angular 16 (Ionic), .NET 10 Web API, SQL Server, and Azure Cosmos DB.",
      "Implemented new business requirements by modifying existing Angular components, backend APIs, and database logic while ensuring compatibility with the existing application architecture.",
      "Worked with both SQL Server and Azure Cosmos DB to implement data retrieval, search functionality, and Stocks-related features.",
      "Integrated data between SQL Server and Cosmos DB by implementing efficient querying and mapping logic for materials and Stocks management.",
      "Implemented stock management enhancements including stock validation, negative stock handling, material availability checks",
      "Resolved production issues by debugging Angular applications, .NET APIs, SQL queries, Entity Framework, and LINQ-based data access.",
      "Improved application reliability by fixing bugs, optimizing existing code, and maintaining consistency across frontend, backend, and database layers.",
      "Collaborated with senior developers and business analysts to understand requirements, investigate production issues, and deliver feature enhancements.",
      'Managing project tasks and tracking development progress in Jira',
    ],
  },
]

export const SKILLS = {
  'Programming Languages': ['Java', 'C#', 'JavaScript', 'C++', 'TypeScript'],
  'Frontend': ['React', 'Angular', 'HTML', 'CSS', 'Tailwind CSS', 'Material UI'],
  'Backend': ['Node', 'Express', 'ASP.NET Web API', 'REST APIs'],
  'Databases': ['SQL Server', 'MongoDB'],
  'Tools & Platforms': ['Git', 'GitHub', 'Jira', 'Postman', 'Visual Studio Code'],
  'Concepts': ['JWT Authentication', 'Responsive Design', 'CRUD Operations', 'Clean Architecture', 'State Management', 'RESTful APIs'],
}

export const PROJECTS = [
  {
    title: 'WanderLust - Vacation Rental PLatform',
    description: 'A full-stack travel accommodation booking platform inspired by Airbnb. Users can sign up, log in, explore property listings, search destinations, create and manage listings, book stays, and share reviews through a responsive and user-friendly interface.               ',
    features: [
      'User Registration & Login',
      'Secure Authentication',
      'Browse & Search Listings',
      'Create & Manage Listings',
      'Book Accommodations',
      'Reviews & Ratings',
      'Responsive Design',
    ],
    technologies: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Bootstrap'],
    github: 'https://github.com/SM3699/WanderLust-Vacation-Rental-Platform',
    link: 'https://suraj-wanderlust.onrender.com',
    image: '/projects/wanderlust.png',
  },
  {
    title: 'SuRushi - Paper Trading Platform',
    description: 'A full-stack paper trading platform that helps users learn stock trading through a virtual trading environment. Users can sign up, log in from the landing page, manage a personalized watchlist, place virtual buy and sell orders, and track their holdings and positions using demo market data.',
    features: [
      'Modern Landing Page',
      'User Registration & Login',
      'JWT Authentication',
      'Trading Dashboard',
      'Watchlist Management',
      'Virtual Buy & Sell Orders',
      'Portfolio Holdings',
      'Position Tracking',
      'Responsive Design',
    ],
    technologies: ['React', 'Node.js', 'Express.js', 'MongoDB', 'Bootstrap'],
    github: 'https://github.com/SM3699/SuRushi',
    link: 'https://surushi-web.onrender.com',
    image: '/projects/surushi.png',
  },
]

export const CERTIFICATIONS = [
  {
    title: 'Artificial Intelligence',
    provider: 'SmartBridge SWAYAM',
    year: 2025,
    icon: 'Brain',
  },
  {
    title: 'Applied Data Science',
    provider: 'SmartBridge SWAYAM',
    year: 2025,
    icon: 'BarChart3',
  },
  {
    title: 'Cloud Practitioner',
    provider: 'SmartBridge SWAYAM',
    year: 2026,
    icon: 'Cloud',
  },
  {
    title: 'Cyber Security Analyst',
    provider: 'SmartBridge SWAYAM',
    year: 2026,
    icon: 'Shield',
  },
  {
    title: 'Internet of Things (IoT)',
    provider: 'SmartBridge SWAYAM',
    year: 2026,
    icon: 'Wifi',
  },
  {
    title: 'Full Stack Web Development',
    provider: 'Apna College - Sigma Course',
    year: 2026,
    icon: 'Code',
  },
]

export const EDUCATION = [
  {
    degree: 'Bachelor of Technology in Computer Science Engineering',
    institution: 'D Y Patil Agriculture & Technical University',
    duration: '2022 - 2026',
    cgpa: '9.05',
    details: 'Current Year: Final Year Student',
  },
  {
    degree: 'Higher Secondary Certificate (HSC)',
    institution: 'Maharashtra Board',
    percentage: '91.16%',
    year: '2021',
    details: 'Science Stream',
  },
  {
    degree: 'Secondary School Certificate (SSC)',
    institution: 'Maharashtra Board',
    percentage: '89.80%',
    year: '2019',
    details: 'General Stream',
  },
]

export const ACHIEVEMENTS = [
  {
    title: 'Sou. Shantadevi D. Patil Merit Scholarship',
    description: 'Merit-based scholarship awarded for academic excellence',
    year: 2022,
  },
]

export const TECH_STACK = [
  { name: 'React', icon: 'React', category: 'Frontend' },
  { name: 'Angular', icon: 'AngularSquare', category: 'Frontend' },
  { name: 'Node.js', icon: 'Node', category: 'Backend' },
  { name: 'Express.js', icon: 'Server', category: 'Backend' },
  { name: 'MongoDB', icon: 'Database', category: 'Database' },
  { name: 'SQL Server', icon: 'Database', category: 'Database' },
  { name: 'ASP.NET', icon: 'Dot', category: 'Backend' },
  { name: 'TypeScript', icon: 'Braces', category: 'Language' },
  { name: 'JavaScript', icon: 'Braces', category: 'Language' },
  { name: 'Java', icon: 'Coffee', category: 'Language' },
  { name: 'C#', icon: 'Braces', category: 'Language' },
  { name: 'Tailwind CSS', icon: 'Palette', category: 'Frontend' },
  { name: 'Git', icon: 'GitBranch', category: 'Tools' },
  { name: 'GitHub', icon: 'Github', category: 'Tools' },
  { name: 'Postman', icon: 'Send', category: 'Tools' },
  { name: 'Jira', icon: 'Layers', category: 'Tools' },
]

export const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    url: 'https://github.com/SM3699',
    icon: 'Github',
  },
  {
    name: 'LinkedIn',
    url: 'https://linkedin.com/in/surajmanesm',
    icon: 'Linkedin',
  },
  {
    name: 'Email',
    url: 'mailto:surajmane3699@gmail.com',
    icon: 'Mail',
  },
  {
    name: 'Phone',
    url: 'tel:+919404246619',
    icon: 'Phone',
  },
]

export const NAV_ITEMS = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]
