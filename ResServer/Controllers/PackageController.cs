using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductService.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class PackageController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public PackageController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<Package>>> GetPackages()
		{
			return await _dbconfig.Packages.Include(p => p.PackageItems).ToListAsync();
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<Package>> GetPackage(int id)
		{
			var package = await _dbconfig.Packages.Include(p => p.PackageItems).FirstOrDefaultAsync(p => p.Id == id);

			if (package == null)
			{
				return NotFound();
			}

			return package;
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> PutPackage(int id, Package package)
		{
			if (id != package.Id)
			{
				return BadRequest();
			}

			_dbconfig.Entry(package).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!PackageExists(id))
				{
					return NotFound();
				}
				else
				{
					throw;
				}
			}

			return NoContent();
		}

		[HttpPost]
		public async Task<ActionResult<Package>> PostPackage(Package package)
		{
			_dbconfig.Packages.Add(package);
			await _dbconfig.SaveChangesAsync();

			return CreatedAtAction("GetPackage", new { id = package.Id }, package);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeletePackage(int id)
		{
			var package = await _dbconfig.Packages.FindAsync(id);
			if (package == null)
			{
				return NotFound();
			}

			_dbconfig.Packages.Remove(package);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool PackageExists(int id)
		{
			return _dbconfig.Packages.Any(e => e.Id == id);
		}
	}
}
