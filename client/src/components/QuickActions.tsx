import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { RefreshCw, Download, TestTube, Settings, Loader2 } from 'lucide-react';

export default function QuickActions() {
  const [loadingAction, setLoadingAction] = useState<string | null>(null);

  const handleAction = async (action: string) => {
    setLoadingAction(action);
    console.log(`Ação ${action} executada`);
    
    setTimeout(() => {
      setLoadingAction(null);
    }, 2000);
  };

  return (
    <Card data-testid="card-quick-actions">
      <CardHeader>
        <CardTitle className="text-lg">Ações Rápidas</CardTitle>
      </CardHeader>
      <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <Button 
          variant="outline" 
          className="justify-start gap-2"
          onClick={() => handleAction('atualizar')}
          disabled={loadingAction !== null}
          data-testid="button-force-update"
        >
          {loadingAction === 'atualizar' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <RefreshCw className="h-4 w-4" />
          )}
          Forçar Atualização
        </Button>

        <Button 
          variant="outline" 
          className="justify-start gap-2"
          onClick={() => handleAction('download')}
          disabled={loadingAction !== null}
          data-testid="button-download-initial"
        >
          {loadingAction === 'download' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Download className="h-4 w-4" />
          )}
          Download Inicial
        </Button>

        <Button 
          variant="outline" 
          className="justify-start gap-2"
          onClick={() => handleAction('testar')}
          disabled={loadingAction !== null}
          data-testid="button-test-connections"
        >
          {loadingAction === 'testar' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <TestTube className="h-4 w-4" />
          )}
          Testar Conexões
        </Button>

        <Button 
          variant="outline" 
          className="justify-start gap-2"
          onClick={() => handleAction('configurar')}
          disabled={loadingAction !== null}
          data-testid="button-settings"
        >
          {loadingAction === 'configurar' ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            <Settings className="h-4 w-4" />
          )}
          Configurações
        </Button>
      </CardContent>
    </Card>
  );
}
