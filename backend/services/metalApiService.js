const axios = require('axios');
const {
  metalsApiKey,
  metalsApiUrl,
  currency,
  unit,
} = require('../config/env');

const fetchLatestPrices = async () => {
  const response = await axios.get(metalsApiUrl, {
    params: {
      api_key: metalsApiKey,
      currency,
      unit,
    },
    timeout: 15000,
  });

  if (response.data?.status !== 'success') {
    throw new Error('Metals API returned an unsuccessful response');
  }

  return {
    metals: response.data.metals,
    currency: response.data.currency,
    unit: response.data.unit,
  };
};

module.exports = { fetchLatestPrices };
