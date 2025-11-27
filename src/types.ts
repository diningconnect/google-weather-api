import {
  UnitsSystem,
  WeatherConditionType,
  CardinalDirection,
  TemperatureUnit,
  DistanceUnit,
  SpeedUnit,
  PrecipitationType,
  MoonPhase,
} from "./enums";

export interface Location {
  latitude: number;
  longitude: number;
}

export interface BaseRequestParams {
  location: Location;
  unitsSystem?: UnitsSystem;
}

export interface CurrentConditionsRequest extends BaseRequestParams {}

export interface DailyForecastRequest extends BaseRequestParams {
  days?: number;
  pageSize?: number;
  pageToken?: string;
}

export interface HourlyForecastRequest extends BaseRequestParams {
  hours?: number;
  pageSize?: number;
  pageToken?: string;
}

export interface Temperature {
  degrees: number;
  unit: TemperatureUnit;
}

export interface Speed {
  value: number;
  unit: SpeedUnit;
}

export interface Visibility {
  distance: number;
  unit: DistanceUnit;
}

export interface Quantity {
  quantity: number;
  unit: DistanceUnit;
}

export interface WindDirection {
  degrees: number;
  cardinal: CardinalDirection;
}

export interface Wind {
  direction: WindDirection;
  speed: Speed;
  gust?: Speed;
}

export interface PrecipitationProbability {
  percent: number;
  type: PrecipitationType;
}

export interface Precipitation {
  probability: PrecipitationProbability;
  qpf: Quantity;
  snowQpf: Quantity;
}

export interface LocalizedText {
  text: string;
  languageCode: string;
}

export interface WeatherCondition {
  iconBaseUri: string;
  description: LocalizedText;
  type: WeatherConditionType;
}

export interface TimeZone {
  id: string;
}

export interface CurrentConditionsHistory {
  temperatureChange: Temperature;
  maxTemperature: Temperature;
  minTemperature: Temperature;
  snowQpf: Quantity;
  qpf: Quantity;
}

export interface CurrentConditionsResponse {
  currentTime: string;
  timeZone: TimeZone;
  isDaytime: boolean;
  weatherCondition: WeatherCondition;
  temperature: Temperature;
  feelsLikeTemperature: Temperature;
  dewPoint: Temperature;
  heatIndex?: Temperature;
  windChill?: Temperature;
  relativeHumidity: number;
  uvIndex: number;
  precipitation: Precipitation;
  thunderstormProbability: number;
  airPressure: { meanSeaLevelMillibars: number };
  wind: Wind;
  visibility: Visibility;
  cloudCover: number;
  currentConditionsHistory?: CurrentConditionsHistory;
}

export interface Interval {
  startTime: string;
  endTime: string;
}

export interface DisplayDate {
  year: number;
  month: number;
  day: number;
}

export interface IceThickness {
  thickness: number;
  unit: DistanceUnit;
}

export interface DaytimeForecast {
  interval: Interval;
  weatherCondition: WeatherCondition;
  relativeHumidity: number;
  uvIndex: number;
  precipitation: Precipitation;
  thunderstormProbability: number;
  wind: Wind;
  cloudCover: number;
  iceThickness: IceThickness;
}

export interface NighttimeForecast {
  interval: Interval;
  weatherCondition: WeatherCondition;
  relativeHumidity: number;
  uvIndex: number;
  precipitation: Precipitation;
  thunderstormProbability: number;
  wind: Wind;
  cloudCover: number;
  iceThickness: IceThickness;
}

export interface SunEvents {
  sunriseTime: string;
  sunsetTime: string;
}

export interface MoonEvents {
  moonPhase: MoonPhase;
  moonriseTimes?: string[];
  moonsetTimes?: string[];
}

export interface DailyForecastDay {
  interval: Interval;
  displayDate: DisplayDate;
  daytimeForecast: DaytimeForecast;
  nighttimeForecast: NighttimeForecast;
  maxTemperature: Temperature;
  minTemperature: Temperature;
  feelsLikeMaxTemperature: Temperature;
  feelsLikeMinTemperature: Temperature;
  sunEvents: SunEvents;
  moonEvents: MoonEvents;
  maxHeatIndex: Temperature;
}

export interface DailyForecastResponse {
  timeZone: TimeZone;
  forecastDays: DailyForecastDay[];
  nextPageToken?: string;
}

export interface DisplayDateTime {
  year: number;
  month: number;
  day: number;
  hours: number;
  minutes: number;
  seconds: number;
  nanos: number;
  utcOffset: string;
}

export interface HourlyForecastHour {
  interval: Interval;
  displayDateTime: DisplayDateTime;
  isDaytime: boolean;
  weatherCondition: WeatherCondition;
  temperature: Temperature;
  feelsLikeTemperature: Temperature;
  dewPoint: Temperature;
  heatIndex?: Temperature;
  windChill?: Temperature;
  wetBulbTemperature?: Temperature;
  relativeHumidity: number;
  uvIndex: number;
  precipitation: Precipitation;
  thunderstormProbability: number;
  airPressure: { meanSeaLevelMillibars: number };
  wind: Wind;
  visibility: Visibility;
  cloudCover: number;
  iceThickness: IceThickness;
}

export interface HourlyForecastResponse {
  timeZone: TimeZone;
  forecastHours: HourlyForecastHour[];
  nextPageToken?: string;
}

export interface GoogleWeatherClientConfig {
  apiKey: string;
  baseUrl?: string;
}

export interface ApiErrorResponse {
  error: {
    code: number;
    message: string;
    status: string;
  };
}
