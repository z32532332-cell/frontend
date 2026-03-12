import React from 'react';
import { Play } from 'lucide-react'; // Simple icon for the button

const HomePage = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-sky-300 via-sky-100 to-white overflow-hidden relative font-sans">
      
      {/* Decorative Floating Clouds (Background) */}
      <div className="absolute top-20 left-10 w-32 h-16 bg-white rounded-full opacity-60 blur-xl animate-pulse" />
      <div className="absolute top-40 right-20 w-48 h-24 bg-white rounded-full opacity-50 blur-2xl" />

      {/* Main Content Container */}
      <div className="container mx-auto px-6 pt-20 pb-12 flex flex-col md:flex-row items-center justify-between relative z-10">
        
        {/* Left Side: Text & CTA */}
        <div className="md:w-1/2 text-center md:text-left space-y-6">
          <h1 className="text-5xl md:text-7xl font-black text-blue-900 leading-tight">
            Coloring <span className="text-orange-500">Magic</span> <br />
            for Little Kids!
          </h1>
          <p className="text-xl text-blue-800/80 font-medium max-w-md">
            The easiest and funnest way to bring your favorite characters to life with 100+ colors.
          </p>
          
          {/* The "Bubbly" Button from your image */}
          <button className="group relative bg-orange-500 hover:bg-orange-400 text-white text-2xl font-black px-10 py-5 rounded-full shadow-[0_8px_0_rgb(194,65,12)] transition-all active:translate-y-1 active:shadow-none flex items-center gap-3 mx-auto md:mx-0">
            START COLORING
            <Play className="fill-white" size={28} />
          </button>
        </div>

        {/* Right Side: Hero Image (The Boy/Character) */}
        <div className="md:w-1/2 mt-12 md:mt-0 relative">
          {/* This is where you put your main character image */}
          <div className="relative z-10  animate-[bounce_4s_infinite]">
             <img 
               src="https://png.pngtree.com/png-vector/20250909/ourmid/pngtree-happy-little-artist-boy-painting-with-palette-and-brush-png-image_17394919.webp" 
               alt="Happy Kid" 
               className="w-full max-w-lg mx-auto drop-shadow-2xl"
             />
          </div>
          
          {/* Background circle decoration */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-yellow-300 rounded-full blur-3xl opacity-30 -z-10" />
        </div>
      </div>
    </div>
  );
};

export default HomePage;