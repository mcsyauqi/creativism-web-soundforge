import { useState } from 'react'
import { motion } from 'framer-motion'
import { Calendar, Clock, MessageSquare, Phone, Mail, ChevronDown, Check, AlertCircle } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { services, faqs } from '../data/siteData'

const Booking = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    date: '',
    duration: '',
    description: '',
    budget: '',
  })
  const [openFaq, setOpenFaq] = useState(null)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    // Simulate form submission
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({
        name: '',
        email: '',
        phone: '',
        service: '',
        date: '',
        duration: '',
        description: '',
        budget: '',
      })
    }, 3000)
  }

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
              BOOK YOUR <span className="text-brand-red">SESSION</span>
            </h1>
            <p className="text-xl text-gray-light max-w-2xl mx-auto">
              Ready to create? Fill out the form below or contact us directly to schedule your session.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Booking Options */}
      <section className="py-12 bg-section-dark border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <motion.a
              href="#booking-form"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-4 p-6 bg-deep-black rounded-xl border border-white/5 hover:border-brand-red/30 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center group-hover:bg-brand-red transition-colors">
                <Calendar className="w-6 h-6 text-brand-red group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-medium">Online Booking</h3>
                <p className="text-gray-light text-sm">Fill out the form below</p>
              </div>
            </motion.a>

            <motion.a
              href="https://wa.me/62812SOUNDFORGE"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center gap-4 p-6 bg-deep-black rounded-xl border border-white/5 hover:border-brand-red/30 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center group-hover:bg-brand-red transition-colors">
                <MessageSquare className="w-6 h-6 text-brand-red group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-medium">WhatsApp</h3>
                <p className="text-gray-light text-sm">Quick consultation</p>
              </div>
            </motion.a>

            <motion.a
              href="tel:+62812SOUNDFORGE"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center gap-4 p-6 bg-deep-black rounded-xl border border-white/5 hover:border-brand-red/30 transition-all group"
            >
              <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center group-hover:bg-brand-red transition-colors">
                <Phone className="w-6 h-6 text-brand-red group-hover:text-white transition-colors" />
              </div>
              <div>
                <h3 className="text-white font-medium">Call Us</h3>
                <p className="text-gray-light text-sm">0812-SOUNDFORGE</p>
              </div>
            </motion.a>
          </div>
        </div>
      </section>

      {/* Booking Form */}
      <section id="booking-form" className="section-padding bg-deep-black">
        <div className="max-w-4xl mx-auto">
          <SectionHeader
            title="Request a Session"
            subtitle="We'll respond within 24 hours with availability and quote"
          />

          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-section-dark rounded-2xl p-12 text-center border border-brand-red/30"
            >
              <div className="w-20 h-20 bg-brand-red/20 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-10 h-10 text-brand-red" />
              </div>
              <h3 className="text-3xl font-heading tracking-wider text-white mb-4">
                REQUEST SUBMITTED!
              </h3>
              <p className="text-gray-light">
                Thank you for your booking request. We'll get back to you within 24 hours.
              </p>
            </motion.div>
          ) : (
            <motion.form
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              onSubmit={handleSubmit}
              className="bg-section-dark rounded-2xl p-8 md:p-12 border border-white/5"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                {/* Name */}
                <div>
                  <label htmlFor="name" className="block text-white text-sm font-medium mb-2">
                    Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-deep-black border border-white/10 rounded-xl text-white placeholder-gray-light focus:outline-none focus:border-brand-red transition-colors"
                    placeholder="Your name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label htmlFor="email" className="block text-white text-sm font-medium mb-2">
                    Email *
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-deep-black border border-white/10 rounded-xl text-white placeholder-gray-light focus:outline-none focus:border-brand-red transition-colors"
                    placeholder="your@email.com"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label htmlFor="phone" className="block text-white text-sm font-medium mb-2">
                    Phone *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-deep-black border border-white/10 rounded-xl text-white placeholder-gray-light focus:outline-none focus:border-brand-red transition-colors"
                    placeholder="08xx-xxxx-xxxx"
                  />
                </div>

                {/* Service */}
                <div>
                  <label htmlFor="service" className="block text-white text-sm font-medium mb-2">
                    Service Type *
                  </label>
                  <div className="relative">
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-deep-black border border-white/10 rounded-xl text-white appearance-none focus:outline-none focus:border-brand-red transition-colors"
                    >
                      <option value="">Select a service</option>
                      {services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.title}
                        </option>
                      ))}
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-light pointer-events-none" />
                  </div>
                </div>

                {/* Date */}
                <div>
                  <label htmlFor="date" className="block text-white text-sm font-medium mb-2">
                    Preferred Date(s) *
                  </label>
                  <input
                    type="date"
                    id="date"
                    name="date"
                    value={formData.date}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-deep-black border border-white/10 rounded-xl text-white focus:outline-none focus:border-brand-red transition-colors"
                  />
                </div>

                {/* Duration */}
                <div>
                  <label htmlFor="duration" className="block text-white text-sm font-medium mb-2">
                    Estimated Duration
                  </label>
                  <div className="relative">
                    <select
                      id="duration"
                      name="duration"
                      value={formData.duration}
                      onChange={handleChange}
                      className="w-full px-4 py-3 bg-deep-black border border-white/10 rounded-xl text-white appearance-none focus:outline-none focus:border-brand-red transition-colors"
                    >
                      <option value="">Select duration</option>
                      <option value="3">3 hours</option>
                      <option value="5">5 hours</option>
                      <option value="8">8 hours (full day)</option>
                      <option value="multiple">Multiple days</option>
                    </select>
                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-light pointer-events-none" />
                  </div>
                </div>
              </div>

              {/* Project Description */}
              <div className="mb-6">
                <label htmlFor="description" className="block text-white text-sm font-medium mb-2">
                  Project Description *
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  required
                  rows={4}
                  className="w-full px-4 py-3 bg-deep-black border border-white/10 rounded-xl text-white placeholder-gray-light focus:outline-none focus:border-brand-red transition-colors resize-none"
                  placeholder="Tell us about your project: genre, reference tracks, goals, number of songs, etc."
                />
              </div>

              {/* Budget */}
              <div className="mb-8">
                <label htmlFor="budget" className="block text-white text-sm font-medium mb-2">
                  Budget Range (optional)
                </label>
                <div className="relative">
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-deep-black border border-white/10 rounded-xl text-white appearance-none focus:outline-none focus:border-brand-red transition-colors"
                  >
                    <option value="">Prefer not to say</option>
                    <option value="1-3">Rp 1-3 juta</option>
                    <option value="3-5">Rp 3-5 juta</option>
                    <option value="5-10">Rp 5-10 juta</option>
                    <option value="10-20">Rp 10-20 juta</option>
                    <option value="20+">Rp 20 juta+</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-light pointer-events-none" />
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="w-full py-4 bg-brand-red text-white font-semibold uppercase tracking-wider hover:bg-brand-red-dark transition-all flex items-center justify-center gap-2"
              >
                Submit Request
                <Mail className="w-5 h-5" />
              </button>
            </motion.form>
          )}
        </div>
      </section>

      {/* Booking Info */}
      <section className="py-16 bg-section-dark border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <AlertCircle className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <h4 className="text-white font-medium mb-2">Deposit Required</h4>
                <p className="text-gray-light text-sm">
                  50% deposit required for booking confirmation. Balance due after session.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Calendar className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <h4 className="text-white font-medium mb-2">Cancellation Policy</h4>
                <p className="text-gray-light text-sm">
                  48 hours notice required for cancellation. Deposit refundable with valid cancellation.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-start gap-4"
            >
              <div className="w-12 h-12 bg-brand-red/10 rounded-xl flex items-center justify-center flex-shrink-0">
                <Clock className="w-6 h-6 text-brand-red" />
              </div>
              <div>
                <h4 className="text-white font-medium mb-2">Studio Hours</h4>
                <p className="text-gray-light text-sm">
                  10:00 - 22:00 daily. Extended hours available by request (48hr notice).
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section-padding bg-deep-black">
        <div className="max-w-3xl mx-auto">
          <SectionHeader
            title="FAQ"
            subtitle="Common questions about booking"
          />

          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.05 }}
                className="bg-section-dark rounded-xl border border-white/5 overflow-hidden"
              >
                <button
                  onClick={() => setOpenFaq(openFaq === index ? null : index)}
                  className="w-full px-6 py-4 flex items-center justify-between text-left"
                >
                  <span className="text-white font-medium">{faq.question}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-gray-light transition-transform ${
                      openFaq === index ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {openFaq === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-6 pb-4"
                  >
                    <p className="text-gray-light">{faq.answer}</p>
                  </motion.div>
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}

export default Booking
