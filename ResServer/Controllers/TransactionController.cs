using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.DTO.Transaction;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class TransactionController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public TransactionController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		// Get transactions by date range
		[HttpGet("byDate")]
		public async Task<ActionResult<IEnumerable<TransactionViewDTO>>> GetTransactionsByDateRange([FromQuery] DateTime? fromDate, [FromQuery] DateTime? toDate)
		{
			// Validate the date range
			if (fromDate == null || toDate == null)
			{
				return BadRequest("Please provide both fromDate and toDate.");
			}

			if (fromDate > toDate)
			{
				return BadRequest("The fromDate cannot be greater than the toDate.");
			}

			// Adjust to compare only the date part, discarding the time
			var transactions = await _dbconfig.Transactions
				.Include(t => t.TransactionCategory)
				.Include(t => t.User)
				.Where(t => t.Date.Date >= fromDate.Value.Date && t.Date.Date <= toDate.Value.Date)
				.Select(t => new TransactionViewDTO
				{
					Date = t.Date,
					Amount = t.Amount,
					TransactionCategoryName = t.TransactionCategory.Name,
					TransactionType = t.TransactionCategory.TransactionType.ToString(),  // Income or Expense
					Description = t.Description,
					UserName = t.User.Name
				})
				.ToListAsync();

			if (!transactions.Any())
			{
				return NotFound("No transactions found for the specified date range.");
			}

			return Ok(transactions);
		}

		[HttpGet("balanceByDate")]
		public async Task<ActionResult<TransactionBalanceDTO>> GetTransactionBalanceByDateRange([FromQuery] DateTime? fromDate, [FromQuery] DateTime? toDate)
		{
			// Validate the date range
			if (fromDate == null || toDate == null)
			{
				return BadRequest("Please provide both fromDate and toDate.");
			}

			if (fromDate > toDate)
			{
				return BadRequest("The fromDate cannot be greater than the toDate.");
			}

			// Fetch all transactions within the specified date range, comparing only the date part
			var transactions = await _dbconfig.Transactions
				.Include(t => t.TransactionCategory)
				.Where(t => t.Date.Date >= fromDate.Value.Date && t.Date.Date <= toDate.Value.Date)
				.ToListAsync();

			if (!transactions.Any())
			{
				return NotFound("No transactions found for the specified date range.");
			}

			// Calculate total income and expense
			var totalIncome = transactions
				.Where(t => t.TransactionCategory.TransactionType == TransactionType.Income)
				.Sum(t => t.Amount);

			var totalExpense = transactions
				.Where(t => t.TransactionCategory.TransactionType == TransactionType.Expense)
				.Sum(t => t.Amount);

			// Return the totals and balance in a DTO
			var transactionBalance = new TransactionBalanceDTO
			{
				TotalIncome = totalIncome,
				TotalExpense = totalExpense
			};

			return Ok(transactionBalance);
		}

		[HttpPost]
		public async Task<ActionResult<Transaction>> PostTransaction(TranctionCreateDTO transactionDto)
		{
			// Validate if the referenced TransactionCategory and User exist (optional but recommended)
			var transactionCategory = await _dbconfig.TransactionCategories.FindAsync(transactionDto.TransactionCategoryId);
			if (transactionCategory == null)
			{
				return BadRequest("Invalid Transaction Category");
			}

			var user = await _dbconfig.Users.FindAsync(transactionDto.UserId);
			if (user == null)
			{
				return BadRequest("Invalid User");
			}

			// Map the DTO to the Transaction entity
			var transaction = new Transaction
			{
				Date = transactionDto.Date,
				Amount = transactionDto.Amount,
				TransactionCategoryId = transactionDto.TransactionCategoryId,
				Description = transactionDto.Description,
				UserId = transactionDto.UserId
			};

			// Add the transaction to the database
			_dbconfig.Transactions.Add(transaction);
			await _dbconfig.SaveChangesAsync();

			// Return the created transaction with 201 status
			return CreatedAtAction("GetTransaction", new { id = transaction.Id }, transaction);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<TransactionViewDTO>> GetTransaction(int id)
		{
			var transaction = await _dbconfig.Transactions
				.Include(t => t.TransactionCategory)
				.Include(t => t.User)
				.Where(t => t.Id == id)
				.Select(t => new TransactionViewDTO
				{
					Date = t.Date,
					Amount = t.Amount,
					TransactionCategoryName = t.TransactionCategory.Name,
					TransactionType = t.TransactionCategory.TransactionType.ToString(),
					Description = t.Description,
					UserName = t.User.Name
				})
				.FirstOrDefaultAsync();

			if (transaction == null)
			{
				return NotFound();
			}

			return Ok(transaction);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteTransaction(int id)
		{
			var transaction = await _dbconfig.Transactions.FindAsync(id);
			if (transaction == null)
			{
				return NotFound();
			}

			_dbconfig.Transactions.Remove(transaction);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

        private decimal GetTotalExpenseOfToday()
        {
            // Get today's date (without time)
            DateTime today = DateTime.Today;

            // Fetch transactions of today with TransactionType 'Expense'
            var todayExpenseTransactions = _dbconfig.Transactions
                .Where(t => t.Date.Date == today && t.TransactionCategory.TransactionType == TransactionType.Expense)
                .ToList();

            // Sum up the amounts for the expense transactions
            decimal totalExpense = todayExpenseTransactions.Sum(t => t.Amount);

            return totalExpense;
        }

        // GET: api/transactions/today-expense-total
        [HttpGet("today-expense-total")]
        public async Task<IActionResult> GetTodayExpenseTotal()
        {
            try
            {
                // Call the method to get the total expense
                decimal totalExpense = GetTotalExpenseOfToday();
                return Ok(totalExpense);
            }
            catch (Exception ex)
            {
                // Handle any errors that may occur
                return StatusCode(500, $"Internal server error: {ex.Message}");
            }
        }



        private bool TransactionExists(int id)
		{
			return _dbconfig.Transactions.Any(e => e.Id == id);
		}
	}
}
