// form-hub から書き出したファイル。ここでは直接書き換えない
// フォームの定義。新しいフォームはここに1件足す。
// フィールド名はHubSpotのプロパティ名に合わせる（移行後の台帳とつなぐため）。
// jobtitle は、HubSpotでも「部署名」の入れ物として使われている。
const DOCUMENT_FIELDS = [
  { name: 'lastname', label: '姓', required: true, max: 50, half: true, autocomplete: 'family-name' },
  { name: 'firstname', label: '名', required: true, max: 50, half: true, autocomplete: 'given-name' },
  { name: 'email', label: 'Eメール', type: 'email', required: true, max: 254, autocomplete: 'email' },
  { name: 'company', label: '会社名', required: true, max: 100, autocomplete: 'organization' },
  { name: 'jobtitle', label: '部署名', required: true, max: 100, placeholder: '※部署がない場合は「なし」と記載' },
  { name: 'phone', label: '電話番号', type: 'tel', required: true, max: 30, autocomplete: 'tel', placeholder: '繋がりやすい番号を記載ください' },
];

const PRIVACY = { text: 'お客様のプライバシー保護に関しては、', linkText: 'プライバシーポリシー', url: 'https://eitoss.com/privacy-policy/', after: 'をご覧ください。' };

export const FORMS = {
  ppwr: {
    title: '資料DL_EU PPWR 対応 要点まとめ',
    type: 'document',
    // 計測とお礼ページの資料の出し分けが、このIDを見ている。変えない
    legacyId: '83a73b1f-76df-4e38-b2b6-b19bd37bc567',
    fields: DOCUMENT_FIELDS,
    submitText: '資料をダウンロードする',
    redirect: '/document/thanks/',
    privacy: PRIVACY,
  },
};

export function getForm(id) {
  return typeof id === 'string' && Object.hasOwn(FORMS, id) ? FORMS[id] : null;
}
