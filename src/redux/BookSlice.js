import { createSlice } from "@reduxjs/toolkit";

const bookData =
  JSON.parse(localStorage.getItem("books")) || {
    Java: 100,
    DSA: 80
  };

const bookSlice = createSlice({

  name: "books",

  initialState: bookData,

  reducers: {

    addBook: (state, action) => {

      const { name, quantity } = action.payload;

      state[name] = Number(quantity);

      localStorage.setItem(
        "books",
        JSON.stringify(state)
      );
    },

    removeBook: (state, action) => {

      delete state[action.payload];

      localStorage.setItem(
        "books",
        JSON.stringify(state)
      );
    },

    buyBook: (state, action) => {

      state[action.payload]--;

      localStorage.setItem(
        "books",
        JSON.stringify(state)
      );
    },

    returnBook: (state, action) => {

      state[action.payload]++;

      localStorage.setItem(
        "books",
        JSON.stringify(state)
      );
    }

  }

});

export const {
  addBook,
  removeBook,
  buyBook,
  returnBook
} = bookSlice.actions;

export default bookSlice.reducer;