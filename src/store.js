export function initialStore() {
  return {
    people: [],
    planets: [],
    species: [],
    starships: [],
    vehicles: [],
    films: [],
    favorites: []
  };
}

export default function storeReducer(state, action) {
  switch (action.type) {
    case "SET_PEOPLE":
      return { ...state, people: action.payload };
    case "SET_PLANETS":
      return { ...state, planets: action.payload };
    case "SET_SPECIES":
      return { ...state, species: action.payload };
    case "SET_STARSHIPS":
      return { ...state, starships: action.payload };
    case "SET_VEHICLES":
      return { ...state, vehicles: action.payload };
    case "SET_FILMS":
      return { ...state, films: action.payload };
    case "ADD_FAVORITE":
      return { ...state, favorites: [...state.favorites, action.payload] };
    case "REMOVE_FAVORITE":
      return {
        ...state,
        favorites: state.favorites.filter(fav => fav !== action.payload)
      };
    default:
      return state;
  }
}
