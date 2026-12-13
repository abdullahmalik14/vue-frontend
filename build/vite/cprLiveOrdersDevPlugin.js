import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROUTE = '/__cpr/live-orders';

function storePath() {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  return join(root, '.cache', 'cpr-live-orders.json');
}

function readOrders() {
  const file = storePath();
  if (!existsSync(file)) return [];
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8'));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function writeOrders(orders) {
  const file = storePath();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(orders, null, 2), 'utf8');
}

function sendJson(res, body, status = 200) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(body));
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on('data', (chunk) => chunks.push(chunk));
    req.on('end', () => {
      try {
        const raw = Buffer.concat(chunks).toString('utf8') || '{}';
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(error);
      }
    });
    req.on('error', reject);
  });
}

/**
 * Shared CPR demo orders for model + fan (including incognito).
 * GET/PUT /__cpr/live-orders
 */
export function createCprLiveOrdersDevPlugin() {
  return {
    name: 'cpr-live-orders-dev',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (url !== ROUTE) return next();

        if (req.method === 'GET') {
          return sendJson(res, { orders: readOrders() });
        }

        if (req.method === 'PUT' || req.method === 'POST') {
          try {
            const payload = await readBody(req);
            const orders = Array.isArray(payload?.orders) ? payload.orders : [];
            writeOrders(orders);
            return sendJson(res, { orders });
          } catch {
            return sendJson(res, { error: 'invalid json' }, 400);
          }
        }

        res.statusCode = 405;
        res.end();
      });
    },
  };
}
