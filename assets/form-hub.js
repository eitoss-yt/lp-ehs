// form-hub から書き出したファイル。ここでは直接書き換えない
/* 使い方： <div data-form-hub="ppwr"></div><script src="https://（公開URL）/form.js" async></script> */
(function () {
  'use strict';
  var script = document.currentScript;
  var BASE = new URL(script.src).origin;
  var CSS = '.fh{display:grid;grid-template-columns:1fr 1fr;gap:16px 12px;text-align:left}.fh *{box-sizing:border-box}'
    + '.fh-f{grid-column:1/-1;min-width:0}.fh-half{grid-column:auto}'
    + '.fh label{display:block;font-size:14.5px;font-weight:500;margin-bottom:5px;line-height:1.5}'
    + '.fh .fh-req{color:#c0392b;margin-left:3px}'
    + '.fh input:not([type=radio]):not([type=checkbox]),.fh textarea{width:100%;height:46px;padding:0 13px;font:inherit;font-size:16px;color:inherit;background:#fff;border:1px solid #c5d3d6;border-radius:8px}'
    + '.fh textarea{height:auto;min-height:132px;padding:11px 13px;line-height:1.7;resize:vertical}'
    + '.fh fieldset{border:0;margin:0;padding:0;min-width:0}.fh legend{padding:0;font-size:14.5px;font-weight:500;margin-bottom:6px;line-height:1.5}'
    + '.fh .fh-o{display:flex;gap:10px;align-items:flex-start;margin:0;padding:7px 0;font-weight:400;cursor:pointer}.fh .fh-o input{flex:none;width:20px;height:20px;margin:1px 0 0;accent-color:#106878}'
    + '.fh-done{font-size:16px;line-height:1.8;margin:0}'
    + '.fh input::placeholder{color:#6d7a80;font-size:13px}'
    + '.fh input:focus,.fh textarea:focus{outline:2px solid #308098;outline-offset:1px;border-color:#308098}'
    + '.fh input[aria-invalid=true],.fh textarea[aria-invalid=true]{border-color:#c0392b;background:#fdf5f4}'
    + '.fh-e{color:#b03224;font-size:13px;line-height:1.5;margin-top:4px}.fh-e:empty{display:none}'
    + '.fh-h{color:#52646a;font-size:13px;line-height:1.5;margin-top:4px}'
    + '.fh-w{position:absolute!important;left:-9999px;width:1px;height:1px;overflow:hidden}'
    + '.fh-p{grid-column:1/-1;font-size:13px;line-height:1.7;margin:0}.fh-p a{text-decoration:underline}'
    + '.fh button{grid-column:1/-1;min-height:54px;padding:12px 20px;border:0;border-radius:8px;font:inherit;font-weight:600;color:#fff;background:#106878;cursor:pointer}'
    + '.fh button:hover{background:#0b4e5b}.fh button:focus-visible{outline:3px solid #80c0c8;outline-offset:2px}.fh button:disabled{opacity:.65;cursor:default}'
    + '.fh-m{grid-column:1/-1}';

  function el(tag, props, kids) {
    var n = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) { if (props[k] === null) return; if (k in n) n[k] = props[k]; else n.setAttribute(k, props[k]); });
    (kids || []).forEach(function (c) { if (c) n.append(c); });
    return n;
  }
  function uuid() {
    if (crypto.randomUUID) return crypto.randomUUID();
    var b = crypto.getRandomValues(new Uint8Array(16));
    b[6] = (b[6] & 15) | 64; b[8] = (b[8] & 63) | 128;
    var h = Array.prototype.map.call(b, function (x) { return ('0' + x.toString(16)).slice(-2); }).join('');
    return h.slice(0, 8) + '-' + h.slice(8, 12) + '-' + h.slice(12, 16) + '-' + h.slice(16, 20) + '-' + h.slice(20);
  }
  function utm() {
    var q = new URLSearchParams(location.search), o = {};
    ['source', 'medium', 'campaign', 'content', 'term'].forEach(function (k) { o[k] = q.get('utm_' + k) || ''; });
    return o;
  }

  function render(root, def, seq) {
    var shownAt = performance.now();
    var submissionId = uuid(); // 送り直しても同じIDを使い、二重登録を防ぐ
    var inputs = {}, errs = {}, groups = {};
    var form = el('form', { className: 'fh', noValidate: true });

    def.fields.forEach(function (f) {
      var id = 'fh-' + seq + '-' + f.name;
      if (f.options) {
        // 選択式。最初の選択肢を代表として、エラー時のフォーカスに使う
        var kids = f.options.map(function (o, j) {
          var box = el('input', { id: id + '-' + j, name: f.name, type: f.type, value: o, 'aria-describedby': id + '-e' });
          box.addEventListener('change', function () { setError(f.name, ''); });
          return box;
        });
        inputs[f.name] = kids[0]; groups[f.name] = kids;
        errs[f.name] = el('div', { id: id + '-e', className: 'fh-e' });
        form.append(el('fieldset', { className: 'fh-f' }, [el('legend', {}, [f.label, f.required ? el('span', { className: 'fh-req', textContent: '*' }) : null])]
          .concat(kids.map(function (box) { return el('label', { className: 'fh-o', htmlFor: box.id }, [box, el('span', { textContent: box.value })]); }), errs[f.name])));
        return;
      }
      var area = f.type === 'textarea';
      var input = el(area ? 'textarea' : 'input', { id: id, name: f.name, type: area ? null : f.type || 'text', required: !!f.required, maxLength: f.max, placeholder: f.placeholder || '', autocomplete: f.autocomplete || 'off', 'aria-describedby': (f.hint ? id + '-h ' : '') + id + '-e' });
      var err = el('div', { id: id + '-e', className: 'fh-e' });
      input.addEventListener('input', function () { setError(f.name, ''); });
      inputs[f.name] = input; errs[f.name] = err;
      form.append(el('div', { className: 'fh-f' + (f.half ? ' fh-half' : '') }, [
        el('label', { htmlFor: id }, [f.label, f.required ? el('span', { className: 'fh-req', textContent: '*' }) : null]), input,
        f.hint ? el('div', { id: id + '-h', className: 'fh-h', textContent: f.hint }) : null, err]));
    });
    var trap = el('input', { type: 'text', name: 'website', tabIndex: -1, autocomplete: 'off' });
    form.append(el('div', { className: 'fh-w', 'aria-hidden': 'true' }, [trap]));
    if (def.privacy) {
      form.append(el('p', { className: 'fh-p' }, [def.privacy.text,
        el('a', { href: def.privacy.url, target: '_blank', rel: 'noopener', textContent: def.privacy.linkText }), def.privacy.after]));
    }
    var msg = el('div', { className: 'fh-e fh-m', role: 'alert' });
    var btn = el('button', { type: 'submit', textContent: def.submitText });
    form.append(msg, btn);

    function setError(name, t) {
      errs[name].textContent = t;
      if (t) inputs[name].setAttribute('aria-invalid', 'true'); else inputs[name].removeAttribute('aria-invalid');
    }
    function showErrors(map) {
      var first = null;
      def.fields.forEach(function (f) { setError(f.name, map[f.name] || ''); if (map[f.name] && !first) first = inputs[f.name]; });
      if (first) first.focus();
    }
    function busy(on) { btn.disabled = on; btn.textContent = on ? '送信しています' : def.submitText; }

    form.addEventListener('submit', function (ev) {
      ev.preventDefault();
      if (btn.disabled) return;
      msg.textContent = '';
      var values = {}, missing = {};
      def.fields.forEach(function (f) {
        if (groups[f.name]) {
          values[f.name] = groups[f.name].filter(function (b) { return b.checked; }).map(function (b) { return b.value; });
          if (f.required && !values[f.name].length) missing[f.name] = '選択してください';
          return;
        }
        values[f.name] = inputs[f.name].value;
        if (f.required && !values[f.name].trim()) missing[f.name] = f.label + 'を入力してください';
      });
      showErrors(missing);
      if (Object.keys(missing).length) return;
      busy(true);
      fetch(BASE + '/api/submit/', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ formId: def.id, submissionId: submissionId, values: values, website: trap.value, elapsedMs: Math.round(performance.now() - shownAt), page: location.href, referrer: document.referrer, utm: utm() })
      }).then(function (r) { return r.json(); }).then(function (r) {
        if (r.ok) return done();
        busy(false);
        if (r.errors) { submissionId = uuid(); showErrors(r.errors); } // 直した内容は、別の送信として扱う
        else msg.textContent = r.error || '送信できませんでした。もう一度お試しください';
      }).catch(function () {
        busy(false);
        msg.textContent = '送信できませんでした。通信環境を確認して、もう一度お試しください';
      });
    });

    function done() {
      // サイトの計測（GA4・Meta）とお礼ページは、HubSpotのこの通知を見て動いている。
      // 同じ形で知らせるので、サイト側の計測コードは書き換えずに済む
      if (def.legacyId) window.postMessage({ type: 'hsFormCallback', eventName: 'onFormSubmitted', id: def.legacyId }, location.origin);
      if (!def.redirect) {
        var p = el('p', { className: 'fh-done', tabIndex: -1, role: 'status', textContent: def.doneText });
        root.replaceChildren(p); p.focus();
        return;
      }
      setTimeout(function () { location.href = def.redirect; }, 400);
    }
    root.replaceChildren(form);
  }

  function start() {
    if (!document.getElementById('fh-css')) document.head.append(el('style', { id: 'fh-css', textContent: CSS }));
    document.querySelectorAll('[data-form-hub]').forEach(function (root, i) {
      if (root.dataset.formHubReady) return;
      root.dataset.formHubReady = '1';
      fetch(BASE + '/api/form/?id=' + encodeURIComponent(root.dataset.formHub)).then(function (r) { return r.json(); }).then(function (def) {
        if (!def.ok) throw new Error(def.error);
        render(root, def, i);
      }).catch(function () { root.textContent = 'フォームを表示できませんでした。ページを再読み込みしてください'; });
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
