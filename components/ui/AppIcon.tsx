// src/components/ui/AppIcon.tsx
import { FontAwesome5, Ionicons, MaterialCommunityIcons } from '@expo/vector-icons';
import React from 'react';
import { ColorValue } from 'react-native';
import type { SvgProps } from 'react-native-svg';

// Import your custom SVGs
import AmazonIcon from '../../assets/icons/AmazonIcon';
import AppleIcon from '../../assets/icons/AppleIcon';
import HuluIcon from '../../assets/icons/HuluIcon';
import NetflixIcon from '../../assets/icons/NetflixIcon';
import SpotifyIcon from '../../assets/icons/SpotifyIcon';
import TimesIcon from '../../assets/icons/TimesIcon';
import WSTicon from '../../assets/icons/WSTicon';

type SvgIconMap = {
  [key: string]: React.ComponentType<SvgProps>;
};

const CUSTOM_ICONS: SvgIconMap = {
  netflix: NetflixIcon,
  spotify: SpotifyIcon,
  amazon: AmazonIcon,
  apple: AppleIcon,
  hulu: HuluIcon,
  times: TimesIcon,
  wst: WSTicon,
};

type IconFamily = 'Ionicons' | 'MaterialCommunityIcons' | 'FontAwesome5' | 'Custom';

interface AppIconProps {
  iconFamily: IconFamily;
  iconName: string; // for vector icons OR custom icon id
  size?: number;
  color?: ColorValue;
  backgroundColor?: ColorValue;
}

export const AppIcon: React.FC<AppIconProps> = ({
  iconFamily,
  iconName,
  size = 24,
  color = 'black',
  backgroundColor = 'transparent',
}) => {
  if (iconFamily === 'Custom' && CUSTOM_ICONS[iconName]) {
    const SvgComponent = CUSTOM_ICONS[iconName];
    return <SvgComponent width={size} height={size} color={color} />;
  }

  switch (iconFamily) {
    case 'Ionicons':
      return <Ionicons name={iconName as any} size={size} color={color} />;
    case 'MaterialCommunityIcons':
      return <MaterialCommunityIcons name={iconName as any} size={size} color={color} />;
    case 'FontAwesome5':
      return <FontAwesome5 name={iconName as any} size={size} color={color} />;
    default:
      return null;
  }
};
