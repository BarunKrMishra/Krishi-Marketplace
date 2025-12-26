import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PlaceholderScreen from './PlaceholderScreen';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Profile'>;

const ProfileScreen = ({ navigation }: Props) => {
  return (
    <PlaceholderScreen
      title="Profile"
      subtitle="Update your personal and location details."
      actions={[{ label: 'Back', onPress: () => navigation.goBack() }]}
    />
  );
};

export default ProfileScreen;
