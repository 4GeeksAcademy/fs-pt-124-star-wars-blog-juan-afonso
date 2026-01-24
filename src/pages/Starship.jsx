import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Database.css";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Starship() {
  const { uid } = useParams();
  const [starship, setStarship] = useState(null);
  const [films, setFilms] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(`https://www.swapi.tech/api/starships/${uid}`);
        const data = await res.json();
        setStarship(data.result);

        const filmUrls = data.result.properties.films || [];
        const filmTitles = await Promise.all(
          filmUrls.map(async url => {
            try {
              const fRes = await fetch(url);
              const fData = await fRes.json();
              return fData.result.properties.title;
            } catch {
              return "Unavailable";
            }
          })
        );
        setFilms(filmTitles);
      } catch (err) {
        console.error("Error loading starship:", err);
      }
    };
    loadData();
  }, [uid]);

  if (!starship) return <p className="text-center">Loading...</p>;

const baseUrl = "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img";
  const imageUrl = `${baseUrl}/starships/${uid}.jpg`;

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
      <img src={imageUrl} className="img-fluid rounded-start card-img-top me-3 img-database" alt={starship.properties.name} onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }}/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title text-danger fs-1">{starship.properties.name}</h5>
        {/* <p><span className="text-warning">{film.properties.opening_crawl}</span></p> */}
      </div>
    </div>
  </div>
</div>
<div className="container text-center">
  <div className="row align-items-start">
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Model</strong><br /> <span className="text-warning">{starship.properties.model}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Manufacturer</strong><br /> <span className="text-warning">{starship.properties.manufacturer}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Consumables</strong><br /> <span className="text-warning">{starship.properties.consumables}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Cost</strong><br /> <span className="text-warning">{starship.properties.cost_in_credits}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Length</strong><br /> <span className="text-warning">{starship.properties.length}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Crew</strong><br /> <span className="text-warning">{starship.properties.crew}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Passengers</strong><br /> <span className="text-warning">{starship.properties.passengers}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Starship Class</strong><br /> <span className="text-warning">{starship.properties.starship_class}</span></p>
    </div>
    <div className="col">
       <p className="border-end border-info p-1"><strong className="text-info">Cargo Capacity</strong><br /> <span className="text-warning">{starship.properties.cargo_capacity}</span></p>
    </div>
    <div className="col">
       <p className="border-end border-info p-1"><strong className="text-info">Max Speed</strong><br /> <span className="text-warning">{starship.properties.max_atmosphering_speed}</span></p>
    </div>
    <div className="col">
       <p className="border-end border-info p-1"><strong className="text-info">Hyperdrive Rating</strong><br /> <span className="text-warning">{starship.properties.hyperdrive_rating}</span></p>
    </div>
    <div className="col">
       <p className="border-end border-info p-1"><strong className="text-info">Films</strong><br /> <span className="text-warning">{films.length > 0 ? films.join(", ") : "None"}</span></p>
    </div>
  </div>
  <Link to="/" className="btn btn-light mt-3 hover-btn">
              <FontAwesomeIcon icon={faAngleLeft} style={{ color: "#FFD43B" }} /> Back
            </Link>
</div>
    </>
  );
}