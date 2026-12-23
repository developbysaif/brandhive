'use client';

import React, { useState, useMemo } from 'react';
import Link from 'next/link';
import { PROJECTS } from '@/data/siteData';
import ProjectCard from '@/components/ProjectCard';
import TestimonialsSection from '@/components/TestimonialsSection';
import FaqSection from '@/components/FaqSection';
import CtaBanner from '@/components/CtaBanner';
import { ArrowRight, Star, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function ProjectsPage() {
  const [activeCategory, setActiveCategory] = useState('All');

  // Build dynamic category list from PROJECTS
  const categories = useMemo(() => {
    const unique = Array.from(new Set(PROJECTS.map((p) => p.category)));
    return ['All', ...unique];
  }, []);

  // Category metadata descriptions for grouped showcase headers
  const categoryMeta = {
    'Brand Identity': {
      badge: '01',
      title: 'Brand Identity & Visual Systems',
      description:
        'Complete visual identities, bespoke monograms, custom typography, and real-world mockups built for lasting recall.'
    },
    Fintech: {
      badge: '02',
      title: 'Fintech & Digital Platforms',
      description:
        'Next-generation financial products and sleek web architectures engineered for speed and trust.'
    },
    'UI Design': {
      badge: '03',
      title: 'UI & Interactive Product Design',
      description:
        'Motion-driven user interfaces and high-converting digital storefronts crafted for modern brands.'
    }
  };

  // Projects grouped when viewing "All" (keeps balanced 2-column visual harmony)
  const brandIdentityProjects = useMemo(
    () => PROJECTS.filter((p) => p.category === 'Brand Identity'),
    []
  );

  const digitalProductProjects = useMemo(
    () => PROJECTS.filter((p) => p.category !== 'Brand Identity'),
    []
  );

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((p) => p.category === activeCategory);
  }, [activeCategory]);

  return (
    <div className="pt-28 md:pt-36 bg-[#fafafa] relative overflow-x-clip">
      {/* Subtle Top Dot Backdrop */}
      <div className="absolute top-0 inset-x-0 h-[480px] hero-dot-pattern pointer-events-none opacity-60" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Page Header with Scroll-Up Animation */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="text-center max-w-2xl mx-auto mb-10 sm:mb-12"
        >
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/80 text-xs font-semibold text-zinc-700 mb-4 shadow-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#F6C53C]" />
            <span>Our Portfolio</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-zinc-900 leading-[1.1] mb-4">
            Bold ideas, <br />
            <span className="text-[#64748b] font-medium">Stunning results.</span>
          </h1>
          <p className="text-zinc-600 text-xs sm:text-sm max-w-lg mx-auto leading-relaxed">
            Explore our featured case studies by category. Click any project banner to inspect its complete visual presentation and mockups.
          </p>
        </motion.div>

        {/* Interactive Category Filter Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center mb-10 sm:mb-12"
        >
          <div className="inline-flex flex-wrap items-center justify-center gap-1.5 p-1.5 rounded-3xl sm:rounded-full bg-white border border-zinc-200/90 shadow-sm">
            {categories.map((cat) => {
              const isActive = activeCategory === cat;
              const count =
                cat === 'All'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat).length;

              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCategory(cat)}
                  className={`inline-flex items-center gap-2 px-4 sm:px-5 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#F6C53C] text-black shadow-[0_6px_18px_rgba(246,197,60,0.35)]'
                      : 'text-zinc-600 hover:text-black hover:bg-[#F6C53C]/15'
                  }`}
                >
                  <span>{cat === 'All' ? 'All Projects' : cat}</span>
                  <span
                    className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold ${
                      isActive ? 'bg-black/15 text-black' : 'bg-zinc-100 text-zinc-500'
                    }`}
                  >
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Category-Organized Portfolio Showcase */}
        <AnimatePresence mode="wait">
          {activeCategory === 'All' ? (
            <motion.div
              key="all-categories"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="space-y-10 sm:space-y-12 mb-12"
            >
              {/* Category 01: Brand Identity (Brandhive Visual Identity & Skills Tab Institute) */}
              <section className="rounded-[32px] sm:rounded-[44px] bg-white border border-zinc-200/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.03)]">
                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-zinc-100">
                  <div>
                    <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 mb-2">
                      <span className="w-1.5 h-1.5 rounded-[2px] bg-[#F6C53C]" />
                      <span>Category 01</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
                      {categoryMeta['Brand Identity'].title}
                    </h2>
                    <p className="text-xs sm:text-sm text-zinc-500 mt-1 max-w-xl">
                      {categoryMeta['Brand Identity'].description}
                    </p>
                  </div>

                  <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[#F6C53C]/20 text-zinc-900 text-xs font-bold self-start sm:self-auto flex-shrink-0">
                    <Sparkles className="w-3.5 h-3.5 text-black" />
                    <span>{brandIdentityProjects.length} Featured Identities</span>
                  </span>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                  {brandIdentityProjects.map((project) => (
                    <ProjectCard key={project.slug} project={project} />
                  ))}
                </div>
              </section>

              {/* Category 02: Digital & Product Design (Fintech & UI Design) */}
              {digitalProductProjects.length > 0 && (
                <section className="rounded-[32px] sm:rounded-[44px] bg-white border border-zinc-200/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.03)]">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-zinc-100">
                    <div>
                      <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 mb-2">
                        <span className="w-1.5 h-1.5 rounded-[2px] bg-[#F6C53C]" />
                        <span>Category 02</span>
                      </div>
                      <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
                        Fintech &amp; UI Product Design
                      </h2>
                      <p className="text-xs sm:text-sm text-zinc-500 mt-1 max-w-xl">
                        High-converting digital platforms, product dashboards, and motion-enhanced web experiences.
                      </p>
                    </div>

                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-zinc-100 text-zinc-700 text-xs font-bold self-start sm:self-auto flex-shrink-0">
                      <span>{digitalProductProjects.length} Projects</span>
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
                    {digitalProductProjects.map((project) => (
                      <ProjectCard key={project.slug} project={project} />
                    ))}
                  </div>
                </section>
              )}
            </motion.div>
          ) : (
            <motion.section
              key={activeCategory}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -16 }}
              transition={{ duration: 0.4 }}
              className="rounded-[32px] sm:rounded-[44px] bg-white border border-zinc-200/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.03)] mb-12"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-zinc-100">
                <div>
                  <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 mb-2">
                    <span className="w-1.5 h-1.5 rounded-[2px] bg-[#F6C53C]" />
                    <span>{activeCategory}</span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
                    {categoryMeta[activeCategory]?.title || activeCategory}
                  </h2>
                  {categoryMeta[activeCategory]?.description && (
                    <p className="text-xs sm:text-sm text-zinc-500 mt-1 max-w-xl">
                      {categoryMeta[activeCategory].description}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => setActiveCategory('All')}
                  className="px-4 py-2 rounded-full bg-zinc-100 hover:bg-[#F6C53C] text-zinc-800 hover:text-black text-xs font-semibold transition-all self-start sm:self-auto cursor-pointer"
                >
                  Show All Categories
                </button>
              </div>

              <div
                className={`grid grid-cols-1 ${
                  filteredProjects.length === 1
                    ? 'max-w-3xl mx-auto'
                    : 'md:grid-cols-2'
                } gap-8 md:gap-10`}
              >
                {filteredProjects.map((project) => (
                  <ProjectCard key={project.slug} project={project} />
                ))}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Bottom Inquiry Callout Strip */}
        <div className="flex justify-center mb-8">
          <Link
            href="/contact-us"
            className="group inline-flex items-center gap-3 px-6 py-3 rounded-full bg-black hover:bg-[#F6C53C] text-white hover:text-black text-xs sm:text-sm font-semibold shadow-md transition-all active:scale-95"
          >
            <span>Have a Project in Mind? Let&apos;s Build Yours</span>
            <span className="w-5 h-5 rounded-full bg-zinc-800 group-hover:bg-black/85 flex items-center justify-center text-[#F6C53C] transition-colors">
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </div>
      </div>

      {/* Testimonials Bento Section */}
      <TestimonialsSection />

      {/* Testimonials Footer Bar (View All Reviews & Rating) */}
      <motion.div
        initial={{ opacity: 0, y: 25 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="max-w-6xl mx-auto px-4 sm:px-6 -mt-10 mb-16 flex flex-col items-center gap-4 select-none"
      >
        <Link
          href="/contact-us"
          className="group inline-flex items-center gap-2 px-5 py-2 rounded-full bg-white hover:bg-[#F6C53C]/15 hover:border-[#F6C53C] border border-zinc-200 text-xs font-semibold text-zinc-800 shadow-sm transition-all"
        >
          <span>View All Reviews</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>

        {/* 4 Avatars + 5 Stars + From 150+ reviews */}
        <div className="flex items-center gap-3 mt-1">
          <div className="flex -space-x-2">
            <img
              src="https://framerusercontent.com/images/IjJa1vBDDNzASjXZGBTLcNObHc.jpg"
              alt="Client 1"
              className="w-6 h-6 rounded-full border-2 border-white object-cover shadow-sm"
            />
            <img
              src="https://framerusercontent.com/images/30H4QgT6gjZSasw0DBCbxLWLY.jpg"
              alt="Client 2"
              className="w-6 h-6 rounded-full border-2 border-white object-cover shadow-sm"
            />
            <img
              src="https://framerusercontent.com/images/fTIxNsAqL5kAuPvnKO17blaBlqc.jpg"
              alt="Client 3"
              className="w-6 h-6 rounded-full border-2 border-white object-cover shadow-sm"
            />
            <img
              src="https://framerusercontent.com/images/UKNBT47BxbtxXCLRDY5cWmNUeYQ.jpg"
              alt="Client 4"
              className="w-6 h-6 rounded-full border-2 border-white object-cover shadow-sm"
            />
          </div>

          <div className="flex flex-col items-start justify-center">
            <div className="flex items-center gap-0.5 text-black">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-2.5 h-2.5 fill-black text-black" />
              ))}
            </div>
            <span className="text-[10px] text-zinc-500 font-medium">
              From 150+ reviews
            </span>
          </div>
        </div>
      </motion.div>

      {/* FAQ Section */}
      <FaqSection />

      {/* CTA Banner */}
      <CtaBanner />
    </div>
  );
}
