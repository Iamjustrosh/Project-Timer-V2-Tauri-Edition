import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, TimerReset, FlagTriangleRight } from 'lucide-react'

function Stopwatch() {
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const [laps, setLaps] = useState([])
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev + 1)
      }, 1000)
    }
    return () => clearInterval(intervalRef.current)
  }, [isRunning])

  const handleStartPause = () => {
    setIsRunning((prev) => !prev)
  }

  const handleReset = () => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    setTime(0)
    setLaps([])
  }

  const handleLap = () => {
    const lastTime = laps.length ? laps[laps.length - 1].time : 0
    setLaps((prev) => [
      ...prev,
      {
        number: prev.length + 1,
        time: time,
        diff: time - lastTime,
      },
    ])
  }

  const formatTime = (s) => {
    const h = Math.floor(s / 3600)
    const m = Math.floor((s % 3600) / 60)
    const sec = s % 60
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`
  }

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Enter') {
        e.preventDefault()
        handleStartPause()
      } else if (e.code === 'Space') {
        if (isRunning) handleLap()
      } else if (e.code === 'Escape') {
        handleReset()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isRunning, time, laps])

  return (
    <div className="w-full max-w-md px-4 py-4 flex flex-col items-center gap-6 text-white no-drag">
      {/* Time Display */}
      <div className="text-4xl md:text-5xl font-mono text-center drop-shadow-lg">
        {formatTime(time)}
      </div>
      <div className="text-xl md:text-2xl font-mono text-center drop-shadow-lg -mt-8">
        Hr : Min : Sec
      </div>

      {/* Controls */}
      <div className="flex flex-wrap justify-center gap-4">
        <button
          onClick={handleStartPause}
          className="bg-green-500 px-4 py-2 rounded-full hover:bg-green-600 transition"
        >
          {isRunning ? <Pause /> : <Play />}
        </button>
        <button
          onClick={handleLap}
          disabled={!isRunning}
          className="bg-yellow-500 px-4 py-2 rounded-full hover:bg-yellow-600 transition disabled:opacity-50"
        >
          <FlagTriangleRight />
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-500 px-4 py-2 rounded-full hover:bg-gray-600 transition"
        >
          <TimerReset />
        </button>
      </div>

      {/* Lap List */}
      {laps.length > 0 && (
        <div className="mt-4 w-full max-h-60 bg-white/10 p-3 rounded-xl overflow-y-auto custom-scroll">
          <div className="text-sm font-semibold text-gray-200 mb-2 flex justify-between">
            <span>Lap</span>
            <span>+Diff</span>
            <span>Total</span>
          </div>
          {laps.map((lap) => (
            <div
              key={lap.number}
              className="flex justify-between text-sm text-white border-b border-white/10 py-1"
            >
              <span>#{lap.number}</span>
              <span>{formatTime(lap.diff)}</span>
              <span>{formatTime(lap.time)}</span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default Stopwatch
