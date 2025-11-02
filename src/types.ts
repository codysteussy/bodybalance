export interface Exercise {
  id: string;
  title: string;
  springs: string;
  facingDirection: string;
  setupInstructions: string;
  timeInSeconds: number;
  challengeMovement?: string;
}

export interface Workout {
  exercises: Exercise[];
}
