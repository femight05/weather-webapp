
import { getDate, getDateNum, getMonth } from "./date.js";
import { getWeather } from "./fetch.js";
import { updateData } from "./ui.js";


const lag = document.getElementById('lag')
const kad = document.getElementById('kad')
const cross = document.getElementById('cross')
const newy = document.getElementById('newy')

const name = document.getElementById('day');
const dateName = document.getElementById('dateNum');
const dateMonth = document.getElementById('month');
getDate(name)
getDateNum(dateName)
getMonth(dateMonth)

const btn = document.getElementById('locateBtn');

const location = document.getElementById('location');

lag.addEventListener("click", () => {
    location.value = lag.textContent;
})
kad.addEventListener("click", () => {
    location.value = kad.textContent;
})
cross.addEventListener("click", () => {
    location.value = cross.textContent;
})
newy.addEventListener("click", () => {
    location.value = newy.textContent;
})



btn.addEventListener("click", async () => {

    let city = location.value

try {
    const data = await getWeather(city);

    updateData(data)

    location.value = " "

} catch (error) {
    alert('Something went wrong. Please try again.');
}
})
