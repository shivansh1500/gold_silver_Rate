const settingsService = require('../services/settingsService');

const getNextUpdateTime = (lastUpdated, refreshIntervalHours) => {
  const interval = refreshIntervalHours || settingsService.getSettings().refreshIntervalHours;
  return settingsService.getNextScheduledUpdateTime(lastUpdated, interval);
};

const getStartDateForPeriod = (period) => {
  const { PERIOD_DAYS } = require('./constants');
  const days = PERIOD_DAYS[period] || 7;
  const date = new Date();
  date.setDate(date.getDate() - days);
  date.setHours(0, 0, 0, 0);
  return date;
};

module.exports = {
  getNextUpdateTime,
  getStartDateForPeriod,
};
