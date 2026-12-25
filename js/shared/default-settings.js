const settingsUrl = new URL('../../default_settings.cfg', import.meta.url);
const allowedValues = {
    demo: new Set(['01', '02', '03', '04']),
    lighting: new Set(['low', 'medium', 'high']),
    detail: new Set(['low', 'medium', 'high', 'insane']),
    speed: new Set(['1', '2', '4']),
    fov: new Set(['30', '45', '60', '90']),
    fps: new Set(['15', '30', '60'])
};
const requiredKeys = [...Object.keys(allowedValues), 'language'];

export async function loadDefaultSettings() {
    const response = await fetch(settingsUrl);
    if (!response.ok) {
        throw new Error(`Unable to load ${settingsUrl.href}: HTTP ${response.status}`);
    }

    const values = {};
    const lines = (await response.text()).split(/\r?\n/);
    for (const [index, rawLine] of lines.entries()) {
        const line = rawLine.trim();
        if (line === '' || line.startsWith('#')) continue;
        const separator = line.indexOf('=');
        if (separator <= 0) {
            throw new SyntaxError(`Invalid default_settings.cfg entry on line ${index + 1}`);
        }
        const key = line.slice(0, separator).trim();
        const value = line.slice(separator + 1).trim();
        if (!requiredKeys.includes(key)) {
            throw new TypeError(`Unknown default_settings.cfg setting "${key}" on line ${index + 1}`);
        }
        if (Object.hasOwn(values, key)) {
            throw new TypeError(`Duplicate default_settings.cfg setting "${key}"`);
        }
        if (value === '') {
            throw new TypeError(`Empty default_settings.cfg setting "${key}"`);
        }
        values[key] = value;
    }

    for (const key of requiredKeys) {
        if (!Object.hasOwn(values, key)) {
            throw new TypeError(`Missing default_settings.cfg setting "${key}"`);
        }
        const allowed = allowedValues[key];
        if (allowed instanceof Set && !allowed.has(values[key])) {
            throw new RangeError(`Unsupported default_settings.cfg value for "${key}": ${values[key]}`);
        }
    }
    if (!/^[a-z]{3}$/.test(values.language)) {
        throw new TypeError('default_settings.cfg language must be a three-letter language URL code');
    }

    return Object.freeze(values);
}
