/**
 * Currency Converter App Logic
 * Vanilla JavaScript implementation
 */

const API_URL = 'https://cdn.moneyconvert.net/api/latest.json';
const LOCAL_API_URL = 'assets/js/currencies.json';

// DOM Elements
const amountInput = document.getElementById('amount');
const fromCurrencySelect = document.getElementById('from-currency');
const toCurrencySelect = document.getElementById('to-currency');
const swapBtn = document.getElementById('swap-btn');
const resultValue = document.getElementById('result-value');
const resultDecimal = document.getElementById('result-decimal');
const resultContainer = document.getElementById('result-container');
const secondaryResult = document.getElementById('secondary-result');
const exchangeRateText = document.getElementById('exchange-rate-text');
const targetCurrencyLabel = document.getElementById('target-currency-label');
const statusBadge = document.getElementById('status-badge');
const statusDot = statusBadge.querySelector('.status-dot');
const statusText = document.getElementById('status-text');
const historyList = document.getElementById('history-list');
const historyToggle = document.getElementById('history-toggle');
const historySection = document.getElementById('history-section');
const clearHistoryBtn = document.getElementById('clear-history');
const loader = document.getElementById('loader');

// App State
let rates = {};
let history = JSON.parse(localStorage.getItem('conversion_history')) || [];

// Currency names mapping for better UI (optional but recommended)
const currencyNames = {
    "USD": "US Dollar",
    "EUR": "Euro",
    "GBP": "British Pound",
    "JPY": "Japanese Yen",
    "CAD": "Canadian Dollar",
    "AUD": "Australian Dollar",
    "CHF": "Swiss Franc",
    "CNY": "Chinese Yuan",
    "INR": "Indian Rupee",
    "MXN": "Mexican Peso",
    "BRL": "Brazilian Real",
    "ZAR": "South African Rand",
    "ARS": "Argentine Peso",
    "TRY": "Turkish Lira",
    "SGD": "Singapore Dollar",
    "HKD": "Hong Kong Dollar"
};

/**
 * Initialize App
 */
async function init() {
    showLoader();
    try {
        await fetchRates();
        populateSelectors();
        setupEventListeners();
        renderHistory();
        calculateConversion();
    } catch (error) {
        console.error('Initialization failed:', error);
    } finally {
        hideLoader();
    }
}

/**
 * Fetch Rates from API or Local Fallback
 */
async function fetchRates() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) throw new Error('API failed');
        const data = await response.json();
        rates = data.rates;
        statusText.textContent = `LIVE RATE • UPDATED ${new Date().toLocaleTimeString()}`;
        statusDot.style.background = '#10b981'; // Success Green
    } catch (error) {
        console.warn('Using local fallback due to API error:', error);
        try {
            const fallbackResponse = await fetch(LOCAL_API_URL);
            const fallbackData = await fallbackResponse.json();
            rates = fallbackData.rates;
            statusText.textContent = 'OFFLINE MODE • USING CACHED RATES';
            statusDot.style.background = '#f59e0b'; // Amber Warning
        } catch (fbError) {
            console.error('Local fallback also failed:', fbError);
            statusText.textContent = 'ERROR • NO RATES AVAILABLE';
            statusDot.style.background = '#ef4444'; // Red error
        }
    }
}

/**
 * Populate currency selectors
 */
function populateSelectors() {
    const sortedCodes = Object.keys(rates).sort();
    
    const fragmentFrom = document.createDocumentFragment();
    const fragmentTo = document.createDocumentFragment();

    sortedCodes.forEach(code => {
        const option = document.createElement('option');
        option.value = code;
        option.textContent = `${code} - ${currencyNames[code] || code}`;
        
        fragmentFrom.appendChild(option.cloneNode(true));
        fragmentTo.appendChild(option.cloneNode(true));
    });

    fromCurrencySelect.appendChild(fragmentFrom);
    toCurrencySelect.appendChild(fragmentTo);

    // Default selections
    fromCurrencySelect.value = 'USD';
    toCurrencySelect.value = 'EUR';
}

/**
 * Setup Event Listeners
 */
