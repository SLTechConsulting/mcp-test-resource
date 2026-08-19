const express = require('express');
const app = express();
const port = process.env.PORT || 3000;

app.get('/', (req, res) => {
  res.json({ message: 'mcp-test-resource is running' });
});

app.get('/health', (req, res) => {
  res.json({ status: 'ok' });
});

app.get('/time', (req, res) => {
  res.json({ now: new Date().toISOString() });
});

app.listen(port, () => {
  console.log(`Listening on port ${port}`);
});
