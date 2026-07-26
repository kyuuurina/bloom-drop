import { useEffect, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PALETTES, SWAP_POOL } from '../data/bouquets.js'
import { CloseIcon } from './Icons.jsx'

const IMG = '/assets/images'

// Narrow/portrait screens dock the edit panel as a bottom sheet, so the bouquet
// should lift up rather than slide left to stay visible.
function useNarrow() {
  const query = '(max-aspect-ratio: 1/1), (max-width: 720px)'
  const [narrow, setNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia(query).matches,
  )
  useEffect(() => {
    const mq = window.matchMedia(query)
    const onChange = () => setNarrow(mq.matches)
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])
  return narrow
}

// Phases within the gazebo: the camera settles on the table (reveal), a meaning
// card explains the arrangement, then the edit panel lets the user customize.
export default function GazeboScene({
  paletteIndex,
  setPaletteIndex,
  note,
  onSend,
}) {
  const [phase, setPhase] = useState('reveal') // reveal → meaning → edit
  const palette = PALETTES[paletteIndex]
  const narrow = useNarrow()

  // Editable flower list — reset whenever the palette changes.
  const [flowers, setFlowers] = useState(palette.flowers)
  useEffect(() => {
    setFlowers(PALETTES[paletteIndex].flowers)
  }, [paletteIndex])

  // Auto-advance from the settle to the meaning card.
  useEffect(() => {
    if (phase !== 'reveal') return
    const t = setTimeout(() => setPhase('meaning'), 2600)
    return () => clearTimeout(t)
  }, [phase])

  const swapFlower = useCallback((i) => {
    setFlowers((cur) => {
      const used = new Set(cur.map((f) => f.name))
      const pick = SWAP_POOL.find((f) => !used.has(f.name)) || SWAP_POOL[0]
      const nextList = [...cur]
      nextList[i] = pick
      return nextList
    })
  }, [])

  const settled = phase !== 'reveal'

  return (
    <motion.div
      className="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Establishing gazebo shot, fades out as we push in to the table. */}
      <motion.img
        className="bg-cover"
        src={`${IMG}/bg-gazebo-wide.jpg`}
        alt=""
        initial={{ opacity: 1, scale: 1 }}
        animate={{ opacity: 0, scale: 1.4 }}
        transition={{ duration: 2.2, ease: [0.22, 1, 0.36, 1] }}
      />
      {/* The table we come to rest on — stays centered. */}
      <motion.img
        className="bg-cover"
        src={`${IMG}/bg-gazebo-table.jpg`}
        alt="Gazebo table"
        initial={{ opacity: 0, scale: 1.5 }}
        animate={{ opacity: 1, scale: settled ? 1.05 : 1.12 }}
        transition={{ duration: settled ? 1 : 2.4, ease: [0.22, 1, 0.36, 1] }}
      />
      <div className="vignette" />

      {/* The "generated" bouquet, centered on screen (flex wrapper so Framer's
          transforms don't fight the centering). */}
      <div className="bouquet-stage">
        <motion.img
          className="bouquet-layer"
          src={palette.image}
          alt={`${palette.name} bouquet`}
          style={{ filter: `${palette.filter}` }}
          initial={{ opacity: 0, scale: 0.7, y: 40 }}
          animate={{
            opacity: 1,
            // Edit phase: on wide screens slide left of the side panel; on narrow
            // screens lift up above the bottom sheet and shrink a touch.
            scale: phase === 'edit' && narrow ? 0.82 : 1,
            y: phase === 'edit' && narrow ? '-30%' : 0,
            x: phase === 'edit' && !narrow ? '-18%' : '0%',
          }}
          transition={{
            opacity: { duration: 1.4, delay: 0.6 },
            scale: { duration: 1, delay: phase === 'edit' ? 0 : 0.6, ease: [0.22, 1, 0.36, 1] },
            x: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
            y: { duration: 0.9, ease: [0.22, 1, 0.36, 1] },
          }}
        />
      </div>

      {phase === 'reveal' && (
        <motion.p
          className="reveal-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.8, 0.8] }}
          transition={{ duration: 2.6 }}
        >
          Arranging something just for them…
        </motion.p>
      )}

      {/* ---- Meaning card ---- */}
      <AnimatePresence>
        {phase === 'meaning' && (
          <motion.div
            className="center-col"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.div
              className="meaning-card"
              initial={{ opacity: 0, y: 40, rotateX: -12 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              exit={{ opacity: 0, y: 30, scale: 0.96 }}
              transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            >
              <button
                className="close-x"
                onClick={() => setPhase('edit')}
                title="Close"
              >
                <CloseIcon />
              </button>
              <h3 className="meaning-title">Why we chose these</h3>
              <p className="meaning-sub">{palette.name}</p>
              <ul className="meaning-list">
                {palette.flowers.map((f) => (
                  <li key={f.name}>
                    <div className="flower-name">{f.name}</div>
                    <div className="flower-meaning">{f.meaning}</div>
                  </li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ---- Edit panel ---- */}
      <AnimatePresence>
        {phase === 'edit' && (
          <>
            <motion.aside
              className="edit-panel"
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            >
              <div className="edit-h">Colour palette</div>
              <div className="palette-row">
                {PALETTES.map((p, i) => (
                  <div
                    key={p.id}
                    className={`palette-chip ${i === paletteIndex ? 'on' : ''}`}
                    onClick={() => setPaletteIndex(i)}
                  >
                    <div className="palette-swatches">
                      {p.swatch.map((c, k) => (
                        <span key={k} style={{ background: c }} />
                      ))}
                    </div>
                    <div className="palette-name">{p.name}</div>
                  </div>
                ))}
              </div>
              <p className="palette-blurb">{palette.blurb}</p>
              {palette.placeholder && (
                <p className="placeholder-note">
                  * final art for this palette is coming — shown re-tinted as a
                  stand-in.
                </p>
              )}

              <div className="edit-h">The flowers</div>
              {flowers.map((f, i) => (
                <div className="flower-row" key={i}>
                  <div>
                    <div className="fr-name">{f.name}</div>
                    <div className="fr-meaning">{f.meaning}</div>
                  </div>
                  <button className="swap-btn" onClick={() => swapFlower(i)}>
                    Swap
                  </button>
                </div>
              ))}

              <div className="edit-h">Your note</div>
              <p className="palette-blurb" style={{ marginTop: 0 }}>
                “{note}”
              </p>
            </motion.aside>

            <motion.div
              className="send-cta"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ delay: 0.5 }}
            >
              <button className="btn-gold" onClick={onSend}>
                Send Bouquet
              </button>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
