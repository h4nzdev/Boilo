import React, { useState } from 'react';
import {
  View,
  Text,
  Modal,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Dimensions
} from 'react-native';

const { width } = Dimensions.get('window');

const CustomTimerModal = ({ visible, onClose, onStart }) => {
  const [minutes, setMinutes] = useState('5');
  const [seconds, setSeconds] = useState('0');

  const handleStart = () => {
    const totalSeconds = (parseInt(minutes) || 0) * 60 + (parseInt(seconds) || 0);
    if (totalSeconds > 0) {
      const customRecipe = {
        name: `Custom Timer`,
        time: totalSeconds,
        icon: '⏰',
        color: '#8B5CF6'
      };
      onStart(customRecipe);
      onClose();
    }
  };

  return (
    <Modal visible={visible} transparent animationType="fade">
      <View style={styles.modalOverlay}>
        <View style={styles.modalContent}>
          <Text style={styles.modalTitle}>⏰ Custom Timer</Text>
          
          <View style={styles.timeInputContainer}>
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.timeInput}
                value={minutes}
                onChangeText={setMinutes}
                keyboardType="numeric"
                maxLength={2}
                placeholder="5"
                placeholderTextColor="#666"
              />
              <Text style={styles.inputLabel}>min</Text>
            </View>
            
            <Text style={styles.timeSeparator}>:</Text>
            
            <View style={styles.inputGroup}>
              <TextInput
                style={styles.timeInput}
                value={seconds}
                onChangeText={setSeconds}
                keyboardType="numeric"
                maxLength={2}
                placeholder="0"
                placeholderTextColor="#666"
              />
              <Text style={styles.inputLabel}>sec</Text>
            </View>
          </View>

          <View style={styles.modalButtons}>
            <TouchableOpacity style={styles.modalCancelButton} onPress={onClose}>
              <Text style={styles.modalCancelText}>Cancel</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.modalStartButton} onPress={handleStart}>
              <Text style={styles.modalStartText}>Start Timer</Text>
            </TouchableOpacity>
          </View>
        </View>
      </View>
    </Modal>
  );
};

const styles = StyleSheet.create({
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.8)',
    justifyContent: 'center',
    alignItems: 'center',
  },
  modalContent: {
    backgroundColor: '#1A1A1A',
    padding: 30,
    borderRadius: 20,
    width: width * 0.8,
    borderWidth: 1,
    borderColor: '#2A2A2A',
    maxWidth: 350,
  },
  modalTitle: {
    fontSize: 24,
    fontWeight: '600',
    color: '#FFFFFF',
    textAlign: 'center',
    marginBottom: 30,
  },
  timeInputContainer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 30,
  },
  inputGroup: {
    alignItems: 'center',
  },
  timeInput: {
    backgroundColor: '#2A2A2A',
    borderWidth: 1,
    borderColor: '#3A3A3A',
    borderRadius: 12,
    padding: 15,
    fontSize: 18,
    color: '#FFFFFF',
    textAlign: 'center',
    width: 60,
    marginBottom: 8,
  },
  inputLabel: {
    color: '#B0B0B0',
    fontSize: 14,
  },
  timeSeparator: {
    color: '#FFFFFF',
    fontSize: 24,
    marginHorizontal: 20,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  modalCancelButton: {
    flex: 1,
    paddingVertical: 15,
    backgroundColor: '#2A2A2A',
    borderRadius: 12,
    marginRight: 10,
    borderWidth: 1,
    borderColor: '#3A3A3A',
  },
  modalStartButton: {
    flex: 1,
    paddingVertical: 15,
    backgroundColor: '#8B5CF6',
    borderRadius: 12,
    marginLeft: 10,
  },
  modalCancelText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '500',
  },
  modalStartText: {
    color: '#FFFFFF',
    textAlign: 'center',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default CustomTimerModal;
