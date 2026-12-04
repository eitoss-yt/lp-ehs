import Image from "next/image";
import type { Article } from "@/lib/types";

/** 記事の冒頭に置く、ダウンロード資料への短い案内（本文の後の枠へ移動） */
export function ArticleDownloadLead({ a }: { a: Article }) {
  if (!a.downloadUrl) return null;
  return (
    <p className="dl-lead">
      <span>この記事の内容をまとめた{a.downloadTitle || "資料"}を、無料でダウンロードいただけます。</span>
      <a href="#download">資料を見る</a>
    </p>
  );
}

/** 本文の後に置く、ダウンロード資料の案内の枠 */
export function ArticleDownloadBox({ a }: { a: Article }) {
  if (!a.downloadUrl) return null;
  return (
    <section id="download" className="dl-box">
      {a.downloadImage && (
        <Image src={a.downloadImage.url} alt="" width={a.downloadImage.width || 1280} height={a.downloadImage.height || 720} sizes="(max-width:640px) 100vw, 280px" />
      )}
      <div className="dl-box-b">
        <span className="dl-box-l">無料ダウンロード</span>
        <h2>{a.downloadTitle || "資料をダウンロードする"}</h2>
        {a.downloadText && <p>{a.downloadText}</p>}
        <a className="btn btn-accent" href={a.downloadUrl}>資料をダウンロードする（無料）</a>
      </div>
    </section>
  );
}
