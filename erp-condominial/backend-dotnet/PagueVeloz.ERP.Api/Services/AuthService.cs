using BCrypt.Net;
using Microsoft.EntityFrameworkCore;
using PagueVeloz.ERP.Api.Data;
using PagueVeloz.ERP.Api.Models;

namespace PagueVeloz.ERP.Api.Services;

public class AuthService
{
    private readonly ErpDbContext _db;

    public AuthService(ErpDbContext db)
    {
        _db = db;
    }

    public async Task<User?> ValidateUserAsync(string email, string password, CancellationToken ct = default)
    {
        var user = await _db.Users.FirstOrDefaultAsync(u => u.Email == email, ct);
        if (user is null) return null;
        return BCrypt.Net.BCrypt.Verify(password, user.PasswordHash) ? user : null;
    }

    public async Task<User> EnsureSeedAdminAsync(CancellationToken ct = default)
    {
        if (!await _db.Users.AnyAsync(ct))
        {
            var admin = new User
            {
                Id = Guid.NewGuid(),
                Name = "Admin",
                Email = "admin@erp.local",
                PasswordHash = BCrypt.Net.BCrypt.HashPassword("admin123"),
                Role = UserRole.Admin
            };
            _db.Users.Add(admin);
            await _db.SaveChangesAsync(ct);
            return admin;
        }
        return await _db.Users.OrderBy(u => u.Email).FirstAsync(ct);
    }
}


