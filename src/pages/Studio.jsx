import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Play, Users, Ruler, Check, ArrowRight } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { studioRooms, equipment } from '../data/siteData'

const Studio = () => {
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
              THE <span className="text-brand-red">STUDIO</span>
            </h1>
            <p className="text-xl text-gray-light max-w-2xl mx-auto">
              World-class facility in the heart of Jakarta. Designed for professional results with premium equipment and acoustic treatment.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Rooms */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Rooms"
            subtitle="Each space designed for specific recording needs"
          />

          <div className="space-y-20">
            {studioRooms.map((room, index) => (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                  index % 2 === 1 ? 'lg:flex-row-reverse' : ''
                }`}
              >
                {/* Image */}
                <div className={index % 2 === 1 ? 'lg:order-2' : ''}>
                  <div className="relative group">
                    <div className="aspect-video rounded-2xl overflow-hidden">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    {room.badge && (
                      <span className="absolute top-4 left-4 px-4 py-2 bg-accent-gold text-black text-sm font-bold rounded-full">
                        {room.badge}
                      </span>
                    )}
                  </div>
                </div>

                {/* Content */}
                <div className={index % 2 === 1 ? 'lg:order-1' : ''}>
                  <h2 className="text-4xl font-heading tracking-wider text-white mb-4">
                    {room.name}
                  </h2>
                  <p className="text-gray-light text-lg mb-6">{room.description}</p>

                  {/* Stats */}
                  <div className="flex gap-6 mb-6">
                    <div className="flex items-center gap-2">
                      <Ruler className="w-5 h-5 text-brand-red" />
                      <span className="text-white">{room.size}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Users className="w-5 h-5 text-brand-red" />
                      <span className="text-white">{room.capacity}</span>
                    </div>
                  </div>

                  {/* Features */}
                  <div className="bg-deep-black rounded-xl p-6 border border-white/5">
                    <h4 className="text-white font-medium mb-4">Features:</h4>
                    <ul className="grid grid-cols-2 gap-3">
                      {room.features.map((feature) => (
                        <li key={feature} className="flex items-center gap-2 text-gray-light">
                          <Check className="w-5 h-5 text-brand-red flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Equipment */}
      <section className="section-padding bg-deep-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Gear"
            subtitle="Premium equipment for premium results"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Microphones */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-section-dark rounded-2xl p-8 border border-white/5"
            >
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">🎙️</span>
              </div>
              <h3 className="text-2xl font-heading tracking-wider text-white mb-4">
                Microphones
              </h3>
              <ul className="space-y-3">
                {equipment.microphones.map((item) => (
                  <li key={item} className="text-gray-light text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Preamps & Outboard */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="bg-section-dark rounded-2xl p-8 border border-white/5"
            >
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">🎛️</span>
              </div>
              <h3 className="text-2xl font-heading tracking-wider text-white mb-4">
                Preamps & Outboard
              </h3>
              <ul className="space-y-3">
                {equipment.preamps.map((item) => (
                  <li key={item} className="text-gray-light text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* DAW & Plugins */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="bg-section-dark rounded-2xl p-8 border border-white/5"
            >
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">💻</span>
              </div>
              <h3 className="text-2xl font-heading tracking-wider text-white mb-4">
                DAW & Plugins
              </h3>
              <ul className="space-y-3">
                {equipment.daw.map((item) => (
                  <li key={item} className="text-gray-light text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>

            {/* Monitoring */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="bg-section-dark rounded-2xl p-8 border border-white/5"
            >
              <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center mb-6">
                <span className="text-2xl">🔊</span>
              </div>
              <h3 className="text-2xl font-heading tracking-wider text-white mb-4">
                Monitoring
              </h3>
              <ul className="space-y-3">
                {equipment.monitoring.map((item) => (
                  <li key={item} className="text-gray-light text-sm flex items-center gap-2">
                    <div className="w-1.5 h-1.5 bg-brand-red rounded-full" />
                    {item}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Virtual Tour */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Virtual Tour"
            subtitle="Take a look inside SoundForge Studio"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative aspect-video rounded-2xl overflow-hidden bg-deep-black"
          >
            <img
              src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1920"
              alt="Studio Tour"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-black/50 flex items-center justify-center">
              <button className="w-20 h-20 bg-brand-red rounded-full flex items-center justify-center hover:bg-brand-red-light transition-colors group">
                <Play className="w-8 h-8 text-white ml-1 group-hover:scale-110 transition-transform" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-red">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading tracking-wider text-white mb-6">
            READY TO RECORD?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Experience our world-class facility. Book a session or schedule a studio visit.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/booking"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 bg-white text-brand-red font-bold uppercase tracking-wider hover:bg-gray-100 transition-all"
            >
              Book a Session
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 px-10 py-5 border-2 border-white text-white font-bold uppercase tracking-wider hover:bg-white/10 transition-all"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}

export default Studio
