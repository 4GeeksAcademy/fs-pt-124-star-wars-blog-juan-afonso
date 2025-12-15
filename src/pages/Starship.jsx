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
      <div className="container my-4 d-flex justify-content-center">
        <img src={imageUrl} alt={starship.properties.name} className="card-img-top me-3 img-database"
             onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }} />
        <div className="card bg-black text-light">
          <div className="card-body">
            <h2 className="card-title text-danger">{starship.properties.name}</h2>
            <p><strong>Model:</strong> <span className="text-warning">{starship.properties.model}</span></p>
            <p><strong>Manufacturer:</strong> <span className="text-warning">{starship.properties.manufacturer}</span></p>
            <p><strong>Consumables:</strong> <span className="text-warning">{starship.properties.consumables}</span></p>
            <p><strong>Cost:</strong> <span className="text-warning">{starship.properties.cost_in_credits}</span></p>
            <p><strong>Length:</strong> <span className="text-warning">{starship.properties.length}</span></p>
            <p><strong>Crew:</strong> <span className="text-warning">{starship.properties.crew}</span></p>
            <p><strong>Passengers:</strong> <span className="text-warning">{starship.properties.passengers}</span></p>
            <p><strong>Starship Class:</strong> <span className="text-warning">{starship.properties.starship_class}</span></p>
            <p><strong>Cargo Capacity:</strong> <span className="text-warning">{starship.properties.cargo_capacity}</span></p>
            <p><strong>Max Speed:</strong> <span className="text-warning">{starship.properties.max_atmosphering_speed}</span></p>
            <p><strong>Hyperdrive Rating:</strong> <span className="text-warning">{starship.properties.hyperdrive_rating}</span></p>
            <p><strong>Films:</strong> <span className="text-warning">{films.length > 0 ? films.join(", ") : "None"}</span></p>
            <Link to="/" className="btn btn-light mt-3 hover-btn">
              <FontAwesomeIcon icon={faAngleLeft} style={{color: "#FFD43B"}} /> Back
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}