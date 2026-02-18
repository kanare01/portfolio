import React from 'react';

export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  imageUrl: string;
  githubUrl: string;
  demoUrl: string;
  videoUrl?: string;
  category: 'Full Stack' | 'Frontend' | 'Backend';
}

export interface Skill {
  name: string;
  icon: React.ReactNode; // We will pass the Lucide icon component here directly or manage mapping elsewhere
  category: 'Language' | 'Framework' | 'Tool' | 'Database';
}

export interface SocialLink {
  name: string;
  url: string;
  icon: React.ReactNode;
}