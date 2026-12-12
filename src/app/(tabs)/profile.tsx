import React, { useState, useEffect } from 'react';
import {
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  StyleSheet,
  SafeAreaView,
} from 'react-native';
import { Redirect, useRouter } from 'expo-router';
import { useAuth } from '../context/AuthContext'


export default function ProfileScreen() {
  const router = useRouter();
  const { user, profile, loading, updateProfile, logout } = useAuth();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [contactNumber, setContactNumber] = useState('');
  const [address, setAddress] = useState('');
  const [cardHolder, setCardHolder] = useState('');
  const [cardLast4, setCardLast4] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (profile) {
      setName(profile.name);
      setEmail(profile.email);
      setContactNumber(profile.contact_number);
      setAddress(profile.address);
      setCardHolder(profile.card_holder || '');
      setCardLast4(profile.card_last4 || '');
      setCardExpiry(profile.card_expiry || '');
    }
  }, [profile]);

  if (loading) return null;

  // Only registered users have access to the profile screen
  if (!user || !profile) {
    return <Redirect href="/(auth)/login" />;
  }

  const handleSave = async () => {
    if (!name.trim() || !email.trim() || !contactNumber.trim() || !address.trim()) {
      Alert.alert('Missing Information', 'Please fill in your name, email, contact number, and address.');
      return;
    }

    setSaving(true);
    try {
      await updateProfile({
        name: name.trim(),
        email: email.trim(),
        contact_number: contactNumber.trim(),
        address: address.trim(),
        card_holder: cardHolder.trim(),
        card_last4: cardLast4.replace(/\s+/g, '').slice(-4),
        card_expiry: cardExpiry.trim(),
      });
      Alert.alert('Profile Updated', 'Your details have been saved.');
    } catch (err: any) {
      Alert.alert('Update Failed', err.message || 'Could not update profile.');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    router.replace('/(tabs)');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <ScrollView contentContainerStyle={styles.container}>
        <Text style={styles.title}>My Profile</Text>
        <Text style={styles.subtitle}>Manage your contact, delivery, and card details</Text>

        <Text style={styles.label}>Name</Text>
        <TextInput style={styles.input} value={name} onChangeText={setName} />

        <Text style={styles.label}>Email</Text>
        <TextInput
          style={styles.input}
          value={email}
          onChangeText={setEmail}
          autoCapitalize="none"
          keyboardType="email-address"
        />

        <Text style={styles.label}>Contact Number</Text>
        <TextInput
          style={styles.input}
          value={contactNumber}
          onChangeText={setContactNumber}
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Delivery Address</Text>
        <TextInput
          style={styles.input}
          value={address}
          onChangeText={setAddress}
          multiline
        />

        <Text style={styles.label}>Cardholder Name</Text>
        <TextInput style={styles.input} value={cardHolder} onChangeText={setCardHolder} />

        <Text style={styles.label}>Card Number (Last 4 Digits)</Text>
        <TextInput
          style={styles.input}
          value={cardLast4}
          onChangeText={setCardLast4}
          maxLength={4}
          keyboardType="numeric"
        />

        <Text style={styles.label}>Card Expiry (MM/YY)</Text>
        <TextInput
          style={styles.input}
          value={cardExpiry}
          onChangeText={setCardExpiry}
          maxLength={5}
        />

        <TouchableOpacity style={styles.saveBtn} onPress={handleSave} disabled={saving}>
          <Text style={styles.saveBtnText}>{saving ? 'Saving...' : 'Update Profile'}</Text>
        </TouchableOpacity>

        <TouchableOpacity style={styles.logoutBtn} onPress={handleLogout}>
          <Text style={styles.logoutBtnText}>Sign Out</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: { flex: 1, backgroundColor: '#fff' },
  container: { padding: 20, flexGrow: 1 },
  title: { fontSize: 24, fontWeight: 'bold', color: '#111' },
  subtitle: { fontSize: 13, color: '#666', marginBottom: 16, marginTop: 2 },
  label: { fontSize: 14, fontWeight: '600', marginTop: 12, marginBottom: 4, color: '#333' },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    borderRadius: 8,
    padding: 12,
    fontSize: 15,
    backgroundColor: '#fff',
  },
  saveBtn: {
    backgroundColor: '#111',
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 24,
  },
  saveBtnText: { color: '#fff', fontWeight: 'bold', fontSize: 16 },
  logoutBtn: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
    marginBottom: 30,
  },
  logoutBtnText: { color: '#dc2626', fontWeight: '600', fontSize: 15 },
});
