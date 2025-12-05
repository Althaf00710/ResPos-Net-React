using System.ComponentModel.DataAnnotations;

namespace ResServer.DTO.Transaction
{
	public class TranctionCreateDTO
	{
		[Required]
		public DateTime Date { get; set; }  // Date of the transaction, default to the current time

		[Required]
		[Range(0.01, double.MaxValue, ErrorMessage = "Amount must be greater than zero.")]
		public decimal Amount { get; set; }  // Amount of the transaction

		[Required]
		public int TransactionCategoryId { get; set; }  // Foreign key to the TransactionCategory

		[StringLength(250)]
		public string Description { get; set; }  // Optional description of the transaction

		[Required]
		public int UserId { get; set; }  // Foreign key to the User
	}
}
