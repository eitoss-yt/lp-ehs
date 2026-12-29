// form-hub から書き出したファイル。ここでは直接書き換えない
import { getForm } from './_form-hub/forms.mjs';
import { applyCors, send } from './_form-hub/cors.mjs';

export default function handler(req, res) {
  applyCors(req, res);
  if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
  if (req.method !== 'GET') return send(res, 405, { ok: false });
  const id = new URL(req.url, 'http://x').searchParams.get('id');
  const form = getForm(id);
  if (!form) return send(res, 404, { ok: false, error: 'フォームが見つかりません' });
  const { legacyId, fields, submitText, redirect, doneText, privacy } = form;
  return send(res, 200, { ok: true, id, legacyId, fields, submitText, redirect, doneText, privacy });
}
