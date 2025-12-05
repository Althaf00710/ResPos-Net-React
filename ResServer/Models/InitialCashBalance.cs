using System.ComponentModel.DataAnnotations;

namespace ResServer.Models
{
	public class InitialCashBalance
	{
		[Key]
		public int Id {  get; set; }

		[Required]
		public decimal Amount { get; set; }

		[Required]
		public DateTime Date { get; set; } = DateTime.Now;
	}
}
