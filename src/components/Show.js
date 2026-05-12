import { useSelector } from "react-redux";

const Show = () => {

  const movies = useSelector(
    (state) => state.movies
  );

  const books = useSelector(
    (state) => state.books
  );

  return (

    <div>

      <h1>DATA</h1>

      <h2>Movies</h2>

      {
        Object.entries(movies).map(
          ([name, tickets]) => (

            <h3 key={name}>
              {name} : {tickets}
            </h3>

          )
        )
      }

      <hr />

      <h2>Books</h2>

      {
        Object.entries(books).map(
          ([name, qty]) => (

            <h3 key={name}>
              {name} : {qty}
            </h3>

          )
        )
      }

    </div>

  );
};

export default Show;