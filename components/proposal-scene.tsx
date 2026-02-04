'use client'

import { useState } from 'react'

interface ProposalSceneProps {
  onSuccess: () => void
}

interface NoButtonPosition {
  x: number
  y: number
}

/**
 * ProposalScene
 * Main proposal interaction with YES and NO buttons.
 * The NO button moves away when clicked and appears elsewhere on screen.
 * The GIF changes on the first NO click.
 */
export default function ProposalScene({ onSuccess }: ProposalSceneProps) {
  const [noClickCount, setNoClickCount] = useState(0)
  const [noPosition, setNoPosition] = useState<NoButtonPosition | null>(null)
  const [isFirstNoClick, setIsFirstNoClick] = useState(true)
  const [gifSource, setGifSource] = useState<string>('./will.gif')

  /**
   * generateRandomPosition
   * Creates a random position for the NO button that avoids the center area
   */
  const generateRandomPosition = (): NoButtonPosition => {
    const margin = 80
    const centerAvoidSize = 300

    // ✅ FIX: Initialize values so TypeScript is satisfied
    let x = 0
    let y = 0
    let validPosition = false

    while (!validPosition) {
      x = Math.random() * (window.innerWidth - 2 * margin) + margin
      y = Math.random() * (window.innerHeight - 2 * margin) + margin

      const centerX = window.innerWidth / 2
      const centerY = window.innerHeight / 2

      const distanceFromCenter = Math.sqrt(
        Math.pow(x - centerX, 2) + Math.pow(y - centerY, 2)
      )

      validPosition = distanceFromCenter > centerAvoidSize / 2
    }

    return { x, y }
  }

  /**
   * handleNoClick
   */
  const handleNoClick = () => {
    const newCount = noClickCount + 1
    setNoClickCount(newCount)

    if (isFirstNoClick) {
      setIsFirstNoClick(false)
      setGifSource('./crying.gif')
    }

    const newPosition = generateRandomPosition()
    setNoPosition(newPosition)
  }

  return (
    <div
      className="flex flex-col items-center justify-center gap-6 w-full h-screen px-4 py-8"
      style={{ backgroundColor: isFirstNoClick ? '#F9FBF9' : '#FFFFFF' }}
    >
      {/* GIF */}
      <div className="w-48 h-48 md:w-64 md:h-64 rounded-2xl flex items-center justify-center">
        <img
          className="w-40 h-40 object-contain"
          src={gifSource}
          alt="GIF"
          key={gifSource}
        />
      </div>

      {/* Question */}
      <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-center leading-tight max-w-md">
        Will you be my Valentine?
      </h2>

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 items-center justify-center w-full max-w-lg">
        {/* YES */}
        <button
          onClick={onSuccess}
          className="px-8 py-3 bg-black text-white border-2 border-black rounded-md font-semibold transition-all duration-300 hover:shadow-lg w-full sm:w-auto"
        >
          Yes, I will
        </button>

        {/* NO */}
        {noPosition === null ? (
          <button
            onClick={handleNoClick}
            className="px-8 py-3 bg-[#F9FBF9] text-black border-2 border-black rounded-md font-semibold transition-all duration-300 w-full sm:w-auto"
          >
            No
          </button>
        ) : (
          <button
            onClick={handleNoClick}
            style={{
              position: 'fixed',
              left: `${noPosition.x}px`,
              top: `${noPosition.y}px`,
              transform: 'translate(-50%, -50%)',
            }}
            className="px-8 py-3 bg-white text-black border-2 border-black rounded-md font-semibold transition-all duration-300 z-20"
          >
            No
          </button>
        )}
      </div>
    </div>
  )
}
