export const METALS = [
  { symbol: 'gold', name: 'Gold', category: 'precious' },
  { symbol: 'silver', name: 'Silver', category: 'precious' },
];

export const DISPLAY_METAL_SYMBOLS = METALS.map((metal) => metal.symbol);

export const DISPLAY_CURRENCY_CODE = 'INR';

export const PERIODS = [
  { value: '7d', label: '7 Days' },
  { value: '30d', label: '30 Days' },
  { value: '90d', label: '90 Days' },
  { value: '1y', label: '1 Year' },
];

export const NAV_ITEMS = [
  { sectionId: 'dashboard', label: 'Dashboard', icon: 'dashboard' },
  { sectionId: 'history', label: 'History', icon: 'history' },
  { sectionId: 'analytics', label: 'Analytics', icon: 'analytics' },
  { sectionId: 'settings', label: 'Settings', icon: 'settings' },
];

export const METAL_ICONS = {
  gold: '🥇',
  silver: '🥈',
};

export const filterDisplayMetals = (metals = []) =>
  metals.filter((metal) => DISPLAY_METAL_SYMBOLS.includes(metal.symbol));

export const buildDisplaySummary = (metals = []) => {
  if (!metals.length) return null;

  const byPriceDesc = [...metals].sort((a, b) => b.price - a.price);
  const byGainDesc = [...metals].sort((a, b) => b.changePercentage - a.changePercentage);
  const averagePrice = metals.reduce((sum, metal) => sum + metal.price, 0) / metals.length;

  return {
    highestPrice: byPriceDesc[0],
    lowestPrice: byPriceDesc[byPriceDesc.length - 1],
    highestGainer: byGainDesc[0],
    biggestLoser: byGainDesc[byGainDesc.length - 1],
    averagePrice,
  };
};
