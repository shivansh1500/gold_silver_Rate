const express = require('express');
const { getMetal } = require('../controllers/metalController');

const router = express.Router();

router.get('/:symbol', getMetal);

module.exports = router;
