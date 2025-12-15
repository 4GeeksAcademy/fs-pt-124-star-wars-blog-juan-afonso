import { Outlet } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faBookJournalWhills, faStar, faX } from "@fortawesome/free-solid-svg-icons";
import "../styles/Layout.css"

export default function Layout() {
  const { store, dispatch } = useGlobalReducer();

  const scrollToSection = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
        <div className="container-fluid">
          <a className="navbar-brand" href="#"><FontAwesomeIcon icon={faBookJournalWhills} style={{ color: "#FFD43B", }} /> Star Wars Database</a>
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav me-auto mb-2 mb-lg-0">
              <li className="nav-item">
                <a
                  href="#characters"
                  className="nav-link names"
                  onClick={(e) => { e.preventDefault(); scrollToSection("characters"); }}
                >
                  Characters
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#planets"
                  className="nav-link names"
                  onClick={(e) => { e.preventDefault(); scrollToSection("planets"); }}
                >
                  Planets
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#species"
                  className="nav-link names"
                  onClick={(e) => { e.preventDefault(); scrollToSection("species"); }}
                >
                  Species
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#starships"
                  className="nav-link names"
                  onClick={(e) => { e.preventDefault(); scrollToSection("starships"); }}
                >
                  Starships
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#vehicles"
                  className="nav-link names"
                  onClick={(e) => { e.preventDefault(); scrollToSection("vehicles"); }}
                >
                  Vehicles
                </a>
              </li>
              <li className="nav-item">
                <a
                  href="#films"
                  className="nav-link names"
                  onClick={(e) => { e.preventDefault(); scrollToSection("films"); }}
                >
                  Films
                </a>
              </li>
            </ul>

            <div className="dropdown">
              <button
                className="btn btn-warning dropdown-toggle"
                type="button"
                id="favoritesDropdown"
                data-bs-toggle="dropdown"
                aria-expanded="false"
              >
                <FontAwesomeIcon icon={faStar} /> Favorites
              </button>
              <ul className="dropdown-menu dropdown-menu-end" aria-labelledby="favoritesDropdown">
                {store.favorites.length === 0 ? (
                  <li><span className="dropdown-item">No favorites yet</span></li>
                ) : (
                  store.favorites.map((fav, index) => (
                    <li key={index}>
                      <span className="dropdown-item">
                        {fav}
                        <button
                          className="btn btn-sm btn-danger ms-2"
                          onClick={() => dispatch({ type: "REMOVE_FAVORITE", payload: fav })}
                        >
                          <FontAwesomeIcon icon={faX} />
                        </button>
                      </span>
                    </li>
                  ))
                )}
              </ul>
            </div>
          </div>
        </div>
      </nav>

      <Outlet />
    </>
  );
}
