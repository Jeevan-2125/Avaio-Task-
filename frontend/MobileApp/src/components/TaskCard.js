import React, { useContext } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { TaskContext } from '../context/TaskContext';

export default function TaskCard({ task }) {
  const { updateTaskStatus } = useContext(TaskContext);

  const statusColor =
    task.status === 'Pending'
      ? '#f5a623'
      : task.status === 'In Progress'
      ? '#4aa3ff'
      : '#2ecc71';

  return (
    <TouchableOpacity
      style={styles.card}
      onPress={() => updateTaskStatus(task.id)}
    >
      <View style={styles.header}>
        <Text style={styles.title}>{task.title}</Text>

        <View style={[styles.badge, { backgroundColor: statusColor }]}>
          <Text style={styles.badgeText}>{task.status}</Text>
        </View>
      </View>

      {task.description ? (
        <Text style={styles.desc}>{task.description}</Text>
      ) : null}

      <Text style={styles.tapHint}>Tap to change status</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#1c1c34',
    borderRadius: 16,
    padding: 15,
    marginBottom: 12,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  title: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 10,
  },

  badge: {
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 10,
  },

  badgeText: {
    color: '#000',
    fontWeight: 'bold',
    fontSize: 12,
  },

  desc: {
    color: '#aaa',
    marginTop: 6,
  },

  tapHint: {
    color: '#777',
    fontSize: 11,
    marginTop: 8,
  },
});
