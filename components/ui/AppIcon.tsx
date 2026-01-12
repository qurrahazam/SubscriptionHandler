import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { View } from 'react-native';

interface AppIconProps {
  iconFamily: 'Ionicons' | 'FontAwesome5' | 'MaterialCommunityIcons';
  iconName: string;
  size?: number;
  color?: string;
  backgroundColor?: string;
}

export function AppIcon({ 
  iconFamily, 
  iconName, 
  size = 24, 
  color = 'white',
  backgroundColor 
}: AppIconProps) {
  const IconComponent = {
    Ionicons,
    FontAwesome5,
    MaterialCommunityIcons,
  }[iconFamily];

  const containerStyle = backgroundColor ? {
    backgroundColor,
    width: size * 2,
    height: size * 2,
    borderRadius: size,
    justifyContent: 'center' as const,
    alignItems: 'center' as const,
  } : {};

  return (
    <View style={containerStyle}>
      <IconComponent name={iconName as any} size={size} color={color} />
    </View>
  );
}