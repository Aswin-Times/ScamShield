import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { storeData, STORAGE_KEYS } from '../../utils/storage';

const RoleScreen = ({ navigation }) => {

  const handleRoleSelection = async (role) => {
    await storeData(STORAGE_KEYS.USER_ROLE, role);
    if (role === 'senior') {
      navigation.navigate('SetupGuardian');
    } else {
      await storeData(STORAGE_KEYS.ONBOARDING_COMPLETE, true);
      navigation.replace('MainTabs');
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Choose Your Role</Text>
      <Text style={styles.subtitle}>Select how you will use this app.</Text>

      <TouchableOpacity 
        style={styles.card} 
        onPress={() => handleRoleSelection('senior')}
      >
        <Text style={styles.cardTitle}>👴 I want to be protected (Senior)</Text>
        <Text style={styles.cardDesc}>
          I want the app to scan my messages and I will link a family member to help me.
        </Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.card} 
        onPress={() => handleRoleSelection('guardian')}
      >
        <Text style={styles.cardTitle}>🛡️ I will protect a family member (Guardian)</Text>
        <Text style={styles.cardDesc}>
          I want to monitor alerts and approve/block suspicious messages for someone else.
        </Text>
      </TouchableOpacity>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
    padding: 24,
    justifyContent: 'center',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 32,
    textAlign: 'center',
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 24,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 3,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1D9E75',
    marginBottom: 8,
  },
  cardDesc: {
    fontSize: 15,
    color: '#555555',
    lineHeight: 22,
  },
});

export default RoleScreen;
