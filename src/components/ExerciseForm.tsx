import { useState } from 'react';
import type { Exercise } from '../types';

interface ExerciseFormProps {
  onAddExercise: (exercise: Exercise) => void;
}

export function ExerciseForm({ onAddExercise }: ExerciseFormProps) {
  const [title, setTitle] = useState('');
  const [springs, setSprings] = useState('');
  const [facingDirection, setFacingDirection] = useState('');
  const [setupInstructions, setSetupInstructions] = useState('');
  const [timeInSeconds, setTimeInSeconds] = useState('');
  const [challengeMovement, setChallengeMovement] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!title || !springs || !facingDirection || !setupInstructions || !timeInSeconds) {
      alert('Please fill in all required fields');
      return;
    }

    const exercise: Exercise = {
      id: Date.now().toString(),
      title,
      springs,
      facingDirection,
      setupInstructions,
      timeInSeconds: parseInt(timeInSeconds),
      challengeMovement: challengeMovement || undefined,
    };

    onAddExercise(exercise);

    // Reset form
    setTitle('');
    setSprings('');
    setFacingDirection('');
    setSetupInstructions('');
    setTimeInSeconds('');
    setChallengeMovement('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow-lg p-6 mb-6">
      <h2 className="text-2xl font-bold mb-4 text-gray-800">Add Exercise</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Exercise Title *
          </label>
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="e.g., Footwork"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            How Many Springs *
          </label>
          <input
            type="text"
            value={springs}
            onChange={(e) => setSprings(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="e.g., 2 red, 1 blue"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Facing Direction *
          </label>
          <input
            type="text"
            value={facingDirection}
            onChange={(e) => setFacingDirection(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="e.g., Facing footbar"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Time (seconds) *
          </label>
          <input
            type="number"
            value={timeInSeconds}
            onChange={(e) => setTimeInSeconds(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="e.g., 60"
            min="1"
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Set Up Instructions *
          </label>
          <textarea
            value={setupInstructions}
            onChange={(e) => setSetupInstructions(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="e.g., Heels on footbar, toes lifted"
            rows={3}
          />
        </div>

        <div className="md:col-span-2">
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Challenge Movement (Optional)
          </label>
          <textarea
            value={challengeMovement}
            onChange={(e) => setChallengeMovement(e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="e.g., Single leg variation"
            rows={2}
          />
        </div>
      </div>

      <button
        type="submit"
        className="mt-4 w-full bg-purple-600 text-white py-2 px-4 rounded-md hover:bg-purple-700 transition-colors font-medium"
      >
        Add Exercise
      </button>
    </form>
  );
}
