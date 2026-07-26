import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PALETTES } from '../data/bouquets.js'

const IMG = '/assets/images'

// The send choreography:
// note card lands on the bouquet → both lay onto A4 paper → paper folds down
// into a sealed envelope → hand back to the landing screen.
const CAPTIONS = {
  note: 'Tucking in your note…',
  paper: 'Wrapping it up…',
  fold: 'Folding it closed…',
  sealed: 'Sealed with love.',
}

export default function SendSequence({ paletteIndex, note, onDone }) {
  const palette = PALETTES[paletteIndex]
  const [phase, setPhase] = useState('note') // note → paper → fold → sealed

  useEffect(() => {
    const timers = [
      setTimeout(() => setPhase('paper'), 1200),
      setTimeout(() => setPhase('fold'), 2400),
      setTimeout(() => setPhase('sealed'), 3500),
      setTimeout(() => onDone(), 5400),
    ]
    return () => timers.forEach(clearTimeout)
  }, [onDone])

  const folding = phase === 'fold' || phase === 'sealed'
  const sealed = phase === 'sealed'

  return (
    <motion.div
      className="send-stage"
      initial={{ opacity: 0, scale: 1.1 }} // zoom-out from the gazebo
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
    >
      {/* Bouquet + note being laid onto the paper, then folded away. */}
      <motion.div
        className="wrap-scene"
        animate={{
          scaleY: folding ? 0.12 : 1,
          rotateX: folding ? 72 : 0,
          opacity: sealed ? 0 : 1,
          y: folding ? 40 : 0,
        }}
        transition={{ duration: 1, ease: [0.5, 0, 0.4, 1] }}
        style={{ transformOrigin: '50% 60%' }}
      >
        <motion.img
          className="paper"
          src={`${IMG}/paper-a4.png`}
          alt=""
          initial={{ opacity: 0, y: 30 }}
          animate={{
            opacity: phase === 'note' ? 0 : 1,
            y: phase === 'note' ? 30 : 0,
          }}
          transition={{ duration: 0.7 }}
        />

        {/* Bouquet laid in the middle of the paper. */}
        <div className="wrap-bouquet-holder">
          <motion.img
            className="wrap-bouquet"
            src={palette.image}
            alt=""
            style={{ filter: palette.filter }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6 }}
          />
        </div>

        {/* Note tucked at the lower part of the paper, below the bouquet. */}
        <div className="wrap-note-holder">
          <motion.div
            className="wrap-note"
            initial={{ opacity: 0, y: 40, rotate: -8 }}
            animate={{ opacity: 1, y: 0, rotate: -3 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          >
            {note}
          </motion.div>
        </div>
      </motion.div>

      {/* The sealed envelope the fold resolves into. */}
      <AnimatePresence>
        {sealed && (
          <motion.img
            className="envelope-img"
            src={`${IMG}/envelope-closed.png`}
            alt="Sealed envelope"
            initial={{ opacity: 0, scale: 0.6, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
          />
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        <motion.p
          key={phase}
          className="send-caption"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 0.9, y: 0 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {CAPTIONS[phase]}
        </motion.p>
      </AnimatePresence>
    </motion.div>
  )
}
