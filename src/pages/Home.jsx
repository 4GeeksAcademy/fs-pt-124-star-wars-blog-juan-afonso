import EntityCard from "../components/EntityCard";
import { useEffect } from "react";
import useGlobalReducer from "../hooks/useGlobalReducer";

export default function Home() {
  const { store, dispatch } = useGlobalReducer();

  useEffect(() => {
    fetch("https://www.swapi.tech/api/people")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_PEOPLE", payload: data.results }));

    fetch("https://www.swapi.tech/api/planets")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_PLANETS", payload: data.results }));

    fetch("https://www.swapi.tech/api/species")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_SPECIES", payload: data.results }));

    fetch("https://www.swapi.tech/api/starships")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_STARSHIPS", payload: data.results }));

    fetch("https://www.swapi.tech/api/vehicles")
      .then(res => res.json())
      .then(data => dispatch({ type: "SET_VEHICLES", payload: data.results }));

    fetch("https://www.swapi.tech/api/films")
      .then(res => res.json())
      .then(data => {
        const filmsArray = Array.isArray(data.result) ? data.result : [data.result];
        dispatch({ type: "SET_FILMS", payload: filmsArray });
      });
  }, [dispatch]);


  return (
    <div className="container-fluid p-4">
      <section id="characters">
        <h2>Characters</h2>
        <div className="row ">
          {store.people.map(p => (
            <EntityCard key={p.uid} uid={p.uid} name={p.name} type="characters" />
          ))}
        </div>
      </section>

      <section id="planets" className="mt-5">
        <h2>Planets</h2>
        <div className="row">
          {store.planets.map(pl => (
            <EntityCard key={pl.uid} uid={pl.uid} name={pl.name} type="planets" />
          ))}
        </div>
      </section>

      <section id="species" className="mt-5">
        <h2>Species</h2>
        <div className="row">
          {store.species.map(s => (
            <EntityCard key={s.uid} uid={s.uid} name={s.name} type="species" />
          ))}
        </div>
      </section>

      <section id="starships" className="mt-5">
        <h2>Starships</h2>
        <div className="row">
          {store.starships.map(st => (
            <EntityCard key={st.uid} uid={st.uid} name={st.name} type="starships" />
          ))}
        </div>
      </section>

      <section id="vehicles" className="mt-5">
        <h2>Vehicles</h2>
        <div className="row">
          {store.vehicles.map(v => (
            <EntityCard key={v.uid} uid={v.uid} name={v.name} type="vehicles" />
          ))}
        </div>
      </section>

      <section id="films" className="mt-5">
        <h2>Films</h2>
        <div className="row">
          {store.films.map(f => (
            <EntityCard
              key={f.uid}
              uid={f.uid}
              name={f.properties.title}
              type="films"
            />
          ))}

        </div>


      </section>
    </div>
  );
}
