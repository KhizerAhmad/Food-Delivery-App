import { Link, Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import Button from '../components/Button';
import { useAuth } from '@/providers/AuthProvider';

const index = () => {
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 10 }}>
      <Link href={"/(auth)/sign_in?role=tabs"} asChild>
        <Button text="User" />
      </Link>
      <Link href={'/(auth)/sign_in?role=admin'} asChild>
        <Button text="Admin" />
      </Link>
    </View>
  );
};

export default index;