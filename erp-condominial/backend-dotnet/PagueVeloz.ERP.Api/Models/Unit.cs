namespace PagueVeloz.ERP.Api.Models;

public class Unit
{
    public Guid Id { get; set; }
    public string Number { get; set; } = string.Empty;
    public string Block { get; set; } = string.Empty;
    public Guid? OwnerId { get; set; }
}


