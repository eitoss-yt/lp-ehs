// form-hub から書き出したファイル。ここでは直接書き換えない
// 資料DLとセミナー申込で受け付けない、個人用のメール。サブドメインも含む。
// ocn.ne.jp などのプロバイダは、中小企業が仕事で使うことが多いので入れない。
const DOMAINS = new Set([
  'gmail.com', 'googlemail.com', 'ymail.com', 'ymail.ne.jp', 'rocketmail.com',
  'live.com', 'live.jp', 'msn.com', 'passport.com', 'icloud.com', 'me.com', 'mac.com', 'aol.com', 'aol.jp',
  'docomo.ne.jp', 'ezweb.ne.jp', 'au.com', 'softbank.ne.jp', 'softbank.jp', 'vodafone.ne.jp', 'disney.ne.jp', 'ymobile.ne.jp', 'ymobile1.ne.jp', 'y-mobile.ne.jp', 'emnet.ne.jp', 'willcom.com', 'pdx.ne.jp', 'uqmobile.jp', 'rakuten.jp',
  'proton.me', 'protonmail.com', 'pm.me', 'gmx.com', 'gmx.net', 'mail.com', 'zohomail.com', 'yandex.com', 'mail.ru',
  'qq.com', 'foxmail.com', '163.com', '126.com', 'naver.com', 'hanmail.net', 'daum.net',
  'mailinator.com', 'yopmail.com', 'guerrillamail.com', '10minutemail.com',
]);
// 国ごとに末尾が変わるもの（yahoo.co.jp、outlook.jp、hotmail.co.jp など）
const BRANDS = /(^|\.)(yahoo|outlook|hotmail)\.(com|[a-z]{2}|(co|com|ne)\.[a-z]{2})$/;

export function isFreeMail(email) {
  const parts = email.slice(email.lastIndexOf('@') + 1).split('.');
  return BRANDS.test(parts.join('.')) || parts.some((_, i) => DOMAINS.has(parts.slice(i).join('.')));
}
