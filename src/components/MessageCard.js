import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import RiskBadge from './RiskBadge';
import { scanMessage } from '../utils/scamDetector';

const MessageCard = ({ message, onPress }) => {
  const { riskLevel } = scanMessage(message.text);

  return (
    <TouchableOpacity style={styles.card} onPress={() => onPress(message)}>
      <View style={styles.header}>
        <Text style={styles.sender}>{message.sender}</Text>
        <Text style={styles.timestamp}>{message.timestamp}</Text>
      </View>
      <Text style={styles.preview} numberOfLines={2}>
        {message.text}
      </Text>
      <View style={styles.footer}>
        <RiskBadge riskLevel={riskLevel} />
      </View>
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
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  sender: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#333333',
  },
  timestamp: {
    fontSize: 12,
    color: '#888888',
  },
  preview: {
    fontSize: 15,
    color: '#555555',
    marginBottom: 12,
    lineHeight: 22,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'flex-start',
  },
});

export default MessageCard;
