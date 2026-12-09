export type City = {
  name: string;
  latitude: number;
  longitude: number;
};

export type CurrentWeather = {
  temperature: number;
  humidity: number;
  weatherCode: number;
};

export async function searchCity(name: string, signal?: AbortSignal): Promise<City> {
  const url = 'https://geocoding-api.open-meteo.com/v1/search';
  const response = await fetch(url + '?count=1&name=' + encodeURIComponent(name.trim()), { signal });
  if (!response.ok) throw new Error('Could not search for city');

  const { results } = await response.json();
  if (results === undefined || (Array.isArray(results) && results.length === 0)) {
    throw new Error('City not found');
  }

  const city = results?.[0];
  if (typeof city?.name !== 'string' || !Number.isFinite(city.latitude) || !Number.isFinite(city.longitude)) {
    throw new Error('Invalid city data');
  }
  return { name: city.name, latitude: city.latitude, longitude: city.longitude };
}

export async function getCurrentWeather(
  latitude: number,
  longitude: number,
  signal?: AbortSignal,
): Promise<CurrentWeather> {
  const url = 'https://api.open-meteo.com/v1/forecast';
  const fields = 'temperature_2m,relative_humidity_2m,weather_code';
  const response = await fetch(
    `${url}?latitude=${latitude}&longitude=${longitude}&current=${fields}&temperature_unit=celsius`,
    { signal },
  );
  if (!response.ok) throw new Error('Could not load current weather');

  const { current } = await response.json();
  if (!Number.isFinite(current?.temperature_2m) ||
      !Number.isFinite(current?.relative_humidity_2m) ||
      !Number.isInteger(current?.weather_code)) {
    throw new Error('Invalid current weather data');
  }

  return {
    temperature: current.temperature_2m,
    humidity: current.relative_humidity_2m,
    weatherCode: current.weather_code,
  };
}
