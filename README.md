# @diningconnect/google-weather-api

[![npm version](https://img.shields.io/npm/v/@diningconnect/google-weather-api.svg)](https://www.npmjs.com/package/@diningconnect/google-weather-api)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.5-blue.svg)](https://www.typescriptlang.org/)
[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D18-green.svg)](https://nodejs.org/)
[![Build Status](https://img.shields.io/github/actions/workflow/status/diningconnect/google-weather-api/ci.yml?branch=main)](https://github.com/diningconnect/google-weather-api/actions)
[![Code Coverage](https://img.shields.io/codecov/c/github/diningconnect/google-weather-api)](https://codecov.io/gh/diningconnect/google-weather-api)

A fully typed TypeScript client for the [Google Weather API](https://developers.google.com/maps/documentation/weather).

## Features

- 🔒 **Type-safe** - Comprehensive TypeScript interfaces for all API requests and responses
- 🌡️ **Current conditions** - Get real-time weather data for any location
- 📅 **Daily forecasts** - Up to 10 days of daily weather forecasts
- ⏰ **Hourly forecasts** - Up to 240 hours of hourly weather forecasts
- ⚠️ **Error handling** - Custom error classes for different error scenarios
- 📦 **Zero dependencies** - Uses native `fetch` API

## Installation

```bash
npm install @diningconnect/google-weather-api
```

## Quick Start

```typescript
import { GoogleWeatherClient, UnitsSystem } from "@diningconnect/google-weather-api";

const client = new GoogleWeatherClient({
  apiKey: "YOUR_GOOGLE_WEATHER_API_KEY",
});

// Get current weather conditions
const current = await client.getCurrentConditions({
  location: { latitude: 40.7128, longitude: -74.006 },
  unitsSystem: UnitsSystem.METRIC,
});

console.log(`Temperature: ${current.temperature.degrees}°C`);
console.log(`Condition: ${current.weatherCondition.description.text}`);

// Get daily forecast
const daily = await client.getDailyForecast({
  location: { latitude: 40.7128, longitude: -74.006 },
  unitsSystem: UnitsSystem.IMPERIAL,
  days: 5,
});

// Get hourly forecast
const hourly = await client.getHourlyForecast({
  location: { latitude: 40.7128, longitude: -74.006 },
  hours: 24,
});
```

## API Reference

### GoogleWeatherClient

#### Constructor

```typescript
new GoogleWeatherClient({ apiKey: string, baseUrl?: string })
```

#### Methods

| Method | Description |
|--------|-------------|
| `getCurrentConditions(params)` | Get current weather conditions |
| `getDailyForecast(params)` | Get daily weather forecast (up to 10 days) |
| `getHourlyForecast(params)` | Get hourly weather forecast (up to 240 hours) |

### Enums

- `UnitsSystem` - `METRIC` or `IMPERIAL`
- `WeatherConditionType` - Weather condition types (CLEAR, CLOUDY, RAIN, etc.)
- `CardinalDirection` - Wind directions (NORTH, SOUTH, EAST, WEST, etc.)
- `TemperatureUnit` - `CELSIUS` or `FAHRENHEIT`
- `SpeedUnit` - `KILOMETERS_PER_HOUR` or `MILES_PER_HOUR`
- `DistanceUnit` - `KILOMETERS` or `MILES`
- `PrecipitationType` - `RAIN`, `SNOW`, `SLEET`, etc.
- `MoonPhase` - Moon phases (NEW_MOON, FULL_MOON, etc.)

### Error Handling

```typescript
import {
  GoogleWeatherError,
  AuthenticationError,
  RateLimitError,
  NotFoundError,
  ValidationError,
  NetworkError,
} from "@diningconnect/google-weather-api";

try {
  const result = await client.getCurrentConditions({ ... });
} catch (error) {
  if (error instanceof AuthenticationError) {
    console.error("Invalid API key");
  } else if (error instanceof RateLimitError) {
    console.error("Rate limit exceeded");
  } else if (error instanceof ValidationError) {
    console.error("Invalid parameters");
  }
}
```

## Requirements

- Node.js >= 18 (for native `fetch` support)
- Google Weather API key ([Get one here](https://console.cloud.google.com/))

## Contributing

Please read our [Code of Conduct](CODE_OF_CONDUCT.md) before contributing.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

