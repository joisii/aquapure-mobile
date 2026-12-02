
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import { router } from 'expo-router';

import { useAuth } from '@/context/AuthContext';
import { applyForDealer } from '@/services/dealer.service';

export default function DealerApplicationScreen() {
  const { user } = useAuth();

  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [loading, setLoading] = useState(false);

  const submitApplication = async () => {
    if (!user) {
      Alert.alert('Login required', 'Please login first.');
      return;
    }

    if (!businessName.trim() || !phone.trim()) {
      Alert.alert('Missing details', 'Please fill in all fields.');
      return;
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      Alert.alert('Invalid phone', 'Enter a valid 10-digit phone number.');
      return;
    }

    try {
      setLoading(true);

      await applyForDealer(
        user.uid,
        user.displayName || 'Dealer Applicant',
        user.email || '',
        businessName.trim(),
        phone.trim()
      );

      Alert.alert(
        'Application submitted',
        'Your Dealer application is waiting for Admin approval.',
        [{ text: 'OK', onPress: () => router.back() }]
      );
    } catch (error: any) {
      Alert.alert(
        'Application failed',
        error.message || 'Something went wrong.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScrollView contentContainerStyle={{ padding: 24 }}>
      <Text style={{ fontSize: 26, fontWeight: 'bold', marginBottom: 10 }}>
        Become a Dealer
      </Text>

      <Text style={{ color: '#666', marginBottom: 25 }}>
        Apply for a Dealer account to access wholesale product prices
        and bulk ordering.
      </Text>

      <Text style={{ fontWeight: '600', marginBottom: 8 }}>
        Business Name
      </Text>

      <TextInput
        value={businessName}
        onChangeText={setBusinessName}
        placeholder="Enter your business name"
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          padding: 14,
          marginBottom: 20,
        }}
      />

      <Text style={{ fontWeight: '600', marginBottom: 8 }}>
        Contact Number
      </Text>

      <TextInput
        value={phone}
        onChangeText={setPhone}
        placeholder="10-digit mobile number"
        keyboardType="phone-pad"
        maxLength={10}
        style={{
          borderWidth: 1,
          borderColor: '#ccc',
          borderRadius: 8,
          padding: 14,
          marginBottom: 25,
        }}
      />

      <TouchableOpacity
        onPress={submitApplication}
        disabled={loading}
        style={{
          backgroundColor: '#087E8B',
          padding: 16,
          borderRadius: 8,
          alignItems: 'center',
        }}
      >
        {loading ? (
          <ActivityIndicator color="#fff" />
        ) : (
          <Text style={{ color: '#fff', fontWeight: 'bold' }}>
            Submit Dealer Application
          </Text>
        )}
      </TouchableOpacity>
    </ScrollView>
  );
}
