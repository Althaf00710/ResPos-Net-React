namespace ResServer.DTO.Order
{
	public class OrderPaymentDTO
	{
		public decimal TotalCash { get; set; }
		public decimal TotalCard { get; set; }
		public decimal TotalDeposit { get; set; }
	}
}
