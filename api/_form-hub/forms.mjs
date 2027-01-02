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

// 資料DLとセミナー申込は、会社のメールアドレスだけ受け付ける。お問い合わせとアンケートは制限しない
const business = (fields) => fields.map((f) => (f.name === 'email' ? { ...f, business: true, hint: '会社のメールアドレスをご入力ください' } : f));

const doc = (name, legacyId) => ({
  title: `資料DL_${name}`,
  type: 'document',
  // 計測とお礼ページの資料の出し分けが、このIDを見ている。変えない
  legacyId,
  fields: business(DOCUMENT_FIELDS),
  submitText: '資料をダウンロードする',
  redirect: '/document/thanks/',
  privacy: PRIVACY,
});

const pick = (...names) => names.map((n) => DOCUMENT_FIELDS.find((f) => f.name === n));

// 開催ごとに FORMS に1行足す。IDは seminar-202604 のように、開催月を入れる
const seminar = (id, name) => ({
  title: `セミナー申込_${name}`,
  type: 'seminar',
  legacyId: id,
  fields: business([
    ...pick('lastname', 'firstname', 'company', 'jobtitle'),
    { name: 'position', label: '役職・職種', max: 100, autocomplete: 'organization-title' },
    ...pick('phone', 'email'),
    { name: 'question', label: '専門家に聞きたいこと', type: 'textarea', max: 2000 },
  ]),
  submitText: '申し込む →',
  redirect: '/seminar/thanks/',
  privacy: PRIVACY,
});

// legacyId を付けない。付けると、回答が資料請求として計測される
const survey = (name) => ({
  title: `アンケート_${name}`,
  type: 'survey',
  fields: [
    ...pick('lastname', 'firstname', 'company', 'email'),
    { name: 'satisfaction', label: '本日のセミナーはお役に立ちましたか？', type: 'radio', required: true, options: ['5：非常に参考になった', '4：参考になった', '3：どちらともいえない', '2：あまり参考にならなかった', '1：役に立たなかった'] },
    { name: 'concerns', label: '法令対応においてのお悩みを聞かせてください。', type: 'checkbox', required: true, options: ['法改正の情報収集・内容の把握', '改正の影響範囲の確認・調査', '社内への周知・教育', '設備導入・工事に伴う法令調査', '食品ラベル表示の確認', '海外の法令調査', '対応業務の属人化', '特になし'] },
    { name: 'themes', label: '気になる法令規制のテーマを聞かせてください。', type: 'checkbox', required: true, options: ['労働安全衛生', '化学物質について（SDS・ラベル・リスクアセスメント）', '大気・水質・騒音・振動の規制について', '廃棄物処理・産業廃棄物について', '化審法・PRTR法などの規制について', '消防法・危険物取扱について', '地球温暖化対策・カーボンニュートラル関連', 'REACH・RoHSなどの海外規制について', '地方条例（特定の地域の規制対応）について', '海外の法令について'] },
  ],
  submitText: '回答する →',
  doneText: 'ご回答ありがとうございました。',
});

