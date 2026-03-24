import React from 'react';
import SnakeGame from './components/SnakeGame';
import MusicPlayer from './components/MusicPlayer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#050505] text-[#00ffff] flex flex-col items-center justify-center relative overflow-hidden font-vt">
      {/* Glitch & Noise Overlays */}
      <div className="bg-noise"></div>
      <div className="scanlines"></div>

      {/* Main Content */}
      <main className="relative z-10 w-full max-w-5xl mx-auto px-4 py-8 flex flex-col items-center justify-center min-h-screen gap-12 screen-tear">
        
        {/* Header */}
        <div className="text-center mb-4 border-4 border-[#ff00ff] p-4 bg-[#00ffff]/10 shadow-[8px_8px_0_#00ffff]">
          <h1 
            className="text-4xl md:text-5xl font-pixel text-white glitch-text uppercase"
            data-text="SYS.SNAKE_PROTOCOL"
          >
            SYS.SNAKE_PROTOCOL
          </h1>
          <p className="text-[#ff00ff] font-vt text-3xl mt-4 uppercase tracking-widest bg-black inline-block px-2">
            // STATUS: COMPROMISED
          </p>
        </div>

        {/* Game Container */}
        <div className="w-full flex justify-center">
          <SnakeGame />
        </div>

        {/* Music Player Container */}
        <div className="w-full mt-auto pb-8">
          <MusicPlayer />
        </div>
        
      </main>
    </div>
  );
}
