import {Routes, Route} from 'react-router-dom'
import Home from './components/Home'
import Login from './components/Login'
import WatchLater from './components/WatchLater'
import NotFound from './components/NotFound'
import MovieCard from './components/MovieCard'
import ProtectedRoute from './components/ProtectedRoute'
import './App.css'

function App () {
  return(
    <Routes>
      <Route path = "/login" element = {<Login/>} />
      <Route path = "/" element = {<ProtectedRoute> <Home /> </ProtectedRoute>} />
      <Route path = "/watch-later" element = {<ProtectedRoute> <WatchLater /> </ProtectedRoute>} />     
      <Route path = "/movies/:id" element = {<ProtectedRoute> <MovieCard /> </ProtectedRoute>} /> 
      <Route path = "*" element = {<NotFound/>} />
    </Routes>
  )
}


export default App;