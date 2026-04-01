import { useApp } from "@/context/AppContext";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Slider } from "@/components/ui/slider";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

const COLORS = [
  "hsl(25, 55%, 35%)",
  "hsl(140, 25%, 32%)",
  "hsl(16, 65%, 50%)",
  "hsl(42, 78%, 60%)",
  "hsl(30, 20%, 55%)",
];

export default function Budget() {
  const { totalBudget, setTotalBudget, budgetBreakdown, setBudgetCategory, cart } = useApp();
  const cartTotal = cart.reduce((s, c) => s + c.material.price * c.quantity, 0);

  const pieData = Object.entries(budgetBreakdown).map(([name, value]) => ({ name, value: (value / 100) * totalBudget }));
  const barData = Object.entries(budgetBreakdown).map(([name, value]) => ({ name, allocated: (value / 100) * totalBudget, percentage: value }));
  const totalPercent = Object.values(budgetBreakdown).reduce((s, v) => s + v, 0);

  return (
    <div className="container py-8">
      <h1 className="font-display text-3xl font-bold">Budget Planner</h1>
      <p className="mt-1 text-muted-foreground">Plan and manage your construction budget</p>

      <div className="mt-8 grid gap-6 lg:grid-cols-3">
        {/* Budget Input */}
        <Card className="lg:col-span-1">
          <CardHeader><CardTitle className="text-lg">Total Budget</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="text-3xl font-bold text-primary">₹{totalBudget.toLocaleString()}</div>
            <Input type="number" value={totalBudget} onChange={(e) => setTotalBudget(Number(e.target.value))} className="text-lg" />
            <div className="space-y-4">
              {Object.entries(budgetBreakdown).map(([cat, pct]) => (
                <div key={cat}>
                  <div className="flex justify-between text-sm">
                    <span>{cat}</span>
                    <span className="font-medium">{pct}% — ₹{((pct / 100) * totalBudget).toLocaleString()}</span>
                  </div>
                  <Slider value={[pct]} min={0} max={100} step={1} onValueChange={([v]) => setBudgetCategory(cat, v)} className="mt-1" />
                </div>
              ))}
            </div>
            {totalPercent !== 100 && (
              <p className="text-sm text-destructive">⚠ Total allocation is {totalPercent}% (should be 100%)</p>
            )}
            {cartTotal > 0 && (
              <div className="rounded-lg border bg-muted p-3">
                <p className="text-sm font-medium">Cart Spending: ₹{cartTotal.toLocaleString()}</p>
                <p className="text-xs text-muted-foreground">Material budget: ₹{((budgetBreakdown.Materials / 100) * totalBudget).toLocaleString()}</p>
                {cartTotal > (budgetBreakdown.Materials / 100) * totalBudget && (
                  <p className="mt-1 text-xs text-destructive font-medium">⚠ Exceeds material budget!</p>
                )}
              </div>
            )}
          </CardContent>
        </Card>

        {/* Charts */}
        <Card className="lg:col-span-2">
          <CardHeader><CardTitle className="text-lg">Budget Allocation</CardTitle></CardHeader>
          <CardContent>
            <div className="grid gap-6 md:grid-cols-2">
              <div>
                <h4 className="mb-2 text-center text-sm font-medium text-muted-foreground">Distribution</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <PieChart>
                    <Pie data={pieData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={90} label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`} labelLine={false} fontSize={11}>
                      {pieData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Pie>
                    <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div>
                <h4 className="mb-2 text-center text-sm font-medium text-muted-foreground">Breakdown</h4>
                <ResponsiveContainer width="100%" height={250}>
                  <BarChart data={barData} layout="vertical">
                    <XAxis type="number" tickFormatter={(v) => `₹${(v / 100000).toFixed(1)}L`} fontSize={11} />
                    <YAxis type="category" dataKey="name" width={90} fontSize={11} />
                    <Tooltip formatter={(value: number) => `₹${value.toLocaleString()}`} />
                    <Bar dataKey="allocated" radius={[0, 4, 4, 0]}>
                      {barData.map((_, i) => <Cell key={i} fill={COLORS[i % COLORS.length]} />)}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
