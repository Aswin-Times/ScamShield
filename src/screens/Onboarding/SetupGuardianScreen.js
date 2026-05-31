import React, { useState } from 'react';
import { View, Text, TextInput, StyleSheet, TouchableOpacity } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { storeData, STORAGE_KEYS } from '../../utils/storage';

const SetupGuardianScreen = ({ navigation }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');

  const finishSetup = async () => {
    if (name && phone) {
      await storeData(STORAGE_KEYS.GUARDIAN_DETAILS, { name, phone });
    }
    await storeData(STORAGE_KEYS.ONBOARDING_COMPLETE, true);
    navigation.replace('MainTabs');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Text style={styles.title}>Setup Guardian</Text>
      <Text style={styles.subtitle}>
        Enter the details of a trusted family member who will help monitor your alerts.
      </Text>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Guardian's Name</Text>
        <TextInput 
          style={styles.input}
          placeholder="e.g. John Doe"
          value={name}
          onChangeText={setName}
        />
      </View>

      <View style={styles.inputContainer}>
        <Text style={styles.label}>Guardian's Phone Number</Text>
        <TextInput 
          style={styles.input}
          placeholder="e.g. +1 234 567 8900"
          keyboardType="phone-pad"
          value={phone}
          onChangeText={setPhone}
        />
      </View>

      <TouchableOpacity style={styles.button} onPress={finishSetup}>
        <Text style={styles.buttonText}>Finish Setup</Text>
      </TouchableOpacity>
      
      <TouchableOpacity style={styles.skipButton} onPress={finishSetup}>
        <Text style={styles.skipButtonText}>Skip for now</Text>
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
  },
  subtitle: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 32,
    lineHeight: 22,
  },
  inputContainer: {
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  input: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    minHeight: 48,
  },
  button: {
    backgroundColor: '#1D9E75',
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 12,
    minHeight: 48,
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  skipButton: {
    marginTop: 16,
    alignItems: 'center',
    paddingVertical: 12,
  },
  skipButtonText: {
    color: '#888888',
    fontSize: 16,
  },
});

export default SetupGuardianScreen;
