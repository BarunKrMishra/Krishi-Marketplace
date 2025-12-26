import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PlaceholderScreen from './PlaceholderScreen';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'BuyerDashboard'>;

const BuyerDashboardScreen = ({ navigation }: Props) => {
  return (
    <PlaceholderScreen
      title="Buyer Dashboard"
      subtitle="Browse listings and contact farmers."
      actions={[
        { label: 'View Listing', onPress: () => navigation.navigate('ListingDetail', {}) },
        { label: 'Saved Listings', onPress: () => navigation.navigate('SavedListings') },
        { label: 'Open Chat', onPress: () => navigation.navigate('Chat', {}) },
        { label: 'Profile', onPress: () => navigation.navigate('Profile') }
      ]}
    />
  );
};

export default BuyerDashboardScreen;
