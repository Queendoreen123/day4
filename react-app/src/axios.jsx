import axios from "axios"
import{useState,useEffect} from "react";

function MoviePages(){
  const [movies,setMovies]=useState([]);
  const[loading,setLoading]=useState(true);
  const[error,setError]=useState(null);

useEffect(()=>{
     const fetchMovies=async()=>{
        setLoading(true)
        setError(null)

        try{
            const response=await axios.get("https://morningnews1.com/stream_hive/movies");

            if(Array.isArray(response.data)){
                setMovies(response.data);
            }

            else if(Array.isArray.movies){
                setMovies(response.data.movies)
            }
            else{
                setMovies([])
            }
        }

        catch(err){

            console.log(err)
            setError("Failed to fetch!!")
        }
        finally{
            setLoading(false);
        }
     }
  fetchMovies()
    },[])


return (
  <div className="min-h-screen bg-gray-100 py-10">
    <h1 className="text-3xl font-bold text-center mb-8">Movie Gallery</h1>

    {loading && <div className="text-center">Loading movies...</div>}
    {error && <div className="text-center text-red-500">{error}</div>}

    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6 px-6 py-6 w-full max-w-screen-2xl mx-auto">
      {movies.map((movie, idx) => (
        <div
          key={idx}
          className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col items-center p-4"
        >
          <img
            src={movie.poster_image || "https://via.placeholder.com/150x225?text=No+Image"}
            alt={movie.title}
            className="w-full h-64 object-cover mb-4 rounded"
          />
          <h2 className="text-lg font-semibold text-center">{movie.title || "Untitled Movie"}</h2>
        </div>
      ))}
    </div>
  </div>
);
}
export default MoviePages;