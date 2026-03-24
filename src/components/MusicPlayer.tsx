import React, { useState, useEffect, useRef } from 'react';
import { Play, Pause, SkipForward, SkipBack, Volume2, VolumeX } from 'lucide-react';

interface Track {
  id: string;
  title: string;
  artist: string;
  url: string;
}

const TRACKS: Track[] = [
  {
    id: '1',
    title: 'ERR_0x1A // CORRUPT_WAVE',
    artist: 'UNKNOWN_ENTITY',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
  },
  {
    id: '2',
    title: 'SYS_OVERLOAD // BASS_INJECT',
    artist: 'MAINFRAME',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
  },
  {
    id: '3',
    title: 'NULL_POINTER // DRIFT',
    artist: 'GHOST_IN_RAM',
    url: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
  },
];

export default function MusicPlayer() {
  const [currentTrackIndex, setCurrentTrackIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);
  
  const audioRef = useRef<HTMLAudioElement>(null);

  const currentTrack = TRACKS[currentTrackIndex];

  useEffect(() => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.play().catch(e => console.error("Audio play failed:", e));
      } else {
        audioRef.current.pause();
      }
    }
  }, [isPlaying, currentTrackIndex]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.muted = isMuted;
    }
  }, [isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);
  const toggleMute = () => setIsMuted(!isMuted);

  const nextTrack = () => {
    setCurrentTrackIndex((prev) => (prev + 1) % TRACKS.length);
    setIsPlaying(true);
  };

  const prevTrack = () => {
    setCurrentTrackIndex((prev) => (prev - 1 + TRACKS.length) % TRACKS.length);
    setIsPlaying(true);
  };

  const handleTimeUpdate = () => {
    if (audioRef.current) {
      const current = audioRef.current.currentTime;
      const duration = audioRef.current.duration;
      if (duration) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleEnded = () => {
    nextTrack();
  };

  return (
    <div className="bg-black border-4 border-[#00ffff] p-6 w-full max-w-md mx-auto font-vt relative shadow-[8px_8px_0_#ff00ff]">
      <div className="absolute top-0 left-0 bg-[#00ffff] text-black px-2 py-1 text-sm font-bold uppercase">
        AUDIO_SUBSYSTEM.exe
      </div>
      
      <audio
        ref={audioRef}
        src={currentTrack.url}
        onTimeUpdate={handleTimeUpdate}
        onEnded={handleEnded}
      />
      
      <div className="flex flex-col items-center space-y-6 mt-4">
        <div className="text-center w-full border-b-2 border-dashed border-[#ff00ff] pb-4">
          <h2 className="text-2xl text-white uppercase glitch-text" data-text={currentTrack.title}>
            {currentTrack.title}
          </h2>
          <p className="text-[#00ffff] text-xl mt-1 uppercase">[{currentTrack.artist}]</p>
        </div>

        {/* Progress Bar */}
        <div className="w-full h-4 bg-[#050505] border-2 border-[#00ffff] relative overflow-hidden">
          <div 
            className="h-full bg-[#ff00ff] transition-all duration-100 ease-linear"
            style={{ width: `${progress}%` }}
          />
          {/* Scanline over progress */}
          <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI0IiBoZWlnaHQ9IjQiPgo8cmVjdCB3aWR0aD0iNCIgaGVpZ2h0PSIyIiBmaWxsPSJyZ2JhKDAsMCwwLDAuNSkiLz4KPC9zdmc+')] opacity-50" />
        </div>

        {/* Controls */}
        <div className="flex items-center justify-between w-full px-4">
          <button 
            onClick={toggleMute}
            className="text-[#00ffff] hover:text-[#ff00ff] hover:bg-[#00ffff]/20 p-2 border-2 border-transparent hover:border-[#ff00ff] transition-none"
          >
            {isMuted ? <VolumeX size={24} /> : <Volume2 size={24} />}
          </button>
          
          <div className="flex items-center space-x-4">
            <button 
              onClick={prevTrack}
              className="p-2 text-[#ff00ff] border-2 border-[#ff00ff] hover:bg-[#ff00ff] hover:text-black transition-none"
            >
              <SkipBack size={24} />
            </button>
            
            <button 
              onClick={togglePlay}
              className="p-3 bg-[#00ffff] text-black border-2 border-[#00ffff] hover:bg-black hover:text-[#00ffff] transition-none"
            >
              {isPlaying ? <Pause size={28} /> : <Play size={28} className="ml-1" />}
            </button>
            
            <button 
              onClick={nextTrack}
              className="p-2 text-[#ff00ff] border-2 border-[#ff00ff] hover:bg-[#ff00ff] hover:text-black transition-none"
            >
              <SkipForward size={24} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
