import { Stack } from "expo-router";
import CartProvider from "@/providers/CartProvider";
import AuthProvider, { useAuth } from "@/providers/AuthProvider";
import QueryProvider from "@/providers/QueryProvider";

function RootStack() {
  const { session, isAdmin } = useAuth();
  const loggedIn = !!session;

  return (
    <Stack>
      <Stack.Screen name="index" options={{ title: "Role Based Access", headerTitleAlign: "center" }} />
      <Stack.Protected guard={!loggedIn}>
        <Stack.Screen name="(auth)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={loggedIn && !isAdmin}>
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={loggedIn && isAdmin}>
        <Stack.Screen name="(admin)" options={{ headerShown: false }} />
      </Stack.Protected>
      <Stack.Protected guard={loggedIn}>
        <Stack.Screen name="cart" options={{ title: "Cart", presentation: "modal", animation: "slide_from_bottom", }} />
      </Stack.Protected>
    </Stack>
  );
}

export default function RootLayout() {
  return (
    <AuthProvider>
      <QueryProvider>
        <CartProvider>
          <RootStack />
        </CartProvider>
      </QueryProvider>
    </AuthProvider>
  );
};