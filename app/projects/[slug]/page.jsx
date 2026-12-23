import React from 'react';
import { notFound } from 'next/navigation';
import { PROJECTS } from '@/data/siteData';
import ProjectDetailShowcase from '@/components/ProjectDetailShowcase';

export function generateStaticParams() {
  return PROJECTS.map((project) => ({
    slug: project.slug,
  }));
}

export function generateMetadata({ params }) {
  const project = PROJECTS.find((p) => p.slug === params.slug);
  if (!project) {
    return {
      title: 'Project Not Found — Brandhive',
    };
  }
  return {
    title: `${project.title} — Brandhive Case Study`,
    description: project.description,
  };
}

export default function ProjectDetailPage({ params }) {
  const project = PROJECTS.find((p) => p.slug === params.slug);

  if (!project) {
    notFound();
  }

  const otherProjects = PROJECTS.filter((p) => p.slug !== params.slug).slice(0, 2);

  return <ProjectDetailShowcase project={project} otherProjects={otherProjects} />;
}
