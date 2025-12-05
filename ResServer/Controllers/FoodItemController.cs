using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ProductService.Models;
using ResServer.DTO.FoodItem;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class FoodItemController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;
		private readonly string _imageFolderPath = "wwwroot/images/food";

		public FoodItemController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<FoodItemViewDTO>>> GetFoodItems()
		{
			var foodItems = await _dbconfig.FoodItems
										   .Include(fi => fi.SubCategory)
										   .ToListAsync();

			var foodItemDTOs = foodItems.Select(fi => new FoodItemViewDTO
			{
				Id = fi.Id,
				Name = fi.Name,
				Description = fi.Description,
				Price = fi.Price,
				SpecialPrice = fi.SpecialPrice,
				Status = fi.Status,
				Quantity = fi.Quantity,
				ImageURL = fi.ImageURL,
				SubcategoryId = fi.SubcategoryId,
				SubcategoryName = fi.SubCategory.Name
			}).ToList();

			return Ok(foodItemDTOs);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<FoodItemViewDTO>> GetFoodItem(int id)
		{
			var foodItem = await _dbconfig.FoodItems
										  .Include(fi => fi.SubCategory)
										  .FirstOrDefaultAsync(fi => fi.Id == id);

			if (foodItem == null)
			{
				return NotFound();
			}

			var foodItemDTO = new FoodItemViewDTO
			{
				Id = foodItem.Id,
				Name = foodItem.Name,
				Description = foodItem.Description,
				Price = foodItem.Price,
				SpecialPrice = foodItem.SpecialPrice,
				Status = foodItem.Status,
				Quantity = foodItem.Quantity,
				ImageURL = foodItem.ImageURL,
				SubcategoryId = foodItem.SubcategoryId,
				SubcategoryName = foodItem.SubCategory.Name // Assuming SubCategory has a Name property
			};

			return Ok(foodItemDTO);
		}


		[HttpPut("edit/{id}")]
		public async Task<IActionResult> EditFoodItem(int id, [FromForm] FoodItemCreateDTO foodItemDto, IFormFile image = null)
		{
			// Find the existing food item
			var existingFoodItem = await _dbconfig.FoodItems.FindAsync(id);
			if (existingFoodItem == null)
			{
				return NotFound("Food item not found.");
			}

			// Log the received SubcategoryId for debugging
			Console.WriteLine("Received SubcategoryId: " + foodItemDto.SubcategoryId);

			// Update the fields with new values from the DTO
			existingFoodItem.Name = foodItemDto.Name;
			existingFoodItem.Description = foodItemDto.Description;
			existingFoodItem.Price = foodItemDto.Price;
			existingFoodItem.Quantity = foodItemDto.Quantity;
			existingFoodItem.SubcategoryId = foodItemDto.SubcategoryId;

			// Handle image upload if a new image is provided
			if (image != null)
			{
				// Delete the current image file if it exists
				if (!string.IsNullOrEmpty(existingFoodItem.ImageURL))
				{
					var currentImagePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", existingFoodItem.ImageURL.TrimStart('/'));
					if (System.IO.File.Exists(currentImagePath))
					{
						System.IO.File.Delete(currentImagePath);
					}
				}

				// Upload the new image
				var uploadResult = await UploadImage(image);
				if (uploadResult is OkObjectResult okResult)
				{
					var value = okResult.Value;
					var imageUrlProperty = value.GetType().GetProperty("ImageUrl");
					if (imageUrlProperty != null)
					{
						var imageUrl = imageUrlProperty.GetValue(value)?.ToString();
						existingFoodItem.ImageURL = imageUrl;
					}
					else
					{
						return BadRequest("Image URL not found in the upload result.");
					}
				}
				else
				{
					return BadRequest("Image upload failed.");
				}
			}

			// Ensure required fields are validated before saving
			if (!ModelState.IsValid)
			{
				return BadRequest(ModelState);
			}

			// Save the changes to the database
			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!FoodItemExists(id))
				{
					return NotFound("Food item not found during update.");
				}
				else
				{
					throw;
				}
			}

			return Ok(existingFoodItem); // Return the updated food item
		}




		[HttpPost("create")]
		public async Task<ActionResult<FoodItem>> CreateFoodItem([FromForm] FoodItemCreateDTO foodItemDto, IFormFile image)
		{
			var foodItem = new FoodItem
			{
				Name = foodItemDto.Name,
				Description = foodItemDto.Description,
				Price = foodItemDto.Price,
				Quantity = foodItemDto.Quantity,
				SubcategoryId = foodItemDto.SubcategoryId,
				Status = true,
				IsDeleted = false
			};

			if (image != null)
			{
				var uploadResult = await UploadImage(image);

				if (uploadResult is OkObjectResult okResult)
				{
					var value = okResult.Value; // This is your anonymous type
					var imageUrlProperty = value.GetType().GetProperty("ImageUrl");
					if (imageUrlProperty != null)
					{
						var imageUrl = imageUrlProperty.GetValue(value)?.ToString();
						foodItem.ImageURL = imageUrl;
					}
					else
					{
						return BadRequest("Image URL not found in the upload result.");
					}
				}
				else
				{
					return BadRequest("Image upload failed.");
				}
			}

			if (string.IsNullOrEmpty(foodItem.ImageURL))
			{
				ModelState.AddModelError("ImageURL", "The ImageURL field is required.");
				return BadRequest(ModelState);
			}

			_dbconfig.FoodItems.Add(foodItem);
			await _dbconfig.SaveChangesAsync();

			return CreatedAtAction(nameof(GetFoodItem), new { id = foodItem.Id }, foodItem);
		}

		[HttpPost("upload-image")]
		public async Task<IActionResult> UploadImage(IFormFile image)
		{
			if (image == null || image.Length == 0)
				return BadRequest("No image uploaded.");

			// Generate a unique file name
			var fileName = Path.GetFileNameWithoutExtension(image.FileName);
			var extension = Path.GetExtension(image.FileName);
			var uniqueFileName = $"{fileName}_{Guid.NewGuid()}{extension}";

			// Ensure the directory exists
			var imagePath = Path.Combine(Directory.GetCurrentDirectory(), _imageFolderPath);
			if (!Directory.Exists(imagePath))
			{
				Directory.CreateDirectory(imagePath);
			}

			// Save the image to the server
			var filePath = Path.Combine(imagePath, uniqueFileName);
			using (var stream = new FileStream(filePath, FileMode.Create))
			{
				await image.CopyToAsync(stream);
			}

			// Return the image URL
			var imageUrl = Path.Combine("/images/food", uniqueFileName).Replace("\\", "/");
			return Ok(new { ImageUrl = imageUrl });
		}

		[HttpGet("get-image")]
		public IActionResult GetImage(string imageUrl)
		{
			if (string.IsNullOrEmpty(imageUrl))
				return BadRequest("Image URL is required.");

			// Build the physical path from the provided image URL
			var imagePath = Path.Combine(Directory.GetCurrentDirectory(), "wwwroot", imageUrl.TrimStart('/'));

			if (!System.IO.File.Exists(imagePath))
				return NotFound("Image not found. "+ imagePath);

			// Determine the content type based on the file extension
			var contentType = GetContentType(imagePath);

			// Return the image file
			var fileBytes = System.IO.File.ReadAllBytes(imagePath);
			return File(fileBytes, contentType);
		}

		// Helper method to get the MIME type based on the file extension
		private string GetContentType(string path)
		{
			var types = new Dictionary<string, string>
			{
				{ ".png", "image/png" },
				{ ".jpg", "image/jpeg" },
				{ ".jpeg", "image/jpeg" },
				{ ".gif", "image/gif" },
				{ ".bmp", "image/bmp" }
			};

			var extension = Path.GetExtension(path).ToLowerInvariant();
			return types.ContainsKey(extension) ? types[extension] : "application/octet-stream";
		}



		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteFoodItem(int id)
		{
			var foodItem = await _dbconfig.FoodItems.FindAsync(id);
			if (foodItem == null)
			{
				return NotFound();
			}

			_dbconfig.FoodItems.Remove(foodItem);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool FoodItemExists(int id)
		{
			return _dbconfig.FoodItems.Any(e => e.Id == id);
		}

		//Custom APIs 

		[HttpPut("toggle-status/{id}")]
		public async Task<IActionResult> ToggleStatus(int id)
		{
			var foodItem = await _dbconfig.FoodItems.FindAsync(id);

			if (foodItem == null)
			{
				return NotFound();
			}

			// Toggle the status
			foodItem.Status = !foodItem.Status;

			// Save changes to the database
			_dbconfig.Entry(foodItem).State = EntityState.Modified;
			await _dbconfig.SaveChangesAsync();

			return Ok(new { Id = foodItem.Id, Status = foodItem.Status });
		}

		

	}
}
