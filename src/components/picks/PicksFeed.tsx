"use client";
import { PickCard, Pick } from "./PickCard";

const mockPicks: Pick[] = [
  {
    id: "1",
    sport: "NBA",
    matchup: "Lakers @ Warriors",
    selection: "Lakers +3.5",
    market: "Point Spread",
    confidence: 88,
    odds: "-110",
    startTime: new Date(Date.now() + 3600000).toISOString()
  },
  {
    id: "2",
    sport: "NHL",
    matchup: "Bruins @ Maple Leafs",
    selection: "Over 5.5",
    market: "Total Goals",
    confidence: 76,
    odds: "-120",
    startTime: new Date(Date.now() + 7200000).toISOString()
  },
  {
    id: "3",
    sport: "MLB",
    matchup: "Yankees @ Red Sox",
    selection: "Yankees ML",
    market: "Moneyline",
    confidence: 82,
    odds: "-135",
    startTime: new Date(Date.now() + 10800000).toISOString()
  }
];

export function PicksFeed() {
  return (
    <div className="flex flex-col space-y-4">
      {mockPicks.map(pick => (
        <PickCard key={pick.id} pick={pick} />
      ))}
    </div>
  );
}
