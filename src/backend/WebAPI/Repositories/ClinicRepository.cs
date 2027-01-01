using Microsoft.EntityFrameworkCore;
using WebAPI.Data;
using WebAPI.Models;

namespace WebAPI.Repositories;

/// <summary>
/// Reads clinics from the database through <see cref="KinetoPlusDbContext"/>.
/// </summary>
public class ClinicRepository(KinetoPlusDbContext context) : IClinicRepository
{
    // Ignores case (CI) and accents (AI), so "bucuresti" finds "București".
    private const string SearchCollation = "Latin1_General_100_CI_AI";

    // Clinics are only read here, so change tracking is turned off to save memory and time.
    public async Task<IReadOnlyList<Clinic>> GetAllAsync(string? search = null, CancellationToken cancellationToken = default)
    {
        var query = context.Clinics.AsNoTracking();

        if (!string.IsNullOrWhiteSpace(search))
        {
            var text = search.Trim();
            query = query.Where(c =>
                EF.Functions.Collate(c.Name, SearchCollation).Contains(text)
                || EF.Functions.Collate(c.City, SearchCollation).Contains(text)
                || EF.Functions.Collate(c.Address, SearchCollation).Contains(text));
        }

        return await query.OrderBy(c => c.Name).ToListAsync(cancellationToken);
    }

    public Task<Clinic?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default) =>
        context.Clinics
            .AsNoTracking()
            .FirstOrDefaultAsync(c => c.Id == id, cancellationToken);
}
