import { Link, Redirect } from 'expo-router';
import { ActivityIndicator, View } from 'react-native';
import Button from '../components/Button';
import { useAuth } from '@/providers/AuthProvider';
import { supabase } from '@/lib/supabase';

const index = () => {
  const {session,loading,isAdmin}=useAuth();
  if (loading){
    return <ActivityIndicator />
  }
  if (session){
    if (!isAdmin){
      return <Redirect href={"/(tabs)"} />
    }
  }
  if (!session){
    return <Redirect href={"/(auth)/sign_in"}/>
  }
  return (
    <View style={{ flex: 1, justifyContent: 'center', padding: 10 }}>
      <Link href={"/(tabs)"} asChild>
        <Button text="User" />
      </Link>
      <Link href={'/(admin)'} asChild>
        <Button text="Admin" />
      </Link>
      {/* <Button text={"Sign out"} onPress={()=> supabase.auth.signOut()}/> */}
    </View>
  );
};

export default index;