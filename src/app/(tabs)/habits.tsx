import { Ionicons } from '@expo/vector-icons';
import { useState } from 'react';
import {
    FlatList,
    StyleSheet,
    Text,
    TextInput,
    TouchableOpacity,
    View,
} from 'react-native';

type Habit = {
  id: string;
  title: string;
  completed: boolean;
};

export default function HabitsScreen() {
  const [habit, setHabit] = useState('');
  const [habits, setHabits] = useState<Habit[]>([]);

  const addHabit = () => {
    if (habit.trim() === '') return;

    const newHabit = {
      id: Date.now().toString(),
      title: habit.trim(),
      completed: false,
    };

    setHabits([...habits, newHabit]);
    setHabit('');
  };

  const toggleHabit = (id: string) => {
    setHabits(
      habits.map(item =>
        item.id === id
          ? { ...item, completed: !item.completed }
          : item
      )
    );
  };

  const deleteHabit = (id: string) => {
    setHabits(habits.filter(item => item.id !== id));
  };

  const completedCount = habits.filter(item => item.completed).length;

  return (
    <View style={styles.container}>
      <Text style={styles.smallHeading}>GROW A LITTLE EVERY DAY 🌱</Text>

      <Text style={styles.heading}>My Habits</Text>

      <Text style={styles.subtitle}>
        Small things make big changes.
      </Text>

      <View style={styles.progressCard}>
        <Text style={styles.progressNumber}>
          {completedCount} / {habits.length}
        </Text>

        <Text style={styles.progressText}>
          habits completed today ✨
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new habit..."
          placeholderTextColor="#B49AB8"
          value={habit}
          onChangeText={setHabit}
          onSubmitEditing={addHabit}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={addHabit}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={habits}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🌷</Text>
            <Text style={styles.emptyTitle}>
              Start growing!
            </Text>
            <Text style={styles.emptyText}>
              Add little habits you want to build.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.habitCard}>
            <TouchableOpacity
              style={styles.habitContent}
              onPress={() => toggleHabit(item.id)}
            >
              <Ionicons
                name={
                  item.completed
                    ? 'checkmark-circle'
                    : 'ellipse-outline'
                }
                size={25}
                color={item.completed ? '#A66BB5' : '#C8A9CE'}
              />

              <Text
                style={[
                  styles.habitTitle,
                  item.completed && styles.completedHabit,
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => deleteHabit(item.id)}
            >
              <Ionicons
                name="trash-outline"
                size={21}
                color="#D99BB5"
              />
            </TouchableOpacity>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF8FC',
    paddingHorizontal: 22,
    paddingTop: 60,
  },

  smallHeading: {
    fontSize: 11,
    letterSpacing: 2,
    color: '#B18AB8',
    fontWeight: 'bold',
  },

  heading: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#49334F',
    marginTop: 8,
  },

  subtitle: {
    color: '#9B849F',
    fontSize: 14,
    marginTop: 5,
    marginBottom: 22,
  },

  progressCard: {
    backgroundColor: '#DDF1E4',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },

  progressNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#54836A',
  },

  progressText: {
    fontSize: 13,
    color: '#779985',
    marginTop: 5,
  },

  inputContainer: {
    flexDirection: 'row',
    marginBottom: 20,
    gap: 10,
  },

  input: {
    flex: 1,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#F0DDF0',
    borderRadius: 15,
    paddingHorizontal: 15,
    color: '#563C6B',
    fontSize: 14,
  },

  addButton: {
    backgroundColor: '#A66BB5',
    width: 52,
    height: 52,
    borderRadius: 16,
    justifyContent: 'center',
    alignItems: 'center',
  },

  list: {
    paddingBottom: 25,
  },

  habitCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 17,
    marginBottom: 12,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderWidth: 1,
    borderColor: '#F3E7F3',
  },

  habitContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },

  habitTitle: {
    fontSize: 15,
    color: '#563C6B',
    flex: 1,
  },

  completedHabit: {
    textDecorationLine: 'line-through',
    color: '#B5A2BA',
  },

  emptyContainer: {
    alignItems: 'center',
    padding: 35,
  },

  emptyEmoji: {
    fontSize: 45,
    marginBottom: 12,
  },

  emptyTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#76538C',
  },

  emptyText: {
    fontSize: 13,
    color: '#A18AA5',
    marginTop: 8,
    textAlign: 'center',
  },
});