import React, { useState } from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { logoutUser } from '../utils/session';

export default function TopNavbar() {
  const [open, setOpen] = useState(false);
  const navigation = useNavigation();

  const goTo = (screen) => {
    setOpen(false);
    navigation.navigate('Dashboard', {
      screen: screen,
    });
  };

  const handleLogout = async () => {
    await logoutUser();
    navigation.reset({
      index: 0,
      routes: [{ name: 'Login' }],
    });
  };

  return (
    <View style={styles.wrapper}>
      <View style={styles.topBar}>
        <Text style={styles.title}>Task Manager</Text>

        <TouchableOpacity onPress={() => setOpen(!open)}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
      </View>

      {open && (
        <View style={styles.menu}>
          <MenuItem text="My Projects" onPress={() => goTo('MyProjects')} />
          <MenuItem text="Profile" onPress={() => goTo('Profile')} />
          <MenuItem text="Attendance" onPress={() => goTo('Attendance')} />
          <MenuItem text="Apply Leave" onPress={() => goTo('ApplyLeave')} />

          <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
            <Text style={styles.logoutText}>Logout</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

function MenuItem({ text, onPress }) {
  return (
    <TouchableOpacity style={styles.menuItem} onPress={onPress}>
      <Text style={styles.menuText}>{text}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    backgroundColor: '#1f1f3a',
    borderBottomLeftRadius: 16,
    borderBottomRightRadius: 16,
  },
  topBar: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: 14,
  },
  title: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },
  menuIcon: {
    color: '#fff',
    fontSize: 24,
  },
  menu: {
    paddingHorizontal: 14,
    paddingBottom: 12,
  },
  menuItem: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#333',
  },
  menuText: {
    color: '#fff',
    fontSize: 16,
  },
  logoutBtn: {
    marginTop: 14,
    alignItems: 'center',
  },
  logoutText: {
    color: '#ff6b6b',
    fontSize: 15,
    fontWeight: '600',
  },
});
