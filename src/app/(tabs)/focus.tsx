import { useEffect, useState } from 'react';
import {
  Alert,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

export default function FocusScreen() {
  const [seconds, setSeconds] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      setSeconds((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  // Stop when timer reaches zero
  useEffect(() => {
    if (seconds === 0) {
      setIsRunning(false);
      Alert.alert('Focus session complete! 🌷', 'Amazing work! Take a little break.');
    }
  }, [seconds]);

  // Format seconds into MM:SS
  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const remainingSeconds = time % 60;

    return `${minutes.toString().padStart(2, '0')}:${remainingSeconds
      .toString()
      .padStart(2, '0')}`;
  };

  // Start or pause timer
  const handleStartPause = () => {
    if (seconds === 0) {
      setSeconds(25 * 60);
    }

    setIsRunning(!isRunning);
  };

  // Reset timer
  const handleReset = () => {
    setIsRunning(false);
    setSeconds(25 * 60);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.emoji}>🌷</Text>

      <Text style={styles.title}>Focus Time</Text>

      <Text style={styles.subtitle}>
        Take a deep breath and focus on one thing.
      </Text>

      <View style={styles.timerContainer}>
        <Text style={styles.timer}>
          {formatTime(seconds)}
        </Text>

        <Text style={styles.timerLabel}>
          {isRunning ? 'Stay focused ✨' : 'Ready when you are'}
        </Text>
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.startButton}
          onPress={handleStartPause}
        >
          <Text style={styles.startButtonText}>
            {isRunning ? 'Pause' : 'Start'}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.resetButton}
          onPress={handleReset}
        >
          <Text style={styles.resetButtonText}>Reset</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.tipCard}>
        <Text style={styles.tipTitle}>🌸 Little reminder</Text>
        <Text style={styles.tipText}>
          You don't have to do everything at once.
          Just focus on this one little task.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8FC',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 24,
  },

  emoji: {
    fontSize: 45,
    marginBottom: 10,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#704477',
  },

  subtitle: {
    fontSize: 14,
    color: '#A58AAA',
    textAlign: 'center',
    marginTop: 10,
  },

  timerContainer: {
    width: 260,
    height: 260,
    borderRadius: 130,
    borderWidth: 8,
    borderColor: '#E8C8EF',
    backgroundColor: '#F9EDFC',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 35,
  },

  timer: {
    fontSize: 55,
    fontWeight: 'bold',
    color: '#925AA2',
  },

  timerLabel: {
    fontSize: 14,
    color: '#A58AAA',
    marginTop: 10,
  },

  buttons: {
    flexDirection: 'row',
    gap: 15,
  },

  startButton: {
    backgroundColor: '#A66BB5',
    paddingVertical: 15,
    paddingHorizontal: 45,
    borderRadius: 30,
  },

  startButtonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resetButton: {
    backgroundColor: '#F0DDF4',
    paddingVertical: 15,
    paddingHorizontal: 35,
    borderRadius: 30,
  },

  resetButtonText: {
    color: '#865691',
    fontSize: 16,
    fontWeight: 'bold',
  },

  tipCard: {
    backgroundColor: '#F7EAF9',
    padding: 20,
    borderRadius: 20,
    marginTop: 35,
    width: '100%',
  },

  tipTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#865691',
    marginBottom: 8,
  },

  tipText: {
    fontSize: 14,
    color: '#987DA0',
    lineHeight: 22,
  },
});