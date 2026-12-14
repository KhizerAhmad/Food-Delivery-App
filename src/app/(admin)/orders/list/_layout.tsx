import { SafeAreaView } from 'react-native-safe-area-context';
import { TopTabs } from 'expo-router/js-top-tabs';

export default function OrdersTabs() {
  return (
    <SafeAreaView style={{ flex: 1, backgroundColor: 'white' }} edges={['top']}>
      <TopTabs
        screenOptions={{
          tabBarActiveTintColor: '#000',
          tabBarIndicatorStyle: { backgroundColor: '#3b82f6', height: 3 },
          tabBarLabelStyle: { fontWeight: 'bold', textTransform: 'capitalize' },
        }}
      >
        <TopTabs.Screen name="index" options={{ title: 'Active' }} />
        <TopTabs.Screen name="archive" options={{ title: 'Delivered' }} />
      </TopTabs>
    </SafeAreaView>
  );
}
