using System.Security.Claims;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Http;
using Microsoft.EntityFrameworkCore;
using PagueVeloz.ERP.Api.Data;
using PagueVeloz.ERP.Api.Models;

namespace PagueVeloz.ERP.Api.GraphQL;

public class Query
{
    [Authorize]
    public async Task<User?> Me([Service] ErpDbContext db, ClaimsPrincipal claims)
    {
        var sub = claims.FindFirstValue(ClaimTypes.NameIdentifier);
        if (sub is null) return null;
        var id = Guid.Parse(sub);
        return await db.Users.FirstOrDefaultAsync(u => u.Id == id);
    }

    [Authorize]
    public IQueryable<Unit> Units([Service] ErpDbContext db) => db.Units.AsNoTracking();

    [Authorize]
    public IQueryable<Contract> Contracts([Service] ErpDbContext db) => db.Contracts.AsNoTracking().Include(c => c.Installments);
}