function setupEventListeners() {
    amountInput.addEventListener('input', calculateConversion);
    fromCurrencySelect.addEventListener('change', calculateConversion);
    toCurrencySelect.addEventListener('change', calculateConversion);

    swapBtn.addEventListener('click', (e) => {
        e.preventDefault();
        const temp = fromCurrencySelect.value;
        fromCurrencySelect.value = toCurrencySelect.value;
        toCurrencySelect.value = temp;
        calculateConversion();
    });

    historyToggle.addEventListener('click', () => {
        historySection.classList.toggle('collapsed');
    });

    clearHistoryBtn.addEventListener('click', () => {
        history = [];
        localStorage.removeItem('conversion_history');
        renderHistory();
    });
    
    // Default collapsed
    historySection.classList.add('collapsed');
}

/**
 * Calculate and Update Result
 */
function calculateConversion() {
    const amount = parseFloat(amountInput.value) || 0;
    const from = fromCurrencySelect.value;
    const to = toCurrencySelect.value;

    if (!rates[from] || !rates[to]) return;

    // Rate calculation (relative to USD base)
    const rate = rates[to] / rates[from];
    const result = amount * rate;

    // Format numbers
    const formattedAmount = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2 }).format(amount);
    const formattedResult = new Intl.NumberFormat('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(result);
    
    const [whole, decimal] = formattedResult.split('.');

    // Update UI
    secondaryResult.textContent = `${formattedAmount} ${currencyNames[from] || from} =`;
    resultValue.textContent = whole;
    resultDecimal.textContent = `.${decimal}`;
    targetCurrencyLabel.textContent = to;
    exchangeRateText.textContent = `1 ${from} = ${rate.toFixed(4)} ${to}`;

    // Update history after a small delay (debounce to avoid many entries while typing)
    debounceSave(amount, from, result, to);
}

/**
 * Debounce History Saving
 */
let saveTimeout;
function debounceSave(amount, from, result, to) {
    if (amount <= 0) return;
    
    clearTimeout(saveTimeout);
    saveTimeout = setTimeout(() => {
        addToHistory(amount, from, result, to);
    }, 1500);
}

/**
 * Add item to history
 */
function addToHistory(amount, from, result, to) {
    const entry = {
        id: Date.now(),
        amount,
        from,
        result,
        to,
        time: formatTime(new Date())
    };

    // Prevent duplicate consecutive entries
    if (history.length > 0) {
        const last = history[0];
        if (last.from === from && last.to === to && last.amount === amount) return;
    }

    history.unshift(entry);
    if (history.length > 10) history.pop();

    localStorage.setItem('conversion_history', JSON.stringify(history));
    renderHistory();
}

/**
 * Render History Items
 */
function renderHistory() {
    historyList.innerHTML = '';
    
    if (history.length === 0) {
        const empty = document.createElement('li');
        empty.className = 'history-item';
        empty.style.justifyContent = 'center';
        empty.textContent = 'No conversions yet';
        historyList.appendChild(empty);
        return;
    }

    history.forEach(item => {
        const li = document.createElement('li');
        li.className = 'history-item';
        
        const conversionDiv = document.createElement('div');
        conversionDiv.className = 'conversion';
        conversionDiv.textContent = `${item.amount} ${item.from} → `;
        
        const resultSpan = document.createElement('span');
        resultSpan.className = 'result';
        resultSpan.textContent = `${item.result.toLocaleString('en-US', {maximumFractionDigits: 2})} ${item.to}`;
        
        conversionDiv.appendChild(resultSpan);

        const timeSpan = document.createElement('span');
        timeSpan.className = 'time';
        timeSpan.textContent = item.time;

        li.appendChild(conversionDiv);
        li.appendChild(timeSpan);
        historyList.appendChild(li);
    });
}

/**
 * Helper: Format Time
 */
function formatTime(date) {
    const hours = date.getHours();
    const minutes = date.getMinutes();
    const ampm = hours >= 12 ? 'PM' : 'AM';
    const h = hours % 12 || 12;
    const m = minutes < 10 ? '0' + minutes : minutes;
    return `${h}:${m} ${ampm}`;
}

/**
 * Loader utilities
 */
function showLoader() { loader.classList.remove('hidden'); }
function hideLoader() { loader.classList.add('hidden'); }

// Start
init();
