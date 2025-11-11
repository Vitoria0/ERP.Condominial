using Microsoft.EntityFrameworkCore;
using PagueVeloz.ERP.Api.Data;
using PagueVeloz.ERP.Api.DTOs;
using PagueVeloz.ERP.Api.Models;

namespace PagueVeloz.ERP.Api.Services;

public class ContractService
{
    private readonly ErpDbContext _db;

    public ContractService(ErpDbContext db)
    {
        _db = db;
    }

    public async Task<Contract> CreateAsync(CreateContractInput input, CancellationToken ct)
    {
        var contract = new Contract
        {
            Id = Guid.NewGuid(),
            UnitId = input.UnitId,
            StartDate = input.StartDate,
            EndDate = input.EndDate,
            TotalAmount = input.TotalAmount,
            Installments = input.Installments.Select(i => new Installment
            {
                Id = Guid.NewGuid(),
                DueDate = i.DueDate,
                Amount = i.Amount,
                Paid = i.Paid
            }).ToList()
        };
        _db.Contracts.Add(contract);
        await _db.SaveChangesAsync(ct);
        return contract;
    }

    public async Task<Contract?> UpdateAsync(UpdateContractInput input, CancellationToken ct)
    {
        var contract = await _db.Contracts.Include(c => c.Installments)
            .FirstOrDefaultAsync(c => c.Id == input.Id, ct);
        if (contract is null) return null;

        contract.StartDate = input.StartDate;
        contract.EndDate = input.EndDate;
        contract.TotalAmount = input.TotalAmount;

        // Replace installments for simplicity
        _db.Installments.RemoveRange(contract.Installments);
        contract.Installments = input.Installments.Select(i => new Installment
        {
            Id = Guid.NewGuid(),
            ContractId = contract.Id,
            DueDate = i.DueDate,
            Amount = i.Amount,
            Paid = i.Paid
        }).ToList();

        await _db.SaveChangesAsync(ct);
        return contract;
    }
}


