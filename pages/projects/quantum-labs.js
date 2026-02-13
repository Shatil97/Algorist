import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProjectLayout } from '@/components';

export default function QuantumLabs() {
  return (
    <ProjectLayout 
      title="Quantum Labs" 
      description="A research collaboration platform featuring advanced data visualization tools."
    >
      {/* Add your custom project content here */}
      
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag mb-4">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Research • Data Visualization • Web Platform
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Quantum Labs
            </h1>
            <p className="text-body-lg max-w-3xl">
              A research collaboration platform featuring advanced data visualization 
              tools for scientific breakthroughs.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-video rounded-2xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1518770660439-4636190af475?w=1200&q=80"
              alt="Quantum Labs"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* Customize this page with your unique content */}

    </ProjectLayout>
  );
}
