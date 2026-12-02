import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getArticles, getCountries, getCountry } from "@/lib/microcms";
import { hasCountryPage, SITE } from "@/lib/constants";
import { ArticleList } from "@/components/ArticleList";
import { ContactBand } from "@/components/Footer";
import { SampleDownload } from "@/components/SampleDownload";

export const revalidate = 600;
type P = Promise<{ id: string }>;

export async function generateStaticParams() {
  return (await getCountries()).filter((c) => hasCountryPage(c.status?.[0])).map((c) => ({ id: c.id }));
}
export async function generateMetadata({ params }: { params: P }): Promise<Metadata> {
  const c = await getCountry((await params).id);
  return c ? { title: `${c.name}の環境・安全衛生の法令`, description: c.overview } : {};
}

export default async function CountryPage({ params }: { params: P }) {
  const { id } = await params;
  const [c, countries, articles] = await Promise.all([getCountry(id), getCountries(), getArticles()]);
  if (!c || !hasCountryPage(c.status?.[0])) notFound();
  const related = articles.filter((a) => c.region?.some((r) => a.regions?.includes(r))).slice(0, 5);
  const siblings = countries.filter((x) => x.area?.[0] === c.area?.[0]);
  const sections = [
    ["overview", "概要", !!c.overview],
    ["points", "押さえるべき点", !!c.points],
    ["structure", "法律の仕組み", !!c.structure],
    ["japan", "日本との違い", !!c.japanDiff],
    ["sample", "サンプル資料ダウンロード", true],
    ["articles", "関連する記事", related.length > 0],
  ].filter((s) => s[2]) as [string, string, boolean][];

  return (
    <>
      <section className="band reg-hero">
        <div className="wrap">
          <div className="crumbs">
            <Link href="/">ホーム</Link> ＞ <Link href="/countries">国から探す</Link> ＞ {c.area?.[0]} ＞ {c.name}
          </div>
          <div className="tags">
            <span className="tag">{c.area?.[0]}</span>
            {c.scope && <span className="tag tag-line">{c.scope}</span>}
            <span className="st st-適用中">{c.status?.[0]}</span>
          </div>
          <h1>{c.name}の環境・安全衛生の法令</h1>
          <div className="sub">{c.nameEn}{c.baseDate ? `｜基準日：${c.baseDate}` : ""}</div>
          <p className="actions"><a className="btn btn-accent" href="#sample">サンプル資料をダウンロード</a></p>
        </div>
      </section>
      <div className="wrap main">
        <div className="sheet prose">
          {c.image && <Image className="cover" src={c.image.url} alt="" width={960} height={600} sizes="(max-width:960px) 100vw, 800px" priority />}
          {c.overview && (<section id="overview"><h2>概要</h2><p>{c.overview}</p></section>)}
          {c.points && (<section id="points"><h2>押さえるべき点</h2><div dangerouslySetInnerHTML={{ __html: c.points }} /></section>)}
          {c.structure && (<section id="structure"><h2>法律の仕組み</h2><div dangerouslySetInnerHTML={{ __html: c.structure }} /></section>)}
          {c.japanDiff && (<section id="japan"><h2>日本との違い</h2><div className="diff" dangerouslySetInnerHTML={{ __html: c.japanDiff }} /></section>)}
          <section id="sample">
            <h2>サンプル資料ダウンロード</h2>
            <p>このページの内容をもとに、{c.name}の法令の概要をまとめた資料（サンプル版）をご用意しています。</p>
            <SampleDownload c={c} />
          </section>
          {related.length > 0 && (<section id="articles"><h2>関連する記事</h2><ArticleList items={related} /></section>)}
          <p className="note">※ 本ページは各国の官報・政府の法令データベースなどの公開情報にもとづく概要です。法令の解釈・適用の最終判断は、原文と所管官庁でご確認ください。</p>
        </div>
        <aside className="side">
          <div className="box toc">
            <h3>このページの目次</h3>
            <div className="box-b">{sections.map(([k, l]) => <a key={k} href={`#${k}`}>{l}</a>)}</div>
          </div>
          <SampleDownload c={c} compact />
          <div className="box">
            <h3>{c.area?.[0]}の国</h3>
            <div className="box-b">
              <ul>
                {siblings.map((s) => (
                  <li key={s.id}>
                    {s.id === c.id ? <b>{s.name}</b> : hasCountryPage(s.status?.[0]) ? <Link href={`/countries/${s.id}`}>{s.name}</Link> : <b className="muted">{s.name}（{s.status?.[0]}）</b>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="box">
            <h3>全体版・チェック表について</h3>
            <div className="box-b">
              <p className="side-p">分野ごとの解説を含む全体版と、条文ごとに該当・非該当を判定できるチェック表（Excel）は、拠点の状況に合わせてご提供しています。</p>
              <a className="btn btn-primary btn-sm" href={SITE.contactUrl}>相談する</a>
            </div>
          </div>
        </aside>
      </div>
      <ContactBand heading={`${c.name}の拠点の法令対応、まずは対象の洗い出しから。`} />
    </>
  );
}
