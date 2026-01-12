import React from 'react';
import {
  StyleSheet,
  Switch,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { App } from '../../types/subscription';
import { FormRow } from '../ui/FormRow';

interface SubscriptionFormProps {
  selectedApp: App | null;
  amount: string;
  category: string;
  startDate: string;
  frequency: string;
  remindMe: string;
  isActive: boolean;
  onAppPress: () => void;
  onAmountPress: () => void;
  onCategoryPress: () => void;
  onStartDatePress: () => void;
  onFrequencyPress: () => void;
  onRemindMePress: () => void;
  onActiveChange: (value: boolean) => void;
  onDelete: () => void;
  getCategoryLabel: (categoryId: string) => string;
}

export function SubscriptionForm({
  selectedApp,
  amount,
  category,
  startDate,
  frequency,
  remindMe,
  isActive,
  onAppPress,
  onAmountPress,
  onCategoryPress,
  onStartDatePress,
  onFrequencyPress,
  onRemindMePress,
  onActiveChange,
  onDelete,
  getCategoryLabel,
}: SubscriptionFormProps) {
  return (
    <View style={styles.container}>

      <View style={styles.section}>
        <FormRow
          label="App"
          value={selectedApp?.name || 'Choose an app'}
          onPress={onAppPress}
        />

        <FormRow
          label="Amount"
          value={`$${amount}`}
          onPress={onAmountPress}
          showChevron={false}
        />

        <FormRow
          label="Category"
          value={getCategoryLabel(category)}
          iconName="business-outline"
          onPress={onCategoryPress}
        />
      </View>

      <View style={styles.sectionSpacer} />
      <View style={styles.section}>
        <FormRow
          label="Start Date"
          value={startDate}
          onPress={onStartDatePress}
          showChevron={false}
        />

        <FormRow
          label="Frequency"
          value={frequency}
          onPress={onFrequencyPress}
        />

        <FormRow
          label="Remind Me"
          value={remindMe}
          onPress={onRemindMePress}
        />

        <View style={styles.formRow}>
          <Text style={styles.formLabel}>Active</Text>
          <Switch
            value={isActive}
            onValueChange={onActiveChange}
            trackColor={{ false: '#E9E9EA', true: '#34C759' }}
            thumbColor="white"
            ios_backgroundColor="#E9E9EA"
          />
        </View>
      </View>

      <View style={styles.sectionSpacer} />
      <TouchableOpacity style={styles.deleteButton} onPress={onDelete}>
        <Text style={styles.deleteButtonText}>Delete</Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
    paddingTop: 16,
  },
  section: {
    backgroundColor: 'white',
    borderRadius: 12,
    marginHorizontal: 16,
    overflow: 'hidden',
  },
  sectionSpacer: {
    height: 20,
  },
  formRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  formLabel: {
    fontSize: 16,
    color: '#000',
    fontWeight: '400',
  },
  deleteButton: {
    marginHorizontal: 16,
    padding: 16,
    alignItems: 'center',
    backgroundColor: 'white',
    borderRadius: 12,
  },
  deleteButtonText: {
    fontSize: 16,
    color: '#FF3B30',
    fontWeight: '600',
  },
});
