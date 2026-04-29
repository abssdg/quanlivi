import React from "react";
import { SafeAreaView, View, Text } from "react-native";
import { useChallenges } from "../hooks/useChallenges";
import { useStats } from "../hooks/useStats";
import StatsCard from "../components/StatsCard";
import { useTheme } from "nativewind";

export default function ProfileScreen() {
  const { history } = useChallenges();
  const { total, current, longest } = useStats(history);
  const { theme } = useTheme();

  return (
    <SafeAreaView className={`flex-1 bg-${theme === "dark" ? "gray-900" : "white"} p-4`)}>
      <Text className="text-2xl font-bold mb-4 text-center">Your Stats</Text>
      <View className="flex-row flex-wrap justify-center">
        <StatsCard label="Completed" value={total} />
        <StatsCard label="Current Streak (days)" value={current} />
        <StatsCard label="Longest Streak (days)" value={longest} />
      </View>
    </SafeAreaView>
  );
}
