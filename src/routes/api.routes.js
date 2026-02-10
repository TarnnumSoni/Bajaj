const express = require('express');
const router = express.Router();
const bfhlController = require('../controllers/bfhl.controller');
const healthController = require('../controllers/health.controller');

router.post('/bfhl', bfhlController.handlePost);
router.get('/health', healthController.getHealth); // Changed to /health to match reqs, but usually it might be separate.
// Note: User prompt asked for "POST /bfhl" and "GET /health". 
// I will mount this router at / so paths are exact.

module.exports = router;
