// form-hub から書き出したファイル。ここでは直接書き換えない
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export async function post(url, text, fetchImpl = fetch) {
  if (!url) return false;
  try {
    const res = await fetchImpl(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ text }),
      signal: AbortSignal.timeout(5000),
    });
    return res.ok;
  } catch { return false; }
}

export function message(head, form, record) {
  const lines = form.fields.map((f) => `${f.label}：${esc(record.values[f.name] || '')}`);
  return [head, `フォーム：${esc(form.title)}`, ...lines, `ページ：${esc(record.page)}`, `送信ID：${record.id}`].join('\n');
}
