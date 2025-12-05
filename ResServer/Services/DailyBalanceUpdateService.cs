using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.DependencyInjection;
using System;
using System.Threading;
using System.Threading.Tasks;
using ResServer.Models;
using Microsoft.EntityFrameworkCore;

namespace ResServer.Services
{
	public class DailyBalanceUpdateService : BackgroundService
	{
		private readonly IServiceProvider _serviceProvider;

		public DailyBalanceUpdateService(IServiceProvider serviceProvider)
		{
			_serviceProvider = serviceProvider;
		}

		protected override async Task ExecuteAsync(CancellationToken stoppingToken)
		{
			while (!stoppingToken.IsCancellationRequested)
			{
				var currentTime = DateTime.Now;
				var nextRun = DateTime.Today.AddDays(1).AddHours(0).AddMinutes(0); // 00:00 AM the next day
				var delay = nextRun - currentTime;

				await Task.Delay(delay, stoppingToken);  // Wait until 00:00 AM

				using (var scope = _serviceProvider.CreateScope())
				{
					var dbconfig = scope.ServiceProvider.GetRequiredService<Dbconfig>();  

					await UpdateInitialBalance(dbconfig);
				}
			}
		}

		private async Task UpdateInitialBalance(Dbconfig dbconfig)
		{
			var yesterday = DateTime.Today.AddDays(-1);

			var yesterdayBalance = await CalculateDailyBalance(dbconfig, yesterday);

			var newInitialBalance = new InitialCashBalance
			{
				Amount = yesterdayBalance,
				Date = DateTime.Today
			};

			dbconfig.InitialCashBalances.Add(newInitialBalance);
			await dbconfig.SaveChangesAsync();
		}

		private async Task<decimal> CalculateDailyBalance(Dbconfig dbconfig, DateTime date)
		{
			var totalIncome = await dbconfig.Transactions
				.Where(t => t.TransactionCategory.TransactionType == TransactionType.Income && t.Date.Date == date.Date)
				.SumAsync(t => t.Amount);

			var totalExpense = await dbconfig.Transactions
				.Where(t => t.TransactionCategory.TransactionType == TransactionType.Expense && t.Date.Date == date.Date)
				.SumAsync(t => t.Amount);

			var balance = totalIncome - totalExpense;
			return balance;
		}
	}
}
