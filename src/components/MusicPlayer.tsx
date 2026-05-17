import { useState, useRef, useEffect } from 'react'

export function MusicPlayer() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [playing, setPlaying] = useState(false)
  const [userInteracted, setUserInteracted] = useState(false)

  useEffect(() => {
    const tryAutoplay = () => {
      if (!audioRef.current || userInteracted) return
      audioRef.current.volume = 0.3
      audioRef.current.play().then(() => {
        setPlaying(true)
        setUserInteracted(true)
      }).catch(() => {})
    }

    const onInteraction = () => {
      if (userInteracted) return
      tryAutoplay()
    }

    tryAutoplay()
    document.addEventListener('click', onInteraction, { once: true })
    document.addEventListener('touchstart', onInteraction, { once: true })
    document.addEventListener('scroll', onInteraction, { once: true })

    return () => {
      document.removeEventListener('click', onInteraction)
      document.removeEventListener('touchstart', onInteraction)
      document.removeEventListener('scroll', onInteraction)
    }
  }, [userInteracted])

  const toggle = () => {
    if (!audioRef.current) return
    if (playing) {
      audioRef.current.pause()
      setPlaying(false)
    } else {
      audioRef.current.volume = 0.3
      audioRef.current.play().then(() => {
        setPlaying(true)
        setUserInteracted(true)
      }).catch(() => {})
    }
  }

  return (
    <>
      <audio ref={audioRef} src="/music.mp3" loop preload="auto" />
      <button
        onClick={toggle}
        className="fixed bottom-6 left-6 z-50 w-14 h-14 rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-110"
        style={{
          background: playing
            ? 'linear-gradient(135deg, var(--red-bright), var(--red))'
            : 'rgba(255,255,255,0.1)',
          border: '1px solid rgba(255,255,255,0.15)',
          backdropFilter: 'blur(10px)',
        }}
        aria-label={playing ? 'Pausar música' : 'Reproducir música'}
      >
        {playing ? (
          <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15.536 8.464a5 5 0 010 7.072M18.364 5.636a9 9 0 010 12.728M6 18V6l6 6-6 6z" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M5.586 15H4a1 1 0 01-1-1v-4a1 1 0 011-1h1.586l4.707-4.707A1 1 0 0112 5v14a1 1 0 01-1.707.707L5.586 15z" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M17 14l2-2m0 0l2-2m-2 2l-2-2m2 2l2 2" />
          </svg>
        )}
      </button>
    </>
  )
}
