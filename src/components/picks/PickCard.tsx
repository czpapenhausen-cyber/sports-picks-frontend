import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { TrendingUp, Flame } from "lucide-react";
import Link from "next/link";

export interface Pick {
  id: string;
  sport: string;
  matchup: string;
  selection: string;
  market: string;
  confidence: number;
  odds: string;
  startTime: string;
}

export function PickCard({ pick }: { pick: Pick }) {
  const isHighConfidence = pick.confidence >= 80;

  return (
    <Card className="w-full overflow-hidden border-l-4 shadow-sm" style={{ borderLeftColor: isHighConfidence ? '#ef4444' : '#3b82f6' }}>
      <CardHeader className="pb-2 flex flex-row items-start justify-between">
        <div>
          <div className="flex items-center space-x-2 mb-1">
            <Badge variant="secondary" className="text-[10px] uppercase tracking-wider px-1.5 py-0">{pick.sport}</Badge>
            <span className="text-xs text-muted-foreground font-medium">
              {new Date(pick.startTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
            </span>
          </div>
          <h3 className="font-semibold text-sm leading-tight text-foreground">{pick.matchup}</h3>
        </div>
        <div className="flex flex-col items-end">
          <div className="flex flex-row items-center">
            {isHighConfidence && <Flame className="w-4 h-4 text-red-500 mr-1" />}
            <span className="text-2xl font-black tabular-nums tracking-tighter" style={{ color: isHighConfidence ? '#ef4444' : 'inherit' }}>
              {pick.confidence}%
            </span>
          </div>
          <span className="text-[10px] text-muted-foreground uppercase font-semibold">Win Prob</span>
        </div>
      </CardHeader>
      <CardContent className="pb-3">
        <div className="bg-muted/50 rounded-lg p-3 flex justify-between items-center border border-border/50">
          <div>
            <p className="text-[10px] text-muted-foreground mb-0.5 uppercase tracking-wider font-semibold">{pick.market}</p>
            <p className="font-bold text-[15px]">{pick.selection}</p>
          </div>
          <div className="text-right">
            <Badge variant="outline" className="font-bold text-sm bg-background px-2 py-0.5 rounded-sm">
              {pick.odds}
            </Badge>
          </div>
        </div>
      </CardContent>
      <CardFooter className="pt-0">
        <Link href={`/log-bet?pickId=${pick.id}&odds=${encodeURIComponent(pick.odds)}`} className="w-full">
          <Button className="w-full font-semibold" variant={isHighConfidence ? "default" : "secondary"}>
            <TrendingUp className="w-4 h-4 mr-2" /> Log This Bet
          </Button>
        </Link>
      </CardFooter>
    </Card>
  );
}
