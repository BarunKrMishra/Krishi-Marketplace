import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, Button, Pressable } from 'react-native';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import ScreenContainer from '../components/ScreenContainer';
import { apiRequest } from '../services/api';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'RoleSelection'>;

type VerifyResponse = {
  success: boolean;
  data?: {
    user?: {
      role?: string;
    };
  };
  message?: string;
};

const RoleSelectionScreen = ({ navigation, route }: Props) => {
  const { phoneNumber, otp } = route.params;
  const [name, setName] = useState('');
  const [role, setRole] = useState<'farmer' | 'buyer'>('farmer');
  const [stateName, setStateName] = useState('');
  const [district, setDistrict] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleComplete = async () => {
    setError('');
    if (!name.trim()) {
      setError('Name is required.');
      return;
    }

    setLoading(true);
    try {
      const response = await apiRequest<VerifyResponse>('/auth/verify-otp', {
        method: 'POST',
        body: {
          phone_number: phoneNumber,
          otp_code: otp,
          name,
          role,
          location_state: stateName,
          location_district: district
        }
      });

      if (!response.success) {
        setError(response.message || 'Registration failed');
        return;
      }

      if (response.data?.user?.role === 'farmer') {
        navigation.navigate('FarmerDashboard');
      } else {
        navigation.navigate('BuyerDashboard');
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Registration failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>Complete Profile</Text>
        <Text style={styles.subtitle}>Tell us a bit about you.</Text>
      </View>

      <View style={styles.roleRow}>
        <Pressable
          onPress={() => setRole('farmer')}
          style={[styles.roleCard, role === 'farmer' && styles.roleCardActive]}
        >
          <Text style={styles.roleTitle}>Farmer</Text>
          <Text style={styles.roleSubtitle}>Sell produce</Text>
        </Pressable>
        <Pressable
          onPress={() => setRole('buyer')}
          style={[styles.roleCard, role === 'buyer' && styles.roleCardActive]}
        >
          <Text style={styles.roleTitle}>Buyer</Text>
          <Text style={styles.roleSubtitle}>Buy crops</Text>
        </Pressable>
      </View>

      <TextInput
        placeholder="Full name"
        value={name}
        onChangeText={setName}
        style={styles.input}
      />
      <TextInput
        placeholder="State"
        value={stateName}
        onChangeText={setStateName}
        style={styles.input}
      />
      <TextInput
        placeholder="District"
        value={district}
        onChangeText={setDistrict}
        style={styles.input}
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.button}>
        <Button title={loading ? 'Saving...' : 'Finish'} onPress={handleComplete} disabled={loading} />
      </View>
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 20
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
  roleRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 18
  },
  roleCard: {
    flex: 1,
    padding: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#d8d1c6',
    backgroundColor: '#fff'
  },
  roleCardActive: {
    borderColor: '#2f7d38',
    backgroundColor: '#eef6ef'
  },
  roleTitle: {
    fontWeight: '700',
    color: '#1c1b17'
  },
  roleSubtitle: {
    marginTop: 4,
    color: '#5b574f'
  },
  input: {
    borderWidth: 1,
    borderColor: '#c9c1b6',
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    backgroundColor: '#fff',
    marginBottom: 12
  },
  button: {
    marginTop: 8
  },
  error: {
    marginTop: 4,
    color: '#c0392b'
  }
});

export default RoleSelectionScreen;
