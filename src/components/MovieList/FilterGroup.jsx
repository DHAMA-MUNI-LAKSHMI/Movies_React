import React from "react";

export default function FilterGroup({minRating, onRatingClick, ratings}){
    return (
        <ul className="movie_filter align_center">
            {
                ratings.map(rate => 
                    <li     
                            key={rate}
                            className= {minRating === rate ? 'movie_filter_item active' : 'movie_filter_item'}
                            onClick={()=>onRatingClick(rate)}>
                            {rate}+ Star
                    </li>
                

                )
            }
                        
        </ul>

    )
}