import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PALETTES } from '../data/bouquets.js'

const IMG = '/assets/images'

// Recipient side: a closed envelope on a maroon stage. Tapping it opens the
// flap and reveals the bouquet + handwritten note — the send animation in
// reverse, as a gift reveal.
export default function Recipient({ gift }) {
  const [open, setOpen] = useState(false)
  const palette =
    PALETTES.find((p) => p.id === gift.paletteId) || PALETTES[0]

  return (
    <div className="stage">
      <div className="recipient-stage">
        {/* Simpulan Jiwa logo on the welcoming screen. */}
        {!open && (
          <motion.img
            className="recipient-logo"
            src={`${IMG}/SJ_Primary_Logo_Pink.png`}
            alt="Simpulan Jiwa"
            onError={(e) => {
              e.currentTarget.style.display = 'none'
            }}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
          />
        )}

        <AnimatePresence mode="wait">
          {!open ? (
            <motion.div
              key="closed"
              className="envelope-tap"
              onClick={() => setOpen(true)}
              initial={{ opacity: 0, scale: 0.8, y: 20 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [0, -8, 0],
              }}
              exit={{ opacity: 0, scale: 1.15 }}
              transition={{
                opacity: { duration: 0.8 },
                scale: { duration: 0.8 },
                y: { duration: 3, repeat: Infinity, ease: 'easeInOut' },
              }}
            >
              <img
                src={`${IMG}/envelope-closed.png`}
                alt="A sealed envelope"
                style={{ width: 'min(560px, 92vw)', display: 'block' }}
              />
            </motion.div>
          ) : (
            <motion.div
              key="opening"
              className="recipient-stage"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              {/* Envelope flap sits low, behind — the blooms rise out of it. */}
              <motion.img
                src={`${IMG}/envelope-open.png`}
                alt=""
                style={{
                  position: 'absolute',
                  width: 'min(520px, 88vw)',
                  bottom: '10vh',
                  left: '50%',
                  translate: '-50% 0',
                  zIndex: 1,
                }}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.7 }}
              />

              {/* Bouquet + note raised into the upper-centre as one group. */}
              <div className="reveal-group">
                <motion.img
                  className="reveal-bouquet"
                  src={palette.image}
                  alt={`${palette.name} bouquet`}
                  style={{
                    filter: `${palette.filter} drop-shadow(0 24px 40px rgba(0,0,0,0.55))`,
                  }}
                  initial={{ opacity: 0, y: 140, scale: 0.7 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ duration: 1.2, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
                />

                <motion.div
                  className="reveal-card"
                  initial={{ opacity: 0, y: 60 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9, delay: 1.1 }}
                >
                  <p className="reveal-note">{gift.note}</p>
                  <p style={{ fontStyle: 'italic', opacity: 0.7, margin: '0 0 1.2rem' }}>
                    A {palette.name} bouquet, chosen with you in mind.
                  </p>
                  <a
                    className="btn-gold"
                    href="https://wa.me/60000000000?text=I%20received%20a%20Bloom%20Drop%20and%20would%20love%20the%20real%20bouquet"
                    target="_blank"
                    rel="noreferrer"
                    style={{ textDecoration: 'none', display: 'inline-block' }}
                  >
                    Order the real bouquet
                  </a>
                </motion.div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {!open && (
          <p className="recipient-hint">Someone sent you flowers — tap to open</p>
        )}
      </div>
    </div>
  )
}
