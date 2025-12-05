using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.BankAccount
{
	public class BankAccountViewDTO
	{
		public int Id { get; set; }
		public string BankName { get; set; }
		public string AccountNumber { get; set; }
	}
}
