import crypto from 'node:crypto';
import { put, list } from '@vercel/blob';

const ID_RE = /^[a-z0-9]{6,12}$/;
const ALPHABET = 'abcdefghjkmnpqrstuvwxyz23456789';

function generateShortId(length = 7) {
  const bytes = crypto.randomBytes(length);
  let out = '';
  for (let i = 0; i < length; i++) {
    out += ALPHABET[bytes[i] % ALPHABET.length];
  }
  return out;
}

function sendJson(res, status, data) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(data));
}

export default async function handler(req, res) {
  if (req.method === 'OPTIONS') {
    res.statusCode = 204;
    res.end();
    return;
  }

  if (req.method === 'POST') {
    try {
      const body = typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
      if (!body || typeof body !== 'object' || !body.proposal || typeof body.proposal !== 'object') {
        return sendJson(res, 400, { error: 'invalid_payload' });
      }

      const rawId = typeof body.shortId === 'string' ? body.shortId.trim().toLowerCase() : '';
      const id = ID_RE.test(rawId) ? rawId : generateShortId(7);

      const serialized = JSON.stringify(body.proposal);
      if (serialized.length > 60000) {
        return sendJson(res, 413, { error: 'payload_too_large' });
      }

      await put(`proposals/${id}.json`, serialized, {
        access: 'public',
        addRandomSuffix: false,
        allowOverwrite: true,
        contentType: 'application/json; charset=utf-8'
      });

      return sendJson(res, 200, { id, path: `/p/${id}` });
    } catch (err) {
      return sendJson(res, 500, { error: 'save_failed', detail: err?.message || 'unknown' });
    }
  }

  if (req.method === 'GET') {
    try {
      const urlObj = new URL(req.url, `http://${req.headers.host || 'localhost'}`);
      const id = (urlObj.searchParams.get('id') || '').trim().toLowerCase();
      if (!ID_RE.test(id)) {
        return sendJson(res, 400, { error: 'invalid_id' });
      }

      const pathname = `proposals/${id}.json`;
      const { blobs } = await list({ prefix: pathname, limit: 5 });
      const match = blobs.find((b) => b.pathname === pathname);
      if (!match) {
        return sendJson(res, 404, { error: 'not_found' });
      }

      const upstream = await fetch(match.url, { cache: 'no-store' });
      if (!upstream.ok) {
        return sendJson(res, 404, { error: 'not_found' });
      }

      const proposal = await upstream.json();
      return sendJson(res, 200, { id, proposal });
    } catch (err) {
      return sendJson(res, 500, { error: 'load_failed', detail: err?.message || 'unknown' });
    }
  }

  return sendJson(res, 405, { error: 'method_not_allowed' });
}
