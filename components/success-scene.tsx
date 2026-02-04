'use client'

/**
 * SuccessScene Component
 * CHANGED: Removed fade-in animation for immediate display.
 * Displays the celebration screen after the YES button is clicked.
 * Shows success message with floating heart decorations.
 */
export default function SuccessScene() {
  return (
    <div className="flex flex-col items-center justify-center gap-2 w-full h-screen px-4 py-8">
      {/* GIF Placeholder */}
      <div className="w-48 h-48 sm:w-56 sm:h-56 md:w-64 md:h-64 flex items-center justify-center flex-shrink-0">
        <img 
          className="w-32 h-32 sm:w-40 sm:h-40 md:w-40 md:h-40 object-contain"
          src="./hug.gif"
          alt="Celebration GIF"
        />
      </div>

      {/* Success Message */}
      <div className="text-center space-y-4">
        <div className="space-y-2">
          <p className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-serif text-foreground">
            Yay
          </p>
          <div className="space-y-1 text-base sm:text-lg md:text-xl text-foreground/70 font-light">
            <p>February 14.</p>
            <p>Just us. No pressure.</p>
            <p>Just peace.</p>
          </div>
        </div>
      </div>

      {/* Decorative hearts floating animation */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {[...Array(5)].map((_, i) => (
          <div
            key={i}
            className="absolute text-pink-400 animate-pulse"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
              animation: `float ${3 + i}s ease-in-out infinite`,
              animationDelay: `${i * 0.2}s`,
            }}
          >
            ♥
          </div>
        ))}
      </div>
    </div>
  )
}
