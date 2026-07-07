const PriceHistory = require('../models/PriceHistory');
const { getStartDateForPeriod } = require('../utils/dateUtils');
const { PERIOD_DAYS } = require('../utils/constants');

const getHistoryBySymbol = async (symbol, period = '7d') => {
  const startDate = getStartDateForPeriod(period);

  const history = await PriceHistory.find({
    symbol: symbol.toLowerCase(),
    date: { $gte: startDate },
  })
    .sort({ date: 1 })
    .lean();

  const enriched = history.map((record, index) => {
    const prev = index > 0 ? history[index - 1].price : record.price;
    const change = record.price - prev;
    const changePercentage = prev !== 0 ? (change / prev) * 100 : 0;

    return {
      symbol: record.symbol,
      price: record.price,
      date: record.date,
      change: Number(change.toFixed(4)),
      changePercentage: Number(changePercentage.toFixed(2)),
    };
  });

  return enriched;
};

const getMetalStats = async (symbol, period = '30d') => {
  const history = await getHistoryBySymbol(symbol, period);

  if (!history.length) {
    return { highest: null, lowest: null, average: null };
  }

  const prices = history.map((h) => h.price);
  const highest = Math.max(...prices);
  const lowest = Math.min(...prices);
  const average = prices.reduce((a, b) => a + b, 0) / prices.length;

  return {
    highest: Number(highest.toFixed(4)),
    lowest: Number(lowest.toFixed(4)),
    average: Number(average.toFixed(4)),
  };
};

module.exports = {
  getHistoryBySymbol,
  getMetalStats,
  PERIOD_DAYS,
};
