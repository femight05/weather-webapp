import { myAPI } from "./api.js";


export async function getWeather(location) {
    try {
        const res = await  fetch(`https://api.openweathermap.org/data/2.5/weather?q=${location}&appid=${myAPI}&units=metric`)
         if(!res.ok) {
            throw new Error('Something went wrong')
         }
       const data = await res.json()
       return data
    } catch (error) {
        console.log(error.message)
    }
}