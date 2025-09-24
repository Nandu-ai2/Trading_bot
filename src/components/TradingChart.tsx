import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from "recharts";

// Mock price data
const priceData = [
  { time: "09:00", price: 42800 },
  { time: "09:15", price: 42950 },
  { time: "09:30", price: 43100 },
  { time: "09:45", price: 42850 },
  { time: "10:00", price: 43200 },
  { time: "10:15", price: 43350 },
  { time: "10:30", price: 43150 },
  { time: "10:45", price: 43400 },
  { time: "11:00", price: 43250 },
  { time: "11:15", price: 43180 },
  { time: "11:30", price: 43420 },
  { time: "11:45", price: 43380 },
  { time: "12:00", price: 43250 },
];

export const TradingChart = () => {
  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle>BTC/USDT Price Chart</CardTitle>
        <CardDescription>
          Real-time price movements on Binance Futures
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[400px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--chart-grid))" />
              <XAxis 
                dataKey="time" 
                stroke="hsl(var(--chart-text))"
                fontSize={12}
              />
              <YAxis 
                stroke="hsl(var(--chart-text))"
                fontSize={12}
                domain={['dataMin - 100', 'dataMax + 100']}
                tickFormatter={(value) => `$${value.toLocaleString()}`}
              />
              <Tooltip 
                contentStyle={{
                  backgroundColor: 'hsl(var(--popover))',
                  border: '1px solid hsl(var(--border))',
                  borderRadius: '6px',
                  color: 'hsl(var(--popover-foreground))'
                }}
                formatter={(value: number) => [`$${value.toLocaleString()}`, 'Price']}
                labelStyle={{ color: 'hsl(var(--muted-foreground))' }}
              />
              <Line 
                type="monotone" 
                dataKey="price" 
                stroke="hsl(var(--buy))" 
                strokeWidth={2}
                dot={false}
                activeDot={{ r: 4, fill: "hsl(var(--buy))" }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
        
        <div className="mt-4 grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
          <div className="text-center">
            <div className="text-muted-foreground">24h High</div>
            <div className="font-semibold text-profit">$43,580</div>
          </div>
          <div className="text-center">
            <div className="text-muted-foreground">24h Low</div>
            <div className="font-semibold text-loss">$42,120</div>
          </div>
          <div className="text-center">
            <div className="text-muted-foreground">24h Volume</div>
            <div className="font-semibold">145,280 BTC</div>
          </div>
          <div className="text-center">
            <div className="text-muted-foreground">24h Change</div>
            <div className="font-semibold text-profit">+2.34%</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};