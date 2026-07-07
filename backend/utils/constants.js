const METALS = [
  { symbol: 'gold', apiKey: 'gold', name: 'Gold', category: 'precious' },
  { symbol: 'silver', apiKey: 'silver', name: 'Silver', category: 'precious' },
  { symbol: 'platinum', apiKey: 'platinum', name: 'Platinum', category: 'precious' },
  { symbol: 'copper', apiKey: 'copper', name: 'Copper', category: 'industrial' },
  { symbol: 'nickel', apiKey: 'nickel', name: 'Nickel', category: 'industrial' },
  { symbol: 'lead', apiKey: 'lead', name: 'Lead', category: 'industrial' },
  { symbol: 'aluminium', apiKey: 'aluminum', name: 'Aluminium', category: 'industrial' },
  { symbol: 'zinc', apiKey: 'zinc', name: 'Zinc', category: 'industrial' },
];

const VALID_SYMBOLS = METALS.map((m) => m.symbol);

const PERIOD_DAYS = {
  '7d': 7,
  '30d': 30,
  '90d': 90,
  '1y': 365,
};

module.exports = {
  METALS,
  VALID_SYMBOLS,
  PERIOD_DAYS,
};
