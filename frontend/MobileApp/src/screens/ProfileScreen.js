import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TextInput,
  TouchableOpacity,
  Image,
  Modal,
} from 'react-native';
import TopNavbar from '../components/TopNavbar';

export default function ProfileScreen() {
  const [editMode, setEditMode] = useState(false);

  const [name, setName] = useState('Jeevan Gowda S');
  const [email, setEmail] = useState('jeevangowdasjeevan@gmail.com');
  const [phone, setPhone] = useState('8088508051');
  const [address, setAddress] = useState(
    '2nd cross near parnika clinic, Vijayanagara, Ramanagara, Bengaluru South District'
  );

  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');

  const [logoutVisible, setLogoutVisible] = useState(false);

  const handlePasswordSave = () => {
    if (newPassword.length < 8) {
      setPasswordError('Password must be at least 8 characters');
      return;
    }
    if (newPassword !== confirmPassword) {
      setPasswordError('Passwords do not match');
      return;
    }
    setPasswordError('');
  };

  return (
    <View style={styles.root}>
      <TopNavbar onLogout={() => setLogoutVisible(true)} />

      <ScrollView contentContainerStyle={styles.container}>
        {/* ===== PROFILE CARD ===== */}
        <View style={styles.card}>
          <Image
            source={{ uri: 'https://i.pravatar.cc/300' }}
            style={styles.avatar}
          />

          <TouchableOpacity style={styles.changePicBtn}>
            <Text style={styles.changePicText}>Change Picture</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.editBtn}
            onPress={() => setEditMode(!editMode)}
          >
            <Text style={styles.editText}>
              {editMode ? 'Cancel Edit' : 'Edit Profile'}
            </Text>
          </TouchableOpacity>

          <ProfileField label="FULL NAME" value={name} editable={editMode} onChange={setName} />
          <ProfileField label="EMAIL" value={email} editable={editMode} onChange={setEmail} />
          <ProfileField label="PHONE" value={phone} editable={editMode} onChange={setPhone} />
          <ProfileField
            label="ADDRESS"
            value={address}
            editable={editMode}
            onChange={setAddress}
            multiline
          />

          {/* READ ONLY INFO */}
          <ProfileReadOnly label="JOINED DATE" value="January 2, 2026" />
          <ProfileReadOnly label="LAST UPDATED" value="January 16, 2026" />

          {editMode && (
            <TouchableOpacity style={styles.saveBtn}>
              <Text style={styles.btnText}>Save Profile</Text>
            </TouchableOpacity>
          )}
        </View>

        {/* ===== CHANGE PASSWORD ===== */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>🔑 Change Password</Text>

          <TextInput
            placeholder="Current Password"
            placeholderTextColor="#999"
            style={styles.passwordInput}
            secureTextEntry
            value={currentPassword}
            onChangeText={setCurrentPassword}
          />

          <TextInput
            placeholder="New Password"
            placeholderTextColor="#999"
            style={styles.passwordInput}
            secureTextEntry
            value={newPassword}
            onChangeText={setNewPassword}
          />

          <TextInput
            placeholder="Confirm New Password"
            placeholderTextColor="#999"
            style={styles.passwordInput}
            secureTextEntry
            value={confirmPassword}
            onChangeText={setConfirmPassword}
          />

          {passwordError ? <Text style={styles.errorText}>{passwordError}</Text> : null}

          <TouchableOpacity style={styles.saveBtn} onPress={handlePasswordSave}>
            <Text style={styles.btnText}>Save Password</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>

      {/* ===== LOGOUT MODAL ===== */}
      <Modal transparent visible={logoutVisible} animationType="fade">
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>Logout?</Text>
            <Text style={styles.modalText}>Are you sure you want to logout?</Text>

            <View style={styles.modalRow}>
              <TouchableOpacity
                style={styles.cancelBtn}
                onPress={() => setLogoutVisible(false)}
              >
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>

              <TouchableOpacity style={styles.logoutBtn}>
                <Text style={styles.btnText}>Logout</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

/* ===== REUSABLE COMPONENTS ===== */

function ProfileField({ label, value, editable, onChange, multiline }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <TextInput
        value={value}
        editable={editable}
        onChangeText={onChange}
        multiline={multiline}
        style={[styles.input, !editable && { opacity: 0.7 }]}
      />
    </View>
  );
}

function ProfileReadOnly({ label, value }) {
  return (
    <View style={styles.field}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.readOnlyBox}>
        <Text style={styles.readOnlyText}>{value}</Text>
      </View>
    </View>
  );
}

/* ===== STYLES ===== */

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: '#0f0f14' },
  container: { padding: 16 },

  card: {
    backgroundColor: '#1c1c34',
    borderRadius: 20,
    padding: 22,
    marginBottom: 22,
  },

  avatar: {
    width: 110,
    height: 110,
    borderRadius: 55,
    alignSelf: 'center',
    borderWidth: 4,
    borderColor: '#6c63ff',
  },

  changePicBtn: { alignSelf: 'center', marginTop: 10 },
  changePicText: { color: '#6c63ff', fontWeight: 'bold' },

  editBtn: {
    backgroundColor: '#2a2a45',
    padding: 10,
    borderRadius: 12,
    marginTop: 14,
    alignItems: 'center',
  },

  editText: { color: '#ffe6a7', fontWeight: 'bold' },

  field: { marginTop: 14 },

  label: {
    color: '#b5b5b5',
    fontSize: 12,
    marginBottom: 6,
    fontWeight: '600',
  },

  input: {
    backgroundColor: '#12121c',
    borderRadius: 12,
    padding: 16,
    color: '#fff',
    fontSize: 15,
  },

  readOnlyBox: {
    backgroundColor: '#12121c',
    borderRadius: 12,
    padding: 16,
  },

  readOnlyText: {
    color: '#f5f5f5',
    fontSize: 15,
    fontWeight: '500',
  },

  sectionTitle: {
    color: '#ffe6a7',
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  passwordInput: {
    backgroundColor: '#0e0e16',
    borderRadius: 14,
    padding: 18,
    color: '#fff',
    fontSize: 15,
    marginBottom: 12,
  },

  saveBtn: {
    backgroundColor: '#6c63ff',
    padding: 14,
    borderRadius: 14,
    alignItems: 'center',
    marginTop: 16,
  },

  btnText: { color: '#fff', fontWeight: 'bold' },

  errorText: { color: '#ff6b6b', marginTop: 6 },

  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.6)',
    justifyContent: 'center',
    alignItems: 'center',
  },

  modalBox: {
    backgroundColor: '#1c1c34',
    padding: 20,
    borderRadius: 16,
    width: '80%',
  },

  modalTitle: {
    color: '#ffe6a7',
    fontSize: 18,
    fontWeight: 'bold',
  },

  modalText: { color: '#aaa', marginVertical: 10 },

  modalRow: { flexDirection: 'row', gap: 10 },

  cancelBtn: {
    flex: 1,
    backgroundColor: '#555',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },

  logoutBtn: {
    flex: 1,
    backgroundColor: '#ff6b6b',
    padding: 12,
    borderRadius: 12,
    alignItems: 'center',
  },
});
