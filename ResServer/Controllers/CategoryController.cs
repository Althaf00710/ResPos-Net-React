using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductService.Models;
using ResServer.DTO.Category;
using ResServer.DTO.FoodItem;
using ResServer.DTO.SubCategory;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class CategoryController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public CategoryController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<CategorySubViewDTO>>> GetCategoriesWithSubcategories()
		{
			var categories = await _dbconfig.Categories
				.Include(c => c.SubCategories)
				.Where(c => !c.IsDeleted)
				.Select(c => new CategorySubViewDTO
				{
					Id = c.Id,
					Name = c.Name,
					SubCategories = c.SubCategories
					.Where(sc => !sc.IsDeleted)
						.Select(sc => new SubCategoryViewDTO
						{
							Id = sc.Id,
							Name = sc.Name
						}).ToList()
				}).ToListAsync();

			return Ok(categories);
		}

		// GET: api/category/search?name=keyword
		[HttpGet("search")]
		public async Task<ActionResult<IEnumerable<CategorySubViewDTO>>> SearchCategoriesByName(string name)
		{
			var categories = await _dbconfig.Categories
				.Include(c => c.SubCategories)
				.Where(c => !c.IsDeleted && c.Name.Contains(name))
				.Select(c => new CategorySubViewDTO
				{
					Id = c.Id,
					Name = c.Name,
					SubCategories = c.SubCategories
						.Where(sc => !sc.IsDeleted)
						.Select(sc => new SubCategoryViewDTO
						{
							Id = sc.Id,
							Name = sc.Name
						}).ToList()
				}).ToListAsync();

			if (categories == null || categories.Count == 0)
			{
				return NotFound();
			}

			return Ok(categories);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<Category>> GetCategory(int id)
		{
			var category = await _dbconfig.Categories.Include(c => c.SubCategories).FirstOrDefaultAsync(c => c.Id == id);

			if (category == null)
			{
				return NotFound();
			}

			return category;
		}

		[HttpGet("hierarchy")]
		public async Task<IActionResult> GetCategoryHierarchy()
		{
			var categories = await _dbconfig.Categories
				.Where(c => !c.IsDeleted)
				.Include(c => c.SubCategories)
					.ThenInclude(sc => sc.FoodItems.Where(fi => !fi.IsDeleted))
				.Select(c => new CategoryViewFIDTO
				{
					Id = c.Id,
					Name = c.Name,
					SubCategories = c.SubCategories.Where(sc => !sc.IsDeleted).Select(sc => new SubCategoryViewFIDTO
					{
						Id = sc.Id,
						Name = sc.Name,
						FoodItems = sc.FoodItems.Select(fi => new FoodItemViewFIDTO
						{
							Id = fi.Id,
							Name = fi.Name,
							Description = fi.Description,
							Price = fi.Price,
							SpecialPrice = fi.SpecialPrice,
							Status = fi.Status,
							Quantity = fi.Quantity,
							ImageURL = fi.ImageURL
						}).ToList()
					}).ToList()
				})
				.ToListAsync();

			return Ok(categories);
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> PutCategory(int id, CategoryUpdateDTO categoryUpdateDto)
		{
			// Retrieve the existing category from the database
			var category = await _dbconfig.Categories.FindAsync(id);
			if (category == null)
			{
				return NotFound();
			}

			// Update the category's properties with the values from the DTO
			category.Name = categoryUpdateDto.Name;

			// Mark the category as modified
			_dbconfig.Entry(category).State = EntityState.Modified;

			try
			{
				// Save changes to the database
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!CategoryExists(id))
				{
					return NotFound();
				}
				else
				{
					throw;
				}
			}

			return Ok(category);
		}

		[HttpPost]
		public async Task<ActionResult<Category>> PostCategory(CategoryCreateDTO CategoryCreateDto)
		{
			var category = new Category
			{
				Name = CategoryCreateDto.Name,
				IsDeleted = false
			};

			_dbconfig.Categories.Add(category);
			await _dbconfig.SaveChangesAsync();

			return CreatedAtAction("GetCategory", new { id = category.Id }, category);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteCategory(int id)
		{
			var category = await _dbconfig.Categories.FindAsync(id);
			if (category == null)
			{
				return NotFound();
			}

			_dbconfig.Categories.Remove(category);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool CategoryExists(int id)
		{
			return _dbconfig.Categories.Any(e => e.Id == id);
		}
	}
}
