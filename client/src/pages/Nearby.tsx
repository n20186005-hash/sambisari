import React from "react";
import { GuideFooter } from "./Home";
import {
  attractionPath, attractions, localizedPath, mapUrl, nearbyPath, regionNames,
  type Attraction, type Language,
} from "../lib/attractions";

export function NearbyLink({ lang }: { lang: Language }) {
  return <a href={localizedPath(lang, nearbyPath)}>{lang === "id" ? "Semua panduan tempat sekitar →" : "All nearby attraction guides →"}</a>;
}

function GuideLayout({ lang, path, title, children }: {
  lang: Language; path: string; title: string; children: React.ReactNode;
}) {
  const id = lang === "id";
  return <div className="kalasan-page">
    <header className="kalasan-header">
      <a href={localizedPath(lang, "")}>SAMBISARI <b>FIELD GUIDE</b></a>
      <nav aria-label={id ? "Bahasa" : "Language"}>
        <a href={localizedPath("id", path)} lang="id" aria-current={id ? "page" : undefined}>ID</a>
        {" / "}
        <a href={localizedPath("en", path)} lang="en" aria-current={!id ? "page" : undefined}>EN</a>
      </nav>
    </header>
    <main className="kalasan-main">
      <nav className="kalasan-crumb" aria-label={id ? "Jejak navigasi" : "Breadcrumb"}>
        <a href={localizedPath(lang, "")}>{id ? "Beranda" : "Home"}</a>
        {path !== nearbyPath && <> / <a href={localizedPath(lang, nearbyPath)}>{id ? "Sekitar" : "Nearby"}</a></>}
        {" / "}<span aria-current="page">{title}</span>
      </nav>
      {children}
    </main>
    <GuideFooter lang={lang} />
  </div>;
}

export function Nearby({ lang }: { lang: Language }) {
  const id = lang === "id";
  const title = id ? "Tempat wisata sekitar Candi Sambisari" : "Attractions near Sambisari Temple";
  return <GuideLayout lang={lang} path={nearbyPath} title={title}>
    <h1>{title}</h1>
    <p className="kalasan-deck">{id
      ? "Susun rute dari Kalasan ke Prambanan dan Berbah, atau pilih pemberhentian di pusat kota, lereng Merapi, dan perbukitan di selatan."
      : "Plan a route from Kalasan to Prambanan and Berbah, or pick stops in the city centre, Merapi foothills and southern hills."}</p>
    <p><HalfDayLink lang={lang} /></p>
    {regionNames[lang].map((region, group) => {
      const places = attractions.filter(place => place.group === group);
      if (!places.length) return null;
      return <section className="kalasan-sources" key={region}>
        <h2>{region}</h2>
        <ul>{places.map(place => <li key={place.slug}>
          <a href={localizedPath(lang, attractionPath(place))}>{place.name}</a>
          <p>{place.copy[lang].look}</p>
        </li>)}</ul>
      </section>;
    })}
  </GuideLayout>;
}

export function VisitDetails({ place, lang }: { place: Attraction; lang: Language }) {
  const id = lang === "id";
  const map = mapUrl(place);
  const source = <a href={place.source}>{id ? "Informasi kunjungan" : "Visitor information"} ↗</a>;
  return <>
    <section className="kalasan-body">
      <h2>{id ? "Informasi dasar" : "Visitor information"}</h2>
      <dl className="attraction-facts">
        <div><dt>{id ? "Lokasi" : "Location"}</dt><dd>{place.address}</dd></div>
        {place.operator && <div>
          <dt>{id ? "Pengelola" : "Management"}</dt><dd><a href={place.source}>{place.operator[lang]}</a></dd>
        </div>}
        <div><dt>{id ? "Jam buka" : "Opening hours"}</dt><dd>{place.hoursSource && place.hours ? <a href={place.hoursSource}>{place.hours[lang]}</a> : place.hours?.[lang] ?? source}</dd></div>
        <div><dt>{id ? "Tiket" : "Admission"}</dt><dd>{place.feeSource && place.fees
          ? <a href={place.feeSource}>{place.fees[lang]}</a>
          : place.fees?.[lang] ?? source}</dd></div>
      </dl>
      <h2>{id ? "Cara menuju lokasi" : "Getting there"}</h2>
      <p>{place.copy[lang].arrival}</p>
      <h2>{id ? "Titik foto" : "Photo viewpoints"}</h2>
      <p>{place.copy[lang].photo}</p>
    </section>
    <section className="kalasan-map">
      <h2>{id ? "Ulasan pengunjung" : "Visitor reviews"}</h2>
      {place.rating && <p><a href={place.ratingSource}>{place.rating[lang]}</a></p>}
      <a href={map}>{id ? "Lihat rating dan ulasan terbaru di Google Maps ↗" : "See the latest rating and reviews on Google Maps ↗"}</a>
    </section>
  </>;
}

