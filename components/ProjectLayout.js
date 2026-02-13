import Head from 'next/head';
import { motion } from 'framer-motion';
import { useRouter } from 'next/router';
import { Navbar, Footer } from '@/components';

export default function ProjectLayout({ children, title, description }) {
  const router = useRouter();

  const handleBackClick = (e) => {
    e.preventDefault();
    router.push('/#portfolio', undefined, { scroll: false }).then(() => {
      setTimeout(() => {
        const portfolioSection = document.getElementById('portfolio');
        if (portfolioSection) {
          portfolioSection.scrollIntoView({ behavior: 'instant' });
        }
      }, 100);
    });
  };

  return (
    <>
      <Head>
        <title>{title} | Algorist</title>
        {description && <meta name="description" content={description} />}
      </Head>

      <main className="min-h-screen bg-dark-900">
        <Navbar />
        
        {/* Back to Portfolio */}
        <div className="pt-32 pb-8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <a 
                href="/#portfolio"
                onClick={handleBackClick}
                className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                </svg>
                Back to Portfolio
              </a>
            </motion.div>
          </div>
        </div>

        {/* Custom Project Content */}
        {children}

        <Footer />
      </main>
    </>
  );
}
