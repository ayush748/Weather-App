console.log("hello");

const API_KEY = "b5f238f2bcf17e95d275323d48452269";

// Dummy elements (create these or connect to your actual HTML elements)
const apiErrorContainer = document.createElement("div");
const searchForm = document.createElement("div");
const userInfoContainer = document.createElement("div");
const grantAccessContainer = document.createElement("div");

let currentTab = document.createElement("div");

document.body.appendChild(apiErrorContainer);
document.body.appendChild(searchForm);
document.body.appendChild(userInfoContainer);
document.body.appendChild(grantAccessContainer);
document.body.appendChild(currentTab);

function renderWeatherInfo(data) {
    let newPara = document.createElement('p');
    newPara.textContent = `${data?.main?.temp.toFixed(2)} °C`;
    document.body.appendChild(newPara);
}

async function fetchWeatherDetails() {
    try {
        let city = "goa";
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`);
        const data = await response.json();

        console.log("Weather data:->", data);
        renderWeatherInfo(data);
    } catch (err) {
        console.error("Error fetching city weather:", err);
    }
}

async function getCustomWeatherDetails(latitude, longitude) {
    try {
        const result = await fetch(`https://api.openweathermap.org/data/2.5/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`);
        const data = await result.json();

        console.log("Custom location weather data:->", data);
        renderWeatherInfo(data);
    } catch (err) {
        console.error("Error fetching coordinates weather:", err);
    }
}

function switchTab(clickedTab) {
    apiErrorContainer.classList.remove("active");
    if (clickedTab !== currentTab) {
        currentTab.classList.remove("current-tab");
        currentTab = clickedTab;
        currentTab.classList.add("current-tab");

        if (!searchForm.classList.contains("active")) {
            userInfoContainer.classList.remove("active");
            grantAccessContainer.classList.remove("active");
            searchForm.classList.add("active");
        } else {
            searchForm.classList.remove("active");
            userInfoContainer.classList.remove("active");
            getFromSessionStorage(); // Ensure this function exists
        }
    }
}

function getLocation() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(showPosition);
    } else {
        console.log("No geolocation support");
    }
}

function showPosition(position) {
    let lat = position.coords.latitude;
    let longi = position.coords.longitude;

    console.log("Latitude:", lat);
    console.log("Longitude:", longi);

    getCustomWeatherDetails(lat, longi);
}

// Call functions to test
fetchWeatherDetails();
getLocation();
