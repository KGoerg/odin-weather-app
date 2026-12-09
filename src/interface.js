import { weatherData, currentDayData, nextWeekWeatherDataArray } from "./data-retrieval.js";
import { format, parseISO } from "date-fns";

//Weather Card Container
const weatherContainer = document.querySelector(".weather-card");
// weatherContainer.classList.add("weather-card", "container");

//Location Header
const weatherCardLocation = document.querySelector(".location-header");

//Current Day's Weather Info
const currentDayContainer = document.querySelector(".current-day");

const currentDayTemp = document.querySelector(".current-day-temp");

const moreCurrentTempInfoContainer = document.querySelector(".more-current-temp");
const feelsLike = document.querySelector(".feels-like");
const currentDayHigh = document.querySelector(".current-day-high");
const currentDayLow = document.querySelector(".current-day-low");

const additionalWeatherConditionsContainer = document.querySelector(".weather-conditions");
const currentDayRainChance = document.querySelector(".current-day-rain-chance");
const currentDayHumidity = document.querySelector(".current-day-humidity");
const currentDayWindSpeed = document.querySelector(".current-day-wind-speed");

const currentDayIconContainer = document.querySelector(".current-day-icon-container");
const currentDayIcon = document.querySelector(".current-weather-image");
const currentDayCondition = document.querySelector(".current-day-condition");

//Next Week's Weather Info
const nextWeekWeatherContainer = document.querySelector(".next-week-weather");

//Populate Weather
const toCelsius = (fahrenheit) => Math.round((fahrenheit - 32) * 5 / 9);

const toKPH = (mph) => Math.round((mph *1.609344));

const tempConvertButton = document.querySelector(".temp-convert");
let isFahrenheit = true;

export function populateWeatherInfo() {
    weatherCardLocation.textContent = weatherData.resolvedAddress;
    currentDayTemp.textContent = `${currentDayData.currentTemp}°F`;

    const feelsLikeNode = document.createElement("span");
    feelsLikeNode.textContent = ` ${currentDayData.currentFeelsLike}°F`;
    feelsLike.appendChild(feelsLikeNode);

    const currentDayHighNode = document.createElement("span");
    currentDayHighNode.textContent = ` ${currentDayData.currentMaxTemp}°F`;
    currentDayHigh.appendChild(currentDayHighNode);

    const currentDayLowNode = document.createElement("span");
    currentDayLowNode.textContent = ` ${currentDayData.currentMinTemp}°F`;
    currentDayLow.appendChild(currentDayLowNode);

    const currentDayRainChanceNode = document.createElement("span");
    currentDayRainChanceNode.textContent = ` ${currentDayData.currentPrecipProb}%`;
    currentDayRainChance.appendChild(currentDayRainChanceNode);

    const currentDayHumidityNode = document.createElement("span");
    currentDayHumidityNode.textContent = ` ${currentDayData.currentHumidity}%`;
    currentDayHumidity.appendChild(currentDayHumidityNode);

    const currentDayWindSpeedNode = document.createElement("span");
    currentDayWindSpeedNode.textContent = ` ${currentDayData.currentWindSpeed} mph`;
    currentDayWindSpeed.appendChild(currentDayWindSpeedNode);

    currentDayCondition.textContent = currentDayData.currentConditions;

    nextWeekWeatherContainer.replaceChildren();

    nextWeekWeatherDataArray.forEach(day => {
        const dayContainer = document.createElement("div");
        dayContainer.classList.add("day-container", "container");
        nextWeekWeatherContainer.appendChild(dayContainer);
        const dayName = document.createElement("p");
        const dateLabel = document.createElement("p");
        const date = day.date;
        const isoDate = parseISO(date);
        dayName.textContent = format (new Date(isoDate), "eee");
        dateLabel.textContent = format (new Date (isoDate), "MMM d");
        const tempsContainer = document.createElement("div");
        tempsContainer.classList.add("temps-container", "container");
        const dayIcon = document.createElement("img");
        const maxTemp = document.createElement("p");
        maxTemp.textContent = `${day.tempMax}°F`;
        const minTemp = document.createElement("p");
        minTemp.textContent = `${day.tempMin}°F`;

        tempsContainer.append(maxTemp, minTemp);
        dayContainer.append(dayName, dateLabel, dayIcon, tempsContainer);
    })
}

export function convertCurrentDayValues() {
    if (isFahrenheit === false) {
        tempConvertButton.textContent = "Toggle °F";
        currentDayTemp.textContent = `${toCelsius(currentDayData.currentTemp)}°C`;
        feelsLike.textContent = `Feels Like: ${toCelsius(currentDayData.currentFeelsLike)}°C`;
        currentDayHigh.textContent = `High: ${toCelsius(currentDayData.currentMaxTemp)}°C`;
        currentDayLow.textContent = `Low: ${toCelsius(currentDayData.currentMinTemp)}°C`;
        currentDayWindSpeed.textContent = `Wind Speed: ${toKPH(currentDayData.currentWindSpeed)} kph`;
    } else {
        tempConvertButton.textContent = "Toggle °C";
        currentDayTemp.textContent = `${currentDayData.currentTemp}°F`;
        feelsLike.textContent = `Feels Like: ${currentDayData.currentFeelsLike}°F`;
        currentDayHigh.textContent = `High: ${currentDayData.currentMaxTemp}°F`;
        currentDayLow.textContent = `Low: ${currentDayData.currentMinTemp}°F`;
        currentDayWindSpeed.textContent = `Wind Speed: ${currentDayData.currentWindSpeed} mph`;
    }
};

export function convertNextWeekTemps() {
    nextWeekWeatherContainer.replaceChildren();

    nextWeekWeatherDataArray.forEach(day => {
        const dayContainer = document.createElement("div");
        dayContainer.classList.add("day-container", "container");
        nextWeekWeatherContainer.appendChild(dayContainer);
        const dayName = document.createElement("p");
        const dateLabel = document.createElement("p");
        const tempsContainer = document.createElement("div");
        tempsContainer.classList.add("temps-container", "container");
        const dayIcon = document.createElement("img");
        const maxTemp = document.createElement("p");
        const minTemp = document.createElement("p");
        const date = day.date;
        const isoDate = parseISO(date);
        dayName.textContent = format (new Date(isoDate), "eee");
        dateLabel.textContent = format (new Date (isoDate), "MMM d");
        if (isFahrenheit === false) {
            maxTemp.textContent = `${toCelsius(day.tempMax)}°C`;
            minTemp.textContent = `${toCelsius(day.tempMin)}°C`;
        } else {
            maxTemp.textContent = `${day.tempMax}°F`;
            minTemp.textContent = `${day.tempMin}°F`;
        }
        tempsContainer.append(maxTemp, minTemp);
        dayContainer.append(dayName, dateLabel, dayIcon, tempsContainer);
    })};

tempConvertButton.addEventListener("click", () => {
    isFahrenheit = !isFahrenheit;
    convertCurrentDayValues();
    convertNextWeekTemps();
});