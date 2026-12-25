const translationsDirectory = new URL('../../translations/', import.meta.url);
const languageManifestUrl = new URL('languages.json', translationsDirectory);
const languageStorageKey = 'isg-webgl-language';
const dynamicTranslationKeys = [
    'app.title',
    'scene.road',
    'scene.christmas',
    'scene.hamster',
    'fps.initial',
    'fps.counter',
    'settings.languageLoadError'
];
const translatedAttributes = [
    ['data-i18n-aria-label', 'aria-label'],
    ['data-i18n-title', 'title']
];

async function fetchJson(url) {
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`Unable to load ${url.href}: HTTP ${response.status}`);
    }
    return response.json();
}

function validateManifest(manifest) {
    if (
        manifest === null
        || typeof manifest !== 'object'
        || typeof manifest.default !== 'string'
        || !Array.isArray(manifest.languages)
        || manifest.languages.length === 0
    ) {
        throw new TypeError('Invalid translation language manifest');
    }
    const codes = new Set();
    const urlCodes = new Set();
    for (const language of manifest.languages) {
        if (
            language === null
            || typeof language !== 'object'
            || !/^[a-z]{2}(?:-[A-Z]{2})?$/.test(language.code)
            || typeof language.urlCode !== 'string'
            || !/^[a-z]{3}$/.test(language.urlCode)
            || typeof language.name !== 'string'
            || language.name.trim() === ''
            || typeof language.file !== 'string'
            || !/^[A-Za-z0-9_-]+\.lang$/.test(language.file)
            || codes.has(language.code)
            || urlCodes.has(language.urlCode)
        ) {
            throw new TypeError('Invalid or duplicate language entry in translation manifest');
        }
        codes.add(language.code);
        urlCodes.add(language.urlCode);
    }
    if (!codes.has(manifest.default)) {
        throw new TypeError(`Default translation language "${manifest.default}" is not registered`);
    }
}

function getRequiredTranslationKeys() {
    const keys = new Set(dynamicTranslationKeys);
    for (const element of document.querySelectorAll('[data-i18n]')) {
        keys.add(element.getAttribute('data-i18n'));
    }
    for (const [attribute] of translatedAttributes) {
        for (const element of document.querySelectorAll(`[${attribute}]`)) {
            keys.add(element.getAttribute(attribute));
        }
    }
    return keys;
}

function getPlaceholders(value) {
    return [...value.matchAll(/\{([a-zA-Z][a-zA-Z0-9_]*)\}/g)]
        .map(match => match[1])
        .sort();
}

function validateTranslation(translation, language, requiredKeys, referenceStrings) {
    if (
        translation === null
        || typeof translation !== 'object'
        || translation.locale !== language.code
        || translation.languageButton === null
        || typeof translation.languageButton !== 'object'
        || Array.isArray(translation.languageButton)
        || translation.strings === null
        || typeof translation.strings !== 'object'
        || Array.isArray(translation.strings)
    ) {
        throw new TypeError(`Invalid translation file "${language.file}"`);
    }
    const { text, textColor, outlineColor, buttonColor } = translation.languageButton;
    const validColor = value => typeof value === 'string' && /^#[\da-f]{6}$/i.test(value);
    if (
        typeof text !== 'string'
        || Array.from(text.trim()).length !== 3
        || !validColor(textColor)
        || !validColor(outlineColor)
        || !validColor(buttonColor)
    ) {
        throw new TypeError(
            `Translation "${language.file}" must define a 3-character languageButton text and 6-digit hex colors`
        );
    }
    for (const [key, value] of Object.entries(translation.strings)) {
        if (typeof value !== 'string') {
            throw new TypeError(`Translation "${language.file}" has a non-string value for "${key}"`);
        }
    }
    const missingKeys = [...requiredKeys].filter(
        key => typeof translation.strings[key] !== 'string'
    );
    if (missingKeys.length > 0) {
        throw new Error(`Translation "${language.file}" is missing keys: ${missingKeys.join(', ')}`);
    }
    if (referenceStrings !== null) {
        for (const key of requiredKeys) {
            const expected = getPlaceholders(referenceStrings[key]).join(',');
            const actual = getPlaceholders(translation.strings[key]).join(',');
            if (actual !== expected) {
                throw new Error(`Translation "${language.file}" has different placeholders for "${key}"`);
            }
        }
    }
}

async function loadLanguage(language, requiredKeys, referenceStrings = null) {
    const url = new URL(language.file, translationsDirectory);
    const translation = await fetchJson(url);
    validateTranslation(translation, language, requiredKeys, referenceStrings);
    return translation;
}

function readSavedLanguage() {
    try {
        return localStorage.getItem(languageStorageKey);
    } catch (error) {
        console.warn('Unable to read the saved language preference.', error);
        return null;
    }
}

function saveLanguage(languageCode) {
    try {
        localStorage.setItem(languageStorageKey, languageCode);
    } catch (error) {
        console.warn('Unable to save the language preference.', error);
    }
}

function updateLanguageUrl(language) {
    const url = new URL(window.location.href);
    url.searchParams.set('lang', language.urlCode);
    window.history.replaceState(
        window.history.state,
        '',
        `${url.pathname}${url.search}${url.hash}`
    );
}

