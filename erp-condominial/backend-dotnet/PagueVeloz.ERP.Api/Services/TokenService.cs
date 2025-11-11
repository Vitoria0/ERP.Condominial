using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using PagueVeloz.ERP.Api.Data;
using PagueVeloz.ERP.Api.Models;

namespace PagueVeloz.ERP.Api.Services;

public class TokenService
{
    private readonly IConfiguration _config;
    private readonly ErpDbContext _db;

    public TokenService(IConfiguration config, ErpDbContext db)
    {
        _config = config;
        _db = db;
    }

    public async Task<(string access, string refresh)> GenerateTokensAsync(User user, CancellationToken ct = default)
    {
        var access = GenerateAccessToken(user);
        var refresh = await GenerateRefreshTokenAsync(user, ct);
        return (access, refresh);
    }

    private string GenerateAccessToken(User user)
    {
        var jwtSection = _config.GetSection("Jwt");
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(jwtSection["Key"]!));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var expiresMinutes = int.Parse(jwtSection["AccessTokenMinutes"] ?? "30");

        var token = new JwtSecurityToken(
            issuer: jwtSection["Issuer"],
            audience: jwtSection["Audience"],
            claims: new[]
            {
                new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
                new Claim(ClaimTypes.NameIdentifier, user.Id.ToString()),
                new Claim(ClaimTypes.Name, user.Name),
                new Claim(ClaimTypes.Email, user.Email),
                new Claim(ClaimTypes.Role, user.Role.ToString())
            },
            expires: DateTime.UtcNow.AddMinutes(expiresMinutes),
            signingCredentials: creds
        );

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    private async Task<string> GenerateRefreshTokenAsync(User user, CancellationToken ct)
    {
        var token = Convert.ToBase64String(Guid.NewGuid().ToByteArray()) + "." + Guid.NewGuid().ToString("N");
        var days = int.Parse(_config["Jwt:RefreshTokenDays"] ?? "14");
        var entity = new RefreshToken
        {
            Id = Guid.NewGuid(),
            UserId = user.Id,
            Token = token,
            ExpiresAt = DateTime.UtcNow.AddDays(days),
            Revoked = false
        };
        _db.RefreshTokens.Add(entity);
        await _db.SaveChangesAsync(ct);
        return token;
    }

    public async Task<(bool ok, User? user)> ValidateRefreshTokenAsync(string refreshToken, CancellationToken ct)
    {
        var rt = await _db.RefreshTokens
            .AsNoTracking()
            .FirstOrDefaultAsync(r => r.Token == refreshToken && !r.Revoked, ct);
        if (rt is null || rt.ExpiresAt <= DateTime.UtcNow) return (false, null);
        var user = await _db.Users.FindAsync(new object?[] { rt.UserId }, ct);
        return user is null ? (false, null) : (true, user);
    }
}


