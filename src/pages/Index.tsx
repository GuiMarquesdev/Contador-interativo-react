import { useState } from 'react';
import { Plus, Minus, RotateCcw, BarChart3, TrendingUp, TrendingDown, Target } from 'lucide-react';
import { useContador } from '@/hooks/useContador';
import { FiltroTipo } from '@/types/counter';
import CounterButton from '@/components/CounterButton';
import CounterDisplay from '@/components/CounterDisplay';
import HistoricoLista from '@/components/HistoricoLista';
import FiltroSelect from '@/components/FiltroSelect';
import SistemaMeta from '@/components/SistemaMeta';
import CardEstatistica from '@/components/CardEstatistica';

const Index = () => {
  const { contador, historico, incrementar, decrementar, resetar, calcularEstatisticas } = useContador();
  const [filtro, setFiltro] = useState<FiltroTipo>('todos');
  
  const estatisticas = calcularEstatisticas();

  return (
    <div className="min-h-screen p-4 md:p-8">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-primary to-primary-glow bg-clip-text text-transparent">
            Contador Interativo
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Uma aplicação moderna para demonstrar conceitos do React, TypeScript e sistema de design
          </p>
        </div>

        {/* Counter Display */}
        <div className="mb-8">
          <CounterDisplay value={contador} />
        </div>

        {/* Counter Controls */}
        <div className="flex flex-wrap justify-center gap-4 mb-8">
          <CounterButton
            variant="increment"
            onClick={incrementar}
          >
            <Plus className="w-5 h-5 mr-2" />
            Incrementar
          </CounterButton>
          
          <CounterButton
            variant="decrement"
            onClick={decrementar}
          >
            <Minus className="w-5 h-5 mr-2" />
            Decrementar
          </CounterButton>
          
          <CounterButton
            variant="secondary"
            onClick={resetar}
          >
            <RotateCcw className="w-5 h-5 mr-2" />
            Reset
          </CounterButton>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <CardEstatistica
            titulo="Total de Ações"
            valor={estatisticas.total}
            tipo="total"
            icon={<BarChart3 className="w-6 h-6" />}
          />
          <CardEstatistica
            titulo="Incrementos"
            valor={estatisticas.incrementos}
            tipo="incrementos"
            icon={<TrendingUp className="w-6 h-6" />}
          />
          <CardEstatistica
            titulo="Decrementos"
            valor={estatisticas.decrementos}
            tipo="decrementos"
            icon={<TrendingDown className="w-6 h-6" />}
          />
          <CardEstatistica
            titulo="Valor Atual"
            valor={estatisticas.atual}
            tipo="atual"
            icon={<Target className="w-6 h-6" />}
          />
        </div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column: Goals */}
          <div>
            <SistemaMeta valorAtual={contador} />
          </div>

          {/* Right Column: History */}
          <div>
            <FiltroSelect 
              filtro={filtro} 
              onFiltroChange={setFiltro} 
            />
            <HistoricoLista 
              historico={historico} 
              filtro={filtro} 
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Index;
