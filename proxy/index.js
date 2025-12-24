const express = require('express');
const path = require('path');
const cors = require('cors');
const { createProxyMiddleware } = require('http-proxy-middleware');

const app = express();
app.use(cors());

// Serve static frontend from ../frontend
app.use(express.static(path.join(__dirname, '..', 'frontend')));

// Route restaurants endpoints to the Node backend
const BACKEND_NODE_URL = process.env.BACKEND_NODE_URL || 'http://localhost:3001';
const BACKEND_PY_URL = process.env.BACKEND_PY_URL || 'http://localhost:3002';

app.use(['/api/restaurants', '/api/restaurant'], createProxyMiddleware({
  target: BACKEND_NODE_URL,
  changeOrigin: true,
  logLevel: 'warn'
}));

// Route orders endpoints to the Python backend (could be round-robin across replicas)
app.use(['/api/orders'], createProxyMiddleware({
  target: BACKEND_PY_URL,
  changeOrigin: true,
  logLevel: 'warn'
}));

app.get('/health', (req, res) => res.json({ status: 'ok', service: 'proxy' }));

const port = process.env.PORT || 8080;
app.listen(port, () => console.log(`Proxy listening on ${port}`));
