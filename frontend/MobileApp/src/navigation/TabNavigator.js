import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity
} from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import Icon from 'react-native-vector-icons/MaterialIcons';
import AddTaskScreen from '../screens/AddTaskScreen';


import DashboardScreen from '../screens/DashboardScreen';
import TasksScreen from '../screens/TasksScreen';
import MyProjectsScreen from '../screens/MyProjectsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import ApplyLeaveScreen from '../screens/ApplyLeaveScreen';

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

/* ---------- DASHBOARD STACK ---------- */
function DashboardStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="DashboardHome" component={DashboardScreen} />
      <Stack.Screen name="MyProjects" component={MyProjectsScreen} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="Attendance" component={AttendanceScreen} />
      <Stack.Screen name="ApplyLeave" component={ApplyLeaveScreen} />
      <Stack.Screen name="AddTask" component={AddTaskScreen} />

    </Stack.Navigator>
  );
}

/* ---------- TAB NAVIGATOR ---------- */
export default function TabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarStyle: {
          backgroundColor: '#1f1f3a',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          height: 70,
          position: 'absolute',
        },
        tabBarActiveTintColor: '#f5c400',
        tabBarInactiveTintColor: '#aaa',
    tabBarIcon: ({ color }) => {
  if (route.name === 'Dashboard') {
    return <Icon name="dashboard" size={26} color={color} />;
  }

  if (route.name === 'Tasks') {
    return (
      <>
        <Icon name="task" size={26} color={color} />
        <View style={styles.badge}>
          <Text style={styles.badgeText}>3</Text>
        </View>
      </>
    );
  }
},

        tabBarLabelStyle: {
          fontSize: 11,
          marginBottom: 6,
        },
      })}
    >
      <Tab.Screen
        name="Dashboard"
        component={DashboardStack}
        options={{ tabBarLabel: 'Dashboard' }}
      />

      <Tab.Screen
        name="Tasks"
        component={TasksScreen}
        options={{ tabBarLabel: 'Tasks' }}
      />

      
    </Tab.Navigator>
  );
}

const styles = {
  badge: {
    position: 'absolute',
    right: -8,
    top: -4,
    backgroundColor: '#ff4d4d',
    borderRadius: 10,
    minWidth: 18,
    height: 18,
    justifyContent: 'center',
    alignItems: 'center',
  },
  badgeText: {
    color: '#fff',
    fontSize: 10,
    fontWeight: 'bold',
  },
};

