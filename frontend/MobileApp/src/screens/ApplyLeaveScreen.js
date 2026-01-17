import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  TextInput,
} from 'react-native';
import TopNavbar from '../components/TopNavbar';
import Icon from 'react-native-vector-icons/MaterialCommunityIcons';

const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function ApplyLeaveScreen() {
  const [reason, setReason] = useState('');
  const [selectedLeaveType, setSelectedLeaveType] = useState('');
  const [selectedDate, setSelectedDate] = useState(17);

  const today = 17;

  const leaveStatus = {
    20: 'approved',
    22: 'pending',
    25: 'rejected',
  };

  return (
    <View style={styles.root}>
      <TopNavbar title="Apply Leave" />

      <ScrollView contentContainerStyle={styles.container}>

        {/* ================= APPLY LEAVE FORM ================= */}
        <View style={styles.card}>
          <View style={styles.titleRow}>
            <Icon name="send" size={22} color="#ffe6a7" />
            <Text style={styles.cardTitle}>Apply for Leave</Text>
          </View>

          <Text style={styles.cardSub}>
            Submit your leave request for approval
          </Text>

          <Text style={styles.label}>Leave Type</Text>
          <View style={styles.inputBox}>
            <TextInput
              value={selectedLeaveType}
              placeholder="Select Leave Type"
              placeholderTextColor="#888"
              editable={false}
              style={styles.inputText}
            />
          </View>

          <Text style={styles.label}>Leave Date</Text>
          <View style={styles.inputBox}>
            <Text style={styles.inputText}>
              {selectedDate}-01-2026
            </Text>
          </View>

          <Text style={styles.helperText}>Sat, Jan 17, 2026</Text>

          <Text style={styles.label}>Reason</Text>
          <TextInput
            multiline
            numberOfLines={4}
            placeholder="Please provide details for your leave request..."
            placeholderTextColor="#888"
            value={reason}
            onChangeText={setReason}
            style={styles.textArea}
          />

          <Text style={styles.helperText}>Minimum 10 characters required</Text>

          <TouchableOpacity style={styles.submitBtn}>
            <Text style={styles.submitText}>Submit Leave Request</Text>
          </TouchableOpacity>
        </View>

        {/* ================= LEAVE CALENDAR ================= */}
        <View style={styles.card}>
          <View style={styles.titleRow}>
            <Icon name="calendar-month" size={22} color="#ffe6a7" />
            <Text style={styles.cardTitle}>Leave Calendar</Text>
          </View>

          <Text style={styles.cardSub}>
            View your approved leaves and today’s date
          </Text>

          <View style={styles.weekRow}>
            {days.map(d => (
              <Text key={d} style={styles.weekDay}>{d}</Text>
            ))}
          </View>

          <View style={styles.calendarGrid}>
            {Array.from({ length: 31 }).map((_, i) => {
              const day = i + 1;
              const isSelected = day === selectedDate;
              const isPast = day < today;
              const status = leaveStatus[day];

              return (
                <TouchableOpacity
                  key={day}
                  disabled={isPast}
                  onPress={() => setSelectedDate(day)}
                  style={[
                    styles.dayCell,
                    status === 'approved' && styles.approvedDay,
                    status === 'pending' && styles.pendingDay,
                    status === 'rejected' && styles.rejectedDay,
                    isSelected && styles.selectedDay,
                    isPast && styles.disabledDay,
                  ]}
                >
                  <Text
                    style={[
                      styles.dayText,
                      day === today && styles.todayText,
                      isSelected && styles.selectedDayText,
                    ]}
                  >
                    {day}
                  </Text>
                </TouchableOpacity>
              );
            })}
          </View>

          {/* LEGEND */}
          <View style={styles.legendRow}>
            <Legend color="#2ecc71" label="Approved Leave" />
            <Legend color="#f39c12" label="Pending Leave" />
            <Legend color="#e74c3c" label="Rejected Leave" />
            <Legend color="#3498db" label="Today" />
          </View>
        </View>

        {/* ================= LEAVE BALANCE ================= */}
        <View style={styles.card}>
          <View style={styles.titleRow}>
            <Icon name="chart-pie" size={22} color="#ffe6a7" />
            <Text style={styles.cardTitle}>Leave Balance 2026</Text>
          </View>

          <View style={styles.balanceGrid}>
            <BalanceCard label="Sick Leave" total={12} used={0} color="#4aa3ff" onSelect={setSelectedLeaveType} />
            <BalanceCard label="Casual Leave" total={10} used={0} color="#2ecc71" onSelect={setSelectedLeaveType} />
            <BalanceCard label="Earned Leave" total={15} used={5} color="#9b59b6" onSelect={setSelectedLeaveType} />
            <BalanceCard label="Maternity" total={90} used={0} color="#e74c3c" onSelect={setSelectedLeaveType} />
            <BalanceCard label="Paternity" total={7} used={7} color="#f39c12" onSelect={setSelectedLeaveType} />
            <BalanceCard label="Other" total={5} used={2} color="#95a5a6" onSelect={setSelectedLeaveType} />
          </View>
        </View>

      </ScrollView>
    </View>
  );
}

