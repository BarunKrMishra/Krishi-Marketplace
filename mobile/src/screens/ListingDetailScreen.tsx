import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PlaceholderScreen from './PlaceholderScreen';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'ListingDetail'>;

const ListingDetailScreen = ({ navigation }: Props) => {
  return (
    <PlaceholderScreen
      title="Listing Detail"
      subtitle="Listing info, price, and contact options."
      actions={[
        { label: 'Chat with Farmer', onPress: () => navigation.navigate('Chat', {}) },
        { label: 'Back to Buyer', onPress: () => navigation.navigate('BuyerDashboard') }
      ]}
    />
  );
};

export default ListingDetailScreen;
