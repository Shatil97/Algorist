import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProjectLayout } from '@/components';

export default function NeoBankCore() {
  return (
    <ProjectLayout 
      title="NeoBank Core" 
      description="A comprehensive digital banking platform with intuitive dashboard design and robust system architecture."
    >
      {/* 
        =====================================================
        CUSTOM PROJECT PAGE - NeoBank Core
        =====================================================
        
        This is your custom project page. You have full control
        over the layout and design. Add any sections, components,
        images, videos, or custom styling you want.
        
        The ProjectLayout component provides:
        - Navbar
        - Back to Portfolio button
        - Footer
        
        Everything between <ProjectLayout> tags is your canvas!
        =====================================================
      */}
      
      {/* Example: Hero Section */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag mb-4">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Fintech • Dashboard Design • System Architecture
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              NeoBank Core
            </h1>
            <p className="text-body-lg max-w-3xl">
              A comprehensive digital banking platform with intuitive dashboard design 
              and robust system architecture for modern financial services.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Example: Hero Image */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-video rounded-2xl overflow-hidden"
          >
            <Image
              src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1200&q=80"
              alt="NeoBank Core Dashboard"
              fill
              className="object-cover"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* 
        Add your custom sections below...
        
        Ideas:
        - Project overview
        - Design process
        - Technical details
        - Screenshots gallery
        - Video demos
        - Results & metrics
        - Client testimonial
        - Technologies used
        - Team involved
        - Timeline
        - Challenges & solutions
      */}
      
      {/* Example: Simple Content Section */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              About This Project
            </h2>
            <p className="text-body-lg mb-4">
              Add your custom content here. Describe the project, show your work,
              highlight key features, or tell the story however you want.
            </p>
            <p className="text-body-lg">
              Each project page is completely customizable. You can create unique
              layouts for each project to best showcase your work.
            </p>
          </div>
        </div>
      </section>

    </ProjectLayout>
  );
}
