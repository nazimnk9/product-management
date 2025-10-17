"use client"

export function BeautifulLoader() {
  return (
    <div className="flex flex-col items-center justify-center gap-4">
      <div className="relative w-16 h-16 sm:w-20 sm:h-20">
        {/* Outer rotating ring */}
        <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary border-r-accent animate-spin"></div>

        {/* Middle pulsing ring */}
        <div className="absolute inset-2 rounded-full border-2 border-primary/30 animate-pulse"></div>

        {/* Inner gradient circle */}
        <div className="absolute inset-4 rounded-full bg-gradient-to-r from-primary to-accent opacity-20 animate-pulse"></div>
      </div>
      <p className="text-sm sm:text-base font-semibold text-muted-foreground animate-pulse">Loading...</p>
    </div>
  )
}