export function RelatedAttractions({ place, lang }: { place: Attraction; lang: Language }) {
  const inRegion = attractions.filter(item => item.group === place.group && item.slug !== place.slug);
  const current = attractions.indexOf(place);
  const related = [...inRegion.filter(item => attractions.indexOf(item) > current),
    ...inRegion.filter(item => attractions.indexOf(item) < current)].slice(0, 3);
  return <section className="kalasan-sources">
    <h2>{lang === "id" ? "Lanjutkan perjalanan" : "Continue your visit"}</h2>
    <ul>{related.map(item => <li key={item.slug}>
      <a href={localizedPath(lang, attractionPath(item))}>{item.name}</a>
    </li>)}</ul>
    <NearbyLink lang={lang} />
    {halfDayStops.some(stop => stop.slug === place.slug) && <p><HalfDayLink lang={lang} /></p>}
  </section>;
}

export function AttractionPage({ place, lang }: { place: Attraction; lang: Language }) {
  const id = lang === "id";
  const content = place.copy[lang];
  const map = mapUrl(place);
  const route = localizedPath(lang, attractionPath(place));
  const canonical = "https://sambisari.com" + route;
  const planning = [
    {
      checklist: id ? "Mulai dari halaman pengunjung dan lihat susunan situs sebelum mendekati detail. Ikuti batas akses dan gunakan zoom untuk pahatan yang berada di balik pagar." : "Start in the visitor grounds to read the layout before looking at details. Stay within access boundaries and use zoom for carvings behind barriers.",
      question: id ? "Apa yang perlu dibawa ke situs?" : "What should I bring to the site?",
      answer: id ? "Bawa air, pelindung matahari dan sepatu dengan tapak yang baik. Periksa pijakan saat batu atau tanah basah." : "Bring water, sun protection and shoes with good grip. Watch your footing on wet stone or soil.",
    },
    {
      checklist: id ? "Pilih satu bagian yang paling ingin dilihat terlebih dahulu. Simpan titik jemput di jalan yang dapat dicapai kendaraan untuk perjalanan berikutnya." : "Start with the part you most want to see. Save a pickup point on a vehicle-accessible street for your next stop.",
      question: id ? "Di mana sebaiknya menginap untuk jadwal kota?" : "Where should I stay for a city itinerary?",
      answer: id ? "Pilih penginapan di pusat Yogyakarta untuk menggabungkan museum, pasar dan kawasan Keraton. Berangkat dari sisi timur kota bila jadwal utama berada di Kalasan atau Prambanan." : "Stay in central Yogyakarta to combine museums, markets and the palace district. The east side of the city is a convenient base if Kalasan or Prambanan is your main itinerary.",
    },
    {
      checklist: id ? "Selesaikan kunjungan museum sebelum menambah pemberhentian di lereng Merapi. Atur kendaraan pulang sebelum mendaki lebih jauh dari koridor utama." : "Complete the museum visit before adding stops on the Merapi slopes. Arrange your return ride before continuing away from the main road.",
      question: id ? "Apa yang perlu disiapkan untuk cuaca Kaliurang?" : "What should I bring for Kaliurang weather?",
      answer: id ? "Bawa lapisan tipis dan pelindung hujan untuk perpindahan dari kendaraan ke museum. Sisakan waktu ekstra saat jarak pandang di jalan menurun." : "Pack a light layer and rain protection for the walk from the vehicle to the museum. Allow extra time when road visibility drops.",
    },
    {
      checklist: id ? "Cek cuaca dan kondisi jalan sebelum naik. Ikuti jalur pengunjung, lalu mulai perjalanan kembali sebelum gelap bila belum mengenal jalan." : "Check the weather and road conditions before heading uphill. Stay on visitor paths and start back before dark if the roads are unfamiliar.",
      question: id ? "Kapan sebaiknya berangkat ke perbukitan?" : "When should I leave for the hills?",
      answer: id ? "Berangkat pada siang hari agar tiba dengan cukup cahaya untuk mengenali jalan masuk. Untuk kunjungan senja, rencanakan titik jemput dan rute pulang sebelum memotret." : "Travel during daylight so you can see the approach. For a sunset visit, plan the pickup point and return route before settling in for photographs.",
    },
  ][place.group];
  const schema = {
    "@context": "https://schema.org",
    "@type": "TouristAttraction",
    "@id": canonical + "#place",
    name: place.name,
    url: canonical,
    description: content.look,
    image: "https://sambisari.com" + place.image,
    address: { "@type": "PostalAddress", streetAddress: place.address, addressCountry: "ID" },
    hasMap: map,
  };
  return <GuideLayout lang={lang} path={attractionPath(place)} title={place.name}>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replaceAll("<", "\\u003c") }} />
    <h1>{place.name}</h1>
    <p className="kalasan-deck">{content.look}</p>
    <p>{place.address} · <a href={map}>{id ? "Lihat lokasi ↗" : "View location ↗"}</a></p>
    <figure className="kalasan-photo">
      <img src={place.image} alt={place.name} />
      <figcaption>{place.photoNote && <>{place.photoNote[lang]} · </>}<a href={place.credit}>{id ? "Sumber dan kredit foto" : "Photo source and credit"}</a></figcaption>
    </figure>
    <VisitDetails place={place} lang={lang} />
    <section className="kalasan-body">
      <h2>{id ? "Urutan kunjungan" : "Suggested visit"}</h2>
      <ol className="attraction-steps">
        <li>{content.arrival}</li>
        <li>{planning.checklist}</li>
        <li>{id ? "Buka peta tujuan berikutnya dari daftar di bawah dan periksa titik masuk sebelum berangkat." : "Open the map for your next stop from the guides below and check its entrance before leaving."}</li>
      </ol>
      <h2>{id ? "Pertanyaan pengunjung" : "Visitor questions"}</h2>
      {[
        [planning.question, planning.answer],
        [id ? "Apa nama tempat untuk aplikasi kendaraan?" : "Which place name should I use in a ride app?", <a href={map}>{place.mapName} · {place.address}</a>],
        [id ? "Bisa digabung dengan Candi Sambisari?" : "Can I combine this with Sambisari Temple?", <a href={localizedPath(lang, nearbyPath)}>{regionNames[lang][place.group]} · {id ? "Pilih pemberhentian berdasarkan kawasan." : "Choose stops by area."}</a>],
        [id ? "Bagaimana mengecek jadwal atau tiket?" : "How do I check hours or tickets?", <a href={place.source}>{id ? "Buka informasi tempat sebelum berangkat." : "Open visitor information before leaving."}</a>],
        [id ? "Bagaimana mengecek akses tanpa tangga?" : "How can I check for step-free access?", id ? "Tanyakan kepada petugas tentang jalur dari titik turun ke area utama, termasuk permukaan jalan dan tangga." : "Ask staff about the route from the drop-off to the main visitor area, including surfaces and steps."],
      ].map(([question, answer]) => <details key={String(question)} className="attraction-question">
        <summary>{question}</summary><p>{answer}</p>
      </details>)}
    </section>
    <section className="kalasan-map">
      <h2>{id ? "Alamat dan peta" : "Address and map"}</h2>
      <p>{place.address}, Indonesia</p>
      <a className="btn btn-dark" href={map}>{id ? "Buka di Google Maps ↗" : "Open in Google Maps ↗"}</a>
      <p><a href={place.source}>{id ? "Sumber informasi tempat" : "Attraction information source"} ↗</a></p>
    </section>
    <RelatedAttractions place={place} lang={lang} />
  </GuideLayout>;
}

