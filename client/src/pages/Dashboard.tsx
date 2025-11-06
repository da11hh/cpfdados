import { useState } from 'react';
import { Database, Activity, AlertCircle, HardDrive, Moon, Sun } from 'lucide-react';
import { Button } from "@/components/ui/button";
import StatCard from '@/components/StatCard';
import StorageBar from '@/components/StorageBar';
import ProcessTable from '@/components/ProcessTable';
import CandidateVerification from '@/components/CandidateVerification';
import ActivityLog from '@/components/ActivityLog';
import QuickActions from '@/components/QuickActions';
import SystemStatus from '@/components/SystemStatus';

export default function Dashboard() {
  const [darkMode, setDarkMode] = useState(false);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
    document.documentElement.classList.toggle('dark');
    console.log('Dark mode toggled:', !darkMode);
  };

  //todo: remove mock functionality
  const mockStorageInstances = [
    {
      name: 'Supabase 1',
      tribunals: ['TJSP', 'TJRJ'],
      usedMB: 420,
      totalMB: 500,
      processCount: 52340
    },
    {
      name: 'Supabase 2',
      tribunals: ['TJMG', 'TRF3'],
      usedMB: 380,
      totalMB: 500,
      processCount: 48120
    },
    {
      name: 'Supabase 3',
      tribunals: ['TRT2', 'Outros'],
      usedMB: 220,
      totalMB: 500,
      processCount: 27083
    }
  ];

  //todo: remove mock functionality
  const mockProcesses = [
    {
      id: '1',
      numero: '1000123-45.2023.8.26.0100',
      tribunal: 'TJSP',
      tipo: 'processando' as const,
      dataAjuizamento: '2023-11-15',
      partes: ['João Silva', 'Maria Santos']
    },
    {
      id: '2',
      numero: '0001234-56.2023.5.02.0001',
      tribunal: 'TRT2',
      tipo: 'aprovada' as const,
      dataAjuizamento: '2023-11-20',
      partes: ['Pedro Oliveira', 'Empresa XYZ Ltda']
    },
    {
      id: '3',
      numero: '5000567-89.2023.4.03.6100',
      tribunal: 'TRF3',
      tipo: 'rejeitada' as const,
      dataAjuizamento: '2023-12-10',
      partes: ['Ana Costa', 'União Federal']
    },
    {
      id: '4',
      numero: '1002345-67.2023.8.13.0024',
      tribunal: 'TJMG',
      tipo: 'revisar' as const,
      dataAjuizamento: '2024-01-05',
      partes: ['Carlos Souza', 'José Almeida']
    },
    {
      id: '5',
      numero: '0012456-78.2023.8.19.0001',
      tribunal: 'TJRJ',
      tipo: 'erro' as const,
      dataAjuizamento: '2024-01-12',
      partes: ['Lucia Fernandes']
    }
  ];

  //todo: remove mock functionality
  const mockLogEntries = [
    {
      id: '1',
      type: 'success' as const,
      message: 'Candidata aprovada automaticamente',
      details: 'Maria Silva - CPF: 123.456.789-00 - 0 processos criminais',
      timestamp: new Date(Date.now() - 5 * 60000).toISOString()
    },
    {
      id: '2',
      type: 'error' as const,
      message: 'Candidata rejeitada',
      details: 'João Santos - 2 processos criminais encontrados',
      timestamp: new Date(Date.now() - 15 * 60000).toISOString()
    },
    {
      id: '3',
      type: 'warning' as const,
      message: 'Candidata requer revisão manual',
      details: 'Ana Costa - 8 processos trabalhistas',
      timestamp: new Date(Date.now() - 30 * 60000).toISOString()
    },
    {
      id: '4',
      type: 'info' as const,
      message: 'Atualização diária concluída',
      details: 'Baixados 1.234 novos processos do TJSP',
      timestamp: new Date(Date.now() - 60 * 60000).toISOString()
    }
  ];

  const totalProcesses = mockStorageInstances.reduce((acc, inst) => acc + inst.processCount, 0);
  const totalUsedMB = mockStorageInstances.reduce((acc, inst) => acc + inst.usedMB, 0);
  const totalCapacityMB = mockStorageInstances.reduce((acc, inst) => acc + inst.totalMB, 0);
  const usagePercentage = ((totalUsedMB / totalCapacityMB) * 100).toFixed(0);

  return (
    <div className="min-h-screen bg-background">
      <header className="sticky top-0 z-50 border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold" data-testid="text-app-title">Verificador DataJud</h1>
              <p className="text-sm text-muted-foreground">Sistema de Processos Judiciais CNJ</p>
            </div>
            <Button 
              variant="outline" 
              size="icon"
              onClick={toggleDarkMode}
              data-testid="button-theme-toggle"
            >
              {darkMode ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
            </Button>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-6 py-8">
        <div className="grid gap-6 lg:gap-8">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <StatCard 
              title="Total de Processos" 
              value={totalProcesses.toLocaleString('pt-BR')}
              icon={Database}
              subtitle="Em 3 Supabase"
            />
            <StatCard 
              title="Verificações Ativas" 
              value="24"
              icon={Activity}
              trend={{ value: "+12%", isPositive: true }}
            />
            <StatCard 
              title="Processos Criminais" 
              value="1,234"
              icon={AlertCircle}
              subtitle="Últimos 30 dias"
            />
            <StatCard 
              title="Armazenamento Usado" 
              value={`${usagePercentage}%`}
              icon={HardDrive}
              subtitle={`${(totalUsedMB / 1024).toFixed(2)} GB / ${(totalCapacityMB / 1024).toFixed(1)} GB`}
            />
          </div>

          <div className="grid gap-6 lg:grid-cols-3">
            <div className="lg:col-span-2 space-y-6">
              <StorageBar instances={mockStorageInstances} />
              <ProcessTable processes={mockProcesses} />
            </div>

            <div className="space-y-6">
              <CandidateVerification />
              <QuickActions />
              <SystemStatus 
                apiStatus="online"
                lastSync="06/01/2025 02:30"
                nextSync="07/01/2025 03:00"
                cronActive={true}
              />
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <ActivityLog entries={mockLogEntries} maxHeight="500px" />
            <div className="space-y-6">
              <ProcessTable 
                processes={mockProcesses.slice(0, 3)} 
                title="Verificações Recentes"
              />
            </div>
          </div>
        </div>
      </main>

      <footer className="border-t mt-12">
        <div className="container mx-auto px-6 py-6">
          <p className="text-sm text-center text-muted-foreground">
            Verificador DataJud v1.0.0 • API CNJ • {new Date().getFullYear()}
          </p>
        </div>
      </footer>
    </div>
  );
}
