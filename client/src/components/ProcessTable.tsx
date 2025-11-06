import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, ChevronLeft, ChevronRight } from 'lucide-react';
import StatusBadge, { StatusType } from './StatusBadge';

interface Process {
  id: string;
  numero: string;
  tribunal: string;
  tipo: StatusType;
  dataAjuizamento: string;
  partes: string[];
}

interface ProcessTableProps {
  processes: Process[];
  title?: string;
}

export default function ProcessTable({ processes, title = "Processos Recentes" }: ProcessTableProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const filteredProcesses = processes.filter(p => 
    p.numero.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.tribunal.toLowerCase().includes(searchTerm.toLowerCase()) ||
    p.partes.some(parte => parte.toLowerCase().includes(searchTerm.toLowerCase()))
  );

  const totalPages = Math.ceil(filteredProcesses.length / itemsPerPage);
  const startIdx = (currentPage - 1) * itemsPerPage;
  const paginatedProcesses = filteredProcesses.slice(startIdx, startIdx + itemsPerPage);

  return (
    <Card data-testid="card-process-table">
      <CardHeader>
        <div className="flex items-center justify-between gap-4 flex-wrap">
          <CardTitle className="text-lg">{title}</CardTitle>
          <div className="relative w-full sm:w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Buscar processos..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setCurrentPage(1);
              }}
              className="pl-9"
              data-testid="input-process-search"
            />
          </div>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b text-sm text-muted-foreground">
                <th className="text-left py-3 px-2 font-medium">Número</th>
                <th className="text-left py-3 px-2 font-medium">Tribunal</th>
                <th className="text-left py-3 px-2 font-medium">Tipo</th>
                <th className="text-left py-3 px-2 font-medium">Data</th>
                <th className="text-left py-3 px-2 font-medium">Partes</th>
              </tr>
            </thead>
            <tbody>
              {paginatedProcesses.length === 0 ? (
                <tr>
                  <td colSpan={5} className="text-center py-8 text-muted-foreground">
                    Nenhum processo encontrado
                  </td>
                </tr>
              ) : (
                paginatedProcesses.map((process) => (
                  <tr 
                    key={process.id} 
                    className="border-b hover-elevate"
                    data-testid={`row-process-${process.id}`}
                  >
                    <td className="py-3 px-2">
                      <code className="text-sm font-mono">{process.numero}</code>
                    </td>
                    <td className="py-3 px-2 text-sm">{process.tribunal}</td>
                    <td className="py-3 px-2">
                      <StatusBadge status={process.tipo} />
                    </td>
                    <td className="py-3 px-2 text-sm text-muted-foreground">
                      {new Date(process.dataAjuizamento).toLocaleDateString('pt-BR')}
                    </td>
                    <td className="py-3 px-2 text-sm text-muted-foreground max-w-xs truncate">
                      {process.partes.join(', ')}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

        {totalPages > 1 && (
          <div className="flex items-center justify-between mt-4 pt-4 border-t">
            <p className="text-sm text-muted-foreground">
              Página {currentPage} de {totalPages}
            </p>
            <div className="flex gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                data-testid="button-page-prev"
              >
                <ChevronLeft className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                data-testid="button-page-next"
              >
                <ChevronRight className="h-4 w-4" />
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
