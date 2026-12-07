const http = require('node:http');

function json(res, status, body) {
  res.writeHead(status, {
    'content-type': 'application/json; charset=utf-8',
    'cache-control': 'no-store',
    'x-content-type-options': 'nosniff'
  });
  res.end(JSON.stringify(body));
}

function createServer() {
  return http.createServer((req, res) => {
    const url = new URL(req.url || '/', 'http://localhost');
    if (req.method === 'GET' && (url.pathname === '/' || url.pathname === '/health' || url.pathname === '/api/health')) {
      return json(res, 200, { ok: true, service: 'AYESHA MAIN', status: 'online' });
    }
    if (req.method === 'GET' && url.pathname === '/api/hwid/health') {
      return json(res, 200, { ok: true, service: 'hwid-api', status: 'online' });
    }
    return json(res, 404, { ok: false, error: 'Not found' });
  });
}

module.exports = { createServer };
