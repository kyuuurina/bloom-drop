import { motion } from 'framer-motion'

const IMG = '/assets/images'

// Landing: maroon bg + ornate gold frame that draws/shimmers in, monogram
// title, and a single CTA. Clicking anywhere (or the button) begins.
export default function Landing({ onBegin }) {
  return (
    <motion.div
      className="scene"
      onClick={onBegin}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.12 }} // subtle push-in as we leave for the garden
      transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
      style={{ cursor: 'pointer' }}
    >
      <img className="bg-cover" src={`${IMG}/bg-landing-maroon.jpg`} alt="" />

      {/* Ornate gold frame draws in with a clean fade (no throb). */}
      <motion.img
        className="landing-frame"
        src={`${IMG}/frame-gold-ornate.png`}
        alt=""
        initial={{ opacity: 0, scale: 1.08 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          opacity: { duration: 2, ease: 'easeOut' },
          scale: { duration: 1.6, ease: [0.16, 1, 0.3, 1] },
        }}
      />
      {/* Single diagonal reflecting sweep: a tilted, soft light bar that wipes
          across the frame. Tilt + horizontal travel reads as a clear diagonal. */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          pointerEvents: 'none',
        }}
      >
        <motion.div
          style={{
            position: 'absolute',
            top: '-60%',
            left: 0,
            width: '16%',
            height: '220%',
            background:
              'linear-gradient(90deg, transparent, rgba(255,240,200,0.16), transparent)',
            filter: 'blur(10px)',
          }}
          // rotate set via Framer (not CSS) so it composes with the x sweep
          // instead of being overwritten — keeps the bar tilted = diagonal.
          initial={{ x: '-40vw', rotate: -32 }}
          animate={{ x: '130vw', rotate: -32 }}
          transition={{
            x: {
              duration: 4.5,
              repeat: Infinity,
              repeatDelay: 3,
              ease: 'easeInOut',
              delay: 2,
            },
          }}
        />
      </div>

      <div className="center-col">
        {/* Simpulan Jiwa wordmark logo (falls back to the text mark if missing). */}
        <motion.img
          className="brand-logo"
          src={`${IMG}/SJ_Primary_Logo_Pink.png`}
          alt="Simpulan Jiwa"
          onError={(e) => {
            e.currentTarget.style.display = 'none'
            const mark = e.currentTarget.nextElementSibling
            if (mark) mark.style.display = 'block'
          }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.0, duration: 1 }}
        />

        <motion.p
          className="brand-mark"
          style={{ display: 'none' }}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 0.85, y: 0 }}
          transition={{ delay: 1.1, duration: 0.9 }}
        >
          Simpulan Jiwa
        </motion.p>

        <motion.h1
          className="brand-title"
          initial={{ opacity: 0, y: 16, letterSpacing: '0.5em' }}
          animate={{ opacity: 1, y: 0, letterSpacing: '0.06em' }}
          transition={{ delay: 1.3, duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        >
          Bloom Drop
        </motion.h1>

        <motion.p
          className="brand-sub"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.9 }}
          transition={{ delay: 1.8, duration: 1 }}
        >
          Send a bouquet that means something.
        </motion.p>

        <motion.button
          className="btn-gold"
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          onClick={(e) => {
            e.stopPropagation()
            onBegin()
          }}
        >
          Begin
        </motion.button>

        <motion.p
          style={{
            marginTop: '1.4rem',
            fontStyle: 'italic',
            fontSize: '0.9rem',
            opacity: 0.5,
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.5 }}
          transition={{ delay: 2.8, duration: 1 }}
        >
          or tap anywhere to enter the garden
        </motion.p>
      </div>
    </motion.div>
  )
}