export async function initializeTranslations(configuredLanguageCode) {
    const manifest = await fetchJson(languageManifestUrl);
    validateManifest(manifest);

    const languageControl = document.getElementById('language-control');
    const languageToggle = document.getElementById('language-toggle');
    const languageMenu = document.getElementById('language-menu');
    const languageStatus = document.getElementById('language-status');
    const languagesByCode = new Map(
        manifest.languages.map(language => [language.code, language])
    );
    for (const language of manifest.languages) {
        const option = document.createElement('button');
        option.type = 'button';
        option.className = 'language-option';
        option.setAttribute('role', 'menuitemradio');
        option.dataset.languageCode = language.code;
        option.textContent = language.name;
        languageMenu.insertBefore(option, languageStatus);
        option.addEventListener('click', () => {
            void chooseLanguage(language);
        });
    }

    const requiredKeys = getRequiredTranslationKeys();
    const defaultLanguage = languagesByCode.get(manifest.default);
    const defaultTranslation = await loadLanguage(defaultLanguage, requiredKeys);
    const savedCode = readSavedLanguage();
    const queryLanguageCode = new URLSearchParams(window.location.search).get('lang');
    const queryLanguage = manifest.languages.find(
        language => language.urlCode === queryLanguageCode
            || language.code === queryLanguageCode
    );
    const configuredLanguage = manifest.languages.find(
        language => language.urlCode === configuredLanguageCode
            || language.code === configuredLanguageCode
    );
    if (queryLanguageCode !== null && queryLanguage === undefined) {
        console.warn(`URL language "${queryLanguageCode}" is not registered; using the saved, configured, or default language.`);
    }
    if (configuredLanguageCode !== undefined && configuredLanguage === undefined) {
        console.warn(`Configured language "${configuredLanguageCode}" is not registered; using the saved or default language.`);
    }
    const selectedLanguage = queryLanguage
        ?? languagesByCode.get(savedCode)
        ?? configuredLanguage
        ?? defaultLanguage;
    let activeLanguage = selectedLanguage;
    let activeTranslation = selectedLanguage.code === defaultLanguage.code
        ? defaultTranslation
        : await loadLanguage(
            selectedLanguage,
            requiredKeys,
            defaultTranslation.strings
        );
    if (queryLanguageCode !== activeLanguage.urlCode) {
        updateLanguageUrl(activeLanguage);
    }

    function translate(key, values = {}) {
        const template = activeTranslation.strings[key];
        if (typeof template !== 'string') {
            throw new Error(`Missing active translation for "${key}"`);
        }
        return template.replace(/\{([a-zA-Z][a-zA-Z0-9_]*)\}/g, (match, name) => {
            if (!Object.hasOwn(values, name)) {
                throw new Error(`No value was provided for translation placeholder "{${name}}"`);
            }
            return String(values[name]);
        });
    }

    function applyActiveTranslation() {
        for (const element of document.querySelectorAll('[data-i18n]')) {
            element.textContent = translate(element.getAttribute('data-i18n'));
        }
        for (const [attribute, targetAttribute] of translatedAttributes) {
            for (const element of document.querySelectorAll(`[${attribute}]`)) {
                element.setAttribute(
                    targetAttribute,
                    translate(element.getAttribute(attribute))
                );
            }
        }
        document.documentElement.lang = activeTranslation.locale;
        document.title = translate('app.title');
        document.getElementById('loading').classList.add('translation-ready');
    }

    function updateLanguageControl() {
        const { text, textColor, outlineColor, buttonColor } =
            activeTranslation.languageButton;
        languageToggle.querySelector('.language-toggle-label').textContent =
            Array.from(text.trim()).slice(0, 3).join('');
        languageToggle.style.setProperty('--language-button-text-color', textColor);
        languageToggle.style.setProperty('--language-button-outline-color', outlineColor);
        languageToggle.style.setProperty('--language-button-color', buttonColor);
        for (const option of languageMenu.querySelectorAll('[data-language-code]')) {
            option.setAttribute(
                'aria-checked',
                String(option.dataset.languageCode === activeLanguage.code)
            );
        }
    }

    function closeLanguageMenu(returnFocus = false) {
        languageMenu.hidden = true;
        languageToggle.setAttribute('aria-expanded', 'false');
        languageStatus.hidden = true;
        if (returnFocus) languageToggle.focus();
    }

    async function chooseLanguage(nextLanguage) {
        if (nextLanguage.code === activeLanguage.code) {
            closeLanguageMenu();
            return;
        }
        languageStatus.hidden = true;
        try {
            const nextTranslation = await loadLanguage(
                nextLanguage,
                requiredKeys,
                defaultTranslation.strings
            );
            activeLanguage = nextLanguage;
            activeTranslation = nextTranslation;
            applyActiveTranslation();
            updateLanguageControl();
            saveLanguage(activeLanguage.code);
            updateLanguageUrl(activeLanguage);
            closeLanguageMenu();
            window.dispatchEvent(new Event('translationchange'));
        } catch (error) {
            console.error(`Unable to apply translation "${nextLanguage.file}".`, error);
            languageStatus.textContent = translate('settings.languageLoadError');
            languageStatus.hidden = false;
        }
    }

    function toggleLanguageMenu() {
        languageMenu.hidden = !languageMenu.hidden;
        languageToggle.setAttribute('aria-expanded', String(!languageMenu.hidden));
        if (!languageMenu.hidden) {
            languageStatus.hidden = true;
            languageMenu.querySelector('[data-language-code]')?.focus();
        }
    }

    languageToggle.addEventListener('click', toggleLanguageMenu);
    document.addEventListener('click', event => {
        if (!languageControl.contains(event.target)) closeLanguageMenu();
    });
    document.addEventListener('keydown', event => {
        if (event.key === 'Escape' && !languageMenu.hidden) closeLanguageMenu(true);
    });

    applyActiveTranslation();
    updateLanguageControl();

    if (savedCode !== null && !languagesByCode.has(savedCode)) {
        console.warn(`Saved language "${savedCode}" is no longer registered; using the default.`);
        saveLanguage(defaultLanguage.code);
    }

    return { translate };
}
