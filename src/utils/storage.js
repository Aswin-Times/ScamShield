import AsyncStorage from '@react-native-async-storage/async-storage';

// Keys
export const STORAGE_KEYS = {
  ONBOARDING_COMPLETE: 'onboardingComplete',
  USER_ROLE: 'userRole',
  GUARDIAN_DETAILS: 'guardianDetails',
  VAULT_CONTACTS: 'vaultContacts',
  VAULT_BILLS: 'vaultBills',
};

// Generic get/set
export const storeData = async (key, value) => {
  try {
    const jsonValue = JSON.stringify(value);
    await AsyncStorage.setItem(key, jsonValue);
  } catch (e) {
    console.error('Error saving data', e);
  }
};

export const getData = async (key) => {
  try {
    const jsonValue = await AsyncStorage.getItem(key);
    return jsonValue != null ? JSON.parse(jsonValue) : null;
  } catch (e) {
    console.error('Error reading data', e);
    return null;
  }
};

// Initial setup for vault
export const initializeVault = async () => {
  const existingContacts = await getData(STORAGE_KEYS.VAULT_CONTACTS);
  if (!existingContacts) {
    const defaultContacts = [
      { id: '1', name: 'National Bank', phone: '1-800-123-4567', website: 'nationalbank.com' },
      { id: '2', name: 'City Water Utilities', phone: '1-800-987-6543', website: 'citywater.gov' },
      { id: '3', name: 'State Power Co.', phone: '1-800-555-0199', website: 'statepower.com' },
      { id: '4', name: 'General Hospital', phone: '1-800-555-0188', website: 'generalhospital.org' },
    ];
    await storeData(STORAGE_KEYS.VAULT_CONTACTS, defaultContacts);
  }

  const existingBills = await getData(STORAGE_KEYS.VAULT_BILLS);
  if (!existingBills) {
    await storeData(STORAGE_KEYS.VAULT_BILLS, []);
  }
};
