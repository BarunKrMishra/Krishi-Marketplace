import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PlaceholderScreen from './PlaceholderScreen';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'AdminDashboard'>;

const AdminDashboardScreen = ({ navigation }: Props) => {
  return (
    <PlaceholderScreen
      title="Admin Dashboard"
      subtitle="Approve listings and review reports."
      actions={[{ label: 'User Management', onPress: () => navigation.navigate('UserManagement') }]}
    />
  );
};

export default AdminDashboardScreen;
