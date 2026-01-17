import React, { useContext } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import { useNavigation } from '@react-navigation/native';

import TopNavbar from '../components/TopNavbar';
import TaskCard from '../components/TaskCard';
import { TaskContext } from '../context/TaskContext';

export default function DashboardScreen() {
  const navigation = useNavigation();
  const { tasks } = useContext(TaskContext);
  const pending = tasks.filter(t => t.status === 'Pending').length;
const progress = tasks.filter(t => t.status === 'In Progress').length;
const completed = tasks.filter(t => t.status === 'Completed').length;


  return (
    <View style={styles.root}>

      <TopNavbar />

      <ScrollView
        style={styles.container}
        showsVerticalScrollIndicator={false}
      >

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>Task Manager</Text>
        </View>

        {/* WELCOME */}
        <Text style={styles.welcome}>Welcome, Jeevan Gowda S</Text>

        {/* TOTAL TASKS CARD */}
        <View style={styles.statsCard}>
          <View style={styles.circleBox}>
            <View style={styles.circle}>
              <Text style={styles.totalNumber}>{tasks.length}</Text>
              <Text style={styles.totalText}>TOTAL TASKS</Text>
            </View>
          </View>

          <View style={styles.statusBox}>
       <StatusRow color="#f5a623" label="Pending" count={pending} />
      <StatusRow color="#4aa3ff" label="In Progress" count={progress} />
      <StatusRow color="#2ecc71" label="Completed" count={completed} />

          </View>
        </View>

        {/* FILTER SECTION */}
        <View style={styles.filterCard}>
          <Text style={styles.sectionTitle}>STATUS</Text>
          <View style={styles.inputBox}>
            <Text style={styles.inputText}>All Statuses</Text>
          </View>

          <Text style={[styles.sectionTitle, { marginTop: 12 }]}>SEARCH</Text>
          <View style={styles.inputBox}>
            <Text style={styles.placeholder}>Search tasks...</Text>
          </View>

          <View style={styles.buttonRow}>
            <View style={styles.primaryBtn}>
              <Text style={styles.btnText}>Apply Filters</Text>
            </View>
            <View style={styles.secondaryBtn}>
              <Text style={styles.btnText}>Reset</Text>
            </View>
          </View>
        </View>

        {/* SORT SECTION */}
        <View style={styles.sortCard}>
          <Text style={styles.sectionTitle}>SORT BY</Text>

          <View style={styles.sortRow}>
            <View style={[styles.inputBox, { flex: 1 }]}>
              <Text style={styles.inputText}>Status</Text>
            </View>

            <View style={styles.primaryBtn}>
              <Text style={styles.btnText}>Apply Sort</Text>
            </View>
          </View>
        </View>

        {/* TASK LIST / EMPTY STATE */}
        {tasks.length === 0 ? (
          <View style={styles.noTaskCard}>
            <Text style={styles.noTaskTitle}>No Tasks Found</Text>
            <Text style={styles.noTaskText}>
              Add a task using the + button.
            </Text>
          </View>
        ) : (
          tasks.map(task => (
            <TaskCard key={task.id} task={task} />
          ))
        )}

      </ScrollView>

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

/* SMALL COMPONENT */
function StatusRow({ color, label, count }) {
  return (
    <View style={styles.statusRow}>
      <View style={[styles.dot, { backgroundColor: color }]} />
      <Text style={styles.statusText}>{label}</Text>
      <Text style={styles.statusCount}>{count}</Text>
    </View>
  );
}


/* STYLES */
const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: { padding: 15 },

  header: {
    backgroundColor: '#1f1f3a',
    padding: 15,
    borderRadius: 16,
    marginBottom: 15,
  },

  headerTitle: { color: '#fff', fontSize: 22, fontWeight: 'bold' },

  welcome: {
    color: '#ffe6a7',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 15,
  },

  statsCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 20,
    flexDirection: 'row',
  },

  circleBox: { flex: 1, alignItems: 'center', justifyContent: 'center' },

  circle: {
    width: 120,
    height: 120,
    borderRadius: 60,
    borderWidth: 6,
    borderColor: '#3a3a5c',
    alignItems: 'center',
    justifyContent: 'center',
  },

  totalNumber: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
  totalText: { color: '#aaa', fontSize: 10 },

  statusBox: { flex: 1.2, justifyContent: 'space-between' },

  statusRow: {
    backgroundColor: '#2a2a45',
    borderRadius: 12,
    padding: 10,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 8,
  },

  dot: { width: 10, height: 10, borderRadius: 5, marginRight: 8 },
  statusText: { color: '#fff', flex: 1 },
  statusCount: { color: '#fff', fontWeight: 'bold', marginRight: 6 },
  statusPercent: { color: '#aaa' },

  filterCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 15,
    marginTop: 20,
  },

  sectionTitle: {
    color: '#ffe6a7',
    fontSize: 12,
    fontWeight: 'bold',
    marginBottom: 6,
  },

  inputBox: {
    backgroundColor: '#12121c',
    borderRadius: 12,
    padding: 14,
  },

  inputText: { color: '#fff' },
  placeholder: { color: '#777' },

  buttonRow: { flexDirection: 'row', gap: 10, marginTop: 15 },

  primaryBtn: {
    flex: 1,
    backgroundColor: '#6c63ff',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  secondaryBtn: {
    flex: 1,
    backgroundColor: '#5a5a5a',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  btnText: { color: '#fff', fontWeight: 'bold' },

  sortCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 15,
    marginTop: 15,
  },

  sortRow: { flexDirection: 'row', gap: 10 },

  noTaskCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 30,
    marginTop: 20,
    alignItems: 'center',
  },

  noTaskTitle: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  noTaskText: {
    color: '#aaa',
    textAlign: 'center',
    fontSize: 13,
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

  fabIcon: { color: '#fff', fontSize: 28, fontWeight: 'bold' },
});
