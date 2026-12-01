
import { useState } from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from 'react-native';

import { Link, router } from 'expo-router';

import { useAuth } from '@/context/AuthContext';

import AuthInput from '@/components/auth/AuthInput';

import styles from './auth.styles';

export default function LoginScreen() {
  const { login } = useAuth();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleLogin = async () => {
    if (!email.trim() || !password) {
      Alert.alert('Missing details', 'Please enter email and password.');
      return;
    }

    try {
      setLoading(true);

      await login(email, password);

      router.replace('/(tabs)');
    } catch (error: any) {
      Alert.alert(
        'Login failed',
        error.message || 'Invalid email or password.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.logo}>AquaPure</Text>

      <Text style={styles.heading}>Welcome Back</Text>

      <Text style={styles.subtitle}>
        Login to continue shopping.
      </Text>

      <AuthInput
        label="Email Address"
        placeholder="Enter your email"
        keyboardType="email-address"
        autoCapitalize="none"
        value={email}
        onChangeText={setEmail}
      />

      <AuthInput
        label="Password"
        placeholder="Enter your password"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleLogin}
        disabled={loading}
      >
        {loading ? (
          <ActivityIndicator color="#FFFFFF" />
        ) : (
          <Text style={styles.buttonText}>Login</Text>
        )}
      </TouchableOpacity>

      <View style={styles.footer}>
        <Text style={styles.footerText}>
          Don't have an account?{' '}
        </Text>

        <Link href="/signup" style={styles.link}>
          Sign up
        </Link>
      </View>
    </View>
  );
}
