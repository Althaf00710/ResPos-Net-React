using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.BankAccount
{
	public class BankAccountCreateDTO
	{
		[Required]
		[StringLength(50)]
		public string BankName { get; set; }

		[Required]
		[StringLength(20)]
		public string AccountNumber { get; set; }
	}
}
