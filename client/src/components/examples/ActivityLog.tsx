import ActivityLog from '../ActivityLog';

export default function ActivityLogExample() {
  const mockEntries = [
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
      details: 'João Santos - CPF: 987.654.321-00 - 2 processos criminais encontrados',
      timestamp: new Date(Date.now() - 15 * 60000).toISOString()
    },
    {
      id: '3',
      type: 'warning' as const,
      message: 'Candidata requer revisão manual',
      details: 'Ana Costa - CPF: 456.789.123-00 - 8 processos trabalhistas',
      timestamp: new Date(Date.now() - 30 * 60000).toISOString()
    },
    {
      id: '4',
      type: 'info' as const,
      message: 'Atualização diária concluída',
      details: 'Baixados 1.234 novos processos do TJSP',
      timestamp: new Date(Date.now() - 60 * 60000).toISOString()
    },
    {
      id: '5',
      type: 'success' as const,
      message: 'Sincronização com API DataJud',
      details: 'Supabase 1: 420 MB utilizados',
      timestamp: new Date(Date.now() - 90 * 60000).toISOString()
    }
  ];

  return (
    <div className="p-6 max-w-2xl">
      <ActivityLog entries={mockEntries} />
    </div>
  );
}
