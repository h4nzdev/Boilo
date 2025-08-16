import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Animated,
  StyleSheet,
  Platform,
  Dimensions
} from 'react-native';
import { useTimer } from '../hooks/useTimer';

const { height } = Dimensions.get('window');

const TimerScreen = ({ recipe, onBack }) => {
  const timer = useTimer(recipe.time);
  const progressAnim = useRef(new Animated.Value(0)).current;
  const scaleAnim = useRef(new Animated.Value(1)).current;

  // Progress circle animation
  useEffect(() => {
    const progress = 1 - (timer.timeRemaining / recipe.time);
    Animated.timing(progressAnim, {
      toValue: progress,
      duration: 300,
      useNativeDriver: false,
    }).start();
  }, [timer.timeRemaining, recipe.time, progressAnim]);

  // Pulse animation when running
  useEffect(() => {
    if (timer.isRunning) {
      const pulse = () => {
        Animated.sequence([
          Animated.timing(scaleAnim, {
            toValue: 1.03,
            duration: 800,
            useNativeDriver: true,
          }),
          Animated.timing(scaleAnim, {
            toValue: 1,
            duration: 800,
            useNativeDriver: true,
          }),
        ]).start(() => {
          if (timer.isRunning) pulse();
        });
      };
      pulse();
    } else {
      scaleAnim.setValue(1);
    }
  }, [timer.isRunning, scaleAnim]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const progressPercentage = progressAnim.interpolate({
    inputRange: [0, 1],
    outputRange: [0, 260],
  });

  const getStatusColor = () => {
    if (timer.isRunning) return recipe.color || '#06D6A0';
    if (timer.isPaused) return '#FFD23F';
    return '#666666';
  };

  return (
    <View style={styles.screenContainer}>
      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.timerScrollContent}
        showsVerticalScrollIndicator={false}
        bounces={true}
      >
        <View style={styles.timerHeader}>
          <TouchableOpacity style={styles.backButton} onPress={onBack}>
            <Text style={styles.backButtonText}>← Back</Text>
          </TouchableOpacity>
          
          <View style={styles.recipeHeaderInfo}>
            <Text style={styles.recipeHeaderIcon}>{recipe.icon}</Text>
            <Text style={styles.recipeTitle}>{recipe.name}</Text>
          </View>
        </View>

        <View style={styles.timerContainer}>
          <Animated.View
            style={[
              styles.timerCircle,
              { 
                borderColor: getStatusColor(),
                transform: [{ scale: scaleAnim }]
              }
            ]}
          >
            <View style={styles.progressContainer}>
              <Animated.View
                style={[
                  styles.progressOverlay,
                  { 
                    width: progressPercentage,
                    backgroundColor: recipe.color || '#06D6A0'
                  }
                ]}
              />
            </View>
            
            <Text style={[styles.timerText, { color: getStatusColor() }]}>
              {formatTime(timer.timeRemaining)}
            </Text>
            <Text style={[styles.timerLabel, { color: getStatusColor() }]}>
              {timer.isRunning ? 'Cooking...' : timer.isPaused ? 'Paused' : 'Ready to Start'}
            </Text>
          </Animated.View>
        </View>

        <View style={styles.quickTimeButtons}>
          <TouchableOpacity
            style={styles.quickTimeButton}
            onPress={() => timer.addTime(30)}
          >
            <Text style={styles.quickTimeButtonText}>+30s</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickTimeButton}
            onPress={() => timer.addTime(60)}
          >
            <Text style={styles.quickTimeButtonText}>+1m</Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={styles.quickTimeButton}
            onPress={() => timer.addTime(300)}
          >
            <Text style={styles.quickTimeButtonText}>+5m</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.controlButtons}>
          <TouchableOpacity
            style={[
              styles.controlButton,
              styles.startButton,
              timer.isRunning && styles.pauseButton
            ]}
            onPress={timer.isRunning ? timer.pauseTimer : timer.startTimer}
          >
            <Text style={[
              styles.controlButtonText,
              timer.isRunning ? styles.pauseButtonText : styles.startButtonText
            ]}>
              {timer.isRunning ? '⏸️ Pause' : '▶️ Start'}
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[styles.controlButton, styles.resetButton]}
            onPress={timer.resetTimer}
          >
            <Text style={styles.resetButtonText}>🔄 Reset</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statusInfo}>
          <Text style={styles.statusText}>
            Progress: {Math.round((1 - timer.timeRemaining / recipe.time) * 100)}% • 
            Remaining: {formatTime(timer.timeRemaining)}
          </Text>
        </View>

        <View style={styles.bottomSpacing} />
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  screenContainer: {
    flex: 1,
    backgroundColor: '#0F0F0F',
  },
  scrollView: {
    flex: 1,
  },
  timerScrollContent: {
    paddingHorizontal: 20,
    paddingTop: Platform.OS === 'android' ? 20 : 10,
    minHeight: height - 100,
    justifyContent: 'flex-start',
  },
  timerHeader: {
    marginBottom: 25,
    paddingTop: 10,
  },
  backButton: {
    alignSelf: 'flex-start',
    paddingVertical: 12,
    paddingHorizontal: 16,
    marginBottom: 20,
    backgroundColor: '#1A1A1A',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#2A2A2A',
  },
  backButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: '500',
  },
  recipeHeaderInfo: {
    alignItems: 'center',
  },
  recipeHeaderIcon: {
    fontSize: 32,
    marginBottom: 8,
  },
  recipeTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 0.5,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 1 },
    textShadowRadius: 2,
  },
  timerContainer: {
    alignItems: 'center',
    marginBottom: 25,
  },
  timerCircle: {
    width: 260,
    height: 260,
    borderRadius: 130,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#1A1A1A',
    borderWidth: 3,
    borderColor: '#2A2A2A',
    overflow: 'hidden',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 6,
    elevation: 8,
  },
  progressContainer: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    justifyContent: 'flex-end',
    alignItems: 'flex-start',
  },
  progressOverlay: {
    height: 260,
    borderRadius: 130,
    opacity: 0.15,
  },
  timerText: {
    fontSize: 42,
    fontWeight: '200',
    color: '#FFFFFF',
    textAlign: 'center',
    letterSpacing: 3,
    textShadowColor: 'rgba(0, 0, 0, 0.5)',
    textShadowOffset: { width: 0, height: 2 },
    textShadowRadius: 4,
  },
  timerLabel: {
    fontSize: 16,
    color: '#B0B0B0',
    textAlign: 'center',
    marginTop: 12,
    fontWeight: '500',
    textTransform: 'uppercase',
    letterSpacing: 1,
  },
  quickTimeButtons: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  quickTimeButton: {
    paddingVertical: 10,
    paddingHorizontal: 18,
    backgroundColor: '#2A2A2A',
    borderRadius: 20,
    borderWidth: 1,
    borderColor: '#3A3A3A',
  },
  quickTimeButtonText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: '500',
  },
  controlButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 25,
    paddingHorizontal: 10,
  },
  controlButton: {
    paddingVertical: 18,
    paddingHorizontal: 32,
    borderRadius: 16,
    minWidth: 120,
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
    elevation: 5,
  },
  startButton: {
    backgroundColor: '#06D6A0',
    borderWidth: 0,
  },
  pauseButton: {
    backgroundColor: '#FFD23F',
    borderWidth: 0,
  },
  resetButton: {
    backgroundColor: '#1A1A1A',
    borderWidth: 2,
    borderColor: '#FF6B6B',
  },
  controlButtonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  startButtonText: {
    color: '#000000',
  },
  pauseButtonText: {
    color: '#000000',
  },
  resetButtonText: {
    color: '#FF6B6B',
  },
  statusInfo: {
    alignItems: 'center',
    paddingHorizontal: 20,
  },
  statusText: {
    color: '#808080',
    fontSize: 14,
    fontWeight: '500',
    textAlign: 'center',
    lineHeight: 20,
  },
  bottomSpacing: {
    height: 40,
  },
});

export default TimerScreen;
