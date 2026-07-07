const express = require('express');
const {
  getSettings,
  updateRefreshInterval,
} = require('../controllers/settingsController');

const router = express.Router();

router.get('/', getSettings);
// The frontend calls PUT for this update; PATCH is kept too for compatibility.
router.put('/refresh-interval', updateRefreshInterval);
router.patch('/refresh-interval', updateRefreshInterval);

module.exports = router;
