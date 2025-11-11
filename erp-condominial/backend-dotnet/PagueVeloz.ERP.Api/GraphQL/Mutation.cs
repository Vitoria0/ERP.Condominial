using Microsoft.AspNetCore.Authorization;
using Microsoft.EntityFrameworkCore;
using PagueVeloz.ERP.Api.Data;
using PagueVeloz.ERP.Api.DTOs;
using PagueVeloz.ERP.Api.Models;
using PagueVeloz.ERP.Api.Services;

namespace PagueVeloz.ERP.Api.GraphQL;

public class Mutation
{
    public async Task<LoginPayload> Login(LoginInput input, [Service] AuthService auth, [Service] TokenService tokens, CancellationToken ct)
    {
        var user = await auth.ValidateUserAsync(input.Email, input.Password, ct);
        if (user is null) throw new GraphQLException("Credenciais inválidas");
        var pair = await tokens.GenerateTokensAsync(user, ct);
        return new LoginPayload(pair.access, pair.refresh);
    }

    public async Task<LoginPayload> RefreshToken(RefreshInput input, [Service] TokenService tokens, CancellationToken ct)
    {
        var (ok, user) = await tokens.ValidateRefreshTokenAsync(input.RefreshToken, ct);
        if (!ok || user is null) throw new GraphQLException("Refresh token inválido");
        var pair = await tokens.GenerateTokensAsync(user, ct);
        return new LoginPayload(pair.access, pair.refresh);
    }

    [Authorize(Roles = nameof(UserRole.Admin) + "," + nameof(UserRole.Manager))]
    public async Task<Contract> CreateContract(CreateContractInput input, [Service] ContractService svc, CancellationToken ct)
        => await svc.CreateAsync(input, ct);

    [Authorize(Roles = nameof(UserRole.Admin) + "," + nameof(UserRole.Manager))]
    public async Task<Contract> UpdateContract(UpdateContractInput input, [Service] ContractService svc, [Service] ErpDbContext db, CancellationToken ct)
    {
        var c = await svc.UpdateAsync(input, ct);
        if (c is null) throw new GraphQLException("Contrato não encontrado");
        return c;
    }
}


