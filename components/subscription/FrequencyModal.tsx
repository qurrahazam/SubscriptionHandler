import React from 'react';
import { StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Modal } from '../ui/Modal';

interface FrequencyModalProps {
  visible: boolean;
  onClose: () => void;
  frequencies: readonly string[];
  selectedFrequency: string;
  onSelectFrequency: (frequency: string) => void;
}

export function FrequencyModal({
  visible,
  onClose,
  frequencies,
  selectedFrequency,
  onSelectFrequency,
}: FrequencyModalProps) {
  const handleSelect = (frequency: string) => {
    onSelectFrequency(frequency);
    onClose();
  };

  return (
    <Modal visible={visible} title="Frequency" onClose={onClose}>
      {frequencies.map(freq => (
        <TouchableOpacity
          key={freq}
          style={styles.listItem}
          onPress={() => handleSelect(freq)}
        >
          <Text style={styles.listItemText}>{freq}</Text>
          {selectedFrequency === freq && (
            <Text style={styles.checkmark}>✓</Text>
          )}
        </TouchableOpacity>
      ))}
    </Modal>
  );
}

const styles = StyleSheet.create({
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  listItemText: {
    fontSize: 16,
  },
  checkmark: {
    fontSize: 20,
    color: Colors.primary,
    fontWeight: 'bold',
  },
});