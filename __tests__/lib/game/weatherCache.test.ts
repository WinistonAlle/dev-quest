import { isCacheFresh, WEATHER_CACHE_TTL_MS } from '@/lib/hooks/useWeather';

describe('isCacheFresh', () => {
  it('fresco dentro do TTL', () => {
    expect(isCacheFresh(Date.now() - 1000, Date.now())).toBe(true);
  });
  it('expira após o TTL', () => {
    expect(isCacheFresh(Date.now() - WEATHER_CACHE_TTL_MS - 1, Date.now())).toBe(false);
  });
});