export const halfDayPath = "kalasan-berbah-sambirejo/";
export const halfDayCopy = {
  id: {
    title: "Rute Setengah Hari Kalasan–Berbah–Sambirejo",
    intro: "Mulai dari Candi Sambisari, singgah di singkapan lava Sungai Opak, lalu naik ke Tebing Breksi. Sisihkan sekitar empat jam termasuk perjalanan antarstop. Candi Ijo menjadi pilihan tambahan bila masih ada waktu.",
  },
  en: {
    title: "Kalasan–Berbah–Sambirejo Half-Day Itinerary",
    intro: "Start at Sambisari Temple, stop at the Opak River lava outcrop, and head uphill to Tebing Breksi. Allow about four hours including transfers. Add Candi Ijo if time allows.",
  },
};

const halfDayStops = [
  { slug: "lava-bantal-berbah", time: "09:45", id: "Amati bentuk lava dari titik pandang di tepi sungai. Setelah hujan, tetap di jalur atas dan hindari batu basah di tepi air.", en: "Look for rounded lava forms from a riverside viewpoint. After rain, stay on the upper path and keep off wet rocks by the water." },
  { slug: "tebing-breksi", time: "11:00", id: "Lihat relief dari pelataran bawah lebih dulu. Naik melalui tangga yang dibuka bila ingin melihat panorama dari atas.", en: "See the reliefs from the lower court first, then take the open staircase if you want a view from above." },
  { slug: "candi-ijo", time: "12:15", id: "Pemberhentian opsional. Minta pengemudi menggunakan pin Candi Ijo, lalu berjalan dari teras masuk menuju candi induk.", en: "Optional stop. Ask your driver to use the Candi Ijo pin, then walk from the entrance terrace toward the main temple." },
];

