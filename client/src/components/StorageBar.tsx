import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";

interface StorageInstance {
  name: string;
  tribunals: string[];
  usedMB: number;
  totalMB: number;
  processCount: number;
}

interface StorageBarProps {
  instances: StorageInstance[];
}

export default function StorageBar({ instances }: StorageBarProps) {
  const totalUsed = instances.reduce((acc, inst) => acc + inst.usedMB, 0);
  const totalCapacity = instances.reduce((acc, inst) => acc + inst.totalMB, 0);
  const overallPercentage = (totalUsed / totalCapacity) * 100;

  return (
    <Card data-testid="card-storage-monitor">
      <CardHeader>
        <CardTitle className="text-lg">Monitor de Armazenamento</CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium">Total Geral</span>
            <span className="text-sm text-muted-foreground font-mono">
              {totalUsed.toFixed(0)} MB / {totalCapacity} MB ({overallPercentage.toFixed(1)}%)
            </span>
          </div>
          <Progress value={overallPercentage} className="h-3" data-testid="progress-storage-total" />
        </div>

        <div className="space-y-4">
          {instances.map((instance, idx) => {
            const percentage = (instance.usedMB / instance.totalMB) * 100;
            const isNearLimit = percentage > 80;

            return (
              <div key={idx} className="space-y-2" data-testid={`storage-instance-${idx}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm font-medium">{instance.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {instance.tribunals.join(', ')} • {instance.processCount.toLocaleString('pt-BR')} processos
                    </p>
                  </div>
                  <span className={`text-sm font-mono ${isNearLimit ? 'text-red-600 dark:text-red-500' : 'text-muted-foreground'}`}>
                    {percentage.toFixed(1)}%
                  </span>
                </div>
                <Progress 
                  value={percentage} 
                  className="h-2" 
                  data-testid={`progress-storage-${idx}`}
                />
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
