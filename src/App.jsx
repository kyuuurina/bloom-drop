import { useMemo, useState, useCallback } from 'react'
import { AnimatePresence } from 'framer-motion'
import Landing from './components/Landing.jsx'
import GardenQuiz from './components/GardenQuiz.jsx'
import GazeboScene from './components/GazeboScene.jsx'
import SendSequence from './components/SendSequence.jsx'
import Recipient from './components/Recipient.jsx'
import { PALETTES } from './data/bouquets.js'

// Decode a gift payload from the URL (recipient link). Falls back gracefully.
function readGift() {
  const params = new URLSearchParams(window.location.search)
  const raw = params.get('gift')
  if (!raw) return null
  try {
    return JSON.parse(decodeURIComponent(escape(atob(raw))))
  } catch {
    return { note: 'Someone sent you flowers 🌸', paletteId: PALETTES[0].id }
  }
}

export default function App() {
  const gift = useMemo(readGift, [])

  // Sender-side scene machine: landing → garden → gazebo → send → (loop)
  const [step, setStep] = useState('landing')
  const [answers, setAnswers] = useState({})

  // Round-robin which of the three fixed arrangements we "generate" — quiz
  // answers are cosmetic (per brief), so we just rotate on each run.
  const [runIndex, setRunIndex] = useState(0)
  const [paletteIndex, setPaletteIndex] = useState(0)

  const [note, setNote] = useState(
    'Thinking of you today. These reminded me of you. — with love',
  )

  const startQuiz = useCallback(() => setStep('garden'), [])

  const finishQuiz = useCallback(
    (finalAnswers) => {
      setAnswers(finalAnswers)
      setPaletteIndex(runIndex % PALETTES.length) // the "generated" pick
      setStep('gazebo')
    },
    [runIndex],
  )

  const goSend = useCallback(() => setStep('send'), [])

  const finishSend = useCallback(() => {
    // Loop back to landing; advance the round-robin for the next run.
    setRunIndex((i) => i + 1)
    setAnswers({})
    setStep('landing')
  }, [])

  if (gift) return <Recipient gift={gift} />

  return (
    <div className="stage">
      <AnimatePresence mode="wait">
        {step === 'landing' && <Landing key="landing" onBegin={startQuiz} />}

        {step === 'garden' && (
          <GardenQuiz key="garden" onComplete={finishQuiz} />
        )}

        {step === 'gazebo' && (
          <GazeboScene
            key="gazebo"
            answers={answers}
            paletteIndex={paletteIndex}
            setPaletteIndex={setPaletteIndex}
            note={note}
            setNote={setNote}
            onSend={goSend}
          />
        )}

        {step === 'send' && (
          <SendSequence
            key="send"
            paletteIndex={paletteIndex}
            note={note}
            onDone={finishSend}
          />
        )}
      </AnimatePresence>

      {/* Dev helper: preview the recipient side without needing a real link. */}
      <PreviewRecipientLink paletteIndex={paletteIndex} note={note} />
    </div>
  )
}

function PreviewRecipientLink({ paletteIndex, note }) {
  const openRecipient = () => {
    const payload = {
      paletteId: PALETTES[paletteIndex]?.id ?? PALETTES[0].id,
      note,
    }
    const encoded = btoa(unescape(encodeURIComponent(JSON.stringify(payload))))
    window.open(`${window.location.pathname}?gift=${encoded}`, '_blank')
  }
  return (
    <div className="dev-badge" onClick={openRecipient} title="Open recipient view">
      preview recipient link ↗
    </div>
  )
}
