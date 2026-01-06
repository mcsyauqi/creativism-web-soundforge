import { Link } from 'react-router-dom'
import { Music2, Instagram, Youtube, Headphones, Mail, Phone, MapPin } from 'lucide-react'

const Footer = () => {
  return (
    <footer className="bg-studio-black border-t border-white/10">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-3">
              <div className="w-10 h-10 bg-brand-red rounded-lg flex items-center justify-center">
                <Music2 className="w-6 h-6 text-white" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-heading tracking-wider text-white">
                  SOUND<span className="text-brand-red">FORGE</span>
                </span>
                <span className="text-[10px] text-gray-light tracking-widest uppercase">
                  Studio
                </span>
              </div>
            </Link>
            <p className="text-gray-light text-sm leading-relaxed">
              Professional recording studio dengan world-class equipment dan experienced engineers.
              Your music deserves the best.
            </p>
            <div className="flex gap-4">
              <a
                href="https://instagram.com/soundforgestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-brand-red transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="https://youtube.com/@soundforgestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-brand-red transition-colors"
              >
                <Youtube className="w-5 h-5" />
              </a>
              <a
                href="https://soundcloud.com/soundforgestudio"
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 bg-white/5 rounded-lg flex items-center justify-center hover:bg-brand-red transition-colors"
              >
                <Headphones className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-heading text-lg tracking-wider mb-6">Services</h4>
            <ul className="space-y-3">
              {['Recording', 'Mixing', 'Mastering', 'Production', 'Podcast', 'Jingle'].map((service) => (
                <li key={service}>
                  <Link
                    to="/services"
                    className="text-gray-light text-sm hover:text-brand-red transition-colors"
                  >
                    {service}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-heading text-lg tracking-wider mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {[
                { label: 'The Studio', path: '/studio' },
                { label: 'Portfolio', path: '/portfolio' },
                { label: 'Our Engineers', path: '/engineers' },
                { label: 'Book a Session', path: '/booking' },
                { label: 'Contact', path: '/contact' },
              ].map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-light text-sm hover:text-brand-red transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-heading text-lg tracking-wider mb-6">Contact</h4>
            <ul className="space-y-4">
              <li className="flex items-center gap-3 text-gray-light text-sm">
                <Phone className="w-5 h-5 text-brand-red flex-shrink-0" />
                <span>0812-SOUNDFORGE</span>
              </li>
              <li className="flex items-center gap-3 text-gray-light text-sm">
                <Mail className="w-5 h-5 text-brand-red flex-shrink-0" />
                <span>book@soundforgestudio.id</span>
              </li>
              <li className="flex items-start gap-3 text-gray-light text-sm">
                <MapPin className="w-5 h-5 text-brand-red flex-shrink-0 mt-0.5" />
                <span>South Jakarta, Indonesia<br />Directions provided upon booking</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-light text-sm">
            © {new Date().getFullYear()} SoundForge Studio. All rights reserved.
          </p>
          <p className="text-gray-light text-sm">
            Created by <span className="text-brand-red">Creativism</span>
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
