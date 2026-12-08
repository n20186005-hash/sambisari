import React from 'react';
import {renderToString} from 'react-dom/server';
import {readFile,mkdir,writeFile} from 'node:fs/promises';
import path from 'node:path';
import Home from '../client/src/pages/Home';
import Kalasan from '../client/src/pages/Kalasan';
import { AttractionPage, Nearby, HalfDay, halfDayPath, halfDayCopy } from '../client/src/pages/Nearby';
import {
  attractionPath, attractions, attractionTitle, localizedPath, nearbyPath,
} from '../client/src/lib/attractions';
import kalasan from '../client/src/data/kalasan.json';
const origin='https://sambisari.com';const dir=path.resolve('dist/public');
const homePaths = ['', 'privacy-policy/', 'terms-of-service/', 'cookie-settings/'];
const guidePlaces = attractions.filter(place => place.slug !== 'candi-kalasan');
const routes = [...homePaths, 'candi-kalasan/', nearbyPath, halfDayPath, ...guidePlaces.map(attractionPath)];
const languages = ['id', 'en'] as const;
const landing = {
 id: {
  title: 'Tempat Wisata Sekitar Candi Sambisari | Panduan Yogyakarta',
  description: 'Jelajahi candi, museum dan perbukitan sekitar Sambisari dengan foto, rute, alamat dan peta tiap tempat.',
 },
 en: {
  title: 'Attractions Near Sambisari Temple | Yogyakarta Visitor Guides',
  description: 'Explore temples, museums and hills around Sambisari with site photos, directions, addresses and maps.',
 },
};
const titles={id:['Candi Sambisari Jogja: Lokasi, Sejarah & Panduan Kunjungan','Kebijakan Privasi | Sambisari Field Guide','Syarat Layanan | Sambisari Field Guide','Pengaturan Cookie | Sambisari Field Guide'],en:['Sambisari Temple Yogyakarta: Location, History & Visiting Guide','Privacy Policy | Sambisari Field Guide','Terms of Service | Sambisari Field Guide','Cookie Settings | Sambisari Field Guide']};
const descriptions={id:['Panduan independen Candi Sambisari di Kalasan, Sleman: lokasi dan peta, konteks sejarah, informasi kunjungan bersumber dan hal yang perlu dikonfirmasi.','Cara panduan independen Sambisari menangani data teknis, layanan pihak ketiga dan pilihan privasi pengunjung.','Ketentuan penggunaan panduan independen Sambisari, sumber informasi, hak cipta dan batas kepastian perjalanan.','Kelola persetujuan analitik dan penyimpanan preferensi pada panduan independen Sambisari.'],en:['Independent Sambisari Temple guide in Kalasan, Sleman: location and map, historical context, sourced visitor information and details to confirm before travel.','How the independent Sambisari guide handles technical data, third-party services and visitor privacy choices.','Terms for using the independent Sambisari guide, its information sources, copyright and limits of travel guidance.','Manage analytics consent and preference storage for the independent Sambisari visitor guide.']};
const esc=(s:string)=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
let template=await readFile(path.join(dir,'index.html'),'utf8');
template=template.replace(/<title>[\s\S]*?<\/title>/g,'').replace(/<link\b[^>]*rel="(?:canonical|alternate)"[^>]*>/g,'').replace(/<meta\b[^>]*>/g,tag=>/name="(?:description|twitter:[^"]*)"|property="og:[^"]*"/.test(tag)?'':tag);
for (const [index, slug] of routes.entries()) for (const lang of languages) {
 const route = localizedPath(lang, slug);
 const item = guidePlaces.find(place => attractionPath(place) === slug);
 const isKalasan = slug === 'candi-kalasan/';
 const isHalfDay = slug === halfDayPath;
 const isNearby = slug === nearbyPath;
 const title = item ? attractionTitle(item, lang) : isKalasan ? kalasan.copy[lang].title :
   isHalfDay ? halfDayCopy[lang].title : isNearby ? landing[lang].title : titles[lang][index];
 const description = item ? item.copy[lang].look : isKalasan ? kalasan.copy[lang].description :
   isHalfDay ? halfDayCopy[lang].intro : isNearby ? landing[lang].description : descriptions[lang][index];
 const image = item?.image ?? (isKalasan ? '/candi-kalasan-fhikri-latifi.jpg' : '/01-sambisari-main-temple-crisco1492.jpg');
 const alternates = [...languages, 'x-default'].map(code =>
   `<link rel="alternate" hreflang="${code}" href="${origin + localizedPath(code === 'en' ? 'en' : 'id', slug)}">`
 ).join('');
 const head = `<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index, follow"><link rel="canonical" href="${origin + route}">${alternates}<meta property="og:type" content="website"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${origin + route}"><meta property="og:locale" content="${lang === 'id' ? 'id_ID' : 'en_US'}"><meta property="og:image" content="${origin + image}"><meta name="twitter:card" content="summary_large_image">`;
 const body = renderToString(item ? <AttractionPage place={item} lang={lang}/> :
   isKalasan ? <Kalasan lang={lang}/> :
   isHalfDay ? <HalfDay lang={lang}/> :
   isNearby ? <Nearby lang={lang}/> :
   <Home initialLang={lang} initialPath={route}/>);
 const html = template.replace(/<html lang="[^"]*">/, `<html lang="${lang}">`)
   .replace('</head>', head + '</head>')
   .replace('<div id="root"></div>', `<div id="root">${body}</div>`);
 const target = path.join(dir, route.slice(1), 'index.html');
 await mkdir(path.dirname(target), { recursive: true });
 await writeFile(target, html);
}
await writeFile(path.join(dir,'404.html'),'<!doctype html><html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="robots" content="noindex, follow"><title>404 — Sambisari Field Guide</title></head><body><main><h1>404</h1><p>Halaman tidak ditemukan / Page not found.</p><a href="/">Panduan Bahasa Indonesia</a> · <a href="/en/">English guide</a></main></body></html>');
await writeFile(path.join(dir,'robots.txt'),`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
const urls = routes.flatMap(slug => languages.map(lang => {
 const alternates = [...languages, 'x-default'].map(code =>
   `<xhtml:link rel="alternate" hreflang="${code}" href="${origin + localizedPath(code === 'en' ? 'en' : 'id', slug)}"/>`
 ).join('');
 return `<url><loc>${origin + localizedPath(lang, slug)}</loc>${alternates}</url>`;
}));
await writeFile(path.join(dir, 'sitemap.xml'),
 `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${urls.join('')}</urlset>`);
console.log(`Prerendered ${urls.length} language pages, noindex 404, sitemap and robots.`);
