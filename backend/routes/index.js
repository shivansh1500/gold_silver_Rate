const express = require('express');
const dashboardRoutes = require('./dashboardRoutes');
const metalRoutes = require('./metalRoutes');
const historyRoutes = require('./historyRoutes');
const settingsRoutes = require('./settingsRoutes');

const router = express.Router();

router.use('/dashboard', dashboardRoutes);
router.use('/metals', metalRoutes);
router.use('/history', historyRoutes);
router.use('/settings', settingsRoutes);

module.exports = router;
