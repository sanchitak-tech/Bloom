
import { initializeApp } from 'firebase/app';

import {
  getAuth,
  getReactNativePersistence,
  initializeAuth,
} from 'firebase/auth';

import AsyncStorage from '@react-native-async-storage/async-storage';
import { getFirestore } from 'firebase/firestore';
import { Platform } from 'react-native';

const firebaseConfig = {
  apiKey: 'AIzaSyBJ1eszxuBemZpjxCDtMekCJGFpo6KoKJ0',
  authDomain: 'bloom-9917e.firebaseapp.com',
  projectId: 'bloom-9917e',
  storageBucket: 'bloom-9917e.firebasestorage.app',
  messagingSenderId: '677588416626',
  appId: '1:677588416626:web:339a25e8552018402f2aeb',
};

const app = initializeApp(firebaseConfig);

export const auth =
  Platform.OS === 'web'
    ? getAuth(app)
    : initializeAuth(app, {
        persistence: getReactNativePersistence(AsyncStorage),
      });

export const db = getFirestore(app);
