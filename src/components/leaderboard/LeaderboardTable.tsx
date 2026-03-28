import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";

const mockLeaderboard = [
  { id: 1, name: "Cole", initials: "CP", record: "24-12-1", return: "+14.5%", profit: "+$1,450", rank: 1 },
  { id: 2, name: "SharpBettor", initials: "SB", record: "18-10-0", return: "+8.2%", profit: "+$820", rank: 2 },
  { id: 3, name: "FadeMe", initials: "FM", record: "4-22-0", return: "-45.0%", profit: "-$4,500", rank: 3 }
];

export function LeaderboardTable() {
  return (
    <div className="rounded-md border bg-card/80 shadow-sm overflow-hidden">
      <Table>
        <TableHeader className="bg-muted">
          <TableRow>
            <TableHead className="w-[40px] text-center px-2">#</TableHead>
            <TableHead>Bettor</TableHead>
            <TableHead>Record</TableHead>
            <TableHead className="text-right">Profit</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {mockLeaderboard.map((user) => (
            <TableRow key={user.id}>
              <TableCell className="font-medium text-center px-1">
                {user.rank === 1 ? '🥇' : user.rank === 2 ? '🥈' : user.rank === 3 ? '🥉' : user.rank}
              </TableCell>
              <TableCell className="px-2">
                <div className="flex items-center space-x-2">
                  <Avatar className="h-6 w-6 border-2 border-background shadow-sm">
                    <AvatarFallback className="text-[10px] bg-primary/10 text-primary font-bold">{user.initials}</AvatarFallback>
                  </Avatar>
                  <span className="font-semibold text-sm tracking-tight">{user.name}</span>
                </div>
              </TableCell>
              <TableCell className="text-xs text-muted-foreground whitespace-nowrap px-2 font-mono">{user.record}</TableCell>
              <TableCell className="text-right px-2">
                <Badge variant={user.profit.startsWith('+') ? "default" : "destructive"} className="text-[10px] font-bold px-1.5 min-w-[50px] justify-center">
                  {user.profit}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
