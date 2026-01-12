import { Ionicons } from '@expo/vector-icons';
import React from 'react';
import {
  StyleSheet,
  Text,
  TouchableOpacity,
  TouchableOpacityProps,
  View,
} from 'react-native';

interface FormRowProps extends TouchableOpacityProps {
  label: string;
  value: string;
  showChevron?: boolean;
  iconName?: string;
}

export function FormRow({ 
  label, 
  value, 
  showChevron = true,
  iconName,
  ...props 
}: FormRowProps) {
  return (
    <TouchableOpacity style={styles.container} activeOpacity={0.6} {...props}>
      <Text style={styles.label}>{label}</Text>
      <View style={styles.valueContainer}>
        {iconName && (
          <Ionicons 
            name={iconName as any} 
            size={16} 
            color="#8E8E93" 
            style={styles.icon}
          />
        )}
        <Text style={styles.value}>{value}</Text>
        {showChevron && (
        <View style={styles.chevronContainer}>
          <Ionicons name="chevron-up" size={12} color="#C7C7CC" />
          <Ionicons name="chevron-down" size={12} color="#C7C7CC" />
        </View>
      )}

      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 16,
    backgroundColor: 'white',
    borderBottomWidth: 1,
    borderBottomColor: '#F2F2F7',
  },
  label: {
    fontSize: 16,
    color: '#000',
    fontWeight: '400',
  },
  valueContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  icon: {
    marginRight: 4,
  },
  value: {
    fontSize: 16,
    color: '#8E8E93',
    marginRight: 4,
  },
  chevronContainer: {
  justifyContent: 'center',
  alignItems: 'center',
  marginLeft: 4,
},

});