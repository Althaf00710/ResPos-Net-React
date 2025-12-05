using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductService.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class PackageItemController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public PackageItemController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<PackageItem>>> GetPackageItems()
		{
			return await _dbconfig.PackageItems.Include(pi => pi.Package).Include(pi => pi.FoodItem).ToListAsync();
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<PackageItem>> GetPackageItem(int id)
		{
			var packageItem = await _dbconfig.PackageItems.Include(pi => pi.Package).Include(pi => pi.FoodItem).FirstOrDefaultAsync(pi => pi.Id == id);

			if (packageItem == null)
			{
				return NotFound();
			}

			return packageItem;
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> PutPackageItem(int id, PackageItem packageItem)
		{
			if (id != packageItem.Id)
			{
				return BadRequest();
			}

			_dbconfig.Entry(packageItem).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!PackageItemExists(id))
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
		public async Task<ActionResult<PackageItem>> PostPackageItem(PackageItem packageItem)
		{
			_dbconfig.PackageItems.Add(packageItem);
			await _dbconfig.SaveChangesAsync();

			return CreatedAtAction("GetPackageItem", new { id = packageItem.Id }, packageItem);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeletePackageItem(int id)
		{
			var packageItem = await _dbconfig.PackageItems.FindAsync(id);
			if (packageItem == null)
			{
				return NotFound();
			}

			_dbconfig.PackageItems.Remove(packageItem);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool PackageItemExists(int id)
		{
			return _dbconfig.PackageItems.Any(e => e.Id == id);
		}

	}
}
