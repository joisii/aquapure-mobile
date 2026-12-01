
import {
  TextInput,
  View,
  Text,
  TextInputProps,
} from 'react-native';

import styles from './AuthInput.styles';

type AuthInputProps = TextInputProps & {
  label: string;
};

export default function AuthInput({
  label,
  ...inputProps
}: AuthInputProps) {
  return (
    <View style={styles.container}>
      <Text style={styles.label}>{label}</Text>

      <TextInput
        style={styles.input}
        placeholderTextColor="#999"
        {...inputProps}
      />
    </View>
  );
}
