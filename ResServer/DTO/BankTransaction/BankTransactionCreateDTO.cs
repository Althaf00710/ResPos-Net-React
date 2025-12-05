using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.BankTransaction
{
	public class BankTransactionCreateDTO
	{
		[Required]
		public DateTime TransactionDate { get; set; }

		[Required]
		public decimal Amount { get; set; }

		[Required]
		[StringLength(50)]
		public string TransactionType { get; set; }  // Deposit or Withdrawal

		[Required]
		public int BankAccountId { get; set; }  // Foreign key to BankAccount

		[StringLength(500)]
		public string Description { get; set; }  // Optional description
	}
}
