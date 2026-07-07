const fs = require('fs');
const path = require('path');
const { cronSchedule } = require('../config/env');

const SETTINGS_PATH = path.join(__dirname, '..', 'data', 'settings.json');
const ALLOWED_INTERVALS = [1, 2, 4, 6, 8, 12, 24];

const parseIntervalFromCron = (schedule) => {
  const match = schedule.match(/^0 \*\/(\d+) \* \* \*$/);
  const interval = match ? Number(match[1]) : 8;
  return ALLOWED_INTERVALS.includes(interval) ? interval : 8;
};

const defaultSettings = {
  refreshIntervalHours: parseIntervalFromCron(cronSchedule),
};

const ensureSettingsDir = () => {
  fs.mkdirSync(path.dirname(SETTINGS_PATH), { recursive: true });
};

const readSettings = () => {
  try {
    const raw = fs.readFileSync(SETTINGS_PATH, 'utf8');
    const parsed = JSON.parse(raw);
    const refreshIntervalHours = Number(parsed.refreshIntervalHours);

    if (ALLOWED_INTERVALS.includes(refreshIntervalHours)) {
      return { refreshIntervalHours };
    }
  } catch (error) {
    if (error.code !== 'ENOENT') {
      console.warn('[Settings] Unable to read settings, using defaults:', error.message);
    }
  }

  return defaultSettings;
};

const writeSettings = (settings) => {
  ensureSettingsDir();
  fs.writeFileSync(SETTINGS_PATH, JSON.stringify(settings, null, 2));
};

const getSettings = () => readSettings();

const updateRefreshInterval = (refreshIntervalHours) => {
  const interval = Number(refreshIntervalHours);

  if (!ALLOWED_INTERVALS.includes(interval)) {
    const error = new Error('Invalid refresh interval');
    error.statusCode = 400;
    throw error;
  }

  const settings = { refreshIntervalHours: interval };
  writeSettings(settings);
  return settings;
};

const getCronScheduleForInterval = (refreshIntervalHours) => `0 */${refreshIntervalHours} * * *`;

const getNextScheduledUpdateTime = (lastUpdated, refreshIntervalHours) => {
  const base = lastUpdated ? new Date(lastUpdated) : new Date();
  return new Date(base.getTime() + refreshIntervalHours * 60 * 60 * 1000);
};

module.exports = {
  ALLOWED_INTERVALS,
  getSettings,
  updateRefreshInterval,
  getCronScheduleForInterval,
  getNextScheduledUpdateTime,
};
