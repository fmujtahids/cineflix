import React, {useEffect, useState} from "react";
import { useParams } from "react-router-dom";

function Movie(){
const { id } = useParams();
const [movie, setMovie] = useState(null);

useEffect(() => {
    const fetchdetails = async () => {
        try{
            const res = await fetch(`http://localhost:5047/api/movie/details/${id}`);
            if(!res.ok){
                setMovie(null)
                throw new Error("Failed to load Movie Details");
                return;
            }

            const data = await res.json();
            setMovie(data);
            console.log(data);
        }
        catch(error){
            console.error("Error while fetching the movie details", error);
        }
    };

    fetchdetails();
}, [id]);

if(!movie){
    return <p className="text-center mt-5">Loading movie details.....Please Wait........</p>
}


    return(
            <div className="container mt-5">
      <div className="row">
        <div className="col-md-4">
          <img
            src={
              movie.posterUrl && movie.posterUrl !== "N/A"
                ? movie.posterUrl
                : "https://via.placeholder.com/400"
            }
            alt={movie.title}
            className="img-fluid shadow"
          />
        </div>
        <div className="col-md-8">
          <h2>{movie.title} ({movie.year})</h2>
          <p><strong>Genre:</strong> {movie.genre}</p>
          <p><strong>Director:</strong> {movie.director}</p>
          <p><strong>Actors:</strong> {movie.actors}</p>
          <p><strong>Watch Now:</strong> {movie.watchlink}</p>
        </div>
      </div>
    </div>
    );
}

export default Movie;