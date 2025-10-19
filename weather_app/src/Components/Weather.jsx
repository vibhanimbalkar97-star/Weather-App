import React, { useState } from 'react'
import './Weather.css';

const Weather = () => {
    const [city, setCity] = useState("")

    const handleChange = (e) => {
        setCity(e.target.value);
    }

  return (
    <>
        <div className='weather-container'>
            <input type="text"  placeholder="Enter City Name" value={city}  onChange={handleChange}/>
        <button>Get Weather</button>
        </div>
    </>
  )
}

export default Weather