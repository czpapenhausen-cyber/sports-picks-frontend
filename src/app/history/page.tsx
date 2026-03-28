import { BetHistoryFeed } from "@/components/history/BetHistoryFeed";

export default function HistoryPage() {
  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">History</h1>
        <p className="text-muted-foreground">Your last 30 bets.</p>
      </div>
      <BetHistoryFeed />
    </div>
  );
}
