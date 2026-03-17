/**
 * Weather App - Main Logic
 * Using Open-Meteo API
 */

// State Management
const STATE = {
    currentCity: JSON.parse(localStorage.getItem('lastCity')) || null,
    savedCities: JSON.parse(localStorage.getItem('savedCities')) || [],
    weatherData: null,
    searchSuggestions: []
};

// DOM Elements
const elements = {
    cityInput: document.getElementById('city-input'),
    suggestionsBox: document.getElementById('suggestions'),
    cityName: document.getElementById('city-name'),
    weatherDesc: document.getElementById('weather-description'),
    currentTemp: document.getElementById('current-temp'),
    weatherIcon: document.getElementById('weather-icon'),
    feelsLike: document.getElementById('feels-like'),
    humidity: document.getElementById('humidity'),
    hourlyForecast: document.getElementById('hourly-forecast'),
    saveCityBtn: document.getElementById('save-city-btn'),
    savedCitiesList: document.getElementById('saved-cities-list'),
    savedCitiesModal: document.getElementById('saved-cities-modal'),
    searchContainer: document.getElementById('search-container'),
    noSavedMsg: document.getElementById('no-saved-msg'),
    loader: document.getElementById('loader'),
    modalCityInput: document.getElementById('modal-city-input'),
    modalSuggestionsBox: document.getElementById('modal-suggestions'),
    prevHourBtn: document.getElementById('prev-hour'),
    nextHourBtn: document.getElementById('next-hour'),
    mapFrame: document.getElementById('map-frame')
};

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    initEventListeners();
    renderSavedCities();
    
    if (STATE.currentCity) {
        fetchWeather(STATE.currentCity);
    } else {
        // Default to a city if none saved
        const defaultCity = { name: 'Madrid', latitude: 40.4168, longitude: -3.7038 };
        fetchWeather(defaultCity);
    }
});

function initEventListeners() {
    // Search toggle
    document.getElementById('search-toggle-btn').addEventListener('click', () => {
        elements.searchContainer.classList.remove('hidden');
        elements.cityInput.focus();
    });

    document.getElementById('close-search').addEventListener('click', () => {
        elements.searchContainer.classList.add('hidden');
    });

    // Modal toggle
    document.getElementById('menu-btn').addEventListener('click', () => {
        elements.savedCitiesModal.classList.remove('hidden');
        elements.modalCityInput.value = '';
        elements.modalSuggestionsBox.classList.add('hidden');
    });

    document.getElementById('close-modal').addEventListener('click', () => {
        elements.savedCitiesModal.classList.add('hidden');
    });

    // Close modal on click outside
    window.addEventListener('click', (e) => {
        if (e.target === elements.savedCitiesModal) {
            elements.savedCitiesModal.classList.add('hidden');
        }
    });

    // Search Input Logic
    elements.cityInput.addEventListener('input', debounce(() => handleSearchInput(elements.cityInput, elements.suggestionsBox), 300));
    elements.modalCityInput.addEventListener('input', debounce(() => handleSearchInput(elements.modalCityInput, elements.modalSuggestionsBox, true), 300));

    // Save City Logic
    elements.saveCityBtn.addEventListener('click', () => saveCity(STATE.currentCity));

    // Forecast Navigation
    elements.nextHourBtn.addEventListener('click', () => {
        elements.hourlyForecast.scrollBy({ left: 300, behavior: 'smooth' });
    });
    elements.prevHourBtn.addEventListener('click', () => {
        elements.hourlyForecast.scrollBy({ left: -300, behavior: 'smooth' });
    });
}

// --- API Calls ---

async function handleSearchInput(inputEl, suggestionsBox, isModal = false) {
    const query = inputEl.value.trim();
    if (query.length < 3) {
        suggestionsBox.classList.add('hidden');
        return;
    }

    try {
        const response = await fetch(`https://geocoding-api.open-meteo.com/v1/search?name=${query}&count=50&format=json`);
        const data = await response.json();
        
        if (data.results) {
            // Filter and sort by population to show most relevant cities first
            const sortedResults = data.results
                .sort((a, b) => (b.population || 0) - (a.population || 0))
                .slice(0, 8); // Showing 8 for better vertical fit
                
            renderSuggestions(sortedResults, suggestionsBox, isModal);
        } else {
            suggestionsBox.replaceChildren();
            const noResults = document.createElement('div');
            noResults.className = 'suggestion-item';
            noResults.textContent = 'No results found';
            suggestionsBox.appendChild(noResults);
            suggestionsBox.classList.remove('hidden');
        }
    } catch (error) {
        console.error('Geocoding error:', error);
    }
}

