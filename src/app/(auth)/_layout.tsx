import { Redirect, Stack } from "expo-router";
import { useAuth } from "../providers/AuthProvider";

export default function AuthLayout(){
    const {session}=useAuth();
    if (session){
        return <Redirect href={"/"}/>
    }
    return (
        <Stack>
            <Stack.Screen name="sign_in" options={{title:"Sign In", headerTitleAlign:"center"}}/>
            <Stack.Screen name="sign_up" options={{title:"Sign Up", headerTitleAlign:"center"}}/>
        </Stack>
    )
}