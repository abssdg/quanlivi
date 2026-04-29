import React from "react";
import { SafeAreaView, Text } from "react-native";
import { StatusBar } from "expo-status-bar";
import { useTheme } from "nativewind";
import ChallengeCard from "../components/ChallengeCard";
import { useChallenges } from "../hooks/useChallenges";

export default function Home() {
  const { today, generate, markDone } = useChallenges();
  const { theme } = useTheme();

  return (
    <SafeAreaView className={`flex-1 bg-${theme === "dark" ? "gray-900" : "white"} p-4`)}>
      <StatusBar style={theme === "dark" ? "light" : "dark"} />
      <Text className="text-2xl font-bold mb-4 text-center">Today's Challenge</Text>
      {today ? (
        <ChallengeCard
          title={today.title}
          description={today.description}
          category={today.category}
          onDone={() => markDone(today)}
          hideButton={false}
        />
      ) : (
        <ChallengeCard
          title="No challenge yet"
          description="Tap Generate New Challenge to get started."
          category="—"
          onGenerate={generate}
          hideButton={true}
        />
      )}
    </SafeAreaView>
  );
}
