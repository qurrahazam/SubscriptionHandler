import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SubscriptionHeaderProps {
  onBack?: () => void;
  onSave: () => void;
}

export function SubscriptionHeader({ onBack, onSave }: SubscriptionHeaderProps) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.sideButton}
        onPress={onBack}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="chevron-back" size={26} color="#007AFF" />
      </TouchableOpacity>

      <Text style={styles.title}>Edit Subscription</Text>
      <TouchableOpacity
        style={styles.sideButton}
        onPress={onSave}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text style={styles.saveText}>Save</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  sideButton: {
    width: 60,
    justifyContent: 'center',
  },
  title: {
    flex: 1,
    textAlign: 'center',
    fontSize: 17,
    fontWeight: '600',
    color: '#000',
  },
  saveText: {
    fontSize: 17,
    color: '#007AFF', // iOS blue
    fontWeight: '400',
    textAlign: 'right',
  },
});
