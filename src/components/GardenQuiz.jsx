import { useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { QUIZ } from '../data/bouquets.js'
import { useSpeech } from '../hooks/useSpeech.js'
import { MicIcon } from './Icons.jsx'

const IMG = '/assets/images'

// Garden entry + 4-question quiz. The garden is a constant backdrop: on entry
// the camera zooms into it, then only the question card changes between steps.
export default function GardenQuiz({ onComplete }) {
  const [index, setIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const q = QUIZ[index]

  const setAnswer = useCallback(
    (val) => setAnswers((a) => ({ ...a, [q.id]: val })),
    [q.id],
  )

  const next = useCallback(() => {
    if (index < QUIZ.length - 1) setIndex((i) => i + 1)
    else onComplete(answers)
  }, [index, answers, onComplete])

  const back = useCallback(() => setIndex((i) => Math.max(0, i - 1)), [])

  const answered =
    q.type === 'choice'
      ? Boolean(answers[q.id])
      : (answers[q.id] || '').trim().length > 0

  return (
    <motion.div
      className="scene"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8 }}
    >
      {/* Camera zoom-into-the-garden on entry; stays centered (no pan). */}
      <motion.img
        className="bg-cover"
        src={`${IMG}/bg-garden-wide.jpg`}
        alt="Illustrated garden"
        initial={{ scale: 1.35 }}
        animate={{ scale: 1.12 }}
        transition={{ scale: { duration: 2, ease: [0.22, 1, 0.36, 1] } }}
      />
      <div className="vignette" />

      <div className="quiz-wrap">
        <AnimatePresence mode="wait">
          <motion.div
            key={q.id}
            className="quiz-card"
            initial={{ opacity: 0, y: 30, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="quiz-progress">
              {QUIZ.map((_, i) => (
                <span key={i} className={`quiz-dot ${i <= index ? 'on' : ''}`} />
              ))}
            </div>

            <div className="quiz-kicker">
              Question {index + 1} of {QUIZ.length}
            </div>
            <h2 className="quiz-prompt">{q.prompt}</h2>

            {q.type === 'choice' ? (
              <div className="choice-grid">
                {q.options.map((opt) => (
                  <button
                    key={opt}
                    className={`choice ${
                      answers[q.id] === opt ? 'selected' : ''
                    }`}
                    onClick={() => setAnswer(opt)}
                  >
                    {opt}
                  </button>
                ))}
              </div>
            ) : (
              <TextAnswer
                value={answers[q.id] || ''}
                onChange={setAnswer}
                placeholder={q.placeholder}
              />
            )}

            <div className="quiz-actions">
              {index > 0 ? (
                <button className="btn-ghost" onClick={back}>
                  Back
                </button>
              ) : (
                <span />
              )}
              <span className="spacer" />
              <button
                className="btn-gold"
                onClick={next}
                disabled={!answered}
                style={{ opacity: answered ? 1 : 0.4 }}
              >
                {index < QUIZ.length - 1 ? 'Next' : 'Arrange my bouquet'}
              </button>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </motion.div>
  )
}

function TextAnswer({ value, onChange, placeholder }) {
  const baseRef = useState({ committed: value })[0]

  const { supported, listening, toggle } = useSpeech(({ finalChunk, interim }) => {
    if (finalChunk) baseRef.committed = `${baseRef.committed} ${finalChunk}`.trim()
    const live = interim ? `${baseRef.committed} ${interim}`.trim() : baseRef.committed
    onChange(live)
  })

  // Keep the committed base in sync when the user types manually.
  const handleType = (e) => {
    baseRef.committed = e.target.value
    onChange(e.target.value)
  }

  return (
    <div>
      <div className="text-field-row">
        <textarea
          className="text-field"
          value={value}
          onChange={handleType}
          placeholder={placeholder}
        />
        {supported && (
          <button
            className={`mic-btn ${listening ? 'listening' : ''}`}
            onClick={toggle}
            title={listening ? 'Stop dictating' : 'Speak your answer'}
            type="button"
          >
            <MicIcon />
          </button>
        )}
      </div>
    </div>
  )
}
