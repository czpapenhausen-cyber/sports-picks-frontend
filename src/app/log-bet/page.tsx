import { BetSlipForm } from "@/components/log-bet/BetSlipForm";
import { Suspense } from "react";

export default function LogBetPage() {
  return (
    <div className="space-y-6 pb-8">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Log Bet</h1>
        <p className="text-muted-foreground">Record your action to track P/L.</p>
      </div>
      <Suspense fallback={<div className="animate-pulse bg-muted h-64 rounded-xl w-full"></div>}>
        <BetSlipForm />
      </Suspense>
    </div>
  );
}
