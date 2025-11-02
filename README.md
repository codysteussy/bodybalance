# Body Balance - Class Layout & Timer App

A comprehensive Pilates/fitness class timer application that helps instructors plan and execute their class routines with precision timing.

## Features

- **Exercise Builder**: Create detailed exercise plans with:
  - Exercise title
  - Spring configuration
  - Facing direction
  - Setup instructions
  - Timed duration (in seconds)
  - Optional challenge movements

- **Workout Management**:
  - Add multiple exercises to build a complete class
  - Review and edit your workout plan
  - Delete exercises as needed
  - See total workout time

- **Auto-Advancing Timer**:
  - Beautiful circular countdown display
  - Automatic progression through exercises
  - Pause/Resume functionality
  - Skip forward or go back to previous exercise
  - Visual progress indicator
  - "Next Up" preview

## Getting Started

### Installation

```bash
npm install
```

### Development

```bash
npm run dev
```

Open your browser and navigate to the URL shown in the terminal (typically `http://localhost:5173`).

### Build for Production

```bash
npm run build
```

The production build will be created in the `dist` directory.

### Preview Production Build

```bash
npm run preview
```

## How to Use

1. **Add Exercises**: Fill out the form with your exercise details and click "Add Exercise"
2. **Build Your Workout**: Continue adding exercises until your class plan is complete
3. **Review**: Check the workout plan to ensure all exercises are correct
4. **Start**: Click "Start Workout" to begin the timer
5. **During Workout**:
   - The timer will automatically count down and move to the next exercise
   - Use "Pause" to temporarily stop the timer
   - Use "Skip" to move to the next exercise early
   - Use "Previous" to go back to the previous exercise
6. **Finish**: The timer will automatically finish when all exercises are complete

## Technology Stack

- **React** - UI framework
- **TypeScript** - Type safety
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Styling and design
- **@tailwindcss/postcss** - CSS processing

## Project Structure

```
src/
├── components/
│   ├── ExerciseForm.tsx      # Form to add new exercises
│   ├── WorkoutBuilder.tsx    # Display and manage workout list
│   └── Timer.tsx             # Timer display and controls
├── types.ts                   # TypeScript type definitions
├── App.tsx                    # Main application component
└── index.css                  # Global styles
```

## License

MIT
