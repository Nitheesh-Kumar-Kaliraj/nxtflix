import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import {changeCategory} from '../../actions/nxtflixActions'
import {useDispatch, useSelector} from 'react-redux'
import Header from '../Header'
import MovieList from '../MovieList'
import './index.css'

const Home = () => {
    const [movieList, setMovieList] = useState([])
    const dispatch = useDispatch();
    const categoryList = useSelector(state => state.categoryList.allCategories)
    const trendingMovies = [...movieList]
        .sort((a, b) => Number(b.rating) - Number(a.rating))
        .slice(0, 16);

    const latestMovies = movieList
        .filter(movie => movie.year >= 2015)
        .slice(0, 16);
    useEffect(()=>{
        const getMoviesList = async () => {
            const url = "https://nxtwave-assessments-backend-nxtwave-media-static.s3-ap-south-1.amazonaws.com/topin_beta/media/content_loading/uploads/30b12fdc-6241-4f6c-a871-21a21aff6216_Movie_data.json";
            const response = await fetch(url);
            const data = await response.json();
            if (response.ok){
                setMovieList(data)
            }
        }
        getMoviesList();
    }, []) 

    const onClickButton = category => {
        dispatch(changeCategory(category))
    }


    return(
        <div className='home-container'>
            <Header/>
            <div className='intro-page'>
                <h1 className='into-head'>Discover your next favourite</h1>
                <p className='into-desc'>Browse 50+ titles across every genre. Add to Watch Later and pick up anytime</p>
            </div>
            <h1 className='trending-head'>Trending Now</h1>
            <ul className='trending-movies'>
                {trendingMovies.map(each => (
                    <li key = {each.id} className='list-item'>
                        <Link to = {`movies/${each.id}`} className = "movie-link">
                            <p className='title'>{each.title}</p>
                            <p className='rating'>{each.genre}.{each.rating}</p>   
                        </Link>
                    </li>
                ))}
            </ul>
            <h1 className='trending-head'>Fresh Release</h1>
            <ul className='trending-movies'>
                {latestMovies.map(each => (
                    <li key = {each.id} className='list-item'>
                        <Link to = {`movies/${each.id}`} className = "movie-link">
                            <p className='title'>{each.title}</p>
                            <p className='rating'>{each.genre}.{each.rating}</p>
                        </Link>
                    </li>
                ))}
            </ul>

            <ul className='category-container'>
                {categoryList.map(each => (
                    <li key={each} className='button-list'>
                        <button type="button" onClick={() => onClickButton(each)}>{each}</button>
                    </li>
                ))} 
            </ul>

            <ul className='movies-list'>
                {movieList.map(each => (
                    <MovieList key={each.id} movieDetails={each} />
                ))}
            </ul>
        </div>
    )
}

export default Home