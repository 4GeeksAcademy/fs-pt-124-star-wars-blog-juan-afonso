import { useParams, Link } from "react-router-dom";
import { useEffect, useState } from "react";
import "../styles/Database.css";
import { faAngleLeft } from "@fortawesome/free-solid-svg-icons";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

export default function Species() {
  const { uid } = useParams();
  const [species, setSpecies] = useState(null);
  const [characters, setCharacters] = useState([]);

  useEffect(() => {
    const loadData = async () => {
      try {
        const res = await fetch(`https://www.swapi.tech/api/species/${uid}`);
        const data = await res.json();
        setSpecies(data.result);

        const charUrls = data.result.properties.characters || [];
        const names = await Promise.all(charUrls.map(async url => {
          try {
            const r = await fetch(url);
            const d = await r.json();
            return d.result.properties.name;
          } catch {
            return "Unavailable";
          }
        }));
        setCharacters(names);
      } catch (err) {
        console.error("Error loading species:", err);
      }
    };
    loadData();
  }, [uid]);

  if (!species) return <p className="text-center">Loading...</p>;

  const baseUrl = "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img";
  const imageUrl = `${baseUrl}/species/${uid}.jpg`;

  return (
    <>
      {/* <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Star Wars Database</a>
        </div>
      </nav>
      <div className="container my-4 d-flex justify-content-center">
        <img src={imageUrl} alt={species.properties.name} className="card-img-top me-3 img-database"
             onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }} />
        <div className="card bg-black text-light">
          <div className="card-body">
            <h2 className="card-title text-danger">{species.properties.name}</h2>
            <p><strong>Classification:</strong> <span className="text-warning">{species.properties.classification}</span></p>
            <p><strong>Designation:</strong> <span className="text-warning">{species.properties.designation}</span></p>
            <p><strong>Average Height:</strong> <span className="text-warning">{species.properties.average_height}</span></p>
            <p><strong>Characters:</strong> <span className="text-warning">{characters.length > 0 ? characters.join(", ") : "None"}</span></p>
            <p><strong>Skin Colors:</strong> <span className="text-warning">{species.properties.skin_colors}</span></p>
            <p><strong>Hair Colors:</strong> <span className="text-warning">{species.properties.hair_colors}</span></p>
            <p><strong>Eye Colors:</strong> <span className="text-warning">{species.properties.eye_colors}</span></p>
            <p><strong>Language:</strong> <span className="text-warning">{species.properties.language}</span></p>
            <p><strong>Description:</strong> <span className="text-warning">{species.description}</span></p>
            <Link to="/" className="btn btn-light mt-3 hover-btn">
              <FontAwesomeIcon icon={faAngleLeft} style={{color: "#FFD43B"}} /> Back
            </Link>
          </div>
        </div>
      </div> */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#">Star Wars Database</a>
        </div>
      </nav>
      <div className="card m-3 bg-black text-light" >
  <div className="row g-0">
    <div className="col-md-4">
      <img src={imageUrl} className="img-fluid rounded-start card-img-top me-3 img-database" alt={species.properties.name} onError={(e) => { e.target.src = `${baseUrl}/big-placeholder.jpg`; }}/>
    </div>
    <div className="col-md-8">
      <div className="card-body">
        <h5 className="card-title text-danger fs-1">{species.properties.name}</h5>
        <p><span className="text-warning">{species.description}</span></p>
      </div>
    </div>
  </div>
</div>
<div className="container text-center">
  <div className="row align-items-start">
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Classification</strong><br /> <span className="text-warning">{species.properties.classification}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Designation</strong><br /> <span className="text-warning">{species.properties.designation}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Average Height</strong><br /> <span className="text-warning">{species.properties.average_height}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Characters</strong><br /> <span className="text-warning">{characters.length > 0 ? characters.join(", ") : "None"}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Skin Color</strong><br /> <span className="text-warning">{species.properties.skin_colors}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Hair Color</strong><br /> <span className="text-warning">{species.properties.hair_colors}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Eyes Color</strong><br /> <span className="text-warning">{species.properties.eye_colors}</span></p>
    </div>
    <div className="col">
      <p className="border-end border-info p-1"><strong className="text-info">Lenguage</strong><br /> <span className="text-warning">{species.properties.language}</span></p>
    </div>
  </div>
  <Link to="/" className="btn btn-light mt-3 hover-btn">
              <FontAwesomeIcon icon={faAngleLeft} style={{ color: "#FFD43B" }} /> Back
            </Link>
</div>
    </>
  );
}
