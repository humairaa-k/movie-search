import { useEffect, useState } from 'react'
import './App.css'
import { Film } from 'lucide-react'
import SearchBar from './components/SearchBar'

 const API_KEY = "49817ab3";

function App() {
  const [searchTerm, setSearchTerm] = useState("batman");
  const [movies, setMovies] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  
  const trimmed = searchTerm.trim();

  useEffect(()=>{

    if(!trimmed){  //if user has not typed anything  
      setMovies([]);
      setError("");
      setLoading(false);
      return;
    }

    if(!API_KEY){
     setMovies([]);
     setLoading(false);
     setError("Missing OMBb API key.");
     return;
    }

    const controller = new AbortController();

    async function fetchMovies() {
     try{

      setLoading(true);
      setError("");

     const res = await fetch(
      `https://www.omdbapi.com/?apikey=${API_KEY}&s=${encodeURIComponent(trimmed)}`,  //searchbytitle 
       {signal: controller.signal} ); 

       const data = res.json();

       if(data.Response === "false") {
         setMovies([]);
         setError(data.Error || "No results.");
         return;
       }
      setMovies(data.Search || []);

     }catch(err){
       if(err?.name !== "Aborterror")setError("Failed to fetch movies");

     }finally{
       setLoading(false);
     }
    }

    fetchMovies();
    return () => controller.abort();   // Cleanup: cancel the previous fetch request when the effect re-runs
  },[trimmed])


  return (
   <SearchBar searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
  )
}

export default App
