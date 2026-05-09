export function updateData(data) {
const cloud = document.getElementById("cloud")
const  humidity = document.getElementById("Humidity")
const wind = document.getElementById('wind')
const rain = document.getElementById('rain')

cloud.textContent = `${data.clouds.all}%`
humidity.textContent = `${data.main.humidity}%`
wind.textContent = `${data.wind.speed}km/h`
rain.innerHTML = `${data.main.temp}&deg;C`
}