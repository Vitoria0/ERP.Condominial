namespace PagueVeloz.ERP.Api.DTOs;

public record InstallmentInput(DateTime DueDate, decimal Amount, bool Paid);

public record CreateContractInput(
    Guid UnitId,
    DateTime StartDate,
    DateTime EndDate,
    decimal TotalAmount,
    List<InstallmentInput> Installments
);

public record UpdateContractInput(
    Guid Id,
    DateTime StartDate,
    DateTime EndDate,
    decimal TotalAmount,
    List<InstallmentInput> Installments
);


