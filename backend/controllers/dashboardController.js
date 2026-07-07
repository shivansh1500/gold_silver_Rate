const metalService = require('../services/metalService');

const getDashboard = async (req, res, next) => {
  try {
    const data = await metalService.getDashboardData();
    res.json({ success: true, data });
  } catch (error) {
    next(error);
  }
};

module.exports = { getDashboard };
