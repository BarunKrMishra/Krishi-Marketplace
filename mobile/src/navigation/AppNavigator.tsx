import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import LoginScreen from '../screens/LoginScreen';
import OtpScreen from '../screens/OtpScreen';
import RoleSelectionScreen from '../screens/RoleSelectionScreen';
import FarmerDashboardScreen from '../screens/FarmerDashboardScreen';
import BuyerDashboardScreen from '../screens/BuyerDashboardScreen';
import ListingDetailScreen from '../screens/ListingDetailScreen';
import ChatScreen from '../screens/ChatScreen';
import SavedListingsScreen from '../screens/SavedListingsScreen';
import ProfileScreen from '../screens/ProfileScreen';
import AdminDashboardScreen from '../screens/AdminDashboardScreen';
import UserManagementScreen from '../screens/UserManagementScreen';

export type RootStackParamList = {
  Login: undefined;
  Otp: { phoneNumber: string };
  RoleSelection: { phoneNumber: string; otp: string };
  FarmerDashboard: undefined;
  BuyerDashboard: undefined;
  ListingDetail: { listingId?: string };
  Chat: { userId?: string };
  SavedListings: undefined;
  Profile: undefined;
  AdminDashboard: undefined;
  UserManagement: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

const AppNavigator = () => {
  return (
    <Stack.Navigator
      initialRouteName="Login"
      screenOptions={{
        headerStyle: { backgroundColor: '#f7f2ea' },
        headerTitleStyle: { fontWeight: '700' }
      }}
    >
      <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Krishi' }} />
      <Stack.Screen name="Otp" component={OtpScreen} options={{ title: 'Verify OTP' }} />
      <Stack.Screen
        name="RoleSelection"
        component={RoleSelectionScreen}
        options={{ title: 'Complete Profile' }}
      />
      <Stack.Screen
        name="FarmerDashboard"
        component={FarmerDashboardScreen}
        options={{ title: 'Farmer Dashboard' }}
      />
      <Stack.Screen
        name="BuyerDashboard"
        component={BuyerDashboardScreen}
        options={{ title: 'Buyer Dashboard' }}
      />
      <Stack.Screen
        name="ListingDetail"
        component={ListingDetailScreen}
        options={{ title: 'Listing Detail' }}
      />
      <Stack.Screen name="Chat" component={ChatScreen} options={{ title: 'Chat' }} />
      <Stack.Screen
        name="SavedListings"
        component={SavedListingsScreen}
        options={{ title: 'Saved Listings' }}
      />
      <Stack.Screen name="Profile" component={ProfileScreen} options={{ title: 'Profile' }} />
      <Stack.Screen
        name="AdminDashboard"
        component={AdminDashboardScreen}
        options={{ title: 'Admin Dashboard' }}
      />
      <Stack.Screen
        name="UserManagement"
        component={UserManagementScreen}
        options={{ title: 'User Management' }}
      />
    </Stack.Navigator>
  );
};

export default AppNavigator;
