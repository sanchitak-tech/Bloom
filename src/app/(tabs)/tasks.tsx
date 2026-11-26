
import { useBloom } from '@/context/BloomContext';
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

export default function TasksScreen() {
  const [task, setTask] = useState('');

  const { tasks, addTask, toggleTask, deleteTask } = useBloom();

  const completedCount = tasks.filter(item => item.completed).length;

  const handleAddTask = () => {
    if (task.trim() === '') return;

    addTask(task.trim());
    setTask('');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.smallHeading}>YOUR LITTLE TO-DO LIST 🌷</Text>

      <Text style={styles.heading}>My Tasks</Text>

      <Text style={styles.subtitle}>
        One little step at a time.
      </Text>

      <View style={styles.statsCard}>
        <Text style={styles.statsNumber}>
          {completedCount} / {tasks.length}
        </Text>

        <Text style={styles.statsText}>
          tasks completed ✨
        </Text>
      </View>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          placeholder="Add a new task..."
          placeholderTextColor="#B49AB8"
          value={task}
          onChangeText={setTask}
          onSubmitEditing={handleAddTask}
        />

        <TouchableOpacity
          style={styles.addButton}
          onPress={handleAddTask}
        >
          <Ionicons name="add" size={28} color="#FFFFFF" />
        </TouchableOpacity>
      </View>

      <FlatList
        data={tasks}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>🌸</Text>

            <Text style={styles.emptyTitle}>
              Nothing here yet!
            </Text>

            <Text style={styles.emptyText}>
              Add a task and start making progress.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.taskCard}>
            <TouchableOpacity
              style={styles.taskContent}
              onPress={() => toggleTask(item.id)}
            >
              <Ionicons
                name={
                  item.completed
                    ? 'checkmark-circle'
                    : 'ellipse-outline'
                }
                size={24}
                color={item.completed ? '#A66BB5' : '#C8A9CE'}
              />

              <Text
                style={[
                  styles.taskTitle,
                  item.completed && styles.completedTask,
                ]}
              >
                {item.title}
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => deleteTask(item.id)}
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
  statsCard: {
    backgroundColor: '#EBDDF8',
    borderRadius: 20,
    padding: 20,
    marginBottom: 20,
  },
  statsNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#76538C',
  },
  statsText: {
    fontSize: 13,
    color: '#9074A4',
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
  taskCard: {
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
  taskContent: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
    gap: 12,
  },
  taskTitle: {
    fontSize: 15,
    color: '#563C6B',
    flex: 1,
  },
  completedTask: {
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
