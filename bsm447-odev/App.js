import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer } from '@react-navigation/native';
import AppNavigator from './src/navigation/AppNavigator';
import { ThemeProvider, useTheme } from './src/context/ThemeContext';

function RootContent() {
  const { isLight } = useTheme();
  return (
    <NavigationContainer>
      <StatusBar style={isLight ? 'dark' : 'light'} />
      <AppNavigator />
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <RootContent />
    </ThemeProvider>
  );
}