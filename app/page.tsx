'use client'

import { useState } from 'react'
import EnvelopeScene from '@/components/envelope-scene'
import TextScenes from '@/components/text-scenes'
import ProposalScene from '@/components/proposal-scene'
import SuccessScene from '@/components/success-scene'
import BackgroundMusic from '@/components/background-music'

// Define all possible scenes in the proposal flow
type Scene = 'envelope' | 'text' | 'proposal' | 'success'

/**
 * Home Page - Valentine's Proposal Flow
 * Orchestrates the entire experience from envelope opening to proposal success.
 * Manages scene transitions and background music playback.
 */
export default function Home() {
  // Track which scene is currently being displayed
  const [currentScene, setCurrentScene] = useState<Scene>('envelope')
  // Control background music playback
  const [isMusicPlaying, setIsMusicPlaying] = useState(false)

  /**
   * handleEnvelopeOpen
   * Called when user opens the envelope.
   * Transitions to the text scenes phase.
   */
  const handleEnvelopeOpen = () => {
    setCurrentScene('text')
  }

  /**
   * handleMusicStart
   * Called when envelope is opened to begin playing background music.
   */
  const handleMusicStart = () => {
    setIsMusicPlaying(true)
  }

  /**
   * handleTextComplete
   * Called when all text scenes have finished displaying.
   * Transitions to the main proposal scene with buttons.
   */
  const handleTextComplete = () => {
    setCurrentScene('proposal')
  }

  /**
   * handleProposalSuccess
   * Called when user clicks the YES button.
   * Transitions to the success/celebration scene.
   */
  const handleProposalSuccess = () => {
    setCurrentScene('success')
  }

  return (
    <>
      {/* CHANGED: Background Music Player - starts playing from 0.2 seconds into the song at 40% volume */}
      <BackgroundMusic shouldPlay={isMusicPlaying} startTime={2.5} volume={0.4} />

      {/* CHANGED: Main Content Container - fully responsive with proper mobile/desktop support */}
      <main className="min-h-screen flex items-center justify-center p-2 sm:p-4 md:p-6">
        {/* Envelope Scene - initial interactive element */}
        {currentScene === 'envelope' && (
          <EnvelopeScene onOpen={handleEnvelopeOpen} onMusicStart={handleMusicStart} />
        )}

        {/* Text Scenes - emotional setup messages */}
        {currentScene === 'text' && (
          <TextScenes onComplete={handleTextComplete} />
        )}

        {/* Proposal Scene - main interaction with YES/NO buttons */}
        {currentScene === 'proposal' && (
          <ProposalScene onSuccess={handleProposalSuccess} />
        )}

        {/* Success Scene - celebration when YES is clicked */}
        {currentScene === 'success' && <SuccessScene />}
      </main>
    </>
  )
}
