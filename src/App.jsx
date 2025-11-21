import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Footer from "./components/footer";
import "./App.css";

import LandingPage from "./pages/LandingPage";
import Lugares from "./pages/Lugares/Lugares";
import CruzCelestial from "./pages/Lugares/CruzCelestial";
import Xochipila from "./pages/Lugares/Xochipila";
import Eventos from "./pages/Eventos/Eventos";
import EventosProximos from "./pages/Eventos/EventosProximos";
import Descargar from "./pages/Descargar";

export default function App() {
  return (
    <div className="app">
      <Navbar />
      <main className="main-content">
        <Routes>
          <Route path="/" element={<LandingPage />} />

          {/* Lugares con sub-rutas */}
          <Route path="/lugares" element={<Lugares />}/>
          <Route path="/lugares/cruz-celestial" element={<CruzCelestial />}/>
          <Route path="/lugares/xochipila" element={<Xochipila />}/>

          {/* Eventos */}
          <Route path="/eventos" element={<Eventos />}/>
          <Route path="/eventos/proximos" element={<EventosProximos />}/>

          {/* Descargar */}
          <Route path="/descargar" element={<Descargar />}/>
        </Routes>
      </main>
      <Footer />
    </div>
  );
}
