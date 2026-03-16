/**
 * Secure Password Generator - Professional Edition
 * Features: Entropy, Time to Crack, PWA, Modular Design, Multi-language (i18n)
 */

const TRANSLATIONS = {
    es: {
        'app-title': 'Generador de Contraseñas',
        'app-subtitle': 'Seguridad de nivel experto a un clic.',
        'password-placeholder': 'Haga clic en Generar',
        'strength-label': 'Fortaleza: ',
        'crack-time-label': 'Tiempo estimado para crackear: ',
        'length-label': 'Longitud',
        'count-label': 'Cantidad a generar',
        'opt-uppercase': 'Mayúsculas (A-Z)',
        'opt-lowercase': 'Minúsculas (a-z)',
        'opt-numbers': 'Números (0-9)',
        'opt-symbols': 'Símbolos',
        'opt-ambiguous': 'Evitar caracteres ambiguos ({ } [ ] ( ) / \\ \' " ` ~ , ; : . < >)',
        'custom-symbols-label': 'Símbolos personalizados:',
        'custom-symbols-placeholder': 'Ej: !@#$...',
        'btn-generate': 'Generar Contraseña',
        'btn-install': 'Instalar Aplicación',
        'multi-results-title': 'Otras contraseñas generadas',
        'toast-copied': '¡Copiado al portapapeles!',
        'strength-0': 'Muy Débil',
        'strength-1': 'Débil',
        'strength-2': 'Media',
        'strength-3': 'Fuerte',
        'strength-4': 'Muy Fuerte',
        'crack-instant': 'Instantáneo',
        'crack-prefix': '~ ',
        'crack-infinite': '> Mil millones de milenios (Incalculable)',
        'units': {
            'milenios': 'milenios',
            'siglos': 'siglos',
            'años': 'años',
            'meses': 'meses',
            'días': 'días',
            'horas': 'horas',
            'minutos': 'minutos',
            'segundos': 'segundos'
        }
    },
    en: {
        'app-title': 'Password Generator',
        'app-subtitle': 'Expert-level security at your fingertips.',
        'password-placeholder': 'Click on Generate',
        'strength-label': 'Strength: ',
        'crack-time-label': 'Estimated time to crack: ',
        'length-label': 'Length',
        'count-label': 'Passwords to generate',
        'opt-uppercase': 'Uppercase (A-Z)',
        'opt-lowercase': 'Lowercase (a-z)',
        'opt-numbers': 'Numbers (0-9)',
        'opt-symbols': 'Symbols',
        'opt-ambiguous': 'Avoid ambiguous characters ({ } [ ] ( ) / \\ \' " ` ~ , ; : . < >)',
        'custom-symbols-label': 'Custom symbols:',
        'custom-symbols-placeholder': 'Ex: !@#$...',
        'btn-generate': 'Generate Password',
        'btn-install': 'Install Application',
        'multi-results-title': 'Other generated passwords',
        'toast-copied': 'Copied to clipboard!',
        'strength-0': 'Very Weak',
        'strength-1': 'Weak',
        'strength-2': 'Medium',
        'strength-3': 'Strong',
        'strength-4': 'Very Strong',
        'crack-instant': 'Instant',
        'crack-prefix': '~ ',
        'crack-infinite': '> One billion millennia (Uncalculable)',
        'units': {
            'milenios': 'millennia',
            'siglos': 'centuries',
            'años': 'years',
            'meses': 'months',
            'días': 'days',
            'horas': 'hours',
            'minutos': 'minutes',
            'segundos': 'seconds'
        }
    }
};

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

    generate(length, options) {
        let pool = '';
        if (options.uppercase) pool += this.charSets.uppercase;
        if (options.lowercase) pool += this.charSets.lowercase;
        if (options.numbers) pool += this.charSets.numbers;
        
        if (options.symbols) {
            pool += options.customSymbols || this.charSets.symbols;
        }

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

    calculateEntropy(length, poolSize) {
        if (poolSize <= 1) return 0;
        return Math.floor(length * Math.log2(poolSize));
    }

    estimateCrackTime(entropy, lang = 'es') {
        if (entropy === 0) return TRANSLATIONS[lang]['crack-instant'];
        
        const guesses = Math.pow(2, entropy);
        const guessesPerSecond = 100_000_000_000; 
        const seconds = guesses / guessesPerSecond;

        if (seconds < 1) return TRANSLATIONS[lang]['crack-instant'];
        
        const timeUnits = [
            { id: 'milenios', value: 31536000000 },
            { id: 'siglos', value: 3153600000 },
            { id: 'años', value: 31536000 },
            { id: 'meses', value: 2592000 },
            { id: 'días', value: 86400 },
            { id: 'horas', value: 3600 },
            { id: 'minutos', value: 60 },
            { id: 'segundos', value: 1 }
        ];

        for (const { id, value } of timeUnits) {
            const count = Math.floor(seconds / value);
            if (count >= 1) {
                if (id === 'milenios' && count > 1_000_000_000) {
                    return TRANSLATIONS[lang]['crack-infinite'];
                }
                const unitTranslated = TRANSLATIONS[lang].units[id];
                return `${TRANSLATIONS[lang]['crack-prefix']} ${count.toLocaleString()} ${unitTranslated}`;
            }
        }
        return `~ 1 ${TRANSLATIONS[lang].units['segundos']}`;
    }

    getPoolSize(options) {
        let size = 0;
        if (options.uppercase) size += 26;
        if (options.lowercase) size += 26;
        if (options.numbers) size += 10;
        if (options.symbols) {
            size += (options.customSymbols || this.charSets.symbols).length;
        }
        if (options.excludeAmbiguous) {
            const ambiguousCount = '{}[\]()/\\\'"`~,;:.<>'.length;
            size = Math.max(1, size - ambiguousCount);
        }
        return size;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const gen = new PasswordGenerator();
    let currentLang = localStorage.getItem('passgen_lang') || 'es';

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
        installBtn: document.getElementById('installBtn'),
        langEs: document.getElementById('langEs'),
        langEn: document.getElementById('langEn')
    };

    const setLanguage = (lang) => {
        currentLang = lang;
        localStorage.setItem('passgen_lang', lang);
        
        // Update static texts
        document.querySelectorAll('[data-i18n]').forEach(el => {
            const key = el.getAttribute('data-i18n');
            if (TRANSLATIONS[lang][key]) {
                el.textContent = TRANSLATIONS[lang][key];
            }
        });

        // Update placeholders
        document.querySelectorAll('[data-i18n-placeholder]').forEach(el => {
            const key = el.getAttribute('data-i18n-placeholder');
            if (TRANSLATIONS[lang][key]) {
                el.placeholder = TRANSLATIONS[lang][key];
            }
        });

        // Update toggle styles
        elements.langEs.classList.toggle('active', lang === 'es');
        elements.langEn.classList.toggle('active', lang === 'en');

        // Re-calculate dynamic strings if password exists
        if (elements.passwordDisplay.value && !elements.passwordDisplay.value.includes('!')) {
            updateSecurityVisuals(elements.passwordDisplay.value, gen.getPoolSize(getOptions()));
        }
    };

    const updateUIState = () => {
        elements.lengthValue.textContent = elements.lengthRange.value;
        elements.countValue.textContent = elements.countRange.value;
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
        elements.crackTime.textContent = `${TRANSLATIONS[currentLang]['crack-time-label']}${gen.estimateCrackTime(entropy, currentLang)}`;

        let score = 0;
        if (entropy >= 28) score = 1;
        if (entropy >= 50) score = 2;
        if (entropy >= 80) score = 3;
        if (entropy >= 100) score = 4;

        const colors = ['#ef4444', '#f59e0b', '#eab308', '#3b82f6', '#22c55e'];
        const widths = ['20%', '40%', '60%', '80%', '100%'];
        
        elements.strengthBar.style.width = widths[score];
        elements.strengthBar.style.backgroundColor = colors[score];
        elements.strengthText.textContent = `${TRANSLATIONS[currentLang]['strength-label']}${TRANSLATIONS[currentLang][`strength-${score}`]}`;
    };

    const handleGenerate = () => {
        const options = getOptions();
        const length = parseInt(elements.lengthRange.value);
        const count = parseInt(elements.countRange.value);

        if (!options.uppercase && !options.lowercase && !options.numbers && !options.symbols) {
            elements.passwordDisplay.value = currentLang === 'es' ? '¡Selecciona opciones!' : 'Select options!';
            return;
        }

        const passwords = [];
        for (let i = 0; i < count; i++) {
            passwords.push(gen.generate(length, options));
        }

        elements.passwordDisplay.value = passwords[0];
        updateSecurityVisuals(passwords[0], gen.getPoolSize(options));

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
        } catch (err) { console.error('Error al copiar:', err); }
    };

    // Toggle Visibility
    let isVisible = true;
    elements.toggleVisibility.addEventListener('click', () => {
        isVisible = !isVisible;
        elements.passwordDisplay.type = isVisible ? 'text' : 'password';
        const icon = elements.toggleVisibility.querySelector('svg');
        if (isVisible) {
            icon.innerHTML = '<path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z"></path><circle cx="12" cy="12" r="3"></circle>';
        } else {
            icon.innerHTML = '<path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24"></path><line x1="1" y1="1" x2="23" y2="23"></line>';
        }
    });

    // Event Listeners
    elements.langEs.addEventListener('click', () => setLanguage('es'));
    elements.langEn.addEventListener('click', () => setLanguage('en'));
    elements.lengthRange.addEventListener('input', updateUIState);
    elements.countRange.addEventListener('input', updateUIState);
    elements.symbols.addEventListener('change', updateUIState);
    elements.generateBtn.addEventListener('click', handleGenerate);
    elements.copyBtn.addEventListener('click', () => copyToClipboard(elements.passwordDisplay.value));

    // Init
    setLanguage(currentLang);
    updateUIState();
    handleGenerate();
});
