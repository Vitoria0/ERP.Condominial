using System.ComponentModel.DataAnnotations.Schema;

namespace PagueVeloz.ERP.Api.Models;

public class Contract
{
    public Guid Id { get; set; }
    public Guid UnitId { get; set; }
    public DateTime StartDate { get; set; }
    public DateTime EndDate { get; set; }
    public decimal TotalAmount { get; set; }

    public ICollection<Installment> Installments { get; set; } = new List<Installment>();
}

public class Installment
{
    public Guid Id { get; set; }
    public Guid ContractId { get; set; }
    public DateTime DueDate { get; set; }
    public decimal Amount { get; set; }
    public bool Paid { get; set; }

    [ForeignKey(nameof(ContractId))]
    public Contract? Contract { get; set; }
}


