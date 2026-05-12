import { createSlice } from "@reduxjs/toolkit";

const movieData =
  JSON.parse(localStorage.getItem("movies")) || {
    Pushpa: 50,
    Jawan: 40
  };

const movieSlice = createSlice({

  name: "movies",

  initialState: movieData,

  reducers: {

    addMovie: (state, action) => {

      const { name, tickets } = action.payload;

      state[name] = Number(tickets);

      localStorage.setItem(
        "movies",
        JSON.stringify(state)
      );
    },

    removeMovie: (state, action) => {

      delete state[action.payload];

      localStorage.setItem(
        "movies",
        JSON.stringify(state)
      );
    },

    bookMovie: (state, action) => {

      state[action.payload]--;

      localStorage.setItem(
        "movies",
        JSON.stringify(state)
      );
    },

    cancelMovie: (state, action) => {

      state[action.payload]++;

      localStorage.setItem(
        "movies",
        JSON.stringify(state)
      );
    }

  }

});

export const {
  addMovie,
  removeMovie,
  bookMovie,
  cancelMovie
} = movieSlice.actions;

export default movieSlice.reducer;