import { motion } from 'framer-motion'

const SectionHeader = ({ title, subtitle, centered = true, light = false }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
      className={`mb-12 md:mb-16 ${centered ? 'text-center' : ''}`}
    >
      <h2
        className={`text-4xl md:text-5xl lg:text-6xl font-heading tracking-wider mb-4 ${
          light ? 'text-white' : ''
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`text-lg md:text-xl ${light ? 'text-white/70' : 'text-gray-light'}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  )
}

export default SectionHeader
