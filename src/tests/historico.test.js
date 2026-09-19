// src/tests/historico.test.js
import { filtrarHistoricoArray } from '../controllers/historicoController.js';

describe('Filtro de Histórico', () => {
  const mockHistorico = [
    { id: 1, tipo: 'tarefa', moradorId: '1', data: '2026-09-10T10:00:00Z', titulo: 'Lavar a louça' },
    { id: 2, tipo: 'despesa', moradorId: '2', data: '2026-09-12T15:00:00Z', titulo: 'Conta de Luz' },
    { id: 3, tipo: 'despesa', moradorId: '1', data: '2026-09-15T18:00:00Z', titulo: 'Supermercado' },
  ];

  test('Deve filtrar por tipo (tarefa)', () => {
    const resultado = filtrarHistoricoArray(mockHistorico, { tipo: 'tarefa' });
    expect(resultado).toHaveLength(1);
    expect(resultado[0].titulo).toBe('Lavar a louça');
  });

  test('Deve filtrar por moradorId', () => {
    const resultado = filtrarHistoricoArray(mockHistorico, { moradorId: '1' });
    expect(resultado).toHaveLength(2);
  });

  test('Deve filtrar por intervalo de datas', () => {
    const resultado = filtrarHistoricoArray(mockHistorico, {
      dataInicio: '2026-09-11',
      dataFim: '2026-09-13',
    });
    expect(resultado).toHaveLength(1);
    expect(resultado[0].titulo).toBe('Conta de Luz');
  });

  test('Deve retornar lista vazia quando nenhum item corresponder aos filtros', () => {
    const resultado = filtrarHistoricoArray(mockHistorico, {
      moradorId: '99',
    });
    expect(resultado).toHaveLength(0);
  });
});