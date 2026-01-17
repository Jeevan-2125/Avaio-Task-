import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';
import TopNavbar from '../components/TopNavbar';

/* ---------- CONSTANTS ---------- */
const days = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export default function AttendanceScreen() {
  const [currentTime, setCurrentTime] = useState('');
  const [todayDate, setTodayDate] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      const time = now.toLocaleTimeString('en-IN', {
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true,
      });

      const date = now.toLocaleDateString('en-IN', {
        weekday: 'long',
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      });

      setCurrentTime(time);
      setTodayDate(date);
    };

    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <View style={styles.root}>
      <TopNavbar />

      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.pageTitle}>Attendance Management</Text>

        {/* ================= SESSION CARD ================= */}
        <View style={styles.sessionCard}>
          <View style={styles.sessionHeader}>
            <Text
              style={styles.userName}
              numberOfLines={1}
              ellipsizeMode="tail"
            >
              Jeevan Gowda S&apos;s Attendance
            </Text>

            <View style={styles.onlineBadge}>
              <Text style={styles.onlineText}>● Online</Text>
            </View>
          </View>

          <View style={styles.sessionStats}>
            <InfoBox
              title="CURRENT STATUS"
              value="Session Active"
              sub="Since 10:46 AM"
              green
            />
            <InfoBox title="TODAY'S DATE" value={todayDate} />
            <InfoBox title="CURRENT TIME" value={currentTime} />
            <InfoBox title="SESSION DURATION" value="00h 41m 13s" highlight />
          </View>

          <View style={styles.actionRow}>
            <TouchableOpacity style={styles.endBtn}>
              <Text style={styles.btnText}>End Session</Text>
            </TouchableOpacity>
            <TouchableOpacity style={styles.refreshBtn}>
              <Text style={styles.btnText}>Refresh</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ================= SUMMARY ================= */}
        <View style={styles.summaryRow}>
          <SummaryCard label="Present Days" value="7" />
          <SummaryCard label="Absent Days" value="15" />
          <SummaryCard label="Late Arrivals" value="3" />
          <SummaryCard label="Half Days" value="2" />
          <SummaryCard label="Working Days" value="27" />
        </View>

        {/* ================= SELECT MONTH ================= */}
        <View style={styles.filterCard}>
          <Text style={styles.filterLabel}>SELECT MONTH</Text>

          <View style={styles.filterRow}>
            <View style={styles.monthBox}>
              <Text style={styles.monthText}>January, 2026</Text>
            </View>

            <TouchableOpacity style={styles.applyBtn}>
              <Text style={styles.btnText}>Apply Filters</Text>
            </TouchableOpacity>

            <TouchableOpacity style={styles.resetBtn}>
              <Text style={styles.btnText}>Reset</Text>
            </TouchableOpacity>
          </View>
        </View>

        {/* ================= CALENDAR ================= */}
        <View style={styles.calendarCard}>
          <View style={styles.calendarHeader}>
            {days.map(d => (
              <Text key={d} style={styles.dayLabel}>{d}</Text>
            ))}
          </View>

          <View style={styles.calendarGrid}>
            {Array.from({ length: 31 }).map((_, i) => (
              <DayBox key={i} day={i + 1} status={getStatus(i + 1)} />
            ))}
          </View>
        </View>

        {/* ================= LEGEND ================= */}
        <View style={styles.legendBox}>
          <Text style={styles.legendTitle}>Attendance Legend</Text>
          <Legend color="#2ecc71" text="Present (On time, ≥ 4h)" />
          <Legend color="#f39c12" text="Late (After 10:30 AM)" />
          <Legend color="#3498db" text="Half Day (< 4h work)" />
          <Legend color="#e74c3c" text="Absent" />
          <Legend color="#9b59b6" text="Weekend (Sunday)" />
        </View>
      </ScrollView>
    </View>
  );
}

/* ---------- SMALL COMPONENTS ---------- */

function InfoBox({ title, value, sub, green, highlight }) {
  return (
    <View
      style={[
        styles.infoBox,
        green && { borderLeftColor: '#2ecc71' },
        highlight && { backgroundColor: '#12121c' },
      ]}
    >
      <Text style={styles.infoTitle}>{title}</Text>
      <Text style={[styles.infoValue, green && { color: '#2ecc71' }]}>
        {value}
      </Text>
      {sub && <Text style={styles.infoSub}>{sub}</Text>}
    </View>
  );
}

function SummaryCard({ label, value }) {
  return (
    <View style={styles.summaryCard}>
      <Text style={styles.summaryValue}>{value}</Text>
      <Text style={styles.summaryLabel}>{label}</Text>
    </View>
  );
}

function DayBox({ day, status }) {
  return (
    <View style={[styles.dayBox, status.bg]}>
      <Text style={styles.dayNumber}>{day}</Text>
      <Text style={[styles.statusTag, status.tag]}>{status.text}</Text>
    </View>
  );
}

