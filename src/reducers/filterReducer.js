export const allCategories = [
  "All",
  "Action",
  "Drama",
  "Comedy",
  "Thriller",
  "Sci-Fi",
  "Romance",
  "Horror",
  "Fantasy",
];

const initialState = {
  allCategories,
  filter: "All",
};

export const filterReducer = (state = initialState, action) => {
  switch (action.type) {
    case "CHANGE_CATEGORY":
      return {
        ...state,
        filter: action.payload,
      };

    default:
      return state;
  }
};