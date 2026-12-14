import React, { useEffect, useState } from 'react'
import _ from 'lodash'

import './MovieList.css'
import MovieCard from './MovieCard'
import { Commet } from "react-loading-indicators";
import FilterGroup from './FilterGroup';

export default function MovieList({type, title, emoji}){

    const [data, setData] = useState([])
    const [error, setError] = useState("")
    const [Loading, setLoading] = useState(true)
    const [minRating, setMinRating] = useState(0)
    const [filterMovies, setFilterMovies] = useState([])
    const [sort, setSort] = useState({
        by: "default",
        order:"asc"
    })

    useEffect(()=>{
       fetch(`https://api.themoviedb.org/3/movie/${type}?api_key=15517430eede1244dc73b144f485f857`,{method:"GET"})
       .then((response) => {
        if(response.ok){
            return response.json()
        }
        else{
            throw new Error("Failed to fetch Movies")
        }
       })
       .then((data) => {
            console.log(data.results)
            setData(data.results)
            setFilterMovies(data.results)
        })  
       .catch((error)=>{
        console.log(error.message)
        setError(error.message)
       })    
       .finally(() => {
            setLoading(false)
        })
        

    },[])

    useEffect(() => {
        if(sort.by !== "default"){
            const sortedMovies = _.orderBy(filterMovies, [sort.by], [sort.order])
            setFilterMovies(sortedMovies)
        }
    },[sort])

    const handleFilter = rate => {
        if(rate === minRating){
            setMinRating(0)
            setFilterMovies(data)
        }
        else{
            setMinRating(rate)
            const filtered =  data.filter(movie => movie.vote_average >= rate)
            setFilterMovies(filtered)
        }
        
    }
    
    const handleSort = e => {
        const {name, value} = e.target;
        setSort(prev => ({...prev, [name]:value}))
    }

    console.log("sort",sort)

    return(
        <section className="movie_list" id={type}>
            {/* Header */}
            <header className="movie_list_header align_center">
                <h2 className="movie_list_heading align_center">
                    {title}
                    <img src={emoji} alt={`${emoji} icon`} className='navbar_emoji' />
                </h2>
                <div className="movie_list_fs align_center">
                        <FilterGroup 
                            minRating = {minRating} 
                            onRatingClick = {handleFilter} 
                            ratings = {[8,7,6]}
                        />
                    <select name="by" id="" 
                        className="movie_sorting"
                        onChange={handleSort} value={sort.by} >

                        <option value="default">SortBy</option>
                        <option value="release_date">Date</option>
                        <option value="vote_average">Rating</option>

                    </select>
                    <select name="order" id="" 
                        className="movie_sorting"
                        onChange={handleSort} value={sort.order}>

                        <option value="asc">Ascending</option>
                        <option value="desc">Descending</option>

                    </select>

                </div>
            </header>

            {/* Movie card List */}

            <div className="movie_cards">
                {   
                    Loading ? 
                    <div style={{textAlign:"center", marginTop:"100px"}}>
                        <Commet color="#0be03d" size="large" text="Loadilng" textColor="#181aef" />
                    </div> :
                    filterMovies.map( movie => <MovieCard key={movie.id} movie={movie}/>) 
                }
                
                {error && <h1 style={{textAlign:"center",marginTop:"150px"}}>{error}</h1>}
            </div>
        </section>
    )
        
    
}