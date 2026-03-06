const express = require('express');
const router = express.Router();
const analysisController = require('../controllers/analysisController');
const auth = require('../middleware/auth');

/**
 * @swagger
 * /api/analyses/{resumeId}:
 *   post:
 *     summary: Analyze a resume using AI
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: resumeId
 *         required: true
 *         schema:
 *           type: string
 *         description: Resume ID to analyze
 *     responses:
 *       200:
 *         description: Analysis completed
 *         content:
 *           application/json:
 *             schema:
 *               type: object
 *               properties:
 *                 success:
 *                   type: boolean
 *                 message:
 *                   type: string
 *                 data:
 *                   $ref: '#/components/schemas/Analysis'
 *       404:
 *         description: Resume not found
 *       401:
 *         description: Unauthorized
 */
router.post('/:resumeId', auth, analysisController.analyzeResume);

/**
 * @swagger
 * /api/analyses:
 *   get:
 *     summary: Get all analyses for current user
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: query
 *         name: page
 *         schema:
 *           type: integer
 *           default: 1
 *       - in: query
 *         name: limit
 *         schema:
 *           type: integer
 *           default: 10
 *       - in: query
 *         name: search
 *         schema:
 *           type: string
 *         description: Search by job role or skills
 *     responses:
 *       200:
 *         description: List of analyses
 *       401:
 *         description: Unauthorized
 */
router.get('/', auth, analysisController.getAnalyses);

/**
 * @swagger
 * /api/analyses/{id}:
 *   get:
 *     summary: Get a specific analysis
 *     tags: [Analysis]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *     responses:
 *       200:
 *         description: Analysis details
 *       404:
 *         description: Analysis not found
 *       401:
 *         description: Unauthorized
 */
router.get('/:id', auth, analysisController.getAnalysis);

module.exports = router;
