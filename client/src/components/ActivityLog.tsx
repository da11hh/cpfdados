import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import { CheckCircle2, XCircle, AlertCircle, Clock, Database } from 'lucide-react';

interface LogEntry {
  id: string;
  type: 'success' | 'error' | 'warning' | 'info';
  message: string;
  timestamp: string;
  details?: string;
}

interface ActivityLogProps {
  entries: LogEntry[];
  maxHeight?: string;
}

const iconMap = {
  success: CheckCircle2,
  error: XCircle,
  warning: AlertCircle,
  info: Database
};

const colorMap = {
  success: 'text-green-600 dark:text-green-500',
  error: 'text-red-600 dark:text-red-500',
  warning: 'text-yellow-600 dark:text-yellow-500',
  info: 'text-blue-600 dark:text-blue-500'
};

export default function ActivityLog({ entries, maxHeight = "400px" }: ActivityLogProps) {
  return (
    <Card data-testid="card-activity-log">
      <CardHeader>
        <CardTitle className="text-lg flex items-center gap-2">
          <Clock className="h-5 w-5" />
          Log de Atividades
        </CardTitle>
      </CardHeader>
      <CardContent>
        <ScrollArea style={{ height: maxHeight }} className="pr-4">
          <div className="space-y-4">
            {entries.length === 0 ? (
              <p className="text-sm text-muted-foreground text-center py-8">
                Nenhuma atividade recente
              </p>
            ) : (
              entries.map((entry) => {
                const Icon = iconMap[entry.type];
                const color = colorMap[entry.type];

                return (
                  <div 
                    key={entry.id} 
                    className="flex gap-3 pb-4 border-b last:border-0"
                    data-testid={`log-entry-${entry.id}`}
                  >
                    <div className={`mt-0.5 ${color}`}>
                      <Icon className="h-5 w-5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <p className="text-sm font-medium">{entry.message}</p>
                      {entry.details && (
                        <p className="text-xs text-muted-foreground">{entry.details}</p>
                      )}
                      <p className="text-xs text-muted-foreground font-mono">
                        {new Date(entry.timestamp).toLocaleString('pt-BR')}
                      </p>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  );
}
