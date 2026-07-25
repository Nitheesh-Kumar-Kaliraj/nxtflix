import './index.css'
import { Link } from 'react-router-dom';

const MovieList = props => {
    const {movieDetails} = props;
    const {id, title, genre, year, rating, duration, poster} = movieDetails;
    return(
        <li className={`movie-card-list ${poster}`}>
            <Link to={`/movies/${id}`}>
                <p>{rating}</p>
                <div className='card-desc'>
                    <h1>{title}</h1>
                    <p>{genre}.{year}.{duration}</p>
                </div>
            </Link>
            
        </li>
    )
}

export default MovieList