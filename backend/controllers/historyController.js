const historyService = require('../services/historyService');
const metalService = require('../services/metalService');
const { PERIOD_DAYS } = require('../utils/constants');

const getHistory = async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const period = req.query.period || '7d';

    if (!PERIOD_DAYS[period]) {
      return res.status(400).json({
        success: false,
        message: `Invalid period. Use one of: ${Object.keys(PERIOD_DAYS).join(', ')}`,
      });
    }

    const metal = await metalService.getMetalBySymbol(symbol);
    if (!metal) {
      return res.status(404).json({
        success: false,
        message: `Metal '${symbol}' not found`,
      });
    }

    const history = await historyService.getHistoryBySymbol(symbol, period);
    const stats = await historyService.getMetalStats(symbol, period);

    res.json({
      success: true,
      data: {
        symbol: metal.symbol,
        name: metal.name,
        period,
        history,
        stats,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getHistory };
