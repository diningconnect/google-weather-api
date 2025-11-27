import { describe, it, expect, beforeAll } from "vitest";
import { GoogleWeatherClient } from "./client";
import {
  WeatherConditionType,
  CardinalDirection,
  TemperatureUnit,
  DistanceUnit,
  SpeedUnit,
  PrecipitationType,
  MoonPhase,
  UnitsSystem,
} from "./enums";

const API_KEY = process.env.GOOGLE_WEATHER_API_KEY;

describe("GoogleWeatherClient Integration Tests", () => {
  let client: GoogleWeatherClient;

  beforeAll(() => {
    if (!API_KEY) {
      throw new Error("GOOGLE_WEATHER_API_KEY environment variable is required");
    }
    client = new GoogleWeatherClient({ apiKey: API_KEY });
  });

  describe("getCurrentConditions", () => {
    it("should return real current conditions data with correct structure", async () => {
      const result = await client.getCurrentConditions({
        location: { latitude: 40.7128, longitude: -74.006 },
        unitsSystem: UnitsSystem.METRIC,
      });

      expect(result).toHaveProperty("currentTime");
      expect(typeof result.currentTime).toBe("string");

      expect(result).toHaveProperty("timeZone");
      expect(result.timeZone).toHaveProperty("id");
      expect(typeof result.timeZone.id).toBe("string");

      expect(result).toHaveProperty("isDaytime");
      expect(typeof result.isDaytime).toBe("boolean");

      expect(result).toHaveProperty("weatherCondition");
      expect(result.weatherCondition).toHaveProperty("type");
      expect(result.weatherCondition).toHaveProperty("description");
      expect(result.weatherCondition.description).toHaveProperty("text");
      expect(result.weatherCondition).toHaveProperty("iconBaseUri");
      expect(Object.values(WeatherConditionType)).toContain(result.weatherCondition.type);

      expect(result).toHaveProperty("temperature");
      expect(typeof result.temperature.degrees).toBe("number");
      expect(Object.values(TemperatureUnit)).toContain(result.temperature.unit);

      expect(result).toHaveProperty("feelsLikeTemperature");
      expect(typeof result.feelsLikeTemperature.degrees).toBe("number");

      expect(result).toHaveProperty("relativeHumidity");
      expect(typeof result.relativeHumidity).toBe("number");
      expect(result.relativeHumidity).toBeGreaterThanOrEqual(0);
      expect(result.relativeHumidity).toBeLessThanOrEqual(100);

      expect(result).toHaveProperty("wind");
      expect(result.wind.direction).toHaveProperty("cardinal");
      expect(Object.values(CardinalDirection)).toContain(result.wind.direction.cardinal);
      expect(typeof result.wind.speed.value).toBe("number");
      expect(Object.values(SpeedUnit)).toContain(result.wind.speed.unit);

      expect(result).toHaveProperty("visibility");
      expect(typeof result.visibility.distance).toBe("number");
      expect(Object.values(DistanceUnit)).toContain(result.visibility.unit);

      expect(result).toHaveProperty("cloudCover");
      expect(typeof result.cloudCover).toBe("number");

      expect(result).toHaveProperty("uvIndex");
      expect(typeof result.uvIndex).toBe("number");

      expect(result).toHaveProperty("precipitation");
      expect(result.precipitation).toHaveProperty("probability");
      expect(typeof result.precipitation.probability.percent).toBe("number");
      expect(Object.values(PrecipitationType)).toContain(result.precipitation.probability.type);
    });
  });

  describe("getDailyForecast", () => {
    it("should return real daily forecast data with correct structure", async () => {
      const result = await client.getDailyForecast({
        location: { latitude: 40.7128, longitude: -74.006 },
        unitsSystem: UnitsSystem.METRIC,
        days: 3,
      });

      expect(result).toHaveProperty("timeZone");
      expect(result.timeZone).toHaveProperty("id");
      expect(typeof result.timeZone.id).toBe("string");

      expect(result).toHaveProperty("forecastDays");
      expect(Array.isArray(result.forecastDays)).toBe(true);
      expect(result.forecastDays.length).toBeGreaterThan(0);

      const day = result.forecastDays[0];
      expect(day).toHaveProperty("displayDate");
      expect(typeof day.displayDate.year).toBe("number");
      expect(typeof day.displayDate.month).toBe("number");
      expect(typeof day.displayDate.day).toBe("number");

      expect(day).toHaveProperty("maxTemperature");
      expect(typeof day.maxTemperature.degrees).toBe("number");
      expect(Object.values(TemperatureUnit)).toContain(day.maxTemperature.unit);

      expect(day).toHaveProperty("minTemperature");
      expect(typeof day.minTemperature.degrees).toBe("number");

      expect(day).toHaveProperty("daytimeForecast");
      expect(day.daytimeForecast).toHaveProperty("weatherCondition");
      expect(Object.values(WeatherConditionType)).toContain(day.daytimeForecast.weatherCondition.type);

      expect(day).toHaveProperty("nighttimeForecast");
      expect(day.nighttimeForecast).toHaveProperty("weatherCondition");

      expect(day).toHaveProperty("sunEvents");
      expect(day.sunEvents).toHaveProperty("sunriseTime");
      expect(day.sunEvents).toHaveProperty("sunsetTime");

      expect(day).toHaveProperty("moonEvents");
      expect(day.moonEvents).toHaveProperty("moonPhase");
      expect(Object.values(MoonPhase)).toContain(day.moonEvents.moonPhase);
    });
  });

  describe("getHourlyForecast", () => {
    it("should return real hourly forecast data with correct structure", async () => {
      const result = await client.getHourlyForecast({
        location: { latitude: 40.7128, longitude: -74.006 },
        unitsSystem: UnitsSystem.METRIC,
        hours: 12,
      });

      expect(result).toHaveProperty("timeZone");
      expect(result.timeZone).toHaveProperty("id");
      expect(typeof result.timeZone.id).toBe("string");

      expect(result).toHaveProperty("forecastHours");
      expect(Array.isArray(result.forecastHours)).toBe(true);
      expect(result.forecastHours.length).toBeGreaterThan(0);

      const hour = result.forecastHours[0];
      expect(hour).toHaveProperty("interval");
      expect(hour.interval).toHaveProperty("startTime");
      expect(hour.interval).toHaveProperty("endTime");

      expect(hour).toHaveProperty("isDaytime");
      expect(typeof hour.isDaytime).toBe("boolean");

      expect(hour).toHaveProperty("weatherCondition");
      expect(Object.values(WeatherConditionType)).toContain(hour.weatherCondition.type);

      expect(hour).toHaveProperty("temperature");
      expect(typeof hour.temperature.degrees).toBe("number");
      expect(Object.values(TemperatureUnit)).toContain(hour.temperature.unit);

      expect(hour).toHaveProperty("relativeHumidity");
      expect(typeof hour.relativeHumidity).toBe("number");

      expect(hour).toHaveProperty("wind");
      expect(Object.values(CardinalDirection)).toContain(hour.wind.direction.cardinal);
      expect(Object.values(SpeedUnit)).toContain(hour.wind.speed.unit);

      expect(hour).toHaveProperty("precipitation");
      expect(Object.values(PrecipitationType)).toContain(hour.precipitation.probability.type);

      expect(hour).toHaveProperty("visibility");
      expect(Object.values(DistanceUnit)).toContain(hour.visibility.unit);

      expect(hour).toHaveProperty("cloudCover");
      expect(typeof hour.cloudCover).toBe("number");
    });
  });
});

