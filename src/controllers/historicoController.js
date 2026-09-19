// src/controllers/historicoController.js

/**
 * Controller para buscar histórico com filtros de período, morador e tipo
 */
export const getHistorico = async (req, res) => {
  try {
    const { dataInicio, dataFim, moradorId, tipo } = req.query;

    // Filtros base
    let whereConditions = {};

    // 1. Filtro por Período
    if (dataInicio || dataFim) {
      whereConditions.created_at = {};
      if (dataInicio) {
        whereConditions.created_at.$gte = new Date(dataInicio);
      }
      if (dataFim) {
        // Define o horário para o final do dia
        const endOfDay = new Date(dataFim);
        endOfDay.setHours(23, 59, 59, 999);
        whereConditions.created_at.$lte = endOfDay;
      }
    }

    // 2. Filtro por Morador (Responsável por tarefa ou pagador de despesa)
    if (moradorId) {
      whereConditions.moradorId = moradorId;
    }

    // 3. Filtro por Tipo ('tarefa', 'despesa' ou todos)
    if (tipo && tipo !== 'todos') {
      whereConditions.tipo = tipo;
    }

    // Busca os dados (exemplo usando repositório/ORM ou lógica unificada)
    const historico = await fetchHistoricoFromDatabase(whereConditions);

    return res.status(200).json({
      success: true,
      total: historico.length,
      data: historico,
    });
  } catch (error) {
    console.error('Erro ao buscar histórico:', error);
    return res.status(500).json({
      success: false,
      message: 'Erro interno ao carregar o histórico.',
    });
  }
};

/**
 * Função utilitária de filtragem em memória (caso utilize banco estruturado com UNION/Array)
 */
export const filtrarHistoricoArray = (items, { dataInicio, dataFim, moradorId, tipo }) => {
  return items.filter((item) => {
    // Filtro por tipo
    if (tipo && tipo !== 'todos' && item.tipo !== tipo) {
      return false;
    }

    // Filtro por morador
    if (moradorId && String(item.moradorId) !== String(moradorId)) {
      return false;
    }

    // Filtro por data inicio
    if (dataInicio) {
      const itemData = new Date(item.data || item.created_at);
      const inicio = new Date(dataInicio);
      if (itemData < inicio) return false;
    }

    // Filtro por data fim
    if (dataFim) {
      const itemData = new Date(item.data || item.created_at);
      const fim = new Date(dataFim);
      fim.setHours(23, 59, 59, 999);
      if (itemData > fim) return false;
    }

    return true;
  });
};