
import React, {
  createContext,
  useContext,
  useEffect,
  useState,
} from 'react';

import { auth, db } from '@/firebaseConfig';

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  updateDoc,
} from 'firebase/firestore';

import { onAuthStateChanged } from 'firebase/auth';

export type Task = {
  id: string;
  title: string;
  completed: boolean;
};

export type Habit = {
  id: string;
  title: string;
  completed: boolean;
};

type BloomContextType = {
  tasks: Task[];
  habits: Habit[];
  addTask: (title: string) => void;
  toggleTask: (id: string) => void;
  deleteTask: (id: string) => void;
  addHabit: (title: string) => void;
  toggleHabit: (id: string) => void;
  deleteHabit: (id: string) => void;
};

const BloomContext = createContext<BloomContextType | undefined>(
  undefined
);

export function BloomProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [habits, setHabits] = useState<Habit[]>([]);

  // Listen for login/logout and load the user's saved data
  useEffect(() => {
    let unsubscribeTasks: (() => void) | undefined;
    let unsubscribeHabits: (() => void) | undefined;

    const unsubscribeAuth = onAuthStateChanged(auth, (user) => {
      // Stop previous listeners
      unsubscribeTasks?.();
      unsubscribeHabits?.();

      // Clear old account's data
      setTasks([]);
      setHabits([]);

      if (!user) return;

      // Listen to this user's tasks
      const tasksRef = collection(
        db,
        'users',
        user.uid,
        'tasks'
      );

      unsubscribeTasks = onSnapshot(
        tasksRef,
        (snapshot) => {
          const savedTasks = snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          })) as Task[];

          setTasks(savedTasks);
        },
        (error) => {
          console.error('Tasks loading error:', error);
        }
      );

      // Listen to this user's habits
      const habitsRef = collection(
        db,
        'users',
        user.uid,
        'habits'
      );

      unsubscribeHabits = onSnapshot(
        habitsRef,
        (snapshot) => {
          const savedHabits = snapshot.docs.map((item) => ({
            id: item.id,
            ...item.data(),
          })) as Habit[];

          setHabits(savedHabits);
        },
        (error) => {
          console.error('Habits loading error:', error);
        }
      );
    });

    return () => {
      unsubscribeAuth();
      unsubscribeTasks?.();
      unsubscribeHabits?.();
    };
  }, []);

  // Add task
  const addTask = async (title: string) => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await addDoc(
        collection(db, 'users', user.uid, 'tasks'),
        {
          title,
          completed: false,
          createdAt: Date.now(),
        }
      );
    } catch (error) {
      console.error('Error adding task:', error);
    }
  };

  // Toggle task completion
  const toggleTask = async (id: string) => {
    const user = auth.currentUser;
    if (!user) return;

    const task = tasks.find((item) => item.id === id);
    if (!task) return;

    try {
      await updateDoc(
        doc(db, 'users', user.uid, 'tasks', id),
        {
          completed: !task.completed,
        }
      );
    } catch (error) {
      console.error('Error updating task:', error);
    }
  };

  // Delete task
  const deleteTask = async (id: string) => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await deleteDoc(
        doc(db, 'users', user.uid, 'tasks', id)
      );
    } catch (error) {
      console.error('Error deleting task:', error);
    }
  };

  // Add habit
  const addHabit = async (title: string) => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await addDoc(
        collection(db, 'users', user.uid, 'habits'),
        {
          title,
          completed: false,
          createdAt: Date.now(),
        }
      );
    } catch (error) {
      console.error('Error adding habit:', error);
    }
  };

  // Toggle habit completion
  const toggleHabit = async (id: string) => {
    const user = auth.currentUser;
    if (!user) return;

    const habit = habits.find((item) => item.id === id);
    if (!habit) return;

    try {
      await updateDoc(
        doc(db, 'users', user.uid, 'habits', id),
        {
          completed: !habit.completed,
        }
      );
    } catch (error) {
      console.error('Error updating habit:', error);
    }
  };

  // Delete habit
  const deleteHabit = async (id: string) => {
    const user = auth.currentUser;
    if (!user) return;

    try {
      await deleteDoc(
        doc(db, 'users', user.uid, 'habits', id)
      );
    } catch (error) {
      console.error('Error deleting habit:', error);
    }
  };

  return (
    <BloomContext.Provider
      value={{
        tasks,
        habits,
        addTask,
        toggleTask,
        deleteTask,
        addHabit,
        toggleHabit,
        deleteHabit,
      }}
    >
      {children}
    </BloomContext.Provider>
  );
}

export function useBloom() {
  const context = useContext(BloomContext);

  if (!context) {
    throw new Error(
      'useBloom must be used inside BloomProvider'
    );
  }

  return context;
}
