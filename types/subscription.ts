export interface App {
  id: string;
  name: string;
  iconFamily: 'Ionicons' | 'FontAwesome5' | 'MaterialCommunityIcons';
  iconName: string;
  color: string;
}

export interface Category {
  id: string;
  label: string;
  iconFamily: 'Ionicons' | 'FontAwesome5' | 'MaterialCommunityIcons';
  iconName: string;
}

export interface Subscription {
  app: App | null;
  amount: string;
  category: string;
  startDate: string;
  frequency: string;
  remindMe: string;
  isActive: boolean;
}

export type FrequencyType = 'Weekly' | 'Monthly' | 'Annually';