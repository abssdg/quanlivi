import React from "react";
import { Card, Title, Paragraph } from "react-native-paper";

type Props = {
  label: string;
  value: number;
};

export default function StatsCard({ label, value }: Props) {
  return (
    <Card className="m-2 p-3 items-center">
      <Title>{value}</Title>
      <Paragraph>{label}</Paragraph>
    </Card>
  );
}
