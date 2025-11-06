import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Search, Loader2 } from 'lucide-react';
import StatusBadge from './StatusBadge';

interface Candidate {
  id: string;
  nome: string;
  cpf: string;
  statusVerificacao: 'processando' | 'aprovada' | 'rejeitada' | 'revisar' | 'erro';
  totalProcessos: number;
  processosCriminais: number;
  motivoRejeicao?: string;
  ultimaConsulta: string;
}

export default function CandidateVerification() {
  const [cpf, setCpf] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<Candidate | null>(null);

  const handleSearch = async () => {
    if (!cpf) return;
    
    setLoading(true);
    console.log('Buscando candidata com CPF:', cpf);
    
    // Simular busca
    setTimeout(() => {
      //todo: remove mock functionality
      const mockResult: Candidate = {
        id: '123',
        nome: 'Maria da Silva Santos',
        cpf: cpf,
        statusVerificacao: cpf.includes('1') ? 'aprovada' : cpf.includes('2') ? 'rejeitada' : 'revisar',
        totalProcessos: cpf.includes('1') ? 2 : cpf.includes('2') ? 15 : 8,
        processosCriminais: cpf.includes('2') ? 1 : 0,
        motivoRejeicao: cpf.includes('2') ? '1 processo(s) criminal(is) encontrado(s)' : undefined,
        ultimaConsulta: new Date().toISOString()
      };
      
      setResult(mockResult);
      setLoading(false);
    }, 1500);
  };

  return (
    <Card data-testid="card-candidate-verification">
      <CardHeader>
        <CardTitle className="text-lg">Verificação de Candidata</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="cpf">CPF da Candidata</Label>
          <div className="flex gap-2">
            <Input
              id="cpf"
              placeholder="000.000.000-00"
              value={cpf}
              onChange={(e) => setCpf(e.target.value)}
              className="font-mono"
              data-testid="input-cpf-search"
            />
            <Button 
              onClick={handleSearch} 
              disabled={loading || !cpf}
              data-testid="button-search-cpf"
            >
              {loading ? (
                <Loader2 className="h-4 w-4 animate-spin" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </Button>
          </div>
        </div>

        {result && (
          <div className="space-y-4 p-4 rounded-lg bg-muted/30 border" data-testid="result-candidate">
            <div className="flex items-start justify-between gap-4 flex-wrap">
              <div>
                <h3 className="font-semibold">{result.nome}</h3>
                <p className="text-sm text-muted-foreground font-mono">{result.cpf}</p>
              </div>
              <StatusBadge status={result.statusVerificacao} />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <p className="text-xs text-muted-foreground">Total de Processos</p>
                <p className="text-2xl font-bold">{result.totalProcessos}</p>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Processos Criminais</p>
                <p className={`text-2xl font-bold ${result.processosCriminais > 0 ? 'text-red-600 dark:text-red-500' : ''}`}>
                  {result.processosCriminais}
                </p>
              </div>
            </div>

            {result.motivoRejeicao && (
              <div className="p-3 rounded-md bg-red-50 dark:bg-red-950/20 border border-red-200 dark:border-red-900">
                <p className="text-sm text-red-800 dark:text-red-400">
                  <strong>Motivo:</strong> {result.motivoRejeicao}
                </p>
              </div>
            )}

            <p className="text-xs text-muted-foreground">
              Última consulta: {new Date(result.ultimaConsulta).toLocaleString('pt-BR')}
            </p>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
