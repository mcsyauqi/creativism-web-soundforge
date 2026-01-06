import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Mic, Sliders, Disc, Music, Podcast, Radio, Check, ArrowRight, Star } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { services, packages } from '../data/siteData'

const serviceIcons = {
  Mic: Mic,
  Sliders: Sliders,
  Disc: Disc,
  Music: Music,
  Podcast: Podcast,
  Radio: Radio,
}

const Services = () => {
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
              OUR <span className="text-brand-red">SERVICES</span>
            </h1>
            <p className="text-xl text-gray-light max-w-2xl mx-auto">
              Full-service audio production for artists, creators, and businesses. From recording to final master, we've got you covered.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Details */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <div className="space-y-20">
            {services.map((service, index) => {
              const Icon = serviceIcons[service.icon] || Music
              const isEven = index % 2 === 0

              return (
                <motion.div
                  key={service.id}
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  className={`grid grid-cols-1 lg:grid-cols-2 gap-12 items-center ${
                    isEven ? '' : 'lg:flex-row-reverse'
                  }`}
                >
                  {/* Icon/Visual Side */}
                  <div className={isEven ? '' : 'lg:order-2'}>
                    <div className="relative">
                      <div className="aspect-square max-w-md mx-auto bg-deep-black rounded-3xl border border-white/5 p-12 flex items-center justify-center">
                        <Icon className="w-32 h-32 text-brand-red" />
                      </div>
                      <div className="absolute -bottom-4 -right-4 w-full h-full bg-brand-red/10 rounded-3xl -z-10" />
                    </div>
                  </div>

                  {/* Content Side */}
                  <div className={isEven ? '' : 'lg:order-1'}>
                    <div className="flex items-center gap-3 mb-4">
                      <div className="w-12 h-12 bg-brand-red/20 rounded-xl flex items-center justify-center">
                        <Icon className="w-6 h-6 text-brand-red" />
                      </div>
                      <h2 className="text-4xl font-heading tracking-wider text-white">
                        {service.title}
                      </h2>
                    </div>

                    <p className="text-gray-light text-lg mb-6">{service.shortDesc}</p>

                    {/* Price */}
                    <div className="bg-deep-black rounded-xl p-6 border border-white/5 mb-6">
                      <div className="flex items-baseline gap-2 mb-2">
                        <span className="text-3xl font-heading text-brand-red">{service.price}</span>
                        {service.note && (
                          <span className="text-gray-light text-sm">({service.note})</span>
                        )}
                      </div>
                      {service.minDuration && (
                        <p className="text-gray-light text-sm">{service.minDuration}</p>
                      )}
                      {service.editingPrice && (
                        <p className="text-gray-light text-sm">
                          Editing: {service.editingPrice} | Recording: {service.recordingPrice}
                        </p>
                      )}
                    </div>

                    {/* Includes/Process */}
                    {service.includes && (
                      <div className="mb-6">
                        <h4 className="text-white font-medium mb-3">Includes:</h4>
                        <ul className="space-y-2">
                          {service.includes.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-light">
                              <Check className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {service.process && (
                      <div className="mb-6">
                        <h4 className="text-white font-medium mb-3">Process:</h4>
                        <ul className="space-y-2">
                          {service.process.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-light">
                              <Check className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {service.whatWeDo && (
                      <div className="mb-6">
                        <h4 className="text-white font-medium mb-3">What We Do:</h4>
                        <ul className="space-y-2">
                          {service.whatWeDo.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-light">
                              <Check className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {service.scope && (
                      <div className="mb-6">
                        <h4 className="text-white font-medium mb-3">Scope:</h4>
                        <ul className="space-y-2">
                          {service.scope.map((item, i) => (
                            <li key={i} className="flex items-start gap-3 text-gray-light">
                              <Check className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}

                    {/* Additional Info */}
                    <div className="flex flex-wrap gap-4 text-sm">
                      {service.turnaround && (
                        <span className="px-4 py-2 bg-white/5 rounded-full text-gray-light">
                          Turnaround: {service.turnaround}
                        </span>
                      )}
                      {service.formats && (
                        <span className="px-4 py-2 bg-white/5 rounded-full text-gray-light">
                          Formats: {service.formats}
                        </span>
                      )}
                      {service.idealFor && (
                        <span className="px-4 py-2 bg-white/5 rounded-full text-gray-light">
                          Ideal for: {service.idealFor}
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Packages */}
      <section className="section-padding bg-deep-black">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            title="Popular Packages"
            subtitle="Save more with our bundled services"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className={`relative bg-section-dark rounded-2xl p-8 border ${
                  pkg.popular ? 'border-brand-red' : 'border-white/5'
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 bg-brand-red text-white text-sm font-medium rounded-full flex items-center gap-1">
                    <Star className="w-4 h-4" /> Most Popular
                  </div>
                )}

                <h3 className="text-2xl font-heading tracking-wider text-white mb-3">
                  {pkg.name}
                </h3>
                <p className="text-gray-light mb-6">{pkg.description}</p>

                <div className="mb-6">
                  <span className="text-4xl font-heading text-brand-red">{pkg.price}</span>
                  {pkg.savings && (
                    <span className="block text-accent-gold text-sm mt-1">{pkg.savings}</span>
                  )}
                </div>

                <Link
                  to="/booking"
                  className={`w-full py-4 flex items-center justify-center gap-2 font-semibold uppercase tracking-wider transition-all ${
                    pkg.popular
                      ? 'bg-brand-red text-white hover:bg-brand-red-dark'
                      : 'border-2 border-white/30 text-white hover:border-brand-red hover:text-brand-red'
                  }`}
                >
                  Get Started
                  <ArrowRight className="w-5 h-5" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-red">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading tracking-wider text-white mb-6">
            NEED A CUSTOM QUOTE?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Every project is unique. Contact us for a personalized quote tailored to your needs.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-brand-red font-bold uppercase tracking-wider hover:bg-gray-100 transition-all"
          >
            Contact Us
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}

export default Services
