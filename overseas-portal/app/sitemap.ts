import type { MetadataRoute } from "next";
import { getArticles, getRegulations, getCountries } from "@/lib/microcms";
import { SITE_URL, hasCountryPage } from "@/lib/constants";

export const revalidate = 600;

// 先頭から順に、日付として読める最初の値を返す（読めない値は飛ばす。不正な日付があるとサイトマップ全体がエラーになるため）
const last = (...d: (string | undefined)[]) => {
  for (const v of d) {
    if (!v) continue;
    const t = new Date(v);
    if (!Number.isNaN(t.getTime())) return t;
  }
  return undefined;
};

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, regulations, countries] = await Promise.all([getArticles(), getRegulations(), getCountries()]);
  const newest = last(...articles.map((a) => a.updatedAt || a.date).sort().reverse());

  const fixed: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/`, lastModified: newest, changeFrequency: "daily", priority: 1 },
    { url: `${SITE_URL}/articles`, lastModified: newest, changeFrequency: "daily", priority: 0.8 },
    { url: `${SITE_URL}/regulations`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/countries`, changeFrequency: "weekly", priority: 0.8 },
    { url: `${SITE_URL}/seminars`, changeFrequency: "weekly", priority: 0.6 },
  ];

  return [
    ...fixed,
    ...regulations.map((r) => ({
      url: `${SITE_URL}/regulations/${r.id}`,
      lastModified: last(r.updatedAt, r.publishedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
    ...countries
      .filter((c) => hasCountryPage(c.status?.[0]))
      .map((c) => ({
        url: `${SITE_URL}/countries/${c.id}`,
        lastModified: last(c.updatedAt, c.baseDate),
        changeFrequency: "monthly" as const,
        priority: 0.7,
      })),
    ...articles.map((a) => ({
      url: `${SITE_URL}/articles/${a.id}`,
      lastModified: last(a.updatedAt, a.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    })),
  ];
}
