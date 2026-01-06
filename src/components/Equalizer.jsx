import { motion } from 'framer-motion'

const Equalizer = ({ bars = 5, height = 24, className = '' }) => {
  return (
    <div className={`flex items-end gap-1 ${className}`} style={{ height }}>
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-brand-red rounded-full"
          animate={{
            height: ['30%', '100%', '50%', '80%', '30%'],
          }}
          transition={{
            duration: 0.6 + Math.random() * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.1,
          }}
        />
      ))}
    </div>
  )
}

export default Equalizer
