import { Link } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import "../styles/EntityCard.css"

export default function EntityCard({ uid, name, type }) {
  const { dispatch } = useGlobalReducer();

  const baseUrl = "https://raw.githubusercontent.com/tbone849/star-wars-guide/master/build/assets/img";
  const imageUrl = `${baseUrl}/${type}/${uid}.jpg`;
  const detailPath = `/${type}/${uid}`;

  return (
    <div className="col-sm-6 col-lg-4 col-xl-3 col-xxl-2 mb-2">
      <div className="card text-center">
        <img
          src={imageUrl}
          className="card-img-top img-obj"
          alt={name}
          onError={(e) => {
            e.target.src = `${baseUrl}/big-placeholder.jpg`;
          }}
        />
        <div className="card-body">
          <h5 className="card-title">{name}</h5>
          <Link to={detailPath} className="btn btn-outline-success me-2">
            Database
          </Link>
          <button
            className="btn btn-outline-warning"
            onClick={() => dispatch({ type: "ADD_FAVORITE", payload: name })}
          >
            Favorite
          </button>
        </div>
      </div>
    </div>
  );
}
