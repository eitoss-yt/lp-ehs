// form-hub から書き出したファイル。ここでは直接書き換えない
import { createHmac, timingSafeEqual } from 'node:crypto';

// gas/Broadcast.gs の unsubscribeUrl_ と同じ計算。片方だけ変えない
const sign = (email, secret) => createHmac('sha256', secret).update(`unsubscribe.${email}`, 'utf8').digest('hex');

export function readLink(url, secret) {
  const q = new URL(url, 'http://x').searchParams;
  const e = q.get('e') || '';
  const t = q.get('t') || '';
  if (!secret || e.length > 500 || !/^[\w-]+$/.test(e) || !/^[0-9a-f]{64}$/.test(t)) return null;
  const email = Buffer.from(e, 'base64url').toString('utf8');
  return timingSafeEqual(Buffer.from(t), Buffer.from(sign(email, secret))) ? email : null;
}
