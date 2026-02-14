import Head from 'next/head';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { Navbar, Footer } from '@/components';
import fs from 'fs';
import path from 'path';

export default function ProjectDetails({ project }) {
  const router = useRouter();

  const handleBackClick = (e) => {
    e.preventDefault();
    router.push('/#portfolio', undefined, { scroll: false }).then(() => {
      // Wait for navigation then scroll to portfolio section
      setTimeout(() => {
        const portfolioSection = document.getElementById('portfolio');
        if (portfolioSection) {
          portfolioSection.scrollIntoView({ behavior: 'instant' });
        }
      }, 100);
    });
  };

  if (!project) {
    return (
      <>
        <Head>
          <title>Project Not Found | Algorist</title>
        </Head>
        <main className="min-h-screen bg-dark-900">
          <Navbar />
          <div className="pt-32 pb-20 text-center">
            <h1 className="text-4xl font-bold text-white mb-4">Project Not Found</h1>
            <a href="/#portfolio" onClick={handleBackClick} className="btn-primary">
              Back to Portfolio
            </a>
          </div>
          <Footer />
        </main>
      </>
    );
  }

  return (
    <>
      <Head>
        <title>{project.title} | Algorist</title>
        <meta name="description" content={project.description} />
      </Head>

      <main className="min-h-screen bg-dark-900">
        <Navbar />
        
        {/* Hero Section */}
        <section className="pt-32 pb-16 sm:pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Back Link */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <a 
                href="/#portfolio"
                onClick={handleBackClick}
                className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors mb-8 cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Portfolio
              </a>
            </motion.div>

            {/* Project Header */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-10 sm:mb-16"
            >
              <span className="section-tag mb-4">
                <span className="w-2 h-2 bg-primary rounded-full" />
                {project.category}
              </span>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
                {project.title}
              </h1>
              <p className="text-body-lg max-w-3xl">
                {project.description}
              </p>
            </motion.div>

            {/* Hero Image */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative aspect-video rounded-2xl overflow-hidden"
            >
              <Image
                src={project.heroImage || project.image}
                alt={project.title}
                fill
                className="object-cover"
                priority
              />
            </motion.div>
          </div>
        </section>

        {/* Project Details */}
        <section className="py-16 sm:py-20 bg-dark-800">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-12">
                {/* Overview */}
                {project.overview && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Overview</h2>
                    <p className="text-body-lg">{project.overview}</p>
                  </motion.div>
                )}

                {/* Challenge */}
                {project.challenge && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">The Challenge</h2>
                    <p className="text-body-lg">{project.challenge}</p>
                  </motion.div>
                )}

                {/* Solution */}
                {project.solution && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">Our Solution</h2>
                    <p className="text-body-lg">{project.solution}</p>
                  </motion.div>
                )}

                {/* Features */}
                {project.features && project.features.length > 0 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6 }}
                  >
                    <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">Key Features</h2>
                    <div className="grid sm:grid-cols-2 gap-4">
                      {project.features.map((feature, index) => (
                        <div 
                          key={index}
                          className="card card-hover p-4 flex items-start gap-3"
                        >
                          <div className="w-8 h-8 rounded-lg bg-primary/20 flex items-center justify-center flex-shrink-0">
                            <svg className="w-4 h-4 text-primary" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </div>
                          <span className="text-gray-300">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </div>

              {/* Sidebar */}
              <div className="lg:col-span-1">
                <motion.div
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6 }}
                  className="card p-6 sticky top-24"
                >
                  <h3 className="text-lg font-bold text-white mb-6">Project Details</h3>
                  
                  <div className="space-y-4">
                    {project.client && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Client</p>
                        <p className="text-white">{project.client}</p>
                      </div>
                    )}
                    
                    {project.year && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Year</p>
                        <p className="text-white">{project.year}</p>
                      </div>
                    )}
                    
                    {project.duration && (
                      <div>
                        <p className="text-sm text-gray-500 mb-1">Duration</p>
                        <p className="text-white">{project.duration}</p>
                      </div>
                    )}
                    
                    {project.services && project.services.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Services</p>
                        <div className="flex flex-wrap gap-2">
                          {project.services.map((service, index) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-primary-light/20 text-primary-light text-sm rounded-full"
                            >
                              {service}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}

                    {project.technologies && project.technologies.length > 0 && (
                      <div>
                        <p className="text-sm text-gray-500 mb-2">Technologies</p>
                        <div className="flex flex-wrap gap-2">
                          {project.technologies.map((tech, index) => (
                            <span 
                              key={index}
                              className="px-3 py-1 bg-dark-700 text-gray-300 text-sm rounded-full border border-white/10"
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {project.liveUrl && (
                    <a 
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-primary w-full mt-6 flex items-center justify-center gap-2"
                    >
                      View Live Site
                      <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                    </a>
                  )}
                </motion.div>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery */}
        {project.gallery && project.gallery.length > 0 && (
          <section className="py-16 sm:py-20">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl font-bold text-white mb-8"
              >
                Project Gallery
              </motion.h2>
              <div className="grid sm:grid-cols-2 gap-6">
                {project.gallery.map((image, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="relative aspect-video rounded-xl overflow-hidden"
                  >
                    <Image
                      src={image}
                      alt={`${project.title} screenshot ${index + 1}`}
                      fill
                      className="object-cover"
                    />
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* Results */}
        {project.results && project.results.length > 0 && (
          <section className="py-16 sm:py-20 bg-dark-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <motion.h2
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center"
              >
                Results & Impact
              </motion.h2>
              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {project.results.map((result, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="card text-center p-6"
                  >
                    <div className="text-3xl sm:text-4xl font-bold text-primary mb-2">
                      {result.value}
                    </div>
                    <p className="text-gray-400 text-sm">{result.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="py-16 sm:py-20">
          <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4">
                Interested in working together?
              </h2>
              <p className="text-body-lg mb-8">
                Let&apos;s discuss how we can help bring your vision to life.
              </p>
              <Link href="/#contact" className="btn-primary">
                Start a Project
              </Link>
            </motion.div>
          </div>
        </section>

        <Footer />
      </main>
    </>
  );
}

// Get paths for all projects
export async function getStaticPaths() {
  const projectsPath = path.join(process.cwd(), 'data', 'projects.json');
  const projects = JSON.parse(fs.readFileSync(projectsPath, 'utf-8'));
  
  // List of slugs that already have their own static JS files in pages/projects/
  const existingFiles = [
    'neobank-core',
    'sentinel-ai',
    'lumina-commerce',
    'vital-sync',
    'atlas-navigator',
    'quantum-labs'
  ];

  const paths = projects
    .filter(p => p.view_project && !existingFiles.includes(p.view_project))
    .map(project => ({
      params: { slug: project.view_project }
    }));

  return { paths, fallback: false };
}

// Get project data
export async function getStaticProps({ params }) {
  const { slug } = params;
  
  // Get basic project info
  const projectsPath = path.join(process.cwd(), 'data', 'projects.json');
  const projects = JSON.parse(fs.readFileSync(projectsPath, 'utf-8'));
  const basicProject = projects.find(p => p.view_project === slug);
  
  if (!basicProject) {
    return { notFound: true };
  }

  // Try to load detailed project info if available
  const detailsPath = path.join(process.cwd(), 'data', 'project-details', `${slug}.json`);
  let projectDetails = {};
  
  try {
    if (fs.existsSync(detailsPath)) {
      projectDetails = JSON.parse(fs.readFileSync(detailsPath, 'utf-8'));
    }
  } catch (error) {
    console.log(`No detailed info for ${slug}`);
  }

  // Merge basic and detailed info
  const project = { ...basicProject, ...projectDetails };

  return {
    props: { project }
  };
}
