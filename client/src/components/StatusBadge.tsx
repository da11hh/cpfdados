import { Badge } from "@/components/ui/badge";

export type StatusType = 'processando' | 'aprovada' | 'rejeitada' | 'revisar' | 'erro' | 'ok';

interface StatusBadgeProps {
  status: StatusType;
  text?: string;
}

const statusConfig: Record<StatusType, { label: string; className: string }> = {
  processando: {
    label: 'Processando',
    className: 'bg-blue-500 hover:bg-blue-600 text-white'
  },
  aprovada: {
    label: 'Aprovada',
    className: 'bg-green-500 hover:bg-green-600 text-white'
  },
  rejeitada: {
    label: 'Rejeitada',
    className: 'bg-red-500 hover:bg-red-600 text-white'
  },
  revisar: {
    label: 'Revisar',
    className: 'bg-yellow-500 hover:bg-yellow-600 text-white dark:text-gray-900'
  },
  erro: {
    label: 'Erro',
    className: 'bg-gray-500 hover:bg-gray-600 text-white'
  },
  ok: {
    label: 'OK',
    className: 'bg-green-500 hover:bg-green-600 text-white'
  }
};

export default function StatusBadge({ status, text }: StatusBadgeProps) {
  const config = statusConfig[status];
  
  return (
    <Badge 
      className={config.className}
      data-testid={`badge-status-${status}`}
    >
      {text || config.label}
    </Badge>
  );
}
