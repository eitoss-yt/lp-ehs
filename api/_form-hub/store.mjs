// form-hub から書き出したファイル。ここでは直接書き換えない
import { createHmac } from 'node:crypto';

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// GASのWebアプリはリクエストヘッダーを読めないので、署名は本文に入れる
export function envelope(record, secret, now = Date.now()) {
  const payload = JSON.stringify(record);
  const ts = String(now);
  const sig = createHmac('sha256', secret).update(`${ts}.${payload}`, 'utf8').digest('hex');
  return JSON.stringify({ ts, payload, sig });
}

// 同じ送信IDはGAS側で1行にまとまるので、タイムアウト後に送り直しても重複しない
export async function save(record, { url, secret, fetchImpl = fetch, attempts = 3, timeoutMs = 12000, waitMs = 500 }) {
  if (!url || !secret) throw new Error('GAS_URL または GAS_SECRET が未設定');
  let last;
  for (let i = 0; i < attempts; i++) {
    if (i) await sleep(waitMs * 2 ** (i - 1));
    try {
      const res = await fetchImpl(url, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: envelope(record, secret),
        signal: AbortSignal.timeout(timeoutMs),
      });
      const raw = await res.text();
      let json;
      try { json = JSON.parse(raw); } catch { throw new Error(`GASの応答がJSONではない (HTTP ${res.status})`); }
      if (json.ok) return { duplicate: Boolean(json.duplicate), mail: String(json.mail || ''), contact: String(json.contact || ''), blocked: Boolean(json.blocked), alert: Boolean(json.alert), full: Boolean(json.full) };
      throw new Error(`GAS: ${json.error || '不明なエラー'}`);
    } catch (e) { last = e; }
  }
  throw last;
}
