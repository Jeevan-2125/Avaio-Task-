import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';

export default function LoginScreen({ navigation }) {
  return (
    <View style={styles.page}>

      <Text style={styles.title}>Task Manager</Text>
      <Text style={styles.sub}>Login</Text>

      <TouchableOpacity
        style={styles.btn}
        onPress={() => navigation.replace('Main')}
      >
        <Text style={styles.btnText}>Login</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#0f0f14',
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
  sub: {
    color: '#aaa',
    marginBottom: 30,
  },
  btn: {
    backgroundColor: '#6c63ff',
    paddingVertical: 14,
    paddingHorizontal: 50,
    borderRadius: 14,
  },
  btnText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
