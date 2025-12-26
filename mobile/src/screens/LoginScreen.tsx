import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ScreenContainer from '../components/ScreenContainer';
import { apiRequest } from '../services/api';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Login'>;

const LoginScreen = ({ navigation }: Props) => {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleSendOtp = async () => {
    setError('');
    if (phoneNumber.length !== 10) {
      setError('Enter a valid 10-digit phone number.');
      return;
    }

    setLoading(true);
    try {
      await apiRequest('/auth/send-otp', {
        method: 'POST',
        body: { phone_number: phoneNumber }
      });
      navigation.navigate('Otp', { phoneNumber });
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to send OTP');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Krishi Mobile</Text>
        <Text style={styles.subtitle}>Login with OTP</Text>
      </View>

      <TextInput
        placeholder="Phone number"
        keyboardType="number-pad"
        value={phoneNumber}
        onChangeText={(value) => setPhoneNumber(value.replace(/\D/g, ''))}
        maxLength={10}
        style={styles.input}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.button}>
        <Button title={loading ? 'Sending...' : 'Send OTP'} onPress={handleSendOtp} disabled={loading} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 24
  },
  title: {
    fontSize: 28,
    fontWeight: '700',
    color: '#1c1b17'
  },
  subtitle: {
    fontSize: 16,
    color: '#5b574f',
    marginTop: 4
  },
  input: {
    borderWidth: 1,
    borderColor: '#c9c1b6',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#fff'
  },
  button: {
    marginTop: 16
  },
  error: {
    marginTop: 8,
    color: '#c0392b'
  }
});

export default LoginScreen;
