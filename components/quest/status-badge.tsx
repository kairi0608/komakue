import type { QuestStatus } from "@/types/quest";
import { cn } from "@/lib/utils";

const statusClasses: Record<QuestStatus, string> = {
  OPEN: "bg-[var(--lime)] text-[var(--ink)]",
  ACTIVE: "bg-[var(--teal)] text-[var(--ink)]",
  VERIFYING: "bg-[#ffd9a6] text-[#663d08]",
  CLEAR: "bg-[var(--ink)] text-white",
};

export function StatusBadge({ status, className }: { status: QuestStatus; className?: string }) {
  return <span className={cn("inline-flex rounded-full px-3 py-1.5 text-[10px] font-black tracking-[0.1em]", statusClasses[status], className)}>{status}</span>;
}
