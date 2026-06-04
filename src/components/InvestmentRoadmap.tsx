import React, { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, ArrowUpRight, AlertTriangle, CheckCircle2 } from "lucide-react";
import { formatCurrency } from "@/lib/format";

interface Asset {
  id: string;
  name: string;
  replacement_cost: number;
  equity_lift: number; // Predicted value increase if replaced/upgraded
  health_score: number;
}

interface RoadmapProps {
  assets: Asset[];
}

export function InvestmentRoadmap({ assets }: RoadmapProps) {
  const roadmap = useMemo(() => {
    return assets
      .filter(a => a.health_score < 70) // Only items that actually need work
      .map(a => ({
        ...a,
        roi: (a.equity_lift / a.replacement_cost) * 100,
      }))
      .sort((a, b) => b.roi - a.roi); // Highest ROI first
  }, [assets]);

  const totalPotentialLift = roadmap.reduce((sum, a) => sum + a.equity_lift, 0);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Investment Roadmap</h2>
          <p className="text-muted-foreground text-sm">Prioritized upgrades based on Equity Velocity.</p>
        </div>
        <Card className="bg-primary text-primary-foreground px-4 py-2">
          <div className="flex items-center gap-2">
            <TrendingUp className="h-4 w-4" />
            <span className="text-xs font-medium uppercase">Total Potential Lift:</span>
            <span className="text-lg font-bold tabular-nums">{formatCurrency(totalPotentialLift)}</span>
          </div>
        </Card>
      </div>

      <div className="grid gap-4">
        {roadmap.length > 0 ? roadmap.map((item, index) => (
          <Card key={item.id} className="group border-border/60 hover:border-primary/40 transition-all overflow-hidden">
            <CardContent className="p-0">
              <div className="flex flex-col md:flex-row">
                <div className="p-4 flex items-center justify-center bg-muted/30 w-12 md:w-16 border-r border-border/60">
                  <span className="text-2xl font-bold text-muted-foreground/40 italic">#{index + 1}</span>
                </div>
                
                <div className="p-4 flex-1 grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Asset</p>
                    <p className="font-medium">{item.name}</p>
                  </div>
                  
                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Cost to Replace</p>
                    <p className="font-medium tabular-nums text-rose-600">-{formatCurrency(item.replacement_cost)}</p>
                  </div>

                  <div className="space-y-1">
                    <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">Equity Lift</p>
                    <p className="font-medium tabular-nums text-emerald-600">+{formatCurrency(item.equity_lift)}</p>
                  </div>

                  <div className="flex items-center justify-between gap-4">
                    <div className="text-right">
                      <p className="text-xs text-muted-foreground uppercase font-semibold tracking-wider">ROI</p>
                      <p className="text-lg font-bold tabular-nums text-primary">{item.roi.toFixed(1)}%</p>
                    </div>
                    <Button size="sm" className="gap-1 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                      Plan Work <ArrowUpRight className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        )) : (
          <div className="py-20 text-center border-2 border-dashed rounded-2xl text-muted-foreground">
            <CheckCircle2 className="h-12 w-12 mx-auto mb-4 opacity-20" />
            <p>Your assets are in peak health. No urgent upgrades needed!</p>
          </div>
        )}
      </div>
    </div>
  );
}
