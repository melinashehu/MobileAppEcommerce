import { Tabs } from "expo-router";
import React from "react";
import { MyTabBar } from "@/components/MyTabButton";
import ProtectedLayout from "../../../components/ProtectedRoutes";

export default function TabLayout() {
  return (
    <ProtectedLayout>
      <Tabs
        tabBar={(props) => <MyTabBar {...props} />}
        screenOptions={{ headerShown: false }}
        initialRouteName="home"
      >
        <Tabs.Screen name="home" options={{ title: "Home", href: "/home" }} />
        <Tabs.Screen name="bank" options={{ title: "Bank", href: "/bank" }} />
        <Tabs.Screen
          name="profile"
          options={{ title: "Profile", href: "/profile" }}
        />
      </Tabs>
    </ProtectedLayout>
  );
}
