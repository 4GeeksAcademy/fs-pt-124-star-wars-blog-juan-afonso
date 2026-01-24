import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Database.css";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Film() {
  const { uid } = useParams();
  const [film, setFilm] = useState(null);
  const [characters, setCharacters] = useState([]);
  const [species, setSpecies] = useState([]);
  const [planets, setPlanets] = useState([]);
  const [starships, setStarships] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(`https://www.swapi.tech/api/films/${uid}`);
        const data = await res.json();
        setFilm(data.result);

        const {
          characters: charUrls = [],
          species: specieUrls = [],
          planets: planetUrls = [],
          starships: starshipUrls = [],
          vehicles: vehicleUrls = []
        } = data.result.properties;

        const [charNames, specieNames, planetNames, starshipNames, vehicleNames] = await Promise.all([
          Promise.all(charUrls.map(async url => {
            try { const r = await fetch(url); const d = await r.json(); return d.result.properties.name; }
            catch { return "Unavailable"; }
          })),
          Promise.all(specieUrls.map(async url => {
            try { const r = await fetch(url); const d = await r.json(); return d.result.properties.name; }
            catch { return "Unavailable"; }
          })),
          Promise.all(planetUrls.map(async url => {
            try { const r = await fetch(url); const d = await r.json(); return d.result.properties.name; }
            catch { return "Unavailable"; }
          })),
          Promise.all(starshipUrls.map(async url => {
            try { const r = await fetch(url); const d = await r.json(); return d.result.properties.name; }
            catch { return "Unavailable"; }
          })),
          Promise.all(vehicleUrls.map(async url => {
            try { const r = await fetch(url); const d = await r.json(); return d.result.properties.name; }
            catch { return "Unavailable"; }
          }))
        ]);

        setCharacters(charNames);
        setSpecies(specieNames);
        setPlanets(planetNames);
        setStarships(starshipNames);
        setVehicles(vehicleNames);
      } catch (err) {
        console.error("Error loading film:", err);
      }
    };
    loadData();
  }, [uid]);

  if (!film) return <p className="text-center">Loading...</p>;

  const baseUrl = "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img";
  const imageUrl = `${baseUrl}/films/${uid}.jpg`;

  return (
    <>

      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Star Wars Database</a>
        </div>
      </nav>
      <div className="card m-3 bg-black text-light" >
  <div className="row g-0">
    <div className="col-md-4">
      <img src={imageUrl} className="img-fluid rounded-start card-img-top me-3 img-database" alt={film.properties.title} onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }}/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title text-danger fs-1">{film.properties.title}</h5>
        <p><span className="text-warning">{film.properties.opening_crawl}</span></p>
      </div>
    </div>
  </div>
</div>
<div className="container text-center">
  <div className="row align-items-start">
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Episode</strong><br /> <span className="text-warning">{film.properties.episode_id}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Director</strong><br /> <span className="text-warning">{film.properties.director}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Producer</strong><br /> <span className="text-warning">{film.properties.producer}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Release Date</strong><br /> <span className="text-warning">{film.properties.release_date}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Characters</strong><br /> <span className="text-warning">{characters.length > 0 ? characters.join(", ") : "None"}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Species</strong><br /> <span className="text-warning">{species.length > 0 ? species.join(", ") : "None"}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Planets</strong><br /> <span className="text-warning">{planets.length > 0 ? planets.join(", ") : "None"}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Starships</strong><br /> <span className="text-warning">{starships.length > 0 ? starships.join(", ") : "None"}</span></p>
    </div>
    <div className="col">
       <p className="border-end border-info p-1"><strong className="text-info">Vehicles</strong><br /> <span className="text-warning">{vehicles.length > 0 ? vehicles.join(", ") : "None"}</span></p>
    </div>
  </div>
  <Link to="/" className="btn btn-light mt-3 hover-btn">
              <FontAwesomeIcon icon={faAngleLeft} style={{ color: "#FFD43B" }} /> Back
            </Link>
</div>
    </>
  );
}
