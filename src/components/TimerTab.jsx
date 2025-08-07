import React, { useState, useEffect, useRef } from 'react'
import { Play, Pause, TimerReset } from 'lucide-react'

function TimerTab() {
  const [inputTime, setInputTime] = useState(0)
  const [time, setTime] = useState(0)
  const [isRunning, setIsRunning] = useState(false)
  const intervalRef = useRef(null)

  useEffect(() => {
    if (isRunning && time > 0) {
      intervalRef.current = setInterval(() => {
        setTime((prev) => prev - 1)
      }, 1000)
    }

    return () => clearInterval(intervalRef.current)
  }, [isRunning, time])

  const handleStartPause = () => {
    if (time === 0) return
    setIsRunning((prev) => !prev)
  }

  const handleReset = () => {
    clearInterval(intervalRef.current)
    setIsRunning(false)
    setTime(inputTime * 60)
  }

  const handleTimeChange = (e) => {
    const value = parseInt(e.target.value) || 0
    setInputTime(value)
    setTime(value * 60)
  }

  const formatTime = (s) =>
    `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`

  useEffect(() => {
    const handleKeyPress = (e) => {
      if (e.code === 'Enter') {
        e.preventDefault()
        handleStartPause()
      } else if (e.code === 'Escape') {
        handleReset()
      }
    }

    window.addEventListener('keydown', handleKeyPress)
    return () => window.removeEventListener('keydown', handleKeyPress)
  }, [isRunning, time])

  return (
    <div className="flex flex-col items-center gap-6 text-white w-full no-drag">
      {/* Input Time Field */}
      <div className="flex flex-col items-center gap-2">
        <label className="text-sm opacity-70">Set Timer (in mins)</label>
        <input
          type="number"
          min={1}
          value={inputTime}
          onChange={handleTimeChange}
          className="px-4 py-1 rounded-full text-white/50 outline-none w-32 text-center"
          disabled={isRunning}
        />
      </div>

      {/* Timer Display */}
      <div className="text-5xl font-mono drop-shadow-lg">{formatTime(time)}</div>

      {/* Buttons */}
      <div className="flex gap-4">
        <button
          onClick={handleStartPause}
          className="bg-blue-500 px-4 py-2 rounded-full hover:bg-blue-600 transition"
        >
          {isRunning ? <Pause /> : <Play />}
        </button>
        <button
          onClick={handleReset}
          className="bg-gray-500 px-4 py-2 rounded-full hover:bg-gray-600 transition"
        >
          <TimerReset />
        </button>
      </div>
    </div>
  )
}

export default TimerTab
