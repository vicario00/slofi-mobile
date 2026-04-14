import { Tabs } from "expo-router";
import { Text } from "react-native";

export default function AppLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: "#4f46e5",
        tabBarInactiveTintColor: "#9ca3af",
        tabBarStyle: { backgroundColor: "#fff" },
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: "Registrar",
          tabBarLabel: "Registrar",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>✏️</Text>,
        }}
      />
      <Tabs.Screen
        name="history/index"
        options={{
          title: "Historial",
          tabBarLabel: "Historial",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>📋</Text>,
        }}
      />
      <Tabs.Screen
        name="accounts/index"
        options={{
          title: "Cuentas",
          tabBarLabel: "Cuentas",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>🏦</Text>,
        }}
      />
      <Tabs.Screen
        name="register/confirm"
        options={{
          href: null, // hide from tab bar
        }}
      />
      <Tabs.Screen
        name="accounts/new"
        options={{
          href: null, // hide from tab bar
        }}
      />
      <Tabs.Screen
        name="cards/index"
        options={{
          title: "Tarjetas",
          tabBarLabel: "Tarjetas",
          tabBarIcon: ({ color }) => <Text style={{ color, fontSize: 20 }}>💳</Text>,
        }}
      />
      <Tabs.Screen
        name="cards/new"
        options={{
          href: null, // hide from tab bar
        }}
      />
    </Tabs>
  );
}
