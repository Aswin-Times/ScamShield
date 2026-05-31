import React, { useState } from 'react';
import { View, Text, StyleSheet, FlatList, Modal, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import MessageCard from '../../components/MessageCard';
import { mockMessages } from '../../utils/mockData';
import { scanMessage, extractLinks } from '../../utils/scamDetector';

const HomeScreen = () => {
  const [messages, setMessages] = useState(mockMessages);
  const [selectedMessage, setSelectedMessage] = useState(null);

  const scanSummary = messages.reduce(
    (acc, msg) => {
      const { riskLevel } = scanMessage(msg.text);
      if (riskLevel === 'high') acc.highRisk++;
      return acc;
    },
    { total: messages.length, highRisk: 0 }
  );

  const renderMessageModal = () => {
    if (!selectedMessage) return null;

    const { matchedKeywords, riskLevel, explanation } = scanMessage(selectedMessage.text);
    const links = extractLinks(selectedMessage.text);

    return (
      <Modal visible={!!selectedMessage} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <ScrollView>
              <Text style={styles.modalTitle}>Message Details</Text>
              
              <View style={styles.modalSection}>
                <Text style={styles.label}>Sender:</Text>
                <Text style={styles.value}>{selectedMessage.sender}</Text>
              </View>

              <View style={styles.modalSection}>
                <Text style={styles.label}>Message:</Text>
                <Text style={styles.messageText}>{selectedMessage.text}</Text>
              </View>

              <View style={styles.modalSection}>
                <Text style={styles.label}>Risk Assessment:</Text>
                <Text style={styles.value}>{explanation}</Text>
              </View>

              {matchedKeywords.length > 0 && (
                <View style={styles.modalSection}>
                  <Text style={styles.label}>Flagged Keywords:</Text>
                  <View style={styles.keywordContainer}>
                    {matchedKeywords.map((kw, i) => (
                      <View key={i} style={styles.keywordBadge}>
                        <Text style={styles.keywordText}>{kw}</Text>
                      </View>
                    ))}
                  </View>
                </View>
              )}

              {links.length > 0 && (
                <View style={styles.modalSection}>
                  <Text style={styles.label}>Extracted Links:</Text>
                  {links.map((link, i) => (
                    <Text key={i} style={styles.linkText}>{link}</Text>
                  ))}
                </View>
              )}
            </ScrollView>

            <View style={styles.actionButtons}>
              <TouchableOpacity 
                style={[styles.button, styles.safeButton]} 
                onPress={() => setSelectedMessage(null)}
              >
                <Text style={styles.buttonText}>✓ Mark Safe</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.button, styles.blockButton]} 
                onPress={() => {
                  setMessages(messages.filter(m => m.id !== selectedMessage.id));
                  setSelectedMessage(null);
                }}
              >
                <Text style={styles.buttonText}>🚫 Block & Report</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    );
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.summaryBar}>
        <View style={styles.summaryBox}>
          <Text style={styles.summaryValue}>{scanSummary.total}</Text>
          <Text style={styles.summaryLabel}>Scans Today</Text>
        </View>
        <View style={styles.summaryBox}>
          <Text style={[styles.summaryValue, { color: '#E24B4A' }]}>{scanSummary.highRisk}</Text>
          <Text style={styles.summaryLabel}>High Risk</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Intercepted Messages</Text>

      <FlatList
        data={messages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <MessageCard message={item} onPress={setSelectedMessage} />
        )}
        contentContainerStyle={{ paddingBottom: 20 }}
      />

      {renderMessageModal()}
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  summaryBar: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    justifyContent: 'space-around',
  },
  summaryBox: {
    alignItems: 'center',
  },
  summaryValue: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#1D9E75',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#888888',
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    margin: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'flex-end',
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    padding: 24,
    maxHeight: '80%',
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 20,
  },
  modalSection: {
    marginBottom: 16,
  },
  label: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#555555',
    marginBottom: 4,
  },
  value: {
    fontSize: 16,
    color: '#333333',
  },
  messageText: {
    fontSize: 16,
    color: '#333333',
    lineHeight: 24,
    backgroundColor: '#F8F9FA',
    padding: 12,
    borderRadius: 8,
  },
  keywordContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  keywordBadge: {
    backgroundColor: '#FFE5E5',
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 8,
    marginRight: 8,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: '#E24B4A',
  },
  keywordText: {
    color: '#E24B4A',
    fontSize: 14,
    fontWeight: 'bold',
  },
  linkText: {
    fontSize: 15,
    color: '#0066CC',
    textDecorationLine: 'underline',
    marginBottom: 4,
  },
  actionButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
  },
  button: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  safeButton: {
    backgroundColor: '#1D9E75',
  },
  blockButton: {
    backgroundColor: '#E24B4A',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});

export default HomeScreen;
