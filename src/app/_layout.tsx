
import {
  DarkTheme,
  DefaultTheme,
  Stack,
  ThemeProvider,
  useRouter,
  useSegments,
} from 'expo-router';

import { onAuthStateChanged } from 'firebase/auth';
import { useEffect, useState } from 'react';
import {
  Image,
  StyleSheet,
  Text,
  View,
  useColorScheme,
} from 'react-native';

import { PaperProvider } from 'react-native-paper';

import { BloomProvider } from '@/context/BloomContext';
import { auth } from '@/firebaseConfig';

function SplashScreen() {
  return (
    <View style={styles.splash}>
      <Image
        source={require('../../assets/images/splash-icon.png')}
        style={styles.logo}
        resizeMode="contain"
      />

      <Text style={styles.appName}>Bloom</Text>

      <Text style={styles.tagline}>
        Grow gently, every day 🌷
      </Text>
    </View>
  );
}

function RootNavigator() {
  const [user, setUser] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [splashFinished, setSplashFinished] = useState(false);

  const segments = useSegments();
  const router = useRouter();

  // Keep splash visible briefly
  useEffect(() => {
    const timer = setTimeout(() => {
      setSplashFinished(true);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  // Listen to Firebase authentication
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  // Handle navigation
  useEffect(() => {
    if (loading || !splashFinished) return;

    const currentScreen = segments[0];

    const isAuthScreen =
      currentScreen === 'login' ||
      currentScreen === 'register';

    if (!user && !isAuthScreen) {
      router.replace('/login');
      return;
    }

    if (user && isAuthScreen) {
      router.replace('/(tabs)');
    }
  }, [user, loading, splashFinished, segments]);

  // Show splash while checking login
  if (loading || !splashFinished) {
    return <SplashScreen />;
  }

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="login" />
      <Stack.Screen name="register" />
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="explore" />
    </Stack>
  );
}

export default function RootLayout() {
  const colorScheme = useColorScheme();

  return (
    <ThemeProvider
      value={colorScheme === 'dark' ? DarkTheme : DefaultTheme}
    >
      <PaperProvider>
        <BloomProvider>
          <RootNavigator />
        </BloomProvider>
      </PaperProvider>
    </ThemeProvider>
  );
}

const styles = StyleSheet.create({
  splash: {
    flex: 1,
    backgroundColor: '#FFF3FA',
    justifyContent: 'center',
    alignItems: 'center',
  },

  logo: {
    width: 150,
    height: 150,
    marginBottom: 15,
  },

  appName: {
    fontSize: 42,
    fontWeight: 'bold',
    color: '#76538C',
    letterSpacing: 2,
  },

  tagline: {
    fontSize: 15,
    color: '#A66BB5',
    marginTop: 10,
  },
});
