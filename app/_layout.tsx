// ...existing code...
import '../global.css';
import React from 'react';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Slot } from 'expo-router';
import { AppProvider } from '../src/context/AppProvider';

export default function RootLayout() {
  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <SafeAreaProvider>
        <AppProvider>
          <Slot />
        </AppProvider>
      </SafeAreaProvider>
    </GestureHandlerRootView>
  );
}
// ...existing code...