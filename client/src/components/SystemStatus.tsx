import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, Clock, Database } from 'lucide-react';

interface SystemStatusProps {
  apiStatus: 'online' | 'offline';
  lastSync: string;
  nextSync: string;
  cronActive: boolean;
}

export default function SystemStatus({ apiStatus, lastSync, nextSync, cronActive }: SystemStatusProps) {
  return (
    <Card data-testid="card-system-status">
      <CardHeader>
        <CardTitle className="text-lg">Status do Sistema</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Database className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">API DataJud</span>
          </div>
          <Badge 
            className={apiStatus === 'online' ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-red-500 hover:bg-red-600 text-white'}
            data-testid="badge-api-status"
          >
            {apiStatus === 'online' ? 'Online' : 'Offline'}
          </Badge>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CheckCircle className="h-4 w-4 text-muted-foreground" />
            <span className="text-sm">Cron Job</span>
          </div>
          <Badge 
            className={cronActive ? 'bg-green-500 hover:bg-green-600 text-white' : 'bg-gray-500 hover:bg-gray-600 text-white'}
            data-testid="badge-cron-status"
          >
            {cronActive ? 'Ativo' : 'Inativo'}
          </Badge>
        </div>

        <div className="pt-2 border-t space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Última sincronização</span>
            <span className="text-sm font-mono">{lastSync}</span>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">Próxima sincronização</span>
            <span className="text-sm font-mono flex items-center gap-1">
              <Clock className="h-3 w-3" />
              {nextSync}
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
