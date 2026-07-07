require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const routes = require('./routes');
const { errorHandler, notFound } = require('./middlewares/errorHandler');
const { startPriceCron } = require('./cron/fetchPrices');
const { port } = require('./config/env');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/api/health', (req, res) => {
  res.json({ success: true, message: 'Metal Market Dashboard API is running' });
});

app.use('/api', routes);

app.use(notFound);
app.use(errorHandler);

const startServer = async () => {
  await connectDB();
  startPriceCron();

  app.listen(port, () => {
    console.log(`Server running on port ${port}`);
  });
};

startServer();
