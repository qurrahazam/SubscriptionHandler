import React, { useState } from 'react';
import { Alert, SafeAreaView, ScrollView, StatusBar, StyleSheet } from 'react-native';
import { AmountModal } from '../../components/subscription/AmountModal';
import { AppPickerModal } from '../../components/subscription/AppPickerModal';
import { CategoryModal } from '../../components/subscription/CategoryModal';
import { DatePickerModal } from '../../components/subscription/DatePickerModal';
import { FrequencyModal } from '../../components/subscription/FrequencyModal';
import { RemindMeModal } from '../../components/subscription/RemindMeModal';
import { SubscriptionForm } from '../../components/subscription/SubscriptionForm';
import { SubscriptionHeader } from '../../components/subscription/SubscriptionHeader';
import { SubscriptionPreview } from '../../components/subscription/SubscriptionPreview';
import { APPS, CATEGORIES, FREQUENCIES, REMIND_ME_OPTIONS } from '../../constants/Data';
import { App } from '../../types/subscription';

// Default initial state
const INITIAL_STATE = {
  selectedApp: null,
  amount: '0.00',
  category: 'loan',
  frequency: 'Weekly',
  startDate: new Date(),
  remindMe: '2 days before',
  isActive: false,
};

export default function EditSubscriptionModal() {
  // State
  const [selectedApp, setSelectedApp] = useState<App | null>(INITIAL_STATE.selectedApp);
  const [amount, setAmount] = useState<string>(INITIAL_STATE.amount);
  const [category, setCategory] = useState<string>(INITIAL_STATE.category);
  const [frequency, setFrequency] = useState<string>(INITIAL_STATE.frequency);
  const [startDate, setStartDate] = useState<Date>(INITIAL_STATE.startDate);
  const [remindMe, setRemindMe] = useState<string>(INITIAL_STATE.remindMe);
  const [isActive, setIsActive] = useState<boolean>(INITIAL_STATE.isActive);

  // Modal visibility
  const [showAppPicker, setShowAppPicker] = useState(false);
  const [showAmountModal, setShowAmountModal] = useState(false);
  const [showCategoryModal, setShowCategoryModal] = useState(false);
  const [showFrequencyModal, setShowFrequencyModal] = useState(false);
  const [showDatePicker, setShowDatePicker] = useState(false);
  const [showRemindMeModal, setShowRemindMeModal] = useState(false);

  // Derived state: can save only if app selected and amount > 0
  const canSave = selectedApp !== null && !!amount && parseFloat(amount) > 0;

  // Reset to default state
  const resetToDefault = () => {
    setSelectedApp(INITIAL_STATE.selectedApp);
    setAmount(INITIAL_STATE.amount);
    setCategory(INITIAL_STATE.category);
    setFrequency(INITIAL_STATE.frequency);
    setStartDate(INITIAL_STATE.startDate);
    setRemindMe(INITIAL_STATE.remindMe);
    setIsActive(INITIAL_STATE.isActive);
  };

  // Handlers
  const handleSave = () => {
    if (!canSave) {
      Alert.alert('Required Fields', 'Please select an app and enter a valid amount.');
      return;
    }

    console.log('Saving subscription:', {
      app: selectedApp,
      amount,
      category,
      frequency,
      startDate,
      remindMe,
      isActive,
    });
    Alert.alert('Success', 'Subscription saved successfully!');
  };

  const handleDelete = () => {
    Alert.alert(
      'Delete Subscription',
      'Are you sure you want to delete this subscription?',
      [
        { text: 'Cancel', style: 'cancel' },
        { 
          text: 'Delete', 
          style: 'destructive',
          onPress: () => {
            resetToDefault();
            Alert.alert('Deleted', 'Subscription has been deleted and reset to default.');
          }
        },
      ]
    );
  };

  const getCategoryLabel = (categoryId: string): string => {
    const cat = CATEGORIES.find(c => c.id === categoryId);
    return cat?.label || categoryId;
  };

  const formatDate = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = { 
      year: 'numeric', 
      month: 'short', 
      day: 'numeric' 
    };
    return date.toLocaleDateString('en-US', options);
  };

  return (
    <SafeAreaView style={styles.container}>
      <StatusBar barStyle="dark-content" />

      {/* Header with conditional Save */}
      <SubscriptionHeader onSave={handleSave} canSave={canSave} />

      {/* Preview */}
      <SubscriptionPreview app={selectedApp} amount={amount} />

      {/* Form */}
      <ScrollView style={styles.scrollView} showsVerticalScrollIndicator={false}>
        <SubscriptionForm
          selectedApp={selectedApp}
          amount={amount}
          category={category}
          startDate={formatDate(startDate)}
          frequency={frequency}
          remindMe={remindMe}
          isActive={isActive}
          onAppPress={() => setShowAppPicker(true)}
          onAmountPress={() => setShowAmountModal(true)}
          onCategoryPress={() => setShowCategoryModal(true)}
          onStartDatePress={() => setShowDatePicker(true)}
          onFrequencyPress={() => setShowFrequencyModal(true)}
          onRemindMePress={() => setShowRemindMeModal(true)}
          onActiveChange={setIsActive}
          onDelete={handleDelete}
          getCategoryLabel={getCategoryLabel}
        />
      </ScrollView>

      {/* Modals */}
      <AppPickerModal
        visible={showAppPicker}
        onClose={() => setShowAppPicker(false)}
        apps={APPS}
        selectedApp={selectedApp}
        onSelectApp={setSelectedApp}
      />

      <AmountModal
        visible={showAmountModal}
        onClose={() => setShowAmountModal(false)}
        amount={amount}
        onAmountChange={setAmount}
      />

      <CategoryModal
        visible={showCategoryModal}
        onClose={() => setShowCategoryModal(false)}
        categories={CATEGORIES}
        selectedCategory={category}
        onSelectCategory={setCategory}
      />

      <FrequencyModal
        visible={showFrequencyModal}
        onClose={() => setShowFrequencyModal(false)}
        frequencies={FREQUENCIES}
        selectedFrequency={frequency}
        onSelectFrequency={setFrequency}
      />

      <DatePickerModal
        visible={showDatePicker}
        onClose={() => setShowDatePicker(false)}
        selectedDate={startDate}
        onDateChange={setStartDate}
      />

      <RemindMeModal
        visible={showRemindMeModal}
        onClose={() => setShowRemindMeModal(false)}
        options={REMIND_ME_OPTIONS}
        selectedReminder={remindMe}
        onSelectReminder={setRemindMe}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F2F2F7',
  },
  scrollView: {
    flex: 1,
  },
});
