import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { TradingButton } from "@/components/ui/trading-button";
import { TrendingUp, TrendingDown, X } from "lucide-react";

interface Position {
  id: string;
  symbol: string;
  side: "long" | "short";
  size: number;
  entryPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
  leverage: number;
}

const mockPositions: Position[] = [
  {
    id: "1",
    symbol: "BTCUSDT",
    side: "long",
    size: 0.1,
    entryPrice: 42800,
    currentPrice: 43250.50,
    pnl: 45.05,
    pnlPercent: 1.05,
    leverage: 10
  },
  {
    id: "2",
    symbol: "ETHUSDT",
    side: "short",
    size: 2.5,
    entryPrice: 2650,
    currentPrice: 2625.30,
    pnl: 61.75,
    pnlPercent: 2.33,
    leverage: 5
  },
  {
    id: "3",
    symbol: "SOLUSDT",
    side: "long",
    size: 50,
    entryPrice: 98.50,
    currentPrice: 96.20,
    pnl: -115.00,
    pnlPercent: -2.34,
    leverage: 3
  }
];

export const PositionsTable = () => {
  const handleClosePosition = (position: Position) => {
    console.log("Closing position:", position.id);
    // Implementation for closing position
  };

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>Open Positions</CardTitle>
        <CardDescription>
          Manage your active futures positions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border">
                <TableHead>Symbol</TableHead>
                <TableHead>Side</TableHead>
                <TableHead>Size</TableHead>
                <TableHead>Entry Price</TableHead>
                <TableHead>Current Price</TableHead>
                <TableHead>P&L (USDT)</TableHead>
                <TableHead>P&L %</TableHead>
                <TableHead>Leverage</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockPositions.map((position) => (
                <TableRow key={position.id} className="border-border">
                  <TableCell className="font-medium">
                    {position.symbol}
                  </TableCell>
                  <TableCell>
                    <Badge 
                      variant="outline" 
                      className={position.side === "long" ? "text-buy border-buy" : "text-sell border-sell"}
                    >
                      {position.side === "long" ? (
                        <TrendingUp className="w-3 h-3 mr-1" />
                      ) : (
                        <TrendingDown className="w-3 h-3 mr-1" />
                      )}
                      {position.side.toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>{position.size}</TableCell>
                  <TableCell>${position.entryPrice.toLocaleString()}</TableCell>
                  <TableCell>${position.currentPrice.toLocaleString()}</TableCell>
                  <TableCell className={position.pnl >= 0 ? "text-profit" : "text-loss"}>
                    ${position.pnl >= 0 ? '+' : ''}{position.pnl.toFixed(2)}
                  </TableCell>
                  <TableCell className={position.pnl >= 0 ? "text-profit" : "text-loss"}>
                    {position.pnlPercent >= 0 ? '+' : ''}{position.pnlPercent.toFixed(2)}%
                  </TableCell>
                  <TableCell>{position.leverage}x</TableCell>
                  <TableCell>
                    <TradingButton
                      variant="sell-outline"
                      size="sm"
                      onClick={() => handleClosePosition(position)}
                    >
                      <X className="w-3 h-3" />
                      Close
                    </TradingButton>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        
        {mockPositions.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            No open positions
          </div>
        )}
      </CardContent>
    </Card>
  );
};