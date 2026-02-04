'use client'

import { useState, useEffect } from 'react'

interface TextScenesProps {
  onComplete: () => void
}

/**
 * Text scenes array - each scene displays for 3 seconds then fades to next
 * These scenes set the emotional tone before the proposal interaction.
 */
const scenes = [
  'Hi Em,\nThis is not a serious website.\nStay here for a moment.',
  'I know life feels a little loud lately.',
  'So this is a small quiet corner on the internet.',
  'No pressure.\nNo heavy conversations.\nNo expectations.',
  'Just you and me.\nA few hours.\nSome fresh air.\nA lot of peace.',
]

/**
 * TextScenes Component
 * Displays a series of text scenes with fade in/out transitions.
 * Each scene displays for 3 seconds before moving to the next.
 * Shows static progress indicator at bottom for scene tracking (NO fade animation).
 */
export default function TextScenes({ onComplete }: TextScenesProps) {
  const [currentSceneIndex, setCurrentSceneIndex] = useState(0)
  const [isVisible, setIsVisible] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false)

      setTimeout(() => {
        if (currentSceneIndex < scenes.length - 1) {
          setCurrentSceneIndex(currentSceneIndex + 1)
          setIsVisible(true)
        } else {
          onComplete()
        }
      }, 500)
    }, 4000)

    return () => clearTimeout(timer)
  }, [currentSceneIndex, onComplete])

  return (
    <div
      className={`text-center max-w-2xl mx-auto px-4 transition-all duration-1000 ${
        isVisible ? 'opacity-100' : 'opacity-0'
      }`}
    >
      <div className="space-y-2">
        {scenes[currentSceneIndex].split('\n').map((line, idx) => (
          <p
            key={idx}
            className="text-xl sm:text-2xl md:text-3xl lg:text-4xl font-light text-foreground leading-relaxed"
          >
            {line}
          </p>
        ))}
      </div>

      {/* CHANGED: Progress indicator - now STATIC (no fade animation), just displays status */}
      <div className="mt-8 sm:mt-12 flex justify-center gap-1.5 sm:gap-2">
        {scenes.map((_, idx) => (
          <div
            key={idx}
            className={`h-1 ${
              idx === currentSceneIndex
                ? 'w-8 bg-primary'
                : idx < currentSceneIndex
                  ? 'w-8 bg-primary/40'
                  : 'w-2 bg-border'
            }`}
          />
        ))}
      </div>
    </div>
  )
}
