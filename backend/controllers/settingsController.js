const settingsService = require('../services/settingsService');
const { updatePriceCronInterval } = require('../cron/fetchPrices');

const getSettings = async (req, res, next) => {
  try {
    res.json({ success: true, data: settingsService.getSettings() });
  } catch (error) {
    next(error);
  }
};

const updateRefreshInterval = async (req, res, next) => {
  try {
    const settings = settingsService.updateRefreshInterval(req.body.refreshIntervalHours);
    updatePriceCronInterval(settings.refreshIntervalHours);
    res.json({ success: true, data: settings });
  } catch (error) {
    next(error);
  }
};

module.exports = { getSettings, updateRefreshInterval };