async function fetchWeather(city) {
    if (!city) return;
    
    try {
        showLoader(true);
        
        // Update Map
        const mapUrl = `https://maps.google.com/maps?q=${city.latitude},${city.longitude}&hl=en&z=12&ie=UTF8&iwloc=&output=embed`;
        if (elements.mapFrame) {
            elements.mapFrame.src = mapUrl;
        }

        // Update basic info immediately
        elements.cityName.textContent = city.name;
        elements.weatherDesc.textContent = "Loading weather data...";
        
        STATE.currentCity = city;
        localStorage.setItem('lastCity', JSON.stringify(city));
        
        const { latitude, longitude } = city;
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code&hourly=temperature_2m,weather_code&timezone=auto&forecast_days=2`;

        const response = await fetch(url);
        if (!response.ok) throw new Error('Network response was not ok');
        const data = await response.json();
        STATE.weatherData = data;
        updateUI(city.name, data);
        elements.searchContainer.classList.add('hidden');
        elements.cityInput.value = '';
    } catch (error) {
        console.error('Weather fetching error:', error);
        elements.weatherDesc.textContent = "Error loading weather. Please try again.";
        elements.currentTemp.textContent = "--";
    } finally {
        showLoader(false);
    }
}

// --- UI Rendering ---

function updateUI(cityName, data) {
    const current = data.current;
    
    elements.cityName.textContent = cityName;
    elements.currentTemp.textContent = Math.round(current.temperature_2m);
    elements.feelsLike.textContent = `${Math.round(current.apparent_temperature)}°C`;
    elements.humidity.textContent = `${current.relative_humidity_2m}%`;
    
    const weatherInfo = getWeatherDescription(current.weather_code);
    elements.weatherDesc.textContent = weatherInfo.text;
    elements.weatherIcon.textContent = weatherInfo.icon;

    renderHourlyForecast(data.hourly);
}

function renderHourlyForecast(hourly) {
    elements.hourlyForecast.replaceChildren();
    
    const now = new Date();
    const currentISO = now.toISOString().split('T')[0] + 'T' + String(now.getHours()).padStart(2, '0') + ':00';
    
    // Find index of current hour in hourly.time
    let startIndex = hourly.time.findIndex(t => t.startsWith(currentISO));
    if (startIndex === -1) startIndex = 0;

    for (let i = startIndex; i < startIndex + 24 && i < hourly.time.length; i++) {
        const time = new Date(hourly.time[i]);
        const temp = Math.round(hourly.temperature_2m[i]);
        const code = hourly.weather_code[i];
        const info = getWeatherDescription(code);
        
        const isNow = i === startIndex;
        const hourLabel = isNow ? 'Now' : time.toLocaleTimeString('en-US', { hour: 'numeric', hour12: true });
        
        const item = document.createElement('div');
        item.className = 'forecast-item';
        
        const timeEl = document.createElement('span');
        timeEl.className = 'forecast-time';
        timeEl.textContent = hourLabel;
        
        const iconEl = document.createElement('span');
        iconEl.className = 'material-symbols-outlined forecast-icon';
        if (info.isPrimary) iconEl.style.color = 'var(--primary)';
        iconEl.textContent = info.icon;
        
        const tempEl = document.createElement('span');
        tempEl.className = 'forecast-temp';
        tempEl.textContent = `${temp}°`;
        
        item.appendChild(timeEl);
        item.appendChild(iconEl);
        item.appendChild(tempEl);
        
        elements.hourlyForecast.appendChild(item);
    }
}

function renderSuggestions(results, suggestionsBox, isModal = false) {
    suggestionsBox.replaceChildren();
    results.forEach(city => {
        const item = document.createElement('div');
        item.className = 'suggestion-item';
        
        const title = document.createElement('div');
        title.className = 'suggestion-title';
        title.textContent = city.name;
        
        const subtitle = document.createElement('div');
        subtitle.className = 'suggestion-subtitle';
        
        const country = city.country || 'Unknown';
        const population = city.population ? `${Math.round(city.population / 1000)}k hab.` : '---';
        const region = city.admin1 || country;
        
        // Format: Pais • Poblacion • Region
        subtitle.textContent = `${country} • ${population} • ${region}`;
        
        item.appendChild(title);
        item.appendChild(subtitle);
        
        item.addEventListener('click', () => {
            const cityData = {
                name: city.name,
                latitude: city.latitude,
                longitude: city.longitude
            };
            
            if (isModal) {
                saveCity(cityData);
                elements.modalCityInput.value = '';
                suggestionsBox.classList.add('hidden');
            } else {
                fetchWeather(cityData);
                suggestionsBox.classList.add('hidden');
            }
        });
        suggestionsBox.appendChild(item);
    });
    suggestionsBox.classList.remove('hidden');
}

function saveCity(city) {
    if (!city) return;
    
    const exists = STATE.savedCities.some(c => c.name === city.name);
    if (!exists) {
        STATE.savedCities.push(city);
        localStorage.setItem('savedCities', JSON.stringify(STATE.savedCities));
        renderSavedCities();
        
        // FeedBack on main button if saving current
        if (STATE.currentCity && city.name === STATE.currentCity.name) {
            const originalContent = Array.from(elements.saveCityBtn.childNodes);
            elements.saveCityBtn.replaceChildren();
            
            const icon = document.createElement('span');
            icon.className = 'material-symbols-outlined';
            icon.textContent = 'check';
            
            elements.saveCityBtn.appendChild(icon);
            elements.saveCityBtn.appendChild(document.createTextNode(' Saved'));
            
            setTimeout(() => {
                elements.saveCityBtn.replaceChildren(...originalContent);
            }, 2000);
        }
    }
}

function renderSavedCities() {
    elements.savedCitiesList.replaceChildren();
    
    if (STATE.savedCities.length === 0) {
        elements.noSavedMsg.classList.remove('hidden');
        return;
    }
    
    elements.noSavedMsg.classList.add('hidden');
    
    STATE.savedCities.forEach((city, index) => {
        const card = document.createElement('div');
        card.className = 'city-card';
        
        const nameSpan = document.createElement('span');
        nameSpan.className = 'city-name';
        nameSpan.textContent = city.name;
        nameSpan.addEventListener('click', () => {
            fetchWeather(city);
            elements.savedCitiesModal.classList.add('hidden');
        });
        
        const delBtn = document.createElement('button');
        delBtn.className = 'delete-btn';
        
        const delIcon = document.createElement('span');
        delIcon.className = 'material-symbols-outlined';
        delIcon.textContent = 'delete';
        delBtn.appendChild(delIcon);

        delBtn.onclick = (e) => {
            e.stopPropagation();
            removeCity(index);
        };
        
        card.appendChild(nameSpan);
        card.appendChild(delBtn);
        elements.savedCitiesList.appendChild(card);
    });
}


function removeCity(index) {
    STATE.savedCities.splice(index, 1);
    localStorage.setItem('savedCities', JSON.stringify(STATE.savedCities));
    renderSavedCities();
}

// --- Helpers ---

function getWeatherDescription(code) {
    // WMO Weather interpretation codes (WW)
    // https://open-meteo.com/en/docs
    const codes = {
        0: { text: "Clear sky", icon: "wb_sunny", isPrimary: true },
        1: { text: "Mainly clear", icon: "wb_sunny", isPrimary: true },
        2: { text: "Partly cloudy", icon: "partly_cloudy_day", isPrimary: false },
        3: { text: "Overcast", icon: "cloud", isPrimary: false },
        45: { text: "Fog", icon: "foggy", isPrimary: false },
        48: { text: "Depositing rime fog", icon: "foggy", isPrimary: false },
        51: { text: "Drizzle: Light", icon: "rainy", isPrimary: true },
        53: { text: "Drizzle: Moderate", icon: "rainy", isPrimary: true },
        55: { text: "Drizzle: Dense", icon: "rainy", isPrimary: true },
        61: { text: "Rain: Slight", icon: "rainy", isPrimary: true },
        63: { text: "Rain: Moderate", icon: "rainy", isPrimary: true },
        65: { text: "Rain: Heavy", icon: "rainy", isPrimary: true },
        71: { text: "Snow fall: Slight", icon: "ac_unit", isPrimary: true },
        73: { text: "Snow fall: Moderate", icon: "ac_unit", isPrimary: true },
        75: { text: "Snow fall: Heavy", icon: "ac_unit", isPrimary: true },
        95: { text: "Thunderstorm: Slight", icon: "thunderstorm", isPrimary: true },
    };

    return codes[code] || { text: "Unknown", icon: "cloud", isPrimary: false };
}

function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

function showLoader(show) {
    if (show) {
        elements.loader.classList.remove('hidden');
    } else {
        elements.loader.classList.add('hidden');
    }
}
