
import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useRouter } from 'expo-router';

import { useAuth } from '@/context/AuthContext';
import { createServiceBooking } from '@/services/serviceBooking.service';
import { styles } from '@/components/ServiceBooking.styles';

const serviceTypes = ['Repair', 'Maintenance', 'Installation'];

export default function ServiceBookingScreen() {
  const router = useRouter();
  const { user } = useAuth();

  const [serviceType, setServiceType] = useState('Repair');
  const [phone, setPhone] = useState('');
  const [productModel, setProductModel] = useState('');
  const [address, setAddress] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [description, setDescription] = useState('');
  const [saving, setSaving] = useState(false);

  const handleSubmit = async () => {
    if (!user) {
      Alert.alert('Login required', 'Please login to book a service.');
      return;
    }

    if (
      !phone.trim() ||
      !productModel.trim() ||
      !address.trim() ||
      !preferredDate.trim() ||
      !description.trim()
    ) {
      Alert.alert('Missing details', 'Please complete all fields.');
      return;
    }

    // Expected format: YYYY-MM-DD
    if (!/^\d{4}-\d{2}-\d{2}$/.test(preferredDate.trim())) {
      Alert.alert(
        'Invalid date',
        'Enter the preferred date in YYYY-MM-DD format.'
      );
      return;
    }

    // Validate the actual calendar date without timezone conversion
    const [year, month, day] = preferredDate.split('-').map(Number);

    const parsedDate = new Date(year, month - 1, day);

    if (
      parsedDate.getFullYear() !== year ||
      parsedDate.getMonth() !== month - 1 ||
      parsedDate.getDate() !== day
    ) {
      Alert.alert(
        'Invalid date',
        'Please enter a valid calendar date.'
      );
      return;
    }

    try {
      setSaving(true);

      await createServiceBooking({
        customerId: user.uid,
        customerName: user.displayName || 'AquaPure Customer',
        customerEmail: user.email || '',
        phone: phone.trim(),
        serviceType,
        productModel: productModel.trim(),
        address: address.trim(),
        preferredDate: preferredDate.trim(),
        description: description.trim(),
        status: 'pending',
      });

      Alert.alert(
        'Request submitted',
        'Your service request has been submitted successfully.',
        [
          {
            text: 'View my requests',
            onPress: () => router.replace('/my-services'),
          },
        ]
      );
    } catch (error) {
      console.error('Service booking error:', error);

      Alert.alert(
        'Booking failed',
        'Unable to submit your request. Please try again.'
      );
    } finally {
      setSaving(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={() => router.back()}>
          <Text style={styles.backButton}>‹</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>Book a Service</Text>

        <View style={{ width: 30 }} />
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        <Text style={styles.heading}>How can we help?</Text>

        <Text style={styles.subtitle}>
          Submit your request and our service team will contact you.
        </Text>

        <Text style={styles.label}>Service Type</Text>

        <View style={styles.typeRow}>
          {serviceTypes.map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                serviceType === type && styles.typeButtonActive,
              ]}
              onPress={() => setServiceType(type)}
            >
              <Text
                style={[
                  styles.typeText,
                  serviceType === type && styles.typeTextActive,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.label}>Phone Number</Text>

        <TextInput
          style={styles.input}
          value={phone}
          onChangeText={setPhone}
          placeholder="Enter your contact number"
          keyboardType="phone-pad"
        />

        <Text style={styles.label}>Product / Model</Text>

        <TextInput
          style={styles.input}
          value={productModel}
          onChangeText={setProductModel}
          placeholder="Example: AquaPure RO Water Purifier"
        />

        <Text style={styles.label}>Service Address</Text>

        <TextInput
          style={[styles.input, styles.multiline]}
          value={address}
          onChangeText={setAddress}
          placeholder="Enter the complete service address"
          multiline
        />

        <Text style={styles.label}>Preferred Service Date</Text>

        <TextInput
          style={styles.input}
          value={preferredDate}
          onChangeText={setPreferredDate}
          placeholder="YYYY-MM-DD"
          keyboardType="numbers-and-punctuation"
        />

        <Text style={styles.label}>Describe the Problem</Text>

        <TextInput
          style={[styles.input, styles.descriptionInput]}
          value={description}
          onChangeText={setDescription}
          placeholder="Tell us what service you need..."
          multiline
          textAlignVertical="top"
        />

        <TouchableOpacity
          style={[styles.submitButton, saving && styles.disabledButton]}
          onPress={handleSubmit}
          disabled={saving}
        >
          {saving ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.submitText}>
              Submit Service Request
            </Text>
          )}
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}