// Tipos para o sistema de contador

export interface RegistroHistorico {
  id: string;
  tipo: 'incremento' | 'decremento' | 'reset';
  valor: number;
  valorAnterior: number;
  timestamp: Date;
}

export interface Estatisticas {
  total: number;
  incrementos: number;
  decrementos: number;
  atual: number;
}

export type FiltroTipo = 'todos' | 'incremento' | 'decremento';

export interface Meta {
  valor: number;
  progresso: number;
  atingida: boolean;
}

export interface BotaoProps {
  children: React.ReactNode;
  onClick: () => void;
  variant?: 'increment' | 'decrement' | 'primary' | 'secondary';
  disabled?: boolean;
  className?: string;
}

export interface CardEstatisticaProps {
  titulo: string;
  valor: number;
  tipo: 'total' | 'incrementos' | 'decrementos' | 'atual';
  icon: React.ReactNode;
}