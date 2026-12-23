'use client';

import React, { useState, useEffect, useCallback, useMemo } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  LayoutGrid,
  Presentation,
  Sparkles,
  Check,
  Copy
} from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import CtaBanner from '@/components/CtaBanner';

export default function ProjectDetailShowcase({ project, otherProjects }) {
  // Normalize gallery items so both rich case studies and standard projects work seamlessly
  const galleryItems = useMemo(() => {
    if (project.gallery && project.gallery.length > 0) {
      return project.gallery;
    }
    const extraImages = (project.images || []).filter((img) => img !== project.image);
    return extraImages.map((src, idx) => ({
      src,
      title: `${project.title} — Visual 0${idx + 1}`,
      caption: project.subtitle,
      section: 'Visual Showcase',
      span: idx === 0 ? 'wide' : 'half'
    }));
  }, [project]);

  // All inspectable slides (Cover + all gallery slides) for Lightbox and Slide Deck mode
  const allSlides = useMemo(() => {
    return [
      {
        src: project.image,
        title: `${project.title} — Cover`,
        caption: project.subtitle,
        section: 'Cover'
      },
      ...galleryItems
    ];
  }, [project, galleryItems]);

  // Unique gallery sections for interactive filtering
  const sections = useMemo(() => {
    const unique = Array.from(new Set(galleryItems.map((item) => item.section).filter(Boolean)));
    return ['All', ...unique];
  }, [galleryItems]);

  const [activeSection, setActiveSection] = useState('All');
  const [viewMode, setViewMode] = useState('editorial'); // 'editorial' | 'deck'
  const [deckIndex, setDeckIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [copiedHex, setCopiedHex] = useState(null);

  const filteredGallery = useMemo(() => {
    if (activeSection === 'All') return galleryItems;
    return galleryItems.filter((item) => item.section === activeSection);
  }, [galleryItems, activeSection]);

  const handleCopyHex = (hex) => {
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      navigator.clipboard.writeText(hex).catch(() => {});
    }
    setCopiedHex(hex);
    setTimeout(() => setCopiedHex(null), 1500);
  };

  const openLightboxBySrc = (src) => {
    const idx = allSlides.findIndex((s) => s.src === src);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);

  const nextLightbox = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % allSlides.length));
  }, [allSlides.length]);

  const prevLightbox = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + allSlides.length) % allSlides.length
    );
  }, [allSlides.length]);

  const nextDeck = useCallback(() => {
    setDeckIndex((prev) => (prev + 1) % allSlides.length);
  }, [allSlides.length]);

  const prevDeck = useCallback(() => {
    setDeckIndex((prev) => (prev - 1 + allSlides.length) % allSlides.length);
  }, [allSlides.length]);

  // Keyboard navigation for Lightbox & body scroll lock
  useEffect(() => {
    if (lightboxIndex === null) return;

    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowRight') nextLightbox();
      if (e.key === 'ArrowLeft') prevLightbox();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [lightboxIndex, closeLightbox, nextLightbox, prevLightbox]);

  return (
    <div className="pt-28 md:pt-36 bg-[#fafafa] relative overflow-x-clip">
      {/* Subtle Top Dot Grid Backdrop */}
      <div className="absolute top-0 inset-x-0 h-[560px] hero-dot-pattern pointer-events-none opacity-60" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        {/* Top Action Row: Back Link + Quick CTA */}
        <motion.div
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="flex flex-wrap items-center justify-between gap-4 mb-8 sm:mb-10"
        >
          <Link
            href="/projects"
            className="group inline-flex items-center gap-2 text-xs font-semibold text-zinc-700 hover:text-black transition-all bg-white hover:bg-[#F6C53C]/15 px-4 py-2.5 rounded-full border border-zinc-200/90 hover:border-[#F6C53C] shadow-sm"
          >
            <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-0.5" />
            <span>Back to Projects</span>
          </Link>

          <Link
            href="/contact-us"
            className="group inline-flex items-center gap-2.5 px-4 sm:px-5 py-2.5 rounded-full bg-black hover:bg-[#F6C53C] text-white hover:text-black text-xs font-semibold shadow-sm transition-all active:scale-95"
          >
            <span>Start a Similar Project</span>
            <span className="w-5 h-5 rounded-full bg-zinc-800 group-hover:bg-black/85 flex items-center justify-center text-[#F6C53C] transition-colors">
              <ArrowRight className="w-3 h-3 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        </motion.div>

        {/* Editorial Case Study Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="mb-10 sm:mb-12"
        >
          <div className="flex flex-wrap items-center gap-2 mb-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-zinc-200/90 text-xs font-semibold text-zinc-800 shadow-sm">
              <span className="w-2 h-2 rounded-full bg-[#F6C53C] shadow-[0_0_8px_rgba(246,197,60,0.8)]" />
              <span>Case Study</span>
            </div>

            {project.tags?.map((tag) => (
              <span
                key={tag}
                className="px-3 py-1.5 rounded-full bg-white/80 border border-zinc-200/80 text-[11px] font-medium text-zinc-600"
              >
                {tag}
              </span>
            ))}
          </div>

          <h1 className="text-3xl sm:text-5xl md:text-[56px] font-bold tracking-tight text-zinc-900 leading-[1.08] mb-4 max-w-4xl">
            {project.title}
          </h1>

          <p className="text-sm sm:text-base md:text-lg text-[#64748b] font-medium leading-relaxed max-w-3xl">
            {project.subtitle}
          </p>
        </motion.div>

        {/* Project Metadata Bento Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 p-5 sm:p-6 rounded-[24px] sm:rounded-[28px] bg-white border border-zinc-200/90 shadow-[0_8px_30px_rgba(0,0,0,0.03)] mb-8 sm:mb-10 text-xs"
        >
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block">
              Client
            </span>
            <span className="text-sm font-bold text-zinc-900 block">{project.client}</span>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block">
              Year
            </span>
            <span className="text-sm font-bold text-zinc-900 block">{project.year}</span>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block">
              Discipline
            </span>
            <span className="text-sm font-bold text-zinc-900 block">{project.category}</span>
          </div>
          <div className="space-y-1">
            <span className="text-[11px] uppercase tracking-wider text-zinc-400 font-semibold block">
              Deliverables
            </span>
            <span className="text-sm font-bold text-zinc-900 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[#F6C53C] shadow-[0_0_8px_rgba(246,197,60,0.75)]" />
              <span>{allSlides.length} Visual Boards</span>
            </span>
          </div>
        </motion.div>

        {/* Framed Hero Cover Showcase (Matches Brandhive Hero White Outer Frame) */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="rounded-[30px] sm:rounded-[44px] bg-white border border-zinc-200/90 shadow-[0_24px_60px_rgba(0,0,0,0.07)] p-2.5 sm:p-4 mb-14 sm:mb-20 group"
        >
          <button
            type="button"
            onClick={() => openLightboxBySrc(project.image)}
            className="block w-full text-left rounded-[22px] sm:rounded-[34px] overflow-hidden relative aspect-[3/2] bg-zinc-950 border border-zinc-200/70 cursor-zoom-in"
            aria-label={`Inspect ${project.title} cover fullscreen`}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.02]"
            />

            {/* Floating Bottom Controls Bar */}
            <div className="absolute bottom-4 sm:bottom-6 inset-x-4 sm:inset-x-6 flex items-center justify-between gap-3 pointer-events-none">
              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-black/70 backdrop-blur-md text-white text-[11px] sm:text-xs font-semibold border border-white/15 shadow-lg">
                <span className="w-1.5 h-1.5 rounded-full bg-[#F6C53C]" />
                <span>{allSlides.length} Showcase Slides</span>
              </span>

              <span className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-white/95 group-hover:bg-[#F6C53C] text-black text-[11px] sm:text-xs font-semibold border border-zinc-200/80 shadow-lg transition-colors">
                <Maximize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Inspect Fullscreen</span>
              </span>
            </div>
          </button>
        </motion.div>

        {/* Overview + Brand Palette / Metric Row */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-60px' }}
          transition={{ duration: 0.65 }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 mb-8 sm:mb-10"
        >
          {/* Overview Card */}
          <div className="lg:col-span-7 rounded-[28px] sm:rounded-[34px] bg-white border border-zinc-200/90 p-7 sm:p-9 shadow-[0_8px_30px_rgba(0,0,0,0.025)] flex flex-col justify-between">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 mb-3">
                <span className="w-1.5 h-1.5 rounded-[2px] bg-[#F6C53C]" />
                <span>Project Overview</span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight mb-4">
                Crafting a lasting visual presence.
              </h2>
              <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600">
                {project.description}
              </p>
            </div>

            <div className="pt-6 mt-6 border-t border-zinc-100 flex flex-wrap items-center gap-2">
              {project.tags?.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-[#fafafa] border border-zinc-200/90 text-[11px] font-semibold text-zinc-700"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>

          {/* Right Card: Interactive Brand Palette OR Impact Highlight */}
          <div className="lg:col-span-5 rounded-[28px] sm:rounded-[34px] bg-[#09090b] text-white border border-zinc-800 hover:border-[#F6C53C]/50 transition-colors p-7 sm:p-9 shadow-xl relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 opacity-15 pointer-events-none hero-dot-pattern" />
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#F6C53C] mb-3">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{project.palette ? 'Brand Color System' : 'Impact Highlight'}</span>
              </div>

              {project.palette ? (
                <>
                  <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white mb-2">
                    Signature Palette
                  </h3>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-6">
                    Click any swatch to copy the official brand color code.
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    {project.palette.map((swatch) => {
                      const isCopied = copiedHex === swatch.hex;
                      return (
                        <button
                          key={swatch.hex}
                          type="button"
                          onClick={() => handleCopyHex(swatch.hex)}
                          className="group/swatch rounded-2xl p-3.5 text-left transition-transform active:scale-95 border border-white/10 hover:border-[#F6C53C] cursor-pointer flex flex-col justify-between h-20"
                          style={{ backgroundColor: swatch.hex }}
                        >
                          <div className="flex items-center justify-between w-full">
                            <span
                              className={`text-xs font-bold ${
                                swatch.lightText ? 'text-white' : 'text-zinc-900'
                              }`}
                            >
                              {swatch.name}
                            </span>
                            <span
                              className={`opacity-70 group-hover/swatch:opacity-100 transition-opacity ${
                                swatch.lightText ? 'text-white' : 'text-zinc-900'
                              }`}
                            >
                              {isCopied ? (
                                <Check className="w-3.5 h-3.5" />
                              ) : (
                                <Copy className="w-3 h-3" />
                              )}
                            </span>
                          </div>
                          <span
                            className={`text-[11px] font-mono font-semibold ${
                              swatch.lightText ? 'text-white/80' : 'text-zinc-800/80'
                            }`}
                          >
                            {isCopied ? 'Copied!' : swatch.hex}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : (
                <div className="pt-4">
                  <span className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight block mb-2">
                    {project.metric}
                  </span>
                  <span className="text-xs text-zinc-400 block">{project.metricLabel}</span>
                </div>
              )}
            </div>
          </div>
        </motion.div>

        {/* Challenge & Solution Contrast Bento */}
        {(project.challenge || project.solution) && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.65 }}
            className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16 sm:mb-24"
          >
            {project.challenge && (
              <div className="rounded-[28px] sm:rounded-[32px] bg-white border border-zinc-200/90 hover:border-[#F6C53C]/80 transition-all p-7 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    The Challenge
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#F6C53C]/20 text-zinc-900 flex items-center justify-center text-xs font-bold">
                    01
                  </span>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">{project.challenge}</p>
              </div>
            )}

            {project.solution && (
              <div className="rounded-[28px] sm:rounded-[32px] bg-white border border-zinc-200/90 hover:border-[#F6C53C]/80 transition-all p-7 sm:p-8 shadow-sm">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-bold uppercase tracking-wider text-zinc-500">
                    The Solution
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#F6C53C] text-black flex items-center justify-center text-xs font-bold shadow-sm">
                    02
                  </span>
                </div>
                <p className="text-sm text-zinc-600 leading-relaxed">{project.solution}</p>
              </div>
            )}
          </motion.div>
        )}

        {/* ============================================================
            FULL VISUAL SHOWCASE GALLERY (Editorial Bento + Slide Deck)
           ============================================================ */}
        {galleryItems.length > 0 && (
          <section className="mb-16 sm:mb-24" id="visual-showcase">
            {/* Gallery Header + Controls */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8 sm:mb-10">
              <div>
                <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 mb-2.5">
                  <span className="w-1.5 h-1.5 rounded-[2px] bg-[#F6C53C]" />
                  <span>Visual Presentation</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-zinc-900 leading-[1.15]">
                  Brand showcase &amp;{' '}
                  <span className="text-[#64748b] font-medium">real-world mockups.</span>
                </h2>
              </div>

              {/* View Mode Switcher: Editorial Grid vs Interactive Deck */}
              <div className="inline-flex items-center p-1 rounded-full bg-white border border-zinc-200/90 shadow-sm self-start md:self-auto">
                <button
                  type="button"
                  onClick={() => setViewMode('editorial')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'editorial'
                      ? 'bg-black text-white shadow-sm'
                      : 'text-zinc-600 hover:text-black'
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Editorial Grid</span>
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('deck')}
                  className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-semibold transition-all cursor-pointer ${
                    viewMode === 'deck'
                      ? 'bg-black text-white shadow-sm'
                      : 'text-zinc-600 hover:text-black'
                  }`}
                >
                  <Presentation className="w-3.5 h-3.5" />
                  <span>Slide Deck</span>
                </button>
              </div>
            </div>

            {/* Category Filter Pills (shown in Editorial Grid mode when multiple sections exist) */}
            {viewMode === 'editorial' && sections.length > 2 && (
              <div className="flex flex-wrap items-center gap-2 mb-8">
                {sections.map((section) => {
                  const isActive = activeSection === section;
                  const count =
                    section === 'All'
                      ? galleryItems.length
                      : galleryItems.filter((item) => item.section === section).length;

                  return (
                    <button
                      key={section}
                      type="button"
                      onClick={() => setActiveSection(section)}
                      className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all cursor-pointer ${
                        isActive
                          ? 'bg-[#F6C53C] border-[#F6C53C] text-black shadow-[0_6px_20px_rgba(246,197,60,0.3)]'
                          : 'bg-white border-zinc-200/90 text-zinc-700 hover:border-[#F6C53C] hover:bg-[#F6C53C]/10'
                      }`}
                    >
                      <span>{section}</span>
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
            )}

            {/* MODE 1: Curated Behance-Style Editorial Bento Grid */}
            {viewMode === 'editorial' ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
                {filteredGallery.map((item, idx) => {
                  const isWide = item.span === 'wide';
                  const slideNumber = String(idx + 1).padStart(2, '0');

                  return (
                    <motion.article
                      key={item.src}
                      layout
                      initial={{ opacity: 0, y: 28 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-50px' }}
                      transition={{
                        duration: 0.55,
                        delay: Math.min((idx % 3) * 0.08, 0.2),
                        ease: [0.21, 0.47, 0.32, 0.98]
                      }}
                      className={`${
                        isWide ? 'md:col-span-2' : 'md:col-span-1'
                      } group rounded-[26px] sm:rounded-[34px] bg-white border border-zinc-200/90 hover:border-[#F6C53C] p-2.5 sm:p-3.5 shadow-[0_8px_30px_rgba(0,0,0,0.03)] hover:shadow-[0_20px_50px_rgba(246,197,60,0.16)] transition-all duration-500 flex flex-col`}
                    >
                      {/* Uncropped 3:2 Artwork Frame */}
                      <button
                        type="button"
                        onClick={() => openLightboxBySrc(item.src)}
                        className="relative w-full aspect-[3/2] rounded-[18px] sm:rounded-[24px] overflow-hidden bg-zinc-950 border border-zinc-100 cursor-zoom-in block"
                        aria-label={`Open ${item.title} in fullscreen viewer`}
                      >
                        <img
                          src={item.src}
                          alt={item.title}
                          loading="lazy"
                          className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                        />

                        {/* Subtle Hover Sheen */}
                        <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 pointer-events-none" />

                        {/* Top-Left Number & Section Pill */}
                        <div className="absolute top-3 sm:top-4 left-3 sm:left-4 flex items-center gap-1.5 pointer-events-none">
                          <span className="px-2.5 py-1 rounded-full bg-black/75 backdrop-blur-md text-[#F6C53C] text-[10px] sm:text-[11px] font-mono font-bold border border-white/10">
                            {slideNumber}
                          </span>
                          {item.section && (
                            <span className="hidden sm:inline-block px-3 py-1 rounded-full bg-black/65 backdrop-blur-md text-white text-[10px] font-semibold border border-white/10">
                              {item.section}
                            </span>
                          )}
                        </div>

                        {/* Top-Right Fullscreen Expand Icon */}
                        <div className="absolute top-3 sm:top-4 right-3 sm:right-4 w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white/95 group-hover:bg-[#F6C53C] text-black flex items-center justify-center shadow-md border border-zinc-200/80 transition-all duration-300 group-hover:scale-110 pointer-events-none">
                          <Maximize2 className="w-3.5 h-3.5" />
                        </div>
                      </button>

                      {/* Editorial Caption Footer */}
                      <div className="px-2.5 sm:px-3.5 pt-4 pb-2 flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-sm sm:text-base font-bold text-zinc-900 tracking-tight group-hover:text-black transition-colors">
                            {item.title}
                          </h3>
                          {item.caption && (
                            <p className="text-xs text-zinc-500 leading-relaxed mt-1 max-w-2xl">
                              {item.caption}
                            </p>
                          )}
                        </div>

                        <button
                          type="button"
                          onClick={() => openLightboxBySrc(item.src)}
                          className="text-[11px] font-semibold text-zinc-400 group-hover:text-black px-2.5 py-1 rounded-full bg-zinc-100/80 group-hover:bg-[#F6C53C] transition-colors flex-shrink-0 cursor-pointer"
                        >
                          Zoom
                        </button>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            ) : (
              /* MODE 2: Interactive Presentation Slide Deck */
              <div className="rounded-[32px] sm:rounded-[44px] bg-[#09090b] border border-zinc-800 p-4 sm:p-6 md:p-8 shadow-2xl relative overflow-hidden">
                <div className="absolute inset-0 opacity-15 pointer-events-none hero-dot-pattern" />

                <div className="relative z-10">
                  {/* Main Slide Stage */}
                  <div className="relative aspect-[3/2] rounded-[20px] sm:rounded-[28px] overflow-hidden bg-black border border-white/10 mb-5">
                    <AnimatePresence mode="wait">
                      <motion.img
                        key={allSlides[deckIndex].src}
                        src={allSlides[deckIndex].src}
                        alt={allSlides[deckIndex].title}
                        initial={{ opacity: 0, scale: 1.02 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.99 }}
                        transition={{ duration: 0.35, ease: 'easeOut' }}
                        onClick={() => setLightboxIndex(deckIndex)}
                        className="w-full h-full object-cover cursor-zoom-in"
                      />
                    </AnimatePresence>

                    {/* Prev / Next Overlay Buttons */}
                    <button
                      type="button"
                      onClick={prevDeck}
                      aria-label="Previous slide"
                      className="absolute left-3 sm:left-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/65 hover:bg-[#F6C53C] text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition-all shadow-lg cursor-pointer"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </button>
                    <button
                      type="button"
                      onClick={nextDeck}
                      aria-label="Next slide"
                      className="absolute right-3 sm:right-5 top-1/2 -translate-y-1/2 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/65 hover:bg-[#F6C53C] text-white hover:text-black border border-white/20 backdrop-blur-md flex items-center justify-center transition-all shadow-lg cursor-pointer"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </button>

                    {/* Fullscreen Trigger */}
                    <button
                      type="button"
                      onClick={() => setLightboxIndex(deckIndex)}
                      aria-label="Fullscreen view"
                      className="absolute top-3 sm:top-5 right-3 sm:right-5 px-3.5 py-2 rounded-full bg-black/70 hover:bg-[#F6C53C] text-white hover:text-black text-xs font-semibold border border-white/15 backdrop-blur-md inline-flex items-center gap-1.5 transition-all cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" />
                      <span className="hidden sm:inline">Fullscreen</span>
                    </button>
                  </div>

                  {/* Active Slide Info Row */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 px-1">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-[11px] font-mono font-bold text-[#F6C53C]">
                          {String(deckIndex + 1).padStart(2, '0')} /{' '}
                          {String(allSlides.length).padStart(2, '0')}
                        </span>
                        <span className="text-zinc-600">•</span>
                        <span className="text-[11px] font-semibold text-zinc-400">
                          {allSlides[deckIndex].section}
                        </span>
                      </div>
                      <h3 className="text-base sm:text-lg font-bold text-white">
                        {allSlides[deckIndex].title}
                      </h3>
                      {allSlides[deckIndex].caption && (
                        <p className="text-xs text-zinc-400 mt-0.5 max-w-2xl">
                          {allSlides[deckIndex].caption}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Scrollable Thumbnail Filmstrip */}
                  <div className="flex items-center gap-2.5 overflow-x-auto pb-2 no-scrollbar">
                    {allSlides.map((slide, idx) => {
                      const isActive = idx === deckIndex;
                      return (
                        <button
                          key={slide.src}
                          type="button"
                          onClick={() => setDeckIndex(idx)}
                          className={`relative flex-shrink-0 w-24 sm:w-28 aspect-[3/2] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                            isActive
                              ? 'border-[#F6C53C] scale-105 opacity-100 shadow-[0_0_20px_rgba(246,197,60,0.35)]'
                              : 'border-white/15 opacity-50 hover:opacity-90'
                          }`}
                          aria-label={`Jump to slide ${idx + 1}: ${slide.title}`}
                        >
                          <img
                            src={slide.src}
                            alt={slide.title}
                            loading="lazy"
                            className="w-full h-full object-cover"
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            )}
          </section>
        )}

        {/* Key Results Section */}
        {project.results && project.results.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.65 }}
            className="mb-20"
          >
            <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 mb-2.5">
              <span className="w-1.5 h-1.5 rounded-[2px] bg-[#F6C53C]" />
              <span>Outcome &amp; Impact</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight mb-6">
              Key Results
            </h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {project.results.map((res, i) => (
                <div
                  key={i}
                  className="p-6 sm:p-7 rounded-[26px] bg-white border border-zinc-200/90 shadow-sm hover:border-[#F6C53C] hover:shadow-[0_14px_35px_rgba(246,197,60,0.12)] transition-all"
                >
                  <div className="w-9 h-9 rounded-xl bg-[#F6C53C]/20 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-5 h-5 text-black" />
                  </div>
                  <p className="text-xs sm:text-sm text-zinc-700 font-medium leading-relaxed">
                    {res}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>

      {/* More Projects */}
      <div className="border-t border-zinc-200/80 py-16 sm:py-20 bg-[#fafafa]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <div className="flex items-center justify-between mb-10">
            <div>
              <div className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 mb-1.5">
                <span className="w-1.5 h-1.5 rounded-[2px] bg-[#F6C53C]" />
                <span>Portfolio</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-bold tracking-tight text-zinc-900">
                More Projects
              </h3>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-white hover:bg-[#F6C53C] border border-zinc-200 hover:border-[#F6C53C] text-xs font-semibold text-zinc-800 hover:text-black transition-all shadow-sm"
            >
              <span>View All</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="rounded-[32px] sm:rounded-[40px] bg-white border border-zinc-200/80 p-6 sm:p-8 md:p-10 shadow-[0_8px_40px_rgba(0,0,0,0.03)]">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-10">
              {otherProjects.map((p) => (
                <ProjectCard key={p.slug} project={p} />
              ))}
            </div>
          </div>
        </div>
      </div>

      <CtaBanner />

      {/* Fullscreen Interactive Lightbox Modal */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={closeLightbox}
            className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-6 md:p-8"
          >
            {/* Lightbox Top Bar */}
            <div
              className="flex items-center justify-between gap-4 text-white max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="px-3 py-1 rounded-full bg-[#F6C53C] text-black text-xs font-mono font-bold flex-shrink-0">
                  {String(lightboxIndex + 1).padStart(2, '0')} /{' '}
                  {String(allSlides.length).padStart(2, '0')}
                </span>
                <div className="truncate">
                  <h4 className="text-sm sm:text-base font-bold text-white truncate">
                    {allSlides[lightboxIndex].title}
                  </h4>
                  {allSlides[lightboxIndex].caption && (
                    <p className="text-[11px] sm:text-xs text-zinc-400 truncate hidden sm:block">
                      {allSlides[lightboxIndex].caption}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={closeLightbox}
                aria-label="Close fullscreen viewer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-[#F6C53C] text-white hover:text-black border border-white/15 flex items-center justify-center transition-all flex-shrink-0 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Center Image Stage */}
            <div
              className="relative flex-1 flex items-center justify-center my-4 max-w-6xl w-full mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={prevLightbox}
                aria-label="Previous image"
                className="absolute left-0 sm:left-2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 hover:bg-[#F6C53C] text-white hover:text-black border border-white/20 flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>

              <AnimatePresence mode="wait">
                <motion.img
                  key={allSlides[lightboxIndex].src}
                  src={allSlides[lightboxIndex].src}
                  alt={allSlides[lightboxIndex].title}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.96 }}
                  transition={{ duration: 0.22 }}
                  className="max-h-[70vh] max-w-full rounded-2xl object-contain shadow-2xl border border-white/10"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={nextLightbox}
                aria-label="Next image"
                className="absolute right-0 sm:right-2 z-10 w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-black/70 hover:bg-[#F6C53C] text-white hover:text-black border border-white/20 flex items-center justify-center transition-all cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Bottom Filmstrip Selector */}
            <div
              className="max-w-6xl w-full mx-auto flex items-center justify-center gap-2 overflow-x-auto pb-1 no-scrollbar"
              onClick={(e) => e.stopPropagation()}
            >
              {allSlides.map((slide, idx) => {
                const isActive = idx === lightboxIndex;
                return (
                  <button
                    key={slide.src}
                    type="button"
                    onClick={() => setLightboxIndex(idx)}
                    className={`flex-shrink-0 w-16 sm:w-20 aspect-[3/2] rounded-lg overflow-hidden border-2 transition-all cursor-pointer ${
                      isActive
                        ? 'border-[#F6C53C] scale-105 opacity-100'
                        : 'border-white/15 opacity-45 hover:opacity-90'
                    }`}
                  >
                    <img
                      src={slide.src}
                      alt={slide.title}
                      className="w-full h-full object-cover"
                    />
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
