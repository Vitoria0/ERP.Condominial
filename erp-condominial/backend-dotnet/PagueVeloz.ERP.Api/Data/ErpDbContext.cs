using Microsoft.EntityFrameworkCore;
using PagueVeloz.ERP.Api.Models;

namespace PagueVeloz.ERP.Api.Data;

public class ErpDbContext : DbContext
{
    public ErpDbContext(DbContextOptions<ErpDbContext> options) : base(options) { }

    public DbSet<User> Users => Set<User>();
    public DbSet<Unit> Units => Set<Unit>();
    public DbSet<Contract> Contracts => Set<Contract>();
    public DbSet<Installment> Installments => Set<Installment>();
    public DbSet<RefreshToken> RefreshTokens => Set<RefreshToken>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>()
            .HasIndex(u => u.Email)
            .IsUnique();

        modelBuilder.Entity<Contract>()
            .HasMany(c => c.Installments)
            .WithOne(i => i.Contract!)
            .HasForeignKey(i => i.ContractId);

        base.OnModelCreating(modelBuilder);
    }
}


