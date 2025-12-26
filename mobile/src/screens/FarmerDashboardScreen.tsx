import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PlaceholderScreen from './PlaceholderScreen';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'FarmerDashboard'>;

const FarmerDashboardScreen = ({ navigation }: Props) => {
  return (
    <PlaceholderScreen
      title="Farmer Dashboard"
      subtitle="Manage listings, messages, and sales."
      actions={[
        { label: 'Open Chat', onPress: () => navigation.navigate('Chat', {}) },
        { label: 'View Listing', onPress: () => navigation.navigate('ListingDetail', {}) },
        { label: 'Profile', onPress: () => navigation.navigate('Profile') }
      ]}
    />
  );
};

export default FarmerDashboardScreen;
