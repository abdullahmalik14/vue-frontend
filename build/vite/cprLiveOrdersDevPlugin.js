import { existsSync, mkdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROUTE = '/__cpr/live-orders';
/** Reset if a clip data-URL ever bloats the shared demo store again. */
const MAX_STORE_BYTES = 2_000_000;
const MAX_DATA_URL = 80_000;

function storePath() {
  const root = fileURLToPath(new URL('../../', import.meta.url));
  return join(root, '.cache', 'cpr-live-orders.json');
}

function emptyStore() {
  return { orders: [], toasts: [] };
}

function sanitizeUrl(url) {
  if (!url || typeof url !== 'string') return '';
  if (url.startsWith('blob:')) return '';
  if (url.startsWith('data:') && url.length > MAX_DATA_URL) return '';
  return url;
}

function leanClip(clip) {
  if (!clip || typeof clip !== 'object') return null;
  return {
    mediaFileName: typeof clip.mediaFileName === 'string' ? clip.mediaFileName : '',
    thumbnailTab: typeof clip.thumbnailTab === 'string' ? clip.thumbnailTab : '',
    blurEnabled: !!clip.blurEnabled,
    blurLevel: Number.isFinite(clip.blurLevel) ? clip.blurLevel : 0,
    mediaUrl: sanitizeUrl(clip.mediaUrl),
    thumbnailUrl: sanitizeUrl(clip.thumbnailUrl),
  };
}

function leanStore(payload) {
  const orders = (Array.isArray(payload?.orders) ? payload.orders : []).map((order) => {
    if (!order || typeof order !== 'object') return order;
    if (!('clip' in order)) return order;
    return { ...order, clip: leanClip(order.clip) };
  });
  return {
    orders,
    toasts: Array.isArray(payload?.toasts) ? payload.toasts : [],
  };
}

function readStore() {
  const file = storePath();
  if (!existsSync(file)) return emptyStore();
  try {
    const size = statSync(file).size;
    if (size > MAX_STORE_BYTES) {
      const reset = emptyStore();
      writeStore(reset);
      console.warn(
        `[cpr-live-orders] reset bloated store (${size} bytes > ${MAX_STORE_BYTES})`,
      );
      return reset;
    }
    const parsed = JSON.parse(readFileSync(file, 'utf8'));
    if (Array.isArray(parsed)) return leanStore({ orders: parsed, toasts: [] });
    return leanStore(parsed);
  } catch {
    return emptyStore();
  }
}

function writeStore({ orders, toasts }) {
  const file = storePath();
  mkdirSync(dirname(file), { recursive: true });
  const next = leanStore({ orders, toasts });
  writeFileSync(file, JSON.stringify(next, null, 2), 'utf8');
  return next;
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
    let total = 0;
    req.on('data', (chunk) => {
      total += chunk.length;
      if (total > MAX_STORE_BYTES) {
        reject(new Error('cpr live orders payload too large'));
        req.destroy();
        return;
      }
      chunks.push(chunk);
    });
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
      // Drop an already-bloated cache as soon as Vite boots.
      readStore();

      server.middlewares.use(async (req, res, next) => {
        const url = req.url?.split('?')[0];
        if (url !== ROUTE) return next();

        if (req.method === 'GET') {
          return sendJson(res, readStore());
        }

        if (req.method === 'PUT' || req.method === 'POST') {
          try {
            const payload = await readBody(req);
            const next = writeStore({
              orders: Array.isArray(payload?.orders) ? payload.orders : [],
              toasts: Array.isArray(payload?.toasts) ? payload.toasts : [],
            });
            return sendJson(res, next);
          } catch (error) {
            const tooLarge = error instanceof Error
              && error.message.includes('payload too large');
            return sendJson(
              res,
              { error: tooLarge ? 'payload too large' : 'invalid json' },
              tooLarge ? 413 : 400,
            );
          }
        }

        res.statusCode = 405;
        res.end();
      });
    },
  };
}
