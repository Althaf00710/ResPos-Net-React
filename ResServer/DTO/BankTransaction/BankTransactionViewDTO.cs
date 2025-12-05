namespace ResServer.DTO.BankTransaction
{
	public class BankTransactionViewDTO
	{
		public int BankTransactionId { get; set; }  
		public DateTime TransactionDate { get; set; } 
		public decimal Amount { get; set; }
		public string TransactionType { get; set; }  
		public string BankName { get; set; } 
		public string AccountNumber { get; set; }  
		public string Description { get; set; } 
	}
}

