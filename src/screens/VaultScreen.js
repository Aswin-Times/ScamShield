import React, { useState, useEffect } from 'react';
import { View, Text, StyleSheet, FlatList, TouchableOpacity, Modal, TextInput } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import VaultEntry from '../components/VaultEntry';
import { getData, storeData, STORAGE_KEYS, initializeVault } from '../utils/storage';

const VaultScreen = () => {
  const [contacts, setContacts] = useState([]);
  const [bills, setBills] = useState([]);
  const [activeTab, setActiveTab] = useState('contacts');
  const [isModalVisible, setModalVisible] = useState(false);
  const [newBill, setNewBill] = useState({ provider: '', accountNumber: '', dueDate: '', amount: '' });

  useEffect(() => {
    loadVaultData();
  }, []);

  const loadVaultData = async () => {
    await initializeVault();
    const loadedContacts = await getData(STORAGE_KEYS.VAULT_CONTACTS);
    const loadedBills = await getData(STORAGE_KEYS.VAULT_BILLS);
    setContacts(loadedContacts || []);
    setBills(loadedBills || []);
  };

  const handleAddBill = async () => {
    if (newBill.provider && newBill.accountNumber) {
      const updatedBills = [...bills, { id: Date.now().toString(), ...newBill }];
      await storeData(STORAGE_KEYS.VAULT_BILLS, updatedBills);
      setBills(updatedBills);
      setModalVisible(false);
      setNewBill({ provider: '', accountNumber: '', dueDate: '', amount: '' });
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.headerIcon}>🔒</Text>
        <Text style={styles.headerTitle}>The Vault</Text>
      </View>

      <View style={styles.warningBanner}>
        <Text style={styles.warningText}>
          ⚠️ These contacts are verified. Never share OTPs, even with callers claiming to be from these organizations.
        </Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'contacts' && styles.activeTab]} 
          onPress={() => setActiveTab('contacts')}
        >
          <Text style={[styles.tabText, activeTab === 'contacts' && styles.activeTabText]}>Official Contacts</Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'bills' && styles.activeTab]} 
          onPress={() => setActiveTab('bills')}
        >
          <Text style={[styles.tabText, activeTab === 'bills' && styles.activeTabText]}>My Bills</Text>
        </TouchableOpacity>
      </View>

      {activeTab === 'contacts' ? (
        <FlatList
          data={contacts}
          keyExtractor={item => item.id}
          renderItem={({ item }) => <VaultEntry type="contact" data={item} />}
          contentContainerStyle={{ paddingBottom: 20 }}
        />
      ) : (
        <View style={{ flex: 1 }}>
          <FlatList
            data={bills}
            keyExtractor={item => item.id}
            renderItem={({ item }) => <VaultEntry type="bill" data={item} />}
            contentContainerStyle={{ paddingBottom: 80 }}
            ListEmptyComponent={
              <Text style={styles.emptyText}>No bills added yet.</Text>
            }
          />
          <TouchableOpacity 
            style={styles.addButton} 
            onPress={() => setModalVisible(true)}
          >
            <Text style={styles.addButtonText}>+ Add Bill</Text>
          </TouchableOpacity>
        </View>
      )}

      <Modal visible={isModalVisible} animationType="slide" transparent={true}>
        <View style={styles.modalOverlay}>
          <View style={styles.modalContent}>
            <Text style={styles.modalTitle}>Add New Bill</Text>
            <TextInput 
              style={styles.input} 
              placeholder="Provider Name (e.g. Electric Co)" 
              value={newBill.provider}
              onChangeText={(text) => setNewBill({...newBill, provider: text})}
            />
            <TextInput 
              style={styles.input} 
              placeholder="Account Number" 
              value={newBill.accountNumber}
              onChangeText={(text) => setNewBill({...newBill, accountNumber: text})}
            />
            <TextInput 
              style={styles.input} 
              placeholder="Due Date (e.g. 15th of month)" 
              value={newBill.dueDate}
              onChangeText={(text) => setNewBill({...newBill, dueDate: text})}
            />
            <TextInput 
              style={styles.input} 
              placeholder="Average Amount ($)" 
              keyboardType="numeric"
              value={newBill.amount}
              onChangeText={(text) => setNewBill({...newBill, amount: text})}
            />
            
            <View style={styles.modalButtons}>
              <TouchableOpacity style={[styles.btn, styles.cancelBtn]} onPress={() => setModalVisible(false)}>
                <Text style={styles.btnText}>Cancel</Text>
              </TouchableOpacity>
              <TouchableOpacity style={[styles.btn, styles.saveBtn]} onPress={handleAddBill}>
                <Text style={styles.btnText}>Save</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F8F9FA',
  },
  header: {
    alignItems: 'center',
    paddingVertical: 20,
    backgroundColor: '#1D9E75',
  },
  headerIcon: {
    fontSize: 48,
  },
  headerTitle: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#FFFFFF',
    marginTop: 8,
  },
  warningBanner: {
    backgroundColor: '#FFF3CD',
    padding: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#FFEEBA',
  },
  warningText: {
    color: '#856404',
    fontSize: 14,
    lineHeight: 20,
    textAlign: 'center',
    fontWeight: 'bold',
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    marginBottom: 8,
  },
  tab: {
    flex: 1,
    paddingVertical: 16,
    alignItems: 'center',
    borderBottomWidth: 3,
    borderBottomColor: 'transparent',
  },
  activeTab: {
    borderBottomColor: '#1D9E75',
  },
  tabText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#888888',
  },
  activeTabText: {
    color: '#1D9E75',
  },
  emptyText: {
    textAlign: 'center',
    marginTop: 40,
    color: '#888888',
    fontSize: 16,
  },
  addButton: {
    position: 'absolute',
    bottom: 24,
    right: 24,
    backgroundColor: '#1D9E75',
    paddingHorizontal: 20,
    paddingVertical: 14,
    borderRadius: 24,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 4,
  },
  addButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 16,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 20,
  },
  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    padding: 24,
  },
  modalTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 20,
    textAlign: 'center',
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    marginBottom: 16,
  },
  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  btn: {
    flex: 1,
    paddingVertical: 14,
    borderRadius: 8,
    alignItems: 'center',
    marginHorizontal: 8,
  },
  cancelBtn: {
    backgroundColor: '#DDDDDD',
  },
  saveBtn: {
    backgroundColor: '#1D9E75',
  },
  btnText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
  },
});

export default VaultScreen;
