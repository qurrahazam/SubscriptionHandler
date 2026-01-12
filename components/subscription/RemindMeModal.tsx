import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Modal } from '../ui/Modal';

interface RemindMeOption {
  id: string;
  label: string;
}

interface RemindMeModalProps {
  visible: boolean;
  onClose: () => void;
  options: RemindMeOption[];
  selectedReminder: string;
  onSelectReminder: (reminder: string) => void;
}

export function RemindMeModal({
  visible,
  onClose,
  options,
  selectedReminder,
  onSelectReminder,
}: RemindMeModalProps) {
  const handleSelect = (reminder: string) => {
    onSelectReminder(reminder);
    onClose();
  };

  return (
    <Modal visible={visible} title="Remind Me" onClose={onClose}>
      <ScrollView style={styles.list}>
        {options.map((option) => (
          <TouchableOpacity
            key={option.id}
            style={styles.option}
            onPress={() => handleSelect(option.label)}
          >
            <Text style={styles.optionText}>{option.label}</Text>
            {selectedReminder === option.label && (
              <Text style={styles.checkmark}>✓</Text>
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  list: {
    maxHeight: 400,
  },
  option: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 16,
    paddingHorizontal: 20,
    borderBottomWidth: 1,
    borderBottomColor: Colors.border,
  },
  optionText: {
    fontSize: 17,
    color: Colors.text.primary,
  },
  checkmark: {
    fontSize: 20,
    color: Colors.primary,
    fontWeight: '600',
  },
});