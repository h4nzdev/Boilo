import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export const TimerButton = ({ onPress, isRunning, isPaused }) => {
  return (
    <TouchableOpacity
      style={[
        styles.button,
        { backgroundColor: isRunning ? '#FF6B6B' : '#4CAF50' },
      ]}
      onPress={onPress}
    >
      <Text style={styles.buttonText}>
        {isRunning ? 'Pause' : isPaused ? 'Resume' : 'Start'}
      </Text>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  button: {
    paddingHorizontal: 30,
    paddingVertical: 15,
    borderRadius: 25,
    marginHorizontal: 5,
  },
  buttonText: {
    color: 'white',
    fontSize: 18,
    fontWeight: 'bold',
  },
});
