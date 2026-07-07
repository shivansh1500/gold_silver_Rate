require('dotenv').config();

module.exports = {
  port: process.env.PORT || 5050,
  mongoUri: process.env.MONGODB_URI || 'mongodb://localhost:27017/metal-market',
  metalsApiKey: process.env.METALS_API_KEY,
  metalsApiUrl: process.env.METALS_API_URL || 'https://api.metals.dev/v1/latest',
  currency: process.env.CURRENCY || 'AUD',
  unit: process.env.UNIT || 'g',
  cronSchedule: process.env.CRON_SCHEDULE || '0 */8 * * *',
  nodeEnv: process.env.NODE_ENV || 'development',
};
