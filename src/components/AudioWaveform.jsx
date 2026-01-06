import { motion } from 'framer-motion'

const AudioWaveform = ({ bars = 40, className = '' }) => {
  return (
    <div className={`flex items-center justify-center gap-[2px] h-full ${className}`}>
      {Array.from({ length: bars }).map((_, i) => (
        <motion.div
          key={i}
          className="w-1 bg-brand-red/30 rounded-full"
          animate={{
            height: ['20%', '100%', '20%'],
          }}
          transition={{
            duration: 0.8 + Math.random() * 0.4,
            repeat: Infinity,
            ease: 'easeInOut',
            delay: i * 0.05,
          }}
        />
      ))}
    </div>
  )
}

export default AudioWaveform
