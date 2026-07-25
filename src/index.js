import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import {BrowserRouter} from 'react-router-dom'
import reportWebVitals from './reportWebVitals';
import { Provider } from 'react-redux';
import {moviesListReducer} from './reducers/moviesListReducer'
import {configureStore} from '@reduxjs/toolkit'
import { watchlaterReducer } from './reducers/watchlaterReducer';
import { filterReducer } from './reducers/filterReducer';

const store = configureStore({
  reducer:{
    moviesList: moviesListReducer,
    watchLater: watchlaterReducer,
    categoryList: filterReducer 
  }
})

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <BrowserRouter>
      <Provider store={store}>
        <App />
      </Provider>  
    </BrowserRouter>
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
