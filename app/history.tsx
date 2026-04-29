import React from "react";
import { SafeAreaView, FlatList, Text } from "react-native";
import { Card, Title, Paragraph } from "react-native-paper";
import { useChallenges } from "../hooks/useChallenges";
import { useTheme } from "nativewind";

export default function HistoryScreen() {
  const { history } = useChallenges();
  const { theme } = useTheme();

  const renderItem = ({ item }: any) => (
    <Card className="m-2 p-3">
      <Card.Content>
        <Title>{item.title}</Title>
        <Paragraph>{item.description}</Paragraph>
        <Text className="text-xs mt-1">{new Date(item.date).toLocaleDateString()}</Text>
      </Card.Content>
    </Card>
  );

  return (
    <SafeAreaView className={`flex-1 bg-${theme === "dark" ? "gray-900" : "white"} p-2`)}>
      <FlatList
        data={history}
        keyExtractor={item => item.id + item.date}
        renderItem={renderItem}
        ListEmptyComponent={<Text className="text-center mt-8">No history yet.</Text>}
      />
    </SafeAreaView>
  );
}
