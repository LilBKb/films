import './App.css'
import MovieCard from './components/MovieCard/MovieCard'
import narcos from './assets/narcos.jpg'
import netflix from './assets/netflix.png'
import { useEffect, useState } from 'react'
import axios from 'axios'
import { useDebounce } from './hooks/useDebounce'


interface Film {
  kinopoiskId: number;
  nameRu: string;
  nameOriginal: string;
  posterUrl: string;
  posterUrlPreview: string;
  ratingKinopoisk: number;
  year: number;
}

function App() {

  const [films,setFilms] = useState<Film[]>([]);
  const [isLoading,setIsLoading] = useState<boolean>(false);
  const [error,setError] = useState<string|null>(null)
  const [inputValue,setInputValue] = useState<string>('')
  const keyword=useDebounce(inputValue,1000)
  useEffect(()=>{
    const fetchFilm = async () => {
            try {
                if (inputValue.length > 0){
                  setIsLoading(true);
                const response = await axios.get(`https://kinopoiskapiunofficial.tech/api/v2.1/films/search-by-keyword?keyword=${keyword}`, {
                    headers: {
                        'X-API-KEY': 'b64638fc-8cb2-4f6a-ae62-092f9c8b9c5e',
                        'Content-Type': 'application/json',
                    }
                });
                setFilms(response.data.films);
                setError(null);
                }else{
                  setIsLoading(true);
                const response = await axios.get(`https://kinopoiskapiunofficial.tech/api/v2.2/films`, {
                    headers: {
                        'X-API-KEY': 'b64638fc-8cb2-4f6a-ae62-092f9c8b9c5e',
                        'Content-Type': 'application/json',
                    }
                });
                setFilms(response.data.items);
                setError(null);
                }
            } catch (error:any) {
                setError(error.message);
                console.error('Ошибка при получении фильма:', error);
            } finally {
                setIsLoading(false);
            }
        };
        fetchFilm();
},[keyword])
  return (
    <div className='min-h-screen w-full bg-black text-white px-6 py-5'>
      <header className='mb-10 flex items-center justify-between'>
        <img
        src={netflix}
        className='h-8 w-auto'/>

        <input placeholder='Найдите фильм' value={inputValue} onChange={(e)=>setInputValue(e.target.value)} className='border-white/15 px-2 py-1 rounded outline 0'/>
      </header>
      <main className='flex gap-6 flex-wrap auto'>
        {films.length > 0 ?
          films.map((movie)=>(<MovieCard key={movie.kinopoiskId}{...movie}/>))
          :<div>Loading</div>
        }
      </main>
    </div>
  )
}

export default App
