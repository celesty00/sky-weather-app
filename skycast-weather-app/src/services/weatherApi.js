const CITIES = {
  Kathmandu: { latitude: 27.7172, longitude: 85.3240 },
  London: { latitude: 51.5072, longitude: -0.1276 },
  "New York": { latitude: 40.7128, longitude: -74.0060 },
  Tokyo: { latitude: 35.6762, longitude: 139.6503 },
  Sydney: { latitude: -33.8688, longitude: 151.2093 },
  Dubai: { latitude: 25.2048, longitude: 55.2708 }
};

export const CITY_NAMES = Object.keys(CITIES);

export async function getCurrentWeather(city) {
  const coordinates = CITIES[city];
  if (!coordinates) throw new Error("Please choose a city from the list.");

  const params = new URLSearchParams({
    latitude: String(coordinates.latitude),
    longitude: String(coordinates.longitude),
    current: "temperature_2m,relative_humidity_2m,apparent_temperature,is_day,precipitation,weather_code,wind_speed_10m",
    timezone: "auto"
  });

  const response = await fetch(`https://api.open-meteo.com/v1/forecast?${params}`);
  if (!response.ok) {
    throw new Error("Weather service is unavailable. Please try again.");
  }

  const data = await response.json();
  if (!data.current) throw new Error("Weather information was not returned.");
  return data;
}

export function describeWeather(code) {
  if (code === 0) return "Clear sky";
  if ([1, 2].includes(code)) return "Mainly clear";
  if (code === 3) return "Overcast";
  if ([45, 48].includes(code)) return "Fog";
  if ([51, 53, 55, 56, 57].includes(code)) return "Drizzle";
  if ([61, 63, 65, 66, 67, 80, 81, 82].includes(code)) return "Rain";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "Snow";
  if ([95, 96, 99].includes(code)) return "Thunderstorm";
  return "Current conditions";
}

export function weatherIcon(code, isDay) {
  if ([95, 96, 99].includes(code)) return "⛈️";
  if ([71, 73, 75, 77, 85, 86].includes(code)) return "❄️";
  if ([61, 63, 65, 66, 67, 80, 81, 82, 51, 53, 55, 56, 57].includes(code)) return "🌧️";
  if ([45, 48].includes(code)) return "🌫️";
  if (code === 3) return "☁️";
  if ([1, 2].includes(code)) return "🌤️";
  return isDay ? "☀️" : "🌙";
}