using System;
using System.Threading.Tasks;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using PagueVeloz.ERP.Api.Data;
using PagueVeloz.ERP.Api.Services;
using Xunit;

namespace PagueVeloz.ERP.Tests;

public class AuthTests
{
    [Fact]
    public async Task Should_seed_admin_and_login()
    {
        var options = new DbContextOptionsBuilder<ErpDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString()).Options;
        await using var db = new ErpDbContext(options);
        var auth = new AuthService(db);

        var admin = await auth.EnsureSeedAdminAsync();
        admin.Email.Should().Be("admin@erp.local");

        var ok = await auth.ValidateUserAsync("admin@erp.local", "admin123");
        ok.Should().NotBeNull();
    }
}


