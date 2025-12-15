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
      <div className="container my-4 d-flex justify-content-center">
        <img src={imageUrl} alt={film.properties.title} className="card-img-top me-3 img-database"
          onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }} />
        <div className="card bg-black text-light">
          <div className="card-body">
            <h2 className="card-title text-danger">{film.properties.title}</h2>
            <p><strong>Episode:</strong> <span className="text-warning">{film.properties.episode_id}</span></p>
            <p><strong>Director:</strong> <span className="text-warning">{film.properties.director}</span></p>
            <p><strong>Producer:</strong> <span className="text-warning">{film.properties.producer}</span></p>
            <p><strong>Release Date:</strong> <span className="text-warning">{film.properties.release_date}</span></p>
            <p><strong>Characters:</strong> <span className="text-warning">{characters.length > 0 ? characters.join(", ") : "None"}</span></p>
            <p><strong>Species:</strong> <span className="text-warning">{species.length > 0 ? species.join(", ") : "None"}</span></p>
            <p><strong>Planets:</strong> <span className="text-warning">{planets.length > 0 ? planets.join(", ") : "None"}</span></p>
            <p><strong>Starships:</strong> <span className="text-warning">{starships.length > 0 ? starships.join(", ") : "None"}</span></p>
            <p><strong>Vehicles:</strong> <span className="text-warning">{vehicles.length > 0 ? vehicles.join(", ") : "None"}</span></p>
            <p><strong>Opening Crawl:</strong></p>
            <p className="text-warning">{film.properties.opening_crawl}</p>
            <p><strong>Description:</strong> <span className="text-warning">{film.description}</span></p>
            <Link to="/" className="btn btn-light mt-3 hover-btn">
              <FontAwesomeIcon icon={faAngleLeft} style={{ color: "#FFD43B" }} /> Back
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
