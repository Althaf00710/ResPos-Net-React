using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductService.Models;
using ResServer.DTO.SubCategory;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class SubCategoryController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public SubCategoryController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		// POST: api/subcategory
		[HttpPost]
		public async Task<ActionResult<SubCategory>> CreateSubCategory(SubCategoryCreateDTO createSubCategoryDTO)
		{
			if (!ModelState.IsValid)
			{
				return BadRequest(ModelState);
			}

			var subCategory = new SubCategory
			{
				Name = createSubCategoryDTO.Name,
				CategoryId = createSubCategoryDTO.CategoryId,
				IsDeleted = false
			};

			_dbconfig.SubCategories.Add(subCategory);
			await _dbconfig.SaveChangesAsync();

			return CreatedAtAction(nameof(GetSubCategoryById), new { id = subCategory.Id }, subCategory);
		}

		// GET: api/subcategory
		[HttpGet]
		public async Task<ActionResult<IEnumerable<SubCategoryViewDTO>>> GetSubCategories()
		{
			var subCategories = await _dbconfig.SubCategories
											   .Where(sc => !sc.IsDeleted)
											   .Select(sc => new SubCategoryViewDTO
											   {
												   Id = sc.Id,
												   Name = sc.Name,
												   CategoryId = sc.CategoryId
											   })
											   .ToListAsync();

			return Ok(subCategories);
		}

		// GET: api/subcategory/{id}
		[HttpGet("{id}")]
		public async Task<ActionResult<SubCategoryViewDTO>> GetSubCategoryById(int id)
		{
			var subCategory = await _dbconfig.SubCategories
											 .Where(sc => sc.Id == id && !sc.IsDeleted)
											 .Select(sc => new SubCategoryViewDTO
											 {
												 Id = sc.Id,
												 Name = sc.Name,
												 CategoryId = sc.CategoryId
											 })
											 .FirstOrDefaultAsync();

			if (subCategory == null)
			{
				return NotFound();
			}

			return Ok(subCategory);
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> PutSubCategory(int id, SubCategoryUpdateDTO subCategoryDto)
		{
			if (!ModelState.IsValid)
			{
				return BadRequest(ModelState);
			}

			var existingSubCategory = await _dbconfig.SubCategories.FindAsync(id);

			if (existingSubCategory == null)
			{
				return NotFound();
			}

			// Map the DTO to the entity
			existingSubCategory.Name = subCategoryDto.Name;

			_dbconfig.Entry(existingSubCategory).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!SubCategoryExists(id))
				{
					return NotFound();
				}
				else
				{
					throw;
				}
			}

			return Ok(existingSubCategory);
		}


		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteSubCategory(int id)
		{
			var subCategory = await _dbconfig.SubCategories.FindAsync(id);
			if (subCategory == null)
			{
				return NotFound();
			}

			_dbconfig.SubCategories.Remove(subCategory);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool SubCategoryExists(int id)
		{
			return _dbconfig.SubCategories.Any(e => e.Id == id);
		}

		//Custom

		// GET: api/subcategory/ByCategory/{categoryId}
		[HttpGet("ByCategory/{categoryId}")]
		public async Task<ActionResult<IEnumerable<SubCategoryViewDTO>>> GetSubCategoriesByCategoryId(int categoryId)
		{
			var subCategories = await _dbconfig.SubCategories
											   .Where(sc => sc.CategoryId == categoryId && !sc.IsDeleted)
											   .Select(sc => new SubCategoryViewDTO
											   {
												   Id = sc.Id,
												   Name = sc.Name,
												   CategoryId = sc.CategoryId
											   })
											   .ToListAsync();

			return Ok(subCategories);
		}



	}
}