/* ================= BALANCE CARD ================= */

function BalanceCard({ label, total, used, color, onSelect }) {
  const remaining = total - used;
  const disabled = remaining === 0;
  const progress = used / total;

  return (
    <TouchableOpacity
      style={[
        styles.balanceCard,
        { borderLeftColor: color },
        disabled && styles.disabledCard,
      ]}
      disabled={disabled}
      onPress={() => onSelect(label)}
      activeOpacity={0.85}
    >
      <Text style={styles.balanceTitle}>{label}</Text>
      <Text style={styles.balanceValue}>{remaining}</Text>
      <Text style={styles.balanceSub}>of {total} days</Text>
      <Text style={styles.usedText}>Used: {used} days</Text>

      <View style={styles.progressBar}>
        <View
          style={[
            styles.progressFill,
            { width: `${progress * 100}%`, backgroundColor: color },
          ]}
        />
      </View>
    </TouchableOpacity>
  );
}

function Legend({ color, label }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{label}</Text>
    </View>
  );
}

/* ================= STYLES ================= */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: { padding: 16 },

  card: {
    backgroundColor: '#1c1c34',
    borderRadius: 22,
    padding: 18,
    marginBottom: 22,
  },

  titleRow: { flexDirection: 'row', alignItems: 'center', gap: 8 },
  cardTitle: { color: '#ffe6a7', fontSize: 20, fontWeight: 'bold' },
  cardSub: { color: '#aaa', marginBottom: 14 },

  label: { color: '#ffe6a7', marginTop: 12, fontWeight: '600' },
  inputBox: { backgroundColor: '#12121c', borderRadius: 12, padding: 14 },
  inputText: { color: '#fff' },

  helperText: { color: '#888', fontSize: 12 },

  textArea: {
    backgroundColor: '#12121c',
    borderRadius: 12,
    padding: 14,
    color: '#fff',
  },

  submitBtn: {
    backgroundColor: '#6c63ff',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 18,
  },

  submitText: { color: '#fff', fontWeight: 'bold' },

  weekRow: { flexDirection: 'row', justifyContent: 'space-between' },
  weekDay: {
    width: '14.28%',
    textAlign: 'center',
    color: '#ffe6a7',
    fontWeight: '600',
  },

  calendarGrid: { flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 },
  dayCell: {
    width: '14.28%',
    alignItems: 'center',
    justifyContent: 'center',
    marginVertical: 6,
  },

  dayText: { color: '#ccc', fontSize: 14 },
  todayText: { color: '#3498db', fontWeight: 'bold' },

  selectedDay: { backgroundColor: '#6c63ff' },
  selectedDayText: { color: '#fff', fontWeight: 'bold' },
  disabledDay: { opacity: 0.3 },

  approvedDay: { backgroundColor: '#2ecc71' },
  pendingDay: { backgroundColor: '#f39c12' },
  rejectedDay: { backgroundColor: '#e74c3c' },

  balanceGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 16,
  },

  balanceCard: {
    width: '48%',
    backgroundColor: '#2a2a45',
    borderRadius: 18,
    padding: 16,
    borderLeftWidth: 4,
    marginBottom: 14,
  },

  balanceTitle: { color: '#aaa', fontSize: 12 },
  balanceValue: { color: '#ffe6a7', fontSize: 28, fontWeight: 'bold' },
  balanceSub: { color: '#888', fontSize: 12 },
  usedText: { color: '#777', fontSize: 11 },

  progressBar: {
    height: 6,
    backgroundColor: '#12121c',
    borderRadius: 6,
    overflow: 'hidden',
    marginTop: 10,
  },

  progressFill: { height: '100%' },
  disabledCard: { opacity: 0.4 },

  legendRow: { flexDirection: 'row', marginTop: 16, gap: 20 },
  legendItem: { flexDirection: 'row', alignItems: 'center', gap: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5 },
  legendText: { color: '#aaa', fontSize: 12 },
});
