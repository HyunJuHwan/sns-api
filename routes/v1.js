const express = require('express');
const router = express.Router();
const { createToken, tokenTest } = require('../controllers/v1')
const { verifyToken } = require('../middlewares')

// /v1/token
router.post('/token', createToken); //req.body.clientSecret

router.get('/test', verifyToken, tokenTest);


module.exports = router;