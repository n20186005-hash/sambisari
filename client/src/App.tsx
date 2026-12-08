import Kalasan from "./pages/Kalasan";
import Home from "./pages/Home";
import { AttractionPage, Nearby, HalfDay, halfDayPath } from "./pages/Nearby";
import { attractions, nearbyPath } from "./lib/attractions";

export default function App() {
  const path = window.location.pathname;
  const lang = path.startsWith("/en/") ? "en" : "id";
  const slug = path.replace(/^\/(?:en\/)?/, "").replace(/\/$/, "");
  if (slug === "candi-kalasan") return <Kalasan lang={lang} />;
  if (slug + "/" === halfDayPath) return <HalfDay lang={lang} />;
  if (slug + "/" === nearbyPath) return <Nearby lang={lang} />;
  const place = attractions.find(item => item.slug === slug);
  if (place) return <AttractionPage place={place} lang={lang} />;
  return <Home initialLang={lang} initialPath={path} />;
}
