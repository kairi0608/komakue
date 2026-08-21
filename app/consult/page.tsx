import type { Metadata } from "next";
import { ConsultExperience } from "@/components/consult/consult-experience";

export const metadata: Metadata = {
  title: "AIに相談する",
  description: "日常の違和感やアイデアを話し、個人から切り離された組織改善QUESTを見つけます。",
};

export default function ConsultPage() {
  return <ConsultExperience />;
}