export const FORMS = {
  'ppwr': doc('EU PPWR 対応 要点まとめ', '83a73b1f-76df-4e38-b2b6-b19bd37bc567'),
  'ehs-research': doc('Cayzen EHS Research サービス資料', '9af5e0d3-f32b-430f-a647-c4b3a56c343c'),
  'chemical-management': doc('化学物質管理 サービス資料', 'aad7f3d4-684e-4e7b-94ea-70040e23b5e0'),
  'overseas-regulation': doc('海外法規制対応支援 サービス資料', '615bad3a-9072-45e5-8e0c-b0db729fece6'),
  'risk-assessment': doc('労働安全リスクアセスメント サービス資料', '93bea052-dc6b-4ab2-84e2-1580d1c5008e'),
  'ppwr-support': doc('PPWR対応支援 サービス資料', '41efbd6d-136b-4b4f-9c00-09077c22d063'),
  'cayzen-iso': doc('Cayzen ISO サポート サービス資料', '7068807f-ff4c-4e6a-957e-016e2aa5cdb4'),
  'cayzen': doc('Cayzen Knowledge Management サービス資料', '29321982-b048-45f3-ae3c-3752d8dba971'),
  'pamphlet': doc('エイトス会社概要 パンフレット', 'cb42c267-24d5-4f5c-b43a-f25e46fa67b0'),
  'ppwr-declaration-of-conformity': doc('PPWR適合宣言書 作成ガイド', 'c4c81f83-8b66-48b3-a31b-b749afecf7eb'),
  'iso14001-2026-revision': doc('ISO14001 2026年 改訂ポイント解説', 'fc0028af-5f65-4651-96c1-68899b9a82fa'),
  'cbam': doc('CBAM 対応 要点まとめ', '86d4cb65-7940-4c06-95c7-4504c310f967'),
  'csrd': doc('CSRD 対応 要点まとめ', '3d576cc4-d9f7-4ecb-b489-386914acbeec'),
  'weee': doc('WEEE指令 対応 要点まとめ', 'd248fb89-6446-414b-abc4-a98e94eba346'),
  'eudr': doc('EUDR 対応 要点まとめ', '24dd1f04-39d9-4cae-b2df-b7d9c4ebb2f0'),
  'eu-battery-regulation': doc('EU電池規則 対応 要点まとめ', 'c3855da3-d652-4f07-9e8c-1c073e7e7665'),
  'eu-battery-checklist': doc('EU電池規則 対応チェックリスト', 'f4de2ba4-1f03-477f-ba22-a2ddad0ec0e6'),
  'eu-battery-declaration-example': doc('EU電池規則 適合宣言書の記入例', 'bdc297e4-1d10-4f1a-9f6f-c19306acc1be'),
  'eu-machinery-regulation': doc('EU機械規則 対応 要点まとめ', 'bd60c15d-fd03-4f78-996e-31e475eb2b13'),
  'eu-machinery-declaration-update': doc('EU機械規則 適合宣言書の更新ガイド', '3dd3fdd8-e035-422d-b4c2-c9db67096e5a'),
  'eu-recycled-plastic-declaration-example': doc('EU再生プラスチック規則 適合宣言書の記入例', '0258559b-406f-40fa-90fb-44c5ff16fb77'),
  'eu-bpa-declaration-example': doc('食品接触材のBPA規制 適合宣言書の記入例', 'e05b735e-5369-4b72-9617-6c8906dfaa17'),
  'ra-substances-2027': doc('リスクアセスメント対象物の追加 対応ガイド', '0c3b50f5-1d5d-4563-9086-9593e4529d98'),
  'korea-ehs-sample': doc('韓国 EHS 法令の解説 サンプル版', '029cead7-038d-4bfe-bda8-5527923a160e'),
  'contact': {
    title: 'お問い合わせ',
    type: 'contact',
    // サイトの計測が、このIDをお問い合わせとして数えている。変えない
    legacyId: 'de61c417-f176-4c76-af10-c59923cdfd79',
    fields: [
      ...pick('lastname', 'firstname', 'company', 'jobtitle', 'email', 'phone'),
      { name: 'message', label: 'お問い合わせ内容', type: 'textarea', max: 3000 },
    ],
    submitText: '問い合わせる',
    redirect: '/form/thanks/',
    privacy: PRIVACY,
  },
  'seminar-test': seminar('seminar-test', 'テスト'),
  'survey-test': survey('テスト'),
};

export function getForm(id) {
  return typeof id === 'string' && Object.hasOwn(FORMS, id) ? FORMS[id] : null;
}

// 送信履歴に専用の列がある項目。これ以外は「追加の回答」の列にまとめる
const COLUMNS = ['lastname', 'firstname', 'email', 'company', 'jobtitle', 'phone'];
export const extraText = (form, values) => form.fields
  .filter((f) => !COLUMNS.includes(f.name) && values[f.name])
  .map((f) => `${f.label}\n${values[f.name]}`).join('\n\n');
