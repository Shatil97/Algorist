import Head from 'next/head';
import {
  Navbar,
  Hero,
  About,
  Process,
  Services,
  Portfolio,
  Testimonials,
  Contact,
  Footer,
} from '@/components';
import projects from '@/data/projects.json';

export default function Home({ projectsData }) {
  return (
    <>
      <Head>
        <title>Algorist | Design. Build. Automate.</title>
        <meta name="description" content="Algorist is a digital agency focused on designing thoughtful experiences, building reliable platforms, and automating systems that help people and organizations grow." />
        <meta property="og:title" content="Algorist | Design. Build. Automate." />
        <meta property="og:description" content="We help turn ideas into powerful digital experiences." />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="Algorist | Design. Build. Automate." />
        <meta name="twitter:description" content="We help turn ideas into powerful digital experiences." />
      </Head>

      <main className="min-h-screen bg-dark-900">
        <Navbar />
        <Hero />
        <About />
        <Services />
        <Process />
        <Portfolio projects={projectsData} />
        <Testimonials />
        <Contact />
        <Footer />
      </main>
    </>
  );
}

// Load projects data at build time
export async function getStaticProps() {
  return {
    props: {
      projectsData: projects,
    },
  };
}
