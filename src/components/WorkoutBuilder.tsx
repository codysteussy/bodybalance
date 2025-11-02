import type { Exercise } from '../types';

interface WorkoutBuilderProps {
  exercises: Exercise[];
  onStartWorkout: () => void;
  onDeleteExercise: (id: string) => void;
}

export function WorkoutBuilder({ exercises, onStartWorkout, onDeleteExercise }: WorkoutBuilderProps) {
  const totalTime = exercises.reduce((sum, ex) => sum + ex.timeInSeconds, 0);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="bg-white rounded-lg shadow-lg p-6">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Workout Plan</h2>
        <div className="text-sm text-gray-600">
          Total Time: <span className="font-bold text-purple-600">{formatTime(totalTime)}</span>
        </div>
      </div>

      {exercises.length === 0 ? (
        <p className="text-gray-500 text-center py-8">
          No exercises added yet. Add your first exercise above!
        </p>
      ) : (
        <>
          <div className="space-y-4 mb-6">
            {exercises.map((exercise, index) => (
              <div
                key={exercise.id}
                className="border border-gray-200 rounded-lg p-4 hover:shadow-md transition-shadow"
              >
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <h3 className="font-bold text-lg text-gray-800">
                      {index + 1}. {exercise.title}
                    </h3>
                    <div className="grid grid-cols-2 gap-2 mt-2 text-sm">
                      <div>
                        <span className="font-medium text-gray-600">Springs:</span>{' '}
                        <span className="text-gray-800">{exercise.springs}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Facing:</span>{' '}
                        <span className="text-gray-800">{exercise.facingDirection}</span>
                      </div>
                      <div>
                        <span className="font-medium text-gray-600">Time:</span>{' '}
                        <span className="text-gray-800">{formatTime(exercise.timeInSeconds)}</span>
                      </div>
                    </div>
                    <div className="mt-2 text-sm">
                      <span className="font-medium text-gray-600">Setup:</span>{' '}
                      <span className="text-gray-800">{exercise.setupInstructions}</span>
                    </div>
                    {exercise.challengeMovement && (
                      <div className="mt-2 text-sm bg-yellow-50 p-2 rounded border border-yellow-200">
                        <span className="font-medium text-yellow-800">Challenge:</span>{' '}
                        <span className="text-yellow-900">{exercise.challengeMovement}</span>
                      </div>
                    )}
                  </div>
                  <button
                    onClick={() => onDeleteExercise(exercise.id)}
                    className="ml-4 text-red-500 hover:text-red-700 font-medium text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

          <button
            onClick={onStartWorkout}
            className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors font-bold text-lg"
          >
            Start Workout
          </button>
        </>
      )}
    </div>
  );
}
