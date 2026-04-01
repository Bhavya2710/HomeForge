import { workProgress } from "@/data/mockData";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, Clock, Circle } from "lucide-react";

const statusConfig = {
  Completed: { icon: CheckCircle2, color: "text-secondary", bg: "bg-secondary/10" },
  "In Progress": { icon: Clock, color: "text-accent", bg: "bg-accent/10" },
  "Not Started": { icon: Circle, color: "text-muted-foreground", bg: "bg-muted" },
};

export default function ProjectProgress() {
  const overall = Math.round(workProgress.reduce((s, p) => s + p.percentage, 0) / workProgress.length);

  return (
    <div className="container py-8">
      <h1 className="font-display text-3xl font-bold">Project Progress</h1>
      <p className="mt-1 text-muted-foreground">Track every phase of your construction</p>

      <Card className="mt-8">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-display text-lg font-semibold">Overall Completion</h3>
              <p className="text-sm text-muted-foreground">My Dream Home Project</p>
            </div>
            <span className="text-3xl font-bold text-primary">{overall}%</span>
          </div>
          <Progress value={overall} className="mt-4 h-3" />
        </CardContent>
      </Card>

      <div className="mt-8 space-y-4">
        {workProgress.map((phase, i) => {
          const config = statusConfig[phase.status];
          const Icon = config.icon;
          return (
            <Card key={i} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="flex items-center gap-4 p-5">
                  {/* Timeline connector */}
                  <div className="flex flex-col items-center">
                    <div className={`flex h-10 w-10 items-center justify-center rounded-full ${config.bg}`}>
                      <Icon className={`h-5 w-5 ${config.color}`} />
                    </div>
                    {i < workProgress.length - 1 && <div className="mt-1 h-8 w-0.5 bg-border" />}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="font-display font-semibold">{phase.name}</h3>
                      <Badge variant={phase.status === "Completed" ? "default" : phase.status === "In Progress" ? "secondary" : "outline"}>
                        {phase.status}
                      </Badge>
                    </div>
                    <Progress value={phase.percentage} className="mt-2 h-2" />
                    <span className="mt-1 text-xs text-muted-foreground">{phase.percentage}% complete</span>
                  </div>
                  {phase.image && (
                    <img src={phase.image} alt={phase.name} className="hidden h-20 w-28 rounded-lg object-cover sm:block" />
                  )}
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
