import Link from "next/link";
import { getCountries } from "@/lib/microcms";
import { AREAS, hasCountryPage } from "@/lib/constants";
import { ContactBand } from "@/components/Footer";

export const revalidate = 600;
export const metadata = { title: "国から探す" };

export default async function CountriesPage() {
  const countries = await getCountries();
  const areas = AREAS.filter((a) => countries.some((c) => c.area?.includes(a.value)));
  return (
    <>
      <section className="band">
        <div className="wrap">
          <div className="crumbs"><Link href="/">ホーム</Link> ＞ 国から探す</div>
          <h1>国から探す</h1>
          <p>日系企業の海外拠点向けに、各国の環境・安全衛生の法令を、日本の法令と比べて整理しています。各国のページから、法令の概要をまとめたサンプル資料をダウンロードいただけます。</p>
        </div>
      </section>
      <div className="wrap page">
        {areas.map((a) => (
          <section className="sec" key={a.value}>
            <div className="sec-h"><h2>{a.value}</h2></div>
            <div className="regs">
              {countries.filter((c) => c.area?.includes(a.value)).map((c) =>
                hasCountryPage(c.status?.[0]) ? (
                  <Link key={c.id} href={`/countries/${c.id}`} className="reg">
                    <div className="meta">{c.nameEn}</div>
                    <strong>{c.name}</strong>
                    <div className="meta"><span className="st st-適用中">{c.status?.[0]}</span>サンプル資料あり{c.baseDate ? `／基準日 ${c.baseDate}` : ""}</div>
                  </Link>
                ) : (
                  <div key={c.id} className="reg reg-off">
                    <div className="meta">{c.nameEn}</div>
                    <strong>{c.name}</strong>
                    <div className="meta"><span className="badge-end">{c.status?.[0]}</span></div>
                  </div>
                ),
              )}
            </div>
          </section>
        ))}
      </div>
      <ContactBand heading="掲載のない国も、ご依頼に応じて調査します。" />
    </>
  );
}
