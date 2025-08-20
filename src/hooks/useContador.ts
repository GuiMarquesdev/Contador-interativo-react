import { useState, useCallback } from 'react';
import { RegistroHistorico, Estatisticas } from '@/types/counter';

export const useContador = () => {
  const [contador, setContador] = useState<number>(0);
  const [historico, setHistorico] = useState<RegistroHistorico[]>([]);

  const adicionarAoHistorico = useCallback(
    (tipo: 'incremento' | 'decremento' | 'reset', novoValor: number) => {
      const registro: RegistroHistorico = {
        id: `${Date.now()}-${Math.random()}`,
        tipo,
        valor: novoValor,
        valorAnterior: contador,
        timestamp: new Date(),
      };

      setHistorico(prev => [registro, ...prev]);
    },
    [contador]
  );

  const incrementar = useCallback(() => {
    const novoValor = contador + 1;
    setContador(novoValor);
    adicionarAoHistorico('incremento', novoValor);
  }, [contador, adicionarAoHistorico]);

  const decrementar = useCallback(() => {
    const novoValor = contador - 1;
    setContador(novoValor);
    adicionarAoHistorico('decremento', novoValor);
  }, [contador, adicionarAoHistorico]);

  const resetar = useCallback(() => {
    setContador(0);
    adicionarAoHistorico('reset', 0);
  }, [adicionarAoHistorico]);

  const calcularEstatisticas = useCallback((): Estatisticas => {
    const incrementos = historico.filter(h => h.tipo === 'incremento').length;
    const decrementos = historico.filter(h => h.tipo === 'decremento').length;
    const total = historico.length;

    return {
      total,
      incrementos,
      decrementos,
      atual: contador,
    };
  }, [historico, contador]);

  return {
    contador,
    historico,
    incrementar,
    decrementar,
    resetar,
    calcularEstatisticas,
  };
};