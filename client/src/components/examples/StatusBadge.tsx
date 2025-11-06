import StatusBadge from '../StatusBadge';

export default function StatusBadgeExample() {
  return (
    <div className="flex flex-wrap gap-4 p-6">
      <StatusBadge status="processando" />
      <StatusBadge status="aprovada" />
      <StatusBadge status="rejeitada" />
      <StatusBadge status="revisar" />
      <StatusBadge status="erro" />
      <StatusBadge status="ok" />
    </div>
  );
}
