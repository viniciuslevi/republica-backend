// src/routes/historicoRoutes.js
import { Router } from 'express';
import { getHistorico } from '../controllers/historicoController.js';

const router = Router();

// GET /api/historico?dataInicio=2026-01-01&dataFim=2026-09-18&moradorId=123&tipo=despesa
router.get('/', getHistorico);

export default router;