// form-hub から書き出したファイル。ここでは直接書き換えない
// 疑わしい送信も捨てない。「スパム疑い」として残し、誤判定でリードを失わないようにする。
export function judge({ honeypot, elapsedMs, values }) {
  const reasons = [];
  if (honeypot) reasons.push('隠し項目に入力');
  if (!Number.isFinite(elapsedMs) || elapsedMs < 2000) reasons.push('入力が速すぎる');
  if (Object.values(values).some((v) => /https?:\/\//i.test(v))) reasons.push('URLを含む');
  return { spam: reasons.length > 0, reasons };
}
