const Metal = require('../models/Metal');
const PriceHistory = require('../models/PriceHistory');
const { METALS } = require('../utils/constants');
const { getNextUpdateTime } = require('../utils/dateUtils');
const { fetchLatestPrices } = require('./metalApiService');
const { currency, unit } = require('../config/env');
const settingsService = require('./settingsService');

const calculateChange = (newPrice, oldPrice) => {
  if (!oldPrice || oldPrice === 0) {
    return { change: 0, changePercentage: 0 };
  }
  const change = newPrice - oldPrice;
  const changePercentage = (change / oldPrice) * 100;
  return {
    change: Number(change.toFixed(4)),
    changePercentage: Number(changePercentage.toFixed(2)),
  };
};

const syncMetalPrices = async () => {
  const apiData = await fetchLatestPrices();
  const now = new Date();

  for (const metal of METALS) {
    const price = apiData.metals[metal.apiKey];
    if (price === undefined || price === null) continue;

    const existing = await Metal.findOne({ symbol: metal.symbol });
    const { change, changePercentage } = calculateChange(price, existing?.price);

    await Metal.findOneAndUpdate(
      { symbol: metal.symbol },
      {
        symbol: metal.symbol,
        name: metal.name,
        category: metal.category,
        price: Number(price.toFixed(4)),
        currency: apiData.currency || currency,
        unit: apiData.unit || unit,
        change,
        changePercentage,
        lastUpdated: now,
      },
      { upsert: true, new: true }
    );

    await PriceHistory.create({
      symbol: metal.symbol,
      price: Number(price.toFixed(4)),
      date: now,
    });
  }

  return { success: true, updatedAt: now };
};

const getAllMetals = async () => {
  return Metal.find().sort({ name: 1 }).lean();
};

const getMetalBySymbol = async (symbol) => {
  return Metal.findOne({ symbol: symbol.toLowerCase() }).lean();
};

const getDashboardData = async () => {
  const metals = await getAllMetals();
  const refreshSettings = settingsService.getSettings();

  if (!metals.length) {
    return {
      metals: [],
      summary: null,
      lastUpdated: null,
      nextUpdateTime: getNextUpdateTime(new Date(), refreshSettings.refreshIntervalHours),
      refreshSettings,
    };
  }

  const lastUpdated = metals.reduce(
    (latest, m) => (new Date(m.lastUpdated) > new Date(latest) ? m.lastUpdated : latest),
    metals[0].lastUpdated
  );

  const nextUpdateTime = getNextUpdateTime(lastUpdated, refreshSettings.refreshIntervalHours);

  const highestPrice = metals.reduce((max, m) => (m.price > max.price ? m : max), metals[0]);
  const lowestPrice = metals.reduce((min, m) => (m.price < min.price ? m : min), metals[0]);
  const highestGainer = metals.reduce(
    (max, m) => (m.changePercentage > max.changePercentage ? m : max),
    metals[0]
  );
  const biggestLoser = metals.reduce(
    (min, m) => (m.changePercentage < min.changePercentage ? m : min),
    metals[0]
  );
  const averagePrice =
    metals.reduce((sum, m) => sum + m.price, 0) / metals.length;

  return {
    metals,
    summary: {
      highestPrice: {
        symbol: highestPrice.symbol,
        name: highestPrice.name,
        price: highestPrice.price,
      },
      lowestPrice: {
        symbol: lowestPrice.symbol,
        name: lowestPrice.name,
        price: lowestPrice.price,
      },
      highestGainer: {
        symbol: highestGainer.symbol,
        name: highestGainer.name,
        changePercentage: highestGainer.changePercentage,
      },
      biggestLoser: {
        symbol: biggestLoser.symbol,
        name: biggestLoser.name,
        changePercentage: biggestLoser.changePercentage,
      },
      averagePrice: Number(averagePrice.toFixed(4)),
    },
    lastUpdated,
    nextUpdateTime,
    refreshSettings,
  };
};

module.exports = {
  syncMetalPrices,
  getAllMetals,
  getMetalBySymbol,
  getDashboardData,
};
