// rafce == react functional export component
import React, {useState} from 'react'
import { FaSearch } from "react-icons/fa";
import { WiHumidity } from "react-icons/wi";
import { WiStrongWind } from "react-icons/wi";
import wicon from "./assets/wicon.png"
import axios from "axios"
const App = () => {
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(false);
  const [temperature, setTemperature] = useState(null);
  const [humidity, setHumidity] = useState(null);
  const [windSpeed, setWindSpeed] = useState(null);
  const [cityName, setCityName] = useState("");
  const [weatherIcon, setWeatherIcon] = useState("01d");

  const API_KEY = "1240c00a2e6b53bbc2ff113e1b868eac";

  const fetchWeather=async ()=>{
    console.log(search);
    if(!search) return;
    setLoading(true);
    try{
      const {data} = await axios.get(`https://api.openweathermap.org/data/2.5/weather?q=${search}&units=metric&appid=${API_KEY}`); // Axios is a popular, promise-based HTTP client for JavaScript. In simple terms, it is a tool used to send requests to a server to fetch or save data from an API (Application Programming Interface). //**** In the context of the weather application you are building, Axios is used to send a request to a weather API (like OpenWeatherMap) to fetch live data (like temperature, humidity, and wind speed) for a specific city and bring it into your React components.
      console.log(data);
      if(data.cod === 200) {
        setTemperature(data.main.temp);
        setHumidity(data.main.humidity);
        setWindSpeed(data.wind.speed);
        setCityName(data.name);
        setWeatherIcon(data.weather[0].icon);
      }
    }catch(error){
      console.log(error);
      setCityName("City Not Found");
      setTemperature(null);
      setHumidity(null);
      setWeatherIcon("01d");
      setWindSpeed(null);
    }
    setLoading(false);
  }
  return ( // when we include fragment in next line of return we require () but if in same line then not reqd
    <>
    <div className='flex flex-col justify-center items-center bg-gradient-to-br from-green-950 to-black text-white h-screen'>
      {/* Search bar and search icon */}
      <div className='flex items-center bg-white rounded-full px-4 py-2 mb-10 w-80 shadow-lg'>
        <input type="text"
        placeholder='Search' 
        value = {search}
        onChange={(e)=> setSearch(e.target.value)}
        className='flex-1 text-black outline-none px-4' />

        <FaSearch onClick={fetchWeather} className='text-black cursor-pointer'/>
      </div>

      {/* Weather image */}
      {/* <img src={wicon} alt="weatherimg" className='w-20 h-20 mb-4' /> method of importing image with vite */}
      {/* DYNAMIC VALUE */}
      <img src={`https://openweathermap.org/img/wn/${weatherIcon}@2x.png`} alt="weatherIcon" className="w-20 h-20 mb-4" />

      {/* Temperature and City Name */}
      <h1 className='text-4xl font-bold mb-1'> {(loading) ? "loading..." : (temperature!==null) ? `${temperature}°C` : "--" } </h1>
      <h2 className='text-2xl font mt-2 font-semibold'>{cityName || "type to check temperature"}</h2>

      {/* Humidity and Wind Speed */}
      <div className='w-full max-w-md mt-8z flex flex-col md:flex-row items-center justify-between md:items-start'>

        <div className='flex flex-col items-center'>
          <WiHumidity className='text-3xl'/>
          <span className='text-lg font-medium'>{humidity !== null ? `${humidity}%` : "--"}</span>
          <p className='text-sm'>Humidity</p>
        </div>

        <div className='flex flex-col items-center'>
          <WiStrongWind className='text-3xl'/>
          <span className='text-lg font-medium'>{windSpeed !== null ? `${windSpeed}km/hr` : "--" }</span>
          <p className='text-sm'>Wind Speed</p>
        </div>
      </div>

    </div>
    </>
  )
}

export default App;
