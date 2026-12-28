// form-hub から書き出したファイル。ここでは直接書き換えない
const EMAIL = /^[^\s@<>(),;:"\\[\]]+@[^\s@<>(),;:"\\[\]]+\.[^\s@.<>(),;:"\\[\]]{2,}$/;

const clean = (v) => (typeof v === 'string' ? v.normalize('NFC').replace(/[\u0000-\u001f\u007f]+/g, ' ').trim() : '');
const toHalf = (s) => s.replace(/[！-～]/g, (c) => String.fromCharCode(c.charCodeAt(0) - 0xfee0)).replace(/　/g, ' ');

export function validate(form, input) {
  const values = {};
  const errors = {};
  const src = input && typeof input === 'object' ? input : {};
  for (const f of form.fields) {
    let v = clean(src[f.name]);
    if (f.type === 'email') v = toHalf(v).trim().toLowerCase();
    if (f.type === 'tel') v = toHalf(v).replace(/[ー−‐―]/g, '-').trim();
    if (!v) {
      if (f.required) errors[f.name] = `${f.label}を入力してください`;
    } else if (v.length > f.max) {
      errors[f.name] = `${f.label}は${f.max}文字以内で入力してください`;
    } else if (f.type === 'email' && !EMAIL.test(v)) {
      errors[f.name] = 'メールアドレスの形式を確認してください';
    } else if (f.type === 'tel') {
      const digits = v.replace(/\D/g, '').length;
      if (!/^[\d+\-() ]+$/.test(v) || digits < 7 || digits > 20) errors[f.name] = '電話番号の形式を確認してください';
    }
    values[f.name] = v;
  }
  return { values, errors, ok: Object.keys(errors).length === 0 };
}

export const text = (v, max) => clean(v).slice(0, max);
