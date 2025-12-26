import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PlaceholderScreen from './PlaceholderScreen';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'UserManagement'>;

const UserManagementScreen = ({ navigation }: Props) => {
  return (
    <PlaceholderScreen
      title="User Management"
      subtitle="Activate, deactivate, and review users."
      actions={[{ label: 'Back', onPress: () => navigation.goBack() }]}
    />
  );
};

export default UserManagementScreen;
