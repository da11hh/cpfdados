import ProcessTable from '../ProcessTable';

export default function ProcessTableExample() {
  const mockProcesses = [
    {
      id: '1',
      numero: '1000123-45.2023.8.26.0100',
      tribunal: 'TJSP',
      tipo: 'processando' as const,
      dataAjuizamento: '2023-05-15',
      partes: ['João Silva', 'Maria Santos']
    },
    {
      id: '2',
      numero: '0001234-56.2023.5.02.0001',
      tribunal: 'TRT2',
      tipo: 'aprovada' as const,
      dataAjuizamento: '2023-06-20',
      partes: ['Pedro Oliveira', 'Empresa XYZ Ltda']
    },
    {
      id: '3',
      numero: '5000567-89.2023.4.03.6100',
      tribunal: 'TRF3',
      tipo: 'rejeitada' as const,
      dataAjuizamento: '2023-07-10',
      partes: ['Ana Costa', 'União Federal']
    },
    {
      id: '4',
      numero: '1002345-67.2023.8.13.0024',
      tribunal: 'TJMG',
      tipo: 'revisar' as const,
      dataAjuizamento: '2023-08-05',
      partes: ['Carlos Souza', 'José Almeida', 'Roberto Pereira']
    },
    {
      id: '5',
      numero: '0012456-78.2023.8.19.0001',
      tribunal: 'TJRJ',
      tipo: 'erro' as const,
      dataAjuizamento: '2023-09-12',
      partes: ['Lucia Fernandes']
    },
    {
      id: '6',
      numero: '1003456-89.2023.8.26.0554',
      tribunal: 'TJSP',
      tipo: 'ok' as const,
      dataAjuizamento: '2023-10-01',
      partes: ['Fernando Lima', 'Banco ABC S.A.']
    }
  ];

  return (
    <div className="p-6">
      <ProcessTable processes={mockProcesses} />
    </div>
  );
}
