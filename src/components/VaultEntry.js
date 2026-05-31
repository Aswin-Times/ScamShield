import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity, Linking } from 'react-native';

const VaultEntry = ({ type, data }) => {
  const isContact = type === 'contact';

  const handlePress = () => {
    if (isContact && data.phone) {
      Linking.openURL(`tel:${data.phone}`);
    }
  };

  return (
    <TouchableOpacity style={styles.card} onPress={handlePress} disabled={!isContact}>
      <View style={styles.header}>
        <Text style={styles.title}>{isContact ? data.name : data.provider}</Text>
      </View>
      {isContact ? (
        <View>
          <Text style={styles.detail}>📞 {data.phone}</Text>
          <Text style={styles.detail}>🌐 {data.website}</Text>
        </View>
      ) : (
        <View>
          <Text style={styles.detail}>Account: {data.accountNumber}</Text>
          <Text style={styles.detail}>Amount: ${data.amount}</Text>
          <Text style={styles.detail}>Due: {data.dueDate}</Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginVertical: 8,
    marginHorizontal: 16,
    borderLeftWidth: 4,
    borderLeftColor: '#1D9E75',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    marginBottom: 8,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
  },
  detail: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 4,
  },
});

export default VaultEntry;
