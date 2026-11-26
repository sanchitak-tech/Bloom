
import {
  Alert,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

import { useBloom } from '@/context/BloomContext';
import { auth } from '@/firebaseConfig';
import { signOut } from 'firebase/auth';
import { useEffect, useState } from 'react';
import { Button } from 'react-native-paper';

export default function HomeScreen() {
  // Shared tasks from BloomContext
  const { tasks } = useBloom();

  // Calculate progress automatically
  const totalTasks = tasks.length;

  const completedCount = tasks.filter(
    (item) => item.completed
  ).length;

  const progressPercentage =
    totalTasks === 0
      ? 0
      : Math.round((completedCount / totalTasks) * 100);

  // Progress messages
  const progressHeading =
    totalTasks === 0
      ? 'Your journey starts here! 🌱'
      : progressPercentage === 100
      ? 'You did it! Amazing! 🌸'
      : progressPercentage >= 50
      ? 'You are doing great! 💜'
      : 'You’re just getting started!';

  const progressDescription =
    totalTasks === 0
      ? 'Add a task and take your first little step.'
      : progressPercentage === 100
      ? 'All your tasks are complete. Be proud of yourself!'
      : 'Small steps count. Make today yours.';

  // Today's date
  const today = new Date();

  const formattedDate = today
    .toLocaleDateString('en-US', {
      weekday: 'long',
      month: 'long',
      day: 'numeric',
    })
    .toUpperCase();

  // Quote states
  const [quoteText, setQuoteText] = useState(
    "You don't have to bloom all at once."
  );

  const [quoteAuthor, setQuoteAuthor] = useState(
    'Take your time 🌸'
  );

  // Fetch a random quote from external API
  useEffect(() => {
    const fetchQuote = async () => {
      try {
        const response = await fetch(
          'https://dummyjson.com/quotes/random'
        );

        if (!response.ok) {
          throw new Error('Failed to fetch quote');
        }

        const data = await response.json();

        setQuoteText(data.quote);
        setQuoteAuthor(data.author);
      } catch (error) {
        console.log(
          'API unavailable. Showing default quote.'
        );
      }
    };

    fetchQuote();
  }, []);

  // Logout
  const handleLogout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      Alert.alert(
        'Logout failed',
        'Please try again.'
      );
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {/* Header */}
        <View style={styles.header}>
          <View>
            <Text style={styles.smallText}>
              {formattedDate}
            </Text>

            <Text style={styles.greeting}>
              Hello, sunshine ☀️
            </Text>

            <Text style={styles.subtitle}>
              Let's make today beautiful.
            </Text>
          </View>

          <View style={styles.profile}>
            <Text style={styles.profileEmoji}>
              🌷
            </Text>
          </View>
        </View>

        {/* Daily Quote */}
        <View style={styles.quoteCard}>
          <Text style={styles.quoteLabel}>
            A LITTLE REMINDER ✨
          </Text>

          <Text style={styles.quote}>
            "{quoteText}"
          </Text>

          <Text style={styles.quoteAuthor}>
            — {quoteAuthor}
          </Text>
        </View>

        {/* Daily Progress */}
        <View style={styles.sectionHeader}>
          <Text style={styles.sectionTitle}>
            Your daily progress
          </Text>

          <Text style={styles.progressText}>
            {completedCount} of {totalTasks} completed
          </Text>
        </View>

        <View style={styles.progressCard}>
          <View style={styles.progressCircle}>
            <Text style={styles.progressNumber}>
              {progressPercentage}%
            </Text>
          </View>

          <View style={styles.progressInfo}>
            <Text style={styles.progressHeading}>
              {progressHeading}
            </Text>

            <Text style={styles.progressDescription}>
              {progressDescription}
            </Text>
          </View>
        </View>

        {/* Progress Bar */}
        <View style={styles.progressBarBackground}>
          <View
            style={[
              styles.progressBarFill,
              {
                width: `${progressPercentage}%`,
              },
            ]}
          />
        </View>

        {/* Quick Access */}
        <Text style={styles.sectionTitle}>
          Your little garden 🌱
        </Text>

        <View style={styles.grid}>
          <TouchableOpacity style={styles.featureCard}>
            <Text style={styles.featureEmoji}>
              📝
            </Text>

            <Text style={styles.featureTitle}>
              My Tasks
            </Text>

            <Text style={styles.featureSubtitle}>
              Get things done
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureCard}>
            <Text style={styles.featureEmoji}>
              🌱
            </Text>

            <Text style={styles.featureTitle}>
              Habits
            </Text>

            <Text style={styles.featureSubtitle}>
              Grow every day
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureCard}>
            <Text style={styles.featureEmoji}>
              ⏳
            </Text>

            <Text style={styles.featureTitle}>
              Focus
            </Text>

            <Text style={styles.featureSubtitle}>
              One thing at a time
            </Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.featureCard}>
            <Text style={styles.featureEmoji}>
              📔
            </Text>

            <Text style={styles.featureTitle}>
              Journal
            </Text>

            <Text style={styles.featureSubtitle}>
              Your thoughts matter
            </Text>
          </TouchableOpacity>
        </View>

        {/* Bottom Message */}
        <View style={styles.bottomCard}>
          <Text style={styles.bottomEmoji}>
            🌼
          </Text>

          <Text style={styles.bottomTitle}>
            Remember to be kind to yourself
          </Text>

          <Text style={styles.bottomText}>
            Rest is productive too. You are doing better
            than you think.
          </Text>
        </View>

        {/* Logout */}
        <Button
          mode="contained"
          onPress={handleLogout}
          style={styles.logoutButton}
          labelStyle={styles.logoutText}
          buttonColor="#EBDDF8"
          textColor="#684982"
        >
          Log Out
        </Button>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8FC',
  },

  content: {
    padding: 22,
    paddingTop: 55,
    paddingBottom: 35,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 25,
  },

  smallText: {
    fontSize: 11,
    letterSpacing: 2,
    color: '#A58BA8',
    fontWeight: '600',
  },

  greeting: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#49334F',
    marginTop: 8,
  },

  subtitle: {
    fontSize: 14,
    color: '#947D99',
    marginTop: 5,
  },

  profile: {
    width: 52,
    height: 52,
    borderRadius: 26,
    backgroundColor: '#F4DDF0',
    justifyContent: 'center',
    alignItems: 'center',
  },

  profileEmoji: {
    fontSize: 25,
  },

  quoteCard: {
    backgroundColor: '#EBDDF8',
    padding: 22,
    borderRadius: 24,
    marginBottom: 25,
  },

  quoteLabel: {
    fontSize: 11,
    fontWeight: 'bold',
    letterSpacing: 1.5,
    color: '#86659D',
  },

  quote: {
    fontSize: 21,
    fontWeight: '600',
    color: '#563C6B',
    marginTop: 15,
    lineHeight: 30,
  },

  quoteAuthor: {
    color: '#86659D',
    fontSize: 13,
    marginTop: 12,
    textAlign: 'right',
  },

  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 13,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#49334F',
    marginBottom: 15,
  },

  progressText: {
    fontSize: 12,
    color: '#9B849F',
  },

  progressCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F4E8F4',
  },

  progressCircle: {
    width: 65,
    height: 65,
    borderRadius: 33,
    backgroundColor: '#F6E5F4',
    justifyContent: 'center',
    alignItems: 'center',
  },

  progressNumber: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#A36EAD',
  },

  progressInfo: {
    flex: 1,
    marginLeft: 15,
  },

  progressHeading: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#563C6B',
  },

  progressDescription: {
    fontSize: 12,
    color: '#9B849F',
    marginTop: 6,
  },

  progressBarBackground: {
    height: 9,
    backgroundColor: '#F2E4F3',
    borderRadius: 10,
    overflow: 'hidden',
    marginBottom: 27,
  },

  progressBarFill: {
    height: '100%',
    backgroundColor: '#B78AC8',
    borderRadius: 10,
  },

  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },

  featureCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    borderRadius: 22,
    padding: 18,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#F4E8F4',
  },

  featureEmoji: {
    fontSize: 30,
    marginBottom: 12,
  },

  featureTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#563C6B',
  },

  featureSubtitle: {
    fontSize: 12,
    color: '#A18AA5',
    marginTop: 5,
  },

  bottomCard: {
    backgroundColor: '#FCE8E9',
    padding: 20,
    borderRadius: 22,
    marginTop: 8,
    alignItems: 'center',
  },

  bottomEmoji: {
    fontSize: 30,
    marginBottom: 10,
  },

  bottomTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#80546E',
    textAlign: 'center',
  },

  bottomText: {
    fontSize: 13,
    color: '#A27E95',
    textAlign: 'center',
    marginTop: 8,
    lineHeight: 20,
  },

  logoutButton: {
    borderRadius: 18,
    marginTop: 25,
    borderWidth: 1,
    borderColor: '#DCC7ED',
  },

  logoutText: {
    fontSize: 15,
    fontWeight: 'bold',
  },
});
