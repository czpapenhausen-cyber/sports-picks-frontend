import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const mockHistory = [
  { id: 1, date: "Today", matchup: "LAL @ GSW", bet: "LAL -3.5", odds: "-110", stake: "$100", toWin: "$90.91", result: "PENDING" },
  { id: 2, date: "Yesterday", matchup: "NYK @ PHI", bet: "NYK ML", odds: "+120", stake: "$50", toWin: "$60.00", result: "WON" },
  { id: 3, date: "Yesterday", matchup: "BOS @ MIA", bet: "Over 210.5", odds: "-115", stake: "$100", toWin: "$86.96", result: "LOST" }
];

export function BetHistoryFeed() {
  return (
    <div className="space-y-3">
      {mockHistory.map((bet) => (
        <Card key={bet.id} className="overflow-hidden shadow-sm border-l-4" style={{ borderLeftColor: bet.result === 'WON' ? '#22c55e' : bet.result === 'LOST' ? '#ef4444' : '#eab308' }}>
          <CardContent className="p-4 flex justify-between items-center">
            <div>
              <div className="flex items-center space-x-2 mb-1">
                <span className="text-xs text-muted-foreground uppercase tracking-wider font-semibold">{bet.date}</span>
                <span className="text-xs font-medium">• {bet.matchup}</span>
              </div>
              <p className="font-bold text-[15px] tracking-tight text-foreground">{bet.bet} <span className="text-muted-foreground font-normal ml-1 bg-muted px-1.5 py-0.5 rounded-sm text-xs">{bet.odds}</span></p>
              <p className="text-xs mt-1.5 text-muted-foreground">Stake: <span className="font-semibold text-foreground">{bet.stake}</span> | To Win: <span className="font-semibold text-foreground">{bet.toWin}</span></p>
            </div>
            <div className="ml-2">
              <Badge 
                variant={bet.result === 'WON' ? 'default' : bet.result === 'LOST' ? 'destructive' : 'secondary'}
                className={`font-bold px-2 py-0.5 text-[10px] ${bet.result === 'WON' ? 'bg-green-500 hover:bg-green-600' : ''}`}
              >
                {bet.result}
              </Badge>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
