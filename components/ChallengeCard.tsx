import React from "react";
import { Card, Title, Paragraph, Button, Chip } from "react-native-paper";

type Props = {
  title: string;
  description: string;
  category: string;
  onGenerate?: () => void;
  onDone?: () => void;
  hideButton?: boolean;
};

export default function ChallengeCard({
  title,
  description,
  category,
  onGenerate,
  onDone,
  hideButton,
}: Props) {
  return (
    <Card className="m-4 p-4">
      <Card.Content>
        <Title>{title}</Title>
        <Paragraph className="my-2">{description}</Paragraph>
        <Chip mode="outlined">{category}</Chip>
      </Card.Content>
      <Card.Actions className="justify-between">
        {onGenerate && (
          <Button mode="contained" onPress={onGenerate}>
            Generate New
          </Button>
        )}
        {onDone && !hideButton && (
          <Button mode="outlined" onPress={onDone}>
            Done
          </Button>
        )}
      </Card.Actions>
    </Card>
  );
}
