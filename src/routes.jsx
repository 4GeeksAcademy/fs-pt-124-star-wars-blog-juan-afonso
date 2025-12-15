import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Single from "./pages/Single";
import Layout from "./pages/Layout";
import Vehicle from "./pages/Vehicle";
import Planet from "./pages/Planet";
import Species from "./pages/Species";
import Starship from "./pages/Starship";
import Film from "./pages/Film";

export default function AppRoutes() {
  return (


      <Routes>
        <Route path="/" element={<Layout />} >
        <Route path="/" element={<Home />} />
        </Route>
        <Route path="/characters/:uid" element={<Single />} />
        <Route path="/vehicles/:uid" element={<Vehicle />} />
        <Route path="/planets/:uid" element={<Planet />} />
        <Route path="/species/:uid" element={<Species />} />
        <Route path="/starships/:uid" element={<Starship />} />
        <Route path="/films/:uid" element={<Film />} />

      </Routes>

  );
}
