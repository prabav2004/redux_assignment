import { useState } from "react";

import { useDispatch } from "react-redux";

import {
  addMovie,
  removeMovie
} from "../redux/MovieSlice";

import {
  addBook,
  removeBook
} from "../redux/BookSlice";

const Admin = () => {

  const dispatch = useDispatch();

  const [movieName, setMovieName] = useState("");
  const [movieTickets, setMovieTickets] = useState("");

  const [bookName, setBookName] = useState("");
  const [bookQty, setBookQty] = useState("");

  return (

    <div>

      <h1>ADMIN PANEL</h1>

      <h2>Add Movie</h2>

      <input
        placeholder="Movie Name"
        onChange={(e) =>
          setMovieName(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Tickets"
        onChange={(e) =>
          setMovieTickets(e.target.value)
        }
      />

      <button
        onClick={() =>
          dispatch(
            addMovie({
              name: movieName,
              tickets: movieTickets
            })
          )
        }
      >
        Add Movie
      </button>

      <button
        onClick={() =>
          dispatch(removeMovie(movieName))
        }
      >
        Remove Movie
      </button>

      <hr />

      <h2>Add Book</h2>

      <input
        placeholder="Book Name"
        onChange={(e) =>
          setBookName(e.target.value)
        }
      />

      <input
        type="number"
        placeholder="Quantity"
        onChange={(e) =>
          setBookQty(e.target.value)
        }
      />

      <button
        onClick={() =>
          dispatch(
            addBook({
              name: bookName,
              quantity: bookQty
            })
          )
        }
      >
        Add Book
      </button>

      <button
        onClick={() =>
          dispatch(removeBook(bookName))
        }
      >
        Remove Book
      </button>

    </div>

  );
};

export default Admin;