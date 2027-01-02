// form-hub から書き出したファイル。ここでは直接書き換えない
import { save } from './_form-hub/store.mjs';
import { post } from './_form-hub/slack.mjs';
import { readLink } from './_form-hub/unsubscribe.mjs';

const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

function page(res, status, title, body) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'text/html; charset=utf-8');
  // URLにメールアドレスの情報が入るので、外部に渡さず、残さない
  res.setHeader('Referrer-Policy', 'no-referrer');
  res.setHeader('Cache-Control', 'no-store');
  res.setHeader('X-Robots-Tag', 'noindex');
  res.setHeader('Content-Security-Policy', "default-src 'none'; style-src 'unsafe-inline'; form-action 'self'; frame-ancestors 'none'");
  res.end(`<!DOCTYPE html><html lang="ja"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>${title}｜エイトス株式会社</title>
<style>body{margin:0;padding:48px 16px;background:#eef6f7;color:#2b3338;font-family:"Noto Sans JP","Hiragino Sans",Meiryo,sans-serif;line-height:1.8}main{max-width:480px;margin:auto;padding:36px 28px;background:#fff;border-radius:16px;box-sizing:border-box}h1{margin:0 0 16px;font-size:20px;color:#0b4e5b}p{margin:0 0 20px;overflow-wrap:anywhere}button{width:100%;min-height:52px;border:0;border-radius:8px;background:#106878;color:#fff;font:inherit;font-weight:600;cursor:pointer}button:focus-visible{outline:3px solid #80c0c8;outline-offset:2px}</style></head>
<body><main><h1>${title}</h1>${body}</main></body></html>`);
}

export function createHandler({ env = process.env, saveImpl = save, postImpl = post } = {}) {
  return async function handler(req, res) {
    if (!['GET', 'HEAD', 'POST'].includes(req.method)) return page(res, 405, 'エラー', '<p>この操作はできません。</p>');
    const email = readLink(req.url, env.GAS_SECRET);
    if (!email) return page(res, 400, 'リンクを確認できませんでした', '<p>メールの「配信停止」のリンクを、もう一度開いてください。</p>');
    // 開いただけでは止めない。メールの安全確認ソフトがリンクを自動で開くことがあるため
    if (req.method !== 'POST') return page(res, 200, 'メールの配信停止', `<p>${esc(email)} へのお知らせメールを停止します。</p><form method="post"><button type="submit">配信を停止する</button></form>`);
    try {
      await saveImpl({ type: 'unsubscribe', email, via: 'メールのリンク' }, { url: env.GAS_URL, secret: env.GAS_SECRET });
      return page(res, 200, '配信を停止しました', '<p>今後、お知らせメールはお送りしません。資料をご請求いただいたときの案内メールは、これまでどおり届きます。</p>');
    } catch (e) {
      console.error('配信停止に失敗', e.message);
      await postImpl(env.SLACK_ERROR_WEBHOOK_URL, `【要対応】配信停止を記録できませんでした。手で「配信停止」に追加してください\n${email.replace(/[&<>]/g, '')}\n理由：${e.message}`);
      return page(res, 502, '停止できませんでした', '<p>時間をおいて、もう一度お試しください。</p>');
    }
  };
}

export default createHandler();
