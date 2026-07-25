export const addMovieToWatchlist = movieDetails => {
    return{
        type: 'ADD_MOVIE_TO_WATCHLIST',
        payload: {movieDetails}
    }
}

export const addMovie = movie => {
    return{
        type: 'ADD_MOVIE',
        payload: {movie}
    }
}

export const deleteMovieFromWatchlist = id => {
    return{
        type: 'DELETE_MOVIE_FROM_WATCHLIST',
        payload: id
    }
}

export const changeWatchlistStatus = id => {
    return{
        type: 'CHANGE_WATCHLIST_STATUS',
        payload: id
    }
}

export const changeCategory = category => {
    return{
        type: 'CHANGE_CATEGORY',
        payload: category
    }
}