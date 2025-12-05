using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.DTO.Review;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class ReviewController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public ReviewController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet("reviewsToday")]
		public async Task<ActionResult<int>> GetTodayReviewsCount()
		{
			// Get today's date
			var today = DateTime.Today;

			// Count the reviews where the review date is equal to today's date (ignoring time)
			var reviewsCount = await _dbconfig.Reviews
				.Where(r => r.ReviewDate.Date == today)
				.CountAsync();

			return Ok(reviewsCount);
		}

        // POST: api/review
        [HttpPost]
        public async Task<ActionResult<Review>> CreateReview(ReviewCreateDTO reviewCreateDto)
        {
            // Validate the DTO
            if (!ModelState.IsValid)
            {
                return BadRequest(ModelState);
            }

            // Create a new Review object
            var review = new Review
            {
                CustomerId = reviewCreateDto.CustomerId,
                OrderId = reviewCreateDto.OrderId,
                Rating = reviewCreateDto.Rating,
                ReviewText = reviewCreateDto.ReviewText,
                ReviewDate = DateTime.Now, // Set current date and time
                IsApproved = false // Default to false
            };

            // Add the review to the database
            _dbconfig.Reviews.Add(review);
            await _dbconfig.SaveChangesAsync();

            // Return the created review with a 201 status code
            return CreatedAtAction(nameof(CreateReview), new { id = review.Id }, review);
        }

        // PATCH: api/review/{id}
        [HttpPatch("{id}")]
        public async Task<ActionResult<Review>> UpdateReviewApproval(int id, [FromBody] bool isApproved)
        {
            var review = await _dbconfig.Reviews.FindAsync(id);
            if (review == null)
            {
                return NotFound();
            }

            review.IsApproved = isApproved;

            await _dbconfig.SaveChangesAsync();

            return Ok(review);
        }

        [HttpGet]
        public async Task<ActionResult<IEnumerable<ReviewViewDTO>>> GetReviews()
        {
            var reviews = await _dbconfig.Reviews
                .Include(r => r.Customer) 
                .Include(r => r.Order)   
                .ToListAsync();

            var reviewViewDTOs = reviews.Select(review => new ReviewViewDTO
            {
                Id = review.Id,
                Name = review.Customer != null ? review.Customer.Name : "Unknown", 
                OrderIdentifier = review.Order != null ? review.Order.OrderIdentifier : "Unknown", // Ensure to handle null
                Rating = review.Rating,
                ReviewText = review.ReviewText,
                ReviewDate = review.ReviewDate,
                IsApproved = review.IsApproved
            }).ToList();

            return Ok(reviewViewDTOs);
        }

        [HttpGet("webreviews")]
        public async Task<ActionResult<IEnumerable<ReviewViewWebDTO>>> GetWebReviews()
        {
            var reviews = await _dbconfig.Reviews
                .Include(r => r.Customer) // Include customer details
                .ToListAsync();

            var reviewViewWebDTOs = reviews.Select(review => new ReviewViewWebDTO
            {
                Name = review.Customer != null ? review.Customer.Name : "Unknown", // Ensure to handle null
                Rating = review.Rating,
                ReviewText = review.ReviewText
            }).ToList();

            return Ok(reviewViewWebDTOs);
        }

    }
}
