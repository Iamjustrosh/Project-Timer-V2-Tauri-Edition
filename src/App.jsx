import React, { useState, useEffect } from 'react'
import { X } from 'lucide-react'
import Timer from './components/TimerTab'
import Stopwatch from './components/Stopwatch'
import { getCurrentWindow } from "@tauri-apps/api/window";
import { invoke } from "@tauri-apps/api/core";
import "./App.css";

function App() {
  const [mode, setMode] = useState('timer') // 'timer' | 'stopwatch'
  const handleClose = async () => {
    const win = await getCurrentWindow();
    await win.close();
  };


  return (
    <>
      <div className="h-screen w-full p-4 sm:p-8 backdrop-blur-3xl rounded-lg border border-white/20 flex flex-col items-center justify-start relative drag-region overflow-auto custom-scroll">

        {/* Drag region */}
        <div data-tauri-drag-region className="absolute top-0 left-0 w-full h-6 z-10" />

        {/* Close Button */}
        <button
          className="absolute top-3 right-3 bg-red-500/70 hover:bg-red-500/90 text-white p-1 rounded-full flex items-center justify-center transition-all duration-300 no-drag hover:scale-110 active:scale-95"
          onClick={handleClose}
        >
          <X size={12} />
        </button>

        {/* Mode Switch */}
        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={() => setMode('timer')}
            className={`px-4 py-2 rounded-full text-white transition ${mode === 'timer' ? 'bg-blue-600' : 'bg-blue-400/60 hover:bg-blue-500'
              }`}
          >
            Timer
          </button>
          <button
            onClick={() => setMode('stopwatch')}
            className={`px-4 py-2 rounded-full text-white transition ${mode === 'stopwatch' ? 'bg-green-600' : 'bg-green-400/60 hover:bg-green-500'
              }`}
          >
            Stopwatch
          </button>
        </div>

        {/* Component */}
        <div className="flex-grow flex items-center justify-center p-4">
          {mode === 'timer' ? <Timer /> : <Stopwatch />}
        </div>
      </div>

    </>
  );
}

export default App;
