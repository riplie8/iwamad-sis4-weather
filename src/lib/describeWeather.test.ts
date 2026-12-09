import { describe, expect, it } from 'vitest';
import { describeWeather } from './describeWeather';

describe('describeWeather', () => {
  it.each([
    ['Clear', [0]],
    ['Partly cloudy', [1, 2]],
    ['Cloudy', [3]],
    ['Fog', [45, 48]],
    ['Drizzle', [51, 54, 57]],
    ['Rain', [61, 67, 80, 82]],
    ['Snow', [71, 77, 85, 86]],
    ['Thunderstorm', [95, 97, 99]],
    ['Unknown', [-1, 4, 46, 58, 68, 78, 83, 87, 94, 100, 51.5]],
  ] as const)('returns %s for the corresponding codes', (label, codes) => {
    for (const code of codes) expect(describeWeather(code)).toBe(label);
  });
});
