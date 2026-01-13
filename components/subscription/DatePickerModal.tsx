import DateTimePicker from '@react-native-community/datetimepicker';
import React, { useEffect, useState } from 'react';
import {
  Platform,
  Modal as RNModal,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';

interface DatePickerModalProps {
  visible: boolean;
  onClose: () => void;
  selectedDate: Date;
  onDateChange: (date: Date) => void;
}

export function DatePickerModal({
  visible,
  onClose,
  selectedDate,
  onDateChange,
}: DatePickerModalProps) {
  const [tempDate, setTempDate] = useState(selectedDate);

  useEffect(() => {
    if (visible) {
      setTempDate(selectedDate);
    }
  }, [visible, selectedDate]);

  const handleDone = () => {
    onDateChange(tempDate);
    onClose();
  };

  const handleDateChange = (event: any, date?: Date) => {
    if (date) {
      setTempDate(date);
    }
  };

  const formatDateDisplay = (date: Date): string => {
    const options: Intl.DateTimeFormatOptions = {
      month: 'long',
      day: 'numeric',
      year: 'numeric',
    };
    return date.toLocaleDateString('en-US', options);
  };

  // Disable all dates before today
  const today = new Date();
  today.setHours(0, 0, 0, 0); // reset time for comparison

  return (
    <RNModal
      visible={visible}
      animationType="slide"
      transparent={true}
      onRequestClose={onClose}
    >
      <View style={styles.overlay}>
        <View style={styles.modalContainer}>
          {/* Header */}
          <View style={styles.header}>
            <TouchableOpacity onPress={onClose} style={styles.closeButton}>
              <Text style={styles.closeText}>Cancel</Text>
            </TouchableOpacity>
            <Text style={styles.title}>Start Date</Text>
            <TouchableOpacity onPress={handleDone} style={styles.doneButton}>
              <Text style={styles.doneText}>Done</Text>
            </TouchableOpacity>
          </View>

          {/* Date Display */}
          <View style={styles.dateDisplay}>
            <Text style={styles.dateText}>{formatDateDisplay(tempDate)}</Text>
          </View>

          {/* Date Picker */}
          <View style={styles.content}>
            {Platform.OS === 'ios' ? (
              <DateTimePicker
                value={tempDate}
                mode="date"
                display="spinner"
                onChange={handleDateChange}
                textColor="#000000"
                style={styles.picker}
                locale="en-US"
                minimumDate={today} // disable past dates
              />
            ) : (
              visible && ( // Android inline fix
                <DateTimePicker
                  value={tempDate}
                  mode="date"
                  display="calendar" // better for Android
                  onChange={(event, date) => {
                    if (event.type === 'set' && date) {
                      setTempDate(date);
                      handleDone();
                    } else {
                      onClose(); // cancel pressed
                    }
                  }}
                  minimumDate={today} // disable past dates
                />
              )
            )}
          </View>
        </View>
      </View>
    </RNModal>
  );
}
const styles = StyleSheet.create({
  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'flex-end',
  },
  modalContainer: {
    backgroundColor: '#FFFFFF',
    borderTopLeftRadius: 20,
    borderTopRightRadius: 20,
    paddingBottom: Platform.OS === 'ios' ? 34 : 20,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  closeButton: {
    minWidth: 70,
  },
  closeText: {
    fontSize: 17,
    color: '#8E8E93',
  },
  title: {
    fontSize: 17,
    fontWeight: '600',
    color: '#000000',
    flex: 1,
    textAlign: 'center',
  },
  doneButton: {
    minWidth: 70,
    alignItems: 'flex-end',
  },
  doneText: {
    fontSize: 17,
    fontWeight: '600',
    color: '#007AFF',
  },
  dateDisplay: {
    paddingVertical: 20,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#E5E5E5',
  },
  dateText: {
    fontSize: 20,
    fontWeight: '500',
    color: '#000000',
  },
  content: {
    paddingVertical: 10,
    alignItems: 'center',
  },
  picker: {
    width: '100%',
    height: 216,
  },
});