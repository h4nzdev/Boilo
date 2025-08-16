import { useState, useEffect, useRef } from 'react';
import { Vibration, Alert } from 'react-native';

export const useTimer = (initialTime) => {
  const [timeRemaining, setTimeRemaining] = useState(initialTime);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const intervalRef = useRef(null);

  useEffect(() => {
    if (isRunning && timeRemaining > 0) {
      intervalRef.current = setInterval(() => {
        setTimeRemaining(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            setIsPaused(false);
            Vibration.vibrate([0, 500, 200, 500, 200, 500]);
            Alert.alert(
              '🍳 Timer Finished!', 
              'Your food is ready!',
              [{ text: 'OK', style: 'default' }]
            );
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else {
      clearInterval(intervalRef.current);
    }

    return () => clearInterval(intervalRef.current);
  }, [isRunning, timeRemaining]);

  const startTimer = () => {
    setIsRunning(true);
    setIsPaused(false);
  };

  const pauseTimer = () => {
    setIsRunning(false);
    setIsPaused(true);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setIsPaused(false);
    setTimeRemaining(initialTime);
  };

  const addTime = (seconds) => {
    setTimeRemaining(prev => prev + seconds);
  };

  return {
    timeRemaining,
    isRunning,
    isPaused,
    startTimer,
    pauseTimer,
    resetTimer,
    addTime,
  };
};
