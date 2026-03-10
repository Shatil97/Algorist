import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { SectionHeader } from './ui';

export default function Portfolio({ projects }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [hoveredId, setHoveredId] = useState(null);

  // Only show first 4 projects
  const displayedProjects = projects.slice(0, 4);

  return (
    <section id="portfolio" className="section-wrapper bg-dark-800" ref={ref}>
      <div className="section-container">
        <SectionHeader
          tag="Portfolio"
          title="Our Work"
          subtitle="A selection of projects where design, development, and strategy came together to solve real problems."
          isInView={isInView}
        />

        {/* Projects Grid - Staggered Layout */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 sm:gap-8 lg:gap-10">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.1 * index }}
              className={`group ${
                index % 2 === 1 ? 'sm:mt-12 lg:mt-16' : ''
              }`}
              onMouseEnter={() => setHoveredId(project.id)}
              onMouseLeave={() => setHoveredId(null)}
            >
              {/* Image Card */}
              <div className="relative overflow-hidden rounded-xl sm:rounded-2xl bg-dark-700 aspect-[4/3]">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className={`object-cover object-top transition-all duration-700 ${
                    hoveredId === project.id 
                      ? 'grayscale-0 scale-105' 
                      : 'grayscale scale-100'
                  }`}
                />

                {/* Gradient Overlay */}
                <div className={`absolute inset-0 bg-gradient-to-t from-dark-900/60 to-transparent transition-opacity duration-500 ${
                  hoveredId === project.id ? 'opacity-40' : 'opacity-60'
                }`} />

                {/* Corner accent */}
                <div className={`absolute top-4 right-4 w-2 h-2 rounded-full transition-all duration-300 ${
                  hoveredId === project.id ? 'bg-primary scale-150' : 'bg-white/30'
                }`} />
              </div>

              {/* Project Info - Below Card */}
              <div className="mt-4 sm:mt-5 flex items-start justify-between gap-4">
                <div className="min-w-0 flex-1">
                  <h3 className="text-lg sm:text-xl font-bold text-white group-hover:text-primary transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-400 mt-1 truncate">
                    {project.description}
                  </p>
                </div>
                {project.view_project && (
                  <Link 
                    href={`/projects/${project.view_project}`}
                    className="flex-shrink-0 text-sm text-primary hover:text-primary-light transition-colors duration-200 flex items-center gap-1 group/link"
                  >
                    View
                    <svg className="w-4 h-4 transform group-hover/link:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </Link>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* View All Button - Hidden for now */}
        {/* <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center mt-12 sm:mt-16"
        >
          <motion.button
            className="btn-secondary inline-flex items-center gap-2"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            View All Projects
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
            </svg>
          </motion.button>
        </motion.div> */}
      </div>
    </section>
  );
}
