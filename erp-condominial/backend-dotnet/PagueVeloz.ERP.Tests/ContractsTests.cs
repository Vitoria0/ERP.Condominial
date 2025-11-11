using System;
using System.Collections.Generic;
using System.Threading.Tasks;
using FluentAssertions;
using Microsoft.EntityFrameworkCore;
using PagueVeloz.ERP.Api.Data;
using PagueVeloz.ERP.Api.DTOs;
using PagueVeloz.ERP.Api.Services;
using Xunit;

namespace PagueVeloz.ERP.Tests;

public class ContractsTests
{
    [Fact]
    public async Task Should_create_contract_with_installments()
    {
        var options = new DbContextOptionsBuilder<ErpDbContext>()
            .UseInMemoryDatabase(Guid.NewGuid().ToString()).Options;
        await using var db = new ErpDbContext(options);
        var svc = new ContractService(db);

        var unitId = Guid.NewGuid();
        db.Units.Add(new PagueVeloz.ERP.Api.Models.Unit { Id = unitId, Number = "101", Block = "A" });
        await db.SaveChangesAsync();

        var input = new CreateContractInput(
            unitId,
            new DateTime(2025, 1, 1),
            new DateTime(2025, 12, 31),
            12000m,
            new List<InstallmentInput> { new(new DateTime(2025, 2, 1), 1000m, false) });

        var c = await svc.CreateAsync(input, default);
        c.Installments.Should().HaveCount(1);
    }
}


