const initialState = {
    watchLaterMoviesList: []
}

export const watchlaterReducer = (state = initialState, action) => {
    switch (action.type){
        case 'ADD_MOVIE_TO_WATCHLIST':
            return{
                ...state,
                watchlaterReducer: [...state.watchLaterMoviesList, action.payload.movieDetails]
            }
        case 'DELETE_MOVIE_FROM_WATCHLIST':
            const deleteMovie = state.watchLaterMoviesList.filter(movie => movie.id !== action.payload.id)
            return{
                ...state,
                watchlaterReducer: deleteMovie
            }
        default:
            return state
    }
}