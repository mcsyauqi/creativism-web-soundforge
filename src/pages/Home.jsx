import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Mic, Sliders, Disc, Music, Play, ArrowRight, Quote, ChevronLeft, ChevronRight } from 'lucide-react'
import { useState } from 'react'
import SectionHeader from '../components/SectionHeader'
import AudioPlayer from '../components/AudioPlayer'
import AudioWaveform from '../components/AudioWaveform'
import { stats, services, studioRooms, portfolio, testimonials, clientLogos } from '../data/siteData'

const serviceIcons = {
  Mic: Mic,
  Sliders: Sliders,
  Disc: Disc,
  Music: Music,
}

const Home = () => {
  const [currentSlide, setCurrentSlide] = useState(0)

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % studioRooms.length)
  }

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + studioRooms.length) % studioRooms.length)
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background Video / Image */}
        <div className="absolute inset-0 z-0">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url('https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?w=1920')`,
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-b from-deep-black/70 via-deep-black/50 to-deep-black" />
          <div className="absolute inset-0 grain-overlay" />
        </div>

        {/* Waveform Background */}
        <div className="absolute bottom-0 left-0 right-0 h-32 z-0 opacity-30">
          <AudioWaveform bars={80} />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block px-4 py-2 bg-brand-red/20 text-brand-red text-sm font-medium tracking-wider uppercase rounded-full mb-6">
              Professional Recording Studio
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-5xl md:text-7xl lg:text-8xl font-heading tracking-wider text-white mb-6 text-shadow"
          >
            WHERE SOUND
            <br />
            <span className="text-brand-red">MEETS VISION</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-lg md:text-xl text-white/70 max-w-2xl mx-auto mb-10"
          >
            Professional recording studio dengan world-class equipment dan experienced engineers.
            Your music deserves the best.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link
              to="/booking"
              className="px-8 py-4 bg-brand-red text-white font-semibold uppercase tracking-wider hover:bg-brand-red-dark transition-all inline-flex items-center justify-center gap-2"
            >
              Book a Session
              <ArrowRight className="w-5 h-5" />
            </Link>
            <Link
              to="/portfolio"
              className="px-8 py-4 border-2 border-white/30 text-white font-semibold uppercase tracking-wider hover:border-brand-red hover:text-brand-red transition-all inline-flex items-center justify-center gap-2"
            >
              <Play className="w-5 h-5" />
              Listen to Our Work
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="mt-20 grid grid-cols-3 gap-8 max-w-2xl mx-auto"
          >
            {stats.map((stat, index) => (
              <div key={index} className="text-center">
                <div className="text-4xl md:text-5xl font-heading text-brand-red mb-2">
                  {stat.value}
                </div>
                <div className="text-sm text-white/50 uppercase tracking-wider">
                  {stat.label}
                </div>
              </div>
            ))}
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
        >
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
          >
            <div className="w-1.5 h-3 bg-white/50 rounded-full" />
          </motion.div>
        </motion.div>
      </section>

      {/* Services Section */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Services"
            subtitle="Full-service audio production for artists and creators"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.slice(0, 4).map((service, index) => {
              const Icon = serviceIcons[service.icon] || Music
              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-deep-black p-8 rounded-2xl border border-white/5 hover:border-brand-red/30 transition-all group"
                >
                  <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center mb-6 group-hover:bg-brand-red transition-colors">
                    <Icon className="w-7 h-7 text-brand-red group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-2xl font-heading tracking-wider text-white mb-3">
                    {service.title}
                  </h3>
                  <p className="text-gray-light text-sm leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>
                  <Link
                    to="/services"
                    className="text-brand-red text-sm font-medium inline-flex items-center gap-2 hover:gap-3 transition-all"
                  >
                    Learn More <ArrowRight className="w-4 h-4" />
                  </Link>
                </motion.div>
              )
            })}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-brand-red text-brand-red font-semibold uppercase tracking-wider hover:bg-brand-red hover:text-white transition-all"
            >
              View All Services
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Studio Section */}
      <section className="section-padding bg-deep-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Step Inside SoundForge"
            subtitle="World-class facility designed for professional results"
          />

          {/* Studio Slideshow */}
          <div className="relative">
            <div className="overflow-hidden rounded-2xl">
              <motion.div
                className="flex"
                animate={{ x: `-${currentSlide * 100}%` }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              >
                {studioRooms.map((room) => (
                  <div key={room.id} className="min-w-full relative">
                    <div className="aspect-video md:aspect-[21/9]">
                      <img
                        src={room.image}
                        alt={room.name}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-deep-black via-deep-black/20 to-transparent" />
                    </div>
                    <div className="absolute bottom-0 left-0 right-0 p-8 md:p-12">
                      <div className="flex items-center gap-3 mb-3">
                        <h3 className="text-3xl md:text-4xl font-heading tracking-wider text-white">
                          {room.name}
                        </h3>
                        {room.badge && (
                          <span className="px-3 py-1 bg-accent-gold text-black text-xs font-bold rounded-full">
                            {room.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-white/70 max-w-xl mb-4">{room.description}</p>
                      <div className="flex flex-wrap gap-2">
                        {room.features.map((feature) => (
                          <span
                            key={feature}
                            className="px-3 py-1 bg-white/10 text-white text-sm rounded-full"
                          >
                            {feature}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>

            {/* Navigation */}
            <button
              onClick={prevSlide}
              className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-brand-red transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>
            <button
              onClick={nextSlide}
              className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center text-white hover:bg-brand-red transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex justify-center gap-2 mt-6">
              {studioRooms.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-3 h-3 rounded-full transition-colors ${
                    currentSlide === index ? 'bg-brand-red' : 'bg-white/30'
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="text-center mt-10">
            <Link
              to="/studio"
              className="inline-flex items-center gap-2 px-8 py-4 bg-brand-red text-white font-semibold uppercase tracking-wider hover:bg-brand-red-dark transition-all"
            >
              <Play className="w-5 h-5" />
              Virtual Tour
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Our Work Speaks"
            subtitle="Featured projects from our portfolio"
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {portfolio.slice(0, 6).map((project) => (
              <AudioPlayer
                key={project.id}
                title={project.title}
                artist={project.artist}
                image={project.image}
                genre={project.genre}
                roles={project.roles}
              />
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/portfolio"
              className="inline-flex items-center gap-2 px-8 py-4 border-2 border-brand-red text-brand-red font-semibold uppercase tracking-wider hover:bg-brand-red hover:text-white transition-all"
            >
              View Full Portfolio
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Client Logos */}
      <section className="py-16 bg-deep-black border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center text-gray-light text-sm uppercase tracking-wider mb-10"
          >
            Trusted by Artists & Labels
          </motion.p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {clientLogos.map((logo, index) => (
              <motion.div
                key={logo}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="text-white/30 text-lg font-semibold hover:text-white/50 transition-colors"
              >
                {logo}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="What Our Clients Say"
            subtitle="Hear from artists who've worked with us"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={testimonial.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bg-deep-black p-8 rounded-2xl border border-white/5 relative"
              >
                <Quote className="absolute top-6 right-6 w-10 h-10 text-brand-red/20" />
                <p className="text-white/80 leading-relaxed mb-6 relative z-10">
                  "{testimonial.content}"
                </p>
                <div className="flex items-center gap-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="text-white font-medium">{testimonial.name}</h4>
                    <p className="text-gray-light text-sm">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1519892300165-cb5542fb47c7?w=1920')`,
          }}
        />
        <div className="absolute inset-0 bg-brand-red/80" />
        <div className="absolute inset-0 grain-overlay" />

        <div className="relative z-10 max-w-4xl mx-auto px-6 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl md:text-6xl lg:text-7xl font-heading tracking-wider text-white mb-6">
              READY TO CREATE?
            </h2>
            <p className="text-xl text-white/90 mb-10 max-w-2xl mx-auto">
              Let's bring your vision to life. Book your session today and experience the SoundForge difference.
            </p>
            <Link
              to="/booking"
              className="inline-flex items-center gap-2 px-10 py-5 bg-white text-brand-red font-bold uppercase tracking-wider hover:bg-gray-100 transition-all"
            >
              Book Your Session
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>
        </div>
      </section>
    </>
  )
}

export default Home
