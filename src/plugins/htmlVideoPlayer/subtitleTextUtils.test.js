import { describe, expect, it } from 'vitest';

import { normalizeTrackEventText } from './subtitleTextUtils';

describe('normalizeTrackEventText', () => {
    it('converts rgba(255,255,255,255) in <font> tags to hex when useHtml is true', () => {
        const input = '<font face="proportionalSansSerif" color="rgba(255,255,255,255)">[CLICKING]</font>';
        expect(normalizeTrackEventText(input, true)).toBe(
            '\u200E<font face="proportionalSansSerif" color="#ffffff">[CLICKING]</font>'
        );
    });

    it('converts spaced rgba and rgb values to lowercase hex', () => {
        const input = '<font color="rgba(255, 255, 0, 255)">Hello</font> <font color="rgb(10, 20, 30)">World</font>';
        expect(normalizeTrackEventText(input, true)).toBe(
            '\u200E<font color="#ffff00">Hello</font> <font color="#0a141e">World</font>'
        );
    });

    it('preserves existing hex and named colors', () => {
        const input = '<font color="#ffcc00">One</font> <font color="yellow">Two</font>';
        expect(normalizeTrackEventText(input, true)).toBe(
            '\u200E<font color="#ffcc00">One</font> <font color="yellow">Two</font>'
        );
    });

    it('strips <font> and </font> tags when useHtml is false', () => {
        const input = '<font face="proportionalSansSerif" color="rgba(255,255,255,255)">[CLICKING]</font>';
        expect(normalizeTrackEventText(input, false)).toBe('\u200E[CLICKING]');
    });

    it('preserves newline, carriage return, ASS tag stripping, and LTR mark behavior', () => {
        const input = '{\\an8}Line 1\r\\NLine 2';
        expect(normalizeTrackEventText(input, true)).toBe('\u200ELine 1<br>\u200ELine 2');
        expect(normalizeTrackEventText(input, false)).toBe('\u200ELine 1\n\u200ELine 2');
    });
});
