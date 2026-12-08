import React from "react";
import data from "../data/kalasan.json";
import { GuideFooter } from "./Home";
import { attractions } from "../lib/attractions";
import { RelatedAttractions, VisitDetails } from "./Nearby";

export default function Kalasan({lang}:{lang:"id"|"en"}) {
  const id=lang==="id";
  const t=data.copy[lang];
  const home=id?"/":"/en/";
  const route=home+"candi-kalasan/";
  const place = attractions.find(item => item.slug === "candi-kalasan")!;
  const variant=data.variants.find(v=>v.language===lang)!;
  const schema=JSON.parse(JSON.stringify(variant.jsonLd));
  schema["@graph"][0].image={"@type":"ImageObject",url:"https://sambisari.com/candi-kalasan-fhikri-latifi.jpg",width:2304,height:4096,creator:{"@type":"Person",name:"Fhikri Latifi"},license:"https://creativecommons.org/licenses/by-sa/4.0/",creditText:"Fhikri Latifi / Wikimedia Commons · CC BY-SA 4.0"};
  schema["@graph"][1].name=t.title;
  return <div className="kalasan-page">
    <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/>
    <header className="kalasan-header"><a href={home}>SAMBISARI <b>FIELD GUIDE</b></a><nav aria-label={id?"Bahasa":"Language"}><a href="/candi-kalasan/" lang="id" aria-current={id?"page":undefined}>ID</a> / <a href="/en/candi-kalasan/" lang="en" aria-current={!id?"page":undefined}>EN</a></nav></header>
    <main className="kalasan-main">
      <nav className="kalasan-crumb" aria-label={id?"Jejak navigasi":"Breadcrumb"}><a href={home}>{id?"Beranda":"Home"}</a><span> / </span><a href={route} aria-current="page">Candi Kalasan</a></nav>
      <p className="section-kicker">KALIBENING · TIRTOMARTANI · SLEMAN</p>
      <h1>Candi Kalasan</h1>
      <p className="kalasan-deck">{id?"Pahatan, vajralepa, dan dua tujuan yang perlu dibedakan.":"Carvings, vajralepa, and two destinations to tell apart."}</p>
      <figure className="kalasan-photo"><img src="/candi-kalasan-fhikri-latifi.jpg" width="2304" height="4096" alt={t.alt}/><figcaption>{id?"Candi Kalasan dengan perancah, 3 Oktober 2026. Foto tidak memastikan kondisi akses saat ini. ":"Candi Kalasan with scaffolding, 3 October 2026. The photograph does not establish current access. "}<a href="https://commons.wikimedia.org/wiki/File:Candi_Kalasan_Yogyakarta.jpg">Fhikri Latifi / Wikimedia Commons</a> · <a href="https://creativecommons.org/licenses/by-sa/4.0/">CC BY-SA 4.0</a>.</figcaption></figure>
      <VisitDetails place={place} lang={lang} />
      <article className="kalasan-body">{t.paragraphs.map((p,i)=>"heading" in p?<h2 key={i}>{p.heading}</h2>:<p key={i}>{p.text}</p>)}</article>
      <section className="kalasan-map"><h2>{id?"Alamat dan peta":"Address and map"}</h2><p>Kalibening, Tirtomartani, Kalasan, Sleman, Daerah Istimewa Yogyakarta, Indonesia.</p><a className="btn btn-dark" href={schema["@graph"][0].hasMap}>{id?"Cari Candi Kalasan di peta ↗":"Find Candi Kalasan on the map ↗"}</a><p>{id?"Pastikan hasil peta menyebut Candi Kalasan, bukan Candi Sambisari.":"Check that the map result names Candi Kalasan, rather than Candi Sambisari."}</p></section>
      <section className="kalasan-sources"><h2>{id?"Bacaan terkait":"Further reading"}</h2><ul><li><a href="https://budaya.jogjaprov.go.id/artikel/detail/18-candi-kalasan">Dinas Kebudayaan DIY: Candi Kalasan (2012)</a></li><li><a href="https://budaya.jogjaprov.go.id/artikel/detail/862-penataan-situs-kalasan-di-tahun-2022">Dinas Kebudayaan DIY: Penataan Situs Kalasan di Tahun 2022 (2023)</a></li></ul></section>
      <RelatedAttractions place={place} lang={lang} />
      <a className="back-link" href={home}>← {id?"Kembali ke panduan Candi Sambisari":"Return to the Candi Sambisari guide"}</a>
    </main><GuideFooter lang={lang}/>
  </div>;
}
