import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Database.css"
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Single() {
  const { uid } = useParams();
  const [character, setCharacter] = useState(null);
  const [homeworldName, setHomeworldName] = useState("");
  const [vehicles, setVehicles] = useState([]);
  const [starships, setStarships] = useState([]);
  const [films, setFilms] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(`https://www.swapi.tech/api/people/${uid}`);
        const data = await res.json();
        setCharacter(data.result);

        if (data.result.properties.homeworld) {
          try {
            const hwRes = await fetch(data.result.properties.homeworld);
            const hwData = await hwRes.json();
            setHomeworldName(hwData.result.properties.name);
          } catch {
            setHomeworldName("Unavailable");
          }
        }

        const vehicleUrls = data.result.properties.vehicles || [];
        const starshipUrls = data.result.properties.starships || [];
        const filmUrls = data.result.properties.films || [];

        const [vehicleNames, starshipNames, filmTitles] = await Promise.all([
          Promise.all(vehicleUrls.map(async url => {
            try {
              const vRes = await fetch(url);
              const vData = await vRes.json();
              return vData.result.properties.name;
            } catch {
              return "Unavailable";
            }
          })),
          Promise.all(starshipUrls.map(async url => {
            try {
              const sRes = await fetch(url);
              const sData = await sRes.json();
              return sData.result.properties.name;
            } catch {
              return "Unavailable";
            }
          })),
          Promise.all(filmUrls.map(async url => {
            try {
              const fRes = await fetch(url);
              const fData = await fRes.json();
              return fData.result.properties.title;
            } catch {
              return "Unavailable";
            }
          }))
        ]);

        setVehicles(vehicleNames);
        setStarships(starshipNames);
        setFilms(filmTitles);
      } catch (err) {
        console.error("Error loading character:", err);
      }
    };

    loadData();
  }, [uid]);

  if (!character) return <p className="text-center">Loading...</p>;

  const baseUrl = "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img";
  const imageUrl = `${baseUrl}/characters/${uid}.jpg`;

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
      <img src={imageUrl} className="img-fluid rounded-start card-img-top me-3 img-database" alt={character.properties.name} onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }}/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title text-danger fs-1">{character.properties.name}</h5>
        <p><span className="text-warning">{character.description}</span></p>
      </div>
    </div>
  </div>
</div>
<div className="container text-center">
  <div className="row align-items-start">
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Height</strong><br /> <span className="text-warning">{character.properties.height}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Mass</strong><br /> <span className="text-warning">{character.properties.mass}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Hair Color</strong><br /> <span className="text-warning">{character.properties.hair_color}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Skin Color</strong><br /> <span className="text-warning">{character.properties.skin_color}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Eye Color</strong><br /> <span className="text-warning">{character.properties.eye_color}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Birth Year</strong><br /> <span className="text-warning">{character.properties.birth_year}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Homeworld</strong><br /> <span className="text-warning">{homeworldName || "Loading..."}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Vehicles</strong><br /> <span className="text-warning">{vehicles.length > 0 ? vehicles.join(", ") : "None"}</span></p>
    </div>
    <div className="col">
       <p className="border-end border-info p-1"><strong className="text-info">Starships</strong><br /> <span className="text-warning">{starships.length > 0 ? starships.join(", ") : "Loading..."}</span></p>
    </div>
    <div className="col">
       <p className="border-end border-info p-1"><strong className="text-info">Films</strong><br /> <span className="text-warning">{films.length > 0 ? films.join(", ") : "Loading..."}</span></p>
    </div>
  </div>
  <Link to="/" className="btn btn-light mt-3 hover-btn">
              <FontAwesomeIcon icon={faAngleLeft} style={{ color: "#FFD43B" }} /> Back
            </Link>
</div>
    </>
  );
}
