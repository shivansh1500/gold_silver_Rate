const metalService = require('../services/metalService');
const historyService = require('../services/historyService');
const { getNextUpdateTime } = require('../utils/dateUtils');

const getMetal = async (req, res, next) => {
  try {
    const { symbol } = req.params;
    const metal = await metalService.getMetalBySymbol(symbol);

    if (!metal) {
      return res.status(404).json({
        success: false,
        message: `Metal '${symbol}' not found`,
      });
    }

    const stats = await historyService.getMetalStats(symbol, '30d');
    const nextUpdateTime = getNextUpdateTime(metal.lastUpdated);

    res.json({
      success: true,
      data: {
        ...metal,
        stats,
        nextUpdateTime,
      },
    });
  } catch (error) {
    next(error);
  }
};

module.exports = { getMetal };
