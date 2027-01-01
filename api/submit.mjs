// form-hub から書き出したファイル。ここでは直接書き換えない
import { getForm, extraText } from './_form-hub/forms.mjs';
import { applyCors, send } from './_form-hub/cors.mjs';
import { validate, text } from './_form-hub/validate.mjs';
import { judge } from './_form-hub/bot.mjs';
import { save } from './_form-hub/store.mjs';
import { post, message } from './_form-hub/slack.mjs';

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const MAX_BODY = 20000;
// プレビューで会社名にこれを入れて送ると、台帳に保存せず、エラー用Slackの通知だけを試せる。本番では効かない
const ERROR_TEST = 'エラー通知テスト';

async function readJson(req) {
  // Vercelは本文を解析済みで渡す。壊れたJSONのときは、参照した時点で例外になる
  if (req.body !== undefined) return typeof req.body === 'string' ? JSON.parse(req.body) : req.body;
  const chunks = [];
  let size = 0;
  for await (const c of req) {
    size += c.length;
    if (size > MAX_BODY) throw new Error('too large');
    chunks.push(c);
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8'));
}

export function createHandler({ env = process.env, saveImpl = save, postImpl = post } = {}) {
  return async function handler(req, res) {
    const allowed = applyCors(req, res, env);
    if (req.method === 'OPTIONS') { res.statusCode = 204; return res.end(); }
    if (req.method !== 'POST') return send(res, 405, { ok: false });
    if (!allowed) return send(res, 403, { ok: false, error: '許可されていないサイトからの送信です' });

    let body;
    try {
      if (Number(req.headers['content-length']) > MAX_BODY) throw new Error('too large');
      body = await readJson(req);
    } catch { return send(res, 400, { ok: false, error: '送信内容を読み取れませんでした' }); }

    const form = getForm(body?.formId);
    if (!form || !UUID.test(body?.submissionId || '')) return send(res, 400, { ok: false, error: '送信内容を読み取れませんでした' });

    const checked = validate(form, body.values);
    if (!checked.ok) return send(res, 422, { ok: false, errors: checked.errors });

    const verdict = judge({ honeypot: text(body.website, 200), elapsedMs: Number(body.elapsedMs), values: checked.values, freeText: form.fields.filter((f) => f.type === 'textarea').map((f) => f.name) });
    const record = {
      id: body.submissionId.toLowerCase(),
      receivedAt: new Date().toISOString(),
      formId: body.formId,
      formTitle: form.title,
      formType: form.type,
      values: checked.values,
      extra: extraText(form, checked.values),
      page: text(body.page, 500),
      referrer: text(body.referrer, 500),
      utm: Object.fromEntries(['source', 'medium', 'campaign', 'content', 'term'].map((k) => [k, text(body.utm?.[k], 200)])),
      spam: verdict.spam,
      spamReasons: verdict.reasons.join('、'),
    };

    try {
      if (env.VERCEL_ENV === 'preview' && record.values.company === ERROR_TEST) throw new Error('エラー通知のテスト。対応は不要');
      const { duplicate, mail, contact, blocked, alert, full } = await saveImpl(record, { url: env.GAS_URL, secret: env.GAS_SECRET });
      if (blocked) return send(res, 422, { ok: false, errors: { email: '申し訳ありませんが、このメールアドレスではお申し込みいただけません' } });
      // 1日の上限を超えたあとは、大量送信の可能性があるので1件ずつは知らせない。申し込みは台帳に残っている
      if (!duplicate && !record.spam && !full) {
        const sent = await postImpl(env.SLACK_WEBHOOK_URL, message('新しい送信がありました', form, record));
        if (!sent && env.SLACK_WEBHOOK_URL) console.error('Slack通知に失敗', record.id);
      }
      if (contact?.startsWith('コンタクト更新失敗')) {
        console.error(contact, record.id);
        await postImpl(env.SLACK_ERROR_WEBHOOK_URL, message(`【要対応】${contact}\n送信履歴には保存済み。コンタクトを手で直してください`, form, record));
      }
      if (mail?.startsWith('お礼メール失敗')) {
        console.error(mail, record.id);
        await postImpl(env.SLACK_ERROR_WEBHOOK_URL, message(`【要対応】${mail}\n資料を手で送ってください`, form, record));
      }
      if (alert && mail?.startsWith('お礼メール保留')) {
        console.error(mail, record.id);
        const note = full ? '今日の申し込みは台帳に残りますが、お礼メールと1件ずつの通知は0時まで止まります。いたずらでないか「送信履歴」を見てください' : '申し込みは台帳に残っています。いたずらでなければ、資料を手で送ってください';
        await postImpl(env.SLACK_ERROR_WEBHOOK_URL, message(`【要確認】${mail}\n${note}`, form, record));
      }
      return send(res, 200, { ok: true });
    } catch (e) {
      // 個人情報はログに出さない。IDと理由だけ残す
      console.error('保存に失敗', record.id, e.message);
      const head = `【要対応】スプシに保存できませんでした。手で台帳に追加してください${record.spam ? '（スパム疑い）' : ''}\n理由：${e.message}`;
      const rescued = await postImpl(env.SLACK_ERROR_WEBHOOK_URL, message(head, form, record));
      if (rescued) return send(res, 200, { ok: true });
      return send(res, 502, { ok: false, error: '送信できませんでした。時間をおいてもう一度お試しください' });
    }
  };
}

export default createHandler();
