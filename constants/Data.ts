import { App, Category } from '../types/subscription';

export const APPS: App[] = [
  { 
    id: 'netflix', 
    name: 'Netflix', 
    iconFamily: 'MaterialCommunityIcons',
    iconName: 'netflix',
    color: '#E50914' 
  },
  { 
    id: 'spotify', 
    name: 'Spotify', 
    iconFamily: 'FontAwesome5',
    iconName: 'spotify',
    color: '#1DB954' 
  },
  { 
    id: 'nyt', 
    name: 'New York Times', 
    iconFamily: 'Ionicons',
    iconName: 'newspaper-outline',
    color: '#000000' 
  },
  { 
    id: 'wsj', 
    name: 'Wall Street Journal', 
    iconFamily: 'Ionicons',
    iconName: 'newspaper',
    color: '#0274B6' 
  },
  { 
    id: 'hulu', 
    name: 'Hulu', 
    iconFamily: 'MaterialCommunityIcons',
    iconName: 'television-play',
    color: '#1CE783' 
  },
  { 
    id: 'apple', 
    name: 'Apple', 
    iconFamily: 'FontAwesome5',
    iconName: 'apple',
    color: '#000000' 
  },
  { 
    id: 'amazon', 
    name: 'Amazon', 
    iconFamily: 'FontAwesome5',
    iconName: 'amazon',
    color: '#FF9900' 
  },
  { 
    id: 'youtube', 
    name: 'YouTube', 
    iconFamily: 'FontAwesome5',
    iconName: 'youtube',
    color: '#FF0000' 
  },
  { 
    id: 'disney', 
    name: 'Disney+', 
    iconFamily: 'MaterialCommunityIcons',
    iconName: 'disney',
    color: '#113CCF' 
  },
  { 
    id: 'hbo', 
    name: 'HBO Max', 
    iconFamily: 'MaterialCommunityIcons',
    iconName: 'television-classic',
    color: '#5B0BC1' 
  },
];

export const CATEGORIES: Category[] = [
  { 
    id: 'subscription', 
    label: 'Subscription', 
    iconFamily: 'Ionicons',
    iconName: 'phone-portrait-outline'
  },
  { 
    id: 'utility', 
    label: 'Utility', 
    iconFamily: 'Ionicons',
    iconName: 'flash-outline'
  },
  { 
    id: 'card', 
    label: 'Card Payment', 
    iconFamily: 'Ionicons',
    iconName: 'card-outline'
  },
  { 
    id: 'loan', 
    label: 'Loan', 
    iconFamily: 'Ionicons',
    iconName: 'business-outline'
  },
  { 
    id: 'rent', 
    label: 'Rent', 
    iconFamily: 'Ionicons',
    iconName: 'home-outline'
  },
];

export const FREQUENCIES = ['Weekly', 'Monthly', 'Annually'] as const;

// Add this to your existing Data.ts file

export const REMIND_ME_OPTIONS = [
  { id: 'same-day', label: 'Same day' },
  { id: '1-day-before', label: '1 day before' },
  { id: '2-days-before', label: '2 days before' },
  { id: '3-days-before', label: '3 days before' },
  { id: '1-week-before', label: '1 week before' },
  { id: '2-weeks-before', label: '2 weeks before' },
  { id: '1-month-before', label: '1 month before' },
];