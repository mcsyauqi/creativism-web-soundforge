import { useState } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { Phone, Mail, MapPin, Clock, Instagram, Youtube, Headphones, Send, Check, MessageSquare } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import { siteInfo } from '../data/siteData'

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    setSubmitted(true)
    setTimeout(() => {
      setSubmitted(false)
      setFormData({ name: '', email: '', subject: '', message: '' })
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
              GET IN <span className="text-brand-red">TOUCH</span>
            </h1>
            <p className="text-xl text-gray-light max-w-2xl mx-auto">
              Have questions? Want to collaborate? We'd love to hear from you. Reach out through any of the channels below.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Contact Info */}
      <section className="section-padding bg-section-dark">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Contact Details */}
            <div>
              <SectionHeader
                title="Contact Info"
                subtitle="Reach out through your preferred channel"
                centered={false}
              />

              <div className="space-y-6">
                {/* WhatsApp */}
                <motion.a
                  href="https://wa.me/62812SOUNDFORGE"
                  target="_blank"
                  rel="noopener noreferrer"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-center gap-4 p-6 bg-deep-black rounded-xl border border-white/5 hover:border-brand-red/30 transition-all group"
                >
                  <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <MessageSquare className="w-7 h-7 text-brand-red group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">WhatsApp</h4>
                    <p className="text-brand-red">{siteInfo.phone}</p>
                    <p className="text-gray-light text-sm">Fastest response</p>
                  </div>
                </motion.a>

                {/* Email */}
                <motion.a
                  href={`mailto:${siteInfo.email}`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.1 }}
                  className="flex items-center gap-4 p-6 bg-deep-black rounded-xl border border-white/5 hover:border-brand-red/30 transition-all group"
                >
                  <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <Mail className="w-7 h-7 text-brand-red group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Email</h4>
                    <p className="text-brand-red">{siteInfo.email}</p>
                    <p className="text-gray-light text-sm">For detailed inquiries</p>
                  </div>
                </motion.a>

                {/* Phone */}
                <motion.a
                  href={`tel:+62812SOUNDFORGE`}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 }}
                  className="flex items-center gap-4 p-6 bg-deep-black rounded-xl border border-white/5 hover:border-brand-red/30 transition-all group"
                >
                  <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center group-hover:bg-brand-red transition-colors">
                    <Phone className="w-7 h-7 text-brand-red group-hover:text-white transition-colors" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Phone</h4>
                    <p className="text-brand-red">{siteInfo.phone}</p>
                    <p className="text-gray-light text-sm">Call during business hours</p>
                  </div>
                </motion.a>

                {/* Location */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-4 p-6 bg-deep-black rounded-xl border border-white/5"
                >
                  <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center">
                    <MapPin className="w-7 h-7 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Location</h4>
                    <p className="text-gray-light">{siteInfo.location}</p>
                    <p className="text-gray-light text-sm">Directions provided upon booking</p>
                  </div>
                </motion.div>

                {/* Hours */}
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-4 p-6 bg-deep-black rounded-xl border border-white/5"
                >
                  <div className="w-14 h-14 bg-brand-red/10 rounded-xl flex items-center justify-center">
                    <Clock className="w-7 h-7 text-brand-red" />
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-1">Studio Hours</h4>
                    <p className="text-gray-light">{siteInfo.hours}</p>
                  </div>
                </motion.div>
              </div>

              {/* Social Links */}
              <div className="mt-8">
                <h4 className="text-white font-medium mb-4">Follow Us</h4>
                <div className="flex gap-4">
                  <a
                    href="https://instagram.com/soundforgestudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-red transition-colors"
                  >
                    <Instagram className="w-6 h-6" />
                  </a>
                  <a
                    href="https://youtube.com/@soundforgestudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-red transition-colors"
                  >
                    <Youtube className="w-6 h-6" />
                  </a>
                  <a
                    href="https://soundcloud.com/soundforgestudio"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 bg-white/5 rounded-xl flex items-center justify-center hover:bg-brand-red transition-colors"
                  >
                    <Headphones className="w-6 h-6" />
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div>
              <SectionHeader
                title="Send a Message"
                subtitle="General inquiries and questions"
                centered={false}
              />

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="bg-deep-black rounded-2xl p-12 text-center border border-brand-red/30"
                >
                  <div className="w-20 h-20 bg-brand-red/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <Check className="w-10 h-10 text-brand-red" />
                  </div>
                  <h3 className="text-3xl font-heading tracking-wider text-white mb-4">
                    MESSAGE SENT!
                  </h3>
                  <p className="text-gray-light">
                    Thank you for reaching out. We'll get back to you as soon as possible.
                  </p>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  onSubmit={handleSubmit}
                  className="bg-deep-black rounded-2xl p-8 border border-white/5"
                >
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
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
                        className="w-full px-4 py-3 bg-section-dark border border-white/10 rounded-xl text-white placeholder-gray-light focus:outline-none focus:border-brand-red transition-colors"
                        placeholder="Your name"
                      />
                    </div>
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
                        className="w-full px-4 py-3 bg-section-dark border border-white/10 rounded-xl text-white placeholder-gray-light focus:outline-none focus:border-brand-red transition-colors"
                        placeholder="your@email.com"
                      />
                    </div>
                  </div>

                  <div className="mb-6">
                    <label htmlFor="subject" className="block text-white text-sm font-medium mb-2">
                      Subject *
                    </label>
                    <input
                      type="text"
                      id="subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      required
                      className="w-full px-4 py-3 bg-section-dark border border-white/10 rounded-xl text-white placeholder-gray-light focus:outline-none focus:border-brand-red transition-colors"
                      placeholder="What's this about?"
                    />
                  </div>

                  <div className="mb-6">
                    <label htmlFor="message" className="block text-white text-sm font-medium mb-2">
                      Message *
                    </label>
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      required
                      rows={6}
                      className="w-full px-4 py-3 bg-section-dark border border-white/10 rounded-xl text-white placeholder-gray-light focus:outline-none focus:border-brand-red transition-colors resize-none"
                      placeholder="Your message..."
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full py-4 bg-brand-red text-white font-semibold uppercase tracking-wider hover:bg-brand-red-dark transition-all flex items-center justify-center gap-2"
                  >
                    Send Message
                    <Send className="w-5 h-5" />
                  </button>
                </motion.form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Map Placeholder */}
      <section className="h-96 bg-section-dark relative">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-30"
          style={{
            backgroundImage: `url('https://images.unsplash.com/photo-1524661135-423995f22d0b?w=1920')`,
          }}
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <MapPin className="w-12 h-12 text-brand-red mx-auto mb-4" />
            <h3 className="text-2xl font-heading tracking-wider text-white mb-2">
              SOUTH JAKARTA
            </h3>
            <p className="text-gray-light">Exact location provided upon booking confirmation</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-red">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading tracking-wider text-white mb-6">
            READY TO START?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Skip the inquiry and book your session directly. We'll handle the rest.
          </p>
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-brand-red font-bold uppercase tracking-wider hover:bg-gray-100 transition-all"
          >
            Book a Session
          </Link>
        </div>
      </section>
    </>
  )
}

export default Contact
