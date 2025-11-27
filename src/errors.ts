export class GoogleWeatherError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "GoogleWeatherError";
  }
}

export class ApiError extends GoogleWeatherError {
  public readonly statusCode: number;
  public readonly status: string;

  constructor(statusCode: number, message: string, status: string) {
    super(message);
    this.name = "ApiError";
    this.statusCode = statusCode;
    this.status = status;
  }
}

export class NetworkError extends GoogleWeatherError {
  constructor(message: string) {
    super(message);
    this.name = "NetworkError";
  }
}

export class ValidationError extends GoogleWeatherError {
  constructor(message: string) {
    super(message);
    this.name = "ValidationError";
  }
}

export class AuthenticationError extends ApiError {
  constructor(message: string) {
    super(401, message, "UNAUTHENTICATED");
    this.name = "AuthenticationError";
  }
}

export class RateLimitError extends ApiError {
  constructor(message: string) {
    super(429, message, "RESOURCE_EXHAUSTED");
    this.name = "RateLimitError";
  }
}

export class NotFoundError extends ApiError {
  constructor(message: string) {
    super(404, message, "NOT_FOUND");
    this.name = "NotFoundError";
  }
}

