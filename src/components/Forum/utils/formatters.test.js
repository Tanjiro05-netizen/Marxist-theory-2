import { formatDate, formatRelativeTime } from './formatters'

/* Every shape `new Date()` refuses. `undefined` is the one that took the feed
   down: a card reached for a timestamp that was not there. */
const UNREADABLE = [undefined, '', 'not a date', '2026-13-45', [], {}]

describe('date formatters given an unreadable timestamp', () => {
    test.each(UNREADABLE)('%p formats as an empty string instead of throwing', (value) => {
        expect(() => formatDate(value)).not.toThrow()
        expect(() => formatRelativeTime(value)).not.toThrow()
        expect(formatDate(value)).toBe('')
        expect(formatDate(value, false)).toBe('')
        expect(formatRelativeTime(value)).toBe('')
    })

    test('a readable timestamp still formats', () => {
        expect(formatDate('2026-07-19T23:02:05.839293+00:00', false)).toMatch(/2026/)
        expect(formatRelativeTime('2026-07-19T23:02:05.839293+00:00')).toMatch(/2026/)
        expect(formatRelativeTime(new Date().toISOString())).not.toBe('')
    })
})
