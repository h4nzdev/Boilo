# Kitchen Timer App

A React Native kitchen timer application built using the MVC (Model-View-Controller) architecture pattern.

## Architecture Overview

### Model (Data Layer)
Located in `components/models/`
- `RecipeModel.js`: Contains the preset recipes data structure with cooking times and visual representations
- Responsible for managing the application's data and business logic

### View (Presentation Layer)
Located in `components/views/`
- Contains all the presentational components
- Responsible for rendering the UI elements
- Components are kept simple and focused on displaying data
- Receives data and callbacks from the Controller layer

### Controller (Logic Layer)
Located in `components/hooks/`
- `useTimer.js`: Custom hook that manages the timer logic
- Handles user interactions and updates the Model
- Contains business logic for timer operations
- Manages state and side effects
- Connects the Model and View layers

## Features
- Preset cooking timers for common recipes
- Custom timer input
- Start, pause, and reset functionality
- Visual feedback with animations
- Vibration alerts when timer completes
- Add/subtract time while timer is running

## Project Structure
```
components/
├── hooks/          # Controller layer - Custom hooks and logic
│   └── useTimer.js
├── models/         # Model layer - Data and business logic
│   └── RecipeModel.js
└── views/          # View layer - UI components
    └── ...        # Various UI components

App.js             # Main application component
```

## Technologies Used
- React Native
- React Hooks
- Native device features (Vibration, Alerts)
- Animated API for smooth transitions
