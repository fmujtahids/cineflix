import { React, useState } from "react";
import { Link } from "react-router-dom";

const formstyle = {
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    padding:"20px",
};


function Home(){
const [query, setQuery] = useState("");
const [movies, setMovies] = useState([]);

const handleClick = async (e) => {
    e.preventDefault();

    try{
        const res = await fetch(`http://localhost:5047/api/movie/search/${query}`)
        if(!res.ok){
            setMovies([])
            return;
        }

        const data = await res.json();

        setMovies(data);
        console.log(data);

    }
    catch(error){
        console.error("Error while fetching Movies", error);
    }
};




    return(
      <div className="mt-5">
       
            <form style={formstyle} onSubmit={handleClick}>
                <h3 className="mt-4 mb-4">Search for your Favourite Movies</h3>
                <input 
                    className="form-control" 
                    placeholder="Enter your Movie Here" 
                    required 
                    style={{width:"50%"}} 
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    />
                <button className="btn btn-primary mt-4">Search Movie</button>
            </form>


           <div className="container m-5">
  <div className="row">
    {movies.map((movie) => (
      <div className="col-md-3 mb-4" key={movie.movieId}>
        <div className="card h-100 shadow">
          <img
            src={
              movie.posterUrl && movie.posterUrl !== "N/A"
                ? movie.posterUrl
                : "https://via.placeholder.com/300"
            }
            className="card-img-top"
            alt={movie.title}
          />
          <div className="card-body">
            <h4 className="card-title">{movie.title}</h4>
            <p className="card-text">YEAR: {movie.year}</p>
            <Link
              to={`/Movie/${movie.movieId}`}
              className="btn btn-sm btn-outline-primary"
            >
              View Details
            </Link>
          </div>
        </div>
      </div>
    ))}
    {movies.length === 0 && (
      <p className="text-center">No Movies Found.</p>
    )}
  </div>
</div>


      </div>

    )
}

export default Home;