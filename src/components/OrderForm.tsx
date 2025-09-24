import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { TradingButton } from "@/components/ui/trading-button";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import { useToast } from "@/hooks/use-toast";

interface OrderData {
  symbol: string;
  orderType: "market" | "limit" | "stop-limit";
  side: "buy" | "sell";
  quantity: string;
  price: string;
  leverage: string;
}

export const OrderForm = () => {
  const { toast } = useToast();
  const [orderData, setOrderData] = useState<OrderData>({
    symbol: "BTCUSDT",
    orderType: "market",
    side: "buy",
    quantity: "",
    price: "",
    leverage: "1"
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate form
    if (!orderData.quantity || parseFloat(orderData.quantity) <= 0) {
      toast({
        title: "Invalid Quantity",
        description: "Please enter a valid quantity",
        variant: "destructive"
      });
      return;
    }

    if (orderData.orderType === "limit" && (!orderData.price || parseFloat(orderData.price) <= 0)) {
      toast({
        title: "Invalid Price",
        description: "Please enter a valid price for limit orders",
        variant: "destructive"
      });
      return;
    }

    // Simulate order placement
    toast({
      title: "Order Placed",
      description: `${orderData.side.toUpperCase()} ${orderData.quantity} ${orderData.symbol} (${orderData.orderType})`,
      variant: "default"
    });

    // Reset quantity and price
    setOrderData(prev => ({ ...prev, quantity: "", price: "" }));
  };

  const currentPrice = 43250.50; // Mock current price
  const estimatedCost = orderData.quantity ? 
    (parseFloat(orderData.quantity) * (orderData.orderType === "market" ? currentPrice : parseFloat(orderData.price) || currentPrice)).toFixed(2) : 
    "0.00";

  return (
    <Card className="bg-card border-border">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          Place Order
          <Badge variant="outline" className="text-chart-text">
            Testnet
          </Badge>
        </CardTitle>
        <CardDescription>
          Execute trades on Binance Futures Testnet
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Symbol Selection */}
          <div className="space-y-2">
            <Label htmlFor="symbol">Symbol</Label>
            <Select 
              value={orderData.symbol} 
              onValueChange={(value) => setOrderData(prev => ({ ...prev, symbol: value }))}
            >
              <SelectTrigger className="bg-input border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="BTCUSDT">BTC/USDT</SelectItem>
                <SelectItem value="ETHUSDT">ETH/USDT</SelectItem>
                <SelectItem value="ADAUSDT">ADA/USDT</SelectItem>
                <SelectItem value="SOLUSDT">SOL/USDT</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Order Type */}
          <div className="space-y-2">
            <Label htmlFor="orderType">Order Type</Label>
            <Select 
              value={orderData.orderType} 
              onValueChange={(value: "market" | "limit" | "stop-limit") => setOrderData(prev => ({ ...prev, orderType: value }))}
            >
              <SelectTrigger className="bg-input border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="market">Market</SelectItem>
                <SelectItem value="limit">Limit</SelectItem>
                <SelectItem value="stop-limit">Stop-Limit</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Price Input (for limit orders) */}
          {orderData.orderType !== "market" && (
            <div className="space-y-2">
              <Label htmlFor="price">Price (USDT)</Label>
              <Input
                id="price"
                type="number"
                step="0.01"
                placeholder="Enter price"
                value={orderData.price}
                onChange={(e) => setOrderData(prev => ({ ...prev, price: e.target.value }))}
                className="bg-input border-border"
              />
            </div>
          )}

          {/* Quantity */}
          <div className="space-y-2">
            <Label htmlFor="quantity">Quantity ({orderData.symbol.replace('USDT', '')})</Label>
            <Input
              id="quantity"
              type="number"
              step="0.001"
              placeholder="Enter quantity"
              value={orderData.quantity}
              onChange={(e) => setOrderData(prev => ({ ...prev, quantity: e.target.value }))}
              className="bg-input border-border"
            />
          </div>

          {/* Leverage */}
          <div className="space-y-2">
            <Label htmlFor="leverage">Leverage</Label>
            <Select 
              value={orderData.leverage} 
              onValueChange={(value) => setOrderData(prev => ({ ...prev, leverage: value }))}
            >
              <SelectTrigger className="bg-input border-border">
                <SelectValue />
              </SelectTrigger>
              <SelectContent className="bg-popover border-border">
                <SelectItem value="1">1x</SelectItem>
                <SelectItem value="2">2x</SelectItem>
                <SelectItem value="5">5x</SelectItem>
                <SelectItem value="10">10x</SelectItem>
                <SelectItem value="20">20x</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <Separator className="bg-border" />

          {/* Order Summary */}
          <div className="space-y-2 text-sm">
            <div className="flex justify-between text-muted-foreground">
              <span>Current Price:</span>
              <span>${currentPrice.toLocaleString()}</span>
            </div>
            <div className="flex justify-between text-muted-foreground">
              <span>Estimated Cost:</span>
              <span>${estimatedCost} USDT</span>
            </div>
          </div>

          {/* Buy/Sell Buttons */}
          <div className="grid grid-cols-2 gap-2">
            <TradingButton
              type="button"
              variant="buy"
              onClick={() => {
                setOrderData(prev => ({ ...prev, side: "buy" }));
                handleSubmit(new Event('submit') as any);
              }}
              className="w-full"
            >
              Buy / Long
            </TradingButton>
            <TradingButton
              type="button"
              variant="sell"
              onClick={() => {
                setOrderData(prev => ({ ...prev, side: "sell" }));
                handleSubmit(new Event('submit') as any);
              }}
              className="w-full"
            >
              Sell / Short
            </TradingButton>
          </div>
        </form>
      </CardContent>
    </Card>
  );
};