function Legend({ color, text }) {
  return (
    <View style={styles.legendItem}>
      <View style={[styles.legendDot, { backgroundColor: color }]} />
      <Text style={styles.legendText}>{text}</Text>
    </View>
  );
}

/* ---------- HELPERS ---------- */

function getStatus(day) {
  if ([1, 15, 20, 21, 22].includes(day))
    return { text: 'ABSENT', tag: styles.absent, bg: styles.absentBg };
  if ([2, 8, 16].includes(day))
    return { text: 'LATE', tag: styles.late, bg: styles.lateBg };
  if ([5, 9].includes(day))
    return { text: 'HALF DAY', tag: styles.half, bg: styles.halfBg };
  if ([4, 11, 18, 25].includes(day))
    return { text: 'WEEKEND', tag: styles.weekend, bg: styles.weekendBg };
  return { text: 'PRESENT', tag: styles.present, bg: styles.presentBg };
}

/* ---------- STYLES ---------- */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: { padding: 16 },

  pageTitle: {
    color: '#ffe6a7',
    fontSize: 26,
    fontWeight: 'bold',
    marginBottom: 16,
  },

  sessionCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
  },

  sessionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginBottom: 8,
  },

  userName: {
    color: '#ffe6a7',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
    marginRight: 8,
  },

  onlineBadge: {
    backgroundColor: '#1e5631',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: 20,
  },

  onlineText: {
    color: '#2ecc71',
    fontSize: 12,
    fontWeight: 'bold',
  },

  sessionStats: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 14,
    gap: 10,
  },

  infoBox: {
    flexBasis: '48%',
    backgroundColor: '#2a2a45',
    padding: 12,
    borderRadius: 14,
    borderLeftWidth: 4,
    borderLeftColor: '#6c63ff',
  },

  infoTitle: { color: '#aaa', fontSize: 11 },
  infoValue: { color: '#ffe6a7', fontSize: 16, fontWeight: 'bold' },
  infoSub: { color: '#aaa', fontSize: 12 },

  actionRow: {
    flexDirection: 'row',
    marginTop: 16,
    gap: 10,
  },

  endBtn: {
    backgroundColor: '#e74c3c',
    flex: 1,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  refreshBtn: {
    backgroundColor: '#3498db',
    flex: 1,
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  btnText: { color: '#fff', fontWeight: 'bold' },

  summaryRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 10,
    marginBottom: 20,
  },

  summaryCard: {
    flexBasis: '48%',
    backgroundColor: '#1c1c34',
    borderRadius: 16,
    padding: 16,
    alignItems: 'center',
  },

  summaryValue: { color: '#ffe6a7', fontSize: 24, fontWeight: 'bold' },
  summaryLabel: { color: '#aaa', marginTop: 4 },

  filterCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 18,
    padding: 14,
    marginBottom: 20,
  },

  filterLabel: {
    color: '#ffe6a7',
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 13,
  },

  filterRow: { gap: 10 },

  monthBox: {
    backgroundColor: '#12121c',
    padding: 14,
    borderRadius: 12,
  },

  monthText: { color: '#fff', fontSize: 14 },

  applyBtn: {
    backgroundColor: '#6c63ff',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  resetBtn: {
    backgroundColor: '#555',
    paddingVertical: 14,
    borderRadius: 14,
    alignItems: 'center',
  },

  calendarCard: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 12,
  },

  calendarHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },

  dayLabel: { color: '#ffe6a7', fontWeight: 'bold', width: '13%' },

  calendarGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    marginTop: 12,
  },

  dayBox: {
    width: '14.28%',
    aspectRatio: 1,
    borderRadius: 12,
    marginBottom: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },

  dayNumber: { color: '#fff', fontWeight: 'bold', fontSize: 15 },

  statusTag: {
    fontSize: 9,
    fontWeight: 'bold',
    marginTop: 4,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
    color: '#fff',
  },

  present: { backgroundColor: '#2ecc71' },
  late: { backgroundColor: '#f39c12' },
  half: { backgroundColor: '#3498db' },
  absent: { backgroundColor: '#e74c3c' },
  weekend: { backgroundColor: '#9b59b6' },

  presentBg: { backgroundColor: '#1e5631' },
  lateBg: { backgroundColor: '#5c3b00' },
  halfBg: { backgroundColor: '#123d5c' },
  absentBg: { backgroundColor: '#5c1e1e' },
  weekendBg: { backgroundColor: '#4a2a5c' },

  legendBox: {
    backgroundColor: '#1c1c34',
    borderRadius: 16,
    padding: 14,
    marginTop: 16,
  },

  legendTitle: {
    color: '#ffe6a7',
    fontWeight: 'bold',
    marginBottom: 10,
    fontSize: 14,
  },

  legendItem: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  legendDot: { width: 10, height: 10, borderRadius: 5, marginRight: 6 },
  legendText: { color: '#aaa', fontSize: 12 },
});
