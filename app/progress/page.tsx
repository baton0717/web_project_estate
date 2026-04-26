import { getMilestones, getLastSyncInfo } from "@/lib/milestones";
import ProgressView from "./ProgressView";

// 자동 동기화가 최신 데이터를 반영할 수 있도록 짧은 재검증 주기
export const revalidate = 600;

export default async function ProgressPage() {
  const [stages, sync] = await Promise.all([getMilestones(), getLastSyncInfo()]);
  return <ProgressView stages={stages} lastSyncedAt={sync.last_synced_at} />;
}
