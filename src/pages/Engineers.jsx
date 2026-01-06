import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Instagram, Linkedin, Quote, ArrowRight, Music } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { engineers, sessionMusicians } from '../data/siteData'

const Engineers = () => {
  return (
    <>
      {/* Hero */}
      <section className="pt-32 pb-20 bg-deep-black">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center"
          >
            <h1 className="text-5xl md:text-7xl font-heading tracking-wider text-white mb-6">
              THE <span className="text-brand-red">TEAM</span>
            </h1>
            <p className="text-xl text-gray-light max-w-2xl mx-auto">
              Meet the experienced engineers behind the sound. Our team brings decades of combined experience to every project.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Engineers */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Engineers"
            subtitle="The team behind the sound"
          />

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {engineers.map((engineer, index) => (
              <motion.div
                key={engineer.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-deep-black rounded-2xl overflow-hidden border border-white/5 hover:border-brand-red/30 transition-all group"
              >
                {/* Photo */}
                <div className="relative aspect-square overflow-hidden">
                  <img
                    src={engineer.image}
                    alt={engineer.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-transparent to-transparent" />

                  {/* Social Links */}
                  <div className="absolute bottom-4 right-4 flex gap-2">
                    <a
                      href={`https://instagram.com/${engineer.social.instagram}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-brand-red transition-colors"
                    >
                      <Instagram className="w-5 h-5" />
                    </a>
                    <a
                      href={`https://linkedin.com/in/${engineer.social.linkedin}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-brand-red transition-colors"
                    >
                      <Linkedin className="w-5 h-5" />
                    </a>
                  </div>
                </div>

                {/* Info */}
                <div className="p-8">
                  <h3 className="text-2xl font-heading tracking-wider text-white mb-1">
                    {engineer.name}
                  </h3>
                  <p className="text-brand-red text-sm font-medium uppercase tracking-wider mb-4">
                    {engineer.role}
                  </p>

                  <p className="text-gray-light text-sm mb-6">{engineer.credits}</p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {engineer.specialties.map((specialty) => (
                      <span
                        key={specialty}
                        className="px-3 py-1 bg-white/5 text-gray-light text-xs rounded-full"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  {/* Quote */}
                  <div className="relative bg-section-dark rounded-xl p-4">
                    <Quote className="absolute top-2 left-2 w-6 h-6 text-brand-red/20" />
                    <p className="text-white/70 text-sm italic pl-6">"{engineer.quote}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Session Musicians */}
      <section className="section-padding bg-deep-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Session Musicians"
            subtitle="Professional musicians available for your projects"
          />

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
            {sessionMusicians.map((musician, index) => (
              <motion.div
                key={musician.instrument}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-section-dark rounded-xl p-6 text-center border border-white/5 hover:border-brand-red/30 transition-all"
              >
                <div className="w-14 h-14 bg-brand-red/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Music className="w-7 h-7 text-brand-red" />
                </div>
                <h4 className="text-white font-medium mb-1">{musician.instrument}</h4>
                <p className="text-gray-light text-sm">{musician.name}</p>
              </motion.div>
            ))}
          </div>

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-light mt-8"
          >
            Need a specific instrument or musician? <Link to="/contact" className="text-brand-red hover:underline">Contact us</Link> for custom arrangements.
          </motion.p>
        </div>
      </section>

      {/* Why Work With Us */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Why Work With Us"
            subtitle="What sets our team apart"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              {
                title: 'Experience',
                desc: 'Combined 30+ years in the industry',
                icon: '🎯',
              },
              {
                title: 'Versatility',
                desc: 'Expertise across all genres',
                icon: '🎨',
              },
              {
                title: 'Collaboration',
                desc: 'We work with you, not just for you',
                icon: '🤝',
              },
              {
                title: 'Results',
                desc: '500+ successful projects delivered',
                icon: '🏆',
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-deep-black rounded-xl p-8 border border-white/5 text-center"
              >
                <div className="text-4xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-heading tracking-wider text-white mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-light text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-red">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading tracking-wider text-white mb-6">
            WORK WITH THE BEST
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Our team is ready to bring your vision to life. Let's create something amazing together.
          </p>
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-brand-red font-bold uppercase tracking-wider hover:bg-gray-100 transition-all"
          >
            Book a Session
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}

export default Engineers
