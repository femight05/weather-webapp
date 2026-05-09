
import { getDate, getDateNum, getMonth } from "./date.js";
import { getWeather } from "./fetch.js";
import { updateData } from "./ui.js";

const name = document.getElementById('day');
const dateName = document.getElementById('dateNum');
const dateMonth = document.getElementById('month');
getDate(name)
getDateNum(dateName)
getMonth(dateMonth)

const btn = document.getElementById('locateBtn');

const location = document.getElementById('location')

btn.addEventListener("click", async () => {

    let city = location.value

try {
    const data = await getWeather(city);

    updateData(data)

    location.value = " "

} catch (error) {
    alert(error.message);
}
})
