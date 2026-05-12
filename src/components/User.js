import { useDispatch } from "react-redux";

import {
  bookMovie,
  cancelMovie
} from "../redux/MovieSlice";

import {
  buyBook,
  returnBook
} from "../redux/BookSlice";

const User = () => {

  const dispatch = useDispatch();

  return (

    <div>

      <h1>USER PANEL</h1>

      <h2>Movies</h2>

      <button
        onClick={() =>
          dispatch(bookMovie("Pushpa"))
        }
      >
        Book Pushpa
      </button>

      <button
        onClick={() =>
          dispatch(cancelMovie("Pushpa"))
        }
      >
        Cancel Pushpa
      </button>

      <br /><br />

      <button
        onClick={() =>
          dispatch(bookMovie("Jawan"))
        }
      >
        Book Jawan
      </button>

      <button
        onClick={() =>
          dispatch(cancelMovie("Jawan"))
        }
      >
        Cancel Jawan
      </button>

      <hr />

      <h2>Books</h2>

      <button
        onClick={() =>
          dispatch(buyBook("Java"))
        }
      >
        Buy Java
      </button>

      <button
        onClick={() =>
          dispatch(returnBook("Java"))
        }
      >
        Return Java
      </button>

      <br /><br />

      <button
        onClick={() =>
          dispatch(buyBook("DSA"))
        }
      >
        Buy DSA
      </button>

      <button
        onClick={() =>
          dispatch(returnBook("DSA"))
        }
      >
        Return DSA
      </button>

    </div>

  );
};

export default User;