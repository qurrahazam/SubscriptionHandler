import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';
import { Category } from '../../types/subscription';
import { Modal } from '../ui/Modal';

interface CategoryModalProps {
  visible: boolean;
  onClose: () => void;
  categories: Category[];
  selectedCategory: string;
  onSelectCategory: (categoryId: string) => void;
}

export function CategoryModal({
  visible,
  onClose,
  categories,
  selectedCategory,
  onSelectCategory,
}: CategoryModalProps) {
  const handleSelect = (categoryId: string) => {
    onSelectCategory(categoryId);
    onClose();
  };

  return (
    <Modal visible={visible} title="Category" onClose={onClose}>
      <ScrollView>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat.id}
            style={styles.listItem}
            onPress={() => handleSelect(cat.id)}
          >
            <View style={styles.listItemContent}>
              <Ionicons 
                name={cat.iconName as any} 
                size={24} 
                color="#8E8E93" 
              />
              <Text style={styles.listItemText}>{cat.label}</Text>
            </View>
            {selectedCategory === cat.id && (
              <Ionicons name="checkmark" size={24} color={Colors.primary} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  listItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 12,
  },
  listItemContent: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  listItemText: {
    fontSize: 16,
    marginLeft: 12,
  },
});