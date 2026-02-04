'use client'

import { useEffect, useRef } from 'react'

interface BackgroundMusicProps {
  shouldPlay: boolean
  // CHANGED: Added startTime prop to control where music starts playing (in seconds)
  startTime?: number
  // CHANGED: Added volume prop to control audio level (0 to 1, where 1 is 100%)
  volume?: number
}

/**
 * BackgroundMusicComponent
 * Plays ambient background music when the user opens the envelope.
 * Uses a reference to control audio playback and loops the music continuously.
 * 
 * CHANGED: Now supports startTime and volume customization:
 * - startTime: Where to start playing the audio (in seconds, e.g., 5 starts at 5 seconds)
 * - volume: Audio volume level from 0 to 1 (default: 1 for full volume)
 */
export default function BackgroundMusic({ shouldPlay, startTime = 0, volume = 1 }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement>(null)

  // CHANGED: Set the volume when it changes
  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = Math.max(0, Math.min(1, volume)) // Clamp between 0 and 1
    }
  }, [volume])

  useEffect(() => {
    if (!audioRef.current) return

    if (shouldPlay) {
      // CHANGED: Set currentTime to startTime before playing
      audioRef.current.currentTime = startTime
      // Start playing music when envelope opens
      audioRef.current.play().catch((error) => {
        console.log('[v0] Auto-play prevented:', error)
      })
    } else {
      // Pause music when not needed
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [shouldPlay, startTime])

  return (
    <>
      {/* Hidden audio element for background music */}
      <audio
        ref={audioRef}
        loop
        preload="auto"
        crossOrigin="anonymous"
      >
        {/* Using a free ambient music URL - replace with your own URL if needed */}
        <source
          src="./calm.mp3"
          type="audio/mpeg"
        />
        Your browser does not support the audio element.
      </audio>
    </>
  )
}
