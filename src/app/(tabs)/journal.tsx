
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

type Entry = {
  id: string;
  text: string;
  date: string;
};

export default function JournalScreen() {
  const [entry, setEntry] = useState('');
  const [entries, setEntries] = useState<Entry[]>([]);

  const today = new Date().toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const saveEntry = () => {
    if (entry.trim() === '') return;

    const newEntry = {
      id: Date.now().toString(),
      text: entry.trim(),
      date: today,
    };

    setEntries([newEntry, ...entries]);
    setEntry('');
  };

  const deleteEntry = (id: string) => {
    setEntries(entries.filter(item => item.id !== id));
  };

  return (
    <View style={styles.container}>
      <Text style={styles.smallHeading}>YOUR LITTLE CORNER 🌷</Text>

      <Text style={styles.heading}>My Journal</Text>

      <Text style={styles.subtitle}>
        Your thoughts deserve a place to bloom.
      </Text>

      <View style={styles.writeCard}>
        <Text style={styles.date}>{today}</Text>

        <TextInput
          style={styles.input}
          placeholder="How was your day? Write anything on your mind..."
          placeholderTextColor="#B49AB8"
          multiline
          textAlignVertical="top"
          value={entry}
          onChangeText={setEntry}
        />

        <TouchableOpacity
          style={styles.saveButton}
          onPress={saveEntry}
        >
          <Ionicons name="heart" size={18} color="#FFFFFF" />
          <Text style={styles.buttonText}>Save Entry</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.sectionTitle}>My Memories ✨</Text>

      <FlatList
        data={entries}
        keyExtractor={item => item.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <View style={styles.emptyContainer}>
            <Text style={styles.emptyEmoji}>💌</Text>
            <Text style={styles.emptyTitle}>Your story starts here</Text>
            <Text style={styles.emptyText}>
              Your journal entries will appear here.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <View style={styles.entryCard}>
            <View style={styles.entryHeader}>
              <Text style={styles.entryDate}>{item.date}</Text>

              <TouchableOpacity
                onPress={() => deleteEntry(item.id)}
              >
                <Ionicons
                  name="trash-outline"
                  size={20}
                  color="#D99BB5"
                />
              </TouchableOpacity>
            </View>

            <Text style={styles.entryText}>{item.text}</Text>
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
    marginBottom: 20,
  },
  writeCard: {
    backgroundColor: '#F2E6F8',
    borderRadius: 22,
    padding: 18,
    marginBottom: 22,
  },
  date: {
    color: '#9074A4',
    fontSize: 13,
    fontWeight: 'bold',
    marginBottom: 12,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 15,
    padding: 15,
    minHeight: 120,
    color: '#563C6B',
    fontSize: 14,
    lineHeight: 22,
    marginBottom: 15,
  },
  saveButton: {
    backgroundColor: '#A66BB5',
    padding: 14,
    borderRadius: 15,
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    gap: 8,
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#76538C',
    marginBottom: 12,
  },
  list: {
    paddingBottom: 25,
  },
  entryCard: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 18,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#F3E7F3',
  },
  entryHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  entryDate: {
    fontSize: 12,
    color: '#B18AB8',
    fontWeight: 'bold',
  },
  entryText: {
    fontSize: 14,
    color: '#563C6B',
    lineHeight: 22,
  },
  emptyContainer: {
    alignItems: 'center',
    padding: 25,
  },
  emptyEmoji: {
    fontSize: 40,
    marginBottom: 10,
  },
  emptyTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#76538C',
  },
  emptyText: {
    fontSize: 13,
    color: '#A18AA5',
    marginTop: 6,
    textAlign: 'center',
  },
});
