// import SearchIcon from '../assets/images/icon-search.svg'
// import { change_city } from '../redux/action'
// import { useDispatch } from 'react-redux'
// import { useState, useEffect } from 'react'
// import axios from 'axios'
// import { geocode } from '../utils'

// const Search = () => {
//   const dispatch = useDispatch();
//   const [city, setCity] = useState('');

//   const handleSubmit = async (e: React.FormEvent) => {
//   e.preventDefault();
//   if (!city.trim()) return;
  
//   try {
//     const location = await geocode(city);
//     dispatch(change_city({ lat: location.latitude, lon: location.longitude }));
//   } catch (error) {
//     console.error("Location not found:", error);
//     // Optionally show an error message to the user
//   }
// };

//   return (
//     <form onSubmit={handleSubmit} className=' flex flex-col gap-10'>
//       <h1 className=' text-5xl text-center'>How's the sky looking today?</h1>
//       <div className=' flex justify-center gap-3 sm:flex-col'>
//         <div className=' bg-Neutral_4 rounded-lg p-2 px-5 flex gap-2 w-[35%] sm:w-full'>
//           <img src={SearchIcon} alt="" className=' w-[5%]'/>
//           <input value={city} onChange={(e) => setCity(e.target.value)} type="text" name="" id="" placeholder='Search for a place...' className=' bg-transparent outline-none w-full'/>
//         </div>
//         <input type="submit" value="Search" className=' bg-Blue_2 rounded-lg p-2 px-5' />
//       </div>
//     </form>
//   )
// }

// export default Search

import SearchIcon from '../assets/images/icon-search.svg'
import { change_city } from '../redux/action'
import { useDispatch } from 'react-redux'
import { useState, useEffect } from 'react'
import axios from 'axios'

interface SearchResult {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country: string;
  admin1?: string;
}

const Search = () => {
  const dispatch = useDispatch();
  const [city, setCity] = useState('');
  const [suggestions, setSuggestions] = useState<SearchResult[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [loading, setLoading] = useState(false);

  // Fetch suggestions as user types
  useEffect(() => {
    const fetchSuggestions = async () => {
      if (city.trim().length < 2) {
        setSuggestions([]);
        return;
      }

      setLoading(true);
      try {
        const res = await axios.get(
          `https://geocoding-api.open-meteo.com/v1/search?name=${city}&count=5`
        );
        
        if (res.data.results) {
          setSuggestions(res.data.results);
        } else {
          setSuggestions([]);
        }
      } catch (error) {
        console.error("Error fetching suggestions:", error);
        setSuggestions([]);
      } finally {
        setLoading(false);
      }
    };

    const debounceTimer = setTimeout(fetchSuggestions, 300);
    return () => clearTimeout(debounceTimer);
  }, [city]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!city.trim()) return;

    try {
      const res = await axios.get(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );

      if (!res.data.results?.length) {
        alert("Location not found. Please try another city.");
        return;
      }

      const location = res.data.results[0];
      dispatch(change_city({ 
        lat: location.latitude, 
        lon: location.longitude,
        name: location.name,
        country: location.country
      }));
      
      setShowSuggestions(false);
      setCity('');
    } catch (error) {
      console.error("Location not found:", error);
      alert("Error finding location. Please try again.");
    }
  };

  const handleSuggestionClick = (suggestion: SearchResult) => {
    dispatch(change_city({ 
      lat: suggestion.latitude, 
      lon: suggestion.longitude,
      name: suggestion.name,
      country: suggestion.country
    }));
    
    setCity('');
    setShowSuggestions(false);
    setSuggestions([]);
  };

  return (
    <form onSubmit={handleSubmit} className='flex flex-col gap-10'>
      <h1 className='text-5xl text-center'>How's the sky looking today?</h1>
      <div className='flex justify-center gap-3 sm:flex-col'>
        <div className='relative w-[35%] sm:w-full'>
          <div className='bg-Neutral_4 rounded-lg p-2 px-5 flex gap-2'>
            <img src={SearchIcon} alt="" className='w-[5%]'/>
            <input 
              value={city} 
              onChange={(e) => {
                setCity(e.target.value);
                setShowSuggestions(true);
              }}
              onFocus={() => setShowSuggestions(true)}
              type="text" 
              placeholder='Search for a place...' 
              className='bg-transparent outline-none w-full'
            />
          </div>
          
          {/* Suggestions dropdown */}
          {showSuggestions && suggestions.length > 0 && (
            <div className='absolute top-full mt-2 w-full bg-Neutral_4 rounded-lg shadow-lg z-10 max-h-60 overflow-y-auto'>
              {suggestions.map((suggestion) => (
                <div
                  key={suggestion.id}
                  onClick={() => handleSuggestionClick(suggestion)}
                  className='p-3 hover:bg-Neutral_3 cursor-pointer border-b border-Neutral_3 last:border-b-0'
                >
                  <p className='font-medium'>{suggestion.name}</p>
                  <p className='text-sm text-Neutral_6'>
                    {suggestion.admin1 ? `${suggestion.admin1}, ` : ''}{suggestion.country}
                  </p>
                </div>
              ))}
            </div>
          )}

          {showSuggestions && city.trim().length >= 2 && suggestions.length === 0 && !loading && (
            <div className='absolute top-full mt-2 w-full bg-Neutral_4 rounded-lg shadow-lg z-10 p-3'>
              <p className='text-Neutral_6'>No locations found</p>
            </div>
          )}
        </div>
        <input type="submit" value="Search" className='bg-Blue_2 rounded-lg p-2 px-5 cursor-pointer hover:opacity-90' />
      </div>
    </form>
  )
}

export default Search