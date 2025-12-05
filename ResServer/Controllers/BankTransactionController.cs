using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.DTO.BankTransaction;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class BankTransactionController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public BankTransactionController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet()]
		public async Task<ActionResult<IEnumerable<BankTransactionViewDTO>>> GetBankTransactionsByDateRange([FromQuery] DateTime? fromDate, [FromQuery] DateTime? toDate)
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

			// Fetch transactions within the specified date range
			var transactions = await _dbconfig.BankTransactions
				.Include(bt => bt.BankAccount)  // Include related BankAccount data
				.Where(bt => bt.TransactionDate.Date >= fromDate.Value.Date && bt.TransactionDate.Date <= toDate.Value.Date)  // Date-only filtering
				.Where(bt => !bt.BankAccount.IsDeleted)  // Ensure we only retrieve non-deleted bank accounts
				.Select(bt => new BankTransactionViewDTO
				{
					BankTransactionId = bt.BankTransactionId,
					TransactionDate = bt.TransactionDate,
					Amount = bt.Amount,
					TransactionType = bt.TransactionType,
					BankName = bt.BankAccount.BankName,
					AccountNumber = bt.BankAccount.AccountNumber,
					Description = bt.Description
				})
				.ToListAsync();

			if (!transactions.Any())
			{
				return NotFound("No bank transactions found for the specified date range.");
			}

			return Ok(transactions);
		}

		[HttpGet("balanceByDate")]
		public async Task<ActionResult<decimal>> GetBankTransactionBalanceByDateRange([FromQuery] DateTime? fromDate, [FromQuery] DateTime? toDate)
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

			// Fetch transactions within the specified date range
			var transactions = await _dbconfig.BankTransactions
				.Include(bt => bt.BankAccount)  // Include related BankAccount data
				.Where(bt => bt.TransactionDate.Date >= fromDate.Value.Date && bt.TransactionDate.Date <= toDate.Value.Date)  // Date-only filtering
				.Where(bt => !bt.BankAccount.IsDeleted)  // Ensure we only retrieve non-deleted bank accounts
				.ToListAsync();

			if (!transactions.Any())
			{
				return NotFound("No bank transactions found for the specified date range.");
			}

			// Calculate the total deposit and withdrawal
			var totalDeposit = transactions
				.Where(t => t.TransactionType == "Deposit")
				.Sum(t => t.Amount);

			var totalWithdrawal = transactions
				.Where(t => t.TransactionType == "Withdrawal")
				.Sum(t => t.Amount);

			// Calculate the balance (Deposit - Withdrawal)
			var balance = totalDeposit - totalWithdrawal;

			return Ok(balance);
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> PutBankTransaction(int id, BankTransaction bankTransaction)
		{
			if (id != bankTransaction.BankTransactionId)
			{
				return BadRequest();
			}

			_dbconfig.Entry(bankTransaction).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				if (!BankTransactionExists(id))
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
		public async Task<ActionResult<BankTransaction>> PostBankTransaction(BankTransactionCreateDTO bankTransactionDto)
		{
			// Validate if the referenced BankAccount exists
			var bankAccount = await _dbconfig.BankAccounts.FindAsync(bankTransactionDto.BankAccountId);
			if (bankAccount == null)
			{
				return BadRequest("Invalid Bank Account ID");
			}

			// Map the DTO to the BankTransaction entity
			var bankTransaction = new BankTransaction
			{
				TransactionDate = bankTransactionDto.TransactionDate,
				Amount = bankTransactionDto.Amount,
				TransactionType = bankTransactionDto.TransactionType,
				BankAccountId = bankTransactionDto.BankAccountId,
				Description = bankTransactionDto.Description
			};

			// Add the bank transaction to the database
			_dbconfig.BankTransactions.Add(bankTransaction);
			await _dbconfig.SaveChangesAsync();

			// Return the created bank transaction with 201 status
			return CreatedAtAction(nameof(GetBankTransactionById), new { id = bankTransaction.BankTransactionId }, bankTransaction);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<BankTransaction>> GetBankTransactionById(int id)
		{
			var transaction = await _dbconfig.BankTransactions
				.Include(t => t.BankAccount) // Include related bank account data
				.FirstOrDefaultAsync(t => t.BankTransactionId == id);

			if (transaction == null)
			{
				return NotFound();
			}

			return Ok(transaction);
		}

		[HttpDelete("{id}")]
		public async Task<IActionResult> DeleteBankTransaction(int id)
		{
			var bankTransaction = await _dbconfig.BankTransactions.FindAsync(id);
			if (bankTransaction == null)
			{
				return NotFound();
			}

			_dbconfig.BankTransactions.Remove(bankTransaction);
			await _dbconfig.SaveChangesAsync();

			return NoContent();
		}

		private bool BankTransactionExists(int id)
		{
			return _dbconfig.BankTransactions.Any(e => e.BankTransactionId == id);
		}
	}
}
