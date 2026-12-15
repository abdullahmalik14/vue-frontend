import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROUTE = '/__cpr/live-orders';

function storePath() {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  return join(root, '.cache', 'cpr-live-orders.json');
}

function readStore() {
  const file = storePath();
  if (!existsSync(file)) return { orders: [], toasts: [] };
  try {
    const parsed = JSON.parse(readFileSync(file, 'utf8'));
    if (Array.isArray(parsed)) return { orders: parsed, toasts: [] };
    return {
      orders: Array.isArray(parsed?.orders) ? parsed.orders : [],
      toasts: Array.isArray(parsed?.toasts) ? parsed.toasts : [],
    };
  } catch {
    return { orders: [], toasts: [] };
  }
}

function writeStore({ orders, toasts }) {
  const file = storePath();
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify({
    orders: Array.isArray(orders) ? orders : [],
    toasts: Array.isArray(toasts) ? toasts : [],
  }, null, 2), 'utf8');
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
 * Shared CPR demo orders + toasts for model + fan (including incognito).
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
          return sendJson(res, readStore());
        }

        if (req.method === 'PUT' || req.method === 'POST') {
          try {
            const payload = await readBody(req);
            const next = {
              orders: Array.isArray(payload?.orders) ? payload.orders : [],
              toasts: Array.isArray(payload?.toasts) ? payload.toasts : [],
            };
            writeStore(next);
            return sendJson(res, next);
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
