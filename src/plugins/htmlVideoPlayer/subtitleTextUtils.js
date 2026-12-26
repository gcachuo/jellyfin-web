const clampByte = value => {
    const num = parseInt(value, 10);
    if (Number.isNaN(num)) return 0;
    return Math.min(255, Math.max(0, num));
};

const toHexByte = value => clampByte(value).toString(16).padStart(2, '0');

export function sanitizeLegacyFontColorTags(text) {
    return text.replace(/<font\b[^>]*>/gi, tag => (
        tag.replace(
            /\bcolor=(["']?)rgba?\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)(?:\s*,\s*[\d.]+)?\s*\)\1/gi,
            (_match, _quote, r, g, b) => `color="#${toHexByte(r)}${toHexByte(g)}${toHexByte(b)}"`
        )
    ));
}

export function normalizeTrackEventText(text, useHtml) {
    let result = text
        .replace(/\\N/gi, '\n') // Correct newline characters
        .replace(/\r/gi, '') // Remove carriage return characters
        .replace(/{\\.*?}/gi, ''); // Remove ass/ssa tags

    if (useHtml) {
        result = sanitizeLegacyFontColorTags(result);
    } else {
        result = result.replace(/<\/?font\b[^>]*>/gi, '');
    }

    // Force LTR as the default direction
    result = result.split('\n').map(val => `\u200E${val}`).join('\n');
    return useHtml ? result.replace(/\n/gi, '<br>') : result;
}
