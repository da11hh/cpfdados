import StatCard from '../StatCard';
import { Database, Activity, AlertCircle, HardDrive } from 'lucide-react';

export default function StatCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-6">
      <StatCard 
        title="Total de Processos" 
        value="127,543"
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
        value="68%"
        icon={HardDrive}
        subtitle="1.02 GB / 1.5 GB"
      />
    </div>
  );
}
