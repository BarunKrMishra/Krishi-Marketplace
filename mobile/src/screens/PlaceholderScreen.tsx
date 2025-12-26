import React from 'react';
import { View, Text, StyleSheet, Button } from 'react-native';
import ScreenContainer from '../components/ScreenContainer';

type Action = {
  label: string;
  onPress: () => void;
};

type Props = {
  title: string;
  subtitle: string;
  actions?: Action[];
};

const PlaceholderScreen = ({ title, subtitle, actions = [] }: Props) => {
  return (
    <ScreenContainer>
      <View style={styles.header}>
        <Text style={styles.title}>{title}</Text>
        <Text style={styles.subtitle}>{subtitle}</Text>
      </View>
      {actions.length > 0 ? (
        <View style={styles.actions}>
          {actions.map((action, index) => (
            <View key={index} style={styles.action}>
              <Button title={action.label} onPress={action.onPress} />
            </View>
          ))}
        </View>
      ) : null}
    </ScreenContainer>
  );
};

const styles = StyleSheet.create({
  header: {
    marginBottom: 18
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
  actions: {
    marginTop: 20
  },
  action: {
    marginBottom: 12
  }
});

export default PlaceholderScreen;
