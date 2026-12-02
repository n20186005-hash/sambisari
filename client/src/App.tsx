import Kalasan from "./pages/Kalasan";
import Home from "./pages/Home";
export default function App(){const path=window.location.pathname;return /\/candi-kalasan\/?$/.test(path) ? <Kalasan lang={path.startsWith("/en/")?"en":"id"}/> : <Home initialLang={path.startsWith("/en/")?"en":"id"} initialPath={path}/>}
