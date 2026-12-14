import { Redirect } from 'expo-router';
import { ActivityIndicator } from 'react-native';
import { useAuth } from '@/providers/AuthProvider';

const index = () => {
  const { session, loading, isAdmin } = useAuth();

  if (loading) {
    return <ActivityIndicator />
  }
  if (!session) {
    return <Redirect href={"/(auth)/sign_in"} />
  }
  if (isAdmin) {
    return <Redirect href={"/(admin)"} />
  }
  return <Redirect href={"/(tabs)"} />
};

export default index;
