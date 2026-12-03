import { Routes, Route } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import RutaPrivada from "./components/RutaPrivada.jsx";
import Principal from "./pages/Principal.jsx";
import Buscador from "./pages/Buscador.jsx";
import DwellingPage from "./pages/DwellingPage.jsx";
import Calls from "./pages/Calls.jsx";
import CallPage from "./pages/CallPage.jsx";
import NotFound from "./pages/NotFound.jsx";
import Solicitud from "./pages/Solicitud.jsx";
import MisSolicitudes from "./pages/MisSolicitudes.jsx";
import Entrar from "./pages/Entrar.jsx";
import Registro from "./pages/Registro.jsx";
import Privacidad from "./pages/Privacidad.jsx";

// Une cada dirección (URL) con su página. Todas van dentro de Layout, así que
// comparten cabecera y pie. ":id" es una parte variable y "*" recoge cualquier
// ruta que no exista (página 404).
function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/entrar" element={<Entrar />} />
        <Route path="/registro" element={<Registro />} />
        <Route path="/privacidad" element={<Privacidad />} />
        <Route element={<RutaPrivada />}>
          <Route path="/" element={<Principal />} />
          <Route path="/viviendas" element={<Buscador />} />
          <Route path="/viviendas/:id" element={<DwellingPage />} />
          <Route path="/convocatorias" element={<Calls />} />
          <Route path="/convocatorias/:id" element={<CallPage />} />
          <Route path="/solicitud" element={<Solicitud />} />
          <Route path="/mi-solicitud" element={<MisSolicitudes />} />
          <Route path="*" element={<NotFound />} />
        </Route>
      </Route>
    </Routes>
  );
}
export default App;
