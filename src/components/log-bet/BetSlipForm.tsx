"use client";
import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { Card, CardHeader, CardContent, CardFooter, CardDescription, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Label } from "@/components/ui/label";

export function BetSlipForm() {
  const searchParams = useSearchParams();
  const pickId = searchParams?.get("pickId") || "";
  const initialOdds = searchParams?.get("odds") || "-110";
  
  const [stake, setStake] = useState<string>("100");
  const [sportsbook, setSportsbook] = useState<string>("draftkings");
  const [odds, setOdds] = useState<string>(initialOdds);
  
  const handleSave = () => {
    // API logic will go here
    alert(`Logged $${stake} at ${odds} on ${sportsbook}!`);
  };

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Bet Details</CardTitle>
        <CardDescription>Enter your wager information below to track ROI.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-5">
        {pickId && (
          <div className="bg-muted p-3 rounded-md border text-sm text-muted-foreground flex items-center justify-between">
            <span>Linked Pick</span>
            <span className="font-mono font-bold text-foreground">#{pickId.slice(0, 4)}...</span>
          </div>
        )}
        <div className="space-y-2">
          <Label htmlFor="sportsbook">Sportsbook</Label>
          <Select value={sportsbook} onValueChange={(val) => setSportsbook(val || "")}>
            <SelectTrigger id="sportsbook">
              <SelectValue placeholder="Select sportsbook" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="draftkings">DraftKings</SelectItem>
              <SelectItem value="fanduel">FanDuel</SelectItem>
              <SelectItem value="prizepicks">PrizePicks</SelectItem>
              <SelectItem value="underdog">Underdog</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="stake">Stake ($)</Label>
            <Input 
              id="stake" 
              type="number" 
              placeholder="0.00" 
              value={stake} 
              onChange={(e) => setStake(e.target.value)} 
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="odds">Odds</Label>
            <Input 
              id="odds" 
              type="text" 
              value={odds} 
              onChange={(e) => setOdds(e.target.value)} 
            />
          </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button onClick={handleSave} className="w-full font-bold">Save Bet</Button>
      </CardFooter>
    </Card>
  );
}
