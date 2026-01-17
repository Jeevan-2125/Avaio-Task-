import React, { useContext, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TextInput,
  TouchableOpacity,
  FlatList,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import { TaskContext } from '../context/TaskContext';
import TaskCard from '../components/TaskCard';

export default function TasksScreen() {
  const navigation = useNavigation();
  const { tasks } = useContext(TaskContext);

  const [statusFilter, setStatusFilter] = useState('All');
  const [search, setSearch] = useState('');

  /* ✅ FILTER LOGIC (MUST BE HERE) */
  const filteredTasks = tasks.filter(task => {
    const matchesStatus =
      statusFilter === 'All' || task.status === statusFilter;

    const matchesSearch =
      task.title.toLowerCase().includes(search.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const resetFilters = () => {
    setStatusFilter('All');
    setSearch('');
  };

  return (
    <View style={styles.page}>

      {/* FILTER CARD */}
      <View style={styles.card}>
        <Text style={styles.label}>Status</Text>

        <View style={styles.inputBox}>
          <TouchableOpacity
            onPress={() =>
              setStatusFilter(prev =>
                prev === 'All'
                  ? 'Pending'
                  : prev === 'Pending'
                  ? 'In Progress'
                  : prev === 'In Progress'
                  ? 'Completed'
                  : 'All'
              )
            }
          >
            <Text style={styles.inputText}>{statusFilter} ▼</Text>
          </TouchableOpacity>
        </View>

        <Text style={[styles.label, { marginTop: 10 }]}>Search</Text>
        <TextInput
          placeholder="Search tasks..."
          placeholderTextColor="#777"
          style={styles.textInput}
          value={search}
          onChangeText={setSearch}
        />

        <View style={styles.rowButtons}>
          <TouchableOpacity style={styles.applyBtn}>
            <Text style={styles.applyText}>Apply</Text>
          </TouchableOpacity>

          <TouchableOpacity style={styles.resetBtn} onPress={resetFilters}>
            <Text style={styles.resetText}>Reset</Text>
          </TouchableOpacity>
        </View>
      </View>

      {/* TASK LIST */}
      {filteredTasks.length === 0 ? (
        <View style={styles.noTaskBox}>
          <Text style={styles.noTaskTitle}>No Tasks Found</Text>
          <Text style={styles.noTaskText}>
            Try changing filters or add a new task.
          </Text>
        </View>
      ) : (
        <FlatList
          data={filteredTasks}
          keyExtractor={(item) => item.id}
          contentContainerStyle={{ paddingBottom: 120 }}
          renderItem={({ item }) => <TaskCard task={item} />}
        />
      )}

      {/* FLOATING ADD BUTTON */}
      <TouchableOpacity
        style={styles.fab}
        onPress={() =>
          navigation.navigate('Dashboard', { screen: 'AddTask' })
        }
      >
        <Text style={styles.fabIcon}>＋</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: '#0f0f14',
    padding: 15,
  },

  card: {
    backgroundColor: '#1c1c34',
    borderRadius: 18,
    padding: 15,
    marginBottom: 15,
  },

  label: {
    color: '#f5f5a0',
    fontSize: 12,
    marginBottom: 5,
    fontWeight: 'bold',
  },

  inputBox: {
    backgroundColor: '#151528',
    borderRadius: 10,
    padding: 12,
  },

  inputText: {
    color: '#fff',
  },

  textInput: {
    backgroundColor: '#151528',
    borderRadius: 10,
    padding: 12,
    color: '#fff',
    marginTop: 5,
  },

  rowButtons: {
    flexDirection: 'row',
    marginTop: 12,
    gap: 8,
  },

  applyBtn: {
    backgroundColor: '#6c63ff',
    flex: 1,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  applyText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  resetBtn: {
    backgroundColor: '#666',
    flex: 1,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  resetText: {
    color: '#fff',
    fontWeight: 'bold',
  },

  noTaskBox: {
    backgroundColor: '#1c1c34',
    borderRadius: 18,
    padding: 30,
    alignItems: 'center',
    marginTop: 20,
  },

  noTaskTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 8,
  },

  noTaskText: {
    color: '#aaa',
    textAlign: 'center',
  },

  fab: {
    position: 'absolute',
    bottom: 90,
    right: 20,
    backgroundColor: '#6c63ff',
    width: 56,
    height: 56,
    borderRadius: 28,
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 6,
  },

  fabIcon: {
    color: '#fff',
    fontSize: 28,
    fontWeight: 'bold',
  },
});
