import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Alert } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Notifications from 'expo-notifications';
import { getData, storeData, STORAGE_KEYS } from '../utils/storage';
import MessageCard from '../components/MessageCard';

// Request notification permissions
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const mockPendingApprovals = [
  {
    id: '101',
    sender: 'Unknown',
    text: 'URGENT: Your bank account is frozen. Verify identity: http://verify-now-bank.xyz',
    timestamp: '10 mins ago',
  }
];

const GuardianScreen = () => {
  const [guardian, setGuardian] = useState(null);
  const [pendingMessages, setPendingMessages] = useState(mockPendingApprovals);

  useEffect(() => {
    loadGuardianDetails();
    setupNotifications();
  }, []);

  const loadGuardianDetails = async () => {
    const details = await getData(STORAGE_KEYS.GUARDIAN_DETAILS);
    if (details) {
      setGuardian(details);
    }
  };

  const setupNotifications = async () => {
    const { status } = await Notifications.requestPermissionsAsync();
    if (status !== 'granted') {
      console.log('Notification permissions not granted');
    }
  };

  const triggerAlert = async () => {
    await Notifications.scheduleNotificationAsync({
      content: {
        title: "⚠️ ScamShield Alert",
        body: `Senior user received a high-risk message. Tap to review.`,
        data: { data: 'goes here' },
      },
      trigger: { seconds: 1 },
    });
  };

  const handleApprove = (id) => {
    setPendingMessages(pendingMessages.filter(msg => msg.id !== id));
    Alert.alert("Approved", "Message marked as safe for the protected user.");
  };

  const handleBlock = (id) => {
    setPendingMessages(pendingMessages.filter(msg => msg.id !== id));
    Alert.alert("Blocked", "Message blocked and reported.");
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Family Link</Text>
      </View>

      <View style={styles.guardianCard}>
        <Text style={styles.cardTitle}>Your Guardian</Text>
        {guardian ? (
          <View>
            <Text style={styles.detailText}>Name: {guardian.name}</Text>
            <Text style={styles.detailText}>Phone: {guardian.phone}</Text>
          </View>
        ) : (
          <Text style={styles.detailText}>No Guardian Linked</Text>
        )}
      </View>

      <TouchableOpacity style={styles.simulateBtn} onPress={triggerAlert}>
        <Text style={styles.simulateBtnText}>🔔 Simulate Guardian Alert</Text>
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Pending Approvals</Text>
      <FlatList
        data={pendingMessages}
        keyExtractor={item => item.id}
        renderItem={({ item }) => (
          <View style={styles.approvalItem}>
            <MessageCard message={item} onPress={() => {}} />
            <View style={styles.actions}>
              <TouchableOpacity style={[styles.btn, styles.approveBtn]} onPress={() => handleApprove(item.id)}>
                <Text style={styles.btnText}>Approve</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.blockBtn]} onPress={() => handleBlock(item.id)}>
                <Text style={styles.btnText}>Block</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={
          <Text style={styles.emptyText}>No pending alerts for review.</Text>
        }
      />
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    padding: 16,
    backgroundColor: '#FFFFFF',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#333333',
  },
  guardianCard: {
    backgroundColor: '#FFFFFF',
    margin: 16,
    padding: 16,
    borderRadius: 12,
    borderLeftWidth: 4,
    borderLeftColor: '#1D9E75',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  cardTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 8,
  },
  detailText: {
    fontSize: 16,
    color: '#555555',
    marginBottom: 4,
  },
  simulateBtn: {
    backgroundColor: '#EF9F27',
    marginHorizontal: 16,
    marginBottom: 24,
    paddingVertical: 14,
    borderRadius: 12,
    alignItems: 'center',
  },
  simulateBtnText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333333',
    marginHorizontal: 16,
    marginBottom: 8,
  },
  approvalItem: {
    marginBottom: 16,
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    marginTop: -8,
  },
  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 4,
  },
  approveBtn: {
    backgroundColor: '#1D9E75',
  },
  blockBtn: {
    backgroundColor: '#E24B4A',
  },
  btnText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  emptyText: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 20,
    fontSize: 15,
  },
});

export default GuardianScreen;
