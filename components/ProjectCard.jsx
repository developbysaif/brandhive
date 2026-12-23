'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, Layers } from 'lucide-react';
import { motion } from 'framer-motion';

export default function ProjectCard({ project }) {
  const slideCount = project.images ? project.images.length : 1;

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.5, ease: [0.21, 0.47, 0.32, 0.98] }}
      className="group flex flex-col"
    >
      {/* Main Banner Showcase Container with Category Badge & View Details Button ON the Banner */}
      <Link
        href={`/projects/${project.slug}`}
        className="block rounded-[26px] sm:rounded-[30px] overflow-hidden bg-[#111] border border-zinc-200/90 group-hover:border-[#F6C53C] shadow-[0_10px_30px_rgba(0,0,0,0.06)] group-hover:shadow-[0_20px_48px_rgba(246,197,60,0.18)] relative aspect-[3/2] transition-all duration-500 mb-4"
        aria-label={`View details for ${project.title}`}
      >
        <img
          src={project.image}
          alt={project.title}
          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />

        {/* Subtle Dark Hover Scrim */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/15 opacity-75 group-hover:opacity-90 transition-opacity duration-300 pointer-events-none" />

        {/* Top-Left Category Pill on Banner */}
        <div className="absolute top-3.5 sm:top-4 left-3.5 sm:left-4 z-10 flex items-center gap-2">
          <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/75 backdrop-blur-md text-white text-[11px] font-semibold border border-white/15 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F6C53C]" />
            <span>{project.category}</span>
          </span>
        </div>

        {/* Bottom Overlay Row: Slide Count on Left + View Details Button on Right */}
        <div className="absolute bottom-3.5 sm:bottom-4 inset-x-3.5 sm:inset-x-4 z-10 flex items-center justify-between gap-2">
          {slideCount > 1 ? (
            <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-md text-zinc-100 text-[11px] font-semibold border border-white/15 shadow-sm">
              <Layers className="w-3 h-3 text-[#F6C53C]" />
              <span>{slideCount} Slides</span>
            </span>
          ) : (
            <span />
          )}

          <span className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white group-hover:bg-[#F6C53C] text-black border border-zinc-200/90 group-hover:border-[#F6C53C] text-xs font-bold shadow-lg transition-all duration-300 group-hover:scale-[1.04]">
            <span>View Details</span>
            <ArrowUpRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </div>
      </Link>

      {/* Card Footer Row: Title, Subtitle, Tags & Quick Action */}
      <div className="flex items-start justify-between gap-4 px-1">
        <div className="min-w-0">
          <Link href={`/projects/${project.slug}`} className="inline-block">
            <h3 className="text-base sm:text-lg font-bold text-zinc-900 group-hover:text-black tracking-tight mb-1 transition-colors">
              {project.title}
            </h3>
          </Link>
          {project.subtitle && (
            <p className="text-xs text-zinc-500 leading-relaxed line-clamp-1 mb-2.5">
              {project.subtitle}
            </p>
          )}
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="px-2.5 py-0.5 rounded-full bg-zinc-100/90 border border-zinc-200/60 text-zinc-600 text-[11px] font-medium"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>

        {/* Secondary Compact Arrow Pill */}
        <Link
          href={`/projects/${project.slug}`}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white hover:bg-[#F6C53C] hover:border-[#F6C53C] border border-zinc-200 text-xs font-semibold text-zinc-800 hover:text-black shadow-sm transition-all active:scale-95 flex-shrink-0 mt-0.5"
        >
          <span>Open</span>
          <span className="w-5 h-5 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-600 group-hover:bg-black group-hover:text-[#F6C53C] transition-colors">
            <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
          </span>
        </Link>
      </div>
    </motion.article>
  );
}
