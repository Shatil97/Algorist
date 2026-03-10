import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProjectLayout } from '@/components';

export default function DrJulianVance() {
  return (
    <ProjectLayout 
      title="Dr. Julian Vance" 
      description="The Page That Put a Healer on the Map"
    >
      {/* Hero Section */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-tag mb-4">
              <span className="w-2 h-2 bg-primary rounded-full" />
              Healthcare • Landing Page • Conversion
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              Dr. Julian Vance
            </h1>
            <p className="text-body-lg max-w-3xl italic text-gray-300">
              "The Doctor Was Invisible Online. We Changed That."
            </p>
          </motion.div>
        </div>
      </section>

      {/* Hero Image */}
      <section className="pb-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative aspect-video rounded-2xl overflow-hidden bg-dark-700"
          >
            <Image
              src="/projects_images/doctorlandingpage.png"
              alt="Dr. Julian Vance Landing Page"
              fill
              className="object-cover object-top"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* The Challenge */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                The Challenge
              </h2>
              <p className="text-body-lg mb-6">
                When Dr. Julian Vance first reached out to us, he was frustrated — and honestly, rightfully so. 
                He had spent eleven years building one of the most respected integrative medicine practices in the city. 
                His patients adored him. His results were real. Word-of-mouth kept him afloat, sure — but that was also the problem. 
                Word of mouth has a ceiling.
              </p>
              <blockquote className="border-l-4 border-primary pl-6 py-2 my-8">
                <p className="text-xl text-gray-300 italic">
                  "I Google myself and I feel embarrassed. There's nothing there that actually represents who I am or what I do."
                </p>
              </blockquote>
              <p className="text-body-lg">
                That hit us. Here's a man with a waiting room full of grateful patients, and yet — online — he was essentially a ghost.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Before: The Invisible Doctor */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              Before: The Invisible Doctor
            </h2>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "His only online presence was a half-filled Zocdoc profile and a Facebook page last updated in 2021.",
                "New patients who searched for him found nothing compelling — no story, no trust signals, no clear reason to book.",
                "He was losing prospective patients daily to competitors who had polished, professional websites — even if those doctors were objectively less qualified.",
                "His front desk was spending 2–3 hours a day answering basic phone inquiries about services, insurance, and appointment types.",
                "Referral partners had nothing to share. No clean link. No credibility page. Just a phone number."
              ].map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="flex items-start gap-4 p-4 bg-dark-700 rounded-xl"
                >
                  <span className="flex-shrink-0 w-8 h-8 bg-red-500/20 text-red-400 rounded-full flex items-center justify-center text-sm font-bold">
                    ✕
                  </span>
                  <p className="text-gray-300">{item}</p>
                </motion.div>
              ))}
            </div>
            <p className="text-body-lg mt-8 text-center text-gray-400">
              He was brilliant behind closed doors. But online? He didn't exist.
            </p>
          </motion.div>
        </div>
      </section>

      {/* What We Built */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
                What We Built
              </h2>
              <p className="text-body-lg mb-6">
                We designed Dr. Vance a focused, conversion-driven landing page — not a bloated 10-page website, 
                just one powerful, purposeful page.
              </p>
              <p className="text-body-lg mb-6">
                It opened with a clear headline that spoke directly to his ideal patient. It told his story with warmth and authority. 
                It showcased his specialties, his philosophy of care, patient testimonials, his credentials — and ended with a 
                frictionless booking button connected directly to his scheduling system.
              </p>
              <div className="flex flex-wrap gap-3 my-8">
                {['Clean Design', 'Trustworthy', 'Mobile-First', 'SEO Optimized', 'Fast Loading', 'Conversion-Focused'].map((tag) => (
                  <span key={tag} className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
                    {tag}
                  </span>
                ))}
              </div>
              <p className="text-body-lg">
                We also made sure it loaded fast on mobile, ranked for his local search terms, and gave referral partners 
                something they were proud to send people to.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8 text-center">
              After: The Phone Started Ringing Differently
            </h2>
            <p className="text-body-lg text-center max-w-3xl mx-auto mb-12">
              Within six weeks of the page going live, things shifted.
            </p>
            <div className="grid sm:grid-cols-3 gap-8">
              {[
                { metric: '40%', label: 'Increase in new patient inquiries' },
                { metric: '2-3 hrs', label: 'Saved daily on phone inquiries' },
                { metric: '3+', label: 'Referral partners re-engaged' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-8 bg-dark-700 rounded-2xl"
                >
                  <div className="text-4xl sm:text-5xl font-bold text-primary mb-2">{stat.metric}</div>
                  <div className="text-gray-400">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Testimonial */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <blockquote className="text-xl sm:text-2xl text-gray-300 italic mb-8">
              "I had a new patient today who said she almost went to someone else — then she found my page and said 
              it felt different. More human. She said it felt like she already knew me. That's exactly what I wanted."
            </blockquote>
            <div className="flex items-center justify-center gap-4">
              <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center">
                <span className="text-primary font-bold">JV</span>
              </div>
              <div className="text-left">
                <div className="text-white font-semibold">Dr. Julian Vance</div>
                <div className="text-gray-400 text-sm">Integrative Medicine Practitioner</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Takeaway */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              The Takeaway
            </h2>
            <p className="text-body-lg">
              A landing page isn't a vanity project. For Dr. Julian Vance, it became the hardest working member of his team — 
              available 24/7, never calling in sick, converting strangers into trusting patients before they ever walked through the door.
            </p>
            <p className="text-xl text-primary font-semibold mt-8">
              This is why we do what we do.
            </p>
          </motion.div>
        </div>
      </section>

    </ProjectLayout>
  );
}
