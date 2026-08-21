import type { Metadata } from "next";
import { ActivityView } from "@/components/activity/activity-view";

export const metadata: Metadata = { title: "MY ACTIVITY", description: "この端末で参加している組織改善QUESTを確認します。" };

export default function ActivityPage() { return <ActivityView />; }
