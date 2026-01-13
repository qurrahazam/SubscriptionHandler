import { Ionicons } from '@expo/vector-icons';
import React, { useRef } from 'react';
import { Alert, BackHandler, Platform, StyleSheet, Text, TouchableOpacity, View } from 'react-native';

interface SubscriptionHeaderProps {
  onBack?: () => void;
  onSave: () => void;
  canSave: boolean;
}

export function SubscriptionHeader({ onBack, onSave, canSave }: SubscriptionHeaderProps) {
  const lastTap = useRef<number>(0);

  const handleBackPress = () => {
    const now = Date.now();

    // Detect double tap within 300ms
    if (now - lastTap.current < 300) {
      if (Platform.OS === 'android') {
        BackHandler.exitApp(); // ✅ Android only
      } else {
        Alert.alert('iOS Restriction', 'App cannot be closed programmatically on iOS.');
      }
      return;
    }

    lastTap.current = now;
    onBack?.();
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.sideButton}
        onPress={handleBackPress}
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Ionicons name="chevron-back" size={26} color="#007AFF" />
      </TouchableOpacity>

      <Text style={styles.title}>Edit Subscription</Text>

      <TouchableOpacity
        style={styles.sideButton}
        onPress={() => canSave && onSave()} // ✅ only save if canSave
        disabled={!canSave} // makes button unpressable
        hitSlop={{ top: 10, bottom: 10, left: 10, right: 10 }}
      >
        <Text
          style={[
            styles.saveText,
            { color: canSave ? '#007AFF' : '#C7C7CC' }, // gray if can't save
          ]}
        >
          Save
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 22,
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
    fontWeight: '400',
    textAlign: 'right',
  },
});
