import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import AppStack from './src/navigation/AppStack';
import { TaskProvider } from './src/context/TaskContext';

export default function App() {
  return (
    <TaskProvider>
      <NavigationContainer>
        <AppStack />
      </NavigationContainer>
    </TaskProvider>
  );
}