function HalfDayLink({ lang }: { lang: Language }) {
  return <a href={localizedPath(lang, halfDayPath)}>{halfDayCopy[lang].title} →</a>;
}

export function HalfDay({ lang }: { lang: Language }) {
  const id = lang === "id";
  const t = halfDayCopy[lang];
  return <GuideLayout lang={lang} path={halfDayPath} title={t.title}>
    <h1>{t.title}</h1>
    <p className="kalasan-deck">{t.intro}</p>
    <figure className="kalasan-photo">
      <img src="/01-sambisari-main-temple-crisco1492.jpg" alt="Candi Sambisari" />
      <figcaption><a href="https://commons.wikimedia.org/wiki/Category:Sambisari_Temple">Crisco 1492 / Wikimedia Commons</a></figcaption>
    </figure>
    <section className="kalasan-body">
      <h2>{id ? "Urutan perjalanan" : "Stops in order"}</h2>
      <p>{id ? "Jam di bawah adalah contoh jadwal dalam WIB. Gunakan mobil atau kendaraan sewaan untuk berpindah, dan sepakati penjemputan di tiap pintu masuk." : "Times below are suggested arrival times in WIB. Travel between stops by car or hired vehicle and arrange pickup at each entrance."}</p>
      <ol className="attraction-steps">
        <li><b>08:30 · <a href={localizedPath(lang, "")}>Candi Sambisari</a></b>
          <p>{id ? "Mulai dari tepian pelataran untuk melihat kompleks yang lebih rendah dari lahan sekitar. Turun lewat tangga pengunjung untuk mengamati candi induk dan candi pendamping." : "Start at the rim to see the complex below ground level. Take the visitor steps to look at the main temple and companion shrines."}</p>
          <p><a href="https://sisparnas.kemenpar.go.id/p/63606">{id ? "SISParnas mencantumkan 08.00–16.00 hari kerja dan 07.00–17.00 akhir pekan." : "SISParnas lists 08:00–16:00 on weekdays and 07:00–17:00 on weekends."}</a></p>
          <p><a href="https://peraturan.bpk.go.id/Download/374459/Perbup%20Sleman%20Nomor%2092%20Tahun%202024.pdf#page=4">{id ? "Tarif Perbup Sleman 92/2024: domestik Rp9.750, pelajar domestik Rp3.750, mancanegara Rp19.750." : "Sleman Regulation 92/2024 lists IDR 9,750 domestic, IDR 3,750 domestic students and IDR 19,750 international."}</a></p>
          <p>{id ? "Google Maps: 4,6/5 dari 8.186 ulasan (19 Oktober 2026)." : "Google Maps: 4.6/5 from 8,186 reviews (19 October 2026)."}{" "}<a href="https://maps.app.goo.gl/YHZQSSJ9LiyG6KUq8">{id ? "Peta dan ulasan Google Maps" : "Google Maps and reviews"} ↗</a></p>
        </li>
        {halfDayStops.map(stop => {
          const place = attractions.find(item => item.slug === stop.slug)!;
          return <li key={stop.slug}><b>{stop.time} · <a href={localizedPath(lang, attractionPath(place))}>{place.name}</a></b>
            <p>{stop[lang]}</p>
            <p>{place.hours?.[lang]} {place.fees?.[lang]} <a href={mapUrl(place)}>{id ? "Peta dan ulasan ↗" : "Map and reviews ↗"}</a></p>
            {place.rating && <p><a href={place.ratingSource}>{place.rating[lang]}</a></p>}
          </li>;
        })}
      </ol>
      <p>{id ? "Untuk tiga pemberhentian, akhiri perjalanan di Tebing Breksi. Bila ingin fokus pada candi, lanjutkan langsung ke Candi Ijo setelah Berbah." : "For three stops, finish at Tebing Breksi. For a temple-focused outing, go directly to Candi Ijo after Berbah."}</p>
    </section>
    <NearbyLink lang={lang} />
  </GuideLayout>;
}
