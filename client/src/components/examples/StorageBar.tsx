import StorageBar from '../StorageBar';

export default function StorageBarExample() {
  const mockInstances = [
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

  return (
    <div className="p-6 max-w-3xl">
      <StorageBar instances={mockInstances} />
    </div>
  );
}
