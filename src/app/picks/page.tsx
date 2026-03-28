import { PicksFeed } from "@/components/picks/PicksFeed";

export default function PicksPage() {
  return (
    <div className="space-y-4 pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Daily Picks</h1>
        <p className="text-muted-foreground">Top confident AI plays for today.</p>
      </div>
      <PicksFeed />
    </div>
  );
}
