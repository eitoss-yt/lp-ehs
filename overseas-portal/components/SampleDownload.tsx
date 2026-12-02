import type { Country } from "@/lib/types";
import { SITE } from "@/lib/constants";

/** 国のページの「サンプル資料ダウンロード」。sampleUrl が空のときは準備中として、お問い合わせへ案内する */
export function SampleDownload({ c, compact = false }: { c: Country; compact?: boolean }) {
  const title = c.sampleTitle || `${c.name} EHS 法令の解説（サンプル版）`;
  const ready = !!c.sampleUrl;
  if (compact) {
    return (
      <div className="mail">
        <h3>{title}</h3>
        <p>{ready ? "法令の概要をまとめたサンプル版を、無料でダウンロードいただけます。" : "サンプル版は準備中です。先にご覧になりたい方はお問い合わせください。"}</p>
        {ready ? (
          <a className="btn btn-accent" href={c.sampleUrl}>無料ダウンロード</a>
        ) : (
          <a className="btn btn-line" href={SITE.contactUrl}>お問い合わせ</a>
        )}
      </div>
    );
  }
  return (
    <div className="sample">
      <div className="sample-doc" aria-hidden="true">
        <small>{c.nameEn || c.name}</small>
        <b>{c.name}<br />EHS 法令の解説</b>
        <span>サンプル版</span>
      </div>
      <div className="sample-b">
        <h3>{title}</h3>
        {c.sampleSummary && <p>{c.sampleSummary}</p>}
        {c.sampleContents && <div className="sample-in" dangerouslySetInnerHTML={{ __html: c.sampleContents }} />}
        <div className="sample-f">
          <span className="sample-v">形式：Word（PDF）{c.sampleVersion ? `／${c.sampleVersion}` : ""}</span>
          {ready ? (
            <a className="btn btn-accent" href={c.sampleUrl}>サンプル版を無料ダウンロード</a>
          ) : (
            <>
              <span className="badge-end">準備中</span>
              <a className="btn btn-line" href={SITE.contactUrl}>先に見たい方はお問い合わせ</a>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
