import { ActivityFeed } from "../ActivityFeed";

interface ActivityFeedSectionProps {
  orders: import("../../types").Order[];
}

export function ActivityFeedSection({ orders }: ActivityFeedSectionProps) {
  return <ActivityFeed orders={orders} />;
}