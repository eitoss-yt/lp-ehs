export type MicroCMSImage = { url: string; width?: number; height?: number };

export type MicroCMSMeta = {
  id: string;
  createdAt?: string;
  updatedAt?: string;
  publishedAt?: string;
  revisedAt?: string;
};

/** API: ovs-regulations（海外法規制：規制マスタ） */
export type Regulation = MicroCMSMeta & {
  name: string; // 包装規則（PPWR）
  nameEn?: string;
  officialName?: string; // Regulation (EU) 2025/40
  region: string[]; // セレクト（単一でも配列で返る）
  field: string[];
  status: string[];
  statusNote?: string; // 適用中 2026.08.12〜
  overview?: string;
  keyDates?: string; // リッチエディタ（表）
  requirements?: string; // リッチエディタ
  obligations?: string; // リッチエディタ
  support?: string; // リッチエディタ
  image?: MicroCMSImage;
  isFeatured?: boolean;
  sortOrder?: number;
};

/** API: ovs-articles（海外法規制：記事） */
export type Article = MicroCMSMeta & {
  title: string;
  type: string[];
  regions?: string[];
  fields?: string[];
  date: string;
  summary?: string;
  eyecatch?: MicroCMSImage;
  body?: string;
  regulations?: Regulation[];
  isPickup?: boolean;
  eventDate?: string;
  eventEndDate?: string;
  eventPlace?: string;
  eventUrl?: string;
  downloadUrl?: string;
  downloadTitle?: string; // ダウンロード資料の名前（記事内の案内の枠に表示）
  downloadText?: string; // ダウンロード資料の説明
  downloadImage?: MicroCMSImage; // ダウンロード資料のサムネイル
  sourceUrl?: string;
};

/** API: ovs-countries（海外法規制：国） */
export type Country = MicroCMSMeta & {
  name: string; // 韓国
  nameEn?: string; // Republic of Korea
  region?: string[]; // 記事・規制の「地域」と同じ値（例：韓国）。関連記事の表示に使う
  area: string[]; // 東アジア／ASEAN／欧州（EU）など
  status: string[]; // 公開中／一部公開／準備中／ご依頼に応じて作成
  scope?: string; // 掲載の範囲
  baseDate?: string; // 基準日（YYYY-MM-DD）
  overview?: string; // 概要（3〜5行）
  points?: string; // リッチエディタ：押さえるべき点
  structure?: string; // リッチエディタ：法律の仕組み
  japanDiff?: string; // リッチエディタ：日本との違い（表）
  sampleTitle?: string; // サンプル資料の名前
  sampleSummary?: string; // サンプル資料の説明
  sampleContents?: string; // リッチエディタ：サンプル版に入っているもの
  sampleVersion?: string; // 例：v0.2（2026-11-19）
  sampleUrl?: string; // ダウンロード・フォームのURL。空のときは「準備中」と表示
  image?: MicroCMSImage;
  sortOrder?: number;
};

export type ListResponse<T> = {
  contents: T[];
  totalCount: number;
  offset: number;
  limit: number;
};
