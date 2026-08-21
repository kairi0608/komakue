import type { Metadata } from "next";
import { QuestDetail } from "@/components/quest/quest-detail";
import { getMockQuest, mockQuests } from "@/lib/mock/quests";

export function generateStaticParams() {
  return mockQuests.map((quest) => ({ id: quest.id }));
}

export async function generateMetadata({ params }: { params: Promise<{ id: string }> }): Promise<Metadata> {
  const { id } = await params;
  const quest = getMockQuest(id);
  const title = quest?.title ?? "QUEST詳細";
  const description = quest?.description ?? "組織改善QUESTの詳細とアクションを確認します。";
  return {
    title,
    description,
    openGraph: { title: `${title} | KOMAQUEST`, description, images: [] },
    twitter: { card: "summary", title: `${title} | KOMAQUEST`, description, images: [] },
  };
}

export default async function QuestDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return <QuestDetail questId={id} serverQuest={getMockQuest(id)} />;
}
