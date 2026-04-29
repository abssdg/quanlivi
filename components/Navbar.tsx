import React from "react";
import { View, Pressable } from "react-native";
import { usePathname, Link } from "expo-router";
import { Home, History, Account } from "react-native-paper";
import { useTheme } from "nativewind";

export default function Navbar() {
  const pathname = usePathname();
  const { theme } = useTheme();

  const icons = [
    { name: "Home", route: "/", icon: <Home /> },
    { name: "History", route: "/history", icon: <History /> },
    { name: "Profile", route: "/profile", icon: <Account /> },
  ];

  return (
    <View
      className={`flex-row justify-around items-center py-2 bg-${
        theme === "dark" ? "gray-900" : "gray-100"
      } border-t border-gray-300`}
    >
      {icons.map(({ name, route, icon }) => (
        <Link key={name} href={route} asChild>
          <Pressable>{icon}</Pressable>
        </Link>
      ))}
    </View>
  );
}
