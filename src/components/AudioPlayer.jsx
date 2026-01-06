import { useState, useRef, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX } from 'lucide-react'

const AudioPlayer = ({
  title,
  artist,
  image,
  genre,
  roles = [],
  compact = false
}) => {
  const [isPlaying, setIsPlaying] = useState(false)
  const [progress, setProgress] = useState(0)
  const [isMuted, setIsMuted] = useState(false)
  const progressInterval = useRef(null)

  // Simulate audio playback (since we don't have actual audio files)
  useEffect(() => {
    if (isPlaying) {
      progressInterval.current = setInterval(() => {
        setProgress((prev) => {
          if (prev >= 100) {
            setIsPlaying(false)
            return 0
          }
          return prev + 0.5
        })
      }, 100)
    } else {
      clearInterval(progressInterval.current)
    }
    return () => clearInterval(progressInterval.current)
  }, [isPlaying])

  const togglePlay = () => {
    setIsPlaying(!isPlaying)
    if (progress >= 100) setProgress(0)
  }

  if (compact) {
    return (
      <motion.div
        whileHover={{ scale: 1.02 }}
        className="bg-studio-black/50 rounded-xl p-4 flex items-center gap-4 border border-white/5 hover:border-brand-red/30 transition-all"
      >
        <div className="relative w-14 h-14 rounded-lg overflow-hidden flex-shrink-0">
          <img src={image} alt={title} className="w-full h-full object-cover" />
          <button
            onClick={togglePlay}
            className="absolute inset-0 bg-black/50 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity"
          >
            {isPlaying ? (
              <Pause className="w-6 h-6 text-white" />
            ) : (
              <Play className="w-6 h-6 text-white ml-1" />
            )}
          </button>
        </div>
        <div className="flex-1 min-w-0">
          <h4 className="text-white font-medium truncate">{title}</h4>
          <p className="text-gray-light text-sm truncate">{artist}</p>
        </div>
        <span className="px-3 py-1 bg-brand-red/20 text-brand-red text-xs rounded-full">
          {genre}
        </span>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      whileHover={{ y: -5 }}
      className="bg-section-dark rounded-2xl overflow-hidden border border-white/5 hover:border-brand-red/30 transition-all group"
    >
      {/* Image */}
      <div className="relative aspect-square overflow-hidden">
        <img
          src={image}
          alt={title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

        {/* Play Button */}
        <button
          onClick={togglePlay}
          className="absolute bottom-4 right-4 w-14 h-14 bg-brand-red rounded-full flex items-center justify-center hover:bg-brand-red-light transition-colors shadow-lg"
        >
          {isPlaying ? (
            <Pause className="w-6 h-6 text-white" />
          ) : (
            <Play className="w-6 h-6 text-white ml-1" />
          )}
        </button>

        {/* Genre Badge */}
        <span className="absolute top-4 left-4 px-3 py-1 bg-black/50 backdrop-blur-sm text-white text-xs rounded-full">
          {genre}
        </span>
      </div>

      {/* Info */}
      <div className="p-6">
        <h3 className="text-xl font-heading tracking-wider text-white mb-1">{title}</h3>
        <p className="text-gray-light mb-4">{artist}</p>

        {/* Progress Bar */}
        <div className="relative h-1 bg-white/10 rounded-full mb-4 overflow-hidden">
          <motion.div
            className="absolute top-0 left-0 h-full bg-brand-red rounded-full"
            style={{ width: `${progress}%` }}
          />
        </div>

        {/* Roles */}
        <div className="flex flex-wrap gap-2">
          {roles.map((role) => (
            <span
              key={role}
              className="px-3 py-1 bg-white/5 text-gray-light text-xs rounded-full"
            >
              {role}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  )
}

export default AudioPlayer
