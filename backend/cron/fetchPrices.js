const cron = require('node-cron');
const metalService = require('../services/metalService');
const settingsService = require('../services/settingsService');

let isRunning = false;
let priceCronTask = null;

const runPriceSync = async () => {
  if (isRunning) {
    console.log('[Cron] Price sync already in progress, skipping...');
    return;
  }

  isRunning = true;
  console.log('[Cron] Starting metal price sync...');

  try {
    const result = await metalService.syncMetalPrices();
    console.log(`[Cron] Price sync completed at ${result.updatedAt.toISOString()}`);
  } catch (error) {
    console.error('[Cron] Price sync failed:', error.message);
  } finally {
    isRunning = false;
  }
};

const startPriceCron = () => {
  const { refreshIntervalHours } = settingsService.getSettings();
  const schedule = settingsService.getCronScheduleForInterval(refreshIntervalHours);
  priceCronTask = cron.schedule(schedule, runPriceSync);
  console.log(`[Cron] Scheduled price sync: ${schedule}`);

  // Initial fetch on startup if no data exists
  const Metal = require('../models/Metal');
  Metal.countDocuments().then((count) => {
    if (count === 0) {
      console.log('[Cron] No metal data found, running initial sync...');
      runPriceSync();
    }
  });
};

const updatePriceCronInterval = (refreshIntervalHours) => {
  if (priceCronTask) {
    priceCronTask.stop();
    if (typeof priceCronTask.destroy === 'function') {
      priceCronTask.destroy();
    }
  }

  const schedule = settingsService.getCronScheduleForInterval(refreshIntervalHours);
  priceCronTask = cron.schedule(schedule, runPriceSync);
  console.log(`[Cron] Rescheduled price sync: ${schedule}`);
};

module.exports = { startPriceCron, runPriceSync, updatePriceCronInterval };
