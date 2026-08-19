import { Stack } from "expo-router";
import CartProvider from "@/providers/CartProvider";
import AuthProvider from "@/providers/AuthProvider";
import QueryProvider from "@/providers/QueryProvider";

export default function RootLayout() {
  return (
    <AuthProvider>
      <QueryProvider>
        <CartProvider>
          <Stack>
            <Stack.Screen name="index" options={{ title: "Role Based Access", headerTitleAlign: "center" }} />
            <Stack.Screen name="(admin)" options={{ headerShown: false }} />
            <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
            <Stack.Screen name="(auth)" options={{ headerShown: false }} />
            <Stack.Screen name="cart" options={{ title: "Cart", presentation: "modal", animation: "slide_from_bottom", }} />
          </Stack>
        </CartProvider>
      </QueryProvider>
    </AuthProvider>
  );
};

