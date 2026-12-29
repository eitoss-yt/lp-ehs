// form-hub から書き出したファイル。ここでは直接書き換えない
// 疑わしい送信も捨てない。「スパム疑い」として残し、誤判定でリードを失わないようにする。
export function judge({ honeypot, elapsedMs, values, freeText = [] }) {
  const reasons = [];
  if (honeypot) reasons.push('隠し項目に入力');
  if (!Number.isFinite(elapsedMs) || elapsedMs < 2000) reasons.push('入力が速すぎる');
  // 問い合わせの本文には、自社サイトなどのURLが普通に入る
  if (Object.entries(values).some(([k, v]) => !freeText.includes(k) && /https?:\/\//i.test(v))) reasons.push('URLを含む');
  return { spam: reasons.length > 0, reasons };
}
