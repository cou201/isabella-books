import "./App.css";
import ElMasEsUnLaberintoDeSuenos from "./components/books/ElmarEsUnLaberintoDeSuenos/ElMasEsUnLaberintoDeSuenos";
import ElSilencioDeUnaHabitacion from "./components/books/ElSilencioDeUnaHabitacion/ElSilencioDeUnaHabitacion";
import VuelveComoLaMarea from "./components/books/VuelveComoLaMarea/VuelveComoLaMarea";

import Home from "./components/Home/Home";
import { BrowserRouter as Router, Route, Routes } from "react-router-dom";
import Information from "./components/information/information";
import Flowers from "./components/Flowers/Flowers";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/mar-de-suenos" element={<ElMasEsUnLaberintoDeSuenos />} />
        <Route path="/vuelve-como-la-marea" element={<VuelveComoLaMarea />} />
        <Route
          path="/el-silencio-de-una-habitacion"
          element={<ElSilencioDeUnaHabitacion />}
        />
        <Route path="/informacion" element={<Information />} />
        <Route path="/flores" element={<Flowers />} />
      </Routes>
    </Router>
  );
}

export default App;
