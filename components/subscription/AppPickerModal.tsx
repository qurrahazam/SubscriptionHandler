import { Ionicons } from '@expo/vector-icons';
import React, { useState } from 'react';
import { ScrollView, StyleSheet, Text, TextInput, TouchableOpacity, View } from 'react-native';
import { Colors } from '../../constants/Colors';
import { App } from '../../types/subscription';
import { AppIcon } from '../ui/AppIcon';
import { Modal } from '../ui/Modal';

interface AppPickerModalProps {
  visible: boolean;
  onClose: () => void;
  apps: App[];
  selectedApp: App | null;
  onSelectApp: (app: App) => void;
}

export function AppPickerModal({
  visible,
  onClose,
  apps,
  selectedApp,
  onSelectApp,
}: AppPickerModalProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const filteredApps = apps.filter(app =>
    app.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleSelect = (app: App) => {
    onSelectApp(app);
    setSearchQuery('');
    onClose();
  };

  return (
    <Modal visible={visible} title="App" onClose={onClose}>
      <TextInput
        style={styles.searchInput}
        placeholder="Search"
        placeholderTextColor={Colors.text.tertiary}
        value={searchQuery}
        onChangeText={setSearchQuery}
      />
      <ScrollView>
        {filteredApps.map(app => (
          <TouchableOpacity
            key={app.id}
            style={styles.listItem}
            onPress={() => handleSelect(app)}
          >
            <View style={styles.listItemContent}>
              <AppIcon
                iconFamily={app.iconFamily}
                iconName={app.iconName}
                size={30}
                color="white"
                backgroundColor={app.color}
              />
              <Text style={styles.listItemText}>{app.name}</Text>
            </View>
            {selectedApp?.id === app.id && (
              <Ionicons name="checkmark" size={24} color={Colors.primary} />
            )}
          </TouchableOpacity>
        ))}
      </ScrollView>
    </Modal>
  );
}

const styles = StyleSheet.create({
  searchInput: {
    margin: 16,
    padding: 12,
    backgroundColor: Colors.background.secondary,
    borderRadius: 10,
    fontSize: 16,
  },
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