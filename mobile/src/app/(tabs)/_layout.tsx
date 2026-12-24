import { Tabs } from 'expo-router/js-tabs';
import {
  ContactRound,
  LayoutDashboard,
  MessagesSquare,
  Settings,
  Sparkles,
  type LucideIcon,
} from 'lucide-react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useColors } from '@/theme/preferences';
import { font } from '@/theme/tokens';

const tabs: { name: string; title: string; icon: LucideIcon }[] = [
  { name: 'index', title: 'Dashboard', icon: LayoutDashboard },
  { name: 'conversations', title: 'Conversations', icon: MessagesSquare },
  { name: 'prospects', title: 'Prospects', icon: ContactRound },
  { name: 'agent', title: 'Agent IA', icon: Sparkles },
  { name: 'parametres', title: 'Paramètres', icon: Settings },
];

export default function TabsLayout() {
  const colors = useColors();
  const insets = useSafeAreaInsets();
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        animation: 'fade',
        tabBarActiveTintColor: colors.accentText,
        tabBarInactiveTintColor: colors.textMuted,
        tabBarStyle: {
          height: 62 + insets.bottom,
          paddingTop: 6,
          backgroundColor: colors.surface,
          borderTopColor: colors.border,
        },
        tabBarLabelStyle: { fontFamily: font.medium, fontSize: 11 },
        tabBarAllowFontScaling: false,
      }}>
      {tabs.map(({ name, title, icon: Icon }) => (
        <Tabs.Screen
          key={name}
          name={name}
          options={{
            title,
            tabBarIcon: ({ color }) => <Icon size={22} color={color} strokeWidth={1.75} />,
          }}
        />
      ))}
    </Tabs>
  );
}
