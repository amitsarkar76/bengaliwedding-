
import { useEffect, useRef, useState } from 'react';

export function MusicButton() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [playing, setPlaying] = useState(false);
  const [started, setStarted] = useState(false);
  const userPaused = useRef(false);

  useEffect(() => {
    const startMusic = async () => {
      const audio = audioRef.current;

      if (!audio || userPaused.current || started) return;

      try {
        await audio.play();
        setStarted(true);
        setPlaying(true);
      } catch (error) {
        console.log('Waiting for browser permission');
      }
    };

    const handleScroll = () => {
      startMusic();
    };

    window.addEventListener('scroll', handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, [started]);

  const toggleMusic = async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (!audio.paused) {
      audio.pause();
      userPaused.current = true;
      setPlaying(false);
    } else {
      userPaused.current = false;

      try {
        await audio.play();
        setStarted(true);
        setPlaying(true);
      } catch (error) {
        console.log(error);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src="/audio/bgm.mp3"
        loop
        preload="auto"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      <button
        className={`bgm-btn ${playing ? 'is-playing' : 'is-paused'}`}
        onClick={toggleMusic}
        aria-label={playing ? 'Pause music' : 'Play music'}
      >
        {playing ? '♫' : '🔇'}
      </button>
    </>
  );
}