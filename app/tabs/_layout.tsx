import React from 'react';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs screenOptions={{ headerShown: false }}>
      <Tabs.Screen name="dashboard" options={{ href: './dashboard', title: 'Dashboard' }} />
      <Tabs.Screen name="profile" options={{ href: './profile', title: 'Profile' }} />
    </Tabs>
  );
}
