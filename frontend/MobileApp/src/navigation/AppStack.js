import { createNativeStackNavigator } from '@react-navigation/native-stack';
import TabNavigator from './TabNavigator';

import ProfileScreen from '../screens/ProfileScreen';
import MyProjectsScreen from '../screens/MyProjectsScreen';
import AttendanceScreen from '../screens/AttendanceScreen';
import ApplyLeaveScreen from '../screens/ApplyLeaveScreen';

const Stack = createNativeStackNavigator();

export default function AppStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MainTabs" component={TabNavigator} />
      <Stack.Screen name="Profile" component={ProfileScreen} />
      <Stack.Screen name="MyProjects" component={MyProjectsScreen} />
      <Stack.Screen name="Attendance" component={AttendanceScreen} />
      <Stack.Screen name="ApplyLeave" component={ApplyLeaveScreen} />
    </Stack.Navigator>
  );
}
