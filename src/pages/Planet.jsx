import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Database.css"
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Planet() {
  const { uid } = useParams();
  const [planet, setPlanet] = useState(null);


  useEffect(() => {
    fetch(`https://www.swapi.tech/api/planets/${uid}`)
      .then(res => res.json())
      .then(data => setPlanet(data.result));
  }, [uid]);

  if (!planet) return <p className="text-center">Loading...</p>;

  const baseUrl = "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img";
  const imageUrl = `${baseUrl}/planets/${uid}.jpg`;

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Star Wars Database</a>
        </div>
      </nav>
      <div className="container my-4 d-flex justify-content-center">
        <img src={imageUrl} alt={planet.properties.name} className="card-img-top me-3 img-database"
          onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }} />
        <div className="card bg-black text-light">

          <div className="card-body">
            <h2 className="card-title text-danger">{planet.properties.name}</h2>
            <p><strong>Climate:</strong> <span className="text-warning">{planet.properties.climate}</span></p>
            <p><strong>Surface water:</strong> <span className="text-warning">{planet.properties.surface_water} </span></p>
            <p><strong>Diameter:</strong> <span className="text-warning">{planet.properties.diameter}</span></p>
            <p><strong>Gravity:</strong> <span className="text-warning">{planet.properties.gravity}</span></p>
            <p><strong>Population:</strong> <span className="text-warning">{planet.properties.population}</span></p>
            <p><strong>Terrain:</strong> <span className="text-warning">{planet.properties.terrain}</span></p>
            <p><strong>Rotation Period:</strong> <span className="text-warning">{planet.properties.rotation_period}</span></p>
            <p><strong>Orbital Period:</strong> <span className="text-warning">{planet.properties.orbital_period}</span></p>

            <Link to="/" className="btn btn-light mt-3 hover-btn"><FontAwesomeIcon icon={faAngleLeft} style={{ color: "#FFD43B", }} /> Back</Link>
          </div>
        </div>
      </div></>
  );
}
