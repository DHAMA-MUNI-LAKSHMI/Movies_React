import { useState } from 'react'

import './App.css'
import Fire from './assets/fire.png'
import Star from './assets/glowing-star.png'
import Party from './assets/partying-face.png'
import Navbar from './components/Navbar/Navbar'
import MovieList from './components/MovieList/MovieList'

function App() {

  return (
    <div className='app'>
      {/* <nav className='navbar'>Navbar Content</nav>
       */}
       <Navbar/>
       <MovieList type ="popular" tiltle="popular" emoji={Fire}/>
       <MovieList type ="top_rated" tiltle="Top Rated" emoji={Star}/>
       <MovieList type ="upcoming" tiltle="Upcoming" emoji={Party}/>

    </div>
  )
}

export default App
