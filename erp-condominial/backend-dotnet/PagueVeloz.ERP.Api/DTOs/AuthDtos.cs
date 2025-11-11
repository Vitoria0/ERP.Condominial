namespace PagueVeloz.ERP.Api.DTOs;

public record LoginInput(string Email, string Password);
public record TokenPair(string AccessToken, string RefreshToken);
public record LoginPayload(string AccessToken, string RefreshToken);
public record RefreshInput(string RefreshToken);


