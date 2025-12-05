namespace ResServer.DTO.Transaction
{
	public class TransactionViewDTO
	{
		public DateTime Date { get; set; }
		public decimal Amount { get; set; }
		public string TransactionCategoryName { get; set; }
		public string TransactionType { get; set; }
		public string Description { get; set; }
		public string UserName { get; set; }
	}
}
