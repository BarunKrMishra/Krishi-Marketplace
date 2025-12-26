import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PlaceholderScreen from './PlaceholderScreen';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'SavedListings'>;

const SavedListingsScreen = ({ navigation }: Props) => {
  return (
    <PlaceholderScreen
      title="Saved Listings"
      subtitle="Review your saved crops and contact sellers."
      actions={[{ label: 'Back to Buyer', onPress: () => navigation.goBack() }]}
    />
  );
};

export default SavedListingsScreen;
