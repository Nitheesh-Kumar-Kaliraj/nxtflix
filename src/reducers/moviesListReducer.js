export const initialMovieList = {
    allMoviesList: []
};

export const moviesListReducer = (state = initialMovieList, action) => {
    switch(action.type){
        case 'ADD_MOVIE':
            return{
                ...state,
                allMoviesList : [...state.allMoviesList, action.payload.movie]
            }
        default:
            return state
    }
}