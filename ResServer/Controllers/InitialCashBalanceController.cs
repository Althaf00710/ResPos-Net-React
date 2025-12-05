using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using ResServer.Models;
using ResServer.Services;

namespace ResServer.Controllers
{
	[Route("api/[controller]")]
	[ApiController]
	public class InitialCashBalanceController : ControllerBase
	{
		private readonly Dbconfig _dbconfig;

		public InitialCashBalanceController(Dbconfig dbconfig)
		{
			_dbconfig = dbconfig;
		}

		[HttpGet("balanceByDate")]
		public async Task<ActionResult<decimal>> GetInitialCashBalanceByDate(DateTime date)
		{
			var today = DateTime.Today;

			InitialCashBalance initialCashBalance;

			// If the date is greater than today, find the most recent cash balance entry
			if (date.Date > today)
			{
				// Get the most recent balance before today
				initialCashBalance = await _dbconfig.InitialCashBalances
					.OrderByDescending(b => b.Date)
					.FirstOrDefaultAsync();

				if (initialCashBalance == null)
				{
					return NotFound("Not found.");
				}

				return Ok(initialCashBalance.Amount);
			}

			// Find the InitialCashBalance for the specific date, if date is not in the future
			initialCashBalance = await _dbconfig.InitialCashBalances
				.Where(b => b.Date.Date == date.Date)
				.FirstOrDefaultAsync();

			if (initialCashBalance == null)
			{
				return Ok(0); ;
			}

			return Ok(initialCashBalance.Amount);
		}

	}
}
