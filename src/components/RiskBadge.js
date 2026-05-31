import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const RiskBadge = ({ riskLevel }) => {
  const getBadgeStyle = () => {
    switch (riskLevel) {
      case 'high':
        return { backgroundColor: '#E24B4A', text: 'High Risk' };
      case 'medium':
        return { backgroundColor: '#EF9F27', text: 'Medium Risk' };
      case 'low':
      default:
        return { backgroundColor: '#1D9E75', text: 'Low Risk' };
    }
  };

  const styleProps = getBadgeStyle();

  return (
    <View style={[styles.badge, { backgroundColor: styleProps.backgroundColor }]}>
      <Text style={styles.text}>{styleProps.text}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  badge: {
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 12,
    alignSelf: 'flex-start',
  },
  text: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
});

export default RiskBadge;
