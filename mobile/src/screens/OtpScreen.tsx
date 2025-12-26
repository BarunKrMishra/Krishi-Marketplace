import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ScreenContainer from '../components/ScreenContainer';
import { apiRequest } from '../services/api';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Otp'>;

type VerifyResponse = {
  success: boolean;
  requiresRegistration?: boolean;
  data?: {
    user?: {
      role?: string;
    };
  };
  message?: string;
};

const OtpScreen = ({ navigation, route }: Props) => {
  const { phoneNumber } = route.params;
  const [otp, setOtp] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleVerify = async () => {
    setError('');
    if (otp.length !== 6) {
      setError('Enter the 6-digit OTP.');
      return;
    }

    setLoading(true);
    try {
      const response = await apiRequest<VerifyResponse>('/auth/verify-otp', {
        method: 'POST',
        body: { phone_number: phoneNumber, otp_code: otp }
      });

      if (response.requiresRegistration || !response.data?.user?.role) {
        navigation.navigate('RoleSelection', { phoneNumber, otp });
        return;
      }

      if (response.data?.user?.role === 'farmer') {
        navigation.navigate('FarmerDashboard');
      } else if (response.data?.user?.role === 'buyer') {
        navigation.navigate('BuyerDashboard');
      } else {
        navigation.navigate('AdminDashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'OTP verification failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Verify OTP</Text>
        <Text style={styles.subtitle}>Sent to {phoneNumber}</Text>
      </View>

      <TextInput
        placeholder="Enter OTP"
        keyboardType="number-pad"
        value={otp}
        onChangeText={(value) => setOtp(value.replace(/\D/g, ''))}
        maxLength={6}
        style={styles.input}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.button}>
        <Button title={loading ? 'Verifying...' : 'Verify OTP'} onPress={handleVerify} disabled={loading} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 24
  },
  title: {
    fontSize: 24,
    fontWeight: '700',
    color: '#1c1b17'
  },
  subtitle: {
    fontSize: 15,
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

export default OtpScreen;
