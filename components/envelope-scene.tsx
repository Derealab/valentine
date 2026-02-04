'use client'

import { useState } from 'react'

interface EnvelopeSceneProps {
  onOpen: () => void
  onMusicStart?: () => void
}

/**
 * EnvelopeScene
 * The first interactive element - a pink envelope with a heart that opens.
 * When clicked, it triggers the music to start playing in the background.
 */
export default function EnvelopeScene({ onOpen, onMusicStart }: EnvelopeSceneProps) {
  // Track if envelope is in opening animation state
  const [isOpening, setIsOpening] = useState(false)

  /**
   * handleClick
   * Triggered when user taps the envelope.
   * Starts the opening animation and begins background music.
   */
  const handleClick = () => {
    setIsOpening(true)
    // Start music immediately
    onMusicStart?.()
    // Transition to next scene after animation completes
    setTimeout(onOpen, 600)
  }

  return (
    <div className="flex flex-col items-center justify-center gap-8 cursor-pointer select-none">
      <div
        className={`relative w-80 h-60 transition-all duration-700 ease-out ${
          isOpening
            ? 'opacity-0 scale-95'
            : 'opacity-100 scale-100 hover:scale-105'
        }`}
        onClick={handleClick}
      >
        {/* Envelope Body */}
        <div className="absolute inset-0 bg-gradient-to-br from-pink-300 to-rose-400 rounded-lg shadow-2xl transform perspective">
          {/* Front flap */}
          <div
            className={`absolute inset-0 bg-gradient-to-br from-pink-400 to-rose-500 rounded-lg transition-all duration-700 origin-bottom ${
              isOpening ? '-rotate-45 translate-y-32' : 'rotate-0'
            }`}
          >
            {/* Heart decoration */}
            <div className="flex items-center justify-center h-full">
              <svg
                className="w-20 h-20 text-white drop-shadow-lg"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
              </svg>
            </div>
          </div>

          {/* Back/base of envelope */}
          <div className="absolute inset-0 bg-gradient-to-br from-pink-200 to-rose-300 rounded-lg" />
        </div>

        {/* Shimmer effect on hover */}
        <div className="absolute inset-0 rounded-lg bg-gradient-to-r from-transparent via-white to-transparent opacity-0 hover:opacity-20 transition-opacity duration-300" />
      </div>

      {/* Tap to open text */}
      <div
        className={`text-center transition-all duration-700 ${
          isOpening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <p className="text-lg text-foreground/70 font-light tracking-wider animate-pulse">
          Tap to open
        </p>
      </div>
    </div>
  )
}
