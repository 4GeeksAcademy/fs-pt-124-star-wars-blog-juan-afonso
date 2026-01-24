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
      <div className="card m-3 bg-black text-light" >
  <div className="row g-0">
    <div className="col-md-4">
      <img src={imageUrl} className="img-fluid rounded-start card-img-top me-3 img-database" alt={planet.properties.name} onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }}/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title text-danger fs-1">{planet.properties.name}</h5>
        {/* <p><span className="text-warning">{film.properties.opening_crawl}</span></p> */}
      </div>
    </div>
  </div>
</div>
<div className="container text-center">
  <div className="row align-items-start">
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Climate</strong><br /> <span className="text-warning">{planet.properties.climate}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Surface Water</strong><br /> <span className="text-warning">{planet.properties.surface_water}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Diameter</strong><br /> <span className="text-warning">{planet.properties.diameter}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Gravity</strong><br /> <span className="text-warning">{planet.properties.gravity}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Population</strong><br /> <span className="text-warning">{planet.properties.population}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Terrain</strong><br /> <span className="text-warning">{planet.properties.terrain}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Rotation Period</strong><br /> <span className="text-warning">{planet.properties.rotation_period}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Orbital Period</strong><br /> <span className="text-warning">{planet.properties.orbital_period}</span></p>
    </div>
  </div>
  <Link to="/" className="btn btn-light mt-3 hover-btn">
              <FontAwesomeIcon icon={faAngleLeft} style={{ color: "#FFD43B" }} /> Back
            </Link>
</div>
      </>
  );
}
