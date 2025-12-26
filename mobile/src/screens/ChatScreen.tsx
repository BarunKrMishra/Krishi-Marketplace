import React from 'react';
import { NativeStackScreenProps } from '@react-navigation/native-stack';
import PlaceholderScreen from './PlaceholderScreen';
import { RootStackParamList } from '../navigation/AppNavigator';

type Props = NativeStackScreenProps<RootStackParamList, 'Chat'>;

const ChatScreen = ({ navigation }: Props) => {
  return (
    <PlaceholderScreen
      title="Chat"
      subtitle="Message buyers and farmers in real time."
      actions={[{ label: 'Back', onPress: () => navigation.goBack() }]}
    />
  );
};

export default ChatScreen;
