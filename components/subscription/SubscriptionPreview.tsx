import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { App } from '../../types/subscription';
import { AppIcon } from '../ui/AppIcon';

interface SubscriptionPreviewProps {
  app: App | null;
  amount: string;
}

export function SubscriptionPreview({ app, amount }: SubscriptionPreviewProps) {
   return (
    <View style={styles.wrapper}>
      <View style={styles.card}>
        {app ? (
          <View style={styles.content}>
            <AppIcon
              iconFamily={app.iconFamily}
              iconName={app.iconName}
              size={28}
              color="white"
              backgroundColor={app.color}
            />
            <View style={styles.textContainer}>
              <Text style={styles.name}>{app.name}</Text>
              <Text style={styles.amount}>${amount}</Text>
            </View>
          </View>
        ) : (
          <View style={styles.content}>
            <View style={styles.placeholderIcon}>
              <Ionicons name="add-circle-outline" size={32} color="#AEAEB2" />
            </View>
            <View style={styles.textContainer}>
              <Text style={styles.placeholder}>Choose an app</Text>
              <Text style={styles.amount}>${amount}</Text>
            </View>
          </View>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
   wrapper: {
    backgroundColor: '#F2F2F7', // screen bg
    paddingTop: 12,
    paddingBottom: 12,
  },
  card: {
    marginHorizontal: 16, // ⬅️ THIS insets background
    padding: 16,
    backgroundColor: 'white',
    borderRadius: 12,
  },
  content: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  textContainer: {
    flex: 1,
    marginLeft: 16,
  },
  name: {
    fontSize: 16,
    fontWeight: '500',
    color: '#000',
    marginBottom: 4,
  },
  amount: {
    fontSize: 15,
    color: '#8E8E93',
  },
  placeholder: {
    fontSize: 16,
    color: '#C7C7CC',
    marginBottom: 4,
  },
  placeholderIcon: {
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#E5E5E5',
    justifyContent: 'center',
    alignItems: 'center',
  },
});
