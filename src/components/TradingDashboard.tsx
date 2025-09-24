import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { TradingButton } from "@/components/ui/trading-button";
import { OrderForm } from "@/components/OrderForm";
import { PositionsTable } from "@/components/PositionsTable";
import { TradingChart } from "@/components/TradingChart";
import { ApiSettings } from "@/components/ApiSettings";
import { TrendingUp, TrendingDown, Activity, Settings, BarChart3 } from "lucide-react";

interface DashboardStats {
  totalPnL: number;
  totalVolume: number;
  winRate: number;
  activePositions: number;
}

const TradingDashboard = () => {
  const [stats] = useState<DashboardStats>({
    totalPnL: 1247.65,
    totalVolume: 125000,
    winRate: 68.5,
    activePositions: 3
  });

  const [activeTab, setActiveTab] = useState<"trade" | "positions" | "chart" | "settings">("trade");

  return (
    <div className="min-h-screen bg-background p-4 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Trading Bot Dashboard</h1>
          <p className="text-muted-foreground">Binance Futures Testnet</p>
        </div>
        <Badge variant="outline" className="bg-card border-buy text-buy">
          <Activity className="w-3 h-3 mr-1" />
          Connected
        </Badge>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardDescription>Total P&L</CardDescription>
            <CardTitle className={`text-2xl flex items-center gap-2 ${stats.totalPnL >= 0 ? 'text-profit' : 'text-loss'}`}>
              {stats.totalPnL >= 0 ? <TrendingUp className="w-5 h-5" /> : <TrendingDown className="w-5 h-5" />}
              ${stats.totalPnL >= 0 ? '+' : ''}{stats.totalPnL.toFixed(2)}
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardDescription>24h Volume</CardDescription>
            <CardTitle className="text-2xl text-foreground">
              ${stats.totalVolume.toLocaleString()}
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardDescription>Win Rate</CardDescription>
            <CardTitle className="text-2xl text-profit">
              {stats.winRate}%
            </CardTitle>
          </CardHeader>
        </Card>

        <Card className="bg-card border-border">
          <CardHeader className="pb-2">
            <CardDescription>Active Positions</CardDescription>
            <CardTitle className="text-2xl text-foreground">
              {stats.activePositions}
            </CardTitle>
          </CardHeader>
        </Card>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-2">
        <TradingButton
          variant={activeTab === "trade" ? "buy" : "ghost"}
          onClick={() => setActiveTab("trade")}
        >
          Trade
        </TradingButton>
        <TradingButton
          variant={activeTab === "positions" ? "buy" : "ghost"}
          onClick={() => setActiveTab("positions")}
        >
          Positions
        </TradingButton>
        <TradingButton
          variant={activeTab === "chart" ? "buy" : "ghost"}
          onClick={() => setActiveTab("chart")}
        >
          <BarChart3 className="w-4 h-4" />
          Chart
        </TradingButton>
        <TradingButton
          variant={activeTab === "settings" ? "buy" : "ghost"}
          onClick={() => setActiveTab("settings")}
        >
          <Settings className="w-4 h-4" />
          Settings
        </TradingButton>
      </div>

      {/* Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {activeTab === "trade" && (
          <>
            <div className="lg:col-span-1">
              <OrderForm />
            </div>
            <div className="lg:col-span-2">
              <TradingChart />
            </div>
          </>
        )}
        
        {activeTab === "positions" && (
          <div className="lg:col-span-3">
            <PositionsTable />
          </div>
        )}
        
        {activeTab === "chart" && (
          <div className="lg:col-span-3">
            <TradingChart />
          </div>
        )}
        
        {activeTab === "settings" && (
          <div className="lg:col-span-3">
            <ApiSettings />
          </div>
        )}
      </div>
    </div>
  );
};

export default TradingDashboard;