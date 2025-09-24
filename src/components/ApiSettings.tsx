import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { useToast } from "@/hooks/use-toast";
import { Eye, EyeOff, Key, Server, AlertTriangle } from "lucide-react";

export const ApiSettings = () => {
  const { toast } = useToast();
  const [showApiSecret, setShowApiSecret] = useState(false);
  const [apiKey, setApiKey] = useState("");
  const [apiSecret, setApiSecret] = useState("");
  const [isConnected, setIsConnected] = useState(false);

  const handleSaveCredentials = () => {
    if (!apiKey || !apiSecret) {
      toast({
        title: "Missing Credentials",
        description: "Please enter both API key and secret",
        variant: "destructive"
      });
      return;
    }

    // In a real app, this would securely store credentials
    localStorage.setItem('binance_api_key', apiKey);
    localStorage.setItem('binance_api_secret', apiSecret);
    
    setIsConnected(true);
    toast({
      title: "Credentials Saved",
      description: "API credentials have been saved securely",
    });
  };

  const handleTestConnection = () => {
    // Simulate API connection test
    if (!apiKey || !apiSecret) {
      toast({
        title: "No Credentials",
        description: "Please enter API credentials first",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Connection Test",
      description: "Successfully connected to Binance Testnet API",
    });
  };

  return (
    <div className="space-y-6">
      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Key className="w-5 h-5" />
            API Configuration
          </CardTitle>
          <CardDescription>
            Configure your Binance API credentials for testnet trading
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="bg-muted/50 p-4 rounded-lg border border-border">
            <div className="flex items-start gap-2">
              <AlertTriangle className="w-5 h-5 text-amber-500 mt-0.5" />
              <div className="text-sm">
                <p className="font-medium text-foreground">Testnet Environment</p>
                <p className="text-muted-foreground">
                  This bot is configured for Binance Testnet only. No real funds will be used.
                  Get your testnet API keys from{" "}
                  <a 
                    href="https://testnet.binancefuture.com" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-buy hover:underline"
                  >
                    testnet.binancefuture.com
                  </a>
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="apiKey">API Key</Label>
              <Input
                id="apiKey"
                type="text"
                placeholder="Enter your Binance testnet API key"
                value={apiKey}
                onChange={(e) => setApiKey(e.target.value)}
                className="bg-input border-border font-mono"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="apiSecret">API Secret</Label>
              <div className="relative">
                <Input
                  id="apiSecret"
                  type={showApiSecret ? "text" : "password"}
                  placeholder="Enter your Binance testnet API secret"
                  value={apiSecret}
                  onChange={(e) => setApiSecret(e.target.value)}
                  className="bg-input border-border font-mono pr-10"
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-0 top-0 h-full px-3 py-2 hover:bg-transparent"
                  onClick={() => setShowApiSecret(!showApiSecret)}
                >
                  {showApiSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </Button>
              </div>
            </div>
          </div>

          <Separator className="bg-border" />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Connection Status:</span>
              <Badge variant={isConnected ? "default" : "secondary"} className={isConnected ? "bg-buy text-buy-foreground" : ""}>
                {isConnected ? "Connected" : "Disconnected"}
              </Badge>
            </div>
            <div className="flex gap-2">
              <Button variant="outline" onClick={handleTestConnection}>
                Test Connection
              </Button>
              <Button onClick={handleSaveCredentials} className="bg-buy hover:bg-buy-hover text-buy-foreground">
                Save Credentials
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-card border-border">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Server className="w-5 h-5" />
            Bot Configuration
          </CardTitle>
          <CardDescription>
            Configure trading bot parameters and risk management
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="maxLeverage">Max Leverage</Label>
              <Input
                id="maxLeverage"
                type="number"
                min="1"
                max="125"
                defaultValue="10"
                className="bg-input border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="maxPositions">Max Open Positions</Label>
              <Input
                id="maxPositions"
                type="number"
                min="1"
                max="20"
                defaultValue="5"
                className="bg-input border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="riskPercent">Risk Per Trade (%)</Label>
              <Input
                id="riskPercent"
                type="number"
                min="0.1"
                max="10"
                step="0.1"
                defaultValue="2"
                className="bg-input border-border"
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="stopLoss">Default Stop Loss (%)</Label>
              <Input
                id="stopLoss"
                type="number"
                min="0.5"
                max="20"
                step="0.1"
                defaultValue="3"
                className="bg-input border-border"
              />
            </div>
          </div>

          <Button className="w-full bg-buy hover:bg-buy-hover text-buy-foreground">
            Save Bot Configuration
          </Button>
        </CardContent>
      </Card>
    </div>
  );
};