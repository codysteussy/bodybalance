import { useState, useEffect } from 'react';
import type { Exercise } from '../types';

interface TimerProps {
  exercises: Exercise[];
  onFinish: () => void;
}

export function Timer({ exercises, onFinish }: TimerProps) {
  const [currentExerciseIndex, setCurrentExerciseIndex] = useState(0);
  const [timeRemaining, setTimeRemaining] = useState(exercises[0]?.timeInSeconds || 0);
  const [isPaused, setIsPaused] = useState(false);

  const currentExercise = exercises[currentExerciseIndex];
  const progress = ((currentExerciseIndex / exercises.length) * 100);

  useEffect(() => {
    if (isPaused || !currentExercise) return;

    const interval = setInterval(() => {
      setTimeRemaining((prev) => {
        if (prev <= 1) {
          // Move to next exercise
          if (currentExerciseIndex < exercises.length - 1) {
            setCurrentExerciseIndex(currentExerciseIndex + 1);
            return exercises[currentExerciseIndex + 1].timeInSeconds;
          } else {
            // Workout complete
            clearInterval(interval);
            onFinish();
            return 0;
          }
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isPaused, currentExerciseIndex, currentExercise, exercises, onFinish]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const handlePauseToggle = () => {
    setIsPaused(!isPaused);
  };

  const handleSkip = () => {
    if (currentExerciseIndex < exercises.length - 1) {
      setCurrentExerciseIndex(currentExerciseIndex + 1);
      setTimeRemaining(exercises[currentExerciseIndex + 1].timeInSeconds);
    } else {
      onFinish();
    }
  };

  const handlePrevious = () => {
    if (currentExerciseIndex > 0) {
      setCurrentExerciseIndex(currentExerciseIndex - 1);
      setTimeRemaining(exercises[currentExerciseIndex - 1].timeInSeconds);
    }
  };

  if (!currentExercise) {
    return null;
  }

  const timeProgress = ((currentExercise.timeInSeconds - timeRemaining) / currentExercise.timeInSeconds) * 100;

  return (
    <div className="fixed inset-0 bg-gradient-to-br from-purple-900 to-indigo-900 text-white p-8 overflow-y-auto">
      <div className="max-w-4xl mx-auto">
        {/* Progress Bar */}
        <div className="mb-8">
          <div className="flex justify-between text-sm mb-2">
            <span>Exercise {currentExerciseIndex + 1} of {exercises.length}</span>
            <span>{Math.round(progress)}% Complete</span>
          </div>
          <div className="w-full bg-purple-800 rounded-full h-2">
            <div
              className="bg-green-400 h-2 rounded-full transition-all duration-300"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>

        {/* Timer Display */}
        <div className="text-center mb-8">
          <div className="relative inline-block">
            <svg className="transform -rotate-90" width="300" height="300">
              <circle
                cx="150"
                cy="150"
                r="140"
                stroke="rgba(255, 255, 255, 0.2)"
                strokeWidth="12"
                fill="none"
              />
              <circle
                cx="150"
                cy="150"
                r="140"
                stroke="white"
                strokeWidth="12"
                fill="none"
                strokeDasharray={`${2 * Math.PI * 140}`}
                strokeDashoffset={`${2 * Math.PI * 140 * (1 - timeProgress / 100)}`}
                className="transition-all duration-1000 ease-linear"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="text-7xl font-bold">{formatTime(timeRemaining)}</div>
            </div>
          </div>
        </div>

        {/* Exercise Info */}
        <div className="bg-white bg-opacity-10 backdrop-blur-lg rounded-lg p-6 mb-6">
          <h2 className="text-4xl font-bold mb-4">{currentExercise.title}</h2>

          <div className="grid grid-cols-2 gap-4 mb-4">
            <div>
              <span className="text-purple-200 text-sm">Springs</span>
              <p className="text-xl font-semibold">{currentExercise.springs}</p>
            </div>
            <div>
              <span className="text-purple-200 text-sm">Facing</span>
              <p className="text-xl font-semibold">{currentExercise.facingDirection}</p>
            </div>
          </div>

          <div className="mb-4">
            <span className="text-purple-200 text-sm">Setup Instructions</span>
            <p className="text-lg">{currentExercise.setupInstructions}</p>
          </div>

          {currentExercise.challengeMovement && (
            <div className="bg-yellow-400 bg-opacity-20 border border-yellow-300 rounded-lg p-4">
              <span className="text-yellow-300 text-sm font-bold">Challenge Movement</span>
              <p className="text-lg">{currentExercise.challengeMovement}</p>
            </div>
          )}
        </div>

        {/* Controls */}
        <div className="flex gap-4 justify-center">
          <button
            onClick={handlePrevious}
            disabled={currentExerciseIndex === 0}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 disabled:bg-opacity-10 disabled:cursor-not-allowed px-6 py-3 rounded-lg font-semibold transition-all"
          >
            Previous
          </button>

          <button
            onClick={handlePauseToggle}
            className="bg-white text-purple-900 hover:bg-purple-100 px-8 py-3 rounded-lg font-bold text-lg transition-all"
          >
            {isPaused ? 'Resume' : 'Pause'}
          </button>

          <button
            onClick={handleSkip}
            className="bg-white bg-opacity-20 hover:bg-opacity-30 px-6 py-3 rounded-lg font-semibold transition-all"
          >
            Skip
          </button>
        </div>

        {/* Next Up */}
        {currentExerciseIndex < exercises.length - 1 && (
          <div className="mt-8 bg-white bg-opacity-5 rounded-lg p-4">
            <p className="text-purple-200 text-sm mb-2">Next Up</p>
            <p className="text-xl font-semibold">
              {exercises[currentExerciseIndex + 1].title}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
