import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Link } from 'react-router-dom'
import { ArrowRight, Trophy } from 'lucide-react'
import SectionHeader from '../components/SectionHeader'
import AudioPlayer from '../components/AudioPlayer'
import { portfolio } from '../data/siteData'

const genres = ['All', 'Pop', 'Rock', 'Hip Hop', 'Jazz', 'Podcast', 'Jingle']
const roles = ['All', 'Recorded', 'Mixed', 'Mastered', 'Produced']

const Portfolio = () => {
  const [selectedGenre, setSelectedGenre] = useState('All')
  const [selectedRole, setSelectedRole] = useState('All')

  const filteredProjects = portfolio.filter((project) => {
    const genreMatch = selectedGenre === 'All' || project.genre === selectedGenre
    const roleMatch = selectedRole === 'All' || project.roles.includes(selectedRole)
    return genreMatch && roleMatch
  })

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
              OUR <span className="text-brand-red">WORK</span>
            </h1>
            <p className="text-xl text-gray-light max-w-2xl mx-auto">
              500+ projects and counting. Explore our portfolio of music, podcasts, and commercial work.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filter */}
      <section className="py-8 bg-section-dark border-y border-white/5 sticky top-20 z-30 backdrop-blur-lg bg-section-dark/95">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-6 md:items-center md:justify-between">
            {/* Genre Filter */}
            <div className="flex flex-wrap gap-2">
              <span className="text-gray-light text-sm mr-2 flex items-center">Genre:</span>
              {genres.map((genre) => (
                <button
                  key={genre}
                  onClick={() => setSelectedGenre(genre)}
                  className={`px-4 py-2 text-sm rounded-full transition-all ${
                    selectedGenre === genre
                      ? 'bg-brand-red text-white'
                      : 'bg-white/5 text-gray-light hover:bg-white/10'
                  }`}
                >
                  {genre}
                </button>
              ))}
            </div>

            {/* Role Filter */}
            <div className="flex flex-wrap gap-2">
              <span className="text-gray-light text-sm mr-2 flex items-center">Role:</span>
              {roles.map((role) => (
                <button
                  key={role}
                  onClick={() => setSelectedRole(role)}
                  className={`px-4 py-2 text-sm rounded-full transition-all ${
                    selectedRole === role
                      ? 'bg-brand-red text-white'
                      : 'bg-white/5 text-gray-light hover:bg-white/10'
                  }`}
                >
                  {role}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Grid */}
      <section className="section-padding bg-deep-black">
        <div className="max-w-7xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={`${selectedGenre}-${selectedRole}`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {filteredProjects.map((project, index) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                >
                  <div className="bg-section-dark rounded-2xl overflow-hidden border border-white/5 hover:border-brand-red/30 transition-all group">
                    {/* Image */}
                    <div className="relative aspect-square overflow-hidden">
                      <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                      {/* Genre Badge */}
                      <span className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs rounded-full">
                        {project.genre}
                      </span>

                      {/* Achievement Badge */}
                      {project.achievement && (
                        <div className="absolute top-4 right-4 px-3 py-1 bg-accent-gold/90 text-black text-xs font-medium rounded-full flex items-center gap-1">
                          <Trophy className="w-3 h-3" />
                          Featured
                        </div>
                      )}
                    </div>

                    {/* Info */}
                    <div className="p-6">
                      <h3 className="text-xl font-heading tracking-wider text-white mb-1">
                        {project.title}
                      </h3>
                      <p className="text-gray-light mb-4">{project.artist}</p>

                      {/* Credits */}
                      <p className="text-sm text-gray-light mb-4">{project.credits}</p>

                      {/* Achievement */}
                      {project.achievement && (
                        <p className="text-sm text-accent-gold mb-4 flex items-center gap-2">
                          <Trophy className="w-4 h-4" />
                          {project.achievement}
                        </p>
                      )}

                      {/* Roles */}
                      <div className="flex flex-wrap gap-2">
                        {project.roles.map((role) => (
                          <span
                            key={role}
                            className="px-3 py-1 bg-brand-red/20 text-brand-red text-xs rounded-full"
                          >
                            {role}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </AnimatePresence>

          {filteredProjects.length === 0 && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20"
            >
              <p className="text-gray-light text-lg">No projects found with the selected filters.</p>
            </motion.div>
          )}
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-section-dark border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            {[
              { value: '500+', label: 'Projects Completed' },
              { value: '50+', label: 'Artists Worked With' },
              { value: '10+', label: 'Awards Won' },
              { value: '5M+', label: 'Streams Generated' },
            ].map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="text-4xl md:text-5xl font-heading text-brand-red mb-2">
                  {stat.value}
                </div>
                <div className="text-gray-light text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-brand-red">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-heading tracking-wider text-white mb-6">
            WANT YOUR PROJECT HERE?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Let's create something amazing together. Your next hit could be recorded at SoundForge.
          </p>
          <Link
            to="/booking"
            className="inline-flex items-center gap-2 px-10 py-5 bg-white text-brand-red font-bold uppercase tracking-wider hover:bg-gray-100 transition-all"
          >
            Start Your Project
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </>
  )
}

export default Portfolio
