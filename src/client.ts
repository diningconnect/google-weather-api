import {
  GoogleWeatherClientConfig,
  CurrentConditionsRequest,
  CurrentConditionsResponse,
  DailyForecastRequest,
  DailyForecastResponse,
  HourlyForecastRequest,
  HourlyForecastResponse,
  ApiErrorResponse,
} from "./types";
import {
  ApiError,
  NetworkError,
  ValidationError,
  AuthenticationError,
  RateLimitError,
  NotFoundError,
} from "./errors";

const DEFAULT_BASE_URL = "https://weather.googleapis.com";

export class GoogleWeatherClient {
  private readonly apiKey: string;
  private readonly baseUrl: string;

  constructor(config: GoogleWeatherClientConfig) {
    if (!config.apiKey) {
      throw new ValidationError("API key is required");
    }
    this.apiKey = config.apiKey;
    this.baseUrl = config.baseUrl || DEFAULT_BASE_URL;
  }

  private buildUrl(endpoint: string, params: Record<string, string | number | undefined>): string {
    const url = new URL(`${this.baseUrl}${endpoint}`);
    url.searchParams.set("key", this.apiKey);
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined) {
        url.searchParams.set(key, String(value));
      }
    }
    return url.toString();
  }

  private async handleResponse<T>(response: Response): Promise<T> {
    if (!response.ok) {
      let errorData: ApiErrorResponse | undefined;
      try {
        errorData = await response.json();
      } catch {
        throw new ApiError(response.status, response.statusText, "UNKNOWN");
      }

      const message = errorData?.error?.message || response.statusText;
      const status = errorData?.error?.status || "UNKNOWN";

      switch (response.status) {
        case 401:
        case 403:
          throw new AuthenticationError(message);
        case 404:
          throw new NotFoundError(message);
        case 429:
          throw new RateLimitError(message);
        default:
          throw new ApiError(response.status, message, status);
      }
    }
    return response.json();
  }

  private async request<T>(url: string): Promise<T> {
    try {
      const response = await fetch(url);
      return this.handleResponse<T>(response);
    } catch (error) {
      if (error instanceof ApiError) {
        throw error;
      }
      throw new NetworkError(error instanceof Error ? error.message : "Network request failed");
    }
  }

  async getCurrentConditions(params: CurrentConditionsRequest): Promise<CurrentConditionsResponse> {
    if (!params.location || !Number.isFinite(params.location.latitude) || !Number.isFinite(params.location.longitude)) {
      throw new ValidationError("Valid location with latitude and longitude is required");
    }
    const url = this.buildUrl("/v1/currentConditions:lookup", {
      "location.latitude": params.location.latitude,
      "location.longitude": params.location.longitude,
      unitsSystem: params.unitsSystem,
    });
    return this.request<CurrentConditionsResponse>(url);
  }

  async getDailyForecast(params: DailyForecastRequest): Promise<DailyForecastResponse> {
    if (!params.location || !Number.isFinite(params.location.latitude) || !Number.isFinite(params.location.longitude)) {
      throw new ValidationError("Valid location with latitude and longitude is required");
    }
    const url = this.buildUrl("/v1/forecast/days:lookup", {
      "location.latitude": params.location.latitude,
      "location.longitude": params.location.longitude,
      unitsSystem: params.unitsSystem,
      days: params.days,
      pageSize: params.pageSize,
      pageToken: params.pageToken,
    });
    return this.request<DailyForecastResponse>(url);
  }

  async getHourlyForecast(params: HourlyForecastRequest): Promise<HourlyForecastResponse> {
    if (!params.location || !Number.isFinite(params.location.latitude) || !Number.isFinite(params.location.longitude)) {
      throw new ValidationError("Valid location with latitude and longitude is required");
    }
    const url = this.buildUrl("/v1/forecast/hours:lookup", {
      "location.latitude": params.location.latitude,
      "location.longitude": params.location.longitude,
      unitsSystem: params.unitsSystem,
      hours: params.hours,
      pageSize: params.pageSize,
      pageToken: params.pageToken,
    });
    return this.request<HourlyForecastResponse>(url);
  }
}

