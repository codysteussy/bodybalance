import { useState } from 'react';
import type { Exercise } from './types';
import { ExerciseForm } from './components/ExerciseForm';
import { WorkoutBuilder } from './components/WorkoutBuilder';
import { Timer } from './components/Timer';

function App() {
  const [exercises, setExercises] = useState<Exercise[]>([]);
  const [isWorkoutActive, setIsWorkoutActive] = useState(false);

  const handleAddExercise = (exercise: Exercise) => {
    setExercises([...exercises, exercise]);
  };

  const handleDeleteExercise = (id: string) => {
    setExercises(exercises.filter((ex) => ex.id !== id));
  };

  const handleStartWorkout = () => {
    if (exercises.length > 0) {
      setIsWorkoutActive(true);
    }
  };

  const handleFinishWorkout = () => {
    setIsWorkoutActive(false);
  };

  if (isWorkoutActive) {
    return <Timer exercises={exercises} onFinish={handleFinishWorkout} />;
  }

  return (
    <div className="min-h-screen py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <header className="text-center mb-8">
          <h1 className="text-5xl font-bold text-white mb-2">Body Balance</h1>
          <p className="text-purple-200 text-lg">Class Layout & Timer App</p>
        </header>

        <ExerciseForm onAddExercise={handleAddExercise} />
        <WorkoutBuilder
          exercises={exercises}
          onStartWorkout={handleStartWorkout}
          onDeleteExercise={handleDeleteExercise}
        />
      </div>
    </div>
  );
}

export default App;
