import { motion } from 'framer-motion';
import Image from 'next/image';
import { ProjectLayout } from '@/components';

export default function ClinicOS() {
  return (
    <ProjectLayout 
      title="ClinicOS" 
      description="The Clinic That Learned to Breathe Again"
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
              Healthcare • Dashboard • Operations
            </span>
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6">
              ClinicOS
            </h1>
            <p className="text-body-lg max-w-3xl italic text-gray-300">
              "Three weeks. One dashboard. Zero chaos."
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
              src="/projects_images/clinicos.png"
              alt="ClinicOS Dashboard"
              fill
              className="object-cover object-top"
              priority
            />
          </motion.div>
        </div>
      </section>

      {/* The Man Behind the Mess */}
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
                The Man Behind the Mess
              </h2>
              <p className="text-body-lg mb-6">
                Dr. Julian Smith was a good doctor. Everyone who knew him said so — his patients, his staff, 
                even the pharmaceutical reps who waited forty minutes past their scheduled slot just to see him.
              </p>
              <p className="text-body-lg mb-6">
                But Dr. Julian Smith was a terrible administrator. Not because he lacked intelligence. Not because he didn't care. 
                But because somewhere between managing seven doctors, hundreds of patients, a billing cycle, and a front desk 
                that ran on caffeine and controlled panic — he had simply run out of hours.
              </p>
              <p className="text-body-lg mb-6">
                His clinic was busy. On paper, it was thriving. But every evening, long after the last patient had left, 
                Julian would sit at his desk surrounded by folders, sticky notes, and a whiteboard so full of erased and 
                rewritten appointments that it had turned a permanent shade of grey.
              </p>
              <blockquote className="border-l-4 border-primary pl-6 py-2 my-8">
                <p className="text-xl text-gray-300 italic">
                  There has to be a better way.
                </p>
              </blockquote>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Before: The Organised Chaos */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
              Before: The Organised Chaos Nobody Could See Through
            </h2>
            <p className="text-body-lg mb-8 max-w-3xl">
              Monday mornings at the clinic had a particular kind of energy. Not the good kind.
            </p>
            <div className="grid md:grid-cols-2 gap-6">
              {[
                "The receptionist would arrive to find a trail of voicemails — patients calling to confirm, reschedule, cancel. She'd update the whiteboard. Then a doctor would change their availability. She'd update it again.",
                "Dr. Julian was doing rounds with a printout of the day's schedule — already outdated by the time it left the printer. He'd stop at Room 3 expecting a cardiology consult and find the room empty.",
                "Revenue figures were updated manually every Friday. The office manager would cross-reference paper invoices against a spreadsheet, producing a weekly summary already a week behind.",
                "He didn't know, on any given Tuesday, how much his clinic had earned that month. He didn't know how many rooms were occupied right now.",
                "His clinic was running on guesswork, goodwill, and the extraordinary patience of his staff."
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
          </motion.div>
        </div>
      </section>

      {/* The Email */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-8">
                The Email That Started Everything
              </h2>
              <div className="bg-dark-700 p-8 rounded-2xl text-left">
                <p className="text-gray-400 text-sm mb-4">From: Dr. Julian Smith</p>
                <blockquote className="text-xl text-gray-300 italic">
                  "My clinic is busy but I feel blind. I don't know what's happening until after it's happened. 
                  I need to be able to see my own business."
                </blockquote>
              </div>
              <p className="text-body-lg mt-8">
                Three sentences. Three weeks later, his clinic was a different place.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Week One */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-semibold">Week One</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 mt-2">
                We Watched Before We Built
              </h2>
              <p className="text-body-lg mb-6">
                Most agencies would have opened a laptop on day one. We opened a notepad.
              </p>
              <p className="text-body-lg mb-6">
                The entire first week belonged to observation. We arrived Monday morning, sat quietly in the corner 
                of the waiting room, and simply watched. We watched the receptionist field three phone calls while 
                simultaneously updating the whiteboard and answering a question shouted from the hallway.
              </p>
              <div className="bg-dark-700 p-8 rounded-2xl my-8">
                <div className="text-5xl font-bold text-primary mb-2">23</div>
                <p className="text-gray-300">
                  That's how many times in a single day someone at the front desk said "let me find out and call you back." 
                  Twenty-three full stops in the clinic's momentum.
                </p>
              </div>
              <p className="text-body-lg">
                By Friday of week one, we didn't have a single screen designed. But we had something more valuable — 
                we understood exactly what the problem was. Not the symptom. The root. 
                <span className="text-white font-semibold"> The clinic wasn't understaffed. It wasn't mismanaged. It was informationally blind.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Week Two */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-semibold">Week Two</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 mt-2">
                We Built the Whole Thing
              </h2>
              <p className="text-body-lg mb-6">
                Week two was heads down, doors closed, coffee going cold on the desk.
              </p>
              <p className="text-body-lg mb-6">
                Armed with everything we'd learned in week one, we designed and built ClinicOS in five days. 
                Not a prototype. Not a wireframe. The real thing.
              </p>
              <div className="grid sm:grid-cols-2 gap-4 my-8">
                {[
                  { title: 'Dashboard', desc: 'Four numbers front and centre, always live: appointments today, active patients, total revenue, average wait time.' },
                  { title: 'Appointment Board', desc: 'Real-time updates. The moment a booking changed, every screen in the building reflected it.' },
                  { title: 'Live Clinic Status', desc: 'A rolling log of everything happening right now. Patient checked in. Payment received. Lab result uploaded.' },
                  { title: 'Live Billing', desc: 'Revenue became a live number, not a Friday ritual. The moment a payment came in, the figure moved.' }
                ].map((feature, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.1 }}
                    className="p-6 bg-dark-600 rounded-xl"
                  >
                    <h3 className="text-white font-semibold mb-2">{feature.title}</h3>
                    <p className="text-gray-400 text-sm">{feature.desc}</p>
                  </motion.div>
                ))}
              </div>
              <p className="text-body-lg">
                By Sunday evening, the application was built, tested, and ready.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Week Three */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <span className="text-primary font-semibold">Week Three</span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 mt-2">
                We Handed It Over and Stayed to Watch
              </h2>
              <p className="text-body-lg mb-6">
                We didn't drop a link in an email and disappear. We came back on Monday morning 
                and sat with the team through the transition.
              </p>
              <p className="text-body-lg mb-6">
                The first hour was training. It took less than that. The interface was clean enough 
                that the receptionist was navigating it confidently by mid-morning. The doctors needed even less time.
              </p>
              <p className="text-body-lg">
                By Friday of week three — exactly twenty-one days after Dr. Julian had sent us that email — 
                we handed over a fully live, fully running system. 
                <span className="text-white font-semibold"> No punch list. No known issues. No "we'll fix that in the next version." Done.</span>
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Results */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-4 text-center">
              After: The Clinic That Learned to Breathe Again
            </h2>
            <p className="text-body-lg text-center max-w-3xl mx-auto mb-12">
              The change didn't arrive dramatically. It arrived the way most real change does — 
              quietly, in the texture of an ordinary morning.
            </p>
            <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { metric: '28→12', unit: 'min', label: 'Average patient wait time' },
                { metric: '40%', unit: '', label: 'Revenue visibility improvement' },
                { metric: '0', unit: '', label: 'Double-bookings' },
                { metric: '7 PM', unit: '', label: 'Dr. Julian leaves on time' }
              ].map((stat, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className="text-center p-6 bg-dark-700 rounded-2xl"
                >
                  <div className="text-3xl sm:text-4xl font-bold text-primary mb-1">
                    {stat.metric}<span className="text-lg">{stat.unit}</span>
                  </div>
                  <div className="text-gray-400 text-sm">{stat.label}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Change */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <p className="text-body-lg mb-6">
                The Monday after launch, the receptionist arrived at 7:45 AM, opened the dashboard, 
                and saw the day already organised in front of her. Appointments confirmed. Statuses clear. 
                No binder to hunt through. No whiteboard to decipher.
              </p>
              <blockquote className="border-l-4 border-primary pl-6 py-2 my-8">
                <p className="text-xl text-gray-300 italic">
                  She said later it felt like someone had turned the volume down.
                </p>
              </blockquote>
              <p className="text-body-lg mb-6">
                Dr. Julian stopped carrying a printed schedule. He'd check the dashboard between consultations — 
                thirty seconds to see who was waiting, in which room, for how long. The hallway questions stopped. 
                The five-minute gaps dissolved.
              </p>
              <p className="text-body-lg">
                Sarah got her Fridays back. And Dr. Julian Smith — for the first time in three years — 
                left the clinic before 7 PM. Five days in a row.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Takeaway */}
      <section className="py-16 bg-dark-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="max-w-3xl mx-auto text-center"
          >
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6">
              What Three Weeks Taught Us
            </h2>
            <p className="text-body-lg mb-6">
              There's a version of this project that could have taken six months. More meetings, more revisions, 
              more rounds of approval, more features nobody asked for.
            </p>
            <p className="text-body-lg mb-6">
              We chose a different version. One week to truly understand the problem. One week to build the solution. 
              One week to make sure it actually worked in the hands of real people.
            </p>
            <p className="text-body-lg mb-8">
              The work was never complicated. It just needed someone willing to sit in the corner and watch — 
              before they ever started to build.
            </p>
            <div className="bg-primary/10 p-8 rounded-2xl">
              <p className="text-2xl text-primary font-bold">
                Three weeks. One dashboard. Zero chaos.
              </p>
              <p className="text-gray-400 mt-2">That's ClinicOS.</p>
            </div>
          </motion.div>
        </div>
      </section>

    </ProjectLayout>
  );
}
