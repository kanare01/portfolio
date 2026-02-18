import React from 'react';
import { Project } from './types';
import { 
  Code2, 
  Database, 
  Server, 
  Globe, 
  Layout, 
  GitBranch, 
  Terminal, 
  Layers
} from 'lucide-react';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Projects', href: '#projects' },
  { name: 'Skills', href: '#skills' },
  { name: 'Contact', href: '#contact' },
];

export const PROJECTS: Project[] = [
  {
    id: '1',
    title: 'E-Commerce Dashboard',
    description: 'A comprehensive admin dashboard for managing products, orders, and customer analytics. Built with Python Flask backend and React frontend.',
    tags: ['React', 'Flask', 'PostgreSQL', 'Tailwind'],
    category: 'Full Stack',
    imageUrl: 'https://picsum.photos/800/600?random=1',
    githubUrl: 'https://github.com/leonkanari/ecommerce-dash',
    demoUrl: 'https://demo-link.com',
    videoUrl: 'https://youtube.com/watch?v=demo1'
  },
  {
    id: '2',
    title: 'TaskFlow Manager',
    description: 'Collaborative task management application featuring real-time updates using WebSockets and a drag-and-drop Kanban board.',
    tags: ['React', 'TypeScript', 'Firebase', 'Redux'],
    category: 'Frontend',
    imageUrl: 'https://picsum.photos/800/600?random=2',
    githubUrl: 'https://github.com/leonkanari/taskflow',
    demoUrl: 'https://demo-link.com'
  },
  {
    id: '3',
    title: 'API Gateway Service',
    description: 'A robust REST API gateway handling authentication, rate limiting, and request routing for microservices architecture.',
    tags: ['Python', 'Flask', 'Redis', 'Docker'],
    category: 'Backend',
    imageUrl: 'https://picsum.photos/800/600?random=3',
    githubUrl: 'https://github.com/leonkanari/api-gateway',
    demoUrl: 'https://demo-link.com'
  },
  {
    id: '4',
    title: 'Moringa School Alumni Portal',
    description: 'Connects graduates with potential employers. Features include profile building, job listings, and mentorship matching.',
    tags: ['React', 'Node.js', 'PostgreSQL', 'Material UI'],
    category: 'Full Stack',
    imageUrl: 'https://picsum.photos/800/600?random=4',
    githubUrl: 'https://github.com/leonkanari/alumni-portal',
    demoUrl: 'https://demo-link.com',
    videoUrl: 'https://youtube.com/watch?v=demo4'
  }
];

export const SKILLS_DATA = [
  { name: 'Python', category: 'Language', icon: <Terminal className="w-6 h-6" /> },
  { name: 'JavaScript', category: 'Language', icon: <Code2 className="w-6 h-6" /> },
  { name: 'React', category: 'Framework', icon: <Layout className="w-6 h-6" /> },
  { name: 'Flask', category: 'Framework', icon: <Server className="w-6 h-6" /> },
  { name: 'SQL', category: 'Database', icon: <Database className="w-6 h-6" /> },
  { name: 'REST APIs', category: 'Tool', icon: <Globe className="w-6 h-6" /> },
  { name: 'Git & GitHub', category: 'Tool', icon: <GitBranch className="w-6 h-6" /> },
  { name: 'Full-Stack', category: 'Tool', icon: <Layers className="w-6 h-6" /> },
];
