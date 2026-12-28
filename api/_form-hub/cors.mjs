// form-hub から書き出したファイル。ここでは直接書き換えない
export function applyCors(req, res, env = process.env) {
  const allowed = (env.ALLOWED_ORIGINS || '').split(',').map((s) => s.trim()).filter(Boolean);
  const origin = req.headers.origin;
  res.setHeader('Vary', 'Origin');
  const sameOrigin = origin && req.headers.host && [`https://${req.headers.host}`, `http://${req.headers.host}`].includes(origin);
  const ok = Boolean(origin) && (sameOrigin || allowed.includes(origin));
  if (ok) {
    res.setHeader('Access-Control-Allow-Origin', origin);
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  }
  return ok;
}

export function send(res, status, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.end(JSON.stringify(body));
}
