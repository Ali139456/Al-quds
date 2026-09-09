'use strict';

const http = require('http');
const PORT = Number(process.env.PORT) || 4000;

console.log('[health-only] boot', { node: process.version, PORT });

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ ok: true, path: req.url, service: 'health-only' }));
});

server.listen(PORT, '0.0.0.0', () => {
  console.log('[health-only] listening on', PORT);
});

server.on('error', (err) => {
  console.error('[health-only] error', err);
  process.exit(1);
});
