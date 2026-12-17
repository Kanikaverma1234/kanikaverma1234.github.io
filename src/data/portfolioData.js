import libraryPreview from '../assets/Library_Management_preview.webp'
import handicraftsPreview from '../assets/RewariHandicrafts_preview.webp'
import amazonPreview from '../assets/Amazon_Clone_preview.webp'
import admissionPreview from '../assets/College_Admission_preview.webp'

export const profile = {
  name: 'Kanika',
  role: 'Java Developer & Full-Stack Developer',
  email: 'v.vermakanika@gmail.com',
  github: 'https://github.com/Kanikaverma1234',
  linkedin: 'https://www.linkedin.com/in/kanika-verma-69486a290/',
  instagram: 'https://www.instagram.com/kanikaverma_09_/',
  resumeUrl: '/Kanika-Resume.pdf',
  photo: '/profile-photo.jpg',
}

export const navigation = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
]

export const skillGroups = [
  { title: 'Programming Languages', icon: 'code', items: ['Java', 'Python', 'JavaScript'] },
  { title: 'Frontend Development', icon: 'layers', items: ['HTML', 'CSS', 'React', 'Bootstrap'] },
  { title: 'Backend Development', icon: 'server', items: ['Java', 'Spring Boot', 'Spring MVC', 'REST APIs', 'Spring Data JPA'] },
  { title: 'Databases', icon: 'database', items: ['MySQL', 'PostgreSQL'] },
  { title: 'Testing', icon: 'flask', items: ['JUnit 5', 'Mockito'] },
  { title: 'Developer Tools', icon: 'tool', items: ['Git', 'GitHub', 'Maven', 'VS Code', 'Postman'] },
]

export const projects = [
  {
    title: 'Supreme Library Management System',
    description: 'A library platform for seat management, candidate registration, staff operations and subscription workflows.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    image: libraryPreview,
    alt: 'Supreme Library Management System dashboard screenshot',
    tone: 'sage',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'Rewari Handicrafts E-commerce',
    description: 'An e-commerce application concept for presenting and selling handcrafted products.',
    technologies: ['Java', 'Spring Boot', 'React', 'MySQL'],
    image: handicraftsPreview,
    alt: 'Rewari Handicrafts e-commerce homepage screenshot',
    tone: 'sand',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'Amazon Website Clone',
    description: 'An e-commerce website interface inspired by familiar online shopping experiences.',
    technologies: ['HTML', 'CSS', 'JavaScript'],
    image: amazonPreview,
    alt: 'Amazon website clone homepage screenshot',
    tone: 'blue',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'College Admission Management System',
    description: 'A desktop system for managing student admission information and records.',
    technologies: ['Python', 'Tkinter', 'MySQL'],
    image: admissionPreview,
    alt: 'College Admission Management System interface screenshot with student data redacted',
    tone: 'peach',
    anchorId: 'college-admission-project',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'Student Management System',
    description: 'A Java application demonstrating student CRUD operations, database connectivity and automated testing.',
    technologies: ['Java', 'Maven', 'PostgreSQL', 'JUnit 5'],
    image: '',
    visual: 'student',
    tone: 'lavender',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'NovaBank',
    subtitle: 'Banking Management System',
    description: 'A banking application concept focused on backend development and structured financial application workflows.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    image: '',
    visual: 'banking',
    tone: 'blue',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'PayFlow',
    subtitle: 'Employee Payroll Management',
    description: 'An employee payroll application concept focused on employee information and payroll-related workflows.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    image: '',
    visual: 'payroll',
    tone: 'sand',
    githubUrl: '',
    demoUrl: '',
  },
  {
    title: 'CareerTrack',
    subtitle: 'Job Application Tracker',
    description: 'A job application tracking concept for organizing opportunities and application progress.',
    technologies: ['Java', 'Spring Boot', 'React', 'PostgreSQL'],
    image: '',
    visual: 'career',
    tone: 'sage',
    githubUrl: '',
    demoUrl: '',
  },
]

export const education = [
  {
    id: 'bca',
    title: 'Bachelor of Computer Applications (BCA)',
    institution: 'Kishan Lal Public College, Rewari',
    period: 'Currently pursuing',
    detail: 'Indira Gandhi University affiliated',
  },
  {
    id: 'kendriya-vidyalaya',
    title: 'Kendriya Vidyalaya',
    period: '2022–2024',
  },
  {
    id: 'saini-public-school',
    title: 'Saini Public School',
    period: '2010–2022',
  },
]

export const internship = {
  position: 'Python Developer Intern',
  organization: 'Zillionsoftech',
  experience: 'Summer Internship',
  project: 'College Admission Management System',
  technologies: ['Python', 'Tkinter', 'MySQL', 'Git', 'GitHub'],
  details: [
    'Developed the College Admission Management System using Python, Tkinter and MySQL.',
    'Worked on student admission records.',
    'Implemented CRUD operations.',
    'Worked on course allocation and fee management.',
    'Used MVC architecture and the DAO pattern.',
    'Worked with database integration and input validation.',
    'Used Git and GitHub for version control and project management.',
  ],
}
