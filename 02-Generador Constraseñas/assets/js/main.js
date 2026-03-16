/**
 * Secure Password Generator - Professional Edition
 * Features: Entropy, Time to Crack, PWA, Modular Design
 */

class PasswordGenerator {
    constructor() {
        this.charSets = {
            uppercase: 'ABCDEFGHIJKLMNOPQRSTUVWXYZ',
            lowercase: 'abcdefghijklmnopqrstuvwxyz',
            numbers: '0123456789',
            symbols: '!@#$%^&*()_+~`|}{[]:;?><,./-='
        };
        
        this.ambiguousChars = /[{}[\]()/\\'"`~,;:.<>]/g;
    }

    /**
     * Generates a single secure password
     */
    generate(length, options) {
        let pool = '';
        if (options.uppercase) pool += this.charSets.uppercase;
        if (options.lowercase) pool += this.charSets.lowercase;
        if (options.numbers) pool += this.charSets.numbers;
        
        // Use custom symbols if provided, otherwise default
        if (options.symbols) {
            pool += options.customSymbols || this.charSets.symbols;
        }

        // Filter ambiguous characters if requested
        if (options.excludeAmbiguous) {
            pool = pool.replace(this.ambiguousChars, '');
        }

        if (pool === '') return '';

        let password = '';
        const randomValues = new Uint32Array(length);
        window.crypto.getRandomValues(randomValues);

        for (let i = 0; i < length; i++) {
            password += pool[randomValues[i] % pool.length];
        }

        return password;
    }

    /**
     * Calculates Shannon Entropy: H = L * log2(R)
     * L = password length
     * R = size of character pool
     */
    calculateEntropy(length, poolSize) {
        if (poolSize <= 1) return 0;
        return Math.floor(length * Math.log2(poolSize));
    }

    /**
     * Estimates time to crack based on entropy
     * Assumes 100 billion guesses per second (high-end brute force)
     */
    estimateCrackTime(entropy) {
        if (entropy === 0) return 'Instantáneo';
        
        const guesses = Math.pow(2, entropy);
        const guessesPerSecond = 100_000_000_000; 
        const seconds = guesses / guessesPerSecond;

        if (seconds < 1) return 'Instantáneo';
        
        const timeUnits = [
            { unit: 'milenios', value: 31536000000 },
            { unit: 'siglos', value: 3153600000 },
            { unit: 'años', value: 31536000 },
            { unit: 'meses', value: 2592000 },
            { unit: 'días', value: 86400 },
            { unit: 'horas', value: 3600 },
            { unit: 'minutos', value: 60 },
            { unit: 'segundos', value: 1 }
        ];

        for (const { unit, value } of timeUnits) {
            const count = Math.floor(seconds / value);
            if (count >= 1) {
                if (unit === 'milenios' && count > 1_000_000_000) {
                    return '> Mil millones de milenios (Incalculable)';
                }
                return `~ ${count.toLocaleString()} ${unit}`;
            }
        }
        return 'Segundos';
    }

    /**
     * Returns pool size based on selected options
     */
    getPoolSize(options) {
        let size = 0;
        if (options.uppercase) size += 26;
        if (options.lowercase) size += 26;
        if (options.numbers) size += 10;
        if (options.symbols) {
            size += (options.customSymbols || this.charSets.symbols).length;
        }
        
        // Subtract ambiguous characters if filtered
        if (options.excludeAmbiguous) {
            // This is an approximation for the subtraction
            const ambiguousCount = '{}[\]()/\\\'"`~,;:.<>'.length;
            size = Math.max(1, size - ambiguousCount);
        }
        
        return size;
    }
}

/**
 * UI Controller
 */
document.addEventListener('DOMContentLoaded', () => {
    const gen = new PasswordGenerator();
    let deferredInstallPrompt = null;

    // DOM Elements
    const elements = {
        passwordDisplay: document.getElementById('passwordDisplay'),
        lengthRange: document.getElementById('lengthRange'),
        lengthValue: document.getElementById('lengthValue'),
        countRange: document.getElementById('passwordCount'),
        countValue: document.getElementById('countValue'),
        uppercase: document.getElementById('uppercase'),
        lowercase: document.getElementById('lowercase'),
        numbers: document.getElementById('numbers'),
        symbols: document.getElementById('symbols'),
        excludeAmbiguous: document.getElementById('excludeAmbiguous'),
        customSymbolsContainer: document.getElementById('customSymbolsContainer'),
        customSymbols: document.getElementById('customSymbols'),
        generateBtn: document.getElementById('generateBtn'),
        copyBtn: document.getElementById('copyBtn'),
        toggleVisibility: document.getElementById('toggleVisibility'),
        strengthBar: document.getElementById('strengthBar'),
        strengthText: document.getElementById('strengthText'),
        entropyText: document.getElementById('entropyText'),
        crackTime: document.getElementById('crackTime'),
        multiResults: document.getElementById('multiResults'),
        resultsList: document.getElementById('resultsList'),
        toast: document.getElementById('toast'),
        installBtn: document.getElementById('installBtn')
    };

    const updateUIState = () => {
        elements.lengthValue.textContent = elements.lengthRange.value;
        elements.countValue.textContent = elements.countRange.value;
        
        // Show/hide custom symbols input
        if (elements.symbols.checked) {
            elements.customSymbolsContainer.classList.remove('hidden');
        } else {
            elements.customSymbolsContainer.classList.add('hidden');
        }
    };

    const getOptions = () => ({
        uppercase: elements.uppercase.checked,
        lowercase: elements.lowercase.checked,
        numbers: elements.numbers.checked,
        symbols: elements.symbols.checked,
        customSymbols: elements.customSymbols.value,
        excludeAmbiguous: elements.excludeAmbiguous.checked
    });

    const updateSecurityVisuals = (password, poolSize) => {
        const entropy = gen.calculateEntropy(password.length, poolSize);
        elements.entropyText.textContent = `${entropy} bits`;
        elements.crackTime.textContent = `Tiempo estimado para crackear: ${gen.estimateCrackTime(entropy)}`;

        // Strength Logic based on Entropy
        let score = 0;
        if (entropy >= 28) score = 1;
        if (entropy >= 50) score = 2;
        if (entropy >= 80) score = 3;
        if (entropy >= 100) score = 4;

        const levels = [
            { width: '20%', color: '#ef4444', text: 'Muy Débil' },
            { width: '40%', color: '#f59e0b', text: 'Débil' },
            { width: '60%', color: '#eab308', text: 'Media' },
            { width: '80%', color: '#3b82f6', text: 'Fuerte' },
            { width: '100%', color: '#22c55e', text: 'Muy Fuerte' }
        ];

        const level = levels[score];
        elements.strengthBar.style.width = level.width;
        elements.strengthBar.style.backgroundColor = level.color;
        elements.strengthText.textContent = `Fortaleza: ${level.text}`;
    };

    const handleGenerate = () => {
        const options = getOptions();
        const length = parseInt(elements.lengthRange.value);
        const count = parseInt(elements.countRange.value);

        if (!options.uppercase && !options.lowercase && !options.numbers && !options.symbols) {
            elements.passwordDisplay.value = '¡Selecciona opciones!';
            updateSecurityVisuals('', 0);
            return;
        }

        const passwords = [];
        for (let i = 0; i < count; i++) {
            passwords.push(gen.generate(length, options));
        }

        elements.passwordDisplay.value = passwords[0];
        updateSecurityVisuals(passwords[0], gen.getPoolSize(options));

        // Multi results
        elements.resultsList.textContent = '';
        if (count > 1) {
            passwords.slice(1).forEach(pwd => {
                const li = document.createElement('li');
                li.innerHTML = `<span>${pwd}</span><button class="copy-small">📋</button>`;
                li.querySelector('button').addEventListener('click', () => copyToClipboard(pwd));
                elements.resultsList.appendChild(li);
            });
            elements.multiResults.classList.remove('hidden');
        } else {
            elements.multiResults.classList.add('hidden');
        }
    };

    const copyToClipboard = async (text) => {
        if (!text || text.includes('!')) return;
        try {
            await navigator.clipboard.writeText(text);
            elements.toast.classList.add('visible');
            elements.toast.classList.remove('hidden');
            
            setTimeout(() => {
                elements.toast.classList.remove('visible');
                elements.toast.classList.add('hidden');
            }, 2000);
        } catch (err) {
            console.error('Error al copiar:', err);
        }
    };

    // PWA Logic
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('./sw.js')
            .then(() => console.log('Service Worker Registered'))
            .catch(err => console.log('SW Registration Failed', err));
    }

    // Toggle Visibility
    let isVisible = true;
    elements.toggleVisibility.addEventListener('click', () => {
        isVisible = !isVisible;
        elements.passwordDisplay.type = isVisible ? 'text' : 'password';
        
        // Update icon visually
        const icon = elements.toggleVisibility.querySelector('svg');
        if (isVisible) {
            icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
        } else {
            icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
        }
    });

    // Event Listeners
    elements.langEs.addEventListener('click', (e) => {
        e.preventDefault();
        setLanguage('es');
    });
    elements.langEn.addEventListener('click', (e) => {
        e.preventDefault();
        setLanguage('en');
    });
    elements.lengthRange.addEventListener('input', updateUIState);
    elements.countRange.addEventListener('input', updateUIState);
    elements.symbols.addEventListener('change', updateUIState);
    elements.generateBtn.addEventListener('click', handleGenerate);
    elements.copyBtn.addEventListener('click', () => copyToClipboard(elements.passwordDisplay.value));

    // Init
    updateUIState();
    handleGenerate();
});
