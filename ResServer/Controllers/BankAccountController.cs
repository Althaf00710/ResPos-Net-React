using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Metadata.Conventions;
using ResServer.DTO.BankAccount;
using ResServer.Models;
using ResServer.Services;
using UserService.Models;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class BankAccountController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public BankAccountController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpPost]
		public async Task<ActionResult<BankAccount>> PostBankAccount(BankAccountCreateDTO bankAccountDto)
		{
			// Map the DTO to the BankAccount model
			var bankAccount = new BankAccount
			{
				BankName = bankAccountDto.BankName,
				AccountNumber = bankAccountDto.AccountNumber
			};

			// Add the bank account to the database
			_dbconfig.BankAccounts.Add(bankAccount);
			await _dbconfig.SaveChangesAsync();

			// Return the created bank account with a 201 status code
			return CreatedAtAction(nameof(GetBankAccountById), new { id = bankAccount.Id }, bankAccount);
		}

		[HttpGet("{id}")]
		public async Task<ActionResult<BankAccount>> GetBankAccountById(int id)
		{
			var bankAccount = await _dbconfig.BankAccounts.FindAsync(id);

			if (bankAccount == null)
			{
				return NotFound();
			}

			return Ok(bankAccount);
		}

		[HttpGet]
		public async Task<ActionResult<IEnumerable<BankAccountViewDTO>>> GetBankAccounts()
		{
			var bankAccounts = await _dbconfig.BankAccounts
				.Where(b => !b.IsDeleted)  // Only include accounts that are not soft-deleted
				.Select(b => new BankAccountViewDTO
				{
					Id = b.Id,
					BankName = b.BankName,
					AccountNumber = b.AccountNumber
				})
				.ToListAsync();

			if (bankAccounts == null || bankAccounts.Count == 0)
			{
				return NotFound("No active bank accounts found.");
			}

			return Ok(bankAccounts);
		}

		[HttpDelete("{id}")]
		public async Task<ActionResult<BankAccount>> DeleteAccount(int id)
		{
			// Find the BankAccount by ID
			var bankAccount = await _dbconfig.BankAccounts.FindAsync(id);
			if (bankAccount == null)
			{
				return NotFound("Bank account not found.");
			}

			// Set IsDeleted to true to indicate a soft delete
			bankAccount.IsDeleted = true;

			// Update the entity state
			_dbconfig.Entry(bankAccount).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (Exception ex)
			{
				// Handle exception if needed
				return StatusCode(500, "An error occurred while deleting the bank account.");
			}

			// Return the updated bank account (with IsDeleted set to true)
			return Ok(bankAccount);
		}

		[HttpPut("{id}")]
		public async Task<IActionResult> EditAccount(int id, BankAccountCreateDTO bankAccountDto)
		{
			// Find the existing bank account by ID
			var existingBankAccount = await _dbconfig.BankAccounts.FindAsync(id);
			if (existingBankAccount == null)
			{
				return NotFound();
			}

			// Update the existing bank account with the DTO values
			existingBankAccount.BankName = bankAccountDto.BankName;
			existingBankAccount.AccountNumber = bankAccountDto.AccountNumber;

			_dbconfig.Entry(existingBankAccount).State = EntityState.Modified;

			try
			{
				await _dbconfig.SaveChangesAsync();
			}
			catch (DbUpdateConcurrencyException)
			{
				// Handle concurrency exception, return 404 if the record was removed concurrently
				if (!_dbconfig.BankAccounts.Any(e => e.Id == id))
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

	}
}
