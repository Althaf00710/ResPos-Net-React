using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.DTO.TransactionCategoryDTO;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]  // Changed the base route to 'users'
	[ApiController]
	public class TransactionCategoryController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public TransactionCategoryController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpPost]
		public async Task<IActionResult> CreateTransactionCategory(TransactionCategoryCreateDTO dto)
		{
			// Check if a category with the same name already exists
			var existingCategory = _dbconfig.TransactionCategories
				.FirstOrDefault(tc => tc.Name == dto.Name);

			if (existingCategory != null)
			{
				// Return a conflict response if the category already exists
				return Conflict(new { message = "already exists." });
			}

			// If it doesn't exist, create a new TransactionCategory object
			var transactionCategory = new TransactionCategory
			{
				Name = dto.Name,
				TransactionType = dto.TransactionType,
				Description = dto.Description
			};

			// Add and save the new category to the database
			_dbconfig.TransactionCategories.Add(transactionCategory);
			await _dbconfig.SaveChangesAsync();

			// Return the created object with 201 status
			return CreatedAtAction(nameof(GetTransactionCategoryById), new { id = transactionCategory.TransactionCategoryId }, transactionCategory);
		}

		[HttpGet("{id}")]
		public async Task<IActionResult> GetTransactionCategoryById(int id)
		{
			var category = await _dbconfig.TransactionCategories.FindAsync(id);
			if (category == null)
			{
				return NotFound();
			}
			return Ok(category);
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<TransactionCategory>>> GetAllTransactionCategories()
		{
			var categories = await _dbconfig.TransactionCategories.ToListAsync();
			return Ok(categories);
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> UpdateTransactionCategory(int id, TransactionCategoryCreateDTO dto)
		{
			// Check if the category exists
			var category = await _dbconfig.TransactionCategories.FindAsync(id);
			if (category == null)
			{
				return NotFound(new { message = "Transaction category not found." });
			}

			// Check if another category with the same name already exists
			var existingCategory = await _dbconfig.TransactionCategories
				.FirstOrDefaultAsync(tc => tc.Name == dto.Name && tc.TransactionCategoryId != id);

			if (existingCategory != null)
			{
				return Conflict(new { message = "Transaction category with the same name already exists." });
			}

			// Update the category properties
			category.Name = dto.Name;
			category.TransactionType = dto.TransactionType;
			category.Description = dto.Description;

			// Save the changes to the database
			await _dbconfig.SaveChangesAsync();

			return Ok(category);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteTransactionCategory(int id)
		{
			// Find the category by ID
			var category = await _dbconfig.TransactionCategories.FindAsync(id);
			if (category == null)
			{
				return NotFound(new { message = "Transaction category not found." });
			}

			// Remove the category
			_dbconfig.TransactionCategories.Remove(category);
			await _dbconfig.SaveChangesAsync();

			return NoContent();  // 204 No Content when successfully deleted
		}


	}
}
