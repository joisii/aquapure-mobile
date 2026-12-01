import {
  View,
  Text,
  TextInput,
} from 'react-native';

import { styles } from './DeliveryForm.styles';

import type { DeliveryDetails } from '@/types/order';

type DeliveryFormProps = {
  details: DeliveryDetails;
  onChange: (details: DeliveryDetails) => void;
};

export default function DeliveryForm({
  details,
  onChange,
}: DeliveryFormProps) {

  const handleChange = (
    field: keyof DeliveryDetails,
    value: string
  ) => {
    onChange({
      ...details,
      [field]: value,
    });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        Delivery Information
      </Text>

      <Text style={styles.label}>
        Full Name
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your full name"
        value={details.name}
        onChangeText={(value) => handleChange('name', value)}
      />

      <Text style={styles.label}>
        Phone Number
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your phone number"
        keyboardType="phone-pad"
        maxLength={10}
        value={details.phone}
        onChangeText={(value) => handleChange('phone', value)}
      />

      <Text style={styles.label}>
        Delivery Address
      </Text>

      <TextInput
        style={[styles.input, styles.addressInput]}
        placeholder="Enter your complete delivery address"
        multiline
        numberOfLines={4}
        textAlignVertical="top"
        value={details.address}
        onChangeText={(value) => handleChange('address', value)}
      />
    </View>
  );
